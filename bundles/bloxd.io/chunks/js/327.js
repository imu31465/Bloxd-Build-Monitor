/*! For license information please see 03psyh.327.58ffe437.chunk.js.LICENSE.txt */
export const id = 327;
export const ids = [327];
export const modules = {
  44027: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Hb,
      i: () => Kb,
      m: () => nb,
      o: () => Fv
    });
    var Ps, as = Object.defineProperty,
      Ys = (ss, Ms, qs) => ((ss, Ms, qs) => Ms in ss ? as(ss, Ms, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: qs
      }) : ss[Ms] = qs)(ss, "symbol" !== typeof Ms ? Ms + "" : Ms, qs),
      bs = Object.defineProperty,
      gs = (ss, Ms, qs) => ((ss, Ms, qs) => Ms in ss ? bs(ss, Ms, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: qs
      }) : ss[Ms] = qs)(ss, "symbol" !== typeof Ms ? Ms + "" : Ms, qs),
      vs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(vs || {});
    const Fs = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      zs = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Xs = {},
      ds = {};

    function os(ss) {
      if (Xs[ss]) return Xs[ss];
      const Ms = globalThis[ss],
        qs = Ms.prototype,
        Ps = ss in Fs ? Fs[ss] : void 0,
        as = Boolean(Ps && Ps.every((ss => {
          var Ms, Ps;
          return Boolean(null == (Ps = null == (Ms = Object.getOwnPropertyDescriptor(qs, ss)) ? void 0 : Ms.get) ? void 0 : Ps.toString().includes("[native code]"))
        }))),
        Ys = ss in zs ? zs[ss] : void 0,
        bs = Boolean(Ys && Ys.every((ss => {
          var Ms;
          return "function" === typeof qs[ss] && (null == (Ms = qs[ss]) ? void 0 : Ms.toString().includes("[native code]"))
        })));
      if (as && bs && !globalThis.Zone) return Xs[ss] = Ms.prototype, Ms.prototype;
      try {
        const Ps = document.createElement("iframe");
        Ps.style.display = "none", document.body.appendChild(Ps);
        const as = Ps.contentWindow;
        if (!as) return Ms.prototype;
        const Ys = as[ss].prototype;
        if (!Ys) return Ps.remove(), qs;
        const bs = navigator.userAgent;
        return bs.includes("Safari") && !bs.includes("Chrome") ? (Ps.classList.add("rr-block"), Ps.setAttribute("__rrwebUntaintedMutationObserver", ""), ds[ss] = () => Ps.remove()) : Ps.remove(), Xs[ss] = Ys
      } catch {
        return qs
      }
    }
    const Bs = {};

    function Os(ss, Ms, qs) {
      var Ps, as;
      const Ys = null == (Ps = Bs[ss]) ? void 0 : Ps[qs];
      if (Ys) return Ys.call(Ms);
      const bs = os(ss),
        gs = null == (as = Object.getOwnPropertyDescriptor(bs, qs)) ? void 0 : as.get;
      return gs ? ((Bs[ss] || (Bs[ss] = {}))[qs] = gs, gs.call(Ms)) : Ms[qs]
    }
    const is = {};

    function Ds(ss, Ms, qs) {
      const Ps = `${ss}.${String(qs)}`;
      if (is[Ps]) return is[Ps].bind(Ms);
      const as = os(ss)[qs];
      return "function" !== typeof as ? Ms[qs] : (is[Ps] = as, as.bind(Ms))
    }
    let ts = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ts = () => (new Date).getTime());
    const Gs = {
      ownerDocument: function(ss) {
        return Os("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return Os("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return Os("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return Os("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return Os("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return Os("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return Os("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return Os("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return Os("Node", ss, "previousSibling")
      },
      contains: function(ss, Ms) {
        return Ds("Node", ss, "contains")(Ms)
      },
      getRootNode: function(ss) {
        return Ds("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? Os("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? Os("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, Ms) {
        return Os("Element", ss, "querySelector")(Ms)
      },
      querySelectorAll: function(ss, Ms) {
        return Os("Element", ss, "querySelectorAll")(Ms)
      },
      nowTimestamp: ts,
      mutationObserverCtor: function() {
        return [os("MutationObserver").constructor, ds.MutationObserver ?? (() => {})]
      },
      patch: function(ss, Ms, qs) {
        try {
          if (!(Ms in ss)) return () => {};
          const Ps = ss[Ms],
            as = qs(Ps);
          return "function" === typeof as && (as.prototype = as.prototype || {}, Object.defineProperties(as, {
            __rrweb_original__: {
              enumerable: !1,
              value: Ps
            }
          })), ss[Ms] = as, () => {
            ss[Ms] = Ps
          }
        } catch {
          return () => {}
        }
      }
    };

    function Zs(ss) {
      return ss.nodeType === ss.ELEMENT_NODE
    }

    function Us(ss) {
      const Ms = ss && "host" in ss && "mode" in ss && Gs.host(ss) || null;
      return Boolean(Ms && "shadowRoot" in Ms && Gs.shadowRoot(Ms) === ss)
    }

    function Qs(ss) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ss)
    }

    function Ws(ss) {
      try {
        const qs = ss.rules || ss.cssRules;
        if (!qs) return null;
        let Ps = ss.href;
        !Ps && ss.ownerNode && (Ps = ss.ownerNode.baseURI);
        const as = Array.from(qs, (ss => Es(ss, Ps))).join("");
        return (Ms = as).includes(" background-clip: text;") && !Ms.includes(" -webkit-background-clip: text;") && (Ms = Ms.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Ms
      } catch (qs) {
        return null
      }
      var Ms
    }

    function Es(ss, Ms) {
      if (function(ss) {
          return "styleSheet" in ss
        }(ss)) {
        let Ms;
        try {
          Ms = Ws(ss.styleSheet) || function(ss) {
            const {
              cssText: Ms
            } = ss;
            if (Ms.split('"').length < 3) return Ms;
            const qs = ["@import", `url(${JSON.stringify(ss.href)})`];
            return "" === ss.layerName ? qs.push("layer") : ss.layerName && qs.push(`layer(${ss.layerName})`), ss.supportsText && qs.push(`supports(${ss.supportsText})`), ss.media.length && qs.push(ss.media.mediaText), qs.join(" ") + ";"
          }(ss)
        } catch (qs) {
          Ms = ss.cssText
        }
        return ss.styleSheet.href ? ls(Ms, ss.styleSheet.href) : Ms
      } {
        let qs = ss.cssText;
        return function(ss) {
          return "selectorText" in ss
        }(ss) && ss.selectorText.includes(":") && (qs = function(ss) {
          const Ms = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ss.replace(Ms, "$1\\$2")
        }(qs)), Ms ? ls(qs, Ms) : qs
      }
    }
    class cs {
      constructor() {
        gs(this, "idNodeMap", new Map), gs(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Ms;
        if (!ss) return -1;
        return (null == (Ms = this.getMeta(ss)) ? void 0 : Ms.id) ?? -1
      }
      Gbs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Ms = this.getId(ss);
        this.idNodeMap.delete(Ms), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Ms) {
        const qs = Ms.id;
        this.idNodeMap.set(qs, ss), this.nodeMetaMap.set(ss, Ms)
      }
      replace(ss, Ms) {
        const qs = this.Gbs(ss);
        if (qs) {
          const ss = this.nodeMetaMap.get(qs);
          ss && this.nodeMetaMap.set(Ms, ss)
        }
        this.idNodeMap.set(ss, Ms)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Ss() {
      return new cs
    }

    function ps(ss) {
      let {
        element: Ms,
        maskInputOptions: qs,
        tagName: Ps,
        type: as,
        value: Ys,
        maskInputFn: bs
      } = ss, gs = Ys || "";
      const vs = as && Hs(as);
      return (qs[Ps.toLowerCase()] || vs && qs[vs]) && (gs = bs ? bs(gs, Ms) : "*".repeat(gs.length)), gs
    }

    function Hs(ss) {
      return ss.toLowerCase()
    }
    const Ks = "__rrweb_original__";

    function ns(ss) {
      const Ms = ss.type;
      return ss.hasAttribute("data-rr-is-password") ? "password" : Ms ? Hs(Ms) : null
    }

    function Is(ss, Ms) {
      let qs;
      try {
        qs = new URL(ss, Ms ?? window.location.href)
      } catch (as) {
        return null
      }
      const Ps = qs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Ps ? void 0 : Ps[1]) ?? null
    }
    const ks = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      xs = /^(?:[a-z+]+:)?\/\//i,
      Ls = /^www\..*/i,
      Ts = /^(data:)([^,]*),(.*)/i;

    function ls(ss, Ms) {
      return (ss || "").replace(ks, ((ss, qs, Ps, as, Ys, bs) => {
        const gs = Ps || Ys || bs,
          vs = qs || as || "";
        if (!gs) return ss;
        if (xs.test(gs) || Ls.test(gs)) return `url(${vs}${gs}${vs})`;
        if (Ts.test(gs)) return `url(${vs}${gs}${vs})`;
        if ("/" === gs[0]) return `url(${vs}${function(ss){let Ms="";return Ms=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Ms=Ms.split("?")[0],Ms}(Ms)+gs}${vs})`;
        const Fs = gs.split("#")[0],
          zs = gs.substring(Fs.length),
          Xs = Ms.split("#")[0].split("/"),
          ds = Fs.split("/");
        Xs.pop();
        for (const Ms of ds) "." !== Ms && (".." === Ms ? Xs.pop() : Xs.push(Ms));
        return `url(${vs}${Xs.join("/")}${zs}${vs})`
      }))
    }
    const As = "(?:/\\*[^*]*\\*/)|[\\s;]",
      fs = new RegExp(`${As}|\\b(0)px?`, "g"),
      Rs = new RegExp(As, "g");

    function ys(ss) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ss.replace(Rs, "") : ss.replace(fs, "$1")
    }

    function Cs(ss, Ms) {
      return function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = Array.from(Ms.childNodes),
          as = [];
        let Ys = 0;
        if (Ps.length > 1 && ss && "string" === typeof ss) {
          let Ms = ys(ss, qs);
          const bs = Ms.length / ss.length;
          for (let gs = 1; gs < Ps.length; gs++)
            if (Ps[gs].textContent && "string" === typeof Ps[gs].textContent) {
              const vs = ys(Ps[gs].textContent, qs),
                Fs = 100;
              let zs = 3;
              for (; zs < vs.length && (vs[zs].match(/[a-zA-Z0-9]/) || -1 !== vs.indexOf(vs.substring(0, zs), 1)); zs++);
              for (; zs < vs.length; zs++) {
                let Xs = vs.substring(0, zs),
                  ds = Ms.split(Xs),
                  os = -1;
                if (2 === ds.length) os = ds[0].length;
                else if (ds.length > 2 && "" === ds[0] && "" !== Ps[gs - 1].textContent) os = Ms.indexOf(Xs, 1);
                else if (1 === ds.length) {
                  if (Xs = Xs.substring(0, Xs.length - 1), ds = Ms.split(Xs), ds.length <= 1) return as.push(ss), as;
                  zs = Fs + 1
                } else zs === vs.length - 1 && (os = Ms.indexOf(Xs));
                if (ds.length >= 2 && zs > Fs) {
                  const ss = Ps[gs - 1].textContent;
                  if (ss && "string" === typeof ss) {
                    const qs = ys(ss).length;
                    os = Ms.indexOf(Xs, qs)
                  } - 1 === os && (os = ds[0].length)
                }
                if (-1 !== os) {
                  let gs = Math.floor(os / bs);
                  for (; gs > 0 && gs < ss.length;) {
                    if (Ys += 1, Ys > 50 * Ps.length) return as.push(ss), as;
                    const vs = ys(ss.substring(0, gs), qs);
                    if (vs.length === os) {
                      as.push(ss.substring(0, gs)), ss = ss.substring(gs), Ms = Ms.substring(os);
                      break
                    }
                    vs.length < os ? gs += Math.max(1, Math.floor((os - vs.length) / bs)) : gs -= Math.max(1, Math.floor((vs.length - os) * bs))
                  }
                  break
                }
              }
            }
        }
        return as.push(ss), as
      }(ss, Ms).join("/* rr_split */")
    }
    let es = 1;
    const hs = new RegExp("[^a-z0-9-_:]");

    function Ns() {
      return es++
    }
    let us, Vs;
    const ws = /^[^ \t\n\r\u000c]+/,
      rs = /^[, \t\n\r\u000c]+/;
    const ms = new WeakMap;

    function sM(ss, Ms) {
      return Ms && "" !== Ms.trim() ? qM(ss, Ms) : Ms
    }

    function MM(ss) {
      return Boolean("svg" === ss.tagName || ss.ownerSVGElement)
    }

    function qM(ss, Ms) {
      let qs = ms.get(ss);
      if (qs || (qs = ss.createElement("a"), ms.set(ss, qs)), Ms) {
        if (Ms.startsWith("blob:") || Ms.startsWith("data:")) return Ms
      } else Ms = "";
      return qs.setAttribute("href", Ms), qs.href
    }

    function PM(ss, Ms, qs, Ps) {
      return Ps ? "src" === qs || "href" === qs && ("use" !== Ms || "#" !== Ps[0]) || "xlink:href" === qs && "#" !== Ps[0] || "background" === qs && ["table", "td", "th"].includes(Ms) ? sM(ss, Ps) : "srcset" === qs ? function(ss, Ms) {
        if ("" === Ms.trim()) return Ms;
        let qs = 0;

        function Ps(ss) {
          let Ps;
          const as = ss.exec(Ms.substring(qs));
          return as ? (Ps = as[0], qs += Ps.length, Ps) : ""
        }
        const as = [];
        for (; Ps(rs), !(qs >= Ms.length);) {
          let Ys = Ps(ws);
          if ("," === Ys.slice(-1)) Ys = sM(ss, Ys.substring(0, Ys.length - 1)), as.push(Ys);
          else {
            let Ps = "";
            Ys = sM(ss, Ys);
            let bs = !1;
            for (;;) {
              const ss = Ms.charAt(qs);
              if ("" === ss) {
                as.push((Ys + Ps).trim());
                break
              }
              if (bs) ")" === ss && (bs = !1);
              else {
                if ("," === ss) {
                  qs += 1, as.push((Ys + Ps).trim());
                  break
                }
                "(" === ss && (bs = !0)
              }
              Ps += ss, qs += 1
            }
          }
        }
        return as.join(", ")
      }(ss, Ps) : "style" === qs ? ls(Ps, qM(ss)) : "object" === Ms && "data" === qs ? sM(ss, Ps) : Ps : Ps
    }

    function aM(ss, Ms, qs) {
      return ["video", "audio"].includes(ss) && "autoplay" === Hs(Ms)
    }

    function YM(ss, Ms, qs) {
      if (!ss) return !1;
      if (ss.nodeType !== ss.ELEMENT_NODE) return !!qs && YM(Gs.parentNode(ss), Ms, qs);
      for (let Ps = ss.classList.length; Ps--;) {
        const qs = ss.classList[Ps];
        if (Ms.test(qs)) return !0
      }
      return !!qs && YM(Gs.parentNode(ss), Ms, qs)
    }

    function bM(ss, Ms, qs, Ps) {
      let as;
      if (Zs(ss)) {
        if (as = ss, !Gs.childNodes(as).length) return !1
      } else {
        if (null === Gs.parentElement(ss)) return !1;
        as = Gs.parentElement(ss)
      }
      try {
        if ("string" === typeof Ms) {
          if (Ps) {
            if (as.closest(`.${Ms}`)) return !0
          } else if (as.classList.contains(Ms)) return !0
        } else if (YM(as, Ms, Ps)) return !0;
        if (qs)
          if (Ps) {
            if (as.closest(qs)) return !0
          } else if (as.matches(qs)) return !0
      } catch (Ys) {}
      return !1
    }

    function gM(ss, Ms) {
      const {
        doc: qs,
        mirror: Ps,
        blockClass: as,
        blockSelector: Ys,
        needsMask: bs,
        inlineStylesheet: gs,
        maskInputOptions: Fs = {},
        maskTextFn: zs,
        maskInputFn: Xs,
        dataURLOptions: ds = {},
        inlineImages: os,
        recordCanvas: Bs,
        keepIframeSrcFn: Os,
        newlyAddedElement: is = !1,
        cssCaptured: Ds = !1
      } = Ms, ts = function(ss, Ms) {
        if (!Ms.hasNode(ss)) return;
        const qs = Ms.getId(ss);
        return 1 === qs ? void 0 : qs
      }(qs, Ps);
      switch (ss.nodeType) {
        case ss.DOCUMENT_NODE:
          return "CSS1Compat" !== ss.compatMode ? {
            type: vs.Document,
            childNodes: [],
            compatMode: ss.compatMode
          } : {
            type: vs.Document,
            childNodes: []
          };
        case ss.DOCUMENT_TYPE_NODE:
          return {
            type: vs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: ts
          };
        case ss.ELEMENT_NODE:
          return function(ss, Ms) {
            const {
              doc: qs,
              blockClass: Ps,
              blockSelector: as,
              inlineStylesheet: Ys,
              maskInputOptions: bs = {},
              maskInputFn: gs,
              dataURLOptions: Fs = {},
              inlineImages: zs,
              recordCanvas: Xs,
              keepIframeSrcFn: ds,
              newlyAddedElement: os = !1,
              rootId: Bs
            } = Ms, Os = function(ss, Ms, qs) {
              try {
                if ("string" === typeof Ms) {
                  if (ss.classList.contains(Ms)) return !0
                } else
                  for (let qs = ss.classList.length; qs--;) {
                    const Ps = ss.classList[qs];
                    if (Ms.test(Ps)) return !0
                  }
                if (qs) return ss.matches(qs)
              } catch (Ps) {}
              return !1
            }(ss, Ps, as), is = function(ss) {
              if (ss instanceof HTMLFormElement) return "form";
              const Ms = Hs(ss.tagName);
              return hs.test(Ms) ? "div" : Ms
            }(ss);
            let Ds = {};
            const ts = ss.attributes.length;
            for (let vs = 0; vs < ts; vs++) {
              const Ms = ss.attributes[vs];
              aM(is, Ms.name, Ms.value) || (Ds[Ms.name] = PM(qs, is, Hs(Ms.name), Ms.value))
            }
            if ("link" === is && Ys) {
              const Ms = Array.from(qs.styleSheets).find((Ms => Ms.href === ss.href));
              let Ps = null;
              Ms && (Ps = Ws(Ms)), Ps && (delete Ds.rel, delete Ds.href, Ds._cssText = Ps)
            }
            if ("style" === is && ss.sheet) {
              let Ms = Ws(ss.sheet);
              Ms && (ss.childNodes.length > 1 && (Ms = Cs(Ms, ss)), Ds._cssText = Ms)
            }
            if (["input", "textarea", "select"].includes(is)) {
              const Ms = ss.value,
                qs = ss.checked;
              "radio" !== Ds.type && "checkbox" !== Ds.type && "submit" !== Ds.type && "button" !== Ds.type && Ms ? Ds.value = ps({
                element: ss,
                type: ns(ss),
                tagName: is,
                value: Ms,
                maskInputOptions: bs,
                maskInputFn: gs
              }) : qs && (Ds.checked = qs)
            }
            "option" === is && (ss.selected && !bs.select ? Ds.selected = !0 : delete Ds.selected);
            "dialog" === is && ss.open && (Ds.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === is && Xs)
              if ("2d" === ss.__context)(function(ss) {
                const Ms = ss.getContext("2d");
                if (!Ms) return !0;
                for (let qs = 0; qs < ss.width; qs += 50)
                  for (let Ps = 0; Ps < ss.height; Ps += 50) {
                    const as = Ms.getImageData,
                      Ys = Ks in as ? as[Ks] : as;
                    if (new Uint32Array(Ys.call(Ms, qs, Ps, Math.min(50, ss.width - qs), Math.min(50, ss.height - Ps)).data.buffer).some((ss => 0 !== ss))) return !1
                  }
                return !0
              })(ss) || (Ds.rr_dataURL = ss.toDataURL(Fs.type, Fs.quality));
              else if (!("__context" in ss)) {
              const Ms = ss.toDataURL(Fs.type, Fs.quality),
                Ps = qs.createElement("canvas");
              Ps.width = ss.width, Ps.height = ss.height;
              Ms !== Ps.toDataURL(Fs.type, Fs.quality) && (Ds.rr_dataURL = Ms)
            }
            if ("img" === is && zs) {
              us || (us = qs.createElement("canvas"), Vs = us.getContext("2d"));
              const Ms = ss,
                Ps = Ms.currentSrc || Ms.getAttribute("src") || "<unknown-src>",
                as = Ms.crossOrigin,
                Ys = () => {
                  Ms.removeEventListener("load", Ys);
                  try {
                    us.width = Ms.naturalWidth, us.height = Ms.naturalHeight, Vs.drawImage(Ms, 0, 0), Ds.rr_dataURL = us.toDataURL(Fs.type, Fs.quality)
                  } catch (ss) {
                    if ("anonymous" !== Ms.crossOrigin) return Ms.crossOrigin = "anonymous", void(Ms.complete && 0 !== Ms.naturalWidth ? Ys() : Ms.addEventListener("load", Ys));
                    console.warn(`Cannot inline img src=${Ps}! Error: ${ss}`)
                  }
                  "anonymous" === Ms.crossOrigin && (as ? Ds.crossOrigin = as : Ms.removeAttribute("crossorigin"))
                };
              Ms.complete && 0 !== Ms.naturalWidth ? Ys() : Ms.addEventListener("load", Ys)
            }
            if (["audio", "video"].includes(is)) {
              const Ms = Ds;
              Ms.rr_mediaState = ss.paused ? "paused" : "played", Ms.rr_mediaCurrentTime = ss.currentTime, Ms.rr_mediaPlaybackRate = ss.playbackRate, Ms.rr_mediaMuted = ss.muted, Ms.rr_mediaLoop = ss.loop, Ms.rr_mediaVolume = ss.volume
            }
            os || (ss.scrollLeft && (Ds.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (Ds.rr_scrollTop = ss.scrollTop));
            if (Os) {
              const {
                width: Ms,
                height: qs
              } = ss.getBoundingClientRect();
              Ds = {
                class: Ds.class,
                rr_width: `${Ms}px`,
                rr_height: `${qs}px`
              }
            }
            "iframe" !== is || ds(Ds.src) || (ss.contentDocument || (Ds.rr_src = Ds.src), delete Ds.src);
            let Gs;
            try {
              customElements.get(is) && (Gs = !0)
            } catch (Zs) {}
            return {
              type: vs.Element,
              tagName: is,
              attributes: Ds,
              childNodes: [],
              isSVG: MM(ss) || void 0,
              needBlock: Os,
              rootId: Bs,
              isCustom: Gs
            }
          }(ss, {
            doc: qs,
            blockClass: as,
            blockSelector: Ys,
            inlineStylesheet: gs,
            maskInputOptions: Fs,
            maskInputFn: Xs,
            dataURLOptions: ds,
            inlineImages: os,
            recordCanvas: Bs,
            keepIframeSrcFn: Os,
            newlyAddedElement: is,
            rootId: ts
          });
        case ss.TEXT_NODE:
          return function(ss, Ms) {
            const {
              needsMask: qs,
              maskTextFn: Ps,
              rootId: as,
              cssCaptured: Ys
            } = Ms, bs = Gs.parentNode(ss), gs = bs && bs.tagName;
            let Fs = "";
            const zs = "STYLE" === gs || void 0,
              Xs = "SCRIPT" === gs || void 0;
            Xs ? Fs = "SCRIPT_PLACEHOLDER" : Ys || (Fs = Gs.textContent(ss), zs && Fs && (Fs = ls(Fs, qM(Ms.doc))));
            !zs && !Xs && Fs && qs && (Fs = Ps ? Ps(Fs, Gs.parentElement(ss)) : Fs.replace(/[\S]/g, "*"));
            return {
              type: vs.Text,
              textContent: Fs || "",
              rootId: as
            }
          }(ss, {
            doc: qs,
            needsMask: bs,
            maskTextFn: zs,
            rootId: ts,
            cssCaptured: Ds
          });
        case ss.CDATA_SECTION_NODE:
          return {
            type: vs.CDATA, textContent: "", rootId: ts
          };
        case ss.COMMENT_NODE:
          return {
            type: vs.Comment, textContent: Gs.textContent(ss) || "", rootId: ts
          };
        default:
          return !1
      }
    }

    function vM(ss) {
      return void 0 === ss || null === ss ? "" : ss.toLowerCase()
    }

    function FM(ss) {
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

    function zM(ss, Ms) {
      const {
        doc: qs,
        mirror: Ps,
        blockClass: as,
        blockSelector: Ys,
        maskTextClass: bs,
        maskTextSelector: gs,
        skipChild: Fs = !1,
        inlineStylesheet: zs = !0,
        maskInputOptions: Xs = {},
        maskTextFn: ds,
        maskInputFn: os,
        slimDOMOptions: Bs,
        dataURLOptions: Os = {},
        inlineImages: is = !1,
        recordCanvas: Ds = !1,
        onSerialize: ts,
        onIframeLoad: Ws,
        iframeLoadTimeout: Es = 5e3,
        onStylesheetLoad: cs,
        stylesheetLoadTimeout: Ss = 5e3,
        keepIframeSrcFn: ps = () => !1,
        newlyAddedElement: Hs = !1,
        cssCaptured: Ks = !1
      } = Ms;
      let {
        needsMask: ns
      } = Ms, {
        preserveWhiteSpace: ks = !0
      } = Ms;
      if (!ns) {
        ns = bM(ss, bs, gs, void 0 === ns)
      }
      const xs = gM(ss, {
        doc: qs,
        mirror: Ps,
        blockClass: as,
        blockSelector: Ys,
        needsMask: ns,
        inlineStylesheet: zs,
        maskInputOptions: Xs,
        maskTextFn: ds,
        maskInputFn: os,
        dataURLOptions: Os,
        inlineImages: is,
        recordCanvas: Ds,
        keepIframeSrcFn: ps,
        newlyAddedElement: Hs,
        cssCaptured: Ks
      });
      if (!xs) return console.warn(ss, "not serialized"), null;
      let Ls;
      Ls = Ps.hasNode(ss) ? Ps.getId(ss) : function(ss, Ms) {
        if (Ms.comment && ss.type === vs.Comment) return !0;
        if (ss.type === vs.Element) {
          if (Ms.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === Is(ss.attributes.href))) return !0;
          if (Ms.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (vM(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === vM(ss.attributes.name) || "icon" === vM(ss.attributes.rel) || "apple-touch-icon" === vM(ss.attributes.rel) || "shortcut icon" === vM(ss.attributes.rel)))) return !0;
          if ("meta" === ss.tagName) {
            if (Ms.headMetaDescKeywords && vM(ss.attributes.name).match(/^description|keywords$/)) return !0;
            if (Ms.headMetaSocial && (vM(ss.attributes.property).match(/^(og|twitter|fb):/) || vM(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === vM(ss.attributes.name))) return !0;
            if (Ms.headMetaRobots && ("robots" === vM(ss.attributes.name) || "googlebot" === vM(ss.attributes.name) || "bingbot" === vM(ss.attributes.name))) return !0;
            if (Ms.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
            if (Ms.headMetaAuthorship && ("author" === vM(ss.attributes.name) || "generator" === vM(ss.attributes.name) || "framework" === vM(ss.attributes.name) || "publisher" === vM(ss.attributes.name) || "progid" === vM(ss.attributes.name) || vM(ss.attributes.property).match(/^article:/) || vM(ss.attributes.property).match(/^product:/))) return !0;
            if (Ms.headMetaVerification && ("google-site-verification" === vM(ss.attributes.name) || "yandex-verification" === vM(ss.attributes.name) || "csrf-token" === vM(ss.attributes.name) || "p:domain_verify" === vM(ss.attributes.name) || "verify-v1" === vM(ss.attributes.name) || "verification" === vM(ss.attributes.name) || "shopify-checkout-api-token" === vM(ss.attributes.name))) return !0
          }
        }
        return !1
      }(xs, Bs) || !ks && xs.type === vs.Text && !xs.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ns();
      const Ts = Object.assign(xs, {
        id: Ls
      });
      if (Ps.add(ss, Ts), -2 === Ls) return null;
      ts && ts(ss);
      let ls = !Fs;
      if (Ts.type === vs.Element) {
        ls = ls && !Ts.needBlock, delete Ts.needBlock;
        const Ms = Gs.shadowRoot(ss);
        Ms && Qs(Ms) && (Ts.isShadowHost = !0)
      }
      if ((Ts.type === vs.Document || Ts.type === vs.Element) && ls) {
        Bs.headWhitespace && Ts.type === vs.Element && "head" === Ts.tagName && (ks = !1);
        const Ms = {
          doc: qs,
          mirror: Ps,
          blockClass: as,
          blockSelector: Ys,
          needsMask: ns,
          maskTextClass: bs,
          maskTextSelector: gs,
          skipChild: Fs,
          inlineStylesheet: zs,
          maskInputOptions: Xs,
          maskTextFn: ds,
          maskInputFn: os,
          slimDOMOptions: Bs,
          dataURLOptions: Os,
          inlineImages: is,
          recordCanvas: Ds,
          preserveWhiteSpace: ks,
          onSerialize: ts,
          onIframeLoad: Ws,
          iframeLoadTimeout: Es,
          onStylesheetLoad: cs,
          stylesheetLoadTimeout: Ss,
          keepIframeSrcFn: ps,
          cssCaptured: !1
        };
        if (Ts.type === vs.Element && "textarea" === Ts.tagName && void 0 !== Ts.attributes.value);
        else {
          Ts.type === vs.Element && void 0 !== Ts.attributes._cssText && "string" === typeof Ts.attributes._cssText && (Ms.cssCaptured = !0);
          for (const qs of Array.from(Gs.childNodes(ss))) {
            const ss = zM(qs, Ms);
            ss && Ts.childNodes.push(ss)
          }
        }
        let Us = null;
        if (Zs(ss) && (Us = Gs.shadowRoot(ss)))
          for (const ss of Array.from(Gs.childNodes(Us))) {
            const qs = zM(ss, Ms);
            qs && (Qs(Us) && (qs.isShadow = !0), Ts.childNodes.push(qs))
          }
      }
      const As = Gs.parentNode(ss);
      return As && Us(As) && Qs(As) && (Ts.isShadow = !0), Ts.type === vs.Element && "iframe" === Ts.tagName && function(ss, Ms, qs) {
        const Ps = ss.contentWindow;
        if (!Ps) return;
        let as, Ys = !1;
        try {
          as = Ps.document.readyState
        } catch (gs) {
          return
        }
        if ("complete" !== as) {
          const Ps = setTimeout((() => {
            Ys || (Ms(), Ys = !0)
          }), qs);
          return void ss.addEventListener("load", (() => {
            clearTimeout(Ps), Ys = !0, Ms()
          }))
        }
        const bs = "about:blank";
        if (Ps.location.href !== bs || ss.src === bs || "" === ss.src) return setTimeout(Ms, 0), ss.addEventListener("load", Ms);
        ss.addEventListener("load", Ms)
      }(ss, (() => {
        const Ms = ss.contentDocument;
        if (Ms && Ws) {
          const qs = zM(Ms, {
            doc: Ms,
            mirror: Ps,
            blockClass: as,
            blockSelector: Ys,
            needsMask: ns,
            maskTextClass: bs,
            maskTextSelector: gs,
            skipChild: !1,
            inlineStylesheet: zs,
            maskInputOptions: Xs,
            maskTextFn: ds,
            maskInputFn: os,
            slimDOMOptions: Bs,
            dataURLOptions: Os,
            inlineImages: is,
            recordCanvas: Ds,
            preserveWhiteSpace: ks,
            onSerialize: ts,
            onIframeLoad: Ws,
            iframeLoadTimeout: Es,
            onStylesheetLoad: cs,
            stylesheetLoadTimeout: Ss,
            keepIframeSrcFn: ps
          });
          qs && Ws(ss, qs)
        }
      }), Es), Ts.type === vs.Element && "link" === Ts.tagName && "string" === typeof Ts.attributes.rel && ("stylesheet" === Ts.attributes.rel || "preload" === Ts.attributes.rel && "string" === typeof Ts.attributes.href && "css" === Is(Ts.attributes.href)) && function(ss, Ms, qs) {
        let Ps, as = !1;
        try {
          Ps = ss.sheet
        } catch (bs) {
          return
        }
        if (Ps) return;
        const Ys = setTimeout((() => {
          as || (Ms(), as = !0)
        }), qs);
        ss.addEventListener("load", (() => {
          clearTimeout(Ys), as = !0, Ms()
        }))
      }(ss, (() => {
        if (cs) {
          const Ms = zM(ss, {
            doc: qs,
            mirror: Ps,
            blockClass: as,
            blockSelector: Ys,
            needsMask: ns,
            maskTextClass: bs,
            maskTextSelector: gs,
            skipChild: !1,
            inlineStylesheet: zs,
            maskInputOptions: Xs,
            maskTextFn: ds,
            maskInputFn: os,
            slimDOMOptions: Bs,
            dataURLOptions: Os,
            inlineImages: is,
            recordCanvas: Ds,
            preserveWhiteSpace: ks,
            onSerialize: ts,
            onIframeLoad: Ws,
            iframeLoadTimeout: Es,
            onStylesheetLoad: cs,
            stylesheetLoadTimeout: Ss,
            keepIframeSrcFn: ps
          });
          Ms && cs(ss, Ms)
        }
      }), Ss), Ts
    }
    const XM = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      dM = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ss) {
            ss.params.match(XM) && (ss.params = ss.params.replace(XM, "$1-$2"))
          }
        })
      },
      oM = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ss = [];
          return {
            Rule: function(Ms) {
              -1 === ss.indexOf(Ms) && (ss.push(Ms), Ms.selectors.forEach((function(ss) {
                ss.includes(":hover") && (Ms.selector += ",\n" + ss.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function BM(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function OM(ss) {
      if (ss.__esModule) return ss;
      var Ms = ss.default;
      if ("function" == typeof Ms) {
        var qs = function ss() {
          return this instanceof ss ? Reflect.construct(Ms, arguments, this.constructor) : Ms.apply(this, arguments)
        };
        qs.prototype = Ms.prototype
      } else qs = {};
      return Object.defineProperty(qs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(Ms) {
        var Ps = Object.getOwnPropertyDescriptor(ss, Ms);
        Object.defineProperty(qs, Ms, Ps.get ? Ps : {
          enumerable: !0,
          get: function() {
            return ss[Ms]
          }
        })
      })), qs
    }
    var JM, iM = {
      exports: {}
    };

    function DM() {
      if (JM) return iM.exports;
      JM = 1;
      var ss = String,
        Ms = function() {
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
      return iM.exports = Ms(), iM.exports.createColors = Ms, iM.exports
    }
    const tM = OM(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var GM, ZM;

    function UM() {
      if (ZM) return GM;
      ZM = 1;
      let ss = DM(),
        Ms = tM;
      class qs extends Error {
        constructor(ss, Ms, Ps, as, Ys, bs) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Ys && (this.file = Ys), as && (this.source = as), bs && (this.plugin = bs), "undefined" !== typeof Ms && "undefined" !== typeof Ps && ("number" === typeof Ms ? (this.line = Ms, this.column = Ps) : (this.line = Ms.line, this.column = Ms.column, this.endLine = Ps.line, this.endColumn = Ps.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, qs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(qs) {
          if (!this.source) return "";
          let Ps = this.source;
          null == qs && (qs = ss.isColorSupported), Ms && qs && (Ps = Ms(Ps));
          let as, Ys, bs = Ps.split(/\r?\n/),
            gs = Math.max(this.line - 3, 0),
            vs = Math.min(this.line + 2, bs.length),
            Fs = String(vs).length;
          if (qs) {
            let {
              bold: Ms,
              gray: qs,
              red: Ps
            } = ss.createColors(!0);
            as = ss => Ms(Ps(ss)), Ys = ss => qs(ss)
          } else as = Ys = ss => ss;
          return bs.slice(gs, vs).map(((ss, Ms) => {
            let qs = gs + 1 + Ms,
              Ps = " " + (" " + qs).slice(-Fs) + " | ";
            if (qs === this.line) {
              let Ms = Ys(Ps.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return as(">") + Ys(Ps) + ss + "\n " + Ms + as("^")
            }
            return " " + Ys(Ps) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return GM = qs, qs.default = qs, GM
    }
    var QM, WM, EM, cM, SM, pM, HM, KM, nM, IM, kM, xM, LM, TM, lM, AM, fM, RM, yM, CM, eM, hM, NM, uM, VM, wM, rM, jM, mM, sq, Mq, qq, Pq, aq, Yq, bq, gq, vq, Fq, zq, Xq, dq, oq, Bq, Oq, Jq, iq, Dq, tq, Gq, Zq, Uq, Qq, Wq = {};

    function Eq() {
      return QM || (QM = 1, Wq.isClean = Symbol("isClean"), Wq.my = Symbol("my")), Wq
    }

    function cq() {
      if (EM) return WM;
      EM = 1;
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
      class Ms {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, Ms) {
          let qs = "@" + ss.name,
            Ps = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? qs += ss.raws.afterName : Ps && (qs += " "), ss.nodes) this.block(ss, qs + Ps);
          else {
            let as = (ss.raws.between || "") + (Ms ? ";" : "");
            this.builder(qs + Ps + as, ss)
          }
        }
        beforeAfter(ss, Ms) {
          let qs;
          qs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Ms ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let Ps = ss.parent,
            as = 0;
          for (; Ps && "root" !== Ps.type;) as += 1, Ps = Ps.parent;
          if (qs.includes("\n")) {
            let Ms = this.raw(ss, null, "indent");
            if (Ms.length)
              for (let ss = 0; ss < as; ss++) qs += Ms
          }
          return qs
        }
        block(ss, Ms) {
          let qs, Ps = this.raw(ss, "between", "beforeOpen");
          this.builder(Ms + Ps + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), qs = this.raw(ss, "after")) : qs = this.raw(ss, "after", "emptyBody"), qs && this.builder(qs), this.builder("}", ss, "end")
        }
        body(ss) {
          let Ms = ss.nodes.length - 1;
          for (; Ms > 0 && "comment" === ss.nodes[Ms].type;) Ms -= 1;
          let qs = this.raw(ss, "semicolon");
          for (let Ps = 0; Ps < ss.nodes.length; Ps++) {
            let as = ss.nodes[Ps],
              Ys = this.raw(as, "before");
            Ys && this.builder(Ys), this.stringify(as, Ms !== Ps || qs)
          }
        }
        comment(ss) {
          let Ms = this.raw(ss, "left", "commentLeft"),
            qs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + Ms + ss.text + qs + "*/", ss)
        }
        decl(ss, Ms) {
          let qs = this.raw(ss, "between", "colon"),
            Ps = ss.prop + qs + this.rawValue(ss, "value");
          ss.important && (Ps += ss.raws.important || " !important"), Ms && (Ps += ";"), this.builder(Ps, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(Ms, qs, Ps) {
          let as;
          if (Ps || (Ps = qs), qs && (as = Ms.raws[qs], "undefined" !== typeof as)) return as;
          let Ys = Ms.parent;
          if ("before" === Ps) {
            if (!Ys || "root" === Ys.type && Ys.first === Ms) return "";
            if (Ys && "document" === Ys.type) return ""
          }
          if (!Ys) return ss[Ps];
          let bs = Ms.root();
          if (bs.rawCache || (bs.rawCache = {}), "undefined" !== typeof bs.rawCache[Ps]) return bs.rawCache[Ps];
          if ("before" === Ps || "after" === Ps) return this.beforeAfter(Ms, Ps);
          {
            let ss = "raw" + ((gs = Ps)[0].toUpperCase() + gs.slice(1));
            this[ss] ? as = this[ss](bs, Ms) : bs.walk((ss => {
              if (as = ss.raws[qs], "undefined" !== typeof as) return !1
            }))
          }
          var gs;
          return "undefined" === typeof as && (as = ss[Ps]), bs.rawCache[Ps] = as, as
        }
        rawBeforeClose(ss) {
          let Ms;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Ms = ss.raws.after, Ms.includes("\n") && (Ms = Ms.replace(/[^\n]+$/, "")), !1
          })), Ms && (Ms = Ms.replace(/\S/g, "")), Ms
        }
        rawBeforeComment(ss, Ms) {
          let qs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return qs = ss.raws.before, qs.includes("\n") && (qs = qs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof qs ? qs = this.raw(Ms, null, "beforeDecl") : qs && (qs = qs.replace(/\S/g, "")), qs
        }
        rawBeforeDecl(ss, Ms) {
          let qs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return qs = ss.raws.before, qs.includes("\n") && (qs = qs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof qs ? qs = this.raw(Ms, null, "beforeRule") : qs && (qs = qs.replace(/\S/g, "")), qs
        }
        rawBeforeOpen(ss) {
          let Ms;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (Ms = ss.raws.between, "undefined" !== typeof Ms)) return !1
          })), Ms
        }
        rawBeforeRule(ss) {
          let Ms;
          return ss.walk((qs => {
            if (qs.nodes && (qs.parent !== ss || ss.first !== qs) && "undefined" !== typeof qs.raws.before) return Ms = qs.raws.before, Ms.includes("\n") && (Ms = Ms.replace(/[^\n]+$/, "")), !1
          })), Ms && (Ms = Ms.replace(/\S/g, "")), Ms
        }
        rawColon(ss) {
          let Ms;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return Ms = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), Ms
        }
        rawEmptyBody(ss) {
          let Ms;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (Ms = ss.raws.after, "undefined" !== typeof Ms)) return !1
          })), Ms
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let Ms;
          return ss.walk((qs => {
            let Ps = qs.parent;
            if (Ps && Ps !== ss && Ps.parent && Ps.parent === ss && "undefined" !== typeof qs.raws.before) {
              let ss = qs.raws.before.split("\n");
              return Ms = ss[ss.length - 1], Ms = Ms.replace(/\S/g, ""), !1
            }
          })), Ms
        }
        rawSemicolon(ss) {
          let Ms;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Ms = ss.raws.semicolon, "undefined" !== typeof Ms)) return !1
          })), Ms
        }
        rawValue(ss, Ms) {
          let qs = ss[Ms],
            Ps = ss.raws[Ms];
          return Ps && Ps.value === qs ? Ps.raw : qs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, Ms) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, Ms)
        }
      }
      return WM = Ms, Ms.default = Ms, WM
    }

    function Sq() {
      if (SM) return cM;
      SM = 1;
      let ss = cq();

      function Ms(Ms, qs) {
        new ss(qs).stringify(Ms)
      }
      return cM = Ms, Ms.default = Ms, cM
    }

    function pq() {
      if (HM) return pM;
      HM = 1;
      let {
        isClean: ss,
        my: Ms
      } = Eq(), qs = UM(), Ps = cq(), as = Sq();

      function Ys(ss, Ms) {
        let qs = new ss.constructor;
        for (let Ps in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, Ps)) continue;
          if ("proxyCache" === Ps) continue;
          let as = ss[Ps],
            bs = typeof as;
          "parent" === Ps && "object" === bs ? Ms && (qs[Ps] = Ms) : "source" === Ps ? qs[Ps] = as : Array.isArray(as) ? qs[Ps] = as.map((ss => Ys(ss, qs))) : ("object" === bs && null !== as && (as = Ys(as)), qs[Ps] = as)
        }
        return qs
      }
      class bs {
        constructor() {
          let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[Ms] = !0;
          for (let ss in qs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let Ms of qs[ss]) "function" === typeof Ms.clone ? this.append(Ms.clone()) : this.append(Ms)
            } else this[ss] = qs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let Ms = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Ms.input.from}:${Ms.start.line}:${Ms.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Ms in ss) this[Ms] = ss[Ms];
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
            Ms = Ys(this);
          for (let qs in ss) Ms[qs] = ss[qs];
          return Ms
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ms = this.clone(ss);
          return this.parent.insertAfter(this, Ms), Ms
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ms = this.clone(ss);
          return this.parent.insertBefore(this, Ms), Ms
        }
        error(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: qs,
              start: Ps
            } = this.rangeBy(Ms);
            return this.source.input.error(ss, {
              column: Ps.column,
              line: Ps.line
            }, {
              column: qs.column,
              line: qs.line
            }, Ms)
          }
          return new qs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, Ms) => "proxyOf" === Ms ? ss : "root" === Ms ? () => ss.root().toProxy() : ss[Ms],
            set: (ss, Ms, qs) => (ss[Ms] === qs || (ss[Ms] = qs, "prop" !== Ms && "value" !== Ms && "name" !== Ms && "params" !== Ms && "important" !== Ms && "text" !== Ms || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let Ms = this;
            for (; Ms = Ms.parent;) Ms[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, Ms) {
          let qs = this.source.start;
          if (ss.index) qs = this.positionInside(ss.index, Ms);
          else if (ss.word) {
            let Ps = (Ms = this.toString()).indexOf(ss.word); - 1 !== Ps && (qs = this.positionInside(Ps, Ms))
          }
          return qs
        }
        positionInside(ss, Ms) {
          let qs = Ms || this.toString(),
            Ps = this.source.start.column,
            as = this.source.start.line;
          for (let Ys = 0; Ys < ss; Ys++) "\n" === qs[Ys] ? (Ps = 1, as += 1) : Ps += 1;
          return {
            column: Ps,
            line: as
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let Ms = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            qs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Ms.column + 1,
              line: Ms.line
            };
          if (ss.word) {
            let Ps = this.toString(),
              as = Ps.indexOf(ss.word); - 1 !== as && (Ms = this.positionInside(as, Ps), qs = this.positionInside(as + ss.word.length, Ps))
          } else ss.start ? Ms = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (Ms = this.positionInside(ss.index)), ss.end ? qs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? qs = this.positionInside(ss.endIndex) : ss.index && (qs = this.positionInside(ss.index + 1));
          return (qs.line < Ms.line || qs.line === Ms.line && qs.column <= Ms.column) && (qs = {
            column: Ms.column + 1,
            line: Ms.line
          }), {
            end: qs,
            start: Ms
          }
        }
        raw(ss, Ms) {
          return (new Ps).raw(this, ss, Ms)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Ps = this,
              as = !1;
            for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
            for (let ss of Ms) ss === this ? as = !0 : as ? (this.parent.insertAfter(Ps, ss), Ps = ss) : this.parent.insertBefore(Ps, ss);
            as || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, Ms) {
          let qs = {},
            Ps = null == Ms;
          Ms = Ms || new Map;
          let as = 0;
          for (let Ys in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ys)) continue;
            if ("parent" === Ys || "proxyCache" === Ys) continue;
            let ss = this[Ys];
            if (Array.isArray(ss)) qs[Ys] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Ms) : ss));
            else if ("object" === typeof ss && ss.toJSON) qs[Ys] = ss.toJSON(null, Ms);
            else if ("source" === Ys) {
              let Ps = Ms.get(ss.input);
              null == Ps && (Ps = as, Ms.set(ss.input, as), as++), qs[Ys] = {
                end: ss.end,
                inputId: Ps,
                start: ss.start
              }
            } else qs[Ys] = ss
          }
          return Ps && (qs.inputs = [...Ms.keys()].map((ss => ss.toJSON()))), qs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : as;
          ss.stringify && (ss = ss.stringify);
          let Ms = "";
          return ss(this, (ss => {
            Ms += ss
          })), Ms
        }
        warn(ss, Ms, qs) {
          let Ps = {
            node: this
          };
          for (let as in qs) Ps[as] = qs[as];
          return ss.warn(Ms, Ps)
        }
        get proxyOf() {
          return this
        }
      }
      return pM = bs, bs.default = bs, pM
    }

    function Hq() {
      if (nM) return KM;
      nM = 1;
      let ss = pq();
      class Ms extends ss {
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
      return KM = Ms, Ms.default = Ms, KM
    }

    function Kq() {
      if (kM) return IM;
      kM = 1;
      return IM = {
        nanoid: function() {
          let ss = "",
            Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Ms--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let qs = "",
              Ps = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ms;
            for (; Ps--;) qs += ss[Math.random() * ss.length | 0];
            return qs
          }
        }
      }, IM
    }

    function nq() {
      if (LM) return xM;
      LM = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Ms
      } = tM, {
        existsSync: qs,
        readFileSync: Ps
      } = tM, {
        dirname: as,
        join: Ys
      } = tM;
      class bs {
        constructor(ss, Ms) {
          if (!1 === Ms.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let qs = Ms.map ? Ms.map.prev : void 0,
            Ps = this.loadMap(Ms.from, qs);
          !this.mapFile && Ms.from && (this.mapFile = Ms.from), this.mapFile && (this.root = as(this.mapFile)), Ps && (this.text = Ps)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return Ms = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Ms, "base64").toString() : window.atob(Ms);
          var Ms;
          let qs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + qs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let Ms = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Ms) return;
          let qs = ss.lastIndexOf(Ms.pop()),
            Ps = ss.indexOf("*/", qs);
          qs > -1 && Ps > -1 && (this.annotation = this.getAnnotationURL(ss.substring(qs, Ps)))
        }
        loadFile(ss) {
          if (this.root = as(ss), qs(ss)) return this.mapFile = ss, Ps(ss, "utf-8").toString().trim()
        }
        loadMap(qs, Ps) {
          if (!1 === Ps) return !1;
          if (Ps) {
            if ("string" === typeof Ps) return Ps;
            if ("function" !== typeof Ps) {
              if (Ps instanceof ss) return Ms.fromSourceMap(Ps).toString();
              if (Ps instanceof Ms) return Ps.toString();
              if (this.isMap(Ps)) return JSON.stringify(Ps);
              throw new Error("Unsupported previous source map format: " + Ps.toString())
            } {
              let ss = Ps(qs);
              if (ss) {
                let Ms = this.loadFile(ss);
                if (!Ms) throw new Error("Unable to load previous source map: " + ss.toString());
                return Ms
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return qs && (ss = Ys(as(qs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, Ms) {
          return !!ss && ss.substr(0, Ms.length) === Ms
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return xM = bs, bs.default = bs, xM
    }

    function Iq() {
      if (lM) return TM;
      lM = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Ms
      } = tM, {
        fileURLToPath: qs,
        pathToFileURL: Ps
      } = tM, {
        isAbsolute: as,
        resolve: Ys
      } = tM, {
        nanoid: bs
      } = Kq(), gs = tM, vs = UM(), Fs = nq(), zs = Symbol("fromOffsetCache"), Xs = Boolean(ss && Ms), ds = Boolean(Ys && as);
      class os {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Ms.from && (!ds || /^\w+:\/\//.test(Ms.from) || as(Ms.from) ? this.file = Ms.from : this.file = Ys(Ms.from)), ds && Xs) {
            let ss = new Fs(this.css, Ms);
            if (ss.text) {
              this.map = ss;
              let Ms = ss.consumer().file;
              !this.file && Ms && (this.file = this.mapResolve(Ms))
            }
          }
          this.file || (this.id = "<input css " + bs(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, Ms, qs) {
          let as, Ys, bs, gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Ms && "object" === typeof Ms) {
            let ss = Ms,
              Ps = qs;
            if ("number" === typeof ss.offset) {
              let Ps = this.fromOffset(ss.offset);
              Ms = Ps.line, qs = Ps.col
            } else Ms = ss.line, qs = ss.column;
            if ("number" === typeof Ps.offset) {
              let ss = this.fromOffset(Ps.offset);
              Ys = ss.line, bs = ss.col
            } else Ys = Ps.line, bs = Ps.column
          } else if (!qs) {
            let ss = this.fromOffset(Ms);
            Ms = ss.line, qs = ss.col
          }
          let Fs = this.origin(Ms, qs, Ys, bs);
          return as = Fs ? new vs(ss, void 0 === Fs.endLine ? Fs.line : {
            column: Fs.column,
            line: Fs.line
          }, void 0 === Fs.endLine ? Fs.column : {
            column: Fs.endColumn,
            line: Fs.endLine
          }, Fs.source, Fs.file, gs.plugin) : new vs(ss, void 0 === Ys ? Ms : {
            column: qs,
            line: Ms
          }, void 0 === Ys ? qs : {
            column: bs,
            line: Ys
          }, this.css, this.file, gs.plugin), as.input = {
            column: qs,
            endColumn: bs,
            endLine: Ys,
            line: Ms,
            source: this.css
          }, this.file && (Ps && (as.input.url = Ps(this.file).toString()), as.input.file = this.file), as
        }
        fromOffset(ss) {
          let Ms, qs;
          if (this[zs]) qs = this[zs];
          else {
            let ss = this.css.split("\n");
            qs = new Array(ss.length);
            let Ms = 0;
            for (let Ps = 0, as = ss.length; Ps < as; Ps++) qs[Ps] = Ms, Ms += ss[Ps].length + 1;
            this[zs] = qs
          }
          Ms = qs[qs.length - 1];
          let Ps = 0;
          if (ss >= Ms) Ps = qs.length - 1;
          else {
            let Ms, as = qs.length - 2;
            for (; Ps < as;)
              if (Ms = Ps + (as - Ps >> 1), ss < qs[Ms]) as = Ms - 1;
              else {
                if (!(ss >= qs[Ms + 1])) {
                  Ps = Ms;
                  break
                }
                Ps = Ms + 1
              }
          }
          return {
            col: ss - qs[Ps] + 1,
            line: Ps + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Ys(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, Ms, Ys, bs) {
          if (!this.map) return !1;
          let gs, vs, Fs = this.map.consumer(),
            zs = Fs.originalPositionFor({
              column: Ms,
              line: ss
            });
          if (!zs.source) return !1;
          "number" === typeof Ys && (gs = Fs.originalPositionFor({
            column: bs,
            line: Ys
          })), vs = as(zs.source) ? Ps(zs.source) : new URL(zs.source, this.map.consumer().sourceRoot || Ps(this.map.mapFile));
          let Xs = {
            column: zs.column,
            endColumn: gs && gs.column,
            endLine: gs && gs.line,
            line: zs.line,
            url: vs.toString()
          };
          if ("file:" === vs.protocol) {
            if (!qs) throw new Error("file: protocol is not available in this PostCSS build");
            Xs.file = qs(vs)
          }
          let ds = Fs.sourceContentFor(zs.source);
          return ds && (Xs.source = ds), Xs
        }
        toJSON() {
          let ss = {};
          for (let Ms of ["hasBOM", "css", "file", "id"]) null != this[Ms] && (ss[Ms] = this[Ms]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return TM = os, os.default = os, gs && gs.registerInput && gs.registerInput(os), TM
    }

    function kq() {
      if (fM) return AM;
      fM = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Ms
      } = tM, {
        dirname: qs,
        relative: Ps,
        resolve: as,
        sep: Ys
      } = tM, {
        pathToFileURL: bs
      } = tM, gs = Iq(), vs = Boolean(ss && Ms), Fs = Boolean(qs && as && Ps && Ys);
      return AM = class {
        constructor(ss, Ms, qs, Ps) {
          this.stringify = ss, this.mapOpts = qs.map || {}, this.root = Ms, this.opts = qs, this.css = Ps, this.originalCSS = Ps, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Ms = "\n";
          this.css.includes("\r\n") && (Ms = "\r\n"), this.css += Ms + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let Ms of this.previous()) {
            let Ps, as = this.toUrl(this.path(Ms.file)),
              Ys = Ms.root || qs(Ms.file);
            !1 === this.mapOpts.sourcesContent ? (Ps = new ss(Ms.text), Ps.sourcesContent && (Ps.sourcesContent = null)) : Ps = Ms.consumer(), this.map.applySourceMap(Ps, as, this.toUrl(this.path(Ys)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let Ms = this.root.nodes.length - 1; Ms >= 0; Ms--) ss = this.root.nodes[Ms], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Ms)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Fs && vs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (Ms => {
              ss += Ms
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = Ms.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Ms({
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
          this.css = "", this.map = new Ms({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, qs, Ps = 1,
            as = 1,
            Ys = "<no source>",
            bs = {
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
          this.stringify(this.root, ((Ms, gs, vs) => {
            if (this.css += Ms, gs && "end" !== vs && (bs.generated.line = Ps, bs.generated.column = as - 1, gs.source && gs.source.start ? (bs.source = this.sourcePath(gs), bs.original.line = gs.source.start.line, bs.original.column = gs.source.start.column - 1, this.map.addMapping(bs)) : (bs.source = Ys, bs.original.line = 1, bs.original.column = 0, this.map.addMapping(bs))), ss = Ms.match(/\n/g), ss ? (Ps += ss.length, qs = Ms.lastIndexOf("\n"), as = Ms.length - qs) : as += Ms.length, gs && "start" !== vs) {
              let ss = gs.parent || {
                raws: {}
              };
              ("decl" === gs.type || "atrule" === gs.type && !gs.nodes) && gs === ss.last && !ss.raws.semicolon || (gs.source && gs.source.end ? (bs.source = this.sourcePath(gs), bs.original.line = gs.source.end.line, bs.original.column = gs.source.end.column - 1, bs.generated.line = Ps, bs.generated.column = as - 2, this.map.addMapping(bs)) : (bs.source = Ys, bs.original.line = 1, bs.original.column = 0, bs.generated.line = Ps, bs.generated.column = as - 1, this.map.addMapping(bs)))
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
          let Ms = this.memoizedPaths.get(ss);
          if (Ms) return Ms;
          let Ys = this.opts.to ? qs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ys = qs(as(Ys, this.mapOpts.annotation)));
          let bs = Ps(Ys, ss);
          return this.memoizedPaths.set(ss, bs), bs
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let Ms = ss.source.input.map;
                this.previousMaps.includes(Ms) || this.previousMaps.push(Ms)
              }
            }));
            else {
              let ss = new gs(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((Ms => {
            if (Ms.source) {
              let qs = Ms.source.input.from;
              if (qs && !ss[qs]) {
                ss[qs] = !0;
                let Ps = this.usesFileUrls ? this.toFileUrl(qs) : this.toUrl(this.path(qs));
                this.map.setSourceContent(Ps, Ms.source.input.css)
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
          let Ms = this.memoizedFileURLs.get(ss);
          if (Ms) return Ms;
          if (bs) {
            let Ms = bs(ss).toString();
            return this.memoizedFileURLs.set(ss, Ms), Ms
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let Ms = this.memoizedURLs.get(ss);
          if (Ms) return Ms;
          "\\" === Ys && (ss = ss.replace(/\\/g, "/"));
          let qs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, qs), qs
        }
      }
    }

    function xq() {
      if (yM) return RM;
      yM = 1;
      let ss = pq();
      class Ms extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return RM = Ms, Ms.default = Ms, RM
    }

    function Lq() {
      if (eM) return CM;
      eM = 1;
      let ss, Ms, qs, Ps, {
          isClean: as,
          my: Ys
        } = Eq(),
        bs = Hq(),
        gs = xq(),
        vs = pq();

      function Fs(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = Fs(ss.nodes)), delete ss.source, ss)))
      }

      function zs(ss) {
        if (ss[as] = !1, ss.proxyOf.nodes)
          for (let Ms of ss.proxyOf.nodes) zs(Ms)
      }
      class Xs extends vs {
        append() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          for (let Ps of Ms) {
            let ss = this.normalize(Ps, this.last);
            for (let Ms of ss) this.proxyOf.nodes.push(Ms)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let Ms of this.nodes) Ms.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let Ms, qs, Ps = this.getIterator();
          for (; this.indexes[Ps] < this.proxyOf.nodes.length && (Ms = this.indexes[Ps], qs = ss(this.proxyOf.nodes[Ms], Ms), !1 !== qs);) this.indexes[Ps] += 1;
          return delete this.indexes[Ps], qs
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
            get: (ss, Ms) => "proxyOf" === Ms ? ss : ss[Ms] ? "each" === Ms || "string" === typeof Ms && Ms.startsWith("walk") ? function() {
              for (var qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
              return ss[Ms](...Ps.map((ss => "function" === typeof ss ? (Ms, qs) => ss(Ms.toProxy(), qs) : ss)))
            } : "every" === Ms || "some" === Ms ? qs => ss[Ms]((function(ss) {
              for (var Ms = arguments.length, Ps = new Array(Ms > 1 ? Ms - 1 : 0), as = 1; as < Ms; as++) Ps[as - 1] = arguments[as];
              return qs(ss.toProxy(), ...Ps)
            })) : "root" === Ms ? () => ss.root().toProxy() : "nodes" === Ms ? ss.nodes.map((ss => ss.toProxy())) : "first" === Ms || "last" === Ms ? ss[Ms].toProxy() : ss[Ms] : ss[Ms],
            set: (ss, Ms, qs) => (ss[Ms] === qs || (ss[Ms] = qs, "name" !== Ms && "params" !== Ms && "selector" !== Ms || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, Ms) {
          let qs, Ps = this.index(ss),
            as = this.normalize(Ms, this.proxyOf.nodes[Ps]).reverse();
          Ps = this.index(ss);
          for (let Ys of as) this.proxyOf.nodes.splice(Ps + 1, 0, Ys);
          for (let Ys in this.indexes) qs = this.indexes[Ys], Ps < qs && (this.indexes[Ys] = qs + as.length);
          return this.markDirty(), this
        }
        insertBefore(ss, Ms) {
          let qs, Ps = this.index(ss),
            as = 0 === Ps && "prepend",
            Ys = this.normalize(Ms, this.proxyOf.nodes[Ps], as).reverse();
          Ps = this.index(ss);
          for (let bs of Ys) this.proxyOf.nodes.splice(Ps, 0, bs);
          for (let bs in this.indexes) qs = this.indexes[bs], Ps <= qs && (this.indexes[bs] = qs + Ys.length);
          return this.markDirty(), this
        }
        normalize(Ps, vs) {
          if ("string" === typeof Ps) Ps = Fs(ss(Ps).nodes);
          else if ("undefined" === typeof Ps) Ps = [];
          else if (Array.isArray(Ps)) {
            Ps = Ps.slice(0);
            for (let ss of Ps) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === Ps.type && "document" !== this.type) {
            Ps = Ps.nodes.slice(0);
            for (let ss of Ps) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (Ps.type) Ps = [Ps];
          else if (Ps.prop) {
            if ("undefined" === typeof Ps.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Ps.value && (Ps.value = String(Ps.value)), Ps = [new bs(Ps)]
          } else if (Ps.selector) Ps = [new Ms(Ps)];
          else if (Ps.name) Ps = [new qs(Ps)];
          else {
            if (!Ps.text) throw new Error("Unknown node type in node creation");
            Ps = [new gs(Ps)]
          }
          return Ps.map((ss => (ss[Ys] || Xs.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[as] && zs(ss), "undefined" === typeof ss.raws.before && vs && "undefined" !== typeof vs.raws.before && (ss.raws.before = vs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          Ms = Ms.reverse();
          for (let Ps of Ms) {
            let ss = this.normalize(Ps, this.first, "prepend").reverse();
            for (let Ms of ss) this.proxyOf.nodes.unshift(Ms);
            for (let Ms in this.indexes) this.indexes[Ms] = this.indexes[Ms] + ss.length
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
          let Ms;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let qs in this.indexes) Ms = this.indexes[qs], Ms >= ss && (this.indexes[qs] = Ms - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, Ms, qs) {
          return qs || (qs = Ms, Ms = {}), this.walkDecls((Ps => {
            Ms.props && !Ms.props.includes(Ps.prop) || Ms.fast && !Ps.value.includes(Ms.fast) || (Ps.value = Ps.value.replace(ss, qs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((Ms, qs) => {
            let Ps;
            try {
              Ps = ss(Ms, qs)
            } catch (as) {
              throw Ms.addToError(as)
            }
            return !1 !== Ps && Ms.walk && (Ps = Ms.walk(ss)), Ps
          }))
        }
        walkAtRules(ss, Ms) {
          return Ms ? ss instanceof RegExp ? this.walk(((qs, Ps) => {
            if ("atrule" === qs.type && ss.test(qs.name)) return Ms(qs, Ps)
          })) : this.walk(((qs, Ps) => {
            if ("atrule" === qs.type && qs.name === ss) return Ms(qs, Ps)
          })) : (Ms = ss, this.walk(((ss, qs) => {
            if ("atrule" === ss.type) return Ms(ss, qs)
          })))
        }
        walkComments(ss) {
          return this.walk(((Ms, qs) => {
            if ("comment" === Ms.type) return ss(Ms, qs)
          }))
        }
        walkDecls(ss, Ms) {
          return Ms ? ss instanceof RegExp ? this.walk(((qs, Ps) => {
            if ("decl" === qs.type && ss.test(qs.prop)) return Ms(qs, Ps)
          })) : this.walk(((qs, Ps) => {
            if ("decl" === qs.type && qs.prop === ss) return Ms(qs, Ps)
          })) : (Ms = ss, this.walk(((ss, qs) => {
            if ("decl" === ss.type) return Ms(ss, qs)
          })))
        }
        walkRules(ss, Ms) {
          return Ms ? ss instanceof RegExp ? this.walk(((qs, Ps) => {
            if ("rule" === qs.type && ss.test(qs.selector)) return Ms(qs, Ps)
          })) : this.walk(((qs, Ps) => {
            if ("rule" === qs.type && qs.selector === ss) return Ms(qs, Ps)
          })) : (Ms = ss, this.walk(((ss, qs) => {
            if ("rule" === ss.type) return Ms(ss, qs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Xs.registerParse = Ms => {
        ss = Ms
      }, Xs.registerRule = ss => {
        Ms = ss
      }, Xs.registerAtRule = ss => {
        qs = ss
      }, Xs.registerRoot = ss => {
        Ps = ss
      }, CM = Xs, Xs.default = Xs, Xs.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, qs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, Ms.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, bs.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, gs.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, Ps.prototype), ss[Ys] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Xs.rebuild(ss)
        }))
      }, CM
    }

    function Tq() {
      if (NM) return hM;
      NM = 1;
      let ss, Ms, qs = Lq();
      class Ps extends qs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Ms, this, qs).stringify()
        }
      }
      return Ps.registerLazyResult = Ms => {
        ss = Ms
      }, Ps.registerProcessor = ss => {
        Ms = ss
      }, hM = Ps, Ps.default = Ps, hM
    }

    function lq() {
      if (VM) return uM;
      VM = 1;
      let ss = {};
      return uM = function(Ms) {
        ss[Ms] || (ss[Ms] = !0, "undefined" !== typeof console && console.warn && console.warn(Ms))
      }
    }

    function Aq() {
      if (rM) return wM;
      rM = 1;
      class ss {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, Ms.node && Ms.node.source) {
            let ss = Ms.node.rangeBy(Ms);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let qs in Ms) this[qs] = Ms[qs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return wM = ss, ss.default = ss, wM
    }

    function fq() {
      if (mM) return jM;
      mM = 1;
      let ss = Aq();
      class Ms {
        constructor(ss, Ms, qs) {
          this.processor = ss, this.messages = [], this.root = Ms, this.opts = qs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          qs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (qs.plugin = this.lastPlugin.postcssPlugin);
          let Ps = new ss(Ms, qs);
          return this.messages.push(Ps), Ps
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return jM = Ms, Ms.default = Ms, jM
    }

    function Rq() {
      if (Pq) return qq;
      Pq = 1;
      let ss = Lq();
      class Ms extends ss {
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
      return qq = Ms, Ms.default = Ms, ss.registerAtRule(Ms), qq
    }

    function yq() {
      if (Yq) return aq;
      Yq = 1;
      let ss, Ms, qs = Lq();
      class Ps extends qs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, Ms, qs) {
          let Ps = super.normalize(ss);
          if (Ms)
            if ("prepend" === qs) this.nodes.length > 1 ? Ms.raws.before = this.nodes[1].raws.before : delete Ms.raws.before;
            else if (this.first !== Ms)
            for (let as of Ps) as.raws.before = Ms.raws.before;
          return Ps
        }
        removeChild(ss, Ms) {
          let qs = this.index(ss);
          return !Ms && 0 === qs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[qs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Ms, this, qs).stringify()
        }
      }
      return Ps.registerLazyResult = Ms => {
        ss = Ms
      }, Ps.registerProcessor = ss => {
        Ms = ss
      }, aq = Ps, Ps.default = Ps, qs.registerRoot(Ps), aq
    }

    function Cq() {
      if (gq) return bq;
      gq = 1;
      let ss = {
        comma: Ms => ss.split(Ms, [","], !0),
        space: Ms => ss.split(Ms, [" ", "\n", "\t"]),
        split(ss, Ms, qs) {
          let Ps = [],
            as = "",
            Ys = !1,
            bs = 0,
            gs = !1,
            vs = "",
            Fs = !1;
          for (let zs of ss) Fs ? Fs = !1 : "\\" === zs ? Fs = !0 : gs ? zs === vs && (gs = !1) : '"' === zs || "'" === zs ? (gs = !0, vs = zs) : "(" === zs ? bs += 1 : ")" === zs ? bs > 0 && (bs -= 1) : 0 === bs && Ms.includes(zs) && (Ys = !0), Ys ? ("" !== as && Ps.push(as.trim()), as = "", Ys = !1) : as += zs;
          return (qs || "" !== as) && Ps.push(as.trim()), Ps
        }
      };
      return bq = ss, ss.default = ss, bq
    }

    function eq() {
      if (Fq) return vq;
      Fq = 1;
      let ss = Lq(),
        Ms = Cq();
      class qs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Ms.comma(this.selector)
        }
        set selectors(ss) {
          let Ms = this.selector ? this.selector.match(/,\s*/) : null,
            qs = Ms ? Ms[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(qs)
        }
      }
      return vq = qs, qs.default = qs, ss.registerRule(qs), vq
    }

    function hq() {
      if (Xq) return zq;
      Xq = 1;
      let ss = Hq(),
        Ms = function() {
          if (Mq) return sq;
          Mq = 1;
          const ss = "'".charCodeAt(0),
            Ms = '"'.charCodeAt(0),
            qs = "\\".charCodeAt(0),
            Ps = "/".charCodeAt(0),
            as = "\n".charCodeAt(0),
            Ys = " ".charCodeAt(0),
            bs = "\f".charCodeAt(0),
            gs = "\t".charCodeAt(0),
            vs = "\r".charCodeAt(0),
            Fs = "[".charCodeAt(0),
            zs = "]".charCodeAt(0),
            Xs = "(".charCodeAt(0),
            ds = ")".charCodeAt(0),
            os = "{".charCodeAt(0),
            Bs = "}".charCodeAt(0),
            Os = ";".charCodeAt(0),
            is = "*".charCodeAt(0),
            Ds = ":".charCodeAt(0),
            ts = "@".charCodeAt(0),
            Gs = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Zs = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Us = /.[\r\n"'(/\\]/,
            Qs = /[\da-f]/i;
          return sq = function(Ws) {
            let Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ts = Ws.css.valueOf(),
              ls = Ls.ignoreErrors,
              As = Ts.length,
              fs = 0,
              Rs = [],
              ys = [];

            function Cs(ss) {
              throw Ws.error("Unclosed " + ss, fs)
            }
            return {
              back: function(ss) {
                ys.push(ss)
              },
              endOfFile: function() {
                return 0 === ys.length && fs >= As
              },
              nextToken: function(Ws) {
                if (ys.length) return ys.pop();
                if (fs >= As) return;
                let Ls = !!Ws && Ws.ignoreUnclosed;
                switch (Es = Ts.charCodeAt(fs), Es) {
                  case as:
                  case Ys:
                  case gs:
                  case vs:
                  case bs:
                    cs = fs;
                    do {
                      cs += 1, Es = Ts.charCodeAt(cs)
                    } while (Es === Ys || Es === as || Es === gs || Es === vs || Es === bs);
                    xs = ["space", Ts.slice(fs, cs)], fs = cs - 1;
                    break;
                  case Fs:
                  case zs:
                  case os:
                  case Bs:
                  case Ds:
                  case Os:
                  case ds: {
                    let ss = String.fromCharCode(Es);
                    xs = [ss, ss, fs];
                    break
                  }
                  case Xs:
                    if (Is = Rs.length ? Rs.pop()[1] : "", ks = Ts.charCodeAt(fs + 1), "url" === Is && ks !== ss && ks !== Ms && ks !== Ys && ks !== as && ks !== gs && ks !== bs && ks !== vs) {
                      cs = fs;
                      do {
                        if (Ks = !1, cs = Ts.indexOf(")", cs + 1), -1 === cs) {
                          if (ls || Ls) {
                            cs = fs;
                            break
                          }
                          Cs("bracket")
                        }
                        for (ns = cs; Ts.charCodeAt(ns - 1) === qs;) ns -= 1, Ks = !Ks
                      } while (Ks);
                      xs = ["brackets", Ts.slice(fs, cs + 1), fs, cs], fs = cs
                    } else cs = Ts.indexOf(")", fs + 1), ps = Ts.slice(fs, cs + 1), -1 === cs || Us.test(ps) ? xs = ["(", "(", fs] : (xs = ["brackets", ps, fs, cs], fs = cs);
                    break;
                  case ss:
                  case Ms:
                    Ss = Es === ss ? "'" : '"', cs = fs;
                    do {
                      if (Ks = !1, cs = Ts.indexOf(Ss, cs + 1), -1 === cs) {
                        if (ls || Ls) {
                          cs = fs + 1;
                          break
                        }
                        Cs("string")
                      }
                      for (ns = cs; Ts.charCodeAt(ns - 1) === qs;) ns -= 1, Ks = !Ks
                    } while (Ks);
                    xs = ["string", Ts.slice(fs, cs + 1), fs, cs], fs = cs;
                    break;
                  case ts:
                    Gs.lastIndex = fs + 1, Gs.test(Ts), cs = 0 === Gs.lastIndex ? Ts.length - 1 : Gs.lastIndex - 2, xs = ["at-word", Ts.slice(fs, cs + 1), fs, cs], fs = cs;
                    break;
                  case qs:
                    for (cs = fs, Hs = !0; Ts.charCodeAt(cs + 1) === qs;) cs += 1, Hs = !Hs;
                    if (Es = Ts.charCodeAt(cs + 1), Hs && Es !== Ps && Es !== Ys && Es !== as && Es !== gs && Es !== vs && Es !== bs && (cs += 1, Qs.test(Ts.charAt(cs)))) {
                      for (; Qs.test(Ts.charAt(cs + 1));) cs += 1;
                      Ts.charCodeAt(cs + 1) === Ys && (cs += 1)
                    }
                    xs = ["word", Ts.slice(fs, cs + 1), fs, cs], fs = cs;
                    break;
                  default:
                    Es === Ps && Ts.charCodeAt(fs + 1) === is ? (cs = Ts.indexOf("*/", fs + 2) + 1, 0 === cs && (ls || Ls ? cs = Ts.length : Cs("comment")), xs = ["comment", Ts.slice(fs, cs + 1), fs, cs], fs = cs) : (Zs.lastIndex = fs + 1, Zs.test(Ts), cs = 0 === Zs.lastIndex ? Ts.length - 1 : Zs.lastIndex - 2, xs = ["word", Ts.slice(fs, cs + 1), fs, cs], Rs.push(xs), fs = cs)
                }
                return fs++, xs
              },
              position: function() {
                return fs
              }
            }
          }, sq
        }(),
        qs = xq(),
        Ps = Rq(),
        as = yq(),
        Ys = eq();
      const bs = {
        empty: !0,
        space: !0
      };
      return zq = class {
        constructor(ss) {
          this.input = ss, this.root = new as, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let Ms, qs, as, Ys = new Ps;
          Ys.name = ss[1].slice(1), "" === Ys.name && this.unnamedAtrule(Ys, ss), this.init(Ys, ss[2]);
          let bs = !1,
            gs = !1,
            vs = [],
            Fs = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Ms = (ss = this.tokenizer.nextToken())[0], "(" === Ms || "[" === Ms ? Fs.push("(" === Ms ? ")" : "]") : "{" === Ms && Fs.length > 0 ? Fs.push("}") : Ms === Fs[Fs.length - 1] && Fs.pop(), 0 === Fs.length) {
              if (";" === Ms) {
                Ys.source.end = this.wG(ss[2]), Ys.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Ms) {
                gs = !0;
                break
              }
              if ("}" === Ms) {
                if (vs.length > 0) {
                  for (as = vs.length - 1, qs = vs[as]; qs && "space" === qs[0];) qs = vs[--as];
                  qs && (Ys.source.end = this.wG(qs[3] || qs[2]), Ys.source.end.offset++)
                }
                this.end(ss);
                break
              }
              vs.push(ss)
            } else vs.push(ss);
            if (this.tokenizer.endOfFile()) {
              bs = !0;
              break
            }
          }
          Ys.raws.between = this.spacesAndCommentsFromEnd(vs), vs.length ? (Ys.raws.afterName = this.spacesAndCommentsFromStart(vs), this.raw(Ys, "params", vs), bs && (ss = vs[vs.length - 1], Ys.source.end = this.wG(ss[3] || ss[2]), Ys.source.end.offset++, this.spaces = Ys.raws.between, Ys.raws.between = "")) : (Ys.raws.afterName = "", Ys.params = ""), gs && (Ys.nodes = [], this.current = Ys)
        }
        checkMissedSemicolon(ss) {
          let Ms = this.colon(ss);
          if (!1 === Ms) return;
          let qs, Ps = 0;
          for (let as = Ms - 1; as >= 0 && (qs = ss[as], "space" === qs[0] || (Ps += 1, 2 !== Ps)); as--);
          throw this.input.error("Missed semicolon", "word" === qs[0] ? qs[3] + 1 : qs[2])
        }
        colon(ss) {
          let Ms, qs, Ps, as = 0;
          for (let [Ys, bs] of ss.entries()) {
            if (Ms = bs, qs = Ms[0], "(" === qs && (as += 1), ")" === qs && (as -= 1), 0 === as && ":" === qs) {
              if (Ps) {
                if ("word" === Ps[0] && "progid" === Ps[1]) continue;
                return Ys
              }
              this.doubleColon(Ms)
            }
            Ps = Ms
          }
          return !1
        }
        comment(ss) {
          let Ms = new qs;
          this.init(Ms, ss[2]), Ms.source.end = this.wG(ss[3] || ss[2]), Ms.source.end.offset++;
          let Ps = ss[1].slice(2, -2);
          if (/^\s*$/.test(Ps)) Ms.text = "", Ms.raws.left = Ps, Ms.raws.right = "";
          else {
            let ss = Ps.match(/^(\s*)([^]*\S)(\s*)$/);
            Ms.text = ss[2], Ms.raws.left = ss[1], Ms.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Ms(this.input)
        }
        decl(Ms, qs) {
          let Ps = new ss;
          this.init(Ps, Ms[0][2]);
          let as, Ys = Ms[Ms.length - 1];
          for (";" === Ys[0] && (this.semicolon = !0, Ms.pop()), Ps.source.end = this.wG(Ys[3] || Ys[2] || function(ss) {
              for (let Ms = ss.length - 1; Ms >= 0; Ms--) {
                let qs = ss[Ms],
                  Ps = qs[3] || qs[2];
                if (Ps) return Ps
              }
            }(Ms)), Ps.source.end.offset++;
            "word" !== Ms[0][0];) 1 === Ms.length && this.unknownWord(Ms), Ps.raws.before += Ms.shift()[1];
          for (Ps.source.start = this.wG(Ms[0][2]), Ps.prop = ""; Ms.length;) {
            let ss = Ms[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            Ps.prop += Ms.shift()[1]
          }
          for (Ps.raws.between = ""; Ms.length;) {
            if (as = Ms.shift(), ":" === as[0]) {
              Ps.raws.between += as[1];
              break
            }
            "word" === as[0] && /\w/.test(as[1]) && this.unknownWord([as]), Ps.raws.between += as[1]
          }
          "_" !== Ps.prop[0] && "*" !== Ps.prop[0] || (Ps.raws.before += Ps.prop[0], Ps.prop = Ps.prop.slice(1));
          let bs, gs = [];
          for (; Ms.length && (bs = Ms[0][0], "space" === bs || "comment" === bs);) gs.push(Ms.shift());
          this.precheckMissedSemicolon(Ms);
          for (let ss = Ms.length - 1; ss >= 0; ss--) {
            if (as = Ms[ss], "!important" === as[1].toLowerCase()) {
              Ps.important = !0;
              let qs = this.stringFrom(Ms, ss);
              qs = this.spacesFromEnd(Ms) + qs, " !important" !== qs && (Ps.raws.important = qs);
              break
            }
            if ("important" === as[1].toLowerCase()) {
              let qs = Ms.slice(0),
                as = "";
              for (let Ms = ss; Ms > 0; Ms--) {
                let ss = qs[Ms][0];
                if (0 === as.trim().indexOf("!") && "space" !== ss) break;
                as = qs.pop()[1] + as
              }
              0 === as.trim().indexOf("!") && (Ps.important = !0, Ps.raws.important = as, Ms = qs)
            }
            if ("space" !== as[0] && "comment" !== as[0]) break
          }
          Ms.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (Ps.raws.between += gs.map((ss => ss[1])).join(""), gs = []), this.raw(Ps, "value", gs.concat(Ms), qs), Ps.value.includes(":") && !qs && this.checkMissedSemicolon(Ms)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let Ms = new Ys;
          this.init(Ms, ss[2]), Ms.selector = "", Ms.raws.between = "", this.current = Ms
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wG(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wG(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wG(ss) {
          let Ms = this.input.fromOffset(ss);
          return {
            column: Ms.col,
            line: Ms.line,
            offset: ss
          }
        }
        init(ss, Ms) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.wG(Ms)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let Ms = !1,
            qs = null,
            Ps = !1,
            as = null,
            Ys = [],
            bs = ss[1].startsWith("--"),
            gs = [],
            vs = ss;
          for (; vs;) {
            if (qs = vs[0], gs.push(vs), "(" === qs || "[" === qs) as || (as = vs), Ys.push("(" === qs ? ")" : "]");
            else if (bs && Ps && "{" === qs) as || (as = vs), Ys.push("}");
            else if (0 === Ys.length) {
              if (";" === qs) {
                if (Ps) return void this.decl(gs, bs);
                break
              }
              if ("{" === qs) return void this.rule(gs);
              if ("}" === qs) {
                this.tokenizer.back(gs.pop()), Ms = !0;
                break
              }
              ":" === qs && (Ps = !0)
            } else qs === Ys[Ys.length - 1] && (Ys.pop(), 0 === Ys.length && (as = null));
            vs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Ms = !0), Ys.length > 0 && this.unclosedBracket(as), Ms && Ps) {
            if (!bs)
              for (; gs.length && (vs = gs[gs.length - 1][0], "space" === vs || "comment" === vs);) this.tokenizer.back(gs.pop());
            this.decl(gs, bs)
          } else this.unknownWord(gs)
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
        raw(ss, Ms, qs, Ps) {
          let as, Ys, gs, vs, Fs = qs.length,
            zs = "",
            Xs = !0;
          for (let ds = 0; ds < Fs; ds += 1) as = qs[ds], Ys = as[0], "space" !== Ys || ds !== Fs - 1 || Ps ? "comment" === Ys ? (vs = qs[ds - 1] ? qs[ds - 1][0] : "empty", gs = qs[ds + 1] ? qs[ds + 1][0] : "empty", bs[vs] || bs[gs] || "," === zs.slice(-1) ? Xs = !1 : zs += as[1]) : zs += as[1] : Xs = !1;
          if (!Xs) {
            let Ps = qs.reduce(((ss, Ms) => ss + Ms[1]), "");
            ss.raws[Ms] = {
              raw: Ps,
              value: zs
            }
          }
          ss[Ms] = zs
        }
        rule(ss) {
          ss.pop();
          let Ms = new Ys;
          this.init(Ms, ss[0][2]), Ms.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(Ms, "selector", ss), this.current = Ms
        }
        spacesAndCommentsFromEnd(ss) {
          let Ms, qs = "";
          for (; ss.length && (Ms = ss[ss.length - 1][0], "space" === Ms || "comment" === Ms);) qs = ss.pop()[1] + qs;
          return qs
        }
        spacesAndCommentsFromStart(ss) {
          let Ms, qs = "";
          for (; ss.length && (Ms = ss[0][0], "space" === Ms || "comment" === Ms);) qs += ss.shift()[1];
          return qs
        }
        spacesFromEnd(ss) {
          let Ms, qs = "";
          for (; ss.length && (Ms = ss[ss.length - 1][0], "space" === Ms);) qs = ss.pop()[1] + qs;
          return qs
        }
        stringFrom(ss, Ms) {
          let qs = "";
          for (let Ps = Ms; Ps < ss.length; Ps++) qs += ss[Ps][1];
          return ss.splice(Ms, ss.length - Ms), qs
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
        unnamedAtrule(ss, Ms) {
          throw this.input.error("At-rule without name", {
            offset: Ms[2]
          }, {
            offset: Ms[2] + Ms[1].length
          })
        }
      }
    }

    function Nq() {
      if (oq) return dq;
      oq = 1;
      let ss = Lq(),
        Ms = hq(),
        qs = Iq();

      function Ps(ss, Ps) {
        let as = new qs(ss, Ps),
          Ys = new Ms(as);
        try {
          Ys.parse()
        } catch (bs) {
          throw bs
        }
        return Ys.root
      }
      return dq = Ps, Ps.default = Ps, ss.registerParse(Ps), dq
    }

    function uq() {
      if (Oq) return Bq;
      Oq = 1;
      let {
        isClean: ss,
        my: Ms
      } = Eq(), qs = kq(), Ps = Sq(), as = Lq(), Ys = Tq(), bs = (lq(), fq()), gs = Nq(), vs = yq();
      const Fs = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        zs = {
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
        Xs = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ds(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function os(ss) {
        let Ms = !1,
          qs = Fs[ss.type];
        return "decl" === ss.type ? Ms = ss.prop.toLowerCase() : "atrule" === ss.type && (Ms = ss.name.toLowerCase()), Ms && ss.append ? [qs, qs + "-" + Ms, 0, qs + "Exit", qs + "Exit-" + Ms] : Ms ? [qs, qs + "-" + Ms, qs + "Exit", qs + "Exit-" + Ms] : ss.append ? [qs, 0, qs + "Exit"] : [qs, qs + "Exit"]
      }

      function Bs(ss) {
        let Ms;
        return Ms = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : os(ss), {
          eventIndex: 0,
          events: Ms,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Os(Ms) {
        return Ms[ss] = !1, Ms.nodes && Ms.nodes.forEach((ss => Os(ss))), Ms
      }
      let is = {};
      class Ds {
        constructor(ss, qs, Ps) {
          let Ys;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof qs || null === qs || "root" !== qs.type && "document" !== qs.type)
            if (qs instanceof Ds || qs instanceof bs) Ys = Os(qs.root), qs.map && ("undefined" === typeof Ps.map && (Ps.map = {}), Ps.map.inline || (Ps.map.inline = !1), Ps.map.prev = qs.map);
            else {
              let ss = gs;
              Ps.syntax && (ss = Ps.syntax.parse), Ps.parser && (ss = Ps.parser), ss.parse && (ss = ss.parse);
              try {
                Ys = ss(qs, Ps)
              } catch (vs) {
                this.processed = !0, this.error = vs
              }
              Ys && !Ys[Ms] && as.rebuild(Ys)
            }
          else Ys = Os(qs);
          this.result = new bs(ss, Ys, Ps), this.helpers = {
            ...is,
            postcss: is,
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
        handleError(ss, Ms) {
          let qs = this.result.lastPlugin;
          try {
            Ms && Ms.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? qs.postcssVersion : (ss.plugin = qs.postcssPlugin, ss.setMessage())
          } catch (Ps) {
            console && console.error && console.error(Ps)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, Ms, qs) => {
            this.listeners[Ms] || (this.listeners[Ms] = []), this.listeners[Ms].push([ss, qs])
          };
          for (let Ms of this.plugins)
            if ("object" === typeof Ms)
              for (let qs in Ms) {
                if (!zs[qs] && /^[A-Z]/.test(qs)) throw new Error(`Unknown event ${qs} in ${Ms.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Xs[qs])
                  if ("object" === typeof Ms[qs])
                    for (let Ps in Ms[qs]) ss(Ms, "*" === Ps ? qs : qs + "-" + Ps.toLowerCase(), Ms[qs][Ps]);
                  else "function" === typeof Ms[qs] && ss(Ms, qs, Ms[qs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let qs = this.plugins[ss],
              Ps = this.runOnRoot(qs);
            if (ds(Ps)) try {
              await Ps
            } catch (Ms) {
              throw this.handleError(Ms)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ms = this.result.root;
            for (; !Ms[ss];) {
              Ms[ss] = !0;
              let Ps = [Bs(Ms)];
              for (; Ps.length > 0;) {
                let ss = this.visitTick(Ps);
                if (ds(ss)) try {
                  await ss
                } catch (qs) {
                  let ss = Ps[Ps.length - 1].node;
                  throw this.handleError(qs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, Ps] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === Ms.type) {
                    let ss = Ms.nodes.map((ss => Ps(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await Ps(Ms, this.helpers)
                } catch (qs) {
                  throw this.handleError(qs)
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
                let Ms = this.result.root.nodes.map((Ms => ss.Once(Ms, this.helpers)));
                return ds(Ms[0]) ? Promise.all(Ms) : Ms
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (Ms) {
            throw this.handleError(Ms)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            Ms = Ps;
          ss.syntax && (Ms = ss.syntax.stringify), ss.stringifier && (Ms = ss.stringifier), Ms.stringify && (Ms = Ms.stringify);
          let as = new qs(Ms, this.result.root, this.result.opts).generate();
          return this.result.css = as[0], this.result.map = as[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (ds(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ms = this.result.root;
            for (; !Ms[ss];) Ms[ss] = !0, this.walkSync(Ms);
            if (this.listeners.OnceExit)
              if ("document" === Ms.type)
                for (let ss of Ms.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, Ms)
          }
          return this.result
        }
        then(ss, Ms) {
          return this.async().then(ss, Ms)
        }
        toString() {
          return this.css
        }
        visitSync(ss, Ms) {
          for (let [Ps, as] of ss) {
            let ss;
            this.result.lastPlugin = Ps;
            try {
              ss = as(Ms, this.helpers)
            } catch (qs) {
              throw this.handleError(qs, Ms.proxyOf)
            }
            if ("root" !== Ms.type && "document" !== Ms.type && !Ms.parent) return !0;
            if (ds(ss)) throw this.getAsyncError()
          }
        }
        visitTick(Ms) {
          let qs = Ms[Ms.length - 1],
            {
              node: Ps,
              visitors: as
            } = qs;
          if ("root" !== Ps.type && "document" !== Ps.type && !Ps.parent) return void Ms.pop();
          if (as.length > 0 && qs.visitorIndex < as.length) {
            let [ss, Ms] = as[qs.visitorIndex];
            qs.visitorIndex += 1, qs.visitorIndex === as.length && (qs.visitors = [], qs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return Ms(Ps.toProxy(), this.helpers)
            } catch (bs) {
              throw this.handleError(bs, Ps)
            }
          }
          if (0 !== qs.iterator) {
            let as, Ys = qs.iterator;
            for (; as = Ps.nodes[Ps.indexes[Ys]];)
              if (Ps.indexes[Ys] += 1, !as[ss]) return as[ss] = !0, void Ms.push(Bs(as));
            qs.iterator = 0, delete Ps.indexes[Ys]
          }
          let Ys = qs.events;
          for (; qs.eventIndex < Ys.length;) {
            let Ms = Ys[qs.eventIndex];
            if (qs.eventIndex += 1, 0 === Ms) return void(Ps.nodes && Ps.nodes.length && (Ps[ss] = !0, qs.iterator = Ps.getIterator()));
            if (this.listeners[Ms]) return void(qs.visitors = this.listeners[Ms])
          }
          Ms.pop()
        }
        walkSync(Ms) {
          Ms[ss] = !0;
          let qs = os(Ms);
          for (let Ps of qs)
            if (0 === Ps) Ms.nodes && Ms.each((Ms => {
              Ms[ss] || this.walkSync(Ms)
            }));
            else {
              let ss = this.listeners[Ps];
              if (ss && this.visitSync(ss, Ms.toProxy())) return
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
      return Ds.registerPostcss = ss => {
        is = ss
      }, Bq = Ds, Ds.default = Ds, vs.registerLazyResult(Ds), Ys.registerLazyResult(Ds), Bq
    }

    function Vq() {
      if (tq) return Dq;
      tq = 1;
      let ss = function() {
          if (iq) return Jq;
          iq = 1;
          let ss = kq(),
            Ms = Sq(),
            qs = (lq(), Nq());
          const Ps = fq();
          class as {
            constructor(qs, as, Ys) {
              let bs;
              as = as.toString(), this.stringified = !1, this._processor = qs, this._css = as, this._opts = Ys, this._map = void 0;
              let gs = Ms;
              this.result = new Ps(this._processor, bs, this._opts), this.result.css = as;
              let vs = this;
              Object.defineProperty(this.result, "root", {
                get: () => vs.root
              });
              let Fs = new ss(gs, bs, this._opts, as);
              if (Fs.isMap()) {
                let [ss, Ms] = Fs.generate();
                ss && (this.result.css = ss), Ms && (this.result.map = Ms)
              } else Fs.clearAnnotation(), this.result.css = Fs.css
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
            then(ss, Ms) {
              return this.async().then(ss, Ms)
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
              let ss, Ms = qs;
              try {
                ss = Ms(this._css, this._opts)
              } catch (Ps) {
                this.error = Ps
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Jq = as, as.default = as, Jq
        }(),
        Ms = uq(),
        qs = Tq(),
        Ps = yq();
      class as {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let Ms = [];
          for (let qs of ss)
            if (!0 === qs.postcss ? qs = qs() : qs.postcss && (qs = qs.postcss), "object" === typeof qs && Array.isArray(qs.plugins)) Ms = Ms.concat(qs.plugins);
            else if ("object" === typeof qs && qs.postcssPlugin) Ms.push(qs);
          else if ("function" === typeof qs) Ms.push(qs);
          else {
            if ("object" !== typeof qs || !qs.parse && !qs.stringify) throw new Error(qs + " is not a PostCSS plugin")
          }
          return Ms
        }
        process(qs) {
          let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Ps.parser || Ps.stringifier || Ps.syntax ? new Ms(this, qs, Ps) : new ss(this, qs, Ps)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return Dq = as, as.default = as, Ps.registerProcessor(as), qs.registerProcessor(as), Dq
    }
    const wq = BM(function() {
      if (Qq) return Uq;
      Qq = 1;
      let ss = UM(),
        Ms = Hq(),
        qs = uq(),
        Ps = Lq(),
        as = Vq(),
        Ys = Sq(),
        bs = function() {
          if (Zq) return Gq;
          Zq = 1;
          let ss = Hq(),
            Ms = nq(),
            qs = xq(),
            Ps = Rq(),
            as = Iq(),
            Ys = yq(),
            bs = eq();

          function gs(vs, Fs) {
            if (Array.isArray(vs)) return vs.map((ss => gs(ss)));
            let {
              inputs: zs,
              ...Xs
            } = vs;
            if (zs) {
              Fs = [];
              for (let ss of zs) {
                let qs = {
                  ...ss,
                  __proto__: as.prototype
                };
                qs.map && (qs.map = {
                  ...qs.map,
                  __proto__: Ms.prototype
                }), Fs.push(qs)
              }
            }
            if (Xs.nodes && (Xs.nodes = vs.nodes.map((ss => gs(ss, Fs)))), Xs.source) {
              let {
                inputId: ss,
                ...Ms
              } = Xs.source;
              Xs.source = Ms, null != ss && (Xs.source.input = Fs[ss])
            }
            if ("root" === Xs.type) return new Ys(Xs);
            if ("decl" === Xs.type) return new ss(Xs);
            if ("rule" === Xs.type) return new bs(Xs);
            if ("comment" === Xs.type) return new qs(Xs);
            if ("atrule" === Xs.type) return new Ps(Xs);
            throw new Error("Unknown node type: " + vs.type)
          }
          return Gq = gs, gs.default = gs, Gq
        }(),
        gs = Tq(),
        vs = Aq(),
        Fs = xq(),
        zs = Rq(),
        Xs = fq(),
        ds = Iq(),
        os = Nq(),
        Bs = Cq(),
        Os = eq(),
        is = yq(),
        Ds = pq();

      function ts() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return 1 === Ms.length && Array.isArray(Ms[0]) && (Ms = Ms[0]), new as(Ms)
      }
      return ts.plugin = function(ss, Ms) {
        let qs, Ps = !1;

        function Ys() {
          console && console.warn && !Ps && (Ps = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let qs = Ms(...arguments);
          return qs.postcssPlugin = ss, qs.postcssVersion = (new as).version, qs
        }
        return Object.defineProperty(Ys, "postcss", {
          get: () => (qs || (qs = Ys()), qs)
        }), Ys.process = function(ss, Ms, qs) {
          return ts([Ys(qs)]).process(ss, Ms)
        }, Ys
      }, ts.stringify = Ys, ts.parse = os, ts.fromJSON = bs, ts.list = Bs, ts.comment = ss => new Fs(ss), ts.atRule = ss => new zs(ss), ts.decl = ss => new Ms(ss), ts.rule = ss => new Os(ss), ts.root = ss => new is(ss), ts.document = ss => new gs(ss), ts.CssSyntaxError = ss, ts.Declaration = Ms, ts.Wm = Ps, ts.Processor = as, ts.Document = gs, ts.Comment = Fs, ts.Warning = vs, ts.AtRule = zs, ts.Result = Xs, ts.Input = ds, ts.Rule = Os, ts.Root = is, ts.Node = Ds, qs.registerPostcss(ts), Uq = ts, ts.default = ts, Uq
    }());
    wq.stringify, wq.fromJSON, wq.plugin, wq.parse, wq.list, wq.document, wq.comment, wq.atRule, wq.rule, wq.decl, wq.root, wq.CssSyntaxError, wq.Declaration, wq.Wm, wq.Processor, wq.Document, wq.Comment, wq.Warning, wq.AtRule, wq.Result, wq.Input, wq.Rule, wq.Root, wq.Node;
    const rq = {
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

    function jq(ss, Ms) {
      const qs = null == Ms ? void 0 : Ms.stylesWithHoverClass.get(ss);
      if (qs) return qs;
      let Ps = ss;
      try {
        Ps = wq([dM, oM]).process(ss).css
      } catch (as) {
        console.warn("Failed to adapt css for replay", as)
      }
      return null == Ms || Ms.stylesWithHoverClass.set(ss, Ps), Ps
    }

    function mq() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const sP = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      MP = new WeakSet;

    function qP(ss) {
      if (ss.UNSAFE_allowUnprotectedRebuild) return;
      const Ms = ss.doc.defaultView;
      if (Ms && (!MP.has(ss.doc) || ! function(ss) {
          if (!ss || "IFRAME" !== ss.tagName) return !1;
          if (!("sandbox" in ss)) return !1;
          const Ms = Array.from(ss.sandbox);
          return 1 === Ms.length && "allow-same-origin" === Ms[0]
        }(Ms.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function PP(ss, Ms, qs, Ps) {
      const {
        doc: as,
        hackCss: Ys,
        cache: bs
      } = Ps;
      ss.childNodes.length ? function(ss, Ms, qs, Ps) {
        const as = [];
        for (const zs of ss.childNodes) zs.type === vs.Text && as.push(zs);
        const Ys = Ms.split("/* rr_split */");
        for (; Ys.length > 1 && Ys.length > as.length;) Ys.splice(-2, 2, Ys.slice(-2).join(""));
        let bs = "";
        qs && (bs = jq(Ys.join(""), Ps));
        let gs = 0,
          Fs = -1;
        for (let vs = 0; vs < as.length && vs !== Ys.length; vs++) {
          const ss = as[vs];
          let Ms = Ys[vs];
          const Ps = vs < Ys.length - 1 ? Ys[vs + 1] : null;
          if (qs && Ps) {
            let ss = gs,
              qs = Ps.length;
            qs = Math.min(qs, 30);
            let as = !1;
            for (; qs > 2; qs--) {
              const Ms = Ps.substring(0, qs),
                Ys = bs.substring(gs).indexOf(Ms);
              if (as = -1 !== Ys, as) {
                ss += Ys;
                break
              }
            }
            as || (ss += Ms.length), Ms = bs.substring(gs, ss), gs = ss
          } else qs && (Ms = bs.substring(gs)); - 1 !== Fs && (Ms = Ms.substring(Fs)), Ps && (-1 !== Fs || Ms.endsWith("0p") && Ps.startsWith("x")) && (Fs = Ps.indexOf("}"), -1 !== Fs && (Fs += 1, Ms += Ps.substring(0, Fs))), ss.textContent = Ms
        }
      }(ss, qs, Ys, bs) : (Ys && (qs = jq(qs, bs)), Ms.appendChild(as.createTextNode(qs)))
    }

    function aP(ss, Ms) {
      var qs;
      const {
        doc: Ps,
        hackCss: as,
        cache: Ys
      } = Ms;
      switch (ss.type) {
        case vs.Document:
          return Ps.implementation.createDocument(null, "", null);
        case vs.DocumentType:
          return Ps.implementation.createDocumentType(ss.name || "html", ss.publicId, ss.systemId);
        case vs.Element: {
          const as = function(ss) {
            let Ms = rq[ss.tagName] ? rq[ss.tagName] : ss.tagName;
            return "link" === Ms && ss.attributes._cssText && (Ms = "style"), Ms
          }(ss);
          let Ys;
          ss.isSVG ? Ys = Ps.createElementNS("http://www.w3.org/2000/svg", as) : (ss.isCustom && (null == (qs = Ps.defaultView) ? void 0 : qs.customElements) && !Ps.defaultView.customElements.get(ss.tagName) && Ps.defaultView.customElements.define(ss.tagName, class extends Ps.defaultView.HTMLElement {}), Ys = Ps.createElement(as));
          const gs = {};
          for (const qs in ss.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ss.attributes, qs)) continue;
            let vs = ss.attributes[qs];
            if (("option" !== as || "selected" !== qs || !1 !== vs) && null !== vs)
              if (!0 === vs && (vs = ""), qs.startsWith("rr_")) gs[qs] = vs;
              else {
                if ("string" !== typeof vs);
                else {
                  if ("style" === as && "_cssText" === qs) {
                    PP(ss, Ys, vs, Ms);
                    continue
                  }
                  if ("textarea" === as && "value" === qs) {
                    Ys.appendChild(Ps.createTextNode(vs)), ss.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ss.isSVG && "xlink:href" === qs) Ys.setAttributeNS("http://www.w3.org/1999/xlink", qs, vs.toString());
                  else if ("onload" === qs || "onclick" === qs || "onmouse" === qs.substring(0, 7)) Ys.setAttribute("_" + qs, vs.toString());
                  else {
                    if ("meta" === as && "Content-Security-Policy" === ss.attributes["http-equiv"] && "content" === qs) {
                      Ys.setAttribute("csp-content", vs.toString());
                      continue
                    }
                    "link" === as && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === as && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === Is(ss.attributes.href) || ("img" === as && ss.attributes.srcset && ss.attributes.rr_dataURL ? Ys.setAttribute("rrweb-original-srcset", ss.attributes.srcset) : Ys.setAttribute(qs, vs.toString()))
                  }
                } catch (bs) {}
              }
          }
          for (const Ms in gs) {
            const qs = gs[Ms];
            if ("canvas" === as && "rr_dataURL" === Ms) {
              const ss = Ps.createElement("img");
              ss.onload = () => {
                const Ms = Ys.getContext("2d");
                Ms && Ms.drawImage(ss, 0, 0, ss.width, ss.height)
              }, ss.src = qs.toString(), Ys.RRNodeType && (Ys.rr_dataURL = qs.toString())
            } else if ("img" === as && "rr_dataURL" === Ms) {
              const Ms = Ys;
              Ms.currentSrc.startsWith("data:") || (Ms.setAttribute("rrweb-original-src", ss.attributes.src), Ms.src = qs.toString())
            }
            if ("rr_width" === Ms) Ys.style.setProperty("width", qs.toString());
            else if ("rr_height" === Ms) Ys.style.setProperty("height", qs.toString());
            else if ("rr_mediaCurrentTime" === Ms && "number" === typeof qs) Ys.currentTime = qs;
            else if ("rr_mediaState" === Ms) switch (qs) {
              case "played":
                Ys.play().catch((ss => console.warn("media playback error", ss)));
                break;
              case "paused":
                Ys.pause()
            } else "rr_mediaPlaybackRate" === Ms && "number" === typeof qs ? Ys.playbackRate = qs : "rr_mediaMuted" === Ms && "boolean" === typeof qs ? Ys.muted = qs : "rr_mediaLoop" === Ms && "boolean" === typeof qs ? Ys.loop = qs : "rr_mediaVolume" === Ms && "number" === typeof qs ? Ys.volume = qs : "rr_open_mode" === Ms && Ys.setAttribute("rr_open_mode", qs)
          }
          if (ss.isShadowHost)
            if (Ys.shadowRoot)
              for (; Ys.shadowRoot.firstChild;) Ys.shadowRoot.removeChild(Ys.shadowRoot.firstChild);
            else Ys.attachShadow({
              mode: "open"
            });
          return "input" !== as && "textarea" !== as || Ys.setAttribute("autocomplete", "off"), Ys
        }
        case vs.Text:
          return ss.isStyle && as ? Ps.createTextNode(jq(ss.textContent, Ys)) : Ps.createTextNode(ss.textContent);
        case vs.CDATA:
          return Ps.createCDATASection(ss.textContent);
        case vs.Comment:
          return Ps.createComment(ss.textContent);
        default:
          return null
      }
    }

    function YP(ss, Ms) {
      const {
        doc: qs,
        mirror: Ps,
        skipChild: as = !1,
        hackCss: Ys = !0,
        afterAppend: bs,
        cache: gs
      } = Ms;
      if (Ps.has(ss.id)) {
        const Ms = Ps.Gbs(ss.id),
          qs = Ps.getMeta(Ms);
        if (zs = ss, (Fs = qs) && zs && Fs.type === zs.type && (Fs.type === vs.Document ? Fs.compatMode === zs.compatMode : Fs.type === vs.DocumentType ? Fs.name === zs.name && Fs.publicId === zs.publicId && Fs.systemId === zs.systemId : Fs.type === vs.Comment || Fs.type === vs.Text || Fs.type === vs.CDATA ? Fs.textContent === zs.textContent : Fs.type === vs.Element && Fs.tagName === zs.tagName && JSON.stringify(Fs.attributes) === JSON.stringify(zs.attributes) && Fs.isSVG === zs.isSVG && Fs.needBlock === zs.needBlock)) return Ps.Gbs(ss.id)
      }
      var Fs, zs;
      let Xs = aP(ss, {
        doc: qs,
        hackCss: Ys,
        cache: gs
      });
      if (!Xs) return null;
      if (ss.rootId && Ps.Gbs(ss.rootId) !== qs && Ps.replace(ss.rootId, qs), ss.type === vs.Document && (qs.close(), qs.open(), "BackCompat" === ss.compatMode && ss.childNodes && ss.childNodes[0].type !== vs.DocumentType && (ss.childNodes[0].type === vs.Element && "xmlns" in ss.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ss.childNodes[0].attributes.xmlns ? qs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : qs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Xs = qs), Ps.add(Xs, ss), (ss.type === vs.Document || ss.type === vs.Element) && !as)
        for (const ds of ss.childNodes) {
          const Ms = YP(ds, {
            doc: qs,
            mirror: Ps,
            skipChild: !1,
            hackCss: Ys,
            afterAppend: bs,
            cache: gs
          });
          if (Ms) {
            if (ds.isShadow && Zs(Xs) && Xs.shadowRoot) Xs.shadowRoot.appendChild(Ms);
            else if (ss.type === vs.Document && ds.type == vs.Element) {
              const ss = Ms;
              let qs = null;
              ss.childNodes.forEach((ss => {
                "BODY" === ss.nodeName && (qs = ss)
              })), qs ? (ss.removeChild(qs), Xs.appendChild(Ms), ss.appendChild(qs)) : Xs.appendChild(Ms)
            } else Xs.appendChild(Ms);
            bs && bs(Ms, ds.id)
          } else console.warn("Failed to rebuild", ds)
        }
      return Xs
    }

    function bP(ss, Ms) {
      qP(Ms);
      const {
        doc: qs,
        onVisit: Ps,
        hackCss: as = !0,
        afterAppend: Ys,
        cache: bs,
        mirror: gs = new cs
      } = Ms, Fs = YP(ss, {
        doc: qs,
        mirror: gs,
        skipChild: !1,
        hackCss: as,
        afterAppend: Ys,
        cache: bs
      });
      return function(ss, Ms) {
        for (const Ps of ss.getIds()) ss.has(Ps) && (qs = ss.Gbs(Ps), Ms(qs));
        var qs
      }(gs, (ss => {
        Ps && Ps(ss),
          function(ss, Ms) {
            const qs = Ms.getMeta(ss);
            if ((null == qs ? void 0 : qs.type) !== vs.Element) return;
            const Ps = ss;
            for (const as in qs.attributes) {
              if (!Object.prototype.hasOwnProperty.call(qs.attributes, as) || !as.startsWith("rr_")) continue;
              const ss = qs.attributes[as];
              "rr_scrollLeft" === as && (Ps.scrollLeft = ss), "rr_scrollTop" === as && (Ps.scrollTop = ss)
            }
          }(ss, gs)
      })), Fs
    }
    var gP = Object.defineProperty,
      vP = (ss, Ms, qs) => ((ss, Ms, qs) => Ms in ss ? gP(ss, Ms, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: qs
      }) : ss[Ms] = qs)(ss, "symbol" !== typeof Ms ? Ms + "" : Ms, qs),
      FP = Object.defineProperty,
      zP = (ss, Ms, qs) => ((ss, Ms, qs) => Ms in ss ? FP(ss, Ms, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: qs
      }) : ss[Ms] = qs)(ss, "symbol" !== typeof Ms ? Ms + "" : Ms, qs);
    Date.now().toString();
    let XP = class {
      constructor() {
        zP(this, "idNodeMap", new Map), zP(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Ms;
        if (!ss) return -1;
        return (null == (Ms = this.getMeta(ss)) ? void 0 : Ms.id) ?? -1
      }
      Gbs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Ms = this.getId(ss);
        this.idNodeMap.delete(Ms), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Ms) {
        const qs = Ms.id;
        this.idNodeMap.set(qs, ss), this.nodeMetaMap.set(ss, Ms)
      }
      replace(ss, Ms) {
        const qs = this.Gbs(ss);
        if (qs) {
          const ss = this.nodeMetaMap.get(qs);
          ss && this.nodeMetaMap.set(Ms, ss)
        }
        this.idNodeMap.set(ss, Ms)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function dP(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function oP(ss) {
      if (ss.__esModule) return ss;
      var Ms = ss.default;
      if ("function" == typeof Ms) {
        var qs = function ss() {
          return this instanceof ss ? Reflect.construct(Ms, arguments, this.constructor) : Ms.apply(this, arguments)
        };
        qs.prototype = Ms.prototype
      } else qs = {};
      return Object.defineProperty(qs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(Ms) {
        var Ps = Object.getOwnPropertyDescriptor(ss, Ms);
        Object.defineProperty(qs, Ms, Ps.get ? Ps : {
          enumerable: !0,
          get: function() {
            return ss[Ms]
          }
        })
      })), qs
    }
    var BP, OP = {
      exports: {}
    };

    function JP() {
      if (BP) return OP.exports;
      BP = 1;
      var ss = String,
        Ms = function() {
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
      return OP.exports = Ms(), OP.exports.createColors = Ms, OP.exports
    }
    const iP = oP(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var DP, tP;

    function GP() {
      if (tP) return DP;
      tP = 1;
      let ss = JP(),
        Ms = iP;
      class qs extends Error {
        constructor(ss, Ms, Ps, as, Ys, bs) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Ys && (this.file = Ys), as && (this.source = as), bs && (this.plugin = bs), "undefined" !== typeof Ms && "undefined" !== typeof Ps && ("number" === typeof Ms ? (this.line = Ms, this.column = Ps) : (this.line = Ms.line, this.column = Ms.column, this.endLine = Ps.line, this.endColumn = Ps.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, qs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(qs) {
          if (!this.source) return "";
          let Ps = this.source;
          null == qs && (qs = ss.isColorSupported), Ms && qs && (Ps = Ms(Ps));
          let as, Ys, bs = Ps.split(/\r?\n/),
            gs = Math.max(this.line - 3, 0),
            vs = Math.min(this.line + 2, bs.length),
            Fs = String(vs).length;
          if (qs) {
            let {
              bold: Ms,
              gray: qs,
              red: Ps
            } = ss.createColors(!0);
            as = ss => Ms(Ps(ss)), Ys = ss => qs(ss)
          } else as = Ys = ss => ss;
          return bs.slice(gs, vs).map(((ss, Ms) => {
            let qs = gs + 1 + Ms,
              Ps = " " + (" " + qs).slice(-Fs) + " | ";
            if (qs === this.line) {
              let Ms = Ys(Ps.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return as(">") + Ys(Ps) + ss + "\n " + Ms + as("^")
            }
            return " " + Ys(Ps) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return DP = qs, qs.default = qs, DP
    }
    var ZP, UP, QP, WP, EP, cP, SP, pP, HP, KP, nP, IP, kP, xP, LP, TP, lP, AP, fP, RP, yP, CP, eP, hP, NP, uP, VP, wP, rP, jP, mP, sa, Ma, qa, Pa, aa, Ya, ba, ga, va, Fa, za, Xa, da, oa, Ba, Oa, Ja, ia, Da, ta, Ga, Za, Ua = {};

    function Qa() {
      return ZP || (ZP = 1, Ua.isClean = Symbol("isClean"), Ua.my = Symbol("my")), Ua
    }

    function Wa() {
      if (QP) return UP;
      QP = 1;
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
      class Ms {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, Ms) {
          let qs = "@" + ss.name,
            Ps = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? qs += ss.raws.afterName : Ps && (qs += " "), ss.nodes) this.block(ss, qs + Ps);
          else {
            let as = (ss.raws.between || "") + (Ms ? ";" : "");
            this.builder(qs + Ps + as, ss)
          }
        }
        beforeAfter(ss, Ms) {
          let qs;
          qs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Ms ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let Ps = ss.parent,
            as = 0;
          for (; Ps && "root" !== Ps.type;) as += 1, Ps = Ps.parent;
          if (qs.includes("\n")) {
            let Ms = this.raw(ss, null, "indent");
            if (Ms.length)
              for (let ss = 0; ss < as; ss++) qs += Ms
          }
          return qs
        }
        block(ss, Ms) {
          let qs, Ps = this.raw(ss, "between", "beforeOpen");
          this.builder(Ms + Ps + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), qs = this.raw(ss, "after")) : qs = this.raw(ss, "after", "emptyBody"), qs && this.builder(qs), this.builder("}", ss, "end")
        }
        body(ss) {
          let Ms = ss.nodes.length - 1;
          for (; Ms > 0 && "comment" === ss.nodes[Ms].type;) Ms -= 1;
          let qs = this.raw(ss, "semicolon");
          for (let Ps = 0; Ps < ss.nodes.length; Ps++) {
            let as = ss.nodes[Ps],
              Ys = this.raw(as, "before");
            Ys && this.builder(Ys), this.stringify(as, Ms !== Ps || qs)
          }
        }
        comment(ss) {
          let Ms = this.raw(ss, "left", "commentLeft"),
            qs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + Ms + ss.text + qs + "*/", ss)
        }
        decl(ss, Ms) {
          let qs = this.raw(ss, "between", "colon"),
            Ps = ss.prop + qs + this.rawValue(ss, "value");
          ss.important && (Ps += ss.raws.important || " !important"), Ms && (Ps += ";"), this.builder(Ps, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(Ms, qs, Ps) {
          let as;
          if (Ps || (Ps = qs), qs && (as = Ms.raws[qs], "undefined" !== typeof as)) return as;
          let Ys = Ms.parent;
          if ("before" === Ps) {
            if (!Ys || "root" === Ys.type && Ys.first === Ms) return "";
            if (Ys && "document" === Ys.type) return ""
          }
          if (!Ys) return ss[Ps];
          let bs = Ms.root();
          if (bs.rawCache || (bs.rawCache = {}), "undefined" !== typeof bs.rawCache[Ps]) return bs.rawCache[Ps];
          if ("before" === Ps || "after" === Ps) return this.beforeAfter(Ms, Ps);
          {
            let ss = "raw" + ((gs = Ps)[0].toUpperCase() + gs.slice(1));
            this[ss] ? as = this[ss](bs, Ms) : bs.walk((ss => {
              if (as = ss.raws[qs], "undefined" !== typeof as) return !1
            }))
          }
          var gs;
          return "undefined" === typeof as && (as = ss[Ps]), bs.rawCache[Ps] = as, as
        }
        rawBeforeClose(ss) {
          let Ms;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Ms = ss.raws.after, Ms.includes("\n") && (Ms = Ms.replace(/[^\n]+$/, "")), !1
          })), Ms && (Ms = Ms.replace(/\S/g, "")), Ms
        }
        rawBeforeComment(ss, Ms) {
          let qs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return qs = ss.raws.before, qs.includes("\n") && (qs = qs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof qs ? qs = this.raw(Ms, null, "beforeDecl") : qs && (qs = qs.replace(/\S/g, "")), qs
        }
        rawBeforeDecl(ss, Ms) {
          let qs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return qs = ss.raws.before, qs.includes("\n") && (qs = qs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof qs ? qs = this.raw(Ms, null, "beforeRule") : qs && (qs = qs.replace(/\S/g, "")), qs
        }
        rawBeforeOpen(ss) {
          let Ms;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (Ms = ss.raws.between, "undefined" !== typeof Ms)) return !1
          })), Ms
        }
        rawBeforeRule(ss) {
          let Ms;
          return ss.walk((qs => {
            if (qs.nodes && (qs.parent !== ss || ss.first !== qs) && "undefined" !== typeof qs.raws.before) return Ms = qs.raws.before, Ms.includes("\n") && (Ms = Ms.replace(/[^\n]+$/, "")), !1
          })), Ms && (Ms = Ms.replace(/\S/g, "")), Ms
        }
        rawColon(ss) {
          let Ms;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return Ms = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), Ms
        }
        rawEmptyBody(ss) {
          let Ms;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (Ms = ss.raws.after, "undefined" !== typeof Ms)) return !1
          })), Ms
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let Ms;
          return ss.walk((qs => {
            let Ps = qs.parent;
            if (Ps && Ps !== ss && Ps.parent && Ps.parent === ss && "undefined" !== typeof qs.raws.before) {
              let ss = qs.raws.before.split("\n");
              return Ms = ss[ss.length - 1], Ms = Ms.replace(/\S/g, ""), !1
            }
          })), Ms
        }
        rawSemicolon(ss) {
          let Ms;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Ms = ss.raws.semicolon, "undefined" !== typeof Ms)) return !1
          })), Ms
        }
        rawValue(ss, Ms) {
          let qs = ss[Ms],
            Ps = ss.raws[Ms];
          return Ps && Ps.value === qs ? Ps.raw : qs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, Ms) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, Ms)
        }
      }
      return UP = Ms, Ms.default = Ms, UP
    }

    function Ea() {
      if (EP) return WP;
      EP = 1;
      let ss = Wa();

      function Ms(Ms, qs) {
        new ss(qs).stringify(Ms)
      }
      return WP = Ms, Ms.default = Ms, WP
    }

    function ca() {
      if (SP) return cP;
      SP = 1;
      let {
        isClean: ss,
        my: Ms
      } = Qa(), qs = GP(), Ps = Wa(), as = Ea();

      function Ys(ss, Ms) {
        let qs = new ss.constructor;
        for (let Ps in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, Ps)) continue;
          if ("proxyCache" === Ps) continue;
          let as = ss[Ps],
            bs = typeof as;
          "parent" === Ps && "object" === bs ? Ms && (qs[Ps] = Ms) : "source" === Ps ? qs[Ps] = as : Array.isArray(as) ? qs[Ps] = as.map((ss => Ys(ss, qs))) : ("object" === bs && null !== as && (as = Ys(as)), qs[Ps] = as)
        }
        return qs
      }
      class bs {
        constructor() {
          let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[Ms] = !0;
          for (let ss in qs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let Ms of qs[ss]) "function" === typeof Ms.clone ? this.append(Ms.clone()) : this.append(Ms)
            } else this[ss] = qs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let Ms = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Ms.input.from}:${Ms.start.line}:${Ms.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Ms in ss) this[Ms] = ss[Ms];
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
            Ms = Ys(this);
          for (let qs in ss) Ms[qs] = ss[qs];
          return Ms
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ms = this.clone(ss);
          return this.parent.insertAfter(this, Ms), Ms
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ms = this.clone(ss);
          return this.parent.insertBefore(this, Ms), Ms
        }
        error(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: qs,
              start: Ps
            } = this.rangeBy(Ms);
            return this.source.input.error(ss, {
              column: Ps.column,
              line: Ps.line
            }, {
              column: qs.column,
              line: qs.line
            }, Ms)
          }
          return new qs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, Ms) => "proxyOf" === Ms ? ss : "root" === Ms ? () => ss.root().toProxy() : ss[Ms],
            set: (ss, Ms, qs) => (ss[Ms] === qs || (ss[Ms] = qs, "prop" !== Ms && "value" !== Ms && "name" !== Ms && "params" !== Ms && "important" !== Ms && "text" !== Ms || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let Ms = this;
            for (; Ms = Ms.parent;) Ms[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, Ms) {
          let qs = this.source.start;
          if (ss.index) qs = this.positionInside(ss.index, Ms);
          else if (ss.word) {
            let Ps = (Ms = this.toString()).indexOf(ss.word); - 1 !== Ps && (qs = this.positionInside(Ps, Ms))
          }
          return qs
        }
        positionInside(ss, Ms) {
          let qs = Ms || this.toString(),
            Ps = this.source.start.column,
            as = this.source.start.line;
          for (let Ys = 0; Ys < ss; Ys++) "\n" === qs[Ys] ? (Ps = 1, as += 1) : Ps += 1;
          return {
            column: Ps,
            line: as
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let Ms = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            qs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Ms.column + 1,
              line: Ms.line
            };
          if (ss.word) {
            let Ps = this.toString(),
              as = Ps.indexOf(ss.word); - 1 !== as && (Ms = this.positionInside(as, Ps), qs = this.positionInside(as + ss.word.length, Ps))
          } else ss.start ? Ms = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (Ms = this.positionInside(ss.index)), ss.end ? qs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? qs = this.positionInside(ss.endIndex) : ss.index && (qs = this.positionInside(ss.index + 1));
          return (qs.line < Ms.line || qs.line === Ms.line && qs.column <= Ms.column) && (qs = {
            column: Ms.column + 1,
            line: Ms.line
          }), {
            end: qs,
            start: Ms
          }
        }
        raw(ss, Ms) {
          return (new Ps).raw(this, ss, Ms)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Ps = this,
              as = !1;
            for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
            for (let ss of Ms) ss === this ? as = !0 : as ? (this.parent.insertAfter(Ps, ss), Ps = ss) : this.parent.insertBefore(Ps, ss);
            as || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, Ms) {
          let qs = {},
            Ps = null == Ms;
          Ms = Ms || new Map;
          let as = 0;
          for (let Ys in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ys)) continue;
            if ("parent" === Ys || "proxyCache" === Ys) continue;
            let ss = this[Ys];
            if (Array.isArray(ss)) qs[Ys] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Ms) : ss));
            else if ("object" === typeof ss && ss.toJSON) qs[Ys] = ss.toJSON(null, Ms);
            else if ("source" === Ys) {
              let Ps = Ms.get(ss.input);
              null == Ps && (Ps = as, Ms.set(ss.input, as), as++), qs[Ys] = {
                end: ss.end,
                inputId: Ps,
                start: ss.start
              }
            } else qs[Ys] = ss
          }
          return Ps && (qs.inputs = [...Ms.keys()].map((ss => ss.toJSON()))), qs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : as;
          ss.stringify && (ss = ss.stringify);
          let Ms = "";
          return ss(this, (ss => {
            Ms += ss
          })), Ms
        }
        warn(ss, Ms, qs) {
          let Ps = {
            node: this
          };
          for (let as in qs) Ps[as] = qs[as];
          return ss.warn(Ms, Ps)
        }
        get proxyOf() {
          return this
        }
      }
      return cP = bs, bs.default = bs, cP
    }

    function Sa() {
      if (HP) return pP;
      HP = 1;
      let ss = ca();
      class Ms extends ss {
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
      return pP = Ms, Ms.default = Ms, pP
    }

    function pa() {
      if (nP) return KP;
      nP = 1;
      return KP = {
        nanoid: function() {
          let ss = "",
            Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Ms--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let qs = "",
              Ps = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ms;
            for (; Ps--;) qs += ss[Math.random() * ss.length | 0];
            return qs
          }
        }
      }, KP
    }

    function Ha() {
      if (kP) return IP;
      kP = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Ms
      } = iP, {
        existsSync: qs,
        readFileSync: Ps
      } = iP, {
        dirname: as,
        join: Ys
      } = iP;
      class bs {
        constructor(ss, Ms) {
          if (!1 === Ms.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let qs = Ms.map ? Ms.map.prev : void 0,
            Ps = this.loadMap(Ms.from, qs);
          !this.mapFile && Ms.from && (this.mapFile = Ms.from), this.mapFile && (this.root = as(this.mapFile)), Ps && (this.text = Ps)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return Ms = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Ms, "base64").toString() : window.atob(Ms);
          var Ms;
          let qs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + qs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let Ms = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Ms) return;
          let qs = ss.lastIndexOf(Ms.pop()),
            Ps = ss.indexOf("*/", qs);
          qs > -1 && Ps > -1 && (this.annotation = this.getAnnotationURL(ss.substring(qs, Ps)))
        }
        loadFile(ss) {
          if (this.root = as(ss), qs(ss)) return this.mapFile = ss, Ps(ss, "utf-8").toString().trim()
        }
        loadMap(qs, Ps) {
          if (!1 === Ps) return !1;
          if (Ps) {
            if ("string" === typeof Ps) return Ps;
            if ("function" !== typeof Ps) {
              if (Ps instanceof ss) return Ms.fromSourceMap(Ps).toString();
              if (Ps instanceof Ms) return Ps.toString();
              if (this.isMap(Ps)) return JSON.stringify(Ps);
              throw new Error("Unsupported previous source map format: " + Ps.toString())
            } {
              let ss = Ps(qs);
              if (ss) {
                let Ms = this.loadFile(ss);
                if (!Ms) throw new Error("Unable to load previous source map: " + ss.toString());
                return Ms
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return qs && (ss = Ys(as(qs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, Ms) {
          return !!ss && ss.substr(0, Ms.length) === Ms
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return IP = bs, bs.default = bs, IP
    }

    function Ka() {
      if (LP) return xP;
      LP = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Ms
      } = iP, {
        fileURLToPath: qs,
        pathToFileURL: Ps
      } = iP, {
        isAbsolute: as,
        resolve: Ys
      } = iP, {
        nanoid: bs
      } = pa(), gs = iP, vs = GP(), Fs = Ha(), zs = Symbol("fromOffsetCache"), Xs = Boolean(ss && Ms), ds = Boolean(Ys && as);
      class os {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Ms.from && (!ds || /^\w+:\/\//.test(Ms.from) || as(Ms.from) ? this.file = Ms.from : this.file = Ys(Ms.from)), ds && Xs) {
            let ss = new Fs(this.css, Ms);
            if (ss.text) {
              this.map = ss;
              let Ms = ss.consumer().file;
              !this.file && Ms && (this.file = this.mapResolve(Ms))
            }
          }
          this.file || (this.id = "<input css " + bs(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, Ms, qs) {
          let as, Ys, bs, gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Ms && "object" === typeof Ms) {
            let ss = Ms,
              Ps = qs;
            if ("number" === typeof ss.offset) {
              let Ps = this.fromOffset(ss.offset);
              Ms = Ps.line, qs = Ps.col
            } else Ms = ss.line, qs = ss.column;
            if ("number" === typeof Ps.offset) {
              let ss = this.fromOffset(Ps.offset);
              Ys = ss.line, bs = ss.col
            } else Ys = Ps.line, bs = Ps.column
          } else if (!qs) {
            let ss = this.fromOffset(Ms);
            Ms = ss.line, qs = ss.col
          }
          let Fs = this.origin(Ms, qs, Ys, bs);
          return as = Fs ? new vs(ss, void 0 === Fs.endLine ? Fs.line : {
            column: Fs.column,
            line: Fs.line
          }, void 0 === Fs.endLine ? Fs.column : {
            column: Fs.endColumn,
            line: Fs.endLine
          }, Fs.source, Fs.file, gs.plugin) : new vs(ss, void 0 === Ys ? Ms : {
            column: qs,
            line: Ms
          }, void 0 === Ys ? qs : {
            column: bs,
            line: Ys
          }, this.css, this.file, gs.plugin), as.input = {
            column: qs,
            endColumn: bs,
            endLine: Ys,
            line: Ms,
            source: this.css
          }, this.file && (Ps && (as.input.url = Ps(this.file).toString()), as.input.file = this.file), as
        }
        fromOffset(ss) {
          let Ms, qs;
          if (this[zs]) qs = this[zs];
          else {
            let ss = this.css.split("\n");
            qs = new Array(ss.length);
            let Ms = 0;
            for (let Ps = 0, as = ss.length; Ps < as; Ps++) qs[Ps] = Ms, Ms += ss[Ps].length + 1;
            this[zs] = qs
          }
          Ms = qs[qs.length - 1];
          let Ps = 0;
          if (ss >= Ms) Ps = qs.length - 1;
          else {
            let Ms, as = qs.length - 2;
            for (; Ps < as;)
              if (Ms = Ps + (as - Ps >> 1), ss < qs[Ms]) as = Ms - 1;
              else {
                if (!(ss >= qs[Ms + 1])) {
                  Ps = Ms;
                  break
                }
                Ps = Ms + 1
              }
          }
          return {
            col: ss - qs[Ps] + 1,
            line: Ps + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Ys(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, Ms, Ys, bs) {
          if (!this.map) return !1;
          let gs, vs, Fs = this.map.consumer(),
            zs = Fs.originalPositionFor({
              column: Ms,
              line: ss
            });
          if (!zs.source) return !1;
          "number" === typeof Ys && (gs = Fs.originalPositionFor({
            column: bs,
            line: Ys
          })), vs = as(zs.source) ? Ps(zs.source) : new URL(zs.source, this.map.consumer().sourceRoot || Ps(this.map.mapFile));
          let Xs = {
            column: zs.column,
            endColumn: gs && gs.column,
            endLine: gs && gs.line,
            line: zs.line,
            url: vs.toString()
          };
          if ("file:" === vs.protocol) {
            if (!qs) throw new Error("file: protocol is not available in this PostCSS build");
            Xs.file = qs(vs)
          }
          let ds = Fs.sourceContentFor(zs.source);
          return ds && (Xs.source = ds), Xs
        }
        toJSON() {
          let ss = {};
          for (let Ms of ["hasBOM", "css", "file", "id"]) null != this[Ms] && (ss[Ms] = this[Ms]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return xP = os, os.default = os, gs && gs.registerInput && gs.registerInput(os), xP
    }

    function na() {
      if (lP) return TP;
      lP = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Ms
      } = iP, {
        dirname: qs,
        relative: Ps,
        resolve: as,
        sep: Ys
      } = iP, {
        pathToFileURL: bs
      } = iP, gs = Ka(), vs = Boolean(ss && Ms), Fs = Boolean(qs && as && Ps && Ys);
      return TP = class {
        constructor(ss, Ms, qs, Ps) {
          this.stringify = ss, this.mapOpts = qs.map || {}, this.root = Ms, this.opts = qs, this.css = Ps, this.originalCSS = Ps, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Ms = "\n";
          this.css.includes("\r\n") && (Ms = "\r\n"), this.css += Ms + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let Ms of this.previous()) {
            let Ps, as = this.toUrl(this.path(Ms.file)),
              Ys = Ms.root || qs(Ms.file);
            !1 === this.mapOpts.sourcesContent ? (Ps = new ss(Ms.text), Ps.sourcesContent && (Ps.sourcesContent = null)) : Ps = Ms.consumer(), this.map.applySourceMap(Ps, as, this.toUrl(this.path(Ys)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let Ms = this.root.nodes.length - 1; Ms >= 0; Ms--) ss = this.root.nodes[Ms], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Ms)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Fs && vs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (Ms => {
              ss += Ms
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = Ms.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Ms({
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
          this.css = "", this.map = new Ms({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, qs, Ps = 1,
            as = 1,
            Ys = "<no source>",
            bs = {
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
          this.stringify(this.root, ((Ms, gs, vs) => {
            if (this.css += Ms, gs && "end" !== vs && (bs.generated.line = Ps, bs.generated.column = as - 1, gs.source && gs.source.start ? (bs.source = this.sourcePath(gs), bs.original.line = gs.source.start.line, bs.original.column = gs.source.start.column - 1, this.map.addMapping(bs)) : (bs.source = Ys, bs.original.line = 1, bs.original.column = 0, this.map.addMapping(bs))), ss = Ms.match(/\n/g), ss ? (Ps += ss.length, qs = Ms.lastIndexOf("\n"), as = Ms.length - qs) : as += Ms.length, gs && "start" !== vs) {
              let ss = gs.parent || {
                raws: {}
              };
              ("decl" === gs.type || "atrule" === gs.type && !gs.nodes) && gs === ss.last && !ss.raws.semicolon || (gs.source && gs.source.end ? (bs.source = this.sourcePath(gs), bs.original.line = gs.source.end.line, bs.original.column = gs.source.end.column - 1, bs.generated.line = Ps, bs.generated.column = as - 2, this.map.addMapping(bs)) : (bs.source = Ys, bs.original.line = 1, bs.original.column = 0, bs.generated.line = Ps, bs.generated.column = as - 1, this.map.addMapping(bs)))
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
          let Ms = this.memoizedPaths.get(ss);
          if (Ms) return Ms;
          let Ys = this.opts.to ? qs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ys = qs(as(Ys, this.mapOpts.annotation)));
          let bs = Ps(Ys, ss);
          return this.memoizedPaths.set(ss, bs), bs
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let Ms = ss.source.input.map;
                this.previousMaps.includes(Ms) || this.previousMaps.push(Ms)
              }
            }));
            else {
              let ss = new gs(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((Ms => {
            if (Ms.source) {
              let qs = Ms.source.input.from;
              if (qs && !ss[qs]) {
                ss[qs] = !0;
                let Ps = this.usesFileUrls ? this.toFileUrl(qs) : this.toUrl(this.path(qs));
                this.map.setSourceContent(Ps, Ms.source.input.css)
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
          let Ms = this.memoizedFileURLs.get(ss);
          if (Ms) return Ms;
          if (bs) {
            let Ms = bs(ss).toString();
            return this.memoizedFileURLs.set(ss, Ms), Ms
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let Ms = this.memoizedURLs.get(ss);
          if (Ms) return Ms;
          "\\" === Ys && (ss = ss.replace(/\\/g, "/"));
          let qs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, qs), qs
        }
      }
    }

    function Ia() {
      if (fP) return AP;
      fP = 1;
      let ss = ca();
      class Ms extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return AP = Ms, Ms.default = Ms, AP
    }

    function ka() {
      if (yP) return RP;
      yP = 1;
      let ss, Ms, qs, Ps, {
          isClean: as,
          my: Ys
        } = Qa(),
        bs = Sa(),
        gs = Ia(),
        vs = ca();

      function Fs(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = Fs(ss.nodes)), delete ss.source, ss)))
      }

      function zs(ss) {
        if (ss[as] = !1, ss.proxyOf.nodes)
          for (let Ms of ss.proxyOf.nodes) zs(Ms)
      }
      class Xs extends vs {
        append() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          for (let Ps of Ms) {
            let ss = this.normalize(Ps, this.last);
            for (let Ms of ss) this.proxyOf.nodes.push(Ms)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let Ms of this.nodes) Ms.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let Ms, qs, Ps = this.getIterator();
          for (; this.indexes[Ps] < this.proxyOf.nodes.length && (Ms = this.indexes[Ps], qs = ss(this.proxyOf.nodes[Ms], Ms), !1 !== qs);) this.indexes[Ps] += 1;
          return delete this.indexes[Ps], qs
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
            get: (ss, Ms) => "proxyOf" === Ms ? ss : ss[Ms] ? "each" === Ms || "string" === typeof Ms && Ms.startsWith("walk") ? function() {
              for (var qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
              return ss[Ms](...Ps.map((ss => "function" === typeof ss ? (Ms, qs) => ss(Ms.toProxy(), qs) : ss)))
            } : "every" === Ms || "some" === Ms ? qs => ss[Ms]((function(ss) {
              for (var Ms = arguments.length, Ps = new Array(Ms > 1 ? Ms - 1 : 0), as = 1; as < Ms; as++) Ps[as - 1] = arguments[as];
              return qs(ss.toProxy(), ...Ps)
            })) : "root" === Ms ? () => ss.root().toProxy() : "nodes" === Ms ? ss.nodes.map((ss => ss.toProxy())) : "first" === Ms || "last" === Ms ? ss[Ms].toProxy() : ss[Ms] : ss[Ms],
            set: (ss, Ms, qs) => (ss[Ms] === qs || (ss[Ms] = qs, "name" !== Ms && "params" !== Ms && "selector" !== Ms || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, Ms) {
          let qs, Ps = this.index(ss),
            as = this.normalize(Ms, this.proxyOf.nodes[Ps]).reverse();
          Ps = this.index(ss);
          for (let Ys of as) this.proxyOf.nodes.splice(Ps + 1, 0, Ys);
          for (let Ys in this.indexes) qs = this.indexes[Ys], Ps < qs && (this.indexes[Ys] = qs + as.length);
          return this.markDirty(), this
        }
        insertBefore(ss, Ms) {
          let qs, Ps = this.index(ss),
            as = 0 === Ps && "prepend",
            Ys = this.normalize(Ms, this.proxyOf.nodes[Ps], as).reverse();
          Ps = this.index(ss);
          for (let bs of Ys) this.proxyOf.nodes.splice(Ps, 0, bs);
          for (let bs in this.indexes) qs = this.indexes[bs], Ps <= qs && (this.indexes[bs] = qs + Ys.length);
          return this.markDirty(), this
        }
        normalize(Ps, vs) {
          if ("string" === typeof Ps) Ps = Fs(ss(Ps).nodes);
          else if ("undefined" === typeof Ps) Ps = [];
          else if (Array.isArray(Ps)) {
            Ps = Ps.slice(0);
            for (let ss of Ps) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === Ps.type && "document" !== this.type) {
            Ps = Ps.nodes.slice(0);
            for (let ss of Ps) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (Ps.type) Ps = [Ps];
          else if (Ps.prop) {
            if ("undefined" === typeof Ps.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Ps.value && (Ps.value = String(Ps.value)), Ps = [new bs(Ps)]
          } else if (Ps.selector) Ps = [new Ms(Ps)];
          else if (Ps.name) Ps = [new qs(Ps)];
          else {
            if (!Ps.text) throw new Error("Unknown node type in node creation");
            Ps = [new gs(Ps)]
          }
          return Ps.map((ss => (ss[Ys] || Xs.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[as] && zs(ss), "undefined" === typeof ss.raws.before && vs && "undefined" !== typeof vs.raws.before && (ss.raws.before = vs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          Ms = Ms.reverse();
          for (let Ps of Ms) {
            let ss = this.normalize(Ps, this.first, "prepend").reverse();
            for (let Ms of ss) this.proxyOf.nodes.unshift(Ms);
            for (let Ms in this.indexes) this.indexes[Ms] = this.indexes[Ms] + ss.length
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
          let Ms;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let qs in this.indexes) Ms = this.indexes[qs], Ms >= ss && (this.indexes[qs] = Ms - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, Ms, qs) {
          return qs || (qs = Ms, Ms = {}), this.walkDecls((Ps => {
            Ms.props && !Ms.props.includes(Ps.prop) || Ms.fast && !Ps.value.includes(Ms.fast) || (Ps.value = Ps.value.replace(ss, qs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((Ms, qs) => {
            let Ps;
            try {
              Ps = ss(Ms, qs)
            } catch (as) {
              throw Ms.addToError(as)
            }
            return !1 !== Ps && Ms.walk && (Ps = Ms.walk(ss)), Ps
          }))
        }
        walkAtRules(ss, Ms) {
          return Ms ? ss instanceof RegExp ? this.walk(((qs, Ps) => {
            if ("atrule" === qs.type && ss.test(qs.name)) return Ms(qs, Ps)
          })) : this.walk(((qs, Ps) => {
            if ("atrule" === qs.type && qs.name === ss) return Ms(qs, Ps)
          })) : (Ms = ss, this.walk(((ss, qs) => {
            if ("atrule" === ss.type) return Ms(ss, qs)
          })))
        }
        walkComments(ss) {
          return this.walk(((Ms, qs) => {
            if ("comment" === Ms.type) return ss(Ms, qs)
          }))
        }
        walkDecls(ss, Ms) {
          return Ms ? ss instanceof RegExp ? this.walk(((qs, Ps) => {
            if ("decl" === qs.type && ss.test(qs.prop)) return Ms(qs, Ps)
          })) : this.walk(((qs, Ps) => {
            if ("decl" === qs.type && qs.prop === ss) return Ms(qs, Ps)
          })) : (Ms = ss, this.walk(((ss, qs) => {
            if ("decl" === ss.type) return Ms(ss, qs)
          })))
        }
        walkRules(ss, Ms) {
          return Ms ? ss instanceof RegExp ? this.walk(((qs, Ps) => {
            if ("rule" === qs.type && ss.test(qs.selector)) return Ms(qs, Ps)
          })) : this.walk(((qs, Ps) => {
            if ("rule" === qs.type && qs.selector === ss) return Ms(qs, Ps)
          })) : (Ms = ss, this.walk(((ss, qs) => {
            if ("rule" === ss.type) return Ms(ss, qs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Xs.registerParse = Ms => {
        ss = Ms
      }, Xs.registerRule = ss => {
        Ms = ss
      }, Xs.registerAtRule = ss => {
        qs = ss
      }, Xs.registerRoot = ss => {
        Ps = ss
      }, RP = Xs, Xs.default = Xs, Xs.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, qs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, Ms.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, bs.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, gs.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, Ps.prototype), ss[Ys] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Xs.rebuild(ss)
        }))
      }, RP
    }

    function xa() {
      if (eP) return CP;
      eP = 1;
      let ss, Ms, qs = ka();
      class Ps extends qs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Ms, this, qs).stringify()
        }
      }
      return Ps.registerLazyResult = Ms => {
        ss = Ms
      }, Ps.registerProcessor = ss => {
        Ms = ss
      }, CP = Ps, Ps.default = Ps, CP
    }

    function La() {
      if (NP) return hP;
      NP = 1;
      let ss = {};
      return hP = function(Ms) {
        ss[Ms] || (ss[Ms] = !0, "undefined" !== typeof console && console.warn && console.warn(Ms))
      }
    }

    function Ta() {
      if (VP) return uP;
      VP = 1;
      class ss {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, Ms.node && Ms.node.source) {
            let ss = Ms.node.rangeBy(Ms);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let qs in Ms) this[qs] = Ms[qs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return uP = ss, ss.default = ss, uP
    }

    function la() {
      if (rP) return wP;
      rP = 1;
      let ss = Ta();
      class Ms {
        constructor(ss, Ms, qs) {
          this.processor = ss, this.messages = [], this.root = Ms, this.opts = qs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Ms) {
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          qs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (qs.plugin = this.lastPlugin.postcssPlugin);
          let Ps = new ss(Ms, qs);
          return this.messages.push(Ps), Ps
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return wP = Ms, Ms.default = Ms, wP
    }

    function Aa() {
      if (Ma) return sa;
      Ma = 1;
      let ss = ka();
      class Ms extends ss {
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
      return sa = Ms, Ms.default = Ms, ss.registerAtRule(Ms), sa
    }

    function fa() {
      if (Pa) return qa;
      Pa = 1;
      let ss, Ms, qs = ka();
      class Ps extends qs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, Ms, qs) {
          let Ps = super.normalize(ss);
          if (Ms)
            if ("prepend" === qs) this.nodes.length > 1 ? Ms.raws.before = this.nodes[1].raws.before : delete Ms.raws.before;
            else if (this.first !== Ms)
            for (let as of Ps) as.raws.before = Ms.raws.before;
          return Ps
        }
        removeChild(ss, Ms) {
          let qs = this.index(ss);
          return !Ms && 0 === qs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[qs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Ms, this, qs).stringify()
        }
      }
      return Ps.registerLazyResult = Ms => {
        ss = Ms
      }, Ps.registerProcessor = ss => {
        Ms = ss
      }, qa = Ps, Ps.default = Ps, qs.registerRoot(Ps), qa
    }

    function Ra() {
      if (Ya) return aa;
      Ya = 1;
      let ss = {
        comma: Ms => ss.split(Ms, [","], !0),
        space: Ms => ss.split(Ms, [" ", "\n", "\t"]),
        split(ss, Ms, qs) {
          let Ps = [],
            as = "",
            Ys = !1,
            bs = 0,
            gs = !1,
            vs = "",
            Fs = !1;
          for (let zs of ss) Fs ? Fs = !1 : "\\" === zs ? Fs = !0 : gs ? zs === vs && (gs = !1) : '"' === zs || "'" === zs ? (gs = !0, vs = zs) : "(" === zs ? bs += 1 : ")" === zs ? bs > 0 && (bs -= 1) : 0 === bs && Ms.includes(zs) && (Ys = !0), Ys ? ("" !== as && Ps.push(as.trim()), as = "", Ys = !1) : as += zs;
          return (qs || "" !== as) && Ps.push(as.trim()), Ps
        }
      };
      return aa = ss, ss.default = ss, aa
    }

    function ya() {
      if (ga) return ba;
      ga = 1;
      let ss = ka(),
        Ms = Ra();
      class qs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Ms.comma(this.selector)
        }
        set selectors(ss) {
          let Ms = this.selector ? this.selector.match(/,\s*/) : null,
            qs = Ms ? Ms[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(qs)
        }
      }
      return ba = qs, qs.default = qs, ss.registerRule(qs), ba
    }

    function Ca() {
      if (Fa) return va;
      Fa = 1;
      let ss = Sa(),
        Ms = function() {
          if (mP) return jP;
          mP = 1;
          const ss = "'".charCodeAt(0),
            Ms = '"'.charCodeAt(0),
            qs = "\\".charCodeAt(0),
            Ps = "/".charCodeAt(0),
            as = "\n".charCodeAt(0),
            Ys = " ".charCodeAt(0),
            bs = "\f".charCodeAt(0),
            gs = "\t".charCodeAt(0),
            vs = "\r".charCodeAt(0),
            Fs = "[".charCodeAt(0),
            zs = "]".charCodeAt(0),
            Xs = "(".charCodeAt(0),
            ds = ")".charCodeAt(0),
            os = "{".charCodeAt(0),
            Bs = "}".charCodeAt(0),
            Os = ";".charCodeAt(0),
            is = "*".charCodeAt(0),
            Ds = ":".charCodeAt(0),
            ts = "@".charCodeAt(0),
            Gs = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Zs = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Us = /.[\r\n"'(/\\]/,
            Qs = /[\da-f]/i;
          return jP = function(Ws) {
            let Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ts = Ws.css.valueOf(),
              ls = Ls.ignoreErrors,
              As = Ts.length,
              fs = 0,
              Rs = [],
              ys = [];

            function Cs(ss) {
              throw Ws.error("Unclosed " + ss, fs)
            }
            return {
              back: function(ss) {
                ys.push(ss)
              },
              endOfFile: function() {
                return 0 === ys.length && fs >= As
              },
              nextToken: function(Ws) {
                if (ys.length) return ys.pop();
                if (fs >= As) return;
                let Ls = !!Ws && Ws.ignoreUnclosed;
                switch (Es = Ts.charCodeAt(fs), Es) {
                  case as:
                  case Ys:
                  case gs:
                  case vs:
                  case bs:
                    cs = fs;
                    do {
                      cs += 1, Es = Ts.charCodeAt(cs)
                    } while (Es === Ys || Es === as || Es === gs || Es === vs || Es === bs);
                    xs = ["space", Ts.slice(fs, cs)], fs = cs - 1;
                    break;
                  case Fs:
                  case zs:
                  case os:
                  case Bs:
                  case Ds:
                  case Os:
                  case ds: {
                    let ss = String.fromCharCode(Es);
                    xs = [ss, ss, fs];
                    break
                  }
                  case Xs:
                    if (Is = Rs.length ? Rs.pop()[1] : "", ks = Ts.charCodeAt(fs + 1), "url" === Is && ks !== ss && ks !== Ms && ks !== Ys && ks !== as && ks !== gs && ks !== bs && ks !== vs) {
                      cs = fs;
                      do {
                        if (Ks = !1, cs = Ts.indexOf(")", cs + 1), -1 === cs) {
                          if (ls || Ls) {
                            cs = fs;
                            break
                          }
                          Cs("bracket")
                        }
                        for (ns = cs; Ts.charCodeAt(ns - 1) === qs;) ns -= 1, Ks = !Ks
                      } while (Ks);
                      xs = ["brackets", Ts.slice(fs, cs + 1), fs, cs], fs = cs
                    } else cs = Ts.indexOf(")", fs + 1), ps = Ts.slice(fs, cs + 1), -1 === cs || Us.test(ps) ? xs = ["(", "(", fs] : (xs = ["brackets", ps, fs, cs], fs = cs);
                    break;
                  case ss:
                  case Ms:
                    Ss = Es === ss ? "'" : '"', cs = fs;
                    do {
                      if (Ks = !1, cs = Ts.indexOf(Ss, cs + 1), -1 === cs) {
                        if (ls || Ls) {
                          cs = fs + 1;
                          break
                        }
                        Cs("string")
                      }
                      for (ns = cs; Ts.charCodeAt(ns - 1) === qs;) ns -= 1, Ks = !Ks
                    } while (Ks);
                    xs = ["string", Ts.slice(fs, cs + 1), fs, cs], fs = cs;
                    break;
                  case ts:
                    Gs.lastIndex = fs + 1, Gs.test(Ts), cs = 0 === Gs.lastIndex ? Ts.length - 1 : Gs.lastIndex - 2, xs = ["at-word", Ts.slice(fs, cs + 1), fs, cs], fs = cs;
                    break;
                  case qs:
                    for (cs = fs, Hs = !0; Ts.charCodeAt(cs + 1) === qs;) cs += 1, Hs = !Hs;
                    if (Es = Ts.charCodeAt(cs + 1), Hs && Es !== Ps && Es !== Ys && Es !== as && Es !== gs && Es !== vs && Es !== bs && (cs += 1, Qs.test(Ts.charAt(cs)))) {
                      for (; Qs.test(Ts.charAt(cs + 1));) cs += 1;
                      Ts.charCodeAt(cs + 1) === Ys && (cs += 1)
                    }
                    xs = ["word", Ts.slice(fs, cs + 1), fs, cs], fs = cs;
                    break;
                  default:
                    Es === Ps && Ts.charCodeAt(fs + 1) === is ? (cs = Ts.indexOf("*/", fs + 2) + 1, 0 === cs && (ls || Ls ? cs = Ts.length : Cs("comment")), xs = ["comment", Ts.slice(fs, cs + 1), fs, cs], fs = cs) : (Zs.lastIndex = fs + 1, Zs.test(Ts), cs = 0 === Zs.lastIndex ? Ts.length - 1 : Zs.lastIndex - 2, xs = ["word", Ts.slice(fs, cs + 1), fs, cs], Rs.push(xs), fs = cs)
                }
                return fs++, xs
              },
              position: function() {
                return fs
              }
            }
          }, jP
        }(),
        qs = Ia(),
        Ps = Aa(),
        as = fa(),
        Ys = ya();
      const bs = {
        empty: !0,
        space: !0
      };
      return va = class {
        constructor(ss) {
          this.input = ss, this.root = new as, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let Ms, qs, as, Ys = new Ps;
          Ys.name = ss[1].slice(1), "" === Ys.name && this.unnamedAtrule(Ys, ss), this.init(Ys, ss[2]);
          let bs = !1,
            gs = !1,
            vs = [],
            Fs = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Ms = (ss = this.tokenizer.nextToken())[0], "(" === Ms || "[" === Ms ? Fs.push("(" === Ms ? ")" : "]") : "{" === Ms && Fs.length > 0 ? Fs.push("}") : Ms === Fs[Fs.length - 1] && Fs.pop(), 0 === Fs.length) {
              if (";" === Ms) {
                Ys.source.end = this.wG(ss[2]), Ys.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Ms) {
                gs = !0;
                break
              }
              if ("}" === Ms) {
                if (vs.length > 0) {
                  for (as = vs.length - 1, qs = vs[as]; qs && "space" === qs[0];) qs = vs[--as];
                  qs && (Ys.source.end = this.wG(qs[3] || qs[2]), Ys.source.end.offset++)
                }
                this.end(ss);
                break
              }
              vs.push(ss)
            } else vs.push(ss);
            if (this.tokenizer.endOfFile()) {
              bs = !0;
              break
            }
          }
          Ys.raws.between = this.spacesAndCommentsFromEnd(vs), vs.length ? (Ys.raws.afterName = this.spacesAndCommentsFromStart(vs), this.raw(Ys, "params", vs), bs && (ss = vs[vs.length - 1], Ys.source.end = this.wG(ss[3] || ss[2]), Ys.source.end.offset++, this.spaces = Ys.raws.between, Ys.raws.between = "")) : (Ys.raws.afterName = "", Ys.params = ""), gs && (Ys.nodes = [], this.current = Ys)
        }
        checkMissedSemicolon(ss) {
          let Ms = this.colon(ss);
          if (!1 === Ms) return;
          let qs, Ps = 0;
          for (let as = Ms - 1; as >= 0 && (qs = ss[as], "space" === qs[0] || (Ps += 1, 2 !== Ps)); as--);
          throw this.input.error("Missed semicolon", "word" === qs[0] ? qs[3] + 1 : qs[2])
        }
        colon(ss) {
          let Ms, qs, Ps, as = 0;
          for (let [Ys, bs] of ss.entries()) {
            if (Ms = bs, qs = Ms[0], "(" === qs && (as += 1), ")" === qs && (as -= 1), 0 === as && ":" === qs) {
              if (Ps) {
                if ("word" === Ps[0] && "progid" === Ps[1]) continue;
                return Ys
              }
              this.doubleColon(Ms)
            }
            Ps = Ms
          }
          return !1
        }
        comment(ss) {
          let Ms = new qs;
          this.init(Ms, ss[2]), Ms.source.end = this.wG(ss[3] || ss[2]), Ms.source.end.offset++;
          let Ps = ss[1].slice(2, -2);
          if (/^\s*$/.test(Ps)) Ms.text = "", Ms.raws.left = Ps, Ms.raws.right = "";
          else {
            let ss = Ps.match(/^(\s*)([^]*\S)(\s*)$/);
            Ms.text = ss[2], Ms.raws.left = ss[1], Ms.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Ms(this.input)
        }
        decl(Ms, qs) {
          let Ps = new ss;
          this.init(Ps, Ms[0][2]);
          let as, Ys = Ms[Ms.length - 1];
          for (";" === Ys[0] && (this.semicolon = !0, Ms.pop()), Ps.source.end = this.wG(Ys[3] || Ys[2] || function(ss) {
              for (let Ms = ss.length - 1; Ms >= 0; Ms--) {
                let qs = ss[Ms],
                  Ps = qs[3] || qs[2];
                if (Ps) return Ps
              }
            }(Ms)), Ps.source.end.offset++;
            "word" !== Ms[0][0];) 1 === Ms.length && this.unknownWord(Ms), Ps.raws.before += Ms.shift()[1];
          for (Ps.source.start = this.wG(Ms[0][2]), Ps.prop = ""; Ms.length;) {
            let ss = Ms[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            Ps.prop += Ms.shift()[1]
          }
          for (Ps.raws.between = ""; Ms.length;) {
            if (as = Ms.shift(), ":" === as[0]) {
              Ps.raws.between += as[1];
              break
            }
            "word" === as[0] && /\w/.test(as[1]) && this.unknownWord([as]), Ps.raws.between += as[1]
          }
          "_" !== Ps.prop[0] && "*" !== Ps.prop[0] || (Ps.raws.before += Ps.prop[0], Ps.prop = Ps.prop.slice(1));
          let bs, gs = [];
          for (; Ms.length && (bs = Ms[0][0], "space" === bs || "comment" === bs);) gs.push(Ms.shift());
          this.precheckMissedSemicolon(Ms);
          for (let ss = Ms.length - 1; ss >= 0; ss--) {
            if (as = Ms[ss], "!important" === as[1].toLowerCase()) {
              Ps.important = !0;
              let qs = this.stringFrom(Ms, ss);
              qs = this.spacesFromEnd(Ms) + qs, " !important" !== qs && (Ps.raws.important = qs);
              break
            }
            if ("important" === as[1].toLowerCase()) {
              let qs = Ms.slice(0),
                as = "";
              for (let Ms = ss; Ms > 0; Ms--) {
                let ss = qs[Ms][0];
                if (0 === as.trim().indexOf("!") && "space" !== ss) break;
                as = qs.pop()[1] + as
              }
              0 === as.trim().indexOf("!") && (Ps.important = !0, Ps.raws.important = as, Ms = qs)
            }
            if ("space" !== as[0] && "comment" !== as[0]) break
          }
          Ms.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (Ps.raws.between += gs.map((ss => ss[1])).join(""), gs = []), this.raw(Ps, "value", gs.concat(Ms), qs), Ps.value.includes(":") && !qs && this.checkMissedSemicolon(Ms)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let Ms = new Ys;
          this.init(Ms, ss[2]), Ms.selector = "", Ms.raws.between = "", this.current = Ms
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wG(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wG(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wG(ss) {
          let Ms = this.input.fromOffset(ss);
          return {
            column: Ms.col,
            line: Ms.line,
            offset: ss
          }
        }
        init(ss, Ms) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.wG(Ms)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let Ms = !1,
            qs = null,
            Ps = !1,
            as = null,
            Ys = [],
            bs = ss[1].startsWith("--"),
            gs = [],
            vs = ss;
          for (; vs;) {
            if (qs = vs[0], gs.push(vs), "(" === qs || "[" === qs) as || (as = vs), Ys.push("(" === qs ? ")" : "]");
            else if (bs && Ps && "{" === qs) as || (as = vs), Ys.push("}");
            else if (0 === Ys.length) {
              if (";" === qs) {
                if (Ps) return void this.decl(gs, bs);
                break
              }
              if ("{" === qs) return void this.rule(gs);
              if ("}" === qs) {
                this.tokenizer.back(gs.pop()), Ms = !0;
                break
              }
              ":" === qs && (Ps = !0)
            } else qs === Ys[Ys.length - 1] && (Ys.pop(), 0 === Ys.length && (as = null));
            vs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Ms = !0), Ys.length > 0 && this.unclosedBracket(as), Ms && Ps) {
            if (!bs)
              for (; gs.length && (vs = gs[gs.length - 1][0], "space" === vs || "comment" === vs);) this.tokenizer.back(gs.pop());
            this.decl(gs, bs)
          } else this.unknownWord(gs)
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
        raw(ss, Ms, qs, Ps) {
          let as, Ys, gs, vs, Fs = qs.length,
            zs = "",
            Xs = !0;
          for (let ds = 0; ds < Fs; ds += 1) as = qs[ds], Ys = as[0], "space" !== Ys || ds !== Fs - 1 || Ps ? "comment" === Ys ? (vs = qs[ds - 1] ? qs[ds - 1][0] : "empty", gs = qs[ds + 1] ? qs[ds + 1][0] : "empty", bs[vs] || bs[gs] || "," === zs.slice(-1) ? Xs = !1 : zs += as[1]) : zs += as[1] : Xs = !1;
          if (!Xs) {
            let Ps = qs.reduce(((ss, Ms) => ss + Ms[1]), "");
            ss.raws[Ms] = {
              raw: Ps,
              value: zs
            }
          }
          ss[Ms] = zs
        }
        rule(ss) {
          ss.pop();
          let Ms = new Ys;
          this.init(Ms, ss[0][2]), Ms.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(Ms, "selector", ss), this.current = Ms
        }
        spacesAndCommentsFromEnd(ss) {
          let Ms, qs = "";
          for (; ss.length && (Ms = ss[ss.length - 1][0], "space" === Ms || "comment" === Ms);) qs = ss.pop()[1] + qs;
          return qs
        }
        spacesAndCommentsFromStart(ss) {
          let Ms, qs = "";
          for (; ss.length && (Ms = ss[0][0], "space" === Ms || "comment" === Ms);) qs += ss.shift()[1];
          return qs
        }
        spacesFromEnd(ss) {
          let Ms, qs = "";
          for (; ss.length && (Ms = ss[ss.length - 1][0], "space" === Ms);) qs = ss.pop()[1] + qs;
          return qs
        }
        stringFrom(ss, Ms) {
          let qs = "";
          for (let Ps = Ms; Ps < ss.length; Ps++) qs += ss[Ps][1];
          return ss.splice(Ms, ss.length - Ms), qs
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
        unnamedAtrule(ss, Ms) {
          throw this.input.error("At-rule without name", {
            offset: Ms[2]
          }, {
            offset: Ms[2] + Ms[1].length
          })
        }
      }
    }

    function ea() {
      if (Xa) return za;
      Xa = 1;
      let ss = ka(),
        Ms = Ca(),
        qs = Ka();

      function Ps(ss, Ps) {
        let as = new qs(ss, Ps),
          Ys = new Ms(as);
        try {
          Ys.parse()
        } catch (bs) {
          throw bs
        }
        return Ys.root
      }
      return za = Ps, Ps.default = Ps, ss.registerParse(Ps), za
    }

    function ha() {
      if (oa) return da;
      oa = 1;
      let {
        isClean: ss,
        my: Ms
      } = Qa(), qs = na(), Ps = Ea(), as = ka(), Ys = xa(), bs = (La(), la()), gs = ea(), vs = fa();
      const Fs = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        zs = {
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
        Xs = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ds(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function os(ss) {
        let Ms = !1,
          qs = Fs[ss.type];
        return "decl" === ss.type ? Ms = ss.prop.toLowerCase() : "atrule" === ss.type && (Ms = ss.name.toLowerCase()), Ms && ss.append ? [qs, qs + "-" + Ms, 0, qs + "Exit", qs + "Exit-" + Ms] : Ms ? [qs, qs + "-" + Ms, qs + "Exit", qs + "Exit-" + Ms] : ss.append ? [qs, 0, qs + "Exit"] : [qs, qs + "Exit"]
      }

      function Bs(ss) {
        let Ms;
        return Ms = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : os(ss), {
          eventIndex: 0,
          events: Ms,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Os(Ms) {
        return Ms[ss] = !1, Ms.nodes && Ms.nodes.forEach((ss => Os(ss))), Ms
      }
      let is = {};
      class Ds {
        constructor(ss, qs, Ps) {
          let Ys;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof qs || null === qs || "root" !== qs.type && "document" !== qs.type)
            if (qs instanceof Ds || qs instanceof bs) Ys = Os(qs.root), qs.map && ("undefined" === typeof Ps.map && (Ps.map = {}), Ps.map.inline || (Ps.map.inline = !1), Ps.map.prev = qs.map);
            else {
              let ss = gs;
              Ps.syntax && (ss = Ps.syntax.parse), Ps.parser && (ss = Ps.parser), ss.parse && (ss = ss.parse);
              try {
                Ys = ss(qs, Ps)
              } catch (vs) {
                this.processed = !0, this.error = vs
              }
              Ys && !Ys[Ms] && as.rebuild(Ys)
            }
          else Ys = Os(qs);
          this.result = new bs(ss, Ys, Ps), this.helpers = {
            ...is,
            postcss: is,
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
        handleError(ss, Ms) {
          let qs = this.result.lastPlugin;
          try {
            Ms && Ms.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? qs.postcssVersion : (ss.plugin = qs.postcssPlugin, ss.setMessage())
          } catch (Ps) {
            console && console.error && console.error(Ps)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, Ms, qs) => {
            this.listeners[Ms] || (this.listeners[Ms] = []), this.listeners[Ms].push([ss, qs])
          };
          for (let Ms of this.plugins)
            if ("object" === typeof Ms)
              for (let qs in Ms) {
                if (!zs[qs] && /^[A-Z]/.test(qs)) throw new Error(`Unknown event ${qs} in ${Ms.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Xs[qs])
                  if ("object" === typeof Ms[qs])
                    for (let Ps in Ms[qs]) ss(Ms, "*" === Ps ? qs : qs + "-" + Ps.toLowerCase(), Ms[qs][Ps]);
                  else "function" === typeof Ms[qs] && ss(Ms, qs, Ms[qs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let qs = this.plugins[ss],
              Ps = this.runOnRoot(qs);
            if (ds(Ps)) try {
              await Ps
            } catch (Ms) {
              throw this.handleError(Ms)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ms = this.result.root;
            for (; !Ms[ss];) {
              Ms[ss] = !0;
              let Ps = [Bs(Ms)];
              for (; Ps.length > 0;) {
                let ss = this.visitTick(Ps);
                if (ds(ss)) try {
                  await ss
                } catch (qs) {
                  let ss = Ps[Ps.length - 1].node;
                  throw this.handleError(qs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, Ps] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === Ms.type) {
                    let ss = Ms.nodes.map((ss => Ps(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await Ps(Ms, this.helpers)
                } catch (qs) {
                  throw this.handleError(qs)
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
                let Ms = this.result.root.nodes.map((Ms => ss.Once(Ms, this.helpers)));
                return ds(Ms[0]) ? Promise.all(Ms) : Ms
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (Ms) {
            throw this.handleError(Ms)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            Ms = Ps;
          ss.syntax && (Ms = ss.syntax.stringify), ss.stringifier && (Ms = ss.stringifier), Ms.stringify && (Ms = Ms.stringify);
          let as = new qs(Ms, this.result.root, this.result.opts).generate();
          return this.result.css = as[0], this.result.map = as[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (ds(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ms = this.result.root;
            for (; !Ms[ss];) Ms[ss] = !0, this.walkSync(Ms);
            if (this.listeners.OnceExit)
              if ("document" === Ms.type)
                for (let ss of Ms.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, Ms)
          }
          return this.result
        }
        then(ss, Ms) {
          return this.async().then(ss, Ms)
        }
        toString() {
          return this.css
        }
        visitSync(ss, Ms) {
          for (let [Ps, as] of ss) {
            let ss;
            this.result.lastPlugin = Ps;
            try {
              ss = as(Ms, this.helpers)
            } catch (qs) {
              throw this.handleError(qs, Ms.proxyOf)
            }
            if ("root" !== Ms.type && "document" !== Ms.type && !Ms.parent) return !0;
            if (ds(ss)) throw this.getAsyncError()
          }
        }
        visitTick(Ms) {
          let qs = Ms[Ms.length - 1],
            {
              node: Ps,
              visitors: as
            } = qs;
          if ("root" !== Ps.type && "document" !== Ps.type && !Ps.parent) return void Ms.pop();
          if (as.length > 0 && qs.visitorIndex < as.length) {
            let [ss, Ms] = as[qs.visitorIndex];
            qs.visitorIndex += 1, qs.visitorIndex === as.length && (qs.visitors = [], qs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return Ms(Ps.toProxy(), this.helpers)
            } catch (bs) {
              throw this.handleError(bs, Ps)
            }
          }
          if (0 !== qs.iterator) {
            let as, Ys = qs.iterator;
            for (; as = Ps.nodes[Ps.indexes[Ys]];)
              if (Ps.indexes[Ys] += 1, !as[ss]) return as[ss] = !0, void Ms.push(Bs(as));
            qs.iterator = 0, delete Ps.indexes[Ys]
          }
          let Ys = qs.events;
          for (; qs.eventIndex < Ys.length;) {
            let Ms = Ys[qs.eventIndex];
            if (qs.eventIndex += 1, 0 === Ms) return void(Ps.nodes && Ps.nodes.length && (Ps[ss] = !0, qs.iterator = Ps.getIterator()));
            if (this.listeners[Ms]) return void(qs.visitors = this.listeners[Ms])
          }
          Ms.pop()
        }
        walkSync(Ms) {
          Ms[ss] = !0;
          let qs = os(Ms);
          for (let Ps of qs)
            if (0 === Ps) Ms.nodes && Ms.each((Ms => {
              Ms[ss] || this.walkSync(Ms)
            }));
            else {
              let ss = this.listeners[Ps];
              if (ss && this.visitSync(ss, Ms.toProxy())) return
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
      return Ds.registerPostcss = ss => {
        is = ss
      }, da = Ds, Ds.default = Ds, vs.registerLazyResult(Ds), Ys.registerLazyResult(Ds), da
    }

    function Na() {
      if (ia) return Ja;
      ia = 1;
      let ss = function() {
          if (Oa) return Ba;
          Oa = 1;
          let ss = na(),
            Ms = Ea(),
            qs = (La(), ea());
          const Ps = la();
          class as {
            constructor(qs, as, Ys) {
              let bs;
              as = as.toString(), this.stringified = !1, this._processor = qs, this._css = as, this._opts = Ys, this._map = void 0;
              let gs = Ms;
              this.result = new Ps(this._processor, bs, this._opts), this.result.css = as;
              let vs = this;
              Object.defineProperty(this.result, "root", {
                get: () => vs.root
              });
              let Fs = new ss(gs, bs, this._opts, as);
              if (Fs.isMap()) {
                let [ss, Ms] = Fs.generate();
                ss && (this.result.css = ss), Ms && (this.result.map = Ms)
              } else Fs.clearAnnotation(), this.result.css = Fs.css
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
            then(ss, Ms) {
              return this.async().then(ss, Ms)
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
              let ss, Ms = qs;
              try {
                ss = Ms(this._css, this._opts)
              } catch (Ps) {
                this.error = Ps
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ba = as, as.default = as, Ba
        }(),
        Ms = ha(),
        qs = xa(),
        Ps = fa();
      class as {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let Ms = [];
          for (let qs of ss)
            if (!0 === qs.postcss ? qs = qs() : qs.postcss && (qs = qs.postcss), "object" === typeof qs && Array.isArray(qs.plugins)) Ms = Ms.concat(qs.plugins);
            else if ("object" === typeof qs && qs.postcssPlugin) Ms.push(qs);
          else if ("function" === typeof qs) Ms.push(qs);
          else {
            if ("object" !== typeof qs || !qs.parse && !qs.stringify) throw new Error(qs + " is not a PostCSS plugin")
          }
          return Ms
        }
        process(qs) {
          let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Ps.parser || Ps.stringifier || Ps.syntax ? new Ms(this, qs, Ps) : new ss(this, qs, Ps)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return Ja = as, as.default = as, Ps.registerProcessor(as), qs.registerProcessor(as), Ja
    }
    const ua = dP(function() {
      if (Za) return Ga;
      Za = 1;
      let ss = GP(),
        Ms = Sa(),
        qs = ha(),
        Ps = ka(),
        as = Na(),
        Ys = Ea(),
        bs = function() {
          if (ta) return Da;
          ta = 1;
          let ss = Sa(),
            Ms = Ha(),
            qs = Ia(),
            Ps = Aa(),
            as = Ka(),
            Ys = fa(),
            bs = ya();

          function gs(vs, Fs) {
            if (Array.isArray(vs)) return vs.map((ss => gs(ss)));
            let {
              inputs: zs,
              ...Xs
            } = vs;
            if (zs) {
              Fs = [];
              for (let ss of zs) {
                let qs = {
                  ...ss,
                  __proto__: as.prototype
                };
                qs.map && (qs.map = {
                  ...qs.map,
                  __proto__: Ms.prototype
                }), Fs.push(qs)
              }
            }
            if (Xs.nodes && (Xs.nodes = vs.nodes.map((ss => gs(ss, Fs)))), Xs.source) {
              let {
                inputId: ss,
                ...Ms
              } = Xs.source;
              Xs.source = Ms, null != ss && (Xs.source.input = Fs[ss])
            }
            if ("root" === Xs.type) return new Ys(Xs);
            if ("decl" === Xs.type) return new ss(Xs);
            if ("rule" === Xs.type) return new bs(Xs);
            if ("comment" === Xs.type) return new qs(Xs);
            if ("atrule" === Xs.type) return new Ps(Xs);
            throw new Error("Unknown node type: " + vs.type)
          }
          return Da = gs, gs.default = gs, Da
        }(),
        gs = xa(),
        vs = Ta(),
        Fs = Ia(),
        zs = Aa(),
        Xs = la(),
        ds = Ka(),
        os = ea(),
        Bs = Ra(),
        Os = ya(),
        is = fa(),
        Ds = ca();

      function ts() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return 1 === Ms.length && Array.isArray(Ms[0]) && (Ms = Ms[0]), new as(Ms)
      }
      return ts.plugin = function(ss, Ms) {
        let qs, Ps = !1;

        function Ys() {
          console && console.warn && !Ps && (Ps = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let qs = Ms(...arguments);
          return qs.postcssPlugin = ss, qs.postcssVersion = (new as).version, qs
        }
        return Object.defineProperty(Ys, "postcss", {
          get: () => (qs || (qs = Ys()), qs)
        }), Ys.process = function(ss, Ms, qs) {
          return ts([Ys(qs)]).process(ss, Ms)
        }, Ys
      }, ts.stringify = Ys, ts.parse = os, ts.fromJSON = bs, ts.list = Bs, ts.comment = ss => new Fs(ss), ts.atRule = ss => new zs(ss), ts.decl = ss => new Ms(ss), ts.rule = ss => new Os(ss), ts.root = ss => new is(ss), ts.document = ss => new gs(ss), ts.CssSyntaxError = ss, ts.Declaration = Ms, ts.Wm = Ps, ts.Processor = as, ts.Document = gs, ts.Comment = Fs, ts.Warning = vs, ts.AtRule = zs, ts.Result = Xs, ts.Input = ds, ts.Rule = Os, ts.Root = is, ts.Node = Ds, qs.registerPostcss(ts), Ga = ts, ts.default = ts, Ga
    }());
    ua.stringify, ua.fromJSON, ua.plugin, ua.parse, ua.list, ua.document, ua.comment, ua.atRule, ua.rule, ua.decl, ua.root, ua.CssSyntaxError, ua.Declaration, ua.Wm, ua.Processor, ua.Document, ua.Comment, ua.Warning, ua.AtRule, ua.Result, ua.Input, ua.Rule, ua.Root, ua.Node;
    var Va = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(Va || {});

    function wa(ss) {
      const Ms = [];
      for (const qs in ss) {
        const Ps = ss[qs];
        if ("string" !== typeof Ps) continue;
        const as = MY(qs);
        Ms.push(`${as}: ${Ps};`)
      }
      return Ms.join(" ")
    }
    const ra = /-([a-z])/g,
      ja = /^--[a-zA-Z0-9-]+$/,
      ma = ss => ja.test(ss) ? ss : ss.replace(ra, ((ss, Ms) => Ms ? Ms.toUpperCase() : "")),
      sY = /\B([A-Z])/g,
      MY = ss => ss.replace(sY, "-$1").toLowerCase();
    class qY {
      constructor() {
        vP(this, "parentElement", null), vP(this, "parentNode", null), vP(this, "ownerDocument"), vP(this, "firstChild", null), vP(this, "lastChild", null), vP(this, "previousSibling", null), vP(this, "nextSibling", null), vP(this, "ELEMENT_NODE", 1), vP(this, "TEXT_NODE", 3), vP(this, "nodeType"), vP(this, "nodeName"), vP(this, "RRNodeType")
      }
      get childNodes() {
        const ss = [];
        let Ms = this.firstChild;
        for (; Ms;) ss.push(Ms), Ms = Ms.nextSibling;
        return ss
      }
      contains(ss) {
        if (!(ss instanceof qY)) return !1;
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
      insertBefore(ss, Ms) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ss) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class PY extends qY {
      constructor() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        super(Ms), vP(this, "nodeType", 9), vP(this, "nodeName", "#document"), vP(this, "compatMode", "CSS1Compat"), vP(this, "RRNodeType", Va.Document), vP(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ss => ss.RRNodeType === Va.Element && "HTML" === ss.tagName)) || null
      }
      get body() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === Va.Element && "BODY" === ss.tagName))) || null
      }
      get head() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === Va.Element && "HEAD" === ss.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ss) {
        const Ms = ss.RRNodeType;
        if ((Ms === Va.Element || Ms === Va.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === Ms))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Ms===Va.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const qs = dY(this, ss);
        return qs.parentElement = null, qs
      }
      insertBefore(ss, Ms) {
        const qs = ss.RRNodeType;
        if ((qs === Va.Element || qs === Va.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === qs))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${qs===Va.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Ps = oY(this, ss, Ms);
        return Ps.parentElement = null, Ps
      }
      removeChild(ss) {
        return BY(this, ss)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ss) {
        let Ms;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ss ? Ms = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ss && (Ms = "-//W3C//DTD HTML 4.0 Transitional//EN"), Ms) {
          const ss = this.createDocumentType("html", Ms, "");
          this.open(), this.appendChild(ss)
        }
      }
      createDocument(ss, Ms, qs) {
        return new PY
      }
      createDocumentType(ss, Ms, qs) {
        const Ps = new aY(ss, Ms, qs);
        return Ps.ownerDocument = this, Ps
      }
      createElement(ss) {
        const Ms = new YY(ss);
        return Ms.ownerDocument = this, Ms
      }
      createElementNS(ss, Ms) {
        return this.createElement(Ms)
      }
      createTextNode(ss) {
        const Ms = new vY(ss);
        return Ms.ownerDocument = this, Ms
      }
      createComment(ss) {
        const Ms = new FY(ss);
        return Ms.ownerDocument = this, Ms
      }
      createCDATASection(ss) {
        const Ms = new zY(ss);
        return Ms.ownerDocument = this, Ms
      }
      toString() {
        return "RRDocument"
      }
    }
    class aY extends qY {
      constructor(ss, Ms, qs) {
        super(), vP(this, "nodeType", 10), vP(this, "RRNodeType", Va.DocumentType), vP(this, "name"), vP(this, "publicId"), vP(this, "systemId"), vP(this, "textContent", null), this.name = ss, this.publicId = Ms, this.systemId = qs, this.nodeName = ss
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class YY extends qY {
      constructor(ss) {
        super(), vP(this, "nodeType", 1), vP(this, "RRNodeType", Va.Element), vP(this, "tagName"), vP(this, "attributes", {}), vP(this, "shadowRoot", null), vP(this, "scrollLeft"), vP(this, "scrollTop"), this.tagName = ss.toUpperCase(), this.nodeName = ss.toUpperCase()
      }
      get textContent() {
        let ss = "";
        return this.childNodes.forEach((Ms => ss += Ms.textContent)), ss
      }
      set textContent(ss) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ss))
      }
      get classList() {
        return new XY(this.attributes.class, (ss => {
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
            const Ms = {},
              qs = /:(.+)/;
            return ss.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ss) {
              if (ss) {
                const Ps = ss.split(qs);
                Ps.length > 1 && (Ms[ma(Ps[0].trim())] = Ps[1].trim())
              }
            })), Ms
          }(this.attributes.style) : {},
          Ms = /\B([A-Z])/g;
        return ss.setProperty = (qs, Ps, as) => {
          if (Ms.test(qs)) return;
          const Ys = ma(qs);
          Ps ? ss[Ys] = Ps : delete ss[Ys], "important" === as && (ss[Ys] += " !important"), this.attributes.style = wa(ss)
        }, ss.removeProperty = qs => {
          if (Ms.test(qs)) return "";
          const Ps = ma(qs),
            as = ss[Ps] || "";
          return delete ss[Ps], this.attributes.style = wa(ss), as
        }, ss
      }
      getAttribute(ss) {
        return void 0 === this.attributes[ss] ? null : this.attributes[ss]
      }
      setAttribute(ss, Ms) {
        this.attributes[ss] = Ms
      }
      setAttributeNS(ss, Ms, qs) {
        this.setAttribute(Ms, qs)
      }
      removeAttribute(ss) {
        delete this.attributes[ss]
      }
      appendChild(ss) {
        return dY(this, ss)
      }
      insertBefore(ss, Ms) {
        return oY(this, ss, Ms)
      }
      removeChild(ss) {
        return BY(this, ss)
      }
      attachShadow(ss) {
        const Ms = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Ms, Ms
      }
      dispatchEvent(ss) {
        return !0
      }
      toString() {
        let ss = "";
        for (const Ms in this.attributes) ss += `${Ms}="${this.attributes[Ms]}" `;
        return `${this.tagName} ${ss}`
      }
    }
    class bY extends YY {
      constructor() {
        super(...arguments), vP(this, "currentTime"), vP(this, "volume"), vP(this, "paused"), vP(this, "muted"), vP(this, "playbackRate"), vP(this, "loop")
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
    class gY extends YY {
      constructor() {
        super(...arguments), vP(this, "tagName", "DIALOG"), vP(this, "nodeName", "DIALOG")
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
    class vY extends qY {
      constructor(ss) {
        super(), vP(this, "nodeType", 3), vP(this, "nodeName", "#text"), vP(this, "RRNodeType", Va.Text), vP(this, "data"), this.data = ss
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
    class FY extends qY {
      constructor(ss) {
        super(), vP(this, "nodeType", 8), vP(this, "nodeName", "#comment"), vP(this, "RRNodeType", Va.Comment), vP(this, "data"), this.data = ss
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
    class zY extends qY {
      constructor(ss) {
        super(), vP(this, "nodeName", "#cdata-section"), vP(this, "nodeType", 4), vP(this, "RRNodeType", Va.CDATA), vP(this, "data"), this.data = ss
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
    class XY {
      constructor(ss, Ms) {
        var qs = this;
        if (vP(this, "onChange"), vP(this, "classes", []), vP(this, "add", (function() {
            for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
            for (const as of Ms) {
              const ss = String(as);
              qs.classes.indexOf(ss) >= 0 || qs.classes.push(ss)
            }
            qs.onChange && qs.onChange(qs.classes.join(" "))
          })), vP(this, "remove", (function() {
            for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
            qs.classes = qs.classes.filter((ss => -1 === Ms.indexOf(ss))), qs.onChange && qs.onChange(qs.classes.join(" "))
          })), ss) {
          const Ms = ss.trim().split(/\s+/);
          this.classes.push(...Ms)
        }
        this.onChange = Ms
      }
    }

    function dY(ss, Ms) {
      return Ms.parentNode && Ms.parentNode.removeChild(Ms), ss.lastChild ? (ss.lastChild.nextSibling = Ms, Ms.previousSibling = ss.lastChild) : (ss.firstChild = Ms, Ms.previousSibling = null), ss.lastChild = Ms, Ms.nextSibling = null, Ms.parentNode = ss, Ms.parentElement = ss, Ms.ownerDocument = ss.ownerDocument, Ms
    }

    function oY(ss, Ms, qs) {
      if (!qs) return dY(ss, Ms);
      if (qs.parentNode !== ss) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Ms === qs || (Ms.parentNode && Ms.parentNode.removeChild(Ms), Ms.previousSibling = qs.previousSibling, qs.previousSibling = Ms, Ms.nextSibling = qs, Ms.previousSibling ? Ms.previousSibling.nextSibling = Ms : ss.firstChild = Ms, Ms.parentElement = ss, Ms.parentNode = ss, Ms.ownerDocument = ss.ownerDocument), Ms
    }

    function BY(ss, Ms) {
      if (Ms.parentNode !== ss) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Ms.previousSibling ? Ms.previousSibling.nextSibling = Ms.nextSibling : ss.firstChild = Ms.nextSibling, Ms.nextSibling ? Ms.nextSibling.previousSibling = Ms.previousSibling : ss.lastChild = Ms.previousSibling, Ms.previousSibling = null, Ms.nextSibling = null, Ms.parentElement = null, Ms.parentNode = null, Ms
    }
    var OY = (ss => (ss[ss.PLACEHOLDER = 0] = "PLACEHOLDER", ss[ss.ELEMENT_NODE = 1] = "ELEMENT_NODE", ss[ss.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ss[ss.TEXT_NODE = 3] = "TEXT_NODE", ss[ss.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ss[ss.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ss[ss.ENTITY_NODE = 6] = "ENTITY_NODE", ss[ss.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ss[ss.COMMENT_NODE = 8] = "COMMENT_NODE", ss[ss.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ss[ss.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ss[ss.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ss))(OY || {});
    const JY = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      iY = {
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
    let DY = null;

    function tY(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ms.mirror || Ms.ownerDocument.mirror;
      ss = function(ss, Ms, qs, Ps) {
          var as;
          qs.afterAppend && !DY && (DY = new WeakSet, setTimeout((() => {
            DY = null
          }), 0));
          if (!UY(ss, Ms)) {
            const Ys = ZY(Ms, qs.mirror, Ps);
            null == (as = ss.parentNode) || as.replaceChild(Ys, ss), ss = Ys
          }
          switch (Ms.RRNodeType) {
            case Va.Document:
              if (!QY(ss, Ms, qs.mirror, Ps)) {
                const as = Ps.getMeta(Ms);
                as && (qs.mirror.removeNodeFromMap(ss), ss.close(), ss.open(), qs.mirror.add(ss, as), null == DY || DY.add(ss))
              }
              break;
            case Va.Element: {
              const as = ss,
                Ys = Ms;
              switch (Ys.tagName) {
                case "IFRAME": {
                  const as = ss.contentDocument;
                  if (!as) break;
                  tY(as, Ms.contentDocument, qs, Ps);
                  break
                }
              }
              Ys.shadowRoot && (as.shadowRoot || as.attachShadow({
                  mode: "open"
                }), GY(as.shadowRoot, Ys.shadowRoot, qs, Ps)),
                function(ss, Ms, qs) {
                  const Ps = ss.attributes,
                    as = Ms.attributes;
                  for (const bs in as) {
                    const Ps = as[bs],
                      gs = qs.getMeta(Ms);
                    if ((null == gs ? void 0 : gs.isSVG) && JY[bs]) ss.setAttributeNS(JY[bs], bs, Ps);
                    else if ("CANVAS" === Ms.tagName && "rr_dataURL" === bs) {
                      const Ms = document.createElement("img");
                      Ms.src = Ps, Ms.onload = () => {
                        const qs = ss.getContext("2d");
                        qs && qs.drawImage(Ms, 0, 0, Ms.width, Ms.height)
                      }
                    } else {
                      if ("IFRAME" === Ms.tagName && "srcdoc" === bs) continue;
                      try {
                        ss.setAttribute(bs, Ps)
                      } catch (Ys) {
                        console.warn(Ys)
                      }
                    }
                  }
                  for (const {
                      name: bs
                    }
                    of Array.from(Ps)) bs in as || ss.removeAttribute(bs);
                  Ms.scrollLeft && (ss.scrollLeft = Ms.scrollLeft), Ms.scrollTop && (ss.scrollTop = Ms.scrollTop)
                }(as, Ys, Ps);
              break
            }
          }
          return ss
        }(ss, Ms, qs, Ps), GY(ss, Ms, qs, Ps),
        function(ss, Ms, qs) {
          var Ps;
          switch (Ms.RRNodeType) {
            case Va.Document: {
              const ss = Ms.scrollData;
              ss && qs.applyScroll(ss, !0);
              break
            }
            case Va.Element: {
              const Ps = ss,
                Ys = Ms;
              switch (Ys.scrollData && qs.applyScroll(Ys.scrollData, !0), Ys.inputData && qs.applyInput(Ys.inputData), Ys.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Ms = ss,
                    qs = Ys;
                  void 0 !== qs.paused && (qs.paused ? Ms.pause() : Ms.play()), void 0 !== qs.muted && (Ms.muted = qs.muted), void 0 !== qs.volume && (Ms.volume = qs.volume), void 0 !== qs.currentTime && (Ms.currentTime = qs.currentTime), void 0 !== qs.playbackRate && (Ms.playbackRate = qs.playbackRate), void 0 !== qs.loop && (Ms.loop = qs.loop);
                  break
                }
                case "CANVAS": {
                  const as = Ms;
                  if (null !== as.rr_dataURL) {
                    const ss = document.createElement("img");
                    ss.onload = () => {
                      const Ms = Ps.getContext("2d");
                      Ms && Ms.drawImage(ss, 0, 0, ss.width, ss.height)
                    }, ss.src = as.rr_dataURL
                  }
                  as.canvasMutations.forEach((Ms => qs.applyCanvas(Ms.event, Ms.mutation, ss)));
                  break
                }
                case "STYLE": {
                  const ss = Ps.sheet;
                  ss && Ms.rules.forEach((Ms => qs.applyStyleSheetMutation(Ms, ss)));
                  break
                }
                case "DIALOG": {
                  const ss = Ps,
                    Ms = Ys,
                    qs = ss.open,
                    bs = ss.matches("dialog:modal"),
                    gs = Ms.open,
                    vs = Ms.isModal,
                    Fs = bs !== vs,
                    zs = qs !== gs;
                  if ((Fs || qs && zs) && ss.close(), gs && (zs || Fs)) try {
                    vs ? ss.showModal() : ss.show()
                  } catch (as) {
                    console.warn(as)
                  }
                  break
                }
              }
              break
            }
            case Va.Text:
            case Va.Comment:
            case Va.CDATA:
              ss.textContent !== Ms.data && (ss.textContent = Ms.data)
          }(null == DY ? void 0 : DY.has(ss)) && (DY.delete(ss), null == (Ps = qs.afterAppend) || Ps.call(qs, ss, qs.mirror.getId(ss)))
        }(ss, Ms, qs)
    }

    function GY(ss, Ms, qs, Ps) {
      const as = Array.from(ss.childNodes),
        Ys = Ms.childNodes;
      if (0 === as.length && 0 === Ys.length) return;
      let bs, gs, vs = 0,
        Fs = as.length - 1,
        zs = 0,
        Xs = Ys.length - 1,
        ds = as[vs],
        os = as[Fs],
        Bs = Ys[zs],
        Os = Ys[Xs];
      for (; vs <= Fs && zs <= Xs;)
        if (void 0 === ds) ds = as[++vs];
        else if (void 0 === os) os = as[--Fs];
      else if (QY(ds, Bs, qs.mirror, Ps)) ds = as[++vs], Bs = Ys[++zs];
      else if (QY(os, Os, qs.mirror, Ps)) os = as[--Fs], Os = Ys[--Xs];
      else if (QY(ds, Os, qs.mirror, Ps)) {
        try {
          ss.insertBefore(ds, os.nextSibling)
        } catch (ts) {
          console.warn(ts)
        }
        ds = as[++vs], Os = Ys[--Xs]
      } else if (QY(os, Bs, qs.mirror, Ps)) {
        try {
          ss.insertBefore(os, ds)
        } catch (ts) {
          console.warn(ts)
        }
        os = as[--Fs], Bs = Ys[++zs]
      } else {
        if (!bs) {
          bs = {};
          for (let ss = vs; ss <= Fs; ss++) {
            const Ms = as[ss];
            Ms && qs.mirror.hasNode(Ms) && (bs[qs.mirror.getId(Ms)] = ss)
          }
        }
        gs = bs[Ps.getId(Bs)];
        const Ms = as[gs];
        if (void 0 !== gs && Ms && QY(Ms, Bs, qs.mirror, Ps)) {
          try {
            ss.insertBefore(Ms, ds)
          } catch (ts) {
            console.warn(ts)
          }
          as[gs] = void 0
        } else {
          const Ms = ZY(Bs, qs.mirror, Ps);
          "#document" === ss.nodeName && ds && (Ms.nodeType === Ms.DOCUMENT_TYPE_NODE && ds.nodeType === ds.DOCUMENT_TYPE_NODE || Ms.nodeType === Ms.ELEMENT_NODE && ds.nodeType === ds.ELEMENT_NODE) && (ss.removeChild(ds), qs.mirror.removeNodeFromMap(ds), ds = as[++vs]);
          try {
            ss.insertBefore(Ms, ds || null)
          } catch (ts) {
            console.warn(ts)
          }
        }
        Bs = Ys[++zs]
      }
      if (vs > Fs) {
        const Ms = Ys[Xs + 1];
        let as = null;
        for (Ms && (as = qs.mirror.Gbs(Ps.getId(Ms))); zs <= Xs; ++zs) {
          const Ms = ZY(Ys[zs], qs.mirror, Ps);
          try {
            ss.insertBefore(Ms, as)
          } catch (ts) {
            console.warn(ts)
          }
        }
      } else if (zs > Xs)
        for (; vs <= Fs; vs++) {
          const Ms = as[vs];
          if (Ms && Ms.parentNode === ss) try {
            ss.removeChild(Ms), qs.mirror.removeNodeFromMap(Ms)
          } catch (ts) {
            console.warn(ts)
          }
        }
      let is = ss.firstChild,
        Ds = Ms.firstChild;
      for (; null !== is && null !== Ds;) tY(is, Ds, qs, Ps), is = is.nextSibling, Ds = Ds.nextSibling
    }

    function ZY(ss, Ms, qs) {
      const Ps = qs.getId(ss),
        as = qs.getMeta(ss);
      let Ys = null;
      if (Ps > -1 && (Ys = Ms.Gbs(Ps)), null !== Ys && UY(Ys, ss)) return Ys;
      switch (ss.RRNodeType) {
        case Va.Document:
          Ys = new Document;
          break;
        case Va.DocumentType:
          Ys = document.implementation.createDocumentType(ss.name, ss.publicId, ss.systemId);
          break;
        case Va.Element: {
          let Ms = ss.tagName.toLowerCase();
          Ms = iY[Ms] || Ms, Ys = as && "isSVG" in as && (null == as ? void 0 : as.isSVG) ? document.createElementNS(JY.svg, Ms) : document.createElement(ss.tagName);
          break
        }
        case Va.Text:
          Ys = document.createTextNode(ss.data);
          break;
        case Va.Comment:
          Ys = document.createComment(ss.data);
          break;
        case Va.CDATA:
          Ys = document.createCDATASection(ss.data)
      }
      as && Ms.add(Ys, {
        ...as
      });
      try {
        null == DY || DY.add(Ys)
      } catch (bs) {}
      return Ys
    }

    function UY(ss, Ms) {
      return ss.nodeType === Ms.nodeType && (ss.nodeType !== ss.ELEMENT_NODE || ss.tagName.toUpperCase() === Ms.tagName)
    }

    function QY(ss, Ms, qs, Ps) {
      const as = qs.getId(ss),
        Ys = Ps.getId(Ms);
      return -1 !== as && as === Ys && UY(ss, Ms)
    }
    class WY extends PY {
      constructor(ss) {
        super(), vP(this, "UNSERIALIZED_STARTING_ID", -2), vP(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), vP(this, "mirror", new lY), vP(this, "scrollData", null), ss && (this.mirror = ss)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ss, Ms, qs) {
        return new WY
      }
      createDocumentType(ss, Ms, qs) {
        const Ps = new EY(ss, Ms, qs);
        return Ps.ownerDocument = this, Ps
      }
      createElement(ss) {
        const Ms = ss.toUpperCase();
        let qs;
        switch (Ms) {
          case "AUDIO":
          case "VIDEO":
            qs = new SY(Ms);
            break;
          case "IFRAME":
            qs = new nY(Ms, this.mirror);
            break;
          case "CANVAS":
            qs = new HY(Ms);
            break;
          case "STYLE":
            qs = new KY(Ms);
            break;
          case "DIALOG":
            qs = new pY(Ms);
            break;
          default:
            qs = new cY(Ms)
        }
        return qs.ownerDocument = this, qs
      }
      createComment(ss) {
        const Ms = new kY(ss);
        return Ms.ownerDocument = this, Ms
      }
      createCDATASection(ss) {
        const Ms = new xY(ss);
        return Ms.ownerDocument = this, Ms
      }
      createTextNode(ss) {
        const Ms = new IY(ss);
        return Ms.ownerDocument = this, Ms
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const EY = aY;
    class cY extends YY {
      constructor() {
        super(...arguments), vP(this, "inputData", null), vP(this, "scrollData", null)
      }
    }
    class SY extends bY {}
    class pY extends gY {}
    class HY extends cY {
      constructor() {
        super(...arguments), vP(this, "rr_dataURL", null), vP(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class KY extends cY {
      constructor() {
        super(...arguments), vP(this, "rules", [])
      }
    }
    class nY extends cY {
      constructor(ss, Ms) {
        super(ss), vP(this, "contentDocument", new WY), this.contentDocument.mirror = Ms
      }
    }
    const IY = vY,
      kY = FY,
      xY = zY;

    function LY(ss, Ms, qs, Ps) {
      let as;
      switch (ss.nodeType) {
        case OY.DOCUMENT_NODE:
          Ps && "IFRAME" === Ps.nodeName ? as = Ps.contentDocument : (as = Ms, as.compatMode = ss.compatMode);
          break;
        case OY.DOCUMENT_TYPE_NODE: {
          const qs = ss;
          as = Ms.createDocumentType(qs.name, qs.publicId, qs.systemId);
          break
        }
        case OY.ELEMENT_NODE: {
          const qs = ss,
            Ps = (Ys = qs) instanceof HTMLFormElement ? "FORM" : Ys.tagName.toUpperCase();
          as = Ms.createElement(Ps);
          const bs = as;
          for (const {
              name: ss,
              value: Ms
            }
            of Array.from(qs.attributes)) bs.attributes[ss] = Ms;
          qs.scrollLeft && (bs.scrollLeft = qs.scrollLeft), qs.scrollTop && (bs.scrollTop = qs.scrollTop);
          break
        }
        case OY.TEXT_NODE:
          as = Ms.createTextNode(ss.textContent || "");
          break;
        case OY.CDATA_SECTION_NODE:
          as = Ms.createCDATASection(ss.data);
          break;
        case OY.COMMENT_NODE:
          as = Ms.createComment(ss.textContent || "");
          break;
        case OY.DOCUMENT_FRAGMENT_NODE:
          as = Ps.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Ys;
      let bs = qs.getMeta(ss);
      return Ms instanceof WY && (bs || (bs = AY(as, Ms.unserializedId), qs.add(ss, bs)), Ms.mirror.add(as, {
        ...bs
      })), as
    }

    function TY(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new XP,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new WY;
      return function ss(Ps, as) {
        const Ys = LY(Ps, qs, Ms, as);
        if (null !== Ys)
          if ("IFRAME" !== (null == as ? void 0 : as.nodeName) && Ps.nodeType !== OY.DOCUMENT_FRAGMENT_NODE && (null == as || as.appendChild(Ys), Ys.parentNode = as, Ys.parentElement = as), "IFRAME" === Ps.nodeName) {
            const Ms = Ps.contentDocument;
            Ms && ss(Ms, Ys)
          } else Ps.nodeType !== OY.DOCUMENT_NODE && Ps.nodeType !== OY.ELEMENT_NODE && Ps.nodeType !== OY.DOCUMENT_FRAGMENT_NODE || (Ps.nodeType === OY.ELEMENT_NODE && Ps.shadowRoot && ss(Ps.shadowRoot, Ys), Ps.childNodes.forEach((Ms => ss(Ms, Ys))))
      }(ss, null), qs
    }
    class lY {
      constructor() {
        vP(this, "idNodeMap", new Map), vP(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Ms;
        if (!ss) return -1;
        return (null == (Ms = this.getMeta(ss)) ? void 0 : Ms.id) ?? -1
      }
      Gbs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Ms = this.getId(ss);
        this.idNodeMap.delete(Ms), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Ms) {
        const qs = Ms.id;
        this.idNodeMap.set(qs, ss), this.nodeMetaMap.set(ss, Ms)
      }
      replace(ss, Ms) {
        const qs = this.Gbs(ss);
        if (qs) {
          const ss = this.nodeMetaMap.get(qs);
          ss && this.nodeMetaMap.set(Ms, ss)
        }
        this.idNodeMap.set(ss, Ms)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function AY(ss, Ms) {
      switch (ss.RRNodeType) {
        case Va.Document:
          return {
            id: Ms, type: ss.RRNodeType, childNodes: []
          };
        case Va.DocumentType: {
          const qs = ss;
          return {
            id: Ms,
            type: ss.RRNodeType,
            name: qs.name,
            publicId: qs.publicId,
            systemId: qs.systemId
          }
        }
        case Va.Element:
          return {
            id: Ms, type: ss.RRNodeType, tagName: ss.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Va.Text:
        case Va.Comment:
          return {
            id: Ms, type: ss.RRNodeType, textContent: ss.textContent || ""
          };
        case Va.CDATA:
          return {
            id: Ms, type: ss.RRNodeType, textContent: ""
          }
      }
    }
    const fY = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      RY = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      yY = {},
      CY = {};

    function eY(ss) {
      if (yY[ss]) return yY[ss];
      const Ms = globalThis[ss],
        qs = Ms.prototype,
        Ps = ss in fY ? fY[ss] : void 0,
        as = Boolean(Ps && Ps.every((ss => {
          var Ms, Ps;
          return Boolean(null == (Ps = null == (Ms = Object.getOwnPropertyDescriptor(qs, ss)) ? void 0 : Ms.get) ? void 0 : Ps.toString().includes("[native code]"))
        }))),
        Ys = ss in RY ? RY[ss] : void 0,
        bs = Boolean(Ys && Ys.every((ss => {
          var Ms;
          return "function" === typeof qs[ss] && (null == (Ms = qs[ss]) ? void 0 : Ms.toString().includes("[native code]"))
        })));
      if (as && bs && !globalThis.Zone) return yY[ss] = Ms.prototype, Ms.prototype;
      try {
        const Ps = document.createElement("iframe");
        Ps.style.display = "none", document.body.appendChild(Ps);
        const as = Ps.contentWindow;
        if (!as) return Ms.prototype;
        const Ys = as[ss].prototype;
        if (!Ys) return Ps.remove(), qs;
        const bs = navigator.userAgent;
        return bs.includes("Safari") && !bs.includes("Chrome") ? (Ps.classList.add("rr-block"), Ps.setAttribute("__rrwebUntaintedMutationObserver", ""), CY[ss] = () => Ps.remove()) : Ps.remove(), yY[ss] = Ys
      } catch {
        return qs
      }
    }
    const hY = {};

    function NY(ss, Ms, qs) {
      var Ps, as;
      const Ys = null == (Ps = hY[ss]) ? void 0 : Ps[qs];
      if (Ys) return Ys.call(Ms);
      const bs = eY(ss),
        gs = null == (as = Object.getOwnPropertyDescriptor(bs, qs)) ? void 0 : as.get;
      return gs ? ((hY[ss] || (hY[ss] = {}))[qs] = gs, gs.call(Ms)) : Ms[qs]
    }
    const uY = {};

    function VY(ss, Ms, qs) {
      const Ps = `${ss}.${String(qs)}`;
      if (uY[Ps]) return uY[Ps].bind(Ms);
      const as = eY(ss)[qs];
      return "function" !== typeof as ? Ms[qs] : (uY[Ps] = as, as.bind(Ms))
    }

    function wY() {
      return [eY("MutationObserver").constructor, CY.MutationObserver ?? (() => {})]
    }
    let rY = Date.now;

    function jY(ss, Ms, qs) {
      try {
        if (!(Ms in ss)) return () => {};
        const Ps = ss[Ms],
          as = qs(Ps);
        return "function" === typeof as && (as.prototype = as.prototype || {}, Object.defineProperties(as, {
          __rrweb_original__: {
            enumerable: !1,
            value: Ps
          }
        })), ss[Ms] = as, () => {
          ss[Ms] = Ps
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (rY = () => (new Date).getTime());
    const mY = {
      ownerDocument: function(ss) {
        return NY("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return NY("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return NY("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return NY("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return NY("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return NY("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return NY("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return NY("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return NY("Node", ss, "previousSibling")
      },
      contains: function(ss, Ms) {
        return VY("Node", ss, "contains")(Ms)
      },
      getRootNode: function(ss) {
        return VY("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? NY("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? NY("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, Ms) {
        return NY("Element", ss, "querySelector")(Ms)
      },
      querySelectorAll: function(ss, Ms) {
        return NY("Element", ss, "querySelectorAll")(Ms)
      },
      nowTimestamp: rY,
      mutationObserverCtor: wY,
      patch: jY
    };

    function sb(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Ps = {
        capture: !0,
        passive: !0
      };
      return qs.addEventListener(ss, Ms, Ps), () => qs.removeEventListener(ss, Ms, Ps)
    }
    const Mb = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let qb = {
      map: {},
      getId: () => (console.error(Mb), -1),
      Gbs: () => (console.error(Mb), null),
      removeNodeFromMap() {
        console.error(Mb)
      },
      has: () => (console.error(Mb), !1),
      reset() {
        console.error(Mb)
      }
    };

    function Pb(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Ps = null,
        as = 0;
      return function() {
        for (var Ys = arguments.length, bs = new Array(Ys), gs = 0; gs < Ys; gs++) bs[gs] = arguments[gs];
        const vs = Date.now();
        as || !1 !== qs.leading || (as = vs);
        const Fs = Ms - (vs - as),
          zs = this;
        Fs <= 0 || Fs > Ms ? (Ps && (clearTimeout(Ps), Ps = null), as = vs, ss.apply(zs, bs)) : Ps || !1 === qs.trailing || (Ps = setTimeout((() => {
          as = !1 === qs.leading ? 0 : Date.now(), Ps = null, ss.apply(zs, bs)
        }), Fs))
      }
    }

    function ab(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Ys = as.Object.getOwnPropertyDescriptor(ss, Ms);
      return as.Object.defineProperty(ss, Ms, Ps ? qs : {
        set(ss) {
          setTimeout((() => {
            qs.set.call(this, ss)
          }), 0), Ys && Ys.set && Ys.set.call(this, ss)
        }
      }), () => ab(ss, Ms, Ys || {}, !0)
    }

    function Yb(ss) {
      var Ms, qs, Ps, as;
      const Ys = ss.document;
      return {
        left: Ys.scrollingElement ? Ys.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Ys.documentElement.scrollLeft || (null == Ys ? void 0 : Ys.body) && (null == (Ms = mY.parentElement(Ys.body)) ? void 0 : Ms.scrollLeft) || (null == (qs = null == Ys ? void 0 : Ys.body) ? void 0 : qs.scrollLeft) || 0,
        top: Ys.scrollingElement ? Ys.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Ys ? void 0 : Ys.documentElement.scrollTop) || (null == Ys ? void 0 : Ys.body) && (null == (Ps = mY.parentElement(Ys.body)) ? void 0 : Ps.scrollTop) || (null == (as = null == Ys ? void 0 : Ys.body) ? void 0 : as.scrollTop) || 0
      }
    }

    function bb() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function gb() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function vb(ss) {
      if (!ss) return null;
      return ss.nodeType === ss.ELEMENT_NODE ? ss : mY.parentElement(ss)
    }

    function Fb(ss, Ms, qs, Ps) {
      if (!ss) return !1;
      const as = vb(ss);
      if (!as) return !1;
      try {
        if ("string" === typeof Ms) {
          if (as.classList.contains(Ms)) return !0;
          if (Ps && null !== as.closest("." + Ms)) return !0
        } else if (YM(as, Ms, Ps)) return !0
      } catch (Ys) {}
      if (qs) {
        if (as.matches(qs)) return !0;
        if (Ps && null !== as.closest(qs)) return !0
      }
      return !1
    }

    function zb(ss, Ms) {
      return -1 !== Ms.getId(ss)
    }

    function Xb(ss, Ms, qs) {
      return !("TITLE" !== ss.tagName || !qs.headTitleMutations) || -2 === Ms.getId(ss)
    }

    function db(ss, Ms) {
      if (Us(ss)) return !1;
      const qs = Ms.getId(ss);
      if (!Ms.has(qs)) return !0;
      const Ps = mY.parentNode(ss);
      return (!Ps || Ps.nodeType !== ss.DOCUMENT_NODE) && (!Ps || db(Ps, Ms))
    }

    function ob(ss) {
      return Boolean(ss.changedTouches)
    }

    function Bb() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Ob(ss) {
      const Ms = {},
        qs = (ss, qs) => {
          const Ps = {
            value: ss,
            parent: qs,
            children: []
          };
          return Ms[ss.node.id] = Ps, Ps
        },
        Ps = [];
      for (const as of ss) {
        const {
          nextId: ss,
          parentId: Ys
        } = as;
        if (ss && ss in Ms) {
          const Ys = Ms[ss];
          if (Ys.parent) {
            const ss = Ys.parent.children.indexOf(Ys);
            Ys.parent.children.splice(ss, 0, qs(as, Ys.parent))
          } else {
            const ss = Ps.indexOf(Ys);
            Ps.splice(ss, 0, qs(as, null))
          }
        } else if (Ys in Ms) {
          const ss = Ms[Ys];
          ss.children.push(qs(as, ss))
        } else Ps.push(qs(as, null))
      }
      return Ps
    }

    function Jb(ss, Ms) {
      Ms(ss.value);
      for (let qs = ss.children.length - 1; qs >= 0; qs--) Jb(ss.children[qs], Ms)
    }

    function ib(ss, Ms) {
      return Boolean("IFRAME" === ss.nodeName && Ms.getMeta(ss))
    }

    function Db(ss, Ms) {
      return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && Ms.getMeta(ss))
    }

    function tb(ss, Ms) {
      var qs, Ps;
      const as = null == (Ps = null == (qs = ss.ownerDocument) ? void 0 : qs.defaultView) ? void 0 : Ps.frameElement;
      if (!as || as === Ms) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Ys = as.getBoundingClientRect(),
        bs = tb(as, Ms),
        gs = Ys.height / as.clientHeight;
      return {
        x: Ys.x * bs.relativeScale + bs.x,
        y: Ys.y * bs.relativeScale + bs.y,
        relativeScale: gs,
        absoluteScale: bs.absoluteScale * gs
      }
    }

    function Gb(ss) {
      return !!ss && (ss instanceof qY && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(mY.shadowRoot(ss)))
    }

    function Zb(ss, Ms) {
      const qs = null == ss ? void 0 : ss[Ms[0]];
      return qs ? 1 === Ms.length ? qs : Zb(qs.cssRules, Ms.slice(1)) : null
    }

    function Ub(ss) {
      const Ms = [...ss],
        qs = Ms.pop();
      return {
        positions: Ms,
        index: qs
      }
    }

    function Qb(ss) {
      const Ms = new Set,
        qs = [];
      for (let Ps = ss.length; Ps--;) {
        const as = ss[Ps];
        Ms.has(as.id) || (qs.push(as), Ms.add(as.id))
      }
      return qs
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (qb = new Proxy(qb, {
      get: (ss, Ms, qs) => ("map" === Ms && console.error(Mb), Reflect.get(ss, Ms, qs))
    }));
    class Wb {
      constructor() {
        Ys(this, "id", 1), Ys(this, "styleIDMap", new WeakMap), Ys(this, "idStyleMap", new Map)
      }
      getId(ss) {
        return this.styleIDMap.get(ss) ?? -1
      }
      has(ss) {
        return this.styleIDMap.has(ss)
      }
      add(ss, Ms) {
        if (this.has(ss)) return this.getId(ss);
        let qs;
        return qs = void 0 === Ms ? this.id++ : Ms, this.styleIDMap.set(ss, qs), this.idStyleMap.set(qs, ss), qs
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

    function Eb(ss) {
      var Ms;
      let qs = null;
      return "getRootNode" in ss && (null == (Ms = mY.getRootNode(ss)) ? void 0 : Ms.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && mY.host(mY.getRootNode(ss)) && (qs = mY.host(mY.getRootNode(ss))), qs
    }

    function cb(ss) {
      let Ms, qs = ss;
      for (; Ms = Eb(qs);) qs = Ms;
      return qs
    }

    function Sb(ss) {
      const Ms = mY.ownerDocument(ss);
      if (!Ms) return !1;
      const qs = cb(ss);
      return mY.contains(Ms, qs)
    }

    function pb(ss) {
      const Ms = mY.ownerDocument(ss);
      return !!Ms && (mY.contains(Ms, ss) || Sb(ss))
    }
    Symbol.toStringTag;
    var Hb = (ss => (ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss[ss.Asset = 7] = "Asset", ss))(Hb || {}),
      Kb = (ss => (ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss))(Kb || {}),
      nb = (ss => (ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss))(nb || {}),
      Ib = (ss => (ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss))(Ib || {}),
      kb = (ss => (ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss))(kb || {}),
      xb = (ss => (ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss))(xb || {}),
      Lb = (ss => (ss.Start = "start", ss.Pause = "pause", ss.Resume = "resume", ss.Resize = "resize", ss.Finish = "finish", ss.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ss.LoadStylesheetStart = "load-stylesheet-start", ss.LoadStylesheetEnd = "load-stylesheet-end", ss.SkipStart = "skip-start", ss.SkipEnd = "skip-end", ss.MouseInteraction = "mouse-interaction", ss.EventCast = "event-cast", ss.CustomEvent = "custom-event", ss.Flush = "flush", ss.StateChange = "state-change", ss.PlayBack = "play-back", ss.Destroy = "destroy", ss))(Lb || {}),
      Tb = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(Tb || {});
    const lb = (ss, Ms) => `${ss}@${Ms}`;
    class Ab {
      constructor() {
        Ys(this, "frozen", !1), Ys(this, "locked", !1), Ys(this, "texts", []), Ys(this, "attributes", []), Ys(this, "attributeMap", new WeakMap), Ys(this, "removes", []), Ys(this, "mapRemoves", []), Ys(this, "movedMap", {}), Ys(this, "addedSet", new Set), Ys(this, "movedSet", new Set), Ys(this, "droppedSet", new Set), Ys(this, "removesSubTreeCache", new Set), Ys(this, "mutationCb"), Ys(this, "blockClass"), Ys(this, "blockSelector"), Ys(this, "maskTextClass"), Ys(this, "maskTextSelector"), Ys(this, "inlineStylesheet"), Ys(this, "maskInputOptions"), Ys(this, "maskTextFn"), Ys(this, "maskInputFn"), Ys(this, "keepIframeSrcFn"), Ys(this, "recordCanvas"), Ys(this, "inlineImages"), Ys(this, "slimDOMOptions"), Ys(this, "dataURLOptions"), Ys(this, "doc"), Ys(this, "mirror"), Ys(this, "iframeManager"), Ys(this, "stylesheetManager"), Ys(this, "shadowDomManager"), Ys(this, "canvasManager"), Ys(this, "processedNodeManager"), Ys(this, "unattachedDoc"), Ys(this, "processMutations", (ss => {
          ss.forEach(this.processMutation), this.emit()
        })), Ys(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ss = [],
            Ms = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Xs of this.movedSet) {
            const ss = mY.parentNode(Xs);
            this.removesSubTreeCache.has(ss) && !this.movedSet.has(ss) || this.addedSet.add(Xs)
          }
          let qs = null,
            Ps = null,
            as = -1,
            Ys = null,
            bs = !1;
          const gs = new Set,
            vs = this.addedSet.values();
          let Fs = vs.next();
          for (; this.addedSet.size;) {
            if (null !== qs && this.addedSet.has(mY.previousSibling(qs))) Ys = qs, qs = mY.previousSibling(qs);
            else {
              for (this.addedSet.has(Fs.value) || (Fs = vs.next()), qs = Fs.value; Ps = mY.parentNode(qs), this.addedSet.has(Ps);) qs = Ps;
              if (gs.has(Ps)) Ps = null;
              else if (Ps) {
                if (pb(Ps) ? (bs = Rb(this.droppedSet, Ps) || this.removesSubTreeCache.has(Ps), bs && Rb(this.movedSet, qs) && (bs = !1)) : bs = !0, this.addedSet.has(mY.lastChild(Ps))) qs = mY.lastChild(Ps), Ys = null;
                else
                  for (; Ys = mY.nextSibling(qs), this.addedSet.has(Ys);) qs = Ys;
                if (as = Us(Ps) ? this.mirror.getId(Eb(qs)) : this.mirror.getId(Ps), -1 === as && Ps.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ss = mY.host(Ps);
                  as = this.mirror.getId(ss)
                }
              }
            }
            if (this.addedSet.delete(qs), !Ps || -1 === as) {
              gs.add(qs);
              continue
            }
            if (bs) {
              this.droppedSet.add(qs);
              continue
            }
            let zs = !1;
            if (qs.nodeType === Node.TEXT_NODE) {
              const ss = Ps.tagName;
              if ("TEXTAREA" === ss) continue;
              "STYLE" === ss && Ms.has(as) && (zs = !0)
            }
            let Xs = Ys ? this.mirror.getId(Ys) : null;
            for (; - 2 === Xs;) Ys = Ys && mY.nextSibling(Ys), Xs = Ys && this.mirror.getId(Ys);
            if (-1 === Xs) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Ys), qs = null;
              continue
            }
            const ds = zM(qs, {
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
                ib(ss, this.mirror) && this.iframeManager.addIframe(ss), Db(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), Gb(qs) && this.shadowDomManager.addShadowRoot(mY.shadowRoot(qs), this.doc)
              },
              onIframeLoad: (ss, Ms) => {
                this.iframeManager.attachIframe(ss, Ms), this.shadowDomManager.observeAttachShadow(ss)
              },
              onStylesheetLoad: (ss, Ms) => {
                this.stylesheetManager.attachLinkElement(ss, Ms)
              },
              cssCaptured: zs
            });
            ds && (ss.push({
              parentId: as,
              nextId: Xs,
              node: ds
            }), Ms.add(ds.id))
          }
          const zs = {
            texts: this.texts.map((ss => {
              const Ms = ss.node,
                qs = mY.parentNode(Ms);
              return qs && "TEXTAREA" === qs.tagName && this.genTextAreaValueMutation(qs), {
                id: this.mirror.getId(Ms),
                value: ss.value
              }
            })).filter((ss => !Ms.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            attributes: this.attributes.map((ss => {
              const {
                attributes: Ms
              } = ss;
              if ("string" === typeof Ms.style) {
                const qs = JSON.stringify(ss.styleDiff),
                  Ps = JSON.stringify(ss._unchangedStyles);
                qs.length < Ms.style.length && (qs + Ps).split("var(").length === Ms.style.split("var(").length && (Ms.style = ss.styleDiff)
              }
              return {
                id: this.mirror.getId(ss.node),
                attributes: Ms
              }
            })).filter((ss => !Ms.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            removes: this.removes,
            adds: ss
          };
          (zs.texts.length || zs.attributes.length || zs.removes.length || zs.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(zs))
        })), Ys(this, "genTextAreaValueMutation", (ss => {
          let Ms = this.attributeMap.get(ss);
          Ms || (Ms = {
            node: ss,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Ms), this.attributeMap.set(ss, Ms));
          const qs = Array.from(mY.childNodes(ss), (ss => mY.textContent(ss) || "")).join("");
          Ms.attributes.value = ps({
            element: ss,
            maskInputOptions: this.maskInputOptions,
            tagName: ss.tagName,
            type: ns(ss),
            value: qs,
            maskInputFn: this.maskInputFn
          })
        })), Ys(this, "processMutation", (ss => {
          if (!Xb(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
            case "characterData": {
              const Ms = mY.textContent(ss.target);
              Fb(ss.target, this.blockClass, this.blockSelector, !1) || Ms === ss.oldValue || this.texts.push({
                value: bM(ss.target, this.maskTextClass, this.maskTextSelector, !0) && Ms ? this.maskTextFn ? this.maskTextFn(Ms, vb(ss.target)) : Ms.replace(/[\S]/g, "*") : Ms,
                node: ss.target
              });
              break
            }
            case "attributes": {
              const qs = ss.target,
                Ps = Hs(qs.tagName);
              let as = ss.attributeName,
                Ys = ss.target.getAttribute(as);
              if ("value" === as) {
                const ss = ns(qs);
                Ys = ps({
                  element: qs,
                  maskInputOptions: this.maskInputOptions,
                  tagName: qs.tagName,
                  type: ss,
                  value: Ys,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Fb(ss.target, this.blockClass, this.blockSelector, !1) || Ys === ss.oldValue) return;
              let bs = this.attributeMap.get(ss.target);
              if ("iframe" === Ps && "src" === as && !this.keepIframeSrcFn(Ys)) {
                if (qs.contentDocument) return;
                as = "rr_src"
              }
              if (bs || (bs = {
                  node: ss.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(bs), this.attributeMap.set(ss.target, bs)), "type" === as && "input" === Ps && "password" === (ss.oldValue || "").toLowerCase() && qs.setAttribute("data-rr-is-password", "true"), !aM(Ps, as))
                if (bs.attributes[as] = PM(this.doc, Ps, Hs(as), Ys), "style" === as) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Ms) {
                    this.unattachedDoc = this.doc
                  }
                  const Ps = this.unattachedDoc.createElement("span");
                  ss.oldValue && Ps.setAttribute("style", ss.oldValue);
                  for (const ss of Array.from(qs.style)) {
                    const Ms = qs.style.getPropertyValue(ss),
                      as = qs.style.getPropertyPriority(ss);
                    Ms !== Ps.style.getPropertyValue(ss) || as !== Ps.style.getPropertyPriority(ss) ? bs.styleDiff[ss] = "" === as ? Ms : [Ms, as] : bs._unchangedStyles[ss] = [Ms, as]
                  }
                  for (const ss of Array.from(Ps.style)) "" === qs.style.getPropertyValue(ss) && (bs.styleDiff[ss] = !1)
                } else "open" === as && "DIALOG" === qs.tagName && (qs.matches("dialog:modal") ? bs.attributes.rr_open_mode = "modal" : bs.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Fb(ss.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
              ss.addedNodes.forEach((Ms => this.genAdds(Ms, ss.target))), ss.removedNodes.forEach((Ms => {
                const qs = this.mirror.getId(Ms),
                  Ps = Us(ss.target) ? this.mirror.getId(mY.host(ss.target)) : this.mirror.getId(ss.target);
                Fb(ss.target, this.blockClass, this.blockSelector, !1) || Xb(Ms, this.mirror, this.slimDOMOptions) || !zb(Ms, this.mirror) || (this.addedSet.has(Ms) ? (fb(this.addedSet, Ms), this.droppedSet.add(Ms)) : this.addedSet.has(ss.target) && -1 === qs || db(ss.target, this.mirror) || (this.movedSet.has(Ms) && this.movedMap[lb(qs, Ps)] ? fb(this.movedSet, Ms) : (this.removes.push({
                  parentId: Ps,
                  id: qs,
                  isShadow: !(!Us(ss.target) || !Qs(ss.target)) || void 0
                }), function(ss, Ms) {
                  const qs = [ss];
                  for (; qs.length;) {
                    const ss = qs.pop();
                    Ms.has(ss) || (Ms.add(ss), mY.childNodes(ss).forEach((ss => qs.push(ss))))
                  }
                }(Ms, this.removesSubTreeCache))), this.mapRemoves.push(Ms))
              }))
          }
        })), Ys(this, "genAdds", ((ss, Ms) => {
          if (!this.processedNodeManager.inOtherBuffer(ss, this) && !this.addedSet.has(ss) && !this.movedSet.has(ss)) {
            if (this.mirror.hasNode(ss)) {
              if (Xb(ss, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ss);
              let qs = null;
              Ms && this.mirror.hasNode(Ms) && (qs = this.mirror.getId(Ms)), qs && -1 !== qs && (this.movedMap[lb(this.mirror.getId(ss), qs)] = !0)
            } else this.addedSet.add(ss), this.droppedSet.delete(ss);
            Fb(ss, this.blockClass, this.blockSelector, !1) || (mY.childNodes(ss).forEach((ss => this.genAdds(ss))), Gb(ss) && mY.childNodes(mY.shadowRoot(ss)).forEach((Ms => {
              this.processedNodeManager.add(Ms, this), this.genAdds(Ms, ss)
            })))
          }
        }))
      }
      init(ss) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Ms => {
          this[Ms] = ss[Ms]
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

    function fb(ss, Ms) {
      ss.delete(Ms), mY.childNodes(Ms).forEach((Ms => fb(ss, Ms)))
    }

    function Rb(ss, Ms) {
      return 0 !== ss.size && yb(ss, Ms)
    }

    function yb(ss, Ms) {
      if (ss.has(Ms)) return !0;
      const qs = mY.parentNode(Ms);
      return !!qs && yb(ss, qs)
    }
    let Cb;
    const eb = ss => {
        if (!Cb) return ss;
        return function() {
          try {
            return ss(...arguments)
          } catch (Ms) {
            if (Cb && !0 === Cb(Ms)) return;
            throw Ms
          }
        }
      },
      hb = [];

    function Nb(ss) {
      try {
        if ("composedPath" in ss) {
          const Ms = ss.composedPath();
          if (Ms.length) return Ms[0]
        } else if ("path" in ss && ss.path.length) return ss.path[0]
      } catch {}
      return ss && ss.target
    }

    function ub(ss, Ms) {
      const qs = new Ab;
      hb.push(qs), qs.init(ss);
      const [Ps, as] = wY(), Ys = new Ps(eb(qs.processMutations.bind(qs)));
      return Ys.observe(Ms, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Ys, as]
    }

    function Vb(ss) {
      let {
        mouseInteractionCb: Ms,
        doc: qs,
        mirror: Ps,
        blockClass: as,
        blockSelector: Ys,
        sampling: bs
      } = ss;
      if (!1 === bs.mouseInteraction) return () => {};
      const gs = !0 === bs.mouseInteraction || void 0 === bs.mouseInteraction ? {} : bs.mouseInteraction,
        vs = [];
      let Fs = null;
      return Object.keys(nb).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== gs[ss])).forEach((ss => {
        let bs = Hs(ss);
        const gs = (ss => qs => {
          const bs = Nb(qs);
          if (Fb(bs, as, Ys, !0)) return;
          let gs = null,
            vs = ss;
          if ("pointerType" in qs) {
            switch (qs.pointerType) {
              case "mouse":
                gs = Ib.Mouse;
                break;
              case "touch":
                gs = Ib.Touch;
                break;
              case "pen":
                gs = Ib.Pen
            }
            gs === Ib.Touch ? nb[ss] === nb.MouseDown ? vs = "TouchStart" : nb[ss] === nb.MouseUp && (vs = "TouchEnd") : Ib.Pen
          } else ob(qs) && (gs = Ib.Touch);
          null !== gs ? (Fs = gs, (vs.startsWith("Touch") && gs === Ib.Touch || vs.startsWith("Mouse") && gs === Ib.Mouse) && (gs = null)) : nb[ss] === nb.Click && (gs = Fs, Fs = null);
          const zs = ob(qs) ? qs.changedTouches[0] : qs;
          if (!zs) return;
          const Xs = Ps.getId(bs),
            {
              clientX: ds,
              clientY: os
            } = zs;
          eb(Ms)({
            type: nb[vs],
            id: Xs,
            x: ds,
            y: os,
            ...null !== gs && {
              pointerType: gs
            }
          })
        })(ss);
        if (window.PointerEvent) switch (nb[ss]) {
          case nb.MouseDown:
          case nb.MouseUp:
            bs = bs.replace("mouse", "pointer");
            break;
          case nb.TouchStart:
          case nb.TouchEnd:
            return
        }
        vs.push(sb(bs, gs, qs))
      })), eb((() => {
        vs.forEach((ss => ss()))
      }))
    }

    function wb(ss) {
      let {
        scrollCb: Ms,
        doc: qs,
        mirror: Ps,
        blockClass: as,
        blockSelector: Ys,
        sampling: bs
      } = ss;
      const gs = eb(Pb(eb((ss => {
        const bs = Nb(ss);
        if (!bs || Fb(bs, as, Ys, !0)) return;
        const gs = Ps.getId(bs);
        if (bs === qs && qs.defaultView) {
          const ss = Yb(qs.defaultView);
          Ms({
            id: gs,
            x: ss.left,
            y: ss.top
          })
        } else Ms({
          id: gs,
          x: bs.scrollLeft,
          y: bs.scrollTop
        })
      })), bs.scroll || 100));
      return sb("scroll", gs, qs)
    }
    const rb = ["INPUT", "TEXTAREA", "SELECT"],
      jb = new WeakMap;

    function mb(ss) {
      return function ss(Ms, qs) {
        if (Pg("CSSGroupingRule") && Ms.parentRule instanceof CSSGroupingRule || Pg("CSSMediaRule") && Ms.parentRule instanceof CSSMediaRule || Pg("CSSSupportsRule") && Ms.parentRule instanceof CSSSupportsRule || Pg("CSSConditionRule") && Ms.parentRule instanceof CSSConditionRule) {
          const Ps = Array.from(Ms.parentRule.cssRules).indexOf(Ms);
          return qs.unshift(Ps), ss(Ms.parentRule, qs)
        }
        if (Ms.parentStyleSheet) {
          const ss = Array.from(Ms.parentStyleSheet.cssRules).indexOf(Ms);
          qs.unshift(ss)
        }
        return qs
      }(ss, [])
    }

    function sg(ss, Ms, qs) {
      let Ps, as;
      return ss ? (ss.ownerNode ? Ps = Ms.getId(ss.ownerNode) : as = qs.getId(ss), {
        styleId: as,
        id: Ps
      }) : {}
    }

    function Mg(ss, Ms) {
      let {
        mirror: qs,
        stylesheetManager: Ps
      } = ss;
      var as, Ys, bs;
      let gs = null;
      gs = "#document" === Ms.nodeName ? qs.getId(Ms) : qs.getId(mY.host(Ms));
      const vs = "#document" === Ms.nodeName ? null == (as = Ms.defaultView) ? void 0 : as.Document : null == (bs = null == (Ys = Ms.ownerDocument) ? void 0 : Ys.defaultView) ? void 0 : bs.ShadowRoot,
        Fs = (null == vs ? void 0 : vs.prototype) ? Object.getOwnPropertyDescriptor(null == vs ? void 0 : vs.prototype, "adoptedStyleSheets") : void 0;
      return null !== gs && -1 !== gs && vs && Fs ? (Object.defineProperty(Ms, "adoptedStyleSheets", {
        configurable: Fs.configurable,
        enumerable: Fs.enumerable,
        get() {
          var ss;
          return null == (ss = Fs.get) ? void 0 : ss.call(this)
        },
        set(ss) {
          var Ms;
          const qs = null == (Ms = Fs.set) ? void 0 : Ms.call(this, ss);
          if (null !== gs && -1 !== gs) try {
            Ps.adoptStyleSheets(ss, gs)
          } catch (as) {}
          return qs
        }
      }), eb((() => {
        Object.defineProperty(Ms, "adoptedStyleSheets", {
          configurable: Fs.configurable,
          enumerable: Fs.enumerable,
          get: Fs.get,
          set: Fs.set
        })
      }))) : () => {}
    }

    function qg(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const qs = ss.doc.defaultView;
      if (!qs) return () => {};
      let Ps;
      ! function(ss, Ms) {
        const {
          mutationCb: qs,
          mousemoveCb: Ps,
          mouseInteractionCb: as,
          scrollCb: Ys,
          viewportResizeCb: bs,
          inputCb: gs,
          mediaInteractionCb: vs,
          styleSheetRuleCb: Fs,
          styleDeclarationCb: zs,
          canvasMutationCb: Xs,
          fontCb: ds,
          selectionCb: os,
          customElementCb: Bs
        } = ss;
        ss.mutationCb = function() {
          Ms.mutation && Ms.mutation(...arguments), qs(...arguments)
        }, ss.mousemoveCb = function() {
          Ms.mousemove && Ms.mousemove(...arguments), Ps(...arguments)
        }, ss.mouseInteractionCb = function() {
          Ms.mouseInteraction && Ms.mouseInteraction(...arguments), as(...arguments)
        }, ss.scrollCb = function() {
          Ms.scroll && Ms.scroll(...arguments), Ys(...arguments)
        }, ss.viewportResizeCb = function() {
          Ms.viewportResize && Ms.viewportResize(...arguments), bs(...arguments)
        }, ss.inputCb = function() {
          Ms.input && Ms.input(...arguments), gs(...arguments)
        }, ss.mediaInteractionCb = function() {
          Ms.mediaInteaction && Ms.mediaInteaction(...arguments), vs(...arguments)
        }, ss.styleSheetRuleCb = function() {
          Ms.styleSheetRule && Ms.styleSheetRule(...arguments), Fs(...arguments)
        }, ss.styleDeclarationCb = function() {
          Ms.styleDeclaration && Ms.styleDeclaration(...arguments), zs(...arguments)
        }, ss.canvasMutationCb = function() {
          Ms.canvasMutation && Ms.canvasMutation(...arguments), Xs(...arguments)
        }, ss.fontCb = function() {
          Ms.font && Ms.font(...arguments), ds(...arguments)
        }, ss.selectionCb = function() {
          Ms.selection && Ms.selection(...arguments), os(...arguments)
        }, ss.customElementCb = function() {
          Ms.customElement && Ms.customElement(...arguments), Bs(...arguments)
        }
      }(ss, Ms);
      let as = () => {};
      ss.recordDOM && ([Ps, as] = ub(ss, ss.doc));
      const Ys = function(ss) {
          let {
            mousemoveCb: Ms,
            sampling: qs,
            doc: Ps,
            mirror: as
          } = ss;
          if (!1 === qs.mousemove) return () => {};
          const Ys = "number" === typeof qs.mousemove ? qs.mousemove : 50,
            bs = "number" === typeof qs.mousemoveCallback ? qs.mousemoveCallback : 500;
          let gs, vs = [];
          const Fs = Pb(eb((ss => {
              const qs = Date.now() - gs;
              Ms(vs.map((ss => (ss.timeOffset -= qs, ss))), ss), vs = [], gs = null
            })), bs),
            zs = eb(Pb(eb((ss => {
              const Ms = Nb(ss),
                {
                  clientX: qs,
                  clientY: Ps
                } = ob(ss) ? ss.changedTouches[0] : ss;
              gs || (gs = rY()), vs.push({
                x: qs,
                y: Ps,
                id: as.getId(Ms),
                timeOffset: rY() - gs
              }), Fs("undefined" !== typeof DragEvent && ss instanceof DragEvent ? Kb.Drag : ss instanceof MouseEvent ? Kb.MouseMove : Kb.TouchMove)
            })), Ys, {
              trailing: !1
            })),
            Xs = [sb("mousemove", zs, Ps), sb("touchmove", zs, Ps), sb("drag", zs, Ps)];
          return eb((() => {
            Xs.forEach((ss => ss()))
          }))
        }(ss),
        bs = Vb(ss),
        gs = wb(ss),
        vs = function(ss, Ms) {
          let {
            viewportResizeCb: qs
          } = ss, {
            win: Ps
          } = Ms, as = -1, Ys = -1;
          return sb("resize", eb(Pb(eb((() => {
            const ss = bb(),
              Ms = gb();
            as === ss && Ys === Ms || (qs({
              width: Number(Ms),
              height: Number(ss)
            }), as = ss, Ys = Ms)
          })), 200)), Ps)
        }(ss, {
          win: qs
        }),
        Fs = function(ss) {
          let {
            inputCb: Ms,
            doc: qs,
            mirror: Ps,
            blockClass: as,
            blockSelector: Ys,
            ignoreClass: bs,
            ignoreSelector: gs,
            maskInputOptions: vs,
            maskInputFn: Fs,
            sampling: zs,
            userTriggeredOnInput: Xs
          } = ss;

          function ds(ss) {
            let Ms = Nb(ss);
            const Ps = ss.isTrusted,
              zs = Ms && Ms.tagName;
            if (Ms && "OPTION" === zs && (Ms = mY.parentElement(Ms)), !Ms || !zs || rb.indexOf(zs) < 0 || Fb(Ms, as, Ys, !0)) return;
            if (Ms.classList.contains(bs) || gs && Ms.matches(gs)) return;
            let ds = Ms.value,
              Bs = !1;
            const Os = ns(Ms) || "";
            "radio" === Os || "checkbox" === Os ? Bs = Ms.checked : (vs[zs.toLowerCase()] || vs[Os]) && (ds = ps({
              element: Ms,
              maskInputOptions: vs,
              tagName: zs,
              type: Os,
              value: ds,
              maskInputFn: Fs
            })), os(Ms, Xs ? {
              text: ds,
              isChecked: Bs,
              userTriggered: Ps
            } : {
              text: ds,
              isChecked: Bs
            });
            const is = Ms.name;
            "radio" === Os && is && Bs && qs.querySelectorAll(`input[type="radio"][name="${is}"]`).forEach((ss => {
              if (ss !== Ms) {
                const Ms = ss.value;
                os(ss, Xs ? {
                  text: Ms,
                  isChecked: !Bs,
                  userTriggered: !1
                } : {
                  text: Ms,
                  isChecked: !Bs
                })
              }
            }))
          }

          function os(ss, qs) {
            const as = jb.get(ss);
            if (!as || as.text !== qs.text || as.isChecked !== qs.isChecked) {
              jb.set(ss, qs);
              const as = Ps.getId(ss);
              eb(Ms)({
                ...qs,
                id: as
              })
            }
          }
          const Bs = ("last" === zs.input ? ["change"] : ["input", "change"]).map((ss => sb(ss, eb(ds), qs))),
            Os = qs.defaultView;
          if (!Os) return () => {
            Bs.forEach((ss => ss()))
          };
          const is = Os.Object.getOwnPropertyDescriptor(Os.HTMLInputElement.prototype, "value"),
            Ds = [
              [Os.HTMLInputElement.prototype, "value"],
              [Os.HTMLInputElement.prototype, "checked"],
              [Os.HTMLSelectElement.prototype, "value"],
              [Os.HTMLTextAreaElement.prototype, "value"],
              [Os.HTMLSelectElement.prototype, "selectedIndex"],
              [Os.HTMLOptionElement.prototype, "selected"]
            ];
          return is && is.set && Bs.push(...Ds.map((ss => ab(ss[0], ss[1], {
            set() {
              eb(ds)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Os)))), eb((() => {
            Bs.forEach((ss => ss()))
          }))
        }(ss),
        zs = function(ss) {
          let {
            mediaInteractionCb: Ms,
            blockClass: qs,
            blockSelector: Ps,
            mirror: as,
            sampling: Ys,
            doc: bs
          } = ss;
          const gs = eb((ss => Pb(eb((Ys => {
              const bs = Nb(Ys);
              if (!bs || Fb(bs, qs, Ps, !0)) return;
              const {
                currentTime: gs,
                volume: vs,
                muted: Fs,
                playbackRate: zs,
                loop: Xs
              } = bs;
              Ms({
                type: ss,
                id: as.getId(bs),
                currentTime: gs,
                volume: vs,
                muted: Fs,
                playbackRate: zs,
                loop: Xs
              })
            })), Ys.media || 500))),
            vs = [sb("play", gs(xb.Play), bs), sb("pause", gs(xb.Pause), bs), sb("seeked", gs(xb.Seeked), bs), sb("volumechange", gs(xb.VolumeChange), bs), sb("ratechange", gs(xb.RateChange), bs)];
          return eb((() => {
            vs.forEach((ss => ss()))
          }))
        }(ss);
      let Xs = () => {},
        ds = () => {},
        os = () => {},
        Bs = () => {};
      ss.recordDOM && (Xs = function(ss, Ms) {
        let {
          styleSheetRuleCb: qs,
          mirror: Ps,
          stylesheetManager: as
        } = ss, {
          win: Ys
        } = Ms;
        if (!Ys.CSSStyleSheet || !Ys.CSSStyleSheet.prototype) return () => {};
        const bs = Ys.CSSStyleSheet.prototype.insertRule;
        Ys.CSSStyleSheet.prototype.insertRule = new Proxy(bs, {
          apply: eb(((ss, Ms, Ys) => {
            const [bs, gs] = Ys, {
              id: vs,
              styleId: Fs
            } = sg(Ms, Ps, as.styleMirror);
            return (vs && -1 !== vs || Fs && -1 !== Fs) && qs({
              id: vs,
              styleId: Fs,
              adds: [{
                rule: bs,
                index: gs
              }]
            }), ss.apply(Ms, Ys)
          }))
        }), Ys.CSSStyleSheet.prototype.addRule = function(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Ps = `${ss} { ${Ms} }`;
          return Ys.CSSStyleSheet.prototype.insertRule.apply(this, [Ps, qs])
        };
        const gs = Ys.CSSStyleSheet.prototype.deleteRule;
        let vs, Fs;
        Ys.CSSStyleSheet.prototype.deleteRule = new Proxy(gs, {
          apply: eb(((ss, Ms, Ys) => {
            const [bs] = Ys, {
              id: gs,
              styleId: vs
            } = sg(Ms, Ps, as.styleMirror);
            return (gs && -1 !== gs || vs && -1 !== vs) && qs({
              id: gs,
              styleId: vs,
              removes: [{
                index: bs
              }]
            }), ss.apply(Ms, Ys)
          }))
        }), Ys.CSSStyleSheet.prototype.removeRule = function(ss) {
          return Ys.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
        }, Ys.CSSStyleSheet.prototype.replace && (vs = Ys.CSSStyleSheet.prototype.replace, Ys.CSSStyleSheet.prototype.replace = new Proxy(vs, {
          apply: eb(((ss, Ms, Ys) => {
            const [bs] = Ys, {
              id: gs,
              styleId: vs
            } = sg(Ms, Ps, as.styleMirror);
            return (gs && -1 !== gs || vs && -1 !== vs) && qs({
              id: gs,
              styleId: vs,
              replace: bs
            }), ss.apply(Ms, Ys)
          }))
        })), Ys.CSSStyleSheet.prototype.replaceSync && (Fs = Ys.CSSStyleSheet.prototype.replaceSync, Ys.CSSStyleSheet.prototype.replaceSync = new Proxy(Fs, {
          apply: eb(((ss, Ms, Ys) => {
            const [bs] = Ys, {
              id: gs,
              styleId: vs
            } = sg(Ms, Ps, as.styleMirror);
            return (gs && -1 !== gs || vs && -1 !== vs) && qs({
              id: gs,
              styleId: vs,
              replaceSync: bs
            }), ss.apply(Ms, Ys)
          }))
        }));
        const zs = {};
        ag("CSSGroupingRule") ? zs.CSSGroupingRule = Ys.CSSGroupingRule : (ag("CSSMediaRule") && (zs.CSSMediaRule = Ys.CSSMediaRule), ag("CSSConditionRule") && (zs.CSSConditionRule = Ys.CSSConditionRule), ag("CSSSupportsRule") && (zs.CSSSupportsRule = Ys.CSSSupportsRule));
        const Xs = {};
        return Object.entries(zs).forEach((ss => {
          let [Ms, Ys] = ss;
          Xs[Ms] = {
            insertRule: Ys.prototype.insertRule,
            deleteRule: Ys.prototype.deleteRule
          }, Ys.prototype.insertRule = new Proxy(Xs[Ms].insertRule, {
            apply: eb(((ss, Ms, Ys) => {
              const [bs, gs] = Ys, {
                id: vs,
                styleId: Fs
              } = sg(Ms.parentStyleSheet, Ps, as.styleMirror);
              return (vs && -1 !== vs || Fs && -1 !== Fs) && qs({
                id: vs,
                styleId: Fs,
                adds: [{
                  rule: bs,
                  index: [...mb(Ms), gs || 0]
                }]
              }), ss.apply(Ms, Ys)
            }))
          }), Ys.prototype.deleteRule = new Proxy(Xs[Ms].deleteRule, {
            apply: eb(((ss, Ms, Ys) => {
              const [bs] = Ys, {
                id: gs,
                styleId: vs
              } = sg(Ms.parentStyleSheet, Ps, as.styleMirror);
              return (gs && -1 !== gs || vs && -1 !== vs) && qs({
                id: gs,
                styleId: vs,
                removes: [{
                  index: [...mb(Ms), bs]
                }]
              }), ss.apply(Ms, Ys)
            }))
          })
        })), eb((() => {
          Ys.CSSStyleSheet.prototype.insertRule = bs, Ys.CSSStyleSheet.prototype.deleteRule = gs, vs && (Ys.CSSStyleSheet.prototype.replace = vs), Fs && (Ys.CSSStyleSheet.prototype.replaceSync = Fs), Object.entries(zs).forEach((ss => {
            let [Ms, qs] = ss;
            qs.prototype.insertRule = Xs[Ms].insertRule, qs.prototype.deleteRule = Xs[Ms].deleteRule
          }))
        }))
      }(ss, {
        win: qs
      }), ds = Mg(ss, ss.doc), os = function(ss, Ms) {
        let {
          styleDeclarationCb: qs,
          mirror: Ps,
          ignoreCSSAttributes: as,
          stylesheetManager: Ys
        } = ss, {
          win: bs
        } = Ms;
        const gs = bs.CSSStyleDeclaration.prototype.setProperty;
        bs.CSSStyleDeclaration.prototype.setProperty = new Proxy(gs, {
          apply: eb(((ss, Ms, bs) => {
            var vs;
            const [Fs, zs, Xs] = bs;
            if (as.has(Fs)) return gs.apply(Ms, [Fs, zs, Xs]);
            const {
              id: ds,
              styleId: os
            } = sg(null == (vs = Ms.parentRule) ? void 0 : vs.parentStyleSheet, Ps, Ys.styleMirror);
            return (ds && -1 !== ds || os && -1 !== os) && qs({
              id: ds,
              styleId: os,
              set: {
                property: Fs,
                value: zs,
                priority: Xs
              },
              index: mb(Ms.parentRule)
            }), ss.apply(Ms, bs)
          }))
        });
        const vs = bs.CSSStyleDeclaration.prototype.removeProperty;
        return bs.CSSStyleDeclaration.prototype.removeProperty = new Proxy(vs, {
          apply: eb(((ss, Ms, bs) => {
            var gs;
            const [Fs] = bs;
            if (as.has(Fs)) return vs.apply(Ms, [Fs]);
            const {
              id: zs,
              styleId: Xs
            } = sg(null == (gs = Ms.parentRule) ? void 0 : gs.parentStyleSheet, Ps, Ys.styleMirror);
            return (zs && -1 !== zs || Xs && -1 !== Xs) && qs({
              id: zs,
              styleId: Xs,
              remove: {
                property: Fs
              },
              index: mb(Ms.parentRule)
            }), ss.apply(Ms, bs)
          }))
        }), eb((() => {
          bs.CSSStyleDeclaration.prototype.setProperty = gs, bs.CSSStyleDeclaration.prototype.removeProperty = vs
        }))
      }(ss, {
        win: qs
      }), ss.collectFonts && (Bs = function(ss) {
        let {
          fontCb: Ms,
          doc: qs
        } = ss;
        const Ps = qs.defaultView;
        if (!Ps) return () => {};
        const as = [],
          Ys = new WeakMap,
          bs = Ps.FontFace;
        Ps.FontFace = function(ss, Ms, qs) {
          const Ps = new bs(ss, Ms, qs);
          return Ys.set(Ps, {
            family: ss,
            buffer: "string" !== typeof Ms,
            descriptors: qs,
            fontSource: "string" === typeof Ms ? Ms : JSON.stringify(Array.from(new Uint8Array(Ms)))
          }), Ps
        };
        const gs = jY(qs.fonts, "add", (function(ss) {
          return function(qs) {
            return setTimeout(eb((() => {
              const ss = Ys.get(qs);
              ss && (Ms(ss), Ys.delete(qs))
            })), 0), ss.apply(this, [qs])
          }
        }));
        return as.push((() => {
          Ps.FontFace = bs
        })), as.push(gs), eb((() => {
          as.forEach((ss => ss()))
        }))
      }(ss)));
      const Os = function(ss) {
          const {
            doc: Ms,
            mirror: qs,
            blockClass: Ps,
            blockSelector: as,
            selectionCb: Ys
          } = ss;
          let bs = !0;
          const gs = eb((() => {
            const ss = Ms.getSelection();
            if (!ss || bs && (null == ss ? void 0 : ss.isCollapsed)) return;
            bs = ss.isCollapsed || !1;
            const gs = [],
              vs = ss.rangeCount || 0;
            for (let Ms = 0; Ms < vs; Ms++) {
              const Ys = ss.getRangeAt(Ms),
                {
                  startContainer: bs,
                  startOffset: vs,
                  endContainer: Fs,
                  endOffset: zs
                } = Ys;
              Fb(bs, Ps, as, !0) || Fb(Fs, Ps, as, !0) || gs.push({
                start: qs.getId(bs),
                startOffset: vs,
                end: qs.getId(Fs),
                endOffset: zs
              })
            }
            Ys({
              GJ: gs
            })
          }));
          return gs(), sb("selectionchange", gs)
        }(ss),
        is = function(ss) {
          let {
            doc: Ms,
            customElementCb: qs
          } = ss;
          const Ps = Ms.defaultView;
          return Ps && Ps.customElements ? jY(Ps.customElements, "define", (function(ss) {
            return function(Ms, Ps, as) {
              try {
                qs({
                  define: {
                    name: Ms
                  }
                })
              } catch (Ys) {
                console.warn(`Custom element callback failed for ${Ms}`)
              }
              return ss.apply(this, [Ms, Ps, as])
            }
          })) : () => {}
        }(ss),
        Ds = [];
      for (const ts of ss.plugins) Ds.push(ts.observer(ts.callback, qs, ts.options));
      return eb((() => {
        hb.forEach((ss => ss.reset())), null == Ps || Ps.disconnect(), as(), Ys(), bs(), gs(), vs(), Fs(), zs(), Xs(), ds(), os(), Bs(), Os(), is(), Ds.forEach((ss => ss()))
      }))
    }

    function Pg(ss) {
      return "undefined" !== typeof window[ss]
    }

    function ag(ss) {
      return Boolean("undefined" !== typeof window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
    }
    class Yg {
      constructor(ss) {
        Ys(this, "iframeIdToRemoteIdMap", new WeakMap), Ys(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ss
      }
      getId(ss, Ms, qs, Ps) {
        const as = qs || this.getIdToRemoteIdMap(ss),
          Ys = Ps || this.getRemoteIdToIdMap(ss);
        let bs = as.get(Ms);
        return bs || (bs = this.generateIdFn(), as.set(Ms, bs), Ys.set(bs, Ms)), bs
      }
      getIds(ss, Ms) {
        const qs = this.getIdToRemoteIdMap(ss),
          Ps = this.getRemoteIdToIdMap(ss);
        return Ms.map((Ms => this.getId(ss, Ms, qs, Ps)))
      }
      getRemoteId(ss, Ms, qs) {
        const Ps = qs || this.getRemoteIdToIdMap(ss);
        if ("number" !== typeof Ms) return Ms;
        const as = Ps.get(Ms);
        return as || -1
      }
      getRemoteIds(ss, Ms) {
        const qs = this.getRemoteIdToIdMap(ss);
        return Ms.map((Ms => this.getRemoteId(ss, Ms, qs)))
      }
      reset(ss) {
        if (!ss) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ss), this.iframeRemoteIdToIdMap.delete(ss)
      }
      getIdToRemoteIdMap(ss) {
        let Ms = this.iframeIdToRemoteIdMap.get(ss);
        return Ms || (Ms = new Map, this.iframeIdToRemoteIdMap.set(ss, Ms)), Ms
      }
      getRemoteIdToIdMap(ss) {
        let Ms = this.iframeRemoteIdToIdMap.get(ss);
        return Ms || (Ms = new Map, this.iframeRemoteIdToIdMap.set(ss, Ms)), Ms
      }
    }
    class bg {
      constructor(ss) {
        Ys(this, "iframes", new WeakMap), Ys(this, "crossOriginIframeMap", new WeakMap), Ys(this, "crossOriginIframeMirror", new Yg(Ns)), Ys(this, "crossOriginIframeStyleMirror"), Ys(this, "crossOriginIframeRootIdMap", new WeakMap), Ys(this, "mirror"), Ys(this, "mutationCb"), Ys(this, "wrappedEmit"), Ys(this, "loadListener"), Ys(this, "stylesheetManager"), Ys(this, "recordCrossOriginIframes"), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Yg(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ss) {
        this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
      }
      addLoadListener(ss) {
        this.loadListener = ss
      }
      attachIframe(ss, Ms) {
        var qs, Ps;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ss),
            nextId: null,
            node: Ms
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (qs = ss.contentWindow) || qs.addEventListener("message", this.handleMessage.bind(this))), null == (Ps = this.loadListener) || Ps.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
      }
      handleMessage(ss) {
        const Ms = ss;
        if ("rrweb" !== Ms.data.type || Ms.origin !== Ms.data.origin) return;
        if (!ss.source) return;
        const qs = this.crossOriginIframeMap.get(ss.source);
        if (!qs) return;
        const Ps = this.transformCrossOriginEvent(qs, Ms.data.event);
        Ps && this.wrappedEmit(Ps, Ms.data.isCheckout)
      }
      transformCrossOriginEvent(ss, Ms) {
        var qs;
        switch (Ms.type) {
          case Hb.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(Ms.data.node, ss);
            const qs = Ms.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ss, qs), this.patchRootIdOnNode(Ms.data.node, qs), {
              timestamp: Ms.timestamp,
              type: Hb.IncrementalSnapshot,
              data: {
                source: Kb.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ss),
                  nextId: null,
                  node: Ms.data.node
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
            return Ms;
          case Hb.Custom:
            return this.replaceIds(Ms.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), Ms;
          case Hb.IncrementalSnapshot:
            switch (Ms.data.source) {
              case Kb.Mutation:
                return Ms.data.adds.forEach((Ms => {
                  this.replaceIds(Ms, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Ms.node, ss);
                  const qs = this.crossOriginIframeRootIdMap.get(ss);
                  qs && this.patchRootIdOnNode(Ms.node, qs)
                })), Ms.data.removes.forEach((Ms => {
                  this.replaceIds(Ms, ss, ["parentId", "id"])
                })), Ms.data.attributes.forEach((Ms => {
                  this.replaceIds(Ms, ss, ["id"])
                })), Ms.data.texts.forEach((Ms => {
                  this.replaceIds(Ms, ss, ["id"])
                })), Ms;
              case Kb.Drag:
              case Kb.TouchMove:
              case Kb.MouseMove:
                return Ms.data.positions.forEach((Ms => {
                  this.replaceIds(Ms, ss, ["id"])
                })), Ms;
              case Kb.ViewportResize:
                return !1;
              case Kb.MediaInteraction:
              case Kb.MouseInteraction:
              case Kb.Scroll:
              case Kb.CanvasMutation:
              case Kb.Input:
                return this.replaceIds(Ms.data, ss, ["id"]), Ms;
              case Kb.StyleSheetRule:
              case Kb.StyleDeclaration:
                return this.replaceIds(Ms.data, ss, ["id"]), this.replaceStyleIds(Ms.data, ss, ["styleId"]), Ms;
              case Kb.Font:
                return Ms;
              case Kb.Selection:
                return Ms.data.GJ.forEach((Ms => {
                  this.replaceIds(Ms, ss, ["start", "end"])
                })), Ms;
              case Kb.AdoptedStyleSheet:
                return this.replaceIds(Ms.data, ss, ["id"]), this.replaceStyleIds(Ms.data, ss, ["styleIds"]), null == (qs = Ms.data.styles) || qs.forEach((Ms => {
                  this.replaceStyleIds(Ms, ss, ["styleId"])
                })), Ms
            }
        }
        return !1
      }
      replace(ss, Ms, qs, Ps) {
        for (const as of Ps)(Array.isArray(Ms[as]) || "number" === typeof Ms[as]) && (Array.isArray(Ms[as]) ? Ms[as] = ss.getIds(qs, Ms[as]) : Ms[as] = ss.getId(qs, Ms[as]));
        return Ms
      }
      replaceIds(ss, Ms, qs) {
        return this.replace(this.crossOriginIframeMirror, ss, Ms, qs)
      }
      replaceStyleIds(ss, Ms, qs) {
        return this.replace(this.crossOriginIframeStyleMirror, ss, Ms, qs)
      }
      replaceIdOnNode(ss, Ms) {
        this.replaceIds(ss, Ms, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.replaceIdOnNode(ss, Ms)
        }))
      }
      patchRootIdOnNode(ss, Ms) {
        ss.type === Tb.Document || ss.rootId || (ss.rootId = Ms), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.patchRootIdOnNode(ss, Ms)
        }))
      }
    }
    class gg {
      constructor(ss) {
        Ys(this, "shadowDoms", new WeakSet), Ys(this, "mutationCb"), Ys(this, "scrollCb"), Ys(this, "bypassOptions"), Ys(this, "mirror"), Ys(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ss, Ms) {
        if (!Qs(ss)) return;
        if (this.shadowDoms.has(ss)) return;
        this.shadowDoms.add(ss);
        const [qs] = ub({
          ...this.bypassOptions,
          doc: Ms,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ss);
        this.restoreHandlers.push((() => qs.disconnect())), this.restoreHandlers.push(wb({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ss,
          mirror: this.mirror
        })), setTimeout((() => {
          ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(mY.host(ss))), this.restoreHandlers.push(Mg({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ss))
        }), 0)
      }
      observeAttachShadow(ss) {
        ss.contentWindow && ss.contentDocument && this.patchAttachShadow(ss.contentWindow.Element, ss.contentDocument)
      }
      patchAttachShadow(ss, Ms) {
        const qs = this;
        this.restoreHandlers.push(jY(ss.prototype, "attachShadow", (function(ss) {
          return function(Ps) {
            const as = ss.call(this, Ps),
              Ys = mY.shadowRoot(this);
            return Ys && pb(this) && qs.addShadowRoot(Ys, Ms), as
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ss => {
          try {
            ss()
          } catch (Ms) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var vg = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Fg = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), zg = 0; zg < 64; zg++) Fg[vg.charCodeAt(zg)] = zg;
    const Xg = new Map;
    const dg = (ss, Ms, qs) => {
      if (!ss || !Og(ss, Ms) && "object" !== typeof ss) return;
      const Ps = function(ss, Ms) {
        let qs = Xg.get(ss);
        return qs || (qs = new Map, Xg.set(ss, qs)), qs.has(Ms) || qs.set(Ms, []), qs.get(Ms)
      }(qs, ss.constructor.name);
      let as = Ps.indexOf(ss);
      return -1 === as && (as = Ps.length, Ps.push(ss)), as
    };

    function og(ss, Ms, qs) {
      if (ss instanceof Array) return ss.map((ss => og(ss, Ms, qs)));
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
            var Ms, qs = new Uint8Array(ss),
              Ps = qs.length,
              as = "";
            for (Ms = 0; Ms < Ps; Ms += 3) as += vg[qs[Ms] >> 2], as += vg[(3 & qs[Ms]) << 4 | qs[Ms + 1] >> 4], as += vg[(15 & qs[Ms + 1]) << 2 | qs[Ms + 2] >> 6], as += vg[63 & qs[Ms + 2]];
            return Ps % 3 === 2 ? as = as.substring(0, as.length - 1) + "=" : Ps % 3 === 1 && (as = as.substring(0, as.length - 2) + "=="), as
          }(ss)
        }
      }
      if (ss instanceof DataView) {
        return {
          rr_type: ss.constructor.name,
          args: [og(ss.buffer, Ms, qs), ss.byteOffset, ss.byteLength]
        }
      }
      if (ss instanceof HTMLImageElement) {
        const Ms = ss.constructor.name,
          {
            src: qs
          } = ss;
        return {
          rr_type: Ms,
          src: qs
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
          args: [og(ss.data, Ms, qs), ss.width, ss.height]
        }
      }
      if (Og(ss, Ms) || "object" === typeof ss) {
        return {
          rr_type: ss.constructor.name,
          index: dg(ss, Ms, qs)
        }
      }
      return ss
    }
    const Bg = (ss, Ms, qs) => ss.map((ss => og(ss, Ms, qs))),
      Og = (ss, Ms) => {
        const qs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" === typeof Ms[ss]));
        return Boolean(qs.find((qs => ss instanceof Ms[qs])))
      };

    function Jg(ss, Ms, qs, Ps) {
      const as = [];
      try {
        const Ys = jY(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
          return function(as) {
            for (var Ys = arguments.length, bs = new Array(Ys > 1 ? Ys - 1 : 0), gs = 1; gs < Ys; gs++) bs[gs - 1] = arguments[gs];
            if (!Fb(this, Ms, qs, !0)) {
              const ss = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(as);
              if ("__context" in this || (this.__context = ss), Ps && ["webgl", "webgl2"].includes(ss))
                if (bs[0] && "object" === typeof bs[0]) {
                  const ss = bs[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else bs.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ss.apply(this, [as, ...bs])
          }
        }));
        as.push(Ys)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        as.forEach((ss => ss()))
      }
    }

    function ig(ss, Ms, qs, Ps, as, Ys) {
      const bs = [],
        gs = Object.getOwnPropertyNames(ss);
      for (const vs of gs)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(vs)) try {
          if ("function" !== typeof ss[vs]) continue;
          const gs = jY(ss, vs, (function(ss) {
            return function() {
              for (var bs = arguments.length, gs = new Array(bs), Fs = 0; Fs < bs; Fs++) gs[Fs] = arguments[Fs];
              const zs = ss.apply(this, gs);
              if (dg(zs, Ys, this), "tagName" in this.canvas && !Fb(this.canvas, Ps, as, !0)) {
                const ss = Bg(gs, Ys, this),
                  Ps = {
                    type: Ms,
                    property: vs,
                    args: ss
                  };
                qs(this.canvas, Ps)
              }
              return zs
            }
          }));
          bs.push(gs)
        } catch {
          const Ps = ab(ss, vs, {
            set(ss) {
              qs(this.canvas, {
                type: Ms,
                property: vs,
                args: [ss],
                setter: !0
              })
            }
          });
          bs.push(Ps)
        }
      return bs
    }
    const Dg = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      tg = "undefined" !== typeof self && self.Blob && new Blob([Dg], {
        type: "text/javascript;charset=utf-8"
      });

    function Gg(ss) {
      let Ms;
      try {
        if (Ms = tg && (self.URL || self.webkitURL).createObjectURL(tg), !Ms) throw "";
        const qs = new Worker(Ms, {
          name: null == ss ? void 0 : ss.name
        });
        return qs.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Ms)
        })), qs
      } catch (qs) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Dg), {
          name: null == ss ? void 0 : ss.name
        })
      } finally {
        Ms && (self.URL || self.webkitURL).revokeObjectURL(Ms)
      }
    }
    class Zg {
      constructor(ss) {
        Ys(this, "pendingCanvasMutations", new Map), Ys(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Ys(this, "mirror"), Ys(this, "mutationCb"), Ys(this, "resetObservers"), Ys(this, "frozen", !1), Ys(this, "locked", !1), Ys(this, "processMutation", ((ss, Ms) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(Ms)
        }));
        const {
          sampling: Ms = "all",
          win: qs,
          blockClass: Ps,
          blockSelector: as,
          recordCanvas: bs,
          dataURLOptions: gs
        } = ss;
        this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, bs && "all" === Ms && this.initCanvasMutationObserver(qs, Ps, as), bs && "number" === typeof Ms && this.initCanvasFPSObserver(Ms, qs, Ps, as, {
          dataURLOptions: gs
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
      initCanvasFPSObserver(ss, Ms, qs, Ps, as) {
        const Ys = Jg(Ms, qs, Ps, !0),
          bs = new Map,
          gs = new Gg;
        gs.onmessage = ss => {
          const {
            id: Ms
          } = ss.data;
          if (bs.set(Ms, !1), !("base64" in ss.data)) return;
          const {
            base64: qs,
            type: Ps,
            width: as,
            height: Ys
          } = ss.data;
          this.mutationCb({
            id: Ms,
            type: kb["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, as, Ys]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: qs
                  }],
                  type: Ps
                }]
              }, 0, 0]
            }]
          })
        };
        const vs = 1e3 / ss;
        let Fs, zs = 0;
        const Xs = ss => {
          zs && ss - zs < vs || (zs = ss, (() => {
            const ss = [];
            return Ms.document.querySelectorAll("canvas").forEach((Ms => {
              Fb(Ms, qs, Ps, !0) || ss.push(Ms)
            })), ss
          })().forEach((async ss => {
            var Ms;
            const qs = this.mirror.getId(ss);
            if (bs.get(qs)) return;
            if (0 === ss.width || 0 === ss.height) return;
            if (bs.set(qs, !0), ["webgl", "webgl2"].includes(ss.__context)) {
              const qs = ss.getContext(ss.__context);
              !1 === (null == (Ms = null == qs ? void 0 : qs.getContextAttributes()) ? void 0 : Ms.preserveDrawingBuffer) && qs.clear(qs.COLOR_BUFFER_BIT)
            }
            const Ps = await createImageBitmap(ss);
            gs.postMessage({
              id: qs,
              bitmap: Ps,
              width: ss.width,
              height: ss.height,
              dataURLOptions: as.dataURLOptions
            }, [Ps])
          }))), Fs = requestAnimationFrame(Xs)
        };
        Fs = requestAnimationFrame(Xs), this.resetObservers = () => {
          Ys(), cancelAnimationFrame(Fs)
        }
      }
      initCanvasMutationObserver(ss, Ms, qs) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Ps = Jg(ss, Ms, qs, !1),
          as = function(ss, Ms, qs, Ps) {
            const as = [],
              Ys = Object.getOwnPropertyNames(Ms.CanvasRenderingContext2D.prototype);
            for (const bs of Ys) try {
              if ("function" !== typeof Ms.CanvasRenderingContext2D.prototype[bs]) continue;
              const Ys = jY(Ms.CanvasRenderingContext2D.prototype, bs, (function(as) {
                return function() {
                  for (var Ys = arguments.length, gs = new Array(Ys), vs = 0; vs < Ys; vs++) gs[vs] = arguments[vs];
                  return Fb(this.canvas, qs, Ps, !0) || setTimeout((() => {
                    const qs = Bg(gs, Ms, this);
                    ss(this.canvas, {
                      type: kb["2D"],
                      property: bs,
                      args: qs
                    })
                  }), 0), as.apply(this, gs)
                }
              }));
              as.push(Ys)
            } catch {
              const qs = ab(Ms.CanvasRenderingContext2D.prototype, bs, {
                set(Ms) {
                  ss(this.canvas, {
                    type: kb["2D"],
                    property: bs,
                    args: [Ms],
                    setter: !0
                  })
                }
              });
              as.push(qs)
            }
            return () => {
              as.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, Ms, qs),
          Ys = function(ss, Ms, qs, Ps) {
            const as = [];
            return "undefined" !== typeof Ms.WebGLRenderingContext && as.push(...ig(Ms.WebGLRenderingContext.prototype, kb.WebGL, ss, qs, Ps, Ms)), "undefined" !== typeof Ms.WebGL2RenderingContext && as.push(...ig(Ms.WebGL2RenderingContext.prototype, kb.WebGL2, ss, qs, Ps, Ms)), () => {
              as.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, Ms, qs);
        this.resetObservers = () => {
          Ps(), as(), Ys()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ss = Ms => {
          this.rafStamps.latestId = Ms, requestAnimationFrame(ss)
        };
        requestAnimationFrame(ss)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ss, Ms) => {
          const qs = this.mirror.getId(Ms);
          this.flushPendingCanvasMutationFor(Ms, qs)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ss, Ms) {
        if (this.frozen || this.locked) return;
        const qs = this.pendingCanvasMutations.get(ss);
        if (!qs || -1 === Ms) return;
        const Ps = qs.map((ss => {
            const {
              type: Ms,
              ...qs
            } = ss;
            return qs
          })),
          {
            type: as
          } = qs[0];
        this.mutationCb({
          id: Ms,
          type: as,
          commands: Ps
        }), this.pendingCanvasMutations.delete(ss)
      }
    }
    class Ug {
      constructor(ss) {
        Ys(this, "trackedLinkElements", new WeakSet), Ys(this, "mutationCb"), Ys(this, "adoptedStyleSheetCb"), Ys(this, "styleMirror", new Wb), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb
      }
      attachLinkElement(ss, Ms) {
        "_cssText" in Ms.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Ms.id,
            attributes: Ms.attributes
          }]
        }), this.trackLinkElement(ss)
      }
      trackLinkElement(ss) {
        this.trackedLinkElements.has(ss) || (this.trackedLinkElements.add(ss), this.trackStylesheetInLinkElement(ss))
      }
      adoptStyleSheets(ss, Ms) {
        if (0 === ss.length) return;
        const qs = {
            id: Ms,
            styleIds: []
          },
          Ps = [];
        for (const as of ss) {
          let ss;
          this.styleMirror.has(as) ? ss = this.styleMirror.getId(as) : (ss = this.styleMirror.add(as), Ps.push({
            styleId: ss,
            rules: Array.from(as.rules || CSSRule, ((ss, Ms) => ({
              rule: Es(ss, as.href),
              index: Ms
            })))
          })), qs.styleIds.push(ss)
        }
        Ps.length > 0 && (qs.styles = Ps), this.adoptedStyleSheetCb(qs)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ss) {}
    }
    class Qg {
      constructor() {
        Ys(this, "nodeMap", new WeakMap), Ys(this, "active", !1)
      }
      inOtherBuffer(ss, Ms) {
        const qs = this.nodeMap.get(ss);
        return qs && Array.from(qs).some((ss => ss !== Ms))
      }
      add(ss, Ms) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(Ms))
      }
      destroy() {}
    }
    let Wg, Eg, cg, Sg = !1;
    try {
      if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
        const ss = document.createElement("iframe");
        document.body.appendChild(ss), Array.from = (null == (Ps = ss.contentWindow) ? void 0 : Ps.Array.from) || Array.from, document.body.removeChild(ss)
      }
    } catch (ov) {
      console.debug("Unable to override Array.from", ov)
    }
    const pg = Ss();

    function Hg() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Ms,
        checkoutEveryNms: qs,
        checkoutEveryNth: Ps,
        blockClass: as = "rr-block",
        blockSelector: Ys = null,
        ignoreClass: bs = "rr-ignore",
        ignoreSelector: gs = null,
        maskTextClass: vs = "rr-mask",
        maskTextSelector: Fs = null,
        inlineStylesheet: zs = !0,
        maskAllInputs: Xs,
        maskInputOptions: ds,
        slimDOMOptions: os,
        maskInputFn: Bs,
        maskTextFn: Os,
        hooks: is,
        packFn: Ds,
        sampling: ts = {},
        dataURLOptions: Gs = {},
        mousemoveWait: Zs,
        recordDOM: Us = !0,
        recordCanvas: Qs = !1,
        recordCrossOriginIframes: Ws = !1,
        recordAfter: Es = ("DOMContentLoaded" === ss.recordAfter ? ss.recordAfter : "load"),
        userTriggeredOnInput: Ss = !1,
        collectFonts: ps = !1,
        inlineImages: Hs = !1,
        plugins: Ks,
        keepIframeSrcFn: ns = () => !1,
        ignoreCSSAttributes: Is = new Set([]),
        errorHandler: ks
      } = ss;
      Cb = ks;
      const xs = !Ws || window.parent === window;
      let Ls = !1;
      if (!xs) try {
        window.parent.document && (Ls = !1)
      } catch (ws) {
        Ls = !0
      }
      if (xs && !Ms) throw new Error("emit function is required");
      if (!xs && !Ls) return () => {};
      void 0 !== Zs && void 0 === ts.mousemove && (ts.mousemove = Zs), pg.reset();
      const Ts = !0 === Xs ? {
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
        } : void 0 !== ds ? ds : {
          password: !0
        },
        ls = FM(os);
      let As;
      Bb();
      let fs = 0;
      const Rs = ss => {
        for (const Ms of Ks || []) Ms.eventProcessor && (ss = Ms.eventProcessor(ss));
        return Ds && !Ls && (ss = Ds(ss)), ss
      };
      Wg = (ss, as) => {
        var Ys;
        const bs = ss;
        if (bs.timestamp = rY(), !(null == (Ys = hb[0]) ? void 0 : Ys.isFrozen()) || bs.type === Hb.FullSnapshot || bs.type === Hb.IncrementalSnapshot && bs.data.source === Kb.Mutation || hb.forEach((ss => ss.unfreeze())), xs) null == Ms || Ms(Rs(bs), as);
        else if (Ls) {
          const ss = {
            type: "rrweb",
            event: Rs(bs),
            origin: window.location.origin,
            isCheckout: as
          };
          window.parent.postMessage(ss, "*")
        }
        if (bs.type === Hb.FullSnapshot) As = bs, fs = 0;
        else if (bs.type === Hb.IncrementalSnapshot) {
          if (bs.data.source === Kb.Mutation && bs.data.isAttachIframe) return;
          fs++;
          const ss = Ps && fs >= Ps,
            Ms = qs && bs.timestamp - As.timestamp > qs;
          (ss || Ms) && Eg(!0)
        }
      };
      const ys = ss => {
          Wg({
            type: Hb.IncrementalSnapshot,
            data: {
              source: Kb.Mutation,
              ...ss
            }
          })
        },
        Cs = ss => Wg({
          type: Hb.IncrementalSnapshot,
          data: {
            source: Kb.Scroll,
            ...ss
          }
        }),
        es = ss => Wg({
          type: Hb.IncrementalSnapshot,
          data: {
            source: Kb.CanvasMutation,
            ...ss
          }
        }),
        hs = new Ug({
          mutationCb: ys,
          adoptedStyleSheetCb: ss => Wg({
            type: Hb.IncrementalSnapshot,
            data: {
              source: Kb.AdoptedStyleSheet,
              ...ss
            }
          })
        }),
        Ns = new bg({
          mirror: pg,
          mutationCb: ys,
          stylesheetManager: hs,
          recordCrossOriginIframes: Ws,
          wrappedEmit: Wg
        });
      for (const cs of Ks || []) cs.getMirror && cs.getMirror({
        nodeMirror: pg,
        crossOriginIframeMirror: Ns.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ns.crossOriginIframeStyleMirror
      });
      const us = new Qg;
      cg = new Zg({
        recordCanvas: Qs,
        mutationCb: es,
        win: window,
        blockClass: as,
        blockSelector: Ys,
        mirror: pg,
        sampling: ts.canvas,
        dataURLOptions: Gs
      });
      const Vs = new gg({
        mutationCb: ys,
        scrollCb: Cs,
        bypassOptions: {
          blockClass: as,
          blockSelector: Ys,
          maskTextClass: vs,
          maskTextSelector: Fs,
          inlineStylesheet: zs,
          maskInputOptions: Ts,
          dataURLOptions: Gs,
          maskTextFn: Os,
          maskInputFn: Bs,
          recordCanvas: Qs,
          inlineImages: Hs,
          sampling: ts,
          slimDOMOptions: ls,
          iframeManager: Ns,
          stylesheetManager: hs,
          canvasManager: cg,
          keepIframeSrcFn: ns,
          processedNodeManager: us
        },
        mirror: pg
      });
      Eg = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Us) return;
        Wg({
          type: Hb.Meta,
          data: {
            href: window.location.href,
            width: gb(),
            height: bb()
          }
        }, ss), hs.reset(), Vs.init(), hb.forEach((ss => ss.lock()));
        const Ms = function(ss, Ms) {
          const {
            mirror: qs = new cs,
            blockClass: Ps = "rr-block",
            blockSelector: as = null,
            maskTextClass: Ys = "rr-mask",
            maskTextSelector: bs = null,
            inlineStylesheet: gs = !0,
            inlineImages: vs = !1,
            recordCanvas: Fs = !1,
            maskAllInputs: zs = !1,
            maskTextFn: Xs,
            maskInputFn: ds,
            slimDOM: os = !1,
            dataURLOptions: Bs,
            preserveWhiteSpace: Os,
            onSerialize: is,
            onIframeLoad: Ds,
            iframeLoadTimeout: ts,
            onStylesheetLoad: Gs,
            stylesheetLoadTimeout: Zs,
            keepIframeSrcFn: Us = () => !1
          } = Ms;
          return zM(ss, {
            doc: ss,
            mirror: qs,
            blockClass: Ps,
            blockSelector: as,
            maskTextClass: Ys,
            maskTextSelector: bs,
            skipChild: !1,
            inlineStylesheet: gs,
            maskInputOptions: !0 === zs ? {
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
            } : !1 === zs ? {
              password: !0
            } : zs,
            maskTextFn: Xs,
            maskInputFn: ds,
            slimDOMOptions: FM(os),
            dataURLOptions: Bs,
            inlineImages: vs,
            recordCanvas: Fs,
            preserveWhiteSpace: Os,
            onSerialize: is,
            onIframeLoad: Ds,
            iframeLoadTimeout: ts,
            onStylesheetLoad: Gs,
            stylesheetLoadTimeout: Zs,
            keepIframeSrcFn: Us,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: pg,
          blockClass: as,
          blockSelector: Ys,
          maskTextClass: vs,
          maskTextSelector: Fs,
          inlineStylesheet: zs,
          maskAllInputs: Ts,
          maskTextFn: Os,
          maskInputFn: Bs,
          slimDOM: ls,
          dataURLOptions: Gs,
          recordCanvas: Qs,
          inlineImages: Hs,
          onSerialize: ss => {
            ib(ss, pg) && Ns.addIframe(ss), Db(ss, pg) && hs.trackLinkElement(ss), Gb(ss) && Vs.addShadowRoot(mY.shadowRoot(ss), document)
          },
          onIframeLoad: (ss, Ms) => {
            Ns.attachIframe(ss, Ms), Vs.observeAttachShadow(ss)
          },
          onStylesheetLoad: (ss, Ms) => {
            hs.attachLinkElement(ss, Ms)
          },
          keepIframeSrcFn: ns
        });
        if (!Ms) return console.warn("Failed to snapshot the document");
        Wg({
          type: Hb.FullSnapshot,
          data: {
            node: Ms,
            initialOffset: Yb(window)
          }
        }, ss), hb.forEach((ss => ss.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && hs.adoptStyleSheets(document.adoptedStyleSheets, pg.getId(document))
      };
      try {
        const ss = [],
          Ms = ss => {
            var Ms;
            return eb(qg)({
              mutationCb: ys,
              mousemoveCb: (ss, Ms) => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Ms,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.MouseInteraction,
                  ...ss
                }
              }),
              scrollCb: Cs,
              viewportResizeCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.ViewportResize,
                  ...ss
                }
              }),
              inputCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.Input,
                  ...ss
                }
              }),
              mediaInteractionCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.MediaInteraction,
                  ...ss
                }
              }),
              styleSheetRuleCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.StyleSheetRule,
                  ...ss
                }
              }),
              styleDeclarationCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.StyleDeclaration,
                  ...ss
                }
              }),
              canvasMutationCb: es,
              fontCb: ss => Wg({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Kb.Font,
                  ...ss
                }
              }),
              selectionCb: ss => {
                Wg({
                  type: Hb.IncrementalSnapshot,
                  data: {
                    source: Kb.Selection,
                    ...ss
                  }
                })
              },
              customElementCb: ss => {
                Wg({
                  type: Hb.IncrementalSnapshot,
                  data: {
                    source: Kb.CustomElement,
                    ...ss
                  }
                })
              },
              blockClass: as,
              ignoreClass: bs,
              ignoreSelector: gs,
              maskTextClass: vs,
              maskTextSelector: Fs,
              maskInputOptions: Ts,
              inlineStylesheet: zs,
              sampling: ts,
              recordDOM: Us,
              recordCanvas: Qs,
              inlineImages: Hs,
              userTriggeredOnInput: Ss,
              collectFonts: ps,
              doc: ss,
              maskInputFn: Bs,
              maskTextFn: Os,
              keepIframeSrcFn: ns,
              blockSelector: Ys,
              slimDOMOptions: ls,
              dataURLOptions: Gs,
              mirror: pg,
              iframeManager: Ns,
              stylesheetManager: hs,
              shadowDomManager: Vs,
              processedNodeManager: us,
              canvasManager: cg,
              ignoreCSSAttributes: Is,
              plugins: (null == (Ms = null == Ks ? void 0 : Ks.filter((ss => ss.observer))) ? void 0 : Ms.map((ss => ({
                observer: ss.observer,
                options: ss.options,
                callback: Ms => Wg({
                  type: Hb.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: Ms
                  }
                })
              })))) || []
            }, is)
          };
        Ns.addLoadListener((qs => {
          try {
            ss.push(Ms(qs.contentDocument))
          } catch (Ps) {
            console.warn(Ps)
          }
        }));
        const qs = () => {
          Eg(), ss.push(Ms(document)), Sg = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? qs() : (ss.push(sb("DOMContentLoaded", (() => {
          Wg({
            type: Hb.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Es && qs()
        }))), ss.push(sb("load", (() => {
          Wg({
            type: Hb.Load,
            data: {}
          }), "load" === Es && qs()
        }), window))), () => {
          ss.forEach((ss => {
            try {
              ss()
            } catch (Ms) {
              String(Ms).toLowerCase().includes("cross-origin") || console.warn(Ms)
            }
          })), us.destroy(), Sg = !1, Cb = void 0
        }
      } catch (rs) {
        console.warn(rs)
      }
    }

    function Kg() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Ms.documentElement.style && !0 !== ss.__forceSmoothScrollPolyfill__) return;
      const qs = ss.HTMLElement || ss.Element,
        Ps = {
          scroll: ss.scroll || ss.scrollTo,
          scrollBy: ss.scrollBy,
          elementScroll: qs.prototype.scroll || gs,
          scrollIntoView: qs.prototype.scrollIntoView
        },
        as = ss.performance && ss.performance.now ? ss.performance.now.bind(ss.performance) : Date.now;
      const Ys = (bs = ss.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(bs) ? 1 : 0);
      var bs;

      function gs(ss, Ms) {
        this.scrollLeft = ss, this.scrollTop = Ms
      }

      function vs(ss) {
        if (null === ss || "object" !== typeof ss || void 0 === ss.behavior || "auto" === ss.behavior || "instant" === ss.behavior) return !0;
        if ("object" === typeof ss && "smooth" === ss.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ss.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Fs(ss, Ms) {
        return "Y" === Ms ? ss.clientHeight + Ys < ss.scrollHeight : "X" === Ms ? ss.clientWidth + Ys < ss.scrollWidth : void 0
      }

      function zs(Ms, qs) {
        const Ps = ss.getComputedStyle(Ms, null)["overflow" + qs];
        return "auto" === Ps || "scroll" === Ps
      }

      function Xs(ss) {
        const Ms = Fs(ss, "Y") && zs(ss, "Y"),
          qs = Fs(ss, "X") && zs(ss, "X");
        return Ms || qs
      }

      function ds(Ms) {
        let qs, Ps, Ys, bs = (as() - Ms.startTime) / 468;
        var gs;
        bs = bs > 1 ? 1 : bs, gs = bs, qs = .5 * (1 - Math.cos(Math.PI * gs)), Ps = Ms.startX + (Ms.x - Ms.startX) * qs, Ys = Ms.startY + (Ms.y - Ms.startY) * qs, Ms.method.call(Ms.scrollable, Ps, Ys), Ps === Ms.x && Ys === Ms.y || ss.requestAnimationFrame(ds.bind(ss, Ms))
      }

      function os(qs, Ys, bs) {
        let vs, Fs, zs, Xs;
        const os = as();
        qs === Ms.body ? (vs = ss, Fs = ss.scrollX || ss.pageXOffset, zs = ss.scrollY || ss.pageYOffset, Xs = Ps.scroll) : (vs = qs, Fs = qs.scrollLeft, zs = qs.scrollTop, Xs = gs), ds({
          scrollable: vs,
          method: Xs,
          startTime: os,
          startX: Fs,
          startY: zs,
          x: Ys,
          y: bs
        })
      }
      ss.scroll = ss.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== vs(arguments[0]) ? os.call(ss, Ms.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ss.scrollY || ss.pageYOffset) : Ps.scroll.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ss.scrollY || ss.pageYOffset))
      }, ss.scrollBy = function() {
        void 0 !== arguments[0] && (vs(arguments[0]) ? Ps.scrollBy.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : os.call(ss, Ms.body, ~~arguments[0].left + (ss.scrollX || ss.pageXOffset), ~~arguments[0].top + (ss.scrollY || ss.pageYOffset)))
      }, qs.prototype.scroll = qs.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === vs(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Ps.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ss = arguments[0].left,
          Ms = arguments[0].top;
        os.call(this, this, "undefined" === typeof ss ? this.scrollLeft : ~~ss, "undefined" === typeof Ms ? this.scrollTop : ~~Ms)
      }, qs.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== vs(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Ps.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, qs.prototype.scrollIntoView = function() {
        if (!0 === vs(arguments[0])) return void Ps.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const qs = function(ss) {
            for (; ss !== Ms.body && !1 === Xs(ss);) ss = ss.parentNode || ss.host;
            return ss
          }(this),
          as = qs.getBoundingClientRect(),
          Ys = this.getBoundingClientRect();
        qs !== Ms.body ? (os.call(this, qs, qs.scrollLeft + Ys.left - as.left, qs.scrollTop + Ys.top - as.top), "fixed" !== ss.getComputedStyle(qs).position && ss.scrollBy({
          left: as.left,
          top: as.top,
          behavior: "smooth"
        })) : ss.scrollBy({
          left: Ys.left,
          top: Ys.top,
          behavior: "smooth"
        })
      }
    }
    Hg.addCustomEvent = (ss, Ms) => {
      if (!Sg) throw new Error("please add custom event after start recording");
      Wg({
        type: Hb.Custom,
        data: {
          tag: ss,
          payload: Ms
        }
      })
    }, Hg.freezePage = () => {
      hb.forEach((ss => ss.freeze()))
    }, Hg.takeFullSnapshot = ss => {
      if (!Sg) throw new Error("please take full snapshot after start recording");
      Eg(ss)
    }, Hg.mirror = pg;
    class ng {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Ms = arguments.length > 1 ? arguments[1] : void 0;
        Ys(this, "timeOffset", 0), Ys(this, "speed"), Ys(this, "actions"), Ys(this, "raf", null), Ys(this, "lastTimestamp"), this.actions = ss, this.speed = Ms.speed
      }
      addAction(ss) {
        const Ms = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ss.delay) this.actions.push(ss);
        else {
          const Ms = this.findActionIndex(ss);
          this.actions.splice(Ms, 0, ss)
        }
        Ms && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Ms = 0,
          qs = this.actions.length - 1;
        for (; Ms <= qs;) {
          const Ps = Math.floor((Ms + qs) / 2);
          if (this.actions[Ps].delay < ss.delay) Ms = Ps + 1;
          else {
            if (!(this.actions[Ps].delay > ss.delay)) return Ps + 1;
            qs = Ps - 1
          }
        }
        return Ms
      }
    }

    function Ig(ss, Ms) {
      if (ss.type === Hb.IncrementalSnapshot && ss.data.source === Kb.MouseMove && ss.data.positions && ss.data.positions.length) {
        const qs = ss.data.positions[0].timeOffset,
          Ps = ss.timestamp + qs;
        return ss.delay = Ps - Ms, Ps - Ms
      }
      return ss.delay = ss.timestamp - Ms, ss.delay
    }

    function kg(ss, Ms) {
      var qs = "function" == typeof Symbol && ss[Symbol.iterator];
      if (!qs) return ss;
      var Ps, as, Ys = qs.call(ss),
        bs = [];
      try {
        for (;
          (void 0 === Ms || Ms-- > 0) && !(Ps = Ys.next()).done;) bs.push(Ps.value)
      } catch (gs) {
        as = {
          error: gs
        }
      } finally {
        try {
          Ps && !Ps.done && (qs = Ys.return) && qs.call(Ys)
        } finally {
          if (as) throw as.error
        }
      }
      return bs
    }
    var xg, Lg;
    (Lg = xg || (xg = {}))[Lg.NotStarted = 0] = "NotStarted", Lg[Lg.Running = 1] = "Running", Lg[Lg.Stopped = 2] = "Stopped";
    var Tg = {
      type: "xstate.init"
    };

    function lg(ss) {
      return void 0 === ss ? [] : [].concat(ss)
    }

    function Ag(ss) {
      return {
        type: "xstate.assign",
        assignment: ss
      }
    }

    function fg(ss, Ms) {
      return "string" == typeof(ss = "string" == typeof ss && Ms && Ms[ss] ? Ms[ss] : ss) ? {
        type: ss
      } : "function" == typeof ss ? {
        type: ss.name,
        exec: ss
      } : ss
    }

    function Rg(ss) {
      return function(Ms) {
        return ss === Ms
      }
    }

    function yg(ss) {
      return "string" == typeof ss ? {
        type: ss
      } : ss
    }

    function Cg(ss, Ms) {
      return {
        value: ss,
        context: Ms,
        actions: [],
        changed: !1,
        matches: Rg(ss)
      }
    }

    function eg(ss, Ms, qs) {
      var Ps = Ms,
        as = !1;
      return [ss.filter((function(ss) {
        if ("xstate.assign" === ss.type) {
          as = !0;
          var Ms = Object.assign({}, Ps);
          return "function" == typeof ss.assignment ? Ms = ss.assignment(Ps, qs) : Object.keys(ss.assignment).forEach((function(as) {
            Ms[as] = "function" == typeof ss.assignment[as] ? ss.assignment[as](Ps, qs) : ss.assignment[as]
          })), Ps = Ms, !1
        }
        return !0
      })), Ps, as]
    }

    function hg(ss, Ms) {
      void 0 === Ms && (Ms = {});
      var qs = kg(eg(lg(ss.states[ss.initial].entry).map((function(ss) {
          return fg(ss, Ms.actions)
        })), ss.context, Tg), 2),
        Ps = qs[0],
        as = qs[1],
        Ys = {
          config: ss,
          _options: Ms,
          initialState: {
            value: ss.initial,
            actions: Ps,
            context: as,
            matches: Rg(ss.initial)
          },
          transition: function(Ms, qs) {
            var Ps, as, bs = "string" == typeof Ms ? {
                value: Ms,
                context: ss.context
              } : Ms,
              gs = bs.value,
              vs = bs.context,
              Fs = yg(qs),
              zs = ss.states[gs];
            if (zs.on) {
              var Xs = lg(zs.on[Fs.type]);
              try {
                for (var ds = function(ss) {
                    var Ms = "function" == typeof Symbol && Symbol.iterator,
                      qs = Ms && ss[Ms],
                      Ps = 0;
                    if (qs) return qs.call(ss);
                    if (ss && "number" == typeof ss.length) return {
                      next: function() {
                        return ss && Ps >= ss.length && (ss = void 0), {
                          value: ss && ss[Ps++],
                          done: !ss
                        }
                      }
                    };
                    throw new TypeError(Ms ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Xs), os = ds.next(); !os.done; os = ds.next()) {
                  var Bs = os.value;
                  if (void 0 === Bs) return Cg(gs, vs);
                  var Os = "string" == typeof Bs ? {
                      target: Bs
                    } : Bs,
                    is = Os.target,
                    Ds = Os.actions,
                    ts = void 0 === Ds ? [] : Ds,
                    Gs = Os.cond,
                    Zs = void 0 === Gs ? function() {
                      return !0
                    } : Gs,
                    Us = void 0 === is,
                    Qs = null != is ? is : gs,
                    Ws = ss.states[Qs];
                  if (Zs(vs, Fs)) {
                    var Es = kg(eg((Us ? lg(ts) : [].concat(zs.exit, ts, Ws.entry).filter((function(ss) {
                        return ss
                      }))).map((function(ss) {
                        return fg(ss, Ys._options.actions)
                      })), vs, Fs), 3),
                      cs = Es[0],
                      Ss = Es[1],
                      ps = Es[2],
                      Hs = null != is ? is : gs;
                    return {
                      value: Hs,
                      context: Ss,
                      actions: cs,
                      changed: is !== gs || cs.length > 0 || ps,
                      matches: Rg(Hs)
                    }
                  }
                }
              } catch (Lg) {
                Ps = {
                  error: Lg
                }
              } finally {
                try {
                  os && !os.done && (as = ds.return) && as.call(ds)
                } finally {
                  if (Ps) throw Ps.error
                }
              }
            }
            return Cg(gs, vs)
          }
        };
      return Ys
    }
    var Ng = function(ss, Ms) {
      return ss.actions.forEach((function(qs) {
        var Ps = qs.exec;
        return Ps && Ps(ss.context, Ms)
      }))
    };

    function ug(ss) {
      var Ms = ss.initialState,
        qs = xg.NotStarted,
        Ps = new Set,
        as = {
          _machine: ss,
          send: function(as) {
            qs === xg.Running && (Ms = ss.transition(Ms, as), Ng(Ms, yg(as)), Ps.forEach((function(ss) {
              return ss(Ms)
            })))
          },
          subscribe: function(ss) {
            return Ps.add(ss), ss(Ms), {
              unsubscribe: function() {
                return Ps.delete(ss)
              }
            }
          },
          start: function(Ps) {
            if (Ps) {
              var Ys = "object" == typeof Ps ? Ps : {
                context: ss.config.context,
                value: Ps
              };
              Ms = {
                value: Ys.value,
                actions: [],
                context: Ys.context,
                matches: Rg(Ys.value)
              }
            }
            return qs = xg.Running, Ng(Ms, Tg), as
          },
          stop: function() {
            return qs = xg.Stopped, Ps.clear(), as
          },
          get state() {
            return Ms
          },
          get status() {
            return qs
          }
        };
      return as
    }

    function Vg(ss, Ms) {
      let {
        getCastFn: qs,
        applyEventsSynchronously: Ps,
        emitter: as
      } = Ms;
      return ug(hg({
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
          castEvent: Ag({
            lastPlayedEvent: (ss, Ms) => "CAST_EVENT" === Ms.type ? Ms.payload.event : ss.lastPlayedEvent
          }),
          recordTimeOffset: Ag(((ss, Ms) => {
            let qs = ss.timeOffset;
            return "payload" in Ms && "timeOffset" in Ms.payload && (qs = Ms.payload.timeOffset), {
              ...ss,
              timeOffset: qs,
              baselineTime: ss.events[0].timestamp + qs
            }
          })),
          play(ss) {
            var Ms;
            const {
              timer: Ys,
              events: bs,
              baselineTime: gs,
              lastPlayedEvent: vs
            } = ss;
            Ys.clear();
            for (const qs of bs) Ig(qs, gs);
            const Fs = function(ss, Ms) {
              for (let qs = ss.length - 1; qs >= 0; qs--) {
                const Ps = ss[qs];
                if (Ps.type === Hb.Meta && Ps.timestamp <= Ms) return ss.slice(qs)
              }
              return ss
            }(bs, gs);
            let zs = null == vs ? void 0 : vs.timestamp;
            (null == vs ? void 0 : vs.type) === Hb.IncrementalSnapshot && vs.data.source === Kb.MouseMove && (zs = vs.timestamp + (null == (Ms = vs.data.positions[0]) ? void 0 : Ms.timeOffset)), gs < (zs || 0) && as.emit(Lb.PlayBack);
            const Xs = new Array;
            for (const Ps of Fs)
              if (!(zs && zs < gs && (Ps.timestamp <= zs || Ps === vs)))
                if (Ps.timestamp < gs) Xs.push(Ps);
                else {
                  const ss = qs(Ps, !1);
                  Ys.addAction({
                    doAction: () => {
                      ss()
                    },
                    delay: Ps.delay
                  })
                } Ps(Xs), as.emit(Lb.Flush), Ys.start()
          },
          pause(ss) {
            ss.timer.clear()
          },
          resetLastPlayedEvent: Ag((ss => ({
            ...ss,
            lastPlayedEvent: null
          }))),
          startLive: Ag({
            baselineTime: (ss, Ms) => (ss.timer.start(), "TO_LIVE" === Ms.type && Ms.payload.baselineTime ? Ms.payload.baselineTime : Date.now())
          }),
          addEvent: Ag(((ss, Ms) => {
            const {
              baselineTime: Ps,
              timer: as,
              events: Ys
            } = ss;
            if ("ADD_EVENT" === Ms.type) {
              const {
                event: ss
              } = Ms.payload;
              Ig(ss, Ps);
              let bs = Ys.length - 1;
              if (!Ys[bs] || Ys[bs].timestamp <= ss.timestamp) Ys.push(ss);
              else {
                let Ms = -1,
                  qs = 0;
                for (; qs <= bs;) {
                  const Ms = Math.floor((qs + bs) / 2);
                  Ys[Ms].timestamp <= ss.timestamp ? qs = Ms + 1 : bs = Ms - 1
                } - 1 === Ms && (Ms = qs), Ys.splice(Ms, 0, ss)
              }
              const gs = ss.timestamp < Ps,
                vs = qs(ss, gs);
              gs ? vs() : as.isActive() && as.addAction({
                doAction: () => {
                  vs()
                },
                delay: ss.delay
              })
            }
            return {
              ...ss,
              events: Ys
            }
          }))
        }
      }))
    }
    const wg = new Map;

    function rg(ss, Ms) {
      let qs = wg.get(ss);
      return qs || (qs = new Map, wg.set(ss, qs)), qs.has(Ms) || qs.set(Ms, []), qs.get(Ms)
    }

    function jg(ss, Ms, qs) {
      return async Ps => {
        if (Ps && "object" === typeof Ps && "rr_type" in Ps) {
          if (qs && (qs.isUnchanged = !1), "ImageBitmap" === Ps.rr_type && "args" in Ps) {
            const as = await jg(ss, Ms, qs)(Ps.args);
            return await createImageBitmap.apply(null, as)
          }
          if ("index" in Ps) {
            if (qs || null === Ms) return Ps;
            const {
              rr_type: ss,
              index: as
            } = Ps;
            return rg(Ms, ss)[as]
          }
          if ("args" in Ps) {
            const {
              rr_type: as,
              args: Ys
            } = Ps;
            return new(0, window[as])(...await Promise.all(Ys.map(jg(ss, Ms, qs))))
          }
          if ("base64" in Ps) return function(ss) {
            var Ms, qs, Ps, as, Ys, bs = .75 * ss.length,
              gs = ss.length,
              vs = 0;
            "=" === ss[ss.length - 1] && (bs--, "=" === ss[ss.length - 2] && bs--);
            var Fs = new ArrayBuffer(bs),
              zs = new Uint8Array(Fs);
            for (Ms = 0; Ms < gs; Ms += 4) qs = Fg[ss.charCodeAt(Ms)], Ps = Fg[ss.charCodeAt(Ms + 1)], as = Fg[ss.charCodeAt(Ms + 2)], Ys = Fg[ss.charCodeAt(Ms + 3)], zs[vs++] = qs << 2 | Ps >> 4, zs[vs++] = (15 & Ps) << 4 | as >> 2, zs[vs++] = (3 & as) << 6 | 63 & Ys;
            return Fs
          }(Ps.base64);
          if ("src" in Ps) {
            const Ms = ss.get(Ps.src);
            if (Ms) return Ms;
            {
              const Ms = new Image;
              return Ms.src = Ps.src, ss.set(Ps.src, Ms), Ms
            }
          }
          if ("data" in Ps && "Blob" === Ps.rr_type) {
            const as = await Promise.all(Ps.data.map(jg(ss, Ms, qs)));
            return new Blob(as, {
              type: Ps.type
            })
          }
        } else if (Array.isArray(Ps)) {
          return await Promise.all(Ps.map(jg(ss, Ms, qs)))
        }
        return Ps
      }
    }
    const mg = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function sv(ss) {
      let {
        mutation: Ms,
        target: qs,
        type: Ps,
        imageMap: as,
        errorHandler: Ys
      } = ss;
      try {
        const ss = function(ss, Ms) {
          try {
            return Ms === kb.WebGL ? ss.getContext("webgl") || ss.getContext("experimental-webgl") : ss.getContext("webgl2")
          } catch (qs) {
            return null
          }
        }(qs, Ps);
        if (!ss) return;
        if (Ms.setter) return void(ss[Ms.property] = Ms.args[0]);
        const Ys = ss[Ms.property],
          bs = await Promise.all(Ms.args.map(jg(as, ss)));
        ! function(ss, Ms) {
          if (!(null == Ms ? void 0 : Ms.constructor)) return;
          const {
            name: qs
          } = Ms.constructor;
          if (!mg.includes(qs)) return;
          const Ps = rg(ss, qs);
          Ps.includes(Ms) || Ps.push(Ms)
        }(ss, Ys.apply(ss, bs))
      } catch (bs) {
        Ys(Ms, bs)
      }
    }
    async function Mv(ss) {
      let {
        event: Ms,
        mutation: qs,
        target: Ps,
        imageMap: as,
        canvasEventMap: Ys,
        errorHandler: bs
      } = ss;
      try {
        const ss = Ys.get(Ms) || qs,
          gs = "commands" in ss ? ss.commands : [ss];
        if ([kb.WebGL, kb.WebGL2].includes(qs.type)) {
          for (let ss = 0; ss < gs.length; ss++) {
            const Ms = gs[ss];
            await sv({
              mutation: Ms,
              type: qs.type,
              target: Ps,
              imageMap: as,
              errorHandler: bs
            })
          }
          return
        }
        await async function(ss) {
          let {
            event: Ms,
            mutations: qs,
            target: Ps,
            imageMap: as,
            errorHandler: Ys
          } = ss;
          const bs = Ps.getContext("2d");
          if (!bs) return void Ys(qs[0], new Error("Canvas context is null"));
          const gs = qs.map((async ss => Promise.all(ss.args.map(jg(as, bs)))));
          (await Promise.all(gs)).forEach(((ss, Ps) => {
            const gs = qs[Ps];
            try {
              if (gs.setter) return void(bs[gs.property] = gs.args[0]);
              const qs = bs[gs.property];
              "drawImage" === gs.property && "string" === typeof gs.args[0] ? (as.get(Ms), qs.apply(bs, gs.args)) : qs.apply(bs, ss)
            } catch (vs) {
              Ys(gs, vs)
            }
          }))
        }({
          event: Ms,
          mutations: gs,
          target: Ps,
          imageMap: as,
          errorHandler: bs
        })
      } catch (gs) {
        bs(qs, gs)
      }
    }
    class qv {
      constructor(ss) {
        Ys(this, "mediaMap", new Map), Ys(this, "warn"), Ys(this, "service"), Ys(this, "speedService"), Ys(this, "emitter"), Ys(this, "getCurrentTime"), Ys(this, "metadataCallbackMap", new Map), this.warn = ss.warn, this.service = ss.service, this.speedService = ss.speedService, this.emitter = ss.emitter, this.getCurrentTime = ss.getCurrentTime, this.emitter.on(Lb.Start, this.start.bind(this)), this.emitter.on(Lb.SkipStart, this.start.bind(this)), this.emitter.on(Lb.Pause, this.pause.bind(this)), this.emitter.on(Lb.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Ms, qs) => {
          this.syncTargetWithState(qs), ss.pause && qs.pause()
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
          time: Ms,
          target: qs,
          mediaState: Ps
        } = ss;
        if (Ps.isPlaying) {
          const ss = (Ms - Ps.lastInteractionTimeOffset) / 1e3 * Ps.playbackRate,
            as = "duration" in qs && qs.duration;
          if (Number.isNaN(as)) return void this.waitForMetadata(qs);
          let Ys = Ps.currentTimeAtLastInteraction + ss;
          qs.loop && !1 !== as && (Ys %= as), qs.currentTime = Ys
        } else qs.pause(), qs.currentTime = Ps.currentTimeAtLastInteraction
      }
      waitForMetadata(ss) {
        if (this.metadataCallbackMap.has(ss)) return;
        if (!("addEventListener" in ss)) return;
        const Ms = () => {
          this.metadataCallbackMap.delete(ss);
          const Ms = this.mediaMap.get(ss);
          Ms && this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: Ms
          })
        };
        this.metadataCallbackMap.set(ss, Ms), ss.addEventListener("loadedmetadata", Ms, {
          once: !0
        })
      }
      getMediaStateFromMutation(ss) {
        let {
          target: Ms,
          timeOffset: qs,
          mutation: Ps
        } = ss;
        const as = this.mediaMap.get(Ms),
          {
            type: Ys,
            playbackRate: bs,
            currentTime: gs,
            muted: vs,
            volume: Fs,
            loop: zs
          } = Ps;
        return {
          isPlaying: Ys === xb.Play || Ys !== xb.Pause && ((null == as ? void 0 : as.isPlaying) || null !== Ms.getAttribute("autoplay")),
          currentTimeAtLastInteraction: gs ?? (null == as ? void 0 : as.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: qs,
          playbackRate: bs ?? (null == as ? void 0 : as.playbackRate) ?? 1,
          volume: Fs ?? (null == as ? void 0 : as.volume) ?? 1,
          muted: vs ?? (null == as ? void 0 : as.muted) ?? null === Ms.getAttribute("muted"),
          loop: zs ?? (null == as ? void 0 : as.loop) ?? null === Ms.getAttribute("loop")
        }
      }
      syncTargetWithState(ss) {
        const Ms = this.mediaMap.get(ss);
        if (!Ms) return;
        const {
          muted: qs,
          loop: Ps,
          volume: as,
          isPlaying: Ys
        } = Ms, bs = this.service.state.matches("paused"), gs = Ms.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: Ms
          }), ss.volume !== as && (ss.volume = as), ss.muted = qs, ss.loop = Ps, ss.playbackRate !== gs && (ss.playbackRate = gs), Ys && !bs ? ss.play() : ss.pause()
        } catch (vs) {
          this.warn(`Failed to replay media interactions: ${vs.message||vs}`)
        }
      }
      addMediaElements(ss, Ms, qs) {
        if (!["AUDIO", "VIDEO"].includes(ss.nodeName)) return;
        const Ps = ss,
          as = qs.getMeta(Ps);
        if (!as || !("attributes" in as)) return;
        const Ys = this.service.state.matches("paused"),
          bs = as.attributes;
        let gs = !1;
        gs = bs.rr_mediaState ? "played" === bs.rr_mediaState : null !== Ps.getAttribute("autoplay"), gs && Ys && Ps.pause();
        let vs = 1;
        "number" === typeof bs.rr_mediaPlaybackRate && (vs = bs.rr_mediaPlaybackRate);
        let Fs = !1;
        Fs = "boolean" === typeof bs.rr_mediaMuted ? bs.rr_mediaMuted : null !== Ps.getAttribute("muted");
        let zs = !1;
        zs = "boolean" === typeof bs.rr_mediaLoop ? bs.rr_mediaLoop : null !== Ps.getAttribute("loop");
        let Xs = 1;
        "number" === typeof bs.rr_mediaVolume && (Xs = bs.rr_mediaVolume);
        let ds = 0;
        "number" === typeof bs.rr_mediaCurrentTime && (ds = bs.rr_mediaCurrentTime), this.mediaMap.set(Ps, {
          isPlaying: gs,
          currentTimeAtLastInteraction: ds,
          lastInteractionTimeOffset: Ms,
          playbackRate: vs,
          volume: Xs,
          muted: Fs,
          loop: zs
        }), this.syncTargetWithState(Ps)
      }
      mediaMutation(ss) {
        let {
          target: Ms,
          timeOffset: qs,
          mutation: Ps
        } = ss;
        this.mediaMap.set(Ms, this.getMediaStateFromMutation({
          target: Ms,
          timeOffset: qs,
          mutation: Ps
        })), this.syncTargetWithState(Ms)
      }
      isSupportedMediaElement(ss) {
        return ["AUDIO", "VIDEO"].includes(ss.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Pv(ss, Ms) {
      if ("DIALOG" !== ss.nodeName || ss instanceof qY) return;
      const qs = ss,
        Ps = qs.open,
        as = Ps && qs.matches("dialog:modal"),
        Ys = qs.getAttribute("rr_open_mode"),
        bs = "string" === typeof(null == Ms ? void 0 : Ms.attributes.open) || "string" === typeof qs.getAttribute("open"),
        gs = "modal" === Ys;
      Ps && !(as && "non-modal" === Ys || !as && gs) || (qs.isConnected ? (Ps && qs.close(), bs && (gs ? qs.showModal() : qs.show())) : console.warn("dialog is not attached to the dom", qs))
    }

    function av(ss, Ms) {
      if ("DIALOG" !== ss.nodeName || ss instanceof qY) return;
      const qs = ss;
      qs.isConnected ? null === Ms.attributes.open && (qs.removeAttribute("open"), qs.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", qs)
    }
    const Yv = function(ss) {
        return {
          all: ss = ss || new Map,
          on: function(Ms, qs) {
            var Ps = ss.get(Ms);
            Ps ? Ps.push(qs) : ss.set(Ms, [qs])
          },
          off: function(Ms, qs) {
            var Ps = ss.get(Ms);
            Ps && (qs ? Ps.splice(Ps.indexOf(qs) >>> 0, 1) : ss.set(Ms, []))
          },
          emit: function(Ms, qs) {
            var Ps = ss.get(Ms);
            Ps && Ps.slice().map((function(ss) {
              ss(qs)
            })), (Ps = ss.get("*")) && Ps.slice().map((function(ss) {
              ss(Ms, qs)
            }))
          }
        }
      },
      bv = "[replayer]",
      gv = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function vv(ss) {
      return ss.type == Hb.IncrementalSnapshot && (ss.data.source == Kb.TouchMove || ss.data.source == Kb.MouseInteraction && ss.data.type == nb.TouchStart)
    }
    class Fv {
      constructor(ss, Ms) {
        var qs = this;
        if (Ys(this, "wrapper"), Ys(this, "iframe"), Ys(this, "UNSAFE_replayCanvas", !1), Ys(this, "service"), Ys(this, "speedService"), Ys(this, "config"), Ys(this, "usingVirtualDom", !1), Ys(this, "virtualDom", new WY), Ys(this, "mouse"), Ys(this, "mouseTail", null), Ys(this, "tailPositions", []), Ys(this, "emitter", Yv()), Ys(this, "nextUserInteractionEvent"), Ys(this, "legacy_missingNodeRetryMap", {}), Ys(this, "cache", mq()), Ys(this, "imageMap", new Map), Ys(this, "canvasEventMap", new Map), Ys(this, "mirror", Ss()), Ys(this, "styleMirror", new Wb), Ys(this, "mediaManager"), Ys(this, "firstFullSnapshot", null), Ys(this, "newDocumentQueue", []), Ys(this, "mousePos", null), Ys(this, "touchActive", null), Ys(this, "lastMouseDownEvent", null), Ys(this, "lastHoveredRootNode"), Ys(this, "lastSelectionData", null), Ys(this, "constructedStyleMutations", []), Ys(this, "adoptedStyleSheets", []), Ys(this, "handleResize", (ss => {
            this.iframe.style.display = "inherit";
            for (const Ms of [this.mouseTail, this.iframe]) Ms && (Ms.setAttribute("width", String(ss.width)), Ms.setAttribute("height", String(ss.height)))
          })), Ys(this, "applyEventsSynchronously", (ss => {
            for (const Ms of ss) {
              switch (Ms.type) {
                case Hb.DomContentLoaded:
                case Hb.Load:
                  continue;
                case Hb.FullSnapshot:
                case Hb.Meta:
                case Hb.Plugin:
                case Hb.IncrementalSnapshot:
              }
              this.getCastFn(Ms, !0)()
            }
          })), Ys(this, "getCastFn", (function(ss) {
            let Ms, Ps = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ss.type) {
              case Hb.DomContentLoaded:
              case Hb.Load:
                break;
              case Hb.Custom:
                Ms = () => {
                  qs.emitter.emit(Lb.CustomEvent, ss)
                };
                break;
              case Hb.Meta:
                Ms = () => qs.emitter.emit(Lb.Resize, {
                  width: ss.data.width,
                  height: ss.data.height
                });
                break;
              case Hb.FullSnapshot:
                Ms = () => {
                  var Ms;
                  if (qs.firstFullSnapshot) {
                    if (qs.firstFullSnapshot === ss) return void(qs.firstFullSnapshot = !0)
                  } else qs.firstFullSnapshot = !0;
                  qs.mediaManager.reset(), qs.styleMirror.reset(), qs.rebuildFullSnapshot(ss, Ps), null == (Ms = qs.iframe.contentWindow) || Ms.scrollTo(ss.data.initialOffset)
                };
                break;
              case Hb.IncrementalSnapshot:
                Ms = () => {
                  if (qs.applyIncremental(ss, Ps), !Ps && (ss === qs.nextUserInteractionEvent && (qs.nextUserInteractionEvent = null, qs.backToNormal()), qs.config.skipInactive && !qs.nextUserInteractionEvent)) {
                    for (const Ms of qs.service.state.context.events)
                      if (!(Ms.timestamp <= ss.timestamp) && qs.isUserInteraction(Ms)) {
                        Ms.delay - ss.delay > qs.config.inactivePeriodThreshold * qs.speedService.state.context.timer.speed && (qs.nextUserInteractionEvent = Ms);
                        break
                      } if (qs.nextUserInteractionEvent) {
                      const Ms = qs.nextUserInteractionEvent.delay - ss.delay,
                        Ps = {
                          speed: Math.min(Math.round(Ms / 5e3), qs.config.maxSpeed)
                        };
                      qs.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Ps
                      }), qs.emitter.emit(Lb.SkipStart, Ps)
                    }
                  }
                }
            }
            return () => {
              Ms && Ms();
              for (const Ms of qs.config.plugins || []) Ms.handler && Ms.handler(ss, Ps, {
                replayer: qs
              });
              qs.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ss
                }
              });
              const as = qs.service.state.context.events.length - 1;
              if (!qs.config.liveMode && ss === qs.service.state.context.events[as]) {
                const Ms = () => {
                  as < qs.service.state.context.events.length - 1 || (qs.backToNormal(), qs.service.send("END"), qs.emitter.emit(Lb.Finish))
                };
                let Ps = 50;
                ss.type === Hb.IncrementalSnapshot && ss.data.source === Kb.MouseMove && ss.data.positions.length && (Ps += Math.max(0, -ss.data.positions[0].timeOffset)), setTimeout(Ms, Ps)
              }
              qs.emitter.emit(Lb.EventCast, ss)
            }
          })), !(null == Ms ? void 0 : Ms.liveMode) && ss.length < 2) throw new Error("Replayer need at least 2 events.");
        const Ps = {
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
          mouseTail: gv,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Ps, Ms), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Lb.Resize, this.handleResize), this.setupDom();
        for (const Ys of this.config.plugins || []) Ys.getMirror && Ys.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Lb.Flush, (() => {
          if (this.usingVirtualDom) {
            const qs = {
              mirror: this.mirror,
              applyCanvas: (ss, Ms, qs) => {
                Mv({
                  event: ss,
                  mutation: Ms,
                  target: qs,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ss, Ms) => {
                ss.source === Kb.StyleSheetRule ? this.applyStyleSheetRule(ss, Ms) : ss.source === Kb.StyleDeclaration && this.applyStyleDeclaration(ss, Ms)
              },
              afterAppend: (ss, Ms) => {
                for (const qs of this.config.plugins || []) qs.onBuild && qs.onBuild(ss, {
                  id: Ms,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              tY(this.iframe.contentDocument, this.virtualDom, qs, this.virtualDom.mirror)
            } catch (ss) {
              this.warn(ss)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ss in this.legacy_missingNodeRetryMap) try {
                const Ms = this.legacy_missingNodeRetryMap[ss],
                  Ps = ZY(Ms.node, this.mirror, this.virtualDom.mirror);
                tY(Ps, Ms.node, qs, this.virtualDom.mirror), Ms.node = Ps
              } catch (Ms) {
                this.warn(Ms)
              }
            this.constructedStyleMutations.forEach((ss => {
              this.applyStyleSheetMutation(ss)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ss => {
              this.applyAdoptedStyleSheet(ss)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ss, Ms] = this.lastMouseDownEvent;
            ss.dispatchEvent(Ms)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Lb.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const as = new ng([], {
          speed: this.config.speed
        });
        this.service = Vg({
          events: ss.map((ss => Ms && Ms.unpackFn ? Ms.unpackFn(ss) : ss)).sort(((ss, Ms) => ss.timestamp - Ms.timestamp)),
          timer: as,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ss => {
          this.emitter.emit(Lb.StateChange, {
            player: ss
          })
        })), this.speedService = ug(hg({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: as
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
            setSpeed: (ss, Ms) => {
              "payload" in Ms && ss.timer.setSpeed(Ms.payload.speed)
            },
            recordSpeed: Ag({
              normalSpeed: ss => ss.timer.speed
            }),
            restoreSpeed: ss => {
              ss.timer.setSpeed(ss.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ss => {
          this.emitter.emit(Lb.StateChange, {
            speed: ss
          })
        })), this.mediaManager = new qv({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const bs = this.service.state.context.events.find((ss => ss.type === Hb.Meta)),
          gs = this.service.state.context.events.find((ss => ss.type === Hb.FullSnapshot));
        if (bs) {
          const {
            width: ss,
            height: Ms
          } = bs.data;
          setTimeout((() => {
            this.emitter.emit(Lb.Resize, {
              width: ss,
              height: Ms
            })
          }), 0)
        }
        gs && setTimeout((() => {
          var ss;
          this.firstFullSnapshot || (this.firstFullSnapshot = gs, this.rebuildFullSnapshot(gs), null == (ss = this.iframe.contentWindow) || ss.scrollTo(gs.data.initialOffset))
        }), 1), this.service.state.context.events.find(vv) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ss, Ms) {
        return this.emitter.on(ss, Ms), this
      }
      off(ss, Ms) {
        return this.emitter.off(ss, Ms), this
      }
      setConfig(ss) {
        Object.keys(ss).forEach((Ms => {
          ss[Ms], this.config[Ms] = ss[Ms]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ss.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ss.speed
          }
        }), "undefined" !== typeof ss.mouseTail && (!1 === ss.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ss = this.service.state.context.events[0],
          Ms = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ss.timestamp,
          endTime: Ms.timestamp,
          totalTime: Ms.timestamp - ss.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ss,
          events: Ms
        } = this.service.state.context;
        return ss - Ms[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Ms, qs;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ss
          }
        }), null == (qs = null == (Ms = this.iframe.contentDocument) ? void 0 : Ms.getElementsByTagName("html")[0]) || qs.classList.remove("rrweb-paused"), this.emitter.emit(Lb.Start)
      }
      pause(ss) {
        var Ms, qs;
        void 0 === ss && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ss && (this.play(ss), this.service.send({
          type: "PAUSE"
        })), null == (qs = null == (Ms = this.iframe.contentDocument) ? void 0 : Ms.getElementsByTagName("html")[0]) || qs.classList.add("rrweb-paused"), this.emitter.emit(Lb.Pause)
      }
      resume() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ss), this.emitter.emit(Lb.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Lb.Destroy)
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
        const Ms = this.config.unpackFn ? this.config.unpackFn(ss) : ss;
        vv(Ms) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Ms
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
        this.cache = mq()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ss) {
          var Ms;
          if (!ss.root.isConnected) throw new Error(sP);
          const qs = ss.root.ownerDocument.createElement("iframe");
          for (const [as, Ys] of Object.entries(ss.iframeAttributes || {})) "sandbox" !== as && qs.setAttribute(as, Ys);
          qs.setAttribute("sandbox", "allow-same-origin"), ss.root.appendChild(qs);
          const Ps = qs.contentDocument;
          if (!Ps || !qs.contentWindow) throw null == (Ms = qs.parentNode) || Ms.removeChild(qs), new Error(sP);
          return MP.add(Ps), qs
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Kg(this.iframe.contentWindow, this.iframe.contentDocument), Bb(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const qs = [],
          Ps = new Set,
          as = (Ms, as) => {
            if ("DIALOG" === Ms.nodeName && Ps.add(Ms), this.collectIframeAndAttachDocument(qs, Ms), this.mediaManager.isSupportedMediaElement(Ms)) {
              const {
                events: qs
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Ms, ss.timestamp - qs[0].timestamp, this.mirror)
            }
            for (const ss of this.config.plugins || []) ss.onBuild && ss.onBuild(Ms, {
              id: as,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), bP(ss.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: as,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), as(this.iframe.contentDocument, ss.data.node.id);
        for (const {
            mutationInQueue: gs,
            builtNode: vs
          }
          of qs) this.attachDocumentToIframe(gs, vs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== gs));
        const {
          documentElement: Ys,
          head: bs
        } = this.iframe.contentDocument;
        this.insertStyleRules(Ys, bs), Ps.forEach((ss => Pv(ss))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Lb.FullsnapshotRebuilded, ss), Ms || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ss, Ms) {
        var qs;
        const Ps = (as = this.config.blockClass, [`.${as} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var as;
        if (this.config.pauseAnimation && Ps.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Ps.length)
          if (this.usingVirtualDom) {
            const qs = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(qs, AY(qs, this.virtualDom.unserializedId)), ss.insertBefore(qs, Ms), qs.rules.push({
              source: Kb.StyleSheetRule,
              adds: Ps.map(((ss, Ms) => ({
                rule: ss,
                index: Ms
              })))
            })
          } else {
            const as = document.createElement("style");
            ss.insertBefore(as, Ms);
            for (let ss = 0; ss < Ps.length; ss++) null == (qs = as.sheet) || qs.insertRule(Ps[ss], ss)
          }
      }
      attachDocumentToIframe(ss, Ms) {
        const qs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Ps = [],
          as = new Set,
          Ys = (ss, Ys) => {
            "DIALOG" === ss.nodeName && as.add(ss), this.collectIframeAndAttachDocument(Ps, ss);
            const bs = qs.getMeta(ss);
            if ((null == bs ? void 0 : bs.type) === Tb.Element && "HTML" === (null == bs ? void 0 : bs.tagName.toUpperCase())) {
              const {
                documentElement: ss,
                head: qs
              } = Ms.contentDocument;
              this.insertStyleRules(ss, qs)
            }
            if (!this.usingVirtualDom)
              for (const Ms of this.config.plugins || []) Ms.onBuild && Ms.onBuild(ss, {
                id: Ys,
                replayer: this
              })
          };
        YP(ss.node, {
          doc: Ms.contentDocument,
          mirror: qs,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Ys,
          cache: this.cache
        }), Ys(Ms.contentDocument, ss.node.id);
        for (const {
            mutationInQueue: bs,
            builtNode: gs
          }
          of Ps) this.attachDocumentToIframe(bs, gs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== bs));
        as.forEach((ss => Pv(ss)))
      }
      collectIframeAndAttachDocument(ss, Ms) {
        if (ib(Ms, this.mirror)) {
          const qs = this.newDocumentQueue.find((ss => ss.parentId === this.mirror.getId(Ms)));
          qs && ss.push({
            mutationInQueue: qs,
            builtNode: Ms
          })
        }
      }
      waitForStylesheetLoad() {
        var ss;
        const Ms = null == (ss = this.iframe.contentDocument) ? void 0 : ss.head;
        if (Ms) {
          const ss = new Set;
          let qs, Ps = this.service.state;
          const as = () => {
            Ps = this.service.state
          };
          this.emitter.on(Lb.Start, as), this.emitter.on(Lb.Pause, as);
          const Ys = () => {
            this.emitter.off(Lb.Start, as), this.emitter.off(Lb.Pause, as)
          };
          Ms.querySelectorAll('link[rel="stylesheet"]').forEach((Ms => {
            Ms.sheet || (ss.add(Ms), Ms.addEventListener("load", (() => {
              ss.delete(Ms), 0 === ss.size && -1 !== qs && (Ps.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Lb.LoadStylesheetEnd), qs && clearTimeout(qs), Ys())
            })))
          })), ss.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Lb.LoadStylesheetStart), qs = setTimeout((() => {
            Ps.matches("playing") && this.play(this.getCurrentTime()), qs = -1, Ys()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ss = [];
        for (const Ms of this.service.state.context.events)
          if (Ms.type === Hb.IncrementalSnapshot && Ms.data.source === Kb.CanvasMutation) {
            ss.push(this.deserializeAndPreloadCanvasEvents(Ms.data, Ms));
            ("commands" in Ms.data ? Ms.data.commands : [Ms.data]).forEach((ss => {
              this.preloadImages(ss, Ms)
            }))
          } return Promise.all(ss)
      }
      preloadImages(ss, Ms) {
        if ("drawImage" === ss.property && "string" === typeof ss.args[0] && !this.imageMap.has(Ms)) {
          const ss = document.createElement("canvas"),
            Ms = ss.getContext("2d"),
            qs = null == Ms ? void 0 : Ms.createImageData(ss.width, ss.height);
          null == Ms || Ms.putImageData(qs, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ss, Ms) {
        if (!this.canvasEventMap.has(Ms)) {
          const qs = {
            isUnchanged: !0
          };
          if ("commands" in ss) {
            const Ps = await Promise.all(ss.commands.map((async ss => {
              const Ms = await Promise.all(ss.args.map(jg(this.imageMap, null, qs)));
              return {
                ...ss,
                args: Ms
              }
            })));
            !1 === qs.isUnchanged && this.canvasEventMap.set(Ms, {
              ...ss,
              commands: Ps
            })
          } else {
            const Ps = await Promise.all(ss.args.map(jg(this.imageMap, null, qs)));
            !1 === qs.isUnchanged && this.canvasEventMap.set(Ms, {
              ...ss,
              args: Ps
            })
          }
        }
      }
      applyIncremental(ss, Ms) {
        var qs, Ps, as;
        const {
          data: Ys
        } = ss;
        switch (Ys.source) {
          case Kb.Mutation:
            try {
              this.applyMutation(Ys, Ms)
            } catch (bs) {
              this.warn(`Exception in mutation ${bs.message||bs}`, Ys)
            }
            break;
          case Kb.Drag:
          case Kb.TouchMove:
          case Kb.MouseMove:
            if (Ms) {
              const ss = Ys.positions[Ys.positions.length - 1];
              this.mousePos = {
                x: ss.x,
                y: ss.y,
                id: ss.id,
                debugData: Ys
              }
            } else Ys.positions.forEach((qs => {
              const Ps = {
                doAction: () => {
                  this.moveAndHover(qs.x, qs.y, qs.id, Ms, Ys)
                },
                delay: qs.timeOffset + ss.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Ps)
            })), this.timer.addAction({
              doAction() {},
              delay: ss.delay - (null == (qs = Ys.positions[0]) ? void 0 : qs.timeOffset)
            });
            break;
          case Kb.MouseInteraction: {
            if (-1 === Ys.id) break;
            const ss = new Event(Hs(nb[Ys.type])),
              qs = this.mirror.Gbs(Ys.id);
            if (!qs) return this.debugNodeNotFound(Ys, Ys.id);
            this.emitter.emit(Lb.MouseInteraction, {
              type: Ys.type,
              target: qs
            });
            const {
              triggerFocus: Ps
            } = this.config;
            switch (Ys.type) {
              case nb.Blur:
                "blur" in qs && qs.blur();
                break;
              case nb.Focus:
                Ps && qs.focus && qs.focus({
                  preventScroll: !0
                });
                break;
              case nb.Click:
              case nb.TouchStart:
              case nb.TouchEnd:
              case nb.MouseDown:
              case nb.MouseUp:
                Ms ? (Ys.type === nb.TouchStart ? this.touchActive = !0 : Ys.type === nb.TouchEnd && (this.touchActive = !1), Ys.type === nb.MouseDown ? this.lastMouseDownEvent = [qs, ss] : Ys.type === nb.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Ys.x || 0,
                  y: Ys.y || 0,
                  id: Ys.id,
                  debugData: Ys
                }) : (Ys.type === nb.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Ys.x || 0, Ys.y || 0, Ys.id, Ms, Ys), Ys.type === nb.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Ys.type === nb.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Ys.type === nb.TouchEnd ? this.mouse.classList.remove("touch-active") : qs.dispatchEvent(ss));
                break;
              case nb.TouchCancel:
                Ms ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                qs.dispatchEvent(ss)
            }
            break
          }
          case Kb.Scroll:
            if (-1 === Ys.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.Gbs(Ys.id);
              if (!ss) return this.debugNodeNotFound(Ys, Ys.id);
              ss.scrollData = Ys;
              break
            }
            this.applyScroll(Ys, Ms);
            break;
          case Kb.ViewportResize:
            this.emitter.emit(Lb.Resize, {
              width: Ys.width,
              height: Ys.height
            });
            break;
          case Kb.Input:
            if (-1 === Ys.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.Gbs(Ys.id);
              if (!ss) return this.debugNodeNotFound(Ys, Ys.id);
              ss.inputData = Ys;
              break
            }
            this.applyInput(Ys);
            break;
          case Kb.MediaInteraction: {
            const Ms = this.usingVirtualDom ? this.virtualDom.mirror.Gbs(Ys.id) : this.mirror.Gbs(Ys.id);
            if (!Ms) return this.debugNodeNotFound(Ys, Ys.id);
            const qs = Ms,
              {
                events: Ps
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: qs,
              timeOffset: ss.timestamp - Ps[0].timestamp,
              mutation: Ys
            });
            break
          }
          case Kb.StyleSheetRule:
          case Kb.StyleDeclaration:
            this.usingVirtualDom ? Ys.styleId ? this.constructedStyleMutations.push(Ys) : Ys.id && (null == (Ps = this.virtualDom.mirror.Gbs(Ys.id)) || Ps.rules.push(Ys)) : this.applyStyleSheetMutation(Ys);
            break;
          case Kb.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Ms = this.virtualDom.mirror.Gbs(Ys.id);
              if (!Ms) return this.debugNodeNotFound(Ys, Ys.id);
              Ms.canvasMutations.push({
                event: ss,
                mutation: Ys
              })
            } else {
              const Ms = this.mirror.Gbs(Ys.id);
              if (!Ms) return this.debugNodeNotFound(Ys, Ys.id);
              Mv({
                event: ss,
                mutation: Ys,
                target: Ms,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Kb.Font:
            try {
              const ss = new FontFace(Ys.family, Ys.buffer ? new Uint8Array(JSON.parse(Ys.fontSource)) : Ys.fontSource, Ys.descriptors);
              null == (as = this.iframe.contentDocument) || as.fonts.add(ss)
            } catch (bs) {
              this.warn(bs)
            }
            break;
          case Kb.Selection:
            if (Ms) {
              this.lastSelectionData = Ys;
              break
            }
            this.applySelection(Ys);
            break;
          case Kb.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Ys) : this.applyAdoptedStyleSheet(Ys)
        }
      }
      applyMutation(ss, Ms) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Ms && (this.usingVirtualDom = !0, TY(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const vs in this.legacy_missingNodeRetryMap) try {
            const ss = this.legacy_missingNodeRetryMap[vs],
              Ms = LY(ss.node, this.virtualDom, this.mirror);
            Ms && (ss.node = Ms)
          } catch (gs) {
            this.warn(gs)
          }
        const qs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ss.removes = ss.removes.filter((Ms => !!qs.Gbs(Ms.id) || (this.warnNodeNotFound(ss, Ms.id), !1))), ss.removes.forEach((Ms => {
          var Ps;
          const as = qs.Gbs(Ms.id);
          if (!as) return;
          let Ys = qs.Gbs(Ms.parentId);
          if (!Ys) return this.warnNodeNotFound(ss, Ms.parentId);
          if (Ms.isShadow && Gb(Ys) && (Ys = Ys.shadowRoot), qs.removeNodeFromMap(as), Ys) try {
            Ys.removeChild(as), this.usingVirtualDom && "#text" === as.nodeName && "STYLE" === Ys.nodeName && (null == (Ps = Ys.rules) ? void 0 : Ps.length) > 0 && (Ys.rules = [])
          } catch (gs) {
            if (!(gs instanceof DOMException)) throw gs;
            this.warn("parent could not remove child in mutation", Ys, as, ss)
          }
        }));
        const Ps = {
            ...this.legacy_missingNodeRetryMap
          },
          as = [],
          Ys = ss => {
            var Ms, Ys;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let bs = qs.Gbs(ss.parentId);
            if (!bs) return ss.node.type === Tb.Document ? this.newDocumentQueue.push(ss) : as.push(ss);
            ss.node.isShadow && (Gb(bs) || bs.attachShadow({
              mode: "open"
            }), bs = bs.shadowRoot);
            let gs = null,
              vs = null;
            if (ss.previousId && (gs = qs.Gbs(ss.previousId)), ss.nextId && (vs = qs.Gbs(ss.nextId)), (ss => {
                let Ms = null;
                return ss.nextId && (Ms = qs.Gbs(ss.nextId)), null !== ss.nextId && void 0 !== ss.nextId && -1 !== ss.nextId && !Ms
              })(ss)) return as.push(ss);
            if (ss.node.rootId && !qs.Gbs(ss.node.rootId)) return;
            const Fs = ss.node.rootId ? qs.Gbs(ss.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (ib(bs, qs)) return void this.attachDocumentToIframe(ss, bs);
            const zs = (ss, Ms) => {
                if (!this.usingVirtualDom) {
                  Pv(ss);
                  for (const qs of this.config.plugins || []) qs.onBuild && qs.onBuild(ss, {
                    id: Ms,
                    replayer: this
                  })
                }
              },
              Xs = YP(ss.node, {
                doc: Fs,
                mirror: qs,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: zs
              });
            if (-1 === ss.previousId || -1 === ss.nextId) return void(Ps[ss.node.id] = {
              node: Xs,
              mutation: ss
            });
            const ds = qs.getMeta(bs);
            if (ds && ds.type === Tb.Element && ss.node.type === Tb.Text) {
              const ss = Array.isArray(bs.childNodes) ? bs.childNodes : Array.from(bs.childNodes);
              if ("textarea" === ds.tagName)
                for (const Ms of ss) Ms.nodeType === bs.TEXT_NODE && bs.removeChild(Ms);
              else if ("style" === ds.tagName && 1 === ss.length)
                for (const Ms of ss) Ms.nodeType !== bs.TEXT_NODE || qs.hasNode(Ms) || (Xs.textContent = Ms.textContent, bs.removeChild(Ms))
            } else if ((null == ds ? void 0 : ds.type) === Tb.Document) {
              const qs = bs;
              ss.node.type === Tb.DocumentType && (null == (Ms = qs.childNodes[0]) ? void 0 : Ms.nodeType) === Node.DOCUMENT_TYPE_NODE && qs.removeChild(qs.childNodes[0]), "HTML" === Xs.nodeName && qs.documentElement && qs.removeChild(qs.documentElement)
            }
            if (gs && gs.nextSibling && gs.nextSibling.parentNode ? bs.insertBefore(Xs, gs.nextSibling) : vs && vs.parentNode ? bs.contains(vs) ? bs.insertBefore(Xs, vs) : bs.insertBefore(Xs, null) : bs.appendChild(Xs), zs(Xs, ss.node.id), this.usingVirtualDom && "#text" === Xs.nodeName && "STYLE" === bs.nodeName && (null == (Ys = bs.rules) ? void 0 : Ys.length) > 0 && (bs.rules = []), ib(Xs, this.mirror)) {
              const ss = this.mirror.getId(Xs),
                Ms = this.newDocumentQueue.find((Ms => Ms.parentId === ss));
              Ms && (this.attachDocumentToIframe(Ms, Xs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Ms)))
            }(ss.previousId || ss.nextId) && this.legacy_resolveMissingNode(Ps, bs, Xs, ss)
          };
        ss.adds.forEach((ss => {
          Ys(ss)
        }));
        const bs = Date.now();
        for (; as.length;) {
          const ss = Ob(as);
          if (as.length = 0, Date.now() - bs > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ss);
            break
          }
          for (const Ms of ss) {
            qs.Gbs(Ms.value.parentId) ? Jb(Ms, (ss => {
              Ys(ss)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Ms)
          }
        }
        Object.keys(Ps).length && Object.assign(this.legacy_missingNodeRetryMap, Ps), Qb(ss.texts).forEach((Ms => {
          var Ps;
          const as = qs.Gbs(Ms.id);
          if (!as) {
            if (ss.removes.find((ss => ss.id === Ms.id))) return;
            return this.warnNodeNotFound(ss, Ms.id)
          }
          const Ys = as.parentElement;
          if (Ms.value && Ys && "STYLE" === Ys.tagName ? as.textContent = jq(Ms.value, this.cache) : as.textContent = Ms.value, this.usingVirtualDom) {
            const ss = as.parentNode;
            (null == (Ps = null == ss ? void 0 : ss.rules) ? void 0 : Ps.length) > 0 && (ss.rules = [])
          }
        })), ss.attributes.forEach((Ms => {
          var Ps;
          const as = qs.Gbs(Ms.id);
          if (!as) {
            if (ss.removes.find((ss => ss.id === Ms.id))) return;
            return this.warnNodeNotFound(ss, Ms.id)
          }
          for (const ss in Ms.attributes)
            if ("string" === typeof ss) {
              const bs = Ms.attributes[ss];
              if (null === bs) as.removeAttribute(ss), "open" === ss && av(as, Ms);
              else if ("string" === typeof bs) try {
                if ("_cssText" === ss && ("LINK" === as.nodeName || "STYLE" === as.nodeName)) try {
                  const ss = qs.getMeta(as),
                    Ps = YP({
                      ...ss,
                      attributes: {
                        ...ss.attributes,
                        ...Ms.attributes
                      }
                    }, {
                      doc: as.ownerDocument,
                      mirror: qs,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ss.attributes, Ms.attributes);
                  const Ys = as.nextSibling,
                    bs = as.parentNode;
                  if (Ps && bs) {
                    bs.removeChild(as), bs.insertBefore(Ps, Ys), qs.replace(Ms.id, Ps);
                    break
                  }
                } catch (Ys) {}
                if ("value" === ss && "TEXTAREA" === as.nodeName) {
                  const ss = as;
                  ss.childNodes.forEach((Ms => ss.removeChild(Ms)));
                  const Ms = null == (Ps = as.ownerDocument) ? void 0 : Ps.createTextNode(bs);
                  Ms && ss.appendChild(Ms)
                } else as.setAttribute(ss, bs);
                "rr_open_mode" === ss && "DIALOG" === as.nodeName && Pv(as, Ms)
              } catch (gs) {
                this.warn("An error occurred may due to the checkout feature.", gs)
              } else if ("style" === ss) {
                const ss = bs,
                  Ms = as;
                for (const qs in ss)
                  if (!1 === ss[qs]) Ms.style.removeProperty(qs);
                  else if (ss[qs] instanceof Array) {
                  const Ps = ss[qs];
                  Ms.style.setProperty(qs, Ps[0], Ps[1])
                } else {
                  const Ps = ss[qs];
                  Ms.style.setProperty(qs, Ps)
                }
              }
            }
        }))
      }
      applyScroll(ss, Ms) {
        var qs, Ps;
        const as = this.mirror.Gbs(ss.id);
        if (!as) return this.debugNodeNotFound(ss, ss.id);
        const Ys = this.mirror.getMeta(as);
        if (as === this.iframe.contentDocument) null == (qs = this.iframe.contentWindow) || qs.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: Ms ? "auto" : "smooth"
        });
        else if ((null == Ys ? void 0 : Ys.type) === Tb.Document) null == (Ps = as.defaultView) || Ps.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: Ms ? "auto" : "smooth"
        });
        else try {
          as.scrollTo({
            top: ss.y,
            left: ss.x,
            behavior: Ms ? "auto" : "smooth"
          })
        } catch (bs) {}
      }
      applyInput(ss) {
        const Ms = this.mirror.Gbs(ss.id);
        if (!Ms) return this.debugNodeNotFound(ss, ss.id);
        try {
          Ms.checked = ss.isChecked, Ms.value = ss.text
        } catch (qs) {}
      }
      applySelection(ss) {
        try {
          const Ms = new Set,
            qs = ss.GJ.map((ss => {
              let {
                start: qs,
                startOffset: Ps,
                end: as,
                endOffset: Ys
              } = ss;
              const bs = this.mirror.Gbs(qs),
                gs = this.mirror.Gbs(as);
              if (!bs || !gs) return;
              const vs = new Range;
              vs.setStart(bs, Ps), vs.setEnd(gs, Ys);
              const Fs = bs.ownerDocument,
                zs = null == Fs ? void 0 : Fs.getSelection();
              return zs && Ms.add(zs), {
                range: vs,
                selection: zs
              }
            }));
          Ms.forEach((ss => ss.removeAllRanges())), qs.forEach((ss => {
            var Ms;
            return ss && (null == (Ms = ss.selection) ? void 0 : Ms.addRange(ss.range))
          }))
        } catch (Ms) {}
      }
      applyStyleSheetMutation(ss) {
        var Ms;
        let qs = null;
        ss.styleId ? qs = this.styleMirror.getStyle(ss.styleId) : ss.id && (qs = (null == (Ms = this.mirror.Gbs(ss.id)) ? void 0 : Ms.sheet) || null), qs && (ss.source === Kb.StyleSheetRule ? this.applyStyleSheetRule(ss, qs) : ss.source === Kb.StyleDeclaration && this.applyStyleDeclaration(ss, qs))
      }
      applyStyleSheetRule(ss, Ms) {
        var qs, Ps, as, Ys;
        if (null == (qs = ss.adds) || qs.forEach((ss => {
            let {
              rule: qs,
              index: Ps
            } = ss;
            try {
              if (Array.isArray(Ps)) {
                const {
                  positions: ss,
                  index: as
                } = Ub(Ps), Ys = Zb(Ms.cssRules, ss);
                null == Ys || Ys.insertRule(qs, as)
              } else {
                const ss = void 0 === Ps ? void 0 : Math.min(Ps, Ms.cssRules.length);
                null == Ms || Ms.insertRule(qs, ss)
              }
            } catch (as) {}
          })), null == (Ps = ss.removes) || Ps.forEach((ss => {
            let {
              index: qs
            } = ss;
            try {
              if (Array.isArray(qs)) {
                const {
                  positions: ss,
                  index: Ps
                } = Ub(qs), as = Zb(Ms.cssRules, ss);
                null == as || as.deleteRule(Ps || 0)
              } else null == Ms || Ms.deleteRule(qs)
            } catch (Ps) {}
          })), "string" === typeof ss.replace) try {
          null == (as = Ms.replace) || as.call(Ms, ss.replace)
        } catch (bs) {}
        if ("string" === typeof ss.replaceSync) try {
          null == (Ys = Ms.replaceSync) || Ys.call(Ms, ss.replaceSync)
        } catch (bs) {}
      }
      applyStyleDeclaration(ss, Ms) {
        if (ss.set) {
          const qs = Zb(Ms.rules, ss.index);
          (null == qs ? void 0 : qs.style) && qs.style.setProperty(ss.set.property, ss.set.value, ss.set.priority)
        }
        if (ss.remove) {
          const qs = Zb(Ms.rules, ss.index);
          (null == qs ? void 0 : qs.style) && qs.style.removeProperty(ss.remove.property)
        }
      }
      applyAdoptedStyleSheet(ss) {
        var Ms;
        const qs = this.mirror.Gbs(ss.id);
        if (!qs) return;
        null == (Ms = ss.styles) || Ms.forEach((ss => {
          var Ms;
          let Ps = null,
            as = null;
          if (Gb(qs) ? as = (null == (Ms = qs.ownerDocument) ? void 0 : Ms.defaultView) || null : "#document" === qs.nodeName && (as = qs.defaultView), as) try {
            Ps = new as.CSSStyleSheet, this.styleMirror.add(Ps, ss.styleId), this.applyStyleSheetRule({
              source: Kb.StyleSheetRule,
              adds: ss.rules
            }, Ps)
          } catch (Ys) {}
        }));
        let Ps = 0;
        const as = (ss, Ms) => {
          const qs = Ms.map((ss => this.styleMirror.getStyle(ss))).filter((ss => null !== ss));
          Gb(ss) ? ss.shadowRoot.adoptedStyleSheets = qs : "#document" === ss.nodeName && (ss.adoptedStyleSheets = qs), qs.length !== Ms.length && Ps < 10 && (setTimeout((() => as(ss, Ms)), 0 + 100 * Ps), Ps++)
        };
        as(qs, ss.styleIds)
      }
      legacy_resolveMissingNode(ss, Ms, qs, Ps) {
        const {
          previousId: as,
          nextId: Ys
        } = Ps, bs = as && ss[as], gs = Ys && ss[Ys];
        if (bs) {
          const {
            node: Ps,
            mutation: as
          } = bs;
          Ms.insertBefore(Ps, qs), delete ss[as.node.id], delete this.legacy_missingNodeRetryMap[as.node.id], (as.previousId || as.nextId) && this.legacy_resolveMissingNode(ss, Ms, Ps, as)
        }
        if (gs) {
          const {
            node: Ps,
            mutation: as
          } = gs;
          Ms.insertBefore(Ps, qs.nextSibling), delete ss[as.node.id], delete this.legacy_missingNodeRetryMap[as.node.id], (as.previousId || as.nextId) && this.legacy_resolveMissingNode(ss, Ms, Ps, as)
        }
      }
      moveAndHover(ss, Ms, qs, Ps, as) {
        const Ys = this.mirror.Gbs(qs);
        if (!Ys) return this.debugNodeNotFound(as, qs);
        const bs = tb(Ys, this.iframe),
          gs = ss * bs.absoluteScale + bs.x,
          vs = Ms * bs.absoluteScale + bs.y;
        this.mouse.style.left = `${gs}px`, this.mouse.style.top = `${vs}px`, Ps || this.drawMouseTail({
          x: gs,
          y: vs
        }), this.hoverElements(Ys)
      }
      drawMouseTail(ss) {
        if (!this.mouseTail) return;
        const {
          lineCap: Ms,
          lineWidth: qs,
          strokeStyle: Ps,
          duration: as
        } = !0 === this.config.mouseTail ? gv : Object.assign({}, gv, this.config.mouseTail), Ys = () => {
          if (!this.mouseTail) return;
          const ss = this.mouseTail.getContext("2d");
          ss && this.tailPositions.length && (ss.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ss.beginPath(), ss.lineWidth = qs, ss.lineCap = Ms, ss.strokeStyle = Ps, ss.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Ms => ss.lineTo(Ms.x, Ms.y))), ss.stroke())
        };
        this.tailPositions.push(ss), Ys(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Ms => Ms !== ss)), Ys()
        }), as / this.speedService.state.context.timer.speed)
      }
      hoverElements(ss) {
        var Ms;
        null == (Ms = this.lastHoveredRootNode || this.iframe.contentDocument) || Ms.querySelectorAll(".\\:hover").forEach((ss => {
          ss.classList.remove(":hover")
        })), this.lastHoveredRootNode = ss.getRootNode();
        let qs = ss;
        for (; qs;) qs.classList && qs.classList.add(":hover"), qs = qs.parentElement
      }
      isUserInteraction(ss) {
        return ss.type === Hb.IncrementalSnapshot && (ss.data.source > Kb.Mutation && ss.data.source <= Kb.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Lb.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ss, Ms) {
        this.warn(`Node with id '${Ms}' not found. `, ss)
      }
      warnCanvasMutationFailed(ss, Ms) {
        this.warn("Has error on canvas update", Ms, "canvas mutation:", ss)
      }
      debugNodeNotFound(ss, Ms) {
        this.debug(`Node with id '${Ms}' not found. `, ss)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          this.config.logger.warn(bv, ...Ms)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          this.config.logger.log(bv, ...Ms)
        }
      }
    }
    const {
      addCustomEvent: zv
    } = Hg, {
      freezePage: Xv
    } = Hg, {
      takeFullSnapshot: dv
    } = Hg
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);