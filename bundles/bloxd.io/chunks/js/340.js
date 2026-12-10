/*! For license information please see usu52f.340.843dbb8e.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44999: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => HE,
      c: () => TE,
      f: () => hE,
      i: () => UK
    });
    var us, ns = Object.defineProperty,
      cs = (ss, ws, Gs) => ((ss, ws, Gs) => ws in ss ? ns(ss, ws, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gs
      }) : ss[ws] = Gs)(ss, "symbol" !== typeof ws ? ws + "" : ws, Gs),
      Es = Object.defineProperty,
      Ks = (ss, ws, Gs) => ((ss, ws, Gs) => ws in ss ? Es(ss, ws, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gs
      }) : ss[ws] = Gs)(ss, "symbol" !== typeof ws ? ws + "" : ws, Gs),
      bs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(bs || {});
    const os = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Zs = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Us = {},
      Ps = {};

    function xs(ss) {
      if (Us[ss]) return Us[ss];
      const ws = globalThis[ss],
        Gs = ws.prototype,
        us = ss in os ? os[ss] : void 0,
        ns = Boolean(us && us.every((ss => {
          var ws, us;
          return Boolean(null == (us = null == (ws = Object.getOwnPropertyDescriptor(Gs, ss)) ? void 0 : ws.get) ? void 0 : us.toString().includes("[native code]"))
        }))),
        cs = ss in Zs ? Zs[ss] : void 0,
        Es = Boolean(cs && cs.every((ss => {
          var ws;
          return "function" === typeof Gs[ss] && (null == (ws = Gs[ss]) ? void 0 : ws.toString().includes("[native code]"))
        })));
      if (ns && Es && !globalThis.Zone) return Us[ss] = ws.prototype, ws.prototype;
      try {
        const us = document.createElement("iframe");
        us.style.display = "none", document.body.appendChild(us);
        const ns = us.contentWindow;
        if (!ns) return ws.prototype;
        const cs = ns[ss].prototype;
        if (!cs) return us.remove(), Gs;
        const Es = navigator.userAgent;
        return Es.includes("Safari") && !Es.includes("Chrome") ? (us.classList.add("rr-block"), us.setAttribute("__rrwebUntaintedMutationObserver", ""), Ps[ss] = () => us.remove()) : us.remove(), Us[ss] = cs
      } catch {
        return Gs
      }
    }
    const qs = {};

    function ks(ss, ws, Gs) {
      var us, ns;
      const cs = null == (us = qs[ss]) ? void 0 : us[Gs];
      if (cs) return cs.call(ws);
      const Es = xs(ss),
        Ks = null == (ns = Object.getOwnPropertyDescriptor(Es, Gs)) ? void 0 : ns.get;
      return Ks ? ((qs[ss] || (qs[ss] = {}))[Gs] = Ks, Ks.call(ws)) : ws[Gs]
    }
    const Qs = {};

    function Ms(ss, ws, Gs) {
      const us = `${ss}.${String(Gs)}`;
      if (Qs[us]) return Qs[us].bind(ws);
      const ns = xs(ss)[Gs];
      return "function" !== typeof ns ? ws[Gs] : (Qs[us] = ns, ns.bind(ws))
    }
    let ls = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ls = () => (new Date).getTime());
    const Cs = {
      ownerDocument: function(ss) {
        return ks("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return ks("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return ks("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return ks("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return ks("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return ks("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return ks("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return ks("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return ks("Node", ss, "previousSibling")
      },
      contains: function(ss, ws) {
        return Ms("Node", ss, "contains")(ws)
      },
      getRootNode: function(ss) {
        return Ms("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? ks("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? ks("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, ws) {
        return ks("Element", ss, "querySelector")(ws)
      },
      querySelectorAll: function(ss, ws) {
        return ks("Element", ss, "querySelectorAll")(ws)
      },
      nowTimestamp: ls,
      mutationObserverCtor: function() {
        return [xs("MutationObserver").constructor, Ps.MutationObserver ?? (() => {})]
      },
      patch: function(ss, ws, Gs) {
        try {
          if (!(ws in ss)) return () => {};
          const us = ss[ws],
            ns = Gs(us);
          return "function" === typeof ns && (ns.prototype = ns.prototype || {}, Object.defineProperties(ns, {
            __rrweb_original__: {
              enumerable: !1,
              value: us
            }
          })), ss[ws] = ns, () => {
            ss[ws] = us
          }
        } catch {
          return () => {}
        }
      }
    };

    function ms(ss) {
      return ss.nodeType === ss.ELEMENT_NODE
    }

    function gs(ss) {
      const ws = ss && "host" in ss && "mode" in ss && Cs.host(ss) || null;
      return Boolean(ws && "shadowRoot" in ws && Cs.shadowRoot(ws) === ss)
    }

    function rs(ss) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ss)
    }

    function Ds(ss) {
      try {
        const Gs = ss.rules || ss.cssRules;
        if (!Gs) return null;
        let us = ss.href;
        !us && ss.ownerNode && (us = ss.ownerNode.baseURI);
        const ns = Array.from(Gs, (ss => ys(ss, us))).join("");
        return (ws = ns).includes(" background-clip: text;") && !ws.includes(" -webkit-background-clip: text;") && (ws = ws.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ws
      } catch (Gs) {
        return null
      }
      var ws
    }

    function ys(ss, ws) {
      if (function(ss) {
          return "styleSheet" in ss
        }(ss)) {
        let ws;
        try {
          ws = Ds(ss.styleSheet) || function(ss) {
            const {
              cssText: ws
            } = ss;
            if (ws.split('"').length < 3) return ws;
            const Gs = ["@import", `url(${JSON.stringify(ss.href)})`];
            return "" === ss.layerName ? Gs.push("layer") : ss.layerName && Gs.push(`layer(${ss.layerName})`), ss.supportsText && Gs.push(`supports(${ss.supportsText})`), ss.media.length && Gs.push(ss.media.mediaText), Gs.join(" ") + ";"
          }(ss)
        } catch (Gs) {
          ws = ss.cssText
        }
        return ss.styleSheet.href ? Rs(ws, ss.styleSheet.href) : ws
      } {
        let Gs = ss.cssText;
        return function(ss) {
          return "selectorText" in ss
        }(ss) && ss.selectorText.includes(":") && (Gs = function(ss) {
          const ws = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ss.replace(ws, "$1\\$2")
        }(Gs)), ws ? Rs(Gs, ws) : Gs
      }
    }
    class Fs {
      constructor() {
        Ks(this, "idNodeMap", new Map), Ks(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var ws;
        if (!ss) return -1;
        return (null == (ws = this.getMeta(ss)) ? void 0 : ws.id) ?? -1
      }
      WEs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const ws = this.getId(ss);
        this.idNodeMap.delete(ws), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, ws) {
        const Gs = ws.id;
        this.idNodeMap.set(Gs, ss), this.nodeMetaMap.set(ss, ws)
      }
      replace(ss, ws) {
        const Gs = this.WEs(ss);
        if (Gs) {
          const ss = this.nodeMetaMap.get(Gs);
          ss && this.nodeMetaMap.set(ws, ss)
        }
        this.idNodeMap.set(ss, ws)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function zs() {
      return new Fs
    }

    function Os(ss) {
      let {
        element: ws,
        maskInputOptions: Gs,
        tagName: us,
        type: ns,
        value: cs,
        maskInputFn: Es
      } = ss, Ks = cs || "";
      const bs = ns && Is(ns);
      return (Gs[us.toLowerCase()] || bs && Gs[bs]) && (Ks = Es ? Es(Ks, ws) : "*".repeat(Ks.length)), Ks
    }

    function Is(ss) {
      return ss.toLowerCase()
    }
    const es = "__rrweb_original__";

    function Bs(ss) {
      const ws = ss.type;
      return ss.hasAttribute("data-rr-is-password") ? "password" : ws ? Is(ws) : null
    }

    function Hs(ss, ws) {
      let Gs;
      try {
        Gs = new URL(ss, ws ?? window.location.href)
      } catch (ns) {
        return null
      }
      const us = Gs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == us ? void 0 : us[1]) ?? null
    }
    const Ts = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      hs = /^(?:[a-z+]+:)?\/\//i,
      Ss = /^www\..*/i,
      ts = /^(data:)([^,]*),(.*)/i;

    function Rs(ss, ws) {
      return (ss || "").replace(Ts, ((ss, Gs, us, ns, cs, Es) => {
        const Ks = us || cs || Es,
          bs = Gs || ns || "";
        if (!Ks) return ss;
        if (hs.test(Ks) || Ss.test(Ks)) return `url(${bs}${Ks}${bs})`;
        if (ts.test(Ks)) return `url(${bs}${Ks}${bs})`;
        if ("/" === Ks[0]) return `url(${bs}${function(ss){let ws="";return ws=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],ws=ws.split("?")[0],ws}(ws)+Ks}${bs})`;
        const os = Ks.split("#")[0],
          Zs = Ks.substring(os.length),
          Us = ws.split("#")[0].split("/"),
          Ps = os.split("/");
        Us.pop();
        for (const ws of Ps) "." !== ws && (".." === ws ? Us.pop() : Us.push(ws));
        return `url(${bs}${Us.join("/")}${Zs}${bs})`
      }))
    }
    const Ws = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Vs = new RegExp(`${Ws}|\\b(0)px?`, "g"),
      Ls = new RegExp(Ws, "g");

    function ps(ss) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ss.replace(Ls, "") : ss.replace(Vs, "$1")
    }

    function vs(ss, ws) {
      return function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = Array.from(ws.childNodes),
          ns = [];
        let cs = 0;
        if (us.length > 1 && ss && "string" === typeof ss) {
          let ws = ps(ss, Gs);
          const Es = ws.length / ss.length;
          for (let Ks = 1; Ks < us.length; Ks++)
            if (us[Ks].textContent && "string" === typeof us[Ks].textContent) {
              const bs = ps(us[Ks].textContent, Gs),
                os = 100;
              let Zs = 3;
              for (; Zs < bs.length && (bs[Zs].match(/[a-zA-Z0-9]/) || -1 !== bs.indexOf(bs.substring(0, Zs), 1)); Zs++);
              for (; Zs < bs.length; Zs++) {
                let Us = bs.substring(0, Zs),
                  Ps = ws.split(Us),
                  xs = -1;
                if (2 === Ps.length) xs = Ps[0].length;
                else if (Ps.length > 2 && "" === Ps[0] && "" !== us[Ks - 1].textContent) xs = ws.indexOf(Us, 1);
                else if (1 === Ps.length) {
                  if (Us = Us.substring(0, Us.length - 1), Ps = ws.split(Us), Ps.length <= 1) return ns.push(ss), ns;
                  Zs = os + 1
                } else Zs === bs.length - 1 && (xs = ws.indexOf(Us));
                if (Ps.length >= 2 && Zs > os) {
                  const ss = us[Ks - 1].textContent;
                  if (ss && "string" === typeof ss) {
                    const Gs = ps(ss).length;
                    xs = ws.indexOf(Us, Gs)
                  } - 1 === xs && (xs = Ps[0].length)
                }
                if (-1 !== xs) {
                  let Ks = Math.floor(xs / Es);
                  for (; Ks > 0 && Ks < ss.length;) {
                    if (cs += 1, cs > 50 * us.length) return ns.push(ss), ns;
                    const bs = ps(ss.substring(0, Ks), Gs);
                    if (bs.length === xs) {
                      ns.push(ss.substring(0, Ks)), ss = ss.substring(Ks), ws = ws.substring(xs);
                      break
                    }
                    bs.length < xs ? Ks += Math.max(1, Math.floor((xs - bs.length) / Es)) : Ks -= Math.max(1, Math.floor((bs.length - xs) * Es))
                  }
                  break
                }
              }
            }
        }
        return ns.push(ss), ns
      }(ss, ws).join("/* rr_split */")
    }
    let Ys = 1;
    const as = new RegExp("[^a-z0-9-_:]");

    function fs() {
      return Ys++
    }
    let Ns, Xs;
    const As = /^[^ \t\n\r\u000c]+/,
      ds = /^[, \t\n\r\u000c]+/;
    const is = new WeakMap;

    function sw(ss, ws) {
      return ws && "" !== ws.trim() ? Gw(ss, ws) : ws
    }

    function ww(ss) {
      return Boolean("svg" === ss.tagName || ss.ownerSVGElement)
    }

    function Gw(ss, ws) {
      let Gs = is.get(ss);
      if (Gs || (Gs = ss.createElement("a"), is.set(ss, Gs)), ws) {
        if (ws.startsWith("blob:") || ws.startsWith("data:")) return ws
      } else ws = "";
      return Gs.setAttribute("href", ws), Gs.href
    }

    function uw(ss, ws, Gs, us) {
      return us ? "src" === Gs || "href" === Gs && ("use" !== ws || "#" !== us[0]) || "xlink:href" === Gs && "#" !== us[0] || "background" === Gs && ["table", "td", "th"].includes(ws) ? sw(ss, us) : "srcset" === Gs ? function(ss, ws) {
        if ("" === ws.trim()) return ws;
        let Gs = 0;

        function us(ss) {
          let us;
          const ns = ss.exec(ws.substring(Gs));
          return ns ? (us = ns[0], Gs += us.length, us) : ""
        }
        const ns = [];
        for (; us(ds), !(Gs >= ws.length);) {
          let cs = us(As);
          if ("," === cs.slice(-1)) cs = sw(ss, cs.substring(0, cs.length - 1)), ns.push(cs);
          else {
            let us = "";
            cs = sw(ss, cs);
            let Es = !1;
            for (;;) {
              const ss = ws.charAt(Gs);
              if ("" === ss) {
                ns.push((cs + us).trim());
                break
              }
              if (Es) ")" === ss && (Es = !1);
              else {
                if ("," === ss) {
                  Gs += 1, ns.push((cs + us).trim());
                  break
                }
                "(" === ss && (Es = !0)
              }
              us += ss, Gs += 1
            }
          }
        }
        return ns.join(", ")
      }(ss, us) : "style" === Gs ? Rs(us, Gw(ss)) : "object" === ws && "data" === Gs ? sw(ss, us) : us : us
    }

    function nw(ss, ws, Gs) {
      return ["video", "audio"].includes(ss) && "autoplay" === Is(ws)
    }

    function Ew(ss, ws, Gs) {
      if (!ss) return !1;
      if (ss.nodeType !== ss.ELEMENT_NODE) return !!Gs && Ew(Cs.parentNode(ss), ws, Gs);
      for (let us = ss.classList.length; us--;) {
        const Gs = ss.classList[us];
        if (ws.test(Gs)) return !0
      }
      return !!Gs && Ew(Cs.parentNode(ss), ws, Gs)
    }

    function Jw(ss, ws, Gs, us) {
      let ns;
      if (ms(ss)) {
        if (ns = ss, !Cs.childNodes(ns).length) return !1
      } else {
        if (null === Cs.parentElement(ss)) return !1;
        ns = Cs.parentElement(ss)
      }
      try {
        if ("string" === typeof ws) {
          if (us) {
            if (ns.closest(`.${ws}`)) return !0
          } else if (ns.classList.contains(ws)) return !0
        } else if (Ew(ns, ws, us)) return !0;
        if (Gs)
          if (us) {
            if (ns.closest(Gs)) return !0
          } else if (ns.matches(Gs)) return !0
      } catch (cs) {}
      return !1
    }

    function Kw(ss, ws) {
      const {
        doc: Gs,
        mirror: us,
        blockClass: ns,
        blockSelector: cs,
        needsMask: Es,
        inlineStylesheet: Ks,
        maskInputOptions: os = {},
        maskTextFn: Zs,
        maskInputFn: Us,
        dataURLOptions: Ps = {},
        inlineImages: xs,
        recordCanvas: qs,
        keepIframeSrcFn: ks,
        newlyAddedElement: Qs = !1,
        cssCaptured: Ms = !1
      } = ws, ls = function(ss, ws) {
        if (!ws.hasNode(ss)) return;
        const Gs = ws.getId(ss);
        return 1 === Gs ? void 0 : Gs
      }(Gs, us);
      switch (ss.nodeType) {
        case ss.DOCUMENT_NODE:
          return "CSS1Compat" !== ss.compatMode ? {
            type: bs.Document,
            childNodes: [],
            compatMode: ss.compatMode
          } : {
            type: bs.Document,
            childNodes: []
          };
        case ss.DOCUMENT_TYPE_NODE:
          return {
            type: bs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: ls
          };
        case ss.ELEMENT_NODE:
          return function(ss, ws) {
            const {
              doc: Gs,
              blockClass: us,
              blockSelector: ns,
              inlineStylesheet: cs,
              maskInputOptions: Es = {},
              maskInputFn: Ks,
              dataURLOptions: os = {},
              inlineImages: Zs,
              recordCanvas: Us,
              keepIframeSrcFn: Ps,
              newlyAddedElement: xs = !1,
              rootId: qs
            } = ws, ks = function(ss, ws, Gs) {
              try {
                if ("string" === typeof ws) {
                  if (ss.classList.contains(ws)) return !0
                } else
                  for (let Gs = ss.classList.length; Gs--;) {
                    const us = ss.classList[Gs];
                    if (ws.test(us)) return !0
                  }
                if (Gs) return ss.matches(Gs)
              } catch (us) {}
              return !1
            }(ss, us, ns), Qs = function(ss) {
              if (ss instanceof HTMLFormElement) return "form";
              const ws = Is(ss.tagName);
              return as.test(ws) ? "div" : ws
            }(ss);
            let Ms = {};
            const ls = ss.attributes.length;
            for (let bs = 0; bs < ls; bs++) {
              const ws = ss.attributes[bs];
              nw(Qs, ws.name, ws.value) || (Ms[ws.name] = uw(Gs, Qs, Is(ws.name), ws.value))
            }
            if ("link" === Qs && cs) {
              const ws = Array.from(Gs.styleSheets).find((ws => ws.href === ss.href));
              let us = null;
              ws && (us = Ds(ws)), us && (delete Ms.rel, delete Ms.href, Ms._cssText = us)
            }
            if ("style" === Qs && ss.sheet) {
              let ws = Ds(ss.sheet);
              ws && (ss.childNodes.length > 1 && (ws = vs(ws, ss)), Ms._cssText = ws)
            }
            if (["input", "textarea", "select"].includes(Qs)) {
              const ws = ss.value,
                Gs = ss.checked;
              "radio" !== Ms.type && "checkbox" !== Ms.type && "submit" !== Ms.type && "button" !== Ms.type && ws ? Ms.value = Os({
                element: ss,
                type: Bs(ss),
                tagName: Qs,
                value: ws,
                maskInputOptions: Es,
                maskInputFn: Ks
              }) : Gs && (Ms.checked = Gs)
            }
            "option" === Qs && (ss.selected && !Es.select ? Ms.selected = !0 : delete Ms.selected);
            "dialog" === Qs && ss.open && (Ms.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Qs && Us)
              if ("2d" === ss.__context)(function(ss) {
                const ws = ss.getContext("2d");
                if (!ws) return !0;
                for (let Gs = 0; Gs < ss.width; Gs += 50)
                  for (let us = 0; us < ss.height; us += 50) {
                    const ns = ws.getImageData,
                      cs = es in ns ? ns[es] : ns;
                    if (new Uint32Array(cs.call(ws, Gs, us, Math.min(50, ss.width - Gs), Math.min(50, ss.height - us)).data.buffer).some((ss => 0 !== ss))) return !1
                  }
                return !0
              })(ss) || (Ms.rr_dataURL = ss.toDataURL(os.type, os.quality));
              else if (!("__context" in ss)) {
              const ws = ss.toDataURL(os.type, os.quality),
                us = Gs.createElement("canvas");
              us.width = ss.width, us.height = ss.height;
              ws !== us.toDataURL(os.type, os.quality) && (Ms.rr_dataURL = ws)
            }
            if ("img" === Qs && Zs) {
              Ns || (Ns = Gs.createElement("canvas"), Xs = Ns.getContext("2d"));
              const ws = ss,
                us = ws.currentSrc || ws.getAttribute("src") || "<unknown-src>",
                ns = ws.crossOrigin,
                cs = () => {
                  ws.removeEventListener("load", cs);
                  try {
                    Ns.width = ws.naturalWidth, Ns.height = ws.naturalHeight, Xs.drawImage(ws, 0, 0), Ms.rr_dataURL = Ns.toDataURL(os.type, os.quality)
                  } catch (ss) {
                    if ("anonymous" !== ws.crossOrigin) return ws.crossOrigin = "anonymous", void(ws.complete && 0 !== ws.naturalWidth ? cs() : ws.addEventListener("load", cs));
                    console.warn(`Cannot inline img src=${us}! Error: ${ss}`)
                  }
                  "anonymous" === ws.crossOrigin && (ns ? Ms.crossOrigin = ns : ws.removeAttribute("crossorigin"))
                };
              ws.complete && 0 !== ws.naturalWidth ? cs() : ws.addEventListener("load", cs)
            }
            if (["audio", "video"].includes(Qs)) {
              const ws = Ms;
              ws.rr_mediaState = ss.paused ? "paused" : "played", ws.rr_mediaCurrentTime = ss.currentTime, ws.rr_mediaPlaybackRate = ss.playbackRate, ws.rr_mediaMuted = ss.muted, ws.rr_mediaLoop = ss.loop, ws.rr_mediaVolume = ss.volume
            }
            xs || (ss.scrollLeft && (Ms.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (Ms.rr_scrollTop = ss.scrollTop));
            if (ks) {
              const {
                width: ws,
                height: Gs
              } = ss.getBoundingClientRect();
              Ms = {
                class: Ms.class,
                rr_width: `${ws}px`,
                rr_height: `${Gs}px`
              }
            }
            "iframe" !== Qs || Ps(Ms.src) || (ss.contentDocument || (Ms.rr_src = Ms.src), delete Ms.src);
            let Cs;
            try {
              customElements.get(Qs) && (Cs = !0)
            } catch (ms) {}
            return {
              type: bs.Element,
              tagName: Qs,
              attributes: Ms,
              childNodes: [],
              isSVG: ww(ss) || void 0,
              needBlock: ks,
              rootId: qs,
              isCustom: Cs
            }
          }(ss, {
            doc: Gs,
            blockClass: ns,
            blockSelector: cs,
            inlineStylesheet: Ks,
            maskInputOptions: os,
            maskInputFn: Us,
            dataURLOptions: Ps,
            inlineImages: xs,
            recordCanvas: qs,
            keepIframeSrcFn: ks,
            newlyAddedElement: Qs,
            rootId: ls
          });
        case ss.TEXT_NODE:
          return function(ss, ws) {
            const {
              needsMask: Gs,
              maskTextFn: us,
              rootId: ns,
              cssCaptured: cs
            } = ws, Es = Cs.parentNode(ss), Ks = Es && Es.tagName;
            let os = "";
            const Zs = "STYLE" === Ks || void 0,
              Us = "SCRIPT" === Ks || void 0;
            Us ? os = "SCRIPT_PLACEHOLDER" : cs || (os = Cs.textContent(ss), Zs && os && (os = Rs(os, Gw(ws.doc))));
            !Zs && !Us && os && Gs && (os = us ? us(os, Cs.parentElement(ss)) : os.replace(/[\S]/g, "*"));
            return {
              type: bs.Text,
              textContent: os || "",
              rootId: ns
            }
          }(ss, {
            doc: Gs,
            needsMask: Es,
            maskTextFn: Zs,
            rootId: ls,
            cssCaptured: Ms
          });
        case ss.CDATA_SECTION_NODE:
          return {
            type: bs.CDATA, textContent: "", rootId: ls
          };
        case ss.COMMENT_NODE:
          return {
            type: bs.Comment, textContent: Cs.textContent(ss) || "", rootId: ls
          };
        default:
          return !1
      }
    }

    function jw(ss) {
      return void 0 === ss || null === ss ? "" : ss.toLowerCase()
    }

    function bw(ss) {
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

    function ow(ss, ws) {
      const {
        doc: Gs,
        mirror: us,
        blockClass: ns,
        blockSelector: cs,
        maskTextClass: Es,
        maskTextSelector: Ks,
        skipChild: os = !1,
        inlineStylesheet: Zs = !0,
        maskInputOptions: Us = {},
        maskTextFn: Ps,
        maskInputFn: xs,
        slimDOMOptions: qs,
        dataURLOptions: ks = {},
        inlineImages: Qs = !1,
        recordCanvas: Ms = !1,
        onSerialize: ls,
        onIframeLoad: Ds,
        iframeLoadTimeout: ys = 5e3,
        onStylesheetLoad: Fs,
        stylesheetLoadTimeout: zs = 5e3,
        keepIframeSrcFn: Os = () => !1,
        newlyAddedElement: Is = !1,
        cssCaptured: es = !1
      } = ws;
      let {
        needsMask: Bs
      } = ws, {
        preserveWhiteSpace: Ts = !0
      } = ws;
      if (!Bs) {
        Bs = Jw(ss, Es, Ks, void 0 === Bs)
      }
      const hs = Kw(ss, {
        doc: Gs,
        mirror: us,
        blockClass: ns,
        blockSelector: cs,
        needsMask: Bs,
        inlineStylesheet: Zs,
        maskInputOptions: Us,
        maskTextFn: Ps,
        maskInputFn: xs,
        dataURLOptions: ks,
        inlineImages: Qs,
        recordCanvas: Ms,
        keepIframeSrcFn: Os,
        newlyAddedElement: Is,
        cssCaptured: es
      });
      if (!hs) return console.warn(ss, "not serialized"), null;
      let Ss;
      Ss = us.hasNode(ss) ? us.getId(ss) : function(ss, ws) {
        if (ws.comment && ss.type === bs.Comment) return !0;
        if (ss.type === bs.Element) {
          if (ws.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === Hs(ss.attributes.href))) return !0;
          if (ws.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (jw(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === jw(ss.attributes.name) || "icon" === jw(ss.attributes.rel) || "apple-touch-icon" === jw(ss.attributes.rel) || "shortcut icon" === jw(ss.attributes.rel)))) return !0;
          if ("meta" === ss.tagName) {
            if (ws.headMetaDescKeywords && jw(ss.attributes.name).match(/^description|keywords$/)) return !0;
            if (ws.headMetaSocial && (jw(ss.attributes.property).match(/^(og|twitter|fb):/) || jw(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === jw(ss.attributes.name))) return !0;
            if (ws.headMetaRobots && ("robots" === jw(ss.attributes.name) || "googlebot" === jw(ss.attributes.name) || "bingbot" === jw(ss.attributes.name))) return !0;
            if (ws.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
            if (ws.headMetaAuthorship && ("author" === jw(ss.attributes.name) || "generator" === jw(ss.attributes.name) || "framework" === jw(ss.attributes.name) || "publisher" === jw(ss.attributes.name) || "progid" === jw(ss.attributes.name) || jw(ss.attributes.property).match(/^article:/) || jw(ss.attributes.property).match(/^product:/))) return !0;
            if (ws.headMetaVerification && ("google-site-verification" === jw(ss.attributes.name) || "yandex-verification" === jw(ss.attributes.name) || "csrf-token" === jw(ss.attributes.name) || "p:domain_verify" === jw(ss.attributes.name) || "verify-v1" === jw(ss.attributes.name) || "verification" === jw(ss.attributes.name) || "shopify-checkout-api-token" === jw(ss.attributes.name))) return !0
          }
        }
        return !1
      }(hs, qs) || !Ts && hs.type === bs.Text && !hs.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : fs();
      const ts = Object.assign(hs, {
        id: Ss
      });
      if (us.add(ss, ts), -2 === Ss) return null;
      ls && ls(ss);
      let Rs = !os;
      if (ts.type === bs.Element) {
        Rs = Rs && !ts.needBlock, delete ts.needBlock;
        const ws = Cs.shadowRoot(ss);
        ws && rs(ws) && (ts.isShadowHost = !0)
      }
      if ((ts.type === bs.Document || ts.type === bs.Element) && Rs) {
        qs.headWhitespace && ts.type === bs.Element && "head" === ts.tagName && (Ts = !1);
        const ws = {
          doc: Gs,
          mirror: us,
          blockClass: ns,
          blockSelector: cs,
          needsMask: Bs,
          maskTextClass: Es,
          maskTextSelector: Ks,
          skipChild: os,
          inlineStylesheet: Zs,
          maskInputOptions: Us,
          maskTextFn: Ps,
          maskInputFn: xs,
          slimDOMOptions: qs,
          dataURLOptions: ks,
          inlineImages: Qs,
          recordCanvas: Ms,
          preserveWhiteSpace: Ts,
          onSerialize: ls,
          onIframeLoad: Ds,
          iframeLoadTimeout: ys,
          onStylesheetLoad: Fs,
          stylesheetLoadTimeout: zs,
          keepIframeSrcFn: Os,
          cssCaptured: !1
        };
        if (ts.type === bs.Element && "textarea" === ts.tagName && void 0 !== ts.attributes.value);
        else {
          ts.type === bs.Element && void 0 !== ts.attributes._cssText && "string" === typeof ts.attributes._cssText && (ws.cssCaptured = !0);
          for (const Gs of Array.from(Cs.childNodes(ss))) {
            const ss = ow(Gs, ws);
            ss && ts.childNodes.push(ss)
          }
        }
        let gs = null;
        if (ms(ss) && (gs = Cs.shadowRoot(ss)))
          for (const ss of Array.from(Cs.childNodes(gs))) {
            const Gs = ow(ss, ws);
            Gs && (rs(gs) && (Gs.isShadow = !0), ts.childNodes.push(Gs))
          }
      }
      const Ws = Cs.parentNode(ss);
      return Ws && gs(Ws) && rs(Ws) && (ts.isShadow = !0), ts.type === bs.Element && "iframe" === ts.tagName && function(ss, ws, Gs) {
        const us = ss.contentWindow;
        if (!us) return;
        let ns, cs = !1;
        try {
          ns = us.document.readyState
        } catch (Ks) {
          return
        }
        if ("complete" !== ns) {
          const us = setTimeout((() => {
            cs || (ws(), cs = !0)
          }), Gs);
          return void ss.addEventListener("load", (() => {
            clearTimeout(us), cs = !0, ws()
          }))
        }
        const Es = "about:blank";
        if (us.location.href !== Es || ss.src === Es || "" === ss.src) return setTimeout(ws, 0), ss.addEventListener("load", ws);
        ss.addEventListener("load", ws)
      }(ss, (() => {
        const ws = ss.contentDocument;
        if (ws && Ds) {
          const Gs = ow(ws, {
            doc: ws,
            mirror: us,
            blockClass: ns,
            blockSelector: cs,
            needsMask: Bs,
            maskTextClass: Es,
            maskTextSelector: Ks,
            skipChild: !1,
            inlineStylesheet: Zs,
            maskInputOptions: Us,
            maskTextFn: Ps,
            maskInputFn: xs,
            slimDOMOptions: qs,
            dataURLOptions: ks,
            inlineImages: Qs,
            recordCanvas: Ms,
            preserveWhiteSpace: Ts,
            onSerialize: ls,
            onIframeLoad: Ds,
            iframeLoadTimeout: ys,
            onStylesheetLoad: Fs,
            stylesheetLoadTimeout: zs,
            keepIframeSrcFn: Os
          });
          Gs && Ds(ss, Gs)
        }
      }), ys), ts.type === bs.Element && "link" === ts.tagName && "string" === typeof ts.attributes.rel && ("stylesheet" === ts.attributes.rel || "preload" === ts.attributes.rel && "string" === typeof ts.attributes.href && "css" === Hs(ts.attributes.href)) && function(ss, ws, Gs) {
        let us, ns = !1;
        try {
          us = ss.sheet
        } catch (Es) {
          return
        }
        if (us) return;
        const cs = setTimeout((() => {
          ns || (ws(), ns = !0)
        }), Gs);
        ss.addEventListener("load", (() => {
          clearTimeout(cs), ns = !0, ws()
        }))
      }(ss, (() => {
        if (Fs) {
          const ws = ow(ss, {
            doc: Gs,
            mirror: us,
            blockClass: ns,
            blockSelector: cs,
            needsMask: Bs,
            maskTextClass: Es,
            maskTextSelector: Ks,
            skipChild: !1,
            inlineStylesheet: Zs,
            maskInputOptions: Us,
            maskTextFn: Ps,
            maskInputFn: xs,
            slimDOMOptions: qs,
            dataURLOptions: ks,
            inlineImages: Qs,
            recordCanvas: Ms,
            preserveWhiteSpace: Ts,
            onSerialize: ls,
            onIframeLoad: Ds,
            iframeLoadTimeout: ys,
            onStylesheetLoad: Fs,
            stylesheetLoadTimeout: zs,
            keepIframeSrcFn: Os
          });
          ws && Fs(ss, ws)
        }
      }), zs), ts
    }
    const Zw = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Uw = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ss) {
            ss.params.match(Zw) && (ss.params = ss.params.replace(Zw, "$1-$2"))
          }
        })
      },
      Pw = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ss = [];
          return {
            Rule: function(ws) {
              -1 === ss.indexOf(ws) && (ss.push(ws), ws.selectors.forEach((function(ss) {
                ss.includes(":hover") && (ws.selector += ",\n" + ss.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function xw(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function qw(ss) {
      if (ss.__esModule) return ss;
      var ws = ss.default;
      if ("function" == typeof ws) {
        var Gs = function ss() {
          return this instanceof ss ? Reflect.construct(ws, arguments, this.constructor) : ws.apply(this, arguments)
        };
        Gs.prototype = ws.prototype
      } else Gs = {};
      return Object.defineProperty(Gs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(ws) {
        var us = Object.getOwnPropertyDescriptor(ss, ws);
        Object.defineProperty(Gs, ws, us.get ? us : {
          enumerable: !0,
          get: function() {
            return ss[ws]
          }
        })
      })), Gs
    }
    var kw, Qw = {
      exports: {}
    };

    function Mw() {
      if (kw) return Qw.exports;
      kw = 1;
      var ss = String,
        ws = function() {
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
      return Qw.exports = ws(), Qw.exports.createColors = ws, Qw.exports
    }
    const lw = qw(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Cw, mw;

    function gw() {
      if (mw) return Cw;
      mw = 1;
      let ss = Mw(),
        ws = lw;
      class Gs extends Error {
        constructor(ss, ws, us, ns, cs, Es) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, cs && (this.file = cs), ns && (this.source = ns), Es && (this.plugin = Es), "undefined" !== typeof ws && "undefined" !== typeof us && ("number" === typeof ws ? (this.line = ws, this.column = us) : (this.line = ws.line, this.column = ws.column, this.endLine = us.line, this.endColumn = us.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Gs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Gs) {
          if (!this.source) return "";
          let us = this.source;
          null == Gs && (Gs = ss.isColorSupported), ws && Gs && (us = ws(us));
          let ns, cs, Es = us.split(/\r?\n/),
            Ks = Math.max(this.line - 3, 0),
            bs = Math.min(this.line + 2, Es.length),
            os = String(bs).length;
          if (Gs) {
            let {
              bold: ws,
              gray: Gs,
              red: us
            } = ss.createColors(!0);
            ns = ss => ws(us(ss)), cs = ss => Gs(ss)
          } else ns = cs = ss => ss;
          return Es.slice(Ks, bs).map(((ss, ws) => {
            let Gs = Ks + 1 + ws,
              us = " " + (" " + Gs).slice(-os) + " | ";
            if (Gs === this.line) {
              let ws = cs(us.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ns(">") + cs(us) + ss + "\n " + ws + ns("^")
            }
            return " " + cs(us) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return Cw = Gs, Gs.default = Gs, Cw
    }
    var rw, Dw, yw, Fw, zw, Ow, Iw, ew, Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw, Lw, pw, vw, Yw, aw, fw, Nw, Xw, Aw, dw, iw, sG, wG, GG, uG, nG, cG, EG, JG, KG, jG, bG, oG, ZG, UG, PG, xG, qG, kG, QG, MG, lG, CG, mG, gG, rG, DG = {};

    function yG() {
      return rw || (rw = 1, DG.isClean = Symbol("isClean"), DG.my = Symbol("my")), DG
    }

    function FG() {
      if (yw) return Dw;
      yw = 1;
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
      class ws {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, ws) {
          let Gs = "@" + ss.name,
            us = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? Gs += ss.raws.afterName : us && (Gs += " "), ss.nodes) this.block(ss, Gs + us);
          else {
            let ns = (ss.raws.between || "") + (ws ? ";" : "");
            this.builder(Gs + us + ns, ss)
          }
        }
        beforeAfter(ss, ws) {
          let Gs;
          Gs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === ws ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let us = ss.parent,
            ns = 0;
          for (; us && "root" !== us.type;) ns += 1, us = us.parent;
          if (Gs.includes("\n")) {
            let ws = this.raw(ss, null, "indent");
            if (ws.length)
              for (let ss = 0; ss < ns; ss++) Gs += ws
          }
          return Gs
        }
        block(ss, ws) {
          let Gs, us = this.raw(ss, "between", "beforeOpen");
          this.builder(ws + us + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), Gs = this.raw(ss, "after")) : Gs = this.raw(ss, "after", "emptyBody"), Gs && this.builder(Gs), this.builder("}", ss, "end")
        }
        body(ss) {
          let ws = ss.nodes.length - 1;
          for (; ws > 0 && "comment" === ss.nodes[ws].type;) ws -= 1;
          let Gs = this.raw(ss, "semicolon");
          for (let us = 0; us < ss.nodes.length; us++) {
            let ns = ss.nodes[us],
              cs = this.raw(ns, "before");
            cs && this.builder(cs), this.stringify(ns, ws !== us || Gs)
          }
        }
        comment(ss) {
          let ws = this.raw(ss, "left", "commentLeft"),
            Gs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + ws + ss.text + Gs + "*/", ss)
        }
        decl(ss, ws) {
          let Gs = this.raw(ss, "between", "colon"),
            us = ss.prop + Gs + this.rawValue(ss, "value");
          ss.important && (us += ss.raws.important || " !important"), ws && (us += ";"), this.builder(us, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(ws, Gs, us) {
          let ns;
          if (us || (us = Gs), Gs && (ns = ws.raws[Gs], "undefined" !== typeof ns)) return ns;
          let cs = ws.parent;
          if ("before" === us) {
            if (!cs || "root" === cs.type && cs.first === ws) return "";
            if (cs && "document" === cs.type) return ""
          }
          if (!cs) return ss[us];
          let Es = ws.root();
          if (Es.rawCache || (Es.rawCache = {}), "undefined" !== typeof Es.rawCache[us]) return Es.rawCache[us];
          if ("before" === us || "after" === us) return this.beforeAfter(ws, us);
          {
            let ss = "raw" + ((Ks = us)[0].toUpperCase() + Ks.slice(1));
            this[ss] ? ns = this[ss](Es, ws) : Es.walk((ss => {
              if (ns = ss.raws[Gs], "undefined" !== typeof ns) return !1
            }))
          }
          var Ks;
          return "undefined" === typeof ns && (ns = ss[us]), Es.rawCache[us] = ns, ns
        }
        rawBeforeClose(ss) {
          let ws;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return ws = ss.raws.after, ws.includes("\n") && (ws = ws.replace(/[^\n]+$/, "")), !1
          })), ws && (ws = ws.replace(/\S/g, "")), ws
        }
        rawBeforeComment(ss, ws) {
          let Gs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return Gs = ss.raws.before, Gs.includes("\n") && (Gs = Gs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gs ? Gs = this.raw(ws, null, "beforeDecl") : Gs && (Gs = Gs.replace(/\S/g, "")), Gs
        }
        rawBeforeDecl(ss, ws) {
          let Gs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return Gs = ss.raws.before, Gs.includes("\n") && (Gs = Gs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gs ? Gs = this.raw(ws, null, "beforeRule") : Gs && (Gs = Gs.replace(/\S/g, "")), Gs
        }
        rawBeforeOpen(ss) {
          let ws;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (ws = ss.raws.between, "undefined" !== typeof ws)) return !1
          })), ws
        }
        rawBeforeRule(ss) {
          let ws;
          return ss.walk((Gs => {
            if (Gs.nodes && (Gs.parent !== ss || ss.first !== Gs) && "undefined" !== typeof Gs.raws.before) return ws = Gs.raws.before, ws.includes("\n") && (ws = ws.replace(/[^\n]+$/, "")), !1
          })), ws && (ws = ws.replace(/\S/g, "")), ws
        }
        rawColon(ss) {
          let ws;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return ws = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), ws
        }
        rawEmptyBody(ss) {
          let ws;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (ws = ss.raws.after, "undefined" !== typeof ws)) return !1
          })), ws
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let ws;
          return ss.walk((Gs => {
            let us = Gs.parent;
            if (us && us !== ss && us.parent && us.parent === ss && "undefined" !== typeof Gs.raws.before) {
              let ss = Gs.raws.before.split("\n");
              return ws = ss[ss.length - 1], ws = ws.replace(/\S/g, ""), !1
            }
          })), ws
        }
        rawSemicolon(ss) {
          let ws;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (ws = ss.raws.semicolon, "undefined" !== typeof ws)) return !1
          })), ws
        }
        rawValue(ss, ws) {
          let Gs = ss[ws],
            us = ss.raws[ws];
          return us && us.value === Gs ? us.raw : Gs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, ws) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, ws)
        }
      }
      return Dw = ws, ws.default = ws, Dw
    }

    function zG() {
      if (zw) return Fw;
      zw = 1;
      let ss = FG();

      function ws(ws, Gs) {
        new ss(Gs).stringify(ws)
      }
      return Fw = ws, ws.default = ws, Fw
    }

    function OG() {
      if (Iw) return Ow;
      Iw = 1;
      let {
        isClean: ss,
        my: ws
      } = yG(), Gs = gw(), us = FG(), ns = zG();

      function cs(ss, ws) {
        let Gs = new ss.constructor;
        for (let us in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, us)) continue;
          if ("proxyCache" === us) continue;
          let ns = ss[us],
            Es = typeof ns;
          "parent" === us && "object" === Es ? ws && (Gs[us] = ws) : "source" === us ? Gs[us] = ns : Array.isArray(ns) ? Gs[us] = ns.map((ss => cs(ss, Gs))) : ("object" === Es && null !== ns && (ns = cs(ns)), Gs[us] = ns)
        }
        return Gs
      }
      class Es {
        constructor() {
          let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[ws] = !0;
          for (let ss in Gs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let ws of Gs[ss]) "function" === typeof ws.clone ? this.append(ws.clone()) : this.append(ws)
            } else this[ss] = Gs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let ws = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${ws.input.from}:${ws.start.line}:${ws.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ws in ss) this[ws] = ss[ws];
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
            ws = cs(this);
          for (let Gs in ss) ws[Gs] = ss[Gs];
          return ws
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ws = this.clone(ss);
          return this.parent.insertAfter(this, ws), ws
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ws = this.clone(ss);
          return this.parent.insertBefore(this, ws), ws
        }
        error(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Gs,
              start: us
            } = this.rangeBy(ws);
            return this.source.input.error(ss, {
              column: us.column,
              line: us.line
            }, {
              column: Gs.column,
              line: Gs.line
            }, ws)
          }
          return new Gs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, ws) => "proxyOf" === ws ? ss : "root" === ws ? () => ss.root().toProxy() : ss[ws],
            set: (ss, ws, Gs) => (ss[ws] === Gs || (ss[ws] = Gs, "prop" !== ws && "value" !== ws && "name" !== ws && "params" !== ws && "important" !== ws && "text" !== ws || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let ws = this;
            for (; ws = ws.parent;) ws[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, ws) {
          let Gs = this.source.start;
          if (ss.index) Gs = this.positionInside(ss.index, ws);
          else if (ss.word) {
            let us = (ws = this.toString()).indexOf(ss.word); - 1 !== us && (Gs = this.positionInside(us, ws))
          }
          return Gs
        }
        positionInside(ss, ws) {
          let Gs = ws || this.toString(),
            us = this.source.start.column,
            ns = this.source.start.line;
          for (let cs = 0; cs < ss; cs++) "\n" === Gs[cs] ? (us = 1, ns += 1) : us += 1;
          return {
            column: us,
            line: ns
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let ws = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Gs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ws.column + 1,
              line: ws.line
            };
          if (ss.word) {
            let us = this.toString(),
              ns = us.indexOf(ss.word); - 1 !== ns && (ws = this.positionInside(ns, us), Gs = this.positionInside(ns + ss.word.length, us))
          } else ss.start ? ws = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (ws = this.positionInside(ss.index)), ss.end ? Gs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? Gs = this.positionInside(ss.endIndex) : ss.index && (Gs = this.positionInside(ss.index + 1));
          return (Gs.line < ws.line || Gs.line === ws.line && Gs.column <= ws.column) && (Gs = {
            column: ws.column + 1,
            line: ws.line
          }), {
            end: Gs,
            start: ws
          }
        }
        raw(ss, ws) {
          return (new us).raw(this, ss, ws)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let us = this,
              ns = !1;
            for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
            for (let ss of ws) ss === this ? ns = !0 : ns ? (this.parent.insertAfter(us, ss), us = ss) : this.parent.insertBefore(us, ss);
            ns || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, ws) {
          let Gs = {},
            us = null == ws;
          ws = ws || new Map;
          let ns = 0;
          for (let cs in this) {
            if (!Object.prototype.hasOwnProperty.call(this, cs)) continue;
            if ("parent" === cs || "proxyCache" === cs) continue;
            let ss = this[cs];
            if (Array.isArray(ss)) Gs[cs] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, ws) : ss));
            else if ("object" === typeof ss && ss.toJSON) Gs[cs] = ss.toJSON(null, ws);
            else if ("source" === cs) {
              let us = ws.get(ss.input);
              null == us && (us = ns, ws.set(ss.input, ns), ns++), Gs[cs] = {
                end: ss.end,
                inputId: us,
                start: ss.start
              }
            } else Gs[cs] = ss
          }
          return us && (Gs.inputs = [...ws.keys()].map((ss => ss.toJSON()))), Gs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ns;
          ss.stringify && (ss = ss.stringify);
          let ws = "";
          return ss(this, (ss => {
            ws += ss
          })), ws
        }
        warn(ss, ws, Gs) {
          let us = {
            node: this
          };
          for (let ns in Gs) us[ns] = Gs[ns];
          return ss.warn(ws, us)
        }
        get proxyOf() {
          return this
        }
      }
      return Ow = Es, Es.default = Es, Ow
    }

    function IG() {
      if (Bw) return ew;
      Bw = 1;
      let ss = OG();
      class ws extends ss {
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
      return ew = ws, ws.default = ws, ew
    }

    function eG() {
      if (Tw) return Hw;
      Tw = 1;
      return Hw = {
        nanoid: function() {
          let ss = "",
            ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ws--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Gs = "",
              us = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ws;
            for (; us--;) Gs += ss[Math.random() * ss.length | 0];
            return Gs
          }
        }
      }, Hw
    }

    function BG() {
      if (Sw) return hw;
      Sw = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ws
      } = lw, {
        existsSync: Gs,
        readFileSync: us
      } = lw, {
        dirname: ns,
        join: cs
      } = lw;
      class Es {
        constructor(ss, ws) {
          if (!1 === ws.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let Gs = ws.map ? ws.map.prev : void 0,
            us = this.loadMap(ws.from, Gs);
          !this.mapFile && ws.from && (this.mapFile = ws.from), this.mapFile && (this.root = ns(this.mapFile)), us && (this.text = us)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return ws = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ws, "base64").toString() : window.atob(ws);
          var ws;
          let Gs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Gs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let ws = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ws) return;
          let Gs = ss.lastIndexOf(ws.pop()),
            us = ss.indexOf("*/", Gs);
          Gs > -1 && us > -1 && (this.annotation = this.getAnnotationURL(ss.substring(Gs, us)))
        }
        loadFile(ss) {
          if (this.root = ns(ss), Gs(ss)) return this.mapFile = ss, us(ss, "utf-8").toString().trim()
        }
        loadMap(Gs, us) {
          if (!1 === us) return !1;
          if (us) {
            if ("string" === typeof us) return us;
            if ("function" !== typeof us) {
              if (us instanceof ss) return ws.fromSourceMap(us).toString();
              if (us instanceof ws) return us.toString();
              if (this.isMap(us)) return JSON.stringify(us);
              throw new Error("Unsupported previous source map format: " + us.toString())
            } {
              let ss = us(Gs);
              if (ss) {
                let ws = this.loadFile(ss);
                if (!ws) throw new Error("Unable to load previous source map: " + ss.toString());
                return ws
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return Gs && (ss = cs(ns(Gs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, ws) {
          return !!ss && ss.substr(0, ws.length) === ws
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return hw = Es, Es.default = Es, hw
    }

    function HG() {
      if (Rw) return tw;
      Rw = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ws
      } = lw, {
        fileURLToPath: Gs,
        pathToFileURL: us
      } = lw, {
        isAbsolute: ns,
        resolve: cs
      } = lw, {
        nanoid: Es
      } = eG(), Ks = lw, bs = gw(), os = BG(), Zs = Symbol("fromOffsetCache"), Us = Boolean(ss && ws), Ps = Boolean(cs && ns);
      class xs {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ws.from && (!Ps || /^\w+:\/\//.test(ws.from) || ns(ws.from) ? this.file = ws.from : this.file = cs(ws.from)), Ps && Us) {
            let ss = new os(this.css, ws);
            if (ss.text) {
              this.map = ss;
              let ws = ss.consumer().file;
              !this.file && ws && (this.file = this.mapResolve(ws))
            }
          }
          this.file || (this.id = "<input css " + Es(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, ws, Gs) {
          let ns, cs, Es, Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ws && "object" === typeof ws) {
            let ss = ws,
              us = Gs;
            if ("number" === typeof ss.offset) {
              let us = this.fromOffset(ss.offset);
              ws = us.line, Gs = us.col
            } else ws = ss.line, Gs = ss.column;
            if ("number" === typeof us.offset) {
              let ss = this.fromOffset(us.offset);
              cs = ss.line, Es = ss.col
            } else cs = us.line, Es = us.column
          } else if (!Gs) {
            let ss = this.fromOffset(ws);
            ws = ss.line, Gs = ss.col
          }
          let os = this.origin(ws, Gs, cs, Es);
          return ns = os ? new bs(ss, void 0 === os.endLine ? os.line : {
            column: os.column,
            line: os.line
          }, void 0 === os.endLine ? os.column : {
            column: os.endColumn,
            line: os.endLine
          }, os.source, os.file, Ks.plugin) : new bs(ss, void 0 === cs ? ws : {
            column: Gs,
            line: ws
          }, void 0 === cs ? Gs : {
            column: Es,
            line: cs
          }, this.css, this.file, Ks.plugin), ns.input = {
            column: Gs,
            endColumn: Es,
            endLine: cs,
            line: ws,
            source: this.css
          }, this.file && (us && (ns.input.url = us(this.file).toString()), ns.input.file = this.file), ns
        }
        fromOffset(ss) {
          let ws, Gs;
          if (this[Zs]) Gs = this[Zs];
          else {
            let ss = this.css.split("\n");
            Gs = new Array(ss.length);
            let ws = 0;
            for (let us = 0, ns = ss.length; us < ns; us++) Gs[us] = ws, ws += ss[us].length + 1;
            this[Zs] = Gs
          }
          ws = Gs[Gs.length - 1];
          let us = 0;
          if (ss >= ws) us = Gs.length - 1;
          else {
            let ws, ns = Gs.length - 2;
            for (; us < ns;)
              if (ws = us + (ns - us >> 1), ss < Gs[ws]) ns = ws - 1;
              else {
                if (!(ss >= Gs[ws + 1])) {
                  us = ws;
                  break
                }
                us = ws + 1
              }
          }
          return {
            col: ss - Gs[us] + 1,
            line: us + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : cs(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, ws, cs, Es) {
          if (!this.map) return !1;
          let Ks, bs, os = this.map.consumer(),
            Zs = os.originalPositionFor({
              column: ws,
              line: ss
            });
          if (!Zs.source) return !1;
          "number" === typeof cs && (Ks = os.originalPositionFor({
            column: Es,
            line: cs
          })), bs = ns(Zs.source) ? us(Zs.source) : new URL(Zs.source, this.map.consumer().sourceRoot || us(this.map.mapFile));
          let Us = {
            column: Zs.column,
            endColumn: Ks && Ks.column,
            endLine: Ks && Ks.line,
            line: Zs.line,
            url: bs.toString()
          };
          if ("file:" === bs.protocol) {
            if (!Gs) throw new Error("file: protocol is not available in this PostCSS build");
            Us.file = Gs(bs)
          }
          let Ps = os.sourceContentFor(Zs.source);
          return Ps && (Us.source = Ps), Us
        }
        toJSON() {
          let ss = {};
          for (let ws of ["hasBOM", "css", "file", "id"]) null != this[ws] && (ss[ws] = this[ws]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return tw = xs, xs.default = xs, Ks && Ks.registerInput && Ks.registerInput(xs), tw
    }

    function TG() {
      if (Vw) return Ww;
      Vw = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ws
      } = lw, {
        dirname: Gs,
        relative: us,
        resolve: ns,
        sep: cs
      } = lw, {
        pathToFileURL: Es
      } = lw, Ks = HG(), bs = Boolean(ss && ws), os = Boolean(Gs && ns && us && cs);
      return Ww = class {
        constructor(ss, ws, Gs, us) {
          this.stringify = ss, this.mapOpts = Gs.map || {}, this.root = ws, this.opts = Gs, this.css = us, this.originalCSS = us, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ws = "\n";
          this.css.includes("\r\n") && (ws = "\r\n"), this.css += ws + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let ws of this.previous()) {
            let us, ns = this.toUrl(this.path(ws.file)),
              cs = ws.root || Gs(ws.file);
            !1 === this.mapOpts.sourcesContent ? (us = new ss(ws.text), us.sourcesContent && (us.sourcesContent = null)) : us = ws.consumer(), this.map.applySourceMap(us, ns, this.toUrl(this.path(cs)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let ws = this.root.nodes.length - 1; ws >= 0; ws--) ss = this.root.nodes[ws], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ws)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), os && bs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (ws => {
              ss += ws
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = ws.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ws({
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
          this.css = "", this.map = new ws({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, Gs, us = 1,
            ns = 1,
            cs = "<no source>",
            Es = {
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
          this.stringify(this.root, ((ws, Ks, bs) => {
            if (this.css += ws, Ks && "end" !== bs && (Es.generated.line = us, Es.generated.column = ns - 1, Ks.source && Ks.source.start ? (Es.source = this.sourcePath(Ks), Es.original.line = Ks.source.start.line, Es.original.column = Ks.source.start.column - 1, this.map.addMapping(Es)) : (Es.source = cs, Es.original.line = 1, Es.original.column = 0, this.map.addMapping(Es))), ss = ws.match(/\n/g), ss ? (us += ss.length, Gs = ws.lastIndexOf("\n"), ns = ws.length - Gs) : ns += ws.length, Ks && "start" !== bs) {
              let ss = Ks.parent || {
                raws: {}
              };
              ("decl" === Ks.type || "atrule" === Ks.type && !Ks.nodes) && Ks === ss.last && !ss.raws.semicolon || (Ks.source && Ks.source.end ? (Es.source = this.sourcePath(Ks), Es.original.line = Ks.source.end.line, Es.original.column = Ks.source.end.column - 1, Es.generated.line = us, Es.generated.column = ns - 2, this.map.addMapping(Es)) : (Es.source = cs, Es.original.line = 1, Es.original.column = 0, Es.generated.line = us, Es.generated.column = ns - 1, this.map.addMapping(Es)))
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
          let ws = this.memoizedPaths.get(ss);
          if (ws) return ws;
          let cs = this.opts.to ? Gs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (cs = Gs(ns(cs, this.mapOpts.annotation)));
          let Es = us(cs, ss);
          return this.memoizedPaths.set(ss, Es), Es
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let ws = ss.source.input.map;
                this.previousMaps.includes(ws) || this.previousMaps.push(ws)
              }
            }));
            else {
              let ss = new Ks(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((ws => {
            if (ws.source) {
              let Gs = ws.source.input.from;
              if (Gs && !ss[Gs]) {
                ss[Gs] = !0;
                let us = this.usesFileUrls ? this.toFileUrl(Gs) : this.toUrl(this.path(Gs));
                this.map.setSourceContent(us, ws.source.input.css)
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
          let ws = this.memoizedFileURLs.get(ss);
          if (ws) return ws;
          if (Es) {
            let ws = Es(ss).toString();
            return this.memoizedFileURLs.set(ss, ws), ws
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let ws = this.memoizedURLs.get(ss);
          if (ws) return ws;
          "\\" === cs && (ss = ss.replace(/\\/g, "/"));
          let Gs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, Gs), Gs
        }
      }
    }

    function hG() {
      if (pw) return Lw;
      pw = 1;
      let ss = OG();
      class ws extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return Lw = ws, ws.default = ws, Lw
    }

    function SG() {
      if (Yw) return vw;
      Yw = 1;
      let ss, ws, Gs, us, {
          isClean: ns,
          my: cs
        } = yG(),
        Es = IG(),
        Ks = hG(),
        bs = OG();

      function os(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = os(ss.nodes)), delete ss.source, ss)))
      }

      function Zs(ss) {
        if (ss[ns] = !1, ss.proxyOf.nodes)
          for (let ws of ss.proxyOf.nodes) Zs(ws)
      }
      class Us extends bs {
        append() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          for (let us of ws) {
            let ss = this.normalize(us, this.last);
            for (let ws of ss) this.proxyOf.nodes.push(ws)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let ws of this.nodes) ws.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let ws, Gs, us = this.getIterator();
          for (; this.indexes[us] < this.proxyOf.nodes.length && (ws = this.indexes[us], Gs = ss(this.proxyOf.nodes[ws], ws), !1 !== Gs);) this.indexes[us] += 1;
          return delete this.indexes[us], Gs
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
            get: (ss, ws) => "proxyOf" === ws ? ss : ss[ws] ? "each" === ws || "string" === typeof ws && ws.startsWith("walk") ? function() {
              for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
              return ss[ws](...us.map((ss => "function" === typeof ss ? (ws, Gs) => ss(ws.toProxy(), Gs) : ss)))
            } : "every" === ws || "some" === ws ? Gs => ss[ws]((function(ss) {
              for (var ws = arguments.length, us = new Array(ws > 1 ? ws - 1 : 0), ns = 1; ns < ws; ns++) us[ns - 1] = arguments[ns];
              return Gs(ss.toProxy(), ...us)
            })) : "root" === ws ? () => ss.root().toProxy() : "nodes" === ws ? ss.nodes.map((ss => ss.toProxy())) : "first" === ws || "last" === ws ? ss[ws].toProxy() : ss[ws] : ss[ws],
            set: (ss, ws, Gs) => (ss[ws] === Gs || (ss[ws] = Gs, "name" !== ws && "params" !== ws && "selector" !== ws || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, ws) {
          let Gs, us = this.index(ss),
            ns = this.normalize(ws, this.proxyOf.nodes[us]).reverse();
          us = this.index(ss);
          for (let cs of ns) this.proxyOf.nodes.splice(us + 1, 0, cs);
          for (let cs in this.indexes) Gs = this.indexes[cs], us < Gs && (this.indexes[cs] = Gs + ns.length);
          return this.markDirty(), this
        }
        insertBefore(ss, ws) {
          let Gs, us = this.index(ss),
            ns = 0 === us && "prepend",
            cs = this.normalize(ws, this.proxyOf.nodes[us], ns).reverse();
          us = this.index(ss);
          for (let Es of cs) this.proxyOf.nodes.splice(us, 0, Es);
          for (let Es in this.indexes) Gs = this.indexes[Es], us <= Gs && (this.indexes[Es] = Gs + cs.length);
          return this.markDirty(), this
        }
        normalize(us, bs) {
          if ("string" === typeof us) us = os(ss(us).nodes);
          else if ("undefined" === typeof us) us = [];
          else if (Array.isArray(us)) {
            us = us.slice(0);
            for (let ss of us) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === us.type && "document" !== this.type) {
            us = us.nodes.slice(0);
            for (let ss of us) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (us.type) us = [us];
          else if (us.prop) {
            if ("undefined" === typeof us.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof us.value && (us.value = String(us.value)), us = [new Es(us)]
          } else if (us.selector) us = [new ws(us)];
          else if (us.name) us = [new Gs(us)];
          else {
            if (!us.text) throw new Error("Unknown node type in node creation");
            us = [new Ks(us)]
          }
          return us.map((ss => (ss[cs] || Us.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[ns] && Zs(ss), "undefined" === typeof ss.raws.before && bs && "undefined" !== typeof bs.raws.before && (ss.raws.before = bs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          ws = ws.reverse();
          for (let us of ws) {
            let ss = this.normalize(us, this.first, "prepend").reverse();
            for (let ws of ss) this.proxyOf.nodes.unshift(ws);
            for (let ws in this.indexes) this.indexes[ws] = this.indexes[ws] + ss.length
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
          let ws;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let Gs in this.indexes) ws = this.indexes[Gs], ws >= ss && (this.indexes[Gs] = ws - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, ws, Gs) {
          return Gs || (Gs = ws, ws = {}), this.walkDecls((us => {
            ws.props && !ws.props.includes(us.prop) || ws.fast && !us.value.includes(ws.fast) || (us.value = us.value.replace(ss, Gs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((ws, Gs) => {
            let us;
            try {
              us = ss(ws, Gs)
            } catch (ns) {
              throw ws.addToError(ns)
            }
            return !1 !== us && ws.walk && (us = ws.walk(ss)), us
          }))
        }
        walkAtRules(ss, ws) {
          return ws ? ss instanceof RegExp ? this.walk(((Gs, us) => {
            if ("atrule" === Gs.type && ss.test(Gs.name)) return ws(Gs, us)
          })) : this.walk(((Gs, us) => {
            if ("atrule" === Gs.type && Gs.name === ss) return ws(Gs, us)
          })) : (ws = ss, this.walk(((ss, Gs) => {
            if ("atrule" === ss.type) return ws(ss, Gs)
          })))
        }
        walkComments(ss) {
          return this.walk(((ws, Gs) => {
            if ("comment" === ws.type) return ss(ws, Gs)
          }))
        }
        walkDecls(ss, ws) {
          return ws ? ss instanceof RegExp ? this.walk(((Gs, us) => {
            if ("decl" === Gs.type && ss.test(Gs.prop)) return ws(Gs, us)
          })) : this.walk(((Gs, us) => {
            if ("decl" === Gs.type && Gs.prop === ss) return ws(Gs, us)
          })) : (ws = ss, this.walk(((ss, Gs) => {
            if ("decl" === ss.type) return ws(ss, Gs)
          })))
        }
        walkRules(ss, ws) {
          return ws ? ss instanceof RegExp ? this.walk(((Gs, us) => {
            if ("rule" === Gs.type && ss.test(Gs.selector)) return ws(Gs, us)
          })) : this.walk(((Gs, us) => {
            if ("rule" === Gs.type && Gs.selector === ss) return ws(Gs, us)
          })) : (ws = ss, this.walk(((ss, Gs) => {
            if ("rule" === ss.type) return ws(ss, Gs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Us.registerParse = ws => {
        ss = ws
      }, Us.registerRule = ss => {
        ws = ss
      }, Us.registerAtRule = ss => {
        Gs = ss
      }, Us.registerRoot = ss => {
        us = ss
      }, vw = Us, Us.default = Us, Us.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, Gs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, ws.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Es.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, Ks.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, us.prototype), ss[cs] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Us.rebuild(ss)
        }))
      }, vw
    }

    function tG() {
      if (fw) return aw;
      fw = 1;
      let ss, ws, Gs = SG();
      class us extends Gs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ws, this, Gs).stringify()
        }
      }
      return us.registerLazyResult = ws => {
        ss = ws
      }, us.registerProcessor = ss => {
        ws = ss
      }, aw = us, us.default = us, aw
    }

    function RG() {
      if (Xw) return Nw;
      Xw = 1;
      let ss = {};
      return Nw = function(ws) {
        ss[ws] || (ss[ws] = !0, "undefined" !== typeof console && console.warn && console.warn(ws))
      }
    }

    function WG() {
      if (dw) return Aw;
      dw = 1;
      class ss {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, ws.node && ws.node.source) {
            let ss = ws.node.rangeBy(ws);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let Gs in ws) this[Gs] = ws[Gs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Aw = ss, ss.default = ss, Aw
    }

    function VG() {
      if (sG) return iw;
      sG = 1;
      let ss = WG();
      class ws {
        constructor(ss, ws, Gs) {
          this.processor = ss, this.messages = [], this.root = ws, this.opts = Gs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Gs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Gs.plugin = this.lastPlugin.postcssPlugin);
          let us = new ss(ws, Gs);
          return this.messages.push(us), us
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return iw = ws, ws.default = ws, iw
    }

    function LG() {
      if (nG) return uG;
      nG = 1;
      let ss = SG();
      class ws extends ss {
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
      return uG = ws, ws.default = ws, ss.registerAtRule(ws), uG
    }

    function pG() {
      if (EG) return cG;
      EG = 1;
      let ss, ws, Gs = SG();
      class us extends Gs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, ws, Gs) {
          let us = super.normalize(ss);
          if (ws)
            if ("prepend" === Gs) this.nodes.length > 1 ? ws.raws.before = this.nodes[1].raws.before : delete ws.raws.before;
            else if (this.first !== ws)
            for (let ns of us) ns.raws.before = ws.raws.before;
          return us
        }
        removeChild(ss, ws) {
          let Gs = this.index(ss);
          return !ws && 0 === Gs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Gs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ws, this, Gs).stringify()
        }
      }
      return us.registerLazyResult = ws => {
        ss = ws
      }, us.registerProcessor = ss => {
        ws = ss
      }, cG = us, us.default = us, Gs.registerRoot(us), cG
    }

    function vG() {
      if (KG) return JG;
      KG = 1;
      let ss = {
        comma: ws => ss.split(ws, [","], !0),
        space: ws => ss.split(ws, [" ", "\n", "\t"]),
        split(ss, ws, Gs) {
          let us = [],
            ns = "",
            cs = !1,
            Es = 0,
            Ks = !1,
            bs = "",
            os = !1;
          for (let Zs of ss) os ? os = !1 : "\\" === Zs ? os = !0 : Ks ? Zs === bs && (Ks = !1) : '"' === Zs || "'" === Zs ? (Ks = !0, bs = Zs) : "(" === Zs ? Es += 1 : ")" === Zs ? Es > 0 && (Es -= 1) : 0 === Es && ws.includes(Zs) && (cs = !0), cs ? ("" !== ns && us.push(ns.trim()), ns = "", cs = !1) : ns += Zs;
          return (Gs || "" !== ns) && us.push(ns.trim()), us
        }
      };
      return JG = ss, ss.default = ss, JG
    }

    function YG() {
      if (bG) return jG;
      bG = 1;
      let ss = SG(),
        ws = vG();
      class Gs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ws.comma(this.selector)
        }
        set selectors(ss) {
          let ws = this.selector ? this.selector.match(/,\s*/) : null,
            Gs = ws ? ws[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(Gs)
        }
      }
      return jG = Gs, Gs.default = Gs, ss.registerRule(Gs), jG
    }

    function aG() {
      if (ZG) return oG;
      ZG = 1;
      let ss = IG(),
        ws = function() {
          if (GG) return wG;
          GG = 1;
          const ss = "'".charCodeAt(0),
            ws = '"'.charCodeAt(0),
            Gs = "\\".charCodeAt(0),
            us = "/".charCodeAt(0),
            ns = "\n".charCodeAt(0),
            cs = " ".charCodeAt(0),
            Es = "\f".charCodeAt(0),
            Ks = "\t".charCodeAt(0),
            bs = "\r".charCodeAt(0),
            os = "[".charCodeAt(0),
            Zs = "]".charCodeAt(0),
            Us = "(".charCodeAt(0),
            Ps = ")".charCodeAt(0),
            xs = "{".charCodeAt(0),
            qs = "}".charCodeAt(0),
            ks = ";".charCodeAt(0),
            Qs = "*".charCodeAt(0),
            Ms = ":".charCodeAt(0),
            ls = "@".charCodeAt(0),
            Cs = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ms = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            gs = /.[\r\n"'(/\\]/,
            rs = /[\da-f]/i;
          return wG = function(Ds) {
            let ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, hs, Ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              ts = Ds.css.valueOf(),
              Rs = Ss.ignoreErrors,
              Ws = ts.length,
              Vs = 0,
              Ls = [],
              ps = [];

            function vs(ss) {
              throw Ds.error("Unclosed " + ss, Vs)
            }
            return {
              back: function(ss) {
                ps.push(ss)
              },
              endOfFile: function() {
                return 0 === ps.length && Vs >= Ws
              },
              nextToken: function(Ds) {
                if (ps.length) return ps.pop();
                if (Vs >= Ws) return;
                let Ss = !!Ds && Ds.ignoreUnclosed;
                switch (ys = ts.charCodeAt(Vs), ys) {
                  case ns:
                  case cs:
                  case Ks:
                  case bs:
                  case Es:
                    Fs = Vs;
                    do {
                      Fs += 1, ys = ts.charCodeAt(Fs)
                    } while (ys === cs || ys === ns || ys === Ks || ys === bs || ys === Es);
                    hs = ["space", ts.slice(Vs, Fs)], Vs = Fs - 1;
                    break;
                  case os:
                  case Zs:
                  case xs:
                  case qs:
                  case Ms:
                  case ks:
                  case Ps: {
                    let ss = String.fromCharCode(ys);
                    hs = [ss, ss, Vs];
                    break
                  }
                  case Us:
                    if (Hs = Ls.length ? Ls.pop()[1] : "", Ts = ts.charCodeAt(Vs + 1), "url" === Hs && Ts !== ss && Ts !== ws && Ts !== cs && Ts !== ns && Ts !== Ks && Ts !== Es && Ts !== bs) {
                      Fs = Vs;
                      do {
                        if (es = !1, Fs = ts.indexOf(")", Fs + 1), -1 === Fs) {
                          if (Rs || Ss) {
                            Fs = Vs;
                            break
                          }
                          vs("bracket")
                        }
                        for (Bs = Fs; ts.charCodeAt(Bs - 1) === Gs;) Bs -= 1, es = !es
                      } while (es);
                      hs = ["brackets", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs
                    } else Fs = ts.indexOf(")", Vs + 1), Os = ts.slice(Vs, Fs + 1), -1 === Fs || gs.test(Os) ? hs = ["(", "(", Vs] : (hs = ["brackets", Os, Vs, Fs], Vs = Fs);
                    break;
                  case ss:
                  case ws:
                    zs = ys === ss ? "'" : '"', Fs = Vs;
                    do {
                      if (es = !1, Fs = ts.indexOf(zs, Fs + 1), -1 === Fs) {
                        if (Rs || Ss) {
                          Fs = Vs + 1;
                          break
                        }
                        vs("string")
                      }
                      for (Bs = Fs; ts.charCodeAt(Bs - 1) === Gs;) Bs -= 1, es = !es
                    } while (es);
                    hs = ["string", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs;
                    break;
                  case ls:
                    Cs.lastIndex = Vs + 1, Cs.test(ts), Fs = 0 === Cs.lastIndex ? ts.length - 1 : Cs.lastIndex - 2, hs = ["at-word", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs;
                    break;
                  case Gs:
                    for (Fs = Vs, Is = !0; ts.charCodeAt(Fs + 1) === Gs;) Fs += 1, Is = !Is;
                    if (ys = ts.charCodeAt(Fs + 1), Is && ys !== us && ys !== cs && ys !== ns && ys !== Ks && ys !== bs && ys !== Es && (Fs += 1, rs.test(ts.charAt(Fs)))) {
                      for (; rs.test(ts.charAt(Fs + 1));) Fs += 1;
                      ts.charCodeAt(Fs + 1) === cs && (Fs += 1)
                    }
                    hs = ["word", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs;
                    break;
                  default:
                    ys === us && ts.charCodeAt(Vs + 1) === Qs ? (Fs = ts.indexOf("*/", Vs + 2) + 1, 0 === Fs && (Rs || Ss ? Fs = ts.length : vs("comment")), hs = ["comment", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs) : (ms.lastIndex = Vs + 1, ms.test(ts), Fs = 0 === ms.lastIndex ? ts.length - 1 : ms.lastIndex - 2, hs = ["word", ts.slice(Vs, Fs + 1), Vs, Fs], Ls.push(hs), Vs = Fs)
                }
                return Vs++, hs
              },
              position: function() {
                return Vs
              }
            }
          }, wG
        }(),
        Gs = hG(),
        us = LG(),
        ns = pG(),
        cs = YG();
      const Es = {
        empty: !0,
        space: !0
      };
      return oG = class {
        constructor(ss) {
          this.input = ss, this.root = new ns, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let ws, Gs, ns, cs = new us;
          cs.name = ss[1].slice(1), "" === cs.name && this.unnamedAtrule(cs, ss), this.init(cs, ss[2]);
          let Es = !1,
            Ks = !1,
            bs = [],
            os = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ws = (ss = this.tokenizer.nextToken())[0], "(" === ws || "[" === ws ? os.push("(" === ws ? ")" : "]") : "{" === ws && os.length > 0 ? os.push("}") : ws === os[os.length - 1] && os.pop(), 0 === os.length) {
              if (";" === ws) {
                cs.source.end = this.zC(ss[2]), cs.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ws) {
                Ks = !0;
                break
              }
              if ("}" === ws) {
                if (bs.length > 0) {
                  for (ns = bs.length - 1, Gs = bs[ns]; Gs && "space" === Gs[0];) Gs = bs[--ns];
                  Gs && (cs.source.end = this.zC(Gs[3] || Gs[2]), cs.source.end.offset++)
                }
                this.end(ss);
                break
              }
              bs.push(ss)
            } else bs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Es = !0;
              break
            }
          }
          cs.raws.between = this.spacesAndCommentsFromEnd(bs), bs.length ? (cs.raws.afterName = this.spacesAndCommentsFromStart(bs), this.raw(cs, "params", bs), Es && (ss = bs[bs.length - 1], cs.source.end = this.zC(ss[3] || ss[2]), cs.source.end.offset++, this.spaces = cs.raws.between, cs.raws.between = "")) : (cs.raws.afterName = "", cs.params = ""), Ks && (cs.nodes = [], this.current = cs)
        }
        checkMissedSemicolon(ss) {
          let ws = this.colon(ss);
          if (!1 === ws) return;
          let Gs, us = 0;
          for (let ns = ws - 1; ns >= 0 && (Gs = ss[ns], "space" === Gs[0] || (us += 1, 2 !== us)); ns--);
          throw this.input.error("Missed semicolon", "word" === Gs[0] ? Gs[3] + 1 : Gs[2])
        }
        colon(ss) {
          let ws, Gs, us, ns = 0;
          for (let [cs, Es] of ss.entries()) {
            if (ws = Es, Gs = ws[0], "(" === Gs && (ns += 1), ")" === Gs && (ns -= 1), 0 === ns && ":" === Gs) {
              if (us) {
                if ("word" === us[0] && "progid" === us[1]) continue;
                return cs
              }
              this.doubleColon(ws)
            }
            us = ws
          }
          return !1
        }
        comment(ss) {
          let ws = new Gs;
          this.init(ws, ss[2]), ws.source.end = this.zC(ss[3] || ss[2]), ws.source.end.offset++;
          let us = ss[1].slice(2, -2);
          if (/^\s*$/.test(us)) ws.text = "", ws.raws.left = us, ws.raws.right = "";
          else {
            let ss = us.match(/^(\s*)([^]*\S)(\s*)$/);
            ws.text = ss[2], ws.raws.left = ss[1], ws.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ws(this.input)
        }
        decl(ws, Gs) {
          let us = new ss;
          this.init(us, ws[0][2]);
          let ns, cs = ws[ws.length - 1];
          for (";" === cs[0] && (this.semicolon = !0, ws.pop()), us.source.end = this.zC(cs[3] || cs[2] || function(ss) {
              for (let ws = ss.length - 1; ws >= 0; ws--) {
                let Gs = ss[ws],
                  us = Gs[3] || Gs[2];
                if (us) return us
              }
            }(ws)), us.source.end.offset++;
            "word" !== ws[0][0];) 1 === ws.length && this.unknownWord(ws), us.raws.before += ws.shift()[1];
          for (us.source.start = this.zC(ws[0][2]), us.prop = ""; ws.length;) {
            let ss = ws[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            us.prop += ws.shift()[1]
          }
          for (us.raws.between = ""; ws.length;) {
            if (ns = ws.shift(), ":" === ns[0]) {
              us.raws.between += ns[1];
              break
            }
            "word" === ns[0] && /\w/.test(ns[1]) && this.unknownWord([ns]), us.raws.between += ns[1]
          }
          "_" !== us.prop[0] && "*" !== us.prop[0] || (us.raws.before += us.prop[0], us.prop = us.prop.slice(1));
          let Es, Ks = [];
          for (; ws.length && (Es = ws[0][0], "space" === Es || "comment" === Es);) Ks.push(ws.shift());
          this.precheckMissedSemicolon(ws);
          for (let ss = ws.length - 1; ss >= 0; ss--) {
            if (ns = ws[ss], "!important" === ns[1].toLowerCase()) {
              us.important = !0;
              let Gs = this.stringFrom(ws, ss);
              Gs = this.spacesFromEnd(ws) + Gs, " !important" !== Gs && (us.raws.important = Gs);
              break
            }
            if ("important" === ns[1].toLowerCase()) {
              let Gs = ws.slice(0),
                ns = "";
              for (let ws = ss; ws > 0; ws--) {
                let ss = Gs[ws][0];
                if (0 === ns.trim().indexOf("!") && "space" !== ss) break;
                ns = Gs.pop()[1] + ns
              }
              0 === ns.trim().indexOf("!") && (us.important = !0, us.raws.important = ns, ws = Gs)
            }
            if ("space" !== ns[0] && "comment" !== ns[0]) break
          }
          ws.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (us.raws.between += Ks.map((ss => ss[1])).join(""), Ks = []), this.raw(us, "value", Ks.concat(ws), Gs), us.value.includes(":") && !Gs && this.checkMissedSemicolon(ws)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let ws = new cs;
          this.init(ws, ss[2]), ws.selector = "", ws.raws.between = "", this.current = ws
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zC(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zC(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zC(ss) {
          let ws = this.input.fromOffset(ss);
          return {
            column: ws.col,
            line: ws.line,
            offset: ss
          }
        }
        init(ss, ws) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.zC(ws)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let ws = !1,
            Gs = null,
            us = !1,
            ns = null,
            cs = [],
            Es = ss[1].startsWith("--"),
            Ks = [],
            bs = ss;
          for (; bs;) {
            if (Gs = bs[0], Ks.push(bs), "(" === Gs || "[" === Gs) ns || (ns = bs), cs.push("(" === Gs ? ")" : "]");
            else if (Es && us && "{" === Gs) ns || (ns = bs), cs.push("}");
            else if (0 === cs.length) {
              if (";" === Gs) {
                if (us) return void this.decl(Ks, Es);
                break
              }
              if ("{" === Gs) return void this.rule(Ks);
              if ("}" === Gs) {
                this.tokenizer.back(Ks.pop()), ws = !0;
                break
              }
              ":" === Gs && (us = !0)
            } else Gs === cs[cs.length - 1] && (cs.pop(), 0 === cs.length && (ns = null));
            bs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ws = !0), cs.length > 0 && this.unclosedBracket(ns), ws && us) {
            if (!Es)
              for (; Ks.length && (bs = Ks[Ks.length - 1][0], "space" === bs || "comment" === bs);) this.tokenizer.back(Ks.pop());
            this.decl(Ks, Es)
          } else this.unknownWord(Ks)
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
        raw(ss, ws, Gs, us) {
          let ns, cs, Ks, bs, os = Gs.length,
            Zs = "",
            Us = !0;
          for (let Ps = 0; Ps < os; Ps += 1) ns = Gs[Ps], cs = ns[0], "space" !== cs || Ps !== os - 1 || us ? "comment" === cs ? (bs = Gs[Ps - 1] ? Gs[Ps - 1][0] : "empty", Ks = Gs[Ps + 1] ? Gs[Ps + 1][0] : "empty", Es[bs] || Es[Ks] || "," === Zs.slice(-1) ? Us = !1 : Zs += ns[1]) : Zs += ns[1] : Us = !1;
          if (!Us) {
            let us = Gs.reduce(((ss, ws) => ss + ws[1]), "");
            ss.raws[ws] = {
              raw: us,
              value: Zs
            }
          }
          ss[ws] = Zs
        }
        rule(ss) {
          ss.pop();
          let ws = new cs;
          this.init(ws, ss[0][2]), ws.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(ws, "selector", ss), this.current = ws
        }
        spacesAndCommentsFromEnd(ss) {
          let ws, Gs = "";
          for (; ss.length && (ws = ss[ss.length - 1][0], "space" === ws || "comment" === ws);) Gs = ss.pop()[1] + Gs;
          return Gs
        }
        spacesAndCommentsFromStart(ss) {
          let ws, Gs = "";
          for (; ss.length && (ws = ss[0][0], "space" === ws || "comment" === ws);) Gs += ss.shift()[1];
          return Gs
        }
        spacesFromEnd(ss) {
          let ws, Gs = "";
          for (; ss.length && (ws = ss[ss.length - 1][0], "space" === ws);) Gs = ss.pop()[1] + Gs;
          return Gs
        }
        stringFrom(ss, ws) {
          let Gs = "";
          for (let us = ws; us < ss.length; us++) Gs += ss[us][1];
          return ss.splice(ws, ss.length - ws), Gs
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
        unnamedAtrule(ss, ws) {
          throw this.input.error("At-rule without name", {
            offset: ws[2]
          }, {
            offset: ws[2] + ws[1].length
          })
        }
      }
    }

    function fG() {
      if (PG) return UG;
      PG = 1;
      let ss = SG(),
        ws = aG(),
        Gs = HG();

      function us(ss, us) {
        let ns = new Gs(ss, us),
          cs = new ws(ns);
        try {
          cs.parse()
        } catch (Es) {
          throw Es
        }
        return cs.root
      }
      return UG = us, us.default = us, ss.registerParse(us), UG
    }

    function NG() {
      if (qG) return xG;
      qG = 1;
      let {
        isClean: ss,
        my: ws
      } = yG(), Gs = TG(), us = zG(), ns = SG(), cs = tG(), Es = (RG(), VG()), Ks = fG(), bs = pG();
      const os = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Zs = {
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
        Us = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ps(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function xs(ss) {
        let ws = !1,
          Gs = os[ss.type];
        return "decl" === ss.type ? ws = ss.prop.toLowerCase() : "atrule" === ss.type && (ws = ss.name.toLowerCase()), ws && ss.append ? [Gs, Gs + "-" + ws, 0, Gs + "Exit", Gs + "Exit-" + ws] : ws ? [Gs, Gs + "-" + ws, Gs + "Exit", Gs + "Exit-" + ws] : ss.append ? [Gs, 0, Gs + "Exit"] : [Gs, Gs + "Exit"]
      }

      function qs(ss) {
        let ws;
        return ws = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : xs(ss), {
          eventIndex: 0,
          events: ws,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function ks(ws) {
        return ws[ss] = !1, ws.nodes && ws.nodes.forEach((ss => ks(ss))), ws
      }
      let Qs = {};
      class Ms {
        constructor(ss, Gs, us) {
          let cs;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Gs || null === Gs || "root" !== Gs.type && "document" !== Gs.type)
            if (Gs instanceof Ms || Gs instanceof Es) cs = ks(Gs.root), Gs.map && ("undefined" === typeof us.map && (us.map = {}), us.map.inline || (us.map.inline = !1), us.map.prev = Gs.map);
            else {
              let ss = Ks;
              us.syntax && (ss = us.syntax.parse), us.parser && (ss = us.parser), ss.parse && (ss = ss.parse);
              try {
                cs = ss(Gs, us)
              } catch (bs) {
                this.processed = !0, this.error = bs
              }
              cs && !cs[ws] && ns.rebuild(cs)
            }
          else cs = ks(Gs);
          this.result = new Es(ss, cs, us), this.helpers = {
            ...Qs,
            postcss: Qs,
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
        handleError(ss, ws) {
          let Gs = this.result.lastPlugin;
          try {
            ws && ws.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? Gs.postcssVersion : (ss.plugin = Gs.postcssPlugin, ss.setMessage())
          } catch (us) {
            console && console.error && console.error(us)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, ws, Gs) => {
            this.listeners[ws] || (this.listeners[ws] = []), this.listeners[ws].push([ss, Gs])
          };
          for (let ws of this.plugins)
            if ("object" === typeof ws)
              for (let Gs in ws) {
                if (!Zs[Gs] && /^[A-Z]/.test(Gs)) throw new Error(`Unknown event ${Gs} in ${ws.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Us[Gs])
                  if ("object" === typeof ws[Gs])
                    for (let us in ws[Gs]) ss(ws, "*" === us ? Gs : Gs + "-" + us.toLowerCase(), ws[Gs][us]);
                  else "function" === typeof ws[Gs] && ss(ws, Gs, ws[Gs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let Gs = this.plugins[ss],
              us = this.runOnRoot(Gs);
            if (Ps(us)) try {
              await us
            } catch (ws) {
              throw this.handleError(ws)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ws = this.result.root;
            for (; !ws[ss];) {
              ws[ss] = !0;
              let us = [qs(ws)];
              for (; us.length > 0;) {
                let ss = this.visitTick(us);
                if (Ps(ss)) try {
                  await ss
                } catch (Gs) {
                  let ss = us[us.length - 1].node;
                  throw this.handleError(Gs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, us] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === ws.type) {
                    let ss = ws.nodes.map((ss => us(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await us(ws, this.helpers)
                } catch (Gs) {
                  throw this.handleError(Gs)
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
                let ws = this.result.root.nodes.map((ws => ss.Once(ws, this.helpers)));
                return Ps(ws[0]) ? Promise.all(ws) : ws
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (ws) {
            throw this.handleError(ws)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            ws = us;
          ss.syntax && (ws = ss.syntax.stringify), ss.stringifier && (ws = ss.stringifier), ws.stringify && (ws = ws.stringify);
          let ns = new Gs(ws, this.result.root, this.result.opts).generate();
          return this.result.css = ns[0], this.result.map = ns[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (Ps(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ws = this.result.root;
            for (; !ws[ss];) ws[ss] = !0, this.walkSync(ws);
            if (this.listeners.OnceExit)
              if ("document" === ws.type)
                for (let ss of ws.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, ws)
          }
          return this.result
        }
        then(ss, ws) {
          return this.async().then(ss, ws)
        }
        toString() {
          return this.css
        }
        visitSync(ss, ws) {
          for (let [us, ns] of ss) {
            let ss;
            this.result.lastPlugin = us;
            try {
              ss = ns(ws, this.helpers)
            } catch (Gs) {
              throw this.handleError(Gs, ws.proxyOf)
            }
            if ("root" !== ws.type && "document" !== ws.type && !ws.parent) return !0;
            if (Ps(ss)) throw this.getAsyncError()
          }
        }
        visitTick(ws) {
          let Gs = ws[ws.length - 1],
            {
              node: us,
              visitors: ns
            } = Gs;
          if ("root" !== us.type && "document" !== us.type && !us.parent) return void ws.pop();
          if (ns.length > 0 && Gs.visitorIndex < ns.length) {
            let [ss, ws] = ns[Gs.visitorIndex];
            Gs.visitorIndex += 1, Gs.visitorIndex === ns.length && (Gs.visitors = [], Gs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return ws(us.toProxy(), this.helpers)
            } catch (Es) {
              throw this.handleError(Es, us)
            }
          }
          if (0 !== Gs.iterator) {
            let ns, cs = Gs.iterator;
            for (; ns = us.nodes[us.indexes[cs]];)
              if (us.indexes[cs] += 1, !ns[ss]) return ns[ss] = !0, void ws.push(qs(ns));
            Gs.iterator = 0, delete us.indexes[cs]
          }
          let cs = Gs.events;
          for (; Gs.eventIndex < cs.length;) {
            let ws = cs[Gs.eventIndex];
            if (Gs.eventIndex += 1, 0 === ws) return void(us.nodes && us.nodes.length && (us[ss] = !0, Gs.iterator = us.getIterator()));
            if (this.listeners[ws]) return void(Gs.visitors = this.listeners[ws])
          }
          ws.pop()
        }
        walkSync(ws) {
          ws[ss] = !0;
          let Gs = xs(ws);
          for (let us of Gs)
            if (0 === us) ws.nodes && ws.each((ws => {
              ws[ss] || this.walkSync(ws)
            }));
            else {
              let ss = this.listeners[us];
              if (ss && this.visitSync(ss, ws.toProxy())) return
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
        Qs = ss
      }, xG = Ms, Ms.default = Ms, bs.registerLazyResult(Ms), cs.registerLazyResult(Ms), xG
    }

    function XG() {
      if (lG) return MG;
      lG = 1;
      let ss = function() {
          if (QG) return kG;
          QG = 1;
          let ss = TG(),
            ws = zG(),
            Gs = (RG(), fG());
          const us = VG();
          class ns {
            constructor(Gs, ns, cs) {
              let Es;
              ns = ns.toString(), this.stringified = !1, this._processor = Gs, this._css = ns, this._opts = cs, this._map = void 0;
              let Ks = ws;
              this.result = new us(this._processor, Es, this._opts), this.result.css = ns;
              let bs = this;
              Object.defineProperty(this.result, "root", {
                get: () => bs.root
              });
              let os = new ss(Ks, Es, this._opts, ns);
              if (os.isMap()) {
                let [ss, ws] = os.generate();
                ss && (this.result.css = ss), ws && (this.result.map = ws)
              } else os.clearAnnotation(), this.result.css = os.css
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
            then(ss, ws) {
              return this.async().then(ss, ws)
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
              let ss, ws = Gs;
              try {
                ss = ws(this._css, this._opts)
              } catch (us) {
                this.error = us
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return kG = ns, ns.default = ns, kG
        }(),
        ws = NG(),
        Gs = tG(),
        us = pG();
      class ns {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let ws = [];
          for (let Gs of ss)
            if (!0 === Gs.postcss ? Gs = Gs() : Gs.postcss && (Gs = Gs.postcss), "object" === typeof Gs && Array.isArray(Gs.plugins)) ws = ws.concat(Gs.plugins);
            else if ("object" === typeof Gs && Gs.postcssPlugin) ws.push(Gs);
          else if ("function" === typeof Gs) ws.push(Gs);
          else {
            if ("object" !== typeof Gs || !Gs.parse && !Gs.stringify) throw new Error(Gs + " is not a PostCSS plugin")
          }
          return ws
        }
        process(Gs) {
          let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || us.parser || us.stringifier || us.syntax ? new ws(this, Gs, us) : new ss(this, Gs, us)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return MG = ns, ns.default = ns, us.registerProcessor(ns), Gs.registerProcessor(ns), MG
    }
    const AG = xw(function() {
      if (rG) return gG;
      rG = 1;
      let ss = gw(),
        ws = IG(),
        Gs = NG(),
        us = SG(),
        ns = XG(),
        cs = zG(),
        Es = function() {
          if (mG) return CG;
          mG = 1;
          let ss = IG(),
            ws = BG(),
            Gs = hG(),
            us = LG(),
            ns = HG(),
            cs = pG(),
            Es = YG();

          function Ks(bs, os) {
            if (Array.isArray(bs)) return bs.map((ss => Ks(ss)));
            let {
              inputs: Zs,
              ...Us
            } = bs;
            if (Zs) {
              os = [];
              for (let ss of Zs) {
                let Gs = {
                  ...ss,
                  __proto__: ns.prototype
                };
                Gs.map && (Gs.map = {
                  ...Gs.map,
                  __proto__: ws.prototype
                }), os.push(Gs)
              }
            }
            if (Us.nodes && (Us.nodes = bs.nodes.map((ss => Ks(ss, os)))), Us.source) {
              let {
                inputId: ss,
                ...ws
              } = Us.source;
              Us.source = ws, null != ss && (Us.source.input = os[ss])
            }
            if ("root" === Us.type) return new cs(Us);
            if ("decl" === Us.type) return new ss(Us);
            if ("rule" === Us.type) return new Es(Us);
            if ("comment" === Us.type) return new Gs(Us);
            if ("atrule" === Us.type) return new us(Us);
            throw new Error("Unknown node type: " + bs.type)
          }
          return CG = Ks, Ks.default = Ks, CG
        }(),
        Ks = tG(),
        bs = WG(),
        os = hG(),
        Zs = LG(),
        Us = VG(),
        Ps = HG(),
        xs = fG(),
        qs = vG(),
        ks = YG(),
        Qs = pG(),
        Ms = OG();

      function ls() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return 1 === ws.length && Array.isArray(ws[0]) && (ws = ws[0]), new ns(ws)
      }
      return ls.plugin = function(ss, ws) {
        let Gs, us = !1;

        function cs() {
          console && console.warn && !us && (us = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Gs = ws(...arguments);
          return Gs.postcssPlugin = ss, Gs.postcssVersion = (new ns).version, Gs
        }
        return Object.defineProperty(cs, "postcss", {
          get: () => (Gs || (Gs = cs()), Gs)
        }), cs.process = function(ss, ws, Gs) {
          return ls([cs(Gs)]).process(ss, ws)
        }, cs
      }, ls.stringify = cs, ls.parse = xs, ls.fromJSON = Es, ls.list = qs, ls.comment = ss => new os(ss), ls.atRule = ss => new Zs(ss), ls.decl = ss => new ws(ss), ls.rule = ss => new ks(ss), ls.root = ss => new Qs(ss), ls.document = ss => new Ks(ss), ls.CssSyntaxError = ss, ls.Declaration = ws, ls.q_ = us, ls.Processor = ns, ls.Document = Ks, ls.Comment = os, ls.Warning = bs, ls.AtRule = Zs, ls.Result = Us, ls.Input = Ps, ls.Rule = ks, ls.Root = Qs, ls.Node = Ms, Gs.registerPostcss(ls), gG = ls, ls.default = ls, gG
    }());
    AG.stringify, AG.fromJSON, AG.plugin, AG.parse, AG.list, AG.document, AG.comment, AG.atRule, AG.rule, AG.decl, AG.root, AG.CssSyntaxError, AG.Declaration, AG.q_, AG.Processor, AG.Document, AG.Comment, AG.Warning, AG.AtRule, AG.Result, AG.Input, AG.Rule, AG.Root, AG.Node;
    const dG = {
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

    function iG(ss, ws) {
      const Gs = null == ws ? void 0 : ws.stylesWithHoverClass.get(ss);
      if (Gs) return Gs;
      let us = ss;
      try {
        us = AG([Uw, Pw]).process(ss).css
      } catch (ns) {
        console.warn("Failed to adapt css for replay", ns)
      }
      return null == ws || ws.stylesWithHoverClass.set(ss, us), us
    }

    function su() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const wu = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Gu = new WeakSet;

    function uu(ss) {
      if (ss.UNSAFE_allowUnprotectedRebuild) return;
      const ws = ss.doc.defaultView;
      if (ws && (!Gu.has(ss.doc) || ! function(ss) {
          if (!ss || "IFRAME" !== ss.tagName) return !1;
          if (!("sandbox" in ss)) return !1;
          const ws = Array.from(ss.sandbox);
          return 1 === ws.length && "allow-same-origin" === ws[0]
        }(ws.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function nu(ss, ws, Gs, us) {
      const {
        doc: ns,
        hackCss: cs,
        cache: Es
      } = us;
      ss.childNodes.length ? function(ss, ws, Gs, us) {
        const ns = [];
        for (const Zs of ss.childNodes) Zs.type === bs.Text && ns.push(Zs);
        const cs = ws.split("/* rr_split */");
        for (; cs.length > 1 && cs.length > ns.length;) cs.splice(-2, 2, cs.slice(-2).join(""));
        let Es = "";
        Gs && (Es = iG(cs.join(""), us));
        let Ks = 0,
          os = -1;
        for (let bs = 0; bs < ns.length && bs !== cs.length; bs++) {
          const ss = ns[bs];
          let ws = cs[bs];
          const us = bs < cs.length - 1 ? cs[bs + 1] : null;
          if (Gs && us) {
            let ss = Ks,
              Gs = us.length;
            Gs = Math.min(Gs, 30);
            let ns = !1;
            for (; Gs > 2; Gs--) {
              const ws = us.substring(0, Gs),
                cs = Es.substring(Ks).indexOf(ws);
              if (ns = -1 !== cs, ns) {
                ss += cs;
                break
              }
            }
            ns || (ss += ws.length), ws = Es.substring(Ks, ss), Ks = ss
          } else Gs && (ws = Es.substring(Ks)); - 1 !== os && (ws = ws.substring(os)), us && (-1 !== os || ws.endsWith("0p") && us.startsWith("x")) && (os = us.indexOf("}"), -1 !== os && (os += 1, ws += us.substring(0, os))), ss.textContent = ws
        }
      }(ss, Gs, cs, Es) : (cs && (Gs = iG(Gs, Es)), ws.appendChild(ns.createTextNode(Gs)))
    }

    function cu(ss, ws) {
      var Gs;
      const {
        doc: us,
        hackCss: ns,
        cache: cs
      } = ws;
      switch (ss.type) {
        case bs.Document:
          return us.implementation.createDocument(null, "", null);
        case bs.DocumentType:
          return us.implementation.createDocumentType(ss.name || "html", ss.publicId, ss.systemId);
        case bs.Element: {
          const ns = function(ss) {
            let ws = dG[ss.tagName] ? dG[ss.tagName] : ss.tagName;
            return "link" === ws && ss.attributes._cssText && (ws = "style"), ws
          }(ss);
          let cs;
          ss.isSVG ? cs = us.createElementNS("http://www.w3.org/2000/svg", ns) : (ss.isCustom && (null == (Gs = us.defaultView) ? void 0 : Gs.customElements) && !us.defaultView.customElements.get(ss.tagName) && us.defaultView.customElements.define(ss.tagName, class extends us.defaultView.HTMLElement {}), cs = us.createElement(ns));
          const Ks = {};
          for (const Gs in ss.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ss.attributes, Gs)) continue;
            let bs = ss.attributes[Gs];
            if (("option" !== ns || "selected" !== Gs || !1 !== bs) && null !== bs)
              if (!0 === bs && (bs = ""), Gs.startsWith("rr_")) Ks[Gs] = bs;
              else {
                if ("string" !== typeof bs);
                else {
                  if ("style" === ns && "_cssText" === Gs) {
                    nu(ss, cs, bs, ws);
                    continue
                  }
                  if ("textarea" === ns && "value" === Gs) {
                    cs.appendChild(us.createTextNode(bs)), ss.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ss.isSVG && "xlink:href" === Gs) cs.setAttributeNS("http://www.w3.org/1999/xlink", Gs, bs.toString());
                  else if ("onload" === Gs || "onclick" === Gs || "onmouse" === Gs.substring(0, 7)) cs.setAttribute("_" + Gs, bs.toString());
                  else {
                    if ("meta" === ns && "Content-Security-Policy" === ss.attributes["http-equiv"] && "content" === Gs) {
                      cs.setAttribute("csp-content", bs.toString());
                      continue
                    }
                    "link" === ns && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ns && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === Hs(ss.attributes.href) || ("img" === ns && ss.attributes.srcset && ss.attributes.rr_dataURL ? cs.setAttribute("rrweb-original-srcset", ss.attributes.srcset) : cs.setAttribute(Gs, bs.toString()))
                  }
                } catch (Es) {}
              }
          }
          for (const ws in Ks) {
            const Gs = Ks[ws];
            if ("canvas" === ns && "rr_dataURL" === ws) {
              const ss = us.createElement("img");
              ss.onload = () => {
                const ws = cs.getContext("2d");
                ws && ws.drawImage(ss, 0, 0, ss.width, ss.height)
              }, ss.src = Gs.toString(), cs.RRNodeType && (cs.rr_dataURL = Gs.toString())
            } else if ("img" === ns && "rr_dataURL" === ws) {
              const ws = cs;
              ws.currentSrc.startsWith("data:") || (ws.setAttribute("rrweb-original-src", ss.attributes.src), ws.src = Gs.toString())
            }
            if ("rr_width" === ws) cs.style.setProperty("width", Gs.toString());
            else if ("rr_height" === ws) cs.style.setProperty("height", Gs.toString());
            else if ("rr_mediaCurrentTime" === ws && "number" === typeof Gs) cs.currentTime = Gs;
            else if ("rr_mediaState" === ws) switch (Gs) {
              case "played":
                cs.play().catch((ss => console.warn("media playback error", ss)));
                break;
              case "paused":
                cs.pause()
            } else "rr_mediaPlaybackRate" === ws && "number" === typeof Gs ? cs.playbackRate = Gs : "rr_mediaMuted" === ws && "boolean" === typeof Gs ? cs.muted = Gs : "rr_mediaLoop" === ws && "boolean" === typeof Gs ? cs.loop = Gs : "rr_mediaVolume" === ws && "number" === typeof Gs ? cs.volume = Gs : "rr_open_mode" === ws && cs.setAttribute("rr_open_mode", Gs)
          }
          if (ss.isShadowHost)
            if (cs.shadowRoot)
              for (; cs.shadowRoot.firstChild;) cs.shadowRoot.removeChild(cs.shadowRoot.firstChild);
            else cs.attachShadow({
              mode: "open"
            });
          return "input" !== ns && "textarea" !== ns || cs.setAttribute("autocomplete", "off"), cs
        }
        case bs.Text:
          return ss.isStyle && ns ? us.createTextNode(iG(ss.textContent, cs)) : us.createTextNode(ss.textContent);
        case bs.CDATA:
          return us.createCDATASection(ss.textContent);
        case bs.Comment:
          return us.createComment(ss.textContent);
        default:
          return null
      }
    }

    function Eu(ss, ws) {
      const {
        doc: Gs,
        mirror: us,
        skipChild: ns = !1,
        hackCss: cs = !0,
        afterAppend: Es,
        cache: Ks
      } = ws;
      if (us.has(ss.id)) {
        const ws = us.WEs(ss.id),
          Gs = us.getMeta(ws);
        if (Zs = ss, (os = Gs) && Zs && os.type === Zs.type && (os.type === bs.Document ? os.compatMode === Zs.compatMode : os.type === bs.DocumentType ? os.name === Zs.name && os.publicId === Zs.publicId && os.systemId === Zs.systemId : os.type === bs.Comment || os.type === bs.Text || os.type === bs.CDATA ? os.textContent === Zs.textContent : os.type === bs.Element && os.tagName === Zs.tagName && JSON.stringify(os.attributes) === JSON.stringify(Zs.attributes) && os.isSVG === Zs.isSVG && os.needBlock === Zs.needBlock)) return us.WEs(ss.id)
      }
      var os, Zs;
      let Us = cu(ss, {
        doc: Gs,
        hackCss: cs,
        cache: Ks
      });
      if (!Us) return null;
      if (ss.rootId && us.WEs(ss.rootId) !== Gs && us.replace(ss.rootId, Gs), ss.type === bs.Document && (Gs.close(), Gs.open(), "BackCompat" === ss.compatMode && ss.childNodes && ss.childNodes[0].type !== bs.DocumentType && (ss.childNodes[0].type === bs.Element && "xmlns" in ss.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ss.childNodes[0].attributes.xmlns ? Gs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Gs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Us = Gs), us.add(Us, ss), (ss.type === bs.Document || ss.type === bs.Element) && !ns)
        for (const Ps of ss.childNodes) {
          const ws = Eu(Ps, {
            doc: Gs,
            mirror: us,
            skipChild: !1,
            hackCss: cs,
            afterAppend: Es,
            cache: Ks
          });
          if (ws) {
            if (Ps.isShadow && ms(Us) && Us.shadowRoot) Us.shadowRoot.appendChild(ws);
            else if (ss.type === bs.Document && Ps.type == bs.Element) {
              const ss = ws;
              let Gs = null;
              ss.childNodes.forEach((ss => {
                "BODY" === ss.nodeName && (Gs = ss)
              })), Gs ? (ss.removeChild(Gs), Us.appendChild(ws), ss.appendChild(Gs)) : Us.appendChild(ws)
            } else Us.appendChild(ws);
            Es && Es(ws, Ps.id)
          } else console.warn("Failed to rebuild", Ps)
        }
      return Us
    }

    function Ju(ss, ws) {
      uu(ws);
      const {
        doc: Gs,
        onVisit: us,
        hackCss: ns = !0,
        afterAppend: cs,
        cache: Es,
        mirror: Ks = new Fs
      } = ws, os = Eu(ss, {
        doc: Gs,
        mirror: Ks,
        skipChild: !1,
        hackCss: ns,
        afterAppend: cs,
        cache: Es
      });
      return function(ss, ws) {
        for (const us of ss.getIds()) ss.has(us) && (Gs = ss.WEs(us), ws(Gs));
        var Gs
      }(Ks, (ss => {
        us && us(ss),
          function(ss, ws) {
            const Gs = ws.getMeta(ss);
            if ((null == Gs ? void 0 : Gs.type) !== bs.Element) return;
            const us = ss;
            for (const ns in Gs.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Gs.attributes, ns) || !ns.startsWith("rr_")) continue;
              const ss = Gs.attributes[ns];
              "rr_scrollLeft" === ns && (us.scrollLeft = ss), "rr_scrollTop" === ns && (us.scrollTop = ss)
            }
          }(ss, Ks)
      })), os
    }
    var Ku = Object.defineProperty,
      ju = (ss, ws, Gs) => ((ss, ws, Gs) => ws in ss ? Ku(ss, ws, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gs
      }) : ss[ws] = Gs)(ss, "symbol" !== typeof ws ? ws + "" : ws, Gs),
      bu = Object.defineProperty,
      ou = (ss, ws, Gs) => ((ss, ws, Gs) => ws in ss ? bu(ss, ws, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gs
      }) : ss[ws] = Gs)(ss, "symbol" !== typeof ws ? ws + "" : ws, Gs);
    Date.now().toString();
    let Zu = class {
      constructor() {
        ou(this, "idNodeMap", new Map), ou(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var ws;
        if (!ss) return -1;
        return (null == (ws = this.getMeta(ss)) ? void 0 : ws.id) ?? -1
      }
      WEs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const ws = this.getId(ss);
        this.idNodeMap.delete(ws), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, ws) {
        const Gs = ws.id;
        this.idNodeMap.set(Gs, ss), this.nodeMetaMap.set(ss, ws)
      }
      replace(ss, ws) {
        const Gs = this.WEs(ss);
        if (Gs) {
          const ss = this.nodeMetaMap.get(Gs);
          ss && this.nodeMetaMap.set(ws, ss)
        }
        this.idNodeMap.set(ss, ws)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Uu(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function Pu(ss) {
      if (ss.__esModule) return ss;
      var ws = ss.default;
      if ("function" == typeof ws) {
        var Gs = function ss() {
          return this instanceof ss ? Reflect.construct(ws, arguments, this.constructor) : ws.apply(this, arguments)
        };
        Gs.prototype = ws.prototype
      } else Gs = {};
      return Object.defineProperty(Gs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(ws) {
        var us = Object.getOwnPropertyDescriptor(ss, ws);
        Object.defineProperty(Gs, ws, us.get ? us : {
          enumerable: !0,
          get: function() {
            return ss[ws]
          }
        })
      })), Gs
    }
    var xu, qu = {
      exports: {}
    };

    function ku() {
      if (xu) return qu.exports;
      xu = 1;
      var ss = String,
        ws = function() {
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
      return qu.exports = ws(), qu.exports.createColors = ws, qu.exports
    }
    const Qu = Pu(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Mu, lu;

    function Cu() {
      if (lu) return Mu;
      lu = 1;
      let ss = ku(),
        ws = Qu;
      class Gs extends Error {
        constructor(ss, ws, us, ns, cs, Es) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, cs && (this.file = cs), ns && (this.source = ns), Es && (this.plugin = Es), "undefined" !== typeof ws && "undefined" !== typeof us && ("number" === typeof ws ? (this.line = ws, this.column = us) : (this.line = ws.line, this.column = ws.column, this.endLine = us.line, this.endColumn = us.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Gs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Gs) {
          if (!this.source) return "";
          let us = this.source;
          null == Gs && (Gs = ss.isColorSupported), ws && Gs && (us = ws(us));
          let ns, cs, Es = us.split(/\r?\n/),
            Ks = Math.max(this.line - 3, 0),
            bs = Math.min(this.line + 2, Es.length),
            os = String(bs).length;
          if (Gs) {
            let {
              bold: ws,
              gray: Gs,
              red: us
            } = ss.createColors(!0);
            ns = ss => ws(us(ss)), cs = ss => Gs(ss)
          } else ns = cs = ss => ss;
          return Es.slice(Ks, bs).map(((ss, ws) => {
            let Gs = Ks + 1 + ws,
              us = " " + (" " + Gs).slice(-os) + " | ";
            if (Gs === this.line) {
              let ws = cs(us.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ns(">") + cs(us) + ss + "\n " + ws + ns("^")
            }
            return " " + cs(us) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return Mu = Gs, Gs.default = Gs, Mu
    }
    var mu, gu, ru, Du, yu, Fu, zu, Ou, Iu, eu, Bu, Hu, Tu, hu, Su, tu, Ru, Wu, Vu, Lu, pu, vu, Yu, au, fu, Nu, Xu, Au, du, iu, sn, wn, Gn, un, nn, cn, En, Jn, Kn, jn, bn, Zn, Un, Pn, xn, qn, kn, Qn, Mn, Cn, mn, gn, rn, Dn = {};

    function yn() {
      return mu || (mu = 1, Dn.isClean = Symbol("isClean"), Dn.my = Symbol("my")), Dn
    }

    function Fn() {
      if (ru) return gu;
      ru = 1;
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
      class ws {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, ws) {
          let Gs = "@" + ss.name,
            us = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? Gs += ss.raws.afterName : us && (Gs += " "), ss.nodes) this.block(ss, Gs + us);
          else {
            let ns = (ss.raws.between || "") + (ws ? ";" : "");
            this.builder(Gs + us + ns, ss)
          }
        }
        beforeAfter(ss, ws) {
          let Gs;
          Gs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === ws ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let us = ss.parent,
            ns = 0;
          for (; us && "root" !== us.type;) ns += 1, us = us.parent;
          if (Gs.includes("\n")) {
            let ws = this.raw(ss, null, "indent");
            if (ws.length)
              for (let ss = 0; ss < ns; ss++) Gs += ws
          }
          return Gs
        }
        block(ss, ws) {
          let Gs, us = this.raw(ss, "between", "beforeOpen");
          this.builder(ws + us + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), Gs = this.raw(ss, "after")) : Gs = this.raw(ss, "after", "emptyBody"), Gs && this.builder(Gs), this.builder("}", ss, "end")
        }
        body(ss) {
          let ws = ss.nodes.length - 1;
          for (; ws > 0 && "comment" === ss.nodes[ws].type;) ws -= 1;
          let Gs = this.raw(ss, "semicolon");
          for (let us = 0; us < ss.nodes.length; us++) {
            let ns = ss.nodes[us],
              cs = this.raw(ns, "before");
            cs && this.builder(cs), this.stringify(ns, ws !== us || Gs)
          }
        }
        comment(ss) {
          let ws = this.raw(ss, "left", "commentLeft"),
            Gs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + ws + ss.text + Gs + "*/", ss)
        }
        decl(ss, ws) {
          let Gs = this.raw(ss, "between", "colon"),
            us = ss.prop + Gs + this.rawValue(ss, "value");
          ss.important && (us += ss.raws.important || " !important"), ws && (us += ";"), this.builder(us, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(ws, Gs, us) {
          let ns;
          if (us || (us = Gs), Gs && (ns = ws.raws[Gs], "undefined" !== typeof ns)) return ns;
          let cs = ws.parent;
          if ("before" === us) {
            if (!cs || "root" === cs.type && cs.first === ws) return "";
            if (cs && "document" === cs.type) return ""
          }
          if (!cs) return ss[us];
          let Es = ws.root();
          if (Es.rawCache || (Es.rawCache = {}), "undefined" !== typeof Es.rawCache[us]) return Es.rawCache[us];
          if ("before" === us || "after" === us) return this.beforeAfter(ws, us);
          {
            let ss = "raw" + ((Ks = us)[0].toUpperCase() + Ks.slice(1));
            this[ss] ? ns = this[ss](Es, ws) : Es.walk((ss => {
              if (ns = ss.raws[Gs], "undefined" !== typeof ns) return !1
            }))
          }
          var Ks;
          return "undefined" === typeof ns && (ns = ss[us]), Es.rawCache[us] = ns, ns
        }
        rawBeforeClose(ss) {
          let ws;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return ws = ss.raws.after, ws.includes("\n") && (ws = ws.replace(/[^\n]+$/, "")), !1
          })), ws && (ws = ws.replace(/\S/g, "")), ws
        }
        rawBeforeComment(ss, ws) {
          let Gs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return Gs = ss.raws.before, Gs.includes("\n") && (Gs = Gs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gs ? Gs = this.raw(ws, null, "beforeDecl") : Gs && (Gs = Gs.replace(/\S/g, "")), Gs
        }
        rawBeforeDecl(ss, ws) {
          let Gs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return Gs = ss.raws.before, Gs.includes("\n") && (Gs = Gs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gs ? Gs = this.raw(ws, null, "beforeRule") : Gs && (Gs = Gs.replace(/\S/g, "")), Gs
        }
        rawBeforeOpen(ss) {
          let ws;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (ws = ss.raws.between, "undefined" !== typeof ws)) return !1
          })), ws
        }
        rawBeforeRule(ss) {
          let ws;
          return ss.walk((Gs => {
            if (Gs.nodes && (Gs.parent !== ss || ss.first !== Gs) && "undefined" !== typeof Gs.raws.before) return ws = Gs.raws.before, ws.includes("\n") && (ws = ws.replace(/[^\n]+$/, "")), !1
          })), ws && (ws = ws.replace(/\S/g, "")), ws
        }
        rawColon(ss) {
          let ws;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return ws = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), ws
        }
        rawEmptyBody(ss) {
          let ws;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (ws = ss.raws.after, "undefined" !== typeof ws)) return !1
          })), ws
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let ws;
          return ss.walk((Gs => {
            let us = Gs.parent;
            if (us && us !== ss && us.parent && us.parent === ss && "undefined" !== typeof Gs.raws.before) {
              let ss = Gs.raws.before.split("\n");
              return ws = ss[ss.length - 1], ws = ws.replace(/\S/g, ""), !1
            }
          })), ws
        }
        rawSemicolon(ss) {
          let ws;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (ws = ss.raws.semicolon, "undefined" !== typeof ws)) return !1
          })), ws
        }
        rawValue(ss, ws) {
          let Gs = ss[ws],
            us = ss.raws[ws];
          return us && us.value === Gs ? us.raw : Gs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, ws) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, ws)
        }
      }
      return gu = ws, ws.default = ws, gu
    }

    function zn() {
      if (yu) return Du;
      yu = 1;
      let ss = Fn();

      function ws(ws, Gs) {
        new ss(Gs).stringify(ws)
      }
      return Du = ws, ws.default = ws, Du
    }

    function On() {
      if (zu) return Fu;
      zu = 1;
      let {
        isClean: ss,
        my: ws
      } = yn(), Gs = Cu(), us = Fn(), ns = zn();

      function cs(ss, ws) {
        let Gs = new ss.constructor;
        for (let us in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, us)) continue;
          if ("proxyCache" === us) continue;
          let ns = ss[us],
            Es = typeof ns;
          "parent" === us && "object" === Es ? ws && (Gs[us] = ws) : "source" === us ? Gs[us] = ns : Array.isArray(ns) ? Gs[us] = ns.map((ss => cs(ss, Gs))) : ("object" === Es && null !== ns && (ns = cs(ns)), Gs[us] = ns)
        }
        return Gs
      }
      class Es {
        constructor() {
          let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[ws] = !0;
          for (let ss in Gs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let ws of Gs[ss]) "function" === typeof ws.clone ? this.append(ws.clone()) : this.append(ws)
            } else this[ss] = Gs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let ws = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${ws.input.from}:${ws.start.line}:${ws.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ws in ss) this[ws] = ss[ws];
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
            ws = cs(this);
          for (let Gs in ss) ws[Gs] = ss[Gs];
          return ws
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ws = this.clone(ss);
          return this.parent.insertAfter(this, ws), ws
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ws = this.clone(ss);
          return this.parent.insertBefore(this, ws), ws
        }
        error(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Gs,
              start: us
            } = this.rangeBy(ws);
            return this.source.input.error(ss, {
              column: us.column,
              line: us.line
            }, {
              column: Gs.column,
              line: Gs.line
            }, ws)
          }
          return new Gs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, ws) => "proxyOf" === ws ? ss : "root" === ws ? () => ss.root().toProxy() : ss[ws],
            set: (ss, ws, Gs) => (ss[ws] === Gs || (ss[ws] = Gs, "prop" !== ws && "value" !== ws && "name" !== ws && "params" !== ws && "important" !== ws && "text" !== ws || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let ws = this;
            for (; ws = ws.parent;) ws[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, ws) {
          let Gs = this.source.start;
          if (ss.index) Gs = this.positionInside(ss.index, ws);
          else if (ss.word) {
            let us = (ws = this.toString()).indexOf(ss.word); - 1 !== us && (Gs = this.positionInside(us, ws))
          }
          return Gs
        }
        positionInside(ss, ws) {
          let Gs = ws || this.toString(),
            us = this.source.start.column,
            ns = this.source.start.line;
          for (let cs = 0; cs < ss; cs++) "\n" === Gs[cs] ? (us = 1, ns += 1) : us += 1;
          return {
            column: us,
            line: ns
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let ws = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Gs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ws.column + 1,
              line: ws.line
            };
          if (ss.word) {
            let us = this.toString(),
              ns = us.indexOf(ss.word); - 1 !== ns && (ws = this.positionInside(ns, us), Gs = this.positionInside(ns + ss.word.length, us))
          } else ss.start ? ws = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (ws = this.positionInside(ss.index)), ss.end ? Gs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? Gs = this.positionInside(ss.endIndex) : ss.index && (Gs = this.positionInside(ss.index + 1));
          return (Gs.line < ws.line || Gs.line === ws.line && Gs.column <= ws.column) && (Gs = {
            column: ws.column + 1,
            line: ws.line
          }), {
            end: Gs,
            start: ws
          }
        }
        raw(ss, ws) {
          return (new us).raw(this, ss, ws)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let us = this,
              ns = !1;
            for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
            for (let ss of ws) ss === this ? ns = !0 : ns ? (this.parent.insertAfter(us, ss), us = ss) : this.parent.insertBefore(us, ss);
            ns || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, ws) {
          let Gs = {},
            us = null == ws;
          ws = ws || new Map;
          let ns = 0;
          for (let cs in this) {
            if (!Object.prototype.hasOwnProperty.call(this, cs)) continue;
            if ("parent" === cs || "proxyCache" === cs) continue;
            let ss = this[cs];
            if (Array.isArray(ss)) Gs[cs] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, ws) : ss));
            else if ("object" === typeof ss && ss.toJSON) Gs[cs] = ss.toJSON(null, ws);
            else if ("source" === cs) {
              let us = ws.get(ss.input);
              null == us && (us = ns, ws.set(ss.input, ns), ns++), Gs[cs] = {
                end: ss.end,
                inputId: us,
                start: ss.start
              }
            } else Gs[cs] = ss
          }
          return us && (Gs.inputs = [...ws.keys()].map((ss => ss.toJSON()))), Gs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ns;
          ss.stringify && (ss = ss.stringify);
          let ws = "";
          return ss(this, (ss => {
            ws += ss
          })), ws
        }
        warn(ss, ws, Gs) {
          let us = {
            node: this
          };
          for (let ns in Gs) us[ns] = Gs[ns];
          return ss.warn(ws, us)
        }
        get proxyOf() {
          return this
        }
      }
      return Fu = Es, Es.default = Es, Fu
    }

    function In() {
      if (Iu) return Ou;
      Iu = 1;
      let ss = On();
      class ws extends ss {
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
      return Ou = ws, ws.default = ws, Ou
    }

    function en() {
      if (Bu) return eu;
      Bu = 1;
      return eu = {
        nanoid: function() {
          let ss = "",
            ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ws--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Gs = "",
              us = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ws;
            for (; us--;) Gs += ss[Math.random() * ss.length | 0];
            return Gs
          }
        }
      }, eu
    }

    function Bn() {
      if (Tu) return Hu;
      Tu = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ws
      } = Qu, {
        existsSync: Gs,
        readFileSync: us
      } = Qu, {
        dirname: ns,
        join: cs
      } = Qu;
      class Es {
        constructor(ss, ws) {
          if (!1 === ws.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let Gs = ws.map ? ws.map.prev : void 0,
            us = this.loadMap(ws.from, Gs);
          !this.mapFile && ws.from && (this.mapFile = ws.from), this.mapFile && (this.root = ns(this.mapFile)), us && (this.text = us)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return ws = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ws, "base64").toString() : window.atob(ws);
          var ws;
          let Gs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Gs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let ws = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ws) return;
          let Gs = ss.lastIndexOf(ws.pop()),
            us = ss.indexOf("*/", Gs);
          Gs > -1 && us > -1 && (this.annotation = this.getAnnotationURL(ss.substring(Gs, us)))
        }
        loadFile(ss) {
          if (this.root = ns(ss), Gs(ss)) return this.mapFile = ss, us(ss, "utf-8").toString().trim()
        }
        loadMap(Gs, us) {
          if (!1 === us) return !1;
          if (us) {
            if ("string" === typeof us) return us;
            if ("function" !== typeof us) {
              if (us instanceof ss) return ws.fromSourceMap(us).toString();
              if (us instanceof ws) return us.toString();
              if (this.isMap(us)) return JSON.stringify(us);
              throw new Error("Unsupported previous source map format: " + us.toString())
            } {
              let ss = us(Gs);
              if (ss) {
                let ws = this.loadFile(ss);
                if (!ws) throw new Error("Unable to load previous source map: " + ss.toString());
                return ws
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return Gs && (ss = cs(ns(Gs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, ws) {
          return !!ss && ss.substr(0, ws.length) === ws
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Hu = Es, Es.default = Es, Hu
    }

    function Hn() {
      if (Su) return hu;
      Su = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ws
      } = Qu, {
        fileURLToPath: Gs,
        pathToFileURL: us
      } = Qu, {
        isAbsolute: ns,
        resolve: cs
      } = Qu, {
        nanoid: Es
      } = en(), Ks = Qu, bs = Cu(), os = Bn(), Zs = Symbol("fromOffsetCache"), Us = Boolean(ss && ws), Ps = Boolean(cs && ns);
      class xs {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ws.from && (!Ps || /^\w+:\/\//.test(ws.from) || ns(ws.from) ? this.file = ws.from : this.file = cs(ws.from)), Ps && Us) {
            let ss = new os(this.css, ws);
            if (ss.text) {
              this.map = ss;
              let ws = ss.consumer().file;
              !this.file && ws && (this.file = this.mapResolve(ws))
            }
          }
          this.file || (this.id = "<input css " + Es(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, ws, Gs) {
          let ns, cs, Es, Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ws && "object" === typeof ws) {
            let ss = ws,
              us = Gs;
            if ("number" === typeof ss.offset) {
              let us = this.fromOffset(ss.offset);
              ws = us.line, Gs = us.col
            } else ws = ss.line, Gs = ss.column;
            if ("number" === typeof us.offset) {
              let ss = this.fromOffset(us.offset);
              cs = ss.line, Es = ss.col
            } else cs = us.line, Es = us.column
          } else if (!Gs) {
            let ss = this.fromOffset(ws);
            ws = ss.line, Gs = ss.col
          }
          let os = this.origin(ws, Gs, cs, Es);
          return ns = os ? new bs(ss, void 0 === os.endLine ? os.line : {
            column: os.column,
            line: os.line
          }, void 0 === os.endLine ? os.column : {
            column: os.endColumn,
            line: os.endLine
          }, os.source, os.file, Ks.plugin) : new bs(ss, void 0 === cs ? ws : {
            column: Gs,
            line: ws
          }, void 0 === cs ? Gs : {
            column: Es,
            line: cs
          }, this.css, this.file, Ks.plugin), ns.input = {
            column: Gs,
            endColumn: Es,
            endLine: cs,
            line: ws,
            source: this.css
          }, this.file && (us && (ns.input.url = us(this.file).toString()), ns.input.file = this.file), ns
        }
        fromOffset(ss) {
          let ws, Gs;
          if (this[Zs]) Gs = this[Zs];
          else {
            let ss = this.css.split("\n");
            Gs = new Array(ss.length);
            let ws = 0;
            for (let us = 0, ns = ss.length; us < ns; us++) Gs[us] = ws, ws += ss[us].length + 1;
            this[Zs] = Gs
          }
          ws = Gs[Gs.length - 1];
          let us = 0;
          if (ss >= ws) us = Gs.length - 1;
          else {
            let ws, ns = Gs.length - 2;
            for (; us < ns;)
              if (ws = us + (ns - us >> 1), ss < Gs[ws]) ns = ws - 1;
              else {
                if (!(ss >= Gs[ws + 1])) {
                  us = ws;
                  break
                }
                us = ws + 1
              }
          }
          return {
            col: ss - Gs[us] + 1,
            line: us + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : cs(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, ws, cs, Es) {
          if (!this.map) return !1;
          let Ks, bs, os = this.map.consumer(),
            Zs = os.originalPositionFor({
              column: ws,
              line: ss
            });
          if (!Zs.source) return !1;
          "number" === typeof cs && (Ks = os.originalPositionFor({
            column: Es,
            line: cs
          })), bs = ns(Zs.source) ? us(Zs.source) : new URL(Zs.source, this.map.consumer().sourceRoot || us(this.map.mapFile));
          let Us = {
            column: Zs.column,
            endColumn: Ks && Ks.column,
            endLine: Ks && Ks.line,
            line: Zs.line,
            url: bs.toString()
          };
          if ("file:" === bs.protocol) {
            if (!Gs) throw new Error("file: protocol is not available in this PostCSS build");
            Us.file = Gs(bs)
          }
          let Ps = os.sourceContentFor(Zs.source);
          return Ps && (Us.source = Ps), Us
        }
        toJSON() {
          let ss = {};
          for (let ws of ["hasBOM", "css", "file", "id"]) null != this[ws] && (ss[ws] = this[ws]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return hu = xs, xs.default = xs, Ks && Ks.registerInput && Ks.registerInput(xs), hu
    }

    function Tn() {
      if (Ru) return tu;
      Ru = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ws
      } = Qu, {
        dirname: Gs,
        relative: us,
        resolve: ns,
        sep: cs
      } = Qu, {
        pathToFileURL: Es
      } = Qu, Ks = Hn(), bs = Boolean(ss && ws), os = Boolean(Gs && ns && us && cs);
      return tu = class {
        constructor(ss, ws, Gs, us) {
          this.stringify = ss, this.mapOpts = Gs.map || {}, this.root = ws, this.opts = Gs, this.css = us, this.originalCSS = us, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ws = "\n";
          this.css.includes("\r\n") && (ws = "\r\n"), this.css += ws + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let ws of this.previous()) {
            let us, ns = this.toUrl(this.path(ws.file)),
              cs = ws.root || Gs(ws.file);
            !1 === this.mapOpts.sourcesContent ? (us = new ss(ws.text), us.sourcesContent && (us.sourcesContent = null)) : us = ws.consumer(), this.map.applySourceMap(us, ns, this.toUrl(this.path(cs)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let ws = this.root.nodes.length - 1; ws >= 0; ws--) ss = this.root.nodes[ws], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ws)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), os && bs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (ws => {
              ss += ws
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = ws.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ws({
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
          this.css = "", this.map = new ws({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, Gs, us = 1,
            ns = 1,
            cs = "<no source>",
            Es = {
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
          this.stringify(this.root, ((ws, Ks, bs) => {
            if (this.css += ws, Ks && "end" !== bs && (Es.generated.line = us, Es.generated.column = ns - 1, Ks.source && Ks.source.start ? (Es.source = this.sourcePath(Ks), Es.original.line = Ks.source.start.line, Es.original.column = Ks.source.start.column - 1, this.map.addMapping(Es)) : (Es.source = cs, Es.original.line = 1, Es.original.column = 0, this.map.addMapping(Es))), ss = ws.match(/\n/g), ss ? (us += ss.length, Gs = ws.lastIndexOf("\n"), ns = ws.length - Gs) : ns += ws.length, Ks && "start" !== bs) {
              let ss = Ks.parent || {
                raws: {}
              };
              ("decl" === Ks.type || "atrule" === Ks.type && !Ks.nodes) && Ks === ss.last && !ss.raws.semicolon || (Ks.source && Ks.source.end ? (Es.source = this.sourcePath(Ks), Es.original.line = Ks.source.end.line, Es.original.column = Ks.source.end.column - 1, Es.generated.line = us, Es.generated.column = ns - 2, this.map.addMapping(Es)) : (Es.source = cs, Es.original.line = 1, Es.original.column = 0, Es.generated.line = us, Es.generated.column = ns - 1, this.map.addMapping(Es)))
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
          let ws = this.memoizedPaths.get(ss);
          if (ws) return ws;
          let cs = this.opts.to ? Gs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (cs = Gs(ns(cs, this.mapOpts.annotation)));
          let Es = us(cs, ss);
          return this.memoizedPaths.set(ss, Es), Es
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let ws = ss.source.input.map;
                this.previousMaps.includes(ws) || this.previousMaps.push(ws)
              }
            }));
            else {
              let ss = new Ks(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((ws => {
            if (ws.source) {
              let Gs = ws.source.input.from;
              if (Gs && !ss[Gs]) {
                ss[Gs] = !0;
                let us = this.usesFileUrls ? this.toFileUrl(Gs) : this.toUrl(this.path(Gs));
                this.map.setSourceContent(us, ws.source.input.css)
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
          let ws = this.memoizedFileURLs.get(ss);
          if (ws) return ws;
          if (Es) {
            let ws = Es(ss).toString();
            return this.memoizedFileURLs.set(ss, ws), ws
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let ws = this.memoizedURLs.get(ss);
          if (ws) return ws;
          "\\" === cs && (ss = ss.replace(/\\/g, "/"));
          let Gs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, Gs), Gs
        }
      }
    }

    function hn() {
      if (Vu) return Wu;
      Vu = 1;
      let ss = On();
      class ws extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return Wu = ws, ws.default = ws, Wu
    }

    function Sn() {
      if (pu) return Lu;
      pu = 1;
      let ss, ws, Gs, us, {
          isClean: ns,
          my: cs
        } = yn(),
        Es = In(),
        Ks = hn(),
        bs = On();

      function os(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = os(ss.nodes)), delete ss.source, ss)))
      }

      function Zs(ss) {
        if (ss[ns] = !1, ss.proxyOf.nodes)
          for (let ws of ss.proxyOf.nodes) Zs(ws)
      }
      class Us extends bs {
        append() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          for (let us of ws) {
            let ss = this.normalize(us, this.last);
            for (let ws of ss) this.proxyOf.nodes.push(ws)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let ws of this.nodes) ws.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let ws, Gs, us = this.getIterator();
          for (; this.indexes[us] < this.proxyOf.nodes.length && (ws = this.indexes[us], Gs = ss(this.proxyOf.nodes[ws], ws), !1 !== Gs);) this.indexes[us] += 1;
          return delete this.indexes[us], Gs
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
            get: (ss, ws) => "proxyOf" === ws ? ss : ss[ws] ? "each" === ws || "string" === typeof ws && ws.startsWith("walk") ? function() {
              for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
              return ss[ws](...us.map((ss => "function" === typeof ss ? (ws, Gs) => ss(ws.toProxy(), Gs) : ss)))
            } : "every" === ws || "some" === ws ? Gs => ss[ws]((function(ss) {
              for (var ws = arguments.length, us = new Array(ws > 1 ? ws - 1 : 0), ns = 1; ns < ws; ns++) us[ns - 1] = arguments[ns];
              return Gs(ss.toProxy(), ...us)
            })) : "root" === ws ? () => ss.root().toProxy() : "nodes" === ws ? ss.nodes.map((ss => ss.toProxy())) : "first" === ws || "last" === ws ? ss[ws].toProxy() : ss[ws] : ss[ws],
            set: (ss, ws, Gs) => (ss[ws] === Gs || (ss[ws] = Gs, "name" !== ws && "params" !== ws && "selector" !== ws || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, ws) {
          let Gs, us = this.index(ss),
            ns = this.normalize(ws, this.proxyOf.nodes[us]).reverse();
          us = this.index(ss);
          for (let cs of ns) this.proxyOf.nodes.splice(us + 1, 0, cs);
          for (let cs in this.indexes) Gs = this.indexes[cs], us < Gs && (this.indexes[cs] = Gs + ns.length);
          return this.markDirty(), this
        }
        insertBefore(ss, ws) {
          let Gs, us = this.index(ss),
            ns = 0 === us && "prepend",
            cs = this.normalize(ws, this.proxyOf.nodes[us], ns).reverse();
          us = this.index(ss);
          for (let Es of cs) this.proxyOf.nodes.splice(us, 0, Es);
          for (let Es in this.indexes) Gs = this.indexes[Es], us <= Gs && (this.indexes[Es] = Gs + cs.length);
          return this.markDirty(), this
        }
        normalize(us, bs) {
          if ("string" === typeof us) us = os(ss(us).nodes);
          else if ("undefined" === typeof us) us = [];
          else if (Array.isArray(us)) {
            us = us.slice(0);
            for (let ss of us) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === us.type && "document" !== this.type) {
            us = us.nodes.slice(0);
            for (let ss of us) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (us.type) us = [us];
          else if (us.prop) {
            if ("undefined" === typeof us.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof us.value && (us.value = String(us.value)), us = [new Es(us)]
          } else if (us.selector) us = [new ws(us)];
          else if (us.name) us = [new Gs(us)];
          else {
            if (!us.text) throw new Error("Unknown node type in node creation");
            us = [new Ks(us)]
          }
          return us.map((ss => (ss[cs] || Us.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[ns] && Zs(ss), "undefined" === typeof ss.raws.before && bs && "undefined" !== typeof bs.raws.before && (ss.raws.before = bs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          ws = ws.reverse();
          for (let us of ws) {
            let ss = this.normalize(us, this.first, "prepend").reverse();
            for (let ws of ss) this.proxyOf.nodes.unshift(ws);
            for (let ws in this.indexes) this.indexes[ws] = this.indexes[ws] + ss.length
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
          let ws;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let Gs in this.indexes) ws = this.indexes[Gs], ws >= ss && (this.indexes[Gs] = ws - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, ws, Gs) {
          return Gs || (Gs = ws, ws = {}), this.walkDecls((us => {
            ws.props && !ws.props.includes(us.prop) || ws.fast && !us.value.includes(ws.fast) || (us.value = us.value.replace(ss, Gs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((ws, Gs) => {
            let us;
            try {
              us = ss(ws, Gs)
            } catch (ns) {
              throw ws.addToError(ns)
            }
            return !1 !== us && ws.walk && (us = ws.walk(ss)), us
          }))
        }
        walkAtRules(ss, ws) {
          return ws ? ss instanceof RegExp ? this.walk(((Gs, us) => {
            if ("atrule" === Gs.type && ss.test(Gs.name)) return ws(Gs, us)
          })) : this.walk(((Gs, us) => {
            if ("atrule" === Gs.type && Gs.name === ss) return ws(Gs, us)
          })) : (ws = ss, this.walk(((ss, Gs) => {
            if ("atrule" === ss.type) return ws(ss, Gs)
          })))
        }
        walkComments(ss) {
          return this.walk(((ws, Gs) => {
            if ("comment" === ws.type) return ss(ws, Gs)
          }))
        }
        walkDecls(ss, ws) {
          return ws ? ss instanceof RegExp ? this.walk(((Gs, us) => {
            if ("decl" === Gs.type && ss.test(Gs.prop)) return ws(Gs, us)
          })) : this.walk(((Gs, us) => {
            if ("decl" === Gs.type && Gs.prop === ss) return ws(Gs, us)
          })) : (ws = ss, this.walk(((ss, Gs) => {
            if ("decl" === ss.type) return ws(ss, Gs)
          })))
        }
        walkRules(ss, ws) {
          return ws ? ss instanceof RegExp ? this.walk(((Gs, us) => {
            if ("rule" === Gs.type && ss.test(Gs.selector)) return ws(Gs, us)
          })) : this.walk(((Gs, us) => {
            if ("rule" === Gs.type && Gs.selector === ss) return ws(Gs, us)
          })) : (ws = ss, this.walk(((ss, Gs) => {
            if ("rule" === ss.type) return ws(ss, Gs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Us.registerParse = ws => {
        ss = ws
      }, Us.registerRule = ss => {
        ws = ss
      }, Us.registerAtRule = ss => {
        Gs = ss
      }, Us.registerRoot = ss => {
        us = ss
      }, Lu = Us, Us.default = Us, Us.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, Gs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, ws.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Es.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, Ks.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, us.prototype), ss[cs] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Us.rebuild(ss)
        }))
      }, Lu
    }

    function tn() {
      if (Yu) return vu;
      Yu = 1;
      let ss, ws, Gs = Sn();
      class us extends Gs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ws, this, Gs).stringify()
        }
      }
      return us.registerLazyResult = ws => {
        ss = ws
      }, us.registerProcessor = ss => {
        ws = ss
      }, vu = us, us.default = us, vu
    }

    function Rn() {
      if (fu) return au;
      fu = 1;
      let ss = {};
      return au = function(ws) {
        ss[ws] || (ss[ws] = !0, "undefined" !== typeof console && console.warn && console.warn(ws))
      }
    }

    function Wn() {
      if (Xu) return Nu;
      Xu = 1;
      class ss {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, ws.node && ws.node.source) {
            let ss = ws.node.rangeBy(ws);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let Gs in ws) this[Gs] = ws[Gs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Nu = ss, ss.default = ss, Nu
    }

    function Vn() {
      if (du) return Au;
      du = 1;
      let ss = Wn();
      class ws {
        constructor(ss, ws, Gs) {
          this.processor = ss, this.messages = [], this.root = ws, this.opts = Gs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ws) {
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Gs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Gs.plugin = this.lastPlugin.postcssPlugin);
          let us = new ss(ws, Gs);
          return this.messages.push(us), us
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return Au = ws, ws.default = ws, Au
    }

    function Ln() {
      if (Gn) return wn;
      Gn = 1;
      let ss = Sn();
      class ws extends ss {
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
      return wn = ws, ws.default = ws, ss.registerAtRule(ws), wn
    }

    function pn() {
      if (nn) return un;
      nn = 1;
      let ss, ws, Gs = Sn();
      class us extends Gs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, ws, Gs) {
          let us = super.normalize(ss);
          if (ws)
            if ("prepend" === Gs) this.nodes.length > 1 ? ws.raws.before = this.nodes[1].raws.before : delete ws.raws.before;
            else if (this.first !== ws)
            for (let ns of us) ns.raws.before = ws.raws.before;
          return us
        }
        removeChild(ss, ws) {
          let Gs = this.index(ss);
          return !ws && 0 === Gs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Gs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ws, this, Gs).stringify()
        }
      }
      return us.registerLazyResult = ws => {
        ss = ws
      }, us.registerProcessor = ss => {
        ws = ss
      }, un = us, us.default = us, Gs.registerRoot(us), un
    }

    function vn() {
      if (En) return cn;
      En = 1;
      let ss = {
        comma: ws => ss.split(ws, [","], !0),
        space: ws => ss.split(ws, [" ", "\n", "\t"]),
        split(ss, ws, Gs) {
          let us = [],
            ns = "",
            cs = !1,
            Es = 0,
            Ks = !1,
            bs = "",
            os = !1;
          for (let Zs of ss) os ? os = !1 : "\\" === Zs ? os = !0 : Ks ? Zs === bs && (Ks = !1) : '"' === Zs || "'" === Zs ? (Ks = !0, bs = Zs) : "(" === Zs ? Es += 1 : ")" === Zs ? Es > 0 && (Es -= 1) : 0 === Es && ws.includes(Zs) && (cs = !0), cs ? ("" !== ns && us.push(ns.trim()), ns = "", cs = !1) : ns += Zs;
          return (Gs || "" !== ns) && us.push(ns.trim()), us
        }
      };
      return cn = ss, ss.default = ss, cn
    }

    function Yn() {
      if (Kn) return Jn;
      Kn = 1;
      let ss = Sn(),
        ws = vn();
      class Gs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ws.comma(this.selector)
        }
        set selectors(ss) {
          let ws = this.selector ? this.selector.match(/,\s*/) : null,
            Gs = ws ? ws[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(Gs)
        }
      }
      return Jn = Gs, Gs.default = Gs, ss.registerRule(Gs), Jn
    }

    function an() {
      if (bn) return jn;
      bn = 1;
      let ss = In(),
        ws = function() {
          if (sn) return iu;
          sn = 1;
          const ss = "'".charCodeAt(0),
            ws = '"'.charCodeAt(0),
            Gs = "\\".charCodeAt(0),
            us = "/".charCodeAt(0),
            ns = "\n".charCodeAt(0),
            cs = " ".charCodeAt(0),
            Es = "\f".charCodeAt(0),
            Ks = "\t".charCodeAt(0),
            bs = "\r".charCodeAt(0),
            os = "[".charCodeAt(0),
            Zs = "]".charCodeAt(0),
            Us = "(".charCodeAt(0),
            Ps = ")".charCodeAt(0),
            xs = "{".charCodeAt(0),
            qs = "}".charCodeAt(0),
            ks = ";".charCodeAt(0),
            Qs = "*".charCodeAt(0),
            Ms = ":".charCodeAt(0),
            ls = "@".charCodeAt(0),
            Cs = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ms = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            gs = /.[\r\n"'(/\\]/,
            rs = /[\da-f]/i;
          return iu = function(Ds) {
            let ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, hs, Ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              ts = Ds.css.valueOf(),
              Rs = Ss.ignoreErrors,
              Ws = ts.length,
              Vs = 0,
              Ls = [],
              ps = [];

            function vs(ss) {
              throw Ds.error("Unclosed " + ss, Vs)
            }
            return {
              back: function(ss) {
                ps.push(ss)
              },
              endOfFile: function() {
                return 0 === ps.length && Vs >= Ws
              },
              nextToken: function(Ds) {
                if (ps.length) return ps.pop();
                if (Vs >= Ws) return;
                let Ss = !!Ds && Ds.ignoreUnclosed;
                switch (ys = ts.charCodeAt(Vs), ys) {
                  case ns:
                  case cs:
                  case Ks:
                  case bs:
                  case Es:
                    Fs = Vs;
                    do {
                      Fs += 1, ys = ts.charCodeAt(Fs)
                    } while (ys === cs || ys === ns || ys === Ks || ys === bs || ys === Es);
                    hs = ["space", ts.slice(Vs, Fs)], Vs = Fs - 1;
                    break;
                  case os:
                  case Zs:
                  case xs:
                  case qs:
                  case Ms:
                  case ks:
                  case Ps: {
                    let ss = String.fromCharCode(ys);
                    hs = [ss, ss, Vs];
                    break
                  }
                  case Us:
                    if (Hs = Ls.length ? Ls.pop()[1] : "", Ts = ts.charCodeAt(Vs + 1), "url" === Hs && Ts !== ss && Ts !== ws && Ts !== cs && Ts !== ns && Ts !== Ks && Ts !== Es && Ts !== bs) {
                      Fs = Vs;
                      do {
                        if (es = !1, Fs = ts.indexOf(")", Fs + 1), -1 === Fs) {
                          if (Rs || Ss) {
                            Fs = Vs;
                            break
                          }
                          vs("bracket")
                        }
                        for (Bs = Fs; ts.charCodeAt(Bs - 1) === Gs;) Bs -= 1, es = !es
                      } while (es);
                      hs = ["brackets", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs
                    } else Fs = ts.indexOf(")", Vs + 1), Os = ts.slice(Vs, Fs + 1), -1 === Fs || gs.test(Os) ? hs = ["(", "(", Vs] : (hs = ["brackets", Os, Vs, Fs], Vs = Fs);
                    break;
                  case ss:
                  case ws:
                    zs = ys === ss ? "'" : '"', Fs = Vs;
                    do {
                      if (es = !1, Fs = ts.indexOf(zs, Fs + 1), -1 === Fs) {
                        if (Rs || Ss) {
                          Fs = Vs + 1;
                          break
                        }
                        vs("string")
                      }
                      for (Bs = Fs; ts.charCodeAt(Bs - 1) === Gs;) Bs -= 1, es = !es
                    } while (es);
                    hs = ["string", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs;
                    break;
                  case ls:
                    Cs.lastIndex = Vs + 1, Cs.test(ts), Fs = 0 === Cs.lastIndex ? ts.length - 1 : Cs.lastIndex - 2, hs = ["at-word", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs;
                    break;
                  case Gs:
                    for (Fs = Vs, Is = !0; ts.charCodeAt(Fs + 1) === Gs;) Fs += 1, Is = !Is;
                    if (ys = ts.charCodeAt(Fs + 1), Is && ys !== us && ys !== cs && ys !== ns && ys !== Ks && ys !== bs && ys !== Es && (Fs += 1, rs.test(ts.charAt(Fs)))) {
                      for (; rs.test(ts.charAt(Fs + 1));) Fs += 1;
                      ts.charCodeAt(Fs + 1) === cs && (Fs += 1)
                    }
                    hs = ["word", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs;
                    break;
                  default:
                    ys === us && ts.charCodeAt(Vs + 1) === Qs ? (Fs = ts.indexOf("*/", Vs + 2) + 1, 0 === Fs && (Rs || Ss ? Fs = ts.length : vs("comment")), hs = ["comment", ts.slice(Vs, Fs + 1), Vs, Fs], Vs = Fs) : (ms.lastIndex = Vs + 1, ms.test(ts), Fs = 0 === ms.lastIndex ? ts.length - 1 : ms.lastIndex - 2, hs = ["word", ts.slice(Vs, Fs + 1), Vs, Fs], Ls.push(hs), Vs = Fs)
                }
                return Vs++, hs
              },
              position: function() {
                return Vs
              }
            }
          }, iu
        }(),
        Gs = hn(),
        us = Ln(),
        ns = pn(),
        cs = Yn();
      const Es = {
        empty: !0,
        space: !0
      };
      return jn = class {
        constructor(ss) {
          this.input = ss, this.root = new ns, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let ws, Gs, ns, cs = new us;
          cs.name = ss[1].slice(1), "" === cs.name && this.unnamedAtrule(cs, ss), this.init(cs, ss[2]);
          let Es = !1,
            Ks = !1,
            bs = [],
            os = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ws = (ss = this.tokenizer.nextToken())[0], "(" === ws || "[" === ws ? os.push("(" === ws ? ")" : "]") : "{" === ws && os.length > 0 ? os.push("}") : ws === os[os.length - 1] && os.pop(), 0 === os.length) {
              if (";" === ws) {
                cs.source.end = this.zC(ss[2]), cs.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ws) {
                Ks = !0;
                break
              }
              if ("}" === ws) {
                if (bs.length > 0) {
                  for (ns = bs.length - 1, Gs = bs[ns]; Gs && "space" === Gs[0];) Gs = bs[--ns];
                  Gs && (cs.source.end = this.zC(Gs[3] || Gs[2]), cs.source.end.offset++)
                }
                this.end(ss);
                break
              }
              bs.push(ss)
            } else bs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Es = !0;
              break
            }
          }
          cs.raws.between = this.spacesAndCommentsFromEnd(bs), bs.length ? (cs.raws.afterName = this.spacesAndCommentsFromStart(bs), this.raw(cs, "params", bs), Es && (ss = bs[bs.length - 1], cs.source.end = this.zC(ss[3] || ss[2]), cs.source.end.offset++, this.spaces = cs.raws.between, cs.raws.between = "")) : (cs.raws.afterName = "", cs.params = ""), Ks && (cs.nodes = [], this.current = cs)
        }
        checkMissedSemicolon(ss) {
          let ws = this.colon(ss);
          if (!1 === ws) return;
          let Gs, us = 0;
          for (let ns = ws - 1; ns >= 0 && (Gs = ss[ns], "space" === Gs[0] || (us += 1, 2 !== us)); ns--);
          throw this.input.error("Missed semicolon", "word" === Gs[0] ? Gs[3] + 1 : Gs[2])
        }
        colon(ss) {
          let ws, Gs, us, ns = 0;
          for (let [cs, Es] of ss.entries()) {
            if (ws = Es, Gs = ws[0], "(" === Gs && (ns += 1), ")" === Gs && (ns -= 1), 0 === ns && ":" === Gs) {
              if (us) {
                if ("word" === us[0] && "progid" === us[1]) continue;
                return cs
              }
              this.doubleColon(ws)
            }
            us = ws
          }
          return !1
        }
        comment(ss) {
          let ws = new Gs;
          this.init(ws, ss[2]), ws.source.end = this.zC(ss[3] || ss[2]), ws.source.end.offset++;
          let us = ss[1].slice(2, -2);
          if (/^\s*$/.test(us)) ws.text = "", ws.raws.left = us, ws.raws.right = "";
          else {
            let ss = us.match(/^(\s*)([^]*\S)(\s*)$/);
            ws.text = ss[2], ws.raws.left = ss[1], ws.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ws(this.input)
        }
        decl(ws, Gs) {
          let us = new ss;
          this.init(us, ws[0][2]);
          let ns, cs = ws[ws.length - 1];
          for (";" === cs[0] && (this.semicolon = !0, ws.pop()), us.source.end = this.zC(cs[3] || cs[2] || function(ss) {
              for (let ws = ss.length - 1; ws >= 0; ws--) {
                let Gs = ss[ws],
                  us = Gs[3] || Gs[2];
                if (us) return us
              }
            }(ws)), us.source.end.offset++;
            "word" !== ws[0][0];) 1 === ws.length && this.unknownWord(ws), us.raws.before += ws.shift()[1];
          for (us.source.start = this.zC(ws[0][2]), us.prop = ""; ws.length;) {
            let ss = ws[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            us.prop += ws.shift()[1]
          }
          for (us.raws.between = ""; ws.length;) {
            if (ns = ws.shift(), ":" === ns[0]) {
              us.raws.between += ns[1];
              break
            }
            "word" === ns[0] && /\w/.test(ns[1]) && this.unknownWord([ns]), us.raws.between += ns[1]
          }
          "_" !== us.prop[0] && "*" !== us.prop[0] || (us.raws.before += us.prop[0], us.prop = us.prop.slice(1));
          let Es, Ks = [];
          for (; ws.length && (Es = ws[0][0], "space" === Es || "comment" === Es);) Ks.push(ws.shift());
          this.precheckMissedSemicolon(ws);
          for (let ss = ws.length - 1; ss >= 0; ss--) {
            if (ns = ws[ss], "!important" === ns[1].toLowerCase()) {
              us.important = !0;
              let Gs = this.stringFrom(ws, ss);
              Gs = this.spacesFromEnd(ws) + Gs, " !important" !== Gs && (us.raws.important = Gs);
              break
            }
            if ("important" === ns[1].toLowerCase()) {
              let Gs = ws.slice(0),
                ns = "";
              for (let ws = ss; ws > 0; ws--) {
                let ss = Gs[ws][0];
                if (0 === ns.trim().indexOf("!") && "space" !== ss) break;
                ns = Gs.pop()[1] + ns
              }
              0 === ns.trim().indexOf("!") && (us.important = !0, us.raws.important = ns, ws = Gs)
            }
            if ("space" !== ns[0] && "comment" !== ns[0]) break
          }
          ws.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (us.raws.between += Ks.map((ss => ss[1])).join(""), Ks = []), this.raw(us, "value", Ks.concat(ws), Gs), us.value.includes(":") && !Gs && this.checkMissedSemicolon(ws)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let ws = new cs;
          this.init(ws, ss[2]), ws.selector = "", ws.raws.between = "", this.current = ws
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zC(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zC(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zC(ss) {
          let ws = this.input.fromOffset(ss);
          return {
            column: ws.col,
            line: ws.line,
            offset: ss
          }
        }
        init(ss, ws) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.zC(ws)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let ws = !1,
            Gs = null,
            us = !1,
            ns = null,
            cs = [],
            Es = ss[1].startsWith("--"),
            Ks = [],
            bs = ss;
          for (; bs;) {
            if (Gs = bs[0], Ks.push(bs), "(" === Gs || "[" === Gs) ns || (ns = bs), cs.push("(" === Gs ? ")" : "]");
            else if (Es && us && "{" === Gs) ns || (ns = bs), cs.push("}");
            else if (0 === cs.length) {
              if (";" === Gs) {
                if (us) return void this.decl(Ks, Es);
                break
              }
              if ("{" === Gs) return void this.rule(Ks);
              if ("}" === Gs) {
                this.tokenizer.back(Ks.pop()), ws = !0;
                break
              }
              ":" === Gs && (us = !0)
            } else Gs === cs[cs.length - 1] && (cs.pop(), 0 === cs.length && (ns = null));
            bs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ws = !0), cs.length > 0 && this.unclosedBracket(ns), ws && us) {
            if (!Es)
              for (; Ks.length && (bs = Ks[Ks.length - 1][0], "space" === bs || "comment" === bs);) this.tokenizer.back(Ks.pop());
            this.decl(Ks, Es)
          } else this.unknownWord(Ks)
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
        raw(ss, ws, Gs, us) {
          let ns, cs, Ks, bs, os = Gs.length,
            Zs = "",
            Us = !0;
          for (let Ps = 0; Ps < os; Ps += 1) ns = Gs[Ps], cs = ns[0], "space" !== cs || Ps !== os - 1 || us ? "comment" === cs ? (bs = Gs[Ps - 1] ? Gs[Ps - 1][0] : "empty", Ks = Gs[Ps + 1] ? Gs[Ps + 1][0] : "empty", Es[bs] || Es[Ks] || "," === Zs.slice(-1) ? Us = !1 : Zs += ns[1]) : Zs += ns[1] : Us = !1;
          if (!Us) {
            let us = Gs.reduce(((ss, ws) => ss + ws[1]), "");
            ss.raws[ws] = {
              raw: us,
              value: Zs
            }
          }
          ss[ws] = Zs
        }
        rule(ss) {
          ss.pop();
          let ws = new cs;
          this.init(ws, ss[0][2]), ws.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(ws, "selector", ss), this.current = ws
        }
        spacesAndCommentsFromEnd(ss) {
          let ws, Gs = "";
          for (; ss.length && (ws = ss[ss.length - 1][0], "space" === ws || "comment" === ws);) Gs = ss.pop()[1] + Gs;
          return Gs
        }
        spacesAndCommentsFromStart(ss) {
          let ws, Gs = "";
          for (; ss.length && (ws = ss[0][0], "space" === ws || "comment" === ws);) Gs += ss.shift()[1];
          return Gs
        }
        spacesFromEnd(ss) {
          let ws, Gs = "";
          for (; ss.length && (ws = ss[ss.length - 1][0], "space" === ws);) Gs = ss.pop()[1] + Gs;
          return Gs
        }
        stringFrom(ss, ws) {
          let Gs = "";
          for (let us = ws; us < ss.length; us++) Gs += ss[us][1];
          return ss.splice(ws, ss.length - ws), Gs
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
        unnamedAtrule(ss, ws) {
          throw this.input.error("At-rule without name", {
            offset: ws[2]
          }, {
            offset: ws[2] + ws[1].length
          })
        }
      }
    }

    function fn() {
      if (Un) return Zn;
      Un = 1;
      let ss = Sn(),
        ws = an(),
        Gs = Hn();

      function us(ss, us) {
        let ns = new Gs(ss, us),
          cs = new ws(ns);
        try {
          cs.parse()
        } catch (Es) {
          throw Es
        }
        return cs.root
      }
      return Zn = us, us.default = us, ss.registerParse(us), Zn
    }

    function Nn() {
      if (xn) return Pn;
      xn = 1;
      let {
        isClean: ss,
        my: ws
      } = yn(), Gs = Tn(), us = zn(), ns = Sn(), cs = tn(), Es = (Rn(), Vn()), Ks = fn(), bs = pn();
      const os = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Zs = {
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
        Us = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ps(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function xs(ss) {
        let ws = !1,
          Gs = os[ss.type];
        return "decl" === ss.type ? ws = ss.prop.toLowerCase() : "atrule" === ss.type && (ws = ss.name.toLowerCase()), ws && ss.append ? [Gs, Gs + "-" + ws, 0, Gs + "Exit", Gs + "Exit-" + ws] : ws ? [Gs, Gs + "-" + ws, Gs + "Exit", Gs + "Exit-" + ws] : ss.append ? [Gs, 0, Gs + "Exit"] : [Gs, Gs + "Exit"]
      }

      function qs(ss) {
        let ws;
        return ws = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : xs(ss), {
          eventIndex: 0,
          events: ws,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function ks(ws) {
        return ws[ss] = !1, ws.nodes && ws.nodes.forEach((ss => ks(ss))), ws
      }
      let Qs = {};
      class Ms {
        constructor(ss, Gs, us) {
          let cs;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Gs || null === Gs || "root" !== Gs.type && "document" !== Gs.type)
            if (Gs instanceof Ms || Gs instanceof Es) cs = ks(Gs.root), Gs.map && ("undefined" === typeof us.map && (us.map = {}), us.map.inline || (us.map.inline = !1), us.map.prev = Gs.map);
            else {
              let ss = Ks;
              us.syntax && (ss = us.syntax.parse), us.parser && (ss = us.parser), ss.parse && (ss = ss.parse);
              try {
                cs = ss(Gs, us)
              } catch (bs) {
                this.processed = !0, this.error = bs
              }
              cs && !cs[ws] && ns.rebuild(cs)
            }
          else cs = ks(Gs);
          this.result = new Es(ss, cs, us), this.helpers = {
            ...Qs,
            postcss: Qs,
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
        handleError(ss, ws) {
          let Gs = this.result.lastPlugin;
          try {
            ws && ws.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? Gs.postcssVersion : (ss.plugin = Gs.postcssPlugin, ss.setMessage())
          } catch (us) {
            console && console.error && console.error(us)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, ws, Gs) => {
            this.listeners[ws] || (this.listeners[ws] = []), this.listeners[ws].push([ss, Gs])
          };
          for (let ws of this.plugins)
            if ("object" === typeof ws)
              for (let Gs in ws) {
                if (!Zs[Gs] && /^[A-Z]/.test(Gs)) throw new Error(`Unknown event ${Gs} in ${ws.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Us[Gs])
                  if ("object" === typeof ws[Gs])
                    for (let us in ws[Gs]) ss(ws, "*" === us ? Gs : Gs + "-" + us.toLowerCase(), ws[Gs][us]);
                  else "function" === typeof ws[Gs] && ss(ws, Gs, ws[Gs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let Gs = this.plugins[ss],
              us = this.runOnRoot(Gs);
            if (Ps(us)) try {
              await us
            } catch (ws) {
              throw this.handleError(ws)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ws = this.result.root;
            for (; !ws[ss];) {
              ws[ss] = !0;
              let us = [qs(ws)];
              for (; us.length > 0;) {
                let ss = this.visitTick(us);
                if (Ps(ss)) try {
                  await ss
                } catch (Gs) {
                  let ss = us[us.length - 1].node;
                  throw this.handleError(Gs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, us] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === ws.type) {
                    let ss = ws.nodes.map((ss => us(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await us(ws, this.helpers)
                } catch (Gs) {
                  throw this.handleError(Gs)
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
                let ws = this.result.root.nodes.map((ws => ss.Once(ws, this.helpers)));
                return Ps(ws[0]) ? Promise.all(ws) : ws
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (ws) {
            throw this.handleError(ws)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            ws = us;
          ss.syntax && (ws = ss.syntax.stringify), ss.stringifier && (ws = ss.stringifier), ws.stringify && (ws = ws.stringify);
          let ns = new Gs(ws, this.result.root, this.result.opts).generate();
          return this.result.css = ns[0], this.result.map = ns[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (Ps(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ws = this.result.root;
            for (; !ws[ss];) ws[ss] = !0, this.walkSync(ws);
            if (this.listeners.OnceExit)
              if ("document" === ws.type)
                for (let ss of ws.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, ws)
          }
          return this.result
        }
        then(ss, ws) {
          return this.async().then(ss, ws)
        }
        toString() {
          return this.css
        }
        visitSync(ss, ws) {
          for (let [us, ns] of ss) {
            let ss;
            this.result.lastPlugin = us;
            try {
              ss = ns(ws, this.helpers)
            } catch (Gs) {
              throw this.handleError(Gs, ws.proxyOf)
            }
            if ("root" !== ws.type && "document" !== ws.type && !ws.parent) return !0;
            if (Ps(ss)) throw this.getAsyncError()
          }
        }
        visitTick(ws) {
          let Gs = ws[ws.length - 1],
            {
              node: us,
              visitors: ns
            } = Gs;
          if ("root" !== us.type && "document" !== us.type && !us.parent) return void ws.pop();
          if (ns.length > 0 && Gs.visitorIndex < ns.length) {
            let [ss, ws] = ns[Gs.visitorIndex];
            Gs.visitorIndex += 1, Gs.visitorIndex === ns.length && (Gs.visitors = [], Gs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return ws(us.toProxy(), this.helpers)
            } catch (Es) {
              throw this.handleError(Es, us)
            }
          }
          if (0 !== Gs.iterator) {
            let ns, cs = Gs.iterator;
            for (; ns = us.nodes[us.indexes[cs]];)
              if (us.indexes[cs] += 1, !ns[ss]) return ns[ss] = !0, void ws.push(qs(ns));
            Gs.iterator = 0, delete us.indexes[cs]
          }
          let cs = Gs.events;
          for (; Gs.eventIndex < cs.length;) {
            let ws = cs[Gs.eventIndex];
            if (Gs.eventIndex += 1, 0 === ws) return void(us.nodes && us.nodes.length && (us[ss] = !0, Gs.iterator = us.getIterator()));
            if (this.listeners[ws]) return void(Gs.visitors = this.listeners[ws])
          }
          ws.pop()
        }
        walkSync(ws) {
          ws[ss] = !0;
          let Gs = xs(ws);
          for (let us of Gs)
            if (0 === us) ws.nodes && ws.each((ws => {
              ws[ss] || this.walkSync(ws)
            }));
            else {
              let ss = this.listeners[us];
              if (ss && this.visitSync(ss, ws.toProxy())) return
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
        Qs = ss
      }, Pn = Ms, Ms.default = Ms, bs.registerLazyResult(Ms), cs.registerLazyResult(Ms), Pn
    }

    function Xn() {
      if (Mn) return Qn;
      Mn = 1;
      let ss = function() {
          if (kn) return qn;
          kn = 1;
          let ss = Tn(),
            ws = zn(),
            Gs = (Rn(), fn());
          const us = Vn();
          class ns {
            constructor(Gs, ns, cs) {
              let Es;
              ns = ns.toString(), this.stringified = !1, this._processor = Gs, this._css = ns, this._opts = cs, this._map = void 0;
              let Ks = ws;
              this.result = new us(this._processor, Es, this._opts), this.result.css = ns;
              let bs = this;
              Object.defineProperty(this.result, "root", {
                get: () => bs.root
              });
              let os = new ss(Ks, Es, this._opts, ns);
              if (os.isMap()) {
                let [ss, ws] = os.generate();
                ss && (this.result.css = ss), ws && (this.result.map = ws)
              } else os.clearAnnotation(), this.result.css = os.css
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
            then(ss, ws) {
              return this.async().then(ss, ws)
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
              let ss, ws = Gs;
              try {
                ss = ws(this._css, this._opts)
              } catch (us) {
                this.error = us
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return qn = ns, ns.default = ns, qn
        }(),
        ws = Nn(),
        Gs = tn(),
        us = pn();
      class ns {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let ws = [];
          for (let Gs of ss)
            if (!0 === Gs.postcss ? Gs = Gs() : Gs.postcss && (Gs = Gs.postcss), "object" === typeof Gs && Array.isArray(Gs.plugins)) ws = ws.concat(Gs.plugins);
            else if ("object" === typeof Gs && Gs.postcssPlugin) ws.push(Gs);
          else if ("function" === typeof Gs) ws.push(Gs);
          else {
            if ("object" !== typeof Gs || !Gs.parse && !Gs.stringify) throw new Error(Gs + " is not a PostCSS plugin")
          }
          return ws
        }
        process(Gs) {
          let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || us.parser || us.stringifier || us.syntax ? new ws(this, Gs, us) : new ss(this, Gs, us)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return Qn = ns, ns.default = ns, us.registerProcessor(ns), Gs.registerProcessor(ns), Qn
    }
    const An = Uu(function() {
      if (rn) return gn;
      rn = 1;
      let ss = Cu(),
        ws = In(),
        Gs = Nn(),
        us = Sn(),
        ns = Xn(),
        cs = zn(),
        Es = function() {
          if (mn) return Cn;
          mn = 1;
          let ss = In(),
            ws = Bn(),
            Gs = hn(),
            us = Ln(),
            ns = Hn(),
            cs = pn(),
            Es = Yn();

          function Ks(bs, os) {
            if (Array.isArray(bs)) return bs.map((ss => Ks(ss)));
            let {
              inputs: Zs,
              ...Us
            } = bs;
            if (Zs) {
              os = [];
              for (let ss of Zs) {
                let Gs = {
                  ...ss,
                  __proto__: ns.prototype
                };
                Gs.map && (Gs.map = {
                  ...Gs.map,
                  __proto__: ws.prototype
                }), os.push(Gs)
              }
            }
            if (Us.nodes && (Us.nodes = bs.nodes.map((ss => Ks(ss, os)))), Us.source) {
              let {
                inputId: ss,
                ...ws
              } = Us.source;
              Us.source = ws, null != ss && (Us.source.input = os[ss])
            }
            if ("root" === Us.type) return new cs(Us);
            if ("decl" === Us.type) return new ss(Us);
            if ("rule" === Us.type) return new Es(Us);
            if ("comment" === Us.type) return new Gs(Us);
            if ("atrule" === Us.type) return new us(Us);
            throw new Error("Unknown node type: " + bs.type)
          }
          return Cn = Ks, Ks.default = Ks, Cn
        }(),
        Ks = tn(),
        bs = Wn(),
        os = hn(),
        Zs = Ln(),
        Us = Vn(),
        Ps = Hn(),
        xs = fn(),
        qs = vn(),
        ks = Yn(),
        Qs = pn(),
        Ms = On();

      function ls() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return 1 === ws.length && Array.isArray(ws[0]) && (ws = ws[0]), new ns(ws)
      }
      return ls.plugin = function(ss, ws) {
        let Gs, us = !1;

        function cs() {
          console && console.warn && !us && (us = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Gs = ws(...arguments);
          return Gs.postcssPlugin = ss, Gs.postcssVersion = (new ns).version, Gs
        }
        return Object.defineProperty(cs, "postcss", {
          get: () => (Gs || (Gs = cs()), Gs)
        }), cs.process = function(ss, ws, Gs) {
          return ls([cs(Gs)]).process(ss, ws)
        }, cs
      }, ls.stringify = cs, ls.parse = xs, ls.fromJSON = Es, ls.list = qs, ls.comment = ss => new os(ss), ls.atRule = ss => new Zs(ss), ls.decl = ss => new ws(ss), ls.rule = ss => new ks(ss), ls.root = ss => new Qs(ss), ls.document = ss => new Ks(ss), ls.CssSyntaxError = ss, ls.Declaration = ws, ls.q_ = us, ls.Processor = ns, ls.Document = Ks, ls.Comment = os, ls.Warning = bs, ls.AtRule = Zs, ls.Result = Us, ls.Input = Ps, ls.Rule = ks, ls.Root = Qs, ls.Node = Ms, Gs.registerPostcss(ls), gn = ls, ls.default = ls, gn
    }());
    An.stringify, An.fromJSON, An.plugin, An.parse, An.list, An.document, An.comment, An.atRule, An.rule, An.decl, An.root, An.CssSyntaxError, An.Declaration, An.q_, An.Processor, An.Document, An.Comment, An.Warning, An.AtRule, An.Result, An.Input, An.Rule, An.Root, An.Node;
    var dn = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(dn || {});

    function sc(ss) {
      const ws = [];
      for (const Gs in ss) {
        const us = ss[Gs];
        if ("string" !== typeof us) continue;
        const ns = cc(Gs);
        ws.push(`${ns}: ${us};`)
      }
      return ws.join(" ")
    }
    const wc = /-([a-z])/g,
      Gc = /^--[a-zA-Z0-9-]+$/,
      uc = ss => Gc.test(ss) ? ss : ss.replace(wc, ((ss, ws) => ws ? ws.toUpperCase() : "")),
      nc = /\B([A-Z])/g,
      cc = ss => ss.replace(nc, "-$1").toLowerCase();
    class Ec {
      constructor() {
        ju(this, "parentElement", null), ju(this, "parentNode", null), ju(this, "ownerDocument"), ju(this, "firstChild", null), ju(this, "lastChild", null), ju(this, "previousSibling", null), ju(this, "nextSibling", null), ju(this, "ELEMENT_NODE", 1), ju(this, "TEXT_NODE", 3), ju(this, "nodeType"), ju(this, "nodeName"), ju(this, "RRNodeType")
      }
      get childNodes() {
        const ss = [];
        let ws = this.firstChild;
        for (; ws;) ss.push(ws), ws = ws.nextSibling;
        return ss
      }
      contains(ss) {
        if (!(ss instanceof Ec)) return !1;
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
      insertBefore(ss, ws) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ss) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Jc extends Ec {
      constructor() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        super(ws), ju(this, "nodeType", 9), ju(this, "nodeName", "#document"), ju(this, "compatMode", "CSS1Compat"), ju(this, "RRNodeType", dn.Document), ju(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ss => ss.RRNodeType === dn.Element && "HTML" === ss.tagName)) || null
      }
      get body() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === dn.Element && "BODY" === ss.tagName))) || null
      }
      get head() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === dn.Element && "HEAD" === ss.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ss) {
        const ws = ss.RRNodeType;
        if ((ws === dn.Element || ws === dn.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === ws))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ws===dn.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Gs = qc(this, ss);
        return Gs.parentElement = null, Gs
      }
      insertBefore(ss, ws) {
        const Gs = ss.RRNodeType;
        if ((Gs === dn.Element || Gs === dn.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === Gs))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Gs===dn.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const us = kc(this, ss, ws);
        return us.parentElement = null, us
      }
      removeChild(ss) {
        return Qc(this, ss)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ss) {
        let ws;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ss ? ws = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ss && (ws = "-//W3C//DTD HTML 4.0 Transitional//EN"), ws) {
          const ss = this.createDocumentType("html", ws, "");
          this.open(), this.appendChild(ss)
        }
      }
      createDocument(ss, ws, Gs) {
        return new Jc
      }
      createDocumentType(ss, ws, Gs) {
        const us = new Kc(ss, ws, Gs);
        return us.ownerDocument = this, us
      }
      createElement(ss) {
        const ws = new jc(ss);
        return ws.ownerDocument = this, ws
      }
      createElementNS(ss, ws) {
        return this.createElement(ws)
      }
      createTextNode(ss) {
        const ws = new Zc(ss);
        return ws.ownerDocument = this, ws
      }
      createComment(ss) {
        const ws = new Uc(ss);
        return ws.ownerDocument = this, ws
      }
      createCDATASection(ss) {
        const ws = new Pc(ss);
        return ws.ownerDocument = this, ws
      }
      toString() {
        return "RRDocument"
      }
    }
    class Kc extends Ec {
      constructor(ss, ws, Gs) {
        super(), ju(this, "nodeType", 10), ju(this, "RRNodeType", dn.DocumentType), ju(this, "name"), ju(this, "publicId"), ju(this, "systemId"), ju(this, "textContent", null), this.name = ss, this.publicId = ws, this.systemId = Gs, this.nodeName = ss
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class jc extends Ec {
      constructor(ss) {
        super(), ju(this, "nodeType", 1), ju(this, "RRNodeType", dn.Element), ju(this, "tagName"), ju(this, "attributes", {}), ju(this, "shadowRoot", null), ju(this, "scrollLeft"), ju(this, "scrollTop"), this.tagName = ss.toUpperCase(), this.nodeName = ss.toUpperCase()
      }
      get textContent() {
        let ss = "";
        return this.childNodes.forEach((ws => ss += ws.textContent)), ss
      }
      set textContent(ss) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ss))
      }
      get classList() {
        return new xc(this.attributes.class, (ss => {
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
            const ws = {},
              Gs = /:(.+)/;
            return ss.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ss) {
              if (ss) {
                const us = ss.split(Gs);
                us.length > 1 && (ws[uc(us[0].trim())] = us[1].trim())
              }
            })), ws
          }(this.attributes.style) : {},
          ws = /\B([A-Z])/g;
        return ss.setProperty = (Gs, us, ns) => {
          if (ws.test(Gs)) return;
          const cs = uc(Gs);
          us ? ss[cs] = us : delete ss[cs], "important" === ns && (ss[cs] += " !important"), this.attributes.style = sc(ss)
        }, ss.removeProperty = Gs => {
          if (ws.test(Gs)) return "";
          const us = uc(Gs),
            ns = ss[us] || "";
          return delete ss[us], this.attributes.style = sc(ss), ns
        }, ss
      }
      getAttribute(ss) {
        return void 0 === this.attributes[ss] ? null : this.attributes[ss]
      }
      setAttribute(ss, ws) {
        this.attributes[ss] = ws
      }
      setAttributeNS(ss, ws, Gs) {
        this.setAttribute(ws, Gs)
      }
      removeAttribute(ss) {
        delete this.attributes[ss]
      }
      appendChild(ss) {
        return qc(this, ss)
      }
      insertBefore(ss, ws) {
        return kc(this, ss, ws)
      }
      removeChild(ss) {
        return Qc(this, ss)
      }
      attachShadow(ss) {
        const ws = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = ws, ws
      }
      dispatchEvent(ss) {
        return !0
      }
      toString() {
        let ss = "";
        for (const ws in this.attributes) ss += `${ws}="${this.attributes[ws]}" `;
        return `${this.tagName} ${ss}`
      }
    }
    class bc extends jc {
      constructor() {
        super(...arguments), ju(this, "currentTime"), ju(this, "volume"), ju(this, "paused"), ju(this, "muted"), ju(this, "playbackRate"), ju(this, "loop")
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
    class oc extends jc {
      constructor() {
        super(...arguments), ju(this, "tagName", "DIALOG"), ju(this, "nodeName", "DIALOG")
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
    class Zc extends Ec {
      constructor(ss) {
        super(), ju(this, "nodeType", 3), ju(this, "nodeName", "#text"), ju(this, "RRNodeType", dn.Text), ju(this, "data"), this.data = ss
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
    class Uc extends Ec {
      constructor(ss) {
        super(), ju(this, "nodeType", 8), ju(this, "nodeName", "#comment"), ju(this, "RRNodeType", dn.Comment), ju(this, "data"), this.data = ss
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
    class Pc extends Ec {
      constructor(ss) {
        super(), ju(this, "nodeName", "#cdata-section"), ju(this, "nodeType", 4), ju(this, "RRNodeType", dn.CDATA), ju(this, "data"), this.data = ss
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
    class xc {
      constructor(ss, ws) {
        var Gs = this;
        if (ju(this, "onChange"), ju(this, "classes", []), ju(this, "add", (function() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            for (const ns of ws) {
              const ss = String(ns);
              Gs.classes.indexOf(ss) >= 0 || Gs.classes.push(ss)
            }
            Gs.onChange && Gs.onChange(Gs.classes.join(" "))
          })), ju(this, "remove", (function() {
            for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
            Gs.classes = Gs.classes.filter((ss => -1 === ws.indexOf(ss))), Gs.onChange && Gs.onChange(Gs.classes.join(" "))
          })), ss) {
          const ws = ss.trim().split(/\s+/);
          this.classes.push(...ws)
        }
        this.onChange = ws
      }
    }

    function qc(ss, ws) {
      return ws.parentNode && ws.parentNode.removeChild(ws), ss.lastChild ? (ss.lastChild.nextSibling = ws, ws.previousSibling = ss.lastChild) : (ss.firstChild = ws, ws.previousSibling = null), ss.lastChild = ws, ws.nextSibling = null, ws.parentNode = ss, ws.parentElement = ss, ws.ownerDocument = ss.ownerDocument, ws
    }

    function kc(ss, ws, Gs) {
      if (!Gs) return qc(ss, ws);
      if (Gs.parentNode !== ss) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return ws === Gs || (ws.parentNode && ws.parentNode.removeChild(ws), ws.previousSibling = Gs.previousSibling, Gs.previousSibling = ws, ws.nextSibling = Gs, ws.previousSibling ? ws.previousSibling.nextSibling = ws : ss.firstChild = ws, ws.parentElement = ss, ws.parentNode = ss, ws.ownerDocument = ss.ownerDocument), ws
    }

    function Qc(ss, ws) {
      if (ws.parentNode !== ss) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return ws.previousSibling ? ws.previousSibling.nextSibling = ws.nextSibling : ss.firstChild = ws.nextSibling, ws.nextSibling ? ws.nextSibling.previousSibling = ws.previousSibling : ss.lastChild = ws.previousSibling, ws.previousSibling = null, ws.nextSibling = null, ws.parentElement = null, ws.parentNode = null, ws
    }
    var Mc = (ss => (ss[ss.PLACEHOLDER = 0] = "PLACEHOLDER", ss[ss.ELEMENT_NODE = 1] = "ELEMENT_NODE", ss[ss.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ss[ss.TEXT_NODE = 3] = "TEXT_NODE", ss[ss.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ss[ss.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ss[ss.ENTITY_NODE = 6] = "ENTITY_NODE", ss[ss.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ss[ss.COMMENT_NODE = 8] = "COMMENT_NODE", ss[ss.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ss[ss.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ss[ss.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ss))(Mc || {});
    const lc = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Cc = {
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
    let mc = null;

    function gc(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws.mirror || ws.ownerDocument.mirror;
      ss = function(ss, ws, Gs, us) {
          var ns;
          Gs.afterAppend && !mc && (mc = new WeakSet, setTimeout((() => {
            mc = null
          }), 0));
          if (!yc(ss, ws)) {
            const cs = Dc(ws, Gs.mirror, us);
            null == (ns = ss.parentNode) || ns.replaceChild(cs, ss), ss = cs
          }
          switch (ws.RRNodeType) {
            case dn.Document:
              if (!Fc(ss, ws, Gs.mirror, us)) {
                const ns = us.getMeta(ws);
                ns && (Gs.mirror.removeNodeFromMap(ss), ss.close(), ss.open(), Gs.mirror.add(ss, ns), null == mc || mc.add(ss))
              }
              break;
            case dn.Element: {
              const ns = ss,
                cs = ws;
              switch (cs.tagName) {
                case "IFRAME": {
                  const ns = ss.contentDocument;
                  if (!ns) break;
                  gc(ns, ws.contentDocument, Gs, us);
                  break
                }
              }
              cs.shadowRoot && (ns.shadowRoot || ns.attachShadow({
                  mode: "open"
                }), rc(ns.shadowRoot, cs.shadowRoot, Gs, us)),
                function(ss, ws, Gs) {
                  const us = ss.attributes,
                    ns = ws.attributes;
                  for (const Es in ns) {
                    const us = ns[Es],
                      Ks = Gs.getMeta(ws);
                    if ((null == Ks ? void 0 : Ks.isSVG) && lc[Es]) ss.setAttributeNS(lc[Es], Es, us);
                    else if ("CANVAS" === ws.tagName && "rr_dataURL" === Es) {
                      const ws = document.createElement("img");
                      ws.src = us, ws.onload = () => {
                        const Gs = ss.getContext("2d");
                        Gs && Gs.drawImage(ws, 0, 0, ws.width, ws.height)
                      }
                    } else {
                      if ("IFRAME" === ws.tagName && "srcdoc" === Es) continue;
                      try {
                        ss.setAttribute(Es, us)
                      } catch (cs) {
                        console.warn(cs)
                      }
                    }
                  }
                  for (const {
                      name: Es
                    }
                    of Array.from(us)) Es in ns || ss.removeAttribute(Es);
                  ws.scrollLeft && (ss.scrollLeft = ws.scrollLeft), ws.scrollTop && (ss.scrollTop = ws.scrollTop)
                }(ns, cs, us);
              break
            }
          }
          return ss
        }(ss, ws, Gs, us), rc(ss, ws, Gs, us),
        function(ss, ws, Gs) {
          var us;
          switch (ws.RRNodeType) {
            case dn.Document: {
              const ss = ws.scrollData;
              ss && Gs.applyScroll(ss, !0);
              break
            }
            case dn.Element: {
              const us = ss,
                cs = ws;
              switch (cs.scrollData && Gs.applyScroll(cs.scrollData, !0), cs.inputData && Gs.applyInput(cs.inputData), cs.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const ws = ss,
                    Gs = cs;
                  void 0 !== Gs.paused && (Gs.paused ? ws.pause() : ws.play()), void 0 !== Gs.muted && (ws.muted = Gs.muted), void 0 !== Gs.volume && (ws.volume = Gs.volume), void 0 !== Gs.currentTime && (ws.currentTime = Gs.currentTime), void 0 !== Gs.playbackRate && (ws.playbackRate = Gs.playbackRate), void 0 !== Gs.loop && (ws.loop = Gs.loop);
                  break
                }
                case "CANVAS": {
                  const ns = ws;
                  if (null !== ns.rr_dataURL) {
                    const ss = document.createElement("img");
                    ss.onload = () => {
                      const ws = us.getContext("2d");
                      ws && ws.drawImage(ss, 0, 0, ss.width, ss.height)
                    }, ss.src = ns.rr_dataURL
                  }
                  ns.canvasMutations.forEach((ws => Gs.applyCanvas(ws.event, ws.mutation, ss)));
                  break
                }
                case "STYLE": {
                  const ss = us.sheet;
                  ss && ws.rules.forEach((ws => Gs.applyStyleSheetMutation(ws, ss)));
                  break
                }
                case "DIALOG": {
                  const ss = us,
                    ws = cs,
                    Gs = ss.open,
                    Es = ss.matches("dialog:modal"),
                    Ks = ws.open,
                    bs = ws.isModal,
                    os = Es !== bs,
                    Zs = Gs !== Ks;
                  if ((os || Gs && Zs) && ss.close(), Ks && (Zs || os)) try {
                    bs ? ss.showModal() : ss.show()
                  } catch (ns) {
                    console.warn(ns)
                  }
                  break
                }
              }
              break
            }
            case dn.Text:
            case dn.Comment:
            case dn.CDATA:
              ss.textContent !== ws.data && (ss.textContent = ws.data)
          }(null == mc ? void 0 : mc.has(ss)) && (mc.delete(ss), null == (us = Gs.afterAppend) || us.call(Gs, ss, Gs.mirror.getId(ss)))
        }(ss, ws, Gs)
    }

    function rc(ss, ws, Gs, us) {
      const ns = Array.from(ss.childNodes),
        cs = ws.childNodes;
      if (0 === ns.length && 0 === cs.length) return;
      let Es, Ks, bs = 0,
        os = ns.length - 1,
        Zs = 0,
        Us = cs.length - 1,
        Ps = ns[bs],
        xs = ns[os],
        qs = cs[Zs],
        ks = cs[Us];
      for (; bs <= os && Zs <= Us;)
        if (void 0 === Ps) Ps = ns[++bs];
        else if (void 0 === xs) xs = ns[--os];
      else if (Fc(Ps, qs, Gs.mirror, us)) Ps = ns[++bs], qs = cs[++Zs];
      else if (Fc(xs, ks, Gs.mirror, us)) xs = ns[--os], ks = cs[--Us];
      else if (Fc(Ps, ks, Gs.mirror, us)) {
        try {
          ss.insertBefore(Ps, xs.nextSibling)
        } catch (ls) {
          console.warn(ls)
        }
        Ps = ns[++bs], ks = cs[--Us]
      } else if (Fc(xs, qs, Gs.mirror, us)) {
        try {
          ss.insertBefore(xs, Ps)
        } catch (ls) {
          console.warn(ls)
        }
        xs = ns[--os], qs = cs[++Zs]
      } else {
        if (!Es) {
          Es = {};
          for (let ss = bs; ss <= os; ss++) {
            const ws = ns[ss];
            ws && Gs.mirror.hasNode(ws) && (Es[Gs.mirror.getId(ws)] = ss)
          }
        }
        Ks = Es[us.getId(qs)];
        const ws = ns[Ks];
        if (void 0 !== Ks && ws && Fc(ws, qs, Gs.mirror, us)) {
          try {
            ss.insertBefore(ws, Ps)
          } catch (ls) {
            console.warn(ls)
          }
          ns[Ks] = void 0
        } else {
          const ws = Dc(qs, Gs.mirror, us);
          "#document" === ss.nodeName && Ps && (ws.nodeType === ws.DOCUMENT_TYPE_NODE && Ps.nodeType === Ps.DOCUMENT_TYPE_NODE || ws.nodeType === ws.ELEMENT_NODE && Ps.nodeType === Ps.ELEMENT_NODE) && (ss.removeChild(Ps), Gs.mirror.removeNodeFromMap(Ps), Ps = ns[++bs]);
          try {
            ss.insertBefore(ws, Ps || null)
          } catch (ls) {
            console.warn(ls)
          }
        }
        qs = cs[++Zs]
      }
      if (bs > os) {
        const ws = cs[Us + 1];
        let ns = null;
        for (ws && (ns = Gs.mirror.WEs(us.getId(ws))); Zs <= Us; ++Zs) {
          const ws = Dc(cs[Zs], Gs.mirror, us);
          try {
            ss.insertBefore(ws, ns)
          } catch (ls) {
            console.warn(ls)
          }
        }
      } else if (Zs > Us)
        for (; bs <= os; bs++) {
          const ws = ns[bs];
          if (ws && ws.parentNode === ss) try {
            ss.removeChild(ws), Gs.mirror.removeNodeFromMap(ws)
          } catch (ls) {
            console.warn(ls)
          }
        }
      let Qs = ss.firstChild,
        Ms = ws.firstChild;
      for (; null !== Qs && null !== Ms;) gc(Qs, Ms, Gs, us), Qs = Qs.nextSibling, Ms = Ms.nextSibling
    }

    function Dc(ss, ws, Gs) {
      const us = Gs.getId(ss),
        ns = Gs.getMeta(ss);
      let cs = null;
      if (us > -1 && (cs = ws.WEs(us)), null !== cs && yc(cs, ss)) return cs;
      switch (ss.RRNodeType) {
        case dn.Document:
          cs = new Document;
          break;
        case dn.DocumentType:
          cs = document.implementation.createDocumentType(ss.name, ss.publicId, ss.systemId);
          break;
        case dn.Element: {
          let ws = ss.tagName.toLowerCase();
          ws = Cc[ws] || ws, cs = ns && "isSVG" in ns && (null == ns ? void 0 : ns.isSVG) ? document.createElementNS(lc.svg, ws) : document.createElement(ss.tagName);
          break
        }
        case dn.Text:
          cs = document.createTextNode(ss.data);
          break;
        case dn.Comment:
          cs = document.createComment(ss.data);
          break;
        case dn.CDATA:
          cs = document.createCDATASection(ss.data)
      }
      ns && ws.add(cs, {
        ...ns
      });
      try {
        null == mc || mc.add(cs)
      } catch (Es) {}
      return cs
    }

    function yc(ss, ws) {
      return ss.nodeType === ws.nodeType && (ss.nodeType !== ss.ELEMENT_NODE || ss.tagName.toUpperCase() === ws.tagName)
    }

    function Fc(ss, ws, Gs, us) {
      const ns = Gs.getId(ss),
        cs = us.getId(ws);
      return -1 !== ns && ns === cs && yc(ss, ws)
    }
    class zc extends Jc {
      constructor(ss) {
        super(), ju(this, "UNSERIALIZED_STARTING_ID", -2), ju(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), ju(this, "mirror", new Lc), ju(this, "scrollData", null), ss && (this.mirror = ss)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ss, ws, Gs) {
        return new zc
      }
      createDocumentType(ss, ws, Gs) {
        const us = new Oc(ss, ws, Gs);
        return us.ownerDocument = this, us
      }
      createElement(ss) {
        const ws = ss.toUpperCase();
        let Gs;
        switch (ws) {
          case "AUDIO":
          case "VIDEO":
            Gs = new ec(ws);
            break;
          case "IFRAME":
            Gs = new hc(ws, this.mirror);
            break;
          case "CANVAS":
            Gs = new Hc(ws);
            break;
          case "STYLE":
            Gs = new Tc(ws);
            break;
          case "DIALOG":
            Gs = new Bc(ws);
            break;
          default:
            Gs = new Ic(ws)
        }
        return Gs.ownerDocument = this, Gs
      }
      createComment(ss) {
        const ws = new tc(ss);
        return ws.ownerDocument = this, ws
      }
      createCDATASection(ss) {
        const ws = new Rc(ss);
        return ws.ownerDocument = this, ws
      }
      createTextNode(ss) {
        const ws = new Sc(ss);
        return ws.ownerDocument = this, ws
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Oc = Kc;
    class Ic extends jc {
      constructor() {
        super(...arguments), ju(this, "inputData", null), ju(this, "scrollData", null)
      }
    }
    class ec extends bc {}
    class Bc extends oc {}
    class Hc extends Ic {
      constructor() {
        super(...arguments), ju(this, "rr_dataURL", null), ju(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Tc extends Ic {
      constructor() {
        super(...arguments), ju(this, "rules", [])
      }
    }
    class hc extends Ic {
      constructor(ss, ws) {
        super(ss), ju(this, "contentDocument", new zc), this.contentDocument.mirror = ws
      }
    }
    const Sc = Zc,
      tc = Uc,
      Rc = Pc;

    function Wc(ss, ws, Gs, us) {
      let ns;
      switch (ss.nodeType) {
        case Mc.DOCUMENT_NODE:
          us && "IFRAME" === us.nodeName ? ns = us.contentDocument : (ns = ws, ns.compatMode = ss.compatMode);
          break;
        case Mc.DOCUMENT_TYPE_NODE: {
          const Gs = ss;
          ns = ws.createDocumentType(Gs.name, Gs.publicId, Gs.systemId);
          break
        }
        case Mc.ELEMENT_NODE: {
          const Gs = ss,
            us = (cs = Gs) instanceof HTMLFormElement ? "FORM" : cs.tagName.toUpperCase();
          ns = ws.createElement(us);
          const Es = ns;
          for (const {
              name: ss,
              value: ws
            }
            of Array.from(Gs.attributes)) Es.attributes[ss] = ws;
          Gs.scrollLeft && (Es.scrollLeft = Gs.scrollLeft), Gs.scrollTop && (Es.scrollTop = Gs.scrollTop);
          break
        }
        case Mc.TEXT_NODE:
          ns = ws.createTextNode(ss.textContent || "");
          break;
        case Mc.CDATA_SECTION_NODE:
          ns = ws.createCDATASection(ss.data);
          break;
        case Mc.COMMENT_NODE:
          ns = ws.createComment(ss.textContent || "");
          break;
        case Mc.DOCUMENT_FRAGMENT_NODE:
          ns = us.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var cs;
      let Es = Gs.getMeta(ss);
      return ws instanceof zc && (Es || (Es = pc(ns, ws.unserializedId), Gs.add(ss, Es)), ws.mirror.add(ns, {
        ...Es
      })), ns
    }

    function Vc(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Zu,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zc;
      return function ss(us, ns) {
        const cs = Wc(us, Gs, ws, ns);
        if (null !== cs)
          if ("IFRAME" !== (null == ns ? void 0 : ns.nodeName) && us.nodeType !== Mc.DOCUMENT_FRAGMENT_NODE && (null == ns || ns.appendChild(cs), cs.parentNode = ns, cs.parentElement = ns), "IFRAME" === us.nodeName) {
            const ws = us.contentDocument;
            ws && ss(ws, cs)
          } else us.nodeType !== Mc.DOCUMENT_NODE && us.nodeType !== Mc.ELEMENT_NODE && us.nodeType !== Mc.DOCUMENT_FRAGMENT_NODE || (us.nodeType === Mc.ELEMENT_NODE && us.shadowRoot && ss(us.shadowRoot, cs), us.childNodes.forEach((ws => ss(ws, cs))))
      }(ss, null), Gs
    }
    class Lc {
      constructor() {
        ju(this, "idNodeMap", new Map), ju(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var ws;
        if (!ss) return -1;
        return (null == (ws = this.getMeta(ss)) ? void 0 : ws.id) ?? -1
      }
      WEs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const ws = this.getId(ss);
        this.idNodeMap.delete(ws), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, ws) {
        const Gs = ws.id;
        this.idNodeMap.set(Gs, ss), this.nodeMetaMap.set(ss, ws)
      }
      replace(ss, ws) {
        const Gs = this.WEs(ss);
        if (Gs) {
          const ss = this.nodeMetaMap.get(Gs);
          ss && this.nodeMetaMap.set(ws, ss)
        }
        this.idNodeMap.set(ss, ws)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function pc(ss, ws) {
      switch (ss.RRNodeType) {
        case dn.Document:
          return {
            id: ws, type: ss.RRNodeType, childNodes: []
          };
        case dn.DocumentType: {
          const Gs = ss;
          return {
            id: ws,
            type: ss.RRNodeType,
            name: Gs.name,
            publicId: Gs.publicId,
            systemId: Gs.systemId
          }
        }
        case dn.Element:
          return {
            id: ws, type: ss.RRNodeType, tagName: ss.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case dn.Text:
        case dn.Comment:
          return {
            id: ws, type: ss.RRNodeType, textContent: ss.textContent || ""
          };
        case dn.CDATA:
          return {
            id: ws, type: ss.RRNodeType, textContent: ""
          }
      }
    }
    const vc = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Yc = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ac = {},
      fc = {};

    function Nc(ss) {
      if (ac[ss]) return ac[ss];
      const ws = globalThis[ss],
        Gs = ws.prototype,
        us = ss in vc ? vc[ss] : void 0,
        ns = Boolean(us && us.every((ss => {
          var ws, us;
          return Boolean(null == (us = null == (ws = Object.getOwnPropertyDescriptor(Gs, ss)) ? void 0 : ws.get) ? void 0 : us.toString().includes("[native code]"))
        }))),
        cs = ss in Yc ? Yc[ss] : void 0,
        Es = Boolean(cs && cs.every((ss => {
          var ws;
          return "function" === typeof Gs[ss] && (null == (ws = Gs[ss]) ? void 0 : ws.toString().includes("[native code]"))
        })));
      if (ns && Es && !globalThis.Zone) return ac[ss] = ws.prototype, ws.prototype;
      try {
        const us = document.createElement("iframe");
        us.style.display = "none", document.body.appendChild(us);
        const ns = us.contentWindow;
        if (!ns) return ws.prototype;
        const cs = ns[ss].prototype;
        if (!cs) return us.remove(), Gs;
        const Es = navigator.userAgent;
        return Es.includes("Safari") && !Es.includes("Chrome") ? (us.classList.add("rr-block"), us.setAttribute("__rrwebUntaintedMutationObserver", ""), fc[ss] = () => us.remove()) : us.remove(), ac[ss] = cs
      } catch {
        return Gs
      }
    }
    const Xc = {};

    function Ac(ss, ws, Gs) {
      var us, ns;
      const cs = null == (us = Xc[ss]) ? void 0 : us[Gs];
      if (cs) return cs.call(ws);
      const Es = Nc(ss),
        Ks = null == (ns = Object.getOwnPropertyDescriptor(Es, Gs)) ? void 0 : ns.get;
      return Ks ? ((Xc[ss] || (Xc[ss] = {}))[Gs] = Ks, Ks.call(ws)) : ws[Gs]
    }
    const dc = {};

    function ic(ss, ws, Gs) {
      const us = `${ss}.${String(Gs)}`;
      if (dc[us]) return dc[us].bind(ws);
      const ns = Nc(ss)[Gs];
      return "function" !== typeof ns ? ws[Gs] : (dc[us] = ns, ns.bind(ws))
    }

    function sE() {
      return [Nc("MutationObserver").constructor, fc.MutationObserver ?? (() => {})]
    }
    let wE = Date.now;

    function GE(ss, ws, Gs) {
      try {
        if (!(ws in ss)) return () => {};
        const us = ss[ws],
          ns = Gs(us);
        return "function" === typeof ns && (ns.prototype = ns.prototype || {}, Object.defineProperties(ns, {
          __rrweb_original__: {
            enumerable: !1,
            value: us
          }
        })), ss[ws] = ns, () => {
          ss[ws] = us
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (wE = () => (new Date).getTime());
    const uE = {
      ownerDocument: function(ss) {
        return Ac("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return Ac("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return Ac("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return Ac("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return Ac("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return Ac("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return Ac("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return Ac("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return Ac("Node", ss, "previousSibling")
      },
      contains: function(ss, ws) {
        return ic("Node", ss, "contains")(ws)
      },
      getRootNode: function(ss) {
        return ic("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? Ac("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? Ac("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, ws) {
        return Ac("Element", ss, "querySelector")(ws)
      },
      querySelectorAll: function(ss, ws) {
        return Ac("Element", ss, "querySelectorAll")(ws)
      },
      nowTimestamp: wE,
      mutationObserverCtor: sE,
      patch: GE
    };

    function nE(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const us = {
        capture: !0,
        passive: !0
      };
      return Gs.addEventListener(ss, ws, us), () => Gs.removeEventListener(ss, ws, us)
    }
    const cE = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let EE = {
      map: {},
      getId: () => (console.error(cE), -1),
      WEs: () => (console.error(cE), null),
      removeNodeFromMap() {
        console.error(cE)
      },
      has: () => (console.error(cE), !1),
      reset() {
        console.error(cE)
      }
    };

    function JE(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        us = null,
        ns = 0;
      return function() {
        for (var cs = arguments.length, Es = new Array(cs), Ks = 0; Ks < cs; Ks++) Es[Ks] = arguments[Ks];
        const bs = Date.now();
        ns || !1 !== Gs.leading || (ns = bs);
        const os = ws - (bs - ns),
          Zs = this;
        os <= 0 || os > ws ? (us && (clearTimeout(us), us = null), ns = bs, ss.apply(Zs, Es)) : us || !1 === Gs.trailing || (us = setTimeout((() => {
          ns = !1 === Gs.leading ? 0 : Date.now(), us = null, ss.apply(Zs, Es)
        }), os))
      }
    }

    function KE(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const cs = ns.Object.getOwnPropertyDescriptor(ss, ws);
      return ns.Object.defineProperty(ss, ws, us ? Gs : {
        set(ss) {
          setTimeout((() => {
            Gs.set.call(this, ss)
          }), 0), cs && cs.set && cs.set.call(this, ss)
        }
      }), () => KE(ss, ws, cs || {}, !0)
    }

    function jE(ss) {
      var ws, Gs, us, ns;
      const cs = ss.document;
      return {
        left: cs.scrollingElement ? cs.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : cs.documentElement.scrollLeft || (null == cs ? void 0 : cs.body) && (null == (ws = uE.parentElement(cs.body)) ? void 0 : ws.scrollLeft) || (null == (Gs = null == cs ? void 0 : cs.body) ? void 0 : Gs.scrollLeft) || 0,
        top: cs.scrollingElement ? cs.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == cs ? void 0 : cs.documentElement.scrollTop) || (null == cs ? void 0 : cs.body) && (null == (us = uE.parentElement(cs.body)) ? void 0 : us.scrollTop) || (null == (ns = null == cs ? void 0 : cs.body) ? void 0 : ns.scrollTop) || 0
      }
    }

    function bE() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function oE() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function ZE(ss) {
      if (!ss) return null;
      return ss.nodeType === ss.ELEMENT_NODE ? ss : uE.parentElement(ss)
    }

    function UE(ss, ws, Gs, us) {
      if (!ss) return !1;
      const ns = ZE(ss);
      if (!ns) return !1;
      try {
        if ("string" === typeof ws) {
          if (ns.classList.contains(ws)) return !0;
          if (us && null !== ns.closest("." + ws)) return !0
        } else if (Ew(ns, ws, us)) return !0
      } catch (cs) {}
      if (Gs) {
        if (ns.matches(Gs)) return !0;
        if (us && null !== ns.closest(Gs)) return !0
      }
      return !1
    }

    function PE(ss, ws) {
      return -1 !== ws.getId(ss)
    }

    function xE(ss, ws, Gs) {
      return !("TITLE" !== ss.tagName || !Gs.headTitleMutations) || -2 === ws.getId(ss)
    }

    function qE(ss, ws) {
      if (gs(ss)) return !1;
      const Gs = ws.getId(ss);
      if (!ws.has(Gs)) return !0;
      const us = uE.parentNode(ss);
      return (!us || us.nodeType !== ss.DOCUMENT_NODE) && (!us || qE(us, ws))
    }

    function kE(ss) {
      return Boolean(ss.changedTouches)
    }

    function QE() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function ME(ss) {
      const ws = {},
        Gs = (ss, Gs) => {
          const us = {
            value: ss,
            parent: Gs,
            children: []
          };
          return ws[ss.node.id] = us, us
        },
        us = [];
      for (const ns of ss) {
        const {
          nextId: ss,
          parentId: cs
        } = ns;
        if (ss && ss in ws) {
          const cs = ws[ss];
          if (cs.parent) {
            const ss = cs.parent.children.indexOf(cs);
            cs.parent.children.splice(ss, 0, Gs(ns, cs.parent))
          } else {
            const ss = us.indexOf(cs);
            us.splice(ss, 0, Gs(ns, null))
          }
        } else if (cs in ws) {
          const ss = ws[cs];
          ss.children.push(Gs(ns, ss))
        } else us.push(Gs(ns, null))
      }
      return us
    }

    function lE(ss, ws) {
      ws(ss.value);
      for (let Gs = ss.children.length - 1; Gs >= 0; Gs--) lE(ss.children[Gs], ws)
    }

    function CE(ss, ws) {
      return Boolean("IFRAME" === ss.nodeName && ws.getMeta(ss))
    }

    function mE(ss, ws) {
      return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && ws.getMeta(ss))
    }

    function gE(ss, ws) {
      var Gs, us;
      const ns = null == (us = null == (Gs = ss.ownerDocument) ? void 0 : Gs.defaultView) ? void 0 : us.frameElement;
      if (!ns || ns === ws) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const cs = ns.getBoundingClientRect(),
        Es = gE(ns, ws),
        Ks = cs.height / ns.clientHeight;
      return {
        x: cs.x * Es.relativeScale + Es.x,
        y: cs.y * Es.relativeScale + Es.y,
        relativeScale: Ks,
        absoluteScale: Es.absoluteScale * Ks
      }
    }

    function rE(ss) {
      return !!ss && (ss instanceof Ec && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(uE.shadowRoot(ss)))
    }

    function DE(ss, ws) {
      const Gs = null == ss ? void 0 : ss[ws[0]];
      return Gs ? 1 === ws.length ? Gs : DE(Gs.cssRules, ws.slice(1)) : null
    }

    function yE(ss) {
      const ws = [...ss],
        Gs = ws.pop();
      return {
        positions: ws,
        index: Gs
      }
    }

    function FE(ss) {
      const ws = new Set,
        Gs = [];
      for (let us = ss.length; us--;) {
        const ns = ss[us];
        ws.has(ns.id) || (Gs.push(ns), ws.add(ns.id))
      }
      return Gs
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (EE = new Proxy(EE, {
      get: (ss, ws, Gs) => ("map" === ws && console.error(cE), Reflect.get(ss, ws, Gs))
    }));
    class zE {
      constructor() {
        cs(this, "id", 1), cs(this, "styleIDMap", new WeakMap), cs(this, "idStyleMap", new Map)
      }
      getId(ss) {
        return this.styleIDMap.get(ss) ?? -1
      }
      has(ss) {
        return this.styleIDMap.has(ss)
      }
      add(ss, ws) {
        if (this.has(ss)) return this.getId(ss);
        let Gs;
        return Gs = void 0 === ws ? this.id++ : ws, this.styleIDMap.set(ss, Gs), this.idStyleMap.set(Gs, ss), Gs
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

    function OE(ss) {
      var ws;
      let Gs = null;
      return "getRootNode" in ss && (null == (ws = uE.getRootNode(ss)) ? void 0 : ws.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && uE.host(uE.getRootNode(ss)) && (Gs = uE.host(uE.getRootNode(ss))), Gs
    }

    function IE(ss) {
      let ws, Gs = ss;
      for (; ws = OE(Gs);) Gs = ws;
      return Gs
    }

    function eE(ss) {
      const ws = uE.ownerDocument(ss);
      if (!ws) return !1;
      const Gs = IE(ss);
      return uE.contains(ws, Gs)
    }

    function BE(ss) {
      const ws = uE.ownerDocument(ss);
      return !!ws && (uE.contains(ws, ss) || eE(ss))
    }
    Symbol.toStringTag;
    var HE = (ss => (ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss[ss.Asset = 7] = "Asset", ss))(HE || {}),
      TE = (ss => (ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss))(TE || {}),
      hE = (ss => (ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss))(hE || {}),
      SE = (ss => (ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss))(SE || {}),
      tE = (ss => (ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss))(tE || {}),
      RE = (ss => (ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss))(RE || {}),
      WE = (ss => (ss.Start = "start", ss.Pause = "pause", ss.Resume = "resume", ss.Resize = "resize", ss.Finish = "finish", ss.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ss.LoadStylesheetStart = "load-stylesheet-start", ss.LoadStylesheetEnd = "load-stylesheet-end", ss.SkipStart = "skip-start", ss.SkipEnd = "skip-end", ss.MouseInteraction = "mouse-interaction", ss.EventCast = "event-cast", ss.CustomEvent = "custom-event", ss.Flush = "flush", ss.StateChange = "state-change", ss.PlayBack = "play-back", ss.Destroy = "destroy", ss))(WE || {}),
      VE = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(VE || {});
    const LE = (ss, ws) => `${ss}@${ws}`;
    class pE {
      constructor() {
        cs(this, "frozen", !1), cs(this, "locked", !1), cs(this, "texts", []), cs(this, "attributes", []), cs(this, "attributeMap", new WeakMap), cs(this, "removes", []), cs(this, "mapRemoves", []), cs(this, "movedMap", {}), cs(this, "addedSet", new Set), cs(this, "movedSet", new Set), cs(this, "droppedSet", new Set), cs(this, "removesSubTreeCache", new Set), cs(this, "mutationCb"), cs(this, "blockClass"), cs(this, "blockSelector"), cs(this, "maskTextClass"), cs(this, "maskTextSelector"), cs(this, "inlineStylesheet"), cs(this, "maskInputOptions"), cs(this, "maskTextFn"), cs(this, "maskInputFn"), cs(this, "keepIframeSrcFn"), cs(this, "recordCanvas"), cs(this, "inlineImages"), cs(this, "slimDOMOptions"), cs(this, "dataURLOptions"), cs(this, "doc"), cs(this, "mirror"), cs(this, "iframeManager"), cs(this, "stylesheetManager"), cs(this, "shadowDomManager"), cs(this, "canvasManager"), cs(this, "processedNodeManager"), cs(this, "unattachedDoc"), cs(this, "processMutations", (ss => {
          ss.forEach(this.processMutation), this.emit()
        })), cs(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ss = [],
            ws = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Us of this.movedSet) {
            const ss = uE.parentNode(Us);
            this.removesSubTreeCache.has(ss) && !this.movedSet.has(ss) || this.addedSet.add(Us)
          }
          let Gs = null,
            us = null,
            ns = -1,
            cs = null,
            Es = !1;
          const Ks = new Set,
            bs = this.addedSet.values();
          let os = bs.next();
          for (; this.addedSet.size;) {
            if (null !== Gs && this.addedSet.has(uE.previousSibling(Gs))) cs = Gs, Gs = uE.previousSibling(Gs);
            else {
              for (this.addedSet.has(os.value) || (os = bs.next()), Gs = os.value; us = uE.parentNode(Gs), this.addedSet.has(us);) Gs = us;
              if (Ks.has(us)) us = null;
              else if (us) {
                if (BE(us) ? (Es = YE(this.droppedSet, us) || this.removesSubTreeCache.has(us), Es && YE(this.movedSet, Gs) && (Es = !1)) : Es = !0, this.addedSet.has(uE.lastChild(us))) Gs = uE.lastChild(us), cs = null;
                else
                  for (; cs = uE.nextSibling(Gs), this.addedSet.has(cs);) Gs = cs;
                if (ns = gs(us) ? this.mirror.getId(OE(Gs)) : this.mirror.getId(us), -1 === ns && us.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ss = uE.host(us);
                  ns = this.mirror.getId(ss)
                }
              }
            }
            if (this.addedSet.delete(Gs), !us || -1 === ns) {
              Ks.add(Gs);
              continue
            }
            if (Es) {
              this.droppedSet.add(Gs);
              continue
            }
            let Zs = !1;
            if (Gs.nodeType === Node.TEXT_NODE) {
              const ss = us.tagName;
              if ("TEXTAREA" === ss) continue;
              "STYLE" === ss && ws.has(ns) && (Zs = !0)
            }
            let Us = cs ? this.mirror.getId(cs) : null;
            for (; - 2 === Us;) cs = cs && uE.nextSibling(cs), Us = cs && this.mirror.getId(cs);
            if (-1 === Us) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", cs), Gs = null;
              continue
            }
            const Ps = ow(Gs, {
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
                CE(ss, this.mirror) && this.iframeManager.addIframe(ss), mE(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), rE(Gs) && this.shadowDomManager.addShadowRoot(uE.shadowRoot(Gs), this.doc)
              },
              onIframeLoad: (ss, ws) => {
                this.iframeManager.attachIframe(ss, ws), this.shadowDomManager.observeAttachShadow(ss)
              },
              onStylesheetLoad: (ss, ws) => {
                this.stylesheetManager.attachLinkElement(ss, ws)
              },
              cssCaptured: Zs
            });
            Ps && (ss.push({
              parentId: ns,
              nextId: Us,
              node: Ps
            }), ws.add(Ps.id))
          }
          const Zs = {
            texts: this.texts.map((ss => {
              const ws = ss.node,
                Gs = uE.parentNode(ws);
              return Gs && "TEXTAREA" === Gs.tagName && this.genTextAreaValueMutation(Gs), {
                id: this.mirror.getId(ws),
                value: ss.value
              }
            })).filter((ss => !ws.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            attributes: this.attributes.map((ss => {
              const {
                attributes: ws
              } = ss;
              if ("string" === typeof ws.style) {
                const Gs = JSON.stringify(ss.styleDiff),
                  us = JSON.stringify(ss._unchangedStyles);
                Gs.length < ws.style.length && (Gs + us).split("var(").length === ws.style.split("var(").length && (ws.style = ss.styleDiff)
              }
              return {
                id: this.mirror.getId(ss.node),
                attributes: ws
              }
            })).filter((ss => !ws.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            removes: this.removes,
            adds: ss
          };
          (Zs.texts.length || Zs.attributes.length || Zs.removes.length || Zs.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Zs))
        })), cs(this, "genTextAreaValueMutation", (ss => {
          let ws = this.attributeMap.get(ss);
          ws || (ws = {
            node: ss,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(ws), this.attributeMap.set(ss, ws));
          const Gs = Array.from(uE.childNodes(ss), (ss => uE.textContent(ss) || "")).join("");
          ws.attributes.value = Os({
            element: ss,
            maskInputOptions: this.maskInputOptions,
            tagName: ss.tagName,
            type: Bs(ss),
            value: Gs,
            maskInputFn: this.maskInputFn
          })
        })), cs(this, "processMutation", (ss => {
          if (!xE(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
            case "characterData": {
              const ws = uE.textContent(ss.target);
              UE(ss.target, this.blockClass, this.blockSelector, !1) || ws === ss.oldValue || this.texts.push({
                value: Jw(ss.target, this.maskTextClass, this.maskTextSelector, !0) && ws ? this.maskTextFn ? this.maskTextFn(ws, ZE(ss.target)) : ws.replace(/[\S]/g, "*") : ws,
                node: ss.target
              });
              break
            }
            case "attributes": {
              const Gs = ss.target,
                us = Is(Gs.tagName);
              let ns = ss.attributeName,
                cs = ss.target.getAttribute(ns);
              if ("value" === ns) {
                const ss = Bs(Gs);
                cs = Os({
                  element: Gs,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Gs.tagName,
                  type: ss,
                  value: cs,
                  maskInputFn: this.maskInputFn
                })
              }
              if (UE(ss.target, this.blockClass, this.blockSelector, !1) || cs === ss.oldValue) return;
              let Es = this.attributeMap.get(ss.target);
              if ("iframe" === us && "src" === ns && !this.keepIframeSrcFn(cs)) {
                if (Gs.contentDocument) return;
                ns = "rr_src"
              }
              if (Es || (Es = {
                  node: ss.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Es), this.attributeMap.set(ss.target, Es)), "type" === ns && "input" === us && "password" === (ss.oldValue || "").toLowerCase() && Gs.setAttribute("data-rr-is-password", "true"), !nw(us, ns))
                if (Es.attributes[ns] = uw(this.doc, us, Is(ns), cs), "style" === ns) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (ws) {
                    this.unattachedDoc = this.doc
                  }
                  const us = this.unattachedDoc.createElement("span");
                  ss.oldValue && us.setAttribute("style", ss.oldValue);
                  for (const ss of Array.from(Gs.style)) {
                    const ws = Gs.style.getPropertyValue(ss),
                      ns = Gs.style.getPropertyPriority(ss);
                    ws !== us.style.getPropertyValue(ss) || ns !== us.style.getPropertyPriority(ss) ? Es.styleDiff[ss] = "" === ns ? ws : [ws, ns] : Es._unchangedStyles[ss] = [ws, ns]
                  }
                  for (const ss of Array.from(us.style)) "" === Gs.style.getPropertyValue(ss) && (Es.styleDiff[ss] = !1)
                } else "open" === ns && "DIALOG" === Gs.tagName && (Gs.matches("dialog:modal") ? Es.attributes.rr_open_mode = "modal" : Es.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (UE(ss.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
              ss.addedNodes.forEach((ws => this.genAdds(ws, ss.target))), ss.removedNodes.forEach((ws => {
                const Gs = this.mirror.getId(ws),
                  us = gs(ss.target) ? this.mirror.getId(uE.host(ss.target)) : this.mirror.getId(ss.target);
                UE(ss.target, this.blockClass, this.blockSelector, !1) || xE(ws, this.mirror, this.slimDOMOptions) || !PE(ws, this.mirror) || (this.addedSet.has(ws) ? (vE(this.addedSet, ws), this.droppedSet.add(ws)) : this.addedSet.has(ss.target) && -1 === Gs || qE(ss.target, this.mirror) || (this.movedSet.has(ws) && this.movedMap[LE(Gs, us)] ? vE(this.movedSet, ws) : (this.removes.push({
                  parentId: us,
                  id: Gs,
                  isShadow: !(!gs(ss.target) || !rs(ss.target)) || void 0
                }), function(ss, ws) {
                  const Gs = [ss];
                  for (; Gs.length;) {
                    const ss = Gs.pop();
                    ws.has(ss) || (ws.add(ss), uE.childNodes(ss).forEach((ss => Gs.push(ss))))
                  }
                }(ws, this.removesSubTreeCache))), this.mapRemoves.push(ws))
              }))
          }
        })), cs(this, "genAdds", ((ss, ws) => {
          if (!this.processedNodeManager.inOtherBuffer(ss, this) && !this.addedSet.has(ss) && !this.movedSet.has(ss)) {
            if (this.mirror.hasNode(ss)) {
              if (xE(ss, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ss);
              let Gs = null;
              ws && this.mirror.hasNode(ws) && (Gs = this.mirror.getId(ws)), Gs && -1 !== Gs && (this.movedMap[LE(this.mirror.getId(ss), Gs)] = !0)
            } else this.addedSet.add(ss), this.droppedSet.delete(ss);
            UE(ss, this.blockClass, this.blockSelector, !1) || (uE.childNodes(ss).forEach((ss => this.genAdds(ss))), rE(ss) && uE.childNodes(uE.shadowRoot(ss)).forEach((ws => {
              this.processedNodeManager.add(ws, this), this.genAdds(ws, ss)
            })))
          }
        }))
      }
      init(ss) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ws => {
          this[ws] = ss[ws]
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

    function vE(ss, ws) {
      ss.delete(ws), uE.childNodes(ws).forEach((ws => vE(ss, ws)))
    }

    function YE(ss, ws) {
      return 0 !== ss.size && aE(ss, ws)
    }

    function aE(ss, ws) {
      if (ss.has(ws)) return !0;
      const Gs = uE.parentNode(ws);
      return !!Gs && aE(ss, Gs)
    }
    let fE;
    const NE = ss => {
        if (!fE) return ss;
        return function() {
          try {
            return ss(...arguments)
          } catch (ws) {
            if (fE && !0 === fE(ws)) return;
            throw ws
          }
        }
      },
      XE = [];

    function AE(ss) {
      try {
        if ("composedPath" in ss) {
          const ws = ss.composedPath();
          if (ws.length) return ws[0]
        } else if ("path" in ss && ss.path.length) return ss.path[0]
      } catch {}
      return ss && ss.target
    }

    function dE(ss, ws) {
      const Gs = new pE;
      XE.push(Gs), Gs.init(ss);
      const [us, ns] = sE(), cs = new us(NE(Gs.processMutations.bind(Gs)));
      return cs.observe(ws, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [cs, ns]
    }

    function iE(ss) {
      let {
        mouseInteractionCb: ws,
        doc: Gs,
        mirror: us,
        blockClass: ns,
        blockSelector: cs,
        sampling: Es
      } = ss;
      if (!1 === Es.mouseInteraction) return () => {};
      const Ks = !0 === Es.mouseInteraction || void 0 === Es.mouseInteraction ? {} : Es.mouseInteraction,
        bs = [];
      let os = null;
      return Object.keys(hE).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== Ks[ss])).forEach((ss => {
        let Es = Is(ss);
        const Ks = (ss => Gs => {
          const Es = AE(Gs);
          if (UE(Es, ns, cs, !0)) return;
          let Ks = null,
            bs = ss;
          if ("pointerType" in Gs) {
            switch (Gs.pointerType) {
              case "mouse":
                Ks = SE.Mouse;
                break;
              case "touch":
                Ks = SE.Touch;
                break;
              case "pen":
                Ks = SE.Pen
            }
            Ks === SE.Touch ? hE[ss] === hE.MouseDown ? bs = "TouchStart" : hE[ss] === hE.MouseUp && (bs = "TouchEnd") : SE.Pen
          } else kE(Gs) && (Ks = SE.Touch);
          null !== Ks ? (os = Ks, (bs.startsWith("Touch") && Ks === SE.Touch || bs.startsWith("Mouse") && Ks === SE.Mouse) && (Ks = null)) : hE[ss] === hE.Click && (Ks = os, os = null);
          const Zs = kE(Gs) ? Gs.changedTouches[0] : Gs;
          if (!Zs) return;
          const Us = us.getId(Es),
            {
              clientX: Ps,
              clientY: xs
            } = Zs;
          NE(ws)({
            type: hE[bs],
            id: Us,
            x: Ps,
            y: xs,
            ...null !== Ks && {
              pointerType: Ks
            }
          })
        })(ss);
        if (window.PointerEvent) switch (hE[ss]) {
          case hE.MouseDown:
          case hE.MouseUp:
            Es = Es.replace("mouse", "pointer");
            break;
          case hE.TouchStart:
          case hE.TouchEnd:
            return
        }
        bs.push(nE(Es, Ks, Gs))
      })), NE((() => {
        bs.forEach((ss => ss()))
      }))
    }

    function sJ(ss) {
      let {
        scrollCb: ws,
        doc: Gs,
        mirror: us,
        blockClass: ns,
        blockSelector: cs,
        sampling: Es
      } = ss;
      const Ks = NE(JE(NE((ss => {
        const Es = AE(ss);
        if (!Es || UE(Es, ns, cs, !0)) return;
        const Ks = us.getId(Es);
        if (Es === Gs && Gs.defaultView) {
          const ss = jE(Gs.defaultView);
          ws({
            id: Ks,
            x: ss.left,
            y: ss.top
          })
        } else ws({
          id: Ks,
          x: Es.scrollLeft,
          y: Es.scrollTop
        })
      })), Es.scroll || 100));
      return nE("scroll", Ks, Gs)
    }
    const wJ = ["INPUT", "TEXTAREA", "SELECT"],
      GJ = new WeakMap;

    function uJ(ss) {
      return function ss(ws, Gs) {
        if (JJ("CSSGroupingRule") && ws.parentRule instanceof CSSGroupingRule || JJ("CSSMediaRule") && ws.parentRule instanceof CSSMediaRule || JJ("CSSSupportsRule") && ws.parentRule instanceof CSSSupportsRule || JJ("CSSConditionRule") && ws.parentRule instanceof CSSConditionRule) {
          const us = Array.from(ws.parentRule.cssRules).indexOf(ws);
          return Gs.unshift(us), ss(ws.parentRule, Gs)
        }
        if (ws.parentStyleSheet) {
          const ss = Array.from(ws.parentStyleSheet.cssRules).indexOf(ws);
          Gs.unshift(ss)
        }
        return Gs
      }(ss, [])
    }

    function nJ(ss, ws, Gs) {
      let us, ns;
      return ss ? (ss.ownerNode ? us = ws.getId(ss.ownerNode) : ns = Gs.getId(ss), {
        styleId: ns,
        id: us
      }) : {}
    }

    function cJ(ss, ws) {
      let {
        mirror: Gs,
        stylesheetManager: us
      } = ss;
      var ns, cs, Es;
      let Ks = null;
      Ks = "#document" === ws.nodeName ? Gs.getId(ws) : Gs.getId(uE.host(ws));
      const bs = "#document" === ws.nodeName ? null == (ns = ws.defaultView) ? void 0 : ns.Document : null == (Es = null == (cs = ws.ownerDocument) ? void 0 : cs.defaultView) ? void 0 : Es.ShadowRoot,
        os = (null == bs ? void 0 : bs.prototype) ? Object.getOwnPropertyDescriptor(null == bs ? void 0 : bs.prototype, "adoptedStyleSheets") : void 0;
      return null !== Ks && -1 !== Ks && bs && os ? (Object.defineProperty(ws, "adoptedStyleSheets", {
        configurable: os.configurable,
        enumerable: os.enumerable,
        get() {
          var ss;
          return null == (ss = os.get) ? void 0 : ss.call(this)
        },
        set(ss) {
          var ws;
          const Gs = null == (ws = os.set) ? void 0 : ws.call(this, ss);
          if (null !== Ks && -1 !== Ks) try {
            us.adoptStyleSheets(ss, Ks)
          } catch (ns) {}
          return Gs
        }
      }), NE((() => {
        Object.defineProperty(ws, "adoptedStyleSheets", {
          configurable: os.configurable,
          enumerable: os.enumerable,
          get: os.get,
          set: os.set
        })
      }))) : () => {}
    }

    function EJ(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gs = ss.doc.defaultView;
      if (!Gs) return () => {};
      let us;
      ! function(ss, ws) {
        const {
          mutationCb: Gs,
          mousemoveCb: us,
          mouseInteractionCb: ns,
          scrollCb: cs,
          viewportResizeCb: Es,
          inputCb: Ks,
          mediaInteractionCb: bs,
          styleSheetRuleCb: os,
          styleDeclarationCb: Zs,
          canvasMutationCb: Us,
          fontCb: Ps,
          selectionCb: xs,
          customElementCb: qs
        } = ss;
        ss.mutationCb = function() {
          ws.mutation && ws.mutation(...arguments), Gs(...arguments)
        }, ss.mousemoveCb = function() {
          ws.mousemove && ws.mousemove(...arguments), us(...arguments)
        }, ss.mouseInteractionCb = function() {
          ws.mouseInteraction && ws.mouseInteraction(...arguments), ns(...arguments)
        }, ss.scrollCb = function() {
          ws.scroll && ws.scroll(...arguments), cs(...arguments)
        }, ss.viewportResizeCb = function() {
          ws.viewportResize && ws.viewportResize(...arguments), Es(...arguments)
        }, ss.inputCb = function() {
          ws.input && ws.input(...arguments), Ks(...arguments)
        }, ss.mediaInteractionCb = function() {
          ws.mediaInteaction && ws.mediaInteaction(...arguments), bs(...arguments)
        }, ss.styleSheetRuleCb = function() {
          ws.styleSheetRule && ws.styleSheetRule(...arguments), os(...arguments)
        }, ss.styleDeclarationCb = function() {
          ws.styleDeclaration && ws.styleDeclaration(...arguments), Zs(...arguments)
        }, ss.canvasMutationCb = function() {
          ws.canvasMutation && ws.canvasMutation(...arguments), Us(...arguments)
        }, ss.fontCb = function() {
          ws.font && ws.font(...arguments), Ps(...arguments)
        }, ss.selectionCb = function() {
          ws.selection && ws.selection(...arguments), xs(...arguments)
        }, ss.customElementCb = function() {
          ws.customElement && ws.customElement(...arguments), qs(...arguments)
        }
      }(ss, ws);
      let ns = () => {};
      ss.recordDOM && ([us, ns] = dE(ss, ss.doc));
      const cs = function(ss) {
          let {
            mousemoveCb: ws,
            sampling: Gs,
            doc: us,
            mirror: ns
          } = ss;
          if (!1 === Gs.mousemove) return () => {};
          const cs = "number" === typeof Gs.mousemove ? Gs.mousemove : 50,
            Es = "number" === typeof Gs.mousemoveCallback ? Gs.mousemoveCallback : 500;
          let Ks, bs = [];
          const os = JE(NE((ss => {
              const Gs = Date.now() - Ks;
              ws(bs.map((ss => (ss.timeOffset -= Gs, ss))), ss), bs = [], Ks = null
            })), Es),
            Zs = NE(JE(NE((ss => {
              const ws = AE(ss),
                {
                  clientX: Gs,
                  clientY: us
                } = kE(ss) ? ss.changedTouches[0] : ss;
              Ks || (Ks = wE()), bs.push({
                x: Gs,
                y: us,
                id: ns.getId(ws),
                timeOffset: wE() - Ks
              }), os("undefined" !== typeof DragEvent && ss instanceof DragEvent ? TE.Drag : ss instanceof MouseEvent ? TE.MouseMove : TE.TouchMove)
            })), cs, {
              trailing: !1
            })),
            Us = [nE("mousemove", Zs, us), nE("touchmove", Zs, us), nE("drag", Zs, us)];
          return NE((() => {
            Us.forEach((ss => ss()))
          }))
        }(ss),
        Es = iE(ss),
        Ks = sJ(ss),
        bs = function(ss, ws) {
          let {
            viewportResizeCb: Gs
          } = ss, {
            win: us
          } = ws, ns = -1, cs = -1;
          return nE("resize", NE(JE(NE((() => {
            const ss = bE(),
              ws = oE();
            ns === ss && cs === ws || (Gs({
              width: Number(ws),
              height: Number(ss)
            }), ns = ss, cs = ws)
          })), 200)), us)
        }(ss, {
          win: Gs
        }),
        os = function(ss) {
          let {
            inputCb: ws,
            doc: Gs,
            mirror: us,
            blockClass: ns,
            blockSelector: cs,
            ignoreClass: Es,
            ignoreSelector: Ks,
            maskInputOptions: bs,
            maskInputFn: os,
            sampling: Zs,
            userTriggeredOnInput: Us
          } = ss;

          function Ps(ss) {
            let ws = AE(ss);
            const us = ss.isTrusted,
              Zs = ws && ws.tagName;
            if (ws && "OPTION" === Zs && (ws = uE.parentElement(ws)), !ws || !Zs || wJ.indexOf(Zs) < 0 || UE(ws, ns, cs, !0)) return;
            if (ws.classList.contains(Es) || Ks && ws.matches(Ks)) return;
            let Ps = ws.value,
              qs = !1;
            const ks = Bs(ws) || "";
            "radio" === ks || "checkbox" === ks ? qs = ws.checked : (bs[Zs.toLowerCase()] || bs[ks]) && (Ps = Os({
              element: ws,
              maskInputOptions: bs,
              tagName: Zs,
              type: ks,
              value: Ps,
              maskInputFn: os
            })), xs(ws, Us ? {
              text: Ps,
              isChecked: qs,
              userTriggered: us
            } : {
              text: Ps,
              isChecked: qs
            });
            const Qs = ws.name;
            "radio" === ks && Qs && qs && Gs.querySelectorAll(`input[type="radio"][name="${Qs}"]`).forEach((ss => {
              if (ss !== ws) {
                const ws = ss.value;
                xs(ss, Us ? {
                  text: ws,
                  isChecked: !qs,
                  userTriggered: !1
                } : {
                  text: ws,
                  isChecked: !qs
                })
              }
            }))
          }

          function xs(ss, Gs) {
            const ns = GJ.get(ss);
            if (!ns || ns.text !== Gs.text || ns.isChecked !== Gs.isChecked) {
              GJ.set(ss, Gs);
              const ns = us.getId(ss);
              NE(ws)({
                ...Gs,
                id: ns
              })
            }
          }
          const qs = ("last" === Zs.input ? ["change"] : ["input", "change"]).map((ss => nE(ss, NE(Ps), Gs))),
            ks = Gs.defaultView;
          if (!ks) return () => {
            qs.forEach((ss => ss()))
          };
          const Qs = ks.Object.getOwnPropertyDescriptor(ks.HTMLInputElement.prototype, "value"),
            Ms = [
              [ks.HTMLInputElement.prototype, "value"],
              [ks.HTMLInputElement.prototype, "checked"],
              [ks.HTMLSelectElement.prototype, "value"],
              [ks.HTMLTextAreaElement.prototype, "value"],
              [ks.HTMLSelectElement.prototype, "selectedIndex"],
              [ks.HTMLOptionElement.prototype, "selected"]
            ];
          return Qs && Qs.set && qs.push(...Ms.map((ss => KE(ss[0], ss[1], {
            set() {
              NE(Ps)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, ks)))), NE((() => {
            qs.forEach((ss => ss()))
          }))
        }(ss),
        Zs = function(ss) {
          let {
            mediaInteractionCb: ws,
            blockClass: Gs,
            blockSelector: us,
            mirror: ns,
            sampling: cs,
            doc: Es
          } = ss;
          const Ks = NE((ss => JE(NE((cs => {
              const Es = AE(cs);
              if (!Es || UE(Es, Gs, us, !0)) return;
              const {
                currentTime: Ks,
                volume: bs,
                muted: os,
                playbackRate: Zs,
                loop: Us
              } = Es;
              ws({
                type: ss,
                id: ns.getId(Es),
                currentTime: Ks,
                volume: bs,
                muted: os,
                playbackRate: Zs,
                loop: Us
              })
            })), cs.media || 500))),
            bs = [nE("play", Ks(RE.Play), Es), nE("pause", Ks(RE.Pause), Es), nE("seeked", Ks(RE.Seeked), Es), nE("volumechange", Ks(RE.VolumeChange), Es), nE("ratechange", Ks(RE.RateChange), Es)];
          return NE((() => {
            bs.forEach((ss => ss()))
          }))
        }(ss);
      let Us = () => {},
        Ps = () => {},
        xs = () => {},
        qs = () => {};
      ss.recordDOM && (Us = function(ss, ws) {
        let {
          styleSheetRuleCb: Gs,
          mirror: us,
          stylesheetManager: ns
        } = ss, {
          win: cs
        } = ws;
        if (!cs.CSSStyleSheet || !cs.CSSStyleSheet.prototype) return () => {};
        const Es = cs.CSSStyleSheet.prototype.insertRule;
        cs.CSSStyleSheet.prototype.insertRule = new Proxy(Es, {
          apply: NE(((ss, ws, cs) => {
            const [Es, Ks] = cs, {
              id: bs,
              styleId: os
            } = nJ(ws, us, ns.styleMirror);
            return (bs && -1 !== bs || os && -1 !== os) && Gs({
              id: bs,
              styleId: os,
              adds: [{
                rule: Es,
                index: Ks
              }]
            }), ss.apply(ws, cs)
          }))
        }), cs.CSSStyleSheet.prototype.addRule = function(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const us = `${ss} { ${ws} }`;
          return cs.CSSStyleSheet.prototype.insertRule.apply(this, [us, Gs])
        };
        const Ks = cs.CSSStyleSheet.prototype.deleteRule;
        let bs, os;
        cs.CSSStyleSheet.prototype.deleteRule = new Proxy(Ks, {
          apply: NE(((ss, ws, cs) => {
            const [Es] = cs, {
              id: Ks,
              styleId: bs
            } = nJ(ws, us, ns.styleMirror);
            return (Ks && -1 !== Ks || bs && -1 !== bs) && Gs({
              id: Ks,
              styleId: bs,
              removes: [{
                index: Es
              }]
            }), ss.apply(ws, cs)
          }))
        }), cs.CSSStyleSheet.prototype.removeRule = function(ss) {
          return cs.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
        }, cs.CSSStyleSheet.prototype.replace && (bs = cs.CSSStyleSheet.prototype.replace, cs.CSSStyleSheet.prototype.replace = new Proxy(bs, {
          apply: NE(((ss, ws, cs) => {
            const [Es] = cs, {
              id: Ks,
              styleId: bs
            } = nJ(ws, us, ns.styleMirror);
            return (Ks && -1 !== Ks || bs && -1 !== bs) && Gs({
              id: Ks,
              styleId: bs,
              replace: Es
            }), ss.apply(ws, cs)
          }))
        })), cs.CSSStyleSheet.prototype.replaceSync && (os = cs.CSSStyleSheet.prototype.replaceSync, cs.CSSStyleSheet.prototype.replaceSync = new Proxy(os, {
          apply: NE(((ss, ws, cs) => {
            const [Es] = cs, {
              id: Ks,
              styleId: bs
            } = nJ(ws, us, ns.styleMirror);
            return (Ks && -1 !== Ks || bs && -1 !== bs) && Gs({
              id: Ks,
              styleId: bs,
              replaceSync: Es
            }), ss.apply(ws, cs)
          }))
        }));
        const Zs = {};
        KJ("CSSGroupingRule") ? Zs.CSSGroupingRule = cs.CSSGroupingRule : (KJ("CSSMediaRule") && (Zs.CSSMediaRule = cs.CSSMediaRule), KJ("CSSConditionRule") && (Zs.CSSConditionRule = cs.CSSConditionRule), KJ("CSSSupportsRule") && (Zs.CSSSupportsRule = cs.CSSSupportsRule));
        const Us = {};
        return Object.entries(Zs).forEach((ss => {
          let [ws, cs] = ss;
          Us[ws] = {
            insertRule: cs.prototype.insertRule,
            deleteRule: cs.prototype.deleteRule
          }, cs.prototype.insertRule = new Proxy(Us[ws].insertRule, {
            apply: NE(((ss, ws, cs) => {
              const [Es, Ks] = cs, {
                id: bs,
                styleId: os
              } = nJ(ws.parentStyleSheet, us, ns.styleMirror);
              return (bs && -1 !== bs || os && -1 !== os) && Gs({
                id: bs,
                styleId: os,
                adds: [{
                  rule: Es,
                  index: [...uJ(ws), Ks || 0]
                }]
              }), ss.apply(ws, cs)
            }))
          }), cs.prototype.deleteRule = new Proxy(Us[ws].deleteRule, {
            apply: NE(((ss, ws, cs) => {
              const [Es] = cs, {
                id: Ks,
                styleId: bs
              } = nJ(ws.parentStyleSheet, us, ns.styleMirror);
              return (Ks && -1 !== Ks || bs && -1 !== bs) && Gs({
                id: Ks,
                styleId: bs,
                removes: [{
                  index: [...uJ(ws), Es]
                }]
              }), ss.apply(ws, cs)
            }))
          })
        })), NE((() => {
          cs.CSSStyleSheet.prototype.insertRule = Es, cs.CSSStyleSheet.prototype.deleteRule = Ks, bs && (cs.CSSStyleSheet.prototype.replace = bs), os && (cs.CSSStyleSheet.prototype.replaceSync = os), Object.entries(Zs).forEach((ss => {
            let [ws, Gs] = ss;
            Gs.prototype.insertRule = Us[ws].insertRule, Gs.prototype.deleteRule = Us[ws].deleteRule
          }))
        }))
      }(ss, {
        win: Gs
      }), Ps = cJ(ss, ss.doc), xs = function(ss, ws) {
        let {
          styleDeclarationCb: Gs,
          mirror: us,
          ignoreCSSAttributes: ns,
          stylesheetManager: cs
        } = ss, {
          win: Es
        } = ws;
        const Ks = Es.CSSStyleDeclaration.prototype.setProperty;
        Es.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ks, {
          apply: NE(((ss, ws, Es) => {
            var bs;
            const [os, Zs, Us] = Es;
            if (ns.has(os)) return Ks.apply(ws, [os, Zs, Us]);
            const {
              id: Ps,
              styleId: xs
            } = nJ(null == (bs = ws.parentRule) ? void 0 : bs.parentStyleSheet, us, cs.styleMirror);
            return (Ps && -1 !== Ps || xs && -1 !== xs) && Gs({
              id: Ps,
              styleId: xs,
              set: {
                property: os,
                value: Zs,
                priority: Us
              },
              index: uJ(ws.parentRule)
            }), ss.apply(ws, Es)
          }))
        });
        const bs = Es.CSSStyleDeclaration.prototype.removeProperty;
        return Es.CSSStyleDeclaration.prototype.removeProperty = new Proxy(bs, {
          apply: NE(((ss, ws, Es) => {
            var Ks;
            const [os] = Es;
            if (ns.has(os)) return bs.apply(ws, [os]);
            const {
              id: Zs,
              styleId: Us
            } = nJ(null == (Ks = ws.parentRule) ? void 0 : Ks.parentStyleSheet, us, cs.styleMirror);
            return (Zs && -1 !== Zs || Us && -1 !== Us) && Gs({
              id: Zs,
              styleId: Us,
              remove: {
                property: os
              },
              index: uJ(ws.parentRule)
            }), ss.apply(ws, Es)
          }))
        }), NE((() => {
          Es.CSSStyleDeclaration.prototype.setProperty = Ks, Es.CSSStyleDeclaration.prototype.removeProperty = bs
        }))
      }(ss, {
        win: Gs
      }), ss.collectFonts && (qs = function(ss) {
        let {
          fontCb: ws,
          doc: Gs
        } = ss;
        const us = Gs.defaultView;
        if (!us) return () => {};
        const ns = [],
          cs = new WeakMap,
          Es = us.FontFace;
        us.FontFace = function(ss, ws, Gs) {
          const us = new Es(ss, ws, Gs);
          return cs.set(us, {
            family: ss,
            buffer: "string" !== typeof ws,
            descriptors: Gs,
            fontSource: "string" === typeof ws ? ws : JSON.stringify(Array.from(new Uint8Array(ws)))
          }), us
        };
        const Ks = GE(Gs.fonts, "add", (function(ss) {
          return function(Gs) {
            return setTimeout(NE((() => {
              const ss = cs.get(Gs);
              ss && (ws(ss), cs.delete(Gs))
            })), 0), ss.apply(this, [Gs])
          }
        }));
        return ns.push((() => {
          us.FontFace = Es
        })), ns.push(Ks), NE((() => {
          ns.forEach((ss => ss()))
        }))
      }(ss)));
      const ks = function(ss) {
          const {
            doc: ws,
            mirror: Gs,
            blockClass: us,
            blockSelector: ns,
            selectionCb: cs
          } = ss;
          let Es = !0;
          const Ks = NE((() => {
            const ss = ws.getSelection();
            if (!ss || Es && (null == ss ? void 0 : ss.isCollapsed)) return;
            Es = ss.isCollapsed || !1;
            const Ks = [],
              bs = ss.rangeCount || 0;
            for (let ws = 0; ws < bs; ws++) {
              const cs = ss.getRangeAt(ws),
                {
                  startContainer: Es,
                  startOffset: bs,
                  endContainer: os,
                  endOffset: Zs
                } = cs;
              UE(Es, us, ns, !0) || UE(os, us, ns, !0) || Ks.push({
                start: Gs.getId(Es),
                startOffset: bs,
                end: Gs.getId(os),
                endOffset: Zs
              })
            }
            cs({
              Sq: Ks
            })
          }));
          return Ks(), nE("selectionchange", Ks)
        }(ss),
        Qs = function(ss) {
          let {
            doc: ws,
            customElementCb: Gs
          } = ss;
          const us = ws.defaultView;
          return us && us.customElements ? GE(us.customElements, "define", (function(ss) {
            return function(ws, us, ns) {
              try {
                Gs({
                  define: {
                    name: ws
                  }
                })
              } catch (cs) {
                console.warn(`Custom element callback failed for ${ws}`)
              }
              return ss.apply(this, [ws, us, ns])
            }
          })) : () => {}
        }(ss),
        Ms = [];
      for (const ls of ss.plugins) Ms.push(ls.observer(ls.callback, Gs, ls.options));
      return NE((() => {
        XE.forEach((ss => ss.reset())), null == us || us.disconnect(), ns(), cs(), Es(), Ks(), bs(), os(), Zs(), Us(), Ps(), xs(), qs(), ks(), Qs(), Ms.forEach((ss => ss()))
      }))
    }

    function JJ(ss) {
      return "undefined" !== typeof window[ss]
    }

    function KJ(ss) {
      return Boolean("undefined" !== typeof window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
    }
    class jJ {
      constructor(ss) {
        cs(this, "iframeIdToRemoteIdMap", new WeakMap), cs(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ss
      }
      getId(ss, ws, Gs, us) {
        const ns = Gs || this.getIdToRemoteIdMap(ss),
          cs = us || this.getRemoteIdToIdMap(ss);
        let Es = ns.get(ws);
        return Es || (Es = this.generateIdFn(), ns.set(ws, Es), cs.set(Es, ws)), Es
      }
      getIds(ss, ws) {
        const Gs = this.getIdToRemoteIdMap(ss),
          us = this.getRemoteIdToIdMap(ss);
        return ws.map((ws => this.getId(ss, ws, Gs, us)))
      }
      getRemoteId(ss, ws, Gs) {
        const us = Gs || this.getRemoteIdToIdMap(ss);
        if ("number" !== typeof ws) return ws;
        const ns = us.get(ws);
        return ns || -1
      }
      getRemoteIds(ss, ws) {
        const Gs = this.getRemoteIdToIdMap(ss);
        return ws.map((ws => this.getRemoteId(ss, ws, Gs)))
      }
      reset(ss) {
        if (!ss) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ss), this.iframeRemoteIdToIdMap.delete(ss)
      }
      getIdToRemoteIdMap(ss) {
        let ws = this.iframeIdToRemoteIdMap.get(ss);
        return ws || (ws = new Map, this.iframeIdToRemoteIdMap.set(ss, ws)), ws
      }
      getRemoteIdToIdMap(ss) {
        let ws = this.iframeRemoteIdToIdMap.get(ss);
        return ws || (ws = new Map, this.iframeRemoteIdToIdMap.set(ss, ws)), ws
      }
    }
    class bJ {
      constructor(ss) {
        cs(this, "iframes", new WeakMap), cs(this, "crossOriginIframeMap", new WeakMap), cs(this, "crossOriginIframeMirror", new jJ(fs)), cs(this, "crossOriginIframeStyleMirror"), cs(this, "crossOriginIframeRootIdMap", new WeakMap), cs(this, "mirror"), cs(this, "mutationCb"), cs(this, "wrappedEmit"), cs(this, "loadListener"), cs(this, "stylesheetManager"), cs(this, "recordCrossOriginIframes"), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new jJ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ss) {
        this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
      }
      addLoadListener(ss) {
        this.loadListener = ss
      }
      attachIframe(ss, ws) {
        var Gs, us;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ss),
            nextId: null,
            node: ws
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Gs = ss.contentWindow) || Gs.addEventListener("message", this.handleMessage.bind(this))), null == (us = this.loadListener) || us.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
      }
      handleMessage(ss) {
        const ws = ss;
        if ("rrweb" !== ws.data.type || ws.origin !== ws.data.origin) return;
        if (!ss.source) return;
        const Gs = this.crossOriginIframeMap.get(ss.source);
        if (!Gs) return;
        const us = this.transformCrossOriginEvent(Gs, ws.data.event);
        us && this.wrappedEmit(us, ws.data.isCheckout)
      }
      transformCrossOriginEvent(ss, ws) {
        var Gs;
        switch (ws.type) {
          case HE.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(ws.data.node, ss);
            const Gs = ws.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ss, Gs), this.patchRootIdOnNode(ws.data.node, Gs), {
              timestamp: ws.timestamp,
              type: HE.IncrementalSnapshot,
              data: {
                source: TE.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ss),
                  nextId: null,
                  node: ws.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case HE.Meta:
          case HE.Load:
          case HE.DomContentLoaded:
            return !1;
          case HE.Plugin:
            return ws;
          case HE.Custom:
            return this.replaceIds(ws.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), ws;
          case HE.IncrementalSnapshot:
            switch (ws.data.source) {
              case TE.Mutation:
                return ws.data.adds.forEach((ws => {
                  this.replaceIds(ws, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ws.node, ss);
                  const Gs = this.crossOriginIframeRootIdMap.get(ss);
                  Gs && this.patchRootIdOnNode(ws.node, Gs)
                })), ws.data.removes.forEach((ws => {
                  this.replaceIds(ws, ss, ["parentId", "id"])
                })), ws.data.attributes.forEach((ws => {
                  this.replaceIds(ws, ss, ["id"])
                })), ws.data.texts.forEach((ws => {
                  this.replaceIds(ws, ss, ["id"])
                })), ws;
              case TE.Drag:
              case TE.TouchMove:
              case TE.MouseMove:
                return ws.data.positions.forEach((ws => {
                  this.replaceIds(ws, ss, ["id"])
                })), ws;
              case TE.ViewportResize:
                return !1;
              case TE.MediaInteraction:
              case TE.MouseInteraction:
              case TE.Scroll:
              case TE.CanvasMutation:
              case TE.Input:
                return this.replaceIds(ws.data, ss, ["id"]), ws;
              case TE.StyleSheetRule:
              case TE.StyleDeclaration:
                return this.replaceIds(ws.data, ss, ["id"]), this.replaceStyleIds(ws.data, ss, ["styleId"]), ws;
              case TE.Font:
                return ws;
              case TE.Selection:
                return ws.data.Sq.forEach((ws => {
                  this.replaceIds(ws, ss, ["start", "end"])
                })), ws;
              case TE.AdoptedStyleSheet:
                return this.replaceIds(ws.data, ss, ["id"]), this.replaceStyleIds(ws.data, ss, ["styleIds"]), null == (Gs = ws.data.styles) || Gs.forEach((ws => {
                  this.replaceStyleIds(ws, ss, ["styleId"])
                })), ws
            }
        }
        return !1
      }
      replace(ss, ws, Gs, us) {
        for (const ns of us)(Array.isArray(ws[ns]) || "number" === typeof ws[ns]) && (Array.isArray(ws[ns]) ? ws[ns] = ss.getIds(Gs, ws[ns]) : ws[ns] = ss.getId(Gs, ws[ns]));
        return ws
      }
      replaceIds(ss, ws, Gs) {
        return this.replace(this.crossOriginIframeMirror, ss, ws, Gs)
      }
      replaceStyleIds(ss, ws, Gs) {
        return this.replace(this.crossOriginIframeStyleMirror, ss, ws, Gs)
      }
      replaceIdOnNode(ss, ws) {
        this.replaceIds(ss, ws, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.replaceIdOnNode(ss, ws)
        }))
      }
      patchRootIdOnNode(ss, ws) {
        ss.type === VE.Document || ss.rootId || (ss.rootId = ws), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.patchRootIdOnNode(ss, ws)
        }))
      }
    }
    class oJ {
      constructor(ss) {
        cs(this, "shadowDoms", new WeakSet), cs(this, "mutationCb"), cs(this, "scrollCb"), cs(this, "bypassOptions"), cs(this, "mirror"), cs(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ss, ws) {
        if (!rs(ss)) return;
        if (this.shadowDoms.has(ss)) return;
        this.shadowDoms.add(ss);
        const [Gs] = dE({
          ...this.bypassOptions,
          doc: ws,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ss);
        this.restoreHandlers.push((() => Gs.disconnect())), this.restoreHandlers.push(sJ({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ss,
          mirror: this.mirror
        })), setTimeout((() => {
          ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(uE.host(ss))), this.restoreHandlers.push(cJ({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ss))
        }), 0)
      }
      observeAttachShadow(ss) {
        ss.contentWindow && ss.contentDocument && this.patchAttachShadow(ss.contentWindow.Element, ss.contentDocument)
      }
      patchAttachShadow(ss, ws) {
        const Gs = this;
        this.restoreHandlers.push(GE(ss.prototype, "attachShadow", (function(ss) {
          return function(us) {
            const ns = ss.call(this, us),
              cs = uE.shadowRoot(this);
            return cs && BE(this) && Gs.addShadowRoot(cs, ws), ns
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ss => {
          try {
            ss()
          } catch (ws) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var ZJ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", UJ = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), PJ = 0; PJ < 64; PJ++) UJ[ZJ.charCodeAt(PJ)] = PJ;
    const xJ = new Map;
    const qJ = (ss, ws, Gs) => {
      if (!ss || !MJ(ss, ws) && "object" !== typeof ss) return;
      const us = function(ss, ws) {
        let Gs = xJ.get(ss);
        return Gs || (Gs = new Map, xJ.set(ss, Gs)), Gs.has(ws) || Gs.set(ws, []), Gs.get(ws)
      }(Gs, ss.constructor.name);
      let ns = us.indexOf(ss);
      return -1 === ns && (ns = us.length, us.push(ss)), ns
    };

    function kJ(ss, ws, Gs) {
      if (ss instanceof Array) return ss.map((ss => kJ(ss, ws, Gs)));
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
            var ws, Gs = new Uint8Array(ss),
              us = Gs.length,
              ns = "";
            for (ws = 0; ws < us; ws += 3) ns += ZJ[Gs[ws] >> 2], ns += ZJ[(3 & Gs[ws]) << 4 | Gs[ws + 1] >> 4], ns += ZJ[(15 & Gs[ws + 1]) << 2 | Gs[ws + 2] >> 6], ns += ZJ[63 & Gs[ws + 2]];
            return us % 3 === 2 ? ns = ns.substring(0, ns.length - 1) + "=" : us % 3 === 1 && (ns = ns.substring(0, ns.length - 2) + "=="), ns
          }(ss)
        }
      }
      if (ss instanceof DataView) {
        return {
          rr_type: ss.constructor.name,
          args: [kJ(ss.buffer, ws, Gs), ss.byteOffset, ss.byteLength]
        }
      }
      if (ss instanceof HTMLImageElement) {
        const ws = ss.constructor.name,
          {
            src: Gs
          } = ss;
        return {
          rr_type: ws,
          src: Gs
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
          args: [kJ(ss.data, ws, Gs), ss.width, ss.height]
        }
      }
      if (MJ(ss, ws) || "object" === typeof ss) {
        return {
          rr_type: ss.constructor.name,
          index: qJ(ss, ws, Gs)
        }
      }
      return ss
    }
    const QJ = (ss, ws, Gs) => ss.map((ss => kJ(ss, ws, Gs))),
      MJ = (ss, ws) => {
        const Gs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" === typeof ws[ss]));
        return Boolean(Gs.find((Gs => ss instanceof ws[Gs])))
      };

    function lJ(ss, ws, Gs, us) {
      const ns = [];
      try {
        const cs = GE(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
          return function(ns) {
            for (var cs = arguments.length, Es = new Array(cs > 1 ? cs - 1 : 0), Ks = 1; Ks < cs; Ks++) Es[Ks - 1] = arguments[Ks];
            if (!UE(this, ws, Gs, !0)) {
              const ss = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(ns);
              if ("__context" in this || (this.__context = ss), us && ["webgl", "webgl2"].includes(ss))
                if (Es[0] && "object" === typeof Es[0]) {
                  const ss = Es[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Es.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ss.apply(this, [ns, ...Es])
          }
        }));
        ns.push(cs)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        ns.forEach((ss => ss()))
      }
    }

    function CJ(ss, ws, Gs, us, ns, cs) {
      const Es = [],
        Ks = Object.getOwnPropertyNames(ss);
      for (const bs of Ks)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(bs)) try {
          if ("function" !== typeof ss[bs]) continue;
          const Ks = GE(ss, bs, (function(ss) {
            return function() {
              for (var Es = arguments.length, Ks = new Array(Es), os = 0; os < Es; os++) Ks[os] = arguments[os];
              const Zs = ss.apply(this, Ks);
              if (qJ(Zs, cs, this), "tagName" in this.canvas && !UE(this.canvas, us, ns, !0)) {
                const ss = QJ(Ks, cs, this),
                  us = {
                    type: ws,
                    property: bs,
                    args: ss
                  };
                Gs(this.canvas, us)
              }
              return Zs
            }
          }));
          Es.push(Ks)
        } catch {
          const us = KE(ss, bs, {
            set(ss) {
              Gs(this.canvas, {
                type: ws,
                property: bs,
                args: [ss],
                setter: !0
              })
            }
          });
          Es.push(us)
        }
      return Es
    }
    const mJ = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      gJ = "undefined" !== typeof self && self.Blob && new Blob([mJ], {
        type: "text/javascript;charset=utf-8"
      });

    function rJ(ss) {
      let ws;
      try {
        if (ws = gJ && (self.URL || self.webkitURL).createObjectURL(gJ), !ws) throw "";
        const Gs = new Worker(ws, {
          name: null == ss ? void 0 : ss.name
        });
        return Gs.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(ws)
        })), Gs
      } catch (Gs) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(mJ), {
          name: null == ss ? void 0 : ss.name
        })
      } finally {
        ws && (self.URL || self.webkitURL).revokeObjectURL(ws)
      }
    }
    class DJ {
      constructor(ss) {
        cs(this, "pendingCanvasMutations", new Map), cs(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), cs(this, "mirror"), cs(this, "mutationCb"), cs(this, "resetObservers"), cs(this, "frozen", !1), cs(this, "locked", !1), cs(this, "processMutation", ((ss, ws) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(ws)
        }));
        const {
          sampling: ws = "all",
          win: Gs,
          blockClass: us,
          blockSelector: ns,
          recordCanvas: Es,
          dataURLOptions: Ks
        } = ss;
        this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Es && "all" === ws && this.initCanvasMutationObserver(Gs, us, ns), Es && "number" === typeof ws && this.initCanvasFPSObserver(ws, Gs, us, ns, {
          dataURLOptions: Ks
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
      initCanvasFPSObserver(ss, ws, Gs, us, ns) {
        const cs = lJ(ws, Gs, us, !0),
          Es = new Map,
          Ks = new rJ;
        Ks.onmessage = ss => {
          const {
            id: ws
          } = ss.data;
          if (Es.set(ws, !1), !("base64" in ss.data)) return;
          const {
            base64: Gs,
            type: us,
            width: ns,
            height: cs
          } = ss.data;
          this.mutationCb({
            id: ws,
            type: tE["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, ns, cs]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Gs
                  }],
                  type: us
                }]
              }, 0, 0]
            }]
          })
        };
        const bs = 1e3 / ss;
        let os, Zs = 0;
        const Us = ss => {
          Zs && ss - Zs < bs || (Zs = ss, (() => {
            const ss = [];
            return ws.document.querySelectorAll("canvas").forEach((ws => {
              UE(ws, Gs, us, !0) || ss.push(ws)
            })), ss
          })().forEach((async ss => {
            var ws;
            const Gs = this.mirror.getId(ss);
            if (Es.get(Gs)) return;
            if (0 === ss.width || 0 === ss.height) return;
            if (Es.set(Gs, !0), ["webgl", "webgl2"].includes(ss.__context)) {
              const Gs = ss.getContext(ss.__context);
              !1 === (null == (ws = null == Gs ? void 0 : Gs.getContextAttributes()) ? void 0 : ws.preserveDrawingBuffer) && Gs.clear(Gs.COLOR_BUFFER_BIT)
            }
            const us = await createImageBitmap(ss);
            Ks.postMessage({
              id: Gs,
              bitmap: us,
              width: ss.width,
              height: ss.height,
              dataURLOptions: ns.dataURLOptions
            }, [us])
          }))), os = requestAnimationFrame(Us)
        };
        os = requestAnimationFrame(Us), this.resetObservers = () => {
          cs(), cancelAnimationFrame(os)
        }
      }
      initCanvasMutationObserver(ss, ws, Gs) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const us = lJ(ss, ws, Gs, !1),
          ns = function(ss, ws, Gs, us) {
            const ns = [],
              cs = Object.getOwnPropertyNames(ws.CanvasRenderingContext2D.prototype);
            for (const Es of cs) try {
              if ("function" !== typeof ws.CanvasRenderingContext2D.prototype[Es]) continue;
              const cs = GE(ws.CanvasRenderingContext2D.prototype, Es, (function(ns) {
                return function() {
                  for (var cs = arguments.length, Ks = new Array(cs), bs = 0; bs < cs; bs++) Ks[bs] = arguments[bs];
                  return UE(this.canvas, Gs, us, !0) || setTimeout((() => {
                    const Gs = QJ(Ks, ws, this);
                    ss(this.canvas, {
                      type: tE["2D"],
                      property: Es,
                      args: Gs
                    })
                  }), 0), ns.apply(this, Ks)
                }
              }));
              ns.push(cs)
            } catch {
              const Gs = KE(ws.CanvasRenderingContext2D.prototype, Es, {
                set(ws) {
                  ss(this.canvas, {
                    type: tE["2D"],
                    property: Es,
                    args: [ws],
                    setter: !0
                  })
                }
              });
              ns.push(Gs)
            }
            return () => {
              ns.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, ws, Gs),
          cs = function(ss, ws, Gs, us) {
            const ns = [];
            return "undefined" !== typeof ws.WebGLRenderingContext && ns.push(...CJ(ws.WebGLRenderingContext.prototype, tE.WebGL, ss, Gs, us, ws)), "undefined" !== typeof ws.WebGL2RenderingContext && ns.push(...CJ(ws.WebGL2RenderingContext.prototype, tE.WebGL2, ss, Gs, us, ws)), () => {
              ns.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, ws, Gs);
        this.resetObservers = () => {
          us(), ns(), cs()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ss = ws => {
          this.rafStamps.latestId = ws, requestAnimationFrame(ss)
        };
        requestAnimationFrame(ss)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ss, ws) => {
          const Gs = this.mirror.getId(ws);
          this.flushPendingCanvasMutationFor(ws, Gs)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ss, ws) {
        if (this.frozen || this.locked) return;
        const Gs = this.pendingCanvasMutations.get(ss);
        if (!Gs || -1 === ws) return;
        const us = Gs.map((ss => {
            const {
              type: ws,
              ...Gs
            } = ss;
            return Gs
          })),
          {
            type: ns
          } = Gs[0];
        this.mutationCb({
          id: ws,
          type: ns,
          commands: us
        }), this.pendingCanvasMutations.delete(ss)
      }
    }
    class yJ {
      constructor(ss) {
        cs(this, "trackedLinkElements", new WeakSet), cs(this, "mutationCb"), cs(this, "adoptedStyleSheetCb"), cs(this, "styleMirror", new zE), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb
      }
      attachLinkElement(ss, ws) {
        "_cssText" in ws.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: ws.id,
            attributes: ws.attributes
          }]
        }), this.trackLinkElement(ss)
      }
      trackLinkElement(ss) {
        this.trackedLinkElements.has(ss) || (this.trackedLinkElements.add(ss), this.trackStylesheetInLinkElement(ss))
      }
      adoptStyleSheets(ss, ws) {
        if (0 === ss.length) return;
        const Gs = {
            id: ws,
            styleIds: []
          },
          us = [];
        for (const ns of ss) {
          let ss;
          this.styleMirror.has(ns) ? ss = this.styleMirror.getId(ns) : (ss = this.styleMirror.add(ns), us.push({
            styleId: ss,
            rules: Array.from(ns.rules || CSSRule, ((ss, ws) => ({
              rule: ys(ss, ns.href),
              index: ws
            })))
          })), Gs.styleIds.push(ss)
        }
        us.length > 0 && (Gs.styles = us), this.adoptedStyleSheetCb(Gs)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ss) {}
    }
    class FJ {
      constructor() {
        cs(this, "nodeMap", new WeakMap), cs(this, "active", !1)
      }
      inOtherBuffer(ss, ws) {
        const Gs = this.nodeMap.get(ss);
        return Gs && Array.from(Gs).some((ss => ss !== ws))
      }
      add(ss, ws) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(ws))
      }
      destroy() {}
    }
    let zJ, OJ, IJ, eJ = !1;
    try {
      if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
        const ss = document.createElement("iframe");
        document.body.appendChild(ss), Array.from = (null == (us = ss.contentWindow) ? void 0 : us.Array.from) || Array.from, document.body.removeChild(ss)
      }
    } catch (kK) {
      console.debug("Unable to override Array.from", kK)
    }
    const BJ = zs();

    function HJ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: ws,
        checkoutEveryNms: Gs,
        checkoutEveryNth: us,
        blockClass: ns = "rr-block",
        blockSelector: cs = null,
        ignoreClass: Es = "rr-ignore",
        ignoreSelector: Ks = null,
        maskTextClass: bs = "rr-mask",
        maskTextSelector: os = null,
        inlineStylesheet: Zs = !0,
        maskAllInputs: Us,
        maskInputOptions: Ps,
        slimDOMOptions: xs,
        maskInputFn: qs,
        maskTextFn: ks,
        hooks: Qs,
        packFn: Ms,
        sampling: ls = {},
        dataURLOptions: Cs = {},
        mousemoveWait: ms,
        recordDOM: gs = !0,
        recordCanvas: rs = !1,
        recordCrossOriginIframes: Ds = !1,
        recordAfter: ys = ("DOMContentLoaded" === ss.recordAfter ? ss.recordAfter : "load"),
        userTriggeredOnInput: zs = !1,
        collectFonts: Os = !1,
        inlineImages: Is = !1,
        plugins: es,
        keepIframeSrcFn: Bs = () => !1,
        ignoreCSSAttributes: Hs = new Set([]),
        errorHandler: Ts
      } = ss;
      fE = Ts;
      const hs = !Ds || window.parent === window;
      let Ss = !1;
      if (!hs) try {
        window.parent.document && (Ss = !1)
      } catch (As) {
        Ss = !0
      }
      if (hs && !ws) throw new Error("emit function is required");
      if (!hs && !Ss) return () => {};
      void 0 !== ms && void 0 === ls.mousemove && (ls.mousemove = ms), BJ.reset();
      const ts = !0 === Us ? {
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
        } : void 0 !== Ps ? Ps : {
          password: !0
        },
        Rs = bw(xs);
      let Ws;
      QE();
      let Vs = 0;
      const Ls = ss => {
        for (const ws of es || []) ws.eventProcessor && (ss = ws.eventProcessor(ss));
        return Ms && !Ss && (ss = Ms(ss)), ss
      };
      zJ = (ss, ns) => {
        var cs;
        const Es = ss;
        if (Es.timestamp = wE(), !(null == (cs = XE[0]) ? void 0 : cs.isFrozen()) || Es.type === HE.FullSnapshot || Es.type === HE.IncrementalSnapshot && Es.data.source === TE.Mutation || XE.forEach((ss => ss.unfreeze())), hs) null == ws || ws(Ls(Es), ns);
        else if (Ss) {
          const ss = {
            type: "rrweb",
            event: Ls(Es),
            origin: window.location.origin,
            isCheckout: ns
          };
          window.parent.postMessage(ss, "*")
        }
        if (Es.type === HE.FullSnapshot) Ws = Es, Vs = 0;
        else if (Es.type === HE.IncrementalSnapshot) {
          if (Es.data.source === TE.Mutation && Es.data.isAttachIframe) return;
          Vs++;
          const ss = us && Vs >= us,
            ws = Gs && Es.timestamp - Ws.timestamp > Gs;
          (ss || ws) && OJ(!0)
        }
      };
      const ps = ss => {
          zJ({
            type: HE.IncrementalSnapshot,
            data: {
              source: TE.Mutation,
              ...ss
            }
          })
        },
        vs = ss => zJ({
          type: HE.IncrementalSnapshot,
          data: {
            source: TE.Scroll,
            ...ss
          }
        }),
        Ys = ss => zJ({
          type: HE.IncrementalSnapshot,
          data: {
            source: TE.CanvasMutation,
            ...ss
          }
        }),
        as = new yJ({
          mutationCb: ps,
          adoptedStyleSheetCb: ss => zJ({
            type: HE.IncrementalSnapshot,
            data: {
              source: TE.AdoptedStyleSheet,
              ...ss
            }
          })
        }),
        fs = new bJ({
          mirror: BJ,
          mutationCb: ps,
          stylesheetManager: as,
          recordCrossOriginIframes: Ds,
          wrappedEmit: zJ
        });
      for (const Fs of es || []) Fs.getMirror && Fs.getMirror({
        nodeMirror: BJ,
        crossOriginIframeMirror: fs.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: fs.crossOriginIframeStyleMirror
      });
      const Ns = new FJ;
      IJ = new DJ({
        recordCanvas: rs,
        mutationCb: Ys,
        win: window,
        blockClass: ns,
        blockSelector: cs,
        mirror: BJ,
        sampling: ls.canvas,
        dataURLOptions: Cs
      });
      const Xs = new oJ({
        mutationCb: ps,
        scrollCb: vs,
        bypassOptions: {
          blockClass: ns,
          blockSelector: cs,
          maskTextClass: bs,
          maskTextSelector: os,
          inlineStylesheet: Zs,
          maskInputOptions: ts,
          dataURLOptions: Cs,
          maskTextFn: ks,
          maskInputFn: qs,
          recordCanvas: rs,
          inlineImages: Is,
          sampling: ls,
          slimDOMOptions: Rs,
          iframeManager: fs,
          stylesheetManager: as,
          canvasManager: IJ,
          keepIframeSrcFn: Bs,
          processedNodeManager: Ns
        },
        mirror: BJ
      });
      OJ = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!gs) return;
        zJ({
          type: HE.Meta,
          data: {
            href: window.location.href,
            width: oE(),
            height: bE()
          }
        }, ss), as.reset(), Xs.init(), XE.forEach((ss => ss.lock()));
        const ws = function(ss, ws) {
          const {
            mirror: Gs = new Fs,
            blockClass: us = "rr-block",
            blockSelector: ns = null,
            maskTextClass: cs = "rr-mask",
            maskTextSelector: Es = null,
            inlineStylesheet: Ks = !0,
            inlineImages: bs = !1,
            recordCanvas: os = !1,
            maskAllInputs: Zs = !1,
            maskTextFn: Us,
            maskInputFn: Ps,
            slimDOM: xs = !1,
            dataURLOptions: qs,
            preserveWhiteSpace: ks,
            onSerialize: Qs,
            onIframeLoad: Ms,
            iframeLoadTimeout: ls,
            onStylesheetLoad: Cs,
            stylesheetLoadTimeout: ms,
            keepIframeSrcFn: gs = () => !1
          } = ws;
          return ow(ss, {
            doc: ss,
            mirror: Gs,
            blockClass: us,
            blockSelector: ns,
            maskTextClass: cs,
            maskTextSelector: Es,
            skipChild: !1,
            inlineStylesheet: Ks,
            maskInputOptions: !0 === Zs ? {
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
            } : !1 === Zs ? {
              password: !0
            } : Zs,
            maskTextFn: Us,
            maskInputFn: Ps,
            slimDOMOptions: bw(xs),
            dataURLOptions: qs,
            inlineImages: bs,
            recordCanvas: os,
            preserveWhiteSpace: ks,
            onSerialize: Qs,
            onIframeLoad: Ms,
            iframeLoadTimeout: ls,
            onStylesheetLoad: Cs,
            stylesheetLoadTimeout: ms,
            keepIframeSrcFn: gs,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: BJ,
          blockClass: ns,
          blockSelector: cs,
          maskTextClass: bs,
          maskTextSelector: os,
          inlineStylesheet: Zs,
          maskAllInputs: ts,
          maskTextFn: ks,
          maskInputFn: qs,
          slimDOM: Rs,
          dataURLOptions: Cs,
          recordCanvas: rs,
          inlineImages: Is,
          onSerialize: ss => {
            CE(ss, BJ) && fs.addIframe(ss), mE(ss, BJ) && as.trackLinkElement(ss), rE(ss) && Xs.addShadowRoot(uE.shadowRoot(ss), document)
          },
          onIframeLoad: (ss, ws) => {
            fs.attachIframe(ss, ws), Xs.observeAttachShadow(ss)
          },
          onStylesheetLoad: (ss, ws) => {
            as.attachLinkElement(ss, ws)
          },
          keepIframeSrcFn: Bs
        });
        if (!ws) return console.warn("Failed to snapshot the document");
        zJ({
          type: HE.FullSnapshot,
          data: {
            node: ws,
            initialOffset: jE(window)
          }
        }, ss), XE.forEach((ss => ss.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && as.adoptStyleSheets(document.adoptedStyleSheets, BJ.getId(document))
      };
      try {
        const ss = [],
          ws = ss => {
            var ws;
            return NE(EJ)({
              mutationCb: ps,
              mousemoveCb: (ss, ws) => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: ws,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.MouseInteraction,
                  ...ss
                }
              }),
              scrollCb: vs,
              viewportResizeCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.ViewportResize,
                  ...ss
                }
              }),
              inputCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.Input,
                  ...ss
                }
              }),
              mediaInteractionCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.MediaInteraction,
                  ...ss
                }
              }),
              styleSheetRuleCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.StyleSheetRule,
                  ...ss
                }
              }),
              styleDeclarationCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.StyleDeclaration,
                  ...ss
                }
              }),
              canvasMutationCb: Ys,
              fontCb: ss => zJ({
                type: HE.IncrementalSnapshot,
                data: {
                  source: TE.Font,
                  ...ss
                }
              }),
              selectionCb: ss => {
                zJ({
                  type: HE.IncrementalSnapshot,
                  data: {
                    source: TE.Selection,
                    ...ss
                  }
                })
              },
              customElementCb: ss => {
                zJ({
                  type: HE.IncrementalSnapshot,
                  data: {
                    source: TE.CustomElement,
                    ...ss
                  }
                })
              },
              blockClass: ns,
              ignoreClass: Es,
              ignoreSelector: Ks,
              maskTextClass: bs,
              maskTextSelector: os,
              maskInputOptions: ts,
              inlineStylesheet: Zs,
              sampling: ls,
              recordDOM: gs,
              recordCanvas: rs,
              inlineImages: Is,
              userTriggeredOnInput: zs,
              collectFonts: Os,
              doc: ss,
              maskInputFn: qs,
              maskTextFn: ks,
              keepIframeSrcFn: Bs,
              blockSelector: cs,
              slimDOMOptions: Rs,
              dataURLOptions: Cs,
              mirror: BJ,
              iframeManager: fs,
              stylesheetManager: as,
              shadowDomManager: Xs,
              processedNodeManager: Ns,
              canvasManager: IJ,
              ignoreCSSAttributes: Hs,
              plugins: (null == (ws = null == es ? void 0 : es.filter((ss => ss.observer))) ? void 0 : ws.map((ss => ({
                observer: ss.observer,
                options: ss.options,
                callback: ws => zJ({
                  type: HE.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: ws
                  }
                })
              })))) || []
            }, Qs)
          };
        fs.addLoadListener((Gs => {
          try {
            ss.push(ws(Gs.contentDocument))
          } catch (us) {
            console.warn(us)
          }
        }));
        const Gs = () => {
          OJ(), ss.push(ws(document)), eJ = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Gs() : (ss.push(nE("DOMContentLoaded", (() => {
          zJ({
            type: HE.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === ys && Gs()
        }))), ss.push(nE("load", (() => {
          zJ({
            type: HE.Load,
            data: {}
          }), "load" === ys && Gs()
        }), window))), () => {
          ss.forEach((ss => {
            try {
              ss()
            } catch (ws) {
              String(ws).toLowerCase().includes("cross-origin") || console.warn(ws)
            }
          })), Ns.destroy(), eJ = !1, fE = void 0
        }
      } catch (ds) {
        console.warn(ds)
      }
    }

    function TJ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in ws.documentElement.style && !0 !== ss.__forceSmoothScrollPolyfill__) return;
      const Gs = ss.HTMLElement || ss.Element,
        us = {
          scroll: ss.scroll || ss.scrollTo,
          scrollBy: ss.scrollBy,
          elementScroll: Gs.prototype.scroll || Ks,
          scrollIntoView: Gs.prototype.scrollIntoView
        },
        ns = ss.performance && ss.performance.now ? ss.performance.now.bind(ss.performance) : Date.now;
      const cs = (Es = ss.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Es) ? 1 : 0);
      var Es;

      function Ks(ss, ws) {
        this.scrollLeft = ss, this.scrollTop = ws
      }

      function bs(ss) {
        if (null === ss || "object" !== typeof ss || void 0 === ss.behavior || "auto" === ss.behavior || "instant" === ss.behavior) return !0;
        if ("object" === typeof ss && "smooth" === ss.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ss.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function os(ss, ws) {
        return "Y" === ws ? ss.clientHeight + cs < ss.scrollHeight : "X" === ws ? ss.clientWidth + cs < ss.scrollWidth : void 0
      }

      function Zs(ws, Gs) {
        const us = ss.getComputedStyle(ws, null)["overflow" + Gs];
        return "auto" === us || "scroll" === us
      }

      function Us(ss) {
        const ws = os(ss, "Y") && Zs(ss, "Y"),
          Gs = os(ss, "X") && Zs(ss, "X");
        return ws || Gs
      }

      function Ps(ws) {
        let Gs, us, cs, Es = (ns() - ws.startTime) / 468;
        var Ks;
        Es = Es > 1 ? 1 : Es, Ks = Es, Gs = .5 * (1 - Math.cos(Math.PI * Ks)), us = ws.startX + (ws.x - ws.startX) * Gs, cs = ws.startY + (ws.y - ws.startY) * Gs, ws.method.call(ws.scrollable, us, cs), us === ws.x && cs === ws.y || ss.requestAnimationFrame(Ps.bind(ss, ws))
      }

      function xs(Gs, cs, Es) {
        let bs, os, Zs, Us;
        const xs = ns();
        Gs === ws.body ? (bs = ss, os = ss.scrollX || ss.pageXOffset, Zs = ss.scrollY || ss.pageYOffset, Us = us.scroll) : (bs = Gs, os = Gs.scrollLeft, Zs = Gs.scrollTop, Us = Ks), Ps({
          scrollable: bs,
          method: Us,
          startTime: xs,
          startX: os,
          startY: Zs,
          x: cs,
          y: Es
        })
      }
      ss.scroll = ss.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== bs(arguments[0]) ? xs.call(ss, ws.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ss.scrollY || ss.pageYOffset) : us.scroll.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ss.scrollY || ss.pageYOffset))
      }, ss.scrollBy = function() {
        void 0 !== arguments[0] && (bs(arguments[0]) ? us.scrollBy.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : xs.call(ss, ws.body, ~~arguments[0].left + (ss.scrollX || ss.pageXOffset), ~~arguments[0].top + (ss.scrollY || ss.pageYOffset)))
      }, Gs.prototype.scroll = Gs.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === bs(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void us.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ss = arguments[0].left,
          ws = arguments[0].top;
        xs.call(this, this, "undefined" === typeof ss ? this.scrollLeft : ~~ss, "undefined" === typeof ws ? this.scrollTop : ~~ws)
      }, Gs.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== bs(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : us.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Gs.prototype.scrollIntoView = function() {
        if (!0 === bs(arguments[0])) return void us.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Gs = function(ss) {
            for (; ss !== ws.body && !1 === Us(ss);) ss = ss.parentNode || ss.host;
            return ss
          }(this),
          ns = Gs.getBoundingClientRect(),
          cs = this.getBoundingClientRect();
        Gs !== ws.body ? (xs.call(this, Gs, Gs.scrollLeft + cs.left - ns.left, Gs.scrollTop + cs.top - ns.top), "fixed" !== ss.getComputedStyle(Gs).position && ss.scrollBy({
          left: ns.left,
          top: ns.top,
          behavior: "smooth"
        })) : ss.scrollBy({
          left: cs.left,
          top: cs.top,
          behavior: "smooth"
        })
      }
    }
    HJ.addCustomEvent = (ss, ws) => {
      if (!eJ) throw new Error("please add custom event after start recording");
      zJ({
        type: HE.Custom,
        data: {
          tag: ss,
          payload: ws
        }
      })
    }, HJ.freezePage = () => {
      XE.forEach((ss => ss.freeze()))
    }, HJ.takeFullSnapshot = ss => {
      if (!eJ) throw new Error("please take full snapshot after start recording");
      OJ(ss)
    }, HJ.mirror = BJ;
    class hJ {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ws = arguments.length > 1 ? arguments[1] : void 0;
        cs(this, "timeOffset", 0), cs(this, "speed"), cs(this, "actions"), cs(this, "raf", null), cs(this, "lastTimestamp"), this.actions = ss, this.speed = ws.speed
      }
      addAction(ss) {
        const ws = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ss.delay) this.actions.push(ss);
        else {
          const ws = this.findActionIndex(ss);
          this.actions.splice(ws, 0, ss)
        }
        ws && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let ws = 0,
          Gs = this.actions.length - 1;
        for (; ws <= Gs;) {
          const us = Math.floor((ws + Gs) / 2);
          if (this.actions[us].delay < ss.delay) ws = us + 1;
          else {
            if (!(this.actions[us].delay > ss.delay)) return us + 1;
            Gs = us - 1
          }
        }
        return ws
      }
    }

    function SJ(ss, ws) {
      if (ss.type === HE.IncrementalSnapshot && ss.data.source === TE.MouseMove && ss.data.positions && ss.data.positions.length) {
        const Gs = ss.data.positions[0].timeOffset,
          us = ss.timestamp + Gs;
        return ss.delay = us - ws, us - ws
      }
      return ss.delay = ss.timestamp - ws, ss.delay
    }

    function tJ(ss, ws) {
      var Gs = "function" == typeof Symbol && ss[Symbol.iterator];
      if (!Gs) return ss;
      var us, ns, cs = Gs.call(ss),
        Es = [];
      try {
        for (;
          (void 0 === ws || ws-- > 0) && !(us = cs.next()).done;) Es.push(us.value)
      } catch (Ks) {
        ns = {
          error: Ks
        }
      } finally {
        try {
          us && !us.done && (Gs = cs.return) && Gs.call(cs)
        } finally {
          if (ns) throw ns.error
        }
      }
      return Es
    }
    var RJ, WJ;
    (WJ = RJ || (RJ = {}))[WJ.NotStarted = 0] = "NotStarted", WJ[WJ.Running = 1] = "Running", WJ[WJ.Stopped = 2] = "Stopped";
    var VJ = {
      type: "xstate.init"
    };

    function LJ(ss) {
      return void 0 === ss ? [] : [].concat(ss)
    }

    function pJ(ss) {
      return {
        type: "xstate.assign",
        assignment: ss
      }
    }

    function vJ(ss, ws) {
      return "string" == typeof(ss = "string" == typeof ss && ws && ws[ss] ? ws[ss] : ss) ? {
        type: ss
      } : "function" == typeof ss ? {
        type: ss.name,
        exec: ss
      } : ss
    }

    function YJ(ss) {
      return function(ws) {
        return ss === ws
      }
    }

    function aJ(ss) {
      return "string" == typeof ss ? {
        type: ss
      } : ss
    }

    function fJ(ss, ws) {
      return {
        value: ss,
        context: ws,
        actions: [],
        changed: !1,
        matches: YJ(ss)
      }
    }

    function NJ(ss, ws, Gs) {
      var us = ws,
        ns = !1;
      return [ss.filter((function(ss) {
        if ("xstate.assign" === ss.type) {
          ns = !0;
          var ws = Object.assign({}, us);
          return "function" == typeof ss.assignment ? ws = ss.assignment(us, Gs) : Object.keys(ss.assignment).forEach((function(ns) {
            ws[ns] = "function" == typeof ss.assignment[ns] ? ss.assignment[ns](us, Gs) : ss.assignment[ns]
          })), us = ws, !1
        }
        return !0
      })), us, ns]
    }

    function XJ(ss, ws) {
      void 0 === ws && (ws = {});
      var Gs = tJ(NJ(LJ(ss.states[ss.initial].entry).map((function(ss) {
          return vJ(ss, ws.actions)
        })), ss.context, VJ), 2),
        us = Gs[0],
        ns = Gs[1],
        cs = {
          config: ss,
          _options: ws,
          initialState: {
            value: ss.initial,
            actions: us,
            context: ns,
            matches: YJ(ss.initial)
          },
          transition: function(ws, Gs) {
            var us, ns, Es = "string" == typeof ws ? {
                value: ws,
                context: ss.context
              } : ws,
              Ks = Es.value,
              bs = Es.context,
              os = aJ(Gs),
              Zs = ss.states[Ks];
            if (Zs.on) {
              var Us = LJ(Zs.on[os.type]);
              try {
                for (var Ps = function(ss) {
                    var ws = "function" == typeof Symbol && Symbol.iterator,
                      Gs = ws && ss[ws],
                      us = 0;
                    if (Gs) return Gs.call(ss);
                    if (ss && "number" == typeof ss.length) return {
                      next: function() {
                        return ss && us >= ss.length && (ss = void 0), {
                          value: ss && ss[us++],
                          done: !ss
                        }
                      }
                    };
                    throw new TypeError(ws ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Us), xs = Ps.next(); !xs.done; xs = Ps.next()) {
                  var qs = xs.value;
                  if (void 0 === qs) return fJ(Ks, bs);
                  var ks = "string" == typeof qs ? {
                      target: qs
                    } : qs,
                    Qs = ks.target,
                    Ms = ks.actions,
                    ls = void 0 === Ms ? [] : Ms,
                    Cs = ks.cond,
                    ms = void 0 === Cs ? function() {
                      return !0
                    } : Cs,
                    gs = void 0 === Qs,
                    rs = null != Qs ? Qs : Ks,
                    Ds = ss.states[rs];
                  if (ms(bs, os)) {
                    var ys = tJ(NJ((gs ? LJ(ls) : [].concat(Zs.exit, ls, Ds.entry).filter((function(ss) {
                        return ss
                      }))).map((function(ss) {
                        return vJ(ss, cs._options.actions)
                      })), bs, os), 3),
                      Fs = ys[0],
                      zs = ys[1],
                      Os = ys[2],
                      Is = null != Qs ? Qs : Ks;
                    return {
                      value: Is,
                      context: zs,
                      actions: Fs,
                      changed: Qs !== Ks || Fs.length > 0 || Os,
                      matches: YJ(Is)
                    }
                  }
                }
              } catch (WJ) {
                us = {
                  error: WJ
                }
              } finally {
                try {
                  xs && !xs.done && (ns = Ps.return) && ns.call(Ps)
                } finally {
                  if (us) throw us.error
                }
              }
            }
            return fJ(Ks, bs)
          }
        };
      return cs
    }
    var AJ = function(ss, ws) {
      return ss.actions.forEach((function(Gs) {
        var us = Gs.exec;
        return us && us(ss.context, ws)
      }))
    };

    function dJ(ss) {
      var ws = ss.initialState,
        Gs = RJ.NotStarted,
        us = new Set,
        ns = {
          _machine: ss,
          send: function(ns) {
            Gs === RJ.Running && (ws = ss.transition(ws, ns), AJ(ws, aJ(ns)), us.forEach((function(ss) {
              return ss(ws)
            })))
          },
          subscribe: function(ss) {
            return us.add(ss), ss(ws), {
              unsubscribe: function() {
                return us.delete(ss)
              }
            }
          },
          start: function(us) {
            if (us) {
              var cs = "object" == typeof us ? us : {
                context: ss.config.context,
                value: us
              };
              ws = {
                value: cs.value,
                actions: [],
                context: cs.context,
                matches: YJ(cs.value)
              }
            }
            return Gs = RJ.Running, AJ(ws, VJ), ns
          },
          stop: function() {
            return Gs = RJ.Stopped, us.clear(), ns
          },
          get state() {
            return ws
          },
          get status() {
            return Gs
          }
        };
      return ns
    }

    function iJ(ss, ws) {
      let {
        getCastFn: Gs,
        applyEventsSynchronously: us,
        emitter: ns
      } = ws;
      return dJ(XJ({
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
          castEvent: pJ({
            lastPlayedEvent: (ss, ws) => "CAST_EVENT" === ws.type ? ws.payload.event : ss.lastPlayedEvent
          }),
          recordTimeOffset: pJ(((ss, ws) => {
            let Gs = ss.timeOffset;
            return "payload" in ws && "timeOffset" in ws.payload && (Gs = ws.payload.timeOffset), {
              ...ss,
              timeOffset: Gs,
              baselineTime: ss.events[0].timestamp + Gs
            }
          })),
          play(ss) {
            var ws;
            const {
              timer: cs,
              events: Es,
              baselineTime: Ks,
              lastPlayedEvent: bs
            } = ss;
            cs.clear();
            for (const Gs of Es) SJ(Gs, Ks);
            const os = function(ss, ws) {
              for (let Gs = ss.length - 1; Gs >= 0; Gs--) {
                const us = ss[Gs];
                if (us.type === HE.Meta && us.timestamp <= ws) return ss.slice(Gs)
              }
              return ss
            }(Es, Ks);
            let Zs = null == bs ? void 0 : bs.timestamp;
            (null == bs ? void 0 : bs.type) === HE.IncrementalSnapshot && bs.data.source === TE.MouseMove && (Zs = bs.timestamp + (null == (ws = bs.data.positions[0]) ? void 0 : ws.timeOffset)), Ks < (Zs || 0) && ns.emit(WE.PlayBack);
            const Us = new Array;
            for (const us of os)
              if (!(Zs && Zs < Ks && (us.timestamp <= Zs || us === bs)))
                if (us.timestamp < Ks) Us.push(us);
                else {
                  const ss = Gs(us, !1);
                  cs.addAction({
                    doAction: () => {
                      ss()
                    },
                    delay: us.delay
                  })
                } us(Us), ns.emit(WE.Flush), cs.start()
          },
          pause(ss) {
            ss.timer.clear()
          },
          resetLastPlayedEvent: pJ((ss => ({
            ...ss,
            lastPlayedEvent: null
          }))),
          startLive: pJ({
            baselineTime: (ss, ws) => (ss.timer.start(), "TO_LIVE" === ws.type && ws.payload.baselineTime ? ws.payload.baselineTime : Date.now())
          }),
          addEvent: pJ(((ss, ws) => {
            const {
              baselineTime: us,
              timer: ns,
              events: cs
            } = ss;
            if ("ADD_EVENT" === ws.type) {
              const {
                event: ss
              } = ws.payload;
              SJ(ss, us);
              let Es = cs.length - 1;
              if (!cs[Es] || cs[Es].timestamp <= ss.timestamp) cs.push(ss);
              else {
                let ws = -1,
                  Gs = 0;
                for (; Gs <= Es;) {
                  const ws = Math.floor((Gs + Es) / 2);
                  cs[ws].timestamp <= ss.timestamp ? Gs = ws + 1 : Es = ws - 1
                } - 1 === ws && (ws = Gs), cs.splice(ws, 0, ss)
              }
              const Ks = ss.timestamp < us,
                bs = Gs(ss, Ks);
              Ks ? bs() : ns.isActive() && ns.addAction({
                doAction: () => {
                  bs()
                },
                delay: ss.delay
              })
            }
            return {
              ...ss,
              events: cs
            }
          }))
        }
      }))
    }
    const sK = new Map;

    function wK(ss, ws) {
      let Gs = sK.get(ss);
      return Gs || (Gs = new Map, sK.set(ss, Gs)), Gs.has(ws) || Gs.set(ws, []), Gs.get(ws)
    }

    function GK(ss, ws, Gs) {
      return async us => {
        if (us && "object" === typeof us && "rr_type" in us) {
          if (Gs && (Gs.isUnchanged = !1), "ImageBitmap" === us.rr_type && "args" in us) {
            const ns = await GK(ss, ws, Gs)(us.args);
            return await createImageBitmap.apply(null, ns)
          }
          if ("index" in us) {
            if (Gs || null === ws) return us;
            const {
              rr_type: ss,
              index: ns
            } = us;
            return wK(ws, ss)[ns]
          }
          if ("args" in us) {
            const {
              rr_type: ns,
              args: cs
            } = us;
            return new(0, window[ns])(...await Promise.all(cs.map(GK(ss, ws, Gs))))
          }
          if ("base64" in us) return function(ss) {
            var ws, Gs, us, ns, cs, Es = .75 * ss.length,
              Ks = ss.length,
              bs = 0;
            "=" === ss[ss.length - 1] && (Es--, "=" === ss[ss.length - 2] && Es--);
            var os = new ArrayBuffer(Es),
              Zs = new Uint8Array(os);
            for (ws = 0; ws < Ks; ws += 4) Gs = UJ[ss.charCodeAt(ws)], us = UJ[ss.charCodeAt(ws + 1)], ns = UJ[ss.charCodeAt(ws + 2)], cs = UJ[ss.charCodeAt(ws + 3)], Zs[bs++] = Gs << 2 | us >> 4, Zs[bs++] = (15 & us) << 4 | ns >> 2, Zs[bs++] = (3 & ns) << 6 | 63 & cs;
            return os
          }(us.base64);
          if ("src" in us) {
            const ws = ss.get(us.src);
            if (ws) return ws;
            {
              const ws = new Image;
              return ws.src = us.src, ss.set(us.src, ws), ws
            }
          }
          if ("data" in us && "Blob" === us.rr_type) {
            const ns = await Promise.all(us.data.map(GK(ss, ws, Gs)));
            return new Blob(ns, {
              type: us.type
            })
          }
        } else if (Array.isArray(us)) {
          return await Promise.all(us.map(GK(ss, ws, Gs)))
        }
        return us
      }
    }
    const uK = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function nK(ss) {
      let {
        mutation: ws,
        target: Gs,
        type: us,
        imageMap: ns,
        errorHandler: cs
      } = ss;
      try {
        const ss = function(ss, ws) {
          try {
            return ws === tE.WebGL ? ss.getContext("webgl") || ss.getContext("experimental-webgl") : ss.getContext("webgl2")
          } catch (Gs) {
            return null
          }
        }(Gs, us);
        if (!ss) return;
        if (ws.setter) return void(ss[ws.property] = ws.args[0]);
        const cs = ss[ws.property],
          Es = await Promise.all(ws.args.map(GK(ns, ss)));
        ! function(ss, ws) {
          if (!(null == ws ? void 0 : ws.constructor)) return;
          const {
            name: Gs
          } = ws.constructor;
          if (!uK.includes(Gs)) return;
          const us = wK(ss, Gs);
          us.includes(ws) || us.push(ws)
        }(ss, cs.apply(ss, Es))
      } catch (Es) {
        cs(ws, Es)
      }
    }
    async function cK(ss) {
      let {
        event: ws,
        mutation: Gs,
        target: us,
        imageMap: ns,
        canvasEventMap: cs,
        errorHandler: Es
      } = ss;
      try {
        const ss = cs.get(ws) || Gs,
          Ks = "commands" in ss ? ss.commands : [ss];
        if ([tE.WebGL, tE.WebGL2].includes(Gs.type)) {
          for (let ss = 0; ss < Ks.length; ss++) {
            const ws = Ks[ss];
            await nK({
              mutation: ws,
              type: Gs.type,
              target: us,
              imageMap: ns,
              errorHandler: Es
            })
          }
          return
        }
        await async function(ss) {
          let {
            event: ws,
            mutations: Gs,
            target: us,
            imageMap: ns,
            errorHandler: cs
          } = ss;
          const Es = us.getContext("2d");
          if (!Es) return void cs(Gs[0], new Error("Canvas context is null"));
          const Ks = Gs.map((async ss => Promise.all(ss.args.map(GK(ns, Es)))));
          (await Promise.all(Ks)).forEach(((ss, us) => {
            const Ks = Gs[us];
            try {
              if (Ks.setter) return void(Es[Ks.property] = Ks.args[0]);
              const Gs = Es[Ks.property];
              "drawImage" === Ks.property && "string" === typeof Ks.args[0] ? (ns.get(ws), Gs.apply(Es, Ks.args)) : Gs.apply(Es, ss)
            } catch (bs) {
              cs(Ks, bs)
            }
          }))
        }({
          event: ws,
          mutations: Ks,
          target: us,
          imageMap: ns,
          errorHandler: Es
        })
      } catch (Ks) {
        Es(Gs, Ks)
      }
    }
    class EK {
      constructor(ss) {
        cs(this, "mediaMap", new Map), cs(this, "warn"), cs(this, "service"), cs(this, "speedService"), cs(this, "emitter"), cs(this, "getCurrentTime"), cs(this, "metadataCallbackMap", new Map), this.warn = ss.warn, this.service = ss.service, this.speedService = ss.speedService, this.emitter = ss.emitter, this.getCurrentTime = ss.getCurrentTime, this.emitter.on(WE.Start, this.start.bind(this)), this.emitter.on(WE.SkipStart, this.start.bind(this)), this.emitter.on(WE.Pause, this.pause.bind(this)), this.emitter.on(WE.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((ws, Gs) => {
          this.syncTargetWithState(Gs), ss.pause && Gs.pause()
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
          time: ws,
          target: Gs,
          mediaState: us
        } = ss;
        if (us.isPlaying) {
          const ss = (ws - us.lastInteractionTimeOffset) / 1e3 * us.playbackRate,
            ns = "duration" in Gs && Gs.duration;
          if (Number.isNaN(ns)) return void this.waitForMetadata(Gs);
          let cs = us.currentTimeAtLastInteraction + ss;
          Gs.loop && !1 !== ns && (cs %= ns), Gs.currentTime = cs
        } else Gs.pause(), Gs.currentTime = us.currentTimeAtLastInteraction
      }
      waitForMetadata(ss) {
        if (this.metadataCallbackMap.has(ss)) return;
        if (!("addEventListener" in ss)) return;
        const ws = () => {
          this.metadataCallbackMap.delete(ss);
          const ws = this.mediaMap.get(ss);
          ws && this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: ws
          })
        };
        this.metadataCallbackMap.set(ss, ws), ss.addEventListener("loadedmetadata", ws, {
          once: !0
        })
      }
      getMediaStateFromMutation(ss) {
        let {
          target: ws,
          timeOffset: Gs,
          mutation: us
        } = ss;
        const ns = this.mediaMap.get(ws),
          {
            type: cs,
            playbackRate: Es,
            currentTime: Ks,
            muted: bs,
            volume: os,
            loop: Zs
          } = us;
        return {
          isPlaying: cs === RE.Play || cs !== RE.Pause && ((null == ns ? void 0 : ns.isPlaying) || null !== ws.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Ks ?? (null == ns ? void 0 : ns.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Gs,
          playbackRate: Es ?? (null == ns ? void 0 : ns.playbackRate) ?? 1,
          volume: os ?? (null == ns ? void 0 : ns.volume) ?? 1,
          muted: bs ?? (null == ns ? void 0 : ns.muted) ?? null === ws.getAttribute("muted"),
          loop: Zs ?? (null == ns ? void 0 : ns.loop) ?? null === ws.getAttribute("loop")
        }
      }
      syncTargetWithState(ss) {
        const ws = this.mediaMap.get(ss);
        if (!ws) return;
        const {
          muted: Gs,
          loop: us,
          volume: ns,
          isPlaying: cs
        } = ws, Es = this.service.state.matches("paused"), Ks = ws.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: ws
          }), ss.volume !== ns && (ss.volume = ns), ss.muted = Gs, ss.loop = us, ss.playbackRate !== Ks && (ss.playbackRate = Ks), cs && !Es ? ss.play() : ss.pause()
        } catch (bs) {
          this.warn(`Failed to replay media interactions: ${bs.message||bs}`)
        }
      }
      addMediaElements(ss, ws, Gs) {
        if (!["AUDIO", "VIDEO"].includes(ss.nodeName)) return;
        const us = ss,
          ns = Gs.getMeta(us);
        if (!ns || !("attributes" in ns)) return;
        const cs = this.service.state.matches("paused"),
          Es = ns.attributes;
        let Ks = !1;
        Ks = Es.rr_mediaState ? "played" === Es.rr_mediaState : null !== us.getAttribute("autoplay"), Ks && cs && us.pause();
        let bs = 1;
        "number" === typeof Es.rr_mediaPlaybackRate && (bs = Es.rr_mediaPlaybackRate);
        let os = !1;
        os = "boolean" === typeof Es.rr_mediaMuted ? Es.rr_mediaMuted : null !== us.getAttribute("muted");
        let Zs = !1;
        Zs = "boolean" === typeof Es.rr_mediaLoop ? Es.rr_mediaLoop : null !== us.getAttribute("loop");
        let Us = 1;
        "number" === typeof Es.rr_mediaVolume && (Us = Es.rr_mediaVolume);
        let Ps = 0;
        "number" === typeof Es.rr_mediaCurrentTime && (Ps = Es.rr_mediaCurrentTime), this.mediaMap.set(us, {
          isPlaying: Ks,
          currentTimeAtLastInteraction: Ps,
          lastInteractionTimeOffset: ws,
          playbackRate: bs,
          volume: Us,
          muted: os,
          loop: Zs
        }), this.syncTargetWithState(us)
      }
      mediaMutation(ss) {
        let {
          target: ws,
          timeOffset: Gs,
          mutation: us
        } = ss;
        this.mediaMap.set(ws, this.getMediaStateFromMutation({
          target: ws,
          timeOffset: Gs,
          mutation: us
        })), this.syncTargetWithState(ws)
      }
      isSupportedMediaElement(ss) {
        return ["AUDIO", "VIDEO"].includes(ss.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function JK(ss, ws) {
      if ("DIALOG" !== ss.nodeName || ss instanceof Ec) return;
      const Gs = ss,
        us = Gs.open,
        ns = us && Gs.matches("dialog:modal"),
        cs = Gs.getAttribute("rr_open_mode"),
        Es = "string" === typeof(null == ws ? void 0 : ws.attributes.open) || "string" === typeof Gs.getAttribute("open"),
        Ks = "modal" === cs;
      us && !(ns && "non-modal" === cs || !ns && Ks) || (Gs.isConnected ? (us && Gs.close(), Es && (Ks ? Gs.showModal() : Gs.show())) : console.warn("dialog is not attached to the dom", Gs))
    }

    function KK(ss, ws) {
      if ("DIALOG" !== ss.nodeName || ss instanceof Ec) return;
      const Gs = ss;
      Gs.isConnected ? null === ws.attributes.open && (Gs.removeAttribute("open"), Gs.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Gs)
    }
    const jK = function(ss) {
        return {
          all: ss = ss || new Map,
          on: function(ws, Gs) {
            var us = ss.get(ws);
            us ? us.push(Gs) : ss.set(ws, [Gs])
          },
          off: function(ws, Gs) {
            var us = ss.get(ws);
            us && (Gs ? us.splice(us.indexOf(Gs) >>> 0, 1) : ss.set(ws, []))
          },
          emit: function(ws, Gs) {
            var us = ss.get(ws);
            us && us.slice().map((function(ss) {
              ss(Gs)
            })), (us = ss.get("*")) && us.slice().map((function(ss) {
              ss(ws, Gs)
            }))
          }
        }
      },
      bK = "[replayer]",
      oK = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function ZK(ss) {
      return ss.type == HE.IncrementalSnapshot && (ss.data.source == TE.TouchMove || ss.data.source == TE.MouseInteraction && ss.data.type == hE.TouchStart)
    }
    class UK {
      constructor(ss, ws) {
        var Gs = this;
        if (cs(this, "wrapper"), cs(this, "iframe"), cs(this, "UNSAFE_replayCanvas", !1), cs(this, "service"), cs(this, "speedService"), cs(this, "config"), cs(this, "usingVirtualDom", !1), cs(this, "virtualDom", new zc), cs(this, "mouse"), cs(this, "mouseTail", null), cs(this, "tailPositions", []), cs(this, "emitter", jK()), cs(this, "nextUserInteractionEvent"), cs(this, "legacy_missingNodeRetryMap", {}), cs(this, "cache", su()), cs(this, "imageMap", new Map), cs(this, "canvasEventMap", new Map), cs(this, "mirror", zs()), cs(this, "styleMirror", new zE), cs(this, "mediaManager"), cs(this, "firstFullSnapshot", null), cs(this, "newDocumentQueue", []), cs(this, "mousePos", null), cs(this, "touchActive", null), cs(this, "lastMouseDownEvent", null), cs(this, "lastHoveredRootNode"), cs(this, "lastSelectionData", null), cs(this, "constructedStyleMutations", []), cs(this, "adoptedStyleSheets", []), cs(this, "handleResize", (ss => {
            this.iframe.style.display = "inherit";
            for (const ws of [this.mouseTail, this.iframe]) ws && (ws.setAttribute("width", String(ss.width)), ws.setAttribute("height", String(ss.height)))
          })), cs(this, "applyEventsSynchronously", (ss => {
            for (const ws of ss) {
              switch (ws.type) {
                case HE.DomContentLoaded:
                case HE.Load:
                  continue;
                case HE.FullSnapshot:
                case HE.Meta:
                case HE.Plugin:
                case HE.IncrementalSnapshot:
              }
              this.getCastFn(ws, !0)()
            }
          })), cs(this, "getCastFn", (function(ss) {
            let ws, us = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ss.type) {
              case HE.DomContentLoaded:
              case HE.Load:
                break;
              case HE.Custom:
                ws = () => {
                  Gs.emitter.emit(WE.CustomEvent, ss)
                };
                break;
              case HE.Meta:
                ws = () => Gs.emitter.emit(WE.Resize, {
                  width: ss.data.width,
                  height: ss.data.height
                });
                break;
              case HE.FullSnapshot:
                ws = () => {
                  var ws;
                  if (Gs.firstFullSnapshot) {
                    if (Gs.firstFullSnapshot === ss) return void(Gs.firstFullSnapshot = !0)
                  } else Gs.firstFullSnapshot = !0;
                  Gs.mediaManager.reset(), Gs.styleMirror.reset(), Gs.rebuildFullSnapshot(ss, us), null == (ws = Gs.iframe.contentWindow) || ws.scrollTo(ss.data.initialOffset)
                };
                break;
              case HE.IncrementalSnapshot:
                ws = () => {
                  if (Gs.applyIncremental(ss, us), !us && (ss === Gs.nextUserInteractionEvent && (Gs.nextUserInteractionEvent = null, Gs.backToNormal()), Gs.config.skipInactive && !Gs.nextUserInteractionEvent)) {
                    for (const ws of Gs.service.state.context.events)
                      if (!(ws.timestamp <= ss.timestamp) && Gs.isUserInteraction(ws)) {
                        ws.delay - ss.delay > Gs.config.inactivePeriodThreshold * Gs.speedService.state.context.timer.speed && (Gs.nextUserInteractionEvent = ws);
                        break
                      } if (Gs.nextUserInteractionEvent) {
                      const ws = Gs.nextUserInteractionEvent.delay - ss.delay,
                        us = {
                          speed: Math.min(Math.round(ws / 5e3), Gs.config.maxSpeed)
                        };
                      Gs.speedService.send({
                        type: "FAST_FORWARD",
                        payload: us
                      }), Gs.emitter.emit(WE.SkipStart, us)
                    }
                  }
                }
            }
            return () => {
              ws && ws();
              for (const ws of Gs.config.plugins || []) ws.handler && ws.handler(ss, us, {
                replayer: Gs
              });
              Gs.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ss
                }
              });
              const ns = Gs.service.state.context.events.length - 1;
              if (!Gs.config.liveMode && ss === Gs.service.state.context.events[ns]) {
                const ws = () => {
                  ns < Gs.service.state.context.events.length - 1 || (Gs.backToNormal(), Gs.service.send("END"), Gs.emitter.emit(WE.Finish))
                };
                let us = 50;
                ss.type === HE.IncrementalSnapshot && ss.data.source === TE.MouseMove && ss.data.positions.length && (us += Math.max(0, -ss.data.positions[0].timeOffset)), setTimeout(ws, us)
              }
              Gs.emitter.emit(WE.EventCast, ss)
            }
          })), !(null == ws ? void 0 : ws.liveMode) && ss.length < 2) throw new Error("Replayer need at least 2 events.");
        const us = {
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
          mouseTail: oK,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, us, ws), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(WE.Resize, this.handleResize), this.setupDom();
        for (const cs of this.config.plugins || []) cs.getMirror && cs.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(WE.Flush, (() => {
          if (this.usingVirtualDom) {
            const Gs = {
              mirror: this.mirror,
              applyCanvas: (ss, ws, Gs) => {
                cK({
                  event: ss,
                  mutation: ws,
                  target: Gs,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ss, ws) => {
                ss.source === TE.StyleSheetRule ? this.applyStyleSheetRule(ss, ws) : ss.source === TE.StyleDeclaration && this.applyStyleDeclaration(ss, ws)
              },
              afterAppend: (ss, ws) => {
                for (const Gs of this.config.plugins || []) Gs.onBuild && Gs.onBuild(ss, {
                  id: ws,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              gc(this.iframe.contentDocument, this.virtualDom, Gs, this.virtualDom.mirror)
            } catch (ss) {
              this.warn(ss)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ss in this.legacy_missingNodeRetryMap) try {
                const ws = this.legacy_missingNodeRetryMap[ss],
                  us = Dc(ws.node, this.mirror, this.virtualDom.mirror);
                gc(us, ws.node, Gs, this.virtualDom.mirror), ws.node = us
              } catch (ws) {
                this.warn(ws)
              }
            this.constructedStyleMutations.forEach((ss => {
              this.applyStyleSheetMutation(ss)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ss => {
              this.applyAdoptedStyleSheet(ss)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ss, ws] = this.lastMouseDownEvent;
            ss.dispatchEvent(ws)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(WE.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const ns = new hJ([], {
          speed: this.config.speed
        });
        this.service = iJ({
          events: ss.map((ss => ws && ws.unpackFn ? ws.unpackFn(ss) : ss)).sort(((ss, ws) => ss.timestamp - ws.timestamp)),
          timer: ns,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ss => {
          this.emitter.emit(WE.StateChange, {
            player: ss
          })
        })), this.speedService = dJ(XJ({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: ns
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
            setSpeed: (ss, ws) => {
              "payload" in ws && ss.timer.setSpeed(ws.payload.speed)
            },
            recordSpeed: pJ({
              normalSpeed: ss => ss.timer.speed
            }),
            restoreSpeed: ss => {
              ss.timer.setSpeed(ss.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ss => {
          this.emitter.emit(WE.StateChange, {
            speed: ss
          })
        })), this.mediaManager = new EK({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Es = this.service.state.context.events.find((ss => ss.type === HE.Meta)),
          Ks = this.service.state.context.events.find((ss => ss.type === HE.FullSnapshot));
        if (Es) {
          const {
            width: ss,
            height: ws
          } = Es.data;
          setTimeout((() => {
            this.emitter.emit(WE.Resize, {
              width: ss,
              height: ws
            })
          }), 0)
        }
        Ks && setTimeout((() => {
          var ss;
          this.firstFullSnapshot || (this.firstFullSnapshot = Ks, this.rebuildFullSnapshot(Ks), null == (ss = this.iframe.contentWindow) || ss.scrollTo(Ks.data.initialOffset))
        }), 1), this.service.state.context.events.find(ZK) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ss, ws) {
        return this.emitter.on(ss, ws), this
      }
      off(ss, ws) {
        return this.emitter.off(ss, ws), this
      }
      setConfig(ss) {
        Object.keys(ss).forEach((ws => {
          ss[ws], this.config[ws] = ss[ws]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ss.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ss.speed
          }
        }), "undefined" !== typeof ss.mouseTail && (!1 === ss.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ss = this.service.state.context.events[0],
          ws = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ss.timestamp,
          endTime: ws.timestamp,
          totalTime: ws.timestamp - ss.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ss,
          events: ws
        } = this.service.state.context;
        return ss - ws[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var ws, Gs;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ss
          }
        }), null == (Gs = null == (ws = this.iframe.contentDocument) ? void 0 : ws.getElementsByTagName("html")[0]) || Gs.classList.remove("rrweb-paused"), this.emitter.emit(WE.Start)
      }
      pause(ss) {
        var ws, Gs;
        void 0 === ss && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ss && (this.play(ss), this.service.send({
          type: "PAUSE"
        })), null == (Gs = null == (ws = this.iframe.contentDocument) ? void 0 : ws.getElementsByTagName("html")[0]) || Gs.classList.add("rrweb-paused"), this.emitter.emit(WE.Pause)
      }
      resume() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ss), this.emitter.emit(WE.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(WE.Destroy)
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
        const ws = this.config.unpackFn ? this.config.unpackFn(ss) : ss;
        ZK(ws) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: ws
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
        this.cache = su()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ss) {
          var ws;
          if (!ss.root.isConnected) throw new Error(wu);
          const Gs = ss.root.ownerDocument.createElement("iframe");
          for (const [ns, cs] of Object.entries(ss.iframeAttributes || {})) "sandbox" !== ns && Gs.setAttribute(ns, cs);
          Gs.setAttribute("sandbox", "allow-same-origin"), ss.root.appendChild(Gs);
          const us = Gs.contentDocument;
          if (!us || !Gs.contentWindow) throw null == (ws = Gs.parentNode) || ws.removeChild(Gs), new Error(wu);
          return Gu.add(us), Gs
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (TJ(this.iframe.contentWindow, this.iframe.contentDocument), QE(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Gs = [],
          us = new Set,
          ns = (ws, ns) => {
            if ("DIALOG" === ws.nodeName && us.add(ws), this.collectIframeAndAttachDocument(Gs, ws), this.mediaManager.isSupportedMediaElement(ws)) {
              const {
                events: Gs
              } = this.service.state.context;
              this.mediaManager.addMediaElements(ws, ss.timestamp - Gs[0].timestamp, this.mirror)
            }
            for (const ss of this.config.plugins || []) ss.onBuild && ss.onBuild(ws, {
              id: ns,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Ju(ss.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: ns,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), ns(this.iframe.contentDocument, ss.data.node.id);
        for (const {
            mutationInQueue: Ks,
            builtNode: bs
          }
          of Gs) this.attachDocumentToIframe(Ks, bs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Ks));
        const {
          documentElement: cs,
          head: Es
        } = this.iframe.contentDocument;
        this.insertStyleRules(cs, Es), us.forEach((ss => JK(ss))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(WE.FullsnapshotRebuilded, ss), ws || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ss, ws) {
        var Gs;
        const us = (ns = this.config.blockClass, [`.${ns} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var ns;
        if (this.config.pauseAnimation && us.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), us.length)
          if (this.usingVirtualDom) {
            const Gs = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Gs, pc(Gs, this.virtualDom.unserializedId)), ss.insertBefore(Gs, ws), Gs.rules.push({
              source: TE.StyleSheetRule,
              adds: us.map(((ss, ws) => ({
                rule: ss,
                index: ws
              })))
            })
          } else {
            const ns = document.createElement("style");
            ss.insertBefore(ns, ws);
            for (let ss = 0; ss < us.length; ss++) null == (Gs = ns.sheet) || Gs.insertRule(us[ss], ss)
          }
      }
      attachDocumentToIframe(ss, ws) {
        const Gs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          us = [],
          ns = new Set,
          cs = (ss, cs) => {
            "DIALOG" === ss.nodeName && ns.add(ss), this.collectIframeAndAttachDocument(us, ss);
            const Es = Gs.getMeta(ss);
            if ((null == Es ? void 0 : Es.type) === VE.Element && "HTML" === (null == Es ? void 0 : Es.tagName.toUpperCase())) {
              const {
                documentElement: ss,
                head: Gs
              } = ws.contentDocument;
              this.insertStyleRules(ss, Gs)
            }
            if (!this.usingVirtualDom)
              for (const ws of this.config.plugins || []) ws.onBuild && ws.onBuild(ss, {
                id: cs,
                replayer: this
              })
          };
        Eu(ss.node, {
          doc: ws.contentDocument,
          mirror: Gs,
          hackCss: !0,
          skipChild: !1,
          afterAppend: cs,
          cache: this.cache
        }), cs(ws.contentDocument, ss.node.id);
        for (const {
            mutationInQueue: Es,
            builtNode: Ks
          }
          of us) this.attachDocumentToIframe(Es, Ks), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Es));
        ns.forEach((ss => JK(ss)))
      }
      collectIframeAndAttachDocument(ss, ws) {
        if (CE(ws, this.mirror)) {
          const Gs = this.newDocumentQueue.find((ss => ss.parentId === this.mirror.getId(ws)));
          Gs && ss.push({
            mutationInQueue: Gs,
            builtNode: ws
          })
        }
      }
      waitForStylesheetLoad() {
        var ss;
        const ws = null == (ss = this.iframe.contentDocument) ? void 0 : ss.head;
        if (ws) {
          const ss = new Set;
          let Gs, us = this.service.state;
          const ns = () => {
            us = this.service.state
          };
          this.emitter.on(WE.Start, ns), this.emitter.on(WE.Pause, ns);
          const cs = () => {
            this.emitter.off(WE.Start, ns), this.emitter.off(WE.Pause, ns)
          };
          ws.querySelectorAll('link[rel="stylesheet"]').forEach((ws => {
            ws.sheet || (ss.add(ws), ws.addEventListener("load", (() => {
              ss.delete(ws), 0 === ss.size && -1 !== Gs && (us.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(WE.LoadStylesheetEnd), Gs && clearTimeout(Gs), cs())
            })))
          })), ss.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(WE.LoadStylesheetStart), Gs = setTimeout((() => {
            us.matches("playing") && this.play(this.getCurrentTime()), Gs = -1, cs()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ss = [];
        for (const ws of this.service.state.context.events)
          if (ws.type === HE.IncrementalSnapshot && ws.data.source === TE.CanvasMutation) {
            ss.push(this.deserializeAndPreloadCanvasEvents(ws.data, ws));
            ("commands" in ws.data ? ws.data.commands : [ws.data]).forEach((ss => {
              this.preloadImages(ss, ws)
            }))
          } return Promise.all(ss)
      }
      preloadImages(ss, ws) {
        if ("drawImage" === ss.property && "string" === typeof ss.args[0] && !this.imageMap.has(ws)) {
          const ss = document.createElement("canvas"),
            ws = ss.getContext("2d"),
            Gs = null == ws ? void 0 : ws.createImageData(ss.width, ss.height);
          null == ws || ws.putImageData(Gs, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ss, ws) {
        if (!this.canvasEventMap.has(ws)) {
          const Gs = {
            isUnchanged: !0
          };
          if ("commands" in ss) {
            const us = await Promise.all(ss.commands.map((async ss => {
              const ws = await Promise.all(ss.args.map(GK(this.imageMap, null, Gs)));
              return {
                ...ss,
                args: ws
              }
            })));
            !1 === Gs.isUnchanged && this.canvasEventMap.set(ws, {
              ...ss,
              commands: us
            })
          } else {
            const us = await Promise.all(ss.args.map(GK(this.imageMap, null, Gs)));
            !1 === Gs.isUnchanged && this.canvasEventMap.set(ws, {
              ...ss,
              args: us
            })
          }
        }
      }
      applyIncremental(ss, ws) {
        var Gs, us, ns;
        const {
          data: cs
        } = ss;
        switch (cs.source) {
          case TE.Mutation:
            try {
              this.applyMutation(cs, ws)
            } catch (Es) {
              this.warn(`Exception in mutation ${Es.message||Es}`, cs)
            }
            break;
          case TE.Drag:
          case TE.TouchMove:
          case TE.MouseMove:
            if (ws) {
              const ss = cs.positions[cs.positions.length - 1];
              this.mousePos = {
                x: ss.x,
                y: ss.y,
                id: ss.id,
                debugData: cs
              }
            } else cs.positions.forEach((Gs => {
              const us = {
                doAction: () => {
                  this.moveAndHover(Gs.x, Gs.y, Gs.id, ws, cs)
                },
                delay: Gs.timeOffset + ss.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(us)
            })), this.timer.addAction({
              doAction() {},
              delay: ss.delay - (null == (Gs = cs.positions[0]) ? void 0 : Gs.timeOffset)
            });
            break;
          case TE.MouseInteraction: {
            if (-1 === cs.id) break;
            const ss = new Event(Is(hE[cs.type])),
              Gs = this.mirror.WEs(cs.id);
            if (!Gs) return this.debugNodeNotFound(cs, cs.id);
            this.emitter.emit(WE.MouseInteraction, {
              type: cs.type,
              target: Gs
            });
            const {
              triggerFocus: us
            } = this.config;
            switch (cs.type) {
              case hE.Blur:
                "blur" in Gs && Gs.blur();
                break;
              case hE.Focus:
                us && Gs.focus && Gs.focus({
                  preventScroll: !0
                });
                break;
              case hE.Click:
              case hE.TouchStart:
              case hE.TouchEnd:
              case hE.MouseDown:
              case hE.MouseUp:
                ws ? (cs.type === hE.TouchStart ? this.touchActive = !0 : cs.type === hE.TouchEnd && (this.touchActive = !1), cs.type === hE.MouseDown ? this.lastMouseDownEvent = [Gs, ss] : cs.type === hE.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: cs.x || 0,
                  y: cs.y || 0,
                  id: cs.id,
                  debugData: cs
                }) : (cs.type === hE.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(cs.x || 0, cs.y || 0, cs.id, ws, cs), cs.type === hE.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : cs.type === hE.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : cs.type === hE.TouchEnd ? this.mouse.classList.remove("touch-active") : Gs.dispatchEvent(ss));
                break;
              case hE.TouchCancel:
                ws ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Gs.dispatchEvent(ss)
            }
            break
          }
          case TE.Scroll:
            if (-1 === cs.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.WEs(cs.id);
              if (!ss) return this.debugNodeNotFound(cs, cs.id);
              ss.scrollData = cs;
              break
            }
            this.applyScroll(cs, ws);
            break;
          case TE.ViewportResize:
            this.emitter.emit(WE.Resize, {
              width: cs.width,
              height: cs.height
            });
            break;
          case TE.Input:
            if (-1 === cs.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.WEs(cs.id);
              if (!ss) return this.debugNodeNotFound(cs, cs.id);
              ss.inputData = cs;
              break
            }
            this.applyInput(cs);
            break;
          case TE.MediaInteraction: {
            const ws = this.usingVirtualDom ? this.virtualDom.mirror.WEs(cs.id) : this.mirror.WEs(cs.id);
            if (!ws) return this.debugNodeNotFound(cs, cs.id);
            const Gs = ws,
              {
                events: us
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Gs,
              timeOffset: ss.timestamp - us[0].timestamp,
              mutation: cs
            });
            break
          }
          case TE.StyleSheetRule:
          case TE.StyleDeclaration:
            this.usingVirtualDom ? cs.styleId ? this.constructedStyleMutations.push(cs) : cs.id && (null == (us = this.virtualDom.mirror.WEs(cs.id)) || us.rules.push(cs)) : this.applyStyleSheetMutation(cs);
            break;
          case TE.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const ws = this.virtualDom.mirror.WEs(cs.id);
              if (!ws) return this.debugNodeNotFound(cs, cs.id);
              ws.canvasMutations.push({
                event: ss,
                mutation: cs
              })
            } else {
              const ws = this.mirror.WEs(cs.id);
              if (!ws) return this.debugNodeNotFound(cs, cs.id);
              cK({
                event: ss,
                mutation: cs,
                target: ws,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case TE.Font:
            try {
              const ss = new FontFace(cs.family, cs.buffer ? new Uint8Array(JSON.parse(cs.fontSource)) : cs.fontSource, cs.descriptors);
              null == (ns = this.iframe.contentDocument) || ns.fonts.add(ss)
            } catch (Es) {
              this.warn(Es)
            }
            break;
          case TE.Selection:
            if (ws) {
              this.lastSelectionData = cs;
              break
            }
            this.applySelection(cs);
            break;
          case TE.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(cs) : this.applyAdoptedStyleSheet(cs)
        }
      }
      applyMutation(ss, ws) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && ws && (this.usingVirtualDom = !0, Vc(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const bs in this.legacy_missingNodeRetryMap) try {
            const ss = this.legacy_missingNodeRetryMap[bs],
              ws = Wc(ss.node, this.virtualDom, this.mirror);
            ws && (ss.node = ws)
          } catch (Ks) {
            this.warn(Ks)
          }
        const Gs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ss.removes = ss.removes.filter((ws => !!Gs.WEs(ws.id) || (this.warnNodeNotFound(ss, ws.id), !1))), ss.removes.forEach((ws => {
          var us;
          const ns = Gs.WEs(ws.id);
          if (!ns) return;
          let cs = Gs.WEs(ws.parentId);
          if (!cs) return this.warnNodeNotFound(ss, ws.parentId);
          if (ws.isShadow && rE(cs) && (cs = cs.shadowRoot), Gs.removeNodeFromMap(ns), cs) try {
            cs.removeChild(ns), this.usingVirtualDom && "#text" === ns.nodeName && "STYLE" === cs.nodeName && (null == (us = cs.rules) ? void 0 : us.length) > 0 && (cs.rules = [])
          } catch (Ks) {
            if (!(Ks instanceof DOMException)) throw Ks;
            this.warn("parent could not remove child in mutation", cs, ns, ss)
          }
        }));
        const us = {
            ...this.legacy_missingNodeRetryMap
          },
          ns = [],
          cs = ss => {
            var ws, cs;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Es = Gs.WEs(ss.parentId);
            if (!Es) return ss.node.type === VE.Document ? this.newDocumentQueue.push(ss) : ns.push(ss);
            ss.node.isShadow && (rE(Es) || Es.attachShadow({
              mode: "open"
            }), Es = Es.shadowRoot);
            let Ks = null,
              bs = null;
            if (ss.previousId && (Ks = Gs.WEs(ss.previousId)), ss.nextId && (bs = Gs.WEs(ss.nextId)), (ss => {
                let ws = null;
                return ss.nextId && (ws = Gs.WEs(ss.nextId)), null !== ss.nextId && void 0 !== ss.nextId && -1 !== ss.nextId && !ws
              })(ss)) return ns.push(ss);
            if (ss.node.rootId && !Gs.WEs(ss.node.rootId)) return;
            const os = ss.node.rootId ? Gs.WEs(ss.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (CE(Es, Gs)) return void this.attachDocumentToIframe(ss, Es);
            const Zs = (ss, ws) => {
                if (!this.usingVirtualDom) {
                  JK(ss);
                  for (const Gs of this.config.plugins || []) Gs.onBuild && Gs.onBuild(ss, {
                    id: ws,
                    replayer: this
                  })
                }
              },
              Us = Eu(ss.node, {
                doc: os,
                mirror: Gs,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Zs
              });
            if (-1 === ss.previousId || -1 === ss.nextId) return void(us[ss.node.id] = {
              node: Us,
              mutation: ss
            });
            const Ps = Gs.getMeta(Es);
            if (Ps && Ps.type === VE.Element && ss.node.type === VE.Text) {
              const ss = Array.isArray(Es.childNodes) ? Es.childNodes : Array.from(Es.childNodes);
              if ("textarea" === Ps.tagName)
                for (const ws of ss) ws.nodeType === Es.TEXT_NODE && Es.removeChild(ws);
              else if ("style" === Ps.tagName && 1 === ss.length)
                for (const ws of ss) ws.nodeType !== Es.TEXT_NODE || Gs.hasNode(ws) || (Us.textContent = ws.textContent, Es.removeChild(ws))
            } else if ((null == Ps ? void 0 : Ps.type) === VE.Document) {
              const Gs = Es;
              ss.node.type === VE.DocumentType && (null == (ws = Gs.childNodes[0]) ? void 0 : ws.nodeType) === Node.DOCUMENT_TYPE_NODE && Gs.removeChild(Gs.childNodes[0]), "HTML" === Us.nodeName && Gs.documentElement && Gs.removeChild(Gs.documentElement)
            }
            if (Ks && Ks.nextSibling && Ks.nextSibling.parentNode ? Es.insertBefore(Us, Ks.nextSibling) : bs && bs.parentNode ? Es.contains(bs) ? Es.insertBefore(Us, bs) : Es.insertBefore(Us, null) : Es.appendChild(Us), Zs(Us, ss.node.id), this.usingVirtualDom && "#text" === Us.nodeName && "STYLE" === Es.nodeName && (null == (cs = Es.rules) ? void 0 : cs.length) > 0 && (Es.rules = []), CE(Us, this.mirror)) {
              const ss = this.mirror.getId(Us),
                ws = this.newDocumentQueue.find((ws => ws.parentId === ss));
              ws && (this.attachDocumentToIframe(ws, Us), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== ws)))
            }(ss.previousId || ss.nextId) && this.legacy_resolveMissingNode(us, Es, Us, ss)
          };
        ss.adds.forEach((ss => {
          cs(ss)
        }));
        const Es = Date.now();
        for (; ns.length;) {
          const ss = ME(ns);
          if (ns.length = 0, Date.now() - Es > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ss);
            break
          }
          for (const ws of ss) {
            Gs.WEs(ws.value.parentId) ? lE(ws, (ss => {
              cs(ss)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", ws)
          }
        }
        Object.keys(us).length && Object.assign(this.legacy_missingNodeRetryMap, us), FE(ss.texts).forEach((ws => {
          var us;
          const ns = Gs.WEs(ws.id);
          if (!ns) {
            if (ss.removes.find((ss => ss.id === ws.id))) return;
            return this.warnNodeNotFound(ss, ws.id)
          }
          const cs = ns.parentElement;
          if (ws.value && cs && "STYLE" === cs.tagName ? ns.textContent = iG(ws.value, this.cache) : ns.textContent = ws.value, this.usingVirtualDom) {
            const ss = ns.parentNode;
            (null == (us = null == ss ? void 0 : ss.rules) ? void 0 : us.length) > 0 && (ss.rules = [])
          }
        })), ss.attributes.forEach((ws => {
          var us;
          const ns = Gs.WEs(ws.id);
          if (!ns) {
            if (ss.removes.find((ss => ss.id === ws.id))) return;
            return this.warnNodeNotFound(ss, ws.id)
          }
          for (const ss in ws.attributes)
            if ("string" === typeof ss) {
              const Es = ws.attributes[ss];
              if (null === Es) ns.removeAttribute(ss), "open" === ss && KK(ns, ws);
              else if ("string" === typeof Es) try {
                if ("_cssText" === ss && ("LINK" === ns.nodeName || "STYLE" === ns.nodeName)) try {
                  const ss = Gs.getMeta(ns),
                    us = Eu({
                      ...ss,
                      attributes: {
                        ...ss.attributes,
                        ...ws.attributes
                      }
                    }, {
                      doc: ns.ownerDocument,
                      mirror: Gs,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ss.attributes, ws.attributes);
                  const cs = ns.nextSibling,
                    Es = ns.parentNode;
                  if (us && Es) {
                    Es.removeChild(ns), Es.insertBefore(us, cs), Gs.replace(ws.id, us);
                    break
                  }
                } catch (cs) {}
                if ("value" === ss && "TEXTAREA" === ns.nodeName) {
                  const ss = ns;
                  ss.childNodes.forEach((ws => ss.removeChild(ws)));
                  const ws = null == (us = ns.ownerDocument) ? void 0 : us.createTextNode(Es);
                  ws && ss.appendChild(ws)
                } else ns.setAttribute(ss, Es);
                "rr_open_mode" === ss && "DIALOG" === ns.nodeName && JK(ns, ws)
              } catch (Ks) {
                this.warn("An error occurred may due to the checkout feature.", Ks)
              } else if ("style" === ss) {
                const ss = Es,
                  ws = ns;
                for (const Gs in ss)
                  if (!1 === ss[Gs]) ws.style.removeProperty(Gs);
                  else if (ss[Gs] instanceof Array) {
                  const us = ss[Gs];
                  ws.style.setProperty(Gs, us[0], us[1])
                } else {
                  const us = ss[Gs];
                  ws.style.setProperty(Gs, us)
                }
              }
            }
        }))
      }
      applyScroll(ss, ws) {
        var Gs, us;
        const ns = this.mirror.WEs(ss.id);
        if (!ns) return this.debugNodeNotFound(ss, ss.id);
        const cs = this.mirror.getMeta(ns);
        if (ns === this.iframe.contentDocument) null == (Gs = this.iframe.contentWindow) || Gs.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: ws ? "auto" : "smooth"
        });
        else if ((null == cs ? void 0 : cs.type) === VE.Document) null == (us = ns.defaultView) || us.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: ws ? "auto" : "smooth"
        });
        else try {
          ns.scrollTo({
            top: ss.y,
            left: ss.x,
            behavior: ws ? "auto" : "smooth"
          })
        } catch (Es) {}
      }
      applyInput(ss) {
        const ws = this.mirror.WEs(ss.id);
        if (!ws) return this.debugNodeNotFound(ss, ss.id);
        try {
          ws.checked = ss.isChecked, ws.value = ss.text
        } catch (Gs) {}
      }
      applySelection(ss) {
        try {
          const ws = new Set,
            Gs = ss.Sq.map((ss => {
              let {
                start: Gs,
                startOffset: us,
                end: ns,
                endOffset: cs
              } = ss;
              const Es = this.mirror.WEs(Gs),
                Ks = this.mirror.WEs(ns);
              if (!Es || !Ks) return;
              const bs = new Range;
              bs.setStart(Es, us), bs.setEnd(Ks, cs);
              const os = Es.ownerDocument,
                Zs = null == os ? void 0 : os.getSelection();
              return Zs && ws.add(Zs), {
                range: bs,
                selection: Zs
              }
            }));
          ws.forEach((ss => ss.removeAllRanges())), Gs.forEach((ss => {
            var ws;
            return ss && (null == (ws = ss.selection) ? void 0 : ws.addRange(ss.range))
          }))
        } catch (ws) {}
      }
      applyStyleSheetMutation(ss) {
        var ws;
        let Gs = null;
        ss.styleId ? Gs = this.styleMirror.getStyle(ss.styleId) : ss.id && (Gs = (null == (ws = this.mirror.WEs(ss.id)) ? void 0 : ws.sheet) || null), Gs && (ss.source === TE.StyleSheetRule ? this.applyStyleSheetRule(ss, Gs) : ss.source === TE.StyleDeclaration && this.applyStyleDeclaration(ss, Gs))
      }
      applyStyleSheetRule(ss, ws) {
        var Gs, us, ns, cs;
        if (null == (Gs = ss.adds) || Gs.forEach((ss => {
            let {
              rule: Gs,
              index: us
            } = ss;
            try {
              if (Array.isArray(us)) {
                const {
                  positions: ss,
                  index: ns
                } = yE(us), cs = DE(ws.cssRules, ss);
                null == cs || cs.insertRule(Gs, ns)
              } else {
                const ss = void 0 === us ? void 0 : Math.min(us, ws.cssRules.length);
                null == ws || ws.insertRule(Gs, ss)
              }
            } catch (ns) {}
          })), null == (us = ss.removes) || us.forEach((ss => {
            let {
              index: Gs
            } = ss;
            try {
              if (Array.isArray(Gs)) {
                const {
                  positions: ss,
                  index: us
                } = yE(Gs), ns = DE(ws.cssRules, ss);
                null == ns || ns.deleteRule(us || 0)
              } else null == ws || ws.deleteRule(Gs)
            } catch (us) {}
          })), "string" === typeof ss.replace) try {
          null == (ns = ws.replace) || ns.call(ws, ss.replace)
        } catch (Es) {}
        if ("string" === typeof ss.replaceSync) try {
          null == (cs = ws.replaceSync) || cs.call(ws, ss.replaceSync)
        } catch (Es) {}
      }
      applyStyleDeclaration(ss, ws) {
        if (ss.set) {
          const Gs = DE(ws.rules, ss.index);
          (null == Gs ? void 0 : Gs.style) && Gs.style.setProperty(ss.set.property, ss.set.value, ss.set.priority)
        }
        if (ss.remove) {
          const Gs = DE(ws.rules, ss.index);
          (null == Gs ? void 0 : Gs.style) && Gs.style.removeProperty(ss.remove.property)
        }
      }
      applyAdoptedStyleSheet(ss) {
        var ws;
        const Gs = this.mirror.WEs(ss.id);
        if (!Gs) return;
        null == (ws = ss.styles) || ws.forEach((ss => {
          var ws;
          let us = null,
            ns = null;
          if (rE(Gs) ? ns = (null == (ws = Gs.ownerDocument) ? void 0 : ws.defaultView) || null : "#document" === Gs.nodeName && (ns = Gs.defaultView), ns) try {
            us = new ns.CSSStyleSheet, this.styleMirror.add(us, ss.styleId), this.applyStyleSheetRule({
              source: TE.StyleSheetRule,
              adds: ss.rules
            }, us)
          } catch (cs) {}
        }));
        let us = 0;
        const ns = (ss, ws) => {
          const Gs = ws.map((ss => this.styleMirror.getStyle(ss))).filter((ss => null !== ss));
          rE(ss) ? ss.shadowRoot.adoptedStyleSheets = Gs : "#document" === ss.nodeName && (ss.adoptedStyleSheets = Gs), Gs.length !== ws.length && us < 10 && (setTimeout((() => ns(ss, ws)), 0 + 100 * us), us++)
        };
        ns(Gs, ss.styleIds)
      }
      legacy_resolveMissingNode(ss, ws, Gs, us) {
        const {
          previousId: ns,
          nextId: cs
        } = us, Es = ns && ss[ns], Ks = cs && ss[cs];
        if (Es) {
          const {
            node: us,
            mutation: ns
          } = Es;
          ws.insertBefore(us, Gs), delete ss[ns.node.id], delete this.legacy_missingNodeRetryMap[ns.node.id], (ns.previousId || ns.nextId) && this.legacy_resolveMissingNode(ss, ws, us, ns)
        }
        if (Ks) {
          const {
            node: us,
            mutation: ns
          } = Ks;
          ws.insertBefore(us, Gs.nextSibling), delete ss[ns.node.id], delete this.legacy_missingNodeRetryMap[ns.node.id], (ns.previousId || ns.nextId) && this.legacy_resolveMissingNode(ss, ws, us, ns)
        }
      }
      moveAndHover(ss, ws, Gs, us, ns) {
        const cs = this.mirror.WEs(Gs);
        if (!cs) return this.debugNodeNotFound(ns, Gs);
        const Es = gE(cs, this.iframe),
          Ks = ss * Es.absoluteScale + Es.x,
          bs = ws * Es.absoluteScale + Es.y;
        this.mouse.style.left = `${Ks}px`, this.mouse.style.top = `${bs}px`, us || this.drawMouseTail({
          x: Ks,
          y: bs
        }), this.hoverElements(cs)
      }
      drawMouseTail(ss) {
        if (!this.mouseTail) return;
        const {
          lineCap: ws,
          lineWidth: Gs,
          strokeStyle: us,
          duration: ns
        } = !0 === this.config.mouseTail ? oK : Object.assign({}, oK, this.config.mouseTail), cs = () => {
          if (!this.mouseTail) return;
          const ss = this.mouseTail.getContext("2d");
          ss && this.tailPositions.length && (ss.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ss.beginPath(), ss.lineWidth = Gs, ss.lineCap = ws, ss.strokeStyle = us, ss.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ws => ss.lineTo(ws.x, ws.y))), ss.stroke())
        };
        this.tailPositions.push(ss), cs(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((ws => ws !== ss)), cs()
        }), ns / this.speedService.state.context.timer.speed)
      }
      hoverElements(ss) {
        var ws;
        null == (ws = this.lastHoveredRootNode || this.iframe.contentDocument) || ws.querySelectorAll(".\\:hover").forEach((ss => {
          ss.classList.remove(":hover")
        })), this.lastHoveredRootNode = ss.getRootNode();
        let Gs = ss;
        for (; Gs;) Gs.classList && Gs.classList.add(":hover"), Gs = Gs.parentElement
      }
      isUserInteraction(ss) {
        return ss.type === HE.IncrementalSnapshot && (ss.data.source > TE.Mutation && ss.data.source <= TE.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(WE.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ss, ws) {
        this.warn(`Node with id '${ws}' not found. `, ss)
      }
      warnCanvasMutationFailed(ss, ws) {
        this.warn("Has error on canvas update", ws, "canvas mutation:", ss)
      }
      debugNodeNotFound(ss, ws) {
        this.debug(`Node with id '${ws}' not found. `, ss)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          this.config.logger.warn(bK, ...ws)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          this.config.logger.log(bK, ...ws)
        }
      }
    }
    const {
      addCustomEvent: PK
    } = HJ, {
      freezePage: xK
    } = HJ, {
      takeFullSnapshot: qK
    } = HJ
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);