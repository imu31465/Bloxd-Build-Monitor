/*! For license information please see g2svyd.327.85b472b3.chunk.js.LICENSE.txt */
export const id = 327;
export const ids = [327];
export const modules = {
  44054: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => KP,
      g: () => RP,
      j: () => LP,
      m: () => qz
    });
    var ks, os = Object.defineProperty,
      Es = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? os(ss, Cs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ts
      }) : ss[Cs] = ts)(ss, "symbol" !== typeof Cs ? Cs + "" : Cs, ts),
      Ps = Object.defineProperty,
      Os = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? Ps(ss, Cs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ts
      }) : ss[Cs] = ts)(ss, "symbol" !== typeof Cs ? Cs + "" : Cs, ts),
      zs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(zs || {});
    const hs = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ps = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      xs = {},
      Ds = {};

    function qs(ss) {
      if (xs[ss]) return xs[ss];
      const Cs = globalThis[ss],
        ts = Cs.prototype,
        ks = ss in hs ? hs[ss] : void 0,
        os = Boolean(ks && ks.every((ss => {
          var Cs, ks;
          return Boolean(null == (ks = null == (Cs = Object.getOwnPropertyDescriptor(ts, ss)) ? void 0 : Cs.get) ? void 0 : ks.toString().includes("[native code]"))
        }))),
        Es = ss in ps ? ps[ss] : void 0,
        Ps = Boolean(Es && Es.every((ss => {
          var Cs;
          return "function" === typeof ts[ss] && (null == (Cs = ts[ss]) ? void 0 : Cs.toString().includes("[native code]"))
        })));
      if (os && Ps && !globalThis.Zone) return xs[ss] = Cs.prototype, Cs.prototype;
      try {
        const ks = document.createElement("iframe");
        ks.style.display = "none", document.body.appendChild(ks);
        const os = ks.contentWindow;
        if (!os) return Cs.prototype;
        const Es = os[ss].prototype;
        if (!Es) return ks.remove(), ts;
        const Ps = navigator.userAgent;
        return Ps.includes("Safari") && !Ps.includes("Chrome") ? (ks.classList.add("rr-block"), ks.setAttribute("__rrwebUntaintedMutationObserver", ""), Ds[ss] = () => ks.remove()) : ks.remove(), xs[ss] = Es
      } catch {
        return ts
      }
    }
    const fs = {};

    function Hs(ss, Cs, ts) {
      var ks, os;
      const Es = null == (ks = fs[ss]) ? void 0 : ks[ts];
      if (Es) return Es.call(Cs);
      const Ps = qs(ss),
        Os = null == (os = Object.getOwnPropertyDescriptor(Ps, ts)) ? void 0 : os.get;
      return Os ? ((fs[ss] || (fs[ss] = {}))[ts] = Os, Os.call(Cs)) : Cs[ts]
    }
    const Ts = {};

    function Ms(ss, Cs, ts) {
      const ks = `${ss}.${String(ts)}`;
      if (Ts[ks]) return Ts[ks].bind(Cs);
      const os = qs(ss)[ts];
      return "function" !== typeof os ? Cs[ts] : (Ts[ks] = os, os.bind(Cs))
    }
    let ws = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ws = () => (new Date).getTime());
    const Xs = {
      ownerDocument: function(ss) {
        return Hs("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return Hs("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return Hs("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return Hs("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return Hs("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return Hs("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return Hs("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return Hs("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return Hs("Node", ss, "previousSibling")
      },
      contains: function(ss, Cs) {
        return Ms("Node", ss, "contains")(Cs)
      },
      getRootNode: function(ss) {
        return Ms("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? Hs("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? Hs("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, Cs) {
        return Hs("Element", ss, "querySelector")(Cs)
      },
      querySelectorAll: function(ss, Cs) {
        return Hs("Element", ss, "querySelectorAll")(Cs)
      },
      nowTimestamp: ws,
      mutationObserverCtor: function() {
        return [qs("MutationObserver").constructor, Ds.MutationObserver ?? (() => {})]
      },
      patch: function(ss, Cs, ts) {
        try {
          if (!(Cs in ss)) return () => {};
          const ks = ss[Cs],
            os = ts(ks);
          return "function" === typeof os && (os.prototype = os.prototype || {}, Object.defineProperties(os, {
            __rrweb_original__: {
              enumerable: !1,
              value: ks
            }
          })), ss[Cs] = os, () => {
            ss[Cs] = ks
          }
        } catch {
          return () => {}
        }
      }
    };

    function As(ss) {
      return ss.nodeType === ss.ELEMENT_NODE
    }

    function Ss(ss) {
      const Cs = ss && "host" in ss && "mode" in ss && Xs.host(ss) || null;
      return Boolean(Cs && "shadowRoot" in Cs && Xs.shadowRoot(Cs) === ss)
    }

    function us(ss) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ss)
    }

    function ns(ss) {
      try {
        const ts = ss.rules || ss.cssRules;
        if (!ts) return null;
        let ks = ss.href;
        !ks && ss.ownerNode && (ks = ss.ownerNode.baseURI);
        const os = Array.from(ts, (ss => vs(ss, ks))).join("");
        return (Cs = os).includes(" background-clip: text;") && !Cs.includes(" -webkit-background-clip: text;") && (Cs = Cs.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Cs
      } catch (ts) {
        return null
      }
      var Cs
    }

    function vs(ss, Cs) {
      if (function(ss) {
          return "styleSheet" in ss
        }(ss)) {
        let Cs;
        try {
          Cs = ns(ss.styleSheet) || function(ss) {
            const {
              cssText: Cs
            } = ss;
            if (Cs.split('"').length < 3) return Cs;
            const ts = ["@import", `url(${JSON.stringify(ss.href)})`];
            return "" === ss.layerName ? ts.push("layer") : ss.layerName && ts.push(`layer(${ss.layerName})`), ss.supportsText && ts.push(`supports(${ss.supportsText})`), ss.media.length && ts.push(ss.media.mediaText), ts.join(" ") + ";"
          }(ss)
        } catch (ts) {
          Cs = ss.cssText
        }
        return ss.styleSheet.href ? gs(Cs, ss.styleSheet.href) : Cs
      } {
        let ts = ss.cssText;
        return function(ss) {
          return "selectorText" in ss
        }(ss) && ss.selectorText.includes(":") && (ts = function(ss) {
          const Cs = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ss.replace(Cs, "$1\\$2")
        }(ts)), Cs ? gs(ts, Cs) : ts
      }
    }
    class ls {
      constructor() {
        Os(this, "idNodeMap", new Map), Os(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Cs;
        if (!ss) return -1;
        return (null == (Cs = this.getMeta(ss)) ? void 0 : Cs.id) ?? -1
      }
      RPs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Cs = this.getId(ss);
        this.idNodeMap.delete(Cs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Cs) {
        const ts = Cs.id;
        this.idNodeMap.set(ts, ss), this.nodeMetaMap.set(ss, Cs)
      }
      replace(ss, Cs) {
        const ts = this.RPs(ss);
        if (ts) {
          const ss = this.nodeMetaMap.get(ts);
          ss && this.nodeMetaMap.set(Cs, ss)
        }
        this.idNodeMap.set(ss, Cs)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Vs() {
      return new ls
    }

    function Gs(ss) {
      let {
        element: Cs,
        maskInputOptions: ts,
        tagName: ks,
        type: os,
        value: Es,
        maskInputFn: Ps
      } = ss, Os = Es || "";
      const zs = os && as(os);
      return (ts[ks.toLowerCase()] || zs && ts[zs]) && (Os = Ps ? Ps(Os, Cs) : "*".repeat(Os.length)), Os
    }

    function as(ss) {
      return ss.toLowerCase()
    }
    const Fs = "__rrweb_original__";

    function Bs(ss) {
      const Cs = ss.type;
      return ss.hasAttribute("data-rr-is-password") ? "password" : Cs ? as(Cs) : null
    }

    function bs(ss, Cs) {
      let ts;
      try {
        ts = new URL(ss, Cs ?? window.location.href)
      } catch (os) {
        return null
      }
      const ks = ts.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == ks ? void 0 : ks[1]) ?? null
    }
    const cs = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Ks = /^(?:[a-z+]+:)?\/\//i,
      Rs = /^www\..*/i,
      Ls = /^(data:)([^,]*),(.*)/i;

    function gs(ss, Cs) {
      return (ss || "").replace(cs, ((ss, ts, ks, os, Es, Ps) => {
        const Os = ks || Es || Ps,
          zs = ts || os || "";
        if (!Os) return ss;
        if (Ks.test(Os) || Rs.test(Os)) return `url(${zs}${Os}${zs})`;
        if (Ls.test(Os)) return `url(${zs}${Os}${zs})`;
        if ("/" === Os[0]) return `url(${zs}${function(ss){let Cs="";return Cs=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Cs=Cs.split("?")[0],Cs}(Cs)+Os}${zs})`;
        const hs = Os.split("#")[0],
          ps = Os.substring(hs.length),
          xs = Cs.split("#")[0].split("/"),
          Ds = hs.split("/");
        xs.pop();
        for (const Cs of Ds) "." !== Cs && (".." === Cs ? xs.pop() : xs.push(Cs));
        return `url(${zs}${xs.join("/")}${ps}${zs})`
      }))
    }
    const Us = "(?:/\\*[^*]*\\*/)|[\\s;]",
      ys = new RegExp(`${Us}|\\b(0)px?`, "g"),
      Ws = new RegExp(Us, "g");

    function is(ss) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ss.replace(Ws, "") : ss.replace(ys, "$1")
    }

    function rs(ss, Cs) {
      return function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = Array.from(Cs.childNodes),
          os = [];
        let Es = 0;
        if (ks.length > 1 && ss && "string" === typeof ss) {
          let Cs = is(ss, ts);
          const Ps = Cs.length / ss.length;
          for (let Os = 1; Os < ks.length; Os++)
            if (ks[Os].textContent && "string" === typeof ks[Os].textContent) {
              const zs = is(ks[Os].textContent, ts),
                hs = 100;
              let ps = 3;
              for (; ps < zs.length && (zs[ps].match(/[a-zA-Z0-9]/) || -1 !== zs.indexOf(zs.substring(0, ps), 1)); ps++);
              for (; ps < zs.length; ps++) {
                let xs = zs.substring(0, ps),
                  Ds = Cs.split(xs),
                  qs = -1;
                if (2 === Ds.length) qs = Ds[0].length;
                else if (Ds.length > 2 && "" === Ds[0] && "" !== ks[Os - 1].textContent) qs = Cs.indexOf(xs, 1);
                else if (1 === Ds.length) {
                  if (xs = xs.substring(0, xs.length - 1), Ds = Cs.split(xs), Ds.length <= 1) return os.push(ss), os;
                  ps = hs + 1
                } else ps === zs.length - 1 && (qs = Cs.indexOf(xs));
                if (Ds.length >= 2 && ps > hs) {
                  const ss = ks[Os - 1].textContent;
                  if (ss && "string" === typeof ss) {
                    const ts = is(ss).length;
                    qs = Cs.indexOf(xs, ts)
                  } - 1 === qs && (qs = Ds[0].length)
                }
                if (-1 !== qs) {
                  let Os = Math.floor(qs / Ps);
                  for (; Os > 0 && Os < ss.length;) {
                    if (Es += 1, Es > 50 * ks.length) return os.push(ss), os;
                    const zs = is(ss.substring(0, Os), ts);
                    if (zs.length === qs) {
                      os.push(ss.substring(0, Os)), ss = ss.substring(Os), Cs = Cs.substring(qs);
                      break
                    }
                    zs.length < qs ? Os += Math.max(1, Math.floor((qs - zs.length) / Ps)) : Os -= Math.max(1, Math.floor((zs.length - qs) * Ps))
                  }
                  break
                }
              }
            }
        }
        return os.push(ss), os
      }(ss, Cs).join("/* rr_split */")
    }
    let Zs = 1;
    const Qs = new RegExp("[^a-z0-9-_:]");

    function Is() {
      return Zs++
    }
    let Ys, ds;
    const es = /^[^ \t\n\r\u000c]+/,
      Ns = /^[, \t\n\r\u000c]+/;
    const ms = new WeakMap;

    function sC(ss, Cs) {
      return Cs && "" !== Cs.trim() ? tC(ss, Cs) : Cs
    }

    function CC(ss) {
      return Boolean("svg" === ss.tagName || ss.ownerSVGElement)
    }

    function tC(ss, Cs) {
      let ts = ms.get(ss);
      if (ts || (ts = ss.createElement("a"), ms.set(ss, ts)), Cs) {
        if (Cs.startsWith("blob:") || Cs.startsWith("data:")) return Cs
      } else Cs = "";
      return ts.setAttribute("href", Cs), ts.href
    }

    function kC(ss, Cs, ts, ks) {
      return ks ? "src" === ts || "href" === ts && ("use" !== Cs || "#" !== ks[0]) || "xlink:href" === ts && "#" !== ks[0] || "background" === ts && ["table", "td", "th"].includes(Cs) ? sC(ss, ks) : "srcset" === ts ? function(ss, Cs) {
        if ("" === Cs.trim()) return Cs;
        let ts = 0;

        function ks(ss) {
          let ks;
          const os = ss.exec(Cs.substring(ts));
          return os ? (ks = os[0], ts += ks.length, ks) : ""
        }
        const os = [];
        for (; ks(Ns), !(ts >= Cs.length);) {
          let Es = ks(es);
          if ("," === Es.slice(-1)) Es = sC(ss, Es.substring(0, Es.length - 1)), os.push(Es);
          else {
            let ks = "";
            Es = sC(ss, Es);
            let Ps = !1;
            for (;;) {
              const ss = Cs.charAt(ts);
              if ("" === ss) {
                os.push((Es + ks).trim());
                break
              }
              if (Ps) ")" === ss && (Ps = !1);
              else {
                if ("," === ss) {
                  ts += 1, os.push((Es + ks).trim());
                  break
                }
                "(" === ss && (Ps = !0)
              }
              ks += ss, ts += 1
            }
          }
        }
        return os.join(", ")
      }(ss, ks) : "style" === ts ? gs(ks, tC(ss)) : "object" === Cs && "data" === ts ? sC(ss, ks) : ks : ks
    }

    function oC(ss, Cs, ts) {
      return ["video", "audio"].includes(ss) && "autoplay" === as(Cs)
    }

    function EC(ss, Cs, ts) {
      if (!ss) return !1;
      if (ss.nodeType !== ss.ELEMENT_NODE) return !!ts && EC(Xs.parentNode(ss), Cs, ts);
      for (let ks = ss.classList.length; ks--;) {
        const ts = ss.classList[ks];
        if (Cs.test(ts)) return !0
      }
      return !!ts && EC(Xs.parentNode(ss), Cs, ts)
    }

    function PC(ss, Cs, ts, ks) {
      let os;
      if (As(ss)) {
        if (os = ss, !Xs.childNodes(os).length) return !1
      } else {
        if (null === Xs.parentElement(ss)) return !1;
        os = Xs.parentElement(ss)
      }
      try {
        if ("string" === typeof Cs) {
          if (ks) {
            if (os.closest(`.${Cs}`)) return !0
          } else if (os.classList.contains(Cs)) return !0
        } else if (EC(os, Cs, ks)) return !0;
        if (ts)
          if (ks) {
            if (os.closest(ts)) return !0
          } else if (os.matches(ts)) return !0
      } catch (Es) {}
      return !1
    }

    function OC(ss, Cs) {
      const {
        doc: ts,
        mirror: ks,
        blockClass: os,
        blockSelector: Es,
        needsMask: Ps,
        inlineStylesheet: Os,
        maskInputOptions: hs = {},
        maskTextFn: ps,
        maskInputFn: xs,
        dataURLOptions: Ds = {},
        inlineImages: qs,
        recordCanvas: fs,
        keepIframeSrcFn: Hs,
        newlyAddedElement: Ts = !1,
        cssCaptured: Ms = !1
      } = Cs, ws = function(ss, Cs) {
        if (!Cs.hasNode(ss)) return;
        const ts = Cs.getId(ss);
        return 1 === ts ? void 0 : ts
      }(ts, ks);
      switch (ss.nodeType) {
        case ss.DOCUMENT_NODE:
          return "CSS1Compat" !== ss.compatMode ? {
            type: zs.Document,
            childNodes: [],
            compatMode: ss.compatMode
          } : {
            type: zs.Document,
            childNodes: []
          };
        case ss.DOCUMENT_TYPE_NODE:
          return {
            type: zs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: ws
          };
        case ss.ELEMENT_NODE:
          return function(ss, Cs) {
            const {
              doc: ts,
              blockClass: ks,
              blockSelector: os,
              inlineStylesheet: Es,
              maskInputOptions: Ps = {},
              maskInputFn: Os,
              dataURLOptions: hs = {},
              inlineImages: ps,
              recordCanvas: xs,
              keepIframeSrcFn: Ds,
              newlyAddedElement: qs = !1,
              rootId: fs
            } = Cs, Hs = function(ss, Cs, ts) {
              try {
                if ("string" === typeof Cs) {
                  if (ss.classList.contains(Cs)) return !0
                } else
                  for (let ts = ss.classList.length; ts--;) {
                    const ks = ss.classList[ts];
                    if (Cs.test(ks)) return !0
                  }
                if (ts) return ss.matches(ts)
              } catch (ks) {}
              return !1
            }(ss, ks, os), Ts = function(ss) {
              if (ss instanceof HTMLFormElement) return "form";
              const Cs = as(ss.tagName);
              return Qs.test(Cs) ? "div" : Cs
            }(ss);
            let Ms = {};
            const ws = ss.attributes.length;
            for (let zs = 0; zs < ws; zs++) {
              const Cs = ss.attributes[zs];
              oC(Ts, Cs.name, Cs.value) || (Ms[Cs.name] = kC(ts, Ts, as(Cs.name), Cs.value))
            }
            if ("link" === Ts && Es) {
              const Cs = Array.from(ts.styleSheets).find((Cs => Cs.href === ss.href));
              let ks = null;
              Cs && (ks = ns(Cs)), ks && (delete Ms.rel, delete Ms.href, Ms._cssText = ks)
            }
            if ("style" === Ts && ss.sheet) {
              let Cs = ns(ss.sheet);
              Cs && (ss.childNodes.length > 1 && (Cs = rs(Cs, ss)), Ms._cssText = Cs)
            }
            if (["input", "textarea", "select"].includes(Ts)) {
              const Cs = ss.value,
                ts = ss.checked;
              "radio" !== Ms.type && "checkbox" !== Ms.type && "submit" !== Ms.type && "button" !== Ms.type && Cs ? Ms.value = Gs({
                element: ss,
                type: Bs(ss),
                tagName: Ts,
                value: Cs,
                maskInputOptions: Ps,
                maskInputFn: Os
              }) : ts && (Ms.checked = ts)
            }
            "option" === Ts && (ss.selected && !Ps.select ? Ms.selected = !0 : delete Ms.selected);
            "dialog" === Ts && ss.open && (Ms.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Ts && xs)
              if ("2d" === ss.__context)(function(ss) {
                const Cs = ss.getContext("2d");
                if (!Cs) return !0;
                for (let ts = 0; ts < ss.width; ts += 50)
                  for (let ks = 0; ks < ss.height; ks += 50) {
                    const os = Cs.getImageData,
                      Es = Fs in os ? os[Fs] : os;
                    if (new Uint32Array(Es.call(Cs, ts, ks, Math.min(50, ss.width - ts), Math.min(50, ss.height - ks)).data.buffer).some((ss => 0 !== ss))) return !1
                  }
                return !0
              })(ss) || (Ms.rr_dataURL = ss.toDataURL(hs.type, hs.quality));
              else if (!("__context" in ss)) {
              const Cs = ss.toDataURL(hs.type, hs.quality),
                ks = ts.createElement("canvas");
              ks.width = ss.width, ks.height = ss.height;
              Cs !== ks.toDataURL(hs.type, hs.quality) && (Ms.rr_dataURL = Cs)
            }
            if ("img" === Ts && ps) {
              Ys || (Ys = ts.createElement("canvas"), ds = Ys.getContext("2d"));
              const Cs = ss,
                ks = Cs.currentSrc || Cs.getAttribute("src") || "<unknown-src>",
                os = Cs.crossOrigin,
                Es = () => {
                  Cs.removeEventListener("load", Es);
                  try {
                    Ys.width = Cs.naturalWidth, Ys.height = Cs.naturalHeight, ds.drawImage(Cs, 0, 0), Ms.rr_dataURL = Ys.toDataURL(hs.type, hs.quality)
                  } catch (ss) {
                    if ("anonymous" !== Cs.crossOrigin) return Cs.crossOrigin = "anonymous", void(Cs.complete && 0 !== Cs.naturalWidth ? Es() : Cs.addEventListener("load", Es));
                    console.warn(`Cannot inline img src=${ks}! Error: ${ss}`)
                  }
                  "anonymous" === Cs.crossOrigin && (os ? Ms.crossOrigin = os : Cs.removeAttribute("crossorigin"))
                };
              Cs.complete && 0 !== Cs.naturalWidth ? Es() : Cs.addEventListener("load", Es)
            }
            if (["audio", "video"].includes(Ts)) {
              const Cs = Ms;
              Cs.rr_mediaState = ss.paused ? "paused" : "played", Cs.rr_mediaCurrentTime = ss.currentTime, Cs.rr_mediaPlaybackRate = ss.playbackRate, Cs.rr_mediaMuted = ss.muted, Cs.rr_mediaLoop = ss.loop, Cs.rr_mediaVolume = ss.volume
            }
            qs || (ss.scrollLeft && (Ms.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (Ms.rr_scrollTop = ss.scrollTop));
            if (Hs) {
              const {
                width: Cs,
                height: ts
              } = ss.getBoundingClientRect();
              Ms = {
                class: Ms.class,
                rr_width: `${Cs}px`,
                rr_height: `${ts}px`
              }
            }
            "iframe" !== Ts || Ds(Ms.src) || (ss.contentDocument || (Ms.rr_src = Ms.src), delete Ms.src);
            let Xs;
            try {
              customElements.get(Ts) && (Xs = !0)
            } catch (As) {}
            return {
              type: zs.Element,
              tagName: Ts,
              attributes: Ms,
              childNodes: [],
              isSVG: CC(ss) || void 0,
              needBlock: Hs,
              rootId: fs,
              isCustom: Xs
            }
          }(ss, {
            doc: ts,
            blockClass: os,
            blockSelector: Es,
            inlineStylesheet: Os,
            maskInputOptions: hs,
            maskInputFn: xs,
            dataURLOptions: Ds,
            inlineImages: qs,
            recordCanvas: fs,
            keepIframeSrcFn: Hs,
            newlyAddedElement: Ts,
            rootId: ws
          });
        case ss.TEXT_NODE:
          return function(ss, Cs) {
            const {
              needsMask: ts,
              maskTextFn: ks,
              rootId: os,
              cssCaptured: Es
            } = Cs, Ps = Xs.parentNode(ss), Os = Ps && Ps.tagName;
            let hs = "";
            const ps = "STYLE" === Os || void 0,
              xs = "SCRIPT" === Os || void 0;
            xs ? hs = "SCRIPT_PLACEHOLDER" : Es || (hs = Xs.textContent(ss), ps && hs && (hs = gs(hs, tC(Cs.doc))));
            !ps && !xs && hs && ts && (hs = ks ? ks(hs, Xs.parentElement(ss)) : hs.replace(/[\S]/g, "*"));
            return {
              type: zs.Text,
              textContent: hs || "",
              rootId: os
            }
          }(ss, {
            doc: ts,
            needsMask: Ps,
            maskTextFn: ps,
            rootId: ws,
            cssCaptured: Ms
          });
        case ss.CDATA_SECTION_NODE:
          return {
            type: zs.CDATA, textContent: "", rootId: ws
          };
        case ss.COMMENT_NODE:
          return {
            type: zs.Comment, textContent: Xs.textContent(ss) || "", rootId: ws
          };
        default:
          return !1
      }
    }

    function zC(ss) {
      return void 0 === ss || null === ss ? "" : ss.toLowerCase()
    }

    function hC(ss) {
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

    function pC(ss, Cs) {
      const {
        doc: ts,
        mirror: ks,
        blockClass: os,
        blockSelector: Es,
        maskTextClass: Ps,
        maskTextSelector: Os,
        skipChild: hs = !1,
        inlineStylesheet: ps = !0,
        maskInputOptions: xs = {},
        maskTextFn: Ds,
        maskInputFn: qs,
        slimDOMOptions: fs,
        dataURLOptions: Hs = {},
        inlineImages: Ts = !1,
        recordCanvas: Ms = !1,
        onSerialize: ws,
        onIframeLoad: ns,
        iframeLoadTimeout: vs = 5e3,
        onStylesheetLoad: ls,
        stylesheetLoadTimeout: Vs = 5e3,
        keepIframeSrcFn: Gs = () => !1,
        newlyAddedElement: as = !1,
        cssCaptured: Fs = !1
      } = Cs;
      let {
        needsMask: Bs
      } = Cs, {
        preserveWhiteSpace: cs = !0
      } = Cs;
      if (!Bs) {
        Bs = PC(ss, Ps, Os, void 0 === Bs)
      }
      const Ks = OC(ss, {
        doc: ts,
        mirror: ks,
        blockClass: os,
        blockSelector: Es,
        needsMask: Bs,
        inlineStylesheet: ps,
        maskInputOptions: xs,
        maskTextFn: Ds,
        maskInputFn: qs,
        dataURLOptions: Hs,
        inlineImages: Ts,
        recordCanvas: Ms,
        keepIframeSrcFn: Gs,
        newlyAddedElement: as,
        cssCaptured: Fs
      });
      if (!Ks) return console.warn(ss, "not serialized"), null;
      let Rs;
      Rs = ks.hasNode(ss) ? ks.getId(ss) : function(ss, Cs) {
        if (Cs.comment && ss.type === zs.Comment) return !0;
        if (ss.type === zs.Element) {
          if (Cs.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === bs(ss.attributes.href))) return !0;
          if (Cs.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (zC(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === zC(ss.attributes.name) || "icon" === zC(ss.attributes.rel) || "apple-touch-icon" === zC(ss.attributes.rel) || "shortcut icon" === zC(ss.attributes.rel)))) return !0;
          if ("meta" === ss.tagName) {
            if (Cs.headMetaDescKeywords && zC(ss.attributes.name).match(/^description|keywords$/)) return !0;
            if (Cs.headMetaSocial && (zC(ss.attributes.property).match(/^(og|twitter|fb):/) || zC(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === zC(ss.attributes.name))) return !0;
            if (Cs.headMetaRobots && ("robots" === zC(ss.attributes.name) || "googlebot" === zC(ss.attributes.name) || "bingbot" === zC(ss.attributes.name))) return !0;
            if (Cs.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
            if (Cs.headMetaAuthorship && ("author" === zC(ss.attributes.name) || "generator" === zC(ss.attributes.name) || "framework" === zC(ss.attributes.name) || "publisher" === zC(ss.attributes.name) || "progid" === zC(ss.attributes.name) || zC(ss.attributes.property).match(/^article:/) || zC(ss.attributes.property).match(/^product:/))) return !0;
            if (Cs.headMetaVerification && ("google-site-verification" === zC(ss.attributes.name) || "yandex-verification" === zC(ss.attributes.name) || "csrf-token" === zC(ss.attributes.name) || "p:domain_verify" === zC(ss.attributes.name) || "verify-v1" === zC(ss.attributes.name) || "verification" === zC(ss.attributes.name) || "shopify-checkout-api-token" === zC(ss.attributes.name))) return !0
          }
        }
        return !1
      }(Ks, fs) || !cs && Ks.type === zs.Text && !Ks.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Is();
      const Ls = Object.assign(Ks, {
        id: Rs
      });
      if (ks.add(ss, Ls), -2 === Rs) return null;
      ws && ws(ss);
      let gs = !hs;
      if (Ls.type === zs.Element) {
        gs = gs && !Ls.needBlock, delete Ls.needBlock;
        const Cs = Xs.shadowRoot(ss);
        Cs && us(Cs) && (Ls.isShadowHost = !0)
      }
      if ((Ls.type === zs.Document || Ls.type === zs.Element) && gs) {
        fs.headWhitespace && Ls.type === zs.Element && "head" === Ls.tagName && (cs = !1);
        const Cs = {
          doc: ts,
          mirror: ks,
          blockClass: os,
          blockSelector: Es,
          needsMask: Bs,
          maskTextClass: Ps,
          maskTextSelector: Os,
          skipChild: hs,
          inlineStylesheet: ps,
          maskInputOptions: xs,
          maskTextFn: Ds,
          maskInputFn: qs,
          slimDOMOptions: fs,
          dataURLOptions: Hs,
          inlineImages: Ts,
          recordCanvas: Ms,
          preserveWhiteSpace: cs,
          onSerialize: ws,
          onIframeLoad: ns,
          iframeLoadTimeout: vs,
          onStylesheetLoad: ls,
          stylesheetLoadTimeout: Vs,
          keepIframeSrcFn: Gs,
          cssCaptured: !1
        };
        if (Ls.type === zs.Element && "textarea" === Ls.tagName && void 0 !== Ls.attributes.value);
        else {
          Ls.type === zs.Element && void 0 !== Ls.attributes._cssText && "string" === typeof Ls.attributes._cssText && (Cs.cssCaptured = !0);
          for (const ts of Array.from(Xs.childNodes(ss))) {
            const ss = pC(ts, Cs);
            ss && Ls.childNodes.push(ss)
          }
        }
        let Ss = null;
        if (As(ss) && (Ss = Xs.shadowRoot(ss)))
          for (const ss of Array.from(Xs.childNodes(Ss))) {
            const ts = pC(ss, Cs);
            ts && (us(Ss) && (ts.isShadow = !0), Ls.childNodes.push(ts))
          }
      }
      const Us = Xs.parentNode(ss);
      return Us && Ss(Us) && us(Us) && (Ls.isShadow = !0), Ls.type === zs.Element && "iframe" === Ls.tagName && function(ss, Cs, ts) {
        const ks = ss.contentWindow;
        if (!ks) return;
        let os, Es = !1;
        try {
          os = ks.document.readyState
        } catch (Os) {
          return
        }
        if ("complete" !== os) {
          const ks = setTimeout((() => {
            Es || (Cs(), Es = !0)
          }), ts);
          return void ss.addEventListener("load", (() => {
            clearTimeout(ks), Es = !0, Cs()
          }))
        }
        const Ps = "about:blank";
        if (ks.location.href !== Ps || ss.src === Ps || "" === ss.src) return setTimeout(Cs, 0), ss.addEventListener("load", Cs);
        ss.addEventListener("load", Cs)
      }(ss, (() => {
        const Cs = ss.contentDocument;
        if (Cs && ns) {
          const ts = pC(Cs, {
            doc: Cs,
            mirror: ks,
            blockClass: os,
            blockSelector: Es,
            needsMask: Bs,
            maskTextClass: Ps,
            maskTextSelector: Os,
            skipChild: !1,
            inlineStylesheet: ps,
            maskInputOptions: xs,
            maskTextFn: Ds,
            maskInputFn: qs,
            slimDOMOptions: fs,
            dataURLOptions: Hs,
            inlineImages: Ts,
            recordCanvas: Ms,
            preserveWhiteSpace: cs,
            onSerialize: ws,
            onIframeLoad: ns,
            iframeLoadTimeout: vs,
            onStylesheetLoad: ls,
            stylesheetLoadTimeout: Vs,
            keepIframeSrcFn: Gs
          });
          ts && ns(ss, ts)
        }
      }), vs), Ls.type === zs.Element && "link" === Ls.tagName && "string" === typeof Ls.attributes.rel && ("stylesheet" === Ls.attributes.rel || "preload" === Ls.attributes.rel && "string" === typeof Ls.attributes.href && "css" === bs(Ls.attributes.href)) && function(ss, Cs, ts) {
        let ks, os = !1;
        try {
          ks = ss.sheet
        } catch (Ps) {
          return
        }
        if (ks) return;
        const Es = setTimeout((() => {
          os || (Cs(), os = !0)
        }), ts);
        ss.addEventListener("load", (() => {
          clearTimeout(Es), os = !0, Cs()
        }))
      }(ss, (() => {
        if (ls) {
          const Cs = pC(ss, {
            doc: ts,
            mirror: ks,
            blockClass: os,
            blockSelector: Es,
            needsMask: Bs,
            maskTextClass: Ps,
            maskTextSelector: Os,
            skipChild: !1,
            inlineStylesheet: ps,
            maskInputOptions: xs,
            maskTextFn: Ds,
            maskInputFn: qs,
            slimDOMOptions: fs,
            dataURLOptions: Hs,
            inlineImages: Ts,
            recordCanvas: Ms,
            preserveWhiteSpace: cs,
            onSerialize: ws,
            onIframeLoad: ns,
            iframeLoadTimeout: vs,
            onStylesheetLoad: ls,
            stylesheetLoadTimeout: Vs,
            keepIframeSrcFn: Gs
          });
          Cs && ls(ss, Cs)
        }
      }), Vs), Ls
    }
    const xC = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      DC = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ss) {
            ss.params.match(xC) && (ss.params = ss.params.replace(xC, "$1-$2"))
          }
        })
      },
      qC = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ss = [];
          return {
            Rule: function(Cs) {
              -1 === ss.indexOf(Cs) && (ss.push(Cs), Cs.selectors.forEach((function(ss) {
                ss.includes(":hover") && (Cs.selector += ",\n" + ss.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function fC(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function HC(ss) {
      if (ss.__esModule) return ss;
      var Cs = ss.default;
      if ("function" == typeof Cs) {
        var ts = function ss() {
          return this instanceof ss ? Reflect.construct(Cs, arguments, this.constructor) : Cs.apply(this, arguments)
        };
        ts.prototype = Cs.prototype
      } else ts = {};
      return Object.defineProperty(ts, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(Cs) {
        var ks = Object.getOwnPropertyDescriptor(ss, Cs);
        Object.defineProperty(ts, Cs, ks.get ? ks : {
          enumerable: !0,
          get: function() {
            return ss[Cs]
          }
        })
      })), ts
    }
    var TC, MC = {
      exports: {}
    };

    function wC() {
      if (TC) return MC.exports;
      TC = 1;
      var ss = String,
        Cs = function() {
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
      return MC.exports = Cs(), MC.exports.createColors = Cs, MC.exports
    }
    const XC = HC(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var AC, SC;

    function uC() {
      if (SC) return AC;
      SC = 1;
      let ss = wC(),
        Cs = XC;
      class ts extends Error {
        constructor(ss, Cs, ks, os, Es, Ps) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Es && (this.file = Es), os && (this.source = os), Ps && (this.plugin = Ps), "undefined" !== typeof Cs && "undefined" !== typeof ks && ("number" === typeof Cs ? (this.line = Cs, this.column = ks) : (this.line = Cs.line, this.column = Cs.column, this.endLine = ks.line, this.endColumn = ks.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, ts)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(ts) {
          if (!this.source) return "";
          let ks = this.source;
          null == ts && (ts = ss.isColorSupported), Cs && ts && (ks = Cs(ks));
          let os, Es, Ps = ks.split(/\r?\n/),
            Os = Math.max(this.line - 3, 0),
            zs = Math.min(this.line + 2, Ps.length),
            hs = String(zs).length;
          if (ts) {
            let {
              bold: Cs,
              gray: ts,
              red: ks
            } = ss.createColors(!0);
            os = ss => Cs(ks(ss)), Es = ss => ts(ss)
          } else os = Es = ss => ss;
          return Ps.slice(Os, zs).map(((ss, Cs) => {
            let ts = Os + 1 + Cs,
              ks = " " + (" " + ts).slice(-hs) + " | ";
            if (ts === this.line) {
              let Cs = Es(ks.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return os(">") + Es(ks) + ss + "\n " + Cs + os("^")
            }
            return " " + Es(ks) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return AC = ts, ts.default = ts, AC
    }
    var nC, vC, lC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st, Ct, tt, kt, ot, Et, Pt, Ot, zt, ht, pt, xt, Dt, qt, ft, Ht, Tt, Mt, wt, Xt, At, St, ut, nt, vt = {};

    function lt() {
      return nC || (nC = 1, vt.isClean = Symbol("isClean"), vt.my = Symbol("my")), vt
    }

    function Vt() {
      if (lC) return vC;
      lC = 1;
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
      class Cs {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, Cs) {
          let ts = "@" + ss.name,
            ks = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? ts += ss.raws.afterName : ks && (ts += " "), ss.nodes) this.block(ss, ts + ks);
          else {
            let os = (ss.raws.between || "") + (Cs ? ";" : "");
            this.builder(ts + ks + os, ss)
          }
        }
        beforeAfter(ss, Cs) {
          let ts;
          ts = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Cs ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let ks = ss.parent,
            os = 0;
          for (; ks && "root" !== ks.type;) os += 1, ks = ks.parent;
          if (ts.includes("\n")) {
            let Cs = this.raw(ss, null, "indent");
            if (Cs.length)
              for (let ss = 0; ss < os; ss++) ts += Cs
          }
          return ts
        }
        block(ss, Cs) {
          let ts, ks = this.raw(ss, "between", "beforeOpen");
          this.builder(Cs + ks + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), ts = this.raw(ss, "after")) : ts = this.raw(ss, "after", "emptyBody"), ts && this.builder(ts), this.builder("}", ss, "end")
        }
        body(ss) {
          let Cs = ss.nodes.length - 1;
          for (; Cs > 0 && "comment" === ss.nodes[Cs].type;) Cs -= 1;
          let ts = this.raw(ss, "semicolon");
          for (let ks = 0; ks < ss.nodes.length; ks++) {
            let os = ss.nodes[ks],
              Es = this.raw(os, "before");
            Es && this.builder(Es), this.stringify(os, Cs !== ks || ts)
          }
        }
        comment(ss) {
          let Cs = this.raw(ss, "left", "commentLeft"),
            ts = this.raw(ss, "right", "commentRight");
          this.builder("/*" + Cs + ss.text + ts + "*/", ss)
        }
        decl(ss, Cs) {
          let ts = this.raw(ss, "between", "colon"),
            ks = ss.prop + ts + this.rawValue(ss, "value");
          ss.important && (ks += ss.raws.important || " !important"), Cs && (ks += ";"), this.builder(ks, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(Cs, ts, ks) {
          let os;
          if (ks || (ks = ts), ts && (os = Cs.raws[ts], "undefined" !== typeof os)) return os;
          let Es = Cs.parent;
          if ("before" === ks) {
            if (!Es || "root" === Es.type && Es.first === Cs) return "";
            if (Es && "document" === Es.type) return ""
          }
          if (!Es) return ss[ks];
          let Ps = Cs.root();
          if (Ps.rawCache || (Ps.rawCache = {}), "undefined" !== typeof Ps.rawCache[ks]) return Ps.rawCache[ks];
          if ("before" === ks || "after" === ks) return this.beforeAfter(Cs, ks);
          {
            let ss = "raw" + ((Os = ks)[0].toUpperCase() + Os.slice(1));
            this[ss] ? os = this[ss](Ps, Cs) : Ps.walk((ss => {
              if (os = ss.raws[ts], "undefined" !== typeof os) return !1
            }))
          }
          var Os;
          return "undefined" === typeof os && (os = ss[ks]), Ps.rawCache[ks] = os, os
        }
        rawBeforeClose(ss) {
          let Cs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Cs = ss.raws.after, Cs.includes("\n") && (Cs = Cs.replace(/[^\n]+$/, "")), !1
          })), Cs && (Cs = Cs.replace(/\S/g, "")), Cs
        }
        rawBeforeComment(ss, Cs) {
          let ts;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return ts = ss.raws.before, ts.includes("\n") && (ts = ts.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ts ? ts = this.raw(Cs, null, "beforeDecl") : ts && (ts = ts.replace(/\S/g, "")), ts
        }
        rawBeforeDecl(ss, Cs) {
          let ts;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return ts = ss.raws.before, ts.includes("\n") && (ts = ts.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ts ? ts = this.raw(Cs, null, "beforeRule") : ts && (ts = ts.replace(/\S/g, "")), ts
        }
        rawBeforeOpen(ss) {
          let Cs;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (Cs = ss.raws.between, "undefined" !== typeof Cs)) return !1
          })), Cs
        }
        rawBeforeRule(ss) {
          let Cs;
          return ss.walk((ts => {
            if (ts.nodes && (ts.parent !== ss || ss.first !== ts) && "undefined" !== typeof ts.raws.before) return Cs = ts.raws.before, Cs.includes("\n") && (Cs = Cs.replace(/[^\n]+$/, "")), !1
          })), Cs && (Cs = Cs.replace(/\S/g, "")), Cs
        }
        rawColon(ss) {
          let Cs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return Cs = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), Cs
        }
        rawEmptyBody(ss) {
          let Cs;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (Cs = ss.raws.after, "undefined" !== typeof Cs)) return !1
          })), Cs
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let Cs;
          return ss.walk((ts => {
            let ks = ts.parent;
            if (ks && ks !== ss && ks.parent && ks.parent === ss && "undefined" !== typeof ts.raws.before) {
              let ss = ts.raws.before.split("\n");
              return Cs = ss[ss.length - 1], Cs = Cs.replace(/\S/g, ""), !1
            }
          })), Cs
        }
        rawSemicolon(ss) {
          let Cs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Cs = ss.raws.semicolon, "undefined" !== typeof Cs)) return !1
          })), Cs
        }
        rawValue(ss, Cs) {
          let ts = ss[Cs],
            ks = ss.raws[Cs];
          return ks && ks.value === ts ? ks.raw : ts
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, Cs) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, Cs)
        }
      }
      return vC = Cs, Cs.default = Cs, vC
    }

    function Gt() {
      if (GC) return VC;
      GC = 1;
      let ss = Vt();

      function Cs(Cs, ts) {
        new ss(ts).stringify(Cs)
      }
      return VC = Cs, Cs.default = Cs, VC
    }

    function Ft() {
      if (FC) return aC;
      FC = 1;
      let {
        isClean: ss,
        my: Cs
      } = lt(), ts = uC(), ks = Vt(), os = Gt();

      function Es(ss, Cs) {
        let ts = new ss.constructor;
        for (let ks in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, ks)) continue;
          if ("proxyCache" === ks) continue;
          let os = ss[ks],
            Ps = typeof os;
          "parent" === ks && "object" === Ps ? Cs && (ts[ks] = Cs) : "source" === ks ? ts[ks] = os : Array.isArray(os) ? ts[ks] = os.map((ss => Es(ss, ts))) : ("object" === Ps && null !== os && (os = Es(os)), ts[ks] = os)
        }
        return ts
      }
      class Ps {
        constructor() {
          let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[Cs] = !0;
          for (let ss in ts)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let Cs of ts[ss]) "function" === typeof Cs.clone ? this.append(Cs.clone()) : this.append(Cs)
            } else this[ss] = ts[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let Cs = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Cs.input.from}:${Cs.start.line}:${Cs.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Cs in ss) this[Cs] = ss[Cs];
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
            Cs = Es(this);
          for (let ts in ss) Cs[ts] = ss[ts];
          return Cs
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Cs = this.clone(ss);
          return this.parent.insertAfter(this, Cs), Cs
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Cs = this.clone(ss);
          return this.parent.insertBefore(this, Cs), Cs
        }
        error(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: ts,
              start: ks
            } = this.rangeBy(Cs);
            return this.source.input.error(ss, {
              column: ks.column,
              line: ks.line
            }, {
              column: ts.column,
              line: ts.line
            }, Cs)
          }
          return new ts(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, Cs) => "proxyOf" === Cs ? ss : "root" === Cs ? () => ss.root().toProxy() : ss[Cs],
            set: (ss, Cs, ts) => (ss[Cs] === ts || (ss[Cs] = ts, "prop" !== Cs && "value" !== Cs && "name" !== Cs && "params" !== Cs && "important" !== Cs && "text" !== Cs || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let Cs = this;
            for (; Cs = Cs.parent;) Cs[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, Cs) {
          let ts = this.source.start;
          if (ss.index) ts = this.positionInside(ss.index, Cs);
          else if (ss.word) {
            let ks = (Cs = this.toString()).indexOf(ss.word); - 1 !== ks && (ts = this.positionInside(ks, Cs))
          }
          return ts
        }
        positionInside(ss, Cs) {
          let ts = Cs || this.toString(),
            ks = this.source.start.column,
            os = this.source.start.line;
          for (let Es = 0; Es < ss; Es++) "\n" === ts[Es] ? (ks = 1, os += 1) : ks += 1;
          return {
            column: ks,
            line: os
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let Cs = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            ts = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Cs.column + 1,
              line: Cs.line
            };
          if (ss.word) {
            let ks = this.toString(),
              os = ks.indexOf(ss.word); - 1 !== os && (Cs = this.positionInside(os, ks), ts = this.positionInside(os + ss.word.length, ks))
          } else ss.start ? Cs = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (Cs = this.positionInside(ss.index)), ss.end ? ts = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? ts = this.positionInside(ss.endIndex) : ss.index && (ts = this.positionInside(ss.index + 1));
          return (ts.line < Cs.line || ts.line === Cs.line && ts.column <= Cs.column) && (ts = {
            column: Cs.column + 1,
            line: Cs.line
          }), {
            end: ts,
            start: Cs
          }
        }
        raw(ss, Cs) {
          return (new ks).raw(this, ss, Cs)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let ks = this,
              os = !1;
            for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
            for (let ss of Cs) ss === this ? os = !0 : os ? (this.parent.insertAfter(ks, ss), ks = ss) : this.parent.insertBefore(ks, ss);
            os || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, Cs) {
          let ts = {},
            ks = null == Cs;
          Cs = Cs || new Map;
          let os = 0;
          for (let Es in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Es)) continue;
            if ("parent" === Es || "proxyCache" === Es) continue;
            let ss = this[Es];
            if (Array.isArray(ss)) ts[Es] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Cs) : ss));
            else if ("object" === typeof ss && ss.toJSON) ts[Es] = ss.toJSON(null, Cs);
            else if ("source" === Es) {
              let ks = Cs.get(ss.input);
              null == ks && (ks = os, Cs.set(ss.input, os), os++), ts[Es] = {
                end: ss.end,
                inputId: ks,
                start: ss.start
              }
            } else ts[Es] = ss
          }
          return ks && (ts.inputs = [...Cs.keys()].map((ss => ss.toJSON()))), ts
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : os;
          ss.stringify && (ss = ss.stringify);
          let Cs = "";
          return ss(this, (ss => {
            Cs += ss
          })), Cs
        }
        warn(ss, Cs, ts) {
          let ks = {
            node: this
          };
          for (let os in ts) ks[os] = ts[os];
          return ss.warn(Cs, ks)
        }
        get proxyOf() {
          return this
        }
      }
      return aC = Ps, Ps.default = Ps, aC
    }

    function Bt() {
      if (bC) return BC;
      bC = 1;
      let ss = Ft();
      class Cs extends ss {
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
      return BC = Cs, Cs.default = Cs, BC
    }

    function bt() {
      if (KC) return cC;
      KC = 1;
      return cC = {
        nanoid: function() {
          let ss = "",
            Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Cs--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let ts = "",
              ks = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cs;
            for (; ks--;) ts += ss[Math.random() * ss.length | 0];
            return ts
          }
        }
      }, cC
    }

    function ct() {
      if (LC) return RC;
      LC = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Cs
      } = XC, {
        existsSync: ts,
        readFileSync: ks
      } = XC, {
        dirname: os,
        join: Es
      } = XC;
      class Ps {
        constructor(ss, Cs) {
          if (!1 === Cs.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let ts = Cs.map ? Cs.map.prev : void 0,
            ks = this.loadMap(Cs.from, ts);
          !this.mapFile && Cs.from && (this.mapFile = Cs.from), this.mapFile && (this.root = os(this.mapFile)), ks && (this.text = ks)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return Cs = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Cs, "base64").toString() : window.atob(Cs);
          var Cs;
          let ts = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + ts)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let Cs = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Cs) return;
          let ts = ss.lastIndexOf(Cs.pop()),
            ks = ss.indexOf("*/", ts);
          ts > -1 && ks > -1 && (this.annotation = this.getAnnotationURL(ss.substring(ts, ks)))
        }
        loadFile(ss) {
          if (this.root = os(ss), ts(ss)) return this.mapFile = ss, ks(ss, "utf-8").toString().trim()
        }
        loadMap(ts, ks) {
          if (!1 === ks) return !1;
          if (ks) {
            if ("string" === typeof ks) return ks;
            if ("function" !== typeof ks) {
              if (ks instanceof ss) return Cs.fromSourceMap(ks).toString();
              if (ks instanceof Cs) return ks.toString();
              if (this.isMap(ks)) return JSON.stringify(ks);
              throw new Error("Unsupported previous source map format: " + ks.toString())
            } {
              let ss = ks(ts);
              if (ss) {
                let Cs = this.loadFile(ss);
                if (!Cs) throw new Error("Unable to load previous source map: " + ss.toString());
                return Cs
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return ts && (ss = Es(os(ts), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, Cs) {
          return !!ss && ss.substr(0, Cs.length) === Cs
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return RC = Ps, Ps.default = Ps, RC
    }

    function Kt() {
      if (UC) return gC;
      UC = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Cs
      } = XC, {
        fileURLToPath: ts,
        pathToFileURL: ks
      } = XC, {
        isAbsolute: os,
        resolve: Es
      } = XC, {
        nanoid: Ps
      } = bt(), Os = XC, zs = uC(), hs = ct(), ps = Symbol("fromOffsetCache"), xs = Boolean(ss && Cs), Ds = Boolean(Es && os);
      class qs {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Cs.from && (!Ds || /^\w+:\/\//.test(Cs.from) || os(Cs.from) ? this.file = Cs.from : this.file = Es(Cs.from)), Ds && xs) {
            let ss = new hs(this.css, Cs);
            if (ss.text) {
              this.map = ss;
              let Cs = ss.consumer().file;
              !this.file && Cs && (this.file = this.mapResolve(Cs))
            }
          }
          this.file || (this.id = "<input css " + Ps(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, Cs, ts) {
          let os, Es, Ps, Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Cs && "object" === typeof Cs) {
            let ss = Cs,
              ks = ts;
            if ("number" === typeof ss.offset) {
              let ks = this.fromOffset(ss.offset);
              Cs = ks.line, ts = ks.col
            } else Cs = ss.line, ts = ss.column;
            if ("number" === typeof ks.offset) {
              let ss = this.fromOffset(ks.offset);
              Es = ss.line, Ps = ss.col
            } else Es = ks.line, Ps = ks.column
          } else if (!ts) {
            let ss = this.fromOffset(Cs);
            Cs = ss.line, ts = ss.col
          }
          let hs = this.origin(Cs, ts, Es, Ps);
          return os = hs ? new zs(ss, void 0 === hs.endLine ? hs.line : {
            column: hs.column,
            line: hs.line
          }, void 0 === hs.endLine ? hs.column : {
            column: hs.endColumn,
            line: hs.endLine
          }, hs.source, hs.file, Os.plugin) : new zs(ss, void 0 === Es ? Cs : {
            column: ts,
            line: Cs
          }, void 0 === Es ? ts : {
            column: Ps,
            line: Es
          }, this.css, this.file, Os.plugin), os.input = {
            column: ts,
            endColumn: Ps,
            endLine: Es,
            line: Cs,
            source: this.css
          }, this.file && (ks && (os.input.url = ks(this.file).toString()), os.input.file = this.file), os
        }
        fromOffset(ss) {
          let Cs, ts;
          if (this[ps]) ts = this[ps];
          else {
            let ss = this.css.split("\n");
            ts = new Array(ss.length);
            let Cs = 0;
            for (let ks = 0, os = ss.length; ks < os; ks++) ts[ks] = Cs, Cs += ss[ks].length + 1;
            this[ps] = ts
          }
          Cs = ts[ts.length - 1];
          let ks = 0;
          if (ss >= Cs) ks = ts.length - 1;
          else {
            let Cs, os = ts.length - 2;
            for (; ks < os;)
              if (Cs = ks + (os - ks >> 1), ss < ts[Cs]) os = Cs - 1;
              else {
                if (!(ss >= ts[Cs + 1])) {
                  ks = Cs;
                  break
                }
                ks = Cs + 1
              }
          }
          return {
            col: ss - ts[ks] + 1,
            line: ks + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Es(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, Cs, Es, Ps) {
          if (!this.map) return !1;
          let Os, zs, hs = this.map.consumer(),
            ps = hs.originalPositionFor({
              column: Cs,
              line: ss
            });
          if (!ps.source) return !1;
          "number" === typeof Es && (Os = hs.originalPositionFor({
            column: Ps,
            line: Es
          })), zs = os(ps.source) ? ks(ps.source) : new URL(ps.source, this.map.consumer().sourceRoot || ks(this.map.mapFile));
          let xs = {
            column: ps.column,
            endColumn: Os && Os.column,
            endLine: Os && Os.line,
            line: ps.line,
            url: zs.toString()
          };
          if ("file:" === zs.protocol) {
            if (!ts) throw new Error("file: protocol is not available in this PostCSS build");
            xs.file = ts(zs)
          }
          let Ds = hs.sourceContentFor(ps.source);
          return Ds && (xs.source = Ds), xs
        }
        toJSON() {
          let ss = {};
          for (let Cs of ["hasBOM", "css", "file", "id"]) null != this[Cs] && (ss[Cs] = this[Cs]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return gC = qs, qs.default = qs, Os && Os.registerInput && Os.registerInput(qs), gC
    }

    function Rt() {
      if (WC) return yC;
      WC = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Cs
      } = XC, {
        dirname: ts,
        relative: ks,
        resolve: os,
        sep: Es
      } = XC, {
        pathToFileURL: Ps
      } = XC, Os = Kt(), zs = Boolean(ss && Cs), hs = Boolean(ts && os && ks && Es);
      return yC = class {
        constructor(ss, Cs, ts, ks) {
          this.stringify = ss, this.mapOpts = ts.map || {}, this.root = Cs, this.opts = ts, this.css = ks, this.originalCSS = ks, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Cs = "\n";
          this.css.includes("\r\n") && (Cs = "\r\n"), this.css += Cs + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let Cs of this.previous()) {
            let ks, os = this.toUrl(this.path(Cs.file)),
              Es = Cs.root || ts(Cs.file);
            !1 === this.mapOpts.sourcesContent ? (ks = new ss(Cs.text), ks.sourcesContent && (ks.sourcesContent = null)) : ks = Cs.consumer(), this.map.applySourceMap(ks, os, this.toUrl(this.path(Es)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let Cs = this.root.nodes.length - 1; Cs >= 0; Cs--) ss = this.root.nodes[Cs], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Cs)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), hs && zs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (Cs => {
              ss += Cs
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = Cs.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Cs({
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
          this.css = "", this.map = new Cs({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, ts, ks = 1,
            os = 1,
            Es = "<no source>",
            Ps = {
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
          this.stringify(this.root, ((Cs, Os, zs) => {
            if (this.css += Cs, Os && "end" !== zs && (Ps.generated.line = ks, Ps.generated.column = os - 1, Os.source && Os.source.start ? (Ps.source = this.sourcePath(Os), Ps.original.line = Os.source.start.line, Ps.original.column = Os.source.start.column - 1, this.map.addMapping(Ps)) : (Ps.source = Es, Ps.original.line = 1, Ps.original.column = 0, this.map.addMapping(Ps))), ss = Cs.match(/\n/g), ss ? (ks += ss.length, ts = Cs.lastIndexOf("\n"), os = Cs.length - ts) : os += Cs.length, Os && "start" !== zs) {
              let ss = Os.parent || {
                raws: {}
              };
              ("decl" === Os.type || "atrule" === Os.type && !Os.nodes) && Os === ss.last && !ss.raws.semicolon || (Os.source && Os.source.end ? (Ps.source = this.sourcePath(Os), Ps.original.line = Os.source.end.line, Ps.original.column = Os.source.end.column - 1, Ps.generated.line = ks, Ps.generated.column = os - 2, this.map.addMapping(Ps)) : (Ps.source = Es, Ps.original.line = 1, Ps.original.column = 0, Ps.generated.line = ks, Ps.generated.column = os - 1, this.map.addMapping(Ps)))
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
          let Cs = this.memoizedPaths.get(ss);
          if (Cs) return Cs;
          let Es = this.opts.to ? ts(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Es = ts(os(Es, this.mapOpts.annotation)));
          let Ps = ks(Es, ss);
          return this.memoizedPaths.set(ss, Ps), Ps
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let Cs = ss.source.input.map;
                this.previousMaps.includes(Cs) || this.previousMaps.push(Cs)
              }
            }));
            else {
              let ss = new Os(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((Cs => {
            if (Cs.source) {
              let ts = Cs.source.input.from;
              if (ts && !ss[ts]) {
                ss[ts] = !0;
                let ks = this.usesFileUrls ? this.toFileUrl(ts) : this.toUrl(this.path(ts));
                this.map.setSourceContent(ks, Cs.source.input.css)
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
          let Cs = this.memoizedFileURLs.get(ss);
          if (Cs) return Cs;
          if (Ps) {
            let Cs = Ps(ss).toString();
            return this.memoizedFileURLs.set(ss, Cs), Cs
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let Cs = this.memoizedURLs.get(ss);
          if (Cs) return Cs;
          "\\" === Es && (ss = ss.replace(/\\/g, "/"));
          let ts = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, ts), ts
        }
      }
    }

    function Lt() {
      if (rC) return iC;
      rC = 1;
      let ss = Ft();
      class Cs extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return iC = Cs, Cs.default = Cs, iC
    }

    function gt() {
      if (QC) return ZC;
      QC = 1;
      let ss, Cs, ts, ks, {
          isClean: os,
          my: Es
        } = lt(),
        Ps = Bt(),
        Os = Lt(),
        zs = Ft();

      function hs(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = hs(ss.nodes)), delete ss.source, ss)))
      }

      function ps(ss) {
        if (ss[os] = !1, ss.proxyOf.nodes)
          for (let Cs of ss.proxyOf.nodes) ps(Cs)
      }
      class xs extends zs {
        append() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          for (let ks of Cs) {
            let ss = this.normalize(ks, this.last);
            for (let Cs of ss) this.proxyOf.nodes.push(Cs)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let Cs of this.nodes) Cs.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let Cs, ts, ks = this.getIterator();
          for (; this.indexes[ks] < this.proxyOf.nodes.length && (Cs = this.indexes[ks], ts = ss(this.proxyOf.nodes[Cs], Cs), !1 !== ts);) this.indexes[ks] += 1;
          return delete this.indexes[ks], ts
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
            get: (ss, Cs) => "proxyOf" === Cs ? ss : ss[Cs] ? "each" === Cs || "string" === typeof Cs && Cs.startsWith("walk") ? function() {
              for (var ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
              return ss[Cs](...ks.map((ss => "function" === typeof ss ? (Cs, ts) => ss(Cs.toProxy(), ts) : ss)))
            } : "every" === Cs || "some" === Cs ? ts => ss[Cs]((function(ss) {
              for (var Cs = arguments.length, ks = new Array(Cs > 1 ? Cs - 1 : 0), os = 1; os < Cs; os++) ks[os - 1] = arguments[os];
              return ts(ss.toProxy(), ...ks)
            })) : "root" === Cs ? () => ss.root().toProxy() : "nodes" === Cs ? ss.nodes.map((ss => ss.toProxy())) : "first" === Cs || "last" === Cs ? ss[Cs].toProxy() : ss[Cs] : ss[Cs],
            set: (ss, Cs, ts) => (ss[Cs] === ts || (ss[Cs] = ts, "name" !== Cs && "params" !== Cs && "selector" !== Cs || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, Cs) {
          let ts, ks = this.index(ss),
            os = this.normalize(Cs, this.proxyOf.nodes[ks]).reverse();
          ks = this.index(ss);
          for (let Es of os) this.proxyOf.nodes.splice(ks + 1, 0, Es);
          for (let Es in this.indexes) ts = this.indexes[Es], ks < ts && (this.indexes[Es] = ts + os.length);
          return this.markDirty(), this
        }
        insertBefore(ss, Cs) {
          let ts, ks = this.index(ss),
            os = 0 === ks && "prepend",
            Es = this.normalize(Cs, this.proxyOf.nodes[ks], os).reverse();
          ks = this.index(ss);
          for (let Ps of Es) this.proxyOf.nodes.splice(ks, 0, Ps);
          for (let Ps in this.indexes) ts = this.indexes[Ps], ks <= ts && (this.indexes[Ps] = ts + Es.length);
          return this.markDirty(), this
        }
        normalize(ks, zs) {
          if ("string" === typeof ks) ks = hs(ss(ks).nodes);
          else if ("undefined" === typeof ks) ks = [];
          else if (Array.isArray(ks)) {
            ks = ks.slice(0);
            for (let ss of ks) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === ks.type && "document" !== this.type) {
            ks = ks.nodes.slice(0);
            for (let ss of ks) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (ks.type) ks = [ks];
          else if (ks.prop) {
            if ("undefined" === typeof ks.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof ks.value && (ks.value = String(ks.value)), ks = [new Ps(ks)]
          } else if (ks.selector) ks = [new Cs(ks)];
          else if (ks.name) ks = [new ts(ks)];
          else {
            if (!ks.text) throw new Error("Unknown node type in node creation");
            ks = [new Os(ks)]
          }
          return ks.map((ss => (ss[Es] || xs.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[os] && ps(ss), "undefined" === typeof ss.raws.before && zs && "undefined" !== typeof zs.raws.before && (ss.raws.before = zs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          Cs = Cs.reverse();
          for (let ks of Cs) {
            let ss = this.normalize(ks, this.first, "prepend").reverse();
            for (let Cs of ss) this.proxyOf.nodes.unshift(Cs);
            for (let Cs in this.indexes) this.indexes[Cs] = this.indexes[Cs] + ss.length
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
          let Cs;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let ts in this.indexes) Cs = this.indexes[ts], Cs >= ss && (this.indexes[ts] = Cs - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, Cs, ts) {
          return ts || (ts = Cs, Cs = {}), this.walkDecls((ks => {
            Cs.props && !Cs.props.includes(ks.prop) || Cs.fast && !ks.value.includes(Cs.fast) || (ks.value = ks.value.replace(ss, ts))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((Cs, ts) => {
            let ks;
            try {
              ks = ss(Cs, ts)
            } catch (os) {
              throw Cs.addToError(os)
            }
            return !1 !== ks && Cs.walk && (ks = Cs.walk(ss)), ks
          }))
        }
        walkAtRules(ss, Cs) {
          return Cs ? ss instanceof RegExp ? this.walk(((ts, ks) => {
            if ("atrule" === ts.type && ss.test(ts.name)) return Cs(ts, ks)
          })) : this.walk(((ts, ks) => {
            if ("atrule" === ts.type && ts.name === ss) return Cs(ts, ks)
          })) : (Cs = ss, this.walk(((ss, ts) => {
            if ("atrule" === ss.type) return Cs(ss, ts)
          })))
        }
        walkComments(ss) {
          return this.walk(((Cs, ts) => {
            if ("comment" === Cs.type) return ss(Cs, ts)
          }))
        }
        walkDecls(ss, Cs) {
          return Cs ? ss instanceof RegExp ? this.walk(((ts, ks) => {
            if ("decl" === ts.type && ss.test(ts.prop)) return Cs(ts, ks)
          })) : this.walk(((ts, ks) => {
            if ("decl" === ts.type && ts.prop === ss) return Cs(ts, ks)
          })) : (Cs = ss, this.walk(((ss, ts) => {
            if ("decl" === ss.type) return Cs(ss, ts)
          })))
        }
        walkRules(ss, Cs) {
          return Cs ? ss instanceof RegExp ? this.walk(((ts, ks) => {
            if ("rule" === ts.type && ss.test(ts.selector)) return Cs(ts, ks)
          })) : this.walk(((ts, ks) => {
            if ("rule" === ts.type && ts.selector === ss) return Cs(ts, ks)
          })) : (Cs = ss, this.walk(((ss, ts) => {
            if ("rule" === ss.type) return Cs(ss, ts)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xs.registerParse = Cs => {
        ss = Cs
      }, xs.registerRule = ss => {
        Cs = ss
      }, xs.registerAtRule = ss => {
        ts = ss
      }, xs.registerRoot = ss => {
        ks = ss
      }, ZC = xs, xs.default = xs, xs.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, ts.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, Cs.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Ps.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, Os.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, ks.prototype), ss[Es] = !0, ss.nodes && ss.nodes.forEach((ss => {
          xs.rebuild(ss)
        }))
      }, ZC
    }

    function Ut() {
      if (IC) return JC;
      IC = 1;
      let ss, Cs, ts = gt();
      class ks extends ts {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Cs, this, ts).stringify()
        }
      }
      return ks.registerLazyResult = Cs => {
        ss = Cs
      }, ks.registerProcessor = ss => {
        Cs = ss
      }, JC = ks, ks.default = ks, JC
    }

    function yt() {
      if (dC) return YC;
      dC = 1;
      let ss = {};
      return YC = function(Cs) {
        ss[Cs] || (ss[Cs] = !0, "undefined" !== typeof console && console.warn && console.warn(Cs))
      }
    }

    function Wt() {
      if (NC) return eC;
      NC = 1;
      class ss {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, Cs.node && Cs.node.source) {
            let ss = Cs.node.rangeBy(Cs);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let ts in Cs) this[ts] = Cs[ts]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return eC = ss, ss.default = ss, eC
    }

    function it() {
      if (jC) return mC;
      jC = 1;
      let ss = Wt();
      class Cs {
        constructor(ss, Cs, ts) {
          this.processor = ss, this.messages = [], this.root = Cs, this.opts = ts, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          ts.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (ts.plugin = this.lastPlugin.postcssPlugin);
          let ks = new ss(Cs, ts);
          return this.messages.push(ks), ks
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return mC = Cs, Cs.default = Cs, mC
    }

    function rt() {
      if (kt) return tt;
      kt = 1;
      let ss = gt();
      class Cs extends ss {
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
      return tt = Cs, Cs.default = Cs, ss.registerAtRule(Cs), tt
    }

    function Zt() {
      if (Et) return ot;
      Et = 1;
      let ss, Cs, ts = gt();
      class ks extends ts {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, Cs, ts) {
          let ks = super.normalize(ss);
          if (Cs)
            if ("prepend" === ts) this.nodes.length > 1 ? Cs.raws.before = this.nodes[1].raws.before : delete Cs.raws.before;
            else if (this.first !== Cs)
            for (let os of ks) os.raws.before = Cs.raws.before;
          return ks
        }
        removeChild(ss, Cs) {
          let ts = this.index(ss);
          return !Cs && 0 === ts && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[ts].raws.before), super.removeChild(ss)
        }
        toResult() {
          let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Cs, this, ts).stringify()
        }
      }
      return ks.registerLazyResult = Cs => {
        ss = Cs
      }, ks.registerProcessor = ss => {
        Cs = ss
      }, ot = ks, ks.default = ks, ts.registerRoot(ks), ot
    }

    function Qt() {
      if (Ot) return Pt;
      Ot = 1;
      let ss = {
        comma: Cs => ss.split(Cs, [","], !0),
        space: Cs => ss.split(Cs, [" ", "\n", "\t"]),
        split(ss, Cs, ts) {
          let ks = [],
            os = "",
            Es = !1,
            Ps = 0,
            Os = !1,
            zs = "",
            hs = !1;
          for (let ps of ss) hs ? hs = !1 : "\\" === ps ? hs = !0 : Os ? ps === zs && (Os = !1) : '"' === ps || "'" === ps ? (Os = !0, zs = ps) : "(" === ps ? Ps += 1 : ")" === ps ? Ps > 0 && (Ps -= 1) : 0 === Ps && Cs.includes(ps) && (Es = !0), Es ? ("" !== os && ks.push(os.trim()), os = "", Es = !1) : os += ps;
          return (ts || "" !== os) && ks.push(os.trim()), ks
        }
      };
      return Pt = ss, ss.default = ss, Pt
    }

    function Jt() {
      if (ht) return zt;
      ht = 1;
      let ss = gt(),
        Cs = Qt();
      class ts extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Cs.comma(this.selector)
        }
        set selectors(ss) {
          let Cs = this.selector ? this.selector.match(/,\s*/) : null,
            ts = Cs ? Cs[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(ts)
        }
      }
      return zt = ts, ts.default = ts, ss.registerRule(ts), zt
    }

    function It() {
      if (xt) return pt;
      xt = 1;
      let ss = Bt(),
        Cs = function() {
          if (Ct) return st;
          Ct = 1;
          const ss = "'".charCodeAt(0),
            Cs = '"'.charCodeAt(0),
            ts = "\\".charCodeAt(0),
            ks = "/".charCodeAt(0),
            os = "\n".charCodeAt(0),
            Es = " ".charCodeAt(0),
            Ps = "\f".charCodeAt(0),
            Os = "\t".charCodeAt(0),
            zs = "\r".charCodeAt(0),
            hs = "[".charCodeAt(0),
            ps = "]".charCodeAt(0),
            xs = "(".charCodeAt(0),
            Ds = ")".charCodeAt(0),
            qs = "{".charCodeAt(0),
            fs = "}".charCodeAt(0),
            Hs = ";".charCodeAt(0),
            Ts = "*".charCodeAt(0),
            Ms = ":".charCodeAt(0),
            ws = "@".charCodeAt(0),
            Xs = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            As = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Ss = /.[\r\n"'(/\\]/,
            us = /[\da-f]/i;
          return st = function(ns) {
            let vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ls = ns.css.valueOf(),
              gs = Rs.ignoreErrors,
              Us = Ls.length,
              ys = 0,
              Ws = [],
              is = [];

            function rs(ss) {
              throw ns.error("Unclosed " + ss, ys)
            }
            return {
              back: function(ss) {
                is.push(ss)
              },
              endOfFile: function() {
                return 0 === is.length && ys >= Us
              },
              nextToken: function(ns) {
                if (is.length) return is.pop();
                if (ys >= Us) return;
                let Rs = !!ns && ns.ignoreUnclosed;
                switch (vs = Ls.charCodeAt(ys), vs) {
                  case os:
                  case Es:
                  case Os:
                  case zs:
                  case Ps:
                    ls = ys;
                    do {
                      ls += 1, vs = Ls.charCodeAt(ls)
                    } while (vs === Es || vs === os || vs === Os || vs === zs || vs === Ps);
                    Ks = ["space", Ls.slice(ys, ls)], ys = ls - 1;
                    break;
                  case hs:
                  case ps:
                  case qs:
                  case fs:
                  case Ms:
                  case Hs:
                  case Ds: {
                    let ss = String.fromCharCode(vs);
                    Ks = [ss, ss, ys];
                    break
                  }
                  case xs:
                    if (bs = Ws.length ? Ws.pop()[1] : "", cs = Ls.charCodeAt(ys + 1), "url" === bs && cs !== ss && cs !== Cs && cs !== Es && cs !== os && cs !== Os && cs !== Ps && cs !== zs) {
                      ls = ys;
                      do {
                        if (Fs = !1, ls = Ls.indexOf(")", ls + 1), -1 === ls) {
                          if (gs || Rs) {
                            ls = ys;
                            break
                          }
                          rs("bracket")
                        }
                        for (Bs = ls; Ls.charCodeAt(Bs - 1) === ts;) Bs -= 1, Fs = !Fs
                      } while (Fs);
                      Ks = ["brackets", Ls.slice(ys, ls + 1), ys, ls], ys = ls
                    } else ls = Ls.indexOf(")", ys + 1), Gs = Ls.slice(ys, ls + 1), -1 === ls || Ss.test(Gs) ? Ks = ["(", "(", ys] : (Ks = ["brackets", Gs, ys, ls], ys = ls);
                    break;
                  case ss:
                  case Cs:
                    Vs = vs === ss ? "'" : '"', ls = ys;
                    do {
                      if (Fs = !1, ls = Ls.indexOf(Vs, ls + 1), -1 === ls) {
                        if (gs || Rs) {
                          ls = ys + 1;
                          break
                        }
                        rs("string")
                      }
                      for (Bs = ls; Ls.charCodeAt(Bs - 1) === ts;) Bs -= 1, Fs = !Fs
                    } while (Fs);
                    Ks = ["string", Ls.slice(ys, ls + 1), ys, ls], ys = ls;
                    break;
                  case ws:
                    Xs.lastIndex = ys + 1, Xs.test(Ls), ls = 0 === Xs.lastIndex ? Ls.length - 1 : Xs.lastIndex - 2, Ks = ["at-word", Ls.slice(ys, ls + 1), ys, ls], ys = ls;
                    break;
                  case ts:
                    for (ls = ys, as = !0; Ls.charCodeAt(ls + 1) === ts;) ls += 1, as = !as;
                    if (vs = Ls.charCodeAt(ls + 1), as && vs !== ks && vs !== Es && vs !== os && vs !== Os && vs !== zs && vs !== Ps && (ls += 1, us.test(Ls.charAt(ls)))) {
                      for (; us.test(Ls.charAt(ls + 1));) ls += 1;
                      Ls.charCodeAt(ls + 1) === Es && (ls += 1)
                    }
                    Ks = ["word", Ls.slice(ys, ls + 1), ys, ls], ys = ls;
                    break;
                  default:
                    vs === ks && Ls.charCodeAt(ys + 1) === Ts ? (ls = Ls.indexOf("*/", ys + 2) + 1, 0 === ls && (gs || Rs ? ls = Ls.length : rs("comment")), Ks = ["comment", Ls.slice(ys, ls + 1), ys, ls], ys = ls) : (As.lastIndex = ys + 1, As.test(Ls), ls = 0 === As.lastIndex ? Ls.length - 1 : As.lastIndex - 2, Ks = ["word", Ls.slice(ys, ls + 1), ys, ls], Ws.push(Ks), ys = ls)
                }
                return ys++, Ks
              },
              position: function() {
                return ys
              }
            }
          }, st
        }(),
        ts = Lt(),
        ks = rt(),
        os = Zt(),
        Es = Jt();
      const Ps = {
        empty: !0,
        space: !0
      };
      return pt = class {
        constructor(ss) {
          this.input = ss, this.root = new os, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let Cs, ts, os, Es = new ks;
          Es.name = ss[1].slice(1), "" === Es.name && this.unnamedAtrule(Es, ss), this.init(Es, ss[2]);
          let Ps = !1,
            Os = !1,
            zs = [],
            hs = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Cs = (ss = this.tokenizer.nextToken())[0], "(" === Cs || "[" === Cs ? hs.push("(" === Cs ? ")" : "]") : "{" === Cs && hs.length > 0 ? hs.push("}") : Cs === hs[hs.length - 1] && hs.pop(), 0 === hs.length) {
              if (";" === Cs) {
                Es.source.end = this.cV(ss[2]), Es.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Cs) {
                Os = !0;
                break
              }
              if ("}" === Cs) {
                if (zs.length > 0) {
                  for (os = zs.length - 1, ts = zs[os]; ts && "space" === ts[0];) ts = zs[--os];
                  ts && (Es.source.end = this.cV(ts[3] || ts[2]), Es.source.end.offset++)
                }
                this.end(ss);
                break
              }
              zs.push(ss)
            } else zs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Ps = !0;
              break
            }
          }
          Es.raws.between = this.spacesAndCommentsFromEnd(zs), zs.length ? (Es.raws.afterName = this.spacesAndCommentsFromStart(zs), this.raw(Es, "params", zs), Ps && (ss = zs[zs.length - 1], Es.source.end = this.cV(ss[3] || ss[2]), Es.source.end.offset++, this.spaces = Es.raws.between, Es.raws.between = "")) : (Es.raws.afterName = "", Es.params = ""), Os && (Es.nodes = [], this.current = Es)
        }
        checkMissedSemicolon(ss) {
          let Cs = this.colon(ss);
          if (!1 === Cs) return;
          let ts, ks = 0;
          for (let os = Cs - 1; os >= 0 && (ts = ss[os], "space" === ts[0] || (ks += 1, 2 !== ks)); os--);
          throw this.input.error("Missed semicolon", "word" === ts[0] ? ts[3] + 1 : ts[2])
        }
        colon(ss) {
          let Cs, ts, ks, os = 0;
          for (let [Es, Ps] of ss.entries()) {
            if (Cs = Ps, ts = Cs[0], "(" === ts && (os += 1), ")" === ts && (os -= 1), 0 === os && ":" === ts) {
              if (ks) {
                if ("word" === ks[0] && "progid" === ks[1]) continue;
                return Es
              }
              this.doubleColon(Cs)
            }
            ks = Cs
          }
          return !1
        }
        comment(ss) {
          let Cs = new ts;
          this.init(Cs, ss[2]), Cs.source.end = this.cV(ss[3] || ss[2]), Cs.source.end.offset++;
          let ks = ss[1].slice(2, -2);
          if (/^\s*$/.test(ks)) Cs.text = "", Cs.raws.left = ks, Cs.raws.right = "";
          else {
            let ss = ks.match(/^(\s*)([^]*\S)(\s*)$/);
            Cs.text = ss[2], Cs.raws.left = ss[1], Cs.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Cs(this.input)
        }
        decl(Cs, ts) {
          let ks = new ss;
          this.init(ks, Cs[0][2]);
          let os, Es = Cs[Cs.length - 1];
          for (";" === Es[0] && (this.semicolon = !0, Cs.pop()), ks.source.end = this.cV(Es[3] || Es[2] || function(ss) {
              for (let Cs = ss.length - 1; Cs >= 0; Cs--) {
                let ts = ss[Cs],
                  ks = ts[3] || ts[2];
                if (ks) return ks
              }
            }(Cs)), ks.source.end.offset++;
            "word" !== Cs[0][0];) 1 === Cs.length && this.unknownWord(Cs), ks.raws.before += Cs.shift()[1];
          for (ks.source.start = this.cV(Cs[0][2]), ks.prop = ""; Cs.length;) {
            let ss = Cs[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            ks.prop += Cs.shift()[1]
          }
          for (ks.raws.between = ""; Cs.length;) {
            if (os = Cs.shift(), ":" === os[0]) {
              ks.raws.between += os[1];
              break
            }
            "word" === os[0] && /\w/.test(os[1]) && this.unknownWord([os]), ks.raws.between += os[1]
          }
          "_" !== ks.prop[0] && "*" !== ks.prop[0] || (ks.raws.before += ks.prop[0], ks.prop = ks.prop.slice(1));
          let Ps, Os = [];
          for (; Cs.length && (Ps = Cs[0][0], "space" === Ps || "comment" === Ps);) Os.push(Cs.shift());
          this.precheckMissedSemicolon(Cs);
          for (let ss = Cs.length - 1; ss >= 0; ss--) {
            if (os = Cs[ss], "!important" === os[1].toLowerCase()) {
              ks.important = !0;
              let ts = this.stringFrom(Cs, ss);
              ts = this.spacesFromEnd(Cs) + ts, " !important" !== ts && (ks.raws.important = ts);
              break
            }
            if ("important" === os[1].toLowerCase()) {
              let ts = Cs.slice(0),
                os = "";
              for (let Cs = ss; Cs > 0; Cs--) {
                let ss = ts[Cs][0];
                if (0 === os.trim().indexOf("!") && "space" !== ss) break;
                os = ts.pop()[1] + os
              }
              0 === os.trim().indexOf("!") && (ks.important = !0, ks.raws.important = os, Cs = ts)
            }
            if ("space" !== os[0] && "comment" !== os[0]) break
          }
          Cs.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (ks.raws.between += Os.map((ss => ss[1])).join(""), Os = []), this.raw(ks, "value", Os.concat(Cs), ts), ks.value.includes(":") && !ts && this.checkMissedSemicolon(Cs)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let Cs = new Es;
          this.init(Cs, ss[2]), Cs.selector = "", Cs.raws.between = "", this.current = Cs
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.cV(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.cV(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        cV(ss) {
          let Cs = this.input.fromOffset(ss);
          return {
            column: Cs.col,
            line: Cs.line,
            offset: ss
          }
        }
        init(ss, Cs) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.cV(Cs)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let Cs = !1,
            ts = null,
            ks = !1,
            os = null,
            Es = [],
            Ps = ss[1].startsWith("--"),
            Os = [],
            zs = ss;
          for (; zs;) {
            if (ts = zs[0], Os.push(zs), "(" === ts || "[" === ts) os || (os = zs), Es.push("(" === ts ? ")" : "]");
            else if (Ps && ks && "{" === ts) os || (os = zs), Es.push("}");
            else if (0 === Es.length) {
              if (";" === ts) {
                if (ks) return void this.decl(Os, Ps);
                break
              }
              if ("{" === ts) return void this.rule(Os);
              if ("}" === ts) {
                this.tokenizer.back(Os.pop()), Cs = !0;
                break
              }
              ":" === ts && (ks = !0)
            } else ts === Es[Es.length - 1] && (Es.pop(), 0 === Es.length && (os = null));
            zs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Cs = !0), Es.length > 0 && this.unclosedBracket(os), Cs && ks) {
            if (!Ps)
              for (; Os.length && (zs = Os[Os.length - 1][0], "space" === zs || "comment" === zs);) this.tokenizer.back(Os.pop());
            this.decl(Os, Ps)
          } else this.unknownWord(Os)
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
        raw(ss, Cs, ts, ks) {
          let os, Es, Os, zs, hs = ts.length,
            ps = "",
            xs = !0;
          for (let Ds = 0; Ds < hs; Ds += 1) os = ts[Ds], Es = os[0], "space" !== Es || Ds !== hs - 1 || ks ? "comment" === Es ? (zs = ts[Ds - 1] ? ts[Ds - 1][0] : "empty", Os = ts[Ds + 1] ? ts[Ds + 1][0] : "empty", Ps[zs] || Ps[Os] || "," === ps.slice(-1) ? xs = !1 : ps += os[1]) : ps += os[1] : xs = !1;
          if (!xs) {
            let ks = ts.reduce(((ss, Cs) => ss + Cs[1]), "");
            ss.raws[Cs] = {
              raw: ks,
              value: ps
            }
          }
          ss[Cs] = ps
        }
        rule(ss) {
          ss.pop();
          let Cs = new Es;
          this.init(Cs, ss[0][2]), Cs.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(Cs, "selector", ss), this.current = Cs
        }
        spacesAndCommentsFromEnd(ss) {
          let Cs, ts = "";
          for (; ss.length && (Cs = ss[ss.length - 1][0], "space" === Cs || "comment" === Cs);) ts = ss.pop()[1] + ts;
          return ts
        }
        spacesAndCommentsFromStart(ss) {
          let Cs, ts = "";
          for (; ss.length && (Cs = ss[0][0], "space" === Cs || "comment" === Cs);) ts += ss.shift()[1];
          return ts
        }
        spacesFromEnd(ss) {
          let Cs, ts = "";
          for (; ss.length && (Cs = ss[ss.length - 1][0], "space" === Cs);) ts = ss.pop()[1] + ts;
          return ts
        }
        stringFrom(ss, Cs) {
          let ts = "";
          for (let ks = Cs; ks < ss.length; ks++) ts += ss[ks][1];
          return ss.splice(Cs, ss.length - Cs), ts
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
        unnamedAtrule(ss, Cs) {
          throw this.input.error("At-rule without name", {
            offset: Cs[2]
          }, {
            offset: Cs[2] + Cs[1].length
          })
        }
      }
    }

    function Yt() {
      if (qt) return Dt;
      qt = 1;
      let ss = gt(),
        Cs = It(),
        ts = Kt();

      function ks(ss, ks) {
        let os = new ts(ss, ks),
          Es = new Cs(os);
        try {
          Es.parse()
        } catch (Ps) {
          throw Ps
        }
        return Es.root
      }
      return Dt = ks, ks.default = ks, ss.registerParse(ks), Dt
    }

    function dt() {
      if (Ht) return ft;
      Ht = 1;
      let {
        isClean: ss,
        my: Cs
      } = lt(), ts = Rt(), ks = Gt(), os = gt(), Es = Ut(), Ps = (yt(), it()), Os = Yt(), zs = Zt();
      const hs = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        ps = {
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
        xs = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ds(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function qs(ss) {
        let Cs = !1,
          ts = hs[ss.type];
        return "decl" === ss.type ? Cs = ss.prop.toLowerCase() : "atrule" === ss.type && (Cs = ss.name.toLowerCase()), Cs && ss.append ? [ts, ts + "-" + Cs, 0, ts + "Exit", ts + "Exit-" + Cs] : Cs ? [ts, ts + "-" + Cs, ts + "Exit", ts + "Exit-" + Cs] : ss.append ? [ts, 0, ts + "Exit"] : [ts, ts + "Exit"]
      }

      function fs(ss) {
        let Cs;
        return Cs = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : qs(ss), {
          eventIndex: 0,
          events: Cs,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Hs(Cs) {
        return Cs[ss] = !1, Cs.nodes && Cs.nodes.forEach((ss => Hs(ss))), Cs
      }
      let Ts = {};
      class Ms {
        constructor(ss, ts, ks) {
          let Es;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof ts || null === ts || "root" !== ts.type && "document" !== ts.type)
            if (ts instanceof Ms || ts instanceof Ps) Es = Hs(ts.root), ts.map && ("undefined" === typeof ks.map && (ks.map = {}), ks.map.inline || (ks.map.inline = !1), ks.map.prev = ts.map);
            else {
              let ss = Os;
              ks.syntax && (ss = ks.syntax.parse), ks.parser && (ss = ks.parser), ss.parse && (ss = ss.parse);
              try {
                Es = ss(ts, ks)
              } catch (zs) {
                this.processed = !0, this.error = zs
              }
              Es && !Es[Cs] && os.rebuild(Es)
            }
          else Es = Hs(ts);
          this.result = new Ps(ss, Es, ks), this.helpers = {
            ...Ts,
            postcss: Ts,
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
        handleError(ss, Cs) {
          let ts = this.result.lastPlugin;
          try {
            Cs && Cs.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? ts.postcssVersion : (ss.plugin = ts.postcssPlugin, ss.setMessage())
          } catch (ks) {
            console && console.error && console.error(ks)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, Cs, ts) => {
            this.listeners[Cs] || (this.listeners[Cs] = []), this.listeners[Cs].push([ss, ts])
          };
          for (let Cs of this.plugins)
            if ("object" === typeof Cs)
              for (let ts in Cs) {
                if (!ps[ts] && /^[A-Z]/.test(ts)) throw new Error(`Unknown event ${ts} in ${Cs.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xs[ts])
                  if ("object" === typeof Cs[ts])
                    for (let ks in Cs[ts]) ss(Cs, "*" === ks ? ts : ts + "-" + ks.toLowerCase(), Cs[ts][ks]);
                  else "function" === typeof Cs[ts] && ss(Cs, ts, Cs[ts])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let ts = this.plugins[ss],
              ks = this.runOnRoot(ts);
            if (Ds(ks)) try {
              await ks
            } catch (Cs) {
              throw this.handleError(Cs)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Cs = this.result.root;
            for (; !Cs[ss];) {
              Cs[ss] = !0;
              let ks = [fs(Cs)];
              for (; ks.length > 0;) {
                let ss = this.visitTick(ks);
                if (Ds(ss)) try {
                  await ss
                } catch (ts) {
                  let ss = ks[ks.length - 1].node;
                  throw this.handleError(ts, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, ks] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === Cs.type) {
                    let ss = Cs.nodes.map((ss => ks(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await ks(Cs, this.helpers)
                } catch (ts) {
                  throw this.handleError(ts)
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
                let Cs = this.result.root.nodes.map((Cs => ss.Once(Cs, this.helpers)));
                return Ds(Cs[0]) ? Promise.all(Cs) : Cs
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (Cs) {
            throw this.handleError(Cs)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            Cs = ks;
          ss.syntax && (Cs = ss.syntax.stringify), ss.stringifier && (Cs = ss.stringifier), Cs.stringify && (Cs = Cs.stringify);
          let os = new ts(Cs, this.result.root, this.result.opts).generate();
          return this.result.css = os[0], this.result.map = os[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (Ds(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Cs = this.result.root;
            for (; !Cs[ss];) Cs[ss] = !0, this.walkSync(Cs);
            if (this.listeners.OnceExit)
              if ("document" === Cs.type)
                for (let ss of Cs.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, Cs)
          }
          return this.result
        }
        then(ss, Cs) {
          return this.async().then(ss, Cs)
        }
        toString() {
          return this.css
        }
        visitSync(ss, Cs) {
          for (let [ks, os] of ss) {
            let ss;
            this.result.lastPlugin = ks;
            try {
              ss = os(Cs, this.helpers)
            } catch (ts) {
              throw this.handleError(ts, Cs.proxyOf)
            }
            if ("root" !== Cs.type && "document" !== Cs.type && !Cs.parent) return !0;
            if (Ds(ss)) throw this.getAsyncError()
          }
        }
        visitTick(Cs) {
          let ts = Cs[Cs.length - 1],
            {
              node: ks,
              visitors: os
            } = ts;
          if ("root" !== ks.type && "document" !== ks.type && !ks.parent) return void Cs.pop();
          if (os.length > 0 && ts.visitorIndex < os.length) {
            let [ss, Cs] = os[ts.visitorIndex];
            ts.visitorIndex += 1, ts.visitorIndex === os.length && (ts.visitors = [], ts.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return Cs(ks.toProxy(), this.helpers)
            } catch (Ps) {
              throw this.handleError(Ps, ks)
            }
          }
          if (0 !== ts.iterator) {
            let os, Es = ts.iterator;
            for (; os = ks.nodes[ks.indexes[Es]];)
              if (ks.indexes[Es] += 1, !os[ss]) return os[ss] = !0, void Cs.push(fs(os));
            ts.iterator = 0, delete ks.indexes[Es]
          }
          let Es = ts.events;
          for (; ts.eventIndex < Es.length;) {
            let Cs = Es[ts.eventIndex];
            if (ts.eventIndex += 1, 0 === Cs) return void(ks.nodes && ks.nodes.length && (ks[ss] = !0, ts.iterator = ks.getIterator()));
            if (this.listeners[Cs]) return void(ts.visitors = this.listeners[Cs])
          }
          Cs.pop()
        }
        walkSync(Cs) {
          Cs[ss] = !0;
          let ts = qs(Cs);
          for (let ks of ts)
            if (0 === ks) Cs.nodes && Cs.each((Cs => {
              Cs[ss] || this.walkSync(Cs)
            }));
            else {
              let ss = this.listeners[ks];
              if (ss && this.visitSync(ss, Cs.toProxy())) return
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
      return Ms.registerPostcss = ss => {
        Ts = ss
      }, ft = Ms, Ms.default = Ms, zs.registerLazyResult(Ms), Es.registerLazyResult(Ms), ft
    }

    function et() {
      if (Xt) return wt;
      Xt = 1;
      let ss = function() {
          if (Mt) return Tt;
          Mt = 1;
          let ss = Rt(),
            Cs = Gt(),
            ts = (yt(), Yt());
          const ks = it();
          class os {
            constructor(ts, os, Es) {
              let Ps;
              os = os.toString(), this.stringified = !1, this._processor = ts, this._css = os, this._opts = Es, this._map = void 0;
              let Os = Cs;
              this.result = new ks(this._processor, Ps, this._opts), this.result.css = os;
              let zs = this;
              Object.defineProperty(this.result, "root", {
                get: () => zs.root
              });
              let hs = new ss(Os, Ps, this._opts, os);
              if (hs.isMap()) {
                let [ss, Cs] = hs.generate();
                ss && (this.result.css = ss), Cs && (this.result.map = Cs)
              } else hs.clearAnnotation(), this.result.css = hs.css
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
            then(ss, Cs) {
              return this.async().then(ss, Cs)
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
              let ss, Cs = ts;
              try {
                ss = Cs(this._css, this._opts)
              } catch (ks) {
                this.error = ks
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Tt = os, os.default = os, Tt
        }(),
        Cs = dt(),
        ts = Ut(),
        ks = Zt();
      class os {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let Cs = [];
          for (let ts of ss)
            if (!0 === ts.postcss ? ts = ts() : ts.postcss && (ts = ts.postcss), "object" === typeof ts && Array.isArray(ts.plugins)) Cs = Cs.concat(ts.plugins);
            else if ("object" === typeof ts && ts.postcssPlugin) Cs.push(ts);
          else if ("function" === typeof ts) Cs.push(ts);
          else {
            if ("object" !== typeof ts || !ts.parse && !ts.stringify) throw new Error(ts + " is not a PostCSS plugin")
          }
          return Cs
        }
        process(ts) {
          let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || ks.parser || ks.stringifier || ks.syntax ? new Cs(this, ts, ks) : new ss(this, ts, ks)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return wt = os, os.default = os, ks.registerProcessor(os), ts.registerProcessor(os), wt
    }
    const Nt = fC(function() {
      if (nt) return ut;
      nt = 1;
      let ss = uC(),
        Cs = Bt(),
        ts = dt(),
        ks = gt(),
        os = et(),
        Es = Gt(),
        Ps = function() {
          if (St) return At;
          St = 1;
          let ss = Bt(),
            Cs = ct(),
            ts = Lt(),
            ks = rt(),
            os = Kt(),
            Es = Zt(),
            Ps = Jt();

          function Os(zs, hs) {
            if (Array.isArray(zs)) return zs.map((ss => Os(ss)));
            let {
              inputs: ps,
              ...xs
            } = zs;
            if (ps) {
              hs = [];
              for (let ss of ps) {
                let ts = {
                  ...ss,
                  __proto__: os.prototype
                };
                ts.map && (ts.map = {
                  ...ts.map,
                  __proto__: Cs.prototype
                }), hs.push(ts)
              }
            }
            if (xs.nodes && (xs.nodes = zs.nodes.map((ss => Os(ss, hs)))), xs.source) {
              let {
                inputId: ss,
                ...Cs
              } = xs.source;
              xs.source = Cs, null != ss && (xs.source.input = hs[ss])
            }
            if ("root" === xs.type) return new Es(xs);
            if ("decl" === xs.type) return new ss(xs);
            if ("rule" === xs.type) return new Ps(xs);
            if ("comment" === xs.type) return new ts(xs);
            if ("atrule" === xs.type) return new ks(xs);
            throw new Error("Unknown node type: " + zs.type)
          }
          return At = Os, Os.default = Os, At
        }(),
        Os = Ut(),
        zs = Wt(),
        hs = Lt(),
        ps = rt(),
        xs = it(),
        Ds = Kt(),
        qs = Yt(),
        fs = Qt(),
        Hs = Jt(),
        Ts = Zt(),
        Ms = Ft();

      function ws() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return 1 === Cs.length && Array.isArray(Cs[0]) && (Cs = Cs[0]), new os(Cs)
      }
      return ws.plugin = function(ss, Cs) {
        let ts, ks = !1;

        function Es() {
          console && console.warn && !ks && (ks = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let ts = Cs(...arguments);
          return ts.postcssPlugin = ss, ts.postcssVersion = (new os).version, ts
        }
        return Object.defineProperty(Es, "postcss", {
          get: () => (ts || (ts = Es()), ts)
        }), Es.process = function(ss, Cs, ts) {
          return ws([Es(ts)]).process(ss, Cs)
        }, Es
      }, ws.stringify = Es, ws.parse = qs, ws.fromJSON = Ps, ws.list = fs, ws.comment = ss => new hs(ss), ws.atRule = ss => new ps(ss), ws.decl = ss => new Cs(ss), ws.rule = ss => new Hs(ss), ws.root = ss => new Ts(ss), ws.document = ss => new Os(ss), ws.CssSyntaxError = ss, ws.Declaration = Cs, ws.p_ = ks, ws.Processor = os, ws.Document = Os, ws.Comment = hs, ws.Warning = zs, ws.AtRule = ps, ws.Result = xs, ws.Input = Ds, ws.Rule = Hs, ws.Root = Ts, ws.Node = Ms, ts.registerPostcss(ws), ut = ws, ws.default = ws, ut
    }());
    Nt.stringify, Nt.fromJSON, Nt.plugin, Nt.parse, Nt.list, Nt.document, Nt.comment, Nt.atRule, Nt.rule, Nt.decl, Nt.root, Nt.CssSyntaxError, Nt.Declaration, Nt.p_, Nt.Processor, Nt.Document, Nt.Comment, Nt.Warning, Nt.AtRule, Nt.Result, Nt.Input, Nt.Rule, Nt.Root, Nt.Node;
    const mt = {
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

    function jt(ss, Cs) {
      const ts = null == Cs ? void 0 : Cs.stylesWithHoverClass.get(ss);
      if (ts) return ts;
      let ks = ss;
      try {
        ks = Nt([DC, qC]).process(ss).css
      } catch (os) {
        console.warn("Failed to adapt css for replay", os)
      }
      return null == Cs || Cs.stylesWithHoverClass.set(ss, ks), ks
    }

    function sk() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Ck = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      tk = new WeakSet;

    function kk(ss) {
      if (ss.UNSAFE_allowUnprotectedRebuild) return;
      const Cs = ss.doc.defaultView;
      if (Cs && (!tk.has(ss.doc) || ! function(ss) {
          if (!ss || "IFRAME" !== ss.tagName) return !1;
          if (!("sandbox" in ss)) return !1;
          const Cs = Array.from(ss.sandbox);
          return 1 === Cs.length && "allow-same-origin" === Cs[0]
        }(Cs.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ek(ss, Cs, ts, ks) {
      const {
        doc: os,
        hackCss: Es,
        cache: Ps
      } = ks;
      ss.childNodes.length ? function(ss, Cs, ts, ks) {
        const os = [];
        for (const ps of ss.childNodes) ps.type === zs.Text && os.push(ps);
        const Es = Cs.split("/* rr_split */");
        for (; Es.length > 1 && Es.length > os.length;) Es.splice(-2, 2, Es.slice(-2).join(""));
        let Ps = "";
        ts && (Ps = jt(Es.join(""), ks));
        let Os = 0,
          hs = -1;
        for (let zs = 0; zs < os.length && zs !== Es.length; zs++) {
          const ss = os[zs];
          let Cs = Es[zs];
          const ks = zs < Es.length - 1 ? Es[zs + 1] : null;
          if (ts && ks) {
            let ss = Os,
              ts = ks.length;
            ts = Math.min(ts, 30);
            let os = !1;
            for (; ts > 2; ts--) {
              const Cs = ks.substring(0, ts),
                Es = Ps.substring(Os).indexOf(Cs);
              if (os = -1 !== Es, os) {
                ss += Es;
                break
              }
            }
            os || (ss += Cs.length), Cs = Ps.substring(Os, ss), Os = ss
          } else ts && (Cs = Ps.substring(Os)); - 1 !== hs && (Cs = Cs.substring(hs)), ks && (-1 !== hs || Cs.endsWith("0p") && ks.startsWith("x")) && (hs = ks.indexOf("}"), -1 !== hs && (hs += 1, Cs += ks.substring(0, hs))), ss.textContent = Cs
        }
      }(ss, ts, Es, Ps) : (Es && (ts = jt(ts, Ps)), Cs.appendChild(os.createTextNode(ts)))
    }

    function Pk(ss, Cs) {
      var ts;
      const {
        doc: ks,
        hackCss: os,
        cache: Es
      } = Cs;
      switch (ss.type) {
        case zs.Document:
          return ks.implementation.createDocument(null, "", null);
        case zs.DocumentType:
          return ks.implementation.createDocumentType(ss.name || "html", ss.publicId, ss.systemId);
        case zs.Element: {
          const os = function(ss) {
            let Cs = mt[ss.tagName] ? mt[ss.tagName] : ss.tagName;
            return "link" === Cs && ss.attributes._cssText && (Cs = "style"), Cs
          }(ss);
          let Es;
          ss.isSVG ? Es = ks.createElementNS("http://www.w3.org/2000/svg", os) : (ss.isCustom && (null == (ts = ks.defaultView) ? void 0 : ts.customElements) && !ks.defaultView.customElements.get(ss.tagName) && ks.defaultView.customElements.define(ss.tagName, class extends ks.defaultView.HTMLElement {}), Es = ks.createElement(os));
          const Os = {};
          for (const ts in ss.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ss.attributes, ts)) continue;
            let zs = ss.attributes[ts];
            if (("option" !== os || "selected" !== ts || !1 !== zs) && null !== zs)
              if (!0 === zs && (zs = ""), ts.startsWith("rr_")) Os[ts] = zs;
              else {
                if ("string" !== typeof zs);
                else {
                  if ("style" === os && "_cssText" === ts) {
                    Ek(ss, Es, zs, Cs);
                    continue
                  }
                  if ("textarea" === os && "value" === ts) {
                    Es.appendChild(ks.createTextNode(zs)), ss.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ss.isSVG && "xlink:href" === ts) Es.setAttributeNS("http://www.w3.org/1999/xlink", ts, zs.toString());
                  else if ("onload" === ts || "onclick" === ts || "onmouse" === ts.substring(0, 7)) Es.setAttribute("_" + ts, zs.toString());
                  else {
                    if ("meta" === os && "Content-Security-Policy" === ss.attributes["http-equiv"] && "content" === ts) {
                      Es.setAttribute("csp-content", zs.toString());
                      continue
                    }
                    "link" === os && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === os && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === bs(ss.attributes.href) || ("img" === os && ss.attributes.srcset && ss.attributes.rr_dataURL ? Es.setAttribute("rrweb-original-srcset", ss.attributes.srcset) : Es.setAttribute(ts, zs.toString()))
                  }
                } catch (Ps) {}
              }
          }
          for (const Cs in Os) {
            const ts = Os[Cs];
            if ("canvas" === os && "rr_dataURL" === Cs) {
              const ss = ks.createElement("img");
              ss.onload = () => {
                const Cs = Es.getContext("2d");
                Cs && Cs.drawImage(ss, 0, 0, ss.width, ss.height)
              }, ss.src = ts.toString(), Es.RRNodeType && (Es.rr_dataURL = ts.toString())
            } else if ("img" === os && "rr_dataURL" === Cs) {
              const Cs = Es;
              Cs.currentSrc.startsWith("data:") || (Cs.setAttribute("rrweb-original-src", ss.attributes.src), Cs.src = ts.toString())
            }
            if ("rr_width" === Cs) Es.style.setProperty("width", ts.toString());
            else if ("rr_height" === Cs) Es.style.setProperty("height", ts.toString());
            else if ("rr_mediaCurrentTime" === Cs && "number" === typeof ts) Es.currentTime = ts;
            else if ("rr_mediaState" === Cs) switch (ts) {
              case "played":
                Es.play().catch((ss => console.warn("media playback error", ss)));
                break;
              case "paused":
                Es.pause()
            } else "rr_mediaPlaybackRate" === Cs && "number" === typeof ts ? Es.playbackRate = ts : "rr_mediaMuted" === Cs && "boolean" === typeof ts ? Es.muted = ts : "rr_mediaLoop" === Cs && "boolean" === typeof ts ? Es.loop = ts : "rr_mediaVolume" === Cs && "number" === typeof ts ? Es.volume = ts : "rr_open_mode" === Cs && Es.setAttribute("rr_open_mode", ts)
          }
          if (ss.isShadowHost)
            if (Es.shadowRoot)
              for (; Es.shadowRoot.firstChild;) Es.shadowRoot.removeChild(Es.shadowRoot.firstChild);
            else Es.attachShadow({
              mode: "open"
            });
          return "input" !== os && "textarea" !== os || Es.setAttribute("autocomplete", "off"), Es
        }
        case zs.Text:
          return ss.isStyle && os ? ks.createTextNode(jt(ss.textContent, Es)) : ks.createTextNode(ss.textContent);
        case zs.CDATA:
          return ks.createCDATASection(ss.textContent);
        case zs.Comment:
          return ks.createComment(ss.textContent);
        default:
          return null
      }
    }

    function Ok(ss, Cs) {
      const {
        doc: ts,
        mirror: ks,
        skipChild: os = !1,
        hackCss: Es = !0,
        afterAppend: Ps,
        cache: Os
      } = Cs;
      if (ks.has(ss.id)) {
        const Cs = ks.RPs(ss.id),
          ts = ks.getMeta(Cs);
        if (ps = ss, (hs = ts) && ps && hs.type === ps.type && (hs.type === zs.Document ? hs.compatMode === ps.compatMode : hs.type === zs.DocumentType ? hs.name === ps.name && hs.publicId === ps.publicId && hs.systemId === ps.systemId : hs.type === zs.Comment || hs.type === zs.Text || hs.type === zs.CDATA ? hs.textContent === ps.textContent : hs.type === zs.Element && hs.tagName === ps.tagName && JSON.stringify(hs.attributes) === JSON.stringify(ps.attributes) && hs.isSVG === ps.isSVG && hs.needBlock === ps.needBlock)) return ks.RPs(ss.id)
      }
      var hs, ps;
      let xs = Pk(ss, {
        doc: ts,
        hackCss: Es,
        cache: Os
      });
      if (!xs) return null;
      if (ss.rootId && ks.RPs(ss.rootId) !== ts && ks.replace(ss.rootId, ts), ss.type === zs.Document && (ts.close(), ts.open(), "BackCompat" === ss.compatMode && ss.childNodes && ss.childNodes[0].type !== zs.DocumentType && (ss.childNodes[0].type === zs.Element && "xmlns" in ss.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ss.childNodes[0].attributes.xmlns ? ts.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : ts.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), xs = ts), ks.add(xs, ss), (ss.type === zs.Document || ss.type === zs.Element) && !os)
        for (const Ds of ss.childNodes) {
          const Cs = Ok(Ds, {
            doc: ts,
            mirror: ks,
            skipChild: !1,
            hackCss: Es,
            afterAppend: Ps,
            cache: Os
          });
          if (Cs) {
            if (Ds.isShadow && As(xs) && xs.shadowRoot) xs.shadowRoot.appendChild(Cs);
            else if (ss.type === zs.Document && Ds.type == zs.Element) {
              const ss = Cs;
              let ts = null;
              ss.childNodes.forEach((ss => {
                "BODY" === ss.nodeName && (ts = ss)
              })), ts ? (ss.removeChild(ts), xs.appendChild(Cs), ss.appendChild(ts)) : xs.appendChild(Cs)
            } else xs.appendChild(Cs);
            Ps && Ps(Cs, Ds.id)
          } else console.warn("Failed to rebuild", Ds)
        }
      return xs
    }

    function zk(ss, Cs) {
      kk(Cs);
      const {
        doc: ts,
        onVisit: ks,
        hackCss: os = !0,
        afterAppend: Es,
        cache: Ps,
        mirror: Os = new ls
      } = Cs, hs = Ok(ss, {
        doc: ts,
        mirror: Os,
        skipChild: !1,
        hackCss: os,
        afterAppend: Es,
        cache: Ps
      });
      return function(ss, Cs) {
        for (const ks of ss.getIds()) ss.has(ks) && (ts = ss.RPs(ks), Cs(ts));
        var ts
      }(Os, (ss => {
        ks && ks(ss),
          function(ss, Cs) {
            const ts = Cs.getMeta(ss);
            if ((null == ts ? void 0 : ts.type) !== zs.Element) return;
            const ks = ss;
            for (const os in ts.attributes) {
              if (!Object.prototype.hasOwnProperty.call(ts.attributes, os) || !os.startsWith("rr_")) continue;
              const ss = ts.attributes[os];
              "rr_scrollLeft" === os && (ks.scrollLeft = ss), "rr_scrollTop" === os && (ks.scrollTop = ss)
            }
          }(ss, Os)
      })), hs
    }
    var hk = Object.defineProperty,
      pk = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? hk(ss, Cs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ts
      }) : ss[Cs] = ts)(ss, "symbol" !== typeof Cs ? Cs + "" : Cs, ts),
      xk = Object.defineProperty,
      Dk = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? xk(ss, Cs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ts
      }) : ss[Cs] = ts)(ss, "symbol" !== typeof Cs ? Cs + "" : Cs, ts);
    Date.now().toString();
    let qk = class {
      constructor() {
        Dk(this, "idNodeMap", new Map), Dk(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Cs;
        if (!ss) return -1;
        return (null == (Cs = this.getMeta(ss)) ? void 0 : Cs.id) ?? -1
      }
      RPs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Cs = this.getId(ss);
        this.idNodeMap.delete(Cs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Cs) {
        const ts = Cs.id;
        this.idNodeMap.set(ts, ss), this.nodeMetaMap.set(ss, Cs)
      }
      replace(ss, Cs) {
        const ts = this.RPs(ss);
        if (ts) {
          const ss = this.nodeMetaMap.get(ts);
          ss && this.nodeMetaMap.set(Cs, ss)
        }
        this.idNodeMap.set(ss, Cs)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function fk(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function Hk(ss) {
      if (ss.__esModule) return ss;
      var Cs = ss.default;
      if ("function" == typeof Cs) {
        var ts = function ss() {
          return this instanceof ss ? Reflect.construct(Cs, arguments, this.constructor) : Cs.apply(this, arguments)
        };
        ts.prototype = Cs.prototype
      } else ts = {};
      return Object.defineProperty(ts, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(Cs) {
        var ks = Object.getOwnPropertyDescriptor(ss, Cs);
        Object.defineProperty(ts, Cs, ks.get ? ks : {
          enumerable: !0,
          get: function() {
            return ss[Cs]
          }
        })
      })), ts
    }
    var Tk, Mk = {
      exports: {}
    };

    function wk() {
      if (Tk) return Mk.exports;
      Tk = 1;
      var ss = String,
        Cs = function() {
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
      return Mk.exports = Cs(), Mk.exports.createColors = Cs, Mk.exports
    }
    const Xk = Hk(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Ak, Sk;

    function uk() {
      if (Sk) return Ak;
      Sk = 1;
      let ss = wk(),
        Cs = Xk;
      class ts extends Error {
        constructor(ss, Cs, ks, os, Es, Ps) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Es && (this.file = Es), os && (this.source = os), Ps && (this.plugin = Ps), "undefined" !== typeof Cs && "undefined" !== typeof ks && ("number" === typeof Cs ? (this.line = Cs, this.column = ks) : (this.line = Cs.line, this.column = Cs.column, this.endLine = ks.line, this.endColumn = ks.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, ts)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(ts) {
          if (!this.source) return "";
          let ks = this.source;
          null == ts && (ts = ss.isColorSupported), Cs && ts && (ks = Cs(ks));
          let os, Es, Ps = ks.split(/\r?\n/),
            Os = Math.max(this.line - 3, 0),
            zs = Math.min(this.line + 2, Ps.length),
            hs = String(zs).length;
          if (ts) {
            let {
              bold: Cs,
              gray: ts,
              red: ks
            } = ss.createColors(!0);
            os = ss => Cs(ks(ss)), Es = ss => ts(ss)
          } else os = Es = ss => ss;
          return Ps.slice(Os, zs).map(((ss, Cs) => {
            let ts = Os + 1 + Cs,
              ks = " " + (" " + ts).slice(-hs) + " | ";
            if (ts === this.line) {
              let Cs = Es(ks.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return os(">") + Es(ks) + ss + "\n " + Cs + os("^")
            }
            return " " + Es(ks) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return Ak = ts, ts.default = ts, Ak
    }
    var nk, vk, lk, Vk, Gk, ak, Fk, Bk, bk, ck, Kk, Rk, Lk, gk, Uk, yk, Wk, ik, rk, Zk, Qk, Jk, Ik, Yk, dk, ek, Nk, mk, jk, so, Co, to, ko, oo, Eo, Po, Oo, zo, ho, po, xo, Do, qo, fo, Ho, To, Mo, wo, Xo, Ao, So, uo, no, vo = {};

    function Vo() {
      return nk || (nk = 1, vo.isClean = Symbol("isClean"), vo.my = Symbol("my")), vo
    }

    function Go() {
      if (lk) return vk;
      lk = 1;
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
      class Cs {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, Cs) {
          let ts = "@" + ss.name,
            ks = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? ts += ss.raws.afterName : ks && (ts += " "), ss.nodes) this.block(ss, ts + ks);
          else {
            let os = (ss.raws.between || "") + (Cs ? ";" : "");
            this.builder(ts + ks + os, ss)
          }
        }
        beforeAfter(ss, Cs) {
          let ts;
          ts = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === Cs ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let ks = ss.parent,
            os = 0;
          for (; ks && "root" !== ks.type;) os += 1, ks = ks.parent;
          if (ts.includes("\n")) {
            let Cs = this.raw(ss, null, "indent");
            if (Cs.length)
              for (let ss = 0; ss < os; ss++) ts += Cs
          }
          return ts
        }
        block(ss, Cs) {
          let ts, ks = this.raw(ss, "between", "beforeOpen");
          this.builder(Cs + ks + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), ts = this.raw(ss, "after")) : ts = this.raw(ss, "after", "emptyBody"), ts && this.builder(ts), this.builder("}", ss, "end")
        }
        body(ss) {
          let Cs = ss.nodes.length - 1;
          for (; Cs > 0 && "comment" === ss.nodes[Cs].type;) Cs -= 1;
          let ts = this.raw(ss, "semicolon");
          for (let ks = 0; ks < ss.nodes.length; ks++) {
            let os = ss.nodes[ks],
              Es = this.raw(os, "before");
            Es && this.builder(Es), this.stringify(os, Cs !== ks || ts)
          }
        }
        comment(ss) {
          let Cs = this.raw(ss, "left", "commentLeft"),
            ts = this.raw(ss, "right", "commentRight");
          this.builder("/*" + Cs + ss.text + ts + "*/", ss)
        }
        decl(ss, Cs) {
          let ts = this.raw(ss, "between", "colon"),
            ks = ss.prop + ts + this.rawValue(ss, "value");
          ss.important && (ks += ss.raws.important || " !important"), Cs && (ks += ";"), this.builder(ks, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(Cs, ts, ks) {
          let os;
          if (ks || (ks = ts), ts && (os = Cs.raws[ts], "undefined" !== typeof os)) return os;
          let Es = Cs.parent;
          if ("before" === ks) {
            if (!Es || "root" === Es.type && Es.first === Cs) return "";
            if (Es && "document" === Es.type) return ""
          }
          if (!Es) return ss[ks];
          let Ps = Cs.root();
          if (Ps.rawCache || (Ps.rawCache = {}), "undefined" !== typeof Ps.rawCache[ks]) return Ps.rawCache[ks];
          if ("before" === ks || "after" === ks) return this.beforeAfter(Cs, ks);
          {
            let ss = "raw" + ((Os = ks)[0].toUpperCase() + Os.slice(1));
            this[ss] ? os = this[ss](Ps, Cs) : Ps.walk((ss => {
              if (os = ss.raws[ts], "undefined" !== typeof os) return !1
            }))
          }
          var Os;
          return "undefined" === typeof os && (os = ss[ks]), Ps.rawCache[ks] = os, os
        }
        rawBeforeClose(ss) {
          let Cs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return Cs = ss.raws.after, Cs.includes("\n") && (Cs = Cs.replace(/[^\n]+$/, "")), !1
          })), Cs && (Cs = Cs.replace(/\S/g, "")), Cs
        }
        rawBeforeComment(ss, Cs) {
          let ts;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return ts = ss.raws.before, ts.includes("\n") && (ts = ts.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ts ? ts = this.raw(Cs, null, "beforeDecl") : ts && (ts = ts.replace(/\S/g, "")), ts
        }
        rawBeforeDecl(ss, Cs) {
          let ts;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return ts = ss.raws.before, ts.includes("\n") && (ts = ts.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ts ? ts = this.raw(Cs, null, "beforeRule") : ts && (ts = ts.replace(/\S/g, "")), ts
        }
        rawBeforeOpen(ss) {
          let Cs;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (Cs = ss.raws.between, "undefined" !== typeof Cs)) return !1
          })), Cs
        }
        rawBeforeRule(ss) {
          let Cs;
          return ss.walk((ts => {
            if (ts.nodes && (ts.parent !== ss || ss.first !== ts) && "undefined" !== typeof ts.raws.before) return Cs = ts.raws.before, Cs.includes("\n") && (Cs = Cs.replace(/[^\n]+$/, "")), !1
          })), Cs && (Cs = Cs.replace(/\S/g, "")), Cs
        }
        rawColon(ss) {
          let Cs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return Cs = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), Cs
        }
        rawEmptyBody(ss) {
          let Cs;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (Cs = ss.raws.after, "undefined" !== typeof Cs)) return !1
          })), Cs
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let Cs;
          return ss.walk((ts => {
            let ks = ts.parent;
            if (ks && ks !== ss && ks.parent && ks.parent === ss && "undefined" !== typeof ts.raws.before) {
              let ss = ts.raws.before.split("\n");
              return Cs = ss[ss.length - 1], Cs = Cs.replace(/\S/g, ""), !1
            }
          })), Cs
        }
        rawSemicolon(ss) {
          let Cs;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (Cs = ss.raws.semicolon, "undefined" !== typeof Cs)) return !1
          })), Cs
        }
        rawValue(ss, Cs) {
          let ts = ss[Cs],
            ks = ss.raws[Cs];
          return ks && ks.value === ts ? ks.raw : ts
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, Cs) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, Cs)
        }
      }
      return vk = Cs, Cs.default = Cs, vk
    }

    function ao() {
      if (Gk) return Vk;
      Gk = 1;
      let ss = Go();

      function Cs(Cs, ts) {
        new ss(ts).stringify(Cs)
      }
      return Vk = Cs, Cs.default = Cs, Vk
    }

    function Fo() {
      if (Fk) return ak;
      Fk = 1;
      let {
        isClean: ss,
        my: Cs
      } = Vo(), ts = uk(), ks = Go(), os = ao();

      function Es(ss, Cs) {
        let ts = new ss.constructor;
        for (let ks in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, ks)) continue;
          if ("proxyCache" === ks) continue;
          let os = ss[ks],
            Ps = typeof os;
          "parent" === ks && "object" === Ps ? Cs && (ts[ks] = Cs) : "source" === ks ? ts[ks] = os : Array.isArray(os) ? ts[ks] = os.map((ss => Es(ss, ts))) : ("object" === Ps && null !== os && (os = Es(os)), ts[ks] = os)
        }
        return ts
      }
      class Ps {
        constructor() {
          let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[Cs] = !0;
          for (let ss in ts)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let Cs of ts[ss]) "function" === typeof Cs.clone ? this.append(Cs.clone()) : this.append(Cs)
            } else this[ss] = ts[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let Cs = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${Cs.input.from}:${Cs.start.line}:${Cs.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Cs in ss) this[Cs] = ss[Cs];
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
            Cs = Es(this);
          for (let ts in ss) Cs[ts] = ss[ts];
          return Cs
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Cs = this.clone(ss);
          return this.parent.insertAfter(this, Cs), Cs
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Cs = this.clone(ss);
          return this.parent.insertBefore(this, Cs), Cs
        }
        error(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: ts,
              start: ks
            } = this.rangeBy(Cs);
            return this.source.input.error(ss, {
              column: ks.column,
              line: ks.line
            }, {
              column: ts.column,
              line: ts.line
            }, Cs)
          }
          return new ts(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, Cs) => "proxyOf" === Cs ? ss : "root" === Cs ? () => ss.root().toProxy() : ss[Cs],
            set: (ss, Cs, ts) => (ss[Cs] === ts || (ss[Cs] = ts, "prop" !== Cs && "value" !== Cs && "name" !== Cs && "params" !== Cs && "important" !== Cs && "text" !== Cs || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let Cs = this;
            for (; Cs = Cs.parent;) Cs[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, Cs) {
          let ts = this.source.start;
          if (ss.index) ts = this.positionInside(ss.index, Cs);
          else if (ss.word) {
            let ks = (Cs = this.toString()).indexOf(ss.word); - 1 !== ks && (ts = this.positionInside(ks, Cs))
          }
          return ts
        }
        positionInside(ss, Cs) {
          let ts = Cs || this.toString(),
            ks = this.source.start.column,
            os = this.source.start.line;
          for (let Es = 0; Es < ss; Es++) "\n" === ts[Es] ? (ks = 1, os += 1) : ks += 1;
          return {
            column: ks,
            line: os
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let Cs = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            ts = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Cs.column + 1,
              line: Cs.line
            };
          if (ss.word) {
            let ks = this.toString(),
              os = ks.indexOf(ss.word); - 1 !== os && (Cs = this.positionInside(os, ks), ts = this.positionInside(os + ss.word.length, ks))
          } else ss.start ? Cs = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (Cs = this.positionInside(ss.index)), ss.end ? ts = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? ts = this.positionInside(ss.endIndex) : ss.index && (ts = this.positionInside(ss.index + 1));
          return (ts.line < Cs.line || ts.line === Cs.line && ts.column <= Cs.column) && (ts = {
            column: Cs.column + 1,
            line: Cs.line
          }), {
            end: ts,
            start: Cs
          }
        }
        raw(ss, Cs) {
          return (new ks).raw(this, ss, Cs)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let ks = this,
              os = !1;
            for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
            for (let ss of Cs) ss === this ? os = !0 : os ? (this.parent.insertAfter(ks, ss), ks = ss) : this.parent.insertBefore(ks, ss);
            os || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, Cs) {
          let ts = {},
            ks = null == Cs;
          Cs = Cs || new Map;
          let os = 0;
          for (let Es in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Es)) continue;
            if ("parent" === Es || "proxyCache" === Es) continue;
            let ss = this[Es];
            if (Array.isArray(ss)) ts[Es] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, Cs) : ss));
            else if ("object" === typeof ss && ss.toJSON) ts[Es] = ss.toJSON(null, Cs);
            else if ("source" === Es) {
              let ks = Cs.get(ss.input);
              null == ks && (ks = os, Cs.set(ss.input, os), os++), ts[Es] = {
                end: ss.end,
                inputId: ks,
                start: ss.start
              }
            } else ts[Es] = ss
          }
          return ks && (ts.inputs = [...Cs.keys()].map((ss => ss.toJSON()))), ts
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : os;
          ss.stringify && (ss = ss.stringify);
          let Cs = "";
          return ss(this, (ss => {
            Cs += ss
          })), Cs
        }
        warn(ss, Cs, ts) {
          let ks = {
            node: this
          };
          for (let os in ts) ks[os] = ts[os];
          return ss.warn(Cs, ks)
        }
        get proxyOf() {
          return this
        }
      }
      return ak = Ps, Ps.default = Ps, ak
    }

    function Bo() {
      if (bk) return Bk;
      bk = 1;
      let ss = Fo();
      class Cs extends ss {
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
      return Bk = Cs, Cs.default = Cs, Bk
    }

    function bo() {
      if (Kk) return ck;
      Kk = 1;
      return ck = {
        nanoid: function() {
          let ss = "",
            Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Cs--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let ts = "",
              ks = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cs;
            for (; ks--;) ts += ss[Math.random() * ss.length | 0];
            return ts
          }
        }
      }, ck
    }

    function co() {
      if (Lk) return Rk;
      Lk = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Cs
      } = Xk, {
        existsSync: ts,
        readFileSync: ks
      } = Xk, {
        dirname: os,
        join: Es
      } = Xk;
      class Ps {
        constructor(ss, Cs) {
          if (!1 === Cs.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let ts = Cs.map ? Cs.map.prev : void 0,
            ks = this.loadMap(Cs.from, ts);
          !this.mapFile && Cs.from && (this.mapFile = Cs.from), this.mapFile && (this.root = os(this.mapFile)), ks && (this.text = ks)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return Cs = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Cs, "base64").toString() : window.atob(Cs);
          var Cs;
          let ts = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + ts)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let Cs = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Cs) return;
          let ts = ss.lastIndexOf(Cs.pop()),
            ks = ss.indexOf("*/", ts);
          ts > -1 && ks > -1 && (this.annotation = this.getAnnotationURL(ss.substring(ts, ks)))
        }
        loadFile(ss) {
          if (this.root = os(ss), ts(ss)) return this.mapFile = ss, ks(ss, "utf-8").toString().trim()
        }
        loadMap(ts, ks) {
          if (!1 === ks) return !1;
          if (ks) {
            if ("string" === typeof ks) return ks;
            if ("function" !== typeof ks) {
              if (ks instanceof ss) return Cs.fromSourceMap(ks).toString();
              if (ks instanceof Cs) return ks.toString();
              if (this.isMap(ks)) return JSON.stringify(ks);
              throw new Error("Unsupported previous source map format: " + ks.toString())
            } {
              let ss = ks(ts);
              if (ss) {
                let Cs = this.loadFile(ss);
                if (!Cs) throw new Error("Unable to load previous source map: " + ss.toString());
                return Cs
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return ts && (ss = Es(os(ts), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, Cs) {
          return !!ss && ss.substr(0, Cs.length) === Cs
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Rk = Ps, Ps.default = Ps, Rk
    }

    function Ko() {
      if (Uk) return gk;
      Uk = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Cs
      } = Xk, {
        fileURLToPath: ts,
        pathToFileURL: ks
      } = Xk, {
        isAbsolute: os,
        resolve: Es
      } = Xk, {
        nanoid: Ps
      } = bo(), Os = Xk, zs = uk(), hs = co(), ps = Symbol("fromOffsetCache"), xs = Boolean(ss && Cs), Ds = Boolean(Es && os);
      class qs {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Cs.from && (!Ds || /^\w+:\/\//.test(Cs.from) || os(Cs.from) ? this.file = Cs.from : this.file = Es(Cs.from)), Ds && xs) {
            let ss = new hs(this.css, Cs);
            if (ss.text) {
              this.map = ss;
              let Cs = ss.consumer().file;
              !this.file && Cs && (this.file = this.mapResolve(Cs))
            }
          }
          this.file || (this.id = "<input css " + Ps(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, Cs, ts) {
          let os, Es, Ps, Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Cs && "object" === typeof Cs) {
            let ss = Cs,
              ks = ts;
            if ("number" === typeof ss.offset) {
              let ks = this.fromOffset(ss.offset);
              Cs = ks.line, ts = ks.col
            } else Cs = ss.line, ts = ss.column;
            if ("number" === typeof ks.offset) {
              let ss = this.fromOffset(ks.offset);
              Es = ss.line, Ps = ss.col
            } else Es = ks.line, Ps = ks.column
          } else if (!ts) {
            let ss = this.fromOffset(Cs);
            Cs = ss.line, ts = ss.col
          }
          let hs = this.origin(Cs, ts, Es, Ps);
          return os = hs ? new zs(ss, void 0 === hs.endLine ? hs.line : {
            column: hs.column,
            line: hs.line
          }, void 0 === hs.endLine ? hs.column : {
            column: hs.endColumn,
            line: hs.endLine
          }, hs.source, hs.file, Os.plugin) : new zs(ss, void 0 === Es ? Cs : {
            column: ts,
            line: Cs
          }, void 0 === Es ? ts : {
            column: Ps,
            line: Es
          }, this.css, this.file, Os.plugin), os.input = {
            column: ts,
            endColumn: Ps,
            endLine: Es,
            line: Cs,
            source: this.css
          }, this.file && (ks && (os.input.url = ks(this.file).toString()), os.input.file = this.file), os
        }
        fromOffset(ss) {
          let Cs, ts;
          if (this[ps]) ts = this[ps];
          else {
            let ss = this.css.split("\n");
            ts = new Array(ss.length);
            let Cs = 0;
            for (let ks = 0, os = ss.length; ks < os; ks++) ts[ks] = Cs, Cs += ss[ks].length + 1;
            this[ps] = ts
          }
          Cs = ts[ts.length - 1];
          let ks = 0;
          if (ss >= Cs) ks = ts.length - 1;
          else {
            let Cs, os = ts.length - 2;
            for (; ks < os;)
              if (Cs = ks + (os - ks >> 1), ss < ts[Cs]) os = Cs - 1;
              else {
                if (!(ss >= ts[Cs + 1])) {
                  ks = Cs;
                  break
                }
                ks = Cs + 1
              }
          }
          return {
            col: ss - ts[ks] + 1,
            line: ks + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Es(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, Cs, Es, Ps) {
          if (!this.map) return !1;
          let Os, zs, hs = this.map.consumer(),
            ps = hs.originalPositionFor({
              column: Cs,
              line: ss
            });
          if (!ps.source) return !1;
          "number" === typeof Es && (Os = hs.originalPositionFor({
            column: Ps,
            line: Es
          })), zs = os(ps.source) ? ks(ps.source) : new URL(ps.source, this.map.consumer().sourceRoot || ks(this.map.mapFile));
          let xs = {
            column: ps.column,
            endColumn: Os && Os.column,
            endLine: Os && Os.line,
            line: ps.line,
            url: zs.toString()
          };
          if ("file:" === zs.protocol) {
            if (!ts) throw new Error("file: protocol is not available in this PostCSS build");
            xs.file = ts(zs)
          }
          let Ds = hs.sourceContentFor(ps.source);
          return Ds && (xs.source = Ds), xs
        }
        toJSON() {
          let ss = {};
          for (let Cs of ["hasBOM", "css", "file", "id"]) null != this[Cs] && (ss[Cs] = this[Cs]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return gk = qs, qs.default = qs, Os && Os.registerInput && Os.registerInput(qs), gk
    }

    function Ro() {
      if (Wk) return yk;
      Wk = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: Cs
      } = Xk, {
        dirname: ts,
        relative: ks,
        resolve: os,
        sep: Es
      } = Xk, {
        pathToFileURL: Ps
      } = Xk, Os = Ko(), zs = Boolean(ss && Cs), hs = Boolean(ts && os && ks && Es);
      return yk = class {
        constructor(ss, Cs, ts, ks) {
          this.stringify = ss, this.mapOpts = ts.map || {}, this.root = Cs, this.opts = ts, this.css = ks, this.originalCSS = ks, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Cs = "\n";
          this.css.includes("\r\n") && (Cs = "\r\n"), this.css += Cs + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let Cs of this.previous()) {
            let ks, os = this.toUrl(this.path(Cs.file)),
              Es = Cs.root || ts(Cs.file);
            !1 === this.mapOpts.sourcesContent ? (ks = new ss(Cs.text), ks.sourcesContent && (ks.sourcesContent = null)) : ks = Cs.consumer(), this.map.applySourceMap(ks, os, this.toUrl(this.path(Es)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let Cs = this.root.nodes.length - 1; Cs >= 0; Cs--) ss = this.root.nodes[Cs], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Cs)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), hs && zs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (Cs => {
              ss += Cs
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = Cs.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Cs({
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
          this.css = "", this.map = new Cs({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, ts, ks = 1,
            os = 1,
            Es = "<no source>",
            Ps = {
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
          this.stringify(this.root, ((Cs, Os, zs) => {
            if (this.css += Cs, Os && "end" !== zs && (Ps.generated.line = ks, Ps.generated.column = os - 1, Os.source && Os.source.start ? (Ps.source = this.sourcePath(Os), Ps.original.line = Os.source.start.line, Ps.original.column = Os.source.start.column - 1, this.map.addMapping(Ps)) : (Ps.source = Es, Ps.original.line = 1, Ps.original.column = 0, this.map.addMapping(Ps))), ss = Cs.match(/\n/g), ss ? (ks += ss.length, ts = Cs.lastIndexOf("\n"), os = Cs.length - ts) : os += Cs.length, Os && "start" !== zs) {
              let ss = Os.parent || {
                raws: {}
              };
              ("decl" === Os.type || "atrule" === Os.type && !Os.nodes) && Os === ss.last && !ss.raws.semicolon || (Os.source && Os.source.end ? (Ps.source = this.sourcePath(Os), Ps.original.line = Os.source.end.line, Ps.original.column = Os.source.end.column - 1, Ps.generated.line = ks, Ps.generated.column = os - 2, this.map.addMapping(Ps)) : (Ps.source = Es, Ps.original.line = 1, Ps.original.column = 0, Ps.generated.line = ks, Ps.generated.column = os - 1, this.map.addMapping(Ps)))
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
          let Cs = this.memoizedPaths.get(ss);
          if (Cs) return Cs;
          let Es = this.opts.to ? ts(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Es = ts(os(Es, this.mapOpts.annotation)));
          let Ps = ks(Es, ss);
          return this.memoizedPaths.set(ss, Ps), Ps
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let Cs = ss.source.input.map;
                this.previousMaps.includes(Cs) || this.previousMaps.push(Cs)
              }
            }));
            else {
              let ss = new Os(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((Cs => {
            if (Cs.source) {
              let ts = Cs.source.input.from;
              if (ts && !ss[ts]) {
                ss[ts] = !0;
                let ks = this.usesFileUrls ? this.toFileUrl(ts) : this.toUrl(this.path(ts));
                this.map.setSourceContent(ks, Cs.source.input.css)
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
          let Cs = this.memoizedFileURLs.get(ss);
          if (Cs) return Cs;
          if (Ps) {
            let Cs = Ps(ss).toString();
            return this.memoizedFileURLs.set(ss, Cs), Cs
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let Cs = this.memoizedURLs.get(ss);
          if (Cs) return Cs;
          "\\" === Es && (ss = ss.replace(/\\/g, "/"));
          let ts = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, ts), ts
        }
      }
    }

    function Lo() {
      if (rk) return ik;
      rk = 1;
      let ss = Fo();
      class Cs extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return ik = Cs, Cs.default = Cs, ik
    }

    function go() {
      if (Qk) return Zk;
      Qk = 1;
      let ss, Cs, ts, ks, {
          isClean: os,
          my: Es
        } = Vo(),
        Ps = Bo(),
        Os = Lo(),
        zs = Fo();

      function hs(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = hs(ss.nodes)), delete ss.source, ss)))
      }

      function ps(ss) {
        if (ss[os] = !1, ss.proxyOf.nodes)
          for (let Cs of ss.proxyOf.nodes) ps(Cs)
      }
      class xs extends zs {
        append() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          for (let ks of Cs) {
            let ss = this.normalize(ks, this.last);
            for (let Cs of ss) this.proxyOf.nodes.push(Cs)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let Cs of this.nodes) Cs.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let Cs, ts, ks = this.getIterator();
          for (; this.indexes[ks] < this.proxyOf.nodes.length && (Cs = this.indexes[ks], ts = ss(this.proxyOf.nodes[Cs], Cs), !1 !== ts);) this.indexes[ks] += 1;
          return delete this.indexes[ks], ts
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
            get: (ss, Cs) => "proxyOf" === Cs ? ss : ss[Cs] ? "each" === Cs || "string" === typeof Cs && Cs.startsWith("walk") ? function() {
              for (var ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
              return ss[Cs](...ks.map((ss => "function" === typeof ss ? (Cs, ts) => ss(Cs.toProxy(), ts) : ss)))
            } : "every" === Cs || "some" === Cs ? ts => ss[Cs]((function(ss) {
              for (var Cs = arguments.length, ks = new Array(Cs > 1 ? Cs - 1 : 0), os = 1; os < Cs; os++) ks[os - 1] = arguments[os];
              return ts(ss.toProxy(), ...ks)
            })) : "root" === Cs ? () => ss.root().toProxy() : "nodes" === Cs ? ss.nodes.map((ss => ss.toProxy())) : "first" === Cs || "last" === Cs ? ss[Cs].toProxy() : ss[Cs] : ss[Cs],
            set: (ss, Cs, ts) => (ss[Cs] === ts || (ss[Cs] = ts, "name" !== Cs && "params" !== Cs && "selector" !== Cs || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, Cs) {
          let ts, ks = this.index(ss),
            os = this.normalize(Cs, this.proxyOf.nodes[ks]).reverse();
          ks = this.index(ss);
          for (let Es of os) this.proxyOf.nodes.splice(ks + 1, 0, Es);
          for (let Es in this.indexes) ts = this.indexes[Es], ks < ts && (this.indexes[Es] = ts + os.length);
          return this.markDirty(), this
        }
        insertBefore(ss, Cs) {
          let ts, ks = this.index(ss),
            os = 0 === ks && "prepend",
            Es = this.normalize(Cs, this.proxyOf.nodes[ks], os).reverse();
          ks = this.index(ss);
          for (let Ps of Es) this.proxyOf.nodes.splice(ks, 0, Ps);
          for (let Ps in this.indexes) ts = this.indexes[Ps], ks <= ts && (this.indexes[Ps] = ts + Es.length);
          return this.markDirty(), this
        }
        normalize(ks, zs) {
          if ("string" === typeof ks) ks = hs(ss(ks).nodes);
          else if ("undefined" === typeof ks) ks = [];
          else if (Array.isArray(ks)) {
            ks = ks.slice(0);
            for (let ss of ks) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === ks.type && "document" !== this.type) {
            ks = ks.nodes.slice(0);
            for (let ss of ks) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (ks.type) ks = [ks];
          else if (ks.prop) {
            if ("undefined" === typeof ks.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof ks.value && (ks.value = String(ks.value)), ks = [new Ps(ks)]
          } else if (ks.selector) ks = [new Cs(ks)];
          else if (ks.name) ks = [new ts(ks)];
          else {
            if (!ks.text) throw new Error("Unknown node type in node creation");
            ks = [new Os(ks)]
          }
          return ks.map((ss => (ss[Es] || xs.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[os] && ps(ss), "undefined" === typeof ss.raws.before && zs && "undefined" !== typeof zs.raws.before && (ss.raws.before = zs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          Cs = Cs.reverse();
          for (let ks of Cs) {
            let ss = this.normalize(ks, this.first, "prepend").reverse();
            for (let Cs of ss) this.proxyOf.nodes.unshift(Cs);
            for (let Cs in this.indexes) this.indexes[Cs] = this.indexes[Cs] + ss.length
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
          let Cs;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let ts in this.indexes) Cs = this.indexes[ts], Cs >= ss && (this.indexes[ts] = Cs - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, Cs, ts) {
          return ts || (ts = Cs, Cs = {}), this.walkDecls((ks => {
            Cs.props && !Cs.props.includes(ks.prop) || Cs.fast && !ks.value.includes(Cs.fast) || (ks.value = ks.value.replace(ss, ts))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((Cs, ts) => {
            let ks;
            try {
              ks = ss(Cs, ts)
            } catch (os) {
              throw Cs.addToError(os)
            }
            return !1 !== ks && Cs.walk && (ks = Cs.walk(ss)), ks
          }))
        }
        walkAtRules(ss, Cs) {
          return Cs ? ss instanceof RegExp ? this.walk(((ts, ks) => {
            if ("atrule" === ts.type && ss.test(ts.name)) return Cs(ts, ks)
          })) : this.walk(((ts, ks) => {
            if ("atrule" === ts.type && ts.name === ss) return Cs(ts, ks)
          })) : (Cs = ss, this.walk(((ss, ts) => {
            if ("atrule" === ss.type) return Cs(ss, ts)
          })))
        }
        walkComments(ss) {
          return this.walk(((Cs, ts) => {
            if ("comment" === Cs.type) return ss(Cs, ts)
          }))
        }
        walkDecls(ss, Cs) {
          return Cs ? ss instanceof RegExp ? this.walk(((ts, ks) => {
            if ("decl" === ts.type && ss.test(ts.prop)) return Cs(ts, ks)
          })) : this.walk(((ts, ks) => {
            if ("decl" === ts.type && ts.prop === ss) return Cs(ts, ks)
          })) : (Cs = ss, this.walk(((ss, ts) => {
            if ("decl" === ss.type) return Cs(ss, ts)
          })))
        }
        walkRules(ss, Cs) {
          return Cs ? ss instanceof RegExp ? this.walk(((ts, ks) => {
            if ("rule" === ts.type && ss.test(ts.selector)) return Cs(ts, ks)
          })) : this.walk(((ts, ks) => {
            if ("rule" === ts.type && ts.selector === ss) return Cs(ts, ks)
          })) : (Cs = ss, this.walk(((ss, ts) => {
            if ("rule" === ss.type) return Cs(ss, ts)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xs.registerParse = Cs => {
        ss = Cs
      }, xs.registerRule = ss => {
        Cs = ss
      }, xs.registerAtRule = ss => {
        ts = ss
      }, xs.registerRoot = ss => {
        ks = ss
      }, Zk = xs, xs.default = xs, xs.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, ts.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, Cs.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Ps.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, Os.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, ks.prototype), ss[Es] = !0, ss.nodes && ss.nodes.forEach((ss => {
          xs.rebuild(ss)
        }))
      }, Zk
    }

    function Uo() {
      if (Ik) return Jk;
      Ik = 1;
      let ss, Cs, ts = go();
      class ks extends ts {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Cs, this, ts).stringify()
        }
      }
      return ks.registerLazyResult = Cs => {
        ss = Cs
      }, ks.registerProcessor = ss => {
        Cs = ss
      }, Jk = ks, ks.default = ks, Jk
    }

    function yo() {
      if (dk) return Yk;
      dk = 1;
      let ss = {};
      return Yk = function(Cs) {
        ss[Cs] || (ss[Cs] = !0, "undefined" !== typeof console && console.warn && console.warn(Cs))
      }
    }

    function Wo() {
      if (Nk) return ek;
      Nk = 1;
      class ss {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, Cs.node && Cs.node.source) {
            let ss = Cs.node.rangeBy(Cs);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let ts in Cs) this[ts] = Cs[ts]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ek = ss, ss.default = ss, ek
    }

    function io() {
      if (jk) return mk;
      jk = 1;
      let ss = Wo();
      class Cs {
        constructor(ss, Cs, ts) {
          this.processor = ss, this.messages = [], this.root = Cs, this.opts = ts, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Cs) {
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          ts.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (ts.plugin = this.lastPlugin.postcssPlugin);
          let ks = new ss(Cs, ts);
          return this.messages.push(ks), ks
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return mk = Cs, Cs.default = Cs, mk
    }

    function ro() {
      if (ko) return to;
      ko = 1;
      let ss = go();
      class Cs extends ss {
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
      return to = Cs, Cs.default = Cs, ss.registerAtRule(Cs), to
    }

    function Zo() {
      if (Eo) return oo;
      Eo = 1;
      let ss, Cs, ts = go();
      class ks extends ts {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, Cs, ts) {
          let ks = super.normalize(ss);
          if (Cs)
            if ("prepend" === ts) this.nodes.length > 1 ? Cs.raws.before = this.nodes[1].raws.before : delete Cs.raws.before;
            else if (this.first !== Cs)
            for (let os of ks) os.raws.before = Cs.raws.before;
          return ks
        }
        removeChild(ss, Cs) {
          let ts = this.index(ss);
          return !Cs && 0 === ts && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[ts].raws.before), super.removeChild(ss)
        }
        toResult() {
          let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new Cs, this, ts).stringify()
        }
      }
      return ks.registerLazyResult = Cs => {
        ss = Cs
      }, ks.registerProcessor = ss => {
        Cs = ss
      }, oo = ks, ks.default = ks, ts.registerRoot(ks), oo
    }

    function Qo() {
      if (Oo) return Po;
      Oo = 1;
      let ss = {
        comma: Cs => ss.split(Cs, [","], !0),
        space: Cs => ss.split(Cs, [" ", "\n", "\t"]),
        split(ss, Cs, ts) {
          let ks = [],
            os = "",
            Es = !1,
            Ps = 0,
            Os = !1,
            zs = "",
            hs = !1;
          for (let ps of ss) hs ? hs = !1 : "\\" === ps ? hs = !0 : Os ? ps === zs && (Os = !1) : '"' === ps || "'" === ps ? (Os = !0, zs = ps) : "(" === ps ? Ps += 1 : ")" === ps ? Ps > 0 && (Ps -= 1) : 0 === Ps && Cs.includes(ps) && (Es = !0), Es ? ("" !== os && ks.push(os.trim()), os = "", Es = !1) : os += ps;
          return (ts || "" !== os) && ks.push(os.trim()), ks
        }
      };
      return Po = ss, ss.default = ss, Po
    }

    function Jo() {
      if (ho) return zo;
      ho = 1;
      let ss = go(),
        Cs = Qo();
      class ts extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Cs.comma(this.selector)
        }
        set selectors(ss) {
          let Cs = this.selector ? this.selector.match(/,\s*/) : null,
            ts = Cs ? Cs[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(ts)
        }
      }
      return zo = ts, ts.default = ts, ss.registerRule(ts), zo
    }

    function Io() {
      if (xo) return po;
      xo = 1;
      let ss = Bo(),
        Cs = function() {
          if (Co) return so;
          Co = 1;
          const ss = "'".charCodeAt(0),
            Cs = '"'.charCodeAt(0),
            ts = "\\".charCodeAt(0),
            ks = "/".charCodeAt(0),
            os = "\n".charCodeAt(0),
            Es = " ".charCodeAt(0),
            Ps = "\f".charCodeAt(0),
            Os = "\t".charCodeAt(0),
            zs = "\r".charCodeAt(0),
            hs = "[".charCodeAt(0),
            ps = "]".charCodeAt(0),
            xs = "(".charCodeAt(0),
            Ds = ")".charCodeAt(0),
            qs = "{".charCodeAt(0),
            fs = "}".charCodeAt(0),
            Hs = ";".charCodeAt(0),
            Ts = "*".charCodeAt(0),
            Ms = ":".charCodeAt(0),
            ws = "@".charCodeAt(0),
            Xs = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            As = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Ss = /.[\r\n"'(/\\]/,
            us = /[\da-f]/i;
          return so = function(ns) {
            let vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ls = ns.css.valueOf(),
              gs = Rs.ignoreErrors,
              Us = Ls.length,
              ys = 0,
              Ws = [],
              is = [];

            function rs(ss) {
              throw ns.error("Unclosed " + ss, ys)
            }
            return {
              back: function(ss) {
                is.push(ss)
              },
              endOfFile: function() {
                return 0 === is.length && ys >= Us
              },
              nextToken: function(ns) {
                if (is.length) return is.pop();
                if (ys >= Us) return;
                let Rs = !!ns && ns.ignoreUnclosed;
                switch (vs = Ls.charCodeAt(ys), vs) {
                  case os:
                  case Es:
                  case Os:
                  case zs:
                  case Ps:
                    ls = ys;
                    do {
                      ls += 1, vs = Ls.charCodeAt(ls)
                    } while (vs === Es || vs === os || vs === Os || vs === zs || vs === Ps);
                    Ks = ["space", Ls.slice(ys, ls)], ys = ls - 1;
                    break;
                  case hs:
                  case ps:
                  case qs:
                  case fs:
                  case Ms:
                  case Hs:
                  case Ds: {
                    let ss = String.fromCharCode(vs);
                    Ks = [ss, ss, ys];
                    break
                  }
                  case xs:
                    if (bs = Ws.length ? Ws.pop()[1] : "", cs = Ls.charCodeAt(ys + 1), "url" === bs && cs !== ss && cs !== Cs && cs !== Es && cs !== os && cs !== Os && cs !== Ps && cs !== zs) {
                      ls = ys;
                      do {
                        if (Fs = !1, ls = Ls.indexOf(")", ls + 1), -1 === ls) {
                          if (gs || Rs) {
                            ls = ys;
                            break
                          }
                          rs("bracket")
                        }
                        for (Bs = ls; Ls.charCodeAt(Bs - 1) === ts;) Bs -= 1, Fs = !Fs
                      } while (Fs);
                      Ks = ["brackets", Ls.slice(ys, ls + 1), ys, ls], ys = ls
                    } else ls = Ls.indexOf(")", ys + 1), Gs = Ls.slice(ys, ls + 1), -1 === ls || Ss.test(Gs) ? Ks = ["(", "(", ys] : (Ks = ["brackets", Gs, ys, ls], ys = ls);
                    break;
                  case ss:
                  case Cs:
                    Vs = vs === ss ? "'" : '"', ls = ys;
                    do {
                      if (Fs = !1, ls = Ls.indexOf(Vs, ls + 1), -1 === ls) {
                        if (gs || Rs) {
                          ls = ys + 1;
                          break
                        }
                        rs("string")
                      }
                      for (Bs = ls; Ls.charCodeAt(Bs - 1) === ts;) Bs -= 1, Fs = !Fs
                    } while (Fs);
                    Ks = ["string", Ls.slice(ys, ls + 1), ys, ls], ys = ls;
                    break;
                  case ws:
                    Xs.lastIndex = ys + 1, Xs.test(Ls), ls = 0 === Xs.lastIndex ? Ls.length - 1 : Xs.lastIndex - 2, Ks = ["at-word", Ls.slice(ys, ls + 1), ys, ls], ys = ls;
                    break;
                  case ts:
                    for (ls = ys, as = !0; Ls.charCodeAt(ls + 1) === ts;) ls += 1, as = !as;
                    if (vs = Ls.charCodeAt(ls + 1), as && vs !== ks && vs !== Es && vs !== os && vs !== Os && vs !== zs && vs !== Ps && (ls += 1, us.test(Ls.charAt(ls)))) {
                      for (; us.test(Ls.charAt(ls + 1));) ls += 1;
                      Ls.charCodeAt(ls + 1) === Es && (ls += 1)
                    }
                    Ks = ["word", Ls.slice(ys, ls + 1), ys, ls], ys = ls;
                    break;
                  default:
                    vs === ks && Ls.charCodeAt(ys + 1) === Ts ? (ls = Ls.indexOf("*/", ys + 2) + 1, 0 === ls && (gs || Rs ? ls = Ls.length : rs("comment")), Ks = ["comment", Ls.slice(ys, ls + 1), ys, ls], ys = ls) : (As.lastIndex = ys + 1, As.test(Ls), ls = 0 === As.lastIndex ? Ls.length - 1 : As.lastIndex - 2, Ks = ["word", Ls.slice(ys, ls + 1), ys, ls], Ws.push(Ks), ys = ls)
                }
                return ys++, Ks
              },
              position: function() {
                return ys
              }
            }
          }, so
        }(),
        ts = Lo(),
        ks = ro(),
        os = Zo(),
        Es = Jo();
      const Ps = {
        empty: !0,
        space: !0
      };
      return po = class {
        constructor(ss) {
          this.input = ss, this.root = new os, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let Cs, ts, os, Es = new ks;
          Es.name = ss[1].slice(1), "" === Es.name && this.unnamedAtrule(Es, ss), this.init(Es, ss[2]);
          let Ps = !1,
            Os = !1,
            zs = [],
            hs = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Cs = (ss = this.tokenizer.nextToken())[0], "(" === Cs || "[" === Cs ? hs.push("(" === Cs ? ")" : "]") : "{" === Cs && hs.length > 0 ? hs.push("}") : Cs === hs[hs.length - 1] && hs.pop(), 0 === hs.length) {
              if (";" === Cs) {
                Es.source.end = this.cV(ss[2]), Es.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Cs) {
                Os = !0;
                break
              }
              if ("}" === Cs) {
                if (zs.length > 0) {
                  for (os = zs.length - 1, ts = zs[os]; ts && "space" === ts[0];) ts = zs[--os];
                  ts && (Es.source.end = this.cV(ts[3] || ts[2]), Es.source.end.offset++)
                }
                this.end(ss);
                break
              }
              zs.push(ss)
            } else zs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Ps = !0;
              break
            }
          }
          Es.raws.between = this.spacesAndCommentsFromEnd(zs), zs.length ? (Es.raws.afterName = this.spacesAndCommentsFromStart(zs), this.raw(Es, "params", zs), Ps && (ss = zs[zs.length - 1], Es.source.end = this.cV(ss[3] || ss[2]), Es.source.end.offset++, this.spaces = Es.raws.between, Es.raws.between = "")) : (Es.raws.afterName = "", Es.params = ""), Os && (Es.nodes = [], this.current = Es)
        }
        checkMissedSemicolon(ss) {
          let Cs = this.colon(ss);
          if (!1 === Cs) return;
          let ts, ks = 0;
          for (let os = Cs - 1; os >= 0 && (ts = ss[os], "space" === ts[0] || (ks += 1, 2 !== ks)); os--);
          throw this.input.error("Missed semicolon", "word" === ts[0] ? ts[3] + 1 : ts[2])
        }
        colon(ss) {
          let Cs, ts, ks, os = 0;
          for (let [Es, Ps] of ss.entries()) {
            if (Cs = Ps, ts = Cs[0], "(" === ts && (os += 1), ")" === ts && (os -= 1), 0 === os && ":" === ts) {
              if (ks) {
                if ("word" === ks[0] && "progid" === ks[1]) continue;
                return Es
              }
              this.doubleColon(Cs)
            }
            ks = Cs
          }
          return !1
        }
        comment(ss) {
          let Cs = new ts;
          this.init(Cs, ss[2]), Cs.source.end = this.cV(ss[3] || ss[2]), Cs.source.end.offset++;
          let ks = ss[1].slice(2, -2);
          if (/^\s*$/.test(ks)) Cs.text = "", Cs.raws.left = ks, Cs.raws.right = "";
          else {
            let ss = ks.match(/^(\s*)([^]*\S)(\s*)$/);
            Cs.text = ss[2], Cs.raws.left = ss[1], Cs.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Cs(this.input)
        }
        decl(Cs, ts) {
          let ks = new ss;
          this.init(ks, Cs[0][2]);
          let os, Es = Cs[Cs.length - 1];
          for (";" === Es[0] && (this.semicolon = !0, Cs.pop()), ks.source.end = this.cV(Es[3] || Es[2] || function(ss) {
              for (let Cs = ss.length - 1; Cs >= 0; Cs--) {
                let ts = ss[Cs],
                  ks = ts[3] || ts[2];
                if (ks) return ks
              }
            }(Cs)), ks.source.end.offset++;
            "word" !== Cs[0][0];) 1 === Cs.length && this.unknownWord(Cs), ks.raws.before += Cs.shift()[1];
          for (ks.source.start = this.cV(Cs[0][2]), ks.prop = ""; Cs.length;) {
            let ss = Cs[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            ks.prop += Cs.shift()[1]
          }
          for (ks.raws.between = ""; Cs.length;) {
            if (os = Cs.shift(), ":" === os[0]) {
              ks.raws.between += os[1];
              break
            }
            "word" === os[0] && /\w/.test(os[1]) && this.unknownWord([os]), ks.raws.between += os[1]
          }
          "_" !== ks.prop[0] && "*" !== ks.prop[0] || (ks.raws.before += ks.prop[0], ks.prop = ks.prop.slice(1));
          let Ps, Os = [];
          for (; Cs.length && (Ps = Cs[0][0], "space" === Ps || "comment" === Ps);) Os.push(Cs.shift());
          this.precheckMissedSemicolon(Cs);
          for (let ss = Cs.length - 1; ss >= 0; ss--) {
            if (os = Cs[ss], "!important" === os[1].toLowerCase()) {
              ks.important = !0;
              let ts = this.stringFrom(Cs, ss);
              ts = this.spacesFromEnd(Cs) + ts, " !important" !== ts && (ks.raws.important = ts);
              break
            }
            if ("important" === os[1].toLowerCase()) {
              let ts = Cs.slice(0),
                os = "";
              for (let Cs = ss; Cs > 0; Cs--) {
                let ss = ts[Cs][0];
                if (0 === os.trim().indexOf("!") && "space" !== ss) break;
                os = ts.pop()[1] + os
              }
              0 === os.trim().indexOf("!") && (ks.important = !0, ks.raws.important = os, Cs = ts)
            }
            if ("space" !== os[0] && "comment" !== os[0]) break
          }
          Cs.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (ks.raws.between += Os.map((ss => ss[1])).join(""), Os = []), this.raw(ks, "value", Os.concat(Cs), ts), ks.value.includes(":") && !ts && this.checkMissedSemicolon(Cs)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let Cs = new Es;
          this.init(Cs, ss[2]), Cs.selector = "", Cs.raws.between = "", this.current = Cs
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.cV(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.cV(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        cV(ss) {
          let Cs = this.input.fromOffset(ss);
          return {
            column: Cs.col,
            line: Cs.line,
            offset: ss
          }
        }
        init(ss, Cs) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.cV(Cs)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let Cs = !1,
            ts = null,
            ks = !1,
            os = null,
            Es = [],
            Ps = ss[1].startsWith("--"),
            Os = [],
            zs = ss;
          for (; zs;) {
            if (ts = zs[0], Os.push(zs), "(" === ts || "[" === ts) os || (os = zs), Es.push("(" === ts ? ")" : "]");
            else if (Ps && ks && "{" === ts) os || (os = zs), Es.push("}");
            else if (0 === Es.length) {
              if (";" === ts) {
                if (ks) return void this.decl(Os, Ps);
                break
              }
              if ("{" === ts) return void this.rule(Os);
              if ("}" === ts) {
                this.tokenizer.back(Os.pop()), Cs = !0;
                break
              }
              ":" === ts && (ks = !0)
            } else ts === Es[Es.length - 1] && (Es.pop(), 0 === Es.length && (os = null));
            zs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Cs = !0), Es.length > 0 && this.unclosedBracket(os), Cs && ks) {
            if (!Ps)
              for (; Os.length && (zs = Os[Os.length - 1][0], "space" === zs || "comment" === zs);) this.tokenizer.back(Os.pop());
            this.decl(Os, Ps)
          } else this.unknownWord(Os)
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
        raw(ss, Cs, ts, ks) {
          let os, Es, Os, zs, hs = ts.length,
            ps = "",
            xs = !0;
          for (let Ds = 0; Ds < hs; Ds += 1) os = ts[Ds], Es = os[0], "space" !== Es || Ds !== hs - 1 || ks ? "comment" === Es ? (zs = ts[Ds - 1] ? ts[Ds - 1][0] : "empty", Os = ts[Ds + 1] ? ts[Ds + 1][0] : "empty", Ps[zs] || Ps[Os] || "," === ps.slice(-1) ? xs = !1 : ps += os[1]) : ps += os[1] : xs = !1;
          if (!xs) {
            let ks = ts.reduce(((ss, Cs) => ss + Cs[1]), "");
            ss.raws[Cs] = {
              raw: ks,
              value: ps
            }
          }
          ss[Cs] = ps
        }
        rule(ss) {
          ss.pop();
          let Cs = new Es;
          this.init(Cs, ss[0][2]), Cs.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(Cs, "selector", ss), this.current = Cs
        }
        spacesAndCommentsFromEnd(ss) {
          let Cs, ts = "";
          for (; ss.length && (Cs = ss[ss.length - 1][0], "space" === Cs || "comment" === Cs);) ts = ss.pop()[1] + ts;
          return ts
        }
        spacesAndCommentsFromStart(ss) {
          let Cs, ts = "";
          for (; ss.length && (Cs = ss[0][0], "space" === Cs || "comment" === Cs);) ts += ss.shift()[1];
          return ts
        }
        spacesFromEnd(ss) {
          let Cs, ts = "";
          for (; ss.length && (Cs = ss[ss.length - 1][0], "space" === Cs);) ts = ss.pop()[1] + ts;
          return ts
        }
        stringFrom(ss, Cs) {
          let ts = "";
          for (let ks = Cs; ks < ss.length; ks++) ts += ss[ks][1];
          return ss.splice(Cs, ss.length - Cs), ts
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
        unnamedAtrule(ss, Cs) {
          throw this.input.error("At-rule without name", {
            offset: Cs[2]
          }, {
            offset: Cs[2] + Cs[1].length
          })
        }
      }
    }

    function Yo() {
      if (qo) return Do;
      qo = 1;
      let ss = go(),
        Cs = Io(),
        ts = Ko();

      function ks(ss, ks) {
        let os = new ts(ss, ks),
          Es = new Cs(os);
        try {
          Es.parse()
        } catch (Ps) {
          throw Ps
        }
        return Es.root
      }
      return Do = ks, ks.default = ks, ss.registerParse(ks), Do
    }

    function eo() {
      if (Ho) return fo;
      Ho = 1;
      let {
        isClean: ss,
        my: Cs
      } = Vo(), ts = Ro(), ks = ao(), os = go(), Es = Uo(), Ps = (yo(), io()), Os = Yo(), zs = Zo();
      const hs = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        ps = {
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
        xs = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ds(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function qs(ss) {
        let Cs = !1,
          ts = hs[ss.type];
        return "decl" === ss.type ? Cs = ss.prop.toLowerCase() : "atrule" === ss.type && (Cs = ss.name.toLowerCase()), Cs && ss.append ? [ts, ts + "-" + Cs, 0, ts + "Exit", ts + "Exit-" + Cs] : Cs ? [ts, ts + "-" + Cs, ts + "Exit", ts + "Exit-" + Cs] : ss.append ? [ts, 0, ts + "Exit"] : [ts, ts + "Exit"]
      }

      function fs(ss) {
        let Cs;
        return Cs = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : qs(ss), {
          eventIndex: 0,
          events: Cs,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Hs(Cs) {
        return Cs[ss] = !1, Cs.nodes && Cs.nodes.forEach((ss => Hs(ss))), Cs
      }
      let Ts = {};
      class Ms {
        constructor(ss, ts, ks) {
          let Es;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof ts || null === ts || "root" !== ts.type && "document" !== ts.type)
            if (ts instanceof Ms || ts instanceof Ps) Es = Hs(ts.root), ts.map && ("undefined" === typeof ks.map && (ks.map = {}), ks.map.inline || (ks.map.inline = !1), ks.map.prev = ts.map);
            else {
              let ss = Os;
              ks.syntax && (ss = ks.syntax.parse), ks.parser && (ss = ks.parser), ss.parse && (ss = ss.parse);
              try {
                Es = ss(ts, ks)
              } catch (zs) {
                this.processed = !0, this.error = zs
              }
              Es && !Es[Cs] && os.rebuild(Es)
            }
          else Es = Hs(ts);
          this.result = new Ps(ss, Es, ks), this.helpers = {
            ...Ts,
            postcss: Ts,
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
        handleError(ss, Cs) {
          let ts = this.result.lastPlugin;
          try {
            Cs && Cs.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? ts.postcssVersion : (ss.plugin = ts.postcssPlugin, ss.setMessage())
          } catch (ks) {
            console && console.error && console.error(ks)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, Cs, ts) => {
            this.listeners[Cs] || (this.listeners[Cs] = []), this.listeners[Cs].push([ss, ts])
          };
          for (let Cs of this.plugins)
            if ("object" === typeof Cs)
              for (let ts in Cs) {
                if (!ps[ts] && /^[A-Z]/.test(ts)) throw new Error(`Unknown event ${ts} in ${Cs.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xs[ts])
                  if ("object" === typeof Cs[ts])
                    for (let ks in Cs[ts]) ss(Cs, "*" === ks ? ts : ts + "-" + ks.toLowerCase(), Cs[ts][ks]);
                  else "function" === typeof Cs[ts] && ss(Cs, ts, Cs[ts])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let ts = this.plugins[ss],
              ks = this.runOnRoot(ts);
            if (Ds(ks)) try {
              await ks
            } catch (Cs) {
              throw this.handleError(Cs)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Cs = this.result.root;
            for (; !Cs[ss];) {
              Cs[ss] = !0;
              let ks = [fs(Cs)];
              for (; ks.length > 0;) {
                let ss = this.visitTick(ks);
                if (Ds(ss)) try {
                  await ss
                } catch (ts) {
                  let ss = ks[ks.length - 1].node;
                  throw this.handleError(ts, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, ks] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === Cs.type) {
                    let ss = Cs.nodes.map((ss => ks(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await ks(Cs, this.helpers)
                } catch (ts) {
                  throw this.handleError(ts)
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
                let Cs = this.result.root.nodes.map((Cs => ss.Once(Cs, this.helpers)));
                return Ds(Cs[0]) ? Promise.all(Cs) : Cs
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (Cs) {
            throw this.handleError(Cs)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            Cs = ks;
          ss.syntax && (Cs = ss.syntax.stringify), ss.stringifier && (Cs = ss.stringifier), Cs.stringify && (Cs = Cs.stringify);
          let os = new ts(Cs, this.result.root, this.result.opts).generate();
          return this.result.css = os[0], this.result.map = os[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (Ds(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Cs = this.result.root;
            for (; !Cs[ss];) Cs[ss] = !0, this.walkSync(Cs);
            if (this.listeners.OnceExit)
              if ("document" === Cs.type)
                for (let ss of Cs.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, Cs)
          }
          return this.result
        }
        then(ss, Cs) {
          return this.async().then(ss, Cs)
        }
        toString() {
          return this.css
        }
        visitSync(ss, Cs) {
          for (let [ks, os] of ss) {
            let ss;
            this.result.lastPlugin = ks;
            try {
              ss = os(Cs, this.helpers)
            } catch (ts) {
              throw this.handleError(ts, Cs.proxyOf)
            }
            if ("root" !== Cs.type && "document" !== Cs.type && !Cs.parent) return !0;
            if (Ds(ss)) throw this.getAsyncError()
          }
        }
        visitTick(Cs) {
          let ts = Cs[Cs.length - 1],
            {
              node: ks,
              visitors: os
            } = ts;
          if ("root" !== ks.type && "document" !== ks.type && !ks.parent) return void Cs.pop();
          if (os.length > 0 && ts.visitorIndex < os.length) {
            let [ss, Cs] = os[ts.visitorIndex];
            ts.visitorIndex += 1, ts.visitorIndex === os.length && (ts.visitors = [], ts.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return Cs(ks.toProxy(), this.helpers)
            } catch (Ps) {
              throw this.handleError(Ps, ks)
            }
          }
          if (0 !== ts.iterator) {
            let os, Es = ts.iterator;
            for (; os = ks.nodes[ks.indexes[Es]];)
              if (ks.indexes[Es] += 1, !os[ss]) return os[ss] = !0, void Cs.push(fs(os));
            ts.iterator = 0, delete ks.indexes[Es]
          }
          let Es = ts.events;
          for (; ts.eventIndex < Es.length;) {
            let Cs = Es[ts.eventIndex];
            if (ts.eventIndex += 1, 0 === Cs) return void(ks.nodes && ks.nodes.length && (ks[ss] = !0, ts.iterator = ks.getIterator()));
            if (this.listeners[Cs]) return void(ts.visitors = this.listeners[Cs])
          }
          Cs.pop()
        }
        walkSync(Cs) {
          Cs[ss] = !0;
          let ts = qs(Cs);
          for (let ks of ts)
            if (0 === ks) Cs.nodes && Cs.each((Cs => {
              Cs[ss] || this.walkSync(Cs)
            }));
            else {
              let ss = this.listeners[ks];
              if (ss && this.visitSync(ss, Cs.toProxy())) return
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
      return Ms.registerPostcss = ss => {
        Ts = ss
      }, fo = Ms, Ms.default = Ms, zs.registerLazyResult(Ms), Es.registerLazyResult(Ms), fo
    }

    function No() {
      if (Xo) return wo;
      Xo = 1;
      let ss = function() {
          if (Mo) return To;
          Mo = 1;
          let ss = Ro(),
            Cs = ao(),
            ts = (yo(), Yo());
          const ks = io();
          class os {
            constructor(ts, os, Es) {
              let Ps;
              os = os.toString(), this.stringified = !1, this._processor = ts, this._css = os, this._opts = Es, this._map = void 0;
              let Os = Cs;
              this.result = new ks(this._processor, Ps, this._opts), this.result.css = os;
              let zs = this;
              Object.defineProperty(this.result, "root", {
                get: () => zs.root
              });
              let hs = new ss(Os, Ps, this._opts, os);
              if (hs.isMap()) {
                let [ss, Cs] = hs.generate();
                ss && (this.result.css = ss), Cs && (this.result.map = Cs)
              } else hs.clearAnnotation(), this.result.css = hs.css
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
            then(ss, Cs) {
              return this.async().then(ss, Cs)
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
              let ss, Cs = ts;
              try {
                ss = Cs(this._css, this._opts)
              } catch (ks) {
                this.error = ks
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return To = os, os.default = os, To
        }(),
        Cs = eo(),
        ts = Uo(),
        ks = Zo();
      class os {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let Cs = [];
          for (let ts of ss)
            if (!0 === ts.postcss ? ts = ts() : ts.postcss && (ts = ts.postcss), "object" === typeof ts && Array.isArray(ts.plugins)) Cs = Cs.concat(ts.plugins);
            else if ("object" === typeof ts && ts.postcssPlugin) Cs.push(ts);
          else if ("function" === typeof ts) Cs.push(ts);
          else {
            if ("object" !== typeof ts || !ts.parse && !ts.stringify) throw new Error(ts + " is not a PostCSS plugin")
          }
          return Cs
        }
        process(ts) {
          let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || ks.parser || ks.stringifier || ks.syntax ? new Cs(this, ts, ks) : new ss(this, ts, ks)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return wo = os, os.default = os, ks.registerProcessor(os), ts.registerProcessor(os), wo
    }
    const mo = fk(function() {
      if (no) return uo;
      no = 1;
      let ss = uk(),
        Cs = Bo(),
        ts = eo(),
        ks = go(),
        os = No(),
        Es = ao(),
        Ps = function() {
          if (So) return Ao;
          So = 1;
          let ss = Bo(),
            Cs = co(),
            ts = Lo(),
            ks = ro(),
            os = Ko(),
            Es = Zo(),
            Ps = Jo();

          function Os(zs, hs) {
            if (Array.isArray(zs)) return zs.map((ss => Os(ss)));
            let {
              inputs: ps,
              ...xs
            } = zs;
            if (ps) {
              hs = [];
              for (let ss of ps) {
                let ts = {
                  ...ss,
                  __proto__: os.prototype
                };
                ts.map && (ts.map = {
                  ...ts.map,
                  __proto__: Cs.prototype
                }), hs.push(ts)
              }
            }
            if (xs.nodes && (xs.nodes = zs.nodes.map((ss => Os(ss, hs)))), xs.source) {
              let {
                inputId: ss,
                ...Cs
              } = xs.source;
              xs.source = Cs, null != ss && (xs.source.input = hs[ss])
            }
            if ("root" === xs.type) return new Es(xs);
            if ("decl" === xs.type) return new ss(xs);
            if ("rule" === xs.type) return new Ps(xs);
            if ("comment" === xs.type) return new ts(xs);
            if ("atrule" === xs.type) return new ks(xs);
            throw new Error("Unknown node type: " + zs.type)
          }
          return Ao = Os, Os.default = Os, Ao
        }(),
        Os = Uo(),
        zs = Wo(),
        hs = Lo(),
        ps = ro(),
        xs = io(),
        Ds = Ko(),
        qs = Yo(),
        fs = Qo(),
        Hs = Jo(),
        Ts = Zo(),
        Ms = Fo();

      function ws() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return 1 === Cs.length && Array.isArray(Cs[0]) && (Cs = Cs[0]), new os(Cs)
      }
      return ws.plugin = function(ss, Cs) {
        let ts, ks = !1;

        function Es() {
          console && console.warn && !ks && (ks = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let ts = Cs(...arguments);
          return ts.postcssPlugin = ss, ts.postcssVersion = (new os).version, ts
        }
        return Object.defineProperty(Es, "postcss", {
          get: () => (ts || (ts = Es()), ts)
        }), Es.process = function(ss, Cs, ts) {
          return ws([Es(ts)]).process(ss, Cs)
        }, Es
      }, ws.stringify = Es, ws.parse = qs, ws.fromJSON = Ps, ws.list = fs, ws.comment = ss => new hs(ss), ws.atRule = ss => new ps(ss), ws.decl = ss => new Cs(ss), ws.rule = ss => new Hs(ss), ws.root = ss => new Ts(ss), ws.document = ss => new Os(ss), ws.CssSyntaxError = ss, ws.Declaration = Cs, ws.p_ = ks, ws.Processor = os, ws.Document = Os, ws.Comment = hs, ws.Warning = zs, ws.AtRule = ps, ws.Result = xs, ws.Input = Ds, ws.Rule = Hs, ws.Root = Ts, ws.Node = Ms, ts.registerPostcss(ws), uo = ws, ws.default = ws, uo
    }());
    mo.stringify, mo.fromJSON, mo.plugin, mo.parse, mo.list, mo.document, mo.comment, mo.atRule, mo.rule, mo.decl, mo.root, mo.CssSyntaxError, mo.Declaration, mo.p_, mo.Processor, mo.Document, mo.Comment, mo.Warning, mo.AtRule, mo.Result, mo.Input, mo.Rule, mo.Root, mo.Node;
    var jo = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(jo || {});

    function sE(ss) {
      const Cs = [];
      for (const ts in ss) {
        const ks = ss[ts];
        if ("string" !== typeof ks) continue;
        const os = EE(ts);
        Cs.push(`${os}: ${ks};`)
      }
      return Cs.join(" ")
    }
    const CE = /-([a-z])/g,
      tE = /^--[a-zA-Z0-9-]+$/,
      kE = ss => tE.test(ss) ? ss : ss.replace(CE, ((ss, Cs) => Cs ? Cs.toUpperCase() : "")),
      oE = /\B([A-Z])/g,
      EE = ss => ss.replace(oE, "-$1").toLowerCase();
    class PE {
      constructor() {
        pk(this, "parentElement", null), pk(this, "parentNode", null), pk(this, "ownerDocument"), pk(this, "firstChild", null), pk(this, "lastChild", null), pk(this, "previousSibling", null), pk(this, "nextSibling", null), pk(this, "ELEMENT_NODE", 1), pk(this, "TEXT_NODE", 3), pk(this, "nodeType"), pk(this, "nodeName"), pk(this, "RRNodeType")
      }
      get childNodes() {
        const ss = [];
        let Cs = this.firstChild;
        for (; Cs;) ss.push(Cs), Cs = Cs.nextSibling;
        return ss
      }
      contains(ss) {
        if (!(ss instanceof PE)) return !1;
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
      insertBefore(ss, Cs) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ss) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class OE extends PE {
      constructor() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        super(Cs), pk(this, "nodeType", 9), pk(this, "nodeName", "#document"), pk(this, "compatMode", "CSS1Compat"), pk(this, "RRNodeType", jo.Document), pk(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ss => ss.RRNodeType === jo.Element && "HTML" === ss.tagName)) || null
      }
      get body() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === jo.Element && "BODY" === ss.tagName))) || null
      }
      get head() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === jo.Element && "HEAD" === ss.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ss) {
        const Cs = ss.RRNodeType;
        if ((Cs === jo.Element || Cs === jo.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === Cs))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Cs===jo.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const ts = TE(this, ss);
        return ts.parentElement = null, ts
      }
      insertBefore(ss, Cs) {
        const ts = ss.RRNodeType;
        if ((ts === jo.Element || ts === jo.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === ts))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${ts===jo.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const ks = ME(this, ss, Cs);
        return ks.parentElement = null, ks
      }
      removeChild(ss) {
        return wE(this, ss)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ss) {
        let Cs;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ss ? Cs = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ss && (Cs = "-//W3C//DTD HTML 4.0 Transitional//EN"), Cs) {
          const ss = this.createDocumentType("html", Cs, "");
          this.open(), this.appendChild(ss)
        }
      }
      createDocument(ss, Cs, ts) {
        return new OE
      }
      createDocumentType(ss, Cs, ts) {
        const ks = new zE(ss, Cs, ts);
        return ks.ownerDocument = this, ks
      }
      createElement(ss) {
        const Cs = new hE(ss);
        return Cs.ownerDocument = this, Cs
      }
      createElementNS(ss, Cs) {
        return this.createElement(Cs)
      }
      createTextNode(ss) {
        const Cs = new DE(ss);
        return Cs.ownerDocument = this, Cs
      }
      createComment(ss) {
        const Cs = new qE(ss);
        return Cs.ownerDocument = this, Cs
      }
      createCDATASection(ss) {
        const Cs = new fE(ss);
        return Cs.ownerDocument = this, Cs
      }
      toString() {
        return "RRDocument"
      }
    }
    class zE extends PE {
      constructor(ss, Cs, ts) {
        super(), pk(this, "nodeType", 10), pk(this, "RRNodeType", jo.DocumentType), pk(this, "name"), pk(this, "publicId"), pk(this, "systemId"), pk(this, "textContent", null), this.name = ss, this.publicId = Cs, this.systemId = ts, this.nodeName = ss
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class hE extends PE {
      constructor(ss) {
        super(), pk(this, "nodeType", 1), pk(this, "RRNodeType", jo.Element), pk(this, "tagName"), pk(this, "attributes", {}), pk(this, "shadowRoot", null), pk(this, "scrollLeft"), pk(this, "scrollTop"), this.tagName = ss.toUpperCase(), this.nodeName = ss.toUpperCase()
      }
      get textContent() {
        let ss = "";
        return this.childNodes.forEach((Cs => ss += Cs.textContent)), ss
      }
      set textContent(ss) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ss))
      }
      get classList() {
        return new HE(this.attributes.class, (ss => {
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
            const Cs = {},
              ts = /:(.+)/;
            return ss.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ss) {
              if (ss) {
                const ks = ss.split(ts);
                ks.length > 1 && (Cs[kE(ks[0].trim())] = ks[1].trim())
              }
            })), Cs
          }(this.attributes.style) : {},
          Cs = /\B([A-Z])/g;
        return ss.setProperty = (ts, ks, os) => {
          if (Cs.test(ts)) return;
          const Es = kE(ts);
          ks ? ss[Es] = ks : delete ss[Es], "important" === os && (ss[Es] += " !important"), this.attributes.style = sE(ss)
        }, ss.removeProperty = ts => {
          if (Cs.test(ts)) return "";
          const ks = kE(ts),
            os = ss[ks] || "";
          return delete ss[ks], this.attributes.style = sE(ss), os
        }, ss
      }
      getAttribute(ss) {
        return void 0 === this.attributes[ss] ? null : this.attributes[ss]
      }
      setAttribute(ss, Cs) {
        this.attributes[ss] = Cs
      }
      setAttributeNS(ss, Cs, ts) {
        this.setAttribute(Cs, ts)
      }
      removeAttribute(ss) {
        delete this.attributes[ss]
      }
      appendChild(ss) {
        return TE(this, ss)
      }
      insertBefore(ss, Cs) {
        return ME(this, ss, Cs)
      }
      removeChild(ss) {
        return wE(this, ss)
      }
      attachShadow(ss) {
        const Cs = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Cs, Cs
      }
      dispatchEvent(ss) {
        return !0
      }
      toString() {
        let ss = "";
        for (const Cs in this.attributes) ss += `${Cs}="${this.attributes[Cs]}" `;
        return `${this.tagName} ${ss}`
      }
    }
    class pE extends hE {
      constructor() {
        super(...arguments), pk(this, "currentTime"), pk(this, "volume"), pk(this, "paused"), pk(this, "muted"), pk(this, "playbackRate"), pk(this, "loop")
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
    class xE extends hE {
      constructor() {
        super(...arguments), pk(this, "tagName", "DIALOG"), pk(this, "nodeName", "DIALOG")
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
    class DE extends PE {
      constructor(ss) {
        super(), pk(this, "nodeType", 3), pk(this, "nodeName", "#text"), pk(this, "RRNodeType", jo.Text), pk(this, "data"), this.data = ss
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
    class qE extends PE {
      constructor(ss) {
        super(), pk(this, "nodeType", 8), pk(this, "nodeName", "#comment"), pk(this, "RRNodeType", jo.Comment), pk(this, "data"), this.data = ss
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
    class fE extends PE {
      constructor(ss) {
        super(), pk(this, "nodeName", "#cdata-section"), pk(this, "nodeType", 4), pk(this, "RRNodeType", jo.CDATA), pk(this, "data"), this.data = ss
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
    class HE {
      constructor(ss, Cs) {
        var ts = this;
        if (pk(this, "onChange"), pk(this, "classes", []), pk(this, "add", (function() {
            for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
            for (const os of Cs) {
              const ss = String(os);
              ts.classes.indexOf(ss) >= 0 || ts.classes.push(ss)
            }
            ts.onChange && ts.onChange(ts.classes.join(" "))
          })), pk(this, "remove", (function() {
            for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
            ts.classes = ts.classes.filter((ss => -1 === Cs.indexOf(ss))), ts.onChange && ts.onChange(ts.classes.join(" "))
          })), ss) {
          const Cs = ss.trim().split(/\s+/);
          this.classes.push(...Cs)
        }
        this.onChange = Cs
      }
    }

    function TE(ss, Cs) {
      return Cs.parentNode && Cs.parentNode.removeChild(Cs), ss.lastChild ? (ss.lastChild.nextSibling = Cs, Cs.previousSibling = ss.lastChild) : (ss.firstChild = Cs, Cs.previousSibling = null), ss.lastChild = Cs, Cs.nextSibling = null, Cs.parentNode = ss, Cs.parentElement = ss, Cs.ownerDocument = ss.ownerDocument, Cs
    }

    function ME(ss, Cs, ts) {
      if (!ts) return TE(ss, Cs);
      if (ts.parentNode !== ss) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Cs === ts || (Cs.parentNode && Cs.parentNode.removeChild(Cs), Cs.previousSibling = ts.previousSibling, ts.previousSibling = Cs, Cs.nextSibling = ts, Cs.previousSibling ? Cs.previousSibling.nextSibling = Cs : ss.firstChild = Cs, Cs.parentElement = ss, Cs.parentNode = ss, Cs.ownerDocument = ss.ownerDocument), Cs
    }

    function wE(ss, Cs) {
      if (Cs.parentNode !== ss) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Cs.previousSibling ? Cs.previousSibling.nextSibling = Cs.nextSibling : ss.firstChild = Cs.nextSibling, Cs.nextSibling ? Cs.nextSibling.previousSibling = Cs.previousSibling : ss.lastChild = Cs.previousSibling, Cs.previousSibling = null, Cs.nextSibling = null, Cs.parentElement = null, Cs.parentNode = null, Cs
    }
    var XE = (ss => (ss[ss.PLACEHOLDER = 0] = "PLACEHOLDER", ss[ss.ELEMENT_NODE = 1] = "ELEMENT_NODE", ss[ss.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ss[ss.TEXT_NODE = 3] = "TEXT_NODE", ss[ss.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ss[ss.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ss[ss.ENTITY_NODE = 6] = "ENTITY_NODE", ss[ss.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ss[ss.COMMENT_NODE = 8] = "COMMENT_NODE", ss[ss.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ss[ss.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ss[ss.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ss))(XE || {});
    const AE = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      SE = {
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
    let uE = null;

    function nE(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cs.mirror || Cs.ownerDocument.mirror;
      ss = function(ss, Cs, ts, ks) {
          var os;
          ts.afterAppend && !uE && (uE = new WeakSet, setTimeout((() => {
            uE = null
          }), 0));
          if (!VE(ss, Cs)) {
            const Es = lE(Cs, ts.mirror, ks);
            null == (os = ss.parentNode) || os.replaceChild(Es, ss), ss = Es
          }
          switch (Cs.RRNodeType) {
            case jo.Document:
              if (!GE(ss, Cs, ts.mirror, ks)) {
                const os = ks.getMeta(Cs);
                os && (ts.mirror.removeNodeFromMap(ss), ss.close(), ss.open(), ts.mirror.add(ss, os), null == uE || uE.add(ss))
              }
              break;
            case jo.Element: {
              const os = ss,
                Es = Cs;
              switch (Es.tagName) {
                case "IFRAME": {
                  const os = ss.contentDocument;
                  if (!os) break;
                  nE(os, Cs.contentDocument, ts, ks);
                  break
                }
              }
              Es.shadowRoot && (os.shadowRoot || os.attachShadow({
                  mode: "open"
                }), vE(os.shadowRoot, Es.shadowRoot, ts, ks)),
                function(ss, Cs, ts) {
                  const ks = ss.attributes,
                    os = Cs.attributes;
                  for (const Ps in os) {
                    const ks = os[Ps],
                      Os = ts.getMeta(Cs);
                    if ((null == Os ? void 0 : Os.isSVG) && AE[Ps]) ss.setAttributeNS(AE[Ps], Ps, ks);
                    else if ("CANVAS" === Cs.tagName && "rr_dataURL" === Ps) {
                      const Cs = document.createElement("img");
                      Cs.src = ks, Cs.onload = () => {
                        const ts = ss.getContext("2d");
                        ts && ts.drawImage(Cs, 0, 0, Cs.width, Cs.height)
                      }
                    } else {
                      if ("IFRAME" === Cs.tagName && "srcdoc" === Ps) continue;
                      try {
                        ss.setAttribute(Ps, ks)
                      } catch (Es) {
                        console.warn(Es)
                      }
                    }
                  }
                  for (const {
                      name: Ps
                    }
                    of Array.from(ks)) Ps in os || ss.removeAttribute(Ps);
                  Cs.scrollLeft && (ss.scrollLeft = Cs.scrollLeft), Cs.scrollTop && (ss.scrollTop = Cs.scrollTop)
                }(os, Es, ks);
              break
            }
          }
          return ss
        }(ss, Cs, ts, ks), vE(ss, Cs, ts, ks),
        function(ss, Cs, ts) {
          var ks;
          switch (Cs.RRNodeType) {
            case jo.Document: {
              const ss = Cs.scrollData;
              ss && ts.applyScroll(ss, !0);
              break
            }
            case jo.Element: {
              const ks = ss,
                Es = Cs;
              switch (Es.scrollData && ts.applyScroll(Es.scrollData, !0), Es.inputData && ts.applyInput(Es.inputData), Es.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Cs = ss,
                    ts = Es;
                  void 0 !== ts.paused && (ts.paused ? Cs.pause() : Cs.play()), void 0 !== ts.muted && (Cs.muted = ts.muted), void 0 !== ts.volume && (Cs.volume = ts.volume), void 0 !== ts.currentTime && (Cs.currentTime = ts.currentTime), void 0 !== ts.playbackRate && (Cs.playbackRate = ts.playbackRate), void 0 !== ts.loop && (Cs.loop = ts.loop);
                  break
                }
                case "CANVAS": {
                  const os = Cs;
                  if (null !== os.rr_dataURL) {
                    const ss = document.createElement("img");
                    ss.onload = () => {
                      const Cs = ks.getContext("2d");
                      Cs && Cs.drawImage(ss, 0, 0, ss.width, ss.height)
                    }, ss.src = os.rr_dataURL
                  }
                  os.canvasMutations.forEach((Cs => ts.applyCanvas(Cs.event, Cs.mutation, ss)));
                  break
                }
                case "STYLE": {
                  const ss = ks.sheet;
                  ss && Cs.rules.forEach((Cs => ts.applyStyleSheetMutation(Cs, ss)));
                  break
                }
                case "DIALOG": {
                  const ss = ks,
                    Cs = Es,
                    ts = ss.open,
                    Ps = ss.matches("dialog:modal"),
                    Os = Cs.open,
                    zs = Cs.isModal,
                    hs = Ps !== zs,
                    ps = ts !== Os;
                  if ((hs || ts && ps) && ss.close(), Os && (ps || hs)) try {
                    zs ? ss.showModal() : ss.show()
                  } catch (os) {
                    console.warn(os)
                  }
                  break
                }
              }
              break
            }
            case jo.Text:
            case jo.Comment:
            case jo.CDATA:
              ss.textContent !== Cs.data && (ss.textContent = Cs.data)
          }(null == uE ? void 0 : uE.has(ss)) && (uE.delete(ss), null == (ks = ts.afterAppend) || ks.call(ts, ss, ts.mirror.getId(ss)))
        }(ss, Cs, ts)
    }

    function vE(ss, Cs, ts, ks) {
      const os = Array.from(ss.childNodes),
        Es = Cs.childNodes;
      if (0 === os.length && 0 === Es.length) return;
      let Ps, Os, zs = 0,
        hs = os.length - 1,
        ps = 0,
        xs = Es.length - 1,
        Ds = os[zs],
        qs = os[hs],
        fs = Es[ps],
        Hs = Es[xs];
      for (; zs <= hs && ps <= xs;)
        if (void 0 === Ds) Ds = os[++zs];
        else if (void 0 === qs) qs = os[--hs];
      else if (GE(Ds, fs, ts.mirror, ks)) Ds = os[++zs], fs = Es[++ps];
      else if (GE(qs, Hs, ts.mirror, ks)) qs = os[--hs], Hs = Es[--xs];
      else if (GE(Ds, Hs, ts.mirror, ks)) {
        try {
          ss.insertBefore(Ds, qs.nextSibling)
        } catch (ws) {
          console.warn(ws)
        }
        Ds = os[++zs], Hs = Es[--xs]
      } else if (GE(qs, fs, ts.mirror, ks)) {
        try {
          ss.insertBefore(qs, Ds)
        } catch (ws) {
          console.warn(ws)
        }
        qs = os[--hs], fs = Es[++ps]
      } else {
        if (!Ps) {
          Ps = {};
          for (let ss = zs; ss <= hs; ss++) {
            const Cs = os[ss];
            Cs && ts.mirror.hasNode(Cs) && (Ps[ts.mirror.getId(Cs)] = ss)
          }
        }
        Os = Ps[ks.getId(fs)];
        const Cs = os[Os];
        if (void 0 !== Os && Cs && GE(Cs, fs, ts.mirror, ks)) {
          try {
            ss.insertBefore(Cs, Ds)
          } catch (ws) {
            console.warn(ws)
          }
          os[Os] = void 0
        } else {
          const Cs = lE(fs, ts.mirror, ks);
          "#document" === ss.nodeName && Ds && (Cs.nodeType === Cs.DOCUMENT_TYPE_NODE && Ds.nodeType === Ds.DOCUMENT_TYPE_NODE || Cs.nodeType === Cs.ELEMENT_NODE && Ds.nodeType === Ds.ELEMENT_NODE) && (ss.removeChild(Ds), ts.mirror.removeNodeFromMap(Ds), Ds = os[++zs]);
          try {
            ss.insertBefore(Cs, Ds || null)
          } catch (ws) {
            console.warn(ws)
          }
        }
        fs = Es[++ps]
      }
      if (zs > hs) {
        const Cs = Es[xs + 1];
        let os = null;
        for (Cs && (os = ts.mirror.RPs(ks.getId(Cs))); ps <= xs; ++ps) {
          const Cs = lE(Es[ps], ts.mirror, ks);
          try {
            ss.insertBefore(Cs, os)
          } catch (ws) {
            console.warn(ws)
          }
        }
      } else if (ps > xs)
        for (; zs <= hs; zs++) {
          const Cs = os[zs];
          if (Cs && Cs.parentNode === ss) try {
            ss.removeChild(Cs), ts.mirror.removeNodeFromMap(Cs)
          } catch (ws) {
            console.warn(ws)
          }
        }
      let Ts = ss.firstChild,
        Ms = Cs.firstChild;
      for (; null !== Ts && null !== Ms;) nE(Ts, Ms, ts, ks), Ts = Ts.nextSibling, Ms = Ms.nextSibling
    }

    function lE(ss, Cs, ts) {
      const ks = ts.getId(ss),
        os = ts.getMeta(ss);
      let Es = null;
      if (ks > -1 && (Es = Cs.RPs(ks)), null !== Es && VE(Es, ss)) return Es;
      switch (ss.RRNodeType) {
        case jo.Document:
          Es = new Document;
          break;
        case jo.DocumentType:
          Es = document.implementation.createDocumentType(ss.name, ss.publicId, ss.systemId);
          break;
        case jo.Element: {
          let Cs = ss.tagName.toLowerCase();
          Cs = SE[Cs] || Cs, Es = os && "isSVG" in os && (null == os ? void 0 : os.isSVG) ? document.createElementNS(AE.svg, Cs) : document.createElement(ss.tagName);
          break
        }
        case jo.Text:
          Es = document.createTextNode(ss.data);
          break;
        case jo.Comment:
          Es = document.createComment(ss.data);
          break;
        case jo.CDATA:
          Es = document.createCDATASection(ss.data)
      }
      os && Cs.add(Es, {
        ...os
      });
      try {
        null == uE || uE.add(Es)
      } catch (Ps) {}
      return Es
    }

    function VE(ss, Cs) {
      return ss.nodeType === Cs.nodeType && (ss.nodeType !== ss.ELEMENT_NODE || ss.tagName.toUpperCase() === Cs.tagName)
    }

    function GE(ss, Cs, ts, ks) {
      const os = ts.getId(ss),
        Es = ks.getId(Cs);
      return -1 !== os && os === Es && VE(ss, Cs)
    }
    class aE extends OE {
      constructor(ss) {
        super(), pk(this, "UNSERIALIZED_STARTING_ID", -2), pk(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), pk(this, "mirror", new rE), pk(this, "scrollData", null), ss && (this.mirror = ss)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ss, Cs, ts) {
        return new aE
      }
      createDocumentType(ss, Cs, ts) {
        const ks = new FE(ss, Cs, ts);
        return ks.ownerDocument = this, ks
      }
      createElement(ss) {
        const Cs = ss.toUpperCase();
        let ts;
        switch (Cs) {
          case "AUDIO":
          case "VIDEO":
            ts = new bE(Cs);
            break;
          case "IFRAME":
            ts = new LE(Cs, this.mirror);
            break;
          case "CANVAS":
            ts = new KE(Cs);
            break;
          case "STYLE":
            ts = new RE(Cs);
            break;
          case "DIALOG":
            ts = new cE(Cs);
            break;
          default:
            ts = new BE(Cs)
        }
        return ts.ownerDocument = this, ts
      }
      createComment(ss) {
        const Cs = new UE(ss);
        return Cs.ownerDocument = this, Cs
      }
      createCDATASection(ss) {
        const Cs = new yE(ss);
        return Cs.ownerDocument = this, Cs
      }
      createTextNode(ss) {
        const Cs = new gE(ss);
        return Cs.ownerDocument = this, Cs
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const FE = zE;
    class BE extends hE {
      constructor() {
        super(...arguments), pk(this, "inputData", null), pk(this, "scrollData", null)
      }
    }
    class bE extends pE {}
    class cE extends xE {}
    class KE extends BE {
      constructor() {
        super(...arguments), pk(this, "rr_dataURL", null), pk(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class RE extends BE {
      constructor() {
        super(...arguments), pk(this, "rules", [])
      }
    }
    class LE extends BE {
      constructor(ss, Cs) {
        super(ss), pk(this, "contentDocument", new aE), this.contentDocument.mirror = Cs
      }
    }
    const gE = DE,
      UE = qE,
      yE = fE;

    function WE(ss, Cs, ts, ks) {
      let os;
      switch (ss.nodeType) {
        case XE.DOCUMENT_NODE:
          ks && "IFRAME" === ks.nodeName ? os = ks.contentDocument : (os = Cs, os.compatMode = ss.compatMode);
          break;
        case XE.DOCUMENT_TYPE_NODE: {
          const ts = ss;
          os = Cs.createDocumentType(ts.name, ts.publicId, ts.systemId);
          break
        }
        case XE.ELEMENT_NODE: {
          const ts = ss,
            ks = (Es = ts) instanceof HTMLFormElement ? "FORM" : Es.tagName.toUpperCase();
          os = Cs.createElement(ks);
          const Ps = os;
          for (const {
              name: ss,
              value: Cs
            }
            of Array.from(ts.attributes)) Ps.attributes[ss] = Cs;
          ts.scrollLeft && (Ps.scrollLeft = ts.scrollLeft), ts.scrollTop && (Ps.scrollTop = ts.scrollTop);
          break
        }
        case XE.TEXT_NODE:
          os = Cs.createTextNode(ss.textContent || "");
          break;
        case XE.CDATA_SECTION_NODE:
          os = Cs.createCDATASection(ss.data);
          break;
        case XE.COMMENT_NODE:
          os = Cs.createComment(ss.textContent || "");
          break;
        case XE.DOCUMENT_FRAGMENT_NODE:
          os = ks.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Es;
      let Ps = ts.getMeta(ss);
      return Cs instanceof aE && (Ps || (Ps = ZE(os, Cs.unserializedId), ts.add(ss, Ps)), Cs.mirror.add(os, {
        ...Ps
      })), os
    }

    function iE(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new qk,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new aE;
      return function ss(ks, os) {
        const Es = WE(ks, ts, Cs, os);
        if (null !== Es)
          if ("IFRAME" !== (null == os ? void 0 : os.nodeName) && ks.nodeType !== XE.DOCUMENT_FRAGMENT_NODE && (null == os || os.appendChild(Es), Es.parentNode = os, Es.parentElement = os), "IFRAME" === ks.nodeName) {
            const Cs = ks.contentDocument;
            Cs && ss(Cs, Es)
          } else ks.nodeType !== XE.DOCUMENT_NODE && ks.nodeType !== XE.ELEMENT_NODE && ks.nodeType !== XE.DOCUMENT_FRAGMENT_NODE || (ks.nodeType === XE.ELEMENT_NODE && ks.shadowRoot && ss(ks.shadowRoot, Es), ks.childNodes.forEach((Cs => ss(Cs, Es))))
      }(ss, null), ts
    }
    class rE {
      constructor() {
        pk(this, "idNodeMap", new Map), pk(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var Cs;
        if (!ss) return -1;
        return (null == (Cs = this.getMeta(ss)) ? void 0 : Cs.id) ?? -1
      }
      RPs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const Cs = this.getId(ss);
        this.idNodeMap.delete(Cs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, Cs) {
        const ts = Cs.id;
        this.idNodeMap.set(ts, ss), this.nodeMetaMap.set(ss, Cs)
      }
      replace(ss, Cs) {
        const ts = this.RPs(ss);
        if (ts) {
          const ss = this.nodeMetaMap.get(ts);
          ss && this.nodeMetaMap.set(Cs, ss)
        }
        this.idNodeMap.set(ss, Cs)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ZE(ss, Cs) {
      switch (ss.RRNodeType) {
        case jo.Document:
          return {
            id: Cs, type: ss.RRNodeType, childNodes: []
          };
        case jo.DocumentType: {
          const ts = ss;
          return {
            id: Cs,
            type: ss.RRNodeType,
            name: ts.name,
            publicId: ts.publicId,
            systemId: ts.systemId
          }
        }
        case jo.Element:
          return {
            id: Cs, type: ss.RRNodeType, tagName: ss.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case jo.Text:
        case jo.Comment:
          return {
            id: Cs, type: ss.RRNodeType, textContent: ss.textContent || ""
          };
        case jo.CDATA:
          return {
            id: Cs, type: ss.RRNodeType, textContent: ""
          }
      }
    }
    const QE = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      JE = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      IE = {},
      YE = {};

    function dE(ss) {
      if (IE[ss]) return IE[ss];
      const Cs = globalThis[ss],
        ts = Cs.prototype,
        ks = ss in QE ? QE[ss] : void 0,
        os = Boolean(ks && ks.every((ss => {
          var Cs, ks;
          return Boolean(null == (ks = null == (Cs = Object.getOwnPropertyDescriptor(ts, ss)) ? void 0 : Cs.get) ? void 0 : ks.toString().includes("[native code]"))
        }))),
        Es = ss in JE ? JE[ss] : void 0,
        Ps = Boolean(Es && Es.every((ss => {
          var Cs;
          return "function" === typeof ts[ss] && (null == (Cs = ts[ss]) ? void 0 : Cs.toString().includes("[native code]"))
        })));
      if (os && Ps && !globalThis.Zone) return IE[ss] = Cs.prototype, Cs.prototype;
      try {
        const ks = document.createElement("iframe");
        ks.style.display = "none", document.body.appendChild(ks);
        const os = ks.contentWindow;
        if (!os) return Cs.prototype;
        const Es = os[ss].prototype;
        if (!Es) return ks.remove(), ts;
        const Ps = navigator.userAgent;
        return Ps.includes("Safari") && !Ps.includes("Chrome") ? (ks.classList.add("rr-block"), ks.setAttribute("__rrwebUntaintedMutationObserver", ""), YE[ss] = () => ks.remove()) : ks.remove(), IE[ss] = Es
      } catch {
        return ts
      }
    }
    const eE = {};

    function NE(ss, Cs, ts) {
      var ks, os;
      const Es = null == (ks = eE[ss]) ? void 0 : ks[ts];
      if (Es) return Es.call(Cs);
      const Ps = dE(ss),
        Os = null == (os = Object.getOwnPropertyDescriptor(Ps, ts)) ? void 0 : os.get;
      return Os ? ((eE[ss] || (eE[ss] = {}))[ts] = Os, Os.call(Cs)) : Cs[ts]
    }
    const mE = {};

    function jE(ss, Cs, ts) {
      const ks = `${ss}.${String(ts)}`;
      if (mE[ks]) return mE[ks].bind(Cs);
      const os = dE(ss)[ts];
      return "function" !== typeof os ? Cs[ts] : (mE[ks] = os, os.bind(Cs))
    }

    function sP() {
      return [dE("MutationObserver").constructor, YE.MutationObserver ?? (() => {})]
    }
    let CP = Date.now;

    function tP(ss, Cs, ts) {
      try {
        if (!(Cs in ss)) return () => {};
        const ks = ss[Cs],
          os = ts(ks);
        return "function" === typeof os && (os.prototype = os.prototype || {}, Object.defineProperties(os, {
          __rrweb_original__: {
            enumerable: !1,
            value: ks
          }
        })), ss[Cs] = os, () => {
          ss[Cs] = ks
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (CP = () => (new Date).getTime());
    const kP = {
      ownerDocument: function(ss) {
        return NE("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return NE("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return NE("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return NE("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return NE("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return NE("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return NE("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return NE("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return NE("Node", ss, "previousSibling")
      },
      contains: function(ss, Cs) {
        return jE("Node", ss, "contains")(Cs)
      },
      getRootNode: function(ss) {
        return jE("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? NE("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? NE("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, Cs) {
        return NE("Element", ss, "querySelector")(Cs)
      },
      querySelectorAll: function(ss, Cs) {
        return NE("Element", ss, "querySelectorAll")(Cs)
      },
      nowTimestamp: CP,
      mutationObserverCtor: sP,
      patch: tP
    };

    function oP(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const ks = {
        capture: !0,
        passive: !0
      };
      return ts.addEventListener(ss, Cs, ks), () => ts.removeEventListener(ss, Cs, ks)
    }
    const EP = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let PP = {
      map: {},
      getId: () => (console.error(EP), -1),
      RPs: () => (console.error(EP), null),
      removeNodeFromMap() {
        console.error(EP)
      },
      has: () => (console.error(EP), !1),
      reset() {
        console.error(EP)
      }
    };

    function OP(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        ks = null,
        os = 0;
      return function() {
        for (var Es = arguments.length, Ps = new Array(Es), Os = 0; Os < Es; Os++) Ps[Os] = arguments[Os];
        const zs = Date.now();
        os || !1 !== ts.leading || (os = zs);
        const hs = Cs - (zs - os),
          ps = this;
        hs <= 0 || hs > Cs ? (ks && (clearTimeout(ks), ks = null), os = zs, ss.apply(ps, Ps)) : ks || !1 === ts.trailing || (ks = setTimeout((() => {
          os = !1 === ts.leading ? 0 : Date.now(), ks = null, ss.apply(ps, Ps)
        }), hs))
      }
    }

    function zP(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Es = os.Object.getOwnPropertyDescriptor(ss, Cs);
      return os.Object.defineProperty(ss, Cs, ks ? ts : {
        set(ss) {
          setTimeout((() => {
            ts.set.call(this, ss)
          }), 0), Es && Es.set && Es.set.call(this, ss)
        }
      }), () => zP(ss, Cs, Es || {}, !0)
    }

    function hP(ss) {
      var Cs, ts, ks, os;
      const Es = ss.document;
      return {
        left: Es.scrollingElement ? Es.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Es.documentElement.scrollLeft || (null == Es ? void 0 : Es.body) && (null == (Cs = kP.parentElement(Es.body)) ? void 0 : Cs.scrollLeft) || (null == (ts = null == Es ? void 0 : Es.body) ? void 0 : ts.scrollLeft) || 0,
        top: Es.scrollingElement ? Es.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Es ? void 0 : Es.documentElement.scrollTop) || (null == Es ? void 0 : Es.body) && (null == (ks = kP.parentElement(Es.body)) ? void 0 : ks.scrollTop) || (null == (os = null == Es ? void 0 : Es.body) ? void 0 : os.scrollTop) || 0
      }
    }

    function pP() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function xP() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function DP(ss) {
      if (!ss) return null;
      return ss.nodeType === ss.ELEMENT_NODE ? ss : kP.parentElement(ss)
    }

    function qP(ss, Cs, ts, ks) {
      if (!ss) return !1;
      const os = DP(ss);
      if (!os) return !1;
      try {
        if ("string" === typeof Cs) {
          if (os.classList.contains(Cs)) return !0;
          if (ks && null !== os.closest("." + Cs)) return !0
        } else if (EC(os, Cs, ks)) return !0
      } catch (Es) {}
      if (ts) {
        if (os.matches(ts)) return !0;
        if (ks && null !== os.closest(ts)) return !0
      }
      return !1
    }

    function fP(ss, Cs) {
      return -1 !== Cs.getId(ss)
    }

    function HP(ss, Cs, ts) {
      return !("TITLE" !== ss.tagName || !ts.headTitleMutations) || -2 === Cs.getId(ss)
    }

    function TP(ss, Cs) {
      if (Ss(ss)) return !1;
      const ts = Cs.getId(ss);
      if (!Cs.has(ts)) return !0;
      const ks = kP.parentNode(ss);
      return (!ks || ks.nodeType !== ss.DOCUMENT_NODE) && (!ks || TP(ks, Cs))
    }

    function MP(ss) {
      return Boolean(ss.changedTouches)
    }

    function wP() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function XP(ss) {
      const Cs = {},
        ts = (ss, ts) => {
          const ks = {
            value: ss,
            parent: ts,
            children: []
          };
          return Cs[ss.node.id] = ks, ks
        },
        ks = [];
      for (const os of ss) {
        const {
          nextId: ss,
          parentId: Es
        } = os;
        if (ss && ss in Cs) {
          const Es = Cs[ss];
          if (Es.parent) {
            const ss = Es.parent.children.indexOf(Es);
            Es.parent.children.splice(ss, 0, ts(os, Es.parent))
          } else {
            const ss = ks.indexOf(Es);
            ks.splice(ss, 0, ts(os, null))
          }
        } else if (Es in Cs) {
          const ss = Cs[Es];
          ss.children.push(ts(os, ss))
        } else ks.push(ts(os, null))
      }
      return ks
    }

    function AP(ss, Cs) {
      Cs(ss.value);
      for (let ts = ss.children.length - 1; ts >= 0; ts--) AP(ss.children[ts], Cs)
    }

    function SP(ss, Cs) {
      return Boolean("IFRAME" === ss.nodeName && Cs.getMeta(ss))
    }

    function uP(ss, Cs) {
      return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && Cs.getMeta(ss))
    }

    function nP(ss, Cs) {
      var ts, ks;
      const os = null == (ks = null == (ts = ss.ownerDocument) ? void 0 : ts.defaultView) ? void 0 : ks.frameElement;
      if (!os || os === Cs) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Es = os.getBoundingClientRect(),
        Ps = nP(os, Cs),
        Os = Es.height / os.clientHeight;
      return {
        x: Es.x * Ps.relativeScale + Ps.x,
        y: Es.y * Ps.relativeScale + Ps.y,
        relativeScale: Os,
        absoluteScale: Ps.absoluteScale * Os
      }
    }

    function vP(ss) {
      return !!ss && (ss instanceof PE && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(kP.shadowRoot(ss)))
    }

    function lP(ss, Cs) {
      const ts = null == ss ? void 0 : ss[Cs[0]];
      return ts ? 1 === Cs.length ? ts : lP(ts.cssRules, Cs.slice(1)) : null
    }

    function VP(ss) {
      const Cs = [...ss],
        ts = Cs.pop();
      return {
        positions: Cs,
        index: ts
      }
    }

    function GP(ss) {
      const Cs = new Set,
        ts = [];
      for (let ks = ss.length; ks--;) {
        const os = ss[ks];
        Cs.has(os.id) || (ts.push(os), Cs.add(os.id))
      }
      return ts
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (PP = new Proxy(PP, {
      get: (ss, Cs, ts) => ("map" === Cs && console.error(EP), Reflect.get(ss, Cs, ts))
    }));
    class aP {
      constructor() {
        Es(this, "id", 1), Es(this, "styleIDMap", new WeakMap), Es(this, "idStyleMap", new Map)
      }
      getId(ss) {
        return this.styleIDMap.get(ss) ?? -1
      }
      has(ss) {
        return this.styleIDMap.has(ss)
      }
      add(ss, Cs) {
        if (this.has(ss)) return this.getId(ss);
        let ts;
        return ts = void 0 === Cs ? this.id++ : Cs, this.styleIDMap.set(ss, ts), this.idStyleMap.set(ts, ss), ts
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

    function FP(ss) {
      var Cs;
      let ts = null;
      return "getRootNode" in ss && (null == (Cs = kP.getRootNode(ss)) ? void 0 : Cs.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && kP.host(kP.getRootNode(ss)) && (ts = kP.host(kP.getRootNode(ss))), ts
    }

    function BP(ss) {
      let Cs, ts = ss;
      for (; Cs = FP(ts);) ts = Cs;
      return ts
    }

    function bP(ss) {
      const Cs = kP.ownerDocument(ss);
      if (!Cs) return !1;
      const ts = BP(ss);
      return kP.contains(Cs, ts)
    }

    function cP(ss) {
      const Cs = kP.ownerDocument(ss);
      return !!Cs && (kP.contains(Cs, ss) || bP(ss))
    }
    Symbol.toStringTag;
    var KP = (ss => (ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss[ss.Asset = 7] = "Asset", ss))(KP || {}),
      RP = (ss => (ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss))(RP || {}),
      LP = (ss => (ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss))(LP || {}),
      gP = (ss => (ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss))(gP || {}),
      UP = (ss => (ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss))(UP || {}),
      yP = (ss => (ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss))(yP || {}),
      WP = (ss => (ss.Start = "start", ss.Pause = "pause", ss.Resume = "resume", ss.Resize = "resize", ss.Finish = "finish", ss.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ss.LoadStylesheetStart = "load-stylesheet-start", ss.LoadStylesheetEnd = "load-stylesheet-end", ss.SkipStart = "skip-start", ss.SkipEnd = "skip-end", ss.MouseInteraction = "mouse-interaction", ss.EventCast = "event-cast", ss.CustomEvent = "custom-event", ss.Flush = "flush", ss.StateChange = "state-change", ss.PlayBack = "play-back", ss.Destroy = "destroy", ss))(WP || {}),
      iP = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(iP || {});
    const rP = (ss, Cs) => `${ss}@${Cs}`;
    class ZP {
      constructor() {
        Es(this, "frozen", !1), Es(this, "locked", !1), Es(this, "texts", []), Es(this, "attributes", []), Es(this, "attributeMap", new WeakMap), Es(this, "removes", []), Es(this, "mapRemoves", []), Es(this, "movedMap", {}), Es(this, "addedSet", new Set), Es(this, "movedSet", new Set), Es(this, "droppedSet", new Set), Es(this, "removesSubTreeCache", new Set), Es(this, "mutationCb"), Es(this, "blockClass"), Es(this, "blockSelector"), Es(this, "maskTextClass"), Es(this, "maskTextSelector"), Es(this, "inlineStylesheet"), Es(this, "maskInputOptions"), Es(this, "maskTextFn"), Es(this, "maskInputFn"), Es(this, "keepIframeSrcFn"), Es(this, "recordCanvas"), Es(this, "inlineImages"), Es(this, "slimDOMOptions"), Es(this, "dataURLOptions"), Es(this, "doc"), Es(this, "mirror"), Es(this, "iframeManager"), Es(this, "stylesheetManager"), Es(this, "shadowDomManager"), Es(this, "canvasManager"), Es(this, "processedNodeManager"), Es(this, "unattachedDoc"), Es(this, "processMutations", (ss => {
          ss.forEach(this.processMutation), this.emit()
        })), Es(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ss = [],
            Cs = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const xs of this.movedSet) {
            const ss = kP.parentNode(xs);
            this.removesSubTreeCache.has(ss) && !this.movedSet.has(ss) || this.addedSet.add(xs)
          }
          let ts = null,
            ks = null,
            os = -1,
            Es = null,
            Ps = !1;
          const Os = new Set,
            zs = this.addedSet.values();
          let hs = zs.next();
          for (; this.addedSet.size;) {
            if (null !== ts && this.addedSet.has(kP.previousSibling(ts))) Es = ts, ts = kP.previousSibling(ts);
            else {
              for (this.addedSet.has(hs.value) || (hs = zs.next()), ts = hs.value; ks = kP.parentNode(ts), this.addedSet.has(ks);) ts = ks;
              if (Os.has(ks)) ks = null;
              else if (ks) {
                if (cP(ks) ? (Ps = JP(this.droppedSet, ks) || this.removesSubTreeCache.has(ks), Ps && JP(this.movedSet, ts) && (Ps = !1)) : Ps = !0, this.addedSet.has(kP.lastChild(ks))) ts = kP.lastChild(ks), Es = null;
                else
                  for (; Es = kP.nextSibling(ts), this.addedSet.has(Es);) ts = Es;
                if (os = Ss(ks) ? this.mirror.getId(FP(ts)) : this.mirror.getId(ks), -1 === os && ks.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ss = kP.host(ks);
                  os = this.mirror.getId(ss)
                }
              }
            }
            if (this.addedSet.delete(ts), !ks || -1 === os) {
              Os.add(ts);
              continue
            }
            if (Ps) {
              this.droppedSet.add(ts);
              continue
            }
            let ps = !1;
            if (ts.nodeType === Node.TEXT_NODE) {
              const ss = ks.tagName;
              if ("TEXTAREA" === ss) continue;
              "STYLE" === ss && Cs.has(os) && (ps = !0)
            }
            let xs = Es ? this.mirror.getId(Es) : null;
            for (; - 2 === xs;) Es = Es && kP.nextSibling(Es), xs = Es && this.mirror.getId(Es);
            if (-1 === xs) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Es), ts = null;
              continue
            }
            const Ds = pC(ts, {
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
                SP(ss, this.mirror) && this.iframeManager.addIframe(ss), uP(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), vP(ts) && this.shadowDomManager.addShadowRoot(kP.shadowRoot(ts), this.doc)
              },
              onIframeLoad: (ss, Cs) => {
                this.iframeManager.attachIframe(ss, Cs), this.shadowDomManager.observeAttachShadow(ss)
              },
              onStylesheetLoad: (ss, Cs) => {
                this.stylesheetManager.attachLinkElement(ss, Cs)
              },
              cssCaptured: ps
            });
            Ds && (ss.push({
              parentId: os,
              nextId: xs,
              node: Ds
            }), Cs.add(Ds.id))
          }
          const ps = {
            texts: this.texts.map((ss => {
              const Cs = ss.node,
                ts = kP.parentNode(Cs);
              return ts && "TEXTAREA" === ts.tagName && this.genTextAreaValueMutation(ts), {
                id: this.mirror.getId(Cs),
                value: ss.value
              }
            })).filter((ss => !Cs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            attributes: this.attributes.map((ss => {
              const {
                attributes: Cs
              } = ss;
              if ("string" === typeof Cs.style) {
                const ts = JSON.stringify(ss.styleDiff),
                  ks = JSON.stringify(ss._unchangedStyles);
                ts.length < Cs.style.length && (ts + ks).split("var(").length === Cs.style.split("var(").length && (Cs.style = ss.styleDiff)
              }
              return {
                id: this.mirror.getId(ss.node),
                attributes: Cs
              }
            })).filter((ss => !Cs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            removes: this.removes,
            adds: ss
          };
          (ps.texts.length || ps.attributes.length || ps.removes.length || ps.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(ps))
        })), Es(this, "genTextAreaValueMutation", (ss => {
          let Cs = this.attributeMap.get(ss);
          Cs || (Cs = {
            node: ss,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Cs), this.attributeMap.set(ss, Cs));
          const ts = Array.from(kP.childNodes(ss), (ss => kP.textContent(ss) || "")).join("");
          Cs.attributes.value = Gs({
            element: ss,
            maskInputOptions: this.maskInputOptions,
            tagName: ss.tagName,
            type: Bs(ss),
            value: ts,
            maskInputFn: this.maskInputFn
          })
        })), Es(this, "processMutation", (ss => {
          if (!HP(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
            case "characterData": {
              const Cs = kP.textContent(ss.target);
              qP(ss.target, this.blockClass, this.blockSelector, !1) || Cs === ss.oldValue || this.texts.push({
                value: PC(ss.target, this.maskTextClass, this.maskTextSelector, !0) && Cs ? this.maskTextFn ? this.maskTextFn(Cs, DP(ss.target)) : Cs.replace(/[\S]/g, "*") : Cs,
                node: ss.target
              });
              break
            }
            case "attributes": {
              const ts = ss.target,
                ks = as(ts.tagName);
              let os = ss.attributeName,
                Es = ss.target.getAttribute(os);
              if ("value" === os) {
                const ss = Bs(ts);
                Es = Gs({
                  element: ts,
                  maskInputOptions: this.maskInputOptions,
                  tagName: ts.tagName,
                  type: ss,
                  value: Es,
                  maskInputFn: this.maskInputFn
                })
              }
              if (qP(ss.target, this.blockClass, this.blockSelector, !1) || Es === ss.oldValue) return;
              let Ps = this.attributeMap.get(ss.target);
              if ("iframe" === ks && "src" === os && !this.keepIframeSrcFn(Es)) {
                if (ts.contentDocument) return;
                os = "rr_src"
              }
              if (Ps || (Ps = {
                  node: ss.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Ps), this.attributeMap.set(ss.target, Ps)), "type" === os && "input" === ks && "password" === (ss.oldValue || "").toLowerCase() && ts.setAttribute("data-rr-is-password", "true"), !oC(ks, os))
                if (Ps.attributes[os] = kC(this.doc, ks, as(os), Es), "style" === os) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Cs) {
                    this.unattachedDoc = this.doc
                  }
                  const ks = this.unattachedDoc.createElement("span");
                  ss.oldValue && ks.setAttribute("style", ss.oldValue);
                  for (const ss of Array.from(ts.style)) {
                    const Cs = ts.style.getPropertyValue(ss),
                      os = ts.style.getPropertyPriority(ss);
                    Cs !== ks.style.getPropertyValue(ss) || os !== ks.style.getPropertyPriority(ss) ? Ps.styleDiff[ss] = "" === os ? Cs : [Cs, os] : Ps._unchangedStyles[ss] = [Cs, os]
                  }
                  for (const ss of Array.from(ks.style)) "" === ts.style.getPropertyValue(ss) && (Ps.styleDiff[ss] = !1)
                } else "open" === os && "DIALOG" === ts.tagName && (ts.matches("dialog:modal") ? Ps.attributes.rr_open_mode = "modal" : Ps.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (qP(ss.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
              ss.addedNodes.forEach((Cs => this.genAdds(Cs, ss.target))), ss.removedNodes.forEach((Cs => {
                const ts = this.mirror.getId(Cs),
                  ks = Ss(ss.target) ? this.mirror.getId(kP.host(ss.target)) : this.mirror.getId(ss.target);
                qP(ss.target, this.blockClass, this.blockSelector, !1) || HP(Cs, this.mirror, this.slimDOMOptions) || !fP(Cs, this.mirror) || (this.addedSet.has(Cs) ? (QP(this.addedSet, Cs), this.droppedSet.add(Cs)) : this.addedSet.has(ss.target) && -1 === ts || TP(ss.target, this.mirror) || (this.movedSet.has(Cs) && this.movedMap[rP(ts, ks)] ? QP(this.movedSet, Cs) : (this.removes.push({
                  parentId: ks,
                  id: ts,
                  isShadow: !(!Ss(ss.target) || !us(ss.target)) || void 0
                }), function(ss, Cs) {
                  const ts = [ss];
                  for (; ts.length;) {
                    const ss = ts.pop();
                    Cs.has(ss) || (Cs.add(ss), kP.childNodes(ss).forEach((ss => ts.push(ss))))
                  }
                }(Cs, this.removesSubTreeCache))), this.mapRemoves.push(Cs))
              }))
          }
        })), Es(this, "genAdds", ((ss, Cs) => {
          if (!this.processedNodeManager.inOtherBuffer(ss, this) && !this.addedSet.has(ss) && !this.movedSet.has(ss)) {
            if (this.mirror.hasNode(ss)) {
              if (HP(ss, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ss);
              let ts = null;
              Cs && this.mirror.hasNode(Cs) && (ts = this.mirror.getId(Cs)), ts && -1 !== ts && (this.movedMap[rP(this.mirror.getId(ss), ts)] = !0)
            } else this.addedSet.add(ss), this.droppedSet.delete(ss);
            qP(ss, this.blockClass, this.blockSelector, !1) || (kP.childNodes(ss).forEach((ss => this.genAdds(ss))), vP(ss) && kP.childNodes(kP.shadowRoot(ss)).forEach((Cs => {
              this.processedNodeManager.add(Cs, this), this.genAdds(Cs, ss)
            })))
          }
        }))
      }
      init(ss) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Cs => {
          this[Cs] = ss[Cs]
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

    function QP(ss, Cs) {
      ss.delete(Cs), kP.childNodes(Cs).forEach((Cs => QP(ss, Cs)))
    }

    function JP(ss, Cs) {
      return 0 !== ss.size && IP(ss, Cs)
    }

    function IP(ss, Cs) {
      if (ss.has(Cs)) return !0;
      const ts = kP.parentNode(Cs);
      return !!ts && IP(ss, ts)
    }
    let YP;
    const dP = ss => {
        if (!YP) return ss;
        return function() {
          try {
            return ss(...arguments)
          } catch (Cs) {
            if (YP && !0 === YP(Cs)) return;
            throw Cs
          }
        }
      },
      eP = [];

    function NP(ss) {
      try {
        if ("composedPath" in ss) {
          const Cs = ss.composedPath();
          if (Cs.length) return Cs[0]
        } else if ("path" in ss && ss.path.length) return ss.path[0]
      } catch {}
      return ss && ss.target
    }

    function mP(ss, Cs) {
      const ts = new ZP;
      eP.push(ts), ts.init(ss);
      const [ks, os] = sP(), Es = new ks(dP(ts.processMutations.bind(ts)));
      return Es.observe(Cs, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Es, os]
    }

    function jP(ss) {
      let {
        mouseInteractionCb: Cs,
        doc: ts,
        mirror: ks,
        blockClass: os,
        blockSelector: Es,
        sampling: Ps
      } = ss;
      if (!1 === Ps.mouseInteraction) return () => {};
      const Os = !0 === Ps.mouseInteraction || void 0 === Ps.mouseInteraction ? {} : Ps.mouseInteraction,
        zs = [];
      let hs = null;
      return Object.keys(LP).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== Os[ss])).forEach((ss => {
        let Ps = as(ss);
        const Os = (ss => ts => {
          const Ps = NP(ts);
          if (qP(Ps, os, Es, !0)) return;
          let Os = null,
            zs = ss;
          if ("pointerType" in ts) {
            switch (ts.pointerType) {
              case "mouse":
                Os = gP.Mouse;
                break;
              case "touch":
                Os = gP.Touch;
                break;
              case "pen":
                Os = gP.Pen
            }
            Os === gP.Touch ? LP[ss] === LP.MouseDown ? zs = "TouchStart" : LP[ss] === LP.MouseUp && (zs = "TouchEnd") : gP.Pen
          } else MP(ts) && (Os = gP.Touch);
          null !== Os ? (hs = Os, (zs.startsWith("Touch") && Os === gP.Touch || zs.startsWith("Mouse") && Os === gP.Mouse) && (Os = null)) : LP[ss] === LP.Click && (Os = hs, hs = null);
          const ps = MP(ts) ? ts.changedTouches[0] : ts;
          if (!ps) return;
          const xs = ks.getId(Ps),
            {
              clientX: Ds,
              clientY: qs
            } = ps;
          dP(Cs)({
            type: LP[zs],
            id: xs,
            x: Ds,
            y: qs,
            ...null !== Os && {
              pointerType: Os
            }
          })
        })(ss);
        if (window.PointerEvent) switch (LP[ss]) {
          case LP.MouseDown:
          case LP.MouseUp:
            Ps = Ps.replace("mouse", "pointer");
            break;
          case LP.TouchStart:
          case LP.TouchEnd:
            return
        }
        zs.push(oP(Ps, Os, ts))
      })), dP((() => {
        zs.forEach((ss => ss()))
      }))
    }

    function sO(ss) {
      let {
        scrollCb: Cs,
        doc: ts,
        mirror: ks,
        blockClass: os,
        blockSelector: Es,
        sampling: Ps
      } = ss;
      const Os = dP(OP(dP((ss => {
        const Ps = NP(ss);
        if (!Ps || qP(Ps, os, Es, !0)) return;
        const Os = ks.getId(Ps);
        if (Ps === ts && ts.defaultView) {
          const ss = hP(ts.defaultView);
          Cs({
            id: Os,
            x: ss.left,
            y: ss.top
          })
        } else Cs({
          id: Os,
          x: Ps.scrollLeft,
          y: Ps.scrollTop
        })
      })), Ps.scroll || 100));
      return oP("scroll", Os, ts)
    }
    const CO = ["INPUT", "TEXTAREA", "SELECT"],
      tO = new WeakMap;

    function kO(ss) {
      return function ss(Cs, ts) {
        if (OO("CSSGroupingRule") && Cs.parentRule instanceof CSSGroupingRule || OO("CSSMediaRule") && Cs.parentRule instanceof CSSMediaRule || OO("CSSSupportsRule") && Cs.parentRule instanceof CSSSupportsRule || OO("CSSConditionRule") && Cs.parentRule instanceof CSSConditionRule) {
          const ks = Array.from(Cs.parentRule.cssRules).indexOf(Cs);
          return ts.unshift(ks), ss(Cs.parentRule, ts)
        }
        if (Cs.parentStyleSheet) {
          const ss = Array.from(Cs.parentStyleSheet.cssRules).indexOf(Cs);
          ts.unshift(ss)
        }
        return ts
      }(ss, [])
    }

    function oO(ss, Cs, ts) {
      let ks, os;
      return ss ? (ss.ownerNode ? ks = Cs.getId(ss.ownerNode) : os = ts.getId(ss), {
        styleId: os,
        id: ks
      }) : {}
    }

    function EO(ss, Cs) {
      let {
        mirror: ts,
        stylesheetManager: ks
      } = ss;
      var os, Es, Ps;
      let Os = null;
      Os = "#document" === Cs.nodeName ? ts.getId(Cs) : ts.getId(kP.host(Cs));
      const zs = "#document" === Cs.nodeName ? null == (os = Cs.defaultView) ? void 0 : os.Document : null == (Ps = null == (Es = Cs.ownerDocument) ? void 0 : Es.defaultView) ? void 0 : Ps.ShadowRoot,
        hs = (null == zs ? void 0 : zs.prototype) ? Object.getOwnPropertyDescriptor(null == zs ? void 0 : zs.prototype, "adoptedStyleSheets") : void 0;
      return null !== Os && -1 !== Os && zs && hs ? (Object.defineProperty(Cs, "adoptedStyleSheets", {
        configurable: hs.configurable,
        enumerable: hs.enumerable,
        get() {
          var ss;
          return null == (ss = hs.get) ? void 0 : ss.call(this)
        },
        set(ss) {
          var Cs;
          const ts = null == (Cs = hs.set) ? void 0 : Cs.call(this, ss);
          if (null !== Os && -1 !== Os) try {
            ks.adoptStyleSheets(ss, Os)
          } catch (os) {}
          return ts
        }
      }), dP((() => {
        Object.defineProperty(Cs, "adoptedStyleSheets", {
          configurable: hs.configurable,
          enumerable: hs.enumerable,
          get: hs.get,
          set: hs.set
        })
      }))) : () => {}
    }

    function PO(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ts = ss.doc.defaultView;
      if (!ts) return () => {};
      let ks;
      ! function(ss, Cs) {
        const {
          mutationCb: ts,
          mousemoveCb: ks,
          mouseInteractionCb: os,
          scrollCb: Es,
          viewportResizeCb: Ps,
          inputCb: Os,
          mediaInteractionCb: zs,
          styleSheetRuleCb: hs,
          styleDeclarationCb: ps,
          canvasMutationCb: xs,
          fontCb: Ds,
          selectionCb: qs,
          customElementCb: fs
        } = ss;
        ss.mutationCb = function() {
          Cs.mutation && Cs.mutation(...arguments), ts(...arguments)
        }, ss.mousemoveCb = function() {
          Cs.mousemove && Cs.mousemove(...arguments), ks(...arguments)
        }, ss.mouseInteractionCb = function() {
          Cs.mouseInteraction && Cs.mouseInteraction(...arguments), os(...arguments)
        }, ss.scrollCb = function() {
          Cs.scroll && Cs.scroll(...arguments), Es(...arguments)
        }, ss.viewportResizeCb = function() {
          Cs.viewportResize && Cs.viewportResize(...arguments), Ps(...arguments)
        }, ss.inputCb = function() {
          Cs.input && Cs.input(...arguments), Os(...arguments)
        }, ss.mediaInteractionCb = function() {
          Cs.mediaInteaction && Cs.mediaInteaction(...arguments), zs(...arguments)
        }, ss.styleSheetRuleCb = function() {
          Cs.styleSheetRule && Cs.styleSheetRule(...arguments), hs(...arguments)
        }, ss.styleDeclarationCb = function() {
          Cs.styleDeclaration && Cs.styleDeclaration(...arguments), ps(...arguments)
        }, ss.canvasMutationCb = function() {
          Cs.canvasMutation && Cs.canvasMutation(...arguments), xs(...arguments)
        }, ss.fontCb = function() {
          Cs.font && Cs.font(...arguments), Ds(...arguments)
        }, ss.selectionCb = function() {
          Cs.selection && Cs.selection(...arguments), qs(...arguments)
        }, ss.customElementCb = function() {
          Cs.customElement && Cs.customElement(...arguments), fs(...arguments)
        }
      }(ss, Cs);
      let os = () => {};
      ss.recordDOM && ([ks, os] = mP(ss, ss.doc));
      const Es = function(ss) {
          let {
            mousemoveCb: Cs,
            sampling: ts,
            doc: ks,
            mirror: os
          } = ss;
          if (!1 === ts.mousemove) return () => {};
          const Es = "number" === typeof ts.mousemove ? ts.mousemove : 50,
            Ps = "number" === typeof ts.mousemoveCallback ? ts.mousemoveCallback : 500;
          let Os, zs = [];
          const hs = OP(dP((ss => {
              const ts = Date.now() - Os;
              Cs(zs.map((ss => (ss.timeOffset -= ts, ss))), ss), zs = [], Os = null
            })), Ps),
            ps = dP(OP(dP((ss => {
              const Cs = NP(ss),
                {
                  clientX: ts,
                  clientY: ks
                } = MP(ss) ? ss.changedTouches[0] : ss;
              Os || (Os = CP()), zs.push({
                x: ts,
                y: ks,
                id: os.getId(Cs),
                timeOffset: CP() - Os
              }), hs("undefined" !== typeof DragEvent && ss instanceof DragEvent ? RP.Drag : ss instanceof MouseEvent ? RP.MouseMove : RP.TouchMove)
            })), Es, {
              trailing: !1
            })),
            xs = [oP("mousemove", ps, ks), oP("touchmove", ps, ks), oP("drag", ps, ks)];
          return dP((() => {
            xs.forEach((ss => ss()))
          }))
        }(ss),
        Ps = jP(ss),
        Os = sO(ss),
        zs = function(ss, Cs) {
          let {
            viewportResizeCb: ts
          } = ss, {
            win: ks
          } = Cs, os = -1, Es = -1;
          return oP("resize", dP(OP(dP((() => {
            const ss = pP(),
              Cs = xP();
            os === ss && Es === Cs || (ts({
              width: Number(Cs),
              height: Number(ss)
            }), os = ss, Es = Cs)
          })), 200)), ks)
        }(ss, {
          win: ts
        }),
        hs = function(ss) {
          let {
            inputCb: Cs,
            doc: ts,
            mirror: ks,
            blockClass: os,
            blockSelector: Es,
            ignoreClass: Ps,
            ignoreSelector: Os,
            maskInputOptions: zs,
            maskInputFn: hs,
            sampling: ps,
            userTriggeredOnInput: xs
          } = ss;

          function Ds(ss) {
            let Cs = NP(ss);
            const ks = ss.isTrusted,
              ps = Cs && Cs.tagName;
            if (Cs && "OPTION" === ps && (Cs = kP.parentElement(Cs)), !Cs || !ps || CO.indexOf(ps) < 0 || qP(Cs, os, Es, !0)) return;
            if (Cs.classList.contains(Ps) || Os && Cs.matches(Os)) return;
            let Ds = Cs.value,
              fs = !1;
            const Hs = Bs(Cs) || "";
            "radio" === Hs || "checkbox" === Hs ? fs = Cs.checked : (zs[ps.toLowerCase()] || zs[Hs]) && (Ds = Gs({
              element: Cs,
              maskInputOptions: zs,
              tagName: ps,
              type: Hs,
              value: Ds,
              maskInputFn: hs
            })), qs(Cs, xs ? {
              text: Ds,
              isChecked: fs,
              userTriggered: ks
            } : {
              text: Ds,
              isChecked: fs
            });
            const Ts = Cs.name;
            "radio" === Hs && Ts && fs && ts.querySelectorAll(`input[type="radio"][name="${Ts}"]`).forEach((ss => {
              if (ss !== Cs) {
                const Cs = ss.value;
                qs(ss, xs ? {
                  text: Cs,
                  isChecked: !fs,
                  userTriggered: !1
                } : {
                  text: Cs,
                  isChecked: !fs
                })
              }
            }))
          }

          function qs(ss, ts) {
            const os = tO.get(ss);
            if (!os || os.text !== ts.text || os.isChecked !== ts.isChecked) {
              tO.set(ss, ts);
              const os = ks.getId(ss);
              dP(Cs)({
                ...ts,
                id: os
              })
            }
          }
          const fs = ("last" === ps.input ? ["change"] : ["input", "change"]).map((ss => oP(ss, dP(Ds), ts))),
            Hs = ts.defaultView;
          if (!Hs) return () => {
            fs.forEach((ss => ss()))
          };
          const Ts = Hs.Object.getOwnPropertyDescriptor(Hs.HTMLInputElement.prototype, "value"),
            Ms = [
              [Hs.HTMLInputElement.prototype, "value"],
              [Hs.HTMLInputElement.prototype, "checked"],
              [Hs.HTMLSelectElement.prototype, "value"],
              [Hs.HTMLTextAreaElement.prototype, "value"],
              [Hs.HTMLSelectElement.prototype, "selectedIndex"],
              [Hs.HTMLOptionElement.prototype, "selected"]
            ];
          return Ts && Ts.set && fs.push(...Ms.map((ss => zP(ss[0], ss[1], {
            set() {
              dP(Ds)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Hs)))), dP((() => {
            fs.forEach((ss => ss()))
          }))
        }(ss),
        ps = function(ss) {
          let {
            mediaInteractionCb: Cs,
            blockClass: ts,
            blockSelector: ks,
            mirror: os,
            sampling: Es,
            doc: Ps
          } = ss;
          const Os = dP((ss => OP(dP((Es => {
              const Ps = NP(Es);
              if (!Ps || qP(Ps, ts, ks, !0)) return;
              const {
                currentTime: Os,
                volume: zs,
                muted: hs,
                playbackRate: ps,
                loop: xs
              } = Ps;
              Cs({
                type: ss,
                id: os.getId(Ps),
                currentTime: Os,
                volume: zs,
                muted: hs,
                playbackRate: ps,
                loop: xs
              })
            })), Es.media || 500))),
            zs = [oP("play", Os(yP.Play), Ps), oP("pause", Os(yP.Pause), Ps), oP("seeked", Os(yP.Seeked), Ps), oP("volumechange", Os(yP.VolumeChange), Ps), oP("ratechange", Os(yP.RateChange), Ps)];
          return dP((() => {
            zs.forEach((ss => ss()))
          }))
        }(ss);
      let xs = () => {},
        Ds = () => {},
        qs = () => {},
        fs = () => {};
      ss.recordDOM && (xs = function(ss, Cs) {
        let {
          styleSheetRuleCb: ts,
          mirror: ks,
          stylesheetManager: os
        } = ss, {
          win: Es
        } = Cs;
        if (!Es.CSSStyleSheet || !Es.CSSStyleSheet.prototype) return () => {};
        const Ps = Es.CSSStyleSheet.prototype.insertRule;
        Es.CSSStyleSheet.prototype.insertRule = new Proxy(Ps, {
          apply: dP(((ss, Cs, Es) => {
            const [Ps, Os] = Es, {
              id: zs,
              styleId: hs
            } = oO(Cs, ks, os.styleMirror);
            return (zs && -1 !== zs || hs && -1 !== hs) && ts({
              id: zs,
              styleId: hs,
              adds: [{
                rule: Ps,
                index: Os
              }]
            }), ss.apply(Cs, Es)
          }))
        }), Es.CSSStyleSheet.prototype.addRule = function(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const ks = `${ss} { ${Cs} }`;
          return Es.CSSStyleSheet.prototype.insertRule.apply(this, [ks, ts])
        };
        const Os = Es.CSSStyleSheet.prototype.deleteRule;
        let zs, hs;
        Es.CSSStyleSheet.prototype.deleteRule = new Proxy(Os, {
          apply: dP(((ss, Cs, Es) => {
            const [Ps] = Es, {
              id: Os,
              styleId: zs
            } = oO(Cs, ks, os.styleMirror);
            return (Os && -1 !== Os || zs && -1 !== zs) && ts({
              id: Os,
              styleId: zs,
              removes: [{
                index: Ps
              }]
            }), ss.apply(Cs, Es)
          }))
        }), Es.CSSStyleSheet.prototype.removeRule = function(ss) {
          return Es.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
        }, Es.CSSStyleSheet.prototype.replace && (zs = Es.CSSStyleSheet.prototype.replace, Es.CSSStyleSheet.prototype.replace = new Proxy(zs, {
          apply: dP(((ss, Cs, Es) => {
            const [Ps] = Es, {
              id: Os,
              styleId: zs
            } = oO(Cs, ks, os.styleMirror);
            return (Os && -1 !== Os || zs && -1 !== zs) && ts({
              id: Os,
              styleId: zs,
              replace: Ps
            }), ss.apply(Cs, Es)
          }))
        })), Es.CSSStyleSheet.prototype.replaceSync && (hs = Es.CSSStyleSheet.prototype.replaceSync, Es.CSSStyleSheet.prototype.replaceSync = new Proxy(hs, {
          apply: dP(((ss, Cs, Es) => {
            const [Ps] = Es, {
              id: Os,
              styleId: zs
            } = oO(Cs, ks, os.styleMirror);
            return (Os && -1 !== Os || zs && -1 !== zs) && ts({
              id: Os,
              styleId: zs,
              replaceSync: Ps
            }), ss.apply(Cs, Es)
          }))
        }));
        const ps = {};
        zO("CSSGroupingRule") ? ps.CSSGroupingRule = Es.CSSGroupingRule : (zO("CSSMediaRule") && (ps.CSSMediaRule = Es.CSSMediaRule), zO("CSSConditionRule") && (ps.CSSConditionRule = Es.CSSConditionRule), zO("CSSSupportsRule") && (ps.CSSSupportsRule = Es.CSSSupportsRule));
        const xs = {};
        return Object.entries(ps).forEach((ss => {
          let [Cs, Es] = ss;
          xs[Cs] = {
            insertRule: Es.prototype.insertRule,
            deleteRule: Es.prototype.deleteRule
          }, Es.prototype.insertRule = new Proxy(xs[Cs].insertRule, {
            apply: dP(((ss, Cs, Es) => {
              const [Ps, Os] = Es, {
                id: zs,
                styleId: hs
              } = oO(Cs.parentStyleSheet, ks, os.styleMirror);
              return (zs && -1 !== zs || hs && -1 !== hs) && ts({
                id: zs,
                styleId: hs,
                adds: [{
                  rule: Ps,
                  index: [...kO(Cs), Os || 0]
                }]
              }), ss.apply(Cs, Es)
            }))
          }), Es.prototype.deleteRule = new Proxy(xs[Cs].deleteRule, {
            apply: dP(((ss, Cs, Es) => {
              const [Ps] = Es, {
                id: Os,
                styleId: zs
              } = oO(Cs.parentStyleSheet, ks, os.styleMirror);
              return (Os && -1 !== Os || zs && -1 !== zs) && ts({
                id: Os,
                styleId: zs,
                removes: [{
                  index: [...kO(Cs), Ps]
                }]
              }), ss.apply(Cs, Es)
            }))
          })
        })), dP((() => {
          Es.CSSStyleSheet.prototype.insertRule = Ps, Es.CSSStyleSheet.prototype.deleteRule = Os, zs && (Es.CSSStyleSheet.prototype.replace = zs), hs && (Es.CSSStyleSheet.prototype.replaceSync = hs), Object.entries(ps).forEach((ss => {
            let [Cs, ts] = ss;
            ts.prototype.insertRule = xs[Cs].insertRule, ts.prototype.deleteRule = xs[Cs].deleteRule
          }))
        }))
      }(ss, {
        win: ts
      }), Ds = EO(ss, ss.doc), qs = function(ss, Cs) {
        let {
          styleDeclarationCb: ts,
          mirror: ks,
          ignoreCSSAttributes: os,
          stylesheetManager: Es
        } = ss, {
          win: Ps
        } = Cs;
        const Os = Ps.CSSStyleDeclaration.prototype.setProperty;
        Ps.CSSStyleDeclaration.prototype.setProperty = new Proxy(Os, {
          apply: dP(((ss, Cs, Ps) => {
            var zs;
            const [hs, ps, xs] = Ps;
            if (os.has(hs)) return Os.apply(Cs, [hs, ps, xs]);
            const {
              id: Ds,
              styleId: qs
            } = oO(null == (zs = Cs.parentRule) ? void 0 : zs.parentStyleSheet, ks, Es.styleMirror);
            return (Ds && -1 !== Ds || qs && -1 !== qs) && ts({
              id: Ds,
              styleId: qs,
              set: {
                property: hs,
                value: ps,
                priority: xs
              },
              index: kO(Cs.parentRule)
            }), ss.apply(Cs, Ps)
          }))
        });
        const zs = Ps.CSSStyleDeclaration.prototype.removeProperty;
        return Ps.CSSStyleDeclaration.prototype.removeProperty = new Proxy(zs, {
          apply: dP(((ss, Cs, Ps) => {
            var Os;
            const [hs] = Ps;
            if (os.has(hs)) return zs.apply(Cs, [hs]);
            const {
              id: ps,
              styleId: xs
            } = oO(null == (Os = Cs.parentRule) ? void 0 : Os.parentStyleSheet, ks, Es.styleMirror);
            return (ps && -1 !== ps || xs && -1 !== xs) && ts({
              id: ps,
              styleId: xs,
              remove: {
                property: hs
              },
              index: kO(Cs.parentRule)
            }), ss.apply(Cs, Ps)
          }))
        }), dP((() => {
          Ps.CSSStyleDeclaration.prototype.setProperty = Os, Ps.CSSStyleDeclaration.prototype.removeProperty = zs
        }))
      }(ss, {
        win: ts
      }), ss.collectFonts && (fs = function(ss) {
        let {
          fontCb: Cs,
          doc: ts
        } = ss;
        const ks = ts.defaultView;
        if (!ks) return () => {};
        const os = [],
          Es = new WeakMap,
          Ps = ks.FontFace;
        ks.FontFace = function(ss, Cs, ts) {
          const ks = new Ps(ss, Cs, ts);
          return Es.set(ks, {
            family: ss,
            buffer: "string" !== typeof Cs,
            descriptors: ts,
            fontSource: "string" === typeof Cs ? Cs : JSON.stringify(Array.from(new Uint8Array(Cs)))
          }), ks
        };
        const Os = tP(ts.fonts, "add", (function(ss) {
          return function(ts) {
            return setTimeout(dP((() => {
              const ss = Es.get(ts);
              ss && (Cs(ss), Es.delete(ts))
            })), 0), ss.apply(this, [ts])
          }
        }));
        return os.push((() => {
          ks.FontFace = Ps
        })), os.push(Os), dP((() => {
          os.forEach((ss => ss()))
        }))
      }(ss)));
      const Hs = function(ss) {
          const {
            doc: Cs,
            mirror: ts,
            blockClass: ks,
            blockSelector: os,
            selectionCb: Es
          } = ss;
          let Ps = !0;
          const Os = dP((() => {
            const ss = Cs.getSelection();
            if (!ss || Ps && (null == ss ? void 0 : ss.isCollapsed)) return;
            Ps = ss.isCollapsed || !1;
            const Os = [],
              zs = ss.rangeCount || 0;
            for (let Cs = 0; Cs < zs; Cs++) {
              const Es = ss.getRangeAt(Cs),
                {
                  startContainer: Ps,
                  startOffset: zs,
                  endContainer: hs,
                  endOffset: ps
                } = Es;
              qP(Ps, ks, os, !0) || qP(hs, ks, os, !0) || Os.push({
                start: ts.getId(Ps),
                startOffset: zs,
                end: ts.getId(hs),
                endOffset: ps
              })
            }
            Es({
              LT: Os
            })
          }));
          return Os(), oP("selectionchange", Os)
        }(ss),
        Ts = function(ss) {
          let {
            doc: Cs,
            customElementCb: ts
          } = ss;
          const ks = Cs.defaultView;
          return ks && ks.customElements ? tP(ks.customElements, "define", (function(ss) {
            return function(Cs, ks, os) {
              try {
                ts({
                  define: {
                    name: Cs
                  }
                })
              } catch (Es) {
                console.warn(`Custom element callback failed for ${Cs}`)
              }
              return ss.apply(this, [Cs, ks, os])
            }
          })) : () => {}
        }(ss),
        Ms = [];
      for (const ws of ss.plugins) Ms.push(ws.observer(ws.callback, ts, ws.options));
      return dP((() => {
        eP.forEach((ss => ss.reset())), null == ks || ks.disconnect(), os(), Es(), Ps(), Os(), zs(), hs(), ps(), xs(), Ds(), qs(), fs(), Hs(), Ts(), Ms.forEach((ss => ss()))
      }))
    }

    function OO(ss) {
      return "undefined" !== typeof window[ss]
    }

    function zO(ss) {
      return Boolean("undefined" !== typeof window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
    }
    class hO {
      constructor(ss) {
        Es(this, "iframeIdToRemoteIdMap", new WeakMap), Es(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ss
      }
      getId(ss, Cs, ts, ks) {
        const os = ts || this.getIdToRemoteIdMap(ss),
          Es = ks || this.getRemoteIdToIdMap(ss);
        let Ps = os.get(Cs);
        return Ps || (Ps = this.generateIdFn(), os.set(Cs, Ps), Es.set(Ps, Cs)), Ps
      }
      getIds(ss, Cs) {
        const ts = this.getIdToRemoteIdMap(ss),
          ks = this.getRemoteIdToIdMap(ss);
        return Cs.map((Cs => this.getId(ss, Cs, ts, ks)))
      }
      getRemoteId(ss, Cs, ts) {
        const ks = ts || this.getRemoteIdToIdMap(ss);
        if ("number" !== typeof Cs) return Cs;
        const os = ks.get(Cs);
        return os || -1
      }
      getRemoteIds(ss, Cs) {
        const ts = this.getRemoteIdToIdMap(ss);
        return Cs.map((Cs => this.getRemoteId(ss, Cs, ts)))
      }
      reset(ss) {
        if (!ss) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ss), this.iframeRemoteIdToIdMap.delete(ss)
      }
      getIdToRemoteIdMap(ss) {
        let Cs = this.iframeIdToRemoteIdMap.get(ss);
        return Cs || (Cs = new Map, this.iframeIdToRemoteIdMap.set(ss, Cs)), Cs
      }
      getRemoteIdToIdMap(ss) {
        let Cs = this.iframeRemoteIdToIdMap.get(ss);
        return Cs || (Cs = new Map, this.iframeRemoteIdToIdMap.set(ss, Cs)), Cs
      }
    }
    class pO {
      constructor(ss) {
        Es(this, "iframes", new WeakMap), Es(this, "crossOriginIframeMap", new WeakMap), Es(this, "crossOriginIframeMirror", new hO(Is)), Es(this, "crossOriginIframeStyleMirror"), Es(this, "crossOriginIframeRootIdMap", new WeakMap), Es(this, "mirror"), Es(this, "mutationCb"), Es(this, "wrappedEmit"), Es(this, "loadListener"), Es(this, "stylesheetManager"), Es(this, "recordCrossOriginIframes"), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new hO(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ss) {
        this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
      }
      addLoadListener(ss) {
        this.loadListener = ss
      }
      attachIframe(ss, Cs) {
        var ts, ks;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ss),
            nextId: null,
            node: Cs
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (ts = ss.contentWindow) || ts.addEventListener("message", this.handleMessage.bind(this))), null == (ks = this.loadListener) || ks.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
      }
      handleMessage(ss) {
        const Cs = ss;
        if ("rrweb" !== Cs.data.type || Cs.origin !== Cs.data.origin) return;
        if (!ss.source) return;
        const ts = this.crossOriginIframeMap.get(ss.source);
        if (!ts) return;
        const ks = this.transformCrossOriginEvent(ts, Cs.data.event);
        ks && this.wrappedEmit(ks, Cs.data.isCheckout)
      }
      transformCrossOriginEvent(ss, Cs) {
        var ts;
        switch (Cs.type) {
          case KP.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(Cs.data.node, ss);
            const ts = Cs.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ss, ts), this.patchRootIdOnNode(Cs.data.node, ts), {
              timestamp: Cs.timestamp,
              type: KP.IncrementalSnapshot,
              data: {
                source: RP.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ss),
                  nextId: null,
                  node: Cs.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case KP.Meta:
          case KP.Load:
          case KP.DomContentLoaded:
            return !1;
          case KP.Plugin:
            return Cs;
          case KP.Custom:
            return this.replaceIds(Cs.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), Cs;
          case KP.IncrementalSnapshot:
            switch (Cs.data.source) {
              case RP.Mutation:
                return Cs.data.adds.forEach((Cs => {
                  this.replaceIds(Cs, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Cs.node, ss);
                  const ts = this.crossOriginIframeRootIdMap.get(ss);
                  ts && this.patchRootIdOnNode(Cs.node, ts)
                })), Cs.data.removes.forEach((Cs => {
                  this.replaceIds(Cs, ss, ["parentId", "id"])
                })), Cs.data.attributes.forEach((Cs => {
                  this.replaceIds(Cs, ss, ["id"])
                })), Cs.data.texts.forEach((Cs => {
                  this.replaceIds(Cs, ss, ["id"])
                })), Cs;
              case RP.Drag:
              case RP.TouchMove:
              case RP.MouseMove:
                return Cs.data.positions.forEach((Cs => {
                  this.replaceIds(Cs, ss, ["id"])
                })), Cs;
              case RP.ViewportResize:
                return !1;
              case RP.MediaInteraction:
              case RP.MouseInteraction:
              case RP.Scroll:
              case RP.CanvasMutation:
              case RP.Input:
                return this.replaceIds(Cs.data, ss, ["id"]), Cs;
              case RP.StyleSheetRule:
              case RP.StyleDeclaration:
                return this.replaceIds(Cs.data, ss, ["id"]), this.replaceStyleIds(Cs.data, ss, ["styleId"]), Cs;
              case RP.Font:
                return Cs;
              case RP.Selection:
                return Cs.data.LT.forEach((Cs => {
                  this.replaceIds(Cs, ss, ["start", "end"])
                })), Cs;
              case RP.AdoptedStyleSheet:
                return this.replaceIds(Cs.data, ss, ["id"]), this.replaceStyleIds(Cs.data, ss, ["styleIds"]), null == (ts = Cs.data.styles) || ts.forEach((Cs => {
                  this.replaceStyleIds(Cs, ss, ["styleId"])
                })), Cs
            }
        }
        return !1
      }
      replace(ss, Cs, ts, ks) {
        for (const os of ks)(Array.isArray(Cs[os]) || "number" === typeof Cs[os]) && (Array.isArray(Cs[os]) ? Cs[os] = ss.getIds(ts, Cs[os]) : Cs[os] = ss.getId(ts, Cs[os]));
        return Cs
      }
      replaceIds(ss, Cs, ts) {
        return this.replace(this.crossOriginIframeMirror, ss, Cs, ts)
      }
      replaceStyleIds(ss, Cs, ts) {
        return this.replace(this.crossOriginIframeStyleMirror, ss, Cs, ts)
      }
      replaceIdOnNode(ss, Cs) {
        this.replaceIds(ss, Cs, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.replaceIdOnNode(ss, Cs)
        }))
      }
      patchRootIdOnNode(ss, Cs) {
        ss.type === iP.Document || ss.rootId || (ss.rootId = Cs), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.patchRootIdOnNode(ss, Cs)
        }))
      }
    }
    class xO {
      constructor(ss) {
        Es(this, "shadowDoms", new WeakSet), Es(this, "mutationCb"), Es(this, "scrollCb"), Es(this, "bypassOptions"), Es(this, "mirror"), Es(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ss, Cs) {
        if (!us(ss)) return;
        if (this.shadowDoms.has(ss)) return;
        this.shadowDoms.add(ss);
        const [ts] = mP({
          ...this.bypassOptions,
          doc: Cs,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ss);
        this.restoreHandlers.push((() => ts.disconnect())), this.restoreHandlers.push(sO({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ss,
          mirror: this.mirror
        })), setTimeout((() => {
          ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(kP.host(ss))), this.restoreHandlers.push(EO({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ss))
        }), 0)
      }
      observeAttachShadow(ss) {
        ss.contentWindow && ss.contentDocument && this.patchAttachShadow(ss.contentWindow.Element, ss.contentDocument)
      }
      patchAttachShadow(ss, Cs) {
        const ts = this;
        this.restoreHandlers.push(tP(ss.prototype, "attachShadow", (function(ss) {
          return function(ks) {
            const os = ss.call(this, ks),
              Es = kP.shadowRoot(this);
            return Es && cP(this) && ts.addShadowRoot(Es, Cs), os
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ss => {
          try {
            ss()
          } catch (Cs) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var DO = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", qO = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), fO = 0; fO < 64; fO++) qO[DO.charCodeAt(fO)] = fO;
    const HO = new Map;
    const TO = (ss, Cs, ts) => {
      if (!ss || !XO(ss, Cs) && "object" !== typeof ss) return;
      const ks = function(ss, Cs) {
        let ts = HO.get(ss);
        return ts || (ts = new Map, HO.set(ss, ts)), ts.has(Cs) || ts.set(Cs, []), ts.get(Cs)
      }(ts, ss.constructor.name);
      let os = ks.indexOf(ss);
      return -1 === os && (os = ks.length, ks.push(ss)), os
    };

    function MO(ss, Cs, ts) {
      if (ss instanceof Array) return ss.map((ss => MO(ss, Cs, ts)));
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
            var Cs, ts = new Uint8Array(ss),
              ks = ts.length,
              os = "";
            for (Cs = 0; Cs < ks; Cs += 3) os += DO[ts[Cs] >> 2], os += DO[(3 & ts[Cs]) << 4 | ts[Cs + 1] >> 4], os += DO[(15 & ts[Cs + 1]) << 2 | ts[Cs + 2] >> 6], os += DO[63 & ts[Cs + 2]];
            return ks % 3 === 2 ? os = os.substring(0, os.length - 1) + "=" : ks % 3 === 1 && (os = os.substring(0, os.length - 2) + "=="), os
          }(ss)
        }
      }
      if (ss instanceof DataView) {
        return {
          rr_type: ss.constructor.name,
          args: [MO(ss.buffer, Cs, ts), ss.byteOffset, ss.byteLength]
        }
      }
      if (ss instanceof HTMLImageElement) {
        const Cs = ss.constructor.name,
          {
            src: ts
          } = ss;
        return {
          rr_type: Cs,
          src: ts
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
          args: [MO(ss.data, Cs, ts), ss.width, ss.height]
        }
      }
      if (XO(ss, Cs) || "object" === typeof ss) {
        return {
          rr_type: ss.constructor.name,
          index: TO(ss, Cs, ts)
        }
      }
      return ss
    }
    const wO = (ss, Cs, ts) => ss.map((ss => MO(ss, Cs, ts))),
      XO = (ss, Cs) => {
        const ts = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" === typeof Cs[ss]));
        return Boolean(ts.find((ts => ss instanceof Cs[ts])))
      };

    function AO(ss, Cs, ts, ks) {
      const os = [];
      try {
        const Es = tP(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
          return function(os) {
            for (var Es = arguments.length, Ps = new Array(Es > 1 ? Es - 1 : 0), Os = 1; Os < Es; Os++) Ps[Os - 1] = arguments[Os];
            if (!qP(this, Cs, ts, !0)) {
              const ss = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(os);
              if ("__context" in this || (this.__context = ss), ks && ["webgl", "webgl2"].includes(ss))
                if (Ps[0] && "object" === typeof Ps[0]) {
                  const ss = Ps[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Ps.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ss.apply(this, [os, ...Ps])
          }
        }));
        os.push(Es)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        os.forEach((ss => ss()))
      }
    }

    function SO(ss, Cs, ts, ks, os, Es) {
      const Ps = [],
        Os = Object.getOwnPropertyNames(ss);
      for (const zs of Os)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(zs)) try {
          if ("function" !== typeof ss[zs]) continue;
          const Os = tP(ss, zs, (function(ss) {
            return function() {
              for (var Ps = arguments.length, Os = new Array(Ps), hs = 0; hs < Ps; hs++) Os[hs] = arguments[hs];
              const ps = ss.apply(this, Os);
              if (TO(ps, Es, this), "tagName" in this.canvas && !qP(this.canvas, ks, os, !0)) {
                const ss = wO(Os, Es, this),
                  ks = {
                    type: Cs,
                    property: zs,
                    args: ss
                  };
                ts(this.canvas, ks)
              }
              return ps
            }
          }));
          Ps.push(Os)
        } catch {
          const ks = zP(ss, zs, {
            set(ss) {
              ts(this.canvas, {
                type: Cs,
                property: zs,
                args: [ss],
                setter: !0
              })
            }
          });
          Ps.push(ks)
        }
      return Ps
    }
    const uO = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      nO = "undefined" !== typeof self && self.Blob && new Blob([uO], {
        type: "text/javascript;charset=utf-8"
      });

    function vO(ss) {
      let Cs;
      try {
        if (Cs = nO && (self.URL || self.webkitURL).createObjectURL(nO), !Cs) throw "";
        const ts = new Worker(Cs, {
          name: null == ss ? void 0 : ss.name
        });
        return ts.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Cs)
        })), ts
      } catch (ts) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(uO), {
          name: null == ss ? void 0 : ss.name
        })
      } finally {
        Cs && (self.URL || self.webkitURL).revokeObjectURL(Cs)
      }
    }
    class lO {
      constructor(ss) {
        Es(this, "pendingCanvasMutations", new Map), Es(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Es(this, "mirror"), Es(this, "mutationCb"), Es(this, "resetObservers"), Es(this, "frozen", !1), Es(this, "locked", !1), Es(this, "processMutation", ((ss, Cs) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(Cs)
        }));
        const {
          sampling: Cs = "all",
          win: ts,
          blockClass: ks,
          blockSelector: os,
          recordCanvas: Ps,
          dataURLOptions: Os
        } = ss;
        this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Ps && "all" === Cs && this.initCanvasMutationObserver(ts, ks, os), Ps && "number" === typeof Cs && this.initCanvasFPSObserver(Cs, ts, ks, os, {
          dataURLOptions: Os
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
      initCanvasFPSObserver(ss, Cs, ts, ks, os) {
        const Es = AO(Cs, ts, ks, !0),
          Ps = new Map,
          Os = new vO;
        Os.onmessage = ss => {
          const {
            id: Cs
          } = ss.data;
          if (Ps.set(Cs, !1), !("base64" in ss.data)) return;
          const {
            base64: ts,
            type: ks,
            width: os,
            height: Es
          } = ss.data;
          this.mutationCb({
            id: Cs,
            type: UP["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, os, Es]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: ts
                  }],
                  type: ks
                }]
              }, 0, 0]
            }]
          })
        };
        const zs = 1e3 / ss;
        let hs, ps = 0;
        const xs = ss => {
          ps && ss - ps < zs || (ps = ss, (() => {
            const ss = [];
            return Cs.document.querySelectorAll("canvas").forEach((Cs => {
              qP(Cs, ts, ks, !0) || ss.push(Cs)
            })), ss
          })().forEach((async ss => {
            var Cs;
            const ts = this.mirror.getId(ss);
            if (Ps.get(ts)) return;
            if (0 === ss.width || 0 === ss.height) return;
            if (Ps.set(ts, !0), ["webgl", "webgl2"].includes(ss.__context)) {
              const ts = ss.getContext(ss.__context);
              !1 === (null == (Cs = null == ts ? void 0 : ts.getContextAttributes()) ? void 0 : Cs.preserveDrawingBuffer) && ts.clear(ts.COLOR_BUFFER_BIT)
            }
            const ks = await createImageBitmap(ss);
            Os.postMessage({
              id: ts,
              bitmap: ks,
              width: ss.width,
              height: ss.height,
              dataURLOptions: os.dataURLOptions
            }, [ks])
          }))), hs = requestAnimationFrame(xs)
        };
        hs = requestAnimationFrame(xs), this.resetObservers = () => {
          Es(), cancelAnimationFrame(hs)
        }
      }
      initCanvasMutationObserver(ss, Cs, ts) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const ks = AO(ss, Cs, ts, !1),
          os = function(ss, Cs, ts, ks) {
            const os = [],
              Es = Object.getOwnPropertyNames(Cs.CanvasRenderingContext2D.prototype);
            for (const Ps of Es) try {
              if ("function" !== typeof Cs.CanvasRenderingContext2D.prototype[Ps]) continue;
              const Es = tP(Cs.CanvasRenderingContext2D.prototype, Ps, (function(os) {
                return function() {
                  for (var Es = arguments.length, Os = new Array(Es), zs = 0; zs < Es; zs++) Os[zs] = arguments[zs];
                  return qP(this.canvas, ts, ks, !0) || setTimeout((() => {
                    const ts = wO(Os, Cs, this);
                    ss(this.canvas, {
                      type: UP["2D"],
                      property: Ps,
                      args: ts
                    })
                  }), 0), os.apply(this, Os)
                }
              }));
              os.push(Es)
            } catch {
              const ts = zP(Cs.CanvasRenderingContext2D.prototype, Ps, {
                set(Cs) {
                  ss(this.canvas, {
                    type: UP["2D"],
                    property: Ps,
                    args: [Cs],
                    setter: !0
                  })
                }
              });
              os.push(ts)
            }
            return () => {
              os.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, Cs, ts),
          Es = function(ss, Cs, ts, ks) {
            const os = [];
            return "undefined" !== typeof Cs.WebGLRenderingContext && os.push(...SO(Cs.WebGLRenderingContext.prototype, UP.WebGL, ss, ts, ks, Cs)), "undefined" !== typeof Cs.WebGL2RenderingContext && os.push(...SO(Cs.WebGL2RenderingContext.prototype, UP.WebGL2, ss, ts, ks, Cs)), () => {
              os.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, Cs, ts);
        this.resetObservers = () => {
          ks(), os(), Es()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ss = Cs => {
          this.rafStamps.latestId = Cs, requestAnimationFrame(ss)
        };
        requestAnimationFrame(ss)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ss, Cs) => {
          const ts = this.mirror.getId(Cs);
          this.flushPendingCanvasMutationFor(Cs, ts)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ss, Cs) {
        if (this.frozen || this.locked) return;
        const ts = this.pendingCanvasMutations.get(ss);
        if (!ts || -1 === Cs) return;
        const ks = ts.map((ss => {
            const {
              type: Cs,
              ...ts
            } = ss;
            return ts
          })),
          {
            type: os
          } = ts[0];
        this.mutationCb({
          id: Cs,
          type: os,
          commands: ks
        }), this.pendingCanvasMutations.delete(ss)
      }
    }
    class VO {
      constructor(ss) {
        Es(this, "trackedLinkElements", new WeakSet), Es(this, "mutationCb"), Es(this, "adoptedStyleSheetCb"), Es(this, "styleMirror", new aP), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb
      }
      attachLinkElement(ss, Cs) {
        "_cssText" in Cs.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Cs.id,
            attributes: Cs.attributes
          }]
        }), this.trackLinkElement(ss)
      }
      trackLinkElement(ss) {
        this.trackedLinkElements.has(ss) || (this.trackedLinkElements.add(ss), this.trackStylesheetInLinkElement(ss))
      }
      adoptStyleSheets(ss, Cs) {
        if (0 === ss.length) return;
        const ts = {
            id: Cs,
            styleIds: []
          },
          ks = [];
        for (const os of ss) {
          let ss;
          this.styleMirror.has(os) ? ss = this.styleMirror.getId(os) : (ss = this.styleMirror.add(os), ks.push({
            styleId: ss,
            rules: Array.from(os.rules || CSSRule, ((ss, Cs) => ({
              rule: vs(ss, os.href),
              index: Cs
            })))
          })), ts.styleIds.push(ss)
        }
        ks.length > 0 && (ts.styles = ks), this.adoptedStyleSheetCb(ts)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ss) {}
    }
    class GO {
      constructor() {
        Es(this, "nodeMap", new WeakMap), Es(this, "active", !1)
      }
      inOtherBuffer(ss, Cs) {
        const ts = this.nodeMap.get(ss);
        return ts && Array.from(ts).some((ss => ss !== Cs))
      }
      add(ss, Cs) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(Cs))
      }
      destroy() {}
    }
    let aO, FO, BO, bO = !1;
    try {
      if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
        const ss = document.createElement("iframe");
        document.body.appendChild(ss), Array.from = (null == (ks = ss.contentWindow) ? void 0 : ks.Array.from) || Array.from, document.body.removeChild(ss)
      }
    } catch (Mz) {
      console.debug("Unable to override Array.from", Mz)
    }
    const cO = Vs();

    function KO() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Cs,
        checkoutEveryNms: ts,
        checkoutEveryNth: ks,
        blockClass: os = "rr-block",
        blockSelector: Es = null,
        ignoreClass: Ps = "rr-ignore",
        ignoreSelector: Os = null,
        maskTextClass: zs = "rr-mask",
        maskTextSelector: hs = null,
        inlineStylesheet: ps = !0,
        maskAllInputs: xs,
        maskInputOptions: Ds,
        slimDOMOptions: qs,
        maskInputFn: fs,
        maskTextFn: Hs,
        hooks: Ts,
        packFn: Ms,
        sampling: ws = {},
        dataURLOptions: Xs = {},
        mousemoveWait: As,
        recordDOM: Ss = !0,
        recordCanvas: us = !1,
        recordCrossOriginIframes: ns = !1,
        recordAfter: vs = ("DOMContentLoaded" === ss.recordAfter ? ss.recordAfter : "load"),
        userTriggeredOnInput: Vs = !1,
        collectFonts: Gs = !1,
        inlineImages: as = !1,
        plugins: Fs,
        keepIframeSrcFn: Bs = () => !1,
        ignoreCSSAttributes: bs = new Set([]),
        errorHandler: cs
      } = ss;
      YP = cs;
      const Ks = !ns || window.parent === window;
      let Rs = !1;
      if (!Ks) try {
        window.parent.document && (Rs = !1)
      } catch (es) {
        Rs = !0
      }
      if (Ks && !Cs) throw new Error("emit function is required");
      if (!Ks && !Rs) return () => {};
      void 0 !== As && void 0 === ws.mousemove && (ws.mousemove = As), cO.reset();
      const Ls = !0 === xs ? {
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
        } : void 0 !== Ds ? Ds : {
          password: !0
        },
        gs = hC(qs);
      let Us;
      wP();
      let ys = 0;
      const Ws = ss => {
        for (const Cs of Fs || []) Cs.eventProcessor && (ss = Cs.eventProcessor(ss));
        return Ms && !Rs && (ss = Ms(ss)), ss
      };
      aO = (ss, os) => {
        var Es;
        const Ps = ss;
        if (Ps.timestamp = CP(), !(null == (Es = eP[0]) ? void 0 : Es.isFrozen()) || Ps.type === KP.FullSnapshot || Ps.type === KP.IncrementalSnapshot && Ps.data.source === RP.Mutation || eP.forEach((ss => ss.unfreeze())), Ks) null == Cs || Cs(Ws(Ps), os);
        else if (Rs) {
          const ss = {
            type: "rrweb",
            event: Ws(Ps),
            origin: window.location.origin,
            isCheckout: os
          };
          window.parent.postMessage(ss, "*")
        }
        if (Ps.type === KP.FullSnapshot) Us = Ps, ys = 0;
        else if (Ps.type === KP.IncrementalSnapshot) {
          if (Ps.data.source === RP.Mutation && Ps.data.isAttachIframe) return;
          ys++;
          const ss = ks && ys >= ks,
            Cs = ts && Ps.timestamp - Us.timestamp > ts;
          (ss || Cs) && FO(!0)
        }
      };
      const is = ss => {
          aO({
            type: KP.IncrementalSnapshot,
            data: {
              source: RP.Mutation,
              ...ss
            }
          })
        },
        rs = ss => aO({
          type: KP.IncrementalSnapshot,
          data: {
            source: RP.Scroll,
            ...ss
          }
        }),
        Zs = ss => aO({
          type: KP.IncrementalSnapshot,
          data: {
            source: RP.CanvasMutation,
            ...ss
          }
        }),
        Qs = new VO({
          mutationCb: is,
          adoptedStyleSheetCb: ss => aO({
            type: KP.IncrementalSnapshot,
            data: {
              source: RP.AdoptedStyleSheet,
              ...ss
            }
          })
        }),
        Is = new pO({
          mirror: cO,
          mutationCb: is,
          stylesheetManager: Qs,
          recordCrossOriginIframes: ns,
          wrappedEmit: aO
        });
      for (const ls of Fs || []) ls.getMirror && ls.getMirror({
        nodeMirror: cO,
        crossOriginIframeMirror: Is.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Is.crossOriginIframeStyleMirror
      });
      const Ys = new GO;
      BO = new lO({
        recordCanvas: us,
        mutationCb: Zs,
        win: window,
        blockClass: os,
        blockSelector: Es,
        mirror: cO,
        sampling: ws.canvas,
        dataURLOptions: Xs
      });
      const ds = new xO({
        mutationCb: is,
        scrollCb: rs,
        bypassOptions: {
          blockClass: os,
          blockSelector: Es,
          maskTextClass: zs,
          maskTextSelector: hs,
          inlineStylesheet: ps,
          maskInputOptions: Ls,
          dataURLOptions: Xs,
          maskTextFn: Hs,
          maskInputFn: fs,
          recordCanvas: us,
          inlineImages: as,
          sampling: ws,
          slimDOMOptions: gs,
          iframeManager: Is,
          stylesheetManager: Qs,
          canvasManager: BO,
          keepIframeSrcFn: Bs,
          processedNodeManager: Ys
        },
        mirror: cO
      });
      FO = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Ss) return;
        aO({
          type: KP.Meta,
          data: {
            href: window.location.href,
            width: xP(),
            height: pP()
          }
        }, ss), Qs.reset(), ds.init(), eP.forEach((ss => ss.lock()));
        const Cs = function(ss, Cs) {
          const {
            mirror: ts = new ls,
            blockClass: ks = "rr-block",
            blockSelector: os = null,
            maskTextClass: Es = "rr-mask",
            maskTextSelector: Ps = null,
            inlineStylesheet: Os = !0,
            inlineImages: zs = !1,
            recordCanvas: hs = !1,
            maskAllInputs: ps = !1,
            maskTextFn: xs,
            maskInputFn: Ds,
            slimDOM: qs = !1,
            dataURLOptions: fs,
            preserveWhiteSpace: Hs,
            onSerialize: Ts,
            onIframeLoad: Ms,
            iframeLoadTimeout: ws,
            onStylesheetLoad: Xs,
            stylesheetLoadTimeout: As,
            keepIframeSrcFn: Ss = () => !1
          } = Cs;
          return pC(ss, {
            doc: ss,
            mirror: ts,
            blockClass: ks,
            blockSelector: os,
            maskTextClass: Es,
            maskTextSelector: Ps,
            skipChild: !1,
            inlineStylesheet: Os,
            maskInputOptions: !0 === ps ? {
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
            } : !1 === ps ? {
              password: !0
            } : ps,
            maskTextFn: xs,
            maskInputFn: Ds,
            slimDOMOptions: hC(qs),
            dataURLOptions: fs,
            inlineImages: zs,
            recordCanvas: hs,
            preserveWhiteSpace: Hs,
            onSerialize: Ts,
            onIframeLoad: Ms,
            iframeLoadTimeout: ws,
            onStylesheetLoad: Xs,
            stylesheetLoadTimeout: As,
            keepIframeSrcFn: Ss,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: cO,
          blockClass: os,
          blockSelector: Es,
          maskTextClass: zs,
          maskTextSelector: hs,
          inlineStylesheet: ps,
          maskAllInputs: Ls,
          maskTextFn: Hs,
          maskInputFn: fs,
          slimDOM: gs,
          dataURLOptions: Xs,
          recordCanvas: us,
          inlineImages: as,
          onSerialize: ss => {
            SP(ss, cO) && Is.addIframe(ss), uP(ss, cO) && Qs.trackLinkElement(ss), vP(ss) && ds.addShadowRoot(kP.shadowRoot(ss), document)
          },
          onIframeLoad: (ss, Cs) => {
            Is.attachIframe(ss, Cs), ds.observeAttachShadow(ss)
          },
          onStylesheetLoad: (ss, Cs) => {
            Qs.attachLinkElement(ss, Cs)
          },
          keepIframeSrcFn: Bs
        });
        if (!Cs) return console.warn("Failed to snapshot the document");
        aO({
          type: KP.FullSnapshot,
          data: {
            node: Cs,
            initialOffset: hP(window)
          }
        }, ss), eP.forEach((ss => ss.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Qs.adoptStyleSheets(document.adoptedStyleSheets, cO.getId(document))
      };
      try {
        const ss = [],
          Cs = ss => {
            var Cs;
            return dP(PO)({
              mutationCb: is,
              mousemoveCb: (ss, Cs) => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: Cs,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.MouseInteraction,
                  ...ss
                }
              }),
              scrollCb: rs,
              viewportResizeCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.ViewportResize,
                  ...ss
                }
              }),
              inputCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.Input,
                  ...ss
                }
              }),
              mediaInteractionCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.MediaInteraction,
                  ...ss
                }
              }),
              styleSheetRuleCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.StyleSheetRule,
                  ...ss
                }
              }),
              styleDeclarationCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.StyleDeclaration,
                  ...ss
                }
              }),
              canvasMutationCb: Zs,
              fontCb: ss => aO({
                type: KP.IncrementalSnapshot,
                data: {
                  source: RP.Font,
                  ...ss
                }
              }),
              selectionCb: ss => {
                aO({
                  type: KP.IncrementalSnapshot,
                  data: {
                    source: RP.Selection,
                    ...ss
                  }
                })
              },
              customElementCb: ss => {
                aO({
                  type: KP.IncrementalSnapshot,
                  data: {
                    source: RP.CustomElement,
                    ...ss
                  }
                })
              },
              blockClass: os,
              ignoreClass: Ps,
              ignoreSelector: Os,
              maskTextClass: zs,
              maskTextSelector: hs,
              maskInputOptions: Ls,
              inlineStylesheet: ps,
              sampling: ws,
              recordDOM: Ss,
              recordCanvas: us,
              inlineImages: as,
              userTriggeredOnInput: Vs,
              collectFonts: Gs,
              doc: ss,
              maskInputFn: fs,
              maskTextFn: Hs,
              keepIframeSrcFn: Bs,
              blockSelector: Es,
              slimDOMOptions: gs,
              dataURLOptions: Xs,
              mirror: cO,
              iframeManager: Is,
              stylesheetManager: Qs,
              shadowDomManager: ds,
              processedNodeManager: Ys,
              canvasManager: BO,
              ignoreCSSAttributes: bs,
              plugins: (null == (Cs = null == Fs ? void 0 : Fs.filter((ss => ss.observer))) ? void 0 : Cs.map((ss => ({
                observer: ss.observer,
                options: ss.options,
                callback: Cs => aO({
                  type: KP.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: Cs
                  }
                })
              })))) || []
            }, Ts)
          };
        Is.addLoadListener((ts => {
          try {
            ss.push(Cs(ts.contentDocument))
          } catch (ks) {
            console.warn(ks)
          }
        }));
        const ts = () => {
          FO(), ss.push(Cs(document)), bO = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? ts() : (ss.push(oP("DOMContentLoaded", (() => {
          aO({
            type: KP.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === vs && ts()
        }))), ss.push(oP("load", (() => {
          aO({
            type: KP.Load,
            data: {}
          }), "load" === vs && ts()
        }), window))), () => {
          ss.forEach((ss => {
            try {
              ss()
            } catch (Cs) {
              String(Cs).toLowerCase().includes("cross-origin") || console.warn(Cs)
            }
          })), Ys.destroy(), bO = !1, YP = void 0
        }
      } catch (Ns) {
        console.warn(Ns)
      }
    }

    function RO() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Cs.documentElement.style && !0 !== ss.__forceSmoothScrollPolyfill__) return;
      const ts = ss.HTMLElement || ss.Element,
        ks = {
          scroll: ss.scroll || ss.scrollTo,
          scrollBy: ss.scrollBy,
          elementScroll: ts.prototype.scroll || Os,
          scrollIntoView: ts.prototype.scrollIntoView
        },
        os = ss.performance && ss.performance.now ? ss.performance.now.bind(ss.performance) : Date.now;
      const Es = (Ps = ss.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Ps) ? 1 : 0);
      var Ps;

      function Os(ss, Cs) {
        this.scrollLeft = ss, this.scrollTop = Cs
      }

      function zs(ss) {
        if (null === ss || "object" !== typeof ss || void 0 === ss.behavior || "auto" === ss.behavior || "instant" === ss.behavior) return !0;
        if ("object" === typeof ss && "smooth" === ss.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ss.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function hs(ss, Cs) {
        return "Y" === Cs ? ss.clientHeight + Es < ss.scrollHeight : "X" === Cs ? ss.clientWidth + Es < ss.scrollWidth : void 0
      }

      function ps(Cs, ts) {
        const ks = ss.getComputedStyle(Cs, null)["overflow" + ts];
        return "auto" === ks || "scroll" === ks
      }

      function xs(ss) {
        const Cs = hs(ss, "Y") && ps(ss, "Y"),
          ts = hs(ss, "X") && ps(ss, "X");
        return Cs || ts
      }

      function Ds(Cs) {
        let ts, ks, Es, Ps = (os() - Cs.startTime) / 468;
        var Os;
        Ps = Ps > 1 ? 1 : Ps, Os = Ps, ts = .5 * (1 - Math.cos(Math.PI * Os)), ks = Cs.startX + (Cs.x - Cs.startX) * ts, Es = Cs.startY + (Cs.y - Cs.startY) * ts, Cs.method.call(Cs.scrollable, ks, Es), ks === Cs.x && Es === Cs.y || ss.requestAnimationFrame(Ds.bind(ss, Cs))
      }

      function qs(ts, Es, Ps) {
        let zs, hs, ps, xs;
        const qs = os();
        ts === Cs.body ? (zs = ss, hs = ss.scrollX || ss.pageXOffset, ps = ss.scrollY || ss.pageYOffset, xs = ks.scroll) : (zs = ts, hs = ts.scrollLeft, ps = ts.scrollTop, xs = Os), Ds({
          scrollable: zs,
          method: xs,
          startTime: qs,
          startX: hs,
          startY: ps,
          x: Es,
          y: Ps
        })
      }
      ss.scroll = ss.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== zs(arguments[0]) ? qs.call(ss, Cs.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ss.scrollY || ss.pageYOffset) : ks.scroll.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ss.scrollY || ss.pageYOffset))
      }, ss.scrollBy = function() {
        void 0 !== arguments[0] && (zs(arguments[0]) ? ks.scrollBy.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : qs.call(ss, Cs.body, ~~arguments[0].left + (ss.scrollX || ss.pageXOffset), ~~arguments[0].top + (ss.scrollY || ss.pageYOffset)))
      }, ts.prototype.scroll = ts.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === zs(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void ks.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ss = arguments[0].left,
          Cs = arguments[0].top;
        qs.call(this, this, "undefined" === typeof ss ? this.scrollLeft : ~~ss, "undefined" === typeof Cs ? this.scrollTop : ~~Cs)
      }, ts.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== zs(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : ks.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, ts.prototype.scrollIntoView = function() {
        if (!0 === zs(arguments[0])) return void ks.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const ts = function(ss) {
            for (; ss !== Cs.body && !1 === xs(ss);) ss = ss.parentNode || ss.host;
            return ss
          }(this),
          os = ts.getBoundingClientRect(),
          Es = this.getBoundingClientRect();
        ts !== Cs.body ? (qs.call(this, ts, ts.scrollLeft + Es.left - os.left, ts.scrollTop + Es.top - os.top), "fixed" !== ss.getComputedStyle(ts).position && ss.scrollBy({
          left: os.left,
          top: os.top,
          behavior: "smooth"
        })) : ss.scrollBy({
          left: Es.left,
          top: Es.top,
          behavior: "smooth"
        })
      }
    }
    KO.addCustomEvent = (ss, Cs) => {
      if (!bO) throw new Error("please add custom event after start recording");
      aO({
        type: KP.Custom,
        data: {
          tag: ss,
          payload: Cs
        }
      })
    }, KO.freezePage = () => {
      eP.forEach((ss => ss.freeze()))
    }, KO.takeFullSnapshot = ss => {
      if (!bO) throw new Error("please take full snapshot after start recording");
      FO(ss)
    }, KO.mirror = cO;
    class LO {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Cs = arguments.length > 1 ? arguments[1] : void 0;
        Es(this, "timeOffset", 0), Es(this, "speed"), Es(this, "actions"), Es(this, "raf", null), Es(this, "lastTimestamp"), this.actions = ss, this.speed = Cs.speed
      }
      addAction(ss) {
        const Cs = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ss.delay) this.actions.push(ss);
        else {
          const Cs = this.findActionIndex(ss);
          this.actions.splice(Cs, 0, ss)
        }
        Cs && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Cs = 0,
          ts = this.actions.length - 1;
        for (; Cs <= ts;) {
          const ks = Math.floor((Cs + ts) / 2);
          if (this.actions[ks].delay < ss.delay) Cs = ks + 1;
          else {
            if (!(this.actions[ks].delay > ss.delay)) return ks + 1;
            ts = ks - 1
          }
        }
        return Cs
      }
    }

    function gO(ss, Cs) {
      if (ss.type === KP.IncrementalSnapshot && ss.data.source === RP.MouseMove && ss.data.positions && ss.data.positions.length) {
        const ts = ss.data.positions[0].timeOffset,
          ks = ss.timestamp + ts;
        return ss.delay = ks - Cs, ks - Cs
      }
      return ss.delay = ss.timestamp - Cs, ss.delay
    }

    function UO(ss, Cs) {
      var ts = "function" == typeof Symbol && ss[Symbol.iterator];
      if (!ts) return ss;
      var ks, os, Es = ts.call(ss),
        Ps = [];
      try {
        for (;
          (void 0 === Cs || Cs-- > 0) && !(ks = Es.next()).done;) Ps.push(ks.value)
      } catch (Os) {
        os = {
          error: Os
        }
      } finally {
        try {
          ks && !ks.done && (ts = Es.return) && ts.call(Es)
        } finally {
          if (os) throw os.error
        }
      }
      return Ps
    }
    var yO, WO;
    (WO = yO || (yO = {}))[WO.NotStarted = 0] = "NotStarted", WO[WO.Running = 1] = "Running", WO[WO.Stopped = 2] = "Stopped";
    var iO = {
      type: "xstate.init"
    };

    function rO(ss) {
      return void 0 === ss ? [] : [].concat(ss)
    }

    function ZO(ss) {
      return {
        type: "xstate.assign",
        assignment: ss
      }
    }

    function QO(ss, Cs) {
      return "string" == typeof(ss = "string" == typeof ss && Cs && Cs[ss] ? Cs[ss] : ss) ? {
        type: ss
      } : "function" == typeof ss ? {
        type: ss.name,
        exec: ss
      } : ss
    }

    function JO(ss) {
      return function(Cs) {
        return ss === Cs
      }
    }

    function IO(ss) {
      return "string" == typeof ss ? {
        type: ss
      } : ss
    }

    function YO(ss, Cs) {
      return {
        value: ss,
        context: Cs,
        actions: [],
        changed: !1,
        matches: JO(ss)
      }
    }

    function dO(ss, Cs, ts) {
      var ks = Cs,
        os = !1;
      return [ss.filter((function(ss) {
        if ("xstate.assign" === ss.type) {
          os = !0;
          var Cs = Object.assign({}, ks);
          return "function" == typeof ss.assignment ? Cs = ss.assignment(ks, ts) : Object.keys(ss.assignment).forEach((function(os) {
            Cs[os] = "function" == typeof ss.assignment[os] ? ss.assignment[os](ks, ts) : ss.assignment[os]
          })), ks = Cs, !1
        }
        return !0
      })), ks, os]
    }

    function eO(ss, Cs) {
      void 0 === Cs && (Cs = {});
      var ts = UO(dO(rO(ss.states[ss.initial].entry).map((function(ss) {
          return QO(ss, Cs.actions)
        })), ss.context, iO), 2),
        ks = ts[0],
        os = ts[1],
        Es = {
          config: ss,
          _options: Cs,
          initialState: {
            value: ss.initial,
            actions: ks,
            context: os,
            matches: JO(ss.initial)
          },
          transition: function(Cs, ts) {
            var ks, os, Ps = "string" == typeof Cs ? {
                value: Cs,
                context: ss.context
              } : Cs,
              Os = Ps.value,
              zs = Ps.context,
              hs = IO(ts),
              ps = ss.states[Os];
            if (ps.on) {
              var xs = rO(ps.on[hs.type]);
              try {
                for (var Ds = function(ss) {
                    var Cs = "function" == typeof Symbol && Symbol.iterator,
                      ts = Cs && ss[Cs],
                      ks = 0;
                    if (ts) return ts.call(ss);
                    if (ss && "number" == typeof ss.length) return {
                      next: function() {
                        return ss && ks >= ss.length && (ss = void 0), {
                          value: ss && ss[ks++],
                          done: !ss
                        }
                      }
                    };
                    throw new TypeError(Cs ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(xs), qs = Ds.next(); !qs.done; qs = Ds.next()) {
                  var fs = qs.value;
                  if (void 0 === fs) return YO(Os, zs);
                  var Hs = "string" == typeof fs ? {
                      target: fs
                    } : fs,
                    Ts = Hs.target,
                    Ms = Hs.actions,
                    ws = void 0 === Ms ? [] : Ms,
                    Xs = Hs.cond,
                    As = void 0 === Xs ? function() {
                      return !0
                    } : Xs,
                    Ss = void 0 === Ts,
                    us = null != Ts ? Ts : Os,
                    ns = ss.states[us];
                  if (As(zs, hs)) {
                    var vs = UO(dO((Ss ? rO(ws) : [].concat(ps.exit, ws, ns.entry).filter((function(ss) {
                        return ss
                      }))).map((function(ss) {
                        return QO(ss, Es._options.actions)
                      })), zs, hs), 3),
                      ls = vs[0],
                      Vs = vs[1],
                      Gs = vs[2],
                      as = null != Ts ? Ts : Os;
                    return {
                      value: as,
                      context: Vs,
                      actions: ls,
                      changed: Ts !== Os || ls.length > 0 || Gs,
                      matches: JO(as)
                    }
                  }
                }
              } catch (WO) {
                ks = {
                  error: WO
                }
              } finally {
                try {
                  qs && !qs.done && (os = Ds.return) && os.call(Ds)
                } finally {
                  if (ks) throw ks.error
                }
              }
            }
            return YO(Os, zs)
          }
        };
      return Es
    }
    var NO = function(ss, Cs) {
      return ss.actions.forEach((function(ts) {
        var ks = ts.exec;
        return ks && ks(ss.context, Cs)
      }))
    };

    function mO(ss) {
      var Cs = ss.initialState,
        ts = yO.NotStarted,
        ks = new Set,
        os = {
          _machine: ss,
          send: function(os) {
            ts === yO.Running && (Cs = ss.transition(Cs, os), NO(Cs, IO(os)), ks.forEach((function(ss) {
              return ss(Cs)
            })))
          },
          subscribe: function(ss) {
            return ks.add(ss), ss(Cs), {
              unsubscribe: function() {
                return ks.delete(ss)
              }
            }
          },
          start: function(ks) {
            if (ks) {
              var Es = "object" == typeof ks ? ks : {
                context: ss.config.context,
                value: ks
              };
              Cs = {
                value: Es.value,
                actions: [],
                context: Es.context,
                matches: JO(Es.value)
              }
            }
            return ts = yO.Running, NO(Cs, iO), os
          },
          stop: function() {
            return ts = yO.Stopped, ks.clear(), os
          },
          get state() {
            return Cs
          },
          get status() {
            return ts
          }
        };
      return os
    }

    function jO(ss, Cs) {
      let {
        getCastFn: ts,
        applyEventsSynchronously: ks,
        emitter: os
      } = Cs;
      return mO(eO({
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
          castEvent: ZO({
            lastPlayedEvent: (ss, Cs) => "CAST_EVENT" === Cs.type ? Cs.payload.event : ss.lastPlayedEvent
          }),
          recordTimeOffset: ZO(((ss, Cs) => {
            let ts = ss.timeOffset;
            return "payload" in Cs && "timeOffset" in Cs.payload && (ts = Cs.payload.timeOffset), {
              ...ss,
              timeOffset: ts,
              baselineTime: ss.events[0].timestamp + ts
            }
          })),
          play(ss) {
            var Cs;
            const {
              timer: Es,
              events: Ps,
              baselineTime: Os,
              lastPlayedEvent: zs
            } = ss;
            Es.clear();
            for (const ts of Ps) gO(ts, Os);
            const hs = function(ss, Cs) {
              for (let ts = ss.length - 1; ts >= 0; ts--) {
                const ks = ss[ts];
                if (ks.type === KP.Meta && ks.timestamp <= Cs) return ss.slice(ts)
              }
              return ss
            }(Ps, Os);
            let ps = null == zs ? void 0 : zs.timestamp;
            (null == zs ? void 0 : zs.type) === KP.IncrementalSnapshot && zs.data.source === RP.MouseMove && (ps = zs.timestamp + (null == (Cs = zs.data.positions[0]) ? void 0 : Cs.timeOffset)), Os < (ps || 0) && os.emit(WP.PlayBack);
            const xs = new Array;
            for (const ks of hs)
              if (!(ps && ps < Os && (ks.timestamp <= ps || ks === zs)))
                if (ks.timestamp < Os) xs.push(ks);
                else {
                  const ss = ts(ks, !1);
                  Es.addAction({
                    doAction: () => {
                      ss()
                    },
                    delay: ks.delay
                  })
                } ks(xs), os.emit(WP.Flush), Es.start()
          },
          pause(ss) {
            ss.timer.clear()
          },
          resetLastPlayedEvent: ZO((ss => ({
            ...ss,
            lastPlayedEvent: null
          }))),
          startLive: ZO({
            baselineTime: (ss, Cs) => (ss.timer.start(), "TO_LIVE" === Cs.type && Cs.payload.baselineTime ? Cs.payload.baselineTime : Date.now())
          }),
          addEvent: ZO(((ss, Cs) => {
            const {
              baselineTime: ks,
              timer: os,
              events: Es
            } = ss;
            if ("ADD_EVENT" === Cs.type) {
              const {
                event: ss
              } = Cs.payload;
              gO(ss, ks);
              let Ps = Es.length - 1;
              if (!Es[Ps] || Es[Ps].timestamp <= ss.timestamp) Es.push(ss);
              else {
                let Cs = -1,
                  ts = 0;
                for (; ts <= Ps;) {
                  const Cs = Math.floor((ts + Ps) / 2);
                  Es[Cs].timestamp <= ss.timestamp ? ts = Cs + 1 : Ps = Cs - 1
                } - 1 === Cs && (Cs = ts), Es.splice(Cs, 0, ss)
              }
              const Os = ss.timestamp < ks,
                zs = ts(ss, Os);
              Os ? zs() : os.isActive() && os.addAction({
                doAction: () => {
                  zs()
                },
                delay: ss.delay
              })
            }
            return {
              ...ss,
              events: Es
            }
          }))
        }
      }))
    }
    const sz = new Map;

    function Cz(ss, Cs) {
      let ts = sz.get(ss);
      return ts || (ts = new Map, sz.set(ss, ts)), ts.has(Cs) || ts.set(Cs, []), ts.get(Cs)
    }

    function tz(ss, Cs, ts) {
      return async ks => {
        if (ks && "object" === typeof ks && "rr_type" in ks) {
          if (ts && (ts.isUnchanged = !1), "ImageBitmap" === ks.rr_type && "args" in ks) {
            const os = await tz(ss, Cs, ts)(ks.args);
            return await createImageBitmap.apply(null, os)
          }
          if ("index" in ks) {
            if (ts || null === Cs) return ks;
            const {
              rr_type: ss,
              index: os
            } = ks;
            return Cz(Cs, ss)[os]
          }
          if ("args" in ks) {
            const {
              rr_type: os,
              args: Es
            } = ks;
            return new(0, window[os])(...await Promise.all(Es.map(tz(ss, Cs, ts))))
          }
          if ("base64" in ks) return function(ss) {
            var Cs, ts, ks, os, Es, Ps = .75 * ss.length,
              Os = ss.length,
              zs = 0;
            "=" === ss[ss.length - 1] && (Ps--, "=" === ss[ss.length - 2] && Ps--);
            var hs = new ArrayBuffer(Ps),
              ps = new Uint8Array(hs);
            for (Cs = 0; Cs < Os; Cs += 4) ts = qO[ss.charCodeAt(Cs)], ks = qO[ss.charCodeAt(Cs + 1)], os = qO[ss.charCodeAt(Cs + 2)], Es = qO[ss.charCodeAt(Cs + 3)], ps[zs++] = ts << 2 | ks >> 4, ps[zs++] = (15 & ks) << 4 | os >> 2, ps[zs++] = (3 & os) << 6 | 63 & Es;
            return hs
          }(ks.base64);
          if ("src" in ks) {
            const Cs = ss.get(ks.src);
            if (Cs) return Cs;
            {
              const Cs = new Image;
              return Cs.src = ks.src, ss.set(ks.src, Cs), Cs
            }
          }
          if ("data" in ks && "Blob" === ks.rr_type) {
            const os = await Promise.all(ks.data.map(tz(ss, Cs, ts)));
            return new Blob(os, {
              type: ks.type
            })
          }
        } else if (Array.isArray(ks)) {
          return await Promise.all(ks.map(tz(ss, Cs, ts)))
        }
        return ks
      }
    }
    const kz = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function oz(ss) {
      let {
        mutation: Cs,
        target: ts,
        type: ks,
        imageMap: os,
        errorHandler: Es
      } = ss;
      try {
        const ss = function(ss, Cs) {
          try {
            return Cs === UP.WebGL ? ss.getContext("webgl") || ss.getContext("experimental-webgl") : ss.getContext("webgl2")
          } catch (ts) {
            return null
          }
        }(ts, ks);
        if (!ss) return;
        if (Cs.setter) return void(ss[Cs.property] = Cs.args[0]);
        const Es = ss[Cs.property],
          Ps = await Promise.all(Cs.args.map(tz(os, ss)));
        ! function(ss, Cs) {
          if (!(null == Cs ? void 0 : Cs.constructor)) return;
          const {
            name: ts
          } = Cs.constructor;
          if (!kz.includes(ts)) return;
          const ks = Cz(ss, ts);
          ks.includes(Cs) || ks.push(Cs)
        }(ss, Es.apply(ss, Ps))
      } catch (Ps) {
        Es(Cs, Ps)
      }
    }
    async function Ez(ss) {
      let {
        event: Cs,
        mutation: ts,
        target: ks,
        imageMap: os,
        canvasEventMap: Es,
        errorHandler: Ps
      } = ss;
      try {
        const ss = Es.get(Cs) || ts,
          Os = "commands" in ss ? ss.commands : [ss];
        if ([UP.WebGL, UP.WebGL2].includes(ts.type)) {
          for (let ss = 0; ss < Os.length; ss++) {
            const Cs = Os[ss];
            await oz({
              mutation: Cs,
              type: ts.type,
              target: ks,
              imageMap: os,
              errorHandler: Ps
            })
          }
          return
        }
        await async function(ss) {
          let {
            event: Cs,
            mutations: ts,
            target: ks,
            imageMap: os,
            errorHandler: Es
          } = ss;
          const Ps = ks.getContext("2d");
          if (!Ps) return void Es(ts[0], new Error("Canvas context is null"));
          const Os = ts.map((async ss => Promise.all(ss.args.map(tz(os, Ps)))));
          (await Promise.all(Os)).forEach(((ss, ks) => {
            const Os = ts[ks];
            try {
              if (Os.setter) return void(Ps[Os.property] = Os.args[0]);
              const ts = Ps[Os.property];
              "drawImage" === Os.property && "string" === typeof Os.args[0] ? (os.get(Cs), ts.apply(Ps, Os.args)) : ts.apply(Ps, ss)
            } catch (zs) {
              Es(Os, zs)
            }
          }))
        }({
          event: Cs,
          mutations: Os,
          target: ks,
          imageMap: os,
          errorHandler: Ps
        })
      } catch (Os) {
        Ps(ts, Os)
      }
    }
    class Pz {
      constructor(ss) {
        Es(this, "mediaMap", new Map), Es(this, "warn"), Es(this, "service"), Es(this, "speedService"), Es(this, "emitter"), Es(this, "getCurrentTime"), Es(this, "metadataCallbackMap", new Map), this.warn = ss.warn, this.service = ss.service, this.speedService = ss.speedService, this.emitter = ss.emitter, this.getCurrentTime = ss.getCurrentTime, this.emitter.on(WP.Start, this.start.bind(this)), this.emitter.on(WP.SkipStart, this.start.bind(this)), this.emitter.on(WP.Pause, this.pause.bind(this)), this.emitter.on(WP.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Cs, ts) => {
          this.syncTargetWithState(ts), ss.pause && ts.pause()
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
          time: Cs,
          target: ts,
          mediaState: ks
        } = ss;
        if (ks.isPlaying) {
          const ss = (Cs - ks.lastInteractionTimeOffset) / 1e3 * ks.playbackRate,
            os = "duration" in ts && ts.duration;
          if (Number.isNaN(os)) return void this.waitForMetadata(ts);
          let Es = ks.currentTimeAtLastInteraction + ss;
          ts.loop && !1 !== os && (Es %= os), ts.currentTime = Es
        } else ts.pause(), ts.currentTime = ks.currentTimeAtLastInteraction
      }
      waitForMetadata(ss) {
        if (this.metadataCallbackMap.has(ss)) return;
        if (!("addEventListener" in ss)) return;
        const Cs = () => {
          this.metadataCallbackMap.delete(ss);
          const Cs = this.mediaMap.get(ss);
          Cs && this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: Cs
          })
        };
        this.metadataCallbackMap.set(ss, Cs), ss.addEventListener("loadedmetadata", Cs, {
          once: !0
        })
      }
      getMediaStateFromMutation(ss) {
        let {
          target: Cs,
          timeOffset: ts,
          mutation: ks
        } = ss;
        const os = this.mediaMap.get(Cs),
          {
            type: Es,
            playbackRate: Ps,
            currentTime: Os,
            muted: zs,
            volume: hs,
            loop: ps
          } = ks;
        return {
          isPlaying: Es === yP.Play || Es !== yP.Pause && ((null == os ? void 0 : os.isPlaying) || null !== Cs.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Os ?? (null == os ? void 0 : os.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: ts,
          playbackRate: Ps ?? (null == os ? void 0 : os.playbackRate) ?? 1,
          volume: hs ?? (null == os ? void 0 : os.volume) ?? 1,
          muted: zs ?? (null == os ? void 0 : os.muted) ?? null === Cs.getAttribute("muted"),
          loop: ps ?? (null == os ? void 0 : os.loop) ?? null === Cs.getAttribute("loop")
        }
      }
      syncTargetWithState(ss) {
        const Cs = this.mediaMap.get(ss);
        if (!Cs) return;
        const {
          muted: ts,
          loop: ks,
          volume: os,
          isPlaying: Es
        } = Cs, Ps = this.service.state.matches("paused"), Os = Cs.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: Cs
          }), ss.volume !== os && (ss.volume = os), ss.muted = ts, ss.loop = ks, ss.playbackRate !== Os && (ss.playbackRate = Os), Es && !Ps ? ss.play() : ss.pause()
        } catch (zs) {
          this.warn(`Failed to replay media interactions: ${zs.message||zs}`)
        }
      }
      addMediaElements(ss, Cs, ts) {
        if (!["AUDIO", "VIDEO"].includes(ss.nodeName)) return;
        const ks = ss,
          os = ts.getMeta(ks);
        if (!os || !("attributes" in os)) return;
        const Es = this.service.state.matches("paused"),
          Ps = os.attributes;
        let Os = !1;
        Os = Ps.rr_mediaState ? "played" === Ps.rr_mediaState : null !== ks.getAttribute("autoplay"), Os && Es && ks.pause();
        let zs = 1;
        "number" === typeof Ps.rr_mediaPlaybackRate && (zs = Ps.rr_mediaPlaybackRate);
        let hs = !1;
        hs = "boolean" === typeof Ps.rr_mediaMuted ? Ps.rr_mediaMuted : null !== ks.getAttribute("muted");
        let ps = !1;
        ps = "boolean" === typeof Ps.rr_mediaLoop ? Ps.rr_mediaLoop : null !== ks.getAttribute("loop");
        let xs = 1;
        "number" === typeof Ps.rr_mediaVolume && (xs = Ps.rr_mediaVolume);
        let Ds = 0;
        "number" === typeof Ps.rr_mediaCurrentTime && (Ds = Ps.rr_mediaCurrentTime), this.mediaMap.set(ks, {
          isPlaying: Os,
          currentTimeAtLastInteraction: Ds,
          lastInteractionTimeOffset: Cs,
          playbackRate: zs,
          volume: xs,
          muted: hs,
          loop: ps
        }), this.syncTargetWithState(ks)
      }
      mediaMutation(ss) {
        let {
          target: Cs,
          timeOffset: ts,
          mutation: ks
        } = ss;
        this.mediaMap.set(Cs, this.getMediaStateFromMutation({
          target: Cs,
          timeOffset: ts,
          mutation: ks
        })), this.syncTargetWithState(Cs)
      }
      isSupportedMediaElement(ss) {
        return ["AUDIO", "VIDEO"].includes(ss.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Oz(ss, Cs) {
      if ("DIALOG" !== ss.nodeName || ss instanceof PE) return;
      const ts = ss,
        ks = ts.open,
        os = ks && ts.matches("dialog:modal"),
        Es = ts.getAttribute("rr_open_mode"),
        Ps = "string" === typeof(null == Cs ? void 0 : Cs.attributes.open) || "string" === typeof ts.getAttribute("open"),
        Os = "modal" === Es;
      ks && !(os && "non-modal" === Es || !os && Os) || (ts.isConnected ? (ks && ts.close(), Ps && (Os ? ts.showModal() : ts.show())) : console.warn("dialog is not attached to the dom", ts))
    }

    function zz(ss, Cs) {
      if ("DIALOG" !== ss.nodeName || ss instanceof PE) return;
      const ts = ss;
      ts.isConnected ? null === Cs.attributes.open && (ts.removeAttribute("open"), ts.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", ts)
    }
    const hz = function(ss) {
        return {
          all: ss = ss || new Map,
          on: function(Cs, ts) {
            var ks = ss.get(Cs);
            ks ? ks.push(ts) : ss.set(Cs, [ts])
          },
          off: function(Cs, ts) {
            var ks = ss.get(Cs);
            ks && (ts ? ks.splice(ks.indexOf(ts) >>> 0, 1) : ss.set(Cs, []))
          },
          emit: function(Cs, ts) {
            var ks = ss.get(Cs);
            ks && ks.slice().map((function(ss) {
              ss(ts)
            })), (ks = ss.get("*")) && ks.slice().map((function(ss) {
              ss(Cs, ts)
            }))
          }
        }
      },
      pz = "[replayer]",
      xz = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Dz(ss) {
      return ss.type == KP.IncrementalSnapshot && (ss.data.source == RP.TouchMove || ss.data.source == RP.MouseInteraction && ss.data.type == LP.TouchStart)
    }
    class qz {
      constructor(ss, Cs) {
        var ts = this;
        if (Es(this, "wrapper"), Es(this, "iframe"), Es(this, "UNSAFE_replayCanvas", !1), Es(this, "service"), Es(this, "speedService"), Es(this, "config"), Es(this, "usingVirtualDom", !1), Es(this, "virtualDom", new aE), Es(this, "mouse"), Es(this, "mouseTail", null), Es(this, "tailPositions", []), Es(this, "emitter", hz()), Es(this, "nextUserInteractionEvent"), Es(this, "legacy_missingNodeRetryMap", {}), Es(this, "cache", sk()), Es(this, "imageMap", new Map), Es(this, "canvasEventMap", new Map), Es(this, "mirror", Vs()), Es(this, "styleMirror", new aP), Es(this, "mediaManager"), Es(this, "firstFullSnapshot", null), Es(this, "newDocumentQueue", []), Es(this, "mousePos", null), Es(this, "touchActive", null), Es(this, "lastMouseDownEvent", null), Es(this, "lastHoveredRootNode"), Es(this, "lastSelectionData", null), Es(this, "constructedStyleMutations", []), Es(this, "adoptedStyleSheets", []), Es(this, "handleResize", (ss => {
            this.iframe.style.display = "inherit";
            for (const Cs of [this.mouseTail, this.iframe]) Cs && (Cs.setAttribute("width", String(ss.width)), Cs.setAttribute("height", String(ss.height)))
          })), Es(this, "applyEventsSynchronously", (ss => {
            for (const Cs of ss) {
              switch (Cs.type) {
                case KP.DomContentLoaded:
                case KP.Load:
                  continue;
                case KP.FullSnapshot:
                case KP.Meta:
                case KP.Plugin:
                case KP.IncrementalSnapshot:
              }
              this.getCastFn(Cs, !0)()
            }
          })), Es(this, "getCastFn", (function(ss) {
            let Cs, ks = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ss.type) {
              case KP.DomContentLoaded:
              case KP.Load:
                break;
              case KP.Custom:
                Cs = () => {
                  ts.emitter.emit(WP.CustomEvent, ss)
                };
                break;
              case KP.Meta:
                Cs = () => ts.emitter.emit(WP.Resize, {
                  width: ss.data.width,
                  height: ss.data.height
                });
                break;
              case KP.FullSnapshot:
                Cs = () => {
                  var Cs;
                  if (ts.firstFullSnapshot) {
                    if (ts.firstFullSnapshot === ss) return void(ts.firstFullSnapshot = !0)
                  } else ts.firstFullSnapshot = !0;
                  ts.mediaManager.reset(), ts.styleMirror.reset(), ts.rebuildFullSnapshot(ss, ks), null == (Cs = ts.iframe.contentWindow) || Cs.scrollTo(ss.data.initialOffset)
                };
                break;
              case KP.IncrementalSnapshot:
                Cs = () => {
                  if (ts.applyIncremental(ss, ks), !ks && (ss === ts.nextUserInteractionEvent && (ts.nextUserInteractionEvent = null, ts.backToNormal()), ts.config.skipInactive && !ts.nextUserInteractionEvent)) {
                    for (const Cs of ts.service.state.context.events)
                      if (!(Cs.timestamp <= ss.timestamp) && ts.isUserInteraction(Cs)) {
                        Cs.delay - ss.delay > ts.config.inactivePeriodThreshold * ts.speedService.state.context.timer.speed && (ts.nextUserInteractionEvent = Cs);
                        break
                      } if (ts.nextUserInteractionEvent) {
                      const Cs = ts.nextUserInteractionEvent.delay - ss.delay,
                        ks = {
                          speed: Math.min(Math.round(Cs / 5e3), ts.config.maxSpeed)
                        };
                      ts.speedService.send({
                        type: "FAST_FORWARD",
                        payload: ks
                      }), ts.emitter.emit(WP.SkipStart, ks)
                    }
                  }
                }
            }
            return () => {
              Cs && Cs();
              for (const Cs of ts.config.plugins || []) Cs.handler && Cs.handler(ss, ks, {
                replayer: ts
              });
              ts.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ss
                }
              });
              const os = ts.service.state.context.events.length - 1;
              if (!ts.config.liveMode && ss === ts.service.state.context.events[os]) {
                const Cs = () => {
                  os < ts.service.state.context.events.length - 1 || (ts.backToNormal(), ts.service.send("END"), ts.emitter.emit(WP.Finish))
                };
                let ks = 50;
                ss.type === KP.IncrementalSnapshot && ss.data.source === RP.MouseMove && ss.data.positions.length && (ks += Math.max(0, -ss.data.positions[0].timeOffset)), setTimeout(Cs, ks)
              }
              ts.emitter.emit(WP.EventCast, ss)
            }
          })), !(null == Cs ? void 0 : Cs.liveMode) && ss.length < 2) throw new Error("Replayer need at least 2 events.");
        const ks = {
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
          mouseTail: xz,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, ks, Cs), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(WP.Resize, this.handleResize), this.setupDom();
        for (const Es of this.config.plugins || []) Es.getMirror && Es.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(WP.Flush, (() => {
          if (this.usingVirtualDom) {
            const ts = {
              mirror: this.mirror,
              applyCanvas: (ss, Cs, ts) => {
                Ez({
                  event: ss,
                  mutation: Cs,
                  target: ts,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ss, Cs) => {
                ss.source === RP.StyleSheetRule ? this.applyStyleSheetRule(ss, Cs) : ss.source === RP.StyleDeclaration && this.applyStyleDeclaration(ss, Cs)
              },
              afterAppend: (ss, Cs) => {
                for (const ts of this.config.plugins || []) ts.onBuild && ts.onBuild(ss, {
                  id: Cs,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              nE(this.iframe.contentDocument, this.virtualDom, ts, this.virtualDom.mirror)
            } catch (ss) {
              this.warn(ss)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ss in this.legacy_missingNodeRetryMap) try {
                const Cs = this.legacy_missingNodeRetryMap[ss],
                  ks = lE(Cs.node, this.mirror, this.virtualDom.mirror);
                nE(ks, Cs.node, ts, this.virtualDom.mirror), Cs.node = ks
              } catch (Cs) {
                this.warn(Cs)
              }
            this.constructedStyleMutations.forEach((ss => {
              this.applyStyleSheetMutation(ss)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ss => {
              this.applyAdoptedStyleSheet(ss)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ss, Cs] = this.lastMouseDownEvent;
            ss.dispatchEvent(Cs)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(WP.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const os = new LO([], {
          speed: this.config.speed
        });
        this.service = jO({
          events: ss.map((ss => Cs && Cs.unpackFn ? Cs.unpackFn(ss) : ss)).sort(((ss, Cs) => ss.timestamp - Cs.timestamp)),
          timer: os,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ss => {
          this.emitter.emit(WP.StateChange, {
            player: ss
          })
        })), this.speedService = mO(eO({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: os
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
            setSpeed: (ss, Cs) => {
              "payload" in Cs && ss.timer.setSpeed(Cs.payload.speed)
            },
            recordSpeed: ZO({
              normalSpeed: ss => ss.timer.speed
            }),
            restoreSpeed: ss => {
              ss.timer.setSpeed(ss.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ss => {
          this.emitter.emit(WP.StateChange, {
            speed: ss
          })
        })), this.mediaManager = new Pz({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Ps = this.service.state.context.events.find((ss => ss.type === KP.Meta)),
          Os = this.service.state.context.events.find((ss => ss.type === KP.FullSnapshot));
        if (Ps) {
          const {
            width: ss,
            height: Cs
          } = Ps.data;
          setTimeout((() => {
            this.emitter.emit(WP.Resize, {
              width: ss,
              height: Cs
            })
          }), 0)
        }
        Os && setTimeout((() => {
          var ss;
          this.firstFullSnapshot || (this.firstFullSnapshot = Os, this.rebuildFullSnapshot(Os), null == (ss = this.iframe.contentWindow) || ss.scrollTo(Os.data.initialOffset))
        }), 1), this.service.state.context.events.find(Dz) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ss, Cs) {
        return this.emitter.on(ss, Cs), this
      }
      off(ss, Cs) {
        return this.emitter.off(ss, Cs), this
      }
      setConfig(ss) {
        Object.keys(ss).forEach((Cs => {
          ss[Cs], this.config[Cs] = ss[Cs]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ss.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ss.speed
          }
        }), "undefined" !== typeof ss.mouseTail && (!1 === ss.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ss = this.service.state.context.events[0],
          Cs = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ss.timestamp,
          endTime: Cs.timestamp,
          totalTime: Cs.timestamp - ss.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ss,
          events: Cs
        } = this.service.state.context;
        return ss - Cs[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Cs, ts;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ss
          }
        }), null == (ts = null == (Cs = this.iframe.contentDocument) ? void 0 : Cs.getElementsByTagName("html")[0]) || ts.classList.remove("rrweb-paused"), this.emitter.emit(WP.Start)
      }
      pause(ss) {
        var Cs, ts;
        void 0 === ss && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ss && (this.play(ss), this.service.send({
          type: "PAUSE"
        })), null == (ts = null == (Cs = this.iframe.contentDocument) ? void 0 : Cs.getElementsByTagName("html")[0]) || ts.classList.add("rrweb-paused"), this.emitter.emit(WP.Pause)
      }
      resume() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ss), this.emitter.emit(WP.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(WP.Destroy)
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
        const Cs = this.config.unpackFn ? this.config.unpackFn(ss) : ss;
        Dz(Cs) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Cs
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
        this.cache = sk()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ss) {
          var Cs;
          if (!ss.root.isConnected) throw new Error(Ck);
          const ts = ss.root.ownerDocument.createElement("iframe");
          for (const [os, Es] of Object.entries(ss.iframeAttributes || {})) "sandbox" !== os && ts.setAttribute(os, Es);
          ts.setAttribute("sandbox", "allow-same-origin"), ss.root.appendChild(ts);
          const ks = ts.contentDocument;
          if (!ks || !ts.contentWindow) throw null == (Cs = ts.parentNode) || Cs.removeChild(ts), new Error(Ck);
          return tk.add(ks), ts
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (RO(this.iframe.contentWindow, this.iframe.contentDocument), wP(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const ts = [],
          ks = new Set,
          os = (Cs, os) => {
            if ("DIALOG" === Cs.nodeName && ks.add(Cs), this.collectIframeAndAttachDocument(ts, Cs), this.mediaManager.isSupportedMediaElement(Cs)) {
              const {
                events: ts
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Cs, ss.timestamp - ts[0].timestamp, this.mirror)
            }
            for (const ss of this.config.plugins || []) ss.onBuild && ss.onBuild(Cs, {
              id: os,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), zk(ss.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: os,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), os(this.iframe.contentDocument, ss.data.node.id);
        for (const {
            mutationInQueue: Os,
            builtNode: zs
          }
          of ts) this.attachDocumentToIframe(Os, zs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Os));
        const {
          documentElement: Es,
          head: Ps
        } = this.iframe.contentDocument;
        this.insertStyleRules(Es, Ps), ks.forEach((ss => Oz(ss))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(WP.FullsnapshotRebuilded, ss), Cs || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ss, Cs) {
        var ts;
        const ks = (os = this.config.blockClass, [`.${os} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var os;
        if (this.config.pauseAnimation && ks.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), ks.length)
          if (this.usingVirtualDom) {
            const ts = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(ts, ZE(ts, this.virtualDom.unserializedId)), ss.insertBefore(ts, Cs), ts.rules.push({
              source: RP.StyleSheetRule,
              adds: ks.map(((ss, Cs) => ({
                rule: ss,
                index: Cs
              })))
            })
          } else {
            const os = document.createElement("style");
            ss.insertBefore(os, Cs);
            for (let ss = 0; ss < ks.length; ss++) null == (ts = os.sheet) || ts.insertRule(ks[ss], ss)
          }
      }
      attachDocumentToIframe(ss, Cs) {
        const ts = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          ks = [],
          os = new Set,
          Es = (ss, Es) => {
            "DIALOG" === ss.nodeName && os.add(ss), this.collectIframeAndAttachDocument(ks, ss);
            const Ps = ts.getMeta(ss);
            if ((null == Ps ? void 0 : Ps.type) === iP.Element && "HTML" === (null == Ps ? void 0 : Ps.tagName.toUpperCase())) {
              const {
                documentElement: ss,
                head: ts
              } = Cs.contentDocument;
              this.insertStyleRules(ss, ts)
            }
            if (!this.usingVirtualDom)
              for (const Cs of this.config.plugins || []) Cs.onBuild && Cs.onBuild(ss, {
                id: Es,
                replayer: this
              })
          };
        Ok(ss.node, {
          doc: Cs.contentDocument,
          mirror: ts,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Es,
          cache: this.cache
        }), Es(Cs.contentDocument, ss.node.id);
        for (const {
            mutationInQueue: Ps,
            builtNode: Os
          }
          of ks) this.attachDocumentToIframe(Ps, Os), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Ps));
        os.forEach((ss => Oz(ss)))
      }
      collectIframeAndAttachDocument(ss, Cs) {
        if (SP(Cs, this.mirror)) {
          const ts = this.newDocumentQueue.find((ss => ss.parentId === this.mirror.getId(Cs)));
          ts && ss.push({
            mutationInQueue: ts,
            builtNode: Cs
          })
        }
      }
      waitForStylesheetLoad() {
        var ss;
        const Cs = null == (ss = this.iframe.contentDocument) ? void 0 : ss.head;
        if (Cs) {
          const ss = new Set;
          let ts, ks = this.service.state;
          const os = () => {
            ks = this.service.state
          };
          this.emitter.on(WP.Start, os), this.emitter.on(WP.Pause, os);
          const Es = () => {
            this.emitter.off(WP.Start, os), this.emitter.off(WP.Pause, os)
          };
          Cs.querySelectorAll('link[rel="stylesheet"]').forEach((Cs => {
            Cs.sheet || (ss.add(Cs), Cs.addEventListener("load", (() => {
              ss.delete(Cs), 0 === ss.size && -1 !== ts && (ks.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(WP.LoadStylesheetEnd), ts && clearTimeout(ts), Es())
            })))
          })), ss.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(WP.LoadStylesheetStart), ts = setTimeout((() => {
            ks.matches("playing") && this.play(this.getCurrentTime()), ts = -1, Es()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ss = [];
        for (const Cs of this.service.state.context.events)
          if (Cs.type === KP.IncrementalSnapshot && Cs.data.source === RP.CanvasMutation) {
            ss.push(this.deserializeAndPreloadCanvasEvents(Cs.data, Cs));
            ("commands" in Cs.data ? Cs.data.commands : [Cs.data]).forEach((ss => {
              this.preloadImages(ss, Cs)
            }))
          } return Promise.all(ss)
      }
      preloadImages(ss, Cs) {
        if ("drawImage" === ss.property && "string" === typeof ss.args[0] && !this.imageMap.has(Cs)) {
          const ss = document.createElement("canvas"),
            Cs = ss.getContext("2d"),
            ts = null == Cs ? void 0 : Cs.createImageData(ss.width, ss.height);
          null == Cs || Cs.putImageData(ts, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ss, Cs) {
        if (!this.canvasEventMap.has(Cs)) {
          const ts = {
            isUnchanged: !0
          };
          if ("commands" in ss) {
            const ks = await Promise.all(ss.commands.map((async ss => {
              const Cs = await Promise.all(ss.args.map(tz(this.imageMap, null, ts)));
              return {
                ...ss,
                args: Cs
              }
            })));
            !1 === ts.isUnchanged && this.canvasEventMap.set(Cs, {
              ...ss,
              commands: ks
            })
          } else {
            const ks = await Promise.all(ss.args.map(tz(this.imageMap, null, ts)));
            !1 === ts.isUnchanged && this.canvasEventMap.set(Cs, {
              ...ss,
              args: ks
            })
          }
        }
      }
      applyIncremental(ss, Cs) {
        var ts, ks, os;
        const {
          data: Es
        } = ss;
        switch (Es.source) {
          case RP.Mutation:
            try {
              this.applyMutation(Es, Cs)
            } catch (Ps) {
              this.warn(`Exception in mutation ${Ps.message||Ps}`, Es)
            }
            break;
          case RP.Drag:
          case RP.TouchMove:
          case RP.MouseMove:
            if (Cs) {
              const ss = Es.positions[Es.positions.length - 1];
              this.mousePos = {
                x: ss.x,
                y: ss.y,
                id: ss.id,
                debugData: Es
              }
            } else Es.positions.forEach((ts => {
              const ks = {
                doAction: () => {
                  this.moveAndHover(ts.x, ts.y, ts.id, Cs, Es)
                },
                delay: ts.timeOffset + ss.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(ks)
            })), this.timer.addAction({
              doAction() {},
              delay: ss.delay - (null == (ts = Es.positions[0]) ? void 0 : ts.timeOffset)
            });
            break;
          case RP.MouseInteraction: {
            if (-1 === Es.id) break;
            const ss = new Event(as(LP[Es.type])),
              ts = this.mirror.RPs(Es.id);
            if (!ts) return this.debugNodeNotFound(Es, Es.id);
            this.emitter.emit(WP.MouseInteraction, {
              type: Es.type,
              target: ts
            });
            const {
              triggerFocus: ks
            } = this.config;
            switch (Es.type) {
              case LP.Blur:
                "blur" in ts && ts.blur();
                break;
              case LP.Focus:
                ks && ts.focus && ts.focus({
                  preventScroll: !0
                });
                break;
              case LP.Click:
              case LP.TouchStart:
              case LP.TouchEnd:
              case LP.MouseDown:
              case LP.MouseUp:
                Cs ? (Es.type === LP.TouchStart ? this.touchActive = !0 : Es.type === LP.TouchEnd && (this.touchActive = !1), Es.type === LP.MouseDown ? this.lastMouseDownEvent = [ts, ss] : Es.type === LP.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Es.x || 0,
                  y: Es.y || 0,
                  id: Es.id,
                  debugData: Es
                }) : (Es.type === LP.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Es.x || 0, Es.y || 0, Es.id, Cs, Es), Es.type === LP.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Es.type === LP.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Es.type === LP.TouchEnd ? this.mouse.classList.remove("touch-active") : ts.dispatchEvent(ss));
                break;
              case LP.TouchCancel:
                Cs ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                ts.dispatchEvent(ss)
            }
            break
          }
          case RP.Scroll:
            if (-1 === Es.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.RPs(Es.id);
              if (!ss) return this.debugNodeNotFound(Es, Es.id);
              ss.scrollData = Es;
              break
            }
            this.applyScroll(Es, Cs);
            break;
          case RP.ViewportResize:
            this.emitter.emit(WP.Resize, {
              width: Es.width,
              height: Es.height
            });
            break;
          case RP.Input:
            if (-1 === Es.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.RPs(Es.id);
              if (!ss) return this.debugNodeNotFound(Es, Es.id);
              ss.inputData = Es;
              break
            }
            this.applyInput(Es);
            break;
          case RP.MediaInteraction: {
            const Cs = this.usingVirtualDom ? this.virtualDom.mirror.RPs(Es.id) : this.mirror.RPs(Es.id);
            if (!Cs) return this.debugNodeNotFound(Es, Es.id);
            const ts = Cs,
              {
                events: ks
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: ts,
              timeOffset: ss.timestamp - ks[0].timestamp,
              mutation: Es
            });
            break
          }
          case RP.StyleSheetRule:
          case RP.StyleDeclaration:
            this.usingVirtualDom ? Es.styleId ? this.constructedStyleMutations.push(Es) : Es.id && (null == (ks = this.virtualDom.mirror.RPs(Es.id)) || ks.rules.push(Es)) : this.applyStyleSheetMutation(Es);
            break;
          case RP.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Cs = this.virtualDom.mirror.RPs(Es.id);
              if (!Cs) return this.debugNodeNotFound(Es, Es.id);
              Cs.canvasMutations.push({
                event: ss,
                mutation: Es
              })
            } else {
              const Cs = this.mirror.RPs(Es.id);
              if (!Cs) return this.debugNodeNotFound(Es, Es.id);
              Ez({
                event: ss,
                mutation: Es,
                target: Cs,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case RP.Font:
            try {
              const ss = new FontFace(Es.family, Es.buffer ? new Uint8Array(JSON.parse(Es.fontSource)) : Es.fontSource, Es.descriptors);
              null == (os = this.iframe.contentDocument) || os.fonts.add(ss)
            } catch (Ps) {
              this.warn(Ps)
            }
            break;
          case RP.Selection:
            if (Cs) {
              this.lastSelectionData = Es;
              break
            }
            this.applySelection(Es);
            break;
          case RP.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Es) : this.applyAdoptedStyleSheet(Es)
        }
      }
      applyMutation(ss, Cs) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Cs && (this.usingVirtualDom = !0, iE(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const zs in this.legacy_missingNodeRetryMap) try {
            const ss = this.legacy_missingNodeRetryMap[zs],
              Cs = WE(ss.node, this.virtualDom, this.mirror);
            Cs && (ss.node = Cs)
          } catch (Os) {
            this.warn(Os)
          }
        const ts = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ss.removes = ss.removes.filter((Cs => !!ts.RPs(Cs.id) || (this.warnNodeNotFound(ss, Cs.id), !1))), ss.removes.forEach((Cs => {
          var ks;
          const os = ts.RPs(Cs.id);
          if (!os) return;
          let Es = ts.RPs(Cs.parentId);
          if (!Es) return this.warnNodeNotFound(ss, Cs.parentId);
          if (Cs.isShadow && vP(Es) && (Es = Es.shadowRoot), ts.removeNodeFromMap(os), Es) try {
            Es.removeChild(os), this.usingVirtualDom && "#text" === os.nodeName && "STYLE" === Es.nodeName && (null == (ks = Es.rules) ? void 0 : ks.length) > 0 && (Es.rules = [])
          } catch (Os) {
            if (!(Os instanceof DOMException)) throw Os;
            this.warn("parent could not remove child in mutation", Es, os, ss)
          }
        }));
        const ks = {
            ...this.legacy_missingNodeRetryMap
          },
          os = [],
          Es = ss => {
            var Cs, Es;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Ps = ts.RPs(ss.parentId);
            if (!Ps) return ss.node.type === iP.Document ? this.newDocumentQueue.push(ss) : os.push(ss);
            ss.node.isShadow && (vP(Ps) || Ps.attachShadow({
              mode: "open"
            }), Ps = Ps.shadowRoot);
            let Os = null,
              zs = null;
            if (ss.previousId && (Os = ts.RPs(ss.previousId)), ss.nextId && (zs = ts.RPs(ss.nextId)), (ss => {
                let Cs = null;
                return ss.nextId && (Cs = ts.RPs(ss.nextId)), null !== ss.nextId && void 0 !== ss.nextId && -1 !== ss.nextId && !Cs
              })(ss)) return os.push(ss);
            if (ss.node.rootId && !ts.RPs(ss.node.rootId)) return;
            const hs = ss.node.rootId ? ts.RPs(ss.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (SP(Ps, ts)) return void this.attachDocumentToIframe(ss, Ps);
            const ps = (ss, Cs) => {
                if (!this.usingVirtualDom) {
                  Oz(ss);
                  for (const ts of this.config.plugins || []) ts.onBuild && ts.onBuild(ss, {
                    id: Cs,
                    replayer: this
                  })
                }
              },
              xs = Ok(ss.node, {
                doc: hs,
                mirror: ts,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: ps
              });
            if (-1 === ss.previousId || -1 === ss.nextId) return void(ks[ss.node.id] = {
              node: xs,
              mutation: ss
            });
            const Ds = ts.getMeta(Ps);
            if (Ds && Ds.type === iP.Element && ss.node.type === iP.Text) {
              const ss = Array.isArray(Ps.childNodes) ? Ps.childNodes : Array.from(Ps.childNodes);
              if ("textarea" === Ds.tagName)
                for (const Cs of ss) Cs.nodeType === Ps.TEXT_NODE && Ps.removeChild(Cs);
              else if ("style" === Ds.tagName && 1 === ss.length)
                for (const Cs of ss) Cs.nodeType !== Ps.TEXT_NODE || ts.hasNode(Cs) || (xs.textContent = Cs.textContent, Ps.removeChild(Cs))
            } else if ((null == Ds ? void 0 : Ds.type) === iP.Document) {
              const ts = Ps;
              ss.node.type === iP.DocumentType && (null == (Cs = ts.childNodes[0]) ? void 0 : Cs.nodeType) === Node.DOCUMENT_TYPE_NODE && ts.removeChild(ts.childNodes[0]), "HTML" === xs.nodeName && ts.documentElement && ts.removeChild(ts.documentElement)
            }
            if (Os && Os.nextSibling && Os.nextSibling.parentNode ? Ps.insertBefore(xs, Os.nextSibling) : zs && zs.parentNode ? Ps.contains(zs) ? Ps.insertBefore(xs, zs) : Ps.insertBefore(xs, null) : Ps.appendChild(xs), ps(xs, ss.node.id), this.usingVirtualDom && "#text" === xs.nodeName && "STYLE" === Ps.nodeName && (null == (Es = Ps.rules) ? void 0 : Es.length) > 0 && (Ps.rules = []), SP(xs, this.mirror)) {
              const ss = this.mirror.getId(xs),
                Cs = this.newDocumentQueue.find((Cs => Cs.parentId === ss));
              Cs && (this.attachDocumentToIframe(Cs, xs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Cs)))
            }(ss.previousId || ss.nextId) && this.legacy_resolveMissingNode(ks, Ps, xs, ss)
          };
        ss.adds.forEach((ss => {
          Es(ss)
        }));
        const Ps = Date.now();
        for (; os.length;) {
          const ss = XP(os);
          if (os.length = 0, Date.now() - Ps > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ss);
            break
          }
          for (const Cs of ss) {
            ts.RPs(Cs.value.parentId) ? AP(Cs, (ss => {
              Es(ss)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Cs)
          }
        }
        Object.keys(ks).length && Object.assign(this.legacy_missingNodeRetryMap, ks), GP(ss.texts).forEach((Cs => {
          var ks;
          const os = ts.RPs(Cs.id);
          if (!os) {
            if (ss.removes.find((ss => ss.id === Cs.id))) return;
            return this.warnNodeNotFound(ss, Cs.id)
          }
          const Es = os.parentElement;
          if (Cs.value && Es && "STYLE" === Es.tagName ? os.textContent = jt(Cs.value, this.cache) : os.textContent = Cs.value, this.usingVirtualDom) {
            const ss = os.parentNode;
            (null == (ks = null == ss ? void 0 : ss.rules) ? void 0 : ks.length) > 0 && (ss.rules = [])
          }
        })), ss.attributes.forEach((Cs => {
          var ks;
          const os = ts.RPs(Cs.id);
          if (!os) {
            if (ss.removes.find((ss => ss.id === Cs.id))) return;
            return this.warnNodeNotFound(ss, Cs.id)
          }
          for (const ss in Cs.attributes)
            if ("string" === typeof ss) {
              const Ps = Cs.attributes[ss];
              if (null === Ps) os.removeAttribute(ss), "open" === ss && zz(os, Cs);
              else if ("string" === typeof Ps) try {
                if ("_cssText" === ss && ("LINK" === os.nodeName || "STYLE" === os.nodeName)) try {
                  const ss = ts.getMeta(os),
                    ks = Ok({
                      ...ss,
                      attributes: {
                        ...ss.attributes,
                        ...Cs.attributes
                      }
                    }, {
                      doc: os.ownerDocument,
                      mirror: ts,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ss.attributes, Cs.attributes);
                  const Es = os.nextSibling,
                    Ps = os.parentNode;
                  if (ks && Ps) {
                    Ps.removeChild(os), Ps.insertBefore(ks, Es), ts.replace(Cs.id, ks);
                    break
                  }
                } catch (Es) {}
                if ("value" === ss && "TEXTAREA" === os.nodeName) {
                  const ss = os;
                  ss.childNodes.forEach((Cs => ss.removeChild(Cs)));
                  const Cs = null == (ks = os.ownerDocument) ? void 0 : ks.createTextNode(Ps);
                  Cs && ss.appendChild(Cs)
                } else os.setAttribute(ss, Ps);
                "rr_open_mode" === ss && "DIALOG" === os.nodeName && Oz(os, Cs)
              } catch (Os) {
                this.warn("An error occurred may due to the checkout feature.", Os)
              } else if ("style" === ss) {
                const ss = Ps,
                  Cs = os;
                for (const ts in ss)
                  if (!1 === ss[ts]) Cs.style.removeProperty(ts);
                  else if (ss[ts] instanceof Array) {
                  const ks = ss[ts];
                  Cs.style.setProperty(ts, ks[0], ks[1])
                } else {
                  const ks = ss[ts];
                  Cs.style.setProperty(ts, ks)
                }
              }
            }
        }))
      }
      applyScroll(ss, Cs) {
        var ts, ks;
        const os = this.mirror.RPs(ss.id);
        if (!os) return this.debugNodeNotFound(ss, ss.id);
        const Es = this.mirror.getMeta(os);
        if (os === this.iframe.contentDocument) null == (ts = this.iframe.contentWindow) || ts.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: Cs ? "auto" : "smooth"
        });
        else if ((null == Es ? void 0 : Es.type) === iP.Document) null == (ks = os.defaultView) || ks.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: Cs ? "auto" : "smooth"
        });
        else try {
          os.scrollTo({
            top: ss.y,
            left: ss.x,
            behavior: Cs ? "auto" : "smooth"
          })
        } catch (Ps) {}
      }
      applyInput(ss) {
        const Cs = this.mirror.RPs(ss.id);
        if (!Cs) return this.debugNodeNotFound(ss, ss.id);
        try {
          Cs.checked = ss.isChecked, Cs.value = ss.text
        } catch (ts) {}
      }
      applySelection(ss) {
        try {
          const Cs = new Set,
            ts = ss.LT.map((ss => {
              let {
                start: ts,
                startOffset: ks,
                end: os,
                endOffset: Es
              } = ss;
              const Ps = this.mirror.RPs(ts),
                Os = this.mirror.RPs(os);
              if (!Ps || !Os) return;
              const zs = new Range;
              zs.setStart(Ps, ks), zs.setEnd(Os, Es);
              const hs = Ps.ownerDocument,
                ps = null == hs ? void 0 : hs.getSelection();
              return ps && Cs.add(ps), {
                range: zs,
                selection: ps
              }
            }));
          Cs.forEach((ss => ss.removeAllRanges())), ts.forEach((ss => {
            var Cs;
            return ss && (null == (Cs = ss.selection) ? void 0 : Cs.addRange(ss.range))
          }))
        } catch (Cs) {}
      }
      applyStyleSheetMutation(ss) {
        var Cs;
        let ts = null;
        ss.styleId ? ts = this.styleMirror.getStyle(ss.styleId) : ss.id && (ts = (null == (Cs = this.mirror.RPs(ss.id)) ? void 0 : Cs.sheet) || null), ts && (ss.source === RP.StyleSheetRule ? this.applyStyleSheetRule(ss, ts) : ss.source === RP.StyleDeclaration && this.applyStyleDeclaration(ss, ts))
      }
      applyStyleSheetRule(ss, Cs) {
        var ts, ks, os, Es;
        if (null == (ts = ss.adds) || ts.forEach((ss => {
            let {
              rule: ts,
              index: ks
            } = ss;
            try {
              if (Array.isArray(ks)) {
                const {
                  positions: ss,
                  index: os
                } = VP(ks), Es = lP(Cs.cssRules, ss);
                null == Es || Es.insertRule(ts, os)
              } else {
                const ss = void 0 === ks ? void 0 : Math.min(ks, Cs.cssRules.length);
                null == Cs || Cs.insertRule(ts, ss)
              }
            } catch (os) {}
          })), null == (ks = ss.removes) || ks.forEach((ss => {
            let {
              index: ts
            } = ss;
            try {
              if (Array.isArray(ts)) {
                const {
                  positions: ss,
                  index: ks
                } = VP(ts), os = lP(Cs.cssRules, ss);
                null == os || os.deleteRule(ks || 0)
              } else null == Cs || Cs.deleteRule(ts)
            } catch (ks) {}
          })), "string" === typeof ss.replace) try {
          null == (os = Cs.replace) || os.call(Cs, ss.replace)
        } catch (Ps) {}
        if ("string" === typeof ss.replaceSync) try {
          null == (Es = Cs.replaceSync) || Es.call(Cs, ss.replaceSync)
        } catch (Ps) {}
      }
      applyStyleDeclaration(ss, Cs) {
        if (ss.set) {
          const ts = lP(Cs.rules, ss.index);
          (null == ts ? void 0 : ts.style) && ts.style.setProperty(ss.set.property, ss.set.value, ss.set.priority)
        }
        if (ss.remove) {
          const ts = lP(Cs.rules, ss.index);
          (null == ts ? void 0 : ts.style) && ts.style.removeProperty(ss.remove.property)
        }
      }
      applyAdoptedStyleSheet(ss) {
        var Cs;
        const ts = this.mirror.RPs(ss.id);
        if (!ts) return;
        null == (Cs = ss.styles) || Cs.forEach((ss => {
          var Cs;
          let ks = null,
            os = null;
          if (vP(ts) ? os = (null == (Cs = ts.ownerDocument) ? void 0 : Cs.defaultView) || null : "#document" === ts.nodeName && (os = ts.defaultView), os) try {
            ks = new os.CSSStyleSheet, this.styleMirror.add(ks, ss.styleId), this.applyStyleSheetRule({
              source: RP.StyleSheetRule,
              adds: ss.rules
            }, ks)
          } catch (Es) {}
        }));
        let ks = 0;
        const os = (ss, Cs) => {
          const ts = Cs.map((ss => this.styleMirror.getStyle(ss))).filter((ss => null !== ss));
          vP(ss) ? ss.shadowRoot.adoptedStyleSheets = ts : "#document" === ss.nodeName && (ss.adoptedStyleSheets = ts), ts.length !== Cs.length && ks < 10 && (setTimeout((() => os(ss, Cs)), 0 + 100 * ks), ks++)
        };
        os(ts, ss.styleIds)
      }
      legacy_resolveMissingNode(ss, Cs, ts, ks) {
        const {
          previousId: os,
          nextId: Es
        } = ks, Ps = os && ss[os], Os = Es && ss[Es];
        if (Ps) {
          const {
            node: ks,
            mutation: os
          } = Ps;
          Cs.insertBefore(ks, ts), delete ss[os.node.id], delete this.legacy_missingNodeRetryMap[os.node.id], (os.previousId || os.nextId) && this.legacy_resolveMissingNode(ss, Cs, ks, os)
        }
        if (Os) {
          const {
            node: ks,
            mutation: os
          } = Os;
          Cs.insertBefore(ks, ts.nextSibling), delete ss[os.node.id], delete this.legacy_missingNodeRetryMap[os.node.id], (os.previousId || os.nextId) && this.legacy_resolveMissingNode(ss, Cs, ks, os)
        }
      }
      moveAndHover(ss, Cs, ts, ks, os) {
        const Es = this.mirror.RPs(ts);
        if (!Es) return this.debugNodeNotFound(os, ts);
        const Ps = nP(Es, this.iframe),
          Os = ss * Ps.absoluteScale + Ps.x,
          zs = Cs * Ps.absoluteScale + Ps.y;
        this.mouse.style.left = `${Os}px`, this.mouse.style.top = `${zs}px`, ks || this.drawMouseTail({
          x: Os,
          y: zs
        }), this.hoverElements(Es)
      }
      drawMouseTail(ss) {
        if (!this.mouseTail) return;
        const {
          lineCap: Cs,
          lineWidth: ts,
          strokeStyle: ks,
          duration: os
        } = !0 === this.config.mouseTail ? xz : Object.assign({}, xz, this.config.mouseTail), Es = () => {
          if (!this.mouseTail) return;
          const ss = this.mouseTail.getContext("2d");
          ss && this.tailPositions.length && (ss.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ss.beginPath(), ss.lineWidth = ts, ss.lineCap = Cs, ss.strokeStyle = ks, ss.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Cs => ss.lineTo(Cs.x, Cs.y))), ss.stroke())
        };
        this.tailPositions.push(ss), Es(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Cs => Cs !== ss)), Es()
        }), os / this.speedService.state.context.timer.speed)
      }
      hoverElements(ss) {
        var Cs;
        null == (Cs = this.lastHoveredRootNode || this.iframe.contentDocument) || Cs.querySelectorAll(".\\:hover").forEach((ss => {
          ss.classList.remove(":hover")
        })), this.lastHoveredRootNode = ss.getRootNode();
        let ts = ss;
        for (; ts;) ts.classList && ts.classList.add(":hover"), ts = ts.parentElement
      }
      isUserInteraction(ss) {
        return ss.type === KP.IncrementalSnapshot && (ss.data.source > RP.Mutation && ss.data.source <= RP.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(WP.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ss, Cs) {
        this.warn(`Node with id '${Cs}' not found. `, ss)
      }
      warnCanvasMutationFailed(ss, Cs) {
        this.warn("Has error on canvas update", Cs, "canvas mutation:", ss)
      }
      debugNodeNotFound(ss, Cs) {
        this.debug(`Node with id '${Cs}' not found. `, ss)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          this.config.logger.warn(pz, ...Cs)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          this.config.logger.log(pz, ...Cs)
        }
      }
    }
    const {
      addCustomEvent: fz
    } = KO, {
      freezePage: Hz
    } = KO, {
      takeFullSnapshot: Tz
    } = KO
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);