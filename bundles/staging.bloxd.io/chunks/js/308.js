/*! For license information please see qj933q.308.cef86968.chunk.js.LICENSE.txt */
export const id = 308;
export const ids = [308];
export const modules = {
  42880: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => rK,
      g: () => uK,
      k: () => aF
    });
    var Ts, ws = Object.defineProperty,
      Ds = (ss, Qs, fs) => ((ss, Qs, fs) => Qs in ss ? ws(ss, Qs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: fs
      }) : ss[Qs] = fs)(ss, "symbol" !== typeof Qs ? Qs + "" : Qs, fs),
      Ks = Object.defineProperty,
      ls = (ss, Qs, fs) => ((ss, Qs, fs) => Qs in ss ? Ks(ss, Qs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: fs
      }) : ss[Qs] = fs)(ss, "symbol" !== typeof Qs ? Qs + "" : Qs, fs),
      Fs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(Fs || {});
    const vs = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Us = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Hs = {},
      as = {};

    function Bs(ss) {
      if (Hs[ss]) return Hs[ss];
      const Qs = globalThis[ss],
        fs = Qs.prototype,
        Ts = ss in vs ? vs[ss] : void 0,
        ws = Boolean(Ts && Ts.every((ss => {
          var Qs, Ts;
          return Boolean(null == (Ts = null == (Qs = Object.getOwnPropertyDescriptor(fs, ss)) ? void 0 : Qs.get) ? void 0 : Ts.toString().includes("[native code]"))
        }))),
        Ds = ss in Us ? Us[ss] : void 0,
        Ks = Boolean(Ds && Ds.every((ss => {
          var Qs;
          return "function" === typeof fs[ss] && (null == (Qs = fs[ss]) ? void 0 : Qs.toString().includes("[native code]"))
        })));
      if (ws && Ks && !globalThis.Zone) return Hs[ss] = Qs.prototype, Qs.prototype;
      try {
        const Ts = document.createElement("iframe");
        Ts.style.display = "none", document.body.appendChild(Ts);
        const ws = Ts.contentWindow;
        if (!ws) return Qs.prototype;
        const Ds = ws[ss].prototype;
        if (!Ds) return Ts.remove(), fs;
        const Ks = navigator.userAgent;
        return Ks.includes("Safari") && !Ks.includes("Chrome") ? (Ts.classList.add("rr-block"), Ts.setAttribute("__rrwebUntaintedMutationObserver", ""), as[ss] = () => Ts.remove()) : Ts.remove(), Hs[ss] = Ds
      } catch {
        return fs
      }
    }
    const Os = {};

    function As(ss, Qs, fs) {
      var Ts, ws;
      const Ds = null == (Ts = Os[ss]) ? void 0 : Ts[fs];
      if (Ds) return Ds.call(Qs);
      const Ks = Bs(ss),
        ls = null == (ws = Object.getOwnPropertyDescriptor(Ks, fs)) ? void 0 : ws.get;
      return ls ? ((Os[ss] || (Os[ss] = {}))[fs] = ls, ls.call(Qs)) : Qs[fs]
    }
    const Ms = {};

    function ys(ss, Qs, fs) {
      const Ts = `${ss}.${String(fs)}`;
      if (Ms[Ts]) return Ms[Ts].bind(Qs);
      const ws = Bs(ss)[fs];
      return "function" !== typeof ws ? Qs[fs] : (Ms[Ts] = ws, ws.bind(Qs))
    }
    let es = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (es = () => (new Date).getTime());
    const ns = {
      ownerDocument: function(ss) {
        return As("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return As("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return As("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return As("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return As("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return As("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return As("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return As("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return As("Node", ss, "previousSibling")
      },
      contains: function(ss, Qs) {
        return ys("Node", ss, "contains")(Qs)
      },
      getRootNode: function(ss) {
        return ys("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? As("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? As("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, Qs) {
        return As("Element", ss, "querySelector")(Qs)
      },
      querySelectorAll: function(ss, Qs) {
        return As("Element", ss, "querySelectorAll")(Qs)
      },
      nowTimestamp: es,
      mutationObserverCtor: function() {
        return [Bs("MutationObserver").constructor, as.MutationObserver ?? (() => {})]
      },
      patch: function(ss, Qs, fs) {
        try {
          if (!(Qs in ss)) return () => {};
          const Ts = ss[Qs],
            ws = fs(Ts);
          return "function" === typeof ws && (ws.prototype = ws.prototype || {}, Object.defineProperties(ws, {
            __rrweb_original__: {
              enumerable: !1,
              value: Ts
            }
          })), ss[Qs] = ws, () => {
            ss[Qs] = Ts
          }
        } catch {
          return () => {}
        }
      }
    };

    function Ns(ss) {
      return ss.nodeType === ss.ELEMENT_NODE
    }

    function cs(ss) {
      const Qs = ss && "host" in ss && "mode" in ss && ns.host(ss) || null;
      return Boolean(Qs && "shadowRoot" in Qs && ns.shadowRoot(Qs) === ss)
    }

    function Gs(ss) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ss)
    }

    function Cs(ss) {
      try {
        const fs = ss.rules || ss.cssRules;
        if (!fs) return null;
        let Ts = ss.href;
        !Ts && ss.ownerNode && (Ts = ss.ownerNode.baseURI);
        const ws = Array.from(fs, (ss => ks(ss, Ts))).join("");
        return (Qs = ws).includes(" background-clip: text;") && !Qs.includes(" -webkit-background-clip: text;") && (Qs = Qs.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Qs
      } catch (fs) {
        return null
      }
      var Qs
    }

    function ks(ss, Qs) {
      if (function(ss) {
          return "styleSheet" in ss
        }(ss)) {
        let Qs;
        try {
          Qs = Cs(ss.styleSheet) || function(ss) {
            const {
              cssText: Qs
            } = ss;
            if (Qs.split('"').length < 3) return Qs;
            const fs = ["@import", `url(${JSON.stringify(ss.href)})`];
            return "" === ss.layerName ? fs.push("layer") : ss.layerName && fs.push(`layer(${ss.layerName})`), ss.supportsText && fs.push(`supports(${ss.supportsText})`), ss.media.length && fs.push(ss.media.mediaText), fs.join(" ") + ";"
          }(ss)
        } catch (fs) {
          Qs = ss.cssText
        }
        return ss.styleSheet.href ? ms(Qs, ss.styleSheet.href) : Qs
      } {
        let fs = ss.cssText;
        return function(ss) {
          return "selectorText" in ss
        }(ss) && ss.selectorText.includes(":") && (fs = function(ss) {
          const Qs = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ss.replace(Qs, "$1\\$2")
        }(fs)), Qs ? ms(fs, Qs) : fs
      }
    }
    class hs {
      constructor() {
        ls(this, "idNodeMap", new Map), ls(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Qs;
        if (!ss) return -1;
        return (null == (Qs = this.getMeta(ss)) ? void 0 : Qs.id) ?? -1
      }
      Wws(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Qs = this.getId(ss);
        this.idNodeMap.delete(Qs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Qs) {
        const fs = Qs.id;
        this.idNodeMap.set(fs, ss), this.nodeMetaMap.set(ss, Qs)
      }
      replace(ss, Qs) {
        const fs = this.Wws(ss);
        if (fs) {
          const ss = this.nodeMetaMap.get(fs);
          ss && this.nodeMetaMap.set(Qs, ss)
        }
        this.idNodeMap.set(ss, Qs)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Zs() {
      return new hs
    }

    function Ls(ss) {
      let {
        element: Qs,
        maskInputOptions: fs,
        tagName: Ts,
        type: ws,
        value: Ds,
        maskInputFn: Ks
      } = ss, ls = Ds || "";
      const Fs = ws && ds(ws);
      return (fs[Ts.toLowerCase()] || Fs && fs[Fs]) && (ls = Ks ? Ks(ls, Qs) : "*".repeat(ls.length)), ls
    }

    function ds(ss) {
      return ss.toLowerCase()
    }
    const ts = "__rrweb_original__";

    function rs(ss) {
      const Qs = ss.type;
      return ss.hasAttribute("data-rr-is-password") ? "password" : Qs ? ds(Qs) : null
    }

    function us(ss, Qs) {
      let fs;
      try {
        fs = new URL(ss, Qs ?? window.location.href)
      } catch (ws) {
        return null
      }
      const Ts = fs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Ts ? void 0 : Ts[1]) ?? null
    }
    const Is = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      ps = /^(?:[a-z+]+:)?\/\//i,
      xs = /^www\..*/i,
      qs = /^(data:)([^,]*),(.*)/i;

    function ms(ss, Qs) {
      return (ss || "").replace(Is, ((ss, fs, Ts, ws, Ds, Ks) => {
        const ls = Ts || Ds || Ks,
          Fs = fs || ws || "";
        if (!ls) return ss;
        if (ps.test(ls) || xs.test(ls)) return `url(${Fs}${ls}${Fs})`;
        if (qs.test(ls)) return `url(${Fs}${ls}${Fs})`;
        if ("/" === ls[0]) return `url(${Fs}${function(ss){let Qs="";return Qs=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Qs=Qs.split("?")[0],Qs}(Qs)+ls}${Fs})`;
        const vs = ls.split("#")[0],
          Us = ls.substring(vs.length),
          Hs = Qs.split("#")[0].split("/"),
          as = vs.split("/");
        Hs.pop();
        for (const Qs of as) "." !== Qs && (".." === Qs ? Hs.pop() : Hs.push(Qs));
        return `url(${Fs}${Hs.join("/")}${Us}${Fs})`
      }))
    }
    const is = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Vs = new RegExp(`${is}|\\b(0)px?`, "g"),
      Es = new RegExp(is, "g");

    function zs(ss) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ss.replace(Es, "") : ss.replace(Vs, "$1")
    }

    function Ys(ss, Qs) {
      return function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = Array.from(Qs.childNodes),
          ws = [];
        let Ds = 0;
        if (Ts.length > 1 && ss && "string" === typeof ss) {
          let Qs = zs(ss, fs);
          const Ks = Qs.length / ss.length;
          for (let ls = 1; ls < Ts.length; ls++)
            if (Ts[ls].textContent && "string" === typeof Ts[ls].textContent) {
              const Fs = zs(Ts[ls].textContent, fs),
                vs = 100;
              let Us = 3;
              for (; Us < Fs.length && (Fs[Us].match(/[a-zA-Z0-9]/) || -1 !== Fs.indexOf(Fs.substring(0, Us), 1)); Us++);
              for (; Us < Fs.length; Us++) {
                let Hs = Fs.substring(0, Us),
                  as = Qs.split(Hs),
                  Bs = -1;
                if (2 === as.length) Bs = as[0].length;
                else if (as.length > 2 && "" === as[0] && "" !== Ts[ls - 1].textContent) Bs = Qs.indexOf(Hs, 1);
                else if (1 === as.length) {
                  if (Hs = Hs.substring(0, Hs.length - 1), as = Qs.split(Hs), as.length <= 1) return ws.push(ss), ws;
                  Us = vs + 1
                } else Us === Fs.length - 1 && (Bs = Qs.indexOf(Hs));
                if (as.length >= 2 && Us > vs) {
                  const ss = Ts[ls - 1].textContent;
                  if (ss && "string" === typeof ss) {
                    const fs = zs(ss).length;
                    Bs = Qs.indexOf(Hs, fs)
                  } - 1 === Bs && (Bs = as[0].length)
                }
                if (-1 !== Bs) {
                  let ls = Math.floor(Bs / Ks);
                  for (; ls > 0 && ls < ss.length;) {
                    if (Ds += 1, Ds > 50 * Ts.length) return ws.push(ss), ws;
                    const Fs = zs(ss.substring(0, ls), fs);
                    if (Fs.length === Bs) {
                      ws.push(ss.substring(0, ls)), ss = ss.substring(ls), Qs = Qs.substring(Bs);
                      break
                    }
                    Fs.length < Bs ? ls += Math.max(1, Math.floor((Bs - Fs.length) / Ks)) : ls -= Math.max(1, Math.floor((Fs.length - Bs) * Ks))
                  }
                  break
                }
              }
            }
        }
        return ws.push(ss), ws
      }(ss, Qs).join("/* rr_split */")
    }
    let gs = 1;
    const bs = new RegExp("[^a-z0-9-_:]");

    function Ws() {
      return gs++
    }
    let Xs, Rs;
    const Ps = /^[^ \t\n\r\u000c]+/,
      os = /^[, \t\n\r\u000c]+/;
    const Ss = new WeakMap;

    function sQ(ss, Qs) {
      return Qs && "" !== Qs.trim() ? fQ(ss, Qs) : Qs
    }

    function QQ(ss) {
      return Boolean("svg" === ss.tagName || ss.ownerSVGElement)
    }

    function fQ(ss, Qs) {
      let fs = Ss.get(ss);
      if (fs || (fs = ss.createElement("a"), Ss.set(ss, fs)), Qs) {
        if (Qs.startsWith("blob:") || Qs.startsWith("data:")) return Qs
      } else Qs = "";
      return fs.setAttribute("href", Qs), fs.href
    }

    function TQ(ss, Qs, fs, Ts) {
      return Ts ? "src" === fs || "href" === fs && ("use" !== Qs || "#" !== Ts[0]) || "xlink:href" === fs && "#" !== Ts[0] || "background" === fs && ["table", "td", "th"].includes(Qs) ? sQ(ss, Ts) : "srcset" === fs ? function(ss, Qs) {
        if ("" === Qs.trim()) return Qs;
        let fs = 0;

        function Ts(ss) {
          let Ts;
          const ws = ss.exec(Qs.substring(fs));
          return ws ? (Ts = ws[0], fs += Ts.length, Ts) : ""
        }
        const ws = [];
        for (; Ts(os), !(fs >= Qs.length);) {
          let Ds = Ts(Ps);
          if ("," === Ds.slice(-1)) Ds = sQ(ss, Ds.substring(0, Ds.length - 1)), ws.push(Ds);
          else {
            let Ts = "";
            Ds = sQ(ss, Ds);
            let Ks = !1;
            for (;;) {
              const ss = Qs.charAt(fs);
              if ("" === ss) {
                ws.push((Ds + Ts).trim());
                break
              }
              if (Ks) ")" === ss && (Ks = !1);
              else {
                if ("," === ss) {
                  fs += 1, ws.push((Ds + Ts).trim());
                  break
                }
                "(" === ss && (Ks = !0)
              }
              Ts += ss, fs += 1
            }
          }
        }
        return ws.join(", ")
      }(ss, Ts) : "style" === fs ? ms(Ts, fQ(ss)) : "object" === Qs && "data" === fs ? sQ(ss, Ts) : Ts : Ts
    }

    function wQ(ss, Qs, fs) {
      return ["video", "audio"].includes(ss) && "autoplay" === ds(Qs)
    }

    function DQ(ss, Qs, fs) {
      if (!ss) return !1;
      if (ss.nodeType !== ss.ELEMENT_NODE) return !!fs && DQ(ns.parentNode(ss), Qs, fs);
      for (let Ts = ss.classList.length; Ts--;) {
        const fs = ss.classList[Ts];
        if (Qs.test(fs)) return !0
      }
      return !!fs && DQ(ns.parentNode(ss), Qs, fs)
    }

    function KQ(ss, Qs, fs, Ts) {
      let ws;
      if (Ns(ss)) {
        if (ws = ss, !ns.childNodes(ws).length) return !1
      } else {
        if (null === ns.parentElement(ss)) return !1;
        ws = ns.parentElement(ss)
      }
      try {
        if ("string" === typeof Qs) {
          if (Ts) {
            if (ws.closest(`.${Qs}`)) return !0
          } else if (ws.classList.contains(Qs)) return !0
        } else if (DQ(ws, Qs, Ts)) return !0;
        if (fs)
          if (Ts) {
            if (ws.closest(fs)) return !0
          } else if (ws.matches(fs)) return !0
      } catch (Ds) {}
      return !1
    }

    function lQ(ss, Qs) {
      const {
        doc: fs,
        mirror: Ts,
        blockClass: ws,
        blockSelector: Ds,
        needsMask: Ks,
        inlineStylesheet: ls,
        maskInputOptions: vs = {},
        maskTextFn: Us,
        maskInputFn: Hs,
        dataURLOptions: as = {},
        inlineImages: Bs,
        recordCanvas: Os,
        keepIframeSrcFn: As,
        newlyAddedElement: Ms = !1,
        cssCaptured: ys = !1
      } = Qs, es = function(ss, Qs) {
        if (!Qs.hasNode(ss)) return;
        const fs = Qs.getId(ss);
        return 1 === fs ? void 0 : fs
      }(fs, Ts);
      switch (ss.nodeType) {
        case ss.DOCUMENT_NODE:
          return "CSS1Compat" !== ss.compatMode ? {
            type: Fs.Document,
            childNodes: [],
            compatMode: ss.compatMode
          } : {
            type: Fs.Document,
            childNodes: []
          };
        case ss.DOCUMENT_TYPE_NODE:
          return {
            type: Fs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: es
          };
        case ss.ELEMENT_NODE:
          return function(ss, Qs) {
            const {
              doc: fs,
              blockClass: Ts,
              blockSelector: ws,
              inlineStylesheet: Ds,
              maskInputOptions: Ks = {},
              maskInputFn: ls,
              dataURLOptions: vs = {},
              inlineImages: Us,
              recordCanvas: Hs,
              keepIframeSrcFn: as,
              newlyAddedElement: Bs = !1,
              rootId: Os
            } = Qs, As = function(ss, Qs, fs) {
              try {
                if ("string" === typeof Qs) {
                  if (ss.classList.contains(Qs)) return !0
                } else
                  for (let fs = ss.classList.length; fs--;) {
                    const Ts = ss.classList[fs];
                    if (Qs.test(Ts)) return !0
                  }
                if (fs) return ss.matches(fs)
              } catch (Ts) {}
              return !1
            }(ss, Ts, ws), Ms = function(ss) {
              if (ss instanceof HTMLFormElement) return "form";
              const Qs = ds(ss.tagName);
              return bs.test(Qs) ? "div" : Qs
            }(ss);
            let ys = {};
            const es = ss.attributes.length;
            for (let Fs = 0; Fs < es; Fs++) {
              const Qs = ss.attributes[Fs];
              wQ(Ms, Qs.name, Qs.value) || (ys[Qs.name] = TQ(fs, Ms, ds(Qs.name), Qs.value))
            }
            if ("link" === Ms && Ds) {
              const Qs = Array.from(fs.styleSheets).find((Qs => Qs.href === ss.href));
              let Ts = null;
              Qs && (Ts = Cs(Qs)), Ts && (delete ys.rel, delete ys.href, ys._cssText = Ts)
            }
            if ("style" === Ms && ss.sheet) {
              let Qs = Cs(ss.sheet);
              Qs && (ss.childNodes.length > 1 && (Qs = Ys(Qs, ss)), ys._cssText = Qs)
            }
            if (["input", "textarea", "select"].includes(Ms)) {
              const Qs = ss.value,
                fs = ss.checked;
              "radio" !== ys.type && "checkbox" !== ys.type && "submit" !== ys.type && "button" !== ys.type && Qs ? ys.value = Ls({
                element: ss,
                type: rs(ss),
                tagName: Ms,
                value: Qs,
                maskInputOptions: Ks,
                maskInputFn: ls
              }) : fs && (ys.checked = fs)
            }
            "option" === Ms && (ss.selected && !Ks.select ? ys.selected = !0 : delete ys.selected);
            "dialog" === Ms && ss.open && (ys.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Ms && Hs)
              if ("2d" === ss.__context)(function(ss) {
                const Qs = ss.getContext("2d");
                if (!Qs) return !0;
                for (let fs = 0; fs < ss.width; fs += 50)
                  for (let Ts = 0; Ts < ss.height; Ts += 50) {
                    const ws = Qs.getImageData,
                      Ds = ts in ws ? ws[ts] : ws;
                    if (new Uint32Array(Ds.call(Qs, fs, Ts, Math.min(50, ss.width - fs), Math.min(50, ss.height - Ts)).data.buffer).some((ss => 0 !== ss))) return !1
                  }
                return !0
              })(ss) || (ys.rr_dataURL = ss.toDataURL(vs.type, vs.quality));
              else if (!("__context" in ss)) {
              const Qs = ss.toDataURL(vs.type, vs.quality),
                Ts = fs.createElement("canvas");
              Ts.width = ss.width, Ts.height = ss.height;
              Qs !== Ts.toDataURL(vs.type, vs.quality) && (ys.rr_dataURL = Qs)
            }
            if ("img" === Ms && Us) {
              Xs || (Xs = fs.createElement("canvas"), Rs = Xs.getContext("2d"));
              const Qs = ss,
                Ts = Qs.currentSrc || Qs.getAttribute("src") || "<unknown-src>",
                ws = Qs.crossOrigin,
                Ds = () => {
                  Qs.removeEventListener("load", Ds);
                  try {
                    Xs.width = Qs.naturalWidth, Xs.height = Qs.naturalHeight, Rs.drawImage(Qs, 0, 0), ys.rr_dataURL = Xs.toDataURL(vs.type, vs.quality)
                  } catch (ss) {
                    if ("anonymous" !== Qs.crossOrigin) return Qs.crossOrigin = "anonymous", void(Qs.complete && 0 !== Qs.naturalWidth ? Ds() : Qs.addEventListener("load", Ds));
                    console.warn(`Cannot inline img src=${Ts}! Error: ${ss}`)
                  }
                  "anonymous" === Qs.crossOrigin && (ws ? ys.crossOrigin = ws : Qs.removeAttribute("crossorigin"))
                };
              Qs.complete && 0 !== Qs.naturalWidth ? Ds() : Qs.addEventListener("load", Ds)
            }
            if (["audio", "video"].includes(Ms)) {
              const Qs = ys;
              Qs.rr_mediaState = ss.paused ? "paused" : "played", Qs.rr_mediaCurrentTime = ss.currentTime, Qs.rr_mediaPlaybackRate = ss.playbackRate, Qs.rr_mediaMuted = ss.muted, Qs.rr_mediaLoop = ss.loop, Qs.rr_mediaVolume = ss.volume
            }
            Bs || (ss.scrollLeft && (ys.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (ys.rr_scrollTop = ss.scrollTop));
            if (As) {
              const {
                width: Qs,
                height: fs
              } = ss.getBoundingClientRect();
              ys = {
                class: ys.class,
                rr_width: `${Qs}px`,
                rr_height: `${fs}px`
              }
            }
            "iframe" !== Ms || as(ys.src) || (ss.contentDocument || (ys.rr_src = ys.src), delete ys.src);
            let ns;
            try {
              customElements.get(Ms) && (ns = !0)
            } catch (Ns) {}
            return {
              type: Fs.Element,
              tagName: Ms,
              attributes: ys,
              childNodes: [],
              isSVG: QQ(ss) || void 0,
              needBlock: As,
              rootId: Os,
              isCustom: ns
            }
          }(ss, {
            doc: fs,
            blockClass: ws,
            blockSelector: Ds,
            inlineStylesheet: ls,
            maskInputOptions: vs,
            maskInputFn: Hs,
            dataURLOptions: as,
            inlineImages: Bs,
            recordCanvas: Os,
            keepIframeSrcFn: As,
            newlyAddedElement: Ms,
            rootId: es
          });
        case ss.TEXT_NODE:
          return function(ss, Qs) {
            const {
              needsMask: fs,
              maskTextFn: Ts,
              rootId: ws,
              cssCaptured: Ds
            } = Qs, Ks = ns.parentNode(ss), ls = Ks && Ks.tagName;
            let vs = "";
            const Us = "STYLE" === ls || void 0,
              Hs = "SCRIPT" === ls || void 0;
            Hs ? vs = "SCRIPT_PLACEHOLDER" : Ds || (vs = ns.textContent(ss), Us && vs && (vs = ms(vs, fQ(Qs.doc))));
            !Us && !Hs && vs && fs && (vs = Ts ? Ts(vs, ns.parentElement(ss)) : vs.replace(/[\S]/g, "*"));
            return {
              type: Fs.Text,
              textContent: vs || "",
              rootId: ws
            }
          }(ss, {
            doc: fs,
            needsMask: Ks,
            maskTextFn: Us,
            rootId: es,
            cssCaptured: ys
          });
        case ss.CDATA_SECTION_NODE:
          return {
            type: Fs.CDATA, textContent: "", rootId: es
          };
        case ss.COMMENT_NODE:
          return {
            type: Fs.Comment, textContent: ns.textContent(ss) || "", rootId: es
          };
        default:
          return !1
      }
    }

    function FQ(ss) {
      return void 0 === ss || null === ss ? "" : ss.toLowerCase()
    }

    function vQ(ss) {
      return !0 === ss || "all" === ss ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === ss,
        headMetaDescKeywords: "all" === ss,
        headTitleMutations: "all" === ss
      } : ss || {}
    }

    function UQ(ss, Qs) {
      const {
        doc: fs,
        mirror: Ts,
        blockClass: ws,
        blockSelector: Ds,
        maskTextClass: Ks,
        maskTextSelector: ls,
        skipChild: vs = !1,
        inlineStylesheet: Us = !0,
        maskInputOptions: Hs = {},
        maskTextFn: as,
        maskInputFn: Bs,
        slimDOMOptions: Os,
        dataURLOptions: As = {},
        inlineImages: Ms = !1,
        recordCanvas: ys = !1,
        onSerialize: es,
        onIframeLoad: Cs,
        iframeLoadTimeout: ks = 5e3,
        onStylesheetLoad: hs,
        stylesheetLoadTimeout: Zs = 5e3,
        keepIframeSrcFn: Ls = () => !1,
        newlyAddedElement: ds = !1,
        cssCaptured: ts = !1
      } = Qs;
      let {
        needsMask: rs
      } = Qs, {
        preserveWhiteSpace: Is = !0
      } = Qs;
      if (!rs) {
        rs = KQ(ss, Ks, ls, void 0 === rs)
      }
      const ps = lQ(ss, {
        doc: fs,
        mirror: Ts,
        blockClass: ws,
        blockSelector: Ds,
        needsMask: rs,
        inlineStylesheet: Us,
        maskInputOptions: Hs,
        maskTextFn: as,
        maskInputFn: Bs,
        dataURLOptions: As,
        inlineImages: Ms,
        recordCanvas: ys,
        keepIframeSrcFn: Ls,
        newlyAddedElement: ds,
        cssCaptured: ts
      });
      if (!ps) return console.warn(ss, "not serialized"), null;
      let xs;
      xs = Ts.hasNode(ss) ? Ts.getId(ss) : function(ss, Qs) {
        if (Qs.comment && ss.type === Fs.Comment) return !0;
        if (ss.type === Fs.Element) {
          if (Qs.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === us(ss.attributes.href))) return !0;
          if (Qs.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (FQ(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === FQ(ss.attributes.name) || "icon" === FQ(ss.attributes.rel) || "apple-touch-icon" === FQ(ss.attributes.rel) || "shortcut icon" === FQ(ss.attributes.rel)))) return !0;
          if ("meta" === ss.tagName) {
            if (Qs.headMetaDescKeywords && FQ(ss.attributes.name).match(/^description|keywords$/)) return !0;
            if (Qs.headMetaSocial && (FQ(ss.attributes.property).match(/^(og|twitter|fb):/) || FQ(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === FQ(ss.attributes.name))) return !0;
            if (Qs.headMetaRobots && ("robots" === FQ(ss.attributes.name) || "googlebot" === FQ(ss.attributes.name) || "bingbot" === FQ(ss.attributes.name))) return !0;
            if (Qs.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
            if (Qs.headMetaAuthorship && ("author" === FQ(ss.attributes.name) || "generator" === FQ(ss.attributes.name) || "framework" === FQ(ss.attributes.name) || "publisher" === FQ(ss.attributes.name) || "progid" === FQ(ss.attributes.name) || FQ(ss.attributes.property).match(/^article:/) || FQ(ss.attributes.property).match(/^product:/))) return !0;
            if (Qs.headMetaVerification && ("google-site-verification" === FQ(ss.attributes.name) || "yandex-verification" === FQ(ss.attributes.name) || "csrf-token" === FQ(ss.attributes.name) || "p:domain_verify" === FQ(ss.attributes.name) || "verify-v1" === FQ(ss.attributes.name) || "verification" === FQ(ss.attributes.name) || "shopify-checkout-api-token" === FQ(ss.attributes.name))) return !0
          }
        }
        return !1
      }(ps, Os) || !Is && ps.type === Fs.Text && !ps.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ws();
      const qs = Object.assign(ps, {
        id: xs
      });
      if (Ts.add(ss, qs), -2 === xs) return null;
      es && es(ss);
      let ms = !vs;
      if (qs.type === Fs.Element) {
        ms = ms && !qs.needBlock, delete qs.needBlock;
        const Qs = ns.shadowRoot(ss);
        Qs && Gs(Qs) && (qs.isShadowHost = !0)
      }
      if ((qs.type === Fs.Document || qs.type === Fs.Element) && ms) {
        Os.headWhitespace && qs.type === Fs.Element && "head" === qs.tagName && (Is = !1);
        const Qs = {
          doc: fs,
          mirror: Ts,
          blockClass: ws,
          blockSelector: Ds,
          needsMask: rs,
          maskTextClass: Ks,
          maskTextSelector: ls,
          skipChild: vs,
          inlineStylesheet: Us,
          maskInputOptions: Hs,
          maskTextFn: as,
          maskInputFn: Bs,
          slimDOMOptions: Os,
          dataURLOptions: As,
          inlineImages: Ms,
          recordCanvas: ys,
          preserveWhiteSpace: Is,
          onSerialize: es,
          onIframeLoad: Cs,
          iframeLoadTimeout: ks,
          onStylesheetLoad: hs,
          stylesheetLoadTimeout: Zs,
          keepIframeSrcFn: Ls,
          cssCaptured: !1
        };
        if (qs.type === Fs.Element && "textarea" === qs.tagName && void 0 !== qs.attributes.value);
        else {
          qs.type === Fs.Element && void 0 !== qs.attributes._cssText && "string" === typeof qs.attributes._cssText && (Qs.cssCaptured = !0);
          for (const fs of Array.from(ns.childNodes(ss))) {
            const ss = UQ(fs, Qs);
            ss && qs.childNodes.push(ss)
          }
        }
        let cs = null;
        if (Ns(ss) && (cs = ns.shadowRoot(ss)))
          for (const ss of Array.from(ns.childNodes(cs))) {
            const fs = UQ(ss, Qs);
            fs && (Gs(cs) && (fs.isShadow = !0), qs.childNodes.push(fs))
          }
      }
      const is = ns.parentNode(ss);
      return is && cs(is) && Gs(is) && (qs.isShadow = !0), qs.type === Fs.Element && "iframe" === qs.tagName && function(ss, Qs, fs) {
        const Ts = ss.contentWindow;
        if (!Ts) return;
        let ws, Ds = !1;
        try {
          ws = Ts.document.readyState
        } catch (ls) {
          return
        }
        if ("complete" !== ws) {
          const Ts = setTimeout((() => {
            Ds || (Qs(), Ds = !0)
          }), fs);
          return void ss.addEventListener("load", (() => {
            clearTimeout(Ts), Ds = !0, Qs()
          }))
        }
        const Ks = "about:blank";
        if (Ts.location.href !== Ks || ss.src === Ks || "" === ss.src) return setTimeout(Qs, 0), ss.addEventListener("load", Qs);
        ss.addEventListener("load", Qs)
      }(ss, (() => {
        const Qs = ss.contentDocument;
        if (Qs && Cs) {
          const fs = UQ(Qs, {
            doc: Qs,
            mirror: Ts,
            blockClass: ws,
            blockSelector: Ds,
            needsMask: rs,
            maskTextClass: Ks,
            maskTextSelector: ls,
            skipChild: !1,
            inlineStylesheet: Us,
            maskInputOptions: Hs,
            maskTextFn: as,
            maskInputFn: Bs,
            slimDOMOptions: Os,
            dataURLOptions: As,
            inlineImages: Ms,
            recordCanvas: ys,
            preserveWhiteSpace: Is,
            onSerialize: es,
            onIframeLoad: Cs,
            iframeLoadTimeout: ks,
            onStylesheetLoad: hs,
            stylesheetLoadTimeout: Zs,
            keepIframeSrcFn: Ls
          });
          fs && Cs(ss, fs)
        }
      }), ks), qs.type === Fs.Element && "link" === qs.tagName && "string" === typeof qs.attributes.rel && ("stylesheet" === qs.attributes.rel || "preload" === qs.attributes.rel && "string" === typeof qs.attributes.href && "css" === us(qs.attributes.href)) && function(ss, Qs, fs) {
        let Ts, ws = !1;
        try {
          Ts = ss.sheet
        } catch (Ks) {
          return
        }
        if (Ts) return;
        const Ds = setTimeout((() => {
          ws || (Qs(), ws = !0)
        }), fs);
        ss.addEventListener("load", (() => {
          clearTimeout(Ds), ws = !0, Qs()
        }))
      }(ss, (() => {
        if (hs) {
          const Qs = UQ(ss, {
            doc: fs,
            mirror: Ts,
            blockClass: ws,
            blockSelector: Ds,
            needsMask: rs,
            maskTextClass: Ks,
            maskTextSelector: ls,
            skipChild: !1,
            inlineStylesheet: Us,
            maskInputOptions: Hs,
            maskTextFn: as,
            maskInputFn: Bs,
            slimDOMOptions: Os,
            dataURLOptions: As,
            inlineImages: Ms,
            recordCanvas: ys,
            preserveWhiteSpace: Is,
            onSerialize: es,
            onIframeLoad: Cs,
            iframeLoadTimeout: ks,
            onStylesheetLoad: hs,
            stylesheetLoadTimeout: Zs,
            keepIframeSrcFn: Ls
          });
          Qs && hs(ss, Qs)
        }
      }), Zs), qs
    }
    const HQ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      aQ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ss) {
            ss.params.match(HQ) && (ss.params = ss.params.replace(HQ, "$1-$2"))
          }
        })
      },
      BQ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ss = [];
          return {
            Rule: function(Qs) {
              -1 === ss.indexOf(Qs) && (ss.push(Qs), Qs.selectors.forEach((function(ss) {
                ss.includes(":hover") && (Qs.selector += ",\n" + ss.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function OQ(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function AQ(ss) {
      if (ss.__esModule) return ss;
      var Qs = ss.default;
      if ("function" == typeof Qs) {
        var fs = function ss() {
          return this instanceof ss ? Reflect.construct(Qs, arguments, this.constructor) : Qs.apply(this, arguments)
        };
        fs.prototype = Qs.prototype
      } else fs = {};
      return Object.defineProperty(fs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(Qs) {
        var Ts = Object.getOwnPropertyDescriptor(ss, Qs);
        Object.defineProperty(fs, Qs, Ts.get ? Ts : {
          enumerable: !0,
          get: function() {
            return ss[Qs]
          }
        })
      })), fs
    }
    var MQ, yQ = {
      exports: {}
    };

    function eQ() {
      if (MQ) return yQ.exports;
      MQ = 1;
      var ss = String,
        Qs = function() {
          return {
            isColorSupported: !1,
            reset: ss,
            bold: ss,
            dim: ss,
            italic: ss,
            underline: ss,
            inverse: ss,
            hidden: ss,
            strikethrough: ss,
            black: ss,
            red: ss,
            green: ss,
            yellow: ss,
            blue: ss,
            magenta: ss,
            cyan: ss,
            white: ss,
            gray: ss,
            bgBlack: ss,
            bgRed: ss,
            bgGreen: ss,
            bgYellow: ss,
            bgBlue: ss,
            bgMagenta: ss,
            bgCyan: ss,
            bgWhite: ss
          }
        };
      return yQ.exports = Qs(), yQ.exports.createColors = Qs, yQ.exports
    }
    const nQ = AQ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var NQ, cQ;

    function GQ() {
      if (cQ) return NQ;
      cQ = 1;
      let ss = eQ(),
        Qs = nQ;
      class fs extends Error {
        constructor(ss, Qs, Ts, ws, Ds, Ks) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Ds && (this.file = Ds), ws && (this.source = ws), Ks && (this.plugin = Ks), "undefined" !== typeof Qs && "undefined" !== typeof Ts && ("number" === typeof Qs ? (this.line = Qs, this.column = Ts) : (this.line = Qs.line, this.column = Qs.column, this.endLine = Ts.line, this.endColumn = Ts.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, fs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(fs) {
          if (!this.source) return "";
          let Ts = this.source;
          null == fs && (fs = ss.isColorSupported), Qs && fs && (Ts = Qs(Ts));
          let ws, Ds, Ks = Ts.split(/\r?\n/),
            ls = Math.max(this.line - 3, 0),
            Fs = Math.min(this.line + 2, Ks.length),
            vs = String(Fs).length;
          if (fs) {
            let {
              bold: Qs,
              gray: fs,
              red: Ts
            } = ss.createColors(!0);
            ws = ss => Qs(Ts(ss)), Ds = ss => fs(ss)
          } else ws = Ds = ss => ss;
          return Ks.slice(ls, Fs).map(((ss, Qs) => {
            let fs = ls + 1 + Qs,
              Ts = " " + (" " + fs).slice(-vs) + " | ";
            if (fs === this.line) {
              let Qs = Ds(Ts.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ws(">") + Ds(Ts) + ss + "\n " + Qs + ws("^")
            }
            return " " + Ds(Ts) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return NQ = fs, fs.default = fs, NQ
    }
    var jQ, CQ, kQ, hQ, ZQ, LQ, dQ, tQ, JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ, VQ, EQ, zQ, YQ, gQ, bQ, WQ, XQ, RQ, PQ, oQ, SQ, sf, Qf, ff, Tf, wf, Df, Kf, lf, Ff, vf, Uf, Hf, af, Bf, Of, Af, Mf, yf, ef, nf, Nf, Gf, jf, Cf, kf = {};

    function hf() {
      return jQ || (jQ = 1, kf.isClean = Symbol("isClean"), kf.my = Symbol("my")), kf
    }

    function Zf() {
      if (kQ) return CQ;
      kQ = 1;
      const ss = {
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
      class Qs {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, Qs) {
          let fs = "@" + ss.name,
            Ts = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? fs += ss.raws.afterName : Ts && (fs += " "), ss.nodes) this.block(ss, fs + Ts);
          else {
            let ws = (ss.raws.between || "") + (Qs ? ";" : "");
            this.builder(fs + Ts + ws, ss)
          }
        }
        beforeAfter(ss, Qs) {
          let fs;
          fs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Qs ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let Ts = ss.parent,
            ws = 0;
          for (; Ts && "root" !== Ts.type;) ws += 1, Ts = Ts.parent;
          if (fs.includes("\n")) {
            let Qs = this.raw(ss, null, "indent");
            if (Qs.length)
              for (let ss = 0; ss < ws; ss++) fs += Qs
          }
          return fs
        }
        block(ss, Qs) {
          let fs, Ts = this.raw(ss, "between", "beforeOpen");
          this.builder(Qs + Ts + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), fs = this.raw(ss, "after")) : fs = this.raw(ss, "after", "emptyBody"), fs && this.builder(fs), this.builder("}", ss, "end")
        }
        body(ss) {
          let Qs = ss.nodes.length - 1;
          for (; Qs > 0 && "comment" === ss.nodes[Qs].type;) Qs -= 1;
          let fs = this.raw(ss, "semicolon");
          for (let Ts = 0; Ts < ss.nodes.length; Ts++) {
            let ws = ss.nodes[Ts],
              Ds = this.raw(ws, "before");
            Ds && this.builder(Ds), this.stringify(ws, Qs !== Ts || fs)
          }
        }
        comment(ss) {
          let Qs = this.raw(ss, "left", "commentLeft"),
            fs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + Qs + ss.text + fs + "*/", ss)
        }
        decl(ss, Qs) {
          let fs = this.raw(ss, "between", "colon"),
            Ts = ss.prop + fs + this.rawValue(ss, "value");
          ss.important && (Ts += ss.raws.important || " !important"), Qs && (Ts += ";"), this.builder(Ts, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(Qs, fs, Ts) {
          let ws;
          if (Ts || (Ts = fs), fs && (ws = Qs.raws[fs], "undefined" !== typeof ws)) return ws;
          let Ds = Qs.parent;
          if ("before" === Ts) {
            if (!Ds || "root" === Ds.type && Ds.first === Qs) return "";
            if (Ds && "document" === Ds.type) return ""
          }
          if (!Ds) return ss[Ts];
          let Ks = Qs.root();
          if (Ks.rawCache || (Ks.rawCache = {}), "undefined" !== typeof Ks.rawCache[Ts]) return Ks.rawCache[Ts];
          if ("before" === Ts || "after" === Ts) return this.beforeAfter(Qs, Ts);
          {
            let ss = "raw" + ((ls = Ts)[0].toUpperCase() + ls.slice(1));
            this[ss] ? ws = this[ss](Ks, Qs) : Ks.walk((ss => {
              if (ws = ss.raws[fs], "undefined" !== typeof ws) return !1
            }))
          }
          var ls;
          return "undefined" === typeof ws && (ws = ss[Ts]), Ks.rawCache[Ts] = ws, ws
        }
        rawBeforeClose(ss) {
          let Qs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Qs = ss.raws.after, Qs.includes("\n") && (Qs = Qs.replace(/[^\n]+$/, "")), !1
          })), Qs && (Qs = Qs.replace(/\S/g, "")), Qs
        }
        rawBeforeComment(ss, Qs) {
          let fs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return fs = ss.raws.before, fs.includes("\n") && (fs = fs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof fs ? fs = this.raw(Qs, null, "beforeDecl") : fs && (fs = fs.replace(/\S/g, "")), fs
        }
        rawBeforeDecl(ss, Qs) {
          let fs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return fs = ss.raws.before, fs.includes("\n") && (fs = fs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof fs ? fs = this.raw(Qs, null, "beforeRule") : fs && (fs = fs.replace(/\S/g, "")), fs
        }
        rawBeforeOpen(ss) {
          let Qs;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (Qs = ss.raws.between, "undefined" !== typeof Qs)) return !1
          })), Qs
        }
        rawBeforeRule(ss) {
          let Qs;
          return ss.walk((fs => {
            if (fs.nodes && (fs.parent !== ss || ss.first !== fs) && "undefined" !== typeof fs.raws.before) return Qs = fs.raws.before, Qs.includes("\n") && (Qs = Qs.replace(/[^\n]+$/, "")), !1
          })), Qs && (Qs = Qs.replace(/\S/g, "")), Qs
        }
        rawColon(ss) {
          let Qs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return Qs = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), Qs
        }
        rawEmptyBody(ss) {
          let Qs;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (Qs = ss.raws.after, "undefined" !== typeof Qs)) return !1
          })), Qs
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let Qs;
          return ss.walk((fs => {
            let Ts = fs.parent;
            if (Ts && Ts !== ss && Ts.parent && Ts.parent === ss && "undefined" !== typeof fs.raws.before) {
              let ss = fs.raws.before.split("\n");
              return Qs = ss[ss.length - 1], Qs = Qs.replace(/\S/g, ""), !1
            }
          })), Qs
        }
        rawSemicolon(ss) {
          let Qs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Qs = ss.raws.semicolon, "undefined" !== typeof Qs)) return !1
          })), Qs
        }
        rawValue(ss, Qs) {
          let fs = ss[Qs],
            Ts = ss.raws[Qs];
          return Ts && Ts.value === fs ? Ts.raw : fs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, Qs) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, Qs)
        }
      }
      return CQ = Qs, Qs.default = Qs, CQ
    }

    function Lf() {
      if (ZQ) return hQ;
      ZQ = 1;
      let ss = Zf();

      function Qs(Qs, fs) {
        new ss(fs).stringify(Qs)
      }
      return hQ = Qs, Qs.default = Qs, hQ
    }

    function df() {
      if (dQ) return LQ;
      dQ = 1;
      let {
        isClean: ss,
        my: Qs
      } = hf(), fs = GQ(), Ts = Zf(), ws = Lf();

      function Ds(ss, Qs) {
        let fs = new ss.constructor;
        for (let Ts in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, Ts)) continue;
          if ("proxyCache" === Ts) continue;
          let ws = ss[Ts],
            Ks = typeof ws;
          "parent" === Ts && "object" === Ks ? Qs && (fs[Ts] = Qs) : "source" === Ts ? fs[Ts] = ws : Array.isArray(ws) ? fs[Ts] = ws.map((ss => Ds(ss, fs))) : ("object" === Ks && null !== ws && (ws = Ds(ws)), fs[Ts] = ws)
        }
        return fs
      }
      class Ks {
        constructor() {
          let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[Qs] = !0;
          for (let ss in fs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let Qs of fs[ss]) "function" === typeof Qs.clone ? this.append(Qs.clone()) : this.append(Qs)
            } else this[ss] = fs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let Qs = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Qs.input.from}:${Qs.start.line}:${Qs.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Qs in ss) this[Qs] = ss[Qs];
          return this
        }
        before(ss) {
          return this.parent.insertBefore(this, ss), this
        }
        cleanRaws(ss) {
          delete this.raws.before, delete this.raws.after, ss || delete this.raws.between
        }
        clone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qs = Ds(this);
          for (let fs in ss) Qs[fs] = ss[fs];
          return Qs
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qs = this.clone(ss);
          return this.parent.insertAfter(this, Qs), Qs
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qs = this.clone(ss);
          return this.parent.insertBefore(this, Qs), Qs
        }
        error(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: fs,
              start: Ts
            } = this.rangeBy(Qs);
            return this.source.input.error(ss, {
              column: Ts.column,
              line: Ts.line
            }, {
              column: fs.column,
              line: fs.line
            }, Qs)
          }
          return new fs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, Qs) => "proxyOf" === Qs ? ss : "root" === Qs ? () => ss.root().toProxy() : ss[Qs],
            set: (ss, Qs, fs) => (ss[Qs] === fs || (ss[Qs] = fs, "prop" !== Qs && "value" !== Qs && "name" !== Qs && "params" !== Qs && "important" !== Qs && "text" !== Qs || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let Qs = this;
            for (; Qs = Qs.parent;) Qs[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, Qs) {
          let fs = this.source.start;
          if (ss.index) fs = this.positionInside(ss.index, Qs);
          else if (ss.word) {
            let Ts = (Qs = this.toString()).indexOf(ss.word); - 1 !== Ts && (fs = this.positionInside(Ts, Qs))
          }
          return fs
        }
        positionInside(ss, Qs) {
          let fs = Qs || this.toString(),
            Ts = this.source.start.column,
            ws = this.source.start.line;
          for (let Ds = 0; Ds < ss; Ds++) "\n" === fs[Ds] ? (Ts = 1, ws += 1) : Ts += 1;
          return {
            column: Ts,
            line: ws
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let Qs = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            fs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Qs.column + 1,
              line: Qs.line
            };
          if (ss.word) {
            let Ts = this.toString(),
              ws = Ts.indexOf(ss.word); - 1 !== ws && (Qs = this.positionInside(ws, Ts), fs = this.positionInside(ws + ss.word.length, Ts))
          } else ss.start ? Qs = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (Qs = this.positionInside(ss.index)), ss.end ? fs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? fs = this.positionInside(ss.endIndex) : ss.index && (fs = this.positionInside(ss.index + 1));
          return (fs.line < Qs.line || fs.line === Qs.line && fs.column <= Qs.column) && (fs = {
            column: Qs.column + 1,
            line: Qs.line
          }), {
            end: fs,
            start: Qs
          }
        }
        raw(ss, Qs) {
          return (new Ts).raw(this, ss, Qs)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Ts = this,
              ws = !1;
            for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
            for (let ss of Qs) ss === this ? ws = !0 : ws ? (this.parent.insertAfter(Ts, ss), Ts = ss) : this.parent.insertBefore(Ts, ss);
            ws || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, Qs) {
          let fs = {},
            Ts = null == Qs;
          Qs = Qs || new Map;
          let ws = 0;
          for (let Ds in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ds)) continue;
            if ("parent" === Ds || "proxyCache" === Ds) continue;
            let ss = this[Ds];
            if (Array.isArray(ss)) fs[Ds] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Qs) : ss));
            else if ("object" === typeof ss && ss.toJSON) fs[Ds] = ss.toJSON(null, Qs);
            else if ("source" === Ds) {
              let Ts = Qs.get(ss.input);
              null == Ts && (Ts = ws, Qs.set(ss.input, ws), ws++), fs[Ds] = {
                end: ss.end,
                inputId: Ts,
                start: ss.start
              }
            } else fs[Ds] = ss
          }
          return Ts && (fs.inputs = [...Qs.keys()].map((ss => ss.toJSON()))), fs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ws;
          ss.stringify && (ss = ss.stringify);
          let Qs = "";
          return ss(this, (ss => {
            Qs += ss
          })), Qs
        }
        warn(ss, Qs, fs) {
          let Ts = {
            node: this
          };
          for (let ws in fs) Ts[ws] = fs[ws];
          return ss.warn(Qs, Ts)
        }
        get proxyOf() {
          return this
        }
      }
      return LQ = Ks, Ks.default = Ks, LQ
    }

    function tf() {
      if (JQ) return tQ;
      JQ = 1;
      let ss = df();
      class Qs extends ss {
        constructor(ss) {
          ss && "undefined" !== typeof ss.value && "string" !== typeof ss.value && (ss = {
            ...ss,
            value: String(ss.value)
          }), super(ss), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return tQ = Qs, Qs.default = Qs, tQ
    }

    function Jf() {
      if (uQ) return rQ;
      uQ = 1;
      return rQ = {
        nanoid: function() {
          let ss = "",
            Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Qs--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let fs = "",
              Ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qs;
            for (; Ts--;) fs += ss[Math.random() * ss.length | 0];
            return fs
          }
        }
      }, rQ
    }

    function rf() {
      if (pQ) return IQ;
      pQ = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Qs
      } = nQ, {
        existsSync: fs,
        readFileSync: Ts
      } = nQ, {
        dirname: ws,
        join: Ds
      } = nQ;
      class Ks {
        constructor(ss, Qs) {
          if (!1 === Qs.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let fs = Qs.map ? Qs.map.prev : void 0,
            Ts = this.loadMap(Qs.from, fs);
          !this.mapFile && Qs.from && (this.mapFile = Qs.from), this.mapFile && (this.root = ws(this.mapFile)), Ts && (this.text = Ts)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return Qs = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Qs, "base64").toString() : window.atob(Qs);
          var Qs;
          let fs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + fs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let Qs = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Qs) return;
          let fs = ss.lastIndexOf(Qs.pop()),
            Ts = ss.indexOf("*/", fs);
          fs > -1 && Ts > -1 && (this.annotation = this.getAnnotationURL(ss.substring(fs, Ts)))
        }
        loadFile(ss) {
          if (this.root = ws(ss), fs(ss)) return this.mapFile = ss, Ts(ss, "utf-8").toString().trim()
        }
        loadMap(fs, Ts) {
          if (!1 === Ts) return !1;
          if (Ts) {
            if ("string" === typeof Ts) return Ts;
            if ("function" !== typeof Ts) {
              if (Ts instanceof ss) return Qs.fromSourceMap(Ts).toString();
              if (Ts instanceof Qs) return Ts.toString();
              if (this.isMap(Ts)) return JSON.stringify(Ts);
              throw new Error("Unsupported previous source map format: " + Ts.toString())
            } {
              let ss = Ts(fs);
              if (ss) {
                let Qs = this.loadFile(ss);
                if (!Qs) throw new Error("Unable to load previous source map: " + ss.toString());
                return Qs
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return fs && (ss = Ds(ws(fs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, Qs) {
          return !!ss && ss.substr(0, Qs.length) === Qs
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return IQ = Ks, Ks.default = Ks, IQ
    }

    function uf() {
      if (qQ) return xQ;
      qQ = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Qs
      } = nQ, {
        fileURLToPath: fs,
        pathToFileURL: Ts
      } = nQ, {
        isAbsolute: ws,
        resolve: Ds
      } = nQ, {
        nanoid: Ks
      } = Jf(), ls = nQ, Fs = GQ(), vs = rf(), Us = Symbol("fromOffsetCache"), Hs = Boolean(ss && Qs), as = Boolean(Ds && ws);
      class Bs {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Qs.from && (!as || /^\w+:\/\//.test(Qs.from) || ws(Qs.from) ? this.file = Qs.from : this.file = Ds(Qs.from)), as && Hs) {
            let ss = new vs(this.css, Qs);
            if (ss.text) {
              this.map = ss;
              let Qs = ss.consumer().file;
              !this.file && Qs && (this.file = this.mapResolve(Qs))
            }
          }
          this.file || (this.id = "<input css " + Ks(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, Qs, fs) {
          let ws, Ds, Ks, ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Qs && "object" === typeof Qs) {
            let ss = Qs,
              Ts = fs;
            if ("number" === typeof ss.offset) {
              let Ts = this.fromOffset(ss.offset);
              Qs = Ts.line, fs = Ts.col
            } else Qs = ss.line, fs = ss.column;
            if ("number" === typeof Ts.offset) {
              let ss = this.fromOffset(Ts.offset);
              Ds = ss.line, Ks = ss.col
            } else Ds = Ts.line, Ks = Ts.column
          } else if (!fs) {
            let ss = this.fromOffset(Qs);
            Qs = ss.line, fs = ss.col
          }
          let vs = this.origin(Qs, fs, Ds, Ks);
          return ws = vs ? new Fs(ss, void 0 === vs.endLine ? vs.line : {
            column: vs.column,
            line: vs.line
          }, void 0 === vs.endLine ? vs.column : {
            column: vs.endColumn,
            line: vs.endLine
          }, vs.source, vs.file, ls.plugin) : new Fs(ss, void 0 === Ds ? Qs : {
            column: fs,
            line: Qs
          }, void 0 === Ds ? fs : {
            column: Ks,
            line: Ds
          }, this.css, this.file, ls.plugin), ws.input = {
            column: fs,
            endColumn: Ks,
            endLine: Ds,
            line: Qs,
            source: this.css
          }, this.file && (Ts && (ws.input.url = Ts(this.file).toString()), ws.input.file = this.file), ws
        }
        fromOffset(ss) {
          let Qs, fs;
          if (this[Us]) fs = this[Us];
          else {
            let ss = this.css.split("\n");
            fs = new Array(ss.length);
            let Qs = 0;
            for (let Ts = 0, ws = ss.length; Ts < ws; Ts++) fs[Ts] = Qs, Qs += ss[Ts].length + 1;
            this[Us] = fs
          }
          Qs = fs[fs.length - 1];
          let Ts = 0;
          if (ss >= Qs) Ts = fs.length - 1;
          else {
            let Qs, ws = fs.length - 2;
            for (; Ts < ws;)
              if (Qs = Ts + (ws - Ts >> 1), ss < fs[Qs]) ws = Qs - 1;
              else {
                if (!(ss >= fs[Qs + 1])) {
                  Ts = Qs;
                  break
                }
                Ts = Qs + 1
              }
          }
          return {
            col: ss - fs[Ts] + 1,
            line: Ts + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Ds(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, Qs, Ds, Ks) {
          if (!this.map) return !1;
          let ls, Fs, vs = this.map.consumer(),
            Us = vs.originalPositionFor({
              column: Qs,
              line: ss
            });
          if (!Us.source) return !1;
          "number" === typeof Ds && (ls = vs.originalPositionFor({
            column: Ks,
            line: Ds
          })), Fs = ws(Us.source) ? Ts(Us.source) : new URL(Us.source, this.map.consumer().sourceRoot || Ts(this.map.mapFile));
          let Hs = {
            column: Us.column,
            endColumn: ls && ls.column,
            endLine: ls && ls.line,
            line: Us.line,
            url: Fs.toString()
          };
          if ("file:" === Fs.protocol) {
            if (!fs) throw new Error("file: protocol is not available in this PostCSS build");
            Hs.file = fs(Fs)
          }
          let as = vs.sourceContentFor(Us.source);
          return as && (Hs.source = as), Hs
        }
        toJSON() {
          let ss = {};
          for (let Qs of ["hasBOM", "css", "file", "id"]) null != this[Qs] && (ss[Qs] = this[Qs]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return xQ = Bs, Bs.default = Bs, ls && ls.registerInput && ls.registerInput(Bs), xQ
    }

    function If() {
      if (iQ) return mQ;
      iQ = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Qs
      } = nQ, {
        dirname: fs,
        relative: Ts,
        resolve: ws,
        sep: Ds
      } = nQ, {
        pathToFileURL: Ks
      } = nQ, ls = uf(), Fs = Boolean(ss && Qs), vs = Boolean(fs && ws && Ts && Ds);
      return mQ = class {
        constructor(ss, Qs, fs, Ts) {
          this.stringify = ss, this.mapOpts = fs.map || {}, this.root = Qs, this.opts = fs, this.css = Ts, this.originalCSS = Ts, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Qs = "\n";
          this.css.includes("\r\n") && (Qs = "\r\n"), this.css += Qs + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let Qs of this.previous()) {
            let Ts, ws = this.toUrl(this.path(Qs.file)),
              Ds = Qs.root || fs(Qs.file);
            !1 === this.mapOpts.sourcesContent ? (Ts = new ss(Qs.text), Ts.sourcesContent && (Ts.sourcesContent = null)) : Ts = Qs.consumer(), this.map.applySourceMap(Ts, ws, this.toUrl(this.path(Ds)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let Qs = this.root.nodes.length - 1; Qs >= 0; Qs--) ss = this.root.nodes[Qs], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Qs)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), vs && Fs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (Qs => {
              ss += Qs
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = Qs.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Qs({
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
          this.css = "", this.map = new Qs({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, fs, Ts = 1,
            ws = 1,
            Ds = "<no source>",
            Ks = {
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
          this.stringify(this.root, ((Qs, ls, Fs) => {
            if (this.css += Qs, ls && "end" !== Fs && (Ks.generated.line = Ts, Ks.generated.column = ws - 1, ls.source && ls.source.start ? (Ks.source = this.sourcePath(ls), Ks.original.line = ls.source.start.line, Ks.original.column = ls.source.start.column - 1, this.map.addMapping(Ks)) : (Ks.source = Ds, Ks.original.line = 1, Ks.original.column = 0, this.map.addMapping(Ks))), ss = Qs.match(/\n/g), ss ? (Ts += ss.length, fs = Qs.lastIndexOf("\n"), ws = Qs.length - fs) : ws += Qs.length, ls && "start" !== Fs) {
              let ss = ls.parent || {
                raws: {}
              };
              ("decl" === ls.type || "atrule" === ls.type && !ls.nodes) && ls === ss.last && !ss.raws.semicolon || (ls.source && ls.source.end ? (Ks.source = this.sourcePath(ls), Ks.original.line = ls.source.end.line, Ks.original.column = ls.source.end.column - 1, Ks.generated.line = Ts, Ks.generated.column = ws - 2, this.map.addMapping(Ks)) : (Ks.source = Ds, Ks.original.line = 1, Ks.original.column = 0, Ks.generated.line = Ts, Ks.generated.column = ws - 1, this.map.addMapping(Ks)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ss => ss.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ss = this.mapOpts.annotation;
          return ("undefined" === typeof ss || !0 === ss) && (!this.previous().length || this.previous().some((ss => ss.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ss => ss.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ss) {
          if (this.mapOpts.absolute) return ss;
          if (60 === ss.charCodeAt(0)) return ss;
          if (/^\w+:\/\//.test(ss)) return ss;
          let Qs = this.memoizedPaths.get(ss);
          if (Qs) return Qs;
          let Ds = this.opts.to ? fs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ds = fs(ws(Ds, this.mapOpts.annotation)));
          let Ks = Ts(Ds, ss);
          return this.memoizedPaths.set(ss, Ks), Ks
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let Qs = ss.source.input.map;
                this.previousMaps.includes(Qs) || this.previousMaps.push(Qs)
              }
            }));
            else {
              let ss = new ls(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((Qs => {
            if (Qs.source) {
              let fs = Qs.source.input.from;
              if (fs && !ss[fs]) {
                ss[fs] = !0;
                let Ts = this.usesFileUrls ? this.toFileUrl(fs) : this.toUrl(this.path(fs));
                this.map.setSourceContent(Ts, Qs.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ss = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ss, this.css)
          }
        }
        sourcePath(ss) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ss.source.input.from) : this.toUrl(this.path(ss.source.input.from))
        }
        toBase64(ss) {
          return Buffer ? Buffer.from(ss).toString("base64") : window.btoa(unescape(encodeURIComponent(ss)))
        }
        toFileUrl(ss) {
          let Qs = this.memoizedFileURLs.get(ss);
          if (Qs) return Qs;
          if (Ks) {
            let Qs = Ks(ss).toString();
            return this.memoizedFileURLs.set(ss, Qs), Qs
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let Qs = this.memoizedURLs.get(ss);
          if (Qs) return Qs;
          "\\" === Ds && (ss = ss.replace(/\\/g, "/"));
          let fs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, fs), fs
        }
      }
    }

    function pf() {
      if (EQ) return VQ;
      EQ = 1;
      let ss = df();
      class Qs extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return VQ = Qs, Qs.default = Qs, VQ
    }

    function xf() {
      if (YQ) return zQ;
      YQ = 1;
      let ss, Qs, fs, Ts, {
          isClean: ws,
          my: Ds
        } = hf(),
        Ks = tf(),
        ls = pf(),
        Fs = df();

      function vs(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = vs(ss.nodes)), delete ss.source, ss)))
      }

      function Us(ss) {
        if (ss[ws] = !1, ss.proxyOf.nodes)
          for (let Qs of ss.proxyOf.nodes) Us(Qs)
      }
      class Hs extends Fs {
        append() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          for (let Ts of Qs) {
            let ss = this.normalize(Ts, this.last);
            for (let Qs of ss) this.proxyOf.nodes.push(Qs)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let Qs of this.nodes) Qs.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let Qs, fs, Ts = this.getIterator();
          for (; this.indexes[Ts] < this.proxyOf.nodes.length && (Qs = this.indexes[Ts], fs = ss(this.proxyOf.nodes[Qs], Qs), !1 !== fs);) this.indexes[Ts] += 1;
          return delete this.indexes[Ts], fs
        }
        every(ss) {
          return this.nodes.every(ss)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ss = this.lastEach;
          return this.indexes[ss] = 0, ss
        }
        getProxyProcessor() {
          return {
            get: (ss, Qs) => "proxyOf" === Qs ? ss : ss[Qs] ? "each" === Qs || "string" === typeof Qs && Qs.startsWith("walk") ? function() {
              for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
              return ss[Qs](...Ts.map((ss => "function" === typeof ss ? (Qs, fs) => ss(Qs.toProxy(), fs) : ss)))
            } : "every" === Qs || "some" === Qs ? fs => ss[Qs]((function(ss) {
              for (var Qs = arguments.length, Ts = new Array(Qs > 1 ? Qs - 1 : 0), ws = 1; ws < Qs; ws++) Ts[ws - 1] = arguments[ws];
              return fs(ss.toProxy(), ...Ts)
            })) : "root" === Qs ? () => ss.root().toProxy() : "nodes" === Qs ? ss.nodes.map((ss => ss.toProxy())) : "first" === Qs || "last" === Qs ? ss[Qs].toProxy() : ss[Qs] : ss[Qs],
            set: (ss, Qs, fs) => (ss[Qs] === fs || (ss[Qs] = fs, "name" !== Qs && "params" !== Qs && "selector" !== Qs || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, Qs) {
          let fs, Ts = this.index(ss),
            ws = this.normalize(Qs, this.proxyOf.nodes[Ts]).reverse();
          Ts = this.index(ss);
          for (let Ds of ws) this.proxyOf.nodes.splice(Ts + 1, 0, Ds);
          for (let Ds in this.indexes) fs = this.indexes[Ds], Ts < fs && (this.indexes[Ds] = fs + ws.length);
          return this.markDirty(), this
        }
        insertBefore(ss, Qs) {
          let fs, Ts = this.index(ss),
            ws = 0 === Ts && "prepend",
            Ds = this.normalize(Qs, this.proxyOf.nodes[Ts], ws).reverse();
          Ts = this.index(ss);
          for (let Ks of Ds) this.proxyOf.nodes.splice(Ts, 0, Ks);
          for (let Ks in this.indexes) fs = this.indexes[Ks], Ts <= fs && (this.indexes[Ks] = fs + Ds.length);
          return this.markDirty(), this
        }
        normalize(Ts, Fs) {
          if ("string" === typeof Ts) Ts = vs(ss(Ts).nodes);
          else if ("undefined" === typeof Ts) Ts = [];
          else if (Array.isArray(Ts)) {
            Ts = Ts.slice(0);
            for (let ss of Ts) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === Ts.type && "document" !== this.type) {
            Ts = Ts.nodes.slice(0);
            for (let ss of Ts) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (Ts.type) Ts = [Ts];
          else if (Ts.prop) {
            if ("undefined" === typeof Ts.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Ts.value && (Ts.value = String(Ts.value)), Ts = [new Ks(Ts)]
          } else if (Ts.selector) Ts = [new Qs(Ts)];
          else if (Ts.name) Ts = [new fs(Ts)];
          else {
            if (!Ts.text) throw new Error("Unknown node type in node creation");
            Ts = [new ls(Ts)]
          }
          return Ts.map((ss => (ss[Ds] || Hs.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[ws] && Us(ss), "undefined" === typeof ss.raws.before && Fs && "undefined" !== typeof Fs.raws.before && (ss.raws.before = Fs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          Qs = Qs.reverse();
          for (let Ts of Qs) {
            let ss = this.normalize(Ts, this.first, "prepend").reverse();
            for (let Qs of ss) this.proxyOf.nodes.unshift(Qs);
            for (let Qs in this.indexes) this.indexes[Qs] = this.indexes[Qs] + ss.length
          }
          return this.markDirty(), this
        }
        push(ss) {
          return ss.parent = this, this.proxyOf.nodes.push(ss), this
        }
        removeAll() {
          for (let ss of this.proxyOf.nodes) ss.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ss) {
          let Qs;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let fs in this.indexes) Qs = this.indexes[fs], Qs >= ss && (this.indexes[fs] = Qs - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, Qs, fs) {
          return fs || (fs = Qs, Qs = {}), this.walkDecls((Ts => {
            Qs.props && !Qs.props.includes(Ts.prop) || Qs.fast && !Ts.value.includes(Qs.fast) || (Ts.value = Ts.value.replace(ss, fs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((Qs, fs) => {
            let Ts;
            try {
              Ts = ss(Qs, fs)
            } catch (ws) {
              throw Qs.addToError(ws)
            }
            return !1 !== Ts && Qs.walk && (Ts = Qs.walk(ss)), Ts
          }))
        }
        walkAtRules(ss, Qs) {
          return Qs ? ss instanceof RegExp ? this.walk(((fs, Ts) => {
            if ("atrule" === fs.type && ss.test(fs.name)) return Qs(fs, Ts)
          })) : this.walk(((fs, Ts) => {
            if ("atrule" === fs.type && fs.name === ss) return Qs(fs, Ts)
          })) : (Qs = ss, this.walk(((ss, fs) => {
            if ("atrule" === ss.type) return Qs(ss, fs)
          })))
        }
        walkComments(ss) {
          return this.walk(((Qs, fs) => {
            if ("comment" === Qs.type) return ss(Qs, fs)
          }))
        }
        walkDecls(ss, Qs) {
          return Qs ? ss instanceof RegExp ? this.walk(((fs, Ts) => {
            if ("decl" === fs.type && ss.test(fs.prop)) return Qs(fs, Ts)
          })) : this.walk(((fs, Ts) => {
            if ("decl" === fs.type && fs.prop === ss) return Qs(fs, Ts)
          })) : (Qs = ss, this.walk(((ss, fs) => {
            if ("decl" === ss.type) return Qs(ss, fs)
          })))
        }
        walkRules(ss, Qs) {
          return Qs ? ss instanceof RegExp ? this.walk(((fs, Ts) => {
            if ("rule" === fs.type && ss.test(fs.selector)) return Qs(fs, Ts)
          })) : this.walk(((fs, Ts) => {
            if ("rule" === fs.type && fs.selector === ss) return Qs(fs, Ts)
          })) : (Qs = ss, this.walk(((ss, fs) => {
            if ("rule" === ss.type) return Qs(ss, fs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Hs.registerParse = Qs => {
        ss = Qs
      }, Hs.registerRule = ss => {
        Qs = ss
      }, Hs.registerAtRule = ss => {
        fs = ss
      }, Hs.registerRoot = ss => {
        Ts = ss
      }, zQ = Hs, Hs.default = Hs, Hs.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, fs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, Qs.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Ks.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, ls.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, Ts.prototype), ss[Ds] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Hs.rebuild(ss)
        }))
      }, zQ
    }

    function qf() {
      if (bQ) return gQ;
      bQ = 1;
      let ss, Qs, fs = xf();
      class Ts extends fs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Qs, this, fs).stringify()
        }
      }
      return Ts.registerLazyResult = Qs => {
        ss = Qs
      }, Ts.registerProcessor = ss => {
        Qs = ss
      }, gQ = Ts, Ts.default = Ts, gQ
    }

    function mf() {
      if (XQ) return WQ;
      XQ = 1;
      let ss = {};
      return WQ = function(Qs) {
        ss[Qs] || (ss[Qs] = !0, "undefined" !== typeof console && console.warn && console.warn(Qs))
      }
    }

    function Vf() {
      if (PQ) return RQ;
      PQ = 1;
      class ss {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, Qs.node && Qs.node.source) {
            let ss = Qs.node.rangeBy(Qs);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let fs in Qs) this[fs] = Qs[fs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return RQ = ss, ss.default = ss, RQ
    }

    function Ef() {
      if (SQ) return oQ;
      SQ = 1;
      let ss = Vf();
      class Qs {
        constructor(ss, Qs, fs) {
          this.processor = ss, this.messages = [], this.root = Qs, this.opts = fs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          fs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (fs.plugin = this.lastPlugin.postcssPlugin);
          let Ts = new ss(Qs, fs);
          return this.messages.push(Ts), Ts
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return oQ = Qs, Qs.default = Qs, oQ
    }

    function zf() {
      if (Tf) return ff;
      Tf = 1;
      let ss = xf();
      class Qs extends ss {
        constructor(ss) {
          super(ss), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return ff = Qs, Qs.default = Qs, ss.registerAtRule(Qs), ff
    }

    function Yf() {
      if (Df) return wf;
      Df = 1;
      let ss, Qs, fs = xf();
      class Ts extends fs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, Qs, fs) {
          let Ts = super.normalize(ss);
          if (Qs)
            if ("prepend" === fs) this.nodes.length > 1 ? Qs.raws.before = this.nodes[1].raws.before : delete Qs.raws.before;
            else if (this.first !== Qs)
            for (let ws of Ts) ws.raws.before = Qs.raws.before;
          return Ts
        }
        removeChild(ss, Qs) {
          let fs = this.index(ss);
          return !Qs && 0 === fs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[fs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Qs, this, fs).stringify()
        }
      }
      return Ts.registerLazyResult = Qs => {
        ss = Qs
      }, Ts.registerProcessor = ss => {
        Qs = ss
      }, wf = Ts, Ts.default = Ts, fs.registerRoot(Ts), wf
    }

    function gf() {
      if (lf) return Kf;
      lf = 1;
      let ss = {
        comma: Qs => ss.split(Qs, [","], !0),
        space: Qs => ss.split(Qs, [" ", "\n", "\t"]),
        split(ss, Qs, fs) {
          let Ts = [],
            ws = "",
            Ds = !1,
            Ks = 0,
            ls = !1,
            Fs = "",
            vs = !1;
          for (let Us of ss) vs ? vs = !1 : "\\" === Us ? vs = !0 : ls ? Us === Fs && (ls = !1) : '"' === Us || "'" === Us ? (ls = !0, Fs = Us) : "(" === Us ? Ks += 1 : ")" === Us ? Ks > 0 && (Ks -= 1) : 0 === Ks && Qs.includes(Us) && (Ds = !0), Ds ? ("" !== ws && Ts.push(ws.trim()), ws = "", Ds = !1) : ws += Us;
          return (fs || "" !== ws) && Ts.push(ws.trim()), Ts
        }
      };
      return Kf = ss, ss.default = ss, Kf
    }

    function bf() {
      if (vf) return Ff;
      vf = 1;
      let ss = xf(),
        Qs = gf();
      class fs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Qs.comma(this.selector)
        }
        set selectors(ss) {
          let Qs = this.selector ? this.selector.match(/,\s*/) : null,
            fs = Qs ? Qs[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(fs)
        }
      }
      return Ff = fs, fs.default = fs, ss.registerRule(fs), Ff
    }

    function Wf() {
      if (Hf) return Uf;
      Hf = 1;
      let ss = tf(),
        Qs = function() {
          if (Qf) return sf;
          Qf = 1;
          const ss = "'".charCodeAt(0),
            Qs = '"'.charCodeAt(0),
            fs = "\\".charCodeAt(0),
            Ts = "/".charCodeAt(0),
            ws = "\n".charCodeAt(0),
            Ds = " ".charCodeAt(0),
            Ks = "\f".charCodeAt(0),
            ls = "\t".charCodeAt(0),
            Fs = "\r".charCodeAt(0),
            vs = "[".charCodeAt(0),
            Us = "]".charCodeAt(0),
            Hs = "(".charCodeAt(0),
            as = ")".charCodeAt(0),
            Bs = "{".charCodeAt(0),
            Os = "}".charCodeAt(0),
            As = ";".charCodeAt(0),
            Ms = "*".charCodeAt(0),
            ys = ":".charCodeAt(0),
            es = "@".charCodeAt(0),
            ns = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Ns = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            cs = /.[\r\n"'(/\\]/,
            Gs = /[\da-f]/i;
          return sf = function(Cs) {
            let ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              qs = Cs.css.valueOf(),
              ms = xs.ignoreErrors,
              is = qs.length,
              Vs = 0,
              Es = [],
              zs = [];

            function Ys(ss) {
              throw Cs.error("Unclosed " + ss, Vs)
            }
            return {
              back: function(ss) {
                zs.push(ss)
              },
              endOfFile: function() {
                return 0 === zs.length && Vs >= is
              },
              nextToken: function(Cs) {
                if (zs.length) return zs.pop();
                if (Vs >= is) return;
                let xs = !!Cs && Cs.ignoreUnclosed;
                switch (ks = qs.charCodeAt(Vs), ks) {
                  case ws:
                  case Ds:
                  case ls:
                  case Fs:
                  case Ks:
                    hs = Vs;
                    do {
                      hs += 1, ks = qs.charCodeAt(hs)
                    } while (ks === Ds || ks === ws || ks === ls || ks === Fs || ks === Ks);
                    ps = ["space", qs.slice(Vs, hs)], Vs = hs - 1;
                    break;
                  case vs:
                  case Us:
                  case Bs:
                  case Os:
                  case ys:
                  case As:
                  case as: {
                    let ss = String.fromCharCode(ks);
                    ps = [ss, ss, Vs];
                    break
                  }
                  case Hs:
                    if (us = Es.length ? Es.pop()[1] : "", Is = qs.charCodeAt(Vs + 1), "url" === us && Is !== ss && Is !== Qs && Is !== Ds && Is !== ws && Is !== ls && Is !== Ks && Is !== Fs) {
                      hs = Vs;
                      do {
                        if (ts = !1, hs = qs.indexOf(")", hs + 1), -1 === hs) {
                          if (ms || xs) {
                            hs = Vs;
                            break
                          }
                          Ys("bracket")
                        }
                        for (rs = hs; qs.charCodeAt(rs - 1) === fs;) rs -= 1, ts = !ts
                      } while (ts);
                      ps = ["brackets", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs
                    } else hs = qs.indexOf(")", Vs + 1), Ls = qs.slice(Vs, hs + 1), -1 === hs || cs.test(Ls) ? ps = ["(", "(", Vs] : (ps = ["brackets", Ls, Vs, hs], Vs = hs);
                    break;
                  case ss:
                  case Qs:
                    Zs = ks === ss ? "'" : '"', hs = Vs;
                    do {
                      if (ts = !1, hs = qs.indexOf(Zs, hs + 1), -1 === hs) {
                        if (ms || xs) {
                          hs = Vs + 1;
                          break
                        }
                        Ys("string")
                      }
                      for (rs = hs; qs.charCodeAt(rs - 1) === fs;) rs -= 1, ts = !ts
                    } while (ts);
                    ps = ["string", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs;
                    break;
                  case es:
                    ns.lastIndex = Vs + 1, ns.test(qs), hs = 0 === ns.lastIndex ? qs.length - 1 : ns.lastIndex - 2, ps = ["at-word", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs;
                    break;
                  case fs:
                    for (hs = Vs, ds = !0; qs.charCodeAt(hs + 1) === fs;) hs += 1, ds = !ds;
                    if (ks = qs.charCodeAt(hs + 1), ds && ks !== Ts && ks !== Ds && ks !== ws && ks !== ls && ks !== Fs && ks !== Ks && (hs += 1, Gs.test(qs.charAt(hs)))) {
                      for (; Gs.test(qs.charAt(hs + 1));) hs += 1;
                      qs.charCodeAt(hs + 1) === Ds && (hs += 1)
                    }
                    ps = ["word", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs;
                    break;
                  default:
                    ks === Ts && qs.charCodeAt(Vs + 1) === Ms ? (hs = qs.indexOf("*/", Vs + 2) + 1, 0 === hs && (ms || xs ? hs = qs.length : Ys("comment")), ps = ["comment", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs) : (Ns.lastIndex = Vs + 1, Ns.test(qs), hs = 0 === Ns.lastIndex ? qs.length - 1 : Ns.lastIndex - 2, ps = ["word", qs.slice(Vs, hs + 1), Vs, hs], Es.push(ps), Vs = hs)
                }
                return Vs++, ps
              },
              position: function() {
                return Vs
              }
            }
          }, sf
        }(),
        fs = pf(),
        Ts = zf(),
        ws = Yf(),
        Ds = bf();
      const Ks = {
        empty: !0,
        space: !0
      };
      return Uf = class {
        constructor(ss) {
          this.input = ss, this.root = new ws, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let Qs, fs, ws, Ds = new Ts;
          Ds.name = ss[1].slice(1), "" === Ds.name && this.unnamedAtrule(Ds, ss), this.init(Ds, ss[2]);
          let Ks = !1,
            ls = !1,
            Fs = [],
            vs = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Qs = (ss = this.tokenizer.nextToken())[0], "(" === Qs || "[" === Qs ? vs.push("(" === Qs ? ")" : "]") : "{" === Qs && vs.length > 0 ? vs.push("}") : Qs === vs[vs.length - 1] && vs.pop(), 0 === vs.length) {
              if (";" === Qs) {
                Ds.source.end = this.oN(ss[2]), Ds.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Qs) {
                ls = !0;
                break
              }
              if ("}" === Qs) {
                if (Fs.length > 0) {
                  for (ws = Fs.length - 1, fs = Fs[ws]; fs && "space" === fs[0];) fs = Fs[--ws];
                  fs && (Ds.source.end = this.oN(fs[3] || fs[2]), Ds.source.end.offset++)
                }
                this.end(ss);
                break
              }
              Fs.push(ss)
            } else Fs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Ks = !0;
              break
            }
          }
          Ds.raws.between = this.spacesAndCommentsFromEnd(Fs), Fs.length ? (Ds.raws.afterName = this.spacesAndCommentsFromStart(Fs), this.raw(Ds, "params", Fs), Ks && (ss = Fs[Fs.length - 1], Ds.source.end = this.oN(ss[3] || ss[2]), Ds.source.end.offset++, this.spaces = Ds.raws.between, Ds.raws.between = "")) : (Ds.raws.afterName = "", Ds.params = ""), ls && (Ds.nodes = [], this.current = Ds)
        }
        checkMissedSemicolon(ss) {
          let Qs = this.colon(ss);
          if (!1 === Qs) return;
          let fs, Ts = 0;
          for (let ws = Qs - 1; ws >= 0 && (fs = ss[ws], "space" === fs[0] || (Ts += 1, 2 !== Ts)); ws--);
          throw this.input.error("Missed semicolon", "word" === fs[0] ? fs[3] + 1 : fs[2])
        }
        colon(ss) {
          let Qs, fs, Ts, ws = 0;
          for (let [Ds, Ks] of ss.entries()) {
            if (Qs = Ks, fs = Qs[0], "(" === fs && (ws += 1), ")" === fs && (ws -= 1), 0 === ws && ":" === fs) {
              if (Ts) {
                if ("word" === Ts[0] && "progid" === Ts[1]) continue;
                return Ds
              }
              this.doubleColon(Qs)
            }
            Ts = Qs
          }
          return !1
        }
        comment(ss) {
          let Qs = new fs;
          this.init(Qs, ss[2]), Qs.source.end = this.oN(ss[3] || ss[2]), Qs.source.end.offset++;
          let Ts = ss[1].slice(2, -2);
          if (/^\s*$/.test(Ts)) Qs.text = "", Qs.raws.left = Ts, Qs.raws.right = "";
          else {
            let ss = Ts.match(/^(\s*)([^]*\S)(\s*)$/);
            Qs.text = ss[2], Qs.raws.left = ss[1], Qs.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Qs(this.input)
        }
        decl(Qs, fs) {
          let Ts = new ss;
          this.init(Ts, Qs[0][2]);
          let ws, Ds = Qs[Qs.length - 1];
          for (";" === Ds[0] && (this.semicolon = !0, Qs.pop()), Ts.source.end = this.oN(Ds[3] || Ds[2] || function(ss) {
              for (let Qs = ss.length - 1; Qs >= 0; Qs--) {
                let fs = ss[Qs],
                  Ts = fs[3] || fs[2];
                if (Ts) return Ts
              }
            }(Qs)), Ts.source.end.offset++;
            "word" !== Qs[0][0];) 1 === Qs.length && this.unknownWord(Qs), Ts.raws.before += Qs.shift()[1];
          for (Ts.source.start = this.oN(Qs[0][2]), Ts.prop = ""; Qs.length;) {
            let ss = Qs[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            Ts.prop += Qs.shift()[1]
          }
          for (Ts.raws.between = ""; Qs.length;) {
            if (ws = Qs.shift(), ":" === ws[0]) {
              Ts.raws.between += ws[1];
              break
            }
            "word" === ws[0] && /\w/.test(ws[1]) && this.unknownWord([ws]), Ts.raws.between += ws[1]
          }
          "_" !== Ts.prop[0] && "*" !== Ts.prop[0] || (Ts.raws.before += Ts.prop[0], Ts.prop = Ts.prop.slice(1));
          let Ks, ls = [];
          for (; Qs.length && (Ks = Qs[0][0], "space" === Ks || "comment" === Ks);) ls.push(Qs.shift());
          this.precheckMissedSemicolon(Qs);
          for (let ss = Qs.length - 1; ss >= 0; ss--) {
            if (ws = Qs[ss], "!important" === ws[1].toLowerCase()) {
              Ts.important = !0;
              let fs = this.stringFrom(Qs, ss);
              fs = this.spacesFromEnd(Qs) + fs, " !important" !== fs && (Ts.raws.important = fs);
              break
            }
            if ("important" === ws[1].toLowerCase()) {
              let fs = Qs.slice(0),
                ws = "";
              for (let Qs = ss; Qs > 0; Qs--) {
                let ss = fs[Qs][0];
                if (0 === ws.trim().indexOf("!") && "space" !== ss) break;
                ws = fs.pop()[1] + ws
              }
              0 === ws.trim().indexOf("!") && (Ts.important = !0, Ts.raws.important = ws, Qs = fs)
            }
            if ("space" !== ws[0] && "comment" !== ws[0]) break
          }
          Qs.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (Ts.raws.between += ls.map((ss => ss[1])).join(""), ls = []), this.raw(Ts, "value", ls.concat(Qs), fs), Ts.value.includes(":") && !fs && this.checkMissedSemicolon(Qs)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let Qs = new Ds;
          this.init(Qs, ss[2]), Qs.selector = "", Qs.raws.between = "", this.current = Qs
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oN(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oN(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        oN(ss) {
          let Qs = this.input.fromOffset(ss);
          return {
            column: Qs.col,
            line: Qs.line,
            offset: ss
          }
        }
        init(ss, Qs) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.oN(Qs)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let Qs = !1,
            fs = null,
            Ts = !1,
            ws = null,
            Ds = [],
            Ks = ss[1].startsWith("--"),
            ls = [],
            Fs = ss;
          for (; Fs;) {
            if (fs = Fs[0], ls.push(Fs), "(" === fs || "[" === fs) ws || (ws = Fs), Ds.push("(" === fs ? ")" : "]");
            else if (Ks && Ts && "{" === fs) ws || (ws = Fs), Ds.push("}");
            else if (0 === Ds.length) {
              if (";" === fs) {
                if (Ts) return void this.decl(ls, Ks);
                break
              }
              if ("{" === fs) return void this.rule(ls);
              if ("}" === fs) {
                this.tokenizer.back(ls.pop()), Qs = !0;
                break
              }
              ":" === fs && (Ts = !0)
            } else fs === Ds[Ds.length - 1] && (Ds.pop(), 0 === Ds.length && (ws = null));
            Fs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Qs = !0), Ds.length > 0 && this.unclosedBracket(ws), Qs && Ts) {
            if (!Ks)
              for (; ls.length && (Fs = ls[ls.length - 1][0], "space" === Fs || "comment" === Fs);) this.tokenizer.back(ls.pop());
            this.decl(ls, Ks)
          } else this.unknownWord(ls)
        }
        parse() {
          let ss;
          for (; !this.tokenizer.endOfFile();) switch (ss = this.tokenizer.nextToken(), ss[0]) {
            case "space":
              this.spaces += ss[1];
              break;
            case ";":
              this.freeSemicolon(ss);
              break;
            case "}":
              this.end(ss);
              break;
            case "comment":
              this.comment(ss);
              break;
            case "at-word":
              this.atrule(ss);
              break;
            case "{":
              this.emptyRule(ss);
              break;
            default:
              this.other(ss)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ss, Qs, fs, Ts) {
          let ws, Ds, ls, Fs, vs = fs.length,
            Us = "",
            Hs = !0;
          for (let as = 0; as < vs; as += 1) ws = fs[as], Ds = ws[0], "space" !== Ds || as !== vs - 1 || Ts ? "comment" === Ds ? (Fs = fs[as - 1] ? fs[as - 1][0] : "empty", ls = fs[as + 1] ? fs[as + 1][0] : "empty", Ks[Fs] || Ks[ls] || "," === Us.slice(-1) ? Hs = !1 : Us += ws[1]) : Us += ws[1] : Hs = !1;
          if (!Hs) {
            let Ts = fs.reduce(((ss, Qs) => ss + Qs[1]), "");
            ss.raws[Qs] = {
              raw: Ts,
              value: Us
            }
          }
          ss[Qs] = Us
        }
        rule(ss) {
          ss.pop();
          let Qs = new Ds;
          this.init(Qs, ss[0][2]), Qs.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(Qs, "selector", ss), this.current = Qs
        }
        spacesAndCommentsFromEnd(ss) {
          let Qs, fs = "";
          for (; ss.length && (Qs = ss[ss.length - 1][0], "space" === Qs || "comment" === Qs);) fs = ss.pop()[1] + fs;
          return fs
        }
        spacesAndCommentsFromStart(ss) {
          let Qs, fs = "";
          for (; ss.length && (Qs = ss[0][0], "space" === Qs || "comment" === Qs);) fs += ss.shift()[1];
          return fs
        }
        spacesFromEnd(ss) {
          let Qs, fs = "";
          for (; ss.length && (Qs = ss[ss.length - 1][0], "space" === Qs);) fs = ss.pop()[1] + fs;
          return fs
        }
        stringFrom(ss, Qs) {
          let fs = "";
          for (let Ts = Qs; Ts < ss.length; Ts++) fs += ss[Ts][1];
          return ss.splice(Qs, ss.length - Qs), fs
        }
        unclosedBlock() {
          let ss = this.current.source.start;
          throw this.input.error("Unclosed block", ss.line, ss.column)
        }
        unclosedBracket(ss) {
          throw this.input.error("Unclosed bracket", {
            offset: ss[2]
          }, {
            offset: ss[2] + 1
          })
        }
        unexpectedClose(ss) {
          throw this.input.error("Unexpected }", {
            offset: ss[2]
          }, {
            offset: ss[2] + 1
          })
        }
        unknownWord(ss) {
          throw this.input.error("Unknown word", {
            offset: ss[0][2]
          }, {
            offset: ss[0][2] + ss[0][1].length
          })
        }
        unnamedAtrule(ss, Qs) {
          throw this.input.error("At-rule without name", {
            offset: Qs[2]
          }, {
            offset: Qs[2] + Qs[1].length
          })
        }
      }
    }

    function Xf() {
      if (Bf) return af;
      Bf = 1;
      let ss = xf(),
        Qs = Wf(),
        fs = uf();

      function Ts(ss, Ts) {
        let ws = new fs(ss, Ts),
          Ds = new Qs(ws);
        try {
          Ds.parse()
        } catch (Ks) {
          throw Ks
        }
        return Ds.root
      }
      return af = Ts, Ts.default = Ts, ss.registerParse(Ts), af
    }

    function Rf() {
      if (Af) return Of;
      Af = 1;
      let {
        isClean: ss,
        my: Qs
      } = hf(), fs = If(), Ts = Lf(), ws = xf(), Ds = qf(), Ks = (mf(), Ef()), ls = Xf(), Fs = Yf();
      const vs = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Us = {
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
        Hs = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function as(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function Bs(ss) {
        let Qs = !1,
          fs = vs[ss.type];
        return "decl" === ss.type ? Qs = ss.prop.toLowerCase() : "atrule" === ss.type && (Qs = ss.name.toLowerCase()), Qs && ss.append ? [fs, fs + "-" + Qs, 0, fs + "Exit", fs + "Exit-" + Qs] : Qs ? [fs, fs + "-" + Qs, fs + "Exit", fs + "Exit-" + Qs] : ss.append ? [fs, 0, fs + "Exit"] : [fs, fs + "Exit"]
      }

      function Os(ss) {
        let Qs;
        return Qs = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : Bs(ss), {
          eventIndex: 0,
          events: Qs,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function As(Qs) {
        return Qs[ss] = !1, Qs.nodes && Qs.nodes.forEach((ss => As(ss))), Qs
      }
      let Ms = {};
      class ys {
        constructor(ss, fs, Ts) {
          let Ds;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof fs || null === fs || "root" !== fs.type && "document" !== fs.type)
            if (fs instanceof ys || fs instanceof Ks) Ds = As(fs.root), fs.map && ("undefined" === typeof Ts.map && (Ts.map = {}), Ts.map.inline || (Ts.map.inline = !1), Ts.map.prev = fs.map);
            else {
              let ss = ls;
              Ts.syntax && (ss = Ts.syntax.parse), Ts.parser && (ss = Ts.parser), ss.parse && (ss = ss.parse);
              try {
                Ds = ss(fs, Ts)
              } catch (Fs) {
                this.processed = !0, this.error = Fs
              }
              Ds && !Ds[Qs] && ws.rebuild(Ds)
            }
          else Ds = As(fs);
          this.result = new Ks(ss, Ds, Ts), this.helpers = {
            ...Ms,
            postcss: Ms,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ss => "object" === typeof ss && ss.prepare ? {
            ...ss,
            ...ss.prepare(this.result)
          } : ss))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ss) {
          return this.async().catch(ss)
        } finally(ss) {
          return this.async().then(ss, ss)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ss, Qs) {
          let fs = this.result.lastPlugin;
          try {
            Qs && Qs.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? fs.postcssVersion : (ss.plugin = fs.postcssPlugin, ss.setMessage())
          } catch (Ts) {
            console && console.error && console.error(Ts)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, Qs, fs) => {
            this.listeners[Qs] || (this.listeners[Qs] = []), this.listeners[Qs].push([ss, fs])
          };
          for (let Qs of this.plugins)
            if ("object" === typeof Qs)
              for (let fs in Qs) {
                if (!Us[fs] && /^[A-Z]/.test(fs)) throw new Error(`Unknown event ${fs} in ${Qs.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Hs[fs])
                  if ("object" === typeof Qs[fs])
                    for (let Ts in Qs[fs]) ss(Qs, "*" === Ts ? fs : fs + "-" + Ts.toLowerCase(), Qs[fs][Ts]);
                  else "function" === typeof Qs[fs] && ss(Qs, fs, Qs[fs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let fs = this.plugins[ss],
              Ts = this.runOnRoot(fs);
            if (as(Ts)) try {
              await Ts
            } catch (Qs) {
              throw this.handleError(Qs)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qs = this.result.root;
            for (; !Qs[ss];) {
              Qs[ss] = !0;
              let Ts = [Os(Qs)];
              for (; Ts.length > 0;) {
                let ss = this.visitTick(Ts);
                if (as(ss)) try {
                  await ss
                } catch (fs) {
                  let ss = Ts[Ts.length - 1].node;
                  throw this.handleError(fs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, Ts] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === Qs.type) {
                    let ss = Qs.nodes.map((ss => Ts(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await Ts(Qs, this.helpers)
                } catch (fs) {
                  throw this.handleError(fs)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ss) {
          this.result.lastPlugin = ss;
          try {
            if ("object" === typeof ss && ss.Once) {
              if ("document" === this.result.root.type) {
                let Qs = this.result.root.nodes.map((Qs => ss.Once(Qs, this.helpers)));
                return as(Qs[0]) ? Promise.all(Qs) : Qs
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (Qs) {
            throw this.handleError(Qs)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            Qs = Ts;
          ss.syntax && (Qs = ss.syntax.stringify), ss.stringifier && (Qs = ss.stringifier), Qs.stringify && (Qs = Qs.stringify);
          let ws = new fs(Qs, this.result.root, this.result.opts).generate();
          return this.result.css = ws[0], this.result.map = ws[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (as(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qs = this.result.root;
            for (; !Qs[ss];) Qs[ss] = !0, this.walkSync(Qs);
            if (this.listeners.OnceExit)
              if ("document" === Qs.type)
                for (let ss of Qs.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, Qs)
          }
          return this.result
        }
        then(ss, Qs) {
          return this.async().then(ss, Qs)
        }
        toString() {
          return this.css
        }
        visitSync(ss, Qs) {
          for (let [Ts, ws] of ss) {
            let ss;
            this.result.lastPlugin = Ts;
            try {
              ss = ws(Qs, this.helpers)
            } catch (fs) {
              throw this.handleError(fs, Qs.proxyOf)
            }
            if ("root" !== Qs.type && "document" !== Qs.type && !Qs.parent) return !0;
            if (as(ss)) throw this.getAsyncError()
          }
        }
        visitTick(Qs) {
          let fs = Qs[Qs.length - 1],
            {
              node: Ts,
              visitors: ws
            } = fs;
          if ("root" !== Ts.type && "document" !== Ts.type && !Ts.parent) return void Qs.pop();
          if (ws.length > 0 && fs.visitorIndex < ws.length) {
            let [ss, Qs] = ws[fs.visitorIndex];
            fs.visitorIndex += 1, fs.visitorIndex === ws.length && (fs.visitors = [], fs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return Qs(Ts.toProxy(), this.helpers)
            } catch (Ks) {
              throw this.handleError(Ks, Ts)
            }
          }
          if (0 !== fs.iterator) {
            let ws, Ds = fs.iterator;
            for (; ws = Ts.nodes[Ts.indexes[Ds]];)
              if (Ts.indexes[Ds] += 1, !ws[ss]) return ws[ss] = !0, void Qs.push(Os(ws));
            fs.iterator = 0, delete Ts.indexes[Ds]
          }
          let Ds = fs.events;
          for (; fs.eventIndex < Ds.length;) {
            let Qs = Ds[fs.eventIndex];
            if (fs.eventIndex += 1, 0 === Qs) return void(Ts.nodes && Ts.nodes.length && (Ts[ss] = !0, fs.iterator = Ts.getIterator()));
            if (this.listeners[Qs]) return void(fs.visitors = this.listeners[Qs])
          }
          Qs.pop()
        }
        walkSync(Qs) {
          Qs[ss] = !0;
          let fs = Bs(Qs);
          for (let Ts of fs)
            if (0 === Ts) Qs.nodes && Qs.each((Qs => {
              Qs[ss] || this.walkSync(Qs)
            }));
            else {
              let ss = this.listeners[Ts];
              if (ss && this.visitSync(ss, Qs.toProxy())) return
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
      return ys.registerPostcss = ss => {
        Ms = ss
      }, Of = ys, ys.default = ys, Fs.registerLazyResult(ys), Ds.registerLazyResult(ys), Of
    }

    function Pf() {
      if (nf) return ef;
      nf = 1;
      let ss = function() {
          if (yf) return Mf;
          yf = 1;
          let ss = If(),
            Qs = Lf(),
            fs = (mf(), Xf());
          const Ts = Ef();
          class ws {
            constructor(fs, ws, Ds) {
              let Ks;
              ws = ws.toString(), this.stringified = !1, this._processor = fs, this._css = ws, this._opts = Ds, this._map = void 0;
              let ls = Qs;
              this.result = new Ts(this._processor, Ks, this._opts), this.result.css = ws;
              let Fs = this;
              Object.defineProperty(this.result, "root", {
                get: () => Fs.root
              });
              let vs = new ss(ls, Ks, this._opts, ws);
              if (vs.isMap()) {
                let [ss, Qs] = vs.generate();
                ss && (this.result.css = ss), Qs && (this.result.map = Qs)
              } else vs.clearAnnotation(), this.result.css = vs.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ss) {
              return this.async().catch(ss)
            } finally(ss) {
              return this.async().then(ss, ss)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ss, Qs) {
              return this.async().then(ss, Qs)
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
              let ss, Qs = fs;
              try {
                ss = Qs(this._css, this._opts)
              } catch (Ts) {
                this.error = Ts
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Mf = ws, ws.default = ws, Mf
        }(),
        Qs = Rf(),
        fs = qf(),
        Ts = Yf();
      class ws {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let Qs = [];
          for (let fs of ss)
            if (!0 === fs.postcss ? fs = fs() : fs.postcss && (fs = fs.postcss), "object" === typeof fs && Array.isArray(fs.plugins)) Qs = Qs.concat(fs.plugins);
            else if ("object" === typeof fs && fs.postcssPlugin) Qs.push(fs);
          else if ("function" === typeof fs) Qs.push(fs);
          else {
            if ("object" !== typeof fs || !fs.parse && !fs.stringify) throw new Error(fs + " is not a PostCSS plugin")
          }
          return Qs
        }
        process(fs) {
          let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Ts.parser || Ts.stringifier || Ts.syntax ? new Qs(this, fs, Ts) : new ss(this, fs, Ts)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return ef = ws, ws.default = ws, Ts.registerProcessor(ws), fs.registerProcessor(ws), ef
    }
    const of = OQ(function() {
      if (Cf) return jf;
      Cf = 1;
      let ss = GQ(),
        Qs = tf(),
        fs = Rf(),
        Ts = xf(),
        ws = Pf(),
        Ds = Lf(),
        Ks = function() {
          if (Gf) return Nf;
          Gf = 1;
          let ss = tf(),
            Qs = rf(),
            fs = pf(),
            Ts = zf(),
            ws = uf(),
            Ds = Yf(),
            Ks = bf();

          function ls(Fs, vs) {
            if (Array.isArray(Fs)) return Fs.map((ss => ls(ss)));
            let {
              inputs: Us,
              ...Hs
            } = Fs;
            if (Us) {
              vs = [];
              for (let ss of Us) {
                let fs = {
                  ...ss,
                  __proto__: ws.prototype
                };
                fs.map && (fs.map = {
                  ...fs.map,
                  __proto__: Qs.prototype
                }), vs.push(fs)
              }
            }
            if (Hs.nodes && (Hs.nodes = Fs.nodes.map((ss => ls(ss, vs)))), Hs.source) {
              let {
                inputId: ss,
                ...Qs
              } = Hs.source;
              Hs.source = Qs, null != ss && (Hs.source.input = vs[ss])
            }
            if ("root" === Hs.type) return new Ds(Hs);
            if ("decl" === Hs.type) return new ss(Hs);
            if ("rule" === Hs.type) return new Ks(Hs);
            if ("comment" === Hs.type) return new fs(Hs);
            if ("atrule" === Hs.type) return new Ts(Hs);
            throw new Error("Unknown node type: " + Fs.type)
          }
          return Nf = ls, ls.default = ls, Nf
        }(),
        ls = qf(),
        Fs = Vf(),
        vs = pf(),
        Us = zf(),
        Hs = Ef(),
        as = uf(),
        Bs = Xf(),
        Os = gf(),
        As = bf(),
        Ms = Yf(),
        ys = df();

      function es() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return 1 === Qs.length && Array.isArray(Qs[0]) && (Qs = Qs[0]), new ws(Qs)
      }
      return es.plugin = function(ss, Qs) {
        let fs, Ts = !1;

        function Ds() {
          console && console.warn && !Ts && (Ts = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ss + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let fs = Qs(...arguments);
          return fs.postcssPlugin = ss, fs.postcssVersion = (new ws).version, fs
        }
        return Object.defineProperty(Ds, "postcss", {
          get: () => (fs || (fs = Ds()), fs)
        }), Ds.process = function(ss, Qs, fs) {
          return es([Ds(fs)]).process(ss, Qs)
        }, Ds
      }, es.stringify = Ds, es.parse = Bs, es.fromJSON = Ks, es.list = Os, es.comment = ss => new vs(ss), es.atRule = ss => new Us(ss), es.decl = ss => new Qs(ss), es.rule = ss => new As(ss), es.root = ss => new Ms(ss), es.document = ss => new ls(ss), es.CssSyntaxError = ss, es.Declaration = Qs, es.oV = Ts, es.Processor = ws, es.Document = ls, es.Comment = vs, es.Warning = Fs, es.AtRule = Us, es.Result = Hs, es.Input = as, es.Rule = As, es.Root = Ms, es.Node = ys, fs.registerPostcss(es), jf = es, es.default = es, jf
    }());
    of.stringify, of.fromJSON, of.plugin, of.parse, of.list, of.document, of.comment, of.atRule, of.rule, of.decl, of.root, of.CssSyntaxError, of.Declaration, of.oV, of.Processor, of.Document, of.Comment, of.Warning, of.AtRule, of.Result, of.Input, of.Rule, of.Root, of.Node;
    const Sf = {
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

    function sT(ss, Qs) {
      const fs = null == Qs ? void 0 : Qs.stylesWithHoverClass.get(ss);
      if (fs) return fs;
      let Ts = ss;
      try {
        Ts = of([aQ, BQ]).process(ss).css
      } catch (ws) {
        console.warn("Failed to adapt css for replay", ws)
      }
      return null == Qs || Qs.stylesWithHoverClass.set(ss, Ts), Ts
    }

    function QT() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const fT = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      TT = new WeakSet;

    function wT(ss) {
      if (ss.UNSAFE_allowUnprotectedRebuild) return;
      const Qs = ss.doc.defaultView;
      if (Qs && (!TT.has(ss.doc) || ! function(ss) {
          if (!ss || "IFRAME" !== ss.tagName) return !1;
          if (!("sandbox" in ss)) return !1;
          const Qs = Array.from(ss.sandbox);
          return 1 === Qs.length && "allow-same-origin" === Qs[0]
        }(Qs.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function DT(ss, Qs, fs, Ts) {
      const {
        doc: ws,
        hackCss: Ds,
        cache: Ks
      } = Ts;
      ss.childNodes.length ? function(ss, Qs, fs, Ts) {
        const ws = [];
        for (const Us of ss.childNodes) Us.type === Fs.Text && ws.push(Us);
        const Ds = Qs.split("/* rr_split */");
        for (; Ds.length > 1 && Ds.length > ws.length;) Ds.splice(-2, 2, Ds.slice(-2).join(""));
        let Ks = "";
        fs && (Ks = sT(Ds.join(""), Ts));
        let ls = 0,
          vs = -1;
        for (let Fs = 0; Fs < ws.length && Fs !== Ds.length; Fs++) {
          const ss = ws[Fs];
          let Qs = Ds[Fs];
          const Ts = Fs < Ds.length - 1 ? Ds[Fs + 1] : null;
          if (fs && Ts) {
            let ss = ls,
              fs = Ts.length;
            fs = Math.min(fs, 30);
            let ws = !1;
            for (; fs > 2; fs--) {
              const Qs = Ts.substring(0, fs),
                Ds = Ks.substring(ls).indexOf(Qs);
              if (ws = -1 !== Ds, ws) {
                ss += Ds;
                break
              }
            }
            ws || (ss += Qs.length), Qs = Ks.substring(ls, ss), ls = ss
          } else fs && (Qs = Ks.substring(ls)); - 1 !== vs && (Qs = Qs.substring(vs)), Ts && (-1 !== vs || Qs.endsWith("0p") && Ts.startsWith("x")) && (vs = Ts.indexOf("}"), -1 !== vs && (vs += 1, Qs += Ts.substring(0, vs))), ss.textContent = Qs
        }
      }(ss, fs, Ds, Ks) : (Ds && (fs = sT(fs, Ks)), Qs.appendChild(ws.createTextNode(fs)))
    }

    function KT(ss, Qs) {
      var fs;
      const {
        doc: Ts,
        hackCss: ws,
        cache: Ds
      } = Qs;
      switch (ss.type) {
        case Fs.Document:
          return Ts.implementation.createDocument(null, "", null);
        case Fs.DocumentType:
          return Ts.implementation.createDocumentType(ss.name || "html", ss.publicId, ss.systemId);
        case Fs.Element: {
          const ws = function(ss) {
            let Qs = Sf[ss.tagName] ? Sf[ss.tagName] : ss.tagName;
            return "link" === Qs && ss.attributes._cssText && (Qs = "style"), Qs
          }(ss);
          let Ds;
          ss.isSVG ? Ds = Ts.createElementNS("http://www.w3.org/2000/svg", ws) : (ss.isCustom && (null == (fs = Ts.defaultView) ? void 0 : fs.customElements) && !Ts.defaultView.customElements.get(ss.tagName) && Ts.defaultView.customElements.define(ss.tagName, class extends Ts.defaultView.HTMLElement {}), Ds = Ts.createElement(ws));
          const ls = {};
          for (const fs in ss.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ss.attributes, fs)) continue;
            let Fs = ss.attributes[fs];
            if (("option" !== ws || "selected" !== fs || !1 !== Fs) && null !== Fs)
              if (!0 === Fs && (Fs = ""), fs.startsWith("rr_")) ls[fs] = Fs;
              else {
                if ("string" !== typeof Fs);
                else {
                  if ("style" === ws && "_cssText" === fs) {
                    DT(ss, Ds, Fs, Qs);
                    continue
                  }
                  if ("textarea" === ws && "value" === fs) {
                    Ds.appendChild(Ts.createTextNode(Fs)), ss.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ss.isSVG && "xlink:href" === fs) Ds.setAttributeNS("http://www.w3.org/1999/xlink", fs, Fs.toString());
                  else if ("onload" === fs || "onclick" === fs || "onmouse" === fs.substring(0, 7)) Ds.setAttribute("_" + fs, Fs.toString());
                  else {
                    if ("meta" === ws && "Content-Security-Policy" === ss.attributes["http-equiv"] && "content" === fs) {
                      Ds.setAttribute("csp-content", Fs.toString());
                      continue
                    }
                    "link" === ws && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ws && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === us(ss.attributes.href) || ("img" === ws && ss.attributes.srcset && ss.attributes.rr_dataURL ? Ds.setAttribute("rrweb-original-srcset", ss.attributes.srcset) : Ds.setAttribute(fs, Fs.toString()))
                  }
                } catch (Ks) {}
              }
          }
          for (const Qs in ls) {
            const fs = ls[Qs];
            if ("canvas" === ws && "rr_dataURL" === Qs) {
              const ss = Ts.createElement("img");
              ss.onload = () => {
                const Qs = Ds.getContext("2d");
                Qs && Qs.drawImage(ss, 0, 0, ss.width, ss.height)
              }, ss.src = fs.toString(), Ds.RRNodeType && (Ds.rr_dataURL = fs.toString())
            } else if ("img" === ws && "rr_dataURL" === Qs) {
              const Qs = Ds;
              Qs.currentSrc.startsWith("data:") || (Qs.setAttribute("rrweb-original-src", ss.attributes.src), Qs.src = fs.toString())
            }
            if ("rr_width" === Qs) Ds.style.setProperty("width", fs.toString());
            else if ("rr_height" === Qs) Ds.style.setProperty("height", fs.toString());
            else if ("rr_mediaCurrentTime" === Qs && "number" === typeof fs) Ds.currentTime = fs;
            else if ("rr_mediaState" === Qs) switch (fs) {
              case "played":
                Ds.play().catch((ss => console.warn("media playback error", ss)));
                break;
              case "paused":
                Ds.pause()
            } else "rr_mediaPlaybackRate" === Qs && "number" === typeof fs ? Ds.playbackRate = fs : "rr_mediaMuted" === Qs && "boolean" === typeof fs ? Ds.muted = fs : "rr_mediaLoop" === Qs && "boolean" === typeof fs ? Ds.loop = fs : "rr_mediaVolume" === Qs && "number" === typeof fs ? Ds.volume = fs : "rr_open_mode" === Qs && Ds.setAttribute("rr_open_mode", fs)
          }
          if (ss.isShadowHost)
            if (Ds.shadowRoot)
              for (; Ds.shadowRoot.firstChild;) Ds.shadowRoot.removeChild(Ds.shadowRoot.firstChild);
            else Ds.attachShadow({
              mode: "open"
            });
          return "input" !== ws && "textarea" !== ws || Ds.setAttribute("autocomplete", "off"), Ds
        }
        case Fs.Text:
          return ss.isStyle && ws ? Ts.createTextNode(sT(ss.textContent, Ds)) : Ts.createTextNode(ss.textContent);
        case Fs.CDATA:
          return Ts.createCDATASection(ss.textContent);
        case Fs.Comment:
          return Ts.createComment(ss.textContent);
        default:
          return null
      }
    }

    function lT(ss, Qs) {
      const {
        doc: fs,
        mirror: Ts,
        skipChild: ws = !1,
        hackCss: Ds = !0,
        afterAppend: Ks,
        cache: ls
      } = Qs;
      if (Ts.has(ss.id)) {
        const Qs = Ts.Wws(ss.id),
          fs = Ts.getMeta(Qs);
        if (Us = ss, (vs = fs) && Us && vs.type === Us.type && (vs.type === Fs.Document ? vs.compatMode === Us.compatMode : vs.type === Fs.DocumentType ? vs.name === Us.name && vs.publicId === Us.publicId && vs.systemId === Us.systemId : vs.type === Fs.Comment || vs.type === Fs.Text || vs.type === Fs.CDATA ? vs.textContent === Us.textContent : vs.type === Fs.Element && vs.tagName === Us.tagName && JSON.stringify(vs.attributes) === JSON.stringify(Us.attributes) && vs.isSVG === Us.isSVG && vs.needBlock === Us.needBlock)) return Ts.Wws(ss.id)
      }
      var vs, Us;
      let Hs = KT(ss, {
        doc: fs,
        hackCss: Ds,
        cache: ls
      });
      if (!Hs) return null;
      if (ss.rootId && Ts.Wws(ss.rootId) !== fs && Ts.replace(ss.rootId, fs), ss.type === Fs.Document && (fs.close(), fs.open(), "BackCompat" === ss.compatMode && ss.childNodes && ss.childNodes[0].type !== Fs.DocumentType && (ss.childNodes[0].type === Fs.Element && "xmlns" in ss.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ss.childNodes[0].attributes.xmlns ? fs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : fs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Hs = fs), Ts.add(Hs, ss), (ss.type === Fs.Document || ss.type === Fs.Element) && !ws)
        for (const as of ss.childNodes) {
          const Qs = lT(as, {
            doc: fs,
            mirror: Ts,
            skipChild: !1,
            hackCss: Ds,
            afterAppend: Ks,
            cache: ls
          });
          if (Qs) {
            if (as.isShadow && Ns(Hs) && Hs.shadowRoot) Hs.shadowRoot.appendChild(Qs);
            else if (ss.type === Fs.Document && as.type == Fs.Element) {
              const ss = Qs;
              let fs = null;
              ss.childNodes.forEach((ss => {
                "BODY" === ss.nodeName && (fs = ss)
              })), fs ? (ss.removeChild(fs), Hs.appendChild(Qs), ss.appendChild(fs)) : Hs.appendChild(Qs)
            } else Hs.appendChild(Qs);
            Ks && Ks(Qs, as.id)
          } else console.warn("Failed to rebuild", as)
        }
      return Hs
    }

    function FT(ss, Qs) {
      wT(Qs);
      const {
        doc: fs,
        onVisit: Ts,
        hackCss: ws = !0,
        afterAppend: Ds,
        cache: Ks,
        mirror: ls = new hs
      } = Qs, vs = lT(ss, {
        doc: fs,
        mirror: ls,
        skipChild: !1,
        hackCss: ws,
        afterAppend: Ds,
        cache: Ks
      });
      return function(ss, Qs) {
        for (const Ts of ss.getIds()) ss.has(Ts) && (fs = ss.Wws(Ts), Qs(fs));
        var fs
      }(ls, (ss => {
        Ts && Ts(ss),
          function(ss, Qs) {
            const fs = Qs.getMeta(ss);
            if ((null == fs ? void 0 : fs.type) !== Fs.Element) return;
            const Ts = ss;
            for (const ws in fs.attributes) {
              if (!Object.prototype.hasOwnProperty.call(fs.attributes, ws) || !ws.startsWith("rr_")) continue;
              const ss = fs.attributes[ws];
              "rr_scrollLeft" === ws && (Ts.scrollLeft = ss), "rr_scrollTop" === ws && (Ts.scrollTop = ss)
            }
          }(ss, ls)
      })), vs
    }
    var vT = Object.defineProperty,
      UT = (ss, Qs, fs) => ((ss, Qs, fs) => Qs in ss ? vT(ss, Qs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: fs
      }) : ss[Qs] = fs)(ss, "symbol" !== typeof Qs ? Qs + "" : Qs, fs),
      HT = Object.defineProperty,
      aT = (ss, Qs, fs) => ((ss, Qs, fs) => Qs in ss ? HT(ss, Qs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: fs
      }) : ss[Qs] = fs)(ss, "symbol" !== typeof Qs ? Qs + "" : Qs, fs);
    Date.now().toString();
    let BT = class {
      constructor() {
        aT(this, "idNodeMap", new Map), aT(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Qs;
        if (!ss) return -1;
        return (null == (Qs = this.getMeta(ss)) ? void 0 : Qs.id) ?? -1
      }
      Wws(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Qs = this.getId(ss);
        this.idNodeMap.delete(Qs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Qs) {
        const fs = Qs.id;
        this.idNodeMap.set(fs, ss), this.nodeMetaMap.set(ss, Qs)
      }
      replace(ss, Qs) {
        const fs = this.Wws(ss);
        if (fs) {
          const ss = this.nodeMetaMap.get(fs);
          ss && this.nodeMetaMap.set(Qs, ss)
        }
        this.idNodeMap.set(ss, Qs)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function OT(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function AT(ss) {
      if (ss.__esModule) return ss;
      var Qs = ss.default;
      if ("function" == typeof Qs) {
        var fs = function ss() {
          return this instanceof ss ? Reflect.construct(Qs, arguments, this.constructor) : Qs.apply(this, arguments)
        };
        fs.prototype = Qs.prototype
      } else fs = {};
      return Object.defineProperty(fs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(Qs) {
        var Ts = Object.getOwnPropertyDescriptor(ss, Qs);
        Object.defineProperty(fs, Qs, Ts.get ? Ts : {
          enumerable: !0,
          get: function() {
            return ss[Qs]
          }
        })
      })), fs
    }
    var MT, yT = {
      exports: {}
    };

    function eT() {
      if (MT) return yT.exports;
      MT = 1;
      var ss = String,
        Qs = function() {
          return {
            isColorSupported: !1,
            reset: ss,
            bold: ss,
            dim: ss,
            italic: ss,
            underline: ss,
            inverse: ss,
            hidden: ss,
            strikethrough: ss,
            black: ss,
            red: ss,
            green: ss,
            yellow: ss,
            blue: ss,
            magenta: ss,
            cyan: ss,
            white: ss,
            gray: ss,
            bgBlack: ss,
            bgRed: ss,
            bgGreen: ss,
            bgYellow: ss,
            bgBlue: ss,
            bgMagenta: ss,
            bgCyan: ss,
            bgWhite: ss
          }
        };
      return yT.exports = Qs(), yT.exports.createColors = Qs, yT.exports
    }
    const nT = AT(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var NT, cT;

    function GT() {
      if (cT) return NT;
      cT = 1;
      let ss = eT(),
        Qs = nT;
      class fs extends Error {
        constructor(ss, Qs, Ts, ws, Ds, Ks) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Ds && (this.file = Ds), ws && (this.source = ws), Ks && (this.plugin = Ks), "undefined" !== typeof Qs && "undefined" !== typeof Ts && ("number" === typeof Qs ? (this.line = Qs, this.column = Ts) : (this.line = Qs.line, this.column = Qs.column, this.endLine = Ts.line, this.endColumn = Ts.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, fs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(fs) {
          if (!this.source) return "";
          let Ts = this.source;
          null == fs && (fs = ss.isColorSupported), Qs && fs && (Ts = Qs(Ts));
          let ws, Ds, Ks = Ts.split(/\r?\n/),
            ls = Math.max(this.line - 3, 0),
            Fs = Math.min(this.line + 2, Ks.length),
            vs = String(Fs).length;
          if (fs) {
            let {
              bold: Qs,
              gray: fs,
              red: Ts
            } = ss.createColors(!0);
            ws = ss => Qs(Ts(ss)), Ds = ss => fs(ss)
          } else ws = Ds = ss => ss;
          return Ks.slice(ls, Fs).map(((ss, Qs) => {
            let fs = ls + 1 + Qs,
              Ts = " " + (" " + fs).slice(-vs) + " | ";
            if (fs === this.line) {
              let Qs = Ds(Ts.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ws(">") + Ds(Ts) + ss + "\n " + Qs + ws("^")
            }
            return " " + Ds(Ts) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return NT = fs, fs.default = fs, NT
    }
    var jT, CT, kT, hT, ZT, LT, dT, tT, JT, rT, uT, IT, pT, xT, qT, mT, iT, VT, ET, zT, YT, gT, bT, WT, XT, RT, PT, oT, ST, sw, Qw, fw, Tw, ww, Dw, Kw, lw, Fw, vw, Uw, Hw, aw, Bw, Ow, Aw, Mw, yw, ew, nw, Nw, Gw, jw, Cw, kw = {};

    function hw() {
      return jT || (jT = 1, kw.isClean = Symbol("isClean"), kw.my = Symbol("my")), kw
    }

    function Zw() {
      if (kT) return CT;
      kT = 1;
      const ss = {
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
      class Qs {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, Qs) {
          let fs = "@" + ss.name,
            Ts = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? fs += ss.raws.afterName : Ts && (fs += " "), ss.nodes) this.block(ss, fs + Ts);
          else {
            let ws = (ss.raws.between || "") + (Qs ? ";" : "");
            this.builder(fs + Ts + ws, ss)
          }
        }
        beforeAfter(ss, Qs) {
          let fs;
          fs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Qs ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let Ts = ss.parent,
            ws = 0;
          for (; Ts && "root" !== Ts.type;) ws += 1, Ts = Ts.parent;
          if (fs.includes("\n")) {
            let Qs = this.raw(ss, null, "indent");
            if (Qs.length)
              for (let ss = 0; ss < ws; ss++) fs += Qs
          }
          return fs
        }
        block(ss, Qs) {
          let fs, Ts = this.raw(ss, "between", "beforeOpen");
          this.builder(Qs + Ts + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), fs = this.raw(ss, "after")) : fs = this.raw(ss, "after", "emptyBody"), fs && this.builder(fs), this.builder("}", ss, "end")
        }
        body(ss) {
          let Qs = ss.nodes.length - 1;
          for (; Qs > 0 && "comment" === ss.nodes[Qs].type;) Qs -= 1;
          let fs = this.raw(ss, "semicolon");
          for (let Ts = 0; Ts < ss.nodes.length; Ts++) {
            let ws = ss.nodes[Ts],
              Ds = this.raw(ws, "before");
            Ds && this.builder(Ds), this.stringify(ws, Qs !== Ts || fs)
          }
        }
        comment(ss) {
          let Qs = this.raw(ss, "left", "commentLeft"),
            fs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + Qs + ss.text + fs + "*/", ss)
        }
        decl(ss, Qs) {
          let fs = this.raw(ss, "between", "colon"),
            Ts = ss.prop + fs + this.rawValue(ss, "value");
          ss.important && (Ts += ss.raws.important || " !important"), Qs && (Ts += ";"), this.builder(Ts, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(Qs, fs, Ts) {
          let ws;
          if (Ts || (Ts = fs), fs && (ws = Qs.raws[fs], "undefined" !== typeof ws)) return ws;
          let Ds = Qs.parent;
          if ("before" === Ts) {
            if (!Ds || "root" === Ds.type && Ds.first === Qs) return "";
            if (Ds && "document" === Ds.type) return ""
          }
          if (!Ds) return ss[Ts];
          let Ks = Qs.root();
          if (Ks.rawCache || (Ks.rawCache = {}), "undefined" !== typeof Ks.rawCache[Ts]) return Ks.rawCache[Ts];
          if ("before" === Ts || "after" === Ts) return this.beforeAfter(Qs, Ts);
          {
            let ss = "raw" + ((ls = Ts)[0].toUpperCase() + ls.slice(1));
            this[ss] ? ws = this[ss](Ks, Qs) : Ks.walk((ss => {
              if (ws = ss.raws[fs], "undefined" !== typeof ws) return !1
            }))
          }
          var ls;
          return "undefined" === typeof ws && (ws = ss[Ts]), Ks.rawCache[Ts] = ws, ws
        }
        rawBeforeClose(ss) {
          let Qs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Qs = ss.raws.after, Qs.includes("\n") && (Qs = Qs.replace(/[^\n]+$/, "")), !1
          })), Qs && (Qs = Qs.replace(/\S/g, "")), Qs
        }
        rawBeforeComment(ss, Qs) {
          let fs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return fs = ss.raws.before, fs.includes("\n") && (fs = fs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof fs ? fs = this.raw(Qs, null, "beforeDecl") : fs && (fs = fs.replace(/\S/g, "")), fs
        }
        rawBeforeDecl(ss, Qs) {
          let fs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return fs = ss.raws.before, fs.includes("\n") && (fs = fs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof fs ? fs = this.raw(Qs, null, "beforeRule") : fs && (fs = fs.replace(/\S/g, "")), fs
        }
        rawBeforeOpen(ss) {
          let Qs;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (Qs = ss.raws.between, "undefined" !== typeof Qs)) return !1
          })), Qs
        }
        rawBeforeRule(ss) {
          let Qs;
          return ss.walk((fs => {
            if (fs.nodes && (fs.parent !== ss || ss.first !== fs) && "undefined" !== typeof fs.raws.before) return Qs = fs.raws.before, Qs.includes("\n") && (Qs = Qs.replace(/[^\n]+$/, "")), !1
          })), Qs && (Qs = Qs.replace(/\S/g, "")), Qs
        }
        rawColon(ss) {
          let Qs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return Qs = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), Qs
        }
        rawEmptyBody(ss) {
          let Qs;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (Qs = ss.raws.after, "undefined" !== typeof Qs)) return !1
          })), Qs
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let Qs;
          return ss.walk((fs => {
            let Ts = fs.parent;
            if (Ts && Ts !== ss && Ts.parent && Ts.parent === ss && "undefined" !== typeof fs.raws.before) {
              let ss = fs.raws.before.split("\n");
              return Qs = ss[ss.length - 1], Qs = Qs.replace(/\S/g, ""), !1
            }
          })), Qs
        }
        rawSemicolon(ss) {
          let Qs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Qs = ss.raws.semicolon, "undefined" !== typeof Qs)) return !1
          })), Qs
        }
        rawValue(ss, Qs) {
          let fs = ss[Qs],
            Ts = ss.raws[Qs];
          return Ts && Ts.value === fs ? Ts.raw : fs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, Qs) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, Qs)
        }
      }
      return CT = Qs, Qs.default = Qs, CT
    }

    function Lw() {
      if (ZT) return hT;
      ZT = 1;
      let ss = Zw();

      function Qs(Qs, fs) {
        new ss(fs).stringify(Qs)
      }
      return hT = Qs, Qs.default = Qs, hT
    }

    function dw() {
      if (dT) return LT;
      dT = 1;
      let {
        isClean: ss,
        my: Qs
      } = hw(), fs = GT(), Ts = Zw(), ws = Lw();

      function Ds(ss, Qs) {
        let fs = new ss.constructor;
        for (let Ts in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, Ts)) continue;
          if ("proxyCache" === Ts) continue;
          let ws = ss[Ts],
            Ks = typeof ws;
          "parent" === Ts && "object" === Ks ? Qs && (fs[Ts] = Qs) : "source" === Ts ? fs[Ts] = ws : Array.isArray(ws) ? fs[Ts] = ws.map((ss => Ds(ss, fs))) : ("object" === Ks && null !== ws && (ws = Ds(ws)), fs[Ts] = ws)
        }
        return fs
      }
      class Ks {
        constructor() {
          let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[Qs] = !0;
          for (let ss in fs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let Qs of fs[ss]) "function" === typeof Qs.clone ? this.append(Qs.clone()) : this.append(Qs)
            } else this[ss] = fs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let Qs = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Qs.input.from}:${Qs.start.line}:${Qs.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Qs in ss) this[Qs] = ss[Qs];
          return this
        }
        before(ss) {
          return this.parent.insertBefore(this, ss), this
        }
        cleanRaws(ss) {
          delete this.raws.before, delete this.raws.after, ss || delete this.raws.between
        }
        clone() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qs = Ds(this);
          for (let fs in ss) Qs[fs] = ss[fs];
          return Qs
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qs = this.clone(ss);
          return this.parent.insertAfter(this, Qs), Qs
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qs = this.clone(ss);
          return this.parent.insertBefore(this, Qs), Qs
        }
        error(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: fs,
              start: Ts
            } = this.rangeBy(Qs);
            return this.source.input.error(ss, {
              column: Ts.column,
              line: Ts.line
            }, {
              column: fs.column,
              line: fs.line
            }, Qs)
          }
          return new fs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, Qs) => "proxyOf" === Qs ? ss : "root" === Qs ? () => ss.root().toProxy() : ss[Qs],
            set: (ss, Qs, fs) => (ss[Qs] === fs || (ss[Qs] = fs, "prop" !== Qs && "value" !== Qs && "name" !== Qs && "params" !== Qs && "important" !== Qs && "text" !== Qs || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let Qs = this;
            for (; Qs = Qs.parent;) Qs[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, Qs) {
          let fs = this.source.start;
          if (ss.index) fs = this.positionInside(ss.index, Qs);
          else if (ss.word) {
            let Ts = (Qs = this.toString()).indexOf(ss.word); - 1 !== Ts && (fs = this.positionInside(Ts, Qs))
          }
          return fs
        }
        positionInside(ss, Qs) {
          let fs = Qs || this.toString(),
            Ts = this.source.start.column,
            ws = this.source.start.line;
          for (let Ds = 0; Ds < ss; Ds++) "\n" === fs[Ds] ? (Ts = 1, ws += 1) : Ts += 1;
          return {
            column: Ts,
            line: ws
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let Qs = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            fs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Qs.column + 1,
              line: Qs.line
            };
          if (ss.word) {
            let Ts = this.toString(),
              ws = Ts.indexOf(ss.word); - 1 !== ws && (Qs = this.positionInside(ws, Ts), fs = this.positionInside(ws + ss.word.length, Ts))
          } else ss.start ? Qs = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (Qs = this.positionInside(ss.index)), ss.end ? fs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? fs = this.positionInside(ss.endIndex) : ss.index && (fs = this.positionInside(ss.index + 1));
          return (fs.line < Qs.line || fs.line === Qs.line && fs.column <= Qs.column) && (fs = {
            column: Qs.column + 1,
            line: Qs.line
          }), {
            end: fs,
            start: Qs
          }
        }
        raw(ss, Qs) {
          return (new Ts).raw(this, ss, Qs)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Ts = this,
              ws = !1;
            for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
            for (let ss of Qs) ss === this ? ws = !0 : ws ? (this.parent.insertAfter(Ts, ss), Ts = ss) : this.parent.insertBefore(Ts, ss);
            ws || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, Qs) {
          let fs = {},
            Ts = null == Qs;
          Qs = Qs || new Map;
          let ws = 0;
          for (let Ds in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ds)) continue;
            if ("parent" === Ds || "proxyCache" === Ds) continue;
            let ss = this[Ds];
            if (Array.isArray(ss)) fs[Ds] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Qs) : ss));
            else if ("object" === typeof ss && ss.toJSON) fs[Ds] = ss.toJSON(null, Qs);
            else if ("source" === Ds) {
              let Ts = Qs.get(ss.input);
              null == Ts && (Ts = ws, Qs.set(ss.input, ws), ws++), fs[Ds] = {
                end: ss.end,
                inputId: Ts,
                start: ss.start
              }
            } else fs[Ds] = ss
          }
          return Ts && (fs.inputs = [...Qs.keys()].map((ss => ss.toJSON()))), fs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ws;
          ss.stringify && (ss = ss.stringify);
          let Qs = "";
          return ss(this, (ss => {
            Qs += ss
          })), Qs
        }
        warn(ss, Qs, fs) {
          let Ts = {
            node: this
          };
          for (let ws in fs) Ts[ws] = fs[ws];
          return ss.warn(Qs, Ts)
        }
        get proxyOf() {
          return this
        }
      }
      return LT = Ks, Ks.default = Ks, LT
    }

    function tw() {
      if (JT) return tT;
      JT = 1;
      let ss = dw();
      class Qs extends ss {
        constructor(ss) {
          ss && "undefined" !== typeof ss.value && "string" !== typeof ss.value && (ss = {
            ...ss,
            value: String(ss.value)
          }), super(ss), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return tT = Qs, Qs.default = Qs, tT
    }

    function Jw() {
      if (uT) return rT;
      uT = 1;
      return rT = {
        nanoid: function() {
          let ss = "",
            Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Qs--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let fs = "",
              Ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qs;
            for (; Ts--;) fs += ss[Math.random() * ss.length | 0];
            return fs
          }
        }
      }, rT
    }

    function rw() {
      if (pT) return IT;
      pT = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Qs
      } = nT, {
        existsSync: fs,
        readFileSync: Ts
      } = nT, {
        dirname: ws,
        join: Ds
      } = nT;
      class Ks {
        constructor(ss, Qs) {
          if (!1 === Qs.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let fs = Qs.map ? Qs.map.prev : void 0,
            Ts = this.loadMap(Qs.from, fs);
          !this.mapFile && Qs.from && (this.mapFile = Qs.from), this.mapFile && (this.root = ws(this.mapFile)), Ts && (this.text = Ts)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return Qs = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Qs, "base64").toString() : window.atob(Qs);
          var Qs;
          let fs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + fs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let Qs = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Qs) return;
          let fs = ss.lastIndexOf(Qs.pop()),
            Ts = ss.indexOf("*/", fs);
          fs > -1 && Ts > -1 && (this.annotation = this.getAnnotationURL(ss.substring(fs, Ts)))
        }
        loadFile(ss) {
          if (this.root = ws(ss), fs(ss)) return this.mapFile = ss, Ts(ss, "utf-8").toString().trim()
        }
        loadMap(fs, Ts) {
          if (!1 === Ts) return !1;
          if (Ts) {
            if ("string" === typeof Ts) return Ts;
            if ("function" !== typeof Ts) {
              if (Ts instanceof ss) return Qs.fromSourceMap(Ts).toString();
              if (Ts instanceof Qs) return Ts.toString();
              if (this.isMap(Ts)) return JSON.stringify(Ts);
              throw new Error("Unsupported previous source map format: " + Ts.toString())
            } {
              let ss = Ts(fs);
              if (ss) {
                let Qs = this.loadFile(ss);
                if (!Qs) throw new Error("Unable to load previous source map: " + ss.toString());
                return Qs
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return fs && (ss = Ds(ws(fs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, Qs) {
          return !!ss && ss.substr(0, Qs.length) === Qs
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return IT = Ks, Ks.default = Ks, IT
    }

    function uw() {
      if (qT) return xT;
      qT = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Qs
      } = nT, {
        fileURLToPath: fs,
        pathToFileURL: Ts
      } = nT, {
        isAbsolute: ws,
        resolve: Ds
      } = nT, {
        nanoid: Ks
      } = Jw(), ls = nT, Fs = GT(), vs = rw(), Us = Symbol("fromOffsetCache"), Hs = Boolean(ss && Qs), as = Boolean(Ds && ws);
      class Bs {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Qs.from && (!as || /^\w+:\/\//.test(Qs.from) || ws(Qs.from) ? this.file = Qs.from : this.file = Ds(Qs.from)), as && Hs) {
            let ss = new vs(this.css, Qs);
            if (ss.text) {
              this.map = ss;
              let Qs = ss.consumer().file;
              !this.file && Qs && (this.file = this.mapResolve(Qs))
            }
          }
          this.file || (this.id = "<input css " + Ks(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, Qs, fs) {
          let ws, Ds, Ks, ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Qs && "object" === typeof Qs) {
            let ss = Qs,
              Ts = fs;
            if ("number" === typeof ss.offset) {
              let Ts = this.fromOffset(ss.offset);
              Qs = Ts.line, fs = Ts.col
            } else Qs = ss.line, fs = ss.column;
            if ("number" === typeof Ts.offset) {
              let ss = this.fromOffset(Ts.offset);
              Ds = ss.line, Ks = ss.col
            } else Ds = Ts.line, Ks = Ts.column
          } else if (!fs) {
            let ss = this.fromOffset(Qs);
            Qs = ss.line, fs = ss.col
          }
          let vs = this.origin(Qs, fs, Ds, Ks);
          return ws = vs ? new Fs(ss, void 0 === vs.endLine ? vs.line : {
            column: vs.column,
            line: vs.line
          }, void 0 === vs.endLine ? vs.column : {
            column: vs.endColumn,
            line: vs.endLine
          }, vs.source, vs.file, ls.plugin) : new Fs(ss, void 0 === Ds ? Qs : {
            column: fs,
            line: Qs
          }, void 0 === Ds ? fs : {
            column: Ks,
            line: Ds
          }, this.css, this.file, ls.plugin), ws.input = {
            column: fs,
            endColumn: Ks,
            endLine: Ds,
            line: Qs,
            source: this.css
          }, this.file && (Ts && (ws.input.url = Ts(this.file).toString()), ws.input.file = this.file), ws
        }
        fromOffset(ss) {
          let Qs, fs;
          if (this[Us]) fs = this[Us];
          else {
            let ss = this.css.split("\n");
            fs = new Array(ss.length);
            let Qs = 0;
            for (let Ts = 0, ws = ss.length; Ts < ws; Ts++) fs[Ts] = Qs, Qs += ss[Ts].length + 1;
            this[Us] = fs
          }
          Qs = fs[fs.length - 1];
          let Ts = 0;
          if (ss >= Qs) Ts = fs.length - 1;
          else {
            let Qs, ws = fs.length - 2;
            for (; Ts < ws;)
              if (Qs = Ts + (ws - Ts >> 1), ss < fs[Qs]) ws = Qs - 1;
              else {
                if (!(ss >= fs[Qs + 1])) {
                  Ts = Qs;
                  break
                }
                Ts = Qs + 1
              }
          }
          return {
            col: ss - fs[Ts] + 1,
            line: Ts + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Ds(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, Qs, Ds, Ks) {
          if (!this.map) return !1;
          let ls, Fs, vs = this.map.consumer(),
            Us = vs.originalPositionFor({
              column: Qs,
              line: ss
            });
          if (!Us.source) return !1;
          "number" === typeof Ds && (ls = vs.originalPositionFor({
            column: Ks,
            line: Ds
          })), Fs = ws(Us.source) ? Ts(Us.source) : new URL(Us.source, this.map.consumer().sourceRoot || Ts(this.map.mapFile));
          let Hs = {
            column: Us.column,
            endColumn: ls && ls.column,
            endLine: ls && ls.line,
            line: Us.line,
            url: Fs.toString()
          };
          if ("file:" === Fs.protocol) {
            if (!fs) throw new Error("file: protocol is not available in this PostCSS build");
            Hs.file = fs(Fs)
          }
          let as = vs.sourceContentFor(Us.source);
          return as && (Hs.source = as), Hs
        }
        toJSON() {
          let ss = {};
          for (let Qs of ["hasBOM", "css", "file", "id"]) null != this[Qs] && (ss[Qs] = this[Qs]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return xT = Bs, Bs.default = Bs, ls && ls.registerInput && ls.registerInput(Bs), xT
    }

    function Iw() {
      if (iT) return mT;
      iT = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Qs
      } = nT, {
        dirname: fs,
        relative: Ts,
        resolve: ws,
        sep: Ds
      } = nT, {
        pathToFileURL: Ks
      } = nT, ls = uw(), Fs = Boolean(ss && Qs), vs = Boolean(fs && ws && Ts && Ds);
      return mT = class {
        constructor(ss, Qs, fs, Ts) {
          this.stringify = ss, this.mapOpts = fs.map || {}, this.root = Qs, this.opts = fs, this.css = Ts, this.originalCSS = Ts, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Qs = "\n";
          this.css.includes("\r\n") && (Qs = "\r\n"), this.css += Qs + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let Qs of this.previous()) {
            let Ts, ws = this.toUrl(this.path(Qs.file)),
              Ds = Qs.root || fs(Qs.file);
            !1 === this.mapOpts.sourcesContent ? (Ts = new ss(Qs.text), Ts.sourcesContent && (Ts.sourcesContent = null)) : Ts = Qs.consumer(), this.map.applySourceMap(Ts, ws, this.toUrl(this.path(Ds)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let Qs = this.root.nodes.length - 1; Qs >= 0; Qs--) ss = this.root.nodes[Qs], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Qs)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), vs && Fs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (Qs => {
              ss += Qs
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = Qs.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Qs({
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
          this.css = "", this.map = new Qs({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, fs, Ts = 1,
            ws = 1,
            Ds = "<no source>",
            Ks = {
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
          this.stringify(this.root, ((Qs, ls, Fs) => {
            if (this.css += Qs, ls && "end" !== Fs && (Ks.generated.line = Ts, Ks.generated.column = ws - 1, ls.source && ls.source.start ? (Ks.source = this.sourcePath(ls), Ks.original.line = ls.source.start.line, Ks.original.column = ls.source.start.column - 1, this.map.addMapping(Ks)) : (Ks.source = Ds, Ks.original.line = 1, Ks.original.column = 0, this.map.addMapping(Ks))), ss = Qs.match(/\n/g), ss ? (Ts += ss.length, fs = Qs.lastIndexOf("\n"), ws = Qs.length - fs) : ws += Qs.length, ls && "start" !== Fs) {
              let ss = ls.parent || {
                raws: {}
              };
              ("decl" === ls.type || "atrule" === ls.type && !ls.nodes) && ls === ss.last && !ss.raws.semicolon || (ls.source && ls.source.end ? (Ks.source = this.sourcePath(ls), Ks.original.line = ls.source.end.line, Ks.original.column = ls.source.end.column - 1, Ks.generated.line = Ts, Ks.generated.column = ws - 2, this.map.addMapping(Ks)) : (Ks.source = Ds, Ks.original.line = 1, Ks.original.column = 0, Ks.generated.line = Ts, Ks.generated.column = ws - 1, this.map.addMapping(Ks)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ss => ss.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ss = this.mapOpts.annotation;
          return ("undefined" === typeof ss || !0 === ss) && (!this.previous().length || this.previous().some((ss => ss.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ss => ss.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ss) {
          if (this.mapOpts.absolute) return ss;
          if (60 === ss.charCodeAt(0)) return ss;
          if (/^\w+:\/\//.test(ss)) return ss;
          let Qs = this.memoizedPaths.get(ss);
          if (Qs) return Qs;
          let Ds = this.opts.to ? fs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ds = fs(ws(Ds, this.mapOpts.annotation)));
          let Ks = Ts(Ds, ss);
          return this.memoizedPaths.set(ss, Ks), Ks
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let Qs = ss.source.input.map;
                this.previousMaps.includes(Qs) || this.previousMaps.push(Qs)
              }
            }));
            else {
              let ss = new ls(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((Qs => {
            if (Qs.source) {
              let fs = Qs.source.input.from;
              if (fs && !ss[fs]) {
                ss[fs] = !0;
                let Ts = this.usesFileUrls ? this.toFileUrl(fs) : this.toUrl(this.path(fs));
                this.map.setSourceContent(Ts, Qs.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ss = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ss, this.css)
          }
        }
        sourcePath(ss) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ss.source.input.from) : this.toUrl(this.path(ss.source.input.from))
        }
        toBase64(ss) {
          return Buffer ? Buffer.from(ss).toString("base64") : window.btoa(unescape(encodeURIComponent(ss)))
        }
        toFileUrl(ss) {
          let Qs = this.memoizedFileURLs.get(ss);
          if (Qs) return Qs;
          if (Ks) {
            let Qs = Ks(ss).toString();
            return this.memoizedFileURLs.set(ss, Qs), Qs
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let Qs = this.memoizedURLs.get(ss);
          if (Qs) return Qs;
          "\\" === Ds && (ss = ss.replace(/\\/g, "/"));
          let fs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, fs), fs
        }
      }
    }

    function pw() {
      if (ET) return VT;
      ET = 1;
      let ss = dw();
      class Qs extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return VT = Qs, Qs.default = Qs, VT
    }

    function xw() {
      if (YT) return zT;
      YT = 1;
      let ss, Qs, fs, Ts, {
          isClean: ws,
          my: Ds
        } = hw(),
        Ks = tw(),
        ls = pw(),
        Fs = dw();

      function vs(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = vs(ss.nodes)), delete ss.source, ss)))
      }

      function Us(ss) {
        if (ss[ws] = !1, ss.proxyOf.nodes)
          for (let Qs of ss.proxyOf.nodes) Us(Qs)
      }
      class Hs extends Fs {
        append() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          for (let Ts of Qs) {
            let ss = this.normalize(Ts, this.last);
            for (let Qs of ss) this.proxyOf.nodes.push(Qs)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let Qs of this.nodes) Qs.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let Qs, fs, Ts = this.getIterator();
          for (; this.indexes[Ts] < this.proxyOf.nodes.length && (Qs = this.indexes[Ts], fs = ss(this.proxyOf.nodes[Qs], Qs), !1 !== fs);) this.indexes[Ts] += 1;
          return delete this.indexes[Ts], fs
        }
        every(ss) {
          return this.nodes.every(ss)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ss = this.lastEach;
          return this.indexes[ss] = 0, ss
        }
        getProxyProcessor() {
          return {
            get: (ss, Qs) => "proxyOf" === Qs ? ss : ss[Qs] ? "each" === Qs || "string" === typeof Qs && Qs.startsWith("walk") ? function() {
              for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
              return ss[Qs](...Ts.map((ss => "function" === typeof ss ? (Qs, fs) => ss(Qs.toProxy(), fs) : ss)))
            } : "every" === Qs || "some" === Qs ? fs => ss[Qs]((function(ss) {
              for (var Qs = arguments.length, Ts = new Array(Qs > 1 ? Qs - 1 : 0), ws = 1; ws < Qs; ws++) Ts[ws - 1] = arguments[ws];
              return fs(ss.toProxy(), ...Ts)
            })) : "root" === Qs ? () => ss.root().toProxy() : "nodes" === Qs ? ss.nodes.map((ss => ss.toProxy())) : "first" === Qs || "last" === Qs ? ss[Qs].toProxy() : ss[Qs] : ss[Qs],
            set: (ss, Qs, fs) => (ss[Qs] === fs || (ss[Qs] = fs, "name" !== Qs && "params" !== Qs && "selector" !== Qs || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, Qs) {
          let fs, Ts = this.index(ss),
            ws = this.normalize(Qs, this.proxyOf.nodes[Ts]).reverse();
          Ts = this.index(ss);
          for (let Ds of ws) this.proxyOf.nodes.splice(Ts + 1, 0, Ds);
          for (let Ds in this.indexes) fs = this.indexes[Ds], Ts < fs && (this.indexes[Ds] = fs + ws.length);
          return this.markDirty(), this
        }
        insertBefore(ss, Qs) {
          let fs, Ts = this.index(ss),
            ws = 0 === Ts && "prepend",
            Ds = this.normalize(Qs, this.proxyOf.nodes[Ts], ws).reverse();
          Ts = this.index(ss);
          for (let Ks of Ds) this.proxyOf.nodes.splice(Ts, 0, Ks);
          for (let Ks in this.indexes) fs = this.indexes[Ks], Ts <= fs && (this.indexes[Ks] = fs + Ds.length);
          return this.markDirty(), this
        }
        normalize(Ts, Fs) {
          if ("string" === typeof Ts) Ts = vs(ss(Ts).nodes);
          else if ("undefined" === typeof Ts) Ts = [];
          else if (Array.isArray(Ts)) {
            Ts = Ts.slice(0);
            for (let ss of Ts) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === Ts.type && "document" !== this.type) {
            Ts = Ts.nodes.slice(0);
            for (let ss of Ts) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (Ts.type) Ts = [Ts];
          else if (Ts.prop) {
            if ("undefined" === typeof Ts.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Ts.value && (Ts.value = String(Ts.value)), Ts = [new Ks(Ts)]
          } else if (Ts.selector) Ts = [new Qs(Ts)];
          else if (Ts.name) Ts = [new fs(Ts)];
          else {
            if (!Ts.text) throw new Error("Unknown node type in node creation");
            Ts = [new ls(Ts)]
          }
          return Ts.map((ss => (ss[Ds] || Hs.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[ws] && Us(ss), "undefined" === typeof ss.raws.before && Fs && "undefined" !== typeof Fs.raws.before && (ss.raws.before = Fs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          Qs = Qs.reverse();
          for (let Ts of Qs) {
            let ss = this.normalize(Ts, this.first, "prepend").reverse();
            for (let Qs of ss) this.proxyOf.nodes.unshift(Qs);
            for (let Qs in this.indexes) this.indexes[Qs] = this.indexes[Qs] + ss.length
          }
          return this.markDirty(), this
        }
        push(ss) {
          return ss.parent = this, this.proxyOf.nodes.push(ss), this
        }
        removeAll() {
          for (let ss of this.proxyOf.nodes) ss.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ss) {
          let Qs;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let fs in this.indexes) Qs = this.indexes[fs], Qs >= ss && (this.indexes[fs] = Qs - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, Qs, fs) {
          return fs || (fs = Qs, Qs = {}), this.walkDecls((Ts => {
            Qs.props && !Qs.props.includes(Ts.prop) || Qs.fast && !Ts.value.includes(Qs.fast) || (Ts.value = Ts.value.replace(ss, fs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((Qs, fs) => {
            let Ts;
            try {
              Ts = ss(Qs, fs)
            } catch (ws) {
              throw Qs.addToError(ws)
            }
            return !1 !== Ts && Qs.walk && (Ts = Qs.walk(ss)), Ts
          }))
        }
        walkAtRules(ss, Qs) {
          return Qs ? ss instanceof RegExp ? this.walk(((fs, Ts) => {
            if ("atrule" === fs.type && ss.test(fs.name)) return Qs(fs, Ts)
          })) : this.walk(((fs, Ts) => {
            if ("atrule" === fs.type && fs.name === ss) return Qs(fs, Ts)
          })) : (Qs = ss, this.walk(((ss, fs) => {
            if ("atrule" === ss.type) return Qs(ss, fs)
          })))
        }
        walkComments(ss) {
          return this.walk(((Qs, fs) => {
            if ("comment" === Qs.type) return ss(Qs, fs)
          }))
        }
        walkDecls(ss, Qs) {
          return Qs ? ss instanceof RegExp ? this.walk(((fs, Ts) => {
            if ("decl" === fs.type && ss.test(fs.prop)) return Qs(fs, Ts)
          })) : this.walk(((fs, Ts) => {
            if ("decl" === fs.type && fs.prop === ss) return Qs(fs, Ts)
          })) : (Qs = ss, this.walk(((ss, fs) => {
            if ("decl" === ss.type) return Qs(ss, fs)
          })))
        }
        walkRules(ss, Qs) {
          return Qs ? ss instanceof RegExp ? this.walk(((fs, Ts) => {
            if ("rule" === fs.type && ss.test(fs.selector)) return Qs(fs, Ts)
          })) : this.walk(((fs, Ts) => {
            if ("rule" === fs.type && fs.selector === ss) return Qs(fs, Ts)
          })) : (Qs = ss, this.walk(((ss, fs) => {
            if ("rule" === ss.type) return Qs(ss, fs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Hs.registerParse = Qs => {
        ss = Qs
      }, Hs.registerRule = ss => {
        Qs = ss
      }, Hs.registerAtRule = ss => {
        fs = ss
      }, Hs.registerRoot = ss => {
        Ts = ss
      }, zT = Hs, Hs.default = Hs, Hs.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, fs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, Qs.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Ks.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, ls.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, Ts.prototype), ss[Ds] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Hs.rebuild(ss)
        }))
      }, zT
    }

    function qw() {
      if (bT) return gT;
      bT = 1;
      let ss, Qs, fs = xw();
      class Ts extends fs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Qs, this, fs).stringify()
        }
      }
      return Ts.registerLazyResult = Qs => {
        ss = Qs
      }, Ts.registerProcessor = ss => {
        Qs = ss
      }, gT = Ts, Ts.default = Ts, gT
    }

    function mw() {
      if (XT) return WT;
      XT = 1;
      let ss = {};
      return WT = function(Qs) {
        ss[Qs] || (ss[Qs] = !0, "undefined" !== typeof console && console.warn && console.warn(Qs))
      }
    }

    function iw() {
      if (PT) return RT;
      PT = 1;
      class ss {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, Qs.node && Qs.node.source) {
            let ss = Qs.node.rangeBy(Qs);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let fs in Qs) this[fs] = Qs[fs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return RT = ss, ss.default = ss, RT
    }

    function Vw() {
      if (ST) return oT;
      ST = 1;
      let ss = iw();
      class Qs {
        constructor(ss, Qs, fs) {
          this.processor = ss, this.messages = [], this.root = Qs, this.opts = fs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Qs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          fs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (fs.plugin = this.lastPlugin.postcssPlugin);
          let Ts = new ss(Qs, fs);
          return this.messages.push(Ts), Ts
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return oT = Qs, Qs.default = Qs, oT
    }

    function Ew() {
      if (Tw) return fw;
      Tw = 1;
      let ss = xw();
      class Qs extends ss {
        constructor(ss) {
          super(ss), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return fw = Qs, Qs.default = Qs, ss.registerAtRule(Qs), fw
    }

    function zw() {
      if (Dw) return ww;
      Dw = 1;
      let ss, Qs, fs = xw();
      class Ts extends fs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, Qs, fs) {
          let Ts = super.normalize(ss);
          if (Qs)
            if ("prepend" === fs) this.nodes.length > 1 ? Qs.raws.before = this.nodes[1].raws.before : delete Qs.raws.before;
            else if (this.first !== Qs)
            for (let ws of Ts) ws.raws.before = Qs.raws.before;
          return Ts
        }
        removeChild(ss, Qs) {
          let fs = this.index(ss);
          return !Qs && 0 === fs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[fs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Qs, this, fs).stringify()
        }
      }
      return Ts.registerLazyResult = Qs => {
        ss = Qs
      }, Ts.registerProcessor = ss => {
        Qs = ss
      }, ww = Ts, Ts.default = Ts, fs.registerRoot(Ts), ww
    }

    function Yw() {
      if (lw) return Kw;
      lw = 1;
      let ss = {
        comma: Qs => ss.split(Qs, [","], !0),
        space: Qs => ss.split(Qs, [" ", "\n", "\t"]),
        split(ss, Qs, fs) {
          let Ts = [],
            ws = "",
            Ds = !1,
            Ks = 0,
            ls = !1,
            Fs = "",
            vs = !1;
          for (let Us of ss) vs ? vs = !1 : "\\" === Us ? vs = !0 : ls ? Us === Fs && (ls = !1) : '"' === Us || "'" === Us ? (ls = !0, Fs = Us) : "(" === Us ? Ks += 1 : ")" === Us ? Ks > 0 && (Ks -= 1) : 0 === Ks && Qs.includes(Us) && (Ds = !0), Ds ? ("" !== ws && Ts.push(ws.trim()), ws = "", Ds = !1) : ws += Us;
          return (fs || "" !== ws) && Ts.push(ws.trim()), Ts
        }
      };
      return Kw = ss, ss.default = ss, Kw
    }

    function gw() {
      if (vw) return Fw;
      vw = 1;
      let ss = xw(),
        Qs = Yw();
      class fs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Qs.comma(this.selector)
        }
        set selectors(ss) {
          let Qs = this.selector ? this.selector.match(/,\s*/) : null,
            fs = Qs ? Qs[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(fs)
        }
      }
      return Fw = fs, fs.default = fs, ss.registerRule(fs), Fw
    }

    function bw() {
      if (Hw) return Uw;
      Hw = 1;
      let ss = tw(),
        Qs = function() {
          if (Qw) return sw;
          Qw = 1;
          const ss = "'".charCodeAt(0),
            Qs = '"'.charCodeAt(0),
            fs = "\\".charCodeAt(0),
            Ts = "/".charCodeAt(0),
            ws = "\n".charCodeAt(0),
            Ds = " ".charCodeAt(0),
            Ks = "\f".charCodeAt(0),
            ls = "\t".charCodeAt(0),
            Fs = "\r".charCodeAt(0),
            vs = "[".charCodeAt(0),
            Us = "]".charCodeAt(0),
            Hs = "(".charCodeAt(0),
            as = ")".charCodeAt(0),
            Bs = "{".charCodeAt(0),
            Os = "}".charCodeAt(0),
            As = ";".charCodeAt(0),
            Ms = "*".charCodeAt(0),
            ys = ":".charCodeAt(0),
            es = "@".charCodeAt(0),
            ns = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Ns = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            cs = /.[\r\n"'(/\\]/,
            Gs = /[\da-f]/i;
          return sw = function(Cs) {
            let ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              qs = Cs.css.valueOf(),
              ms = xs.ignoreErrors,
              is = qs.length,
              Vs = 0,
              Es = [],
              zs = [];

            function Ys(ss) {
              throw Cs.error("Unclosed " + ss, Vs)
            }
            return {
              back: function(ss) {
                zs.push(ss)
              },
              endOfFile: function() {
                return 0 === zs.length && Vs >= is
              },
              nextToken: function(Cs) {
                if (zs.length) return zs.pop();
                if (Vs >= is) return;
                let xs = !!Cs && Cs.ignoreUnclosed;
                switch (ks = qs.charCodeAt(Vs), ks) {
                  case ws:
                  case Ds:
                  case ls:
                  case Fs:
                  case Ks:
                    hs = Vs;
                    do {
                      hs += 1, ks = qs.charCodeAt(hs)
                    } while (ks === Ds || ks === ws || ks === ls || ks === Fs || ks === Ks);
                    ps = ["space", qs.slice(Vs, hs)], Vs = hs - 1;
                    break;
                  case vs:
                  case Us:
                  case Bs:
                  case Os:
                  case ys:
                  case As:
                  case as: {
                    let ss = String.fromCharCode(ks);
                    ps = [ss, ss, Vs];
                    break
                  }
                  case Hs:
                    if (us = Es.length ? Es.pop()[1] : "", Is = qs.charCodeAt(Vs + 1), "url" === us && Is !== ss && Is !== Qs && Is !== Ds && Is !== ws && Is !== ls && Is !== Ks && Is !== Fs) {
                      hs = Vs;
                      do {
                        if (ts = !1, hs = qs.indexOf(")", hs + 1), -1 === hs) {
                          if (ms || xs) {
                            hs = Vs;
                            break
                          }
                          Ys("bracket")
                        }
                        for (rs = hs; qs.charCodeAt(rs - 1) === fs;) rs -= 1, ts = !ts
                      } while (ts);
                      ps = ["brackets", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs
                    } else hs = qs.indexOf(")", Vs + 1), Ls = qs.slice(Vs, hs + 1), -1 === hs || cs.test(Ls) ? ps = ["(", "(", Vs] : (ps = ["brackets", Ls, Vs, hs], Vs = hs);
                    break;
                  case ss:
                  case Qs:
                    Zs = ks === ss ? "'" : '"', hs = Vs;
                    do {
                      if (ts = !1, hs = qs.indexOf(Zs, hs + 1), -1 === hs) {
                        if (ms || xs) {
                          hs = Vs + 1;
                          break
                        }
                        Ys("string")
                      }
                      for (rs = hs; qs.charCodeAt(rs - 1) === fs;) rs -= 1, ts = !ts
                    } while (ts);
                    ps = ["string", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs;
                    break;
                  case es:
                    ns.lastIndex = Vs + 1, ns.test(qs), hs = 0 === ns.lastIndex ? qs.length - 1 : ns.lastIndex - 2, ps = ["at-word", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs;
                    break;
                  case fs:
                    for (hs = Vs, ds = !0; qs.charCodeAt(hs + 1) === fs;) hs += 1, ds = !ds;
                    if (ks = qs.charCodeAt(hs + 1), ds && ks !== Ts && ks !== Ds && ks !== ws && ks !== ls && ks !== Fs && ks !== Ks && (hs += 1, Gs.test(qs.charAt(hs)))) {
                      for (; Gs.test(qs.charAt(hs + 1));) hs += 1;
                      qs.charCodeAt(hs + 1) === Ds && (hs += 1)
                    }
                    ps = ["word", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs;
                    break;
                  default:
                    ks === Ts && qs.charCodeAt(Vs + 1) === Ms ? (hs = qs.indexOf("*/", Vs + 2) + 1, 0 === hs && (ms || xs ? hs = qs.length : Ys("comment")), ps = ["comment", qs.slice(Vs, hs + 1), Vs, hs], Vs = hs) : (Ns.lastIndex = Vs + 1, Ns.test(qs), hs = 0 === Ns.lastIndex ? qs.length - 1 : Ns.lastIndex - 2, ps = ["word", qs.slice(Vs, hs + 1), Vs, hs], Es.push(ps), Vs = hs)
                }
                return Vs++, ps
              },
              position: function() {
                return Vs
              }
            }
          }, sw
        }(),
        fs = pw(),
        Ts = Ew(),
        ws = zw(),
        Ds = gw();
      const Ks = {
        empty: !0,
        space: !0
      };
      return Uw = class {
        constructor(ss) {
          this.input = ss, this.root = new ws, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let Qs, fs, ws, Ds = new Ts;
          Ds.name = ss[1].slice(1), "" === Ds.name && this.unnamedAtrule(Ds, ss), this.init(Ds, ss[2]);
          let Ks = !1,
            ls = !1,
            Fs = [],
            vs = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Qs = (ss = this.tokenizer.nextToken())[0], "(" === Qs || "[" === Qs ? vs.push("(" === Qs ? ")" : "]") : "{" === Qs && vs.length > 0 ? vs.push("}") : Qs === vs[vs.length - 1] && vs.pop(), 0 === vs.length) {
              if (";" === Qs) {
                Ds.source.end = this.oN(ss[2]), Ds.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Qs) {
                ls = !0;
                break
              }
              if ("}" === Qs) {
                if (Fs.length > 0) {
                  for (ws = Fs.length - 1, fs = Fs[ws]; fs && "space" === fs[0];) fs = Fs[--ws];
                  fs && (Ds.source.end = this.oN(fs[3] || fs[2]), Ds.source.end.offset++)
                }
                this.end(ss);
                break
              }
              Fs.push(ss)
            } else Fs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Ks = !0;
              break
            }
          }
          Ds.raws.between = this.spacesAndCommentsFromEnd(Fs), Fs.length ? (Ds.raws.afterName = this.spacesAndCommentsFromStart(Fs), this.raw(Ds, "params", Fs), Ks && (ss = Fs[Fs.length - 1], Ds.source.end = this.oN(ss[3] || ss[2]), Ds.source.end.offset++, this.spaces = Ds.raws.between, Ds.raws.between = "")) : (Ds.raws.afterName = "", Ds.params = ""), ls && (Ds.nodes = [], this.current = Ds)
        }
        checkMissedSemicolon(ss) {
          let Qs = this.colon(ss);
          if (!1 === Qs) return;
          let fs, Ts = 0;
          for (let ws = Qs - 1; ws >= 0 && (fs = ss[ws], "space" === fs[0] || (Ts += 1, 2 !== Ts)); ws--);
          throw this.input.error("Missed semicolon", "word" === fs[0] ? fs[3] + 1 : fs[2])
        }
        colon(ss) {
          let Qs, fs, Ts, ws = 0;
          for (let [Ds, Ks] of ss.entries()) {
            if (Qs = Ks, fs = Qs[0], "(" === fs && (ws += 1), ")" === fs && (ws -= 1), 0 === ws && ":" === fs) {
              if (Ts) {
                if ("word" === Ts[0] && "progid" === Ts[1]) continue;
                return Ds
              }
              this.doubleColon(Qs)
            }
            Ts = Qs
          }
          return !1
        }
        comment(ss) {
          let Qs = new fs;
          this.init(Qs, ss[2]), Qs.source.end = this.oN(ss[3] || ss[2]), Qs.source.end.offset++;
          let Ts = ss[1].slice(2, -2);
          if (/^\s*$/.test(Ts)) Qs.text = "", Qs.raws.left = Ts, Qs.raws.right = "";
          else {
            let ss = Ts.match(/^(\s*)([^]*\S)(\s*)$/);
            Qs.text = ss[2], Qs.raws.left = ss[1], Qs.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Qs(this.input)
        }
        decl(Qs, fs) {
          let Ts = new ss;
          this.init(Ts, Qs[0][2]);
          let ws, Ds = Qs[Qs.length - 1];
          for (";" === Ds[0] && (this.semicolon = !0, Qs.pop()), Ts.source.end = this.oN(Ds[3] || Ds[2] || function(ss) {
              for (let Qs = ss.length - 1; Qs >= 0; Qs--) {
                let fs = ss[Qs],
                  Ts = fs[3] || fs[2];
                if (Ts) return Ts
              }
            }(Qs)), Ts.source.end.offset++;
            "word" !== Qs[0][0];) 1 === Qs.length && this.unknownWord(Qs), Ts.raws.before += Qs.shift()[1];
          for (Ts.source.start = this.oN(Qs[0][2]), Ts.prop = ""; Qs.length;) {
            let ss = Qs[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            Ts.prop += Qs.shift()[1]
          }
          for (Ts.raws.between = ""; Qs.length;) {
            if (ws = Qs.shift(), ":" === ws[0]) {
              Ts.raws.between += ws[1];
              break
            }
            "word" === ws[0] && /\w/.test(ws[1]) && this.unknownWord([ws]), Ts.raws.between += ws[1]
          }
          "_" !== Ts.prop[0] && "*" !== Ts.prop[0] || (Ts.raws.before += Ts.prop[0], Ts.prop = Ts.prop.slice(1));
          let Ks, ls = [];
          for (; Qs.length && (Ks = Qs[0][0], "space" === Ks || "comment" === Ks);) ls.push(Qs.shift());
          this.precheckMissedSemicolon(Qs);
          for (let ss = Qs.length - 1; ss >= 0; ss--) {
            if (ws = Qs[ss], "!important" === ws[1].toLowerCase()) {
              Ts.important = !0;
              let fs = this.stringFrom(Qs, ss);
              fs = this.spacesFromEnd(Qs) + fs, " !important" !== fs && (Ts.raws.important = fs);
              break
            }
            if ("important" === ws[1].toLowerCase()) {
              let fs = Qs.slice(0),
                ws = "";
              for (let Qs = ss; Qs > 0; Qs--) {
                let ss = fs[Qs][0];
                if (0 === ws.trim().indexOf("!") && "space" !== ss) break;
                ws = fs.pop()[1] + ws
              }
              0 === ws.trim().indexOf("!") && (Ts.important = !0, Ts.raws.important = ws, Qs = fs)
            }
            if ("space" !== ws[0] && "comment" !== ws[0]) break
          }
          Qs.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (Ts.raws.between += ls.map((ss => ss[1])).join(""), ls = []), this.raw(Ts, "value", ls.concat(Qs), fs), Ts.value.includes(":") && !fs && this.checkMissedSemicolon(Qs)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let Qs = new Ds;
          this.init(Qs, ss[2]), Qs.selector = "", Qs.raws.between = "", this.current = Qs
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oN(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oN(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        oN(ss) {
          let Qs = this.input.fromOffset(ss);
          return {
            column: Qs.col,
            line: Qs.line,
            offset: ss
          }
        }
        init(ss, Qs) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.oN(Qs)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let Qs = !1,
            fs = null,
            Ts = !1,
            ws = null,
            Ds = [],
            Ks = ss[1].startsWith("--"),
            ls = [],
            Fs = ss;
          for (; Fs;) {
            if (fs = Fs[0], ls.push(Fs), "(" === fs || "[" === fs) ws || (ws = Fs), Ds.push("(" === fs ? ")" : "]");
            else if (Ks && Ts && "{" === fs) ws || (ws = Fs), Ds.push("}");
            else if (0 === Ds.length) {
              if (";" === fs) {
                if (Ts) return void this.decl(ls, Ks);
                break
              }
              if ("{" === fs) return void this.rule(ls);
              if ("}" === fs) {
                this.tokenizer.back(ls.pop()), Qs = !0;
                break
              }
              ":" === fs && (Ts = !0)
            } else fs === Ds[Ds.length - 1] && (Ds.pop(), 0 === Ds.length && (ws = null));
            Fs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Qs = !0), Ds.length > 0 && this.unclosedBracket(ws), Qs && Ts) {
            if (!Ks)
              for (; ls.length && (Fs = ls[ls.length - 1][0], "space" === Fs || "comment" === Fs);) this.tokenizer.back(ls.pop());
            this.decl(ls, Ks)
          } else this.unknownWord(ls)
        }
        parse() {
          let ss;
          for (; !this.tokenizer.endOfFile();) switch (ss = this.tokenizer.nextToken(), ss[0]) {
            case "space":
              this.spaces += ss[1];
              break;
            case ";":
              this.freeSemicolon(ss);
              break;
            case "}":
              this.end(ss);
              break;
            case "comment":
              this.comment(ss);
              break;
            case "at-word":
              this.atrule(ss);
              break;
            case "{":
              this.emptyRule(ss);
              break;
            default:
              this.other(ss)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ss, Qs, fs, Ts) {
          let ws, Ds, ls, Fs, vs = fs.length,
            Us = "",
            Hs = !0;
          for (let as = 0; as < vs; as += 1) ws = fs[as], Ds = ws[0], "space" !== Ds || as !== vs - 1 || Ts ? "comment" === Ds ? (Fs = fs[as - 1] ? fs[as - 1][0] : "empty", ls = fs[as + 1] ? fs[as + 1][0] : "empty", Ks[Fs] || Ks[ls] || "," === Us.slice(-1) ? Hs = !1 : Us += ws[1]) : Us += ws[1] : Hs = !1;
          if (!Hs) {
            let Ts = fs.reduce(((ss, Qs) => ss + Qs[1]), "");
            ss.raws[Qs] = {
              raw: Ts,
              value: Us
            }
          }
          ss[Qs] = Us
        }
        rule(ss) {
          ss.pop();
          let Qs = new Ds;
          this.init(Qs, ss[0][2]), Qs.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(Qs, "selector", ss), this.current = Qs
        }
        spacesAndCommentsFromEnd(ss) {
          let Qs, fs = "";
          for (; ss.length && (Qs = ss[ss.length - 1][0], "space" === Qs || "comment" === Qs);) fs = ss.pop()[1] + fs;
          return fs
        }
        spacesAndCommentsFromStart(ss) {
          let Qs, fs = "";
          for (; ss.length && (Qs = ss[0][0], "space" === Qs || "comment" === Qs);) fs += ss.shift()[1];
          return fs
        }
        spacesFromEnd(ss) {
          let Qs, fs = "";
          for (; ss.length && (Qs = ss[ss.length - 1][0], "space" === Qs);) fs = ss.pop()[1] + fs;
          return fs
        }
        stringFrom(ss, Qs) {
          let fs = "";
          for (let Ts = Qs; Ts < ss.length; Ts++) fs += ss[Ts][1];
          return ss.splice(Qs, ss.length - Qs), fs
        }
        unclosedBlock() {
          let ss = this.current.source.start;
          throw this.input.error("Unclosed block", ss.line, ss.column)
        }
        unclosedBracket(ss) {
          throw this.input.error("Unclosed bracket", {
            offset: ss[2]
          }, {
            offset: ss[2] + 1
          })
        }
        unexpectedClose(ss) {
          throw this.input.error("Unexpected }", {
            offset: ss[2]
          }, {
            offset: ss[2] + 1
          })
        }
        unknownWord(ss) {
          throw this.input.error("Unknown word", {
            offset: ss[0][2]
          }, {
            offset: ss[0][2] + ss[0][1].length
          })
        }
        unnamedAtrule(ss, Qs) {
          throw this.input.error("At-rule without name", {
            offset: Qs[2]
          }, {
            offset: Qs[2] + Qs[1].length
          })
        }
      }
    }

    function Ww() {
      if (Bw) return aw;
      Bw = 1;
      let ss = xw(),
        Qs = bw(),
        fs = uw();

      function Ts(ss, Ts) {
        let ws = new fs(ss, Ts),
          Ds = new Qs(ws);
        try {
          Ds.parse()
        } catch (Ks) {
          throw Ks
        }
        return Ds.root
      }
      return aw = Ts, Ts.default = Ts, ss.registerParse(Ts), aw
    }

    function Xw() {
      if (Aw) return Ow;
      Aw = 1;
      let {
        isClean: ss,
        my: Qs
      } = hw(), fs = Iw(), Ts = Lw(), ws = xw(), Ds = qw(), Ks = (mw(), Vw()), ls = Ww(), Fs = zw();
      const vs = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Us = {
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
        Hs = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function as(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function Bs(ss) {
        let Qs = !1,
          fs = vs[ss.type];
        return "decl" === ss.type ? Qs = ss.prop.toLowerCase() : "atrule" === ss.type && (Qs = ss.name.toLowerCase()), Qs && ss.append ? [fs, fs + "-" + Qs, 0, fs + "Exit", fs + "Exit-" + Qs] : Qs ? [fs, fs + "-" + Qs, fs + "Exit", fs + "Exit-" + Qs] : ss.append ? [fs, 0, fs + "Exit"] : [fs, fs + "Exit"]
      }

      function Os(ss) {
        let Qs;
        return Qs = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : Bs(ss), {
          eventIndex: 0,
          events: Qs,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function As(Qs) {
        return Qs[ss] = !1, Qs.nodes && Qs.nodes.forEach((ss => As(ss))), Qs
      }
      let Ms = {};
      class ys {
        constructor(ss, fs, Ts) {
          let Ds;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof fs || null === fs || "root" !== fs.type && "document" !== fs.type)
            if (fs instanceof ys || fs instanceof Ks) Ds = As(fs.root), fs.map && ("undefined" === typeof Ts.map && (Ts.map = {}), Ts.map.inline || (Ts.map.inline = !1), Ts.map.prev = fs.map);
            else {
              let ss = ls;
              Ts.syntax && (ss = Ts.syntax.parse), Ts.parser && (ss = Ts.parser), ss.parse && (ss = ss.parse);
              try {
                Ds = ss(fs, Ts)
              } catch (Fs) {
                this.processed = !0, this.error = Fs
              }
              Ds && !Ds[Qs] && ws.rebuild(Ds)
            }
          else Ds = As(fs);
          this.result = new Ks(ss, Ds, Ts), this.helpers = {
            ...Ms,
            postcss: Ms,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ss => "object" === typeof ss && ss.prepare ? {
            ...ss,
            ...ss.prepare(this.result)
          } : ss))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ss) {
          return this.async().catch(ss)
        } finally(ss) {
          return this.async().then(ss, ss)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ss, Qs) {
          let fs = this.result.lastPlugin;
          try {
            Qs && Qs.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? fs.postcssVersion : (ss.plugin = fs.postcssPlugin, ss.setMessage())
          } catch (Ts) {
            console && console.error && console.error(Ts)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, Qs, fs) => {
            this.listeners[Qs] || (this.listeners[Qs] = []), this.listeners[Qs].push([ss, fs])
          };
          for (let Qs of this.plugins)
            if ("object" === typeof Qs)
              for (let fs in Qs) {
                if (!Us[fs] && /^[A-Z]/.test(fs)) throw new Error(`Unknown event ${fs} in ${Qs.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Hs[fs])
                  if ("object" === typeof Qs[fs])
                    for (let Ts in Qs[fs]) ss(Qs, "*" === Ts ? fs : fs + "-" + Ts.toLowerCase(), Qs[fs][Ts]);
                  else "function" === typeof Qs[fs] && ss(Qs, fs, Qs[fs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let fs = this.plugins[ss],
              Ts = this.runOnRoot(fs);
            if (as(Ts)) try {
              await Ts
            } catch (Qs) {
              throw this.handleError(Qs)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qs = this.result.root;
            for (; !Qs[ss];) {
              Qs[ss] = !0;
              let Ts = [Os(Qs)];
              for (; Ts.length > 0;) {
                let ss = this.visitTick(Ts);
                if (as(ss)) try {
                  await ss
                } catch (fs) {
                  let ss = Ts[Ts.length - 1].node;
                  throw this.handleError(fs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, Ts] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === Qs.type) {
                    let ss = Qs.nodes.map((ss => Ts(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await Ts(Qs, this.helpers)
                } catch (fs) {
                  throw this.handleError(fs)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ss) {
          this.result.lastPlugin = ss;
          try {
            if ("object" === typeof ss && ss.Once) {
              if ("document" === this.result.root.type) {
                let Qs = this.result.root.nodes.map((Qs => ss.Once(Qs, this.helpers)));
                return as(Qs[0]) ? Promise.all(Qs) : Qs
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (Qs) {
            throw this.handleError(Qs)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            Qs = Ts;
          ss.syntax && (Qs = ss.syntax.stringify), ss.stringifier && (Qs = ss.stringifier), Qs.stringify && (Qs = Qs.stringify);
          let ws = new fs(Qs, this.result.root, this.result.opts).generate();
          return this.result.css = ws[0], this.result.map = ws[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (as(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qs = this.result.root;
            for (; !Qs[ss];) Qs[ss] = !0, this.walkSync(Qs);
            if (this.listeners.OnceExit)
              if ("document" === Qs.type)
                for (let ss of Qs.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, Qs)
          }
          return this.result
        }
        then(ss, Qs) {
          return this.async().then(ss, Qs)
        }
        toString() {
          return this.css
        }
        visitSync(ss, Qs) {
          for (let [Ts, ws] of ss) {
            let ss;
            this.result.lastPlugin = Ts;
            try {
              ss = ws(Qs, this.helpers)
            } catch (fs) {
              throw this.handleError(fs, Qs.proxyOf)
            }
            if ("root" !== Qs.type && "document" !== Qs.type && !Qs.parent) return !0;
            if (as(ss)) throw this.getAsyncError()
          }
        }
        visitTick(Qs) {
          let fs = Qs[Qs.length - 1],
            {
              node: Ts,
              visitors: ws
            } = fs;
          if ("root" !== Ts.type && "document" !== Ts.type && !Ts.parent) return void Qs.pop();
          if (ws.length > 0 && fs.visitorIndex < ws.length) {
            let [ss, Qs] = ws[fs.visitorIndex];
            fs.visitorIndex += 1, fs.visitorIndex === ws.length && (fs.visitors = [], fs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return Qs(Ts.toProxy(), this.helpers)
            } catch (Ks) {
              throw this.handleError(Ks, Ts)
            }
          }
          if (0 !== fs.iterator) {
            let ws, Ds = fs.iterator;
            for (; ws = Ts.nodes[Ts.indexes[Ds]];)
              if (Ts.indexes[Ds] += 1, !ws[ss]) return ws[ss] = !0, void Qs.push(Os(ws));
            fs.iterator = 0, delete Ts.indexes[Ds]
          }
          let Ds = fs.events;
          for (; fs.eventIndex < Ds.length;) {
            let Qs = Ds[fs.eventIndex];
            if (fs.eventIndex += 1, 0 === Qs) return void(Ts.nodes && Ts.nodes.length && (Ts[ss] = !0, fs.iterator = Ts.getIterator()));
            if (this.listeners[Qs]) return void(fs.visitors = this.listeners[Qs])
          }
          Qs.pop()
        }
        walkSync(Qs) {
          Qs[ss] = !0;
          let fs = Bs(Qs);
          for (let Ts of fs)
            if (0 === Ts) Qs.nodes && Qs.each((Qs => {
              Qs[ss] || this.walkSync(Qs)
            }));
            else {
              let ss = this.listeners[Ts];
              if (ss && this.visitSync(ss, Qs.toProxy())) return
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
      return ys.registerPostcss = ss => {
        Ms = ss
      }, Ow = ys, ys.default = ys, Fs.registerLazyResult(ys), Ds.registerLazyResult(ys), Ow
    }

    function Rw() {
      if (nw) return ew;
      nw = 1;
      let ss = function() {
          if (yw) return Mw;
          yw = 1;
          let ss = Iw(),
            Qs = Lw(),
            fs = (mw(), Ww());
          const Ts = Vw();
          class ws {
            constructor(fs, ws, Ds) {
              let Ks;
              ws = ws.toString(), this.stringified = !1, this._processor = fs, this._css = ws, this._opts = Ds, this._map = void 0;
              let ls = Qs;
              this.result = new Ts(this._processor, Ks, this._opts), this.result.css = ws;
              let Fs = this;
              Object.defineProperty(this.result, "root", {
                get: () => Fs.root
              });
              let vs = new ss(ls, Ks, this._opts, ws);
              if (vs.isMap()) {
                let [ss, Qs] = vs.generate();
                ss && (this.result.css = ss), Qs && (this.result.map = Qs)
              } else vs.clearAnnotation(), this.result.css = vs.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ss) {
              return this.async().catch(ss)
            } finally(ss) {
              return this.async().then(ss, ss)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ss, Qs) {
              return this.async().then(ss, Qs)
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
              let ss, Qs = fs;
              try {
                ss = Qs(this._css, this._opts)
              } catch (Ts) {
                this.error = Ts
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Mw = ws, ws.default = ws, Mw
        }(),
        Qs = Xw(),
        fs = qw(),
        Ts = zw();
      class ws {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let Qs = [];
          for (let fs of ss)
            if (!0 === fs.postcss ? fs = fs() : fs.postcss && (fs = fs.postcss), "object" === typeof fs && Array.isArray(fs.plugins)) Qs = Qs.concat(fs.plugins);
            else if ("object" === typeof fs && fs.postcssPlugin) Qs.push(fs);
          else if ("function" === typeof fs) Qs.push(fs);
          else {
            if ("object" !== typeof fs || !fs.parse && !fs.stringify) throw new Error(fs + " is not a PostCSS plugin")
          }
          return Qs
        }
        process(fs) {
          let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Ts.parser || Ts.stringifier || Ts.syntax ? new Qs(this, fs, Ts) : new ss(this, fs, Ts)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return ew = ws, ws.default = ws, Ts.registerProcessor(ws), fs.registerProcessor(ws), ew
    }
    const Pw = OT(function() {
      if (Cw) return jw;
      Cw = 1;
      let ss = GT(),
        Qs = tw(),
        fs = Xw(),
        Ts = xw(),
        ws = Rw(),
        Ds = Lw(),
        Ks = function() {
          if (Gw) return Nw;
          Gw = 1;
          let ss = tw(),
            Qs = rw(),
            fs = pw(),
            Ts = Ew(),
            ws = uw(),
            Ds = zw(),
            Ks = gw();

          function ls(Fs, vs) {
            if (Array.isArray(Fs)) return Fs.map((ss => ls(ss)));
            let {
              inputs: Us,
              ...Hs
            } = Fs;
            if (Us) {
              vs = [];
              for (let ss of Us) {
                let fs = {
                  ...ss,
                  __proto__: ws.prototype
                };
                fs.map && (fs.map = {
                  ...fs.map,
                  __proto__: Qs.prototype
                }), vs.push(fs)
              }
            }
            if (Hs.nodes && (Hs.nodes = Fs.nodes.map((ss => ls(ss, vs)))), Hs.source) {
              let {
                inputId: ss,
                ...Qs
              } = Hs.source;
              Hs.source = Qs, null != ss && (Hs.source.input = vs[ss])
            }
            if ("root" === Hs.type) return new Ds(Hs);
            if ("decl" === Hs.type) return new ss(Hs);
            if ("rule" === Hs.type) return new Ks(Hs);
            if ("comment" === Hs.type) return new fs(Hs);
            if ("atrule" === Hs.type) return new Ts(Hs);
            throw new Error("Unknown node type: " + Fs.type)
          }
          return Nw = ls, ls.default = ls, Nw
        }(),
        ls = qw(),
        Fs = iw(),
        vs = pw(),
        Us = Ew(),
        Hs = Vw(),
        as = uw(),
        Bs = Ww(),
        Os = Yw(),
        As = gw(),
        Ms = zw(),
        ys = dw();

      function es() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return 1 === Qs.length && Array.isArray(Qs[0]) && (Qs = Qs[0]), new ws(Qs)
      }
      return es.plugin = function(ss, Qs) {
        let fs, Ts = !1;

        function Ds() {
          console && console.warn && !Ts && (Ts = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ss + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let fs = Qs(...arguments);
          return fs.postcssPlugin = ss, fs.postcssVersion = (new ws).version, fs
        }
        return Object.defineProperty(Ds, "postcss", {
          get: () => (fs || (fs = Ds()), fs)
        }), Ds.process = function(ss, Qs, fs) {
          return es([Ds(fs)]).process(ss, Qs)
        }, Ds
      }, es.stringify = Ds, es.parse = Bs, es.fromJSON = Ks, es.list = Os, es.comment = ss => new vs(ss), es.atRule = ss => new Us(ss), es.decl = ss => new Qs(ss), es.rule = ss => new As(ss), es.root = ss => new Ms(ss), es.document = ss => new ls(ss), es.CssSyntaxError = ss, es.Declaration = Qs, es.oV = Ts, es.Processor = ws, es.Document = ls, es.Comment = vs, es.Warning = Fs, es.AtRule = Us, es.Result = Hs, es.Input = as, es.Rule = As, es.Root = Ms, es.Node = ys, fs.registerPostcss(es), jw = es, es.default = es, jw
    }());
    Pw.stringify, Pw.fromJSON, Pw.plugin, Pw.parse, Pw.list, Pw.document, Pw.comment, Pw.atRule, Pw.rule, Pw.decl, Pw.root, Pw.CssSyntaxError, Pw.Declaration, Pw.oV, Pw.Processor, Pw.Document, Pw.Comment, Pw.Warning, Pw.AtRule, Pw.Result, Pw.Input, Pw.Rule, Pw.Root, Pw.Node;
    var ow = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(ow || {});

    function Sw(ss) {
      const Qs = [];
      for (const fs in ss) {
        const Ts = ss[fs];
        if ("string" !== typeof Ts) continue;
        const ws = wD(fs);
        Qs.push(`${ws}: ${Ts};`)
      }
      return Qs.join(" ")
    }
    const sD = /-([a-z])/g,
      QD = /^--[a-zA-Z0-9-]+$/,
      fD = ss => QD.test(ss) ? ss : ss.replace(sD, ((ss, Qs) => Qs ? Qs.toUpperCase() : "")),
      TD = /\B([A-Z])/g,
      wD = ss => ss.replace(TD, "-$1").toLowerCase();
    class DD {
      constructor() {
        UT(this, "parentElement", null), UT(this, "parentNode", null), UT(this, "ownerDocument"), UT(this, "firstChild", null), UT(this, "lastChild", null), UT(this, "previousSibling", null), UT(this, "nextSibling", null), UT(this, "ELEMENT_NODE", 1), UT(this, "TEXT_NODE", 3), UT(this, "nodeType"), UT(this, "nodeName"), UT(this, "RRNodeType")
      }
      get childNodes() {
        const ss = [];
        let Qs = this.firstChild;
        for (; Qs;) ss.push(Qs), Qs = Qs.nextSibling;
        return ss
      }
      contains(ss) {
        if (!(ss instanceof DD)) return !1;
        if (ss.ownerDocument !== this.ownerDocument) return !1;
        if (ss === this) return !0;
        for (; ss.parentNode;) {
          if (ss.parentNode === this) return !0;
          ss = ss.parentNode
        }
        return !1
      }
      appendChild(ss) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(ss, Qs) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ss) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class KD extends DD {
      constructor() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        super(Qs), UT(this, "nodeType", 9), UT(this, "nodeName", "#document"), UT(this, "compatMode", "CSS1Compat"), UT(this, "RRNodeType", ow.Document), UT(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ss => ss.RRNodeType === ow.Element && "HTML" === ss.tagName)) || null
      }
      get body() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === ow.Element && "BODY" === ss.tagName))) || null
      }
      get head() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === ow.Element && "HEAD" === ss.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ss) {
        const Qs = ss.RRNodeType;
        if ((Qs === ow.Element || Qs === ow.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === Qs))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Qs===ow.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const fs = AD(this, ss);
        return fs.parentElement = null, fs
      }
      insertBefore(ss, Qs) {
        const fs = ss.RRNodeType;
        if ((fs === ow.Element || fs === ow.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === fs))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${fs===ow.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Ts = MD(this, ss, Qs);
        return Ts.parentElement = null, Ts
      }
      removeChild(ss) {
        return yD(this, ss)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ss) {
        let Qs;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ss ? Qs = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ss && (Qs = "-//W3C//DTD HTML 4.0 Transitional//EN"), Qs) {
          const ss = this.createDocumentType("html", Qs, "");
          this.open(), this.appendChild(ss)
        }
      }
      createDocument(ss, Qs, fs) {
        return new KD
      }
      createDocumentType(ss, Qs, fs) {
        const Ts = new lD(ss, Qs, fs);
        return Ts.ownerDocument = this, Ts
      }
      createElement(ss) {
        const Qs = new FD(ss);
        return Qs.ownerDocument = this, Qs
      }
      createElementNS(ss, Qs) {
        return this.createElement(Qs)
      }
      createTextNode(ss) {
        const Qs = new HD(ss);
        return Qs.ownerDocument = this, Qs
      }
      createComment(ss) {
        const Qs = new aD(ss);
        return Qs.ownerDocument = this, Qs
      }
      createCDATASection(ss) {
        const Qs = new BD(ss);
        return Qs.ownerDocument = this, Qs
      }
      toString() {
        return "RRDocument"
      }
    }
    class lD extends DD {
      constructor(ss, Qs, fs) {
        super(), UT(this, "nodeType", 10), UT(this, "RRNodeType", ow.DocumentType), UT(this, "name"), UT(this, "publicId"), UT(this, "systemId"), UT(this, "textContent", null), this.name = ss, this.publicId = Qs, this.systemId = fs, this.nodeName = ss
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class FD extends DD {
      constructor(ss) {
        super(), UT(this, "nodeType", 1), UT(this, "RRNodeType", ow.Element), UT(this, "tagName"), UT(this, "attributes", {}), UT(this, "shadowRoot", null), UT(this, "scrollLeft"), UT(this, "scrollTop"), this.tagName = ss.toUpperCase(), this.nodeName = ss.toUpperCase()
      }
      get textContent() {
        let ss = "";
        return this.childNodes.forEach((Qs => ss += Qs.textContent)), ss
      }
      set textContent(ss) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ss))
      }
      get classList() {
        return new OD(this.attributes.class, (ss => {
          this.attributes.class = ss
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ss = this.attributes.style ? function(ss) {
            const Qs = {},
              fs = /:(.+)/;
            return ss.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ss) {
              if (ss) {
                const Ts = ss.split(fs);
                Ts.length > 1 && (Qs[fD(Ts[0].trim())] = Ts[1].trim())
              }
            })), Qs
          }(this.attributes.style) : {},
          Qs = /\B([A-Z])/g;
        return ss.setProperty = (fs, Ts, ws) => {
          if (Qs.test(fs)) return;
          const Ds = fD(fs);
          Ts ? ss[Ds] = Ts : delete ss[Ds], "important" === ws && (ss[Ds] += " !important"), this.attributes.style = Sw(ss)
        }, ss.removeProperty = fs => {
          if (Qs.test(fs)) return "";
          const Ts = fD(fs),
            ws = ss[Ts] || "";
          return delete ss[Ts], this.attributes.style = Sw(ss), ws
        }, ss
      }
      getAttribute(ss) {
        return void 0 === this.attributes[ss] ? null : this.attributes[ss]
      }
      setAttribute(ss, Qs) {
        this.attributes[ss] = Qs
      }
      setAttributeNS(ss, Qs, fs) {
        this.setAttribute(Qs, fs)
      }
      removeAttribute(ss) {
        delete this.attributes[ss]
      }
      appendChild(ss) {
        return AD(this, ss)
      }
      insertBefore(ss, Qs) {
        return MD(this, ss, Qs)
      }
      removeChild(ss) {
        return yD(this, ss)
      }
      attachShadow(ss) {
        const Qs = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Qs, Qs
      }
      dispatchEvent(ss) {
        return !0
      }
      toString() {
        let ss = "";
        for (const Qs in this.attributes) ss += `${Qs}="${this.attributes[Qs]}" `;
        return `${this.tagName} ${ss}`
      }
    }
    class vD extends FD {
      constructor() {
        super(...arguments), UT(this, "currentTime"), UT(this, "volume"), UT(this, "paused"), UT(this, "muted"), UT(this, "playbackRate"), UT(this, "loop")
      }
      attachShadow(ss) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class UD extends FD {
      constructor() {
        super(...arguments), UT(this, "tagName", "DIALOG"), UT(this, "nodeName", "DIALOG")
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
    class HD extends DD {
      constructor(ss) {
        super(), UT(this, "nodeType", 3), UT(this, "nodeName", "#text"), UT(this, "RRNodeType", ow.Text), UT(this, "data"), this.data = ss
      }
      get textContent() {
        return this.data
      }
      set textContent(ss) {
        this.data = ss
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class aD extends DD {
      constructor(ss) {
        super(), UT(this, "nodeType", 8), UT(this, "nodeName", "#comment"), UT(this, "RRNodeType", ow.Comment), UT(this, "data"), this.data = ss
      }
      get textContent() {
        return this.data
      }
      set textContent(ss) {
        this.data = ss
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class BD extends DD {
      constructor(ss) {
        super(), UT(this, "nodeName", "#cdata-section"), UT(this, "nodeType", 4), UT(this, "RRNodeType", ow.CDATA), UT(this, "data"), this.data = ss
      }
      get textContent() {
        return this.data
      }
      set textContent(ss) {
        this.data = ss
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class OD {
      constructor(ss, Qs) {
        var fs = this;
        if (UT(this, "onChange"), UT(this, "classes", []), UT(this, "add", (function() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            for (const ws of Qs) {
              const ss = String(ws);
              fs.classes.indexOf(ss) >= 0 || fs.classes.push(ss)
            }
            fs.onChange && fs.onChange(fs.classes.join(" "))
          })), UT(this, "remove", (function() {
            for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
            fs.classes = fs.classes.filter((ss => -1 === Qs.indexOf(ss))), fs.onChange && fs.onChange(fs.classes.join(" "))
          })), ss) {
          const Qs = ss.trim().split(/\s+/);
          this.classes.push(...Qs)
        }
        this.onChange = Qs
      }
    }

    function AD(ss, Qs) {
      return Qs.parentNode && Qs.parentNode.removeChild(Qs), ss.lastChild ? (ss.lastChild.nextSibling = Qs, Qs.previousSibling = ss.lastChild) : (ss.firstChild = Qs, Qs.previousSibling = null), ss.lastChild = Qs, Qs.nextSibling = null, Qs.parentNode = ss, Qs.parentElement = ss, Qs.ownerDocument = ss.ownerDocument, Qs
    }

    function MD(ss, Qs, fs) {
      if (!fs) return AD(ss, Qs);
      if (fs.parentNode !== ss) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Qs === fs || (Qs.parentNode && Qs.parentNode.removeChild(Qs), Qs.previousSibling = fs.previousSibling, fs.previousSibling = Qs, Qs.nextSibling = fs, Qs.previousSibling ? Qs.previousSibling.nextSibling = Qs : ss.firstChild = Qs, Qs.parentElement = ss, Qs.parentNode = ss, Qs.ownerDocument = ss.ownerDocument), Qs
    }

    function yD(ss, Qs) {
      if (Qs.parentNode !== ss) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Qs.previousSibling ? Qs.previousSibling.nextSibling = Qs.nextSibling : ss.firstChild = Qs.nextSibling, Qs.nextSibling ? Qs.nextSibling.previousSibling = Qs.previousSibling : ss.lastChild = Qs.previousSibling, Qs.previousSibling = null, Qs.nextSibling = null, Qs.parentElement = null, Qs.parentNode = null, Qs
    }
    var eD = (ss => (ss[ss.PLACEHOLDER = 0] = "PLACEHOLDER", ss[ss.ELEMENT_NODE = 1] = "ELEMENT_NODE", ss[ss.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ss[ss.TEXT_NODE = 3] = "TEXT_NODE", ss[ss.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ss[ss.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ss[ss.ENTITY_NODE = 6] = "ENTITY_NODE", ss[ss.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ss[ss.COMMENT_NODE = 8] = "COMMENT_NODE", ss[ss.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ss[ss.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ss[ss.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ss))(eD || {});
    const nD = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      ND = {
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
    let cD = null;

    function GD(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qs.mirror || Qs.ownerDocument.mirror;
      ss = function(ss, Qs, fs, Ts) {
          var ws;
          fs.afterAppend && !cD && (cD = new WeakSet, setTimeout((() => {
            cD = null
          }), 0));
          if (!kD(ss, Qs)) {
            const Ds = CD(Qs, fs.mirror, Ts);
            null == (ws = ss.parentNode) || ws.replaceChild(Ds, ss), ss = Ds
          }
          switch (Qs.RRNodeType) {
            case ow.Document:
              if (!hD(ss, Qs, fs.mirror, Ts)) {
                const ws = Ts.getMeta(Qs);
                ws && (fs.mirror.removeNodeFromMap(ss), ss.close(), ss.open(), fs.mirror.add(ss, ws), null == cD || cD.add(ss))
              }
              break;
            case ow.Element: {
              const ws = ss,
                Ds = Qs;
              switch (Ds.tagName) {
                case "IFRAME": {
                  const ws = ss.contentDocument;
                  if (!ws) break;
                  GD(ws, Qs.contentDocument, fs, Ts);
                  break
                }
              }
              Ds.shadowRoot && (ws.shadowRoot || ws.attachShadow({
                  mode: "open"
                }), jD(ws.shadowRoot, Ds.shadowRoot, fs, Ts)),
                function(ss, Qs, fs) {
                  const Ts = ss.attributes,
                    ws = Qs.attributes;
                  for (const Ks in ws) {
                    const Ts = ws[Ks],
                      ls = fs.getMeta(Qs);
                    if ((null == ls ? void 0 : ls.isSVG) && nD[Ks]) ss.setAttributeNS(nD[Ks], Ks, Ts);
                    else if ("CANVAS" === Qs.tagName && "rr_dataURL" === Ks) {
                      const Qs = document.createElement("img");
                      Qs.src = Ts, Qs.onload = () => {
                        const fs = ss.getContext("2d");
                        fs && fs.drawImage(Qs, 0, 0, Qs.width, Qs.height)
                      }
                    } else {
                      if ("IFRAME" === Qs.tagName && "srcdoc" === Ks) continue;
                      try {
                        ss.setAttribute(Ks, Ts)
                      } catch (Ds) {
                        console.warn(Ds)
                      }
                    }
                  }
                  for (const {
                      name: Ks
                    }
                    of Array.from(Ts)) Ks in ws || ss.removeAttribute(Ks);
                  Qs.scrollLeft && (ss.scrollLeft = Qs.scrollLeft), Qs.scrollTop && (ss.scrollTop = Qs.scrollTop)
                }(ws, Ds, Ts);
              break
            }
          }
          return ss
        }(ss, Qs, fs, Ts), jD(ss, Qs, fs, Ts),
        function(ss, Qs, fs) {
          var Ts;
          switch (Qs.RRNodeType) {
            case ow.Document: {
              const ss = Qs.scrollData;
              ss && fs.applyScroll(ss, !0);
              break
            }
            case ow.Element: {
              const Ts = ss,
                Ds = Qs;
              switch (Ds.scrollData && fs.applyScroll(Ds.scrollData, !0), Ds.inputData && fs.applyInput(Ds.inputData), Ds.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Qs = ss,
                    fs = Ds;
                  void 0 !== fs.paused && (fs.paused ? Qs.pause() : Qs.play()), void 0 !== fs.muted && (Qs.muted = fs.muted), void 0 !== fs.volume && (Qs.volume = fs.volume), void 0 !== fs.currentTime && (Qs.currentTime = fs.currentTime), void 0 !== fs.playbackRate && (Qs.playbackRate = fs.playbackRate), void 0 !== fs.loop && (Qs.loop = fs.loop);
                  break
                }
                case "CANVAS": {
                  const ws = Qs;
                  if (null !== ws.rr_dataURL) {
                    const ss = document.createElement("img");
                    ss.onload = () => {
                      const Qs = Ts.getContext("2d");
                      Qs && Qs.drawImage(ss, 0, 0, ss.width, ss.height)
                    }, ss.src = ws.rr_dataURL
                  }
                  ws.canvasMutations.forEach((Qs => fs.applyCanvas(Qs.event, Qs.mutation, ss)));
                  break
                }
                case "STYLE": {
                  const ss = Ts.sheet;
                  ss && Qs.rules.forEach((Qs => fs.applyStyleSheetMutation(Qs, ss)));
                  break
                }
                case "DIALOG": {
                  const ss = Ts,
                    Qs = Ds,
                    fs = ss.open,
                    Ks = ss.matches("dialog:modal"),
                    ls = Qs.open,
                    Fs = Qs.isModal,
                    vs = Ks !== Fs,
                    Us = fs !== ls;
                  if ((vs || fs && Us) && ss.close(), ls && (Us || vs)) try {
                    Fs ? ss.showModal() : ss.show()
                  } catch (ws) {
                    console.warn(ws)
                  }
                  break
                }
              }
              break
            }
            case ow.Text:
            case ow.Comment:
            case ow.CDATA:
              ss.textContent !== Qs.data && (ss.textContent = Qs.data)
          }(null == cD ? void 0 : cD.has(ss)) && (cD.delete(ss), null == (Ts = fs.afterAppend) || Ts.call(fs, ss, fs.mirror.getId(ss)))
        }(ss, Qs, fs)
    }

    function jD(ss, Qs, fs, Ts) {
      const ws = Array.from(ss.childNodes),
        Ds = Qs.childNodes;
      if (0 === ws.length && 0 === Ds.length) return;
      let Ks, ls, Fs = 0,
        vs = ws.length - 1,
        Us = 0,
        Hs = Ds.length - 1,
        as = ws[Fs],
        Bs = ws[vs],
        Os = Ds[Us],
        As = Ds[Hs];
      for (; Fs <= vs && Us <= Hs;)
        if (void 0 === as) as = ws[++Fs];
        else if (void 0 === Bs) Bs = ws[--vs];
      else if (hD(as, Os, fs.mirror, Ts)) as = ws[++Fs], Os = Ds[++Us];
      else if (hD(Bs, As, fs.mirror, Ts)) Bs = ws[--vs], As = Ds[--Hs];
      else if (hD(as, As, fs.mirror, Ts)) {
        try {
          ss.insertBefore(as, Bs.nextSibling)
        } catch (es) {
          console.warn(es)
        }
        as = ws[++Fs], As = Ds[--Hs]
      } else if (hD(Bs, Os, fs.mirror, Ts)) {
        try {
          ss.insertBefore(Bs, as)
        } catch (es) {
          console.warn(es)
        }
        Bs = ws[--vs], Os = Ds[++Us]
      } else {
        if (!Ks) {
          Ks = {};
          for (let ss = Fs; ss <= vs; ss++) {
            const Qs = ws[ss];
            Qs && fs.mirror.hasNode(Qs) && (Ks[fs.mirror.getId(Qs)] = ss)
          }
        }
        ls = Ks[Ts.getId(Os)];
        const Qs = ws[ls];
        if (void 0 !== ls && Qs && hD(Qs, Os, fs.mirror, Ts)) {
          try {
            ss.insertBefore(Qs, as)
          } catch (es) {
            console.warn(es)
          }
          ws[ls] = void 0
        } else {
          const Qs = CD(Os, fs.mirror, Ts);
          "#document" === ss.nodeName && as && (Qs.nodeType === Qs.DOCUMENT_TYPE_NODE && as.nodeType === as.DOCUMENT_TYPE_NODE || Qs.nodeType === Qs.ELEMENT_NODE && as.nodeType === as.ELEMENT_NODE) && (ss.removeChild(as), fs.mirror.removeNodeFromMap(as), as = ws[++Fs]);
          try {
            ss.insertBefore(Qs, as || null)
          } catch (es) {
            console.warn(es)
          }
        }
        Os = Ds[++Us]
      }
      if (Fs > vs) {
        const Qs = Ds[Hs + 1];
        let ws = null;
        for (Qs && (ws = fs.mirror.Wws(Ts.getId(Qs))); Us <= Hs; ++Us) {
          const Qs = CD(Ds[Us], fs.mirror, Ts);
          try {
            ss.insertBefore(Qs, ws)
          } catch (es) {
            console.warn(es)
          }
        }
      } else if (Us > Hs)
        for (; Fs <= vs; Fs++) {
          const Qs = ws[Fs];
          if (Qs && Qs.parentNode === ss) try {
            ss.removeChild(Qs), fs.mirror.removeNodeFromMap(Qs)
          } catch (es) {
            console.warn(es)
          }
        }
      let Ms = ss.firstChild,
        ys = Qs.firstChild;
      for (; null !== Ms && null !== ys;) GD(Ms, ys, fs, Ts), Ms = Ms.nextSibling, ys = ys.nextSibling
    }

    function CD(ss, Qs, fs) {
      const Ts = fs.getId(ss),
        ws = fs.getMeta(ss);
      let Ds = null;
      if (Ts > -1 && (Ds = Qs.Wws(Ts)), null !== Ds && kD(Ds, ss)) return Ds;
      switch (ss.RRNodeType) {
        case ow.Document:
          Ds = new Document;
          break;
        case ow.DocumentType:
          Ds = document.implementation.createDocumentType(ss.name, ss.publicId, ss.systemId);
          break;
        case ow.Element: {
          let Qs = ss.tagName.toLowerCase();
          Qs = ND[Qs] || Qs, Ds = ws && "isSVG" in ws && (null == ws ? void 0 : ws.isSVG) ? document.createElementNS(nD.svg, Qs) : document.createElement(ss.tagName);
          break
        }
        case ow.Text:
          Ds = document.createTextNode(ss.data);
          break;
        case ow.Comment:
          Ds = document.createComment(ss.data);
          break;
        case ow.CDATA:
          Ds = document.createCDATASection(ss.data)
      }
      ws && Qs.add(Ds, {
        ...ws
      });
      try {
        null == cD || cD.add(Ds)
      } catch (Ks) {}
      return Ds
    }

    function kD(ss, Qs) {
      return ss.nodeType === Qs.nodeType && (ss.nodeType !== ss.ELEMENT_NODE || ss.tagName.toUpperCase() === Qs.tagName)
    }

    function hD(ss, Qs, fs, Ts) {
      const ws = fs.getId(ss),
        Ds = Ts.getId(Qs);
      return -1 !== ws && ws === Ds && kD(ss, Qs)
    }
    class ZD extends KD {
      constructor(ss) {
        super(), UT(this, "UNSERIALIZED_STARTING_ID", -2), UT(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), UT(this, "mirror", new VD), UT(this, "scrollData", null), ss && (this.mirror = ss)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ss, Qs, fs) {
        return new ZD
      }
      createDocumentType(ss, Qs, fs) {
        const Ts = new LD(ss, Qs, fs);
        return Ts.ownerDocument = this, Ts
      }
      createElement(ss) {
        const Qs = ss.toUpperCase();
        let fs;
        switch (Qs) {
          case "AUDIO":
          case "VIDEO":
            fs = new tD(Qs);
            break;
          case "IFRAME":
            fs = new ID(Qs, this.mirror);
            break;
          case "CANVAS":
            fs = new rD(Qs);
            break;
          case "STYLE":
            fs = new uD(Qs);
            break;
          case "DIALOG":
            fs = new JD(Qs);
            break;
          default:
            fs = new dD(Qs)
        }
        return fs.ownerDocument = this, fs
      }
      createComment(ss) {
        const Qs = new xD(ss);
        return Qs.ownerDocument = this, Qs
      }
      createCDATASection(ss) {
        const Qs = new qD(ss);
        return Qs.ownerDocument = this, Qs
      }
      createTextNode(ss) {
        const Qs = new pD(ss);
        return Qs.ownerDocument = this, Qs
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const LD = lD;
    class dD extends FD {
      constructor() {
        super(...arguments), UT(this, "inputData", null), UT(this, "scrollData", null)
      }
    }
    class tD extends vD {}
    class JD extends UD {}
    class rD extends dD {
      constructor() {
        super(...arguments), UT(this, "rr_dataURL", null), UT(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class uD extends dD {
      constructor() {
        super(...arguments), UT(this, "rules", [])
      }
    }
    class ID extends dD {
      constructor(ss, Qs) {
        super(ss), UT(this, "contentDocument", new ZD), this.contentDocument.mirror = Qs
      }
    }
    const pD = HD,
      xD = aD,
      qD = BD;

    function mD(ss, Qs, fs, Ts) {
      let ws;
      switch (ss.nodeType) {
        case eD.DOCUMENT_NODE:
          Ts && "IFRAME" === Ts.nodeName ? ws = Ts.contentDocument : (ws = Qs, ws.compatMode = ss.compatMode);
          break;
        case eD.DOCUMENT_TYPE_NODE: {
          const fs = ss;
          ws = Qs.createDocumentType(fs.name, fs.publicId, fs.systemId);
          break
        }
        case eD.ELEMENT_NODE: {
          const fs = ss,
            Ts = (Ds = fs) instanceof HTMLFormElement ? "FORM" : Ds.tagName.toUpperCase();
          ws = Qs.createElement(Ts);
          const Ks = ws;
          for (const {
              name: ss,
              value: Qs
            }
            of Array.from(fs.attributes)) Ks.attributes[ss] = Qs;
          fs.scrollLeft && (Ks.scrollLeft = fs.scrollLeft), fs.scrollTop && (Ks.scrollTop = fs.scrollTop);
          break
        }
        case eD.TEXT_NODE:
          ws = Qs.createTextNode(ss.textContent || "");
          break;
        case eD.CDATA_SECTION_NODE:
          ws = Qs.createCDATASection(ss.data);
          break;
        case eD.COMMENT_NODE:
          ws = Qs.createComment(ss.textContent || "");
          break;
        case eD.DOCUMENT_FRAGMENT_NODE:
          ws = Ts.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Ds;
      let Ks = fs.getMeta(ss);
      return Qs instanceof ZD && (Ks || (Ks = ED(ws, Qs.unserializedId), fs.add(ss, Ks)), Qs.mirror.add(ws, {
        ...Ks
      })), ws
    }

    function iD(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new BT,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ZD;
      return function ss(Ts, ws) {
        const Ds = mD(Ts, fs, Qs, ws);
        if (null !== Ds)
          if ("IFRAME" !== (null == ws ? void 0 : ws.nodeName) && Ts.nodeType !== eD.DOCUMENT_FRAGMENT_NODE && (null == ws || ws.appendChild(Ds), Ds.parentNode = ws, Ds.parentElement = ws), "IFRAME" === Ts.nodeName) {
            const Qs = Ts.contentDocument;
            Qs && ss(Qs, Ds)
          } else Ts.nodeType !== eD.DOCUMENT_NODE && Ts.nodeType !== eD.ELEMENT_NODE && Ts.nodeType !== eD.DOCUMENT_FRAGMENT_NODE || (Ts.nodeType === eD.ELEMENT_NODE && Ts.shadowRoot && ss(Ts.shadowRoot, Ds), Ts.childNodes.forEach((Qs => ss(Qs, Ds))))
      }(ss, null), fs
    }
    class VD {
      constructor() {
        UT(this, "idNodeMap", new Map), UT(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Qs;
        if (!ss) return -1;
        return (null == (Qs = this.getMeta(ss)) ? void 0 : Qs.id) ?? -1
      }
      Wws(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Qs = this.getId(ss);
        this.idNodeMap.delete(Qs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Qs) {
        const fs = Qs.id;
        this.idNodeMap.set(fs, ss), this.nodeMetaMap.set(ss, Qs)
      }
      replace(ss, Qs) {
        const fs = this.Wws(ss);
        if (fs) {
          const ss = this.nodeMetaMap.get(fs);
          ss && this.nodeMetaMap.set(Qs, ss)
        }
        this.idNodeMap.set(ss, Qs)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ED(ss, Qs) {
      switch (ss.RRNodeType) {
        case ow.Document:
          return {
            id: Qs, type: ss.RRNodeType, childNodes: []
          };
        case ow.DocumentType: {
          const fs = ss;
          return {
            id: Qs,
            type: ss.RRNodeType,
            name: fs.name,
            publicId: fs.publicId,
            systemId: fs.systemId
          }
        }
        case ow.Element:
          return {
            id: Qs, type: ss.RRNodeType, tagName: ss.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case ow.Text:
        case ow.Comment:
          return {
            id: Qs, type: ss.RRNodeType, textContent: ss.textContent || ""
          };
        case ow.CDATA:
          return {
            id: Qs, type: ss.RRNodeType, textContent: ""
          }
      }
    }
    const zD = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      YD = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      gD = {},
      bD = {};

    function WD(ss) {
      if (gD[ss]) return gD[ss];
      const Qs = globalThis[ss],
        fs = Qs.prototype,
        Ts = ss in zD ? zD[ss] : void 0,
        ws = Boolean(Ts && Ts.every((ss => {
          var Qs, Ts;
          return Boolean(null == (Ts = null == (Qs = Object.getOwnPropertyDescriptor(fs, ss)) ? void 0 : Qs.get) ? void 0 : Ts.toString().includes("[native code]"))
        }))),
        Ds = ss in YD ? YD[ss] : void 0,
        Ks = Boolean(Ds && Ds.every((ss => {
          var Qs;
          return "function" === typeof fs[ss] && (null == (Qs = fs[ss]) ? void 0 : Qs.toString().includes("[native code]"))
        })));
      if (ws && Ks && !globalThis.Zone) return gD[ss] = Qs.prototype, Qs.prototype;
      try {
        const Ts = document.createElement("iframe");
        Ts.style.display = "none", document.body.appendChild(Ts);
        const ws = Ts.contentWindow;
        if (!ws) return Qs.prototype;
        const Ds = ws[ss].prototype;
        if (!Ds) return Ts.remove(), fs;
        const Ks = navigator.userAgent;
        return Ks.includes("Safari") && !Ks.includes("Chrome") ? (Ts.classList.add("rr-block"), Ts.setAttribute("__rrwebUntaintedMutationObserver", ""), bD[ss] = () => Ts.remove()) : Ts.remove(), gD[ss] = Ds
      } catch {
        return fs
      }
    }
    const XD = {};

    function RD(ss, Qs, fs) {
      var Ts, ws;
      const Ds = null == (Ts = XD[ss]) ? void 0 : Ts[fs];
      if (Ds) return Ds.call(Qs);
      const Ks = WD(ss),
        ls = null == (ws = Object.getOwnPropertyDescriptor(Ks, fs)) ? void 0 : ws.get;
      return ls ? ((XD[ss] || (XD[ss] = {}))[fs] = ls, ls.call(Qs)) : Qs[fs]
    }
    const PD = {};

    function oD(ss, Qs, fs) {
      const Ts = `${ss}.${String(fs)}`;
      if (PD[Ts]) return PD[Ts].bind(Qs);
      const ws = WD(ss)[fs];
      return "function" !== typeof ws ? Qs[fs] : (PD[Ts] = ws, ws.bind(Qs))
    }

    function SD() {
      return [WD("MutationObserver").constructor, bD.MutationObserver ?? (() => {})]
    }
    let sK = Date.now;

    function QK(ss, Qs, fs) {
      try {
        if (!(Qs in ss)) return () => {};
        const Ts = ss[Qs],
          ws = fs(Ts);
        return "function" === typeof ws && (ws.prototype = ws.prototype || {}, Object.defineProperties(ws, {
          __rrweb_original__: {
            enumerable: !1,
            value: Ts
          }
        })), ss[Qs] = ws, () => {
          ss[Qs] = Ts
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (sK = () => (new Date).getTime());
    const fK = {
      ownerDocument: function(ss) {
        return RD("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return RD("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return RD("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return RD("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return RD("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return RD("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return RD("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return RD("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return RD("Node", ss, "previousSibling")
      },
      contains: function(ss, Qs) {
        return oD("Node", ss, "contains")(Qs)
      },
      getRootNode: function(ss) {
        return oD("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? RD("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? RD("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, Qs) {
        return RD("Element", ss, "querySelector")(Qs)
      },
      querySelectorAll: function(ss, Qs) {
        return RD("Element", ss, "querySelectorAll")(Qs)
      },
      nowTimestamp: sK,
      mutationObserverCtor: SD,
      patch: QK
    };

    function TK(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Ts = {
        capture: !0,
        passive: !0
      };
      return fs.addEventListener(ss, Qs, Ts), () => fs.removeEventListener(ss, Qs, Ts)
    }
    const wK = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let DK = {
      map: {},
      getId: () => (console.error(wK), -1),
      Wws: () => (console.error(wK), null),
      removeNodeFromMap() {
        console.error(wK)
      },
      has: () => (console.error(wK), !1),
      reset() {
        console.error(wK)
      }
    };

    function KK(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Ts = null,
        ws = 0;
      return function() {
        for (var Ds = arguments.length, Ks = new Array(Ds), ls = 0; ls < Ds; ls++) Ks[ls] = arguments[ls];
        const Fs = Date.now();
        ws || !1 !== fs.leading || (ws = Fs);
        const vs = Qs - (Fs - ws),
          Us = this;
        vs <= 0 || vs > Qs ? (Ts && (clearTimeout(Ts), Ts = null), ws = Fs, ss.apply(Us, Ks)) : Ts || !1 === fs.trailing || (Ts = setTimeout((() => {
          ws = !1 === fs.leading ? 0 : Date.now(), Ts = null, ss.apply(Us, Ks)
        }), vs))
      }
    }

    function lK(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Ds = ws.Object.getOwnPropertyDescriptor(ss, Qs);
      return ws.Object.defineProperty(ss, Qs, Ts ? fs : {
        set(ss) {
          setTimeout((() => {
            fs.set.call(this, ss)
          }), 0), Ds && Ds.set && Ds.set.call(this, ss)
        }
      }), () => lK(ss, Qs, Ds || {}, !0)
    }

    function FK(ss) {
      var Qs, fs, Ts, ws;
      const Ds = ss.document;
      return {
        left: Ds.scrollingElement ? Ds.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Ds.documentElement.scrollLeft || (null == Ds ? void 0 : Ds.body) && (null == (Qs = fK.parentElement(Ds.body)) ? void 0 : Qs.scrollLeft) || (null == (fs = null == Ds ? void 0 : Ds.body) ? void 0 : fs.scrollLeft) || 0,
        top: Ds.scrollingElement ? Ds.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Ds ? void 0 : Ds.documentElement.scrollTop) || (null == Ds ? void 0 : Ds.body) && (null == (Ts = fK.parentElement(Ds.body)) ? void 0 : Ts.scrollTop) || (null == (ws = null == Ds ? void 0 : Ds.body) ? void 0 : ws.scrollTop) || 0
      }
    }

    function vK() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function UK() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function HK(ss) {
      if (!ss) return null;
      return ss.nodeType === ss.ELEMENT_NODE ? ss : fK.parentElement(ss)
    }

    function aK(ss, Qs, fs, Ts) {
      if (!ss) return !1;
      const ws = HK(ss);
      if (!ws) return !1;
      try {
        if ("string" === typeof Qs) {
          if (ws.classList.contains(Qs)) return !0;
          if (Ts && null !== ws.closest("." + Qs)) return !0
        } else if (DQ(ws, Qs, Ts)) return !0
      } catch (Ds) {}
      if (fs) {
        if (ws.matches(fs)) return !0;
        if (Ts && null !== ws.closest(fs)) return !0
      }
      return !1
    }

    function BK(ss, Qs) {
      return -1 !== Qs.getId(ss)
    }

    function OK(ss, Qs, fs) {
      return !("TITLE" !== ss.tagName || !fs.headTitleMutations) || -2 === Qs.getId(ss)
    }

    function AK(ss, Qs) {
      if (cs(ss)) return !1;
      const fs = Qs.getId(ss);
      if (!Qs.has(fs)) return !0;
      const Ts = fK.parentNode(ss);
      return (!Ts || Ts.nodeType !== ss.DOCUMENT_NODE) && (!Ts || AK(Ts, Qs))
    }

    function MK(ss) {
      return Boolean(ss.changedTouches)
    }

    function yK() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function eK(ss) {
      const Qs = {},
        fs = (ss, fs) => {
          const Ts = {
            value: ss,
            parent: fs,
            children: []
          };
          return Qs[ss.node.id] = Ts, Ts
        },
        Ts = [];
      for (const ws of ss) {
        const {
          nextId: ss,
          parentId: Ds
        } = ws;
        if (ss && ss in Qs) {
          const Ds = Qs[ss];
          if (Ds.parent) {
            const ss = Ds.parent.children.indexOf(Ds);
            Ds.parent.children.splice(ss, 0, fs(ws, Ds.parent))
          } else {
            const ss = Ts.indexOf(Ds);
            Ts.splice(ss, 0, fs(ws, null))
          }
        } else if (Ds in Qs) {
          const ss = Qs[Ds];
          ss.children.push(fs(ws, ss))
        } else Ts.push(fs(ws, null))
      }
      return Ts
    }

    function nK(ss, Qs) {
      Qs(ss.value);
      for (let fs = ss.children.length - 1; fs >= 0; fs--) nK(ss.children[fs], Qs)
    }

    function NK(ss, Qs) {
      return Boolean("IFRAME" === ss.nodeName && Qs.getMeta(ss))
    }

    function cK(ss, Qs) {
      return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && Qs.getMeta(ss))
    }

    function GK(ss, Qs) {
      var fs, Ts;
      const ws = null == (Ts = null == (fs = ss.ownerDocument) ? void 0 : fs.defaultView) ? void 0 : Ts.frameElement;
      if (!ws || ws === Qs) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Ds = ws.getBoundingClientRect(),
        Ks = GK(ws, Qs),
        ls = Ds.height / ws.clientHeight;
      return {
        x: Ds.x * Ks.relativeScale + Ks.x,
        y: Ds.y * Ks.relativeScale + Ks.y,
        relativeScale: ls,
        absoluteScale: Ks.absoluteScale * ls
      }
    }

    function jK(ss) {
      return !!ss && (ss instanceof DD && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(fK.shadowRoot(ss)))
    }

    function CK(ss, Qs) {
      const fs = null == ss ? void 0 : ss[Qs[0]];
      return fs ? 1 === Qs.length ? fs : CK(fs.cssRules, Qs.slice(1)) : null
    }

    function kK(ss) {
      const Qs = [...ss],
        fs = Qs.pop();
      return {
        positions: Qs,
        index: fs
      }
    }

    function hK(ss) {
      const Qs = new Set,
        fs = [];
      for (let Ts = ss.length; Ts--;) {
        const ws = ss[Ts];
        Qs.has(ws.id) || (fs.push(ws), Qs.add(ws.id))
      }
      return fs
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (DK = new Proxy(DK, {
      get: (ss, Qs, fs) => ("map" === Qs && console.error(wK), Reflect.get(ss, Qs, fs))
    }));
    class ZK {
      constructor() {
        Ds(this, "id", 1), Ds(this, "styleIDMap", new WeakMap), Ds(this, "idStyleMap", new Map)
      }
      getId(ss) {
        return this.styleIDMap.get(ss) ?? -1
      }
      has(ss) {
        return this.styleIDMap.has(ss)
      }
      add(ss, Qs) {
        if (this.has(ss)) return this.getId(ss);
        let fs;
        return fs = void 0 === Qs ? this.id++ : Qs, this.styleIDMap.set(ss, fs), this.idStyleMap.set(fs, ss), fs
      }
      getStyle(ss) {
        return this.idStyleMap.get(ss) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function LK(ss) {
      var Qs;
      let fs = null;
      return "getRootNode" in ss && (null == (Qs = fK.getRootNode(ss)) ? void 0 : Qs.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && fK.host(fK.getRootNode(ss)) && (fs = fK.host(fK.getRootNode(ss))), fs
    }

    function dK(ss) {
      let Qs, fs = ss;
      for (; Qs = LK(fs);) fs = Qs;
      return fs
    }

    function tK(ss) {
      const Qs = fK.ownerDocument(ss);
      if (!Qs) return !1;
      const fs = dK(ss);
      return fK.contains(Qs, fs)
    }

    function JK(ss) {
      const Qs = fK.ownerDocument(ss);
      return !!Qs && (fK.contains(Qs, ss) || tK(ss))
    }
    Symbol.toStringTag;
    var rK = (ss => (ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss[ss.Asset = 7] = "Asset", ss))(rK || {}),
      uK = (ss => (ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss))(uK || {}),
      IK = (ss => (ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss))(IK || {}),
      pK = (ss => (ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss))(pK || {}),
      xK = (ss => (ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss))(xK || {}),
      qK = (ss => (ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss))(qK || {}),
      mK = (ss => (ss.Start = "start", ss.Pause = "pause", ss.Resume = "resume", ss.Resize = "resize", ss.Finish = "finish", ss.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ss.LoadStylesheetStart = "load-stylesheet-start", ss.LoadStylesheetEnd = "load-stylesheet-end", ss.SkipStart = "skip-start", ss.SkipEnd = "skip-end", ss.MouseInteraction = "mouse-interaction", ss.EventCast = "event-cast", ss.CustomEvent = "custom-event", ss.Flush = "flush", ss.StateChange = "state-change", ss.PlayBack = "play-back", ss.Destroy = "destroy", ss))(mK || {}),
      iK = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(iK || {});
    const VK = (ss, Qs) => `${ss}@${Qs}`;
    class EK {
      constructor() {
        Ds(this, "frozen", !1), Ds(this, "locked", !1), Ds(this, "texts", []), Ds(this, "attributes", []), Ds(this, "attributeMap", new WeakMap), Ds(this, "removes", []), Ds(this, "mapRemoves", []), Ds(this, "movedMap", {}), Ds(this, "addedSet", new Set), Ds(this, "movedSet", new Set), Ds(this, "droppedSet", new Set), Ds(this, "removesSubTreeCache", new Set), Ds(this, "mutationCb"), Ds(this, "blockClass"), Ds(this, "blockSelector"), Ds(this, "maskTextClass"), Ds(this, "maskTextSelector"), Ds(this, "inlineStylesheet"), Ds(this, "maskInputOptions"), Ds(this, "maskTextFn"), Ds(this, "maskInputFn"), Ds(this, "keepIframeSrcFn"), Ds(this, "recordCanvas"), Ds(this, "inlineImages"), Ds(this, "slimDOMOptions"), Ds(this, "dataURLOptions"), Ds(this, "doc"), Ds(this, "mirror"), Ds(this, "iframeManager"), Ds(this, "stylesheetManager"), Ds(this, "shadowDomManager"), Ds(this, "canvasManager"), Ds(this, "processedNodeManager"), Ds(this, "unattachedDoc"), Ds(this, "processMutations", (ss => {
          ss.forEach(this.processMutation), this.emit()
        })), Ds(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ss = [],
            Qs = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Hs of this.movedSet) {
            const ss = fK.parentNode(Hs);
            this.removesSubTreeCache.has(ss) && !this.movedSet.has(ss) || this.addedSet.add(Hs)
          }
          let fs = null,
            Ts = null,
            ws = -1,
            Ds = null,
            Ks = !1;
          const ls = new Set,
            Fs = this.addedSet.values();
          let vs = Fs.next();
          for (; this.addedSet.size;) {
            if (null !== fs && this.addedSet.has(fK.previousSibling(fs))) Ds = fs, fs = fK.previousSibling(fs);
            else {
              for (this.addedSet.has(vs.value) || (vs = Fs.next()), fs = vs.value; Ts = fK.parentNode(fs), this.addedSet.has(Ts);) fs = Ts;
              if (ls.has(Ts)) Ts = null;
              else if (Ts) {
                if (JK(Ts) ? (Ks = YK(this.droppedSet, Ts) || this.removesSubTreeCache.has(Ts), Ks && YK(this.movedSet, fs) && (Ks = !1)) : Ks = !0, this.addedSet.has(fK.lastChild(Ts))) fs = fK.lastChild(Ts), Ds = null;
                else
                  for (; Ds = fK.nextSibling(fs), this.addedSet.has(Ds);) fs = Ds;
                if (ws = cs(Ts) ? this.mirror.getId(LK(fs)) : this.mirror.getId(Ts), -1 === ws && Ts.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ss = fK.host(Ts);
                  ws = this.mirror.getId(ss)
                }
              }
            }
            if (this.addedSet.delete(fs), !Ts || -1 === ws) {
              ls.add(fs);
              continue
            }
            if (Ks) {
              this.droppedSet.add(fs);
              continue
            }
            let Us = !1;
            if (fs.nodeType === Node.TEXT_NODE) {
              const ss = Ts.tagName;
              if ("TEXTAREA" === ss) continue;
              "STYLE" === ss && Qs.has(ws) && (Us = !0)
            }
            let Hs = Ds ? this.mirror.getId(Ds) : null;
            for (; - 2 === Hs;) Ds = Ds && fK.nextSibling(Ds), Hs = Ds && this.mirror.getId(Ds);
            if (-1 === Hs) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Ds), fs = null;
              continue
            }
            const as = UQ(fs, {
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
              onSerialize: ss => {
                NK(ss, this.mirror) && this.iframeManager.addIframe(ss), cK(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), jK(fs) && this.shadowDomManager.addShadowRoot(fK.shadowRoot(fs), this.doc)
              },
              onIframeLoad: (ss, Qs) => {
                this.iframeManager.attachIframe(ss, Qs), this.shadowDomManager.observeAttachShadow(ss)
              },
              onStylesheetLoad: (ss, Qs) => {
                this.stylesheetManager.attachLinkElement(ss, Qs)
              },
              cssCaptured: Us
            });
            as && (ss.push({
              parentId: ws,
              nextId: Hs,
              node: as
            }), Qs.add(as.id))
          }
          const Us = {
            texts: this.texts.map((ss => {
              const Qs = ss.node,
                fs = fK.parentNode(Qs);
              return fs && "TEXTAREA" === fs.tagName && this.genTextAreaValueMutation(fs), {
                id: this.mirror.getId(Qs),
                value: ss.value
              }
            })).filter((ss => !Qs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            attributes: this.attributes.map((ss => {
              const {
                attributes: Qs
              } = ss;
              if ("string" === typeof Qs.style) {
                const fs = JSON.stringify(ss.styleDiff),
                  Ts = JSON.stringify(ss._unchangedStyles);
                fs.length < Qs.style.length && (fs + Ts).split("var(").length === Qs.style.split("var(").length && (Qs.style = ss.styleDiff)
              }
              return {
                id: this.mirror.getId(ss.node),
                attributes: Qs
              }
            })).filter((ss => !Qs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            removes: this.removes,
            adds: ss
          };
          (Us.texts.length || Us.attributes.length || Us.removes.length || Us.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Us))
        })), Ds(this, "genTextAreaValueMutation", (ss => {
          let Qs = this.attributeMap.get(ss);
          Qs || (Qs = {
            node: ss,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Qs), this.attributeMap.set(ss, Qs));
          const fs = Array.from(fK.childNodes(ss), (ss => fK.textContent(ss) || "")).join("");
          Qs.attributes.value = Ls({
            element: ss,
            maskInputOptions: this.maskInputOptions,
            tagName: ss.tagName,
            type: rs(ss),
            value: fs,
            maskInputFn: this.maskInputFn
          })
        })), Ds(this, "processMutation", (ss => {
          if (!OK(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
            case "characterData": {
              const Qs = fK.textContent(ss.target);
              aK(ss.target, this.blockClass, this.blockSelector, !1) || Qs === ss.oldValue || this.texts.push({
                value: KQ(ss.target, this.maskTextClass, this.maskTextSelector, !0) && Qs ? this.maskTextFn ? this.maskTextFn(Qs, HK(ss.target)) : Qs.replace(/[\S]/g, "*") : Qs,
                node: ss.target
              });
              break
            }
            case "attributes": {
              const fs = ss.target,
                Ts = ds(fs.tagName);
              let ws = ss.attributeName,
                Ds = ss.target.getAttribute(ws);
              if ("value" === ws) {
                const ss = rs(fs);
                Ds = Ls({
                  element: fs,
                  maskInputOptions: this.maskInputOptions,
                  tagName: fs.tagName,
                  type: ss,
                  value: Ds,
                  maskInputFn: this.maskInputFn
                })
              }
              if (aK(ss.target, this.blockClass, this.blockSelector, !1) || Ds === ss.oldValue) return;
              let Ks = this.attributeMap.get(ss.target);
              if ("iframe" === Ts && "src" === ws && !this.keepIframeSrcFn(Ds)) {
                if (fs.contentDocument) return;
                ws = "rr_src"
              }
              if (Ks || (Ks = {
                  node: ss.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Ks), this.attributeMap.set(ss.target, Ks)), "type" === ws && "input" === Ts && "password" === (ss.oldValue || "").toLowerCase() && fs.setAttribute("data-rr-is-password", "true"), !wQ(Ts, ws))
                if (Ks.attributes[ws] = TQ(this.doc, Ts, ds(ws), Ds), "style" === ws) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Qs) {
                    this.unattachedDoc = this.doc
                  }
                  const Ts = this.unattachedDoc.createElement("span");
                  ss.oldValue && Ts.setAttribute("style", ss.oldValue);
                  for (const ss of Array.from(fs.style)) {
                    const Qs = fs.style.getPropertyValue(ss),
                      ws = fs.style.getPropertyPriority(ss);
                    Qs !== Ts.style.getPropertyValue(ss) || ws !== Ts.style.getPropertyPriority(ss) ? Ks.styleDiff[ss] = "" === ws ? Qs : [Qs, ws] : Ks._unchangedStyles[ss] = [Qs, ws]
                  }
                  for (const ss of Array.from(Ts.style)) "" === fs.style.getPropertyValue(ss) && (Ks.styleDiff[ss] = !1)
                } else "open" === ws && "DIALOG" === fs.tagName && (fs.matches("dialog:modal") ? Ks.attributes.rr_open_mode = "modal" : Ks.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (aK(ss.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
              ss.addedNodes.forEach((Qs => this.genAdds(Qs, ss.target))), ss.removedNodes.forEach((Qs => {
                const fs = this.mirror.getId(Qs),
                  Ts = cs(ss.target) ? this.mirror.getId(fK.host(ss.target)) : this.mirror.getId(ss.target);
                aK(ss.target, this.blockClass, this.blockSelector, !1) || OK(Qs, this.mirror, this.slimDOMOptions) || !BK(Qs, this.mirror) || (this.addedSet.has(Qs) ? (zK(this.addedSet, Qs), this.droppedSet.add(Qs)) : this.addedSet.has(ss.target) && -1 === fs || AK(ss.target, this.mirror) || (this.movedSet.has(Qs) && this.movedMap[VK(fs, Ts)] ? zK(this.movedSet, Qs) : (this.removes.push({
                  parentId: Ts,
                  id: fs,
                  isShadow: !(!cs(ss.target) || !Gs(ss.target)) || void 0
                }), function(ss, Qs) {
                  const fs = [ss];
                  for (; fs.length;) {
                    const ss = fs.pop();
                    Qs.has(ss) || (Qs.add(ss), fK.childNodes(ss).forEach((ss => fs.push(ss))))
                  }
                }(Qs, this.removesSubTreeCache))), this.mapRemoves.push(Qs))
              }))
          }
        })), Ds(this, "genAdds", ((ss, Qs) => {
          if (!this.processedNodeManager.inOtherBuffer(ss, this) && !this.addedSet.has(ss) && !this.movedSet.has(ss)) {
            if (this.mirror.hasNode(ss)) {
              if (OK(ss, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ss);
              let fs = null;
              Qs && this.mirror.hasNode(Qs) && (fs = this.mirror.getId(Qs)), fs && -1 !== fs && (this.movedMap[VK(this.mirror.getId(ss), fs)] = !0)
            } else this.addedSet.add(ss), this.droppedSet.delete(ss);
            aK(ss, this.blockClass, this.blockSelector, !1) || (fK.childNodes(ss).forEach((ss => this.genAdds(ss))), jK(ss) && fK.childNodes(fK.shadowRoot(ss)).forEach((Qs => {
              this.processedNodeManager.add(Qs, this), this.genAdds(Qs, ss)
            })))
          }
        }))
      }
      init(ss) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Qs => {
          this[Qs] = ss[Qs]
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

    function zK(ss, Qs) {
      ss.delete(Qs), fK.childNodes(Qs).forEach((Qs => zK(ss, Qs)))
    }

    function YK(ss, Qs) {
      return 0 !== ss.size && gK(ss, Qs)
    }

    function gK(ss, Qs) {
      if (ss.has(Qs)) return !0;
      const fs = fK.parentNode(Qs);
      return !!fs && gK(ss, fs)
    }
    let bK;
    const WK = ss => {
        if (!bK) return ss;
        return function() {
          try {
            return ss(...arguments)
          } catch (Qs) {
            if (bK && !0 === bK(Qs)) return;
            throw Qs
          }
        }
      },
      XK = [];

    function RK(ss) {
      try {
        if ("composedPath" in ss) {
          const Qs = ss.composedPath();
          if (Qs.length) return Qs[0]
        } else if ("path" in ss && ss.path.length) return ss.path[0]
      } catch {}
      return ss && ss.target
    }

    function PK(ss, Qs) {
      const fs = new EK;
      XK.push(fs), fs.init(ss);
      const [Ts, ws] = SD(), Ds = new Ts(WK(fs.processMutations.bind(fs)));
      return Ds.observe(Qs, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Ds, ws]
    }

    function oK(ss) {
      let {
        mouseInteractionCb: Qs,
        doc: fs,
        mirror: Ts,
        blockClass: ws,
        blockSelector: Ds,
        sampling: Ks
      } = ss;
      if (!1 === Ks.mouseInteraction) return () => {};
      const ls = !0 === Ks.mouseInteraction || void 0 === Ks.mouseInteraction ? {} : Ks.mouseInteraction,
        Fs = [];
      let vs = null;
      return Object.keys(IK).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== ls[ss])).forEach((ss => {
        let Ks = ds(ss);
        const ls = (ss => fs => {
          const Ks = RK(fs);
          if (aK(Ks, ws, Ds, !0)) return;
          let ls = null,
            Fs = ss;
          if ("pointerType" in fs) {
            switch (fs.pointerType) {
              case "mouse":
                ls = pK.Mouse;
                break;
              case "touch":
                ls = pK.Touch;
                break;
              case "pen":
                ls = pK.Pen
            }
            ls === pK.Touch ? IK[ss] === IK.MouseDown ? Fs = "TouchStart" : IK[ss] === IK.MouseUp && (Fs = "TouchEnd") : pK.Pen
          } else MK(fs) && (ls = pK.Touch);
          null !== ls ? (vs = ls, (Fs.startsWith("Touch") && ls === pK.Touch || Fs.startsWith("Mouse") && ls === pK.Mouse) && (ls = null)) : IK[ss] === IK.Click && (ls = vs, vs = null);
          const Us = MK(fs) ? fs.changedTouches[0] : fs;
          if (!Us) return;
          const Hs = Ts.getId(Ks),
            {
              clientX: as,
              clientY: Bs
            } = Us;
          WK(Qs)({
            type: IK[Fs],
            id: Hs,
            x: as,
            y: Bs,
            ...null !== ls && {
              pointerType: ls
            }
          })
        })(ss);
        if (window.PointerEvent) switch (IK[ss]) {
          case IK.MouseDown:
          case IK.MouseUp:
            Ks = Ks.replace("mouse", "pointer");
            break;
          case IK.TouchStart:
          case IK.TouchEnd:
            return
        }
        Fs.push(TK(Ks, ls, fs))
      })), WK((() => {
        Fs.forEach((ss => ss()))
      }))
    }

    function SK(ss) {
      let {
        scrollCb: Qs,
        doc: fs,
        mirror: Ts,
        blockClass: ws,
        blockSelector: Ds,
        sampling: Ks
      } = ss;
      const ls = WK(KK(WK((ss => {
        const Ks = RK(ss);
        if (!Ks || aK(Ks, ws, Ds, !0)) return;
        const ls = Ts.getId(Ks);
        if (Ks === fs && fs.defaultView) {
          const ss = FK(fs.defaultView);
          Qs({
            id: ls,
            x: ss.left,
            y: ss.top
          })
        } else Qs({
          id: ls,
          x: Ks.scrollLeft,
          y: Ks.scrollTop
        })
      })), Ks.scroll || 100));
      return TK("scroll", ls, fs)
    }
    const sl = ["INPUT", "TEXTAREA", "SELECT"],
      Ql = new WeakMap;

    function fl(ss) {
      return function ss(Qs, fs) {
        if (Kl("CSSGroupingRule") && Qs.parentRule instanceof CSSGroupingRule || Kl("CSSMediaRule") && Qs.parentRule instanceof CSSMediaRule || Kl("CSSSupportsRule") && Qs.parentRule instanceof CSSSupportsRule || Kl("CSSConditionRule") && Qs.parentRule instanceof CSSConditionRule) {
          const Ts = Array.from(Qs.parentRule.cssRules).indexOf(Qs);
          return fs.unshift(Ts), ss(Qs.parentRule, fs)
        }
        if (Qs.parentStyleSheet) {
          const ss = Array.from(Qs.parentStyleSheet.cssRules).indexOf(Qs);
          fs.unshift(ss)
        }
        return fs
      }(ss, [])
    }

    function Tl(ss, Qs, fs) {
      let Ts, ws;
      return ss ? (ss.ownerNode ? Ts = Qs.getId(ss.ownerNode) : ws = fs.getId(ss), {
        styleId: ws,
        id: Ts
      }) : {}
    }

    function wl(ss, Qs) {
      let {
        mirror: fs,
        stylesheetManager: Ts
      } = ss;
      var ws, Ds, Ks;
      let ls = null;
      ls = "#document" === Qs.nodeName ? fs.getId(Qs) : fs.getId(fK.host(Qs));
      const Fs = "#document" === Qs.nodeName ? null == (ws = Qs.defaultView) ? void 0 : ws.Document : null == (Ks = null == (Ds = Qs.ownerDocument) ? void 0 : Ds.defaultView) ? void 0 : Ks.ShadowRoot,
        vs = (null == Fs ? void 0 : Fs.prototype) ? Object.getOwnPropertyDescriptor(null == Fs ? void 0 : Fs.prototype, "adoptedStyleSheets") : void 0;
      return null !== ls && -1 !== ls && Fs && vs ? (Object.defineProperty(Qs, "adoptedStyleSheets", {
        configurable: vs.configurable,
        enumerable: vs.enumerable,
        get() {
          var ss;
          return null == (ss = vs.get) ? void 0 : ss.call(this)
        },
        set(ss) {
          var Qs;
          const fs = null == (Qs = vs.set) ? void 0 : Qs.call(this, ss);
          if (null !== ls && -1 !== ls) try {
            Ts.adoptStyleSheets(ss, ls)
          } catch (ws) {}
          return fs
        }
      }), WK((() => {
        Object.defineProperty(Qs, "adoptedStyleSheets", {
          configurable: vs.configurable,
          enumerable: vs.enumerable,
          get: vs.get,
          set: vs.set
        })
      }))) : () => {}
    }

    function Dl(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const fs = ss.doc.defaultView;
      if (!fs) return () => {};
      let Ts;
      ! function(ss, Qs) {
        const {
          mutationCb: fs,
          mousemoveCb: Ts,
          mouseInteractionCb: ws,
          scrollCb: Ds,
          viewportResizeCb: Ks,
          inputCb: ls,
          mediaInteractionCb: Fs,
          styleSheetRuleCb: vs,
          styleDeclarationCb: Us,
          canvasMutationCb: Hs,
          fontCb: as,
          selectionCb: Bs,
          customElementCb: Os
        } = ss;
        ss.mutationCb = function() {
          Qs.mutation && Qs.mutation(...arguments), fs(...arguments)
        }, ss.mousemoveCb = function() {
          Qs.mousemove && Qs.mousemove(...arguments), Ts(...arguments)
        }, ss.mouseInteractionCb = function() {
          Qs.mouseInteraction && Qs.mouseInteraction(...arguments), ws(...arguments)
        }, ss.scrollCb = function() {
          Qs.scroll && Qs.scroll(...arguments), Ds(...arguments)
        }, ss.viewportResizeCb = function() {
          Qs.viewportResize && Qs.viewportResize(...arguments), Ks(...arguments)
        }, ss.inputCb = function() {
          Qs.input && Qs.input(...arguments), ls(...arguments)
        }, ss.mediaInteractionCb = function() {
          Qs.mediaInteaction && Qs.mediaInteaction(...arguments), Fs(...arguments)
        }, ss.styleSheetRuleCb = function() {
          Qs.styleSheetRule && Qs.styleSheetRule(...arguments), vs(...arguments)
        }, ss.styleDeclarationCb = function() {
          Qs.styleDeclaration && Qs.styleDeclaration(...arguments), Us(...arguments)
        }, ss.canvasMutationCb = function() {
          Qs.canvasMutation && Qs.canvasMutation(...arguments), Hs(...arguments)
        }, ss.fontCb = function() {
          Qs.font && Qs.font(...arguments), as(...arguments)
        }, ss.selectionCb = function() {
          Qs.selection && Qs.selection(...arguments), Bs(...arguments)
        }, ss.customElementCb = function() {
          Qs.customElement && Qs.customElement(...arguments), Os(...arguments)
        }
      }(ss, Qs);
      let ws = () => {};
      ss.recordDOM && ([Ts, ws] = PK(ss, ss.doc));
      const Ds = function(ss) {
          let {
            mousemoveCb: Qs,
            sampling: fs,
            doc: Ts,
            mirror: ws
          } = ss;
          if (!1 === fs.mousemove) return () => {};
          const Ds = "number" === typeof fs.mousemove ? fs.mousemove : 50,
            Ks = "number" === typeof fs.mousemoveCallback ? fs.mousemoveCallback : 500;
          let ls, Fs = [];
          const vs = KK(WK((ss => {
              const fs = Date.now() - ls;
              Qs(Fs.map((ss => (ss.timeOffset -= fs, ss))), ss), Fs = [], ls = null
            })), Ks),
            Us = WK(KK(WK((ss => {
              const Qs = RK(ss),
                {
                  clientX: fs,
                  clientY: Ts
                } = MK(ss) ? ss.changedTouches[0] : ss;
              ls || (ls = sK()), Fs.push({
                x: fs,
                y: Ts,
                id: ws.getId(Qs),
                timeOffset: sK() - ls
              }), vs("undefined" !== typeof DragEvent && ss instanceof DragEvent ? uK.Drag : ss instanceof MouseEvent ? uK.MouseMove : uK.TouchMove)
            })), Ds, {
              trailing: !1
            })),
            Hs = [TK("mousemove", Us, Ts), TK("touchmove", Us, Ts), TK("drag", Us, Ts)];
          return WK((() => {
            Hs.forEach((ss => ss()))
          }))
        }(ss),
        Ks = oK(ss),
        ls = SK(ss),
        Fs = function(ss, Qs) {
          let {
            viewportResizeCb: fs
          } = ss, {
            win: Ts
          } = Qs, ws = -1, Ds = -1;
          return TK("resize", WK(KK(WK((() => {
            const ss = vK(),
              Qs = UK();
            ws === ss && Ds === Qs || (fs({
              width: Number(Qs),
              height: Number(ss)
            }), ws = ss, Ds = Qs)
          })), 200)), Ts)
        }(ss, {
          win: fs
        }),
        vs = function(ss) {
          let {
            inputCb: Qs,
            doc: fs,
            mirror: Ts,
            blockClass: ws,
            blockSelector: Ds,
            ignoreClass: Ks,
            ignoreSelector: ls,
            maskInputOptions: Fs,
            maskInputFn: vs,
            sampling: Us,
            userTriggeredOnInput: Hs
          } = ss;

          function as(ss) {
            let Qs = RK(ss);
            const Ts = ss.isTrusted,
              Us = Qs && Qs.tagName;
            if (Qs && "OPTION" === Us && (Qs = fK.parentElement(Qs)), !Qs || !Us || sl.indexOf(Us) < 0 || aK(Qs, ws, Ds, !0)) return;
            if (Qs.classList.contains(Ks) || ls && Qs.matches(ls)) return;
            let as = Qs.value,
              Os = !1;
            const As = rs(Qs) || "";
            "radio" === As || "checkbox" === As ? Os = Qs.checked : (Fs[Us.toLowerCase()] || Fs[As]) && (as = Ls({
              element: Qs,
              maskInputOptions: Fs,
              tagName: Us,
              type: As,
              value: as,
              maskInputFn: vs
            })), Bs(Qs, Hs ? {
              text: as,
              isChecked: Os,
              userTriggered: Ts
            } : {
              text: as,
              isChecked: Os
            });
            const Ms = Qs.name;
            "radio" === As && Ms && Os && fs.querySelectorAll(`input[type="radio"][name="${Ms}"]`).forEach((ss => {
              if (ss !== Qs) {
                const Qs = ss.value;
                Bs(ss, Hs ? {
                  text: Qs,
                  isChecked: !Os,
                  userTriggered: !1
                } : {
                  text: Qs,
                  isChecked: !Os
                })
              }
            }))
          }

          function Bs(ss, fs) {
            const ws = Ql.get(ss);
            if (!ws || ws.text !== fs.text || ws.isChecked !== fs.isChecked) {
              Ql.set(ss, fs);
              const ws = Ts.getId(ss);
              WK(Qs)({
                ...fs,
                id: ws
              })
            }
          }
          const Os = ("last" === Us.input ? ["change"] : ["input", "change"]).map((ss => TK(ss, WK(as), fs))),
            As = fs.defaultView;
          if (!As) return () => {
            Os.forEach((ss => ss()))
          };
          const Ms = As.Object.getOwnPropertyDescriptor(As.HTMLInputElement.prototype, "value"),
            ys = [
              [As.HTMLInputElement.prototype, "value"],
              [As.HTMLInputElement.prototype, "checked"],
              [As.HTMLSelectElement.prototype, "value"],
              [As.HTMLTextAreaElement.prototype, "value"],
              [As.HTMLSelectElement.prototype, "selectedIndex"],
              [As.HTMLOptionElement.prototype, "selected"]
            ];
          return Ms && Ms.set && Os.push(...ys.map((ss => lK(ss[0], ss[1], {
            set() {
              WK(as)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, As)))), WK((() => {
            Os.forEach((ss => ss()))
          }))
        }(ss),
        Us = function(ss) {
          let {
            mediaInteractionCb: Qs,
            blockClass: fs,
            blockSelector: Ts,
            mirror: ws,
            sampling: Ds,
            doc: Ks
          } = ss;
          const ls = WK((ss => KK(WK((Ds => {
              const Ks = RK(Ds);
              if (!Ks || aK(Ks, fs, Ts, !0)) return;
              const {
                currentTime: ls,
                volume: Fs,
                muted: vs,
                playbackRate: Us,
                loop: Hs
              } = Ks;
              Qs({
                type: ss,
                id: ws.getId(Ks),
                currentTime: ls,
                volume: Fs,
                muted: vs,
                playbackRate: Us,
                loop: Hs
              })
            })), Ds.media || 500))),
            Fs = [TK("play", ls(qK.Play), Ks), TK("pause", ls(qK.Pause), Ks), TK("seeked", ls(qK.Seeked), Ks), TK("volumechange", ls(qK.VolumeChange), Ks), TK("ratechange", ls(qK.RateChange), Ks)];
          return WK((() => {
            Fs.forEach((ss => ss()))
          }))
        }(ss);
      let Hs = () => {},
        as = () => {},
        Bs = () => {},
        Os = () => {};
      ss.recordDOM && (Hs = function(ss, Qs) {
        let {
          styleSheetRuleCb: fs,
          mirror: Ts,
          stylesheetManager: ws
        } = ss, {
          win: Ds
        } = Qs;
        if (!Ds.CSSStyleSheet || !Ds.CSSStyleSheet.prototype) return () => {};
        const Ks = Ds.CSSStyleSheet.prototype.insertRule;
        Ds.CSSStyleSheet.prototype.insertRule = new Proxy(Ks, {
          apply: WK(((ss, Qs, Ds) => {
            const [Ks, ls] = Ds, {
              id: Fs,
              styleId: vs
            } = Tl(Qs, Ts, ws.styleMirror);
            return (Fs && -1 !== Fs || vs && -1 !== vs) && fs({
              id: Fs,
              styleId: vs,
              adds: [{
                rule: Ks,
                index: ls
              }]
            }), ss.apply(Qs, Ds)
          }))
        }), Ds.CSSStyleSheet.prototype.addRule = function(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Ts = `${ss} { ${Qs} }`;
          return Ds.CSSStyleSheet.prototype.insertRule.apply(this, [Ts, fs])
        };
        const ls = Ds.CSSStyleSheet.prototype.deleteRule;
        let Fs, vs;
        Ds.CSSStyleSheet.prototype.deleteRule = new Proxy(ls, {
          apply: WK(((ss, Qs, Ds) => {
            const [Ks] = Ds, {
              id: ls,
              styleId: Fs
            } = Tl(Qs, Ts, ws.styleMirror);
            return (ls && -1 !== ls || Fs && -1 !== Fs) && fs({
              id: ls,
              styleId: Fs,
              removes: [{
                index: Ks
              }]
            }), ss.apply(Qs, Ds)
          }))
        }), Ds.CSSStyleSheet.prototype.removeRule = function(ss) {
          return Ds.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
        }, Ds.CSSStyleSheet.prototype.replace && (Fs = Ds.CSSStyleSheet.prototype.replace, Ds.CSSStyleSheet.prototype.replace = new Proxy(Fs, {
          apply: WK(((ss, Qs, Ds) => {
            const [Ks] = Ds, {
              id: ls,
              styleId: Fs
            } = Tl(Qs, Ts, ws.styleMirror);
            return (ls && -1 !== ls || Fs && -1 !== Fs) && fs({
              id: ls,
              styleId: Fs,
              replace: Ks
            }), ss.apply(Qs, Ds)
          }))
        })), Ds.CSSStyleSheet.prototype.replaceSync && (vs = Ds.CSSStyleSheet.prototype.replaceSync, Ds.CSSStyleSheet.prototype.replaceSync = new Proxy(vs, {
          apply: WK(((ss, Qs, Ds) => {
            const [Ks] = Ds, {
              id: ls,
              styleId: Fs
            } = Tl(Qs, Ts, ws.styleMirror);
            return (ls && -1 !== ls || Fs && -1 !== Fs) && fs({
              id: ls,
              styleId: Fs,
              replaceSync: Ks
            }), ss.apply(Qs, Ds)
          }))
        }));
        const Us = {};
        ll("CSSGroupingRule") ? Us.CSSGroupingRule = Ds.CSSGroupingRule : (ll("CSSMediaRule") && (Us.CSSMediaRule = Ds.CSSMediaRule), ll("CSSConditionRule") && (Us.CSSConditionRule = Ds.CSSConditionRule), ll("CSSSupportsRule") && (Us.CSSSupportsRule = Ds.CSSSupportsRule));
        const Hs = {};
        return Object.entries(Us).forEach((ss => {
          let [Qs, Ds] = ss;
          Hs[Qs] = {
            insertRule: Ds.prototype.insertRule,
            deleteRule: Ds.prototype.deleteRule
          }, Ds.prototype.insertRule = new Proxy(Hs[Qs].insertRule, {
            apply: WK(((ss, Qs, Ds) => {
              const [Ks, ls] = Ds, {
                id: Fs,
                styleId: vs
              } = Tl(Qs.parentStyleSheet, Ts, ws.styleMirror);
              return (Fs && -1 !== Fs || vs && -1 !== vs) && fs({
                id: Fs,
                styleId: vs,
                adds: [{
                  rule: Ks,
                  index: [...fl(Qs), ls || 0]
                }]
              }), ss.apply(Qs, Ds)
            }))
          }), Ds.prototype.deleteRule = new Proxy(Hs[Qs].deleteRule, {
            apply: WK(((ss, Qs, Ds) => {
              const [Ks] = Ds, {
                id: ls,
                styleId: Fs
              } = Tl(Qs.parentStyleSheet, Ts, ws.styleMirror);
              return (ls && -1 !== ls || Fs && -1 !== Fs) && fs({
                id: ls,
                styleId: Fs,
                removes: [{
                  index: [...fl(Qs), Ks]
                }]
              }), ss.apply(Qs, Ds)
            }))
          })
        })), WK((() => {
          Ds.CSSStyleSheet.prototype.insertRule = Ks, Ds.CSSStyleSheet.prototype.deleteRule = ls, Fs && (Ds.CSSStyleSheet.prototype.replace = Fs), vs && (Ds.CSSStyleSheet.prototype.replaceSync = vs), Object.entries(Us).forEach((ss => {
            let [Qs, fs] = ss;
            fs.prototype.insertRule = Hs[Qs].insertRule, fs.prototype.deleteRule = Hs[Qs].deleteRule
          }))
        }))
      }(ss, {
        win: fs
      }), as = wl(ss, ss.doc), Bs = function(ss, Qs) {
        let {
          styleDeclarationCb: fs,
          mirror: Ts,
          ignoreCSSAttributes: ws,
          stylesheetManager: Ds
        } = ss, {
          win: Ks
        } = Qs;
        const ls = Ks.CSSStyleDeclaration.prototype.setProperty;
        Ks.CSSStyleDeclaration.prototype.setProperty = new Proxy(ls, {
          apply: WK(((ss, Qs, Ks) => {
            var Fs;
            const [vs, Us, Hs] = Ks;
            if (ws.has(vs)) return ls.apply(Qs, [vs, Us, Hs]);
            const {
              id: as,
              styleId: Bs
            } = Tl(null == (Fs = Qs.parentRule) ? void 0 : Fs.parentStyleSheet, Ts, Ds.styleMirror);
            return (as && -1 !== as || Bs && -1 !== Bs) && fs({
              id: as,
              styleId: Bs,
              set: {
                property: vs,
                value: Us,
                priority: Hs
              },
              index: fl(Qs.parentRule)
            }), ss.apply(Qs, Ks)
          }))
        });
        const Fs = Ks.CSSStyleDeclaration.prototype.removeProperty;
        return Ks.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Fs, {
          apply: WK(((ss, Qs, Ks) => {
            var ls;
            const [vs] = Ks;
            if (ws.has(vs)) return Fs.apply(Qs, [vs]);
            const {
              id: Us,
              styleId: Hs
            } = Tl(null == (ls = Qs.parentRule) ? void 0 : ls.parentStyleSheet, Ts, Ds.styleMirror);
            return (Us && -1 !== Us || Hs && -1 !== Hs) && fs({
              id: Us,
              styleId: Hs,
              remove: {
                property: vs
              },
              index: fl(Qs.parentRule)
            }), ss.apply(Qs, Ks)
          }))
        }), WK((() => {
          Ks.CSSStyleDeclaration.prototype.setProperty = ls, Ks.CSSStyleDeclaration.prototype.removeProperty = Fs
        }))
      }(ss, {
        win: fs
      }), ss.collectFonts && (Os = function(ss) {
        let {
          fontCb: Qs,
          doc: fs
        } = ss;
        const Ts = fs.defaultView;
        if (!Ts) return () => {};
        const ws = [],
          Ds = new WeakMap,
          Ks = Ts.FontFace;
        Ts.FontFace = function(ss, Qs, fs) {
          const Ts = new Ks(ss, Qs, fs);
          return Ds.set(Ts, {
            family: ss,
            buffer: "string" !== typeof Qs,
            descriptors: fs,
            fontSource: "string" === typeof Qs ? Qs : JSON.stringify(Array.from(new Uint8Array(Qs)))
          }), Ts
        };
        const ls = QK(fs.fonts, "add", (function(ss) {
          return function(fs) {
            return setTimeout(WK((() => {
              const ss = Ds.get(fs);
              ss && (Qs(ss), Ds.delete(fs))
            })), 0), ss.apply(this, [fs])
          }
        }));
        return ws.push((() => {
          Ts.FontFace = Ks
        })), ws.push(ls), WK((() => {
          ws.forEach((ss => ss()))
        }))
      }(ss)));
      const As = function(ss) {
          const {
            doc: Qs,
            mirror: fs,
            blockClass: Ts,
            blockSelector: ws,
            selectionCb: Ds
          } = ss;
          let Ks = !0;
          const ls = WK((() => {
            const ss = Qs.getSelection();
            if (!ss || Ks && (null == ss ? void 0 : ss.isCollapsed)) return;
            Ks = ss.isCollapsed || !1;
            const ls = [],
              Fs = ss.rangeCount || 0;
            for (let Qs = 0; Qs < Fs; Qs++) {
              const Ds = ss.getRangeAt(Qs),
                {
                  startContainer: Ks,
                  startOffset: Fs,
                  endContainer: vs,
                  endOffset: Us
                } = Ds;
              aK(Ks, Ts, ws, !0) || aK(vs, Ts, ws, !0) || ls.push({
                start: fs.getId(Ks),
                startOffset: Fs,
                end: fs.getId(vs),
                endOffset: Us
              })
            }
            Ds({
              DM: ls
            })
          }));
          return ls(), TK("selectionchange", ls)
        }(ss),
        Ms = function(ss) {
          let {
            doc: Qs,
            customElementCb: fs
          } = ss;
          const Ts = Qs.defaultView;
          return Ts && Ts.customElements ? QK(Ts.customElements, "define", (function(ss) {
            return function(Qs, Ts, ws) {
              try {
                fs({
                  define: {
                    name: Qs
                  }
                })
              } catch (Ds) {
                console.warn(`Custom element callback failed for ${Qs}`)
              }
              return ss.apply(this, [Qs, Ts, ws])
            }
          })) : () => {}
        }(ss),
        ys = [];
      for (const es of ss.plugins) ys.push(es.observer(es.callback, fs, es.options));
      return WK((() => {
        XK.forEach((ss => ss.reset())), null == Ts || Ts.disconnect(), ws(), Ds(), Ks(), ls(), Fs(), vs(), Us(), Hs(), as(), Bs(), Os(), As(), Ms(), ys.forEach((ss => ss()))
      }))
    }

    function Kl(ss) {
      return "undefined" !== typeof window[ss]
    }

    function ll(ss) {
      return Boolean("undefined" !== typeof window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
    }
    class Fl {
      constructor(ss) {
        Ds(this, "iframeIdToRemoteIdMap", new WeakMap), Ds(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ss
      }
      getId(ss, Qs, fs, Ts) {
        const ws = fs || this.getIdToRemoteIdMap(ss),
          Ds = Ts || this.getRemoteIdToIdMap(ss);
        let Ks = ws.get(Qs);
        return Ks || (Ks = this.generateIdFn(), ws.set(Qs, Ks), Ds.set(Ks, Qs)), Ks
      }
      getIds(ss, Qs) {
        const fs = this.getIdToRemoteIdMap(ss),
          Ts = this.getRemoteIdToIdMap(ss);
        return Qs.map((Qs => this.getId(ss, Qs, fs, Ts)))
      }
      getRemoteId(ss, Qs, fs) {
        const Ts = fs || this.getRemoteIdToIdMap(ss);
        if ("number" !== typeof Qs) return Qs;
        const ws = Ts.get(Qs);
        return ws || -1
      }
      getRemoteIds(ss, Qs) {
        const fs = this.getRemoteIdToIdMap(ss);
        return Qs.map((Qs => this.getRemoteId(ss, Qs, fs)))
      }
      reset(ss) {
        if (!ss) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ss), this.iframeRemoteIdToIdMap.delete(ss)
      }
      getIdToRemoteIdMap(ss) {
        let Qs = this.iframeIdToRemoteIdMap.get(ss);
        return Qs || (Qs = new Map, this.iframeIdToRemoteIdMap.set(ss, Qs)), Qs
      }
      getRemoteIdToIdMap(ss) {
        let Qs = this.iframeRemoteIdToIdMap.get(ss);
        return Qs || (Qs = new Map, this.iframeRemoteIdToIdMap.set(ss, Qs)), Qs
      }
    }
    class vl {
      constructor(ss) {
        Ds(this, "iframes", new WeakMap), Ds(this, "crossOriginIframeMap", new WeakMap), Ds(this, "crossOriginIframeMirror", new Fl(Ws)), Ds(this, "crossOriginIframeStyleMirror"), Ds(this, "crossOriginIframeRootIdMap", new WeakMap), Ds(this, "mirror"), Ds(this, "mutationCb"), Ds(this, "wrappedEmit"), Ds(this, "loadListener"), Ds(this, "stylesheetManager"), Ds(this, "recordCrossOriginIframes"), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Fl(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ss) {
        this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
      }
      addLoadListener(ss) {
        this.loadListener = ss
      }
      attachIframe(ss, Qs) {
        var fs, Ts;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ss),
            nextId: null,
            node: Qs
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (fs = ss.contentWindow) || fs.addEventListener("message", this.handleMessage.bind(this))), null == (Ts = this.loadListener) || Ts.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
      }
      handleMessage(ss) {
        const Qs = ss;
        if ("rrweb" !== Qs.data.type || Qs.origin !== Qs.data.origin) return;
        if (!ss.source) return;
        const fs = this.crossOriginIframeMap.get(ss.source);
        if (!fs) return;
        const Ts = this.transformCrossOriginEvent(fs, Qs.data.event);
        Ts && this.wrappedEmit(Ts, Qs.data.isCheckout)
      }
      transformCrossOriginEvent(ss, Qs) {
        var fs;
        switch (Qs.type) {
          case rK.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(Qs.data.node, ss);
            const fs = Qs.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ss, fs), this.patchRootIdOnNode(Qs.data.node, fs), {
              timestamp: Qs.timestamp,
              type: rK.IncrementalSnapshot,
              data: {
                source: uK.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ss),
                  nextId: null,
                  node: Qs.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case rK.Meta:
          case rK.Load:
          case rK.DomContentLoaded:
            return !1;
          case rK.Plugin:
            return Qs;
          case rK.Custom:
            return this.replaceIds(Qs.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), Qs;
          case rK.IncrementalSnapshot:
            switch (Qs.data.source) {
              case uK.Mutation:
                return Qs.data.adds.forEach((Qs => {
                  this.replaceIds(Qs, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Qs.node, ss);
                  const fs = this.crossOriginIframeRootIdMap.get(ss);
                  fs && this.patchRootIdOnNode(Qs.node, fs)
                })), Qs.data.removes.forEach((Qs => {
                  this.replaceIds(Qs, ss, ["parentId", "id"])
                })), Qs.data.attributes.forEach((Qs => {
                  this.replaceIds(Qs, ss, ["id"])
                })), Qs.data.texts.forEach((Qs => {
                  this.replaceIds(Qs, ss, ["id"])
                })), Qs;
              case uK.Drag:
              case uK.TouchMove:
              case uK.MouseMove:
                return Qs.data.positions.forEach((Qs => {
                  this.replaceIds(Qs, ss, ["id"])
                })), Qs;
              case uK.ViewportResize:
                return !1;
              case uK.MediaInteraction:
              case uK.MouseInteraction:
              case uK.Scroll:
              case uK.CanvasMutation:
              case uK.Input:
                return this.replaceIds(Qs.data, ss, ["id"]), Qs;
              case uK.StyleSheetRule:
              case uK.StyleDeclaration:
                return this.replaceIds(Qs.data, ss, ["id"]), this.replaceStyleIds(Qs.data, ss, ["styleId"]), Qs;
              case uK.Font:
                return Qs;
              case uK.Selection:
                return Qs.data.DM.forEach((Qs => {
                  this.replaceIds(Qs, ss, ["start", "end"])
                })), Qs;
              case uK.AdoptedStyleSheet:
                return this.replaceIds(Qs.data, ss, ["id"]), this.replaceStyleIds(Qs.data, ss, ["styleIds"]), null == (fs = Qs.data.styles) || fs.forEach((Qs => {
                  this.replaceStyleIds(Qs, ss, ["styleId"])
                })), Qs
            }
        }
        return !1
      }
      replace(ss, Qs, fs, Ts) {
        for (const ws of Ts)(Array.isArray(Qs[ws]) || "number" === typeof Qs[ws]) && (Array.isArray(Qs[ws]) ? Qs[ws] = ss.getIds(fs, Qs[ws]) : Qs[ws] = ss.getId(fs, Qs[ws]));
        return Qs
      }
      replaceIds(ss, Qs, fs) {
        return this.replace(this.crossOriginIframeMirror, ss, Qs, fs)
      }
      replaceStyleIds(ss, Qs, fs) {
        return this.replace(this.crossOriginIframeStyleMirror, ss, Qs, fs)
      }
      replaceIdOnNode(ss, Qs) {
        this.replaceIds(ss, Qs, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.replaceIdOnNode(ss, Qs)
        }))
      }
      patchRootIdOnNode(ss, Qs) {
        ss.type === iK.Document || ss.rootId || (ss.rootId = Qs), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.patchRootIdOnNode(ss, Qs)
        }))
      }
    }
    class Ul {
      constructor(ss) {
        Ds(this, "shadowDoms", new WeakSet), Ds(this, "mutationCb"), Ds(this, "scrollCb"), Ds(this, "bypassOptions"), Ds(this, "mirror"), Ds(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ss, Qs) {
        if (!Gs(ss)) return;
        if (this.shadowDoms.has(ss)) return;
        this.shadowDoms.add(ss);
        const [fs] = PK({
          ...this.bypassOptions,
          doc: Qs,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ss);
        this.restoreHandlers.push((() => fs.disconnect())), this.restoreHandlers.push(SK({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ss,
          mirror: this.mirror
        })), setTimeout((() => {
          ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(fK.host(ss))), this.restoreHandlers.push(wl({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ss))
        }), 0)
      }
      observeAttachShadow(ss) {
        ss.contentWindow && ss.contentDocument && this.patchAttachShadow(ss.contentWindow.Element, ss.contentDocument)
      }
      patchAttachShadow(ss, Qs) {
        const fs = this;
        this.restoreHandlers.push(QK(ss.prototype, "attachShadow", (function(ss) {
          return function(Ts) {
            const ws = ss.call(this, Ts),
              Ds = fK.shadowRoot(this);
            return Ds && JK(this) && fs.addShadowRoot(Ds, Qs), ws
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ss => {
          try {
            ss()
          } catch (Qs) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Hl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", al = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Bl = 0; Bl < 64; Bl++) al[Hl.charCodeAt(Bl)] = Bl;
    const Ol = new Map;
    const Al = (ss, Qs, fs) => {
      if (!ss || !el(ss, Qs) && "object" !== typeof ss) return;
      const Ts = function(ss, Qs) {
        let fs = Ol.get(ss);
        return fs || (fs = new Map, Ol.set(ss, fs)), fs.has(Qs) || fs.set(Qs, []), fs.get(Qs)
      }(fs, ss.constructor.name);
      let ws = Ts.indexOf(ss);
      return -1 === ws && (ws = Ts.length, Ts.push(ss)), ws
    };

    function Ml(ss, Qs, fs) {
      if (ss instanceof Array) return ss.map((ss => Ml(ss, Qs, fs)));
      if (null === ss) return ss;
      if (ss instanceof Float32Array || ss instanceof Float64Array || ss instanceof Int32Array || ss instanceof Uint32Array || ss instanceof Uint8Array || ss instanceof Uint16Array || ss instanceof Int16Array || ss instanceof Int8Array || ss instanceof Uint8ClampedArray) {
        return {
          rr_type: ss.constructor.name,
          args: [Object.values(ss)]
        }
      }
      if (ss instanceof ArrayBuffer) {
        return {
          rr_type: ss.constructor.name,
          base64: function(ss) {
            var Qs, fs = new Uint8Array(ss),
              Ts = fs.length,
              ws = "";
            for (Qs = 0; Qs < Ts; Qs += 3) ws += Hl[fs[Qs] >> 2], ws += Hl[(3 & fs[Qs]) << 4 | fs[Qs + 1] >> 4], ws += Hl[(15 & fs[Qs + 1]) << 2 | fs[Qs + 2] >> 6], ws += Hl[63 & fs[Qs + 2]];
            return Ts % 3 === 2 ? ws = ws.substring(0, ws.length - 1) + "=" : Ts % 3 === 1 && (ws = ws.substring(0, ws.length - 2) + "=="), ws
          }(ss)
        }
      }
      if (ss instanceof DataView) {
        return {
          rr_type: ss.constructor.name,
          args: [Ml(ss.buffer, Qs, fs), ss.byteOffset, ss.byteLength]
        }
      }
      if (ss instanceof HTMLImageElement) {
        const Qs = ss.constructor.name,
          {
            src: fs
          } = ss;
        return {
          rr_type: Qs,
          src: fs
        }
      }
      if (ss instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: ss.toDataURL()
        }
      }
      if (ss instanceof ImageData) {
        return {
          rr_type: ss.constructor.name,
          args: [Ml(ss.data, Qs, fs), ss.width, ss.height]
        }
      }
      if (el(ss, Qs) || "object" === typeof ss) {
        return {
          rr_type: ss.constructor.name,
          index: Al(ss, Qs, fs)
        }
      }
      return ss
    }
    const yl = (ss, Qs, fs) => ss.map((ss => Ml(ss, Qs, fs))),
      el = (ss, Qs) => {
        const fs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" === typeof Qs[ss]));
        return Boolean(fs.find((fs => ss instanceof Qs[fs])))
      };

    function nl(ss, Qs, fs, Ts) {
      const ws = [];
      try {
        const Ds = QK(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
          return function(ws) {
            for (var Ds = arguments.length, Ks = new Array(Ds > 1 ? Ds - 1 : 0), ls = 1; ls < Ds; ls++) Ks[ls - 1] = arguments[ls];
            if (!aK(this, Qs, fs, !0)) {
              const ss = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(ws);
              if ("__context" in this || (this.__context = ss), Ts && ["webgl", "webgl2"].includes(ss))
                if (Ks[0] && "object" === typeof Ks[0]) {
                  const ss = Ks[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Ks.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ss.apply(this, [ws, ...Ks])
          }
        }));
        ws.push(Ds)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        ws.forEach((ss => ss()))
      }
    }

    function Nl(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = [],
        ls = Object.getOwnPropertyNames(ss);
      for (const Fs of ls)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Fs)) try {
          if ("function" !== typeof ss[Fs]) continue;
          const ls = QK(ss, Fs, (function(ss) {
            return function() {
              for (var Ks = arguments.length, ls = new Array(Ks), vs = 0; vs < Ks; vs++) ls[vs] = arguments[vs];
              const Us = ss.apply(this, ls);
              if (Al(Us, Ds, this), "tagName" in this.canvas && !aK(this.canvas, Ts, ws, !0)) {
                const ss = yl(ls, Ds, this),
                  Ts = {
                    type: Qs,
                    property: Fs,
                    args: ss
                  };
                fs(this.canvas, Ts)
              }
              return Us
            }
          }));
          Ks.push(ls)
        } catch {
          const Ts = lK(ss, Fs, {
            set(ss) {
              fs(this.canvas, {
                type: Qs,
                property: Fs,
                args: [ss],
                setter: !0
              })
            }
          });
          Ks.push(Ts)
        }
      return Ks
    }
    const cl = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Gl = "undefined" !== typeof self && self.Blob && new Blob([cl], {
        type: "text/javascript;charset=utf-8"
      });

    function jl(ss) {
      let Qs;
      try {
        if (Qs = Gl && (self.URL || self.webkitURL).createObjectURL(Gl), !Qs) throw "";
        const fs = new Worker(Qs, {
          name: null == ss ? void 0 : ss.name
        });
        return fs.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Qs)
        })), fs
      } catch (fs) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cl), {
          name: null == ss ? void 0 : ss.name
        })
      } finally {
        Qs && (self.URL || self.webkitURL).revokeObjectURL(Qs)
      }
    }
    class Cl {
      constructor(ss) {
        Ds(this, "pendingCanvasMutations", new Map), Ds(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Ds(this, "mirror"), Ds(this, "mutationCb"), Ds(this, "resetObservers"), Ds(this, "frozen", !1), Ds(this, "locked", !1), Ds(this, "processMutation", ((ss, Qs) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(Qs)
        }));
        const {
          sampling: Qs = "all",
          win: fs,
          blockClass: Ts,
          blockSelector: ws,
          recordCanvas: Ks,
          dataURLOptions: ls
        } = ss;
        this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Ks && "all" === Qs && this.initCanvasMutationObserver(fs, Ts, ws), Ks && "number" === typeof Qs && this.initCanvasFPSObserver(Qs, fs, Ts, ws, {
          dataURLOptions: ls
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
      initCanvasFPSObserver(ss, Qs, fs, Ts, ws) {
        const Ds = nl(Qs, fs, Ts, !0),
          Ks = new Map,
          ls = new jl;
        ls.onmessage = ss => {
          const {
            id: Qs
          } = ss.data;
          if (Ks.set(Qs, !1), !("base64" in ss.data)) return;
          const {
            base64: fs,
            type: Ts,
            width: ws,
            height: Ds
          } = ss.data;
          this.mutationCb({
            id: Qs,
            type: xK["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, ws, Ds]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: fs
                  }],
                  type: Ts
                }]
              }, 0, 0]
            }]
          })
        };
        const Fs = 1e3 / ss;
        let vs, Us = 0;
        const Hs = ss => {
          Us && ss - Us < Fs || (Us = ss, (() => {
            const ss = [];
            return Qs.document.querySelectorAll("canvas").forEach((Qs => {
              aK(Qs, fs, Ts, !0) || ss.push(Qs)
            })), ss
          })().forEach((async ss => {
            var Qs;
            const fs = this.mirror.getId(ss);
            if (Ks.get(fs)) return;
            if (0 === ss.width || 0 === ss.height) return;
            if (Ks.set(fs, !0), ["webgl", "webgl2"].includes(ss.__context)) {
              const fs = ss.getContext(ss.__context);
              !1 === (null == (Qs = null == fs ? void 0 : fs.getContextAttributes()) ? void 0 : Qs.preserveDrawingBuffer) && fs.clear(fs.COLOR_BUFFER_BIT)
            }
            const Ts = await createImageBitmap(ss);
            ls.postMessage({
              id: fs,
              bitmap: Ts,
              width: ss.width,
              height: ss.height,
              dataURLOptions: ws.dataURLOptions
            }, [Ts])
          }))), vs = requestAnimationFrame(Hs)
        };
        vs = requestAnimationFrame(Hs), this.resetObservers = () => {
          Ds(), cancelAnimationFrame(vs)
        }
      }
      initCanvasMutationObserver(ss, Qs, fs) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Ts = nl(ss, Qs, fs, !1),
          ws = function(ss, Qs, fs, Ts) {
            const ws = [],
              Ds = Object.getOwnPropertyNames(Qs.CanvasRenderingContext2D.prototype);
            for (const Ks of Ds) try {
              if ("function" !== typeof Qs.CanvasRenderingContext2D.prototype[Ks]) continue;
              const Ds = QK(Qs.CanvasRenderingContext2D.prototype, Ks, (function(ws) {
                return function() {
                  for (var Ds = arguments.length, ls = new Array(Ds), Fs = 0; Fs < Ds; Fs++) ls[Fs] = arguments[Fs];
                  return aK(this.canvas, fs, Ts, !0) || setTimeout((() => {
                    const fs = yl(ls, Qs, this);
                    ss(this.canvas, {
                      type: xK["2D"],
                      property: Ks,
                      args: fs
                    })
                  }), 0), ws.apply(this, ls)
                }
              }));
              ws.push(Ds)
            } catch {
              const fs = lK(Qs.CanvasRenderingContext2D.prototype, Ks, {
                set(Qs) {
                  ss(this.canvas, {
                    type: xK["2D"],
                    property: Ks,
                    args: [Qs],
                    setter: !0
                  })
                }
              });
              ws.push(fs)
            }
            return () => {
              ws.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, Qs, fs),
          Ds = function(ss, Qs, fs, Ts) {
            const ws = [];
            return "undefined" !== typeof Qs.WebGLRenderingContext && ws.push(...Nl(Qs.WebGLRenderingContext.prototype, xK.WebGL, ss, fs, Ts, Qs)), "undefined" !== typeof Qs.WebGL2RenderingContext && ws.push(...Nl(Qs.WebGL2RenderingContext.prototype, xK.WebGL2, ss, fs, Ts, Qs)), () => {
              ws.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, Qs, fs);
        this.resetObservers = () => {
          Ts(), ws(), Ds()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ss = Qs => {
          this.rafStamps.latestId = Qs, requestAnimationFrame(ss)
        };
        requestAnimationFrame(ss)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ss, Qs) => {
          const fs = this.mirror.getId(Qs);
          this.flushPendingCanvasMutationFor(Qs, fs)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ss, Qs) {
        if (this.frozen || this.locked) return;
        const fs = this.pendingCanvasMutations.get(ss);
        if (!fs || -1 === Qs) return;
        const Ts = fs.map((ss => {
            const {
              type: Qs,
              ...fs
            } = ss;
            return fs
          })),
          {
            type: ws
          } = fs[0];
        this.mutationCb({
          id: Qs,
          type: ws,
          commands: Ts
        }), this.pendingCanvasMutations.delete(ss)
      }
    }
    class kl {
      constructor(ss) {
        Ds(this, "trackedLinkElements", new WeakSet), Ds(this, "mutationCb"), Ds(this, "adoptedStyleSheetCb"), Ds(this, "styleMirror", new ZK), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb
      }
      attachLinkElement(ss, Qs) {
        "_cssText" in Qs.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Qs.id,
            attributes: Qs.attributes
          }]
        }), this.trackLinkElement(ss)
      }
      trackLinkElement(ss) {
        this.trackedLinkElements.has(ss) || (this.trackedLinkElements.add(ss), this.trackStylesheetInLinkElement(ss))
      }
      adoptStyleSheets(ss, Qs) {
        if (0 === ss.length) return;
        const fs = {
            id: Qs,
            styleIds: []
          },
          Ts = [];
        for (const ws of ss) {
          let ss;
          this.styleMirror.has(ws) ? ss = this.styleMirror.getId(ws) : (ss = this.styleMirror.add(ws), Ts.push({
            styleId: ss,
            rules: Array.from(ws.rules || CSSRule, ((ss, Qs) => ({
              rule: ks(ss, ws.href),
              index: Qs
            })))
          })), fs.styleIds.push(ss)
        }
        Ts.length > 0 && (fs.styles = Ts), this.adoptedStyleSheetCb(fs)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ss) {}
    }
    class hl {
      constructor() {
        Ds(this, "nodeMap", new WeakMap), Ds(this, "active", !1)
      }
      inOtherBuffer(ss, Qs) {
        const fs = this.nodeMap.get(ss);
        return fs && Array.from(fs).some((ss => ss !== Qs))
      }
      add(ss, Qs) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(Qs))
      }
      destroy() {}
    }
    let Zl, Ll, dl, tl = !1;
    try {
      if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
        const ss = document.createElement("iframe");
        document.body.appendChild(ss), Array.from = (null == (Ts = ss.contentWindow) ? void 0 : Ts.Array.from) || Array.from, document.body.removeChild(ss)
      }
    } catch (MF) {
      console.debug("Unable to override Array.from", MF)
    }
    const Jl = Zs();

    function rl() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Qs,
        checkoutEveryNms: fs,
        checkoutEveryNth: Ts,
        blockClass: ws = "rr-block",
        blockSelector: Ds = null,
        ignoreClass: Ks = "rr-ignore",
        ignoreSelector: ls = null,
        maskTextClass: Fs = "rr-mask",
        maskTextSelector: vs = null,
        inlineStylesheet: Us = !0,
        maskAllInputs: Hs,
        maskInputOptions: as,
        slimDOMOptions: Bs,
        maskInputFn: Os,
        maskTextFn: As,
        hooks: Ms,
        packFn: ys,
        sampling: es = {},
        dataURLOptions: ns = {},
        mousemoveWait: Ns,
        recordDOM: cs = !0,
        recordCanvas: Gs = !1,
        recordCrossOriginIframes: Cs = !1,
        recordAfter: ks = ("DOMContentLoaded" === ss.recordAfter ? ss.recordAfter : "load"),
        userTriggeredOnInput: Zs = !1,
        collectFonts: Ls = !1,
        inlineImages: ds = !1,
        plugins: ts,
        keepIframeSrcFn: rs = () => !1,
        ignoreCSSAttributes: us = new Set([]),
        errorHandler: Is
      } = ss;
      bK = Is;
      const ps = !Cs || window.parent === window;
      let xs = !1;
      if (!ps) try {
        window.parent.document && (xs = !1)
      } catch (Ps) {
        xs = !0
      }
      if (ps && !Qs) throw new Error("emit function is required");
      if (!ps && !xs) return () => {};
      void 0 !== Ns && void 0 === es.mousemove && (es.mousemove = Ns), Jl.reset();
      const qs = !0 === Hs ? {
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
        } : void 0 !== as ? as : {
          password: !0
        },
        ms = vQ(Bs);
      let is;
      yK();
      let Vs = 0;
      const Es = ss => {
        for (const Qs of ts || []) Qs.eventProcessor && (ss = Qs.eventProcessor(ss));
        return ys && !xs && (ss = ys(ss)), ss
      };
      Zl = (ss, ws) => {
        var Ds;
        const Ks = ss;
        if (Ks.timestamp = sK(), !(null == (Ds = XK[0]) ? void 0 : Ds.isFrozen()) || Ks.type === rK.FullSnapshot || Ks.type === rK.IncrementalSnapshot && Ks.data.source === uK.Mutation || XK.forEach((ss => ss.unfreeze())), ps) null == Qs || Qs(Es(Ks), ws);
        else if (xs) {
          const ss = {
            type: "rrweb",
            event: Es(Ks),
            origin: window.location.origin,
            isCheckout: ws
          };
          window.parent.postMessage(ss, "*")
        }
        if (Ks.type === rK.FullSnapshot) is = Ks, Vs = 0;
        else if (Ks.type === rK.IncrementalSnapshot) {
          if (Ks.data.source === uK.Mutation && Ks.data.isAttachIframe) return;
          Vs++;
          const ss = Ts && Vs >= Ts,
            Qs = fs && Ks.timestamp - is.timestamp > fs;
          (ss || Qs) && Ll(!0)
        }
      };
      const zs = ss => {
          Zl({
            type: rK.IncrementalSnapshot,
            data: {
              source: uK.Mutation,
              ...ss
            }
          })
        },
        Ys = ss => Zl({
          type: rK.IncrementalSnapshot,
          data: {
            source: uK.Scroll,
            ...ss
          }
        }),
        gs = ss => Zl({
          type: rK.IncrementalSnapshot,
          data: {
            source: uK.CanvasMutation,
            ...ss
          }
        }),
        bs = new kl({
          mutationCb: zs,
          adoptedStyleSheetCb: ss => Zl({
            type: rK.IncrementalSnapshot,
            data: {
              source: uK.AdoptedStyleSheet,
              ...ss
            }
          })
        }),
        Ws = new vl({
          mirror: Jl,
          mutationCb: zs,
          stylesheetManager: bs,
          recordCrossOriginIframes: Cs,
          wrappedEmit: Zl
        });
      for (const hs of ts || []) hs.getMirror && hs.getMirror({
        nodeMirror: Jl,
        crossOriginIframeMirror: Ws.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ws.crossOriginIframeStyleMirror
      });
      const Xs = new hl;
      dl = new Cl({
        recordCanvas: Gs,
        mutationCb: gs,
        win: window,
        blockClass: ws,
        blockSelector: Ds,
        mirror: Jl,
        sampling: es.canvas,
        dataURLOptions: ns
      });
      const Rs = new Ul({
        mutationCb: zs,
        scrollCb: Ys,
        bypassOptions: {
          blockClass: ws,
          blockSelector: Ds,
          maskTextClass: Fs,
          maskTextSelector: vs,
          inlineStylesheet: Us,
          maskInputOptions: qs,
          dataURLOptions: ns,
          maskTextFn: As,
          maskInputFn: Os,
          recordCanvas: Gs,
          inlineImages: ds,
          sampling: es,
          slimDOMOptions: ms,
          iframeManager: Ws,
          stylesheetManager: bs,
          canvasManager: dl,
          keepIframeSrcFn: rs,
          processedNodeManager: Xs
        },
        mirror: Jl
      });
      Ll = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!cs) return;
        Zl({
          type: rK.Meta,
          data: {
            href: window.location.href,
            width: UK(),
            height: vK()
          }
        }, ss), bs.reset(), Rs.init(), XK.forEach((ss => ss.lock()));
        const Qs = function(ss, Qs) {
          const {
            mirror: fs = new hs,
            blockClass: Ts = "rr-block",
            blockSelector: ws = null,
            maskTextClass: Ds = "rr-mask",
            maskTextSelector: Ks = null,
            inlineStylesheet: ls = !0,
            inlineImages: Fs = !1,
            recordCanvas: vs = !1,
            maskAllInputs: Us = !1,
            maskTextFn: Hs,
            maskInputFn: as,
            slimDOM: Bs = !1,
            dataURLOptions: Os,
            preserveWhiteSpace: As,
            onSerialize: Ms,
            onIframeLoad: ys,
            iframeLoadTimeout: es,
            onStylesheetLoad: ns,
            stylesheetLoadTimeout: Ns,
            keepIframeSrcFn: cs = () => !1
          } = Qs;
          return UQ(ss, {
            doc: ss,
            mirror: fs,
            blockClass: Ts,
            blockSelector: ws,
            maskTextClass: Ds,
            maskTextSelector: Ks,
            skipChild: !1,
            inlineStylesheet: ls,
            maskInputOptions: !0 === Us ? {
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
            } : !1 === Us ? {
              password: !0
            } : Us,
            maskTextFn: Hs,
            maskInputFn: as,
            slimDOMOptions: vQ(Bs),
            dataURLOptions: Os,
            inlineImages: Fs,
            recordCanvas: vs,
            preserveWhiteSpace: As,
            onSerialize: Ms,
            onIframeLoad: ys,
            iframeLoadTimeout: es,
            onStylesheetLoad: ns,
            stylesheetLoadTimeout: Ns,
            keepIframeSrcFn: cs,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Jl,
          blockClass: ws,
          blockSelector: Ds,
          maskTextClass: Fs,
          maskTextSelector: vs,
          inlineStylesheet: Us,
          maskAllInputs: qs,
          maskTextFn: As,
          maskInputFn: Os,
          slimDOM: ms,
          dataURLOptions: ns,
          recordCanvas: Gs,
          inlineImages: ds,
          onSerialize: ss => {
            NK(ss, Jl) && Ws.addIframe(ss), cK(ss, Jl) && bs.trackLinkElement(ss), jK(ss) && Rs.addShadowRoot(fK.shadowRoot(ss), document)
          },
          onIframeLoad: (ss, Qs) => {
            Ws.attachIframe(ss, Qs), Rs.observeAttachShadow(ss)
          },
          onStylesheetLoad: (ss, Qs) => {
            bs.attachLinkElement(ss, Qs)
          },
          keepIframeSrcFn: rs
        });
        if (!Qs) return console.warn("Failed to snapshot the document");
        Zl({
          type: rK.FullSnapshot,
          data: {
            node: Qs,
            initialOffset: FK(window)
          }
        }, ss), XK.forEach((ss => ss.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && bs.adoptStyleSheets(document.adoptedStyleSheets, Jl.getId(document))
      };
      try {
        const ss = [],
          Qs = ss => {
            var Qs;
            return WK(Dl)({
              mutationCb: zs,
              mousemoveCb: (ss, Qs) => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: Qs,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.MouseInteraction,
                  ...ss
                }
              }),
              scrollCb: Ys,
              viewportResizeCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.ViewportResize,
                  ...ss
                }
              }),
              inputCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.Input,
                  ...ss
                }
              }),
              mediaInteractionCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.MediaInteraction,
                  ...ss
                }
              }),
              styleSheetRuleCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.StyleSheetRule,
                  ...ss
                }
              }),
              styleDeclarationCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.StyleDeclaration,
                  ...ss
                }
              }),
              canvasMutationCb: gs,
              fontCb: ss => Zl({
                type: rK.IncrementalSnapshot,
                data: {
                  source: uK.Font,
                  ...ss
                }
              }),
              selectionCb: ss => {
                Zl({
                  type: rK.IncrementalSnapshot,
                  data: {
                    source: uK.Selection,
                    ...ss
                  }
                })
              },
              customElementCb: ss => {
                Zl({
                  type: rK.IncrementalSnapshot,
                  data: {
                    source: uK.CustomElement,
                    ...ss
                  }
                })
              },
              blockClass: ws,
              ignoreClass: Ks,
              ignoreSelector: ls,
              maskTextClass: Fs,
              maskTextSelector: vs,
              maskInputOptions: qs,
              inlineStylesheet: Us,
              sampling: es,
              recordDOM: cs,
              recordCanvas: Gs,
              inlineImages: ds,
              userTriggeredOnInput: Zs,
              collectFonts: Ls,
              doc: ss,
              maskInputFn: Os,
              maskTextFn: As,
              keepIframeSrcFn: rs,
              blockSelector: Ds,
              slimDOMOptions: ms,
              dataURLOptions: ns,
              mirror: Jl,
              iframeManager: Ws,
              stylesheetManager: bs,
              shadowDomManager: Rs,
              processedNodeManager: Xs,
              canvasManager: dl,
              ignoreCSSAttributes: us,
              plugins: (null == (Qs = null == ts ? void 0 : ts.filter((ss => ss.observer))) ? void 0 : Qs.map((ss => ({
                observer: ss.observer,
                options: ss.options,
                callback: Qs => Zl({
                  type: rK.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: Qs
                  }
                })
              })))) || []
            }, Ms)
          };
        Ws.addLoadListener((fs => {
          try {
            ss.push(Qs(fs.contentDocument))
          } catch (Ts) {
            console.warn(Ts)
          }
        }));
        const fs = () => {
          Ll(), ss.push(Qs(document)), tl = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? fs() : (ss.push(TK("DOMContentLoaded", (() => {
          Zl({
            type: rK.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === ks && fs()
        }))), ss.push(TK("load", (() => {
          Zl({
            type: rK.Load,
            data: {}
          }), "load" === ks && fs()
        }), window))), () => {
          ss.forEach((ss => {
            try {
              ss()
            } catch (Qs) {
              String(Qs).toLowerCase().includes("cross-origin") || console.warn(Qs)
            }
          })), Xs.destroy(), tl = !1, bK = void 0
        }
      } catch (os) {
        console.warn(os)
      }
    }

    function ul() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Qs.documentElement.style && !0 !== ss.__forceSmoothScrollPolyfill__) return;
      const fs = ss.HTMLElement || ss.Element,
        Ts = {
          scroll: ss.scroll || ss.scrollTo,
          scrollBy: ss.scrollBy,
          elementScroll: fs.prototype.scroll || ls,
          scrollIntoView: fs.prototype.scrollIntoView
        },
        ws = ss.performance && ss.performance.now ? ss.performance.now.bind(ss.performance) : Date.now;
      const Ds = (Ks = ss.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Ks) ? 1 : 0);
      var Ks;

      function ls(ss, Qs) {
        this.scrollLeft = ss, this.scrollTop = Qs
      }

      function Fs(ss) {
        if (null === ss || "object" !== typeof ss || void 0 === ss.behavior || "auto" === ss.behavior || "instant" === ss.behavior) return !0;
        if ("object" === typeof ss && "smooth" === ss.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ss.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function vs(ss, Qs) {
        return "Y" === Qs ? ss.clientHeight + Ds < ss.scrollHeight : "X" === Qs ? ss.clientWidth + Ds < ss.scrollWidth : void 0
      }

      function Us(Qs, fs) {
        const Ts = ss.getComputedStyle(Qs, null)["overflow" + fs];
        return "auto" === Ts || "scroll" === Ts
      }

      function Hs(ss) {
        const Qs = vs(ss, "Y") && Us(ss, "Y"),
          fs = vs(ss, "X") && Us(ss, "X");
        return Qs || fs
      }

      function as(Qs) {
        let fs, Ts, Ds, Ks = (ws() - Qs.startTime) / 468;
        var ls;
        Ks = Ks > 1 ? 1 : Ks, ls = Ks, fs = .5 * (1 - Math.cos(Math.PI * ls)), Ts = Qs.startX + (Qs.x - Qs.startX) * fs, Ds = Qs.startY + (Qs.y - Qs.startY) * fs, Qs.method.call(Qs.scrollable, Ts, Ds), Ts === Qs.x && Ds === Qs.y || ss.requestAnimationFrame(as.bind(ss, Qs))
      }

      function Bs(fs, Ds, Ks) {
        let Fs, vs, Us, Hs;
        const Bs = ws();
        fs === Qs.body ? (Fs = ss, vs = ss.scrollX || ss.pageXOffset, Us = ss.scrollY || ss.pageYOffset, Hs = Ts.scroll) : (Fs = fs, vs = fs.scrollLeft, Us = fs.scrollTop, Hs = ls), as({
          scrollable: Fs,
          method: Hs,
          startTime: Bs,
          startX: vs,
          startY: Us,
          x: Ds,
          y: Ks
        })
      }
      ss.scroll = ss.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Fs(arguments[0]) ? Bs.call(ss, Qs.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ss.scrollY || ss.pageYOffset) : Ts.scroll.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ss.scrollY || ss.pageYOffset))
      }, ss.scrollBy = function() {
        void 0 !== arguments[0] && (Fs(arguments[0]) ? Ts.scrollBy.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Bs.call(ss, Qs.body, ~~arguments[0].left + (ss.scrollX || ss.pageXOffset), ~~arguments[0].top + (ss.scrollY || ss.pageYOffset)))
      }, fs.prototype.scroll = fs.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Fs(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Ts.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ss = arguments[0].left,
          Qs = arguments[0].top;
        Bs.call(this, this, "undefined" === typeof ss ? this.scrollLeft : ~~ss, "undefined" === typeof Qs ? this.scrollTop : ~~Qs)
      }, fs.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Fs(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Ts.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, fs.prototype.scrollIntoView = function() {
        if (!0 === Fs(arguments[0])) return void Ts.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const fs = function(ss) {
            for (; ss !== Qs.body && !1 === Hs(ss);) ss = ss.parentNode || ss.host;
            return ss
          }(this),
          ws = fs.getBoundingClientRect(),
          Ds = this.getBoundingClientRect();
        fs !== Qs.body ? (Bs.call(this, fs, fs.scrollLeft + Ds.left - ws.left, fs.scrollTop + Ds.top - ws.top), "fixed" !== ss.getComputedStyle(fs).position && ss.scrollBy({
          left: ws.left,
          top: ws.top,
          behavior: "smooth"
        })) : ss.scrollBy({
          left: Ds.left,
          top: Ds.top,
          behavior: "smooth"
        })
      }
    }
    rl.addCustomEvent = (ss, Qs) => {
      if (!tl) throw new Error("please add custom event after start recording");
      Zl({
        type: rK.Custom,
        data: {
          tag: ss,
          payload: Qs
        }
      })
    }, rl.freezePage = () => {
      XK.forEach((ss => ss.freeze()))
    }, rl.takeFullSnapshot = ss => {
      if (!tl) throw new Error("please take full snapshot after start recording");
      Ll(ss)
    }, rl.mirror = Jl;
    class Il {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Qs = arguments.length > 1 ? arguments[1] : void 0;
        Ds(this, "timeOffset", 0), Ds(this, "speed"), Ds(this, "actions"), Ds(this, "raf", null), Ds(this, "lastTimestamp"), this.actions = ss, this.speed = Qs.speed
      }
      addAction(ss) {
        const Qs = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ss.delay) this.actions.push(ss);
        else {
          const Qs = this.findActionIndex(ss);
          this.actions.splice(Qs, 0, ss)
        }
        Qs && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ss = performance.now();
        for (this.timeOffset += (ss - this.lastTimestamp) * this.speed, this.lastTimestamp = ss; this.actions.length;) {
          const ss = this.actions[0];
          if (!(this.timeOffset >= ss.delay)) break;
          this.actions.shift(), ss.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ss) {
        this.speed = ss
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ss) {
        let Qs = 0,
          fs = this.actions.length - 1;
        for (; Qs <= fs;) {
          const Ts = Math.floor((Qs + fs) / 2);
          if (this.actions[Ts].delay < ss.delay) Qs = Ts + 1;
          else {
            if (!(this.actions[Ts].delay > ss.delay)) return Ts + 1;
            fs = Ts - 1
          }
        }
        return Qs
      }
    }

    function pl(ss, Qs) {
      if (ss.type === rK.IncrementalSnapshot && ss.data.source === uK.MouseMove && ss.data.positions && ss.data.positions.length) {
        const fs = ss.data.positions[0].timeOffset,
          Ts = ss.timestamp + fs;
        return ss.delay = Ts - Qs, Ts - Qs
      }
      return ss.delay = ss.timestamp - Qs, ss.delay
    }

    function xl(ss, Qs) {
      var fs = "function" == typeof Symbol && ss[Symbol.iterator];
      if (!fs) return ss;
      var Ts, ws, Ds = fs.call(ss),
        Ks = [];
      try {
        for (;
          (void 0 === Qs || Qs-- > 0) && !(Ts = Ds.next()).done;) Ks.push(Ts.value)
      } catch (ls) {
        ws = {
          error: ls
        }
      } finally {
        try {
          Ts && !Ts.done && (fs = Ds.return) && fs.call(Ds)
        } finally {
          if (ws) throw ws.error
        }
      }
      return Ks
    }
    var ql, ml;
    (ml = ql || (ql = {}))[ml.NotStarted = 0] = "NotStarted", ml[ml.Running = 1] = "Running", ml[ml.Stopped = 2] = "Stopped";
    var il = {
      type: "xstate.init"
    };

    function Vl(ss) {
      return void 0 === ss ? [] : [].concat(ss)
    }

    function El(ss) {
      return {
        type: "xstate.assign",
        assignment: ss
      }
    }

    function zl(ss, Qs) {
      return "string" == typeof(ss = "string" == typeof ss && Qs && Qs[ss] ? Qs[ss] : ss) ? {
        type: ss
      } : "function" == typeof ss ? {
        type: ss.name,
        exec: ss
      } : ss
    }

    function Yl(ss) {
      return function(Qs) {
        return ss === Qs
      }
    }

    function gl(ss) {
      return "string" == typeof ss ? {
        type: ss
      } : ss
    }

    function bl(ss, Qs) {
      return {
        value: ss,
        context: Qs,
        actions: [],
        changed: !1,
        matches: Yl(ss)
      }
    }

    function Wl(ss, Qs, fs) {
      var Ts = Qs,
        ws = !1;
      return [ss.filter((function(ss) {
        if ("xstate.assign" === ss.type) {
          ws = !0;
          var Qs = Object.assign({}, Ts);
          return "function" == typeof ss.assignment ? Qs = ss.assignment(Ts, fs) : Object.keys(ss.assignment).forEach((function(ws) {
            Qs[ws] = "function" == typeof ss.assignment[ws] ? ss.assignment[ws](Ts, fs) : ss.assignment[ws]
          })), Ts = Qs, !1
        }
        return !0
      })), Ts, ws]
    }

    function Xl(ss, Qs) {
      void 0 === Qs && (Qs = {});
      var fs = xl(Wl(Vl(ss.states[ss.initial].entry).map((function(ss) {
          return zl(ss, Qs.actions)
        })), ss.context, il), 2),
        Ts = fs[0],
        ws = fs[1],
        Ds = {
          config: ss,
          _options: Qs,
          initialState: {
            value: ss.initial,
            actions: Ts,
            context: ws,
            matches: Yl(ss.initial)
          },
          transition: function(Qs, fs) {
            var Ts, ws, Ks = "string" == typeof Qs ? {
                value: Qs,
                context: ss.context
              } : Qs,
              ls = Ks.value,
              Fs = Ks.context,
              vs = gl(fs),
              Us = ss.states[ls];
            if (Us.on) {
              var Hs = Vl(Us.on[vs.type]);
              try {
                for (var as = function(ss) {
                    var Qs = "function" == typeof Symbol && Symbol.iterator,
                      fs = Qs && ss[Qs],
                      Ts = 0;
                    if (fs) return fs.call(ss);
                    if (ss && "number" == typeof ss.length) return {
                      next: function() {
                        return ss && Ts >= ss.length && (ss = void 0), {
                          value: ss && ss[Ts++],
                          done: !ss
                        }
                      }
                    };
                    throw new TypeError(Qs ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Hs), Bs = as.next(); !Bs.done; Bs = as.next()) {
                  var Os = Bs.value;
                  if (void 0 === Os) return bl(ls, Fs);
                  var As = "string" == typeof Os ? {
                      target: Os
                    } : Os,
                    Ms = As.target,
                    ys = As.actions,
                    es = void 0 === ys ? [] : ys,
                    ns = As.cond,
                    Ns = void 0 === ns ? function() {
                      return !0
                    } : ns,
                    cs = void 0 === Ms,
                    Gs = null != Ms ? Ms : ls,
                    Cs = ss.states[Gs];
                  if (Ns(Fs, vs)) {
                    var ks = xl(Wl((cs ? Vl(es) : [].concat(Us.exit, es, Cs.entry).filter((function(ss) {
                        return ss
                      }))).map((function(ss) {
                        return zl(ss, Ds._options.actions)
                      })), Fs, vs), 3),
                      hs = ks[0],
                      Zs = ks[1],
                      Ls = ks[2],
                      ds = null != Ms ? Ms : ls;
                    return {
                      value: ds,
                      context: Zs,
                      actions: hs,
                      changed: Ms !== ls || hs.length > 0 || Ls,
                      matches: Yl(ds)
                    }
                  }
                }
              } catch (ml) {
                Ts = {
                  error: ml
                }
              } finally {
                try {
                  Bs && !Bs.done && (ws = as.return) && ws.call(as)
                } finally {
                  if (Ts) throw Ts.error
                }
              }
            }
            return bl(ls, Fs)
          }
        };
      return Ds
    }
    var Rl = function(ss, Qs) {
      return ss.actions.forEach((function(fs) {
        var Ts = fs.exec;
        return Ts && Ts(ss.context, Qs)
      }))
    };

    function Pl(ss) {
      var Qs = ss.initialState,
        fs = ql.NotStarted,
        Ts = new Set,
        ws = {
          _machine: ss,
          send: function(ws) {
            fs === ql.Running && (Qs = ss.transition(Qs, ws), Rl(Qs, gl(ws)), Ts.forEach((function(ss) {
              return ss(Qs)
            })))
          },
          subscribe: function(ss) {
            return Ts.add(ss), ss(Qs), {
              unsubscribe: function() {
                return Ts.delete(ss)
              }
            }
          },
          start: function(Ts) {
            if (Ts) {
              var Ds = "object" == typeof Ts ? Ts : {
                context: ss.config.context,
                value: Ts
              };
              Qs = {
                value: Ds.value,
                actions: [],
                context: Ds.context,
                matches: Yl(Ds.value)
              }
            }
            return fs = ql.Running, Rl(Qs, il), ws
          },
          stop: function() {
            return fs = ql.Stopped, Ts.clear(), ws
          },
          get state() {
            return Qs
          },
          get status() {
            return fs
          }
        };
      return ws
    }

    function ol(ss, Qs) {
      let {
        getCastFn: fs,
        applyEventsSynchronously: Ts,
        emitter: ws
      } = Qs;
      return Pl(Xl({
        id: "player",
        context: ss,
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
          castEvent: El({
            lastPlayedEvent: (ss, Qs) => "CAST_EVENT" === Qs.type ? Qs.payload.event : ss.lastPlayedEvent
          }),
          recordTimeOffset: El(((ss, Qs) => {
            let fs = ss.timeOffset;
            return "payload" in Qs && "timeOffset" in Qs.payload && (fs = Qs.payload.timeOffset), {
              ...ss,
              timeOffset: fs,
              baselineTime: ss.events[0].timestamp + fs
            }
          })),
          play(ss) {
            var Qs;
            const {
              timer: Ds,
              events: Ks,
              baselineTime: ls,
              lastPlayedEvent: Fs
            } = ss;
            Ds.clear();
            for (const fs of Ks) pl(fs, ls);
            const vs = function(ss, Qs) {
              for (let fs = ss.length - 1; fs >= 0; fs--) {
                const Ts = ss[fs];
                if (Ts.type === rK.Meta && Ts.timestamp <= Qs) return ss.slice(fs)
              }
              return ss
            }(Ks, ls);
            let Us = null == Fs ? void 0 : Fs.timestamp;
            (null == Fs ? void 0 : Fs.type) === rK.IncrementalSnapshot && Fs.data.source === uK.MouseMove && (Us = Fs.timestamp + (null == (Qs = Fs.data.positions[0]) ? void 0 : Qs.timeOffset)), ls < (Us || 0) && ws.emit(mK.PlayBack);
            const Hs = new Array;
            for (const Ts of vs)
              if (!(Us && Us < ls && (Ts.timestamp <= Us || Ts === Fs)))
                if (Ts.timestamp < ls) Hs.push(Ts);
                else {
                  const ss = fs(Ts, !1);
                  Ds.addAction({
                    doAction: () => {
                      ss()
                    },
                    delay: Ts.delay
                  })
                } Ts(Hs), ws.emit(mK.Flush), Ds.start()
          },
          pause(ss) {
            ss.timer.clear()
          },
          resetLastPlayedEvent: El((ss => ({
            ...ss,
            lastPlayedEvent: null
          }))),
          startLive: El({
            baselineTime: (ss, Qs) => (ss.timer.start(), "TO_LIVE" === Qs.type && Qs.payload.baselineTime ? Qs.payload.baselineTime : Date.now())
          }),
          addEvent: El(((ss, Qs) => {
            const {
              baselineTime: Ts,
              timer: ws,
              events: Ds
            } = ss;
            if ("ADD_EVENT" === Qs.type) {
              const {
                event: ss
              } = Qs.payload;
              pl(ss, Ts);
              let Ks = Ds.length - 1;
              if (!Ds[Ks] || Ds[Ks].timestamp <= ss.timestamp) Ds.push(ss);
              else {
                let Qs = -1,
                  fs = 0;
                for (; fs <= Ks;) {
                  const Qs = Math.floor((fs + Ks) / 2);
                  Ds[Qs].timestamp <= ss.timestamp ? fs = Qs + 1 : Ks = Qs - 1
                } - 1 === Qs && (Qs = fs), Ds.splice(Qs, 0, ss)
              }
              const ls = ss.timestamp < Ts,
                Fs = fs(ss, ls);
              ls ? Fs() : ws.isActive() && ws.addAction({
                doAction: () => {
                  Fs()
                },
                delay: ss.delay
              })
            }
            return {
              ...ss,
              events: Ds
            }
          }))
        }
      }))
    }
    const Sl = new Map;

    function sF(ss, Qs) {
      let fs = Sl.get(ss);
      return fs || (fs = new Map, Sl.set(ss, fs)), fs.has(Qs) || fs.set(Qs, []), fs.get(Qs)
    }

    function QF(ss, Qs, fs) {
      return async Ts => {
        if (Ts && "object" === typeof Ts && "rr_type" in Ts) {
          if (fs && (fs.isUnchanged = !1), "ImageBitmap" === Ts.rr_type && "args" in Ts) {
            const ws = await QF(ss, Qs, fs)(Ts.args);
            return await createImageBitmap.apply(null, ws)
          }
          if ("index" in Ts) {
            if (fs || null === Qs) return Ts;
            const {
              rr_type: ss,
              index: ws
            } = Ts;
            return sF(Qs, ss)[ws]
          }
          if ("args" in Ts) {
            const {
              rr_type: ws,
              args: Ds
            } = Ts;
            return new(0, window[ws])(...await Promise.all(Ds.map(QF(ss, Qs, fs))))
          }
          if ("base64" in Ts) return function(ss) {
            var Qs, fs, Ts, ws, Ds, Ks = .75 * ss.length,
              ls = ss.length,
              Fs = 0;
            "=" === ss[ss.length - 1] && (Ks--, "=" === ss[ss.length - 2] && Ks--);
            var vs = new ArrayBuffer(Ks),
              Us = new Uint8Array(vs);
            for (Qs = 0; Qs < ls; Qs += 4) fs = al[ss.charCodeAt(Qs)], Ts = al[ss.charCodeAt(Qs + 1)], ws = al[ss.charCodeAt(Qs + 2)], Ds = al[ss.charCodeAt(Qs + 3)], Us[Fs++] = fs << 2 | Ts >> 4, Us[Fs++] = (15 & Ts) << 4 | ws >> 2, Us[Fs++] = (3 & ws) << 6 | 63 & Ds;
            return vs
          }(Ts.base64);
          if ("src" in Ts) {
            const Qs = ss.get(Ts.src);
            if (Qs) return Qs;
            {
              const Qs = new Image;
              return Qs.src = Ts.src, ss.set(Ts.src, Qs), Qs
            }
          }
          if ("data" in Ts && "Blob" === Ts.rr_type) {
            const ws = await Promise.all(Ts.data.map(QF(ss, Qs, fs)));
            return new Blob(ws, {
              type: Ts.type
            })
          }
        } else if (Array.isArray(Ts)) {
          return await Promise.all(Ts.map(QF(ss, Qs, fs)))
        }
        return Ts
      }
    }
    const fF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function TF(ss) {
      let {
        mutation: Qs,
        target: fs,
        type: Ts,
        imageMap: ws,
        errorHandler: Ds
      } = ss;
      try {
        const ss = function(ss, Qs) {
          try {
            return Qs === xK.WebGL ? ss.getContext("webgl") || ss.getContext("experimental-webgl") : ss.getContext("webgl2")
          } catch (fs) {
            return null
          }
        }(fs, Ts);
        if (!ss) return;
        if (Qs.setter) return void(ss[Qs.property] = Qs.args[0]);
        const Ds = ss[Qs.property],
          Ks = await Promise.all(Qs.args.map(QF(ws, ss)));
        ! function(ss, Qs) {
          if (!(null == Qs ? void 0 : Qs.constructor)) return;
          const {
            name: fs
          } = Qs.constructor;
          if (!fF.includes(fs)) return;
          const Ts = sF(ss, fs);
          Ts.includes(Qs) || Ts.push(Qs)
        }(ss, Ds.apply(ss, Ks))
      } catch (Ks) {
        Ds(Qs, Ks)
      }
    }
    async function wF(ss) {
      let {
        event: Qs,
        mutation: fs,
        target: Ts,
        imageMap: ws,
        canvasEventMap: Ds,
        errorHandler: Ks
      } = ss;
      try {
        const ss = Ds.get(Qs) || fs,
          ls = "commands" in ss ? ss.commands : [ss];
        if ([xK.WebGL, xK.WebGL2].includes(fs.type)) {
          for (let ss = 0; ss < ls.length; ss++) {
            const Qs = ls[ss];
            await TF({
              mutation: Qs,
              type: fs.type,
              target: Ts,
              imageMap: ws,
              errorHandler: Ks
            })
          }
          return
        }
        await async function(ss) {
          let {
            event: Qs,
            mutations: fs,
            target: Ts,
            imageMap: ws,
            errorHandler: Ds
          } = ss;
          const Ks = Ts.getContext("2d");
          if (!Ks) return void Ds(fs[0], new Error("Canvas context is null"));
          const ls = fs.map((async ss => Promise.all(ss.args.map(QF(ws, Ks)))));
          (await Promise.all(ls)).forEach(((ss, Ts) => {
            const ls = fs[Ts];
            try {
              if (ls.setter) return void(Ks[ls.property] = ls.args[0]);
              const fs = Ks[ls.property];
              "drawImage" === ls.property && "string" === typeof ls.args[0] ? (ws.get(Qs), fs.apply(Ks, ls.args)) : fs.apply(Ks, ss)
            } catch (Fs) {
              Ds(ls, Fs)
            }
          }))
        }({
          event: Qs,
          mutations: ls,
          target: Ts,
          imageMap: ws,
          errorHandler: Ks
        })
      } catch (ls) {
        Ks(fs, ls)
      }
    }
    class DF {
      constructor(ss) {
        Ds(this, "mediaMap", new Map), Ds(this, "warn"), Ds(this, "service"), Ds(this, "speedService"), Ds(this, "emitter"), Ds(this, "getCurrentTime"), Ds(this, "metadataCallbackMap", new Map), this.warn = ss.warn, this.service = ss.service, this.speedService = ss.speedService, this.emitter = ss.emitter, this.getCurrentTime = ss.getCurrentTime, this.emitter.on(mK.Start, this.start.bind(this)), this.emitter.on(mK.SkipStart, this.start.bind(this)), this.emitter.on(mK.Pause, this.pause.bind(this)), this.emitter.on(mK.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Qs, fs) => {
          this.syncTargetWithState(fs), ss.pause && fs.pause()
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
      seekTo(ss) {
        let {
          time: Qs,
          target: fs,
          mediaState: Ts
        } = ss;
        if (Ts.isPlaying) {
          const ss = (Qs - Ts.lastInteractionTimeOffset) / 1e3 * Ts.playbackRate,
            ws = "duration" in fs && fs.duration;
          if (Number.isNaN(ws)) return void this.waitForMetadata(fs);
          let Ds = Ts.currentTimeAtLastInteraction + ss;
          fs.loop && !1 !== ws && (Ds %= ws), fs.currentTime = Ds
        } else fs.pause(), fs.currentTime = Ts.currentTimeAtLastInteraction
      }
      waitForMetadata(ss) {
        if (this.metadataCallbackMap.has(ss)) return;
        if (!("addEventListener" in ss)) return;
        const Qs = () => {
          this.metadataCallbackMap.delete(ss);
          const Qs = this.mediaMap.get(ss);
          Qs && this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: Qs
          })
        };
        this.metadataCallbackMap.set(ss, Qs), ss.addEventListener("loadedmetadata", Qs, {
          once: !0
        })
      }
      getMediaStateFromMutation(ss) {
        let {
          target: Qs,
          timeOffset: fs,
          mutation: Ts
        } = ss;
        const ws = this.mediaMap.get(Qs),
          {
            type: Ds,
            playbackRate: Ks,
            currentTime: ls,
            muted: Fs,
            volume: vs,
            loop: Us
          } = Ts;
        return {
          isPlaying: Ds === qK.Play || Ds !== qK.Pause && ((null == ws ? void 0 : ws.isPlaying) || null !== Qs.getAttribute("autoplay")),
          currentTimeAtLastInteraction: ls ?? (null == ws ? void 0 : ws.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: fs,
          playbackRate: Ks ?? (null == ws ? void 0 : ws.playbackRate) ?? 1,
          volume: vs ?? (null == ws ? void 0 : ws.volume) ?? 1,
          muted: Fs ?? (null == ws ? void 0 : ws.muted) ?? null === Qs.getAttribute("muted"),
          loop: Us ?? (null == ws ? void 0 : ws.loop) ?? null === Qs.getAttribute("loop")
        }
      }
      syncTargetWithState(ss) {
        const Qs = this.mediaMap.get(ss);
        if (!Qs) return;
        const {
          muted: fs,
          loop: Ts,
          volume: ws,
          isPlaying: Ds
        } = Qs, Ks = this.service.state.matches("paused"), ls = Qs.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: Qs
          }), ss.volume !== ws && (ss.volume = ws), ss.muted = fs, ss.loop = Ts, ss.playbackRate !== ls && (ss.playbackRate = ls), Ds && !Ks ? ss.play() : ss.pause()
        } catch (Fs) {
          this.warn(`Failed to replay media interactions: ${Fs.message||Fs}`)
        }
      }
      addMediaElements(ss, Qs, fs) {
        if (!["AUDIO", "VIDEO"].includes(ss.nodeName)) return;
        const Ts = ss,
          ws = fs.getMeta(Ts);
        if (!ws || !("attributes" in ws)) return;
        const Ds = this.service.state.matches("paused"),
          Ks = ws.attributes;
        let ls = !1;
        ls = Ks.rr_mediaState ? "played" === Ks.rr_mediaState : null !== Ts.getAttribute("autoplay"), ls && Ds && Ts.pause();
        let Fs = 1;
        "number" === typeof Ks.rr_mediaPlaybackRate && (Fs = Ks.rr_mediaPlaybackRate);
        let vs = !1;
        vs = "boolean" === typeof Ks.rr_mediaMuted ? Ks.rr_mediaMuted : null !== Ts.getAttribute("muted");
        let Us = !1;
        Us = "boolean" === typeof Ks.rr_mediaLoop ? Ks.rr_mediaLoop : null !== Ts.getAttribute("loop");
        let Hs = 1;
        "number" === typeof Ks.rr_mediaVolume && (Hs = Ks.rr_mediaVolume);
        let as = 0;
        "number" === typeof Ks.rr_mediaCurrentTime && (as = Ks.rr_mediaCurrentTime), this.mediaMap.set(Ts, {
          isPlaying: ls,
          currentTimeAtLastInteraction: as,
          lastInteractionTimeOffset: Qs,
          playbackRate: Fs,
          volume: Hs,
          muted: vs,
          loop: Us
        }), this.syncTargetWithState(Ts)
      }
      mediaMutation(ss) {
        let {
          target: Qs,
          timeOffset: fs,
          mutation: Ts
        } = ss;
        this.mediaMap.set(Qs, this.getMediaStateFromMutation({
          target: Qs,
          timeOffset: fs,
          mutation: Ts
        })), this.syncTargetWithState(Qs)
      }
      isSupportedMediaElement(ss) {
        return ["AUDIO", "VIDEO"].includes(ss.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function KF(ss, Qs) {
      if ("DIALOG" !== ss.nodeName || ss instanceof DD) return;
      const fs = ss,
        Ts = fs.open,
        ws = Ts && fs.matches("dialog:modal"),
        Ds = fs.getAttribute("rr_open_mode"),
        Ks = "string" === typeof(null == Qs ? void 0 : Qs.attributes.open) || "string" === typeof fs.getAttribute("open"),
        ls = "modal" === Ds;
      Ts && !(ws && "non-modal" === Ds || !ws && ls) || (fs.isConnected ? (Ts && fs.close(), Ks && (ls ? fs.showModal() : fs.show())) : console.warn("dialog is not attached to the dom", fs))
    }

    function lF(ss, Qs) {
      if ("DIALOG" !== ss.nodeName || ss instanceof DD) return;
      const fs = ss;
      fs.isConnected ? null === Qs.attributes.open && (fs.removeAttribute("open"), fs.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", fs)
    }
    const FF = function(ss) {
        return {
          all: ss = ss || new Map,
          on: function(Qs, fs) {
            var Ts = ss.get(Qs);
            Ts ? Ts.push(fs) : ss.set(Qs, [fs])
          },
          off: function(Qs, fs) {
            var Ts = ss.get(Qs);
            Ts && (fs ? Ts.splice(Ts.indexOf(fs) >>> 0, 1) : ss.set(Qs, []))
          },
          emit: function(Qs, fs) {
            var Ts = ss.get(Qs);
            Ts && Ts.slice().map((function(ss) {
              ss(fs)
            })), (Ts = ss.get("*")) && Ts.slice().map((function(ss) {
              ss(Qs, fs)
            }))
          }
        }
      },
      vF = "[replayer]",
      UF = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function HF(ss) {
      return ss.type == rK.IncrementalSnapshot && (ss.data.source == uK.TouchMove || ss.data.source == uK.MouseInteraction && ss.data.type == IK.TouchStart)
    }
    class aF {
      constructor(ss, Qs) {
        var fs = this;
        if (Ds(this, "wrapper"), Ds(this, "iframe"), Ds(this, "UNSAFE_replayCanvas", !1), Ds(this, "service"), Ds(this, "speedService"), Ds(this, "config"), Ds(this, "usingVirtualDom", !1), Ds(this, "virtualDom", new ZD), Ds(this, "mouse"), Ds(this, "mouseTail", null), Ds(this, "tailPositions", []), Ds(this, "emitter", FF()), Ds(this, "nextUserInteractionEvent"), Ds(this, "legacy_missingNodeRetryMap", {}), Ds(this, "cache", QT()), Ds(this, "imageMap", new Map), Ds(this, "canvasEventMap", new Map), Ds(this, "mirror", Zs()), Ds(this, "styleMirror", new ZK), Ds(this, "mediaManager"), Ds(this, "firstFullSnapshot", null), Ds(this, "newDocumentQueue", []), Ds(this, "mousePos", null), Ds(this, "touchActive", null), Ds(this, "lastMouseDownEvent", null), Ds(this, "lastHoveredRootNode"), Ds(this, "lastSelectionData", null), Ds(this, "constructedStyleMutations", []), Ds(this, "adoptedStyleSheets", []), Ds(this, "handleResize", (ss => {
            this.iframe.style.display = "inherit";
            for (const Qs of [this.mouseTail, this.iframe]) Qs && (Qs.setAttribute("width", String(ss.width)), Qs.setAttribute("height", String(ss.height)))
          })), Ds(this, "applyEventsSynchronously", (ss => {
            for (const Qs of ss) {
              switch (Qs.type) {
                case rK.DomContentLoaded:
                case rK.Load:
                  continue;
                case rK.FullSnapshot:
                case rK.Meta:
                case rK.Plugin:
                case rK.IncrementalSnapshot:
              }
              this.getCastFn(Qs, !0)()
            }
          })), Ds(this, "getCastFn", (function(ss) {
            let Qs, Ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ss.type) {
              case rK.DomContentLoaded:
              case rK.Load:
                break;
              case rK.Custom:
                Qs = () => {
                  fs.emitter.emit(mK.CustomEvent, ss)
                };
                break;
              case rK.Meta:
                Qs = () => fs.emitter.emit(mK.Resize, {
                  width: ss.data.width,
                  height: ss.data.height
                });
                break;
              case rK.FullSnapshot:
                Qs = () => {
                  var Qs;
                  if (fs.firstFullSnapshot) {
                    if (fs.firstFullSnapshot === ss) return void(fs.firstFullSnapshot = !0)
                  } else fs.firstFullSnapshot = !0;
                  fs.mediaManager.reset(), fs.styleMirror.reset(), fs.rebuildFullSnapshot(ss, Ts), null == (Qs = fs.iframe.contentWindow) || Qs.scrollTo(ss.data.initialOffset)
                };
                break;
              case rK.IncrementalSnapshot:
                Qs = () => {
                  if (fs.applyIncremental(ss, Ts), !Ts && (ss === fs.nextUserInteractionEvent && (fs.nextUserInteractionEvent = null, fs.backToNormal()), fs.config.skipInactive && !fs.nextUserInteractionEvent)) {
                    for (const Qs of fs.service.state.context.events)
                      if (!(Qs.timestamp <= ss.timestamp) && fs.isUserInteraction(Qs)) {
                        Qs.delay - ss.delay > fs.config.inactivePeriodThreshold * fs.speedService.state.context.timer.speed && (fs.nextUserInteractionEvent = Qs);
                        break
                      } if (fs.nextUserInteractionEvent) {
                      const Qs = fs.nextUserInteractionEvent.delay - ss.delay,
                        Ts = {
                          speed: Math.min(Math.round(Qs / 5e3), fs.config.maxSpeed)
                        };
                      fs.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Ts
                      }), fs.emitter.emit(mK.SkipStart, Ts)
                    }
                  }
                }
            }
            return () => {
              Qs && Qs();
              for (const Qs of fs.config.plugins || []) Qs.handler && Qs.handler(ss, Ts, {
                replayer: fs
              });
              fs.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ss
                }
              });
              const ws = fs.service.state.context.events.length - 1;
              if (!fs.config.liveMode && ss === fs.service.state.context.events[ws]) {
                const Qs = () => {
                  ws < fs.service.state.context.events.length - 1 || (fs.backToNormal(), fs.service.send("END"), fs.emitter.emit(mK.Finish))
                };
                let Ts = 50;
                ss.type === rK.IncrementalSnapshot && ss.data.source === uK.MouseMove && ss.data.positions.length && (Ts += Math.max(0, -ss.data.positions[0].timeOffset)), setTimeout(Qs, Ts)
              }
              fs.emitter.emit(mK.EventCast, ss)
            }
          })), !(null == Qs ? void 0 : Qs.liveMode) && ss.length < 2) throw new Error("Replayer need at least 2 events.");
        const Ts = {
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
          mouseTail: UF,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Ts, Qs), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(mK.Resize, this.handleResize), this.setupDom();
        for (const Ds of this.config.plugins || []) Ds.getMirror && Ds.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(mK.Flush, (() => {
          if (this.usingVirtualDom) {
            const fs = {
              mirror: this.mirror,
              applyCanvas: (ss, Qs, fs) => {
                wF({
                  event: ss,
                  mutation: Qs,
                  target: fs,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ss, Qs) => {
                ss.source === uK.StyleSheetRule ? this.applyStyleSheetRule(ss, Qs) : ss.source === uK.StyleDeclaration && this.applyStyleDeclaration(ss, Qs)
              },
              afterAppend: (ss, Qs) => {
                for (const fs of this.config.plugins || []) fs.onBuild && fs.onBuild(ss, {
                  id: Qs,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              GD(this.iframe.contentDocument, this.virtualDom, fs, this.virtualDom.mirror)
            } catch (ss) {
              this.warn(ss)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ss in this.legacy_missingNodeRetryMap) try {
                const Qs = this.legacy_missingNodeRetryMap[ss],
                  Ts = CD(Qs.node, this.mirror, this.virtualDom.mirror);
                GD(Ts, Qs.node, fs, this.virtualDom.mirror), Qs.node = Ts
              } catch (Qs) {
                this.warn(Qs)
              }
            this.constructedStyleMutations.forEach((ss => {
              this.applyStyleSheetMutation(ss)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ss => {
              this.applyAdoptedStyleSheet(ss)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ss, Qs] = this.lastMouseDownEvent;
            ss.dispatchEvent(Qs)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(mK.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const ws = new Il([], {
          speed: this.config.speed
        });
        this.service = ol({
          events: ss.map((ss => Qs && Qs.unpackFn ? Qs.unpackFn(ss) : ss)).sort(((ss, Qs) => ss.timestamp - Qs.timestamp)),
          timer: ws,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ss => {
          this.emitter.emit(mK.StateChange, {
            player: ss
          })
        })), this.speedService = Pl(Xl({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: ws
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
            setSpeed: (ss, Qs) => {
              "payload" in Qs && ss.timer.setSpeed(Qs.payload.speed)
            },
            recordSpeed: El({
              normalSpeed: ss => ss.timer.speed
            }),
            restoreSpeed: ss => {
              ss.timer.setSpeed(ss.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ss => {
          this.emitter.emit(mK.StateChange, {
            speed: ss
          })
        })), this.mediaManager = new DF({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Ks = this.service.state.context.events.find((ss => ss.type === rK.Meta)),
          ls = this.service.state.context.events.find((ss => ss.type === rK.FullSnapshot));
        if (Ks) {
          const {
            width: ss,
            height: Qs
          } = Ks.data;
          setTimeout((() => {
            this.emitter.emit(mK.Resize, {
              width: ss,
              height: Qs
            })
          }), 0)
        }
        ls && setTimeout((() => {
          var ss;
          this.firstFullSnapshot || (this.firstFullSnapshot = ls, this.rebuildFullSnapshot(ls), null == (ss = this.iframe.contentWindow) || ss.scrollTo(ls.data.initialOffset))
        }), 1), this.service.state.context.events.find(HF) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ss, Qs) {
        return this.emitter.on(ss, Qs), this
      }
      off(ss, Qs) {
        return this.emitter.off(ss, Qs), this
      }
      setConfig(ss) {
        Object.keys(ss).forEach((Qs => {
          ss[Qs], this.config[Qs] = ss[Qs]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ss.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ss.speed
          }
        }), "undefined" !== typeof ss.mouseTail && (!1 === ss.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ss = this.service.state.context.events[0],
          Qs = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ss.timestamp,
          endTime: Qs.timestamp,
          totalTime: Qs.timestamp - ss.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ss,
          events: Qs
        } = this.service.state.context;
        return ss - Qs[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Qs, fs;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ss
          }
        }), null == (fs = null == (Qs = this.iframe.contentDocument) ? void 0 : Qs.getElementsByTagName("html")[0]) || fs.classList.remove("rrweb-paused"), this.emitter.emit(mK.Start)
      }
      pause(ss) {
        var Qs, fs;
        void 0 === ss && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ss && (this.play(ss), this.service.send({
          type: "PAUSE"
        })), null == (fs = null == (Qs = this.iframe.contentDocument) ? void 0 : Qs.getElementsByTagName("html")[0]) || fs.classList.add("rrweb-paused"), this.emitter.emit(mK.Pause)
      }
      resume() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ss), this.emitter.emit(mK.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(mK.Destroy)
      }
      startLive(ss) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ss
          }
        })
      }
      addEvent(ss) {
        const Qs = this.config.unpackFn ? this.config.unpackFn(ss) : ss;
        HF(Qs) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Qs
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
        this.cache = QT()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ss) {
          var Qs;
          if (!ss.root.isConnected) throw new Error(fT);
          const fs = ss.root.ownerDocument.createElement("iframe");
          for (const [ws, Ds] of Object.entries(ss.iframeAttributes || {})) "sandbox" !== ws && fs.setAttribute(ws, Ds);
          fs.setAttribute("sandbox", "allow-same-origin"), ss.root.appendChild(fs);
          const Ts = fs.contentDocument;
          if (!Ts || !fs.contentWindow) throw null == (Qs = fs.parentNode) || Qs.removeChild(fs), new Error(fT);
          return TT.add(Ts), fs
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (ul(this.iframe.contentWindow, this.iframe.contentDocument), yK(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const fs = [],
          Ts = new Set,
          ws = (Qs, ws) => {
            if ("DIALOG" === Qs.nodeName && Ts.add(Qs), this.collectIframeAndAttachDocument(fs, Qs), this.mediaManager.isSupportedMediaElement(Qs)) {
              const {
                events: fs
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Qs, ss.timestamp - fs[0].timestamp, this.mirror)
            }
            for (const ss of this.config.plugins || []) ss.onBuild && ss.onBuild(Qs, {
              id: ws,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), FT(ss.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: ws,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), ws(this.iframe.contentDocument, ss.data.node.id);
        for (const {
            mutationInQueue: ls,
            builtNode: Fs
          }
          of fs) this.attachDocumentToIframe(ls, Fs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== ls));
        const {
          documentElement: Ds,
          head: Ks
        } = this.iframe.contentDocument;
        this.insertStyleRules(Ds, Ks), Ts.forEach((ss => KF(ss))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(mK.FullsnapshotRebuilded, ss), Qs || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ss, Qs) {
        var fs;
        const Ts = (ws = this.config.blockClass, [`.${ws} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var ws;
        if (this.config.pauseAnimation && Ts.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Ts.length)
          if (this.usingVirtualDom) {
            const fs = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(fs, ED(fs, this.virtualDom.unserializedId)), ss.insertBefore(fs, Qs), fs.rules.push({
              source: uK.StyleSheetRule,
              adds: Ts.map(((ss, Qs) => ({
                rule: ss,
                index: Qs
              })))
            })
          } else {
            const ws = document.createElement("style");
            ss.insertBefore(ws, Qs);
            for (let ss = 0; ss < Ts.length; ss++) null == (fs = ws.sheet) || fs.insertRule(Ts[ss], ss)
          }
      }
      attachDocumentToIframe(ss, Qs) {
        const fs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Ts = [],
          ws = new Set,
          Ds = (ss, Ds) => {
            "DIALOG" === ss.nodeName && ws.add(ss), this.collectIframeAndAttachDocument(Ts, ss);
            const Ks = fs.getMeta(ss);
            if ((null == Ks ? void 0 : Ks.type) === iK.Element && "HTML" === (null == Ks ? void 0 : Ks.tagName.toUpperCase())) {
              const {
                documentElement: ss,
                head: fs
              } = Qs.contentDocument;
              this.insertStyleRules(ss, fs)
            }
            if (!this.usingVirtualDom)
              for (const Qs of this.config.plugins || []) Qs.onBuild && Qs.onBuild(ss, {
                id: Ds,
                replayer: this
              })
          };
        lT(ss.node, {
          doc: Qs.contentDocument,
          mirror: fs,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Ds,
          cache: this.cache
        }), Ds(Qs.contentDocument, ss.node.id);
        for (const {
            mutationInQueue: Ks,
            builtNode: ls
          }
          of Ts) this.attachDocumentToIframe(Ks, ls), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Ks));
        ws.forEach((ss => KF(ss)))
      }
      collectIframeAndAttachDocument(ss, Qs) {
        if (NK(Qs, this.mirror)) {
          const fs = this.newDocumentQueue.find((ss => ss.parentId === this.mirror.getId(Qs)));
          fs && ss.push({
            mutationInQueue: fs,
            builtNode: Qs
          })
        }
      }
      waitForStylesheetLoad() {
        var ss;
        const Qs = null == (ss = this.iframe.contentDocument) ? void 0 : ss.head;
        if (Qs) {
          const ss = new Set;
          let fs, Ts = this.service.state;
          const ws = () => {
            Ts = this.service.state
          };
          this.emitter.on(mK.Start, ws), this.emitter.on(mK.Pause, ws);
          const Ds = () => {
            this.emitter.off(mK.Start, ws), this.emitter.off(mK.Pause, ws)
          };
          Qs.querySelectorAll('link[rel="stylesheet"]').forEach((Qs => {
            Qs.sheet || (ss.add(Qs), Qs.addEventListener("load", (() => {
              ss.delete(Qs), 0 === ss.size && -1 !== fs && (Ts.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(mK.LoadStylesheetEnd), fs && clearTimeout(fs), Ds())
            })))
          })), ss.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(mK.LoadStylesheetStart), fs = setTimeout((() => {
            Ts.matches("playing") && this.play(this.getCurrentTime()), fs = -1, Ds()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ss = [];
        for (const Qs of this.service.state.context.events)
          if (Qs.type === rK.IncrementalSnapshot && Qs.data.source === uK.CanvasMutation) {
            ss.push(this.deserializeAndPreloadCanvasEvents(Qs.data, Qs));
            ("commands" in Qs.data ? Qs.data.commands : [Qs.data]).forEach((ss => {
              this.preloadImages(ss, Qs)
            }))
          } return Promise.all(ss)
      }
      preloadImages(ss, Qs) {
        if ("drawImage" === ss.property && "string" === typeof ss.args[0] && !this.imageMap.has(Qs)) {
          const ss = document.createElement("canvas"),
            Qs = ss.getContext("2d"),
            fs = null == Qs ? void 0 : Qs.createImageData(ss.width, ss.height);
          null == Qs || Qs.putImageData(fs, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ss, Qs) {
        if (!this.canvasEventMap.has(Qs)) {
          const fs = {
            isUnchanged: !0
          };
          if ("commands" in ss) {
            const Ts = await Promise.all(ss.commands.map((async ss => {
              const Qs = await Promise.all(ss.args.map(QF(this.imageMap, null, fs)));
              return {
                ...ss,
                args: Qs
              }
            })));
            !1 === fs.isUnchanged && this.canvasEventMap.set(Qs, {
              ...ss,
              commands: Ts
            })
          } else {
            const Ts = await Promise.all(ss.args.map(QF(this.imageMap, null, fs)));
            !1 === fs.isUnchanged && this.canvasEventMap.set(Qs, {
              ...ss,
              args: Ts
            })
          }
        }
      }
      applyIncremental(ss, Qs) {
        var fs, Ts, ws;
        const {
          data: Ds
        } = ss;
        switch (Ds.source) {
          case uK.Mutation:
            try {
              this.applyMutation(Ds, Qs)
            } catch (Ks) {
              this.warn(`Exception in mutation ${Ks.message||Ks}`, Ds)
            }
            break;
          case uK.Drag:
          case uK.TouchMove:
          case uK.MouseMove:
            if (Qs) {
              const ss = Ds.positions[Ds.positions.length - 1];
              this.mousePos = {
                x: ss.x,
                y: ss.y,
                id: ss.id,
                debugData: Ds
              }
            } else Ds.positions.forEach((fs => {
              const Ts = {
                doAction: () => {
                  this.moveAndHover(fs.x, fs.y, fs.id, Qs, Ds)
                },
                delay: fs.timeOffset + ss.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Ts)
            })), this.timer.addAction({
              doAction() {},
              delay: ss.delay - (null == (fs = Ds.positions[0]) ? void 0 : fs.timeOffset)
            });
            break;
          case uK.MouseInteraction: {
            if (-1 === Ds.id) break;
            const ss = new Event(ds(IK[Ds.type])),
              fs = this.mirror.Wws(Ds.id);
            if (!fs) return this.debugNodeNotFound(Ds, Ds.id);
            this.emitter.emit(mK.MouseInteraction, {
              type: Ds.type,
              target: fs
            });
            const {
              triggerFocus: Ts
            } = this.config;
            switch (Ds.type) {
              case IK.Blur:
                "blur" in fs && fs.blur();
                break;
              case IK.Focus:
                Ts && fs.focus && fs.focus({
                  preventScroll: !0
                });
                break;
              case IK.Click:
              case IK.TouchStart:
              case IK.TouchEnd:
              case IK.MouseDown:
              case IK.MouseUp:
                Qs ? (Ds.type === IK.TouchStart ? this.touchActive = !0 : Ds.type === IK.TouchEnd && (this.touchActive = !1), Ds.type === IK.MouseDown ? this.lastMouseDownEvent = [fs, ss] : Ds.type === IK.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Ds.x || 0,
                  y: Ds.y || 0,
                  id: Ds.id,
                  debugData: Ds
                }) : (Ds.type === IK.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Ds.x || 0, Ds.y || 0, Ds.id, Qs, Ds), Ds.type === IK.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Ds.type === IK.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Ds.type === IK.TouchEnd ? this.mouse.classList.remove("touch-active") : fs.dispatchEvent(ss));
                break;
              case IK.TouchCancel:
                Qs ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                fs.dispatchEvent(ss)
            }
            break
          }
          case uK.Scroll:
            if (-1 === Ds.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.Wws(Ds.id);
              if (!ss) return this.debugNodeNotFound(Ds, Ds.id);
              ss.scrollData = Ds;
              break
            }
            this.applyScroll(Ds, Qs);
            break;
          case uK.ViewportResize:
            this.emitter.emit(mK.Resize, {
              width: Ds.width,
              height: Ds.height
            });
            break;
          case uK.Input:
            if (-1 === Ds.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.Wws(Ds.id);
              if (!ss) return this.debugNodeNotFound(Ds, Ds.id);
              ss.inputData = Ds;
              break
            }
            this.applyInput(Ds);
            break;
          case uK.MediaInteraction: {
            const Qs = this.usingVirtualDom ? this.virtualDom.mirror.Wws(Ds.id) : this.mirror.Wws(Ds.id);
            if (!Qs) return this.debugNodeNotFound(Ds, Ds.id);
            const fs = Qs,
              {
                events: Ts
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: fs,
              timeOffset: ss.timestamp - Ts[0].timestamp,
              mutation: Ds
            });
            break
          }
          case uK.StyleSheetRule:
          case uK.StyleDeclaration:
            this.usingVirtualDom ? Ds.styleId ? this.constructedStyleMutations.push(Ds) : Ds.id && (null == (Ts = this.virtualDom.mirror.Wws(Ds.id)) || Ts.rules.push(Ds)) : this.applyStyleSheetMutation(Ds);
            break;
          case uK.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Qs = this.virtualDom.mirror.Wws(Ds.id);
              if (!Qs) return this.debugNodeNotFound(Ds, Ds.id);
              Qs.canvasMutations.push({
                event: ss,
                mutation: Ds
              })
            } else {
              const Qs = this.mirror.Wws(Ds.id);
              if (!Qs) return this.debugNodeNotFound(Ds, Ds.id);
              wF({
                event: ss,
                mutation: Ds,
                target: Qs,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case uK.Font:
            try {
              const ss = new FontFace(Ds.family, Ds.buffer ? new Uint8Array(JSON.parse(Ds.fontSource)) : Ds.fontSource, Ds.descriptors);
              null == (ws = this.iframe.contentDocument) || ws.fonts.add(ss)
            } catch (Ks) {
              this.warn(Ks)
            }
            break;
          case uK.Selection:
            if (Qs) {
              this.lastSelectionData = Ds;
              break
            }
            this.applySelection(Ds);
            break;
          case uK.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Ds) : this.applyAdoptedStyleSheet(Ds)
        }
      }
      applyMutation(ss, Qs) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Qs && (this.usingVirtualDom = !0, iD(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Fs in this.legacy_missingNodeRetryMap) try {
            const ss = this.legacy_missingNodeRetryMap[Fs],
              Qs = mD(ss.node, this.virtualDom, this.mirror);
            Qs && (ss.node = Qs)
          } catch (ls) {
            this.warn(ls)
          }
        const fs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ss.removes = ss.removes.filter((Qs => !!fs.Wws(Qs.id) || (this.warnNodeNotFound(ss, Qs.id), !1))), ss.removes.forEach((Qs => {
          var Ts;
          const ws = fs.Wws(Qs.id);
          if (!ws) return;
          let Ds = fs.Wws(Qs.parentId);
          if (!Ds) return this.warnNodeNotFound(ss, Qs.parentId);
          if (Qs.isShadow && jK(Ds) && (Ds = Ds.shadowRoot), fs.removeNodeFromMap(ws), Ds) try {
            Ds.removeChild(ws), this.usingVirtualDom && "#text" === ws.nodeName && "STYLE" === Ds.nodeName && (null == (Ts = Ds.rules) ? void 0 : Ts.length) > 0 && (Ds.rules = [])
          } catch (ls) {
            if (!(ls instanceof DOMException)) throw ls;
            this.warn("parent could not remove child in mutation", Ds, ws, ss)
          }
        }));
        const Ts = {
            ...this.legacy_missingNodeRetryMap
          },
          ws = [],
          Ds = ss => {
            var Qs, Ds;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Ks = fs.Wws(ss.parentId);
            if (!Ks) return ss.node.type === iK.Document ? this.newDocumentQueue.push(ss) : ws.push(ss);
            ss.node.isShadow && (jK(Ks) || Ks.attachShadow({
              mode: "open"
            }), Ks = Ks.shadowRoot);
            let ls = null,
              Fs = null;
            if (ss.previousId && (ls = fs.Wws(ss.previousId)), ss.nextId && (Fs = fs.Wws(ss.nextId)), (ss => {
                let Qs = null;
                return ss.nextId && (Qs = fs.Wws(ss.nextId)), null !== ss.nextId && void 0 !== ss.nextId && -1 !== ss.nextId && !Qs
              })(ss)) return ws.push(ss);
            if (ss.node.rootId && !fs.Wws(ss.node.rootId)) return;
            const vs = ss.node.rootId ? fs.Wws(ss.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (NK(Ks, fs)) return void this.attachDocumentToIframe(ss, Ks);
            const Us = (ss, Qs) => {
                if (!this.usingVirtualDom) {
                  KF(ss);
                  for (const fs of this.config.plugins || []) fs.onBuild && fs.onBuild(ss, {
                    id: Qs,
                    replayer: this
                  })
                }
              },
              Hs = lT(ss.node, {
                doc: vs,
                mirror: fs,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Us
              });
            if (-1 === ss.previousId || -1 === ss.nextId) return void(Ts[ss.node.id] = {
              node: Hs,
              mutation: ss
            });
            const as = fs.getMeta(Ks);
            if (as && as.type === iK.Element && ss.node.type === iK.Text) {
              const ss = Array.isArray(Ks.childNodes) ? Ks.childNodes : Array.from(Ks.childNodes);
              if ("textarea" === as.tagName)
                for (const Qs of ss) Qs.nodeType === Ks.TEXT_NODE && Ks.removeChild(Qs);
              else if ("style" === as.tagName && 1 === ss.length)
                for (const Qs of ss) Qs.nodeType !== Ks.TEXT_NODE || fs.hasNode(Qs) || (Hs.textContent = Qs.textContent, Ks.removeChild(Qs))
            } else if ((null == as ? void 0 : as.type) === iK.Document) {
              const fs = Ks;
              ss.node.type === iK.DocumentType && (null == (Qs = fs.childNodes[0]) ? void 0 : Qs.nodeType) === Node.DOCUMENT_TYPE_NODE && fs.removeChild(fs.childNodes[0]), "HTML" === Hs.nodeName && fs.documentElement && fs.removeChild(fs.documentElement)
            }
            if (ls && ls.nextSibling && ls.nextSibling.parentNode ? Ks.insertBefore(Hs, ls.nextSibling) : Fs && Fs.parentNode ? Ks.contains(Fs) ? Ks.insertBefore(Hs, Fs) : Ks.insertBefore(Hs, null) : Ks.appendChild(Hs), Us(Hs, ss.node.id), this.usingVirtualDom && "#text" === Hs.nodeName && "STYLE" === Ks.nodeName && (null == (Ds = Ks.rules) ? void 0 : Ds.length) > 0 && (Ks.rules = []), NK(Hs, this.mirror)) {
              const ss = this.mirror.getId(Hs),
                Qs = this.newDocumentQueue.find((Qs => Qs.parentId === ss));
              Qs && (this.attachDocumentToIframe(Qs, Hs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Qs)))
            }(ss.previousId || ss.nextId) && this.legacy_resolveMissingNode(Ts, Ks, Hs, ss)
          };
        ss.adds.forEach((ss => {
          Ds(ss)
        }));
        const Ks = Date.now();
        for (; ws.length;) {
          const ss = eK(ws);
          if (ws.length = 0, Date.now() - Ks > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ss);
            break
          }
          for (const Qs of ss) {
            fs.Wws(Qs.value.parentId) ? nK(Qs, (ss => {
              Ds(ss)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Qs)
          }
        }
        Object.keys(Ts).length && Object.assign(this.legacy_missingNodeRetryMap, Ts), hK(ss.texts).forEach((Qs => {
          var Ts;
          const ws = fs.Wws(Qs.id);
          if (!ws) {
            if (ss.removes.find((ss => ss.id === Qs.id))) return;
            return this.warnNodeNotFound(ss, Qs.id)
          }
          const Ds = ws.parentElement;
          if (Qs.value && Ds && "STYLE" === Ds.tagName ? ws.textContent = sT(Qs.value, this.cache) : ws.textContent = Qs.value, this.usingVirtualDom) {
            const ss = ws.parentNode;
            (null == (Ts = null == ss ? void 0 : ss.rules) ? void 0 : Ts.length) > 0 && (ss.rules = [])
          }
        })), ss.attributes.forEach((Qs => {
          var Ts;
          const ws = fs.Wws(Qs.id);
          if (!ws) {
            if (ss.removes.find((ss => ss.id === Qs.id))) return;
            return this.warnNodeNotFound(ss, Qs.id)
          }
          for (const ss in Qs.attributes)
            if ("string" === typeof ss) {
              const Ks = Qs.attributes[ss];
              if (null === Ks) ws.removeAttribute(ss), "open" === ss && lF(ws, Qs);
              else if ("string" === typeof Ks) try {
                if ("_cssText" === ss && ("LINK" === ws.nodeName || "STYLE" === ws.nodeName)) try {
                  const ss = fs.getMeta(ws),
                    Ts = lT({
                      ...ss,
                      attributes: {
                        ...ss.attributes,
                        ...Qs.attributes
                      }
                    }, {
                      doc: ws.ownerDocument,
                      mirror: fs,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ss.attributes, Qs.attributes);
                  const Ds = ws.nextSibling,
                    Ks = ws.parentNode;
                  if (Ts && Ks) {
                    Ks.removeChild(ws), Ks.insertBefore(Ts, Ds), fs.replace(Qs.id, Ts);
                    break
                  }
                } catch (Ds) {}
                if ("value" === ss && "TEXTAREA" === ws.nodeName) {
                  const ss = ws;
                  ss.childNodes.forEach((Qs => ss.removeChild(Qs)));
                  const Qs = null == (Ts = ws.ownerDocument) ? void 0 : Ts.createTextNode(Ks);
                  Qs && ss.appendChild(Qs)
                } else ws.setAttribute(ss, Ks);
                "rr_open_mode" === ss && "DIALOG" === ws.nodeName && KF(ws, Qs)
              } catch (ls) {
                this.warn("An error occurred may due to the checkout feature.", ls)
              } else if ("style" === ss) {
                const ss = Ks,
                  Qs = ws;
                for (const fs in ss)
                  if (!1 === ss[fs]) Qs.style.removeProperty(fs);
                  else if (ss[fs] instanceof Array) {
                  const Ts = ss[fs];
                  Qs.style.setProperty(fs, Ts[0], Ts[1])
                } else {
                  const Ts = ss[fs];
                  Qs.style.setProperty(fs, Ts)
                }
              }
            }
        }))
      }
      applyScroll(ss, Qs) {
        var fs, Ts;
        const ws = this.mirror.Wws(ss.id);
        if (!ws) return this.debugNodeNotFound(ss, ss.id);
        const Ds = this.mirror.getMeta(ws);
        if (ws === this.iframe.contentDocument) null == (fs = this.iframe.contentWindow) || fs.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: Qs ? "auto" : "smooth"
        });
        else if ((null == Ds ? void 0 : Ds.type) === iK.Document) null == (Ts = ws.defaultView) || Ts.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: Qs ? "auto" : "smooth"
        });
        else try {
          ws.scrollTo({
            top: ss.y,
            left: ss.x,
            behavior: Qs ? "auto" : "smooth"
          })
        } catch (Ks) {}
      }
      applyInput(ss) {
        const Qs = this.mirror.Wws(ss.id);
        if (!Qs) return this.debugNodeNotFound(ss, ss.id);
        try {
          Qs.checked = ss.isChecked, Qs.value = ss.text
        } catch (fs) {}
      }
      applySelection(ss) {
        try {
          const Qs = new Set,
            fs = ss.DM.map((ss => {
              let {
                start: fs,
                startOffset: Ts,
                end: ws,
                endOffset: Ds
              } = ss;
              const Ks = this.mirror.Wws(fs),
                ls = this.mirror.Wws(ws);
              if (!Ks || !ls) return;
              const Fs = new Range;
              Fs.setStart(Ks, Ts), Fs.setEnd(ls, Ds);
              const vs = Ks.ownerDocument,
                Us = null == vs ? void 0 : vs.getSelection();
              return Us && Qs.add(Us), {
                range: Fs,
                selection: Us
              }
            }));
          Qs.forEach((ss => ss.removeAllRanges())), fs.forEach((ss => {
            var Qs;
            return ss && (null == (Qs = ss.selection) ? void 0 : Qs.addRange(ss.range))
          }))
        } catch (Qs) {}
      }
      applyStyleSheetMutation(ss) {
        var Qs;
        let fs = null;
        ss.styleId ? fs = this.styleMirror.getStyle(ss.styleId) : ss.id && (fs = (null == (Qs = this.mirror.Wws(ss.id)) ? void 0 : Qs.sheet) || null), fs && (ss.source === uK.StyleSheetRule ? this.applyStyleSheetRule(ss, fs) : ss.source === uK.StyleDeclaration && this.applyStyleDeclaration(ss, fs))
      }
      applyStyleSheetRule(ss, Qs) {
        var fs, Ts, ws, Ds;
        if (null == (fs = ss.adds) || fs.forEach((ss => {
            let {
              rule: fs,
              index: Ts
            } = ss;
            try {
              if (Array.isArray(Ts)) {
                const {
                  positions: ss,
                  index: ws
                } = kK(Ts), Ds = CK(Qs.cssRules, ss);
                null == Ds || Ds.insertRule(fs, ws)
              } else {
                const ss = void 0 === Ts ? void 0 : Math.min(Ts, Qs.cssRules.length);
                null == Qs || Qs.insertRule(fs, ss)
              }
            } catch (ws) {}
          })), null == (Ts = ss.removes) || Ts.forEach((ss => {
            let {
              index: fs
            } = ss;
            try {
              if (Array.isArray(fs)) {
                const {
                  positions: ss,
                  index: Ts
                } = kK(fs), ws = CK(Qs.cssRules, ss);
                null == ws || ws.deleteRule(Ts || 0)
              } else null == Qs || Qs.deleteRule(fs)
            } catch (Ts) {}
          })), "string" === typeof ss.replace) try {
          null == (ws = Qs.replace) || ws.call(Qs, ss.replace)
        } catch (Ks) {}
        if ("string" === typeof ss.replaceSync) try {
          null == (Ds = Qs.replaceSync) || Ds.call(Qs, ss.replaceSync)
        } catch (Ks) {}
      }
      applyStyleDeclaration(ss, Qs) {
        if (ss.set) {
          const fs = CK(Qs.rules, ss.index);
          (null == fs ? void 0 : fs.style) && fs.style.setProperty(ss.set.property, ss.set.value, ss.set.priority)
        }
        if (ss.remove) {
          const fs = CK(Qs.rules, ss.index);
          (null == fs ? void 0 : fs.style) && fs.style.removeProperty(ss.remove.property)
        }
      }
      applyAdoptedStyleSheet(ss) {
        var Qs;
        const fs = this.mirror.Wws(ss.id);
        if (!fs) return;
        null == (Qs = ss.styles) || Qs.forEach((ss => {
          var Qs;
          let Ts = null,
            ws = null;
          if (jK(fs) ? ws = (null == (Qs = fs.ownerDocument) ? void 0 : Qs.defaultView) || null : "#document" === fs.nodeName && (ws = fs.defaultView), ws) try {
            Ts = new ws.CSSStyleSheet, this.styleMirror.add(Ts, ss.styleId), this.applyStyleSheetRule({
              source: uK.StyleSheetRule,
              adds: ss.rules
            }, Ts)
          } catch (Ds) {}
        }));
        let Ts = 0;
        const ws = (ss, Qs) => {
          const fs = Qs.map((ss => this.styleMirror.getStyle(ss))).filter((ss => null !== ss));
          jK(ss) ? ss.shadowRoot.adoptedStyleSheets = fs : "#document" === ss.nodeName && (ss.adoptedStyleSheets = fs), fs.length !== Qs.length && Ts < 10 && (setTimeout((() => ws(ss, Qs)), 0 + 100 * Ts), Ts++)
        };
        ws(fs, ss.styleIds)
      }
      legacy_resolveMissingNode(ss, Qs, fs, Ts) {
        const {
          previousId: ws,
          nextId: Ds
        } = Ts, Ks = ws && ss[ws], ls = Ds && ss[Ds];
        if (Ks) {
          const {
            node: Ts,
            mutation: ws
          } = Ks;
          Qs.insertBefore(Ts, fs), delete ss[ws.node.id], delete this.legacy_missingNodeRetryMap[ws.node.id], (ws.previousId || ws.nextId) && this.legacy_resolveMissingNode(ss, Qs, Ts, ws)
        }
        if (ls) {
          const {
            node: Ts,
            mutation: ws
          } = ls;
          Qs.insertBefore(Ts, fs.nextSibling), delete ss[ws.node.id], delete this.legacy_missingNodeRetryMap[ws.node.id], (ws.previousId || ws.nextId) && this.legacy_resolveMissingNode(ss, Qs, Ts, ws)
        }
      }
      moveAndHover(ss, Qs, fs, Ts, ws) {
        const Ds = this.mirror.Wws(fs);
        if (!Ds) return this.debugNodeNotFound(ws, fs);
        const Ks = GK(Ds, this.iframe),
          ls = ss * Ks.absoluteScale + Ks.x,
          Fs = Qs * Ks.absoluteScale + Ks.y;
        this.mouse.style.left = `${ls}px`, this.mouse.style.top = `${Fs}px`, Ts || this.drawMouseTail({
          x: ls,
          y: Fs
        }), this.hoverElements(Ds)
      }
      drawMouseTail(ss) {
        if (!this.mouseTail) return;
        const {
          lineCap: Qs,
          lineWidth: fs,
          strokeStyle: Ts,
          duration: ws
        } = !0 === this.config.mouseTail ? UF : Object.assign({}, UF, this.config.mouseTail), Ds = () => {
          if (!this.mouseTail) return;
          const ss = this.mouseTail.getContext("2d");
          ss && this.tailPositions.length && (ss.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ss.beginPath(), ss.lineWidth = fs, ss.lineCap = Qs, ss.strokeStyle = Ts, ss.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Qs => ss.lineTo(Qs.x, Qs.y))), ss.stroke())
        };
        this.tailPositions.push(ss), Ds(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Qs => Qs !== ss)), Ds()
        }), ws / this.speedService.state.context.timer.speed)
      }
      hoverElements(ss) {
        var Qs;
        null == (Qs = this.lastHoveredRootNode || this.iframe.contentDocument) || Qs.querySelectorAll(".\\:hover").forEach((ss => {
          ss.classList.remove(":hover")
        })), this.lastHoveredRootNode = ss.getRootNode();
        let fs = ss;
        for (; fs;) fs.classList && fs.classList.add(":hover"), fs = fs.parentElement
      }
      isUserInteraction(ss) {
        return ss.type === rK.IncrementalSnapshot && (ss.data.source > uK.Mutation && ss.data.source <= uK.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(mK.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ss, Qs) {
        this.warn(`Node with id '${Qs}' not found. `, ss)
      }
      warnCanvasMutationFailed(ss, Qs) {
        this.warn("Has error on canvas update", Qs, "canvas mutation:", ss)
      }
      debugNodeNotFound(ss, Qs) {
        this.debug(`Node with id '${Qs}' not found. `, ss)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          this.config.logger.warn(vF, ...Qs)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          this.config.logger.log(vF, ...Qs)
        }
      }
    }
    const {
      addCustomEvent: BF
    } = rl, {
      freezePage: OF
    } = rl, {
      takeFullSnapshot: AF
    } = rl
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);