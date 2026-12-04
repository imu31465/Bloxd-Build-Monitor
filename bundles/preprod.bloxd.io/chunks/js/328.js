/*! For license information please see d74n7s.328.5806c887.chunk.js.LICENSE.txt */
export const id = 328;
export const ids = [328];
export const modules = {
  44239: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => TB,
      c: () => yB,
      e: () => ZB,
      f: () => NY
    });
    var fs, Bs = Object.defineProperty,
      Gs = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? Bs(ss, ds, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xs
      }) : ss[ds] = xs)(ss, "symbol" !== typeof ds ? ds + "" : ds, xs),
      Ys = Object.defineProperty,
      Xs = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? Ys(ss, ds, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xs
      }) : ss[ds] = xs)(ss, "symbol" !== typeof ds ? ds + "" : ds, xs),
      rs = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(rs || {});
    const Es = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      qs = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Ns = {},
      Ks = {};

    function ws(ss) {
      if (Ns[ss]) return Ns[ss];
      const ds = globalThis[ss],
        xs = ds.prototype,
        fs = ss in Es ? Es[ss] : void 0,
        Bs = Boolean(fs && fs.every((ss => {
          var ds, fs;
          return Boolean(null == (fs = null == (ds = Object.getOwnPropertyDescriptor(xs, ss)) ? void 0 : ds.get) ? void 0 : fs.toString().includes("[native code]"))
        }))),
        Gs = ss in qs ? qs[ss] : void 0,
        Ys = Boolean(Gs && Gs.every((ss => {
          var ds;
          return "function" === typeof xs[ss] && (null == (ds = xs[ss]) ? void 0 : ds.toString().includes("[native code]"))
        })));
      if (Bs && Ys && !globalThis.Zone) return Ns[ss] = ds.prototype, ds.prototype;
      try {
        const fs = document.createElement("iframe");
        fs.style.display = "none", document.body.appendChild(fs);
        const Bs = fs.contentWindow;
        if (!Bs) return ds.prototype;
        const Gs = Bs[ss].prototype;
        if (!Gs) return fs.remove(), xs;
        const Ys = navigator.userAgent;
        return Ys.includes("Safari") && !Ys.includes("Chrome") ? (fs.classList.add("rr-block"), fs.setAttribute("__rrwebUntaintedMutationObserver", ""), Ks[ss] = () => fs.remove()) : fs.remove(), Ns[ss] = Gs
      } catch {
        return xs
      }
    }
    const Ls = {};

    function Vs(ss, ds, xs) {
      var fs, Bs;
      const Gs = null == (fs = Ls[ss]) ? void 0 : fs[xs];
      if (Gs) return Gs.call(ds);
      const Ys = ws(ss),
        Xs = null == (Bs = Object.getOwnPropertyDescriptor(Ys, xs)) ? void 0 : Bs.get;
      return Xs ? ((Ls[ss] || (Ls[ss] = {}))[xs] = Xs, Xs.call(ds)) : ds[xs]
    }
    const Fs = {};

    function is(ss, ds, xs) {
      const fs = `${ss}.${String(xs)}`;
      if (Fs[fs]) return Fs[fs].bind(ds);
      const Bs = ws(ss)[xs];
      return "function" !== typeof Bs ? ds[xs] : (Fs[fs] = Bs, Bs.bind(ds))
    }
    let Os = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Os = () => (new Date).getTime());
    const ps = {
      ownerDocument: function(ss) {
        return Vs("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return Vs("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return Vs("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return Vs("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return Vs("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return Vs("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return Vs("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return Vs("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return Vs("Node", ss, "previousSibling")
      },
      contains: function(ss, ds) {
        return is("Node", ss, "contains")(ds)
      },
      getRootNode: function(ss) {
        return is("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? Vs("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? Vs("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, ds) {
        return Vs("Element", ss, "querySelector")(ds)
      },
      querySelectorAll: function(ss, ds) {
        return Vs("Element", ss, "querySelectorAll")(ds)
      },
      nowTimestamp: Os,
      mutationObserverCtor: function() {
        return [ws("MutationObserver").constructor, Ks.MutationObserver ?? (() => {})]
      },
      patch: function(ss, ds, xs) {
        try {
          if (!(ds in ss)) return () => {};
          const fs = ss[ds],
            Bs = xs(fs);
          return "function" === typeof Bs && (Bs.prototype = Bs.prototype || {}, Object.defineProperties(Bs, {
            __rrweb_original__: {
              enumerable: !1,
              value: fs
            }
          })), ss[ds] = Bs, () => {
            ss[ds] = fs
          }
        } catch {
          return () => {}
        }
      }
    };

    function us(ss) {
      return ss.nodeType === ss.ELEMENT_NODE
    }

    function gs(ss) {
      const ds = ss && "host" in ss && "mode" in ss && ps.host(ss) || null;
      return Boolean(ds && "shadowRoot" in ds && ps.shadowRoot(ds) === ss)
    }

    function es(ss) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ss)
    }

    function Rs(ss) {
      try {
        const xs = ss.rules || ss.cssRules;
        if (!xs) return null;
        let fs = ss.href;
        !fs && ss.ownerNode && (fs = ss.ownerNode.baseURI);
        const Bs = Array.from(xs, (ss => Ss(ss, fs))).join("");
        return (ds = Bs).includes(" background-clip: text;") && !ds.includes(" -webkit-background-clip: text;") && (ds = ds.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ds
      } catch (xs) {
        return null
      }
      var ds
    }

    function Ss(ss, ds) {
      if (function(ss) {
          return "styleSheet" in ss
        }(ss)) {
        let ds;
        try {
          ds = Rs(ss.styleSheet) || function(ss) {
            const {
              cssText: ds
            } = ss;
            if (ds.split('"').length < 3) return ds;
            const xs = ["@import", `url(${JSON.stringify(ss.href)})`];
            return "" === ss.layerName ? xs.push("layer") : ss.layerName && xs.push(`layer(${ss.layerName})`), ss.supportsText && xs.push(`supports(${ss.supportsText})`), ss.media.length && xs.push(ss.media.mediaText), xs.join(" ") + ";"
          }(ss)
        } catch (xs) {
          ds = ss.cssText
        }
        return ss.styleSheet.href ? zs(ds, ss.styleSheet.href) : ds
      } {
        let xs = ss.cssText;
        return function(ss) {
          return "selectorText" in ss
        }(ss) && ss.selectorText.includes(":") && (xs = function(ss) {
          const ds = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ss.replace(ds, "$1\\$2")
        }(xs)), ds ? zs(xs, ds) : xs
      }
    }
    class bs {
      constructor() {
        Xs(this, "idNodeMap", new Map), Xs(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var ds;
        if (!ss) return -1;
        return (null == (ds = this.getMeta(ss)) ? void 0 : ds.id) ?? -1
      }
      dGs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const ds = this.getId(ss);
        this.idNodeMap.delete(ds), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, ds) {
        const xs = ds.id;
        this.idNodeMap.set(xs, ss), this.nodeMetaMap.set(ss, ds)
      }
      replace(ss, ds) {
        const xs = this.dGs(ss);
        if (xs) {
          const ss = this.nodeMetaMap.get(xs);
          ss && this.nodeMetaMap.set(ds, ss)
        }
        this.idNodeMap.set(ss, ds)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Ws() {
      return new bs
    }

    function cs(ss) {
      let {
        element: ds,
        maskInputOptions: xs,
        tagName: fs,
        type: Bs,
        value: Gs,
        maskInputFn: Ys
      } = ss, Xs = Gs || "";
      const rs = Bs && Hs(Bs);
      return (xs[fs.toLowerCase()] || rs && xs[rs]) && (Xs = Ys ? Ys(Xs, ds) : "*".repeat(Xs.length)), Xs
    }

    function Hs(ss) {
      return ss.toLowerCase()
    }
    const vs = "__rrweb_original__";

    function Us(ss) {
      const ds = ss.type;
      return ss.hasAttribute("data-rr-is-password") ? "password" : ds ? Hs(ds) : null
    }

    function Ts(ss, ds) {
      let xs;
      try {
        xs = new URL(ss, ds ?? window.location.href)
      } catch (Bs) {
        return null
      }
      const fs = xs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == fs ? void 0 : fs[1]) ?? null
    }
    const ys = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Zs = /^(?:[a-z+]+:)?\/\//i,
      Cs = /^www\..*/i,
      As = /^(data:)([^,]*),(.*)/i;

    function zs(ss, ds) {
      return (ss || "").replace(ys, ((ss, xs, fs, Bs, Gs, Ys) => {
        const Xs = fs || Gs || Ys,
          rs = xs || Bs || "";
        if (!Xs) return ss;
        if (Zs.test(Xs) || Cs.test(Xs)) return `url(${rs}${Xs}${rs})`;
        if (As.test(Xs)) return `url(${rs}${Xs}${rs})`;
        if ("/" === Xs[0]) return `url(${rs}${function(ss){let ds="";return ds=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],ds=ds.split("?")[0],ds}(ds)+Xs}${rs})`;
        const Es = Xs.split("#")[0],
          qs = Xs.substring(Es.length),
          Ns = ds.split("#")[0].split("/"),
          Ks = Es.split("/");
        Ns.pop();
        for (const ds of Ks) "." !== ds && (".." === ds ? Ns.pop() : Ns.push(ds));
        return `url(${rs}${Ns.join("/")}${qs}${rs})`
      }))
    }
    const as = "(?:/\\*[^*]*\\*/)|[\\s;]",
      ls = new RegExp(`${as}|\\b(0)px?`, "g"),
      os = new RegExp(as, "g");

    function ms(ss) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ss.replace(os, "") : ss.replace(ls, "$1")
    }

    function Is(ss, ds) {
      return function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = Array.from(ds.childNodes),
          Bs = [];
        let Gs = 0;
        if (fs.length > 1 && ss && "string" === typeof ss) {
          let ds = ms(ss, xs);
          const Ys = ds.length / ss.length;
          for (let Xs = 1; Xs < fs.length; Xs++)
            if (fs[Xs].textContent && "string" === typeof fs[Xs].textContent) {
              const rs = ms(fs[Xs].textContent, xs),
                Es = 100;
              let qs = 3;
              for (; qs < rs.length && (rs[qs].match(/[a-zA-Z0-9]/) || -1 !== rs.indexOf(rs.substring(0, qs), 1)); qs++);
              for (; qs < rs.length; qs++) {
                let Ns = rs.substring(0, qs),
                  Ks = ds.split(Ns),
                  ws = -1;
                if (2 === Ks.length) ws = Ks[0].length;
                else if (Ks.length > 2 && "" === Ks[0] && "" !== fs[Xs - 1].textContent) ws = ds.indexOf(Ns, 1);
                else if (1 === Ks.length) {
                  if (Ns = Ns.substring(0, Ns.length - 1), Ks = ds.split(Ns), Ks.length <= 1) return Bs.push(ss), Bs;
                  qs = Es + 1
                } else qs === rs.length - 1 && (ws = ds.indexOf(Ns));
                if (Ks.length >= 2 && qs > Es) {
                  const ss = fs[Xs - 1].textContent;
                  if (ss && "string" === typeof ss) {
                    const xs = ms(ss).length;
                    ws = ds.indexOf(Ns, xs)
                  } - 1 === ws && (ws = Ks[0].length)
                }
                if (-1 !== ws) {
                  let Xs = Math.floor(ws / Ys);
                  for (; Xs > 0 && Xs < ss.length;) {
                    if (Gs += 1, Gs > 50 * fs.length) return Bs.push(ss), Bs;
                    const rs = ms(ss.substring(0, Xs), xs);
                    if (rs.length === ws) {
                      Bs.push(ss.substring(0, Xs)), ss = ss.substring(Xs), ds = ds.substring(ws);
                      break
                    }
                    rs.length < ws ? Xs += Math.max(1, Math.floor((ws - rs.length) / Ys)) : Xs -= Math.max(1, Math.floor((rs.length - ws) * Ys))
                  }
                  break
                }
              }
            }
        }
        return Bs.push(ss), Bs
      }(ss, ds).join("/* rr_split */")
    }
    let Qs = 1;
    const ks = new RegExp("[^a-z0-9-_:]");

    function Ps() {
      return Qs++
    }
    let ns, Ms;
    const ts = /^[^ \t\n\r\u000c]+/,
      hs = /^[, \t\n\r\u000c]+/;
    const Ds = new WeakMap;

    function sj(ss, ds) {
      return ds && "" !== ds.trim() ? dj(ss, ds) : ds
    }

    function jj(ss) {
      return Boolean("svg" === ss.tagName || ss.ownerSVGElement)
    }

    function dj(ss, ds) {
      let xs = Ds.get(ss);
      if (xs || (xs = ss.createElement("a"), Ds.set(ss, xs)), ds) {
        if (ds.startsWith("blob:") || ds.startsWith("data:")) return ds
      } else ds = "";
      return xs.setAttribute("href", ds), xs.href
    }

    function xj(ss, ds, xs, fs) {
      return fs ? "src" === xs || "href" === xs && ("use" !== ds || "#" !== fs[0]) || "xlink:href" === xs && "#" !== fs[0] || "background" === xs && ["table", "td", "th"].includes(ds) ? sj(ss, fs) : "srcset" === xs ? function(ss, ds) {
        if ("" === ds.trim()) return ds;
        let xs = 0;

        function fs(ss) {
          let fs;
          const Bs = ss.exec(ds.substring(xs));
          return Bs ? (fs = Bs[0], xs += fs.length, fs) : ""
        }
        const Bs = [];
        for (; fs(hs), !(xs >= ds.length);) {
          let Gs = fs(ts);
          if ("," === Gs.slice(-1)) Gs = sj(ss, Gs.substring(0, Gs.length - 1)), Bs.push(Gs);
          else {
            let fs = "";
            Gs = sj(ss, Gs);
            let Ys = !1;
            for (;;) {
              const ss = ds.charAt(xs);
              if ("" === ss) {
                Bs.push((Gs + fs).trim());
                break
              }
              if (Ys) ")" === ss && (Ys = !1);
              else {
                if ("," === ss) {
                  xs += 1, Bs.push((Gs + fs).trim());
                  break
                }
                "(" === ss && (Ys = !0)
              }
              fs += ss, xs += 1
            }
          }
        }
        return Bs.join(", ")
      }(ss, fs) : "style" === xs ? zs(fs, dj(ss)) : "object" === ds && "data" === xs ? sj(ss, fs) : fs : fs
    }

    function fj(ss, ds, xs) {
      return ["video", "audio"].includes(ss) && "autoplay" === Hs(ds)
    }

    function Jj(ss, ds, xs) {
      if (!ss) return !1;
      if (ss.nodeType !== ss.ELEMENT_NODE) return !!xs && Jj(ps.parentNode(ss), ds, xs);
      for (let fs = ss.classList.length; fs--;) {
        const xs = ss.classList[fs];
        if (ds.test(xs)) return !0
      }
      return !!xs && Jj(ps.parentNode(ss), ds, xs)
    }

    function Bj(ss, ds, xs, fs) {
      let Bs;
      if (us(ss)) {
        if (Bs = ss, !ps.childNodes(Bs).length) return !1
      } else {
        if (null === ps.parentElement(ss)) return !1;
        Bs = ps.parentElement(ss)
      }
      try {
        if ("string" === typeof ds) {
          if (fs) {
            if (Bs.closest(`.${ds}`)) return !0
          } else if (Bs.classList.contains(ds)) return !0
        } else if (Jj(Bs, ds, fs)) return !0;
        if (xs)
          if (fs) {
            if (Bs.closest(xs)) return !0
          } else if (Bs.matches(xs)) return !0
      } catch (Gs) {}
      return !1
    }

    function Gj(ss, ds) {
      const {
        doc: xs,
        mirror: fs,
        blockClass: Bs,
        blockSelector: Gs,
        needsMask: Ys,
        inlineStylesheet: Xs,
        maskInputOptions: Es = {},
        maskTextFn: qs,
        maskInputFn: Ns,
        dataURLOptions: Ks = {},
        inlineImages: ws,
        recordCanvas: Ls,
        keepIframeSrcFn: Vs,
        newlyAddedElement: Fs = !1,
        cssCaptured: is = !1
      } = ds, Os = function(ss, ds) {
        if (!ds.hasNode(ss)) return;
        const xs = ds.getId(ss);
        return 1 === xs ? void 0 : xs
      }(xs, fs);
      switch (ss.nodeType) {
        case ss.DOCUMENT_NODE:
          return "CSS1Compat" !== ss.compatMode ? {
            type: rs.Document,
            childNodes: [],
            compatMode: ss.compatMode
          } : {
            type: rs.Document,
            childNodes: []
          };
        case ss.DOCUMENT_TYPE_NODE:
          return {
            type: rs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: Os
          };
        case ss.ELEMENT_NODE:
          return function(ss, ds) {
            const {
              doc: xs,
              blockClass: fs,
              blockSelector: Bs,
              inlineStylesheet: Gs,
              maskInputOptions: Ys = {},
              maskInputFn: Xs,
              dataURLOptions: Es = {},
              inlineImages: qs,
              recordCanvas: Ns,
              keepIframeSrcFn: Ks,
              newlyAddedElement: ws = !1,
              rootId: Ls
            } = ds, Vs = function(ss, ds, xs) {
              try {
                if ("string" === typeof ds) {
                  if (ss.classList.contains(ds)) return !0
                } else
                  for (let xs = ss.classList.length; xs--;) {
                    const fs = ss.classList[xs];
                    if (ds.test(fs)) return !0
                  }
                if (xs) return ss.matches(xs)
              } catch (fs) {}
              return !1
            }(ss, fs, Bs), Fs = function(ss) {
              if (ss instanceof HTMLFormElement) return "form";
              const ds = Hs(ss.tagName);
              return ks.test(ds) ? "div" : ds
            }(ss);
            let is = {};
            const Os = ss.attributes.length;
            for (let rs = 0; rs < Os; rs++) {
              const ds = ss.attributes[rs];
              fj(Fs, ds.name, ds.value) || (is[ds.name] = xj(xs, Fs, Hs(ds.name), ds.value))
            }
            if ("link" === Fs && Gs) {
              const ds = Array.from(xs.styleSheets).find((ds => ds.href === ss.href));
              let fs = null;
              ds && (fs = Rs(ds)), fs && (delete is.rel, delete is.href, is._cssText = fs)
            }
            if ("style" === Fs && ss.sheet) {
              let ds = Rs(ss.sheet);
              ds && (ss.childNodes.length > 1 && (ds = Is(ds, ss)), is._cssText = ds)
            }
            if (["input", "textarea", "select"].includes(Fs)) {
              const ds = ss.value,
                xs = ss.checked;
              "radio" !== is.type && "checkbox" !== is.type && "submit" !== is.type && "button" !== is.type && ds ? is.value = cs({
                element: ss,
                type: Us(ss),
                tagName: Fs,
                value: ds,
                maskInputOptions: Ys,
                maskInputFn: Xs
              }) : xs && (is.checked = xs)
            }
            "option" === Fs && (ss.selected && !Ys.select ? is.selected = !0 : delete is.selected);
            "dialog" === Fs && ss.open && (is.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Fs && Ns)
              if ("2d" === ss.__context)(function(ss) {
                const ds = ss.getContext("2d");
                if (!ds) return !0;
                for (let xs = 0; xs < ss.width; xs += 50)
                  for (let fs = 0; fs < ss.height; fs += 50) {
                    const Bs = ds.getImageData,
                      Gs = vs in Bs ? Bs[vs] : Bs;
                    if (new Uint32Array(Gs.call(ds, xs, fs, Math.min(50, ss.width - xs), Math.min(50, ss.height - fs)).data.buffer).some((ss => 0 !== ss))) return !1
                  }
                return !0
              })(ss) || (is.rr_dataURL = ss.toDataURL(Es.type, Es.quality));
              else if (!("__context" in ss)) {
              const ds = ss.toDataURL(Es.type, Es.quality),
                fs = xs.createElement("canvas");
              fs.width = ss.width, fs.height = ss.height;
              ds !== fs.toDataURL(Es.type, Es.quality) && (is.rr_dataURL = ds)
            }
            if ("img" === Fs && qs) {
              ns || (ns = xs.createElement("canvas"), Ms = ns.getContext("2d"));
              const ds = ss,
                fs = ds.currentSrc || ds.getAttribute("src") || "<unknown-src>",
                Bs = ds.crossOrigin,
                Gs = () => {
                  ds.removeEventListener("load", Gs);
                  try {
                    ns.width = ds.naturalWidth, ns.height = ds.naturalHeight, Ms.drawImage(ds, 0, 0), is.rr_dataURL = ns.toDataURL(Es.type, Es.quality)
                  } catch (ss) {
                    if ("anonymous" !== ds.crossOrigin) return ds.crossOrigin = "anonymous", void(ds.complete && 0 !== ds.naturalWidth ? Gs() : ds.addEventListener("load", Gs));
                    console.warn(`Cannot inline img src=${fs}! Error: ${ss}`)
                  }
                  "anonymous" === ds.crossOrigin && (Bs ? is.crossOrigin = Bs : ds.removeAttribute("crossorigin"))
                };
              ds.complete && 0 !== ds.naturalWidth ? Gs() : ds.addEventListener("load", Gs)
            }
            if (["audio", "video"].includes(Fs)) {
              const ds = is;
              ds.rr_mediaState = ss.paused ? "paused" : "played", ds.rr_mediaCurrentTime = ss.currentTime, ds.rr_mediaPlaybackRate = ss.playbackRate, ds.rr_mediaMuted = ss.muted, ds.rr_mediaLoop = ss.loop, ds.rr_mediaVolume = ss.volume
            }
            ws || (ss.scrollLeft && (is.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (is.rr_scrollTop = ss.scrollTop));
            if (Vs) {
              const {
                width: ds,
                height: xs
              } = ss.getBoundingClientRect();
              is = {
                class: is.class,
                rr_width: `${ds}px`,
                rr_height: `${xs}px`
              }
            }
            "iframe" !== Fs || Ks(is.src) || (ss.contentDocument || (is.rr_src = is.src), delete is.src);
            let ps;
            try {
              customElements.get(Fs) && (ps = !0)
            } catch (us) {}
            return {
              type: rs.Element,
              tagName: Fs,
              attributes: is,
              childNodes: [],
              isSVG: jj(ss) || void 0,
              needBlock: Vs,
              rootId: Ls,
              isCustom: ps
            }
          }(ss, {
            doc: xs,
            blockClass: Bs,
            blockSelector: Gs,
            inlineStylesheet: Xs,
            maskInputOptions: Es,
            maskInputFn: Ns,
            dataURLOptions: Ks,
            inlineImages: ws,
            recordCanvas: Ls,
            keepIframeSrcFn: Vs,
            newlyAddedElement: Fs,
            rootId: Os
          });
        case ss.TEXT_NODE:
          return function(ss, ds) {
            const {
              needsMask: xs,
              maskTextFn: fs,
              rootId: Bs,
              cssCaptured: Gs
            } = ds, Ys = ps.parentNode(ss), Xs = Ys && Ys.tagName;
            let Es = "";
            const qs = "STYLE" === Xs || void 0,
              Ns = "SCRIPT" === Xs || void 0;
            Ns ? Es = "SCRIPT_PLACEHOLDER" : Gs || (Es = ps.textContent(ss), qs && Es && (Es = zs(Es, dj(ds.doc))));
            !qs && !Ns && Es && xs && (Es = fs ? fs(Es, ps.parentElement(ss)) : Es.replace(/[\S]/g, "*"));
            return {
              type: rs.Text,
              textContent: Es || "",
              rootId: Bs
            }
          }(ss, {
            doc: xs,
            needsMask: Ys,
            maskTextFn: qs,
            rootId: Os,
            cssCaptured: is
          });
        case ss.CDATA_SECTION_NODE:
          return {
            type: rs.CDATA, textContent: "", rootId: Os
          };
        case ss.COMMENT_NODE:
          return {
            type: rs.Comment, textContent: ps.textContent(ss) || "", rootId: Os
          };
        default:
          return !1
      }
    }

    function Yj(ss) {
      return void 0 === ss || null === ss ? "" : ss.toLowerCase()
    }

    function Xj(ss) {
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

    function rj(ss, ds) {
      const {
        doc: xs,
        mirror: fs,
        blockClass: Bs,
        blockSelector: Gs,
        maskTextClass: Ys,
        maskTextSelector: Xs,
        skipChild: Es = !1,
        inlineStylesheet: qs = !0,
        maskInputOptions: Ns = {},
        maskTextFn: Ks,
        maskInputFn: ws,
        slimDOMOptions: Ls,
        dataURLOptions: Vs = {},
        inlineImages: Fs = !1,
        recordCanvas: is = !1,
        onSerialize: Os,
        onIframeLoad: Rs,
        iframeLoadTimeout: Ss = 5e3,
        onStylesheetLoad: bs,
        stylesheetLoadTimeout: Ws = 5e3,
        keepIframeSrcFn: cs = () => !1,
        newlyAddedElement: Hs = !1,
        cssCaptured: vs = !1
      } = ds;
      let {
        needsMask: Us
      } = ds, {
        preserveWhiteSpace: ys = !0
      } = ds;
      if (!Us) {
        Us = Bj(ss, Ys, Xs, void 0 === Us)
      }
      const Zs = Gj(ss, {
        doc: xs,
        mirror: fs,
        blockClass: Bs,
        blockSelector: Gs,
        needsMask: Us,
        inlineStylesheet: qs,
        maskInputOptions: Ns,
        maskTextFn: Ks,
        maskInputFn: ws,
        dataURLOptions: Vs,
        inlineImages: Fs,
        recordCanvas: is,
        keepIframeSrcFn: cs,
        newlyAddedElement: Hs,
        cssCaptured: vs
      });
      if (!Zs) return console.warn(ss, "not serialized"), null;
      let Cs;
      Cs = fs.hasNode(ss) ? fs.getId(ss) : function(ss, ds) {
        if (ds.comment && ss.type === rs.Comment) return !0;
        if (ss.type === rs.Element) {
          if (ds.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === Ts(ss.attributes.href))) return !0;
          if (ds.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (Yj(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Yj(ss.attributes.name) || "icon" === Yj(ss.attributes.rel) || "apple-touch-icon" === Yj(ss.attributes.rel) || "shortcut icon" === Yj(ss.attributes.rel)))) return !0;
          if ("meta" === ss.tagName) {
            if (ds.headMetaDescKeywords && Yj(ss.attributes.name).match(/^description|keywords$/)) return !0;
            if (ds.headMetaSocial && (Yj(ss.attributes.property).match(/^(og|twitter|fb):/) || Yj(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === Yj(ss.attributes.name))) return !0;
            if (ds.headMetaRobots && ("robots" === Yj(ss.attributes.name) || "googlebot" === Yj(ss.attributes.name) || "bingbot" === Yj(ss.attributes.name))) return !0;
            if (ds.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
            if (ds.headMetaAuthorship && ("author" === Yj(ss.attributes.name) || "generator" === Yj(ss.attributes.name) || "framework" === Yj(ss.attributes.name) || "publisher" === Yj(ss.attributes.name) || "progid" === Yj(ss.attributes.name) || Yj(ss.attributes.property).match(/^article:/) || Yj(ss.attributes.property).match(/^product:/))) return !0;
            if (ds.headMetaVerification && ("google-site-verification" === Yj(ss.attributes.name) || "yandex-verification" === Yj(ss.attributes.name) || "csrf-token" === Yj(ss.attributes.name) || "p:domain_verify" === Yj(ss.attributes.name) || "verify-v1" === Yj(ss.attributes.name) || "verification" === Yj(ss.attributes.name) || "shopify-checkout-api-token" === Yj(ss.attributes.name))) return !0
          }
        }
        return !1
      }(Zs, Ls) || !ys && Zs.type === rs.Text && !Zs.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ps();
      const As = Object.assign(Zs, {
        id: Cs
      });
      if (fs.add(ss, As), -2 === Cs) return null;
      Os && Os(ss);
      let zs = !Es;
      if (As.type === rs.Element) {
        zs = zs && !As.needBlock, delete As.needBlock;
        const ds = ps.shadowRoot(ss);
        ds && es(ds) && (As.isShadowHost = !0)
      }
      if ((As.type === rs.Document || As.type === rs.Element) && zs) {
        Ls.headWhitespace && As.type === rs.Element && "head" === As.tagName && (ys = !1);
        const ds = {
          doc: xs,
          mirror: fs,
          blockClass: Bs,
          blockSelector: Gs,
          needsMask: Us,
          maskTextClass: Ys,
          maskTextSelector: Xs,
          skipChild: Es,
          inlineStylesheet: qs,
          maskInputOptions: Ns,
          maskTextFn: Ks,
          maskInputFn: ws,
          slimDOMOptions: Ls,
          dataURLOptions: Vs,
          inlineImages: Fs,
          recordCanvas: is,
          preserveWhiteSpace: ys,
          onSerialize: Os,
          onIframeLoad: Rs,
          iframeLoadTimeout: Ss,
          onStylesheetLoad: bs,
          stylesheetLoadTimeout: Ws,
          keepIframeSrcFn: cs,
          cssCaptured: !1
        };
        if (As.type === rs.Element && "textarea" === As.tagName && void 0 !== As.attributes.value);
        else {
          As.type === rs.Element && void 0 !== As.attributes._cssText && "string" === typeof As.attributes._cssText && (ds.cssCaptured = !0);
          for (const xs of Array.from(ps.childNodes(ss))) {
            const ss = rj(xs, ds);
            ss && As.childNodes.push(ss)
          }
        }
        let gs = null;
        if (us(ss) && (gs = ps.shadowRoot(ss)))
          for (const ss of Array.from(ps.childNodes(gs))) {
            const xs = rj(ss, ds);
            xs && (es(gs) && (xs.isShadow = !0), As.childNodes.push(xs))
          }
      }
      const as = ps.parentNode(ss);
      return as && gs(as) && es(as) && (As.isShadow = !0), As.type === rs.Element && "iframe" === As.tagName && function(ss, ds, xs) {
        const fs = ss.contentWindow;
        if (!fs) return;
        let Bs, Gs = !1;
        try {
          Bs = fs.document.readyState
        } catch (Xs) {
          return
        }
        if ("complete" !== Bs) {
          const fs = setTimeout((() => {
            Gs || (ds(), Gs = !0)
          }), xs);
          return void ss.addEventListener("load", (() => {
            clearTimeout(fs), Gs = !0, ds()
          }))
        }
        const Ys = "about:blank";
        if (fs.location.href !== Ys || ss.src === Ys || "" === ss.src) return setTimeout(ds, 0), ss.addEventListener("load", ds);
        ss.addEventListener("load", ds)
      }(ss, (() => {
        const ds = ss.contentDocument;
        if (ds && Rs) {
          const xs = rj(ds, {
            doc: ds,
            mirror: fs,
            blockClass: Bs,
            blockSelector: Gs,
            needsMask: Us,
            maskTextClass: Ys,
            maskTextSelector: Xs,
            skipChild: !1,
            inlineStylesheet: qs,
            maskInputOptions: Ns,
            maskTextFn: Ks,
            maskInputFn: ws,
            slimDOMOptions: Ls,
            dataURLOptions: Vs,
            inlineImages: Fs,
            recordCanvas: is,
            preserveWhiteSpace: ys,
            onSerialize: Os,
            onIframeLoad: Rs,
            iframeLoadTimeout: Ss,
            onStylesheetLoad: bs,
            stylesheetLoadTimeout: Ws,
            keepIframeSrcFn: cs
          });
          xs && Rs(ss, xs)
        }
      }), Ss), As.type === rs.Element && "link" === As.tagName && "string" === typeof As.attributes.rel && ("stylesheet" === As.attributes.rel || "preload" === As.attributes.rel && "string" === typeof As.attributes.href && "css" === Ts(As.attributes.href)) && function(ss, ds, xs) {
        let fs, Bs = !1;
        try {
          fs = ss.sheet
        } catch (Ys) {
          return
        }
        if (fs) return;
        const Gs = setTimeout((() => {
          Bs || (ds(), Bs = !0)
        }), xs);
        ss.addEventListener("load", (() => {
          clearTimeout(Gs), Bs = !0, ds()
        }))
      }(ss, (() => {
        if (bs) {
          const ds = rj(ss, {
            doc: xs,
            mirror: fs,
            blockClass: Bs,
            blockSelector: Gs,
            needsMask: Us,
            maskTextClass: Ys,
            maskTextSelector: Xs,
            skipChild: !1,
            inlineStylesheet: qs,
            maskInputOptions: Ns,
            maskTextFn: Ks,
            maskInputFn: ws,
            slimDOMOptions: Ls,
            dataURLOptions: Vs,
            inlineImages: Fs,
            recordCanvas: is,
            preserveWhiteSpace: ys,
            onSerialize: Os,
            onIframeLoad: Rs,
            iframeLoadTimeout: Ss,
            onStylesheetLoad: bs,
            stylesheetLoadTimeout: Ws,
            keepIframeSrcFn: cs
          });
          ds && bs(ss, ds)
        }
      }), Ws), As
    }
    const Ej = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      qj = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ss) {
            ss.params.match(Ej) && (ss.params = ss.params.replace(Ej, "$1-$2"))
          }
        })
      },
      Nj = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ss = [];
          return {
            Rule: function(ds) {
              -1 === ss.indexOf(ds) && (ss.push(ds), ds.selectors.forEach((function(ss) {
                ss.includes(":hover") && (ds.selector += ",\n" + ss.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Kj(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function wj(ss) {
      if (ss.__esModule) return ss;
      var ds = ss.default;
      if ("function" == typeof ds) {
        var xs = function ss() {
          return this instanceof ss ? Reflect.construct(ds, arguments, this.constructor) : ds.apply(this, arguments)
        };
        xs.prototype = ds.prototype
      } else xs = {};
      return Object.defineProperty(xs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(ds) {
        var fs = Object.getOwnPropertyDescriptor(ss, ds);
        Object.defineProperty(xs, ds, fs.get ? fs : {
          enumerable: !0,
          get: function() {
            return ss[ds]
          }
        })
      })), xs
    }
    var Lj, Vj = {
      exports: {}
    };

    function Fj() {
      if (Lj) return Vj.exports;
      Lj = 1;
      var ss = String,
        ds = function() {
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
      return Vj.exports = ds(), Vj.exports.createColors = ds, Vj.exports
    }
    const ij = wj(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Oj, pj;

    function uj() {
      if (pj) return Oj;
      pj = 1;
      let ss = Fj(),
        ds = ij;
      class xs extends Error {
        constructor(ss, ds, fs, Bs, Gs, Ys) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Gs && (this.file = Gs), Bs && (this.source = Bs), Ys && (this.plugin = Ys), "undefined" !== typeof ds && "undefined" !== typeof fs && ("number" === typeof ds ? (this.line = ds, this.column = fs) : (this.line = ds.line, this.column = ds.column, this.endLine = fs.line, this.endColumn = fs.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, xs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(xs) {
          if (!this.source) return "";
          let fs = this.source;
          null == xs && (xs = ss.isColorSupported), ds && xs && (fs = ds(fs));
          let Bs, Gs, Ys = fs.split(/\r?\n/),
            Xs = Math.max(this.line - 3, 0),
            rs = Math.min(this.line + 2, Ys.length),
            Es = String(rs).length;
          if (xs) {
            let {
              bold: ds,
              gray: xs,
              red: fs
            } = ss.createColors(!0);
            Bs = ss => ds(fs(ss)), Gs = ss => xs(ss)
          } else Bs = Gs = ss => ss;
          return Ys.slice(Xs, rs).map(((ss, ds) => {
            let xs = Xs + 1 + ds,
              fs = " " + (" " + xs).slice(-Es) + " | ";
            if (xs === this.line) {
              let ds = Gs(fs.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Bs(">") + Gs(fs) + ss + "\n " + ds + Bs("^")
            }
            return " " + Gs(fs) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return Oj = xs, xs.default = xs, Oj
    }
    var gj, ej, Rj, Sj, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, oj, mj, Ij, Qj, kj, Pj, nj, Mj, tj, hj, Dj, sd, jd, dd, xd, fd, Jd, Bd, Gd, Yd, Xd, rd, Ed, qd, Nd, Kd, wd, Ld, Vd, Fd, Od, pd, ud, gd, ed, Rd = {};

    function Sd() {
      return gj || (gj = 1, Rd.isClean = Symbol("isClean"), Rd.my = Symbol("my")), Rd
    }

    function bd() {
      if (Rj) return ej;
      Rj = 1;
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
      class ds {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, ds) {
          let xs = "@" + ss.name,
            fs = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? xs += ss.raws.afterName : fs && (xs += " "), ss.nodes) this.block(ss, xs + fs);
          else {
            let Bs = (ss.raws.between || "") + (ds ? ";" : "");
            this.builder(xs + fs + Bs, ss)
          }
        }
        beforeAfter(ss, ds) {
          let xs;
          xs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === ds ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let fs = ss.parent,
            Bs = 0;
          for (; fs && "root" !== fs.type;) Bs += 1, fs = fs.parent;
          if (xs.includes("\n")) {
            let ds = this.raw(ss, null, "indent");
            if (ds.length)
              for (let ss = 0; ss < Bs; ss++) xs += ds
          }
          return xs
        }
        block(ss, ds) {
          let xs, fs = this.raw(ss, "between", "beforeOpen");
          this.builder(ds + fs + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), xs = this.raw(ss, "after")) : xs = this.raw(ss, "after", "emptyBody"), xs && this.builder(xs), this.builder("}", ss, "end")
        }
        body(ss) {
          let ds = ss.nodes.length - 1;
          for (; ds > 0 && "comment" === ss.nodes[ds].type;) ds -= 1;
          let xs = this.raw(ss, "semicolon");
          for (let fs = 0; fs < ss.nodes.length; fs++) {
            let Bs = ss.nodes[fs],
              Gs = this.raw(Bs, "before");
            Gs && this.builder(Gs), this.stringify(Bs, ds !== fs || xs)
          }
        }
        comment(ss) {
          let ds = this.raw(ss, "left", "commentLeft"),
            xs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + ds + ss.text + xs + "*/", ss)
        }
        decl(ss, ds) {
          let xs = this.raw(ss, "between", "colon"),
            fs = ss.prop + xs + this.rawValue(ss, "value");
          ss.important && (fs += ss.raws.important || " !important"), ds && (fs += ";"), this.builder(fs, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(ds, xs, fs) {
          let Bs;
          if (fs || (fs = xs), xs && (Bs = ds.raws[xs], "undefined" !== typeof Bs)) return Bs;
          let Gs = ds.parent;
          if ("before" === fs) {
            if (!Gs || "root" === Gs.type && Gs.first === ds) return "";
            if (Gs && "document" === Gs.type) return ""
          }
          if (!Gs) return ss[fs];
          let Ys = ds.root();
          if (Ys.rawCache || (Ys.rawCache = {}), "undefined" !== typeof Ys.rawCache[fs]) return Ys.rawCache[fs];
          if ("before" === fs || "after" === fs) return this.beforeAfter(ds, fs);
          {
            let ss = "raw" + ((Xs = fs)[0].toUpperCase() + Xs.slice(1));
            this[ss] ? Bs = this[ss](Ys, ds) : Ys.walk((ss => {
              if (Bs = ss.raws[xs], "undefined" !== typeof Bs) return !1
            }))
          }
          var Xs;
          return "undefined" === typeof Bs && (Bs = ss[fs]), Ys.rawCache[fs] = Bs, Bs
        }
        rawBeforeClose(ss) {
          let ds;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return ds = ss.raws.after, ds.includes("\n") && (ds = ds.replace(/[^\n]+$/, "")), !1
          })), ds && (ds = ds.replace(/\S/g, "")), ds
        }
        rawBeforeComment(ss, ds) {
          let xs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return xs = ss.raws.before, xs.includes("\n") && (xs = xs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xs ? xs = this.raw(ds, null, "beforeDecl") : xs && (xs = xs.replace(/\S/g, "")), xs
        }
        rawBeforeDecl(ss, ds) {
          let xs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return xs = ss.raws.before, xs.includes("\n") && (xs = xs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xs ? xs = this.raw(ds, null, "beforeRule") : xs && (xs = xs.replace(/\S/g, "")), xs
        }
        rawBeforeOpen(ss) {
          let ds;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (ds = ss.raws.between, "undefined" !== typeof ds)) return !1
          })), ds
        }
        rawBeforeRule(ss) {
          let ds;
          return ss.walk((xs => {
            if (xs.nodes && (xs.parent !== ss || ss.first !== xs) && "undefined" !== typeof xs.raws.before) return ds = xs.raws.before, ds.includes("\n") && (ds = ds.replace(/[^\n]+$/, "")), !1
          })), ds && (ds = ds.replace(/\S/g, "")), ds
        }
        rawColon(ss) {
          let ds;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return ds = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), ds
        }
        rawEmptyBody(ss) {
          let ds;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (ds = ss.raws.after, "undefined" !== typeof ds)) return !1
          })), ds
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let ds;
          return ss.walk((xs => {
            let fs = xs.parent;
            if (fs && fs !== ss && fs.parent && fs.parent === ss && "undefined" !== typeof xs.raws.before) {
              let ss = xs.raws.before.split("\n");
              return ds = ss[ss.length - 1], ds = ds.replace(/\S/g, ""), !1
            }
          })), ds
        }
        rawSemicolon(ss) {
          let ds;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (ds = ss.raws.semicolon, "undefined" !== typeof ds)) return !1
          })), ds
        }
        rawValue(ss, ds) {
          let xs = ss[ds],
            fs = ss.raws[ds];
          return fs && fs.value === xs ? fs.raw : xs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, ds) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, ds)
        }
      }
      return ej = ds, ds.default = ds, ej
    }

    function Wd() {
      if (bj) return Sj;
      bj = 1;
      let ss = bd();

      function ds(ds, xs) {
        new ss(xs).stringify(ds)
      }
      return Sj = ds, ds.default = ds, Sj
    }

    function cd() {
      if (cj) return Wj;
      cj = 1;
      let {
        isClean: ss,
        my: ds
      } = Sd(), xs = uj(), fs = bd(), Bs = Wd();

      function Gs(ss, ds) {
        let xs = new ss.constructor;
        for (let fs in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, fs)) continue;
          if ("proxyCache" === fs) continue;
          let Bs = ss[fs],
            Ys = typeof Bs;
          "parent" === fs && "object" === Ys ? ds && (xs[fs] = ds) : "source" === fs ? xs[fs] = Bs : Array.isArray(Bs) ? xs[fs] = Bs.map((ss => Gs(ss, xs))) : ("object" === Ys && null !== Bs && (Bs = Gs(Bs)), xs[fs] = Bs)
        }
        return xs
      }
      class Ys {
        constructor() {
          let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[ds] = !0;
          for (let ss in xs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let ds of xs[ss]) "function" === typeof ds.clone ? this.append(ds.clone()) : this.append(ds)
            } else this[ss] = xs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let ds = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${ds.input.from}:${ds.start.line}:${ds.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ds in ss) this[ds] = ss[ds];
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
            ds = Gs(this);
          for (let xs in ss) ds[xs] = ss[xs];
          return ds
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ds = this.clone(ss);
          return this.parent.insertAfter(this, ds), ds
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ds = this.clone(ss);
          return this.parent.insertBefore(this, ds), ds
        }
        error(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: xs,
              start: fs
            } = this.rangeBy(ds);
            return this.source.input.error(ss, {
              column: fs.column,
              line: fs.line
            }, {
              column: xs.column,
              line: xs.line
            }, ds)
          }
          return new xs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, ds) => "proxyOf" === ds ? ss : "root" === ds ? () => ss.root().toProxy() : ss[ds],
            set: (ss, ds, xs) => (ss[ds] === xs || (ss[ds] = xs, "prop" !== ds && "value" !== ds && "name" !== ds && "params" !== ds && "important" !== ds && "text" !== ds || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let ds = this;
            for (; ds = ds.parent;) ds[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, ds) {
          let xs = this.source.start;
          if (ss.index) xs = this.positionInside(ss.index, ds);
          else if (ss.word) {
            let fs = (ds = this.toString()).indexOf(ss.word); - 1 !== fs && (xs = this.positionInside(fs, ds))
          }
          return xs
        }
        positionInside(ss, ds) {
          let xs = ds || this.toString(),
            fs = this.source.start.column,
            Bs = this.source.start.line;
          for (let Gs = 0; Gs < ss; Gs++) "\n" === xs[Gs] ? (fs = 1, Bs += 1) : fs += 1;
          return {
            column: fs,
            line: Bs
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let ds = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            xs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ds.column + 1,
              line: ds.line
            };
          if (ss.word) {
            let fs = this.toString(),
              Bs = fs.indexOf(ss.word); - 1 !== Bs && (ds = this.positionInside(Bs, fs), xs = this.positionInside(Bs + ss.word.length, fs))
          } else ss.start ? ds = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (ds = this.positionInside(ss.index)), ss.end ? xs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? xs = this.positionInside(ss.endIndex) : ss.index && (xs = this.positionInside(ss.index + 1));
          return (xs.line < ds.line || xs.line === ds.line && xs.column <= ds.column) && (xs = {
            column: ds.column + 1,
            line: ds.line
          }), {
            end: xs,
            start: ds
          }
        }
        raw(ss, ds) {
          return (new fs).raw(this, ss, ds)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let fs = this,
              Bs = !1;
            for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
            for (let ss of ds) ss === this ? Bs = !0 : Bs ? (this.parent.insertAfter(fs, ss), fs = ss) : this.parent.insertBefore(fs, ss);
            Bs || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, ds) {
          let xs = {},
            fs = null == ds;
          ds = ds || new Map;
          let Bs = 0;
          for (let Gs in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Gs)) continue;
            if ("parent" === Gs || "proxyCache" === Gs) continue;
            let ss = this[Gs];
            if (Array.isArray(ss)) xs[Gs] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, ds) : ss));
            else if ("object" === typeof ss && ss.toJSON) xs[Gs] = ss.toJSON(null, ds);
            else if ("source" === Gs) {
              let fs = ds.get(ss.input);
              null == fs && (fs = Bs, ds.set(ss.input, Bs), Bs++), xs[Gs] = {
                end: ss.end,
                inputId: fs,
                start: ss.start
              }
            } else xs[Gs] = ss
          }
          return fs && (xs.inputs = [...ds.keys()].map((ss => ss.toJSON()))), xs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bs;
          ss.stringify && (ss = ss.stringify);
          let ds = "";
          return ss(this, (ss => {
            ds += ss
          })), ds
        }
        warn(ss, ds, xs) {
          let fs = {
            node: this
          };
          for (let Bs in xs) fs[Bs] = xs[Bs];
          return ss.warn(ds, fs)
        }
        get proxyOf() {
          return this
        }
      }
      return Wj = Ys, Ys.default = Ys, Wj
    }

    function Hd() {
      if (vj) return Hj;
      vj = 1;
      let ss = cd();
      class ds extends ss {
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
      return Hj = ds, ds.default = ds, Hj
    }

    function vd() {
      if (Tj) return Uj;
      Tj = 1;
      return Uj = {
        nanoid: function() {
          let ss = "",
            ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ds--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let xs = "",
              fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ds;
            for (; fs--;) xs += ss[Math.random() * ss.length | 0];
            return xs
          }
        }
      }, Uj
    }

    function Ud() {
      if (Zj) return yj;
      Zj = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ds
      } = ij, {
        existsSync: xs,
        readFileSync: fs
      } = ij, {
        dirname: Bs,
        join: Gs
      } = ij;
      class Ys {
        constructor(ss, ds) {
          if (!1 === ds.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let xs = ds.map ? ds.map.prev : void 0,
            fs = this.loadMap(ds.from, xs);
          !this.mapFile && ds.from && (this.mapFile = ds.from), this.mapFile && (this.root = Bs(this.mapFile)), fs && (this.text = fs)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return ds = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ds, "base64").toString() : window.atob(ds);
          var ds;
          let xs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + xs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let ds = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ds) return;
          let xs = ss.lastIndexOf(ds.pop()),
            fs = ss.indexOf("*/", xs);
          xs > -1 && fs > -1 && (this.annotation = this.getAnnotationURL(ss.substring(xs, fs)))
        }
        loadFile(ss) {
          if (this.root = Bs(ss), xs(ss)) return this.mapFile = ss, fs(ss, "utf-8").toString().trim()
        }
        loadMap(xs, fs) {
          if (!1 === fs) return !1;
          if (fs) {
            if ("string" === typeof fs) return fs;
            if ("function" !== typeof fs) {
              if (fs instanceof ss) return ds.fromSourceMap(fs).toString();
              if (fs instanceof ds) return fs.toString();
              if (this.isMap(fs)) return JSON.stringify(fs);
              throw new Error("Unsupported previous source map format: " + fs.toString())
            } {
              let ss = fs(xs);
              if (ss) {
                let ds = this.loadFile(ss);
                if (!ds) throw new Error("Unable to load previous source map: " + ss.toString());
                return ds
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return xs && (ss = Gs(Bs(xs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, ds) {
          return !!ss && ss.substr(0, ds.length) === ds
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return yj = Ys, Ys.default = Ys, yj
    }

    function Td() {
      if (Aj) return Cj;
      Aj = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ds
      } = ij, {
        fileURLToPath: xs,
        pathToFileURL: fs
      } = ij, {
        isAbsolute: Bs,
        resolve: Gs
      } = ij, {
        nanoid: Ys
      } = vd(), Xs = ij, rs = uj(), Es = Ud(), qs = Symbol("fromOffsetCache"), Ns = Boolean(ss && ds), Ks = Boolean(Gs && Bs);
      class ws {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ds.from && (!Ks || /^\w+:\/\//.test(ds.from) || Bs(ds.from) ? this.file = ds.from : this.file = Gs(ds.from)), Ks && Ns) {
            let ss = new Es(this.css, ds);
            if (ss.text) {
              this.map = ss;
              let ds = ss.consumer().file;
              !this.file && ds && (this.file = this.mapResolve(ds))
            }
          }
          this.file || (this.id = "<input css " + Ys(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, ds, xs) {
          let Bs, Gs, Ys, Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ds && "object" === typeof ds) {
            let ss = ds,
              fs = xs;
            if ("number" === typeof ss.offset) {
              let fs = this.fromOffset(ss.offset);
              ds = fs.line, xs = fs.col
            } else ds = ss.line, xs = ss.column;
            if ("number" === typeof fs.offset) {
              let ss = this.fromOffset(fs.offset);
              Gs = ss.line, Ys = ss.col
            } else Gs = fs.line, Ys = fs.column
          } else if (!xs) {
            let ss = this.fromOffset(ds);
            ds = ss.line, xs = ss.col
          }
          let Es = this.origin(ds, xs, Gs, Ys);
          return Bs = Es ? new rs(ss, void 0 === Es.endLine ? Es.line : {
            column: Es.column,
            line: Es.line
          }, void 0 === Es.endLine ? Es.column : {
            column: Es.endColumn,
            line: Es.endLine
          }, Es.source, Es.file, Xs.plugin) : new rs(ss, void 0 === Gs ? ds : {
            column: xs,
            line: ds
          }, void 0 === Gs ? xs : {
            column: Ys,
            line: Gs
          }, this.css, this.file, Xs.plugin), Bs.input = {
            column: xs,
            endColumn: Ys,
            endLine: Gs,
            line: ds,
            source: this.css
          }, this.file && (fs && (Bs.input.url = fs(this.file).toString()), Bs.input.file = this.file), Bs
        }
        fromOffset(ss) {
          let ds, xs;
          if (this[qs]) xs = this[qs];
          else {
            let ss = this.css.split("\n");
            xs = new Array(ss.length);
            let ds = 0;
            for (let fs = 0, Bs = ss.length; fs < Bs; fs++) xs[fs] = ds, ds += ss[fs].length + 1;
            this[qs] = xs
          }
          ds = xs[xs.length - 1];
          let fs = 0;
          if (ss >= ds) fs = xs.length - 1;
          else {
            let ds, Bs = xs.length - 2;
            for (; fs < Bs;)
              if (ds = fs + (Bs - fs >> 1), ss < xs[ds]) Bs = ds - 1;
              else {
                if (!(ss >= xs[ds + 1])) {
                  fs = ds;
                  break
                }
                fs = ds + 1
              }
          }
          return {
            col: ss - xs[fs] + 1,
            line: fs + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Gs(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, ds, Gs, Ys) {
          if (!this.map) return !1;
          let Xs, rs, Es = this.map.consumer(),
            qs = Es.originalPositionFor({
              column: ds,
              line: ss
            });
          if (!qs.source) return !1;
          "number" === typeof Gs && (Xs = Es.originalPositionFor({
            column: Ys,
            line: Gs
          })), rs = Bs(qs.source) ? fs(qs.source) : new URL(qs.source, this.map.consumer().sourceRoot || fs(this.map.mapFile));
          let Ns = {
            column: qs.column,
            endColumn: Xs && Xs.column,
            endLine: Xs && Xs.line,
            line: qs.line,
            url: rs.toString()
          };
          if ("file:" === rs.protocol) {
            if (!xs) throw new Error("file: protocol is not available in this PostCSS build");
            Ns.file = xs(rs)
          }
          let Ks = Es.sourceContentFor(qs.source);
          return Ks && (Ns.source = Ks), Ns
        }
        toJSON() {
          let ss = {};
          for (let ds of ["hasBOM", "css", "file", "id"]) null != this[ds] && (ss[ds] = this[ds]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return Cj = ws, ws.default = ws, Xs && Xs.registerInput && Xs.registerInput(ws), Cj
    }

    function yd() {
      if (aj) return zj;
      aj = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ds
      } = ij, {
        dirname: xs,
        relative: fs,
        resolve: Bs,
        sep: Gs
      } = ij, {
        pathToFileURL: Ys
      } = ij, Xs = Td(), rs = Boolean(ss && ds), Es = Boolean(xs && Bs && fs && Gs);
      return zj = class {
        constructor(ss, ds, xs, fs) {
          this.stringify = ss, this.mapOpts = xs.map || {}, this.root = ds, this.opts = xs, this.css = fs, this.originalCSS = fs, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ds = "\n";
          this.css.includes("\r\n") && (ds = "\r\n"), this.css += ds + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let ds of this.previous()) {
            let fs, Bs = this.toUrl(this.path(ds.file)),
              Gs = ds.root || xs(ds.file);
            !1 === this.mapOpts.sourcesContent ? (fs = new ss(ds.text), fs.sourcesContent && (fs.sourcesContent = null)) : fs = ds.consumer(), this.map.applySourceMap(fs, Bs, this.toUrl(this.path(Gs)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let ds = this.root.nodes.length - 1; ds >= 0; ds--) ss = this.root.nodes[ds], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ds)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Es && rs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (ds => {
              ss += ds
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = ds.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ds({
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
          this.css = "", this.map = new ds({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, xs, fs = 1,
            Bs = 1,
            Gs = "<no source>",
            Ys = {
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
          this.stringify(this.root, ((ds, Xs, rs) => {
            if (this.css += ds, Xs && "end" !== rs && (Ys.generated.line = fs, Ys.generated.column = Bs - 1, Xs.source && Xs.source.start ? (Ys.source = this.sourcePath(Xs), Ys.original.line = Xs.source.start.line, Ys.original.column = Xs.source.start.column - 1, this.map.addMapping(Ys)) : (Ys.source = Gs, Ys.original.line = 1, Ys.original.column = 0, this.map.addMapping(Ys))), ss = ds.match(/\n/g), ss ? (fs += ss.length, xs = ds.lastIndexOf("\n"), Bs = ds.length - xs) : Bs += ds.length, Xs && "start" !== rs) {
              let ss = Xs.parent || {
                raws: {}
              };
              ("decl" === Xs.type || "atrule" === Xs.type && !Xs.nodes) && Xs === ss.last && !ss.raws.semicolon || (Xs.source && Xs.source.end ? (Ys.source = this.sourcePath(Xs), Ys.original.line = Xs.source.end.line, Ys.original.column = Xs.source.end.column - 1, Ys.generated.line = fs, Ys.generated.column = Bs - 2, this.map.addMapping(Ys)) : (Ys.source = Gs, Ys.original.line = 1, Ys.original.column = 0, Ys.generated.line = fs, Ys.generated.column = Bs - 1, this.map.addMapping(Ys)))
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
          let ds = this.memoizedPaths.get(ss);
          if (ds) return ds;
          let Gs = this.opts.to ? xs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Gs = xs(Bs(Gs, this.mapOpts.annotation)));
          let Ys = fs(Gs, ss);
          return this.memoizedPaths.set(ss, Ys), Ys
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let ds = ss.source.input.map;
                this.previousMaps.includes(ds) || this.previousMaps.push(ds)
              }
            }));
            else {
              let ss = new Xs(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((ds => {
            if (ds.source) {
              let xs = ds.source.input.from;
              if (xs && !ss[xs]) {
                ss[xs] = !0;
                let fs = this.usesFileUrls ? this.toFileUrl(xs) : this.toUrl(this.path(xs));
                this.map.setSourceContent(fs, ds.source.input.css)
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
          let ds = this.memoizedFileURLs.get(ss);
          if (ds) return ds;
          if (Ys) {
            let ds = Ys(ss).toString();
            return this.memoizedFileURLs.set(ss, ds), ds
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let ds = this.memoizedURLs.get(ss);
          if (ds) return ds;
          "\\" === Gs && (ss = ss.replace(/\\/g, "/"));
          let xs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, xs), xs
        }
      }
    }

    function Zd() {
      if (oj) return lj;
      oj = 1;
      let ss = cd();
      class ds extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return lj = ds, ds.default = ds, lj
    }

    function Cd() {
      if (Ij) return mj;
      Ij = 1;
      let ss, ds, xs, fs, {
          isClean: Bs,
          my: Gs
        } = Sd(),
        Ys = Hd(),
        Xs = Zd(),
        rs = cd();

      function Es(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = Es(ss.nodes)), delete ss.source, ss)))
      }

      function qs(ss) {
        if (ss[Bs] = !1, ss.proxyOf.nodes)
          for (let ds of ss.proxyOf.nodes) qs(ds)
      }
      class Ns extends rs {
        append() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          for (let fs of ds) {
            let ss = this.normalize(fs, this.last);
            for (let ds of ss) this.proxyOf.nodes.push(ds)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let ds of this.nodes) ds.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let ds, xs, fs = this.getIterator();
          for (; this.indexes[fs] < this.proxyOf.nodes.length && (ds = this.indexes[fs], xs = ss(this.proxyOf.nodes[ds], ds), !1 !== xs);) this.indexes[fs] += 1;
          return delete this.indexes[fs], xs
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
            get: (ss, ds) => "proxyOf" === ds ? ss : ss[ds] ? "each" === ds || "string" === typeof ds && ds.startsWith("walk") ? function() {
              for (var xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
              return ss[ds](...fs.map((ss => "function" === typeof ss ? (ds, xs) => ss(ds.toProxy(), xs) : ss)))
            } : "every" === ds || "some" === ds ? xs => ss[ds]((function(ss) {
              for (var ds = arguments.length, fs = new Array(ds > 1 ? ds - 1 : 0), Bs = 1; Bs < ds; Bs++) fs[Bs - 1] = arguments[Bs];
              return xs(ss.toProxy(), ...fs)
            })) : "root" === ds ? () => ss.root().toProxy() : "nodes" === ds ? ss.nodes.map((ss => ss.toProxy())) : "first" === ds || "last" === ds ? ss[ds].toProxy() : ss[ds] : ss[ds],
            set: (ss, ds, xs) => (ss[ds] === xs || (ss[ds] = xs, "name" !== ds && "params" !== ds && "selector" !== ds || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, ds) {
          let xs, fs = this.index(ss),
            Bs = this.normalize(ds, this.proxyOf.nodes[fs]).reverse();
          fs = this.index(ss);
          for (let Gs of Bs) this.proxyOf.nodes.splice(fs + 1, 0, Gs);
          for (let Gs in this.indexes) xs = this.indexes[Gs], fs < xs && (this.indexes[Gs] = xs + Bs.length);
          return this.markDirty(), this
        }
        insertBefore(ss, ds) {
          let xs, fs = this.index(ss),
            Bs = 0 === fs && "prepend",
            Gs = this.normalize(ds, this.proxyOf.nodes[fs], Bs).reverse();
          fs = this.index(ss);
          for (let Ys of Gs) this.proxyOf.nodes.splice(fs, 0, Ys);
          for (let Ys in this.indexes) xs = this.indexes[Ys], fs <= xs && (this.indexes[Ys] = xs + Gs.length);
          return this.markDirty(), this
        }
        normalize(fs, rs) {
          if ("string" === typeof fs) fs = Es(ss(fs).nodes);
          else if ("undefined" === typeof fs) fs = [];
          else if (Array.isArray(fs)) {
            fs = fs.slice(0);
            for (let ss of fs) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === fs.type && "document" !== this.type) {
            fs = fs.nodes.slice(0);
            for (let ss of fs) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (fs.type) fs = [fs];
          else if (fs.prop) {
            if ("undefined" === typeof fs.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof fs.value && (fs.value = String(fs.value)), fs = [new Ys(fs)]
          } else if (fs.selector) fs = [new ds(fs)];
          else if (fs.name) fs = [new xs(fs)];
          else {
            if (!fs.text) throw new Error("Unknown node type in node creation");
            fs = [new Xs(fs)]
          }
          return fs.map((ss => (ss[Gs] || Ns.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[Bs] && qs(ss), "undefined" === typeof ss.raws.before && rs && "undefined" !== typeof rs.raws.before && (ss.raws.before = rs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          ds = ds.reverse();
          for (let fs of ds) {
            let ss = this.normalize(fs, this.first, "prepend").reverse();
            for (let ds of ss) this.proxyOf.nodes.unshift(ds);
            for (let ds in this.indexes) this.indexes[ds] = this.indexes[ds] + ss.length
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
          let ds;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let xs in this.indexes) ds = this.indexes[xs], ds >= ss && (this.indexes[xs] = ds - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, ds, xs) {
          return xs || (xs = ds, ds = {}), this.walkDecls((fs => {
            ds.props && !ds.props.includes(fs.prop) || ds.fast && !fs.value.includes(ds.fast) || (fs.value = fs.value.replace(ss, xs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((ds, xs) => {
            let fs;
            try {
              fs = ss(ds, xs)
            } catch (Bs) {
              throw ds.addToError(Bs)
            }
            return !1 !== fs && ds.walk && (fs = ds.walk(ss)), fs
          }))
        }
        walkAtRules(ss, ds) {
          return ds ? ss instanceof RegExp ? this.walk(((xs, fs) => {
            if ("atrule" === xs.type && ss.test(xs.name)) return ds(xs, fs)
          })) : this.walk(((xs, fs) => {
            if ("atrule" === xs.type && xs.name === ss) return ds(xs, fs)
          })) : (ds = ss, this.walk(((ss, xs) => {
            if ("atrule" === ss.type) return ds(ss, xs)
          })))
        }
        walkComments(ss) {
          return this.walk(((ds, xs) => {
            if ("comment" === ds.type) return ss(ds, xs)
          }))
        }
        walkDecls(ss, ds) {
          return ds ? ss instanceof RegExp ? this.walk(((xs, fs) => {
            if ("decl" === xs.type && ss.test(xs.prop)) return ds(xs, fs)
          })) : this.walk(((xs, fs) => {
            if ("decl" === xs.type && xs.prop === ss) return ds(xs, fs)
          })) : (ds = ss, this.walk(((ss, xs) => {
            if ("decl" === ss.type) return ds(ss, xs)
          })))
        }
        walkRules(ss, ds) {
          return ds ? ss instanceof RegExp ? this.walk(((xs, fs) => {
            if ("rule" === xs.type && ss.test(xs.selector)) return ds(xs, fs)
          })) : this.walk(((xs, fs) => {
            if ("rule" === xs.type && xs.selector === ss) return ds(xs, fs)
          })) : (ds = ss, this.walk(((ss, xs) => {
            if ("rule" === ss.type) return ds(ss, xs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ns.registerParse = ds => {
        ss = ds
      }, Ns.registerRule = ss => {
        ds = ss
      }, Ns.registerAtRule = ss => {
        xs = ss
      }, Ns.registerRoot = ss => {
        fs = ss
      }, mj = Ns, Ns.default = Ns, Ns.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, xs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, ds.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Ys.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, Xs.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, fs.prototype), ss[Gs] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Ns.rebuild(ss)
        }))
      }, mj
    }

    function Ad() {
      if (kj) return Qj;
      kj = 1;
      let ss, ds, xs = Cd();
      class fs extends xs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ds, this, xs).stringify()
        }
      }
      return fs.registerLazyResult = ds => {
        ss = ds
      }, fs.registerProcessor = ss => {
        ds = ss
      }, Qj = fs, fs.default = fs, Qj
    }

    function zd() {
      if (nj) return Pj;
      nj = 1;
      let ss = {};
      return Pj = function(ds) {
        ss[ds] || (ss[ds] = !0, "undefined" !== typeof console && console.warn && console.warn(ds))
      }
    }

    function ld() {
      if (tj) return Mj;
      tj = 1;
      class ss {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, ds.node && ds.node.source) {
            let ss = ds.node.rangeBy(ds);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let xs in ds) this[xs] = ds[xs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Mj = ss, ss.default = ss, Mj
    }

    function od() {
      if (Dj) return hj;
      Dj = 1;
      let ss = ld();
      class ds {
        constructor(ss, ds, xs) {
          this.processor = ss, this.messages = [], this.root = ds, this.opts = xs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          xs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (xs.plugin = this.lastPlugin.postcssPlugin);
          let fs = new ss(ds, xs);
          return this.messages.push(fs), fs
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return hj = ds, ds.default = ds, hj
    }

    function md() {
      if (xd) return dd;
      xd = 1;
      let ss = Cd();
      class ds extends ss {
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
      return dd = ds, ds.default = ds, ss.registerAtRule(ds), dd
    }

    function Id() {
      if (Jd) return fd;
      Jd = 1;
      let ss, ds, xs = Cd();
      class fs extends xs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, ds, xs) {
          let fs = super.normalize(ss);
          if (ds)
            if ("prepend" === xs) this.nodes.length > 1 ? ds.raws.before = this.nodes[1].raws.before : delete ds.raws.before;
            else if (this.first !== ds)
            for (let Bs of fs) Bs.raws.before = ds.raws.before;
          return fs
        }
        removeChild(ss, ds) {
          let xs = this.index(ss);
          return !ds && 0 === xs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[xs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ds, this, xs).stringify()
        }
      }
      return fs.registerLazyResult = ds => {
        ss = ds
      }, fs.registerProcessor = ss => {
        ds = ss
      }, fd = fs, fs.default = fs, xs.registerRoot(fs), fd
    }

    function Qd() {
      if (Gd) return Bd;
      Gd = 1;
      let ss = {
        comma: ds => ss.split(ds, [","], !0),
        space: ds => ss.split(ds, [" ", "\n", "\t"]),
        split(ss, ds, xs) {
          let fs = [],
            Bs = "",
            Gs = !1,
            Ys = 0,
            Xs = !1,
            rs = "",
            Es = !1;
          for (let qs of ss) Es ? Es = !1 : "\\" === qs ? Es = !0 : Xs ? qs === rs && (Xs = !1) : '"' === qs || "'" === qs ? (Xs = !0, rs = qs) : "(" === qs ? Ys += 1 : ")" === qs ? Ys > 0 && (Ys -= 1) : 0 === Ys && ds.includes(qs) && (Gs = !0), Gs ? ("" !== Bs && fs.push(Bs.trim()), Bs = "", Gs = !1) : Bs += qs;
          return (xs || "" !== Bs) && fs.push(Bs.trim()), fs
        }
      };
      return Bd = ss, ss.default = ss, Bd
    }

    function kd() {
      if (Xd) return Yd;
      Xd = 1;
      let ss = Cd(),
        ds = Qd();
      class xs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ds.comma(this.selector)
        }
        set selectors(ss) {
          let ds = this.selector ? this.selector.match(/,\s*/) : null,
            xs = ds ? ds[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(xs)
        }
      }
      return Yd = xs, xs.default = xs, ss.registerRule(xs), Yd
    }

    function Pd() {
      if (Ed) return rd;
      Ed = 1;
      let ss = Hd(),
        ds = function() {
          if (jd) return sd;
          jd = 1;
          const ss = "'".charCodeAt(0),
            ds = '"'.charCodeAt(0),
            xs = "\\".charCodeAt(0),
            fs = "/".charCodeAt(0),
            Bs = "\n".charCodeAt(0),
            Gs = " ".charCodeAt(0),
            Ys = "\f".charCodeAt(0),
            Xs = "\t".charCodeAt(0),
            rs = "\r".charCodeAt(0),
            Es = "[".charCodeAt(0),
            qs = "]".charCodeAt(0),
            Ns = "(".charCodeAt(0),
            Ks = ")".charCodeAt(0),
            ws = "{".charCodeAt(0),
            Ls = "}".charCodeAt(0),
            Vs = ";".charCodeAt(0),
            Fs = "*".charCodeAt(0),
            is = ":".charCodeAt(0),
            Os = "@".charCodeAt(0),
            ps = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            us = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            gs = /.[\r\n"'(/\\]/,
            es = /[\da-f]/i;
          return sd = function(Rs) {
            let Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              As = Rs.css.valueOf(),
              zs = Cs.ignoreErrors,
              as = As.length,
              ls = 0,
              os = [],
              ms = [];

            function Is(ss) {
              throw Rs.error("Unclosed " + ss, ls)
            }
            return {
              back: function(ss) {
                ms.push(ss)
              },
              endOfFile: function() {
                return 0 === ms.length && ls >= as
              },
              nextToken: function(Rs) {
                if (ms.length) return ms.pop();
                if (ls >= as) return;
                let Cs = !!Rs && Rs.ignoreUnclosed;
                switch (Ss = As.charCodeAt(ls), Ss) {
                  case Bs:
                  case Gs:
                  case Xs:
                  case rs:
                  case Ys:
                    bs = ls;
                    do {
                      bs += 1, Ss = As.charCodeAt(bs)
                    } while (Ss === Gs || Ss === Bs || Ss === Xs || Ss === rs || Ss === Ys);
                    Zs = ["space", As.slice(ls, bs)], ls = bs - 1;
                    break;
                  case Es:
                  case qs:
                  case ws:
                  case Ls:
                  case is:
                  case Vs:
                  case Ks: {
                    let ss = String.fromCharCode(Ss);
                    Zs = [ss, ss, ls];
                    break
                  }
                  case Ns:
                    if (Ts = os.length ? os.pop()[1] : "", ys = As.charCodeAt(ls + 1), "url" === Ts && ys !== ss && ys !== ds && ys !== Gs && ys !== Bs && ys !== Xs && ys !== Ys && ys !== rs) {
                      bs = ls;
                      do {
                        if (vs = !1, bs = As.indexOf(")", bs + 1), -1 === bs) {
                          if (zs || Cs) {
                            bs = ls;
                            break
                          }
                          Is("bracket")
                        }
                        for (Us = bs; As.charCodeAt(Us - 1) === xs;) Us -= 1, vs = !vs
                      } while (vs);
                      Zs = ["brackets", As.slice(ls, bs + 1), ls, bs], ls = bs
                    } else bs = As.indexOf(")", ls + 1), cs = As.slice(ls, bs + 1), -1 === bs || gs.test(cs) ? Zs = ["(", "(", ls] : (Zs = ["brackets", cs, ls, bs], ls = bs);
                    break;
                  case ss:
                  case ds:
                    Ws = Ss === ss ? "'" : '"', bs = ls;
                    do {
                      if (vs = !1, bs = As.indexOf(Ws, bs + 1), -1 === bs) {
                        if (zs || Cs) {
                          bs = ls + 1;
                          break
                        }
                        Is("string")
                      }
                      for (Us = bs; As.charCodeAt(Us - 1) === xs;) Us -= 1, vs = !vs
                    } while (vs);
                    Zs = ["string", As.slice(ls, bs + 1), ls, bs], ls = bs;
                    break;
                  case Os:
                    ps.lastIndex = ls + 1, ps.test(As), bs = 0 === ps.lastIndex ? As.length - 1 : ps.lastIndex - 2, Zs = ["at-word", As.slice(ls, bs + 1), ls, bs], ls = bs;
                    break;
                  case xs:
                    for (bs = ls, Hs = !0; As.charCodeAt(bs + 1) === xs;) bs += 1, Hs = !Hs;
                    if (Ss = As.charCodeAt(bs + 1), Hs && Ss !== fs && Ss !== Gs && Ss !== Bs && Ss !== Xs && Ss !== rs && Ss !== Ys && (bs += 1, es.test(As.charAt(bs)))) {
                      for (; es.test(As.charAt(bs + 1));) bs += 1;
                      As.charCodeAt(bs + 1) === Gs && (bs += 1)
                    }
                    Zs = ["word", As.slice(ls, bs + 1), ls, bs], ls = bs;
                    break;
                  default:
                    Ss === fs && As.charCodeAt(ls + 1) === Fs ? (bs = As.indexOf("*/", ls + 2) + 1, 0 === bs && (zs || Cs ? bs = As.length : Is("comment")), Zs = ["comment", As.slice(ls, bs + 1), ls, bs], ls = bs) : (us.lastIndex = ls + 1, us.test(As), bs = 0 === us.lastIndex ? As.length - 1 : us.lastIndex - 2, Zs = ["word", As.slice(ls, bs + 1), ls, bs], os.push(Zs), ls = bs)
                }
                return ls++, Zs
              },
              position: function() {
                return ls
              }
            }
          }, sd
        }(),
        xs = Zd(),
        fs = md(),
        Bs = Id(),
        Gs = kd();
      const Ys = {
        empty: !0,
        space: !0
      };
      return rd = class {
        constructor(ss) {
          this.input = ss, this.root = new Bs, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let ds, xs, Bs, Gs = new fs;
          Gs.name = ss[1].slice(1), "" === Gs.name && this.unnamedAtrule(Gs, ss), this.init(Gs, ss[2]);
          let Ys = !1,
            Xs = !1,
            rs = [],
            Es = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ds = (ss = this.tokenizer.nextToken())[0], "(" === ds || "[" === ds ? Es.push("(" === ds ? ")" : "]") : "{" === ds && Es.length > 0 ? Es.push("}") : ds === Es[Es.length - 1] && Es.pop(), 0 === Es.length) {
              if (";" === ds) {
                Gs.source.end = this.JR(ss[2]), Gs.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ds) {
                Xs = !0;
                break
              }
              if ("}" === ds) {
                if (rs.length > 0) {
                  for (Bs = rs.length - 1, xs = rs[Bs]; xs && "space" === xs[0];) xs = rs[--Bs];
                  xs && (Gs.source.end = this.JR(xs[3] || xs[2]), Gs.source.end.offset++)
                }
                this.end(ss);
                break
              }
              rs.push(ss)
            } else rs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Ys = !0;
              break
            }
          }
          Gs.raws.between = this.spacesAndCommentsFromEnd(rs), rs.length ? (Gs.raws.afterName = this.spacesAndCommentsFromStart(rs), this.raw(Gs, "params", rs), Ys && (ss = rs[rs.length - 1], Gs.source.end = this.JR(ss[3] || ss[2]), Gs.source.end.offset++, this.spaces = Gs.raws.between, Gs.raws.between = "")) : (Gs.raws.afterName = "", Gs.params = ""), Xs && (Gs.nodes = [], this.current = Gs)
        }
        checkMissedSemicolon(ss) {
          let ds = this.colon(ss);
          if (!1 === ds) return;
          let xs, fs = 0;
          for (let Bs = ds - 1; Bs >= 0 && (xs = ss[Bs], "space" === xs[0] || (fs += 1, 2 !== fs)); Bs--);
          throw this.input.error("Missed semicolon", "word" === xs[0] ? xs[3] + 1 : xs[2])
        }
        colon(ss) {
          let ds, xs, fs, Bs = 0;
          for (let [Gs, Ys] of ss.entries()) {
            if (ds = Ys, xs = ds[0], "(" === xs && (Bs += 1), ")" === xs && (Bs -= 1), 0 === Bs && ":" === xs) {
              if (fs) {
                if ("word" === fs[0] && "progid" === fs[1]) continue;
                return Gs
              }
              this.doubleColon(ds)
            }
            fs = ds
          }
          return !1
        }
        comment(ss) {
          let ds = new xs;
          this.init(ds, ss[2]), ds.source.end = this.JR(ss[3] || ss[2]), ds.source.end.offset++;
          let fs = ss[1].slice(2, -2);
          if (/^\s*$/.test(fs)) ds.text = "", ds.raws.left = fs, ds.raws.right = "";
          else {
            let ss = fs.match(/^(\s*)([^]*\S)(\s*)$/);
            ds.text = ss[2], ds.raws.left = ss[1], ds.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ds(this.input)
        }
        decl(ds, xs) {
          let fs = new ss;
          this.init(fs, ds[0][2]);
          let Bs, Gs = ds[ds.length - 1];
          for (";" === Gs[0] && (this.semicolon = !0, ds.pop()), fs.source.end = this.JR(Gs[3] || Gs[2] || function(ss) {
              for (let ds = ss.length - 1; ds >= 0; ds--) {
                let xs = ss[ds],
                  fs = xs[3] || xs[2];
                if (fs) return fs
              }
            }(ds)), fs.source.end.offset++;
            "word" !== ds[0][0];) 1 === ds.length && this.unknownWord(ds), fs.raws.before += ds.shift()[1];
          for (fs.source.start = this.JR(ds[0][2]), fs.prop = ""; ds.length;) {
            let ss = ds[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            fs.prop += ds.shift()[1]
          }
          for (fs.raws.between = ""; ds.length;) {
            if (Bs = ds.shift(), ":" === Bs[0]) {
              fs.raws.between += Bs[1];
              break
            }
            "word" === Bs[0] && /\w/.test(Bs[1]) && this.unknownWord([Bs]), fs.raws.between += Bs[1]
          }
          "_" !== fs.prop[0] && "*" !== fs.prop[0] || (fs.raws.before += fs.prop[0], fs.prop = fs.prop.slice(1));
          let Ys, Xs = [];
          for (; ds.length && (Ys = ds[0][0], "space" === Ys || "comment" === Ys);) Xs.push(ds.shift());
          this.precheckMissedSemicolon(ds);
          for (let ss = ds.length - 1; ss >= 0; ss--) {
            if (Bs = ds[ss], "!important" === Bs[1].toLowerCase()) {
              fs.important = !0;
              let xs = this.stringFrom(ds, ss);
              xs = this.spacesFromEnd(ds) + xs, " !important" !== xs && (fs.raws.important = xs);
              break
            }
            if ("important" === Bs[1].toLowerCase()) {
              let xs = ds.slice(0),
                Bs = "";
              for (let ds = ss; ds > 0; ds--) {
                let ss = xs[ds][0];
                if (0 === Bs.trim().indexOf("!") && "space" !== ss) break;
                Bs = xs.pop()[1] + Bs
              }
              0 === Bs.trim().indexOf("!") && (fs.important = !0, fs.raws.important = Bs, ds = xs)
            }
            if ("space" !== Bs[0] && "comment" !== Bs[0]) break
          }
          ds.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (fs.raws.between += Xs.map((ss => ss[1])).join(""), Xs = []), this.raw(fs, "value", Xs.concat(ds), xs), fs.value.includes(":") && !xs && this.checkMissedSemicolon(ds)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let ds = new Gs;
          this.init(ds, ss[2]), ds.selector = "", ds.raws.between = "", this.current = ds
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.JR(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.JR(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        JR(ss) {
          let ds = this.input.fromOffset(ss);
          return {
            column: ds.col,
            line: ds.line,
            offset: ss
          }
        }
        init(ss, ds) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.JR(ds)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let ds = !1,
            xs = null,
            fs = !1,
            Bs = null,
            Gs = [],
            Ys = ss[1].startsWith("--"),
            Xs = [],
            rs = ss;
          for (; rs;) {
            if (xs = rs[0], Xs.push(rs), "(" === xs || "[" === xs) Bs || (Bs = rs), Gs.push("(" === xs ? ")" : "]");
            else if (Ys && fs && "{" === xs) Bs || (Bs = rs), Gs.push("}");
            else if (0 === Gs.length) {
              if (";" === xs) {
                if (fs) return void this.decl(Xs, Ys);
                break
              }
              if ("{" === xs) return void this.rule(Xs);
              if ("}" === xs) {
                this.tokenizer.back(Xs.pop()), ds = !0;
                break
              }
              ":" === xs && (fs = !0)
            } else xs === Gs[Gs.length - 1] && (Gs.pop(), 0 === Gs.length && (Bs = null));
            rs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ds = !0), Gs.length > 0 && this.unclosedBracket(Bs), ds && fs) {
            if (!Ys)
              for (; Xs.length && (rs = Xs[Xs.length - 1][0], "space" === rs || "comment" === rs);) this.tokenizer.back(Xs.pop());
            this.decl(Xs, Ys)
          } else this.unknownWord(Xs)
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
        raw(ss, ds, xs, fs) {
          let Bs, Gs, Xs, rs, Es = xs.length,
            qs = "",
            Ns = !0;
          for (let Ks = 0; Ks < Es; Ks += 1) Bs = xs[Ks], Gs = Bs[0], "space" !== Gs || Ks !== Es - 1 || fs ? "comment" === Gs ? (rs = xs[Ks - 1] ? xs[Ks - 1][0] : "empty", Xs = xs[Ks + 1] ? xs[Ks + 1][0] : "empty", Ys[rs] || Ys[Xs] || "," === qs.slice(-1) ? Ns = !1 : qs += Bs[1]) : qs += Bs[1] : Ns = !1;
          if (!Ns) {
            let fs = xs.reduce(((ss, ds) => ss + ds[1]), "");
            ss.raws[ds] = {
              raw: fs,
              value: qs
            }
          }
          ss[ds] = qs
        }
        rule(ss) {
          ss.pop();
          let ds = new Gs;
          this.init(ds, ss[0][2]), ds.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(ds, "selector", ss), this.current = ds
        }
        spacesAndCommentsFromEnd(ss) {
          let ds, xs = "";
          for (; ss.length && (ds = ss[ss.length - 1][0], "space" === ds || "comment" === ds);) xs = ss.pop()[1] + xs;
          return xs
        }
        spacesAndCommentsFromStart(ss) {
          let ds, xs = "";
          for (; ss.length && (ds = ss[0][0], "space" === ds || "comment" === ds);) xs += ss.shift()[1];
          return xs
        }
        spacesFromEnd(ss) {
          let ds, xs = "";
          for (; ss.length && (ds = ss[ss.length - 1][0], "space" === ds);) xs = ss.pop()[1] + xs;
          return xs
        }
        stringFrom(ss, ds) {
          let xs = "";
          for (let fs = ds; fs < ss.length; fs++) xs += ss[fs][1];
          return ss.splice(ds, ss.length - ds), xs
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
        unnamedAtrule(ss, ds) {
          throw this.input.error("At-rule without name", {
            offset: ds[2]
          }, {
            offset: ds[2] + ds[1].length
          })
        }
      }
    }

    function nd() {
      if (Nd) return qd;
      Nd = 1;
      let ss = Cd(),
        ds = Pd(),
        xs = Td();

      function fs(ss, fs) {
        let Bs = new xs(ss, fs),
          Gs = new ds(Bs);
        try {
          Gs.parse()
        } catch (Ys) {
          throw Ys
        }
        return Gs.root
      }
      return qd = fs, fs.default = fs, ss.registerParse(fs), qd
    }

    function Md() {
      if (wd) return Kd;
      wd = 1;
      let {
        isClean: ss,
        my: ds
      } = Sd(), xs = yd(), fs = Wd(), Bs = Cd(), Gs = Ad(), Ys = (zd(), od()), Xs = nd(), rs = Id();
      const Es = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        qs = {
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
        Ns = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ks(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function ws(ss) {
        let ds = !1,
          xs = Es[ss.type];
        return "decl" === ss.type ? ds = ss.prop.toLowerCase() : "atrule" === ss.type && (ds = ss.name.toLowerCase()), ds && ss.append ? [xs, xs + "-" + ds, 0, xs + "Exit", xs + "Exit-" + ds] : ds ? [xs, xs + "-" + ds, xs + "Exit", xs + "Exit-" + ds] : ss.append ? [xs, 0, xs + "Exit"] : [xs, xs + "Exit"]
      }

      function Ls(ss) {
        let ds;
        return ds = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : ws(ss), {
          eventIndex: 0,
          events: ds,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Vs(ds) {
        return ds[ss] = !1, ds.nodes && ds.nodes.forEach((ss => Vs(ss))), ds
      }
      let Fs = {};
      class is {
        constructor(ss, xs, fs) {
          let Gs;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof xs || null === xs || "root" !== xs.type && "document" !== xs.type)
            if (xs instanceof is || xs instanceof Ys) Gs = Vs(xs.root), xs.map && ("undefined" === typeof fs.map && (fs.map = {}), fs.map.inline || (fs.map.inline = !1), fs.map.prev = xs.map);
            else {
              let ss = Xs;
              fs.syntax && (ss = fs.syntax.parse), fs.parser && (ss = fs.parser), ss.parse && (ss = ss.parse);
              try {
                Gs = ss(xs, fs)
              } catch (rs) {
                this.processed = !0, this.error = rs
              }
              Gs && !Gs[ds] && Bs.rebuild(Gs)
            }
          else Gs = Vs(xs);
          this.result = new Ys(ss, Gs, fs), this.helpers = {
            ...Fs,
            postcss: Fs,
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
        handleError(ss, ds) {
          let xs = this.result.lastPlugin;
          try {
            ds && ds.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? xs.postcssVersion : (ss.plugin = xs.postcssPlugin, ss.setMessage())
          } catch (fs) {
            console && console.error && console.error(fs)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, ds, xs) => {
            this.listeners[ds] || (this.listeners[ds] = []), this.listeners[ds].push([ss, xs])
          };
          for (let ds of this.plugins)
            if ("object" === typeof ds)
              for (let xs in ds) {
                if (!qs[xs] && /^[A-Z]/.test(xs)) throw new Error(`Unknown event ${xs} in ${ds.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ns[xs])
                  if ("object" === typeof ds[xs])
                    for (let fs in ds[xs]) ss(ds, "*" === fs ? xs : xs + "-" + fs.toLowerCase(), ds[xs][fs]);
                  else "function" === typeof ds[xs] && ss(ds, xs, ds[xs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let xs = this.plugins[ss],
              fs = this.runOnRoot(xs);
            if (Ks(fs)) try {
              await fs
            } catch (ds) {
              throw this.handleError(ds)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ds = this.result.root;
            for (; !ds[ss];) {
              ds[ss] = !0;
              let fs = [Ls(ds)];
              for (; fs.length > 0;) {
                let ss = this.visitTick(fs);
                if (Ks(ss)) try {
                  await ss
                } catch (xs) {
                  let ss = fs[fs.length - 1].node;
                  throw this.handleError(xs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, fs] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === ds.type) {
                    let ss = ds.nodes.map((ss => fs(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await fs(ds, this.helpers)
                } catch (xs) {
                  throw this.handleError(xs)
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
                let ds = this.result.root.nodes.map((ds => ss.Once(ds, this.helpers)));
                return Ks(ds[0]) ? Promise.all(ds) : ds
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (ds) {
            throw this.handleError(ds)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            ds = fs;
          ss.syntax && (ds = ss.syntax.stringify), ss.stringifier && (ds = ss.stringifier), ds.stringify && (ds = ds.stringify);
          let Bs = new xs(ds, this.result.root, this.result.opts).generate();
          return this.result.css = Bs[0], this.result.map = Bs[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (Ks(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ds = this.result.root;
            for (; !ds[ss];) ds[ss] = !0, this.walkSync(ds);
            if (this.listeners.OnceExit)
              if ("document" === ds.type)
                for (let ss of ds.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, ds)
          }
          return this.result
        }
        then(ss, ds) {
          return this.async().then(ss, ds)
        }
        toString() {
          return this.css
        }
        visitSync(ss, ds) {
          for (let [fs, Bs] of ss) {
            let ss;
            this.result.lastPlugin = fs;
            try {
              ss = Bs(ds, this.helpers)
            } catch (xs) {
              throw this.handleError(xs, ds.proxyOf)
            }
            if ("root" !== ds.type && "document" !== ds.type && !ds.parent) return !0;
            if (Ks(ss)) throw this.getAsyncError()
          }
        }
        visitTick(ds) {
          let xs = ds[ds.length - 1],
            {
              node: fs,
              visitors: Bs
            } = xs;
          if ("root" !== fs.type && "document" !== fs.type && !fs.parent) return void ds.pop();
          if (Bs.length > 0 && xs.visitorIndex < Bs.length) {
            let [ss, ds] = Bs[xs.visitorIndex];
            xs.visitorIndex += 1, xs.visitorIndex === Bs.length && (xs.visitors = [], xs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return ds(fs.toProxy(), this.helpers)
            } catch (Ys) {
              throw this.handleError(Ys, fs)
            }
          }
          if (0 !== xs.iterator) {
            let Bs, Gs = xs.iterator;
            for (; Bs = fs.nodes[fs.indexes[Gs]];)
              if (fs.indexes[Gs] += 1, !Bs[ss]) return Bs[ss] = !0, void ds.push(Ls(Bs));
            xs.iterator = 0, delete fs.indexes[Gs]
          }
          let Gs = xs.events;
          for (; xs.eventIndex < Gs.length;) {
            let ds = Gs[xs.eventIndex];
            if (xs.eventIndex += 1, 0 === ds) return void(fs.nodes && fs.nodes.length && (fs[ss] = !0, xs.iterator = fs.getIterator()));
            if (this.listeners[ds]) return void(xs.visitors = this.listeners[ds])
          }
          ds.pop()
        }
        walkSync(ds) {
          ds[ss] = !0;
          let xs = ws(ds);
          for (let fs of xs)
            if (0 === fs) ds.nodes && ds.each((ds => {
              ds[ss] || this.walkSync(ds)
            }));
            else {
              let ss = this.listeners[fs];
              if (ss && this.visitSync(ss, ds.toProxy())) return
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
      return is.registerPostcss = ss => {
        Fs = ss
      }, Kd = is, is.default = is, rs.registerLazyResult(is), Gs.registerLazyResult(is), Kd
    }

    function td() {
      if (Od) return Fd;
      Od = 1;
      let ss = function() {
          if (Vd) return Ld;
          Vd = 1;
          let ss = yd(),
            ds = Wd(),
            xs = (zd(), nd());
          const fs = od();
          class Bs {
            constructor(xs, Bs, Gs) {
              let Ys;
              Bs = Bs.toString(), this.stringified = !1, this._processor = xs, this._css = Bs, this._opts = Gs, this._map = void 0;
              let Xs = ds;
              this.result = new fs(this._processor, Ys, this._opts), this.result.css = Bs;
              let rs = this;
              Object.defineProperty(this.result, "root", {
                get: () => rs.root
              });
              let Es = new ss(Xs, Ys, this._opts, Bs);
              if (Es.isMap()) {
                let [ss, ds] = Es.generate();
                ss && (this.result.css = ss), ds && (this.result.map = ds)
              } else Es.clearAnnotation(), this.result.css = Es.css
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
            then(ss, ds) {
              return this.async().then(ss, ds)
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
              let ss, ds = xs;
              try {
                ss = ds(this._css, this._opts)
              } catch (fs) {
                this.error = fs
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ld = Bs, Bs.default = Bs, Ld
        }(),
        ds = Md(),
        xs = Ad(),
        fs = Id();
      class Bs {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let ds = [];
          for (let xs of ss)
            if (!0 === xs.postcss ? xs = xs() : xs.postcss && (xs = xs.postcss), "object" === typeof xs && Array.isArray(xs.plugins)) ds = ds.concat(xs.plugins);
            else if ("object" === typeof xs && xs.postcssPlugin) ds.push(xs);
          else if ("function" === typeof xs) ds.push(xs);
          else {
            if ("object" !== typeof xs || !xs.parse && !xs.stringify) throw new Error(xs + " is not a PostCSS plugin")
          }
          return ds
        }
        process(xs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || fs.parser || fs.stringifier || fs.syntax ? new ds(this, xs, fs) : new ss(this, xs, fs)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return Fd = Bs, Bs.default = Bs, fs.registerProcessor(Bs), xs.registerProcessor(Bs), Fd
    }
    const hd = Kj(function() {
      if (ed) return gd;
      ed = 1;
      let ss = uj(),
        ds = Hd(),
        xs = Md(),
        fs = Cd(),
        Bs = td(),
        Gs = Wd(),
        Ys = function() {
          if (ud) return pd;
          ud = 1;
          let ss = Hd(),
            ds = Ud(),
            xs = Zd(),
            fs = md(),
            Bs = Td(),
            Gs = Id(),
            Ys = kd();

          function Xs(rs, Es) {
            if (Array.isArray(rs)) return rs.map((ss => Xs(ss)));
            let {
              inputs: qs,
              ...Ns
            } = rs;
            if (qs) {
              Es = [];
              for (let ss of qs) {
                let xs = {
                  ...ss,
                  __proto__: Bs.prototype
                };
                xs.map && (xs.map = {
                  ...xs.map,
                  __proto__: ds.prototype
                }), Es.push(xs)
              }
            }
            if (Ns.nodes && (Ns.nodes = rs.nodes.map((ss => Xs(ss, Es)))), Ns.source) {
              let {
                inputId: ss,
                ...ds
              } = Ns.source;
              Ns.source = ds, null != ss && (Ns.source.input = Es[ss])
            }
            if ("root" === Ns.type) return new Gs(Ns);
            if ("decl" === Ns.type) return new ss(Ns);
            if ("rule" === Ns.type) return new Ys(Ns);
            if ("comment" === Ns.type) return new xs(Ns);
            if ("atrule" === Ns.type) return new fs(Ns);
            throw new Error("Unknown node type: " + rs.type)
          }
          return pd = Xs, Xs.default = Xs, pd
        }(),
        Xs = Ad(),
        rs = ld(),
        Es = Zd(),
        qs = md(),
        Ns = od(),
        Ks = Td(),
        ws = nd(),
        Ls = Qd(),
        Vs = kd(),
        Fs = Id(),
        is = cd();

      function Os() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return 1 === ds.length && Array.isArray(ds[0]) && (ds = ds[0]), new Bs(ds)
      }
      return Os.plugin = function(ss, ds) {
        let xs, fs = !1;

        function Gs() {
          console && console.warn && !fs && (fs = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let xs = ds(...arguments);
          return xs.postcssPlugin = ss, xs.postcssVersion = (new Bs).version, xs
        }
        return Object.defineProperty(Gs, "postcss", {
          get: () => (xs || (xs = Gs()), xs)
        }), Gs.process = function(ss, ds, xs) {
          return Os([Gs(xs)]).process(ss, ds)
        }, Gs
      }, Os.stringify = Gs, Os.parse = ws, Os.fromJSON = Ys, Os.list = Ls, Os.comment = ss => new Es(ss), Os.atRule = ss => new qs(ss), Os.decl = ss => new ds(ss), Os.rule = ss => new Vs(ss), Os.root = ss => new Fs(ss), Os.document = ss => new Xs(ss), Os.CssSyntaxError = ss, Os.Declaration = ds, Os.o_ = fs, Os.Processor = Bs, Os.Document = Xs, Os.Comment = Es, Os.Warning = rs, Os.AtRule = qs, Os.Result = Ns, Os.Input = Ks, Os.Rule = Vs, Os.Root = Fs, Os.Node = is, xs.registerPostcss(Os), gd = Os, Os.default = Os, gd
    }());
    hd.stringify, hd.fromJSON, hd.plugin, hd.parse, hd.list, hd.document, hd.comment, hd.atRule, hd.rule, hd.decl, hd.root, hd.CssSyntaxError, hd.Declaration, hd.o_, hd.Processor, hd.Document, hd.Comment, hd.Warning, hd.AtRule, hd.Result, hd.Input, hd.Rule, hd.Root, hd.Node;
    const Dd = {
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

    function sx(ss, ds) {
      const xs = null == ds ? void 0 : ds.stylesWithHoverClass.get(ss);
      if (xs) return xs;
      let fs = ss;
      try {
        fs = hd([qj, Nj]).process(ss).css
      } catch (Bs) {
        console.warn("Failed to adapt css for replay", Bs)
      }
      return null == ds || ds.stylesWithHoverClass.set(ss, fs), fs
    }

    function jx() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const dx = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      xx = new WeakSet;

    function fx(ss) {
      if (ss.UNSAFE_allowUnprotectedRebuild) return;
      const ds = ss.doc.defaultView;
      if (ds && (!xx.has(ss.doc) || ! function(ss) {
          if (!ss || "IFRAME" !== ss.tagName) return !1;
          if (!("sandbox" in ss)) return !1;
          const ds = Array.from(ss.sandbox);
          return 1 === ds.length && "allow-same-origin" === ds[0]
        }(ds.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Jx(ss, ds, xs, fs) {
      const {
        doc: Bs,
        hackCss: Gs,
        cache: Ys
      } = fs;
      ss.childNodes.length ? function(ss, ds, xs, fs) {
        const Bs = [];
        for (const qs of ss.childNodes) qs.type === rs.Text && Bs.push(qs);
        const Gs = ds.split("/* rr_split */");
        for (; Gs.length > 1 && Gs.length > Bs.length;) Gs.splice(-2, 2, Gs.slice(-2).join(""));
        let Ys = "";
        xs && (Ys = sx(Gs.join(""), fs));
        let Xs = 0,
          Es = -1;
        for (let rs = 0; rs < Bs.length && rs !== Gs.length; rs++) {
          const ss = Bs[rs];
          let ds = Gs[rs];
          const fs = rs < Gs.length - 1 ? Gs[rs + 1] : null;
          if (xs && fs) {
            let ss = Xs,
              xs = fs.length;
            xs = Math.min(xs, 30);
            let Bs = !1;
            for (; xs > 2; xs--) {
              const ds = fs.substring(0, xs),
                Gs = Ys.substring(Xs).indexOf(ds);
              if (Bs = -1 !== Gs, Bs) {
                ss += Gs;
                break
              }
            }
            Bs || (ss += ds.length), ds = Ys.substring(Xs, ss), Xs = ss
          } else xs && (ds = Ys.substring(Xs)); - 1 !== Es && (ds = ds.substring(Es)), fs && (-1 !== Es || ds.endsWith("0p") && fs.startsWith("x")) && (Es = fs.indexOf("}"), -1 !== Es && (Es += 1, ds += fs.substring(0, Es))), ss.textContent = ds
        }
      }(ss, xs, Gs, Ys) : (Gs && (xs = sx(xs, Ys)), ds.appendChild(Bs.createTextNode(xs)))
    }

    function Bx(ss, ds) {
      var xs;
      const {
        doc: fs,
        hackCss: Bs,
        cache: Gs
      } = ds;
      switch (ss.type) {
        case rs.Document:
          return fs.implementation.createDocument(null, "", null);
        case rs.DocumentType:
          return fs.implementation.createDocumentType(ss.name || "html", ss.publicId, ss.systemId);
        case rs.Element: {
          const Bs = function(ss) {
            let ds = Dd[ss.tagName] ? Dd[ss.tagName] : ss.tagName;
            return "link" === ds && ss.attributes._cssText && (ds = "style"), ds
          }(ss);
          let Gs;
          ss.isSVG ? Gs = fs.createElementNS("http://www.w3.org/2000/svg", Bs) : (ss.isCustom && (null == (xs = fs.defaultView) ? void 0 : xs.customElements) && !fs.defaultView.customElements.get(ss.tagName) && fs.defaultView.customElements.define(ss.tagName, class extends fs.defaultView.HTMLElement {}), Gs = fs.createElement(Bs));
          const Xs = {};
          for (const xs in ss.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ss.attributes, xs)) continue;
            let rs = ss.attributes[xs];
            if (("option" !== Bs || "selected" !== xs || !1 !== rs) && null !== rs)
              if (!0 === rs && (rs = ""), xs.startsWith("rr_")) Xs[xs] = rs;
              else {
                if ("string" !== typeof rs);
                else {
                  if ("style" === Bs && "_cssText" === xs) {
                    Jx(ss, Gs, rs, ds);
                    continue
                  }
                  if ("textarea" === Bs && "value" === xs) {
                    Gs.appendChild(fs.createTextNode(rs)), ss.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ss.isSVG && "xlink:href" === xs) Gs.setAttributeNS("http://www.w3.org/1999/xlink", xs, rs.toString());
                  else if ("onload" === xs || "onclick" === xs || "onmouse" === xs.substring(0, 7)) Gs.setAttribute("_" + xs, rs.toString());
                  else {
                    if ("meta" === Bs && "Content-Security-Policy" === ss.attributes["http-equiv"] && "content" === xs) {
                      Gs.setAttribute("csp-content", rs.toString());
                      continue
                    }
                    "link" === Bs && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === Bs && "prefetch" === ss.attributes.rel && "string" === typeof ss.attributes.href && "js" === Ts(ss.attributes.href) || ("img" === Bs && ss.attributes.srcset && ss.attributes.rr_dataURL ? Gs.setAttribute("rrweb-original-srcset", ss.attributes.srcset) : Gs.setAttribute(xs, rs.toString()))
                  }
                } catch (Ys) {}
              }
          }
          for (const ds in Xs) {
            const xs = Xs[ds];
            if ("canvas" === Bs && "rr_dataURL" === ds) {
              const ss = fs.createElement("img");
              ss.onload = () => {
                const ds = Gs.getContext("2d");
                ds && ds.drawImage(ss, 0, 0, ss.width, ss.height)
              }, ss.src = xs.toString(), Gs.RRNodeType && (Gs.rr_dataURL = xs.toString())
            } else if ("img" === Bs && "rr_dataURL" === ds) {
              const ds = Gs;
              ds.currentSrc.startsWith("data:") || (ds.setAttribute("rrweb-original-src", ss.attributes.src), ds.src = xs.toString())
            }
            if ("rr_width" === ds) Gs.style.setProperty("width", xs.toString());
            else if ("rr_height" === ds) Gs.style.setProperty("height", xs.toString());
            else if ("rr_mediaCurrentTime" === ds && "number" === typeof xs) Gs.currentTime = xs;
            else if ("rr_mediaState" === ds) switch (xs) {
              case "played":
                Gs.play().catch((ss => console.warn("media playback error", ss)));
                break;
              case "paused":
                Gs.pause()
            } else "rr_mediaPlaybackRate" === ds && "number" === typeof xs ? Gs.playbackRate = xs : "rr_mediaMuted" === ds && "boolean" === typeof xs ? Gs.muted = xs : "rr_mediaLoop" === ds && "boolean" === typeof xs ? Gs.loop = xs : "rr_mediaVolume" === ds && "number" === typeof xs ? Gs.volume = xs : "rr_open_mode" === ds && Gs.setAttribute("rr_open_mode", xs)
          }
          if (ss.isShadowHost)
            if (Gs.shadowRoot)
              for (; Gs.shadowRoot.firstChild;) Gs.shadowRoot.removeChild(Gs.shadowRoot.firstChild);
            else Gs.attachShadow({
              mode: "open"
            });
          return "input" !== Bs && "textarea" !== Bs || Gs.setAttribute("autocomplete", "off"), Gs
        }
        case rs.Text:
          return ss.isStyle && Bs ? fs.createTextNode(sx(ss.textContent, Gs)) : fs.createTextNode(ss.textContent);
        case rs.CDATA:
          return fs.createCDATASection(ss.textContent);
        case rs.Comment:
          return fs.createComment(ss.textContent);
        default:
          return null
      }
    }

    function Gx(ss, ds) {
      const {
        doc: xs,
        mirror: fs,
        skipChild: Bs = !1,
        hackCss: Gs = !0,
        afterAppend: Ys,
        cache: Xs
      } = ds;
      if (fs.has(ss.id)) {
        const ds = fs.dGs(ss.id),
          xs = fs.getMeta(ds);
        if (qs = ss, (Es = xs) && qs && Es.type === qs.type && (Es.type === rs.Document ? Es.compatMode === qs.compatMode : Es.type === rs.DocumentType ? Es.name === qs.name && Es.publicId === qs.publicId && Es.systemId === qs.systemId : Es.type === rs.Comment || Es.type === rs.Text || Es.type === rs.CDATA ? Es.textContent === qs.textContent : Es.type === rs.Element && Es.tagName === qs.tagName && JSON.stringify(Es.attributes) === JSON.stringify(qs.attributes) && Es.isSVG === qs.isSVG && Es.needBlock === qs.needBlock)) return fs.dGs(ss.id)
      }
      var Es, qs;
      let Ns = Bx(ss, {
        doc: xs,
        hackCss: Gs,
        cache: Xs
      });
      if (!Ns) return null;
      if (ss.rootId && fs.dGs(ss.rootId) !== xs && fs.replace(ss.rootId, xs), ss.type === rs.Document && (xs.close(), xs.open(), "BackCompat" === ss.compatMode && ss.childNodes && ss.childNodes[0].type !== rs.DocumentType && (ss.childNodes[0].type === rs.Element && "xmlns" in ss.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ss.childNodes[0].attributes.xmlns ? xs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : xs.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Ns = xs), fs.add(Ns, ss), (ss.type === rs.Document || ss.type === rs.Element) && !Bs)
        for (const Ks of ss.childNodes) {
          const ds = Gx(Ks, {
            doc: xs,
            mirror: fs,
            skipChild: !1,
            hackCss: Gs,
            afterAppend: Ys,
            cache: Xs
          });
          if (ds) {
            if (Ks.isShadow && us(Ns) && Ns.shadowRoot) Ns.shadowRoot.appendChild(ds);
            else if (ss.type === rs.Document && Ks.type == rs.Element) {
              const ss = ds;
              let xs = null;
              ss.childNodes.forEach((ss => {
                "BODY" === ss.nodeName && (xs = ss)
              })), xs ? (ss.removeChild(xs), Ns.appendChild(ds), ss.appendChild(xs)) : Ns.appendChild(ds)
            } else Ns.appendChild(ds);
            Ys && Ys(ds, Ks.id)
          } else console.warn("Failed to rebuild", Ks)
        }
      return Ns
    }

    function Yx(ss, ds) {
      fx(ds);
      const {
        doc: xs,
        onVisit: fs,
        hackCss: Bs = !0,
        afterAppend: Gs,
        cache: Ys,
        mirror: Xs = new bs
      } = ds, Es = Gx(ss, {
        doc: xs,
        mirror: Xs,
        skipChild: !1,
        hackCss: Bs,
        afterAppend: Gs,
        cache: Ys
      });
      return function(ss, ds) {
        for (const fs of ss.getIds()) ss.has(fs) && (xs = ss.dGs(fs), ds(xs));
        var xs
      }(Xs, (ss => {
        fs && fs(ss),
          function(ss, ds) {
            const xs = ds.getMeta(ss);
            if ((null == xs ? void 0 : xs.type) !== rs.Element) return;
            const fs = ss;
            for (const Bs in xs.attributes) {
              if (!Object.prototype.hasOwnProperty.call(xs.attributes, Bs) || !Bs.startsWith("rr_")) continue;
              const ss = xs.attributes[Bs];
              "rr_scrollLeft" === Bs && (fs.scrollLeft = ss), "rr_scrollTop" === Bs && (fs.scrollTop = ss)
            }
          }(ss, Xs)
      })), Es
    }
    var Xx = Object.defineProperty,
      rx = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? Xx(ss, ds, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xs
      }) : ss[ds] = xs)(ss, "symbol" !== typeof ds ? ds + "" : ds, xs),
      Ex = Object.defineProperty,
      qx = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? Ex(ss, ds, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xs
      }) : ss[ds] = xs)(ss, "symbol" !== typeof ds ? ds + "" : ds, xs);
    Date.now().toString();
    let Nx = class {
      constructor() {
        qx(this, "idNodeMap", new Map), qx(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var ds;
        if (!ss) return -1;
        return (null == (ds = this.getMeta(ss)) ? void 0 : ds.id) ?? -1
      }
      dGs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const ds = this.getId(ss);
        this.idNodeMap.delete(ds), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, ds) {
        const xs = ds.id;
        this.idNodeMap.set(xs, ss), this.nodeMetaMap.set(ss, ds)
      }
      replace(ss, ds) {
        const xs = this.dGs(ss);
        if (xs) {
          const ss = this.nodeMetaMap.get(xs);
          ss && this.nodeMetaMap.set(ds, ss)
        }
        this.idNodeMap.set(ss, ds)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Kx(ss) {
      return ss && ss.__esModule && Object.prototype.hasOwnProperty.call(ss, "default") ? ss.default : ss
    }

    function wx(ss) {
      if (ss.__esModule) return ss;
      var ds = ss.default;
      if ("function" == typeof ds) {
        var xs = function ss() {
          return this instanceof ss ? Reflect.construct(ds, arguments, this.constructor) : ds.apply(this, arguments)
        };
        xs.prototype = ds.prototype
      } else xs = {};
      return Object.defineProperty(xs, "__esModule", {
        value: !0
      }), Object.keys(ss).forEach((function(ds) {
        var fs = Object.getOwnPropertyDescriptor(ss, ds);
        Object.defineProperty(xs, ds, fs.get ? fs : {
          enumerable: !0,
          get: function() {
            return ss[ds]
          }
        })
      })), xs
    }
    var Lx, Vx = {
      exports: {}
    };

    function Fx() {
      if (Lx) return Vx.exports;
      Lx = 1;
      var ss = String,
        ds = function() {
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
      return Vx.exports = ds(), Vx.exports.createColors = ds, Vx.exports
    }
    const ix = wx(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Ox, px;

    function ux() {
      if (px) return Ox;
      px = 1;
      let ss = Fx(),
        ds = ix;
      class xs extends Error {
        constructor(ss, ds, fs, Bs, Gs, Ys) {
          super(ss), this.name = "CssSyntaxError", this.reason = ss, Gs && (this.file = Gs), Bs && (this.source = Bs), Ys && (this.plugin = Ys), "undefined" !== typeof ds && "undefined" !== typeof fs && ("number" === typeof ds ? (this.line = ds, this.column = fs) : (this.line = ds.line, this.column = ds.column, this.endLine = fs.line, this.endColumn = fs.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, xs)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(xs) {
          if (!this.source) return "";
          let fs = this.source;
          null == xs && (xs = ss.isColorSupported), ds && xs && (fs = ds(fs));
          let Bs, Gs, Ys = fs.split(/\r?\n/),
            Xs = Math.max(this.line - 3, 0),
            rs = Math.min(this.line + 2, Ys.length),
            Es = String(rs).length;
          if (xs) {
            let {
              bold: ds,
              gray: xs,
              red: fs
            } = ss.createColors(!0);
            Bs = ss => ds(fs(ss)), Gs = ss => xs(ss)
          } else Bs = Gs = ss => ss;
          return Ys.slice(Xs, rs).map(((ss, ds) => {
            let xs = Xs + 1 + ds,
              fs = " " + (" " + xs).slice(-Es) + " | ";
            if (xs === this.line) {
              let ds = Gs(fs.replace(/\d/g, " ")) + ss.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Bs(">") + Gs(fs) + ss + "\n " + ds + Bs("^")
            }
            return " " + Gs(fs) + ss
          })).join("\n")
        }
        toString() {
          let ss = this.showSourceCode();
          return ss && (ss = "\n\n" + ss + "\n"), this.name + ": " + this.message + ss
        }
      }
      return Ox = xs, xs.default = xs, Ox
    }
    var gx, ex, Rx, Sx, bx, Wx, cx, Hx, vx, Ux, Tx, yx, Zx, Cx, Ax, zx, ax, lx, ox, mx, Ix, Qx, kx, Px, nx, Mx, tx, hx, Dx, sf, jf, df, xf, ff, Jf, Bf, Gf, Yf, Xf, rf, Ef, qf, Nf, Kf, wf, Lf, Vf, Ff, Of, pf, uf, gf, ef, Rf = {};

    function Sf() {
      return gx || (gx = 1, Rf.isClean = Symbol("isClean"), Rf.my = Symbol("my")), Rf
    }

    function bf() {
      if (Rx) return ex;
      Rx = 1;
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
      class ds {
        constructor(ss) {
          this.builder = ss
        }
        atrule(ss, ds) {
          let xs = "@" + ss.name,
            fs = ss.params ? this.rawValue(ss, "params") : "";
          if ("undefined" !== typeof ss.raws.afterName ? xs += ss.raws.afterName : fs && (xs += " "), ss.nodes) this.block(ss, xs + fs);
          else {
            let Bs = (ss.raws.between || "") + (ds ? ";" : "");
            this.builder(xs + fs + Bs, ss)
          }
        }
        beforeAfter(ss, ds) {
          let xs;
          xs = "decl" === ss.type ? this.raw(ss, null, "beforeDecl") : "comment" === ss.type ? this.raw(ss, null, "beforeComment") : "before" === ds ? this.raw(ss, null, "beforeRule") : this.raw(ss, null, "beforeClose");
          let fs = ss.parent,
            Bs = 0;
          for (; fs && "root" !== fs.type;) Bs += 1, fs = fs.parent;
          if (xs.includes("\n")) {
            let ds = this.raw(ss, null, "indent");
            if (ds.length)
              for (let ss = 0; ss < Bs; ss++) xs += ds
          }
          return xs
        }
        block(ss, ds) {
          let xs, fs = this.raw(ss, "between", "beforeOpen");
          this.builder(ds + fs + "{", ss, "start"), ss.nodes && ss.nodes.length ? (this.body(ss), xs = this.raw(ss, "after")) : xs = this.raw(ss, "after", "emptyBody"), xs && this.builder(xs), this.builder("}", ss, "end")
        }
        body(ss) {
          let ds = ss.nodes.length - 1;
          for (; ds > 0 && "comment" === ss.nodes[ds].type;) ds -= 1;
          let xs = this.raw(ss, "semicolon");
          for (let fs = 0; fs < ss.nodes.length; fs++) {
            let Bs = ss.nodes[fs],
              Gs = this.raw(Bs, "before");
            Gs && this.builder(Gs), this.stringify(Bs, ds !== fs || xs)
          }
        }
        comment(ss) {
          let ds = this.raw(ss, "left", "commentLeft"),
            xs = this.raw(ss, "right", "commentRight");
          this.builder("/*" + ds + ss.text + xs + "*/", ss)
        }
        decl(ss, ds) {
          let xs = this.raw(ss, "between", "colon"),
            fs = ss.prop + xs + this.rawValue(ss, "value");
          ss.important && (fs += ss.raws.important || " !important"), ds && (fs += ";"), this.builder(fs, ss)
        }
        document(ss) {
          this.body(ss)
        }
        raw(ds, xs, fs) {
          let Bs;
          if (fs || (fs = xs), xs && (Bs = ds.raws[xs], "undefined" !== typeof Bs)) return Bs;
          let Gs = ds.parent;
          if ("before" === fs) {
            if (!Gs || "root" === Gs.type && Gs.first === ds) return "";
            if (Gs && "document" === Gs.type) return ""
          }
          if (!Gs) return ss[fs];
          let Ys = ds.root();
          if (Ys.rawCache || (Ys.rawCache = {}), "undefined" !== typeof Ys.rawCache[fs]) return Ys.rawCache[fs];
          if ("before" === fs || "after" === fs) return this.beforeAfter(ds, fs);
          {
            let ss = "raw" + ((Xs = fs)[0].toUpperCase() + Xs.slice(1));
            this[ss] ? Bs = this[ss](Ys, ds) : Ys.walk((ss => {
              if (Bs = ss.raws[xs], "undefined" !== typeof Bs) return !1
            }))
          }
          var Xs;
          return "undefined" === typeof Bs && (Bs = ss[fs]), Ys.rawCache[fs] = Bs, Bs
        }
        rawBeforeClose(ss) {
          let ds;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length > 0 && "undefined" !== typeof ss.raws.after) return ds = ss.raws.after, ds.includes("\n") && (ds = ds.replace(/[^\n]+$/, "")), !1
          })), ds && (ds = ds.replace(/\S/g, "")), ds
        }
        rawBeforeComment(ss, ds) {
          let xs;
          return ss.walkComments((ss => {
            if ("undefined" !== typeof ss.raws.before) return xs = ss.raws.before, xs.includes("\n") && (xs = xs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xs ? xs = this.raw(ds, null, "beforeDecl") : xs && (xs = xs.replace(/\S/g, "")), xs
        }
        rawBeforeDecl(ss, ds) {
          let xs;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.before) return xs = ss.raws.before, xs.includes("\n") && (xs = xs.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xs ? xs = this.raw(ds, null, "beforeRule") : xs && (xs = xs.replace(/\S/g, "")), xs
        }
        rawBeforeOpen(ss) {
          let ds;
          return ss.walk((ss => {
            if ("decl" !== ss.type && (ds = ss.raws.between, "undefined" !== typeof ds)) return !1
          })), ds
        }
        rawBeforeRule(ss) {
          let ds;
          return ss.walk((xs => {
            if (xs.nodes && (xs.parent !== ss || ss.first !== xs) && "undefined" !== typeof xs.raws.before) return ds = xs.raws.before, ds.includes("\n") && (ds = ds.replace(/[^\n]+$/, "")), !1
          })), ds && (ds = ds.replace(/\S/g, "")), ds
        }
        rawColon(ss) {
          let ds;
          return ss.walkDecls((ss => {
            if ("undefined" !== typeof ss.raws.between) return ds = ss.raws.between.replace(/[^\s:]/g, ""), !1
          })), ds
        }
        rawEmptyBody(ss) {
          let ds;
          return ss.walk((ss => {
            if (ss.nodes && 0 === ss.nodes.length && (ds = ss.raws.after, "undefined" !== typeof ds)) return !1
          })), ds
        }
        rawIndent(ss) {
          if (ss.raws.indent) return ss.raws.indent;
          let ds;
          return ss.walk((xs => {
            let fs = xs.parent;
            if (fs && fs !== ss && fs.parent && fs.parent === ss && "undefined" !== typeof xs.raws.before) {
              let ss = xs.raws.before.split("\n");
              return ds = ss[ss.length - 1], ds = ds.replace(/\S/g, ""), !1
            }
          })), ds
        }
        rawSemicolon(ss) {
          let ds;
          return ss.walk((ss => {
            if (ss.nodes && ss.nodes.length && "decl" === ss.last.type && (ds = ss.raws.semicolon, "undefined" !== typeof ds)) return !1
          })), ds
        }
        rawValue(ss, ds) {
          let xs = ss[ds],
            fs = ss.raws[ds];
          return fs && fs.value === xs ? fs.raw : xs
        }
        root(ss) {
          this.body(ss), ss.raws.after && this.builder(ss.raws.after)
        }
        rule(ss) {
          this.block(ss, this.rawValue(ss, "selector")), ss.raws.ownSemicolon && this.builder(ss.raws.ownSemicolon, ss, "end")
        }
        stringify(ss, ds) {
          if (!this[ss.type]) throw new Error("Unknown AST node type " + ss.type + ". Maybe you need to change PostCSS stringifier.");
          this[ss.type](ss, ds)
        }
      }
      return ex = ds, ds.default = ds, ex
    }

    function Wf() {
      if (bx) return Sx;
      bx = 1;
      let ss = bf();

      function ds(ds, xs) {
        new ss(xs).stringify(ds)
      }
      return Sx = ds, ds.default = ds, Sx
    }

    function Hf() {
      if (cx) return Wx;
      cx = 1;
      let {
        isClean: ss,
        my: ds
      } = Sf(), xs = ux(), fs = bf(), Bs = Wf();

      function Gs(ss, ds) {
        let xs = new ss.constructor;
        for (let fs in ss) {
          if (!Object.prototype.hasOwnProperty.call(ss, fs)) continue;
          if ("proxyCache" === fs) continue;
          let Bs = ss[fs],
            Ys = typeof Bs;
          "parent" === fs && "object" === Ys ? ds && (xs[fs] = ds) : "source" === fs ? xs[fs] = Bs : Array.isArray(Bs) ? xs[fs] = Bs.map((ss => Gs(ss, xs))) : ("object" === Ys && null !== Bs && (Bs = Gs(Bs)), xs[fs] = Bs)
        }
        return xs
      }
      class Ys {
        constructor() {
          let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ss] = !1, this[ds] = !0;
          for (let ss in xs)
            if ("nodes" === ss) {
              this.nodes = [];
              for (let ds of xs[ss]) "function" === typeof ds.clone ? this.append(ds.clone()) : this.append(ds)
            } else this[ss] = xs[ss]
        }
        addToError(ss) {
          if (ss.postcssNode = this, ss.stack && this.source && /\n\s{4}at /.test(ss.stack)) {
            let ds = this.source;
            ss.stack = ss.stack.replace(/\n\s{4}at /, `$&${ds.input.from}:${ds.start.line}:${ds.start.column}$&`)
          }
          return ss
        }
        after(ss) {
          return this.parent.insertAfter(this, ss), this
        }
        assign() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ds in ss) this[ds] = ss[ds];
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
            ds = Gs(this);
          for (let xs in ss) ds[xs] = ss[xs];
          return ds
        }
        cloneAfter() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ds = this.clone(ss);
          return this.parent.insertAfter(this, ds), ds
        }
        cloneBefore() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ds = this.clone(ss);
          return this.parent.insertBefore(this, ds), ds
        }
        error(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: xs,
              start: fs
            } = this.rangeBy(ds);
            return this.source.input.error(ss, {
              column: fs.column,
              line: fs.line
            }, {
              column: xs.column,
              line: xs.line
            }, ds)
          }
          return new xs(ss)
        }
        getProxyProcessor() {
          return {
            get: (ss, ds) => "proxyOf" === ds ? ss : "root" === ds ? () => ss.root().toProxy() : ss[ds],
            set: (ss, ds, xs) => (ss[ds] === xs || (ss[ds] = xs, "prop" !== ds && "value" !== ds && "name" !== ds && "params" !== ds && "important" !== ds && "text" !== ds || ss.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ss]) {
            this[ss] = !1;
            let ds = this;
            for (; ds = ds.parent;) ds[ss] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss + 1]
        }
        positionBy(ss, ds) {
          let xs = this.source.start;
          if (ss.index) xs = this.positionInside(ss.index, ds);
          else if (ss.word) {
            let fs = (ds = this.toString()).indexOf(ss.word); - 1 !== fs && (xs = this.positionInside(fs, ds))
          }
          return xs
        }
        positionInside(ss, ds) {
          let xs = ds || this.toString(),
            fs = this.source.start.column,
            Bs = this.source.start.line;
          for (let Gs = 0; Gs < ss; Gs++) "\n" === xs[Gs] ? (fs = 1, Bs += 1) : fs += 1;
          return {
            column: fs,
            line: Bs
          }
        }
        prev() {
          if (!this.parent) return;
          let ss = this.parent.index(this);
          return this.parent.nodes[ss - 1]
        }
        rangeBy(ss) {
          let ds = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            xs = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ds.column + 1,
              line: ds.line
            };
          if (ss.word) {
            let fs = this.toString(),
              Bs = fs.indexOf(ss.word); - 1 !== Bs && (ds = this.positionInside(Bs, fs), xs = this.positionInside(Bs + ss.word.length, fs))
          } else ss.start ? ds = {
            column: ss.start.column,
            line: ss.start.line
          } : ss.index && (ds = this.positionInside(ss.index)), ss.end ? xs = {
            column: ss.end.column,
            line: ss.end.line
          } : "number" === typeof ss.endIndex ? xs = this.positionInside(ss.endIndex) : ss.index && (xs = this.positionInside(ss.index + 1));
          return (xs.line < ds.line || xs.line === ds.line && xs.column <= ds.column) && (xs = {
            column: ds.column + 1,
            line: ds.line
          }), {
            end: xs,
            start: ds
          }
        }
        raw(ss, ds) {
          return (new fs).raw(this, ss, ds)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let fs = this,
              Bs = !1;
            for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
            for (let ss of ds) ss === this ? Bs = !0 : Bs ? (this.parent.insertAfter(fs, ss), fs = ss) : this.parent.insertBefore(fs, ss);
            Bs || this.remove()
          }
          return this
        }
        root() {
          let ss = this;
          for (; ss.parent && "document" !== ss.parent.type;) ss = ss.parent;
          return ss
        }
        toJSON(ss, ds) {
          let xs = {},
            fs = null == ds;
          ds = ds || new Map;
          let Bs = 0;
          for (let Gs in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Gs)) continue;
            if ("parent" === Gs || "proxyCache" === Gs) continue;
            let ss = this[Gs];
            if (Array.isArray(ss)) xs[Gs] = ss.map((ss => "object" === typeof ss && ss.toJSON ? ss.toJSON(null, ds) : ss));
            else if ("object" === typeof ss && ss.toJSON) xs[Gs] = ss.toJSON(null, ds);
            else if ("source" === Gs) {
              let fs = ds.get(ss.input);
              null == fs && (fs = Bs, ds.set(ss.input, Bs), Bs++), xs[Gs] = {
                end: ss.end,
                inputId: fs,
                start: ss.start
              }
            } else xs[Gs] = ss
          }
          return fs && (xs.inputs = [...ds.keys()].map((ss => ss.toJSON()))), xs
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bs;
          ss.stringify && (ss = ss.stringify);
          let ds = "";
          return ss(this, (ss => {
            ds += ss
          })), ds
        }
        warn(ss, ds, xs) {
          let fs = {
            node: this
          };
          for (let Bs in xs) fs[Bs] = xs[Bs];
          return ss.warn(ds, fs)
        }
        get proxyOf() {
          return this
        }
      }
      return Wx = Ys, Ys.default = Ys, Wx
    }

    function vf() {
      if (vx) return Hx;
      vx = 1;
      let ss = Hf();
      class ds extends ss {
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
      return Hx = ds, ds.default = ds, Hx
    }

    function Uf() {
      if (Tx) return Ux;
      Tx = 1;
      return Ux = {
        nanoid: function() {
          let ss = "",
            ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ds--;) ss += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ss
        },
        customAlphabet: function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let xs = "",
              fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ds;
            for (; fs--;) xs += ss[Math.random() * ss.length | 0];
            return xs
          }
        }
      }, Ux
    }

    function Tf() {
      if (Zx) return yx;
      Zx = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ds
      } = ix, {
        existsSync: xs,
        readFileSync: fs
      } = ix, {
        dirname: Bs,
        join: Gs
      } = ix;
      class Ys {
        constructor(ss, ds) {
          if (!1 === ds.map) return;
          this.loadAnnotation(ss), this.inline = this.startWith(this.annotation, "data:");
          let xs = ds.map ? ds.map.prev : void 0,
            fs = this.loadMap(ds.from, xs);
          !this.mapFile && ds.from && (this.mapFile = ds.from), this.mapFile && (this.root = Bs(this.mapFile)), fs && (this.text = fs)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ss(this.text)), this.consumerCache
        }
        decodeInline(ss) {
          if (/^data:application\/json;charset=utf-?8,/.test(ss) || /^data:application\/json,/.test(ss)) return decodeURIComponent(ss.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ss) || /^data:application\/json;base64,/.test(ss)) return ds = ss.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ds, "base64").toString() : window.atob(ds);
          var ds;
          let xs = ss.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + xs)
        }
        getAnnotationURL(ss) {
          return ss.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ss) {
          return "object" === typeof ss && ("string" === typeof ss.mappings || "string" === typeof ss._mappings || Array.isArray(ss.sections))
        }
        loadAnnotation(ss) {
          let ds = ss.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ds) return;
          let xs = ss.lastIndexOf(ds.pop()),
            fs = ss.indexOf("*/", xs);
          xs > -1 && fs > -1 && (this.annotation = this.getAnnotationURL(ss.substring(xs, fs)))
        }
        loadFile(ss) {
          if (this.root = Bs(ss), xs(ss)) return this.mapFile = ss, fs(ss, "utf-8").toString().trim()
        }
        loadMap(xs, fs) {
          if (!1 === fs) return !1;
          if (fs) {
            if ("string" === typeof fs) return fs;
            if ("function" !== typeof fs) {
              if (fs instanceof ss) return ds.fromSourceMap(fs).toString();
              if (fs instanceof ds) return fs.toString();
              if (this.isMap(fs)) return JSON.stringify(fs);
              throw new Error("Unsupported previous source map format: " + fs.toString())
            } {
              let ss = fs(xs);
              if (ss) {
                let ds = this.loadFile(ss);
                if (!ds) throw new Error("Unable to load previous source map: " + ss.toString());
                return ds
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ss = this.annotation;
              return xs && (ss = Gs(Bs(xs), ss)), this.loadFile(ss)
            }
          }
        }
        startWith(ss, ds) {
          return !!ss && ss.substr(0, ds.length) === ds
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return yx = Ys, Ys.default = Ys, yx
    }

    function yf() {
      if (Ax) return Cx;
      Ax = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ds
      } = ix, {
        fileURLToPath: xs,
        pathToFileURL: fs
      } = ix, {
        isAbsolute: Bs,
        resolve: Gs
      } = ix, {
        nanoid: Ys
      } = Uf(), Xs = ix, rs = ux(), Es = Tf(), qs = Symbol("fromOffsetCache"), Ns = Boolean(ss && ds), Ks = Boolean(Gs && Bs);
      class ws {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ss || "undefined" === typeof ss || "object" === typeof ss && !ss.toString) throw new Error(`PostCSS received ${ss} instead of CSS string`);
          if (this.css = ss.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ds.from && (!Ks || /^\w+:\/\//.test(ds.from) || Bs(ds.from) ? this.file = ds.from : this.file = Gs(ds.from)), Ks && Ns) {
            let ss = new Es(this.css, ds);
            if (ss.text) {
              this.map = ss;
              let ds = ss.consumer().file;
              !this.file && ds && (this.file = this.mapResolve(ds))
            }
          }
          this.file || (this.id = "<input css " + Ys(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ss, ds, xs) {
          let Bs, Gs, Ys, Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ds && "object" === typeof ds) {
            let ss = ds,
              fs = xs;
            if ("number" === typeof ss.offset) {
              let fs = this.fromOffset(ss.offset);
              ds = fs.line, xs = fs.col
            } else ds = ss.line, xs = ss.column;
            if ("number" === typeof fs.offset) {
              let ss = this.fromOffset(fs.offset);
              Gs = ss.line, Ys = ss.col
            } else Gs = fs.line, Ys = fs.column
          } else if (!xs) {
            let ss = this.fromOffset(ds);
            ds = ss.line, xs = ss.col
          }
          let Es = this.origin(ds, xs, Gs, Ys);
          return Bs = Es ? new rs(ss, void 0 === Es.endLine ? Es.line : {
            column: Es.column,
            line: Es.line
          }, void 0 === Es.endLine ? Es.column : {
            column: Es.endColumn,
            line: Es.endLine
          }, Es.source, Es.file, Xs.plugin) : new rs(ss, void 0 === Gs ? ds : {
            column: xs,
            line: ds
          }, void 0 === Gs ? xs : {
            column: Ys,
            line: Gs
          }, this.css, this.file, Xs.plugin), Bs.input = {
            column: xs,
            endColumn: Ys,
            endLine: Gs,
            line: ds,
            source: this.css
          }, this.file && (fs && (Bs.input.url = fs(this.file).toString()), Bs.input.file = this.file), Bs
        }
        fromOffset(ss) {
          let ds, xs;
          if (this[qs]) xs = this[qs];
          else {
            let ss = this.css.split("\n");
            xs = new Array(ss.length);
            let ds = 0;
            for (let fs = 0, Bs = ss.length; fs < Bs; fs++) xs[fs] = ds, ds += ss[fs].length + 1;
            this[qs] = xs
          }
          ds = xs[xs.length - 1];
          let fs = 0;
          if (ss >= ds) fs = xs.length - 1;
          else {
            let ds, Bs = xs.length - 2;
            for (; fs < Bs;)
              if (ds = fs + (Bs - fs >> 1), ss < xs[ds]) Bs = ds - 1;
              else {
                if (!(ss >= xs[ds + 1])) {
                  fs = ds;
                  break
                }
                fs = ds + 1
              }
          }
          return {
            col: ss - xs[fs] + 1,
            line: fs + 1
          }
        }
        mapResolve(ss) {
          return /^\w+:\/\//.test(ss) ? ss : Gs(this.map.consumer().sourceRoot || this.map.root || ".", ss)
        }
        origin(ss, ds, Gs, Ys) {
          if (!this.map) return !1;
          let Xs, rs, Es = this.map.consumer(),
            qs = Es.originalPositionFor({
              column: ds,
              line: ss
            });
          if (!qs.source) return !1;
          "number" === typeof Gs && (Xs = Es.originalPositionFor({
            column: Ys,
            line: Gs
          })), rs = Bs(qs.source) ? fs(qs.source) : new URL(qs.source, this.map.consumer().sourceRoot || fs(this.map.mapFile));
          let Ns = {
            column: qs.column,
            endColumn: Xs && Xs.column,
            endLine: Xs && Xs.line,
            line: qs.line,
            url: rs.toString()
          };
          if ("file:" === rs.protocol) {
            if (!xs) throw new Error("file: protocol is not available in this PostCSS build");
            Ns.file = xs(rs)
          }
          let Ks = Es.sourceContentFor(qs.source);
          return Ks && (Ns.source = Ks), Ns
        }
        toJSON() {
          let ss = {};
          for (let ds of ["hasBOM", "css", "file", "id"]) null != this[ds] && (ss[ds] = this[ds]);
          return this.map && (ss.map = {
            ...this.map
          }, ss.map.consumerCache && (ss.map.consumerCache = void 0)), ss
        }
        get from() {
          return this.file || this.id
        }
      }
      return Cx = ws, ws.default = ws, Xs && Xs.registerInput && Xs.registerInput(ws), Cx
    }

    function Zf() {
      if (ax) return zx;
      ax = 1;
      let {
        SourceMapConsumer: ss,
        SourceMapGenerator: ds
      } = ix, {
        dirname: xs,
        relative: fs,
        resolve: Bs,
        sep: Gs
      } = ix, {
        pathToFileURL: Ys
      } = ix, Xs = yf(), rs = Boolean(ss && ds), Es = Boolean(xs && Bs && fs && Gs);
      return zx = class {
        constructor(ss, ds, xs, fs) {
          this.stringify = ss, this.mapOpts = xs.map || {}, this.root = ds, this.opts = xs, this.css = fs, this.originalCSS = fs, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ss;
          ss = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ds = "\n";
          this.css.includes("\r\n") && (ds = "\r\n"), this.css += ds + "/*# sourceMappingURL=" + ss + " */"
        }
        applyPrevMaps() {
          for (let ds of this.previous()) {
            let fs, Bs = this.toUrl(this.path(ds.file)),
              Gs = ds.root || xs(ds.file);
            !1 === this.mapOpts.sourcesContent ? (fs = new ss(ds.text), fs.sourcesContent && (fs.sourcesContent = null)) : fs = ds.consumer(), this.map.applySourceMap(fs, Bs, this.toUrl(this.path(Gs)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ss;
              for (let ds = this.root.nodes.length - 1; ds >= 0; ds--) ss = this.root.nodes[ds], "comment" === ss.type && 0 === ss.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ds)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Es && rs && this.isMap()) return this.generateMap();
          {
            let ss = "";
            return this.stringify(this.root, (ds => {
              ss += ds
            })), [ss]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ss = this.previous()[0].consumer();
            ss.file = this.outputFile(), this.map = ds.fromSourceMap(ss, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ds({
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
          this.css = "", this.map = new ds({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ss, xs, fs = 1,
            Bs = 1,
            Gs = "<no source>",
            Ys = {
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
          this.stringify(this.root, ((ds, Xs, rs) => {
            if (this.css += ds, Xs && "end" !== rs && (Ys.generated.line = fs, Ys.generated.column = Bs - 1, Xs.source && Xs.source.start ? (Ys.source = this.sourcePath(Xs), Ys.original.line = Xs.source.start.line, Ys.original.column = Xs.source.start.column - 1, this.map.addMapping(Ys)) : (Ys.source = Gs, Ys.original.line = 1, Ys.original.column = 0, this.map.addMapping(Ys))), ss = ds.match(/\n/g), ss ? (fs += ss.length, xs = ds.lastIndexOf("\n"), Bs = ds.length - xs) : Bs += ds.length, Xs && "start" !== rs) {
              let ss = Xs.parent || {
                raws: {}
              };
              ("decl" === Xs.type || "atrule" === Xs.type && !Xs.nodes) && Xs === ss.last && !ss.raws.semicolon || (Xs.source && Xs.source.end ? (Ys.source = this.sourcePath(Xs), Ys.original.line = Xs.source.end.line, Ys.original.column = Xs.source.end.column - 1, Ys.generated.line = fs, Ys.generated.column = Bs - 2, this.map.addMapping(Ys)) : (Ys.source = Gs, Ys.original.line = 1, Ys.original.column = 0, Ys.generated.line = fs, Ys.generated.column = Bs - 1, this.map.addMapping(Ys)))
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
          let ds = this.memoizedPaths.get(ss);
          if (ds) return ds;
          let Gs = this.opts.to ? xs(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Gs = xs(Bs(Gs, this.mapOpts.annotation)));
          let Ys = fs(Gs, ss);
          return this.memoizedPaths.set(ss, Ys), Ys
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ss => {
              if (ss.source && ss.source.input.map) {
                let ds = ss.source.input.map;
                this.previousMaps.includes(ds) || this.previousMaps.push(ds)
              }
            }));
            else {
              let ss = new Xs(this.originalCSS, this.opts);
              ss.map && this.previousMaps.push(ss.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ss = {};
          if (this.root) this.root.walk((ds => {
            if (ds.source) {
              let xs = ds.source.input.from;
              if (xs && !ss[xs]) {
                ss[xs] = !0;
                let fs = this.usesFileUrls ? this.toFileUrl(xs) : this.toUrl(this.path(xs));
                this.map.setSourceContent(fs, ds.source.input.css)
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
          let ds = this.memoizedFileURLs.get(ss);
          if (ds) return ds;
          if (Ys) {
            let ds = Ys(ss).toString();
            return this.memoizedFileURLs.set(ss, ds), ds
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ss) {
          let ds = this.memoizedURLs.get(ss);
          if (ds) return ds;
          "\\" === Gs && (ss = ss.replace(/\\/g, "/"));
          let xs = encodeURI(ss).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ss, xs), xs
        }
      }
    }

    function Cf() {
      if (ox) return lx;
      ox = 1;
      let ss = Hf();
      class ds extends ss {
        constructor(ss) {
          super(ss), this.type = "comment"
        }
      }
      return lx = ds, ds.default = ds, lx
    }

    function Af() {
      if (Ix) return mx;
      Ix = 1;
      let ss, ds, xs, fs, {
          isClean: Bs,
          my: Gs
        } = Sf(),
        Ys = vf(),
        Xs = Cf(),
        rs = Hf();

      function Es(ss) {
        return ss.map((ss => (ss.nodes && (ss.nodes = Es(ss.nodes)), delete ss.source, ss)))
      }

      function qs(ss) {
        if (ss[Bs] = !1, ss.proxyOf.nodes)
          for (let ds of ss.proxyOf.nodes) qs(ds)
      }
      class Ns extends rs {
        append() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          for (let fs of ds) {
            let ss = this.normalize(fs, this.last);
            for (let ds of ss) this.proxyOf.nodes.push(ds)
          }
          return this.markDirty(), this
        }
        cleanRaws(ss) {
          if (super.cleanRaws(ss), this.nodes)
            for (let ds of this.nodes) ds.cleanRaws(ss)
        }
        each(ss) {
          if (!this.proxyOf.nodes) return;
          let ds, xs, fs = this.getIterator();
          for (; this.indexes[fs] < this.proxyOf.nodes.length && (ds = this.indexes[fs], xs = ss(this.proxyOf.nodes[ds], ds), !1 !== xs);) this.indexes[fs] += 1;
          return delete this.indexes[fs], xs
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
            get: (ss, ds) => "proxyOf" === ds ? ss : ss[ds] ? "each" === ds || "string" === typeof ds && ds.startsWith("walk") ? function() {
              for (var xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
              return ss[ds](...fs.map((ss => "function" === typeof ss ? (ds, xs) => ss(ds.toProxy(), xs) : ss)))
            } : "every" === ds || "some" === ds ? xs => ss[ds]((function(ss) {
              for (var ds = arguments.length, fs = new Array(ds > 1 ? ds - 1 : 0), Bs = 1; Bs < ds; Bs++) fs[Bs - 1] = arguments[Bs];
              return xs(ss.toProxy(), ...fs)
            })) : "root" === ds ? () => ss.root().toProxy() : "nodes" === ds ? ss.nodes.map((ss => ss.toProxy())) : "first" === ds || "last" === ds ? ss[ds].toProxy() : ss[ds] : ss[ds],
            set: (ss, ds, xs) => (ss[ds] === xs || (ss[ds] = xs, "name" !== ds && "params" !== ds && "selector" !== ds || ss.markDirty()), !0)
          }
        }
        index(ss) {
          return "number" === typeof ss ? ss : (ss.proxyOf && (ss = ss.proxyOf), this.proxyOf.nodes.indexOf(ss))
        }
        insertAfter(ss, ds) {
          let xs, fs = this.index(ss),
            Bs = this.normalize(ds, this.proxyOf.nodes[fs]).reverse();
          fs = this.index(ss);
          for (let Gs of Bs) this.proxyOf.nodes.splice(fs + 1, 0, Gs);
          for (let Gs in this.indexes) xs = this.indexes[Gs], fs < xs && (this.indexes[Gs] = xs + Bs.length);
          return this.markDirty(), this
        }
        insertBefore(ss, ds) {
          let xs, fs = this.index(ss),
            Bs = 0 === fs && "prepend",
            Gs = this.normalize(ds, this.proxyOf.nodes[fs], Bs).reverse();
          fs = this.index(ss);
          for (let Ys of Gs) this.proxyOf.nodes.splice(fs, 0, Ys);
          for (let Ys in this.indexes) xs = this.indexes[Ys], fs <= xs && (this.indexes[Ys] = xs + Gs.length);
          return this.markDirty(), this
        }
        normalize(fs, rs) {
          if ("string" === typeof fs) fs = Es(ss(fs).nodes);
          else if ("undefined" === typeof fs) fs = [];
          else if (Array.isArray(fs)) {
            fs = fs.slice(0);
            for (let ss of fs) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if ("root" === fs.type && "document" !== this.type) {
            fs = fs.nodes.slice(0);
            for (let ss of fs) ss.parent && ss.parent.removeChild(ss, "ignore")
          } else if (fs.type) fs = [fs];
          else if (fs.prop) {
            if ("undefined" === typeof fs.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof fs.value && (fs.value = String(fs.value)), fs = [new Ys(fs)]
          } else if (fs.selector) fs = [new ds(fs)];
          else if (fs.name) fs = [new xs(fs)];
          else {
            if (!fs.text) throw new Error("Unknown node type in node creation");
            fs = [new Xs(fs)]
          }
          return fs.map((ss => (ss[Gs] || Ns.rebuild(ss), (ss = ss.proxyOf).parent && ss.parent.removeChild(ss), ss[Bs] && qs(ss), "undefined" === typeof ss.raws.before && rs && "undefined" !== typeof rs.raws.before && (ss.raws.before = rs.raws.before.replace(/\S/g, "")), ss.parent = this.proxyOf, ss)))
        }
        prepend() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          ds = ds.reverse();
          for (let fs of ds) {
            let ss = this.normalize(fs, this.first, "prepend").reverse();
            for (let ds of ss) this.proxyOf.nodes.unshift(ds);
            for (let ds in this.indexes) this.indexes[ds] = this.indexes[ds] + ss.length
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
          let ds;
          ss = this.index(ss), this.proxyOf.nodes[ss].parent = void 0, this.proxyOf.nodes.splice(ss, 1);
          for (let xs in this.indexes) ds = this.indexes[xs], ds >= ss && (this.indexes[xs] = ds - 1);
          return this.markDirty(), this
        }
        replaceValues(ss, ds, xs) {
          return xs || (xs = ds, ds = {}), this.walkDecls((fs => {
            ds.props && !ds.props.includes(fs.prop) || ds.fast && !fs.value.includes(ds.fast) || (fs.value = fs.value.replace(ss, xs))
          })), this.markDirty(), this
        }
        some(ss) {
          return this.nodes.some(ss)
        }
        walk(ss) {
          return this.each(((ds, xs) => {
            let fs;
            try {
              fs = ss(ds, xs)
            } catch (Bs) {
              throw ds.addToError(Bs)
            }
            return !1 !== fs && ds.walk && (fs = ds.walk(ss)), fs
          }))
        }
        walkAtRules(ss, ds) {
          return ds ? ss instanceof RegExp ? this.walk(((xs, fs) => {
            if ("atrule" === xs.type && ss.test(xs.name)) return ds(xs, fs)
          })) : this.walk(((xs, fs) => {
            if ("atrule" === xs.type && xs.name === ss) return ds(xs, fs)
          })) : (ds = ss, this.walk(((ss, xs) => {
            if ("atrule" === ss.type) return ds(ss, xs)
          })))
        }
        walkComments(ss) {
          return this.walk(((ds, xs) => {
            if ("comment" === ds.type) return ss(ds, xs)
          }))
        }
        walkDecls(ss, ds) {
          return ds ? ss instanceof RegExp ? this.walk(((xs, fs) => {
            if ("decl" === xs.type && ss.test(xs.prop)) return ds(xs, fs)
          })) : this.walk(((xs, fs) => {
            if ("decl" === xs.type && xs.prop === ss) return ds(xs, fs)
          })) : (ds = ss, this.walk(((ss, xs) => {
            if ("decl" === ss.type) return ds(ss, xs)
          })))
        }
        walkRules(ss, ds) {
          return ds ? ss instanceof RegExp ? this.walk(((xs, fs) => {
            if ("rule" === xs.type && ss.test(xs.selector)) return ds(xs, fs)
          })) : this.walk(((xs, fs) => {
            if ("rule" === xs.type && xs.selector === ss) return ds(xs, fs)
          })) : (ds = ss, this.walk(((ss, xs) => {
            if ("rule" === ss.type) return ds(ss, xs)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ns.registerParse = ds => {
        ss = ds
      }, Ns.registerRule = ss => {
        ds = ss
      }, Ns.registerAtRule = ss => {
        xs = ss
      }, Ns.registerRoot = ss => {
        fs = ss
      }, mx = Ns, Ns.default = Ns, Ns.rebuild = ss => {
        "atrule" === ss.type ? Object.setPrototypeOf(ss, xs.prototype) : "rule" === ss.type ? Object.setPrototypeOf(ss, ds.prototype) : "decl" === ss.type ? Object.setPrototypeOf(ss, Ys.prototype) : "comment" === ss.type ? Object.setPrototypeOf(ss, Xs.prototype) : "root" === ss.type && Object.setPrototypeOf(ss, fs.prototype), ss[Gs] = !0, ss.nodes && ss.nodes.forEach((ss => {
          Ns.rebuild(ss)
        }))
      }, mx
    }

    function zf() {
      if (kx) return Qx;
      kx = 1;
      let ss, ds, xs = Af();
      class fs extends xs {
        constructor(ss) {
          super({
            type: "document",
            ...ss
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ds, this, xs).stringify()
        }
      }
      return fs.registerLazyResult = ds => {
        ss = ds
      }, fs.registerProcessor = ss => {
        ds = ss
      }, Qx = fs, fs.default = fs, Qx
    }

    function af() {
      if (nx) return Px;
      nx = 1;
      let ss = {};
      return Px = function(ds) {
        ss[ds] || (ss[ds] = !0, "undefined" !== typeof console && console.warn && console.warn(ds))
      }
    }

    function lf() {
      if (tx) return Mx;
      tx = 1;
      class ss {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ss, ds.node && ds.node.source) {
            let ss = ds.node.rangeBy(ds);
            this.line = ss.start.line, this.column = ss.start.column, this.endLine = ss.end.line, this.endColumn = ss.end.column
          }
          for (let xs in ds) this[xs] = ds[xs]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Mx = ss, ss.default = ss, Mx
    }

    function of() {
      if (Dx) return hx;
      Dx = 1;
      let ss = lf();
      class ds {
        constructor(ss, ds, xs) {
          this.processor = ss, this.messages = [], this.root = ds, this.opts = xs, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ds) {
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          xs.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (xs.plugin = this.lastPlugin.postcssPlugin);
          let fs = new ss(ds, xs);
          return this.messages.push(fs), fs
        }
        warnings() {
          return this.messages.filter((ss => "warning" === ss.type))
        }
        get content() {
          return this.css
        }
      }
      return hx = ds, ds.default = ds, hx
    }

    function mf() {
      if (xf) return df;
      xf = 1;
      let ss = Af();
      class ds extends ss {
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
      return df = ds, ds.default = ds, ss.registerAtRule(ds), df
    }

    function If() {
      if (Jf) return ff;
      Jf = 1;
      let ss, ds, xs = Af();
      class fs extends xs {
        constructor(ss) {
          super(ss), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ss, ds, xs) {
          let fs = super.normalize(ss);
          if (ds)
            if ("prepend" === xs) this.nodes.length > 1 ? ds.raws.before = this.nodes[1].raws.before : delete ds.raws.before;
            else if (this.first !== ds)
            for (let Bs of fs) Bs.raws.before = ds.raws.before;
          return fs
        }
        removeChild(ss, ds) {
          let xs = this.index(ss);
          return !ds && 0 === xs && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[xs].raws.before), super.removeChild(ss)
        }
        toResult() {
          let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ss(new ds, this, xs).stringify()
        }
      }
      return fs.registerLazyResult = ds => {
        ss = ds
      }, fs.registerProcessor = ss => {
        ds = ss
      }, ff = fs, fs.default = fs, xs.registerRoot(fs), ff
    }

    function Qf() {
      if (Gf) return Bf;
      Gf = 1;
      let ss = {
        comma: ds => ss.split(ds, [","], !0),
        space: ds => ss.split(ds, [" ", "\n", "\t"]),
        split(ss, ds, xs) {
          let fs = [],
            Bs = "",
            Gs = !1,
            Ys = 0,
            Xs = !1,
            rs = "",
            Es = !1;
          for (let qs of ss) Es ? Es = !1 : "\\" === qs ? Es = !0 : Xs ? qs === rs && (Xs = !1) : '"' === qs || "'" === qs ? (Xs = !0, rs = qs) : "(" === qs ? Ys += 1 : ")" === qs ? Ys > 0 && (Ys -= 1) : 0 === Ys && ds.includes(qs) && (Gs = !0), Gs ? ("" !== Bs && fs.push(Bs.trim()), Bs = "", Gs = !1) : Bs += qs;
          return (xs || "" !== Bs) && fs.push(Bs.trim()), fs
        }
      };
      return Bf = ss, ss.default = ss, Bf
    }

    function kf() {
      if (Xf) return Yf;
      Xf = 1;
      let ss = Af(),
        ds = Qf();
      class xs extends ss {
        constructor(ss) {
          super(ss), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ds.comma(this.selector)
        }
        set selectors(ss) {
          let ds = this.selector ? this.selector.match(/,\s*/) : null,
            xs = ds ? ds[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ss.join(xs)
        }
      }
      return Yf = xs, xs.default = xs, ss.registerRule(xs), Yf
    }

    function Pf() {
      if (Ef) return rf;
      Ef = 1;
      let ss = vf(),
        ds = function() {
          if (jf) return sf;
          jf = 1;
          const ss = "'".charCodeAt(0),
            ds = '"'.charCodeAt(0),
            xs = "\\".charCodeAt(0),
            fs = "/".charCodeAt(0),
            Bs = "\n".charCodeAt(0),
            Gs = " ".charCodeAt(0),
            Ys = "\f".charCodeAt(0),
            Xs = "\t".charCodeAt(0),
            rs = "\r".charCodeAt(0),
            Es = "[".charCodeAt(0),
            qs = "]".charCodeAt(0),
            Ns = "(".charCodeAt(0),
            Ks = ")".charCodeAt(0),
            ws = "{".charCodeAt(0),
            Ls = "}".charCodeAt(0),
            Vs = ";".charCodeAt(0),
            Fs = "*".charCodeAt(0),
            is = ":".charCodeAt(0),
            Os = "@".charCodeAt(0),
            ps = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            us = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            gs = /.[\r\n"'(/\\]/,
            es = /[\da-f]/i;
          return sf = function(Rs) {
            let Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              As = Rs.css.valueOf(),
              zs = Cs.ignoreErrors,
              as = As.length,
              ls = 0,
              os = [],
              ms = [];

            function Is(ss) {
              throw Rs.error("Unclosed " + ss, ls)
            }
            return {
              back: function(ss) {
                ms.push(ss)
              },
              endOfFile: function() {
                return 0 === ms.length && ls >= as
              },
              nextToken: function(Rs) {
                if (ms.length) return ms.pop();
                if (ls >= as) return;
                let Cs = !!Rs && Rs.ignoreUnclosed;
                switch (Ss = As.charCodeAt(ls), Ss) {
                  case Bs:
                  case Gs:
                  case Xs:
                  case rs:
                  case Ys:
                    bs = ls;
                    do {
                      bs += 1, Ss = As.charCodeAt(bs)
                    } while (Ss === Gs || Ss === Bs || Ss === Xs || Ss === rs || Ss === Ys);
                    Zs = ["space", As.slice(ls, bs)], ls = bs - 1;
                    break;
                  case Es:
                  case qs:
                  case ws:
                  case Ls:
                  case is:
                  case Vs:
                  case Ks: {
                    let ss = String.fromCharCode(Ss);
                    Zs = [ss, ss, ls];
                    break
                  }
                  case Ns:
                    if (Ts = os.length ? os.pop()[1] : "", ys = As.charCodeAt(ls + 1), "url" === Ts && ys !== ss && ys !== ds && ys !== Gs && ys !== Bs && ys !== Xs && ys !== Ys && ys !== rs) {
                      bs = ls;
                      do {
                        if (vs = !1, bs = As.indexOf(")", bs + 1), -1 === bs) {
                          if (zs || Cs) {
                            bs = ls;
                            break
                          }
                          Is("bracket")
                        }
                        for (Us = bs; As.charCodeAt(Us - 1) === xs;) Us -= 1, vs = !vs
                      } while (vs);
                      Zs = ["brackets", As.slice(ls, bs + 1), ls, bs], ls = bs
                    } else bs = As.indexOf(")", ls + 1), cs = As.slice(ls, bs + 1), -1 === bs || gs.test(cs) ? Zs = ["(", "(", ls] : (Zs = ["brackets", cs, ls, bs], ls = bs);
                    break;
                  case ss:
                  case ds:
                    Ws = Ss === ss ? "'" : '"', bs = ls;
                    do {
                      if (vs = !1, bs = As.indexOf(Ws, bs + 1), -1 === bs) {
                        if (zs || Cs) {
                          bs = ls + 1;
                          break
                        }
                        Is("string")
                      }
                      for (Us = bs; As.charCodeAt(Us - 1) === xs;) Us -= 1, vs = !vs
                    } while (vs);
                    Zs = ["string", As.slice(ls, bs + 1), ls, bs], ls = bs;
                    break;
                  case Os:
                    ps.lastIndex = ls + 1, ps.test(As), bs = 0 === ps.lastIndex ? As.length - 1 : ps.lastIndex - 2, Zs = ["at-word", As.slice(ls, bs + 1), ls, bs], ls = bs;
                    break;
                  case xs:
                    for (bs = ls, Hs = !0; As.charCodeAt(bs + 1) === xs;) bs += 1, Hs = !Hs;
                    if (Ss = As.charCodeAt(bs + 1), Hs && Ss !== fs && Ss !== Gs && Ss !== Bs && Ss !== Xs && Ss !== rs && Ss !== Ys && (bs += 1, es.test(As.charAt(bs)))) {
                      for (; es.test(As.charAt(bs + 1));) bs += 1;
                      As.charCodeAt(bs + 1) === Gs && (bs += 1)
                    }
                    Zs = ["word", As.slice(ls, bs + 1), ls, bs], ls = bs;
                    break;
                  default:
                    Ss === fs && As.charCodeAt(ls + 1) === Fs ? (bs = As.indexOf("*/", ls + 2) + 1, 0 === bs && (zs || Cs ? bs = As.length : Is("comment")), Zs = ["comment", As.slice(ls, bs + 1), ls, bs], ls = bs) : (us.lastIndex = ls + 1, us.test(As), bs = 0 === us.lastIndex ? As.length - 1 : us.lastIndex - 2, Zs = ["word", As.slice(ls, bs + 1), ls, bs], os.push(Zs), ls = bs)
                }
                return ls++, Zs
              },
              position: function() {
                return ls
              }
            }
          }, sf
        }(),
        xs = Cf(),
        fs = mf(),
        Bs = If(),
        Gs = kf();
      const Ys = {
        empty: !0,
        space: !0
      };
      return rf = class {
        constructor(ss) {
          this.input = ss, this.root = new Bs, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ss,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ss) {
          let ds, xs, Bs, Gs = new fs;
          Gs.name = ss[1].slice(1), "" === Gs.name && this.unnamedAtrule(Gs, ss), this.init(Gs, ss[2]);
          let Ys = !1,
            Xs = !1,
            rs = [],
            Es = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ds = (ss = this.tokenizer.nextToken())[0], "(" === ds || "[" === ds ? Es.push("(" === ds ? ")" : "]") : "{" === ds && Es.length > 0 ? Es.push("}") : ds === Es[Es.length - 1] && Es.pop(), 0 === Es.length) {
              if (";" === ds) {
                Gs.source.end = this.JR(ss[2]), Gs.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ds) {
                Xs = !0;
                break
              }
              if ("}" === ds) {
                if (rs.length > 0) {
                  for (Bs = rs.length - 1, xs = rs[Bs]; xs && "space" === xs[0];) xs = rs[--Bs];
                  xs && (Gs.source.end = this.JR(xs[3] || xs[2]), Gs.source.end.offset++)
                }
                this.end(ss);
                break
              }
              rs.push(ss)
            } else rs.push(ss);
            if (this.tokenizer.endOfFile()) {
              Ys = !0;
              break
            }
          }
          Gs.raws.between = this.spacesAndCommentsFromEnd(rs), rs.length ? (Gs.raws.afterName = this.spacesAndCommentsFromStart(rs), this.raw(Gs, "params", rs), Ys && (ss = rs[rs.length - 1], Gs.source.end = this.JR(ss[3] || ss[2]), Gs.source.end.offset++, this.spaces = Gs.raws.between, Gs.raws.between = "")) : (Gs.raws.afterName = "", Gs.params = ""), Xs && (Gs.nodes = [], this.current = Gs)
        }
        checkMissedSemicolon(ss) {
          let ds = this.colon(ss);
          if (!1 === ds) return;
          let xs, fs = 0;
          for (let Bs = ds - 1; Bs >= 0 && (xs = ss[Bs], "space" === xs[0] || (fs += 1, 2 !== fs)); Bs--);
          throw this.input.error("Missed semicolon", "word" === xs[0] ? xs[3] + 1 : xs[2])
        }
        colon(ss) {
          let ds, xs, fs, Bs = 0;
          for (let [Gs, Ys] of ss.entries()) {
            if (ds = Ys, xs = ds[0], "(" === xs && (Bs += 1), ")" === xs && (Bs -= 1), 0 === Bs && ":" === xs) {
              if (fs) {
                if ("word" === fs[0] && "progid" === fs[1]) continue;
                return Gs
              }
              this.doubleColon(ds)
            }
            fs = ds
          }
          return !1
        }
        comment(ss) {
          let ds = new xs;
          this.init(ds, ss[2]), ds.source.end = this.JR(ss[3] || ss[2]), ds.source.end.offset++;
          let fs = ss[1].slice(2, -2);
          if (/^\s*$/.test(fs)) ds.text = "", ds.raws.left = fs, ds.raws.right = "";
          else {
            let ss = fs.match(/^(\s*)([^]*\S)(\s*)$/);
            ds.text = ss[2], ds.raws.left = ss[1], ds.raws.right = ss[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ds(this.input)
        }
        decl(ds, xs) {
          let fs = new ss;
          this.init(fs, ds[0][2]);
          let Bs, Gs = ds[ds.length - 1];
          for (";" === Gs[0] && (this.semicolon = !0, ds.pop()), fs.source.end = this.JR(Gs[3] || Gs[2] || function(ss) {
              for (let ds = ss.length - 1; ds >= 0; ds--) {
                let xs = ss[ds],
                  fs = xs[3] || xs[2];
                if (fs) return fs
              }
            }(ds)), fs.source.end.offset++;
            "word" !== ds[0][0];) 1 === ds.length && this.unknownWord(ds), fs.raws.before += ds.shift()[1];
          for (fs.source.start = this.JR(ds[0][2]), fs.prop = ""; ds.length;) {
            let ss = ds[0][0];
            if (":" === ss || "space" === ss || "comment" === ss) break;
            fs.prop += ds.shift()[1]
          }
          for (fs.raws.between = ""; ds.length;) {
            if (Bs = ds.shift(), ":" === Bs[0]) {
              fs.raws.between += Bs[1];
              break
            }
            "word" === Bs[0] && /\w/.test(Bs[1]) && this.unknownWord([Bs]), fs.raws.between += Bs[1]
          }
          "_" !== fs.prop[0] && "*" !== fs.prop[0] || (fs.raws.before += fs.prop[0], fs.prop = fs.prop.slice(1));
          let Ys, Xs = [];
          for (; ds.length && (Ys = ds[0][0], "space" === Ys || "comment" === Ys);) Xs.push(ds.shift());
          this.precheckMissedSemicolon(ds);
          for (let ss = ds.length - 1; ss >= 0; ss--) {
            if (Bs = ds[ss], "!important" === Bs[1].toLowerCase()) {
              fs.important = !0;
              let xs = this.stringFrom(ds, ss);
              xs = this.spacesFromEnd(ds) + xs, " !important" !== xs && (fs.raws.important = xs);
              break
            }
            if ("important" === Bs[1].toLowerCase()) {
              let xs = ds.slice(0),
                Bs = "";
              for (let ds = ss; ds > 0; ds--) {
                let ss = xs[ds][0];
                if (0 === Bs.trim().indexOf("!") && "space" !== ss) break;
                Bs = xs.pop()[1] + Bs
              }
              0 === Bs.trim().indexOf("!") && (fs.important = !0, fs.raws.important = Bs, ds = xs)
            }
            if ("space" !== Bs[0] && "comment" !== Bs[0]) break
          }
          ds.some((ss => "space" !== ss[0] && "comment" !== ss[0])) && (fs.raws.between += Xs.map((ss => ss[1])).join(""), Xs = []), this.raw(fs, "value", Xs.concat(ds), xs), fs.value.includes(":") && !xs && this.checkMissedSemicolon(ds)
        }
        doubleColon(ss) {
          throw this.input.error("Double colon", {
            offset: ss[2]
          }, {
            offset: ss[2] + ss[1].length
          })
        }
        emptyRule(ss) {
          let ds = new Gs;
          this.init(ds, ss[2]), ds.selector = "", ds.raws.between = "", this.current = ds
        }
        end(ss) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.JR(ss[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ss)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.JR(this.tokenizer.position())
        }
        freeSemicolon(ss) {
          if (this.spaces += ss[1], this.current.nodes) {
            let ss = this.current.nodes[this.current.nodes.length - 1];
            ss && "rule" === ss.type && !ss.raws.ownSemicolon && (ss.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        JR(ss) {
          let ds = this.input.fromOffset(ss);
          return {
            column: ds.col,
            line: ds.line,
            offset: ss
          }
        }
        init(ss, ds) {
          this.current.push(ss), ss.source = {
            input: this.input,
            start: this.JR(ds)
          }, ss.raws.before = this.spaces, this.spaces = "", "comment" !== ss.type && (this.semicolon = !1)
        }
        other(ss) {
          let ds = !1,
            xs = null,
            fs = !1,
            Bs = null,
            Gs = [],
            Ys = ss[1].startsWith("--"),
            Xs = [],
            rs = ss;
          for (; rs;) {
            if (xs = rs[0], Xs.push(rs), "(" === xs || "[" === xs) Bs || (Bs = rs), Gs.push("(" === xs ? ")" : "]");
            else if (Ys && fs && "{" === xs) Bs || (Bs = rs), Gs.push("}");
            else if (0 === Gs.length) {
              if (";" === xs) {
                if (fs) return void this.decl(Xs, Ys);
                break
              }
              if ("{" === xs) return void this.rule(Xs);
              if ("}" === xs) {
                this.tokenizer.back(Xs.pop()), ds = !0;
                break
              }
              ":" === xs && (fs = !0)
            } else xs === Gs[Gs.length - 1] && (Gs.pop(), 0 === Gs.length && (Bs = null));
            rs = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ds = !0), Gs.length > 0 && this.unclosedBracket(Bs), ds && fs) {
            if (!Ys)
              for (; Xs.length && (rs = Xs[Xs.length - 1][0], "space" === rs || "comment" === rs);) this.tokenizer.back(Xs.pop());
            this.decl(Xs, Ys)
          } else this.unknownWord(Xs)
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
        raw(ss, ds, xs, fs) {
          let Bs, Gs, Xs, rs, Es = xs.length,
            qs = "",
            Ns = !0;
          for (let Ks = 0; Ks < Es; Ks += 1) Bs = xs[Ks], Gs = Bs[0], "space" !== Gs || Ks !== Es - 1 || fs ? "comment" === Gs ? (rs = xs[Ks - 1] ? xs[Ks - 1][0] : "empty", Xs = xs[Ks + 1] ? xs[Ks + 1][0] : "empty", Ys[rs] || Ys[Xs] || "," === qs.slice(-1) ? Ns = !1 : qs += Bs[1]) : qs += Bs[1] : Ns = !1;
          if (!Ns) {
            let fs = xs.reduce(((ss, ds) => ss + ds[1]), "");
            ss.raws[ds] = {
              raw: fs,
              value: qs
            }
          }
          ss[ds] = qs
        }
        rule(ss) {
          ss.pop();
          let ds = new Gs;
          this.init(ds, ss[0][2]), ds.raws.between = this.spacesAndCommentsFromEnd(ss), this.raw(ds, "selector", ss), this.current = ds
        }
        spacesAndCommentsFromEnd(ss) {
          let ds, xs = "";
          for (; ss.length && (ds = ss[ss.length - 1][0], "space" === ds || "comment" === ds);) xs = ss.pop()[1] + xs;
          return xs
        }
        spacesAndCommentsFromStart(ss) {
          let ds, xs = "";
          for (; ss.length && (ds = ss[0][0], "space" === ds || "comment" === ds);) xs += ss.shift()[1];
          return xs
        }
        spacesFromEnd(ss) {
          let ds, xs = "";
          for (; ss.length && (ds = ss[ss.length - 1][0], "space" === ds);) xs = ss.pop()[1] + xs;
          return xs
        }
        stringFrom(ss, ds) {
          let xs = "";
          for (let fs = ds; fs < ss.length; fs++) xs += ss[fs][1];
          return ss.splice(ds, ss.length - ds), xs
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
        unnamedAtrule(ss, ds) {
          throw this.input.error("At-rule without name", {
            offset: ds[2]
          }, {
            offset: ds[2] + ds[1].length
          })
        }
      }
    }

    function nf() {
      if (Nf) return qf;
      Nf = 1;
      let ss = Af(),
        ds = Pf(),
        xs = yf();

      function fs(ss, fs) {
        let Bs = new xs(ss, fs),
          Gs = new ds(Bs);
        try {
          Gs.parse()
        } catch (Ys) {
          throw Ys
        }
        return Gs.root
      }
      return qf = fs, fs.default = fs, ss.registerParse(fs), qf
    }

    function Mf() {
      if (wf) return Kf;
      wf = 1;
      let {
        isClean: ss,
        my: ds
      } = Sf(), xs = Zf(), fs = Wf(), Bs = Af(), Gs = zf(), Ys = (af(), of()), Xs = nf(), rs = If();
      const Es = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        qs = {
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
        Ns = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ks(ss) {
        return "object" === typeof ss && "function" === typeof ss.then
      }

      function ws(ss) {
        let ds = !1,
          xs = Es[ss.type];
        return "decl" === ss.type ? ds = ss.prop.toLowerCase() : "atrule" === ss.type && (ds = ss.name.toLowerCase()), ds && ss.append ? [xs, xs + "-" + ds, 0, xs + "Exit", xs + "Exit-" + ds] : ds ? [xs, xs + "-" + ds, xs + "Exit", xs + "Exit-" + ds] : ss.append ? [xs, 0, xs + "Exit"] : [xs, xs + "Exit"]
      }

      function Ls(ss) {
        let ds;
        return ds = "document" === ss.type ? ["Document", 0, "DocumentExit"] : "root" === ss.type ? ["Root", 0, "RootExit"] : ws(ss), {
          eventIndex: 0,
          events: ds,
          iterator: 0,
          node: ss,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Vs(ds) {
        return ds[ss] = !1, ds.nodes && ds.nodes.forEach((ss => Vs(ss))), ds
      }
      let Fs = {};
      class is {
        constructor(ss, xs, fs) {
          let Gs;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof xs || null === xs || "root" !== xs.type && "document" !== xs.type)
            if (xs instanceof is || xs instanceof Ys) Gs = Vs(xs.root), xs.map && ("undefined" === typeof fs.map && (fs.map = {}), fs.map.inline || (fs.map.inline = !1), fs.map.prev = xs.map);
            else {
              let ss = Xs;
              fs.syntax && (ss = fs.syntax.parse), fs.parser && (ss = fs.parser), ss.parse && (ss = ss.parse);
              try {
                Gs = ss(xs, fs)
              } catch (rs) {
                this.processed = !0, this.error = rs
              }
              Gs && !Gs[ds] && Bs.rebuild(Gs)
            }
          else Gs = Vs(xs);
          this.result = new Ys(ss, Gs, fs), this.helpers = {
            ...Fs,
            postcss: Fs,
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
        handleError(ss, ds) {
          let xs = this.result.lastPlugin;
          try {
            ds && ds.addToError(ss), this.error = ss, "CssSyntaxError" !== ss.name || ss.plugin ? xs.postcssVersion : (ss.plugin = xs.postcssPlugin, ss.setMessage())
          } catch (fs) {
            console && console.error && console.error(fs)
          }
          return ss
        }
        prepareVisitors() {
          this.listeners = {};
          let ss = (ss, ds, xs) => {
            this.listeners[ds] || (this.listeners[ds] = []), this.listeners[ds].push([ss, xs])
          };
          for (let ds of this.plugins)
            if ("object" === typeof ds)
              for (let xs in ds) {
                if (!qs[xs] && /^[A-Z]/.test(xs)) throw new Error(`Unknown event ${xs} in ${ds.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ns[xs])
                  if ("object" === typeof ds[xs])
                    for (let fs in ds[xs]) ss(ds, "*" === fs ? xs : xs + "-" + fs.toLowerCase(), ds[xs][fs]);
                  else "function" === typeof ds[xs] && ss(ds, xs, ds[xs])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ss = 0; ss < this.plugins.length; ss++) {
            let xs = this.plugins[ss],
              fs = this.runOnRoot(xs);
            if (Ks(fs)) try {
              await fs
            } catch (ds) {
              throw this.handleError(ds)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ds = this.result.root;
            for (; !ds[ss];) {
              ds[ss] = !0;
              let fs = [Ls(ds)];
              for (; fs.length > 0;) {
                let ss = this.visitTick(fs);
                if (Ks(ss)) try {
                  await ss
                } catch (xs) {
                  let ss = fs[fs.length - 1].node;
                  throw this.handleError(xs, ss)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ss, fs] of this.listeners.OnceExit) {
                this.result.lastPlugin = ss;
                try {
                  if ("document" === ds.type) {
                    let ss = ds.nodes.map((ss => fs(ss, this.helpers)));
                    await Promise.all(ss)
                  } else await fs(ds, this.helpers)
                } catch (xs) {
                  throw this.handleError(xs)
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
                let ds = this.result.root.nodes.map((ds => ss.Once(ds, this.helpers)));
                return Ks(ds[0]) ? Promise.all(ds) : ds
              }
              return ss.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ss) return ss(this.result.root, this.result)
          } catch (ds) {
            throw this.handleError(ds)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ss = this.result.opts,
            ds = fs;
          ss.syntax && (ds = ss.syntax.stringify), ss.stringifier && (ds = ss.stringifier), ds.stringify && (ds = ds.stringify);
          let Bs = new xs(ds, this.result.root, this.result.opts).generate();
          return this.result.css = Bs[0], this.result.map = Bs[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ss of this.plugins) {
            if (Ks(this.runOnRoot(ss))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ds = this.result.root;
            for (; !ds[ss];) ds[ss] = !0, this.walkSync(ds);
            if (this.listeners.OnceExit)
              if ("document" === ds.type)
                for (let ss of ds.nodes) this.visitSync(this.listeners.OnceExit, ss);
              else this.visitSync(this.listeners.OnceExit, ds)
          }
          return this.result
        }
        then(ss, ds) {
          return this.async().then(ss, ds)
        }
        toString() {
          return this.css
        }
        visitSync(ss, ds) {
          for (let [fs, Bs] of ss) {
            let ss;
            this.result.lastPlugin = fs;
            try {
              ss = Bs(ds, this.helpers)
            } catch (xs) {
              throw this.handleError(xs, ds.proxyOf)
            }
            if ("root" !== ds.type && "document" !== ds.type && !ds.parent) return !0;
            if (Ks(ss)) throw this.getAsyncError()
          }
        }
        visitTick(ds) {
          let xs = ds[ds.length - 1],
            {
              node: fs,
              visitors: Bs
            } = xs;
          if ("root" !== fs.type && "document" !== fs.type && !fs.parent) return void ds.pop();
          if (Bs.length > 0 && xs.visitorIndex < Bs.length) {
            let [ss, ds] = Bs[xs.visitorIndex];
            xs.visitorIndex += 1, xs.visitorIndex === Bs.length && (xs.visitors = [], xs.visitorIndex = 0), this.result.lastPlugin = ss;
            try {
              return ds(fs.toProxy(), this.helpers)
            } catch (Ys) {
              throw this.handleError(Ys, fs)
            }
          }
          if (0 !== xs.iterator) {
            let Bs, Gs = xs.iterator;
            for (; Bs = fs.nodes[fs.indexes[Gs]];)
              if (fs.indexes[Gs] += 1, !Bs[ss]) return Bs[ss] = !0, void ds.push(Ls(Bs));
            xs.iterator = 0, delete fs.indexes[Gs]
          }
          let Gs = xs.events;
          for (; xs.eventIndex < Gs.length;) {
            let ds = Gs[xs.eventIndex];
            if (xs.eventIndex += 1, 0 === ds) return void(fs.nodes && fs.nodes.length && (fs[ss] = !0, xs.iterator = fs.getIterator()));
            if (this.listeners[ds]) return void(xs.visitors = this.listeners[ds])
          }
          ds.pop()
        }
        walkSync(ds) {
          ds[ss] = !0;
          let xs = ws(ds);
          for (let fs of xs)
            if (0 === fs) ds.nodes && ds.each((ds => {
              ds[ss] || this.walkSync(ds)
            }));
            else {
              let ss = this.listeners[fs];
              if (ss && this.visitSync(ss, ds.toProxy())) return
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
      return is.registerPostcss = ss => {
        Fs = ss
      }, Kf = is, is.default = is, rs.registerLazyResult(is), Gs.registerLazyResult(is), Kf
    }

    function tf() {
      if (Of) return Ff;
      Of = 1;
      let ss = function() {
          if (Vf) return Lf;
          Vf = 1;
          let ss = Zf(),
            ds = Wf(),
            xs = (af(), nf());
          const fs = of();
          class Bs {
            constructor(xs, Bs, Gs) {
              let Ys;
              Bs = Bs.toString(), this.stringified = !1, this._processor = xs, this._css = Bs, this._opts = Gs, this._map = void 0;
              let Xs = ds;
              this.result = new fs(this._processor, Ys, this._opts), this.result.css = Bs;
              let rs = this;
              Object.defineProperty(this.result, "root", {
                get: () => rs.root
              });
              let Es = new ss(Xs, Ys, this._opts, Bs);
              if (Es.isMap()) {
                let [ss, ds] = Es.generate();
                ss && (this.result.css = ss), ds && (this.result.map = ds)
              } else Es.clearAnnotation(), this.result.css = Es.css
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
            then(ss, ds) {
              return this.async().then(ss, ds)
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
              let ss, ds = xs;
              try {
                ss = ds(this._css, this._opts)
              } catch (fs) {
                this.error = fs
              }
              if (this.error) throw this.error;
              return this._root = ss, ss
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Lf = Bs, Bs.default = Bs, Lf
        }(),
        ds = Mf(),
        xs = zf(),
        fs = If();
      class Bs {
        constructor() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ss)
        }
        normalize(ss) {
          let ds = [];
          for (let xs of ss)
            if (!0 === xs.postcss ? xs = xs() : xs.postcss && (xs = xs.postcss), "object" === typeof xs && Array.isArray(xs.plugins)) ds = ds.concat(xs.plugins);
            else if ("object" === typeof xs && xs.postcssPlugin) ds.push(xs);
          else if ("function" === typeof xs) ds.push(xs);
          else {
            if ("object" !== typeof xs || !xs.parse && !xs.stringify) throw new Error(xs + " is not a PostCSS plugin")
          }
          return ds
        }
        process(xs) {
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || fs.parser || fs.stringifier || fs.syntax ? new ds(this, xs, fs) : new ss(this, xs, fs)
        }
        use(ss) {
          return this.plugins = this.plugins.concat(this.normalize([ss])), this
        }
      }
      return Ff = Bs, Bs.default = Bs, fs.registerProcessor(Bs), xs.registerProcessor(Bs), Ff
    }
    const hf = Kx(function() {
      if (ef) return gf;
      ef = 1;
      let ss = ux(),
        ds = vf(),
        xs = Mf(),
        fs = Af(),
        Bs = tf(),
        Gs = Wf(),
        Ys = function() {
          if (uf) return pf;
          uf = 1;
          let ss = vf(),
            ds = Tf(),
            xs = Cf(),
            fs = mf(),
            Bs = yf(),
            Gs = If(),
            Ys = kf();

          function Xs(rs, Es) {
            if (Array.isArray(rs)) return rs.map((ss => Xs(ss)));
            let {
              inputs: qs,
              ...Ns
            } = rs;
            if (qs) {
              Es = [];
              for (let ss of qs) {
                let xs = {
                  ...ss,
                  __proto__: Bs.prototype
                };
                xs.map && (xs.map = {
                  ...xs.map,
                  __proto__: ds.prototype
                }), Es.push(xs)
              }
            }
            if (Ns.nodes && (Ns.nodes = rs.nodes.map((ss => Xs(ss, Es)))), Ns.source) {
              let {
                inputId: ss,
                ...ds
              } = Ns.source;
              Ns.source = ds, null != ss && (Ns.source.input = Es[ss])
            }
            if ("root" === Ns.type) return new Gs(Ns);
            if ("decl" === Ns.type) return new ss(Ns);
            if ("rule" === Ns.type) return new Ys(Ns);
            if ("comment" === Ns.type) return new xs(Ns);
            if ("atrule" === Ns.type) return new fs(Ns);
            throw new Error("Unknown node type: " + rs.type)
          }
          return pf = Xs, Xs.default = Xs, pf
        }(),
        Xs = zf(),
        rs = lf(),
        Es = Cf(),
        qs = mf(),
        Ns = of(),
        Ks = yf(),
        ws = nf(),
        Ls = Qf(),
        Vs = kf(),
        Fs = If(),
        is = Hf();

      function Os() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return 1 === ds.length && Array.isArray(ds[0]) && (ds = ds[0]), new Bs(ds)
      }
      return Os.plugin = function(ss, ds) {
        let xs, fs = !1;

        function Gs() {
          console && console.warn && !fs && (fs = !0, console.warn(ss + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let xs = ds(...arguments);
          return xs.postcssPlugin = ss, xs.postcssVersion = (new Bs).version, xs
        }
        return Object.defineProperty(Gs, "postcss", {
          get: () => (xs || (xs = Gs()), xs)
        }), Gs.process = function(ss, ds, xs) {
          return Os([Gs(xs)]).process(ss, ds)
        }, Gs
      }, Os.stringify = Gs, Os.parse = ws, Os.fromJSON = Ys, Os.list = Ls, Os.comment = ss => new Es(ss), Os.atRule = ss => new qs(ss), Os.decl = ss => new ds(ss), Os.rule = ss => new Vs(ss), Os.root = ss => new Fs(ss), Os.document = ss => new Xs(ss), Os.CssSyntaxError = ss, Os.Declaration = ds, Os.o_ = fs, Os.Processor = Bs, Os.Document = Xs, Os.Comment = Es, Os.Warning = rs, Os.AtRule = qs, Os.Result = Ns, Os.Input = Ks, Os.Rule = Vs, Os.Root = Fs, Os.Node = is, xs.registerPostcss(Os), gf = Os, Os.default = Os, gf
    }());
    hf.stringify, hf.fromJSON, hf.plugin, hf.parse, hf.list, hf.document, hf.comment, hf.atRule, hf.rule, hf.decl, hf.root, hf.CssSyntaxError, hf.Declaration, hf.o_, hf.Processor, hf.Document, hf.Comment, hf.Warning, hf.AtRule, hf.Result, hf.Input, hf.Rule, hf.Root, hf.Node;
    var Df = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(Df || {});

    function sJ(ss) {
      const ds = [];
      for (const xs in ss) {
        const fs = ss[xs];
        if ("string" !== typeof fs) continue;
        const Bs = JJ(xs);
        ds.push(`${Bs}: ${fs};`)
      }
      return ds.join(" ")
    }
    const jJ = /-([a-z])/g,
      dJ = /^--[a-zA-Z0-9-]+$/,
      xJ = ss => dJ.test(ss) ? ss : ss.replace(jJ, ((ss, ds) => ds ? ds.toUpperCase() : "")),
      fJ = /\B([A-Z])/g,
      JJ = ss => ss.replace(fJ, "-$1").toLowerCase();
    class BJ {
      constructor() {
        rx(this, "parentElement", null), rx(this, "parentNode", null), rx(this, "ownerDocument"), rx(this, "firstChild", null), rx(this, "lastChild", null), rx(this, "previousSibling", null), rx(this, "nextSibling", null), rx(this, "ELEMENT_NODE", 1), rx(this, "TEXT_NODE", 3), rx(this, "nodeType"), rx(this, "nodeName"), rx(this, "RRNodeType")
      }
      get childNodes() {
        const ss = [];
        let ds = this.firstChild;
        for (; ds;) ss.push(ds), ds = ds.nextSibling;
        return ss
      }
      contains(ss) {
        if (!(ss instanceof BJ)) return !1;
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
      insertBefore(ss, ds) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ss) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class GJ extends BJ {
      constructor() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        super(ds), rx(this, "nodeType", 9), rx(this, "nodeName", "#document"), rx(this, "compatMode", "CSS1Compat"), rx(this, "RRNodeType", Df.Document), rx(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ss => ss.RRNodeType === Df.Element && "HTML" === ss.tagName)) || null
      }
      get body() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === Df.Element && "BODY" === ss.tagName))) || null
      }
      get head() {
        var ss;
        return (null == (ss = this.documentElement) ? void 0 : ss.childNodes.find((ss => ss.RRNodeType === Df.Element && "HEAD" === ss.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ss) {
        const ds = ss.RRNodeType;
        if ((ds === Df.Element || ds === Df.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === ds))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ds===Df.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const xs = LJ(this, ss);
        return xs.parentElement = null, xs
      }
      insertBefore(ss, ds) {
        const xs = ss.RRNodeType;
        if ((xs === Df.Element || xs === Df.DocumentType) && this.childNodes.some((ss => ss.RRNodeType === xs))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${xs===Df.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const fs = VJ(this, ss, ds);
        return fs.parentElement = null, fs
      }
      removeChild(ss) {
        return FJ(this, ss)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ss) {
        let ds;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ss ? ds = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ss && (ds = "-//W3C//DTD HTML 4.0 Transitional//EN"), ds) {
          const ss = this.createDocumentType("html", ds, "");
          this.open(), this.appendChild(ss)
        }
      }
      createDocument(ss, ds, xs) {
        return new GJ
      }
      createDocumentType(ss, ds, xs) {
        const fs = new YJ(ss, ds, xs);
        return fs.ownerDocument = this, fs
      }
      createElement(ss) {
        const ds = new XJ(ss);
        return ds.ownerDocument = this, ds
      }
      createElementNS(ss, ds) {
        return this.createElement(ds)
      }
      createTextNode(ss) {
        const ds = new qJ(ss);
        return ds.ownerDocument = this, ds
      }
      createComment(ss) {
        const ds = new NJ(ss);
        return ds.ownerDocument = this, ds
      }
      createCDATASection(ss) {
        const ds = new KJ(ss);
        return ds.ownerDocument = this, ds
      }
      toString() {
        return "RRDocument"
      }
    }
    class YJ extends BJ {
      constructor(ss, ds, xs) {
        super(), rx(this, "nodeType", 10), rx(this, "RRNodeType", Df.DocumentType), rx(this, "name"), rx(this, "publicId"), rx(this, "systemId"), rx(this, "textContent", null), this.name = ss, this.publicId = ds, this.systemId = xs, this.nodeName = ss
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class XJ extends BJ {
      constructor(ss) {
        super(), rx(this, "nodeType", 1), rx(this, "RRNodeType", Df.Element), rx(this, "tagName"), rx(this, "attributes", {}), rx(this, "shadowRoot", null), rx(this, "scrollLeft"), rx(this, "scrollTop"), this.tagName = ss.toUpperCase(), this.nodeName = ss.toUpperCase()
      }
      get textContent() {
        let ss = "";
        return this.childNodes.forEach((ds => ss += ds.textContent)), ss
      }
      set textContent(ss) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ss))
      }
      get classList() {
        return new wJ(this.attributes.class, (ss => {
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
            const ds = {},
              xs = /:(.+)/;
            return ss.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ss) {
              if (ss) {
                const fs = ss.split(xs);
                fs.length > 1 && (ds[xJ(fs[0].trim())] = fs[1].trim())
              }
            })), ds
          }(this.attributes.style) : {},
          ds = /\B([A-Z])/g;
        return ss.setProperty = (xs, fs, Bs) => {
          if (ds.test(xs)) return;
          const Gs = xJ(xs);
          fs ? ss[Gs] = fs : delete ss[Gs], "important" === Bs && (ss[Gs] += " !important"), this.attributes.style = sJ(ss)
        }, ss.removeProperty = xs => {
          if (ds.test(xs)) return "";
          const fs = xJ(xs),
            Bs = ss[fs] || "";
          return delete ss[fs], this.attributes.style = sJ(ss), Bs
        }, ss
      }
      getAttribute(ss) {
        return void 0 === this.attributes[ss] ? null : this.attributes[ss]
      }
      setAttribute(ss, ds) {
        this.attributes[ss] = ds
      }
      setAttributeNS(ss, ds, xs) {
        this.setAttribute(ds, xs)
      }
      removeAttribute(ss) {
        delete this.attributes[ss]
      }
      appendChild(ss) {
        return LJ(this, ss)
      }
      insertBefore(ss, ds) {
        return VJ(this, ss, ds)
      }
      removeChild(ss) {
        return FJ(this, ss)
      }
      attachShadow(ss) {
        const ds = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = ds, ds
      }
      dispatchEvent(ss) {
        return !0
      }
      toString() {
        let ss = "";
        for (const ds in this.attributes) ss += `${ds}="${this.attributes[ds]}" `;
        return `${this.tagName} ${ss}`
      }
    }
    class rJ extends XJ {
      constructor() {
        super(...arguments), rx(this, "currentTime"), rx(this, "volume"), rx(this, "paused"), rx(this, "muted"), rx(this, "playbackRate"), rx(this, "loop")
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
    class EJ extends XJ {
      constructor() {
        super(...arguments), rx(this, "tagName", "DIALOG"), rx(this, "nodeName", "DIALOG")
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
    class qJ extends BJ {
      constructor(ss) {
        super(), rx(this, "nodeType", 3), rx(this, "nodeName", "#text"), rx(this, "RRNodeType", Df.Text), rx(this, "data"), this.data = ss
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
    class NJ extends BJ {
      constructor(ss) {
        super(), rx(this, "nodeType", 8), rx(this, "nodeName", "#comment"), rx(this, "RRNodeType", Df.Comment), rx(this, "data"), this.data = ss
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
    class KJ extends BJ {
      constructor(ss) {
        super(), rx(this, "nodeName", "#cdata-section"), rx(this, "nodeType", 4), rx(this, "RRNodeType", Df.CDATA), rx(this, "data"), this.data = ss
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
    class wJ {
      constructor(ss, ds) {
        var xs = this;
        if (rx(this, "onChange"), rx(this, "classes", []), rx(this, "add", (function() {
            for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
            for (const Bs of ds) {
              const ss = String(Bs);
              xs.classes.indexOf(ss) >= 0 || xs.classes.push(ss)
            }
            xs.onChange && xs.onChange(xs.classes.join(" "))
          })), rx(this, "remove", (function() {
            for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
            xs.classes = xs.classes.filter((ss => -1 === ds.indexOf(ss))), xs.onChange && xs.onChange(xs.classes.join(" "))
          })), ss) {
          const ds = ss.trim().split(/\s+/);
          this.classes.push(...ds)
        }
        this.onChange = ds
      }
    }

    function LJ(ss, ds) {
      return ds.parentNode && ds.parentNode.removeChild(ds), ss.lastChild ? (ss.lastChild.nextSibling = ds, ds.previousSibling = ss.lastChild) : (ss.firstChild = ds, ds.previousSibling = null), ss.lastChild = ds, ds.nextSibling = null, ds.parentNode = ss, ds.parentElement = ss, ds.ownerDocument = ss.ownerDocument, ds
    }

    function VJ(ss, ds, xs) {
      if (!xs) return LJ(ss, ds);
      if (xs.parentNode !== ss) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return ds === xs || (ds.parentNode && ds.parentNode.removeChild(ds), ds.previousSibling = xs.previousSibling, xs.previousSibling = ds, ds.nextSibling = xs, ds.previousSibling ? ds.previousSibling.nextSibling = ds : ss.firstChild = ds, ds.parentElement = ss, ds.parentNode = ss, ds.ownerDocument = ss.ownerDocument), ds
    }

    function FJ(ss, ds) {
      if (ds.parentNode !== ss) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return ds.previousSibling ? ds.previousSibling.nextSibling = ds.nextSibling : ss.firstChild = ds.nextSibling, ds.nextSibling ? ds.nextSibling.previousSibling = ds.previousSibling : ss.lastChild = ds.previousSibling, ds.previousSibling = null, ds.nextSibling = null, ds.parentElement = null, ds.parentNode = null, ds
    }
    var iJ = (ss => (ss[ss.PLACEHOLDER = 0] = "PLACEHOLDER", ss[ss.ELEMENT_NODE = 1] = "ELEMENT_NODE", ss[ss.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ss[ss.TEXT_NODE = 3] = "TEXT_NODE", ss[ss.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ss[ss.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ss[ss.ENTITY_NODE = 6] = "ENTITY_NODE", ss[ss.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ss[ss.COMMENT_NODE = 8] = "COMMENT_NODE", ss[ss.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ss[ss.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ss[ss.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ss))(iJ || {});
    const OJ = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      pJ = {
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
    let uJ = null;

    function gJ(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ds.mirror || ds.ownerDocument.mirror;
      ss = function(ss, ds, xs, fs) {
          var Bs;
          xs.afterAppend && !uJ && (uJ = new WeakSet, setTimeout((() => {
            uJ = null
          }), 0));
          if (!SJ(ss, ds)) {
            const Gs = RJ(ds, xs.mirror, fs);
            null == (Bs = ss.parentNode) || Bs.replaceChild(Gs, ss), ss = Gs
          }
          switch (ds.RRNodeType) {
            case Df.Document:
              if (!bJ(ss, ds, xs.mirror, fs)) {
                const Bs = fs.getMeta(ds);
                Bs && (xs.mirror.removeNodeFromMap(ss), ss.close(), ss.open(), xs.mirror.add(ss, Bs), null == uJ || uJ.add(ss))
              }
              break;
            case Df.Element: {
              const Bs = ss,
                Gs = ds;
              switch (Gs.tagName) {
                case "IFRAME": {
                  const Bs = ss.contentDocument;
                  if (!Bs) break;
                  gJ(Bs, ds.contentDocument, xs, fs);
                  break
                }
              }
              Gs.shadowRoot && (Bs.shadowRoot || Bs.attachShadow({
                  mode: "open"
                }), eJ(Bs.shadowRoot, Gs.shadowRoot, xs, fs)),
                function(ss, ds, xs) {
                  const fs = ss.attributes,
                    Bs = ds.attributes;
                  for (const Ys in Bs) {
                    const fs = Bs[Ys],
                      Xs = xs.getMeta(ds);
                    if ((null == Xs ? void 0 : Xs.isSVG) && OJ[Ys]) ss.setAttributeNS(OJ[Ys], Ys, fs);
                    else if ("CANVAS" === ds.tagName && "rr_dataURL" === Ys) {
                      const ds = document.createElement("img");
                      ds.src = fs, ds.onload = () => {
                        const xs = ss.getContext("2d");
                        xs && xs.drawImage(ds, 0, 0, ds.width, ds.height)
                      }
                    } else {
                      if ("IFRAME" === ds.tagName && "srcdoc" === Ys) continue;
                      try {
                        ss.setAttribute(Ys, fs)
                      } catch (Gs) {
                        console.warn(Gs)
                      }
                    }
                  }
                  for (const {
                      name: Ys
                    }
                    of Array.from(fs)) Ys in Bs || ss.removeAttribute(Ys);
                  ds.scrollLeft && (ss.scrollLeft = ds.scrollLeft), ds.scrollTop && (ss.scrollTop = ds.scrollTop)
                }(Bs, Gs, fs);
              break
            }
          }
          return ss
        }(ss, ds, xs, fs), eJ(ss, ds, xs, fs),
        function(ss, ds, xs) {
          var fs;
          switch (ds.RRNodeType) {
            case Df.Document: {
              const ss = ds.scrollData;
              ss && xs.applyScroll(ss, !0);
              break
            }
            case Df.Element: {
              const fs = ss,
                Gs = ds;
              switch (Gs.scrollData && xs.applyScroll(Gs.scrollData, !0), Gs.inputData && xs.applyInput(Gs.inputData), Gs.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const ds = ss,
                    xs = Gs;
                  void 0 !== xs.paused && (xs.paused ? ds.pause() : ds.play()), void 0 !== xs.muted && (ds.muted = xs.muted), void 0 !== xs.volume && (ds.volume = xs.volume), void 0 !== xs.currentTime && (ds.currentTime = xs.currentTime), void 0 !== xs.playbackRate && (ds.playbackRate = xs.playbackRate), void 0 !== xs.loop && (ds.loop = xs.loop);
                  break
                }
                case "CANVAS": {
                  const Bs = ds;
                  if (null !== Bs.rr_dataURL) {
                    const ss = document.createElement("img");
                    ss.onload = () => {
                      const ds = fs.getContext("2d");
                      ds && ds.drawImage(ss, 0, 0, ss.width, ss.height)
                    }, ss.src = Bs.rr_dataURL
                  }
                  Bs.canvasMutations.forEach((ds => xs.applyCanvas(ds.event, ds.mutation, ss)));
                  break
                }
                case "STYLE": {
                  const ss = fs.sheet;
                  ss && ds.rules.forEach((ds => xs.applyStyleSheetMutation(ds, ss)));
                  break
                }
                case "DIALOG": {
                  const ss = fs,
                    ds = Gs,
                    xs = ss.open,
                    Ys = ss.matches("dialog:modal"),
                    Xs = ds.open,
                    rs = ds.isModal,
                    Es = Ys !== rs,
                    qs = xs !== Xs;
                  if ((Es || xs && qs) && ss.close(), Xs && (qs || Es)) try {
                    rs ? ss.showModal() : ss.show()
                  } catch (Bs) {
                    console.warn(Bs)
                  }
                  break
                }
              }
              break
            }
            case Df.Text:
            case Df.Comment:
            case Df.CDATA:
              ss.textContent !== ds.data && (ss.textContent = ds.data)
          }(null == uJ ? void 0 : uJ.has(ss)) && (uJ.delete(ss), null == (fs = xs.afterAppend) || fs.call(xs, ss, xs.mirror.getId(ss)))
        }(ss, ds, xs)
    }

    function eJ(ss, ds, xs, fs) {
      const Bs = Array.from(ss.childNodes),
        Gs = ds.childNodes;
      if (0 === Bs.length && 0 === Gs.length) return;
      let Ys, Xs, rs = 0,
        Es = Bs.length - 1,
        qs = 0,
        Ns = Gs.length - 1,
        Ks = Bs[rs],
        ws = Bs[Es],
        Ls = Gs[qs],
        Vs = Gs[Ns];
      for (; rs <= Es && qs <= Ns;)
        if (void 0 === Ks) Ks = Bs[++rs];
        else if (void 0 === ws) ws = Bs[--Es];
      else if (bJ(Ks, Ls, xs.mirror, fs)) Ks = Bs[++rs], Ls = Gs[++qs];
      else if (bJ(ws, Vs, xs.mirror, fs)) ws = Bs[--Es], Vs = Gs[--Ns];
      else if (bJ(Ks, Vs, xs.mirror, fs)) {
        try {
          ss.insertBefore(Ks, ws.nextSibling)
        } catch (Os) {
          console.warn(Os)
        }
        Ks = Bs[++rs], Vs = Gs[--Ns]
      } else if (bJ(ws, Ls, xs.mirror, fs)) {
        try {
          ss.insertBefore(ws, Ks)
        } catch (Os) {
          console.warn(Os)
        }
        ws = Bs[--Es], Ls = Gs[++qs]
      } else {
        if (!Ys) {
          Ys = {};
          for (let ss = rs; ss <= Es; ss++) {
            const ds = Bs[ss];
            ds && xs.mirror.hasNode(ds) && (Ys[xs.mirror.getId(ds)] = ss)
          }
        }
        Xs = Ys[fs.getId(Ls)];
        const ds = Bs[Xs];
        if (void 0 !== Xs && ds && bJ(ds, Ls, xs.mirror, fs)) {
          try {
            ss.insertBefore(ds, Ks)
          } catch (Os) {
            console.warn(Os)
          }
          Bs[Xs] = void 0
        } else {
          const ds = RJ(Ls, xs.mirror, fs);
          "#document" === ss.nodeName && Ks && (ds.nodeType === ds.DOCUMENT_TYPE_NODE && Ks.nodeType === Ks.DOCUMENT_TYPE_NODE || ds.nodeType === ds.ELEMENT_NODE && Ks.nodeType === Ks.ELEMENT_NODE) && (ss.removeChild(Ks), xs.mirror.removeNodeFromMap(Ks), Ks = Bs[++rs]);
          try {
            ss.insertBefore(ds, Ks || null)
          } catch (Os) {
            console.warn(Os)
          }
        }
        Ls = Gs[++qs]
      }
      if (rs > Es) {
        const ds = Gs[Ns + 1];
        let Bs = null;
        for (ds && (Bs = xs.mirror.dGs(fs.getId(ds))); qs <= Ns; ++qs) {
          const ds = RJ(Gs[qs], xs.mirror, fs);
          try {
            ss.insertBefore(ds, Bs)
          } catch (Os) {
            console.warn(Os)
          }
        }
      } else if (qs > Ns)
        for (; rs <= Es; rs++) {
          const ds = Bs[rs];
          if (ds && ds.parentNode === ss) try {
            ss.removeChild(ds), xs.mirror.removeNodeFromMap(ds)
          } catch (Os) {
            console.warn(Os)
          }
        }
      let Fs = ss.firstChild,
        is = ds.firstChild;
      for (; null !== Fs && null !== is;) gJ(Fs, is, xs, fs), Fs = Fs.nextSibling, is = is.nextSibling
    }

    function RJ(ss, ds, xs) {
      const fs = xs.getId(ss),
        Bs = xs.getMeta(ss);
      let Gs = null;
      if (fs > -1 && (Gs = ds.dGs(fs)), null !== Gs && SJ(Gs, ss)) return Gs;
      switch (ss.RRNodeType) {
        case Df.Document:
          Gs = new Document;
          break;
        case Df.DocumentType:
          Gs = document.implementation.createDocumentType(ss.name, ss.publicId, ss.systemId);
          break;
        case Df.Element: {
          let ds = ss.tagName.toLowerCase();
          ds = pJ[ds] || ds, Gs = Bs && "isSVG" in Bs && (null == Bs ? void 0 : Bs.isSVG) ? document.createElementNS(OJ.svg, ds) : document.createElement(ss.tagName);
          break
        }
        case Df.Text:
          Gs = document.createTextNode(ss.data);
          break;
        case Df.Comment:
          Gs = document.createComment(ss.data);
          break;
        case Df.CDATA:
          Gs = document.createCDATASection(ss.data)
      }
      Bs && ds.add(Gs, {
        ...Bs
      });
      try {
        null == uJ || uJ.add(Gs)
      } catch (Ys) {}
      return Gs
    }

    function SJ(ss, ds) {
      return ss.nodeType === ds.nodeType && (ss.nodeType !== ss.ELEMENT_NODE || ss.tagName.toUpperCase() === ds.tagName)
    }

    function bJ(ss, ds, xs, fs) {
      const Bs = xs.getId(ss),
        Gs = fs.getId(ds);
      return -1 !== Bs && Bs === Gs && SJ(ss, ds)
    }
    class WJ extends GJ {
      constructor(ss) {
        super(), rx(this, "UNSERIALIZED_STARTING_ID", -2), rx(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), rx(this, "mirror", new oJ), rx(this, "scrollData", null), ss && (this.mirror = ss)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ss, ds, xs) {
        return new WJ
      }
      createDocumentType(ss, ds, xs) {
        const fs = new cJ(ss, ds, xs);
        return fs.ownerDocument = this, fs
      }
      createElement(ss) {
        const ds = ss.toUpperCase();
        let xs;
        switch (ds) {
          case "AUDIO":
          case "VIDEO":
            xs = new vJ(ds);
            break;
          case "IFRAME":
            xs = new ZJ(ds, this.mirror);
            break;
          case "CANVAS":
            xs = new TJ(ds);
            break;
          case "STYLE":
            xs = new yJ(ds);
            break;
          case "DIALOG":
            xs = new UJ(ds);
            break;
          default:
            xs = new HJ(ds)
        }
        return xs.ownerDocument = this, xs
      }
      createComment(ss) {
        const ds = new AJ(ss);
        return ds.ownerDocument = this, ds
      }
      createCDATASection(ss) {
        const ds = new zJ(ss);
        return ds.ownerDocument = this, ds
      }
      createTextNode(ss) {
        const ds = new CJ(ss);
        return ds.ownerDocument = this, ds
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const cJ = YJ;
    class HJ extends XJ {
      constructor() {
        super(...arguments), rx(this, "inputData", null), rx(this, "scrollData", null)
      }
    }
    class vJ extends rJ {}
    class UJ extends EJ {}
    class TJ extends HJ {
      constructor() {
        super(...arguments), rx(this, "rr_dataURL", null), rx(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class yJ extends HJ {
      constructor() {
        super(...arguments), rx(this, "rules", [])
      }
    }
    class ZJ extends HJ {
      constructor(ss, ds) {
        super(ss), rx(this, "contentDocument", new WJ), this.contentDocument.mirror = ds
      }
    }
    const CJ = qJ,
      AJ = NJ,
      zJ = KJ;

    function aJ(ss, ds, xs, fs) {
      let Bs;
      switch (ss.nodeType) {
        case iJ.DOCUMENT_NODE:
          fs && "IFRAME" === fs.nodeName ? Bs = fs.contentDocument : (Bs = ds, Bs.compatMode = ss.compatMode);
          break;
        case iJ.DOCUMENT_TYPE_NODE: {
          const xs = ss;
          Bs = ds.createDocumentType(xs.name, xs.publicId, xs.systemId);
          break
        }
        case iJ.ELEMENT_NODE: {
          const xs = ss,
            fs = (Gs = xs) instanceof HTMLFormElement ? "FORM" : Gs.tagName.toUpperCase();
          Bs = ds.createElement(fs);
          const Ys = Bs;
          for (const {
              name: ss,
              value: ds
            }
            of Array.from(xs.attributes)) Ys.attributes[ss] = ds;
          xs.scrollLeft && (Ys.scrollLeft = xs.scrollLeft), xs.scrollTop && (Ys.scrollTop = xs.scrollTop);
          break
        }
        case iJ.TEXT_NODE:
          Bs = ds.createTextNode(ss.textContent || "");
          break;
        case iJ.CDATA_SECTION_NODE:
          Bs = ds.createCDATASection(ss.data);
          break;
        case iJ.COMMENT_NODE:
          Bs = ds.createComment(ss.textContent || "");
          break;
        case iJ.DOCUMENT_FRAGMENT_NODE:
          Bs = fs.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Gs;
      let Ys = xs.getMeta(ss);
      return ds instanceof WJ && (Ys || (Ys = mJ(Bs, ds.unserializedId), xs.add(ss, Ys)), ds.mirror.add(Bs, {
        ...Ys
      })), Bs
    }

    function lJ(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Nx,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new WJ;
      return function ss(fs, Bs) {
        const Gs = aJ(fs, xs, ds, Bs);
        if (null !== Gs)
          if ("IFRAME" !== (null == Bs ? void 0 : Bs.nodeName) && fs.nodeType !== iJ.DOCUMENT_FRAGMENT_NODE && (null == Bs || Bs.appendChild(Gs), Gs.parentNode = Bs, Gs.parentElement = Bs), "IFRAME" === fs.nodeName) {
            const ds = fs.contentDocument;
            ds && ss(ds, Gs)
          } else fs.nodeType !== iJ.DOCUMENT_NODE && fs.nodeType !== iJ.ELEMENT_NODE && fs.nodeType !== iJ.DOCUMENT_FRAGMENT_NODE || (fs.nodeType === iJ.ELEMENT_NODE && fs.shadowRoot && ss(fs.shadowRoot, Gs), fs.childNodes.forEach((ds => ss(ds, Gs))))
      }(ss, null), xs
    }
    class oJ {
      constructor() {
        rx(this, "idNodeMap", new Map), rx(this, "nodeMetaMap", new WeakMap)
      }
      getId(ss) {
        var ds;
        if (!ss) return -1;
        return (null == (ds = this.getMeta(ss)) ? void 0 : ds.id) ?? -1
      }
      dGs(ss) {
        return this.idNodeMap.get(ss) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ss) {
        return this.nodeMetaMap.get(ss) || null
      }
      removeNodeFromMap(ss) {
        const ds = this.getId(ss);
        this.idNodeMap.delete(ds), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss)))
      }
      has(ss) {
        return this.idNodeMap.has(ss)
      }
      hasNode(ss) {
        return this.nodeMetaMap.has(ss)
      }
      add(ss, ds) {
        const xs = ds.id;
        this.idNodeMap.set(xs, ss), this.nodeMetaMap.set(ss, ds)
      }
      replace(ss, ds) {
        const xs = this.dGs(ss);
        if (xs) {
          const ss = this.nodeMetaMap.get(xs);
          ss && this.nodeMetaMap.set(ds, ss)
        }
        this.idNodeMap.set(ss, ds)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function mJ(ss, ds) {
      switch (ss.RRNodeType) {
        case Df.Document:
          return {
            id: ds, type: ss.RRNodeType, childNodes: []
          };
        case Df.DocumentType: {
          const xs = ss;
          return {
            id: ds,
            type: ss.RRNodeType,
            name: xs.name,
            publicId: xs.publicId,
            systemId: xs.systemId
          }
        }
        case Df.Element:
          return {
            id: ds, type: ss.RRNodeType, tagName: ss.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Df.Text:
        case Df.Comment:
          return {
            id: ds, type: ss.RRNodeType, textContent: ss.textContent || ""
          };
        case Df.CDATA:
          return {
            id: ds, type: ss.RRNodeType, textContent: ""
          }
      }
    }
    const IJ = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      QJ = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      kJ = {},
      PJ = {};

    function nJ(ss) {
      if (kJ[ss]) return kJ[ss];
      const ds = globalThis[ss],
        xs = ds.prototype,
        fs = ss in IJ ? IJ[ss] : void 0,
        Bs = Boolean(fs && fs.every((ss => {
          var ds, fs;
          return Boolean(null == (fs = null == (ds = Object.getOwnPropertyDescriptor(xs, ss)) ? void 0 : ds.get) ? void 0 : fs.toString().includes("[native code]"))
        }))),
        Gs = ss in QJ ? QJ[ss] : void 0,
        Ys = Boolean(Gs && Gs.every((ss => {
          var ds;
          return "function" === typeof xs[ss] && (null == (ds = xs[ss]) ? void 0 : ds.toString().includes("[native code]"))
        })));
      if (Bs && Ys && !globalThis.Zone) return kJ[ss] = ds.prototype, ds.prototype;
      try {
        const fs = document.createElement("iframe");
        fs.style.display = "none", document.body.appendChild(fs);
        const Bs = fs.contentWindow;
        if (!Bs) return ds.prototype;
        const Gs = Bs[ss].prototype;
        if (!Gs) return fs.remove(), xs;
        const Ys = navigator.userAgent;
        return Ys.includes("Safari") && !Ys.includes("Chrome") ? (fs.classList.add("rr-block"), fs.setAttribute("__rrwebUntaintedMutationObserver", ""), PJ[ss] = () => fs.remove()) : fs.remove(), kJ[ss] = Gs
      } catch {
        return xs
      }
    }
    const MJ = {};

    function tJ(ss, ds, xs) {
      var fs, Bs;
      const Gs = null == (fs = MJ[ss]) ? void 0 : fs[xs];
      if (Gs) return Gs.call(ds);
      const Ys = nJ(ss),
        Xs = null == (Bs = Object.getOwnPropertyDescriptor(Ys, xs)) ? void 0 : Bs.get;
      return Xs ? ((MJ[ss] || (MJ[ss] = {}))[xs] = Xs, Xs.call(ds)) : ds[xs]
    }
    const hJ = {};

    function DJ(ss, ds, xs) {
      const fs = `${ss}.${String(xs)}`;
      if (hJ[fs]) return hJ[fs].bind(ds);
      const Bs = nJ(ss)[xs];
      return "function" !== typeof Bs ? ds[xs] : (hJ[fs] = Bs, Bs.bind(ds))
    }

    function sB() {
      return [nJ("MutationObserver").constructor, PJ.MutationObserver ?? (() => {})]
    }
    let jB = Date.now;

    function dB(ss, ds, xs) {
      try {
        if (!(ds in ss)) return () => {};
        const fs = ss[ds],
          Bs = xs(fs);
        return "function" === typeof Bs && (Bs.prototype = Bs.prototype || {}, Object.defineProperties(Bs, {
          __rrweb_original__: {
            enumerable: !1,
            value: fs
          }
        })), ss[ds] = Bs, () => {
          ss[ds] = fs
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (jB = () => (new Date).getTime());
    const xB = {
      ownerDocument: function(ss) {
        return tJ("Node", ss, "ownerDocument")
      },
      childNodes: function(ss) {
        return tJ("Node", ss, "childNodes")
      },
      parentNode: function(ss) {
        return tJ("Node", ss, "parentNode")
      },
      parentElement: function(ss) {
        return tJ("Node", ss, "parentElement")
      },
      textContent: function(ss) {
        return tJ("Node", ss, "textContent")
      },
      firstChild: function(ss) {
        return tJ("Node", ss, "firstChild")
      },
      lastChild: function(ss) {
        return tJ("Node", ss, "lastChild")
      },
      nextSibling: function(ss) {
        return tJ("Node", ss, "nextSibling")
      },
      previousSibling: function(ss) {
        return tJ("Node", ss, "previousSibling")
      },
      contains: function(ss, ds) {
        return DJ("Node", ss, "contains")(ds)
      },
      getRootNode: function(ss) {
        return DJ("Node", ss, "getRootNode")()
      },
      host: function(ss) {
        return ss && "host" in ss ? tJ("ShadowRoot", ss, "host") : null
      },
      styleSheets: function(ss) {
        return ss.styleSheets
      },
      shadowRoot: function(ss) {
        return ss && "shadowRoot" in ss ? tJ("Element", ss, "shadowRoot") : null
      },
      querySelector: function(ss, ds) {
        return tJ("Element", ss, "querySelector")(ds)
      },
      querySelectorAll: function(ss, ds) {
        return tJ("Element", ss, "querySelectorAll")(ds)
      },
      nowTimestamp: jB,
      mutationObserverCtor: sB,
      patch: dB
    };

    function fB(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const fs = {
        capture: !0,
        passive: !0
      };
      return xs.addEventListener(ss, ds, fs), () => xs.removeEventListener(ss, ds, fs)
    }
    const JB = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let BB = {
      map: {},
      getId: () => (console.error(JB), -1),
      dGs: () => (console.error(JB), null),
      removeNodeFromMap() {
        console.error(JB)
      },
      has: () => (console.error(JB), !1),
      reset() {
        console.error(JB)
      }
    };

    function GB(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        fs = null,
        Bs = 0;
      return function() {
        for (var Gs = arguments.length, Ys = new Array(Gs), Xs = 0; Xs < Gs; Xs++) Ys[Xs] = arguments[Xs];
        const rs = Date.now();
        Bs || !1 !== xs.leading || (Bs = rs);
        const Es = ds - (rs - Bs),
          qs = this;
        Es <= 0 || Es > ds ? (fs && (clearTimeout(fs), fs = null), Bs = rs, ss.apply(qs, Ys)) : fs || !1 === xs.trailing || (fs = setTimeout((() => {
          Bs = !1 === xs.leading ? 0 : Date.now(), fs = null, ss.apply(qs, Ys)
        }), Es))
      }
    }

    function YB(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Gs = Bs.Object.getOwnPropertyDescriptor(ss, ds);
      return Bs.Object.defineProperty(ss, ds, fs ? xs : {
        set(ss) {
          setTimeout((() => {
            xs.set.call(this, ss)
          }), 0), Gs && Gs.set && Gs.set.call(this, ss)
        }
      }), () => YB(ss, ds, Gs || {}, !0)
    }

    function XB(ss) {
      var ds, xs, fs, Bs;
      const Gs = ss.document;
      return {
        left: Gs.scrollingElement ? Gs.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Gs.documentElement.scrollLeft || (null == Gs ? void 0 : Gs.body) && (null == (ds = xB.parentElement(Gs.body)) ? void 0 : ds.scrollLeft) || (null == (xs = null == Gs ? void 0 : Gs.body) ? void 0 : xs.scrollLeft) || 0,
        top: Gs.scrollingElement ? Gs.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Gs ? void 0 : Gs.documentElement.scrollTop) || (null == Gs ? void 0 : Gs.body) && (null == (fs = xB.parentElement(Gs.body)) ? void 0 : fs.scrollTop) || (null == (Bs = null == Gs ? void 0 : Gs.body) ? void 0 : Bs.scrollTop) || 0
      }
    }

    function rB() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function EB() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function qB(ss) {
      if (!ss) return null;
      return ss.nodeType === ss.ELEMENT_NODE ? ss : xB.parentElement(ss)
    }

    function NB(ss, ds, xs, fs) {
      if (!ss) return !1;
      const Bs = qB(ss);
      if (!Bs) return !1;
      try {
        if ("string" === typeof ds) {
          if (Bs.classList.contains(ds)) return !0;
          if (fs && null !== Bs.closest("." + ds)) return !0
        } else if (Jj(Bs, ds, fs)) return !0
      } catch (Gs) {}
      if (xs) {
        if (Bs.matches(xs)) return !0;
        if (fs && null !== Bs.closest(xs)) return !0
      }
      return !1
    }

    function KB(ss, ds) {
      return -1 !== ds.getId(ss)
    }

    function wB(ss, ds, xs) {
      return !("TITLE" !== ss.tagName || !xs.headTitleMutations) || -2 === ds.getId(ss)
    }

    function LB(ss, ds) {
      if (gs(ss)) return !1;
      const xs = ds.getId(ss);
      if (!ds.has(xs)) return !0;
      const fs = xB.parentNode(ss);
      return (!fs || fs.nodeType !== ss.DOCUMENT_NODE) && (!fs || LB(fs, ds))
    }

    function VB(ss) {
      return Boolean(ss.changedTouches)
    }

    function FB() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function iB(ss) {
      const ds = {},
        xs = (ss, xs) => {
          const fs = {
            value: ss,
            parent: xs,
            children: []
          };
          return ds[ss.node.id] = fs, fs
        },
        fs = [];
      for (const Bs of ss) {
        const {
          nextId: ss,
          parentId: Gs
        } = Bs;
        if (ss && ss in ds) {
          const Gs = ds[ss];
          if (Gs.parent) {
            const ss = Gs.parent.children.indexOf(Gs);
            Gs.parent.children.splice(ss, 0, xs(Bs, Gs.parent))
          } else {
            const ss = fs.indexOf(Gs);
            fs.splice(ss, 0, xs(Bs, null))
          }
        } else if (Gs in ds) {
          const ss = ds[Gs];
          ss.children.push(xs(Bs, ss))
        } else fs.push(xs(Bs, null))
      }
      return fs
    }

    function OB(ss, ds) {
      ds(ss.value);
      for (let xs = ss.children.length - 1; xs >= 0; xs--) OB(ss.children[xs], ds)
    }

    function pB(ss, ds) {
      return Boolean("IFRAME" === ss.nodeName && ds.getMeta(ss))
    }

    function uB(ss, ds) {
      return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && ds.getMeta(ss))
    }

    function gB(ss, ds) {
      var xs, fs;
      const Bs = null == (fs = null == (xs = ss.ownerDocument) ? void 0 : xs.defaultView) ? void 0 : fs.frameElement;
      if (!Bs || Bs === ds) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Gs = Bs.getBoundingClientRect(),
        Ys = gB(Bs, ds),
        Xs = Gs.height / Bs.clientHeight;
      return {
        x: Gs.x * Ys.relativeScale + Ys.x,
        y: Gs.y * Ys.relativeScale + Ys.y,
        relativeScale: Xs,
        absoluteScale: Ys.absoluteScale * Xs
      }
    }

    function eB(ss) {
      return !!ss && (ss instanceof BJ && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(xB.shadowRoot(ss)))
    }

    function RB(ss, ds) {
      const xs = null == ss ? void 0 : ss[ds[0]];
      return xs ? 1 === ds.length ? xs : RB(xs.cssRules, ds.slice(1)) : null
    }

    function SB(ss) {
      const ds = [...ss],
        xs = ds.pop();
      return {
        positions: ds,
        index: xs
      }
    }

    function bB(ss) {
      const ds = new Set,
        xs = [];
      for (let fs = ss.length; fs--;) {
        const Bs = ss[fs];
        ds.has(Bs.id) || (xs.push(Bs), ds.add(Bs.id))
      }
      return xs
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (BB = new Proxy(BB, {
      get: (ss, ds, xs) => ("map" === ds && console.error(JB), Reflect.get(ss, ds, xs))
    }));
    class WB {
      constructor() {
        Gs(this, "id", 1), Gs(this, "styleIDMap", new WeakMap), Gs(this, "idStyleMap", new Map)
      }
      getId(ss) {
        return this.styleIDMap.get(ss) ?? -1
      }
      has(ss) {
        return this.styleIDMap.has(ss)
      }
      add(ss, ds) {
        if (this.has(ss)) return this.getId(ss);
        let xs;
        return xs = void 0 === ds ? this.id++ : ds, this.styleIDMap.set(ss, xs), this.idStyleMap.set(xs, ss), xs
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

    function cB(ss) {
      var ds;
      let xs = null;
      return "getRootNode" in ss && (null == (ds = xB.getRootNode(ss)) ? void 0 : ds.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && xB.host(xB.getRootNode(ss)) && (xs = xB.host(xB.getRootNode(ss))), xs
    }

    function HB(ss) {
      let ds, xs = ss;
      for (; ds = cB(xs);) xs = ds;
      return xs
    }

    function vB(ss) {
      const ds = xB.ownerDocument(ss);
      if (!ds) return !1;
      const xs = HB(ss);
      return xB.contains(ds, xs)
    }

    function UB(ss) {
      const ds = xB.ownerDocument(ss);
      return !!ds && (xB.contains(ds, ss) || vB(ss))
    }
    Symbol.toStringTag;
    var TB = (ss => (ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss[ss.Asset = 7] = "Asset", ss))(TB || {}),
      yB = (ss => (ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss))(yB || {}),
      ZB = (ss => (ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss))(ZB || {}),
      CB = (ss => (ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss))(CB || {}),
      AB = (ss => (ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss))(AB || {}),
      zB = (ss => (ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss))(zB || {}),
      aB = (ss => (ss.Start = "start", ss.Pause = "pause", ss.Resume = "resume", ss.Resize = "resize", ss.Finish = "finish", ss.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ss.LoadStylesheetStart = "load-stylesheet-start", ss.LoadStylesheetEnd = "load-stylesheet-end", ss.SkipStart = "skip-start", ss.SkipEnd = "skip-end", ss.MouseInteraction = "mouse-interaction", ss.EventCast = "event-cast", ss.CustomEvent = "custom-event", ss.Flush = "flush", ss.StateChange = "state-change", ss.PlayBack = "play-back", ss.Destroy = "destroy", ss))(aB || {}),
      lB = (ss => (ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss))(lB || {});
    const oB = (ss, ds) => `${ss}@${ds}`;
    class mB {
      constructor() {
        Gs(this, "frozen", !1), Gs(this, "locked", !1), Gs(this, "texts", []), Gs(this, "attributes", []), Gs(this, "attributeMap", new WeakMap), Gs(this, "removes", []), Gs(this, "mapRemoves", []), Gs(this, "movedMap", {}), Gs(this, "addedSet", new Set), Gs(this, "movedSet", new Set), Gs(this, "droppedSet", new Set), Gs(this, "removesSubTreeCache", new Set), Gs(this, "mutationCb"), Gs(this, "blockClass"), Gs(this, "blockSelector"), Gs(this, "maskTextClass"), Gs(this, "maskTextSelector"), Gs(this, "inlineStylesheet"), Gs(this, "maskInputOptions"), Gs(this, "maskTextFn"), Gs(this, "maskInputFn"), Gs(this, "keepIframeSrcFn"), Gs(this, "recordCanvas"), Gs(this, "inlineImages"), Gs(this, "slimDOMOptions"), Gs(this, "dataURLOptions"), Gs(this, "doc"), Gs(this, "mirror"), Gs(this, "iframeManager"), Gs(this, "stylesheetManager"), Gs(this, "shadowDomManager"), Gs(this, "canvasManager"), Gs(this, "processedNodeManager"), Gs(this, "unattachedDoc"), Gs(this, "processMutations", (ss => {
          ss.forEach(this.processMutation), this.emit()
        })), Gs(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ss = [],
            ds = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Ns of this.movedSet) {
            const ss = xB.parentNode(Ns);
            this.removesSubTreeCache.has(ss) && !this.movedSet.has(ss) || this.addedSet.add(Ns)
          }
          let xs = null,
            fs = null,
            Bs = -1,
            Gs = null,
            Ys = !1;
          const Xs = new Set,
            rs = this.addedSet.values();
          let Es = rs.next();
          for (; this.addedSet.size;) {
            if (null !== xs && this.addedSet.has(xB.previousSibling(xs))) Gs = xs, xs = xB.previousSibling(xs);
            else {
              for (this.addedSet.has(Es.value) || (Es = rs.next()), xs = Es.value; fs = xB.parentNode(xs), this.addedSet.has(fs);) xs = fs;
              if (Xs.has(fs)) fs = null;
              else if (fs) {
                if (UB(fs) ? (Ys = QB(this.droppedSet, fs) || this.removesSubTreeCache.has(fs), Ys && QB(this.movedSet, xs) && (Ys = !1)) : Ys = !0, this.addedSet.has(xB.lastChild(fs))) xs = xB.lastChild(fs), Gs = null;
                else
                  for (; Gs = xB.nextSibling(xs), this.addedSet.has(Gs);) xs = Gs;
                if (Bs = gs(fs) ? this.mirror.getId(cB(xs)) : this.mirror.getId(fs), -1 === Bs && fs.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ss = xB.host(fs);
                  Bs = this.mirror.getId(ss)
                }
              }
            }
            if (this.addedSet.delete(xs), !fs || -1 === Bs) {
              Xs.add(xs);
              continue
            }
            if (Ys) {
              this.droppedSet.add(xs);
              continue
            }
            let qs = !1;
            if (xs.nodeType === Node.TEXT_NODE) {
              const ss = fs.tagName;
              if ("TEXTAREA" === ss) continue;
              "STYLE" === ss && ds.has(Bs) && (qs = !0)
            }
            let Ns = Gs ? this.mirror.getId(Gs) : null;
            for (; - 2 === Ns;) Gs = Gs && xB.nextSibling(Gs), Ns = Gs && this.mirror.getId(Gs);
            if (-1 === Ns) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Gs), xs = null;
              continue
            }
            const Ks = rj(xs, {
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
                pB(ss, this.mirror) && this.iframeManager.addIframe(ss), uB(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), eB(xs) && this.shadowDomManager.addShadowRoot(xB.shadowRoot(xs), this.doc)
              },
              onIframeLoad: (ss, ds) => {
                this.iframeManager.attachIframe(ss, ds), this.shadowDomManager.observeAttachShadow(ss)
              },
              onStylesheetLoad: (ss, ds) => {
                this.stylesheetManager.attachLinkElement(ss, ds)
              },
              cssCaptured: qs
            });
            Ks && (ss.push({
              parentId: Bs,
              nextId: Ns,
              node: Ks
            }), ds.add(Ks.id))
          }
          const qs = {
            texts: this.texts.map((ss => {
              const ds = ss.node,
                xs = xB.parentNode(ds);
              return xs && "TEXTAREA" === xs.tagName && this.genTextAreaValueMutation(xs), {
                id: this.mirror.getId(ds),
                value: ss.value
              }
            })).filter((ss => !ds.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            attributes: this.attributes.map((ss => {
              const {
                attributes: ds
              } = ss;
              if ("string" === typeof ds.style) {
                const xs = JSON.stringify(ss.styleDiff),
                  fs = JSON.stringify(ss._unchangedStyles);
                xs.length < ds.style.length && (xs + fs).split("var(").length === ds.style.split("var(").length && (ds.style = ss.styleDiff)
              }
              return {
                id: this.mirror.getId(ss.node),
                attributes: ds
              }
            })).filter((ss => !ds.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
            removes: this.removes,
            adds: ss
          };
          (qs.texts.length || qs.attributes.length || qs.removes.length || qs.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(qs))
        })), Gs(this, "genTextAreaValueMutation", (ss => {
          let ds = this.attributeMap.get(ss);
          ds || (ds = {
            node: ss,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(ds), this.attributeMap.set(ss, ds));
          const xs = Array.from(xB.childNodes(ss), (ss => xB.textContent(ss) || "")).join("");
          ds.attributes.value = cs({
            element: ss,
            maskInputOptions: this.maskInputOptions,
            tagName: ss.tagName,
            type: Us(ss),
            value: xs,
            maskInputFn: this.maskInputFn
          })
        })), Gs(this, "processMutation", (ss => {
          if (!wB(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
            case "characterData": {
              const ds = xB.textContent(ss.target);
              NB(ss.target, this.blockClass, this.blockSelector, !1) || ds === ss.oldValue || this.texts.push({
                value: Bj(ss.target, this.maskTextClass, this.maskTextSelector, !0) && ds ? this.maskTextFn ? this.maskTextFn(ds, qB(ss.target)) : ds.replace(/[\S]/g, "*") : ds,
                node: ss.target
              });
              break
            }
            case "attributes": {
              const xs = ss.target,
                fs = Hs(xs.tagName);
              let Bs = ss.attributeName,
                Gs = ss.target.getAttribute(Bs);
              if ("value" === Bs) {
                const ss = Us(xs);
                Gs = cs({
                  element: xs,
                  maskInputOptions: this.maskInputOptions,
                  tagName: xs.tagName,
                  type: ss,
                  value: Gs,
                  maskInputFn: this.maskInputFn
                })
              }
              if (NB(ss.target, this.blockClass, this.blockSelector, !1) || Gs === ss.oldValue) return;
              let Ys = this.attributeMap.get(ss.target);
              if ("iframe" === fs && "src" === Bs && !this.keepIframeSrcFn(Gs)) {
                if (xs.contentDocument) return;
                Bs = "rr_src"
              }
              if (Ys || (Ys = {
                  node: ss.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Ys), this.attributeMap.set(ss.target, Ys)), "type" === Bs && "input" === fs && "password" === (ss.oldValue || "").toLowerCase() && xs.setAttribute("data-rr-is-password", "true"), !fj(fs, Bs))
                if (Ys.attributes[Bs] = xj(this.doc, fs, Hs(Bs), Gs), "style" === Bs) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (ds) {
                    this.unattachedDoc = this.doc
                  }
                  const fs = this.unattachedDoc.createElement("span");
                  ss.oldValue && fs.setAttribute("style", ss.oldValue);
                  for (const ss of Array.from(xs.style)) {
                    const ds = xs.style.getPropertyValue(ss),
                      Bs = xs.style.getPropertyPriority(ss);
                    ds !== fs.style.getPropertyValue(ss) || Bs !== fs.style.getPropertyPriority(ss) ? Ys.styleDiff[ss] = "" === Bs ? ds : [ds, Bs] : Ys._unchangedStyles[ss] = [ds, Bs]
                  }
                  for (const ss of Array.from(fs.style)) "" === xs.style.getPropertyValue(ss) && (Ys.styleDiff[ss] = !1)
                } else "open" === Bs && "DIALOG" === xs.tagName && (xs.matches("dialog:modal") ? Ys.attributes.rr_open_mode = "modal" : Ys.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (NB(ss.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
              ss.addedNodes.forEach((ds => this.genAdds(ds, ss.target))), ss.removedNodes.forEach((ds => {
                const xs = this.mirror.getId(ds),
                  fs = gs(ss.target) ? this.mirror.getId(xB.host(ss.target)) : this.mirror.getId(ss.target);
                NB(ss.target, this.blockClass, this.blockSelector, !1) || wB(ds, this.mirror, this.slimDOMOptions) || !KB(ds, this.mirror) || (this.addedSet.has(ds) ? (IB(this.addedSet, ds), this.droppedSet.add(ds)) : this.addedSet.has(ss.target) && -1 === xs || LB(ss.target, this.mirror) || (this.movedSet.has(ds) && this.movedMap[oB(xs, fs)] ? IB(this.movedSet, ds) : (this.removes.push({
                  parentId: fs,
                  id: xs,
                  isShadow: !(!gs(ss.target) || !es(ss.target)) || void 0
                }), function(ss, ds) {
                  const xs = [ss];
                  for (; xs.length;) {
                    const ss = xs.pop();
                    ds.has(ss) || (ds.add(ss), xB.childNodes(ss).forEach((ss => xs.push(ss))))
                  }
                }(ds, this.removesSubTreeCache))), this.mapRemoves.push(ds))
              }))
          }
        })), Gs(this, "genAdds", ((ss, ds) => {
          if (!this.processedNodeManager.inOtherBuffer(ss, this) && !this.addedSet.has(ss) && !this.movedSet.has(ss)) {
            if (this.mirror.hasNode(ss)) {
              if (wB(ss, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ss);
              let xs = null;
              ds && this.mirror.hasNode(ds) && (xs = this.mirror.getId(ds)), xs && -1 !== xs && (this.movedMap[oB(this.mirror.getId(ss), xs)] = !0)
            } else this.addedSet.add(ss), this.droppedSet.delete(ss);
            NB(ss, this.blockClass, this.blockSelector, !1) || (xB.childNodes(ss).forEach((ss => this.genAdds(ss))), eB(ss) && xB.childNodes(xB.shadowRoot(ss)).forEach((ds => {
              this.processedNodeManager.add(ds, this), this.genAdds(ds, ss)
            })))
          }
        }))
      }
      init(ss) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ds => {
          this[ds] = ss[ds]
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

    function IB(ss, ds) {
      ss.delete(ds), xB.childNodes(ds).forEach((ds => IB(ss, ds)))
    }

    function QB(ss, ds) {
      return 0 !== ss.size && kB(ss, ds)
    }

    function kB(ss, ds) {
      if (ss.has(ds)) return !0;
      const xs = xB.parentNode(ds);
      return !!xs && kB(ss, xs)
    }
    let PB;
    const nB = ss => {
        if (!PB) return ss;
        return function() {
          try {
            return ss(...arguments)
          } catch (ds) {
            if (PB && !0 === PB(ds)) return;
            throw ds
          }
        }
      },
      MB = [];

    function tB(ss) {
      try {
        if ("composedPath" in ss) {
          const ds = ss.composedPath();
          if (ds.length) return ds[0]
        } else if ("path" in ss && ss.path.length) return ss.path[0]
      } catch {}
      return ss && ss.target
    }

    function hB(ss, ds) {
      const xs = new mB;
      MB.push(xs), xs.init(ss);
      const [fs, Bs] = sB(), Gs = new fs(nB(xs.processMutations.bind(xs)));
      return Gs.observe(ds, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Gs, Bs]
    }

    function DB(ss) {
      let {
        mouseInteractionCb: ds,
        doc: xs,
        mirror: fs,
        blockClass: Bs,
        blockSelector: Gs,
        sampling: Ys
      } = ss;
      if (!1 === Ys.mouseInteraction) return () => {};
      const Xs = !0 === Ys.mouseInteraction || void 0 === Ys.mouseInteraction ? {} : Ys.mouseInteraction,
        rs = [];
      let Es = null;
      return Object.keys(ZB).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== Xs[ss])).forEach((ss => {
        let Ys = Hs(ss);
        const Xs = (ss => xs => {
          const Ys = tB(xs);
          if (NB(Ys, Bs, Gs, !0)) return;
          let Xs = null,
            rs = ss;
          if ("pointerType" in xs) {
            switch (xs.pointerType) {
              case "mouse":
                Xs = CB.Mouse;
                break;
              case "touch":
                Xs = CB.Touch;
                break;
              case "pen":
                Xs = CB.Pen
            }
            Xs === CB.Touch ? ZB[ss] === ZB.MouseDown ? rs = "TouchStart" : ZB[ss] === ZB.MouseUp && (rs = "TouchEnd") : CB.Pen
          } else VB(xs) && (Xs = CB.Touch);
          null !== Xs ? (Es = Xs, (rs.startsWith("Touch") && Xs === CB.Touch || rs.startsWith("Mouse") && Xs === CB.Mouse) && (Xs = null)) : ZB[ss] === ZB.Click && (Xs = Es, Es = null);
          const qs = VB(xs) ? xs.changedTouches[0] : xs;
          if (!qs) return;
          const Ns = fs.getId(Ys),
            {
              clientX: Ks,
              clientY: ws
            } = qs;
          nB(ds)({
            type: ZB[rs],
            id: Ns,
            x: Ks,
            y: ws,
            ...null !== Xs && {
              pointerType: Xs
            }
          })
        })(ss);
        if (window.PointerEvent) switch (ZB[ss]) {
          case ZB.MouseDown:
          case ZB.MouseUp:
            Ys = Ys.replace("mouse", "pointer");
            break;
          case ZB.TouchStart:
          case ZB.TouchEnd:
            return
        }
        rs.push(fB(Ys, Xs, xs))
      })), nB((() => {
        rs.forEach((ss => ss()))
      }))
    }

    function sG(ss) {
      let {
        scrollCb: ds,
        doc: xs,
        mirror: fs,
        blockClass: Bs,
        blockSelector: Gs,
        sampling: Ys
      } = ss;
      const Xs = nB(GB(nB((ss => {
        const Ys = tB(ss);
        if (!Ys || NB(Ys, Bs, Gs, !0)) return;
        const Xs = fs.getId(Ys);
        if (Ys === xs && xs.defaultView) {
          const ss = XB(xs.defaultView);
          ds({
            id: Xs,
            x: ss.left,
            y: ss.top
          })
        } else ds({
          id: Xs,
          x: Ys.scrollLeft,
          y: Ys.scrollTop
        })
      })), Ys.scroll || 100));
      return fB("scroll", Xs, xs)
    }
    const jG = ["INPUT", "TEXTAREA", "SELECT"],
      dG = new WeakMap;

    function xG(ss) {
      return function ss(ds, xs) {
        if (GG("CSSGroupingRule") && ds.parentRule instanceof CSSGroupingRule || GG("CSSMediaRule") && ds.parentRule instanceof CSSMediaRule || GG("CSSSupportsRule") && ds.parentRule instanceof CSSSupportsRule || GG("CSSConditionRule") && ds.parentRule instanceof CSSConditionRule) {
          const fs = Array.from(ds.parentRule.cssRules).indexOf(ds);
          return xs.unshift(fs), ss(ds.parentRule, xs)
        }
        if (ds.parentStyleSheet) {
          const ss = Array.from(ds.parentStyleSheet.cssRules).indexOf(ds);
          xs.unshift(ss)
        }
        return xs
      }(ss, [])
    }

    function fG(ss, ds, xs) {
      let fs, Bs;
      return ss ? (ss.ownerNode ? fs = ds.getId(ss.ownerNode) : Bs = xs.getId(ss), {
        styleId: Bs,
        id: fs
      }) : {}
    }

    function JG(ss, ds) {
      let {
        mirror: xs,
        stylesheetManager: fs
      } = ss;
      var Bs, Gs, Ys;
      let Xs = null;
      Xs = "#document" === ds.nodeName ? xs.getId(ds) : xs.getId(xB.host(ds));
      const rs = "#document" === ds.nodeName ? null == (Bs = ds.defaultView) ? void 0 : Bs.Document : null == (Ys = null == (Gs = ds.ownerDocument) ? void 0 : Gs.defaultView) ? void 0 : Ys.ShadowRoot,
        Es = (null == rs ? void 0 : rs.prototype) ? Object.getOwnPropertyDescriptor(null == rs ? void 0 : rs.prototype, "adoptedStyleSheets") : void 0;
      return null !== Xs && -1 !== Xs && rs && Es ? (Object.defineProperty(ds, "adoptedStyleSheets", {
        configurable: Es.configurable,
        enumerable: Es.enumerable,
        get() {
          var ss;
          return null == (ss = Es.get) ? void 0 : ss.call(this)
        },
        set(ss) {
          var ds;
          const xs = null == (ds = Es.set) ? void 0 : ds.call(this, ss);
          if (null !== Xs && -1 !== Xs) try {
            fs.adoptStyleSheets(ss, Xs)
          } catch (Bs) {}
          return xs
        }
      }), nB((() => {
        Object.defineProperty(ds, "adoptedStyleSheets", {
          configurable: Es.configurable,
          enumerable: Es.enumerable,
          get: Es.get,
          set: Es.set
        })
      }))) : () => {}
    }

    function BG(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xs = ss.doc.defaultView;
      if (!xs) return () => {};
      let fs;
      ! function(ss, ds) {
        const {
          mutationCb: xs,
          mousemoveCb: fs,
          mouseInteractionCb: Bs,
          scrollCb: Gs,
          viewportResizeCb: Ys,
          inputCb: Xs,
          mediaInteractionCb: rs,
          styleSheetRuleCb: Es,
          styleDeclarationCb: qs,
          canvasMutationCb: Ns,
          fontCb: Ks,
          selectionCb: ws,
          customElementCb: Ls
        } = ss;
        ss.mutationCb = function() {
          ds.mutation && ds.mutation(...arguments), xs(...arguments)
        }, ss.mousemoveCb = function() {
          ds.mousemove && ds.mousemove(...arguments), fs(...arguments)
        }, ss.mouseInteractionCb = function() {
          ds.mouseInteraction && ds.mouseInteraction(...arguments), Bs(...arguments)
        }, ss.scrollCb = function() {
          ds.scroll && ds.scroll(...arguments), Gs(...arguments)
        }, ss.viewportResizeCb = function() {
          ds.viewportResize && ds.viewportResize(...arguments), Ys(...arguments)
        }, ss.inputCb = function() {
          ds.input && ds.input(...arguments), Xs(...arguments)
        }, ss.mediaInteractionCb = function() {
          ds.mediaInteaction && ds.mediaInteaction(...arguments), rs(...arguments)
        }, ss.styleSheetRuleCb = function() {
          ds.styleSheetRule && ds.styleSheetRule(...arguments), Es(...arguments)
        }, ss.styleDeclarationCb = function() {
          ds.styleDeclaration && ds.styleDeclaration(...arguments), qs(...arguments)
        }, ss.canvasMutationCb = function() {
          ds.canvasMutation && ds.canvasMutation(...arguments), Ns(...arguments)
        }, ss.fontCb = function() {
          ds.font && ds.font(...arguments), Ks(...arguments)
        }, ss.selectionCb = function() {
          ds.selection && ds.selection(...arguments), ws(...arguments)
        }, ss.customElementCb = function() {
          ds.customElement && ds.customElement(...arguments), Ls(...arguments)
        }
      }(ss, ds);
      let Bs = () => {};
      ss.recordDOM && ([fs, Bs] = hB(ss, ss.doc));
      const Gs = function(ss) {
          let {
            mousemoveCb: ds,
            sampling: xs,
            doc: fs,
            mirror: Bs
          } = ss;
          if (!1 === xs.mousemove) return () => {};
          const Gs = "number" === typeof xs.mousemove ? xs.mousemove : 50,
            Ys = "number" === typeof xs.mousemoveCallback ? xs.mousemoveCallback : 500;
          let Xs, rs = [];
          const Es = GB(nB((ss => {
              const xs = Date.now() - Xs;
              ds(rs.map((ss => (ss.timeOffset -= xs, ss))), ss), rs = [], Xs = null
            })), Ys),
            qs = nB(GB(nB((ss => {
              const ds = tB(ss),
                {
                  clientX: xs,
                  clientY: fs
                } = VB(ss) ? ss.changedTouches[0] : ss;
              Xs || (Xs = jB()), rs.push({
                x: xs,
                y: fs,
                id: Bs.getId(ds),
                timeOffset: jB() - Xs
              }), Es("undefined" !== typeof DragEvent && ss instanceof DragEvent ? yB.Drag : ss instanceof MouseEvent ? yB.MouseMove : yB.TouchMove)
            })), Gs, {
              trailing: !1
            })),
            Ns = [fB("mousemove", qs, fs), fB("touchmove", qs, fs), fB("drag", qs, fs)];
          return nB((() => {
            Ns.forEach((ss => ss()))
          }))
        }(ss),
        Ys = DB(ss),
        Xs = sG(ss),
        rs = function(ss, ds) {
          let {
            viewportResizeCb: xs
          } = ss, {
            win: fs
          } = ds, Bs = -1, Gs = -1;
          return fB("resize", nB(GB(nB((() => {
            const ss = rB(),
              ds = EB();
            Bs === ss && Gs === ds || (xs({
              width: Number(ds),
              height: Number(ss)
            }), Bs = ss, Gs = ds)
          })), 200)), fs)
        }(ss, {
          win: xs
        }),
        Es = function(ss) {
          let {
            inputCb: ds,
            doc: xs,
            mirror: fs,
            blockClass: Bs,
            blockSelector: Gs,
            ignoreClass: Ys,
            ignoreSelector: Xs,
            maskInputOptions: rs,
            maskInputFn: Es,
            sampling: qs,
            userTriggeredOnInput: Ns
          } = ss;

          function Ks(ss) {
            let ds = tB(ss);
            const fs = ss.isTrusted,
              qs = ds && ds.tagName;
            if (ds && "OPTION" === qs && (ds = xB.parentElement(ds)), !ds || !qs || jG.indexOf(qs) < 0 || NB(ds, Bs, Gs, !0)) return;
            if (ds.classList.contains(Ys) || Xs && ds.matches(Xs)) return;
            let Ks = ds.value,
              Ls = !1;
            const Vs = Us(ds) || "";
            "radio" === Vs || "checkbox" === Vs ? Ls = ds.checked : (rs[qs.toLowerCase()] || rs[Vs]) && (Ks = cs({
              element: ds,
              maskInputOptions: rs,
              tagName: qs,
              type: Vs,
              value: Ks,
              maskInputFn: Es
            })), ws(ds, Ns ? {
              text: Ks,
              isChecked: Ls,
              userTriggered: fs
            } : {
              text: Ks,
              isChecked: Ls
            });
            const Fs = ds.name;
            "radio" === Vs && Fs && Ls && xs.querySelectorAll(`input[type="radio"][name="${Fs}"]`).forEach((ss => {
              if (ss !== ds) {
                const ds = ss.value;
                ws(ss, Ns ? {
                  text: ds,
                  isChecked: !Ls,
                  userTriggered: !1
                } : {
                  text: ds,
                  isChecked: !Ls
                })
              }
            }))
          }

          function ws(ss, xs) {
            const Bs = dG.get(ss);
            if (!Bs || Bs.text !== xs.text || Bs.isChecked !== xs.isChecked) {
              dG.set(ss, xs);
              const Bs = fs.getId(ss);
              nB(ds)({
                ...xs,
                id: Bs
              })
            }
          }
          const Ls = ("last" === qs.input ? ["change"] : ["input", "change"]).map((ss => fB(ss, nB(Ks), xs))),
            Vs = xs.defaultView;
          if (!Vs) return () => {
            Ls.forEach((ss => ss()))
          };
          const Fs = Vs.Object.getOwnPropertyDescriptor(Vs.HTMLInputElement.prototype, "value"),
            is = [
              [Vs.HTMLInputElement.prototype, "value"],
              [Vs.HTMLInputElement.prototype, "checked"],
              [Vs.HTMLSelectElement.prototype, "value"],
              [Vs.HTMLTextAreaElement.prototype, "value"],
              [Vs.HTMLSelectElement.prototype, "selectedIndex"],
              [Vs.HTMLOptionElement.prototype, "selected"]
            ];
          return Fs && Fs.set && Ls.push(...is.map((ss => YB(ss[0], ss[1], {
            set() {
              nB(Ks)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Vs)))), nB((() => {
            Ls.forEach((ss => ss()))
          }))
        }(ss),
        qs = function(ss) {
          let {
            mediaInteractionCb: ds,
            blockClass: xs,
            blockSelector: fs,
            mirror: Bs,
            sampling: Gs,
            doc: Ys
          } = ss;
          const Xs = nB((ss => GB(nB((Gs => {
              const Ys = tB(Gs);
              if (!Ys || NB(Ys, xs, fs, !0)) return;
              const {
                currentTime: Xs,
                volume: rs,
                muted: Es,
                playbackRate: qs,
                loop: Ns
              } = Ys;
              ds({
                type: ss,
                id: Bs.getId(Ys),
                currentTime: Xs,
                volume: rs,
                muted: Es,
                playbackRate: qs,
                loop: Ns
              })
            })), Gs.media || 500))),
            rs = [fB("play", Xs(zB.Play), Ys), fB("pause", Xs(zB.Pause), Ys), fB("seeked", Xs(zB.Seeked), Ys), fB("volumechange", Xs(zB.VolumeChange), Ys), fB("ratechange", Xs(zB.RateChange), Ys)];
          return nB((() => {
            rs.forEach((ss => ss()))
          }))
        }(ss);
      let Ns = () => {},
        Ks = () => {},
        ws = () => {},
        Ls = () => {};
      ss.recordDOM && (Ns = function(ss, ds) {
        let {
          styleSheetRuleCb: xs,
          mirror: fs,
          stylesheetManager: Bs
        } = ss, {
          win: Gs
        } = ds;
        if (!Gs.CSSStyleSheet || !Gs.CSSStyleSheet.prototype) return () => {};
        const Ys = Gs.CSSStyleSheet.prototype.insertRule;
        Gs.CSSStyleSheet.prototype.insertRule = new Proxy(Ys, {
          apply: nB(((ss, ds, Gs) => {
            const [Ys, Xs] = Gs, {
              id: rs,
              styleId: Es
            } = fG(ds, fs, Bs.styleMirror);
            return (rs && -1 !== rs || Es && -1 !== Es) && xs({
              id: rs,
              styleId: Es,
              adds: [{
                rule: Ys,
                index: Xs
              }]
            }), ss.apply(ds, Gs)
          }))
        }), Gs.CSSStyleSheet.prototype.addRule = function(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const fs = `${ss} { ${ds} }`;
          return Gs.CSSStyleSheet.prototype.insertRule.apply(this, [fs, xs])
        };
        const Xs = Gs.CSSStyleSheet.prototype.deleteRule;
        let rs, Es;
        Gs.CSSStyleSheet.prototype.deleteRule = new Proxy(Xs, {
          apply: nB(((ss, ds, Gs) => {
            const [Ys] = Gs, {
              id: Xs,
              styleId: rs
            } = fG(ds, fs, Bs.styleMirror);
            return (Xs && -1 !== Xs || rs && -1 !== rs) && xs({
              id: Xs,
              styleId: rs,
              removes: [{
                index: Ys
              }]
            }), ss.apply(ds, Gs)
          }))
        }), Gs.CSSStyleSheet.prototype.removeRule = function(ss) {
          return Gs.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
        }, Gs.CSSStyleSheet.prototype.replace && (rs = Gs.CSSStyleSheet.prototype.replace, Gs.CSSStyleSheet.prototype.replace = new Proxy(rs, {
          apply: nB(((ss, ds, Gs) => {
            const [Ys] = Gs, {
              id: Xs,
              styleId: rs
            } = fG(ds, fs, Bs.styleMirror);
            return (Xs && -1 !== Xs || rs && -1 !== rs) && xs({
              id: Xs,
              styleId: rs,
              replace: Ys
            }), ss.apply(ds, Gs)
          }))
        })), Gs.CSSStyleSheet.prototype.replaceSync && (Es = Gs.CSSStyleSheet.prototype.replaceSync, Gs.CSSStyleSheet.prototype.replaceSync = new Proxy(Es, {
          apply: nB(((ss, ds, Gs) => {
            const [Ys] = Gs, {
              id: Xs,
              styleId: rs
            } = fG(ds, fs, Bs.styleMirror);
            return (Xs && -1 !== Xs || rs && -1 !== rs) && xs({
              id: Xs,
              styleId: rs,
              replaceSync: Ys
            }), ss.apply(ds, Gs)
          }))
        }));
        const qs = {};
        YG("CSSGroupingRule") ? qs.CSSGroupingRule = Gs.CSSGroupingRule : (YG("CSSMediaRule") && (qs.CSSMediaRule = Gs.CSSMediaRule), YG("CSSConditionRule") && (qs.CSSConditionRule = Gs.CSSConditionRule), YG("CSSSupportsRule") && (qs.CSSSupportsRule = Gs.CSSSupportsRule));
        const Ns = {};
        return Object.entries(qs).forEach((ss => {
          let [ds, Gs] = ss;
          Ns[ds] = {
            insertRule: Gs.prototype.insertRule,
            deleteRule: Gs.prototype.deleteRule
          }, Gs.prototype.insertRule = new Proxy(Ns[ds].insertRule, {
            apply: nB(((ss, ds, Gs) => {
              const [Ys, Xs] = Gs, {
                id: rs,
                styleId: Es
              } = fG(ds.parentStyleSheet, fs, Bs.styleMirror);
              return (rs && -1 !== rs || Es && -1 !== Es) && xs({
                id: rs,
                styleId: Es,
                adds: [{
                  rule: Ys,
                  index: [...xG(ds), Xs || 0]
                }]
              }), ss.apply(ds, Gs)
            }))
          }), Gs.prototype.deleteRule = new Proxy(Ns[ds].deleteRule, {
            apply: nB(((ss, ds, Gs) => {
              const [Ys] = Gs, {
                id: Xs,
                styleId: rs
              } = fG(ds.parentStyleSheet, fs, Bs.styleMirror);
              return (Xs && -1 !== Xs || rs && -1 !== rs) && xs({
                id: Xs,
                styleId: rs,
                removes: [{
                  index: [...xG(ds), Ys]
                }]
              }), ss.apply(ds, Gs)
            }))
          })
        })), nB((() => {
          Gs.CSSStyleSheet.prototype.insertRule = Ys, Gs.CSSStyleSheet.prototype.deleteRule = Xs, rs && (Gs.CSSStyleSheet.prototype.replace = rs), Es && (Gs.CSSStyleSheet.prototype.replaceSync = Es), Object.entries(qs).forEach((ss => {
            let [ds, xs] = ss;
            xs.prototype.insertRule = Ns[ds].insertRule, xs.prototype.deleteRule = Ns[ds].deleteRule
          }))
        }))
      }(ss, {
        win: xs
      }), Ks = JG(ss, ss.doc), ws = function(ss, ds) {
        let {
          styleDeclarationCb: xs,
          mirror: fs,
          ignoreCSSAttributes: Bs,
          stylesheetManager: Gs
        } = ss, {
          win: Ys
        } = ds;
        const Xs = Ys.CSSStyleDeclaration.prototype.setProperty;
        Ys.CSSStyleDeclaration.prototype.setProperty = new Proxy(Xs, {
          apply: nB(((ss, ds, Ys) => {
            var rs;
            const [Es, qs, Ns] = Ys;
            if (Bs.has(Es)) return Xs.apply(ds, [Es, qs, Ns]);
            const {
              id: Ks,
              styleId: ws
            } = fG(null == (rs = ds.parentRule) ? void 0 : rs.parentStyleSheet, fs, Gs.styleMirror);
            return (Ks && -1 !== Ks || ws && -1 !== ws) && xs({
              id: Ks,
              styleId: ws,
              set: {
                property: Es,
                value: qs,
                priority: Ns
              },
              index: xG(ds.parentRule)
            }), ss.apply(ds, Ys)
          }))
        });
        const rs = Ys.CSSStyleDeclaration.prototype.removeProperty;
        return Ys.CSSStyleDeclaration.prototype.removeProperty = new Proxy(rs, {
          apply: nB(((ss, ds, Ys) => {
            var Xs;
            const [Es] = Ys;
            if (Bs.has(Es)) return rs.apply(ds, [Es]);
            const {
              id: qs,
              styleId: Ns
            } = fG(null == (Xs = ds.parentRule) ? void 0 : Xs.parentStyleSheet, fs, Gs.styleMirror);
            return (qs && -1 !== qs || Ns && -1 !== Ns) && xs({
              id: qs,
              styleId: Ns,
              remove: {
                property: Es
              },
              index: xG(ds.parentRule)
            }), ss.apply(ds, Ys)
          }))
        }), nB((() => {
          Ys.CSSStyleDeclaration.prototype.setProperty = Xs, Ys.CSSStyleDeclaration.prototype.removeProperty = rs
        }))
      }(ss, {
        win: xs
      }), ss.collectFonts && (Ls = function(ss) {
        let {
          fontCb: ds,
          doc: xs
        } = ss;
        const fs = xs.defaultView;
        if (!fs) return () => {};
        const Bs = [],
          Gs = new WeakMap,
          Ys = fs.FontFace;
        fs.FontFace = function(ss, ds, xs) {
          const fs = new Ys(ss, ds, xs);
          return Gs.set(fs, {
            family: ss,
            buffer: "string" !== typeof ds,
            descriptors: xs,
            fontSource: "string" === typeof ds ? ds : JSON.stringify(Array.from(new Uint8Array(ds)))
          }), fs
        };
        const Xs = dB(xs.fonts, "add", (function(ss) {
          return function(xs) {
            return setTimeout(nB((() => {
              const ss = Gs.get(xs);
              ss && (ds(ss), Gs.delete(xs))
            })), 0), ss.apply(this, [xs])
          }
        }));
        return Bs.push((() => {
          fs.FontFace = Ys
        })), Bs.push(Xs), nB((() => {
          Bs.forEach((ss => ss()))
        }))
      }(ss)));
      const Vs = function(ss) {
          const {
            doc: ds,
            mirror: xs,
            blockClass: fs,
            blockSelector: Bs,
            selectionCb: Gs
          } = ss;
          let Ys = !0;
          const Xs = nB((() => {
            const ss = ds.getSelection();
            if (!ss || Ys && (null == ss ? void 0 : ss.isCollapsed)) return;
            Ys = ss.isCollapsed || !1;
            const Xs = [],
              rs = ss.rangeCount || 0;
            for (let ds = 0; ds < rs; ds++) {
              const Gs = ss.getRangeAt(ds),
                {
                  startContainer: Ys,
                  startOffset: rs,
                  endContainer: Es,
                  endOffset: qs
                } = Gs;
              NB(Ys, fs, Bs, !0) || NB(Es, fs, Bs, !0) || Xs.push({
                start: xs.getId(Ys),
                startOffset: rs,
                end: xs.getId(Es),
                endOffset: qs
              })
            }
            Gs({
              pL: Xs
            })
          }));
          return Xs(), fB("selectionchange", Xs)
        }(ss),
        Fs = function(ss) {
          let {
            doc: ds,
            customElementCb: xs
          } = ss;
          const fs = ds.defaultView;
          return fs && fs.customElements ? dB(fs.customElements, "define", (function(ss) {
            return function(ds, fs, Bs) {
              try {
                xs({
                  define: {
                    name: ds
                  }
                })
              } catch (Gs) {
                console.warn(`Custom element callback failed for ${ds}`)
              }
              return ss.apply(this, [ds, fs, Bs])
            }
          })) : () => {}
        }(ss),
        is = [];
      for (const Os of ss.plugins) is.push(Os.observer(Os.callback, xs, Os.options));
      return nB((() => {
        MB.forEach((ss => ss.reset())), null == fs || fs.disconnect(), Bs(), Gs(), Ys(), Xs(), rs(), Es(), qs(), Ns(), Ks(), ws(), Ls(), Vs(), Fs(), is.forEach((ss => ss()))
      }))
    }

    function GG(ss) {
      return "undefined" !== typeof window[ss]
    }

    function YG(ss) {
      return Boolean("undefined" !== typeof window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
    }
    class XG {
      constructor(ss) {
        Gs(this, "iframeIdToRemoteIdMap", new WeakMap), Gs(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ss
      }
      getId(ss, ds, xs, fs) {
        const Bs = xs || this.getIdToRemoteIdMap(ss),
          Gs = fs || this.getRemoteIdToIdMap(ss);
        let Ys = Bs.get(ds);
        return Ys || (Ys = this.generateIdFn(), Bs.set(ds, Ys), Gs.set(Ys, ds)), Ys
      }
      getIds(ss, ds) {
        const xs = this.getIdToRemoteIdMap(ss),
          fs = this.getRemoteIdToIdMap(ss);
        return ds.map((ds => this.getId(ss, ds, xs, fs)))
      }
      getRemoteId(ss, ds, xs) {
        const fs = xs || this.getRemoteIdToIdMap(ss);
        if ("number" !== typeof ds) return ds;
        const Bs = fs.get(ds);
        return Bs || -1
      }
      getRemoteIds(ss, ds) {
        const xs = this.getRemoteIdToIdMap(ss);
        return ds.map((ds => this.getRemoteId(ss, ds, xs)))
      }
      reset(ss) {
        if (!ss) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ss), this.iframeRemoteIdToIdMap.delete(ss)
      }
      getIdToRemoteIdMap(ss) {
        let ds = this.iframeIdToRemoteIdMap.get(ss);
        return ds || (ds = new Map, this.iframeIdToRemoteIdMap.set(ss, ds)), ds
      }
      getRemoteIdToIdMap(ss) {
        let ds = this.iframeRemoteIdToIdMap.get(ss);
        return ds || (ds = new Map, this.iframeRemoteIdToIdMap.set(ss, ds)), ds
      }
    }
    class rG {
      constructor(ss) {
        Gs(this, "iframes", new WeakMap), Gs(this, "crossOriginIframeMap", new WeakMap), Gs(this, "crossOriginIframeMirror", new XG(Ps)), Gs(this, "crossOriginIframeStyleMirror"), Gs(this, "crossOriginIframeRootIdMap", new WeakMap), Gs(this, "mirror"), Gs(this, "mutationCb"), Gs(this, "wrappedEmit"), Gs(this, "loadListener"), Gs(this, "stylesheetManager"), Gs(this, "recordCrossOriginIframes"), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new XG(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ss) {
        this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
      }
      addLoadListener(ss) {
        this.loadListener = ss
      }
      attachIframe(ss, ds) {
        var xs, fs;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ss),
            nextId: null,
            node: ds
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (xs = ss.contentWindow) || xs.addEventListener("message", this.handleMessage.bind(this))), null == (fs = this.loadListener) || fs.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
      }
      handleMessage(ss) {
        const ds = ss;
        if ("rrweb" !== ds.data.type || ds.origin !== ds.data.origin) return;
        if (!ss.source) return;
        const xs = this.crossOriginIframeMap.get(ss.source);
        if (!xs) return;
        const fs = this.transformCrossOriginEvent(xs, ds.data.event);
        fs && this.wrappedEmit(fs, ds.data.isCheckout)
      }
      transformCrossOriginEvent(ss, ds) {
        var xs;
        switch (ds.type) {
          case TB.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(ds.data.node, ss);
            const xs = ds.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ss, xs), this.patchRootIdOnNode(ds.data.node, xs), {
              timestamp: ds.timestamp,
              type: TB.IncrementalSnapshot,
              data: {
                source: yB.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ss),
                  nextId: null,
                  node: ds.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case TB.Meta:
          case TB.Load:
          case TB.DomContentLoaded:
            return !1;
          case TB.Plugin:
            return ds;
          case TB.Custom:
            return this.replaceIds(ds.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), ds;
          case TB.IncrementalSnapshot:
            switch (ds.data.source) {
              case yB.Mutation:
                return ds.data.adds.forEach((ds => {
                  this.replaceIds(ds, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ds.node, ss);
                  const xs = this.crossOriginIframeRootIdMap.get(ss);
                  xs && this.patchRootIdOnNode(ds.node, xs)
                })), ds.data.removes.forEach((ds => {
                  this.replaceIds(ds, ss, ["parentId", "id"])
                })), ds.data.attributes.forEach((ds => {
                  this.replaceIds(ds, ss, ["id"])
                })), ds.data.texts.forEach((ds => {
                  this.replaceIds(ds, ss, ["id"])
                })), ds;
              case yB.Drag:
              case yB.TouchMove:
              case yB.MouseMove:
                return ds.data.positions.forEach((ds => {
                  this.replaceIds(ds, ss, ["id"])
                })), ds;
              case yB.ViewportResize:
                return !1;
              case yB.MediaInteraction:
              case yB.MouseInteraction:
              case yB.Scroll:
              case yB.CanvasMutation:
              case yB.Input:
                return this.replaceIds(ds.data, ss, ["id"]), ds;
              case yB.StyleSheetRule:
              case yB.StyleDeclaration:
                return this.replaceIds(ds.data, ss, ["id"]), this.replaceStyleIds(ds.data, ss, ["styleId"]), ds;
              case yB.Font:
                return ds;
              case yB.Selection:
                return ds.data.pL.forEach((ds => {
                  this.replaceIds(ds, ss, ["start", "end"])
                })), ds;
              case yB.AdoptedStyleSheet:
                return this.replaceIds(ds.data, ss, ["id"]), this.replaceStyleIds(ds.data, ss, ["styleIds"]), null == (xs = ds.data.styles) || xs.forEach((ds => {
                  this.replaceStyleIds(ds, ss, ["styleId"])
                })), ds
            }
        }
        return !1
      }
      replace(ss, ds, xs, fs) {
        for (const Bs of fs)(Array.isArray(ds[Bs]) || "number" === typeof ds[Bs]) && (Array.isArray(ds[Bs]) ? ds[Bs] = ss.getIds(xs, ds[Bs]) : ds[Bs] = ss.getId(xs, ds[Bs]));
        return ds
      }
      replaceIds(ss, ds, xs) {
        return this.replace(this.crossOriginIframeMirror, ss, ds, xs)
      }
      replaceStyleIds(ss, ds, xs) {
        return this.replace(this.crossOriginIframeStyleMirror, ss, ds, xs)
      }
      replaceIdOnNode(ss, ds) {
        this.replaceIds(ss, ds, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.replaceIdOnNode(ss, ds)
        }))
      }
      patchRootIdOnNode(ss, ds) {
        ss.type === lB.Document || ss.rootId || (ss.rootId = ds), "childNodes" in ss && ss.childNodes.forEach((ss => {
          this.patchRootIdOnNode(ss, ds)
        }))
      }
    }
    class EG {
      constructor(ss) {
        Gs(this, "shadowDoms", new WeakSet), Gs(this, "mutationCb"), Gs(this, "scrollCb"), Gs(this, "bypassOptions"), Gs(this, "mirror"), Gs(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ss, ds) {
        if (!es(ss)) return;
        if (this.shadowDoms.has(ss)) return;
        this.shadowDoms.add(ss);
        const [xs] = hB({
          ...this.bypassOptions,
          doc: ds,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ss);
        this.restoreHandlers.push((() => xs.disconnect())), this.restoreHandlers.push(sG({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ss,
          mirror: this.mirror
        })), setTimeout((() => {
          ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(xB.host(ss))), this.restoreHandlers.push(JG({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ss))
        }), 0)
      }
      observeAttachShadow(ss) {
        ss.contentWindow && ss.contentDocument && this.patchAttachShadow(ss.contentWindow.Element, ss.contentDocument)
      }
      patchAttachShadow(ss, ds) {
        const xs = this;
        this.restoreHandlers.push(dB(ss.prototype, "attachShadow", (function(ss) {
          return function(fs) {
            const Bs = ss.call(this, fs),
              Gs = xB.shadowRoot(this);
            return Gs && UB(this) && xs.addShadowRoot(Gs, ds), Bs
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ss => {
          try {
            ss()
          } catch (ds) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var qG = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", NG = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), KG = 0; KG < 64; KG++) NG[qG.charCodeAt(KG)] = KG;
    const wG = new Map;
    const LG = (ss, ds, xs) => {
      if (!ss || !iG(ss, ds) && "object" !== typeof ss) return;
      const fs = function(ss, ds) {
        let xs = wG.get(ss);
        return xs || (xs = new Map, wG.set(ss, xs)), xs.has(ds) || xs.set(ds, []), xs.get(ds)
      }(xs, ss.constructor.name);
      let Bs = fs.indexOf(ss);
      return -1 === Bs && (Bs = fs.length, fs.push(ss)), Bs
    };

    function VG(ss, ds, xs) {
      if (ss instanceof Array) return ss.map((ss => VG(ss, ds, xs)));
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
            var ds, xs = new Uint8Array(ss),
              fs = xs.length,
              Bs = "";
            for (ds = 0; ds < fs; ds += 3) Bs += qG[xs[ds] >> 2], Bs += qG[(3 & xs[ds]) << 4 | xs[ds + 1] >> 4], Bs += qG[(15 & xs[ds + 1]) << 2 | xs[ds + 2] >> 6], Bs += qG[63 & xs[ds + 2]];
            return fs % 3 === 2 ? Bs = Bs.substring(0, Bs.length - 1) + "=" : fs % 3 === 1 && (Bs = Bs.substring(0, Bs.length - 2) + "=="), Bs
          }(ss)
        }
      }
      if (ss instanceof DataView) {
        return {
          rr_type: ss.constructor.name,
          args: [VG(ss.buffer, ds, xs), ss.byteOffset, ss.byteLength]
        }
      }
      if (ss instanceof HTMLImageElement) {
        const ds = ss.constructor.name,
          {
            src: xs
          } = ss;
        return {
          rr_type: ds,
          src: xs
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
          args: [VG(ss.data, ds, xs), ss.width, ss.height]
        }
      }
      if (iG(ss, ds) || "object" === typeof ss) {
        return {
          rr_type: ss.constructor.name,
          index: LG(ss, ds, xs)
        }
      }
      return ss
    }
    const FG = (ss, ds, xs) => ss.map((ss => VG(ss, ds, xs))),
      iG = (ss, ds) => {
        const xs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" === typeof ds[ss]));
        return Boolean(xs.find((xs => ss instanceof ds[xs])))
      };

    function OG(ss, ds, xs, fs) {
      const Bs = [];
      try {
        const Gs = dB(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
          return function(Bs) {
            for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
            if (!NB(this, ds, xs, !0)) {
              const ss = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(Bs);
              if ("__context" in this || (this.__context = ss), fs && ["webgl", "webgl2"].includes(ss))
                if (Ys[0] && "object" === typeof Ys[0]) {
                  const ss = Ys[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Ys.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ss.apply(this, [Bs, ...Ys])
          }
        }));
        Bs.push(Gs)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Bs.forEach((ss => ss()))
      }
    }

    function pG(ss, ds, xs, fs, Bs, Gs) {
      const Ys = [],
        Xs = Object.getOwnPropertyNames(ss);
      for (const rs of Xs)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(rs)) try {
          if ("function" !== typeof ss[rs]) continue;
          const Xs = dB(ss, rs, (function(ss) {
            return function() {
              for (var Ys = arguments.length, Xs = new Array(Ys), Es = 0; Es < Ys; Es++) Xs[Es] = arguments[Es];
              const qs = ss.apply(this, Xs);
              if (LG(qs, Gs, this), "tagName" in this.canvas && !NB(this.canvas, fs, Bs, !0)) {
                const ss = FG(Xs, Gs, this),
                  fs = {
                    type: ds,
                    property: rs,
                    args: ss
                  };
                xs(this.canvas, fs)
              }
              return qs
            }
          }));
          Ys.push(Xs)
        } catch {
          const fs = YB(ss, rs, {
            set(ss) {
              xs(this.canvas, {
                type: ds,
                property: rs,
                args: [ss],
                setter: !0
              })
            }
          });
          Ys.push(fs)
        }
      return Ys
    }
    const uG = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      gG = "undefined" !== typeof self && self.Blob && new Blob([uG], {
        type: "text/javascript;charset=utf-8"
      });

    function eG(ss) {
      let ds;
      try {
        if (ds = gG && (self.URL || self.webkitURL).createObjectURL(gG), !ds) throw "";
        const xs = new Worker(ds, {
          name: null == ss ? void 0 : ss.name
        });
        return xs.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(ds)
        })), xs
      } catch (xs) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(uG), {
          name: null == ss ? void 0 : ss.name
        })
      } finally {
        ds && (self.URL || self.webkitURL).revokeObjectURL(ds)
      }
    }
    class RG {
      constructor(ss) {
        Gs(this, "pendingCanvasMutations", new Map), Gs(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Gs(this, "mirror"), Gs(this, "mutationCb"), Gs(this, "resetObservers"), Gs(this, "frozen", !1), Gs(this, "locked", !1), Gs(this, "processMutation", ((ss, ds) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(ds)
        }));
        const {
          sampling: ds = "all",
          win: xs,
          blockClass: fs,
          blockSelector: Bs,
          recordCanvas: Ys,
          dataURLOptions: Xs
        } = ss;
        this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Ys && "all" === ds && this.initCanvasMutationObserver(xs, fs, Bs), Ys && "number" === typeof ds && this.initCanvasFPSObserver(ds, xs, fs, Bs, {
          dataURLOptions: Xs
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
      initCanvasFPSObserver(ss, ds, xs, fs, Bs) {
        const Gs = OG(ds, xs, fs, !0),
          Ys = new Map,
          Xs = new eG;
        Xs.onmessage = ss => {
          const {
            id: ds
          } = ss.data;
          if (Ys.set(ds, !1), !("base64" in ss.data)) return;
          const {
            base64: xs,
            type: fs,
            width: Bs,
            height: Gs
          } = ss.data;
          this.mutationCb({
            id: ds,
            type: AB["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Bs, Gs]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: xs
                  }],
                  type: fs
                }]
              }, 0, 0]
            }]
          })
        };
        const rs = 1e3 / ss;
        let Es, qs = 0;
        const Ns = ss => {
          qs && ss - qs < rs || (qs = ss, (() => {
            const ss = [];
            return ds.document.querySelectorAll("canvas").forEach((ds => {
              NB(ds, xs, fs, !0) || ss.push(ds)
            })), ss
          })().forEach((async ss => {
            var ds;
            const xs = this.mirror.getId(ss);
            if (Ys.get(xs)) return;
            if (0 === ss.width || 0 === ss.height) return;
            if (Ys.set(xs, !0), ["webgl", "webgl2"].includes(ss.__context)) {
              const xs = ss.getContext(ss.__context);
              !1 === (null == (ds = null == xs ? void 0 : xs.getContextAttributes()) ? void 0 : ds.preserveDrawingBuffer) && xs.clear(xs.COLOR_BUFFER_BIT)
            }
            const fs = await createImageBitmap(ss);
            Xs.postMessage({
              id: xs,
              bitmap: fs,
              width: ss.width,
              height: ss.height,
              dataURLOptions: Bs.dataURLOptions
            }, [fs])
          }))), Es = requestAnimationFrame(Ns)
        };
        Es = requestAnimationFrame(Ns), this.resetObservers = () => {
          Gs(), cancelAnimationFrame(Es)
        }
      }
      initCanvasMutationObserver(ss, ds, xs) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const fs = OG(ss, ds, xs, !1),
          Bs = function(ss, ds, xs, fs) {
            const Bs = [],
              Gs = Object.getOwnPropertyNames(ds.CanvasRenderingContext2D.prototype);
            for (const Ys of Gs) try {
              if ("function" !== typeof ds.CanvasRenderingContext2D.prototype[Ys]) continue;
              const Gs = dB(ds.CanvasRenderingContext2D.prototype, Ys, (function(Bs) {
                return function() {
                  for (var Gs = arguments.length, Xs = new Array(Gs), rs = 0; rs < Gs; rs++) Xs[rs] = arguments[rs];
                  return NB(this.canvas, xs, fs, !0) || setTimeout((() => {
                    const xs = FG(Xs, ds, this);
                    ss(this.canvas, {
                      type: AB["2D"],
                      property: Ys,
                      args: xs
                    })
                  }), 0), Bs.apply(this, Xs)
                }
              }));
              Bs.push(Gs)
            } catch {
              const xs = YB(ds.CanvasRenderingContext2D.prototype, Ys, {
                set(ds) {
                  ss(this.canvas, {
                    type: AB["2D"],
                    property: Ys,
                    args: [ds],
                    setter: !0
                  })
                }
              });
              Bs.push(xs)
            }
            return () => {
              Bs.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, ds, xs),
          Gs = function(ss, ds, xs, fs) {
            const Bs = [];
            return "undefined" !== typeof ds.WebGLRenderingContext && Bs.push(...pG(ds.WebGLRenderingContext.prototype, AB.WebGL, ss, xs, fs, ds)), "undefined" !== typeof ds.WebGL2RenderingContext && Bs.push(...pG(ds.WebGL2RenderingContext.prototype, AB.WebGL2, ss, xs, fs, ds)), () => {
              Bs.forEach((ss => ss()))
            }
          }(this.processMutation.bind(this), ss, ds, xs);
        this.resetObservers = () => {
          fs(), Bs(), Gs()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ss = ds => {
          this.rafStamps.latestId = ds, requestAnimationFrame(ss)
        };
        requestAnimationFrame(ss)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ss, ds) => {
          const xs = this.mirror.getId(ds);
          this.flushPendingCanvasMutationFor(ds, xs)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ss, ds) {
        if (this.frozen || this.locked) return;
        const xs = this.pendingCanvasMutations.get(ss);
        if (!xs || -1 === ds) return;
        const fs = xs.map((ss => {
            const {
              type: ds,
              ...xs
            } = ss;
            return xs
          })),
          {
            type: Bs
          } = xs[0];
        this.mutationCb({
          id: ds,
          type: Bs,
          commands: fs
        }), this.pendingCanvasMutations.delete(ss)
      }
    }
    class SG {
      constructor(ss) {
        Gs(this, "trackedLinkElements", new WeakSet), Gs(this, "mutationCb"), Gs(this, "adoptedStyleSheetCb"), Gs(this, "styleMirror", new WB), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb
      }
      attachLinkElement(ss, ds) {
        "_cssText" in ds.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: ds.id,
            attributes: ds.attributes
          }]
        }), this.trackLinkElement(ss)
      }
      trackLinkElement(ss) {
        this.trackedLinkElements.has(ss) || (this.trackedLinkElements.add(ss), this.trackStylesheetInLinkElement(ss))
      }
      adoptStyleSheets(ss, ds) {
        if (0 === ss.length) return;
        const xs = {
            id: ds,
            styleIds: []
          },
          fs = [];
        for (const Bs of ss) {
          let ss;
          this.styleMirror.has(Bs) ? ss = this.styleMirror.getId(Bs) : (ss = this.styleMirror.add(Bs), fs.push({
            styleId: ss,
            rules: Array.from(Bs.rules || CSSRule, ((ss, ds) => ({
              rule: Ss(ss, Bs.href),
              index: ds
            })))
          })), xs.styleIds.push(ss)
        }
        fs.length > 0 && (xs.styles = fs), this.adoptedStyleSheetCb(xs)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ss) {}
    }
    class bG {
      constructor() {
        Gs(this, "nodeMap", new WeakMap), Gs(this, "active", !1)
      }
      inOtherBuffer(ss, ds) {
        const xs = this.nodeMap.get(ss);
        return xs && Array.from(xs).some((ss => ss !== ds))
      }
      add(ss, ds) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(ds))
      }
      destroy() {}
    }
    let WG, cG, HG, vG = !1;
    try {
      if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
        const ss = document.createElement("iframe");
        document.body.appendChild(ss), Array.from = (null == (fs = ss.contentWindow) ? void 0 : fs.Array.from) || Array.from, document.body.removeChild(ss)
      }
    } catch (VY) {
      console.debug("Unable to override Array.from", VY)
    }
    const UG = Ws();

    function TG() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: ds,
        checkoutEveryNms: xs,
        checkoutEveryNth: fs,
        blockClass: Bs = "rr-block",
        blockSelector: Gs = null,
        ignoreClass: Ys = "rr-ignore",
        ignoreSelector: Xs = null,
        maskTextClass: rs = "rr-mask",
        maskTextSelector: Es = null,
        inlineStylesheet: qs = !0,
        maskAllInputs: Ns,
        maskInputOptions: Ks,
        slimDOMOptions: ws,
        maskInputFn: Ls,
        maskTextFn: Vs,
        hooks: Fs,
        packFn: is,
        sampling: Os = {},
        dataURLOptions: ps = {},
        mousemoveWait: us,
        recordDOM: gs = !0,
        recordCanvas: es = !1,
        recordCrossOriginIframes: Rs = !1,
        recordAfter: Ss = ("DOMContentLoaded" === ss.recordAfter ? ss.recordAfter : "load"),
        userTriggeredOnInput: Ws = !1,
        collectFonts: cs = !1,
        inlineImages: Hs = !1,
        plugins: vs,
        keepIframeSrcFn: Us = () => !1,
        ignoreCSSAttributes: Ts = new Set([]),
        errorHandler: ys
      } = ss;
      PB = ys;
      const Zs = !Rs || window.parent === window;
      let Cs = !1;
      if (!Zs) try {
        window.parent.document && (Cs = !1)
      } catch (ts) {
        Cs = !0
      }
      if (Zs && !ds) throw new Error("emit function is required");
      if (!Zs && !Cs) return () => {};
      void 0 !== us && void 0 === Os.mousemove && (Os.mousemove = us), UG.reset();
      const As = !0 === Ns ? {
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
        } : void 0 !== Ks ? Ks : {
          password: !0
        },
        zs = Xj(ws);
      let as;
      FB();
      let ls = 0;
      const os = ss => {
        for (const ds of vs || []) ds.eventProcessor && (ss = ds.eventProcessor(ss));
        return is && !Cs && (ss = is(ss)), ss
      };
      WG = (ss, Bs) => {
        var Gs;
        const Ys = ss;
        if (Ys.timestamp = jB(), !(null == (Gs = MB[0]) ? void 0 : Gs.isFrozen()) || Ys.type === TB.FullSnapshot || Ys.type === TB.IncrementalSnapshot && Ys.data.source === yB.Mutation || MB.forEach((ss => ss.unfreeze())), Zs) null == ds || ds(os(Ys), Bs);
        else if (Cs) {
          const ss = {
            type: "rrweb",
            event: os(Ys),
            origin: window.location.origin,
            isCheckout: Bs
          };
          window.parent.postMessage(ss, "*")
        }
        if (Ys.type === TB.FullSnapshot) as = Ys, ls = 0;
        else if (Ys.type === TB.IncrementalSnapshot) {
          if (Ys.data.source === yB.Mutation && Ys.data.isAttachIframe) return;
          ls++;
          const ss = fs && ls >= fs,
            ds = xs && Ys.timestamp - as.timestamp > xs;
          (ss || ds) && cG(!0)
        }
      };
      const ms = ss => {
          WG({
            type: TB.IncrementalSnapshot,
            data: {
              source: yB.Mutation,
              ...ss
            }
          })
        },
        Is = ss => WG({
          type: TB.IncrementalSnapshot,
          data: {
            source: yB.Scroll,
            ...ss
          }
        }),
        Qs = ss => WG({
          type: TB.IncrementalSnapshot,
          data: {
            source: yB.CanvasMutation,
            ...ss
          }
        }),
        ks = new SG({
          mutationCb: ms,
          adoptedStyleSheetCb: ss => WG({
            type: TB.IncrementalSnapshot,
            data: {
              source: yB.AdoptedStyleSheet,
              ...ss
            }
          })
        }),
        Ps = new rG({
          mirror: UG,
          mutationCb: ms,
          stylesheetManager: ks,
          recordCrossOriginIframes: Rs,
          wrappedEmit: WG
        });
      for (const bs of vs || []) bs.getMirror && bs.getMirror({
        nodeMirror: UG,
        crossOriginIframeMirror: Ps.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ps.crossOriginIframeStyleMirror
      });
      const ns = new bG;
      HG = new RG({
        recordCanvas: es,
        mutationCb: Qs,
        win: window,
        blockClass: Bs,
        blockSelector: Gs,
        mirror: UG,
        sampling: Os.canvas,
        dataURLOptions: ps
      });
      const Ms = new EG({
        mutationCb: ms,
        scrollCb: Is,
        bypassOptions: {
          blockClass: Bs,
          blockSelector: Gs,
          maskTextClass: rs,
          maskTextSelector: Es,
          inlineStylesheet: qs,
          maskInputOptions: As,
          dataURLOptions: ps,
          maskTextFn: Vs,
          maskInputFn: Ls,
          recordCanvas: es,
          inlineImages: Hs,
          sampling: Os,
          slimDOMOptions: zs,
          iframeManager: Ps,
          stylesheetManager: ks,
          canvasManager: HG,
          keepIframeSrcFn: Us,
          processedNodeManager: ns
        },
        mirror: UG
      });
      cG = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!gs) return;
        WG({
          type: TB.Meta,
          data: {
            href: window.location.href,
            width: EB(),
            height: rB()
          }
        }, ss), ks.reset(), Ms.init(), MB.forEach((ss => ss.lock()));
        const ds = function(ss, ds) {
          const {
            mirror: xs = new bs,
            blockClass: fs = "rr-block",
            blockSelector: Bs = null,
            maskTextClass: Gs = "rr-mask",
            maskTextSelector: Ys = null,
            inlineStylesheet: Xs = !0,
            inlineImages: rs = !1,
            recordCanvas: Es = !1,
            maskAllInputs: qs = !1,
            maskTextFn: Ns,
            maskInputFn: Ks,
            slimDOM: ws = !1,
            dataURLOptions: Ls,
            preserveWhiteSpace: Vs,
            onSerialize: Fs,
            onIframeLoad: is,
            iframeLoadTimeout: Os,
            onStylesheetLoad: ps,
            stylesheetLoadTimeout: us,
            keepIframeSrcFn: gs = () => !1
          } = ds;
          return rj(ss, {
            doc: ss,
            mirror: xs,
            blockClass: fs,
            blockSelector: Bs,
            maskTextClass: Gs,
            maskTextSelector: Ys,
            skipChild: !1,
            inlineStylesheet: Xs,
            maskInputOptions: !0 === qs ? {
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
            } : !1 === qs ? {
              password: !0
            } : qs,
            maskTextFn: Ns,
            maskInputFn: Ks,
            slimDOMOptions: Xj(ws),
            dataURLOptions: Ls,
            inlineImages: rs,
            recordCanvas: Es,
            preserveWhiteSpace: Vs,
            onSerialize: Fs,
            onIframeLoad: is,
            iframeLoadTimeout: Os,
            onStylesheetLoad: ps,
            stylesheetLoadTimeout: us,
            keepIframeSrcFn: gs,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: UG,
          blockClass: Bs,
          blockSelector: Gs,
          maskTextClass: rs,
          maskTextSelector: Es,
          inlineStylesheet: qs,
          maskAllInputs: As,
          maskTextFn: Vs,
          maskInputFn: Ls,
          slimDOM: zs,
          dataURLOptions: ps,
          recordCanvas: es,
          inlineImages: Hs,
          onSerialize: ss => {
            pB(ss, UG) && Ps.addIframe(ss), uB(ss, UG) && ks.trackLinkElement(ss), eB(ss) && Ms.addShadowRoot(xB.shadowRoot(ss), document)
          },
          onIframeLoad: (ss, ds) => {
            Ps.attachIframe(ss, ds), Ms.observeAttachShadow(ss)
          },
          onStylesheetLoad: (ss, ds) => {
            ks.attachLinkElement(ss, ds)
          },
          keepIframeSrcFn: Us
        });
        if (!ds) return console.warn("Failed to snapshot the document");
        WG({
          type: TB.FullSnapshot,
          data: {
            node: ds,
            initialOffset: XB(window)
          }
        }, ss), MB.forEach((ss => ss.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ks.adoptStyleSheets(document.adoptedStyleSheets, UG.getId(document))
      };
      try {
        const ss = [],
          ds = ss => {
            var ds;
            return nB(BG)({
              mutationCb: ms,
              mousemoveCb: (ss, ds) => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: ds,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.MouseInteraction,
                  ...ss
                }
              }),
              scrollCb: Is,
              viewportResizeCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.ViewportResize,
                  ...ss
                }
              }),
              inputCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.Input,
                  ...ss
                }
              }),
              mediaInteractionCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.MediaInteraction,
                  ...ss
                }
              }),
              styleSheetRuleCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.StyleSheetRule,
                  ...ss
                }
              }),
              styleDeclarationCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.StyleDeclaration,
                  ...ss
                }
              }),
              canvasMutationCb: Qs,
              fontCb: ss => WG({
                type: TB.IncrementalSnapshot,
                data: {
                  source: yB.Font,
                  ...ss
                }
              }),
              selectionCb: ss => {
                WG({
                  type: TB.IncrementalSnapshot,
                  data: {
                    source: yB.Selection,
                    ...ss
                  }
                })
              },
              customElementCb: ss => {
                WG({
                  type: TB.IncrementalSnapshot,
                  data: {
                    source: yB.CustomElement,
                    ...ss
                  }
                })
              },
              blockClass: Bs,
              ignoreClass: Ys,
              ignoreSelector: Xs,
              maskTextClass: rs,
              maskTextSelector: Es,
              maskInputOptions: As,
              inlineStylesheet: qs,
              sampling: Os,
              recordDOM: gs,
              recordCanvas: es,
              inlineImages: Hs,
              userTriggeredOnInput: Ws,
              collectFonts: cs,
              doc: ss,
              maskInputFn: Ls,
              maskTextFn: Vs,
              keepIframeSrcFn: Us,
              blockSelector: Gs,
              slimDOMOptions: zs,
              dataURLOptions: ps,
              mirror: UG,
              iframeManager: Ps,
              stylesheetManager: ks,
              shadowDomManager: Ms,
              processedNodeManager: ns,
              canvasManager: HG,
              ignoreCSSAttributes: Ts,
              plugins: (null == (ds = null == vs ? void 0 : vs.filter((ss => ss.observer))) ? void 0 : ds.map((ss => ({
                observer: ss.observer,
                options: ss.options,
                callback: ds => WG({
                  type: TB.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: ds
                  }
                })
              })))) || []
            }, Fs)
          };
        Ps.addLoadListener((xs => {
          try {
            ss.push(ds(xs.contentDocument))
          } catch (fs) {
            console.warn(fs)
          }
        }));
        const xs = () => {
          cG(), ss.push(ds(document)), vG = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? xs() : (ss.push(fB("DOMContentLoaded", (() => {
          WG({
            type: TB.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Ss && xs()
        }))), ss.push(fB("load", (() => {
          WG({
            type: TB.Load,
            data: {}
          }), "load" === Ss && xs()
        }), window))), () => {
          ss.forEach((ss => {
            try {
              ss()
            } catch (ds) {
              String(ds).toLowerCase().includes("cross-origin") || console.warn(ds)
            }
          })), ns.destroy(), vG = !1, PB = void 0
        }
      } catch (hs) {
        console.warn(hs)
      }
    }

    function yG() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in ds.documentElement.style && !0 !== ss.__forceSmoothScrollPolyfill__) return;
      const xs = ss.HTMLElement || ss.Element,
        fs = {
          scroll: ss.scroll || ss.scrollTo,
          scrollBy: ss.scrollBy,
          elementScroll: xs.prototype.scroll || Xs,
          scrollIntoView: xs.prototype.scrollIntoView
        },
        Bs = ss.performance && ss.performance.now ? ss.performance.now.bind(ss.performance) : Date.now;
      const Gs = (Ys = ss.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Ys) ? 1 : 0);
      var Ys;

      function Xs(ss, ds) {
        this.scrollLeft = ss, this.scrollTop = ds
      }

      function rs(ss) {
        if (null === ss || "object" !== typeof ss || void 0 === ss.behavior || "auto" === ss.behavior || "instant" === ss.behavior) return !0;
        if ("object" === typeof ss && "smooth" === ss.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ss.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Es(ss, ds) {
        return "Y" === ds ? ss.clientHeight + Gs < ss.scrollHeight : "X" === ds ? ss.clientWidth + Gs < ss.scrollWidth : void 0
      }

      function qs(ds, xs) {
        const fs = ss.getComputedStyle(ds, null)["overflow" + xs];
        return "auto" === fs || "scroll" === fs
      }

      function Ns(ss) {
        const ds = Es(ss, "Y") && qs(ss, "Y"),
          xs = Es(ss, "X") && qs(ss, "X");
        return ds || xs
      }

      function Ks(ds) {
        let xs, fs, Gs, Ys = (Bs() - ds.startTime) / 468;
        var Xs;
        Ys = Ys > 1 ? 1 : Ys, Xs = Ys, xs = .5 * (1 - Math.cos(Math.PI * Xs)), fs = ds.startX + (ds.x - ds.startX) * xs, Gs = ds.startY + (ds.y - ds.startY) * xs, ds.method.call(ds.scrollable, fs, Gs), fs === ds.x && Gs === ds.y || ss.requestAnimationFrame(Ks.bind(ss, ds))
      }

      function ws(xs, Gs, Ys) {
        let rs, Es, qs, Ns;
        const ws = Bs();
        xs === ds.body ? (rs = ss, Es = ss.scrollX || ss.pageXOffset, qs = ss.scrollY || ss.pageYOffset, Ns = fs.scroll) : (rs = xs, Es = xs.scrollLeft, qs = xs.scrollTop, Ns = Xs), Ks({
          scrollable: rs,
          method: Ns,
          startTime: ws,
          startX: Es,
          startY: qs,
          x: Gs,
          y: Ys
        })
      }
      ss.scroll = ss.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== rs(arguments[0]) ? ws.call(ss, ds.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ss.scrollY || ss.pageYOffset) : fs.scroll.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ss.scrollX || ss.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ss.scrollY || ss.pageYOffset))
      }, ss.scrollBy = function() {
        void 0 !== arguments[0] && (rs(arguments[0]) ? fs.scrollBy.call(ss, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : ws.call(ss, ds.body, ~~arguments[0].left + (ss.scrollX || ss.pageXOffset), ~~arguments[0].top + (ss.scrollY || ss.pageYOffset)))
      }, xs.prototype.scroll = xs.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === rs(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void fs.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ss = arguments[0].left,
          ds = arguments[0].top;
        ws.call(this, this, "undefined" === typeof ss ? this.scrollLeft : ~~ss, "undefined" === typeof ds ? this.scrollTop : ~~ds)
      }, xs.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== rs(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : fs.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, xs.prototype.scrollIntoView = function() {
        if (!0 === rs(arguments[0])) return void fs.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const xs = function(ss) {
            for (; ss !== ds.body && !1 === Ns(ss);) ss = ss.parentNode || ss.host;
            return ss
          }(this),
          Bs = xs.getBoundingClientRect(),
          Gs = this.getBoundingClientRect();
        xs !== ds.body ? (ws.call(this, xs, xs.scrollLeft + Gs.left - Bs.left, xs.scrollTop + Gs.top - Bs.top), "fixed" !== ss.getComputedStyle(xs).position && ss.scrollBy({
          left: Bs.left,
          top: Bs.top,
          behavior: "smooth"
        })) : ss.scrollBy({
          left: Gs.left,
          top: Gs.top,
          behavior: "smooth"
        })
      }
    }
    TG.addCustomEvent = (ss, ds) => {
      if (!vG) throw new Error("please add custom event after start recording");
      WG({
        type: TB.Custom,
        data: {
          tag: ss,
          payload: ds
        }
      })
    }, TG.freezePage = () => {
      MB.forEach((ss => ss.freeze()))
    }, TG.takeFullSnapshot = ss => {
      if (!vG) throw new Error("please take full snapshot after start recording");
      cG(ss)
    }, TG.mirror = UG;
    class ZG {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ds = arguments.length > 1 ? arguments[1] : void 0;
        Gs(this, "timeOffset", 0), Gs(this, "speed"), Gs(this, "actions"), Gs(this, "raf", null), Gs(this, "lastTimestamp"), this.actions = ss, this.speed = ds.speed
      }
      addAction(ss) {
        const ds = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ss.delay) this.actions.push(ss);
        else {
          const ds = this.findActionIndex(ss);
          this.actions.splice(ds, 0, ss)
        }
        ds && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let ds = 0,
          xs = this.actions.length - 1;
        for (; ds <= xs;) {
          const fs = Math.floor((ds + xs) / 2);
          if (this.actions[fs].delay < ss.delay) ds = fs + 1;
          else {
            if (!(this.actions[fs].delay > ss.delay)) return fs + 1;
            xs = fs - 1
          }
        }
        return ds
      }
    }

    function CG(ss, ds) {
      if (ss.type === TB.IncrementalSnapshot && ss.data.source === yB.MouseMove && ss.data.positions && ss.data.positions.length) {
        const xs = ss.data.positions[0].timeOffset,
          fs = ss.timestamp + xs;
        return ss.delay = fs - ds, fs - ds
      }
      return ss.delay = ss.timestamp - ds, ss.delay
    }

    function AG(ss, ds) {
      var xs = "function" == typeof Symbol && ss[Symbol.iterator];
      if (!xs) return ss;
      var fs, Bs, Gs = xs.call(ss),
        Ys = [];
      try {
        for (;
          (void 0 === ds || ds-- > 0) && !(fs = Gs.next()).done;) Ys.push(fs.value)
      } catch (Xs) {
        Bs = {
          error: Xs
        }
      } finally {
        try {
          fs && !fs.done && (xs = Gs.return) && xs.call(Gs)
        } finally {
          if (Bs) throw Bs.error
        }
      }
      return Ys
    }
    var zG, aG;
    (aG = zG || (zG = {}))[aG.NotStarted = 0] = "NotStarted", aG[aG.Running = 1] = "Running", aG[aG.Stopped = 2] = "Stopped";
    var lG = {
      type: "xstate.init"
    };

    function oG(ss) {
      return void 0 === ss ? [] : [].concat(ss)
    }

    function mG(ss) {
      return {
        type: "xstate.assign",
        assignment: ss
      }
    }

    function IG(ss, ds) {
      return "string" == typeof(ss = "string" == typeof ss && ds && ds[ss] ? ds[ss] : ss) ? {
        type: ss
      } : "function" == typeof ss ? {
        type: ss.name,
        exec: ss
      } : ss
    }

    function QG(ss) {
      return function(ds) {
        return ss === ds
      }
    }

    function kG(ss) {
      return "string" == typeof ss ? {
        type: ss
      } : ss
    }

    function PG(ss, ds) {
      return {
        value: ss,
        context: ds,
        actions: [],
        changed: !1,
        matches: QG(ss)
      }
    }

    function nG(ss, ds, xs) {
      var fs = ds,
        Bs = !1;
      return [ss.filter((function(ss) {
        if ("xstate.assign" === ss.type) {
          Bs = !0;
          var ds = Object.assign({}, fs);
          return "function" == typeof ss.assignment ? ds = ss.assignment(fs, xs) : Object.keys(ss.assignment).forEach((function(Bs) {
            ds[Bs] = "function" == typeof ss.assignment[Bs] ? ss.assignment[Bs](fs, xs) : ss.assignment[Bs]
          })), fs = ds, !1
        }
        return !0
      })), fs, Bs]
    }

    function MG(ss, ds) {
      void 0 === ds && (ds = {});
      var xs = AG(nG(oG(ss.states[ss.initial].entry).map((function(ss) {
          return IG(ss, ds.actions)
        })), ss.context, lG), 2),
        fs = xs[0],
        Bs = xs[1],
        Gs = {
          config: ss,
          _options: ds,
          initialState: {
            value: ss.initial,
            actions: fs,
            context: Bs,
            matches: QG(ss.initial)
          },
          transition: function(ds, xs) {
            var fs, Bs, Ys = "string" == typeof ds ? {
                value: ds,
                context: ss.context
              } : ds,
              Xs = Ys.value,
              rs = Ys.context,
              Es = kG(xs),
              qs = ss.states[Xs];
            if (qs.on) {
              var Ns = oG(qs.on[Es.type]);
              try {
                for (var Ks = function(ss) {
                    var ds = "function" == typeof Symbol && Symbol.iterator,
                      xs = ds && ss[ds],
                      fs = 0;
                    if (xs) return xs.call(ss);
                    if (ss && "number" == typeof ss.length) return {
                      next: function() {
                        return ss && fs >= ss.length && (ss = void 0), {
                          value: ss && ss[fs++],
                          done: !ss
                        }
                      }
                    };
                    throw new TypeError(ds ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Ns), ws = Ks.next(); !ws.done; ws = Ks.next()) {
                  var Ls = ws.value;
                  if (void 0 === Ls) return PG(Xs, rs);
                  var Vs = "string" == typeof Ls ? {
                      target: Ls
                    } : Ls,
                    Fs = Vs.target,
                    is = Vs.actions,
                    Os = void 0 === is ? [] : is,
                    ps = Vs.cond,
                    us = void 0 === ps ? function() {
                      return !0
                    } : ps,
                    gs = void 0 === Fs,
                    es = null != Fs ? Fs : Xs,
                    Rs = ss.states[es];
                  if (us(rs, Es)) {
                    var Ss = AG(nG((gs ? oG(Os) : [].concat(qs.exit, Os, Rs.entry).filter((function(ss) {
                        return ss
                      }))).map((function(ss) {
                        return IG(ss, Gs._options.actions)
                      })), rs, Es), 3),
                      bs = Ss[0],
                      Ws = Ss[1],
                      cs = Ss[2],
                      Hs = null != Fs ? Fs : Xs;
                    return {
                      value: Hs,
                      context: Ws,
                      actions: bs,
                      changed: Fs !== Xs || bs.length > 0 || cs,
                      matches: QG(Hs)
                    }
                  }
                }
              } catch (aG) {
                fs = {
                  error: aG
                }
              } finally {
                try {
                  ws && !ws.done && (Bs = Ks.return) && Bs.call(Ks)
                } finally {
                  if (fs) throw fs.error
                }
              }
            }
            return PG(Xs, rs)
          }
        };
      return Gs
    }
    var tG = function(ss, ds) {
      return ss.actions.forEach((function(xs) {
        var fs = xs.exec;
        return fs && fs(ss.context, ds)
      }))
    };

    function hG(ss) {
      var ds = ss.initialState,
        xs = zG.NotStarted,
        fs = new Set,
        Bs = {
          _machine: ss,
          send: function(Bs) {
            xs === zG.Running && (ds = ss.transition(ds, Bs), tG(ds, kG(Bs)), fs.forEach((function(ss) {
              return ss(ds)
            })))
          },
          subscribe: function(ss) {
            return fs.add(ss), ss(ds), {
              unsubscribe: function() {
                return fs.delete(ss)
              }
            }
          },
          start: function(fs) {
            if (fs) {
              var Gs = "object" == typeof fs ? fs : {
                context: ss.config.context,
                value: fs
              };
              ds = {
                value: Gs.value,
                actions: [],
                context: Gs.context,
                matches: QG(Gs.value)
              }
            }
            return xs = zG.Running, tG(ds, lG), Bs
          },
          stop: function() {
            return xs = zG.Stopped, fs.clear(), Bs
          },
          get state() {
            return ds
          },
          get status() {
            return xs
          }
        };
      return Bs
    }

    function DG(ss, ds) {
      let {
        getCastFn: xs,
        applyEventsSynchronously: fs,
        emitter: Bs
      } = ds;
      return hG(MG({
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
          castEvent: mG({
            lastPlayedEvent: (ss, ds) => "CAST_EVENT" === ds.type ? ds.payload.event : ss.lastPlayedEvent
          }),
          recordTimeOffset: mG(((ss, ds) => {
            let xs = ss.timeOffset;
            return "payload" in ds && "timeOffset" in ds.payload && (xs = ds.payload.timeOffset), {
              ...ss,
              timeOffset: xs,
              baselineTime: ss.events[0].timestamp + xs
            }
          })),
          play(ss) {
            var ds;
            const {
              timer: Gs,
              events: Ys,
              baselineTime: Xs,
              lastPlayedEvent: rs
            } = ss;
            Gs.clear();
            for (const xs of Ys) CG(xs, Xs);
            const Es = function(ss, ds) {
              for (let xs = ss.length - 1; xs >= 0; xs--) {
                const fs = ss[xs];
                if (fs.type === TB.Meta && fs.timestamp <= ds) return ss.slice(xs)
              }
              return ss
            }(Ys, Xs);
            let qs = null == rs ? void 0 : rs.timestamp;
            (null == rs ? void 0 : rs.type) === TB.IncrementalSnapshot && rs.data.source === yB.MouseMove && (qs = rs.timestamp + (null == (ds = rs.data.positions[0]) ? void 0 : ds.timeOffset)), Xs < (qs || 0) && Bs.emit(aB.PlayBack);
            const Ns = new Array;
            for (const fs of Es)
              if (!(qs && qs < Xs && (fs.timestamp <= qs || fs === rs)))
                if (fs.timestamp < Xs) Ns.push(fs);
                else {
                  const ss = xs(fs, !1);
                  Gs.addAction({
                    doAction: () => {
                      ss()
                    },
                    delay: fs.delay
                  })
                } fs(Ns), Bs.emit(aB.Flush), Gs.start()
          },
          pause(ss) {
            ss.timer.clear()
          },
          resetLastPlayedEvent: mG((ss => ({
            ...ss,
            lastPlayedEvent: null
          }))),
          startLive: mG({
            baselineTime: (ss, ds) => (ss.timer.start(), "TO_LIVE" === ds.type && ds.payload.baselineTime ? ds.payload.baselineTime : Date.now())
          }),
          addEvent: mG(((ss, ds) => {
            const {
              baselineTime: fs,
              timer: Bs,
              events: Gs
            } = ss;
            if ("ADD_EVENT" === ds.type) {
              const {
                event: ss
              } = ds.payload;
              CG(ss, fs);
              let Ys = Gs.length - 1;
              if (!Gs[Ys] || Gs[Ys].timestamp <= ss.timestamp) Gs.push(ss);
              else {
                let ds = -1,
                  xs = 0;
                for (; xs <= Ys;) {
                  const ds = Math.floor((xs + Ys) / 2);
                  Gs[ds].timestamp <= ss.timestamp ? xs = ds + 1 : Ys = ds - 1
                } - 1 === ds && (ds = xs), Gs.splice(ds, 0, ss)
              }
              const Xs = ss.timestamp < fs,
                rs = xs(ss, Xs);
              Xs ? rs() : Bs.isActive() && Bs.addAction({
                doAction: () => {
                  rs()
                },
                delay: ss.delay
              })
            }
            return {
              ...ss,
              events: Gs
            }
          }))
        }
      }))
    }
    const sY = new Map;

    function jY(ss, ds) {
      let xs = sY.get(ss);
      return xs || (xs = new Map, sY.set(ss, xs)), xs.has(ds) || xs.set(ds, []), xs.get(ds)
    }

    function dY(ss, ds, xs) {
      return async fs => {
        if (fs && "object" === typeof fs && "rr_type" in fs) {
          if (xs && (xs.isUnchanged = !1), "ImageBitmap" === fs.rr_type && "args" in fs) {
            const Bs = await dY(ss, ds, xs)(fs.args);
            return await createImageBitmap.apply(null, Bs)
          }
          if ("index" in fs) {
            if (xs || null === ds) return fs;
            const {
              rr_type: ss,
              index: Bs
            } = fs;
            return jY(ds, ss)[Bs]
          }
          if ("args" in fs) {
            const {
              rr_type: Bs,
              args: Gs
            } = fs;
            return new(0, window[Bs])(...await Promise.all(Gs.map(dY(ss, ds, xs))))
          }
          if ("base64" in fs) return function(ss) {
            var ds, xs, fs, Bs, Gs, Ys = .75 * ss.length,
              Xs = ss.length,
              rs = 0;
            "=" === ss[ss.length - 1] && (Ys--, "=" === ss[ss.length - 2] && Ys--);
            var Es = new ArrayBuffer(Ys),
              qs = new Uint8Array(Es);
            for (ds = 0; ds < Xs; ds += 4) xs = NG[ss.charCodeAt(ds)], fs = NG[ss.charCodeAt(ds + 1)], Bs = NG[ss.charCodeAt(ds + 2)], Gs = NG[ss.charCodeAt(ds + 3)], qs[rs++] = xs << 2 | fs >> 4, qs[rs++] = (15 & fs) << 4 | Bs >> 2, qs[rs++] = (3 & Bs) << 6 | 63 & Gs;
            return Es
          }(fs.base64);
          if ("src" in fs) {
            const ds = ss.get(fs.src);
            if (ds) return ds;
            {
              const ds = new Image;
              return ds.src = fs.src, ss.set(fs.src, ds), ds
            }
          }
          if ("data" in fs && "Blob" === fs.rr_type) {
            const Bs = await Promise.all(fs.data.map(dY(ss, ds, xs)));
            return new Blob(Bs, {
              type: fs.type
            })
          }
        } else if (Array.isArray(fs)) {
          return await Promise.all(fs.map(dY(ss, ds, xs)))
        }
        return fs
      }
    }
    const xY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function fY(ss) {
      let {
        mutation: ds,
        target: xs,
        type: fs,
        imageMap: Bs,
        errorHandler: Gs
      } = ss;
      try {
        const ss = function(ss, ds) {
          try {
            return ds === AB.WebGL ? ss.getContext("webgl") || ss.getContext("experimental-webgl") : ss.getContext("webgl2")
          } catch (xs) {
            return null
          }
        }(xs, fs);
        if (!ss) return;
        if (ds.setter) return void(ss[ds.property] = ds.args[0]);
        const Gs = ss[ds.property],
          Ys = await Promise.all(ds.args.map(dY(Bs, ss)));
        ! function(ss, ds) {
          if (!(null == ds ? void 0 : ds.constructor)) return;
          const {
            name: xs
          } = ds.constructor;
          if (!xY.includes(xs)) return;
          const fs = jY(ss, xs);
          fs.includes(ds) || fs.push(ds)
        }(ss, Gs.apply(ss, Ys))
      } catch (Ys) {
        Gs(ds, Ys)
      }
    }
    async function JY(ss) {
      let {
        event: ds,
        mutation: xs,
        target: fs,
        imageMap: Bs,
        canvasEventMap: Gs,
        errorHandler: Ys
      } = ss;
      try {
        const ss = Gs.get(ds) || xs,
          Xs = "commands" in ss ? ss.commands : [ss];
        if ([AB.WebGL, AB.WebGL2].includes(xs.type)) {
          for (let ss = 0; ss < Xs.length; ss++) {
            const ds = Xs[ss];
            await fY({
              mutation: ds,
              type: xs.type,
              target: fs,
              imageMap: Bs,
              errorHandler: Ys
            })
          }
          return
        }
        await async function(ss) {
          let {
            event: ds,
            mutations: xs,
            target: fs,
            imageMap: Bs,
            errorHandler: Gs
          } = ss;
          const Ys = fs.getContext("2d");
          if (!Ys) return void Gs(xs[0], new Error("Canvas context is null"));
          const Xs = xs.map((async ss => Promise.all(ss.args.map(dY(Bs, Ys)))));
          (await Promise.all(Xs)).forEach(((ss, fs) => {
            const Xs = xs[fs];
            try {
              if (Xs.setter) return void(Ys[Xs.property] = Xs.args[0]);
              const xs = Ys[Xs.property];
              "drawImage" === Xs.property && "string" === typeof Xs.args[0] ? (Bs.get(ds), xs.apply(Ys, Xs.args)) : xs.apply(Ys, ss)
            } catch (rs) {
              Gs(Xs, rs)
            }
          }))
        }({
          event: ds,
          mutations: Xs,
          target: fs,
          imageMap: Bs,
          errorHandler: Ys
        })
      } catch (Xs) {
        Ys(xs, Xs)
      }
    }
    class BY {
      constructor(ss) {
        Gs(this, "mediaMap", new Map), Gs(this, "warn"), Gs(this, "service"), Gs(this, "speedService"), Gs(this, "emitter"), Gs(this, "getCurrentTime"), Gs(this, "metadataCallbackMap", new Map), this.warn = ss.warn, this.service = ss.service, this.speedService = ss.speedService, this.emitter = ss.emitter, this.getCurrentTime = ss.getCurrentTime, this.emitter.on(aB.Start, this.start.bind(this)), this.emitter.on(aB.SkipStart, this.start.bind(this)), this.emitter.on(aB.Pause, this.pause.bind(this)), this.emitter.on(aB.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((ds, xs) => {
          this.syncTargetWithState(xs), ss.pause && xs.pause()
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
          time: ds,
          target: xs,
          mediaState: fs
        } = ss;
        if (fs.isPlaying) {
          const ss = (ds - fs.lastInteractionTimeOffset) / 1e3 * fs.playbackRate,
            Bs = "duration" in xs && xs.duration;
          if (Number.isNaN(Bs)) return void this.waitForMetadata(xs);
          let Gs = fs.currentTimeAtLastInteraction + ss;
          xs.loop && !1 !== Bs && (Gs %= Bs), xs.currentTime = Gs
        } else xs.pause(), xs.currentTime = fs.currentTimeAtLastInteraction
      }
      waitForMetadata(ss) {
        if (this.metadataCallbackMap.has(ss)) return;
        if (!("addEventListener" in ss)) return;
        const ds = () => {
          this.metadataCallbackMap.delete(ss);
          const ds = this.mediaMap.get(ss);
          ds && this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: ds
          })
        };
        this.metadataCallbackMap.set(ss, ds), ss.addEventListener("loadedmetadata", ds, {
          once: !0
        })
      }
      getMediaStateFromMutation(ss) {
        let {
          target: ds,
          timeOffset: xs,
          mutation: fs
        } = ss;
        const Bs = this.mediaMap.get(ds),
          {
            type: Gs,
            playbackRate: Ys,
            currentTime: Xs,
            muted: rs,
            volume: Es,
            loop: qs
          } = fs;
        return {
          isPlaying: Gs === zB.Play || Gs !== zB.Pause && ((null == Bs ? void 0 : Bs.isPlaying) || null !== ds.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Xs ?? (null == Bs ? void 0 : Bs.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: xs,
          playbackRate: Ys ?? (null == Bs ? void 0 : Bs.playbackRate) ?? 1,
          volume: Es ?? (null == Bs ? void 0 : Bs.volume) ?? 1,
          muted: rs ?? (null == Bs ? void 0 : Bs.muted) ?? null === ds.getAttribute("muted"),
          loop: qs ?? (null == Bs ? void 0 : Bs.loop) ?? null === ds.getAttribute("loop")
        }
      }
      syncTargetWithState(ss) {
        const ds = this.mediaMap.get(ss);
        if (!ds) return;
        const {
          muted: xs,
          loop: fs,
          volume: Bs,
          isPlaying: Gs
        } = ds, Ys = this.service.state.matches("paused"), Xs = ds.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ss,
            mediaState: ds
          }), ss.volume !== Bs && (ss.volume = Bs), ss.muted = xs, ss.loop = fs, ss.playbackRate !== Xs && (ss.playbackRate = Xs), Gs && !Ys ? ss.play() : ss.pause()
        } catch (rs) {
          this.warn(`Failed to replay media interactions: ${rs.message||rs}`)
        }
      }
      addMediaElements(ss, ds, xs) {
        if (!["AUDIO", "VIDEO"].includes(ss.nodeName)) return;
        const fs = ss,
          Bs = xs.getMeta(fs);
        if (!Bs || !("attributes" in Bs)) return;
        const Gs = this.service.state.matches("paused"),
          Ys = Bs.attributes;
        let Xs = !1;
        Xs = Ys.rr_mediaState ? "played" === Ys.rr_mediaState : null !== fs.getAttribute("autoplay"), Xs && Gs && fs.pause();
        let rs = 1;
        "number" === typeof Ys.rr_mediaPlaybackRate && (rs = Ys.rr_mediaPlaybackRate);
        let Es = !1;
        Es = "boolean" === typeof Ys.rr_mediaMuted ? Ys.rr_mediaMuted : null !== fs.getAttribute("muted");
        let qs = !1;
        qs = "boolean" === typeof Ys.rr_mediaLoop ? Ys.rr_mediaLoop : null !== fs.getAttribute("loop");
        let Ns = 1;
        "number" === typeof Ys.rr_mediaVolume && (Ns = Ys.rr_mediaVolume);
        let Ks = 0;
        "number" === typeof Ys.rr_mediaCurrentTime && (Ks = Ys.rr_mediaCurrentTime), this.mediaMap.set(fs, {
          isPlaying: Xs,
          currentTimeAtLastInteraction: Ks,
          lastInteractionTimeOffset: ds,
          playbackRate: rs,
          volume: Ns,
          muted: Es,
          loop: qs
        }), this.syncTargetWithState(fs)
      }
      mediaMutation(ss) {
        let {
          target: ds,
          timeOffset: xs,
          mutation: fs
        } = ss;
        this.mediaMap.set(ds, this.getMediaStateFromMutation({
          target: ds,
          timeOffset: xs,
          mutation: fs
        })), this.syncTargetWithState(ds)
      }
      isSupportedMediaElement(ss) {
        return ["AUDIO", "VIDEO"].includes(ss.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function GY(ss, ds) {
      if ("DIALOG" !== ss.nodeName || ss instanceof BJ) return;
      const xs = ss,
        fs = xs.open,
        Bs = fs && xs.matches("dialog:modal"),
        Gs = xs.getAttribute("rr_open_mode"),
        Ys = "string" === typeof(null == ds ? void 0 : ds.attributes.open) || "string" === typeof xs.getAttribute("open"),
        Xs = "modal" === Gs;
      fs && !(Bs && "non-modal" === Gs || !Bs && Xs) || (xs.isConnected ? (fs && xs.close(), Ys && (Xs ? xs.showModal() : xs.show())) : console.warn("dialog is not attached to the dom", xs))
    }

    function YY(ss, ds) {
      if ("DIALOG" !== ss.nodeName || ss instanceof BJ) return;
      const xs = ss;
      xs.isConnected ? null === ds.attributes.open && (xs.removeAttribute("open"), xs.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", xs)
    }
    const XY = function(ss) {
        return {
          all: ss = ss || new Map,
          on: function(ds, xs) {
            var fs = ss.get(ds);
            fs ? fs.push(xs) : ss.set(ds, [xs])
          },
          off: function(ds, xs) {
            var fs = ss.get(ds);
            fs && (xs ? fs.splice(fs.indexOf(xs) >>> 0, 1) : ss.set(ds, []))
          },
          emit: function(ds, xs) {
            var fs = ss.get(ds);
            fs && fs.slice().map((function(ss) {
              ss(xs)
            })), (fs = ss.get("*")) && fs.slice().map((function(ss) {
              ss(ds, xs)
            }))
          }
        }
      },
      rY = "[replayer]",
      EY = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function qY(ss) {
      return ss.type == TB.IncrementalSnapshot && (ss.data.source == yB.TouchMove || ss.data.source == yB.MouseInteraction && ss.data.type == ZB.TouchStart)
    }
    class NY {
      constructor(ss, ds) {
        var xs = this;
        if (Gs(this, "wrapper"), Gs(this, "iframe"), Gs(this, "UNSAFE_replayCanvas", !1), Gs(this, "service"), Gs(this, "speedService"), Gs(this, "config"), Gs(this, "usingVirtualDom", !1), Gs(this, "virtualDom", new WJ), Gs(this, "mouse"), Gs(this, "mouseTail", null), Gs(this, "tailPositions", []), Gs(this, "emitter", XY()), Gs(this, "nextUserInteractionEvent"), Gs(this, "legacy_missingNodeRetryMap", {}), Gs(this, "cache", jx()), Gs(this, "imageMap", new Map), Gs(this, "canvasEventMap", new Map), Gs(this, "mirror", Ws()), Gs(this, "styleMirror", new WB), Gs(this, "mediaManager"), Gs(this, "firstFullSnapshot", null), Gs(this, "newDocumentQueue", []), Gs(this, "mousePos", null), Gs(this, "touchActive", null), Gs(this, "lastMouseDownEvent", null), Gs(this, "lastHoveredRootNode"), Gs(this, "lastSelectionData", null), Gs(this, "constructedStyleMutations", []), Gs(this, "adoptedStyleSheets", []), Gs(this, "handleResize", (ss => {
            this.iframe.style.display = "inherit";
            for (const ds of [this.mouseTail, this.iframe]) ds && (ds.setAttribute("width", String(ss.width)), ds.setAttribute("height", String(ss.height)))
          })), Gs(this, "applyEventsSynchronously", (ss => {
            for (const ds of ss) {
              switch (ds.type) {
                case TB.DomContentLoaded:
                case TB.Load:
                  continue;
                case TB.FullSnapshot:
                case TB.Meta:
                case TB.Plugin:
                case TB.IncrementalSnapshot:
              }
              this.getCastFn(ds, !0)()
            }
          })), Gs(this, "getCastFn", (function(ss) {
            let ds, fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ss.type) {
              case TB.DomContentLoaded:
              case TB.Load:
                break;
              case TB.Custom:
                ds = () => {
                  xs.emitter.emit(aB.CustomEvent, ss)
                };
                break;
              case TB.Meta:
                ds = () => xs.emitter.emit(aB.Resize, {
                  width: ss.data.width,
                  height: ss.data.height
                });
                break;
              case TB.FullSnapshot:
                ds = () => {
                  var ds;
                  if (xs.firstFullSnapshot) {
                    if (xs.firstFullSnapshot === ss) return void(xs.firstFullSnapshot = !0)
                  } else xs.firstFullSnapshot = !0;
                  xs.mediaManager.reset(), xs.styleMirror.reset(), xs.rebuildFullSnapshot(ss, fs), null == (ds = xs.iframe.contentWindow) || ds.scrollTo(ss.data.initialOffset)
                };
                break;
              case TB.IncrementalSnapshot:
                ds = () => {
                  if (xs.applyIncremental(ss, fs), !fs && (ss === xs.nextUserInteractionEvent && (xs.nextUserInteractionEvent = null, xs.backToNormal()), xs.config.skipInactive && !xs.nextUserInteractionEvent)) {
                    for (const ds of xs.service.state.context.events)
                      if (!(ds.timestamp <= ss.timestamp) && xs.isUserInteraction(ds)) {
                        ds.delay - ss.delay > xs.config.inactivePeriodThreshold * xs.speedService.state.context.timer.speed && (xs.nextUserInteractionEvent = ds);
                        break
                      } if (xs.nextUserInteractionEvent) {
                      const ds = xs.nextUserInteractionEvent.delay - ss.delay,
                        fs = {
                          speed: Math.min(Math.round(ds / 5e3), xs.config.maxSpeed)
                        };
                      xs.speedService.send({
                        type: "FAST_FORWARD",
                        payload: fs
                      }), xs.emitter.emit(aB.SkipStart, fs)
                    }
                  }
                }
            }
            return () => {
              ds && ds();
              for (const ds of xs.config.plugins || []) ds.handler && ds.handler(ss, fs, {
                replayer: xs
              });
              xs.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ss
                }
              });
              const Bs = xs.service.state.context.events.length - 1;
              if (!xs.config.liveMode && ss === xs.service.state.context.events[Bs]) {
                const ds = () => {
                  Bs < xs.service.state.context.events.length - 1 || (xs.backToNormal(), xs.service.send("END"), xs.emitter.emit(aB.Finish))
                };
                let fs = 50;
                ss.type === TB.IncrementalSnapshot && ss.data.source === yB.MouseMove && ss.data.positions.length && (fs += Math.max(0, -ss.data.positions[0].timeOffset)), setTimeout(ds, fs)
              }
              xs.emitter.emit(aB.EventCast, ss)
            }
          })), !(null == ds ? void 0 : ds.liveMode) && ss.length < 2) throw new Error("Replayer need at least 2 events.");
        const fs = {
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
          mouseTail: EY,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, fs, ds), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(aB.Resize, this.handleResize), this.setupDom();
        for (const Gs of this.config.plugins || []) Gs.getMirror && Gs.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(aB.Flush, (() => {
          if (this.usingVirtualDom) {
            const xs = {
              mirror: this.mirror,
              applyCanvas: (ss, ds, xs) => {
                JY({
                  event: ss,
                  mutation: ds,
                  target: xs,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ss, ds) => {
                ss.source === yB.StyleSheetRule ? this.applyStyleSheetRule(ss, ds) : ss.source === yB.StyleDeclaration && this.applyStyleDeclaration(ss, ds)
              },
              afterAppend: (ss, ds) => {
                for (const xs of this.config.plugins || []) xs.onBuild && xs.onBuild(ss, {
                  id: ds,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              gJ(this.iframe.contentDocument, this.virtualDom, xs, this.virtualDom.mirror)
            } catch (ss) {
              this.warn(ss)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ss in this.legacy_missingNodeRetryMap) try {
                const ds = this.legacy_missingNodeRetryMap[ss],
                  fs = RJ(ds.node, this.mirror, this.virtualDom.mirror);
                gJ(fs, ds.node, xs, this.virtualDom.mirror), ds.node = fs
              } catch (ds) {
                this.warn(ds)
              }
            this.constructedStyleMutations.forEach((ss => {
              this.applyStyleSheetMutation(ss)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ss => {
              this.applyAdoptedStyleSheet(ss)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ss, ds] = this.lastMouseDownEvent;
            ss.dispatchEvent(ds)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(aB.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Bs = new ZG([], {
          speed: this.config.speed
        });
        this.service = DG({
          events: ss.map((ss => ds && ds.unpackFn ? ds.unpackFn(ss) : ss)).sort(((ss, ds) => ss.timestamp - ds.timestamp)),
          timer: Bs,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ss => {
          this.emitter.emit(aB.StateChange, {
            player: ss
          })
        })), this.speedService = hG(MG({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Bs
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
            setSpeed: (ss, ds) => {
              "payload" in ds && ss.timer.setSpeed(ds.payload.speed)
            },
            recordSpeed: mG({
              normalSpeed: ss => ss.timer.speed
            }),
            restoreSpeed: ss => {
              ss.timer.setSpeed(ss.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ss => {
          this.emitter.emit(aB.StateChange, {
            speed: ss
          })
        })), this.mediaManager = new BY({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Ys = this.service.state.context.events.find((ss => ss.type === TB.Meta)),
          Xs = this.service.state.context.events.find((ss => ss.type === TB.FullSnapshot));
        if (Ys) {
          const {
            width: ss,
            height: ds
          } = Ys.data;
          setTimeout((() => {
            this.emitter.emit(aB.Resize, {
              width: ss,
              height: ds
            })
          }), 0)
        }
        Xs && setTimeout((() => {
          var ss;
          this.firstFullSnapshot || (this.firstFullSnapshot = Xs, this.rebuildFullSnapshot(Xs), null == (ss = this.iframe.contentWindow) || ss.scrollTo(Xs.data.initialOffset))
        }), 1), this.service.state.context.events.find(qY) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ss, ds) {
        return this.emitter.on(ss, ds), this
      }
      off(ss, ds) {
        return this.emitter.off(ss, ds), this
      }
      setConfig(ss) {
        Object.keys(ss).forEach((ds => {
          ss[ds], this.config[ds] = ss[ds]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ss.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ss.speed
          }
        }), "undefined" !== typeof ss.mouseTail && (!1 === ss.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ss = this.service.state.context.events[0],
          ds = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ss.timestamp,
          endTime: ds.timestamp,
          totalTime: ds.timestamp - ss.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ss,
          events: ds
        } = this.service.state.context;
        return ss - ds[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var ds, xs;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ss
          }
        }), null == (xs = null == (ds = this.iframe.contentDocument) ? void 0 : ds.getElementsByTagName("html")[0]) || xs.classList.remove("rrweb-paused"), this.emitter.emit(aB.Start)
      }
      pause(ss) {
        var ds, xs;
        void 0 === ss && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ss && (this.play(ss), this.service.send({
          type: "PAUSE"
        })), null == (xs = null == (ds = this.iframe.contentDocument) ? void 0 : ds.getElementsByTagName("html")[0]) || xs.classList.add("rrweb-paused"), this.emitter.emit(aB.Pause)
      }
      resume() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ss), this.emitter.emit(aB.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(aB.Destroy)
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
        const ds = this.config.unpackFn ? this.config.unpackFn(ss) : ss;
        qY(ds) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: ds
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
        this.cache = jx()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ss) {
          var ds;
          if (!ss.root.isConnected) throw new Error(dx);
          const xs = ss.root.ownerDocument.createElement("iframe");
          for (const [Bs, Gs] of Object.entries(ss.iframeAttributes || {})) "sandbox" !== Bs && xs.setAttribute(Bs, Gs);
          xs.setAttribute("sandbox", "allow-same-origin"), ss.root.appendChild(xs);
          const fs = xs.contentDocument;
          if (!fs || !xs.contentWindow) throw null == (ds = xs.parentNode) || ds.removeChild(xs), new Error(dx);
          return xx.add(fs), xs
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (yG(this.iframe.contentWindow, this.iframe.contentDocument), FB(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const xs = [],
          fs = new Set,
          Bs = (ds, Bs) => {
            if ("DIALOG" === ds.nodeName && fs.add(ds), this.collectIframeAndAttachDocument(xs, ds), this.mediaManager.isSupportedMediaElement(ds)) {
              const {
                events: xs
              } = this.service.state.context;
              this.mediaManager.addMediaElements(ds, ss.timestamp - xs[0].timestamp, this.mirror)
            }
            for (const ss of this.config.plugins || []) ss.onBuild && ss.onBuild(ds, {
              id: Bs,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Yx(ss.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Bs,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Bs(this.iframe.contentDocument, ss.data.node.id);
        for (const {
            mutationInQueue: Xs,
            builtNode: rs
          }
          of xs) this.attachDocumentToIframe(Xs, rs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Xs));
        const {
          documentElement: Gs,
          head: Ys
        } = this.iframe.contentDocument;
        this.insertStyleRules(Gs, Ys), fs.forEach((ss => GY(ss))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(aB.FullsnapshotRebuilded, ss), ds || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ss, ds) {
        var xs;
        const fs = (Bs = this.config.blockClass, [`.${Bs} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Bs;
        if (this.config.pauseAnimation && fs.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), fs.length)
          if (this.usingVirtualDom) {
            const xs = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(xs, mJ(xs, this.virtualDom.unserializedId)), ss.insertBefore(xs, ds), xs.rules.push({
              source: yB.StyleSheetRule,
              adds: fs.map(((ss, ds) => ({
                rule: ss,
                index: ds
              })))
            })
          } else {
            const Bs = document.createElement("style");
            ss.insertBefore(Bs, ds);
            for (let ss = 0; ss < fs.length; ss++) null == (xs = Bs.sheet) || xs.insertRule(fs[ss], ss)
          }
      }
      attachDocumentToIframe(ss, ds) {
        const xs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          fs = [],
          Bs = new Set,
          Gs = (ss, Gs) => {
            "DIALOG" === ss.nodeName && Bs.add(ss), this.collectIframeAndAttachDocument(fs, ss);
            const Ys = xs.getMeta(ss);
            if ((null == Ys ? void 0 : Ys.type) === lB.Element && "HTML" === (null == Ys ? void 0 : Ys.tagName.toUpperCase())) {
              const {
                documentElement: ss,
                head: xs
              } = ds.contentDocument;
              this.insertStyleRules(ss, xs)
            }
            if (!this.usingVirtualDom)
              for (const ds of this.config.plugins || []) ds.onBuild && ds.onBuild(ss, {
                id: Gs,
                replayer: this
              })
          };
        Gx(ss.node, {
          doc: ds.contentDocument,
          mirror: xs,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Gs,
          cache: this.cache
        }), Gs(ds.contentDocument, ss.node.id);
        for (const {
            mutationInQueue: Ys,
            builtNode: Xs
          }
          of fs) this.attachDocumentToIframe(Ys, Xs), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== Ys));
        Bs.forEach((ss => GY(ss)))
      }
      collectIframeAndAttachDocument(ss, ds) {
        if (pB(ds, this.mirror)) {
          const xs = this.newDocumentQueue.find((ss => ss.parentId === this.mirror.getId(ds)));
          xs && ss.push({
            mutationInQueue: xs,
            builtNode: ds
          })
        }
      }
      waitForStylesheetLoad() {
        var ss;
        const ds = null == (ss = this.iframe.contentDocument) ? void 0 : ss.head;
        if (ds) {
          const ss = new Set;
          let xs, fs = this.service.state;
          const Bs = () => {
            fs = this.service.state
          };
          this.emitter.on(aB.Start, Bs), this.emitter.on(aB.Pause, Bs);
          const Gs = () => {
            this.emitter.off(aB.Start, Bs), this.emitter.off(aB.Pause, Bs)
          };
          ds.querySelectorAll('link[rel="stylesheet"]').forEach((ds => {
            ds.sheet || (ss.add(ds), ds.addEventListener("load", (() => {
              ss.delete(ds), 0 === ss.size && -1 !== xs && (fs.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(aB.LoadStylesheetEnd), xs && clearTimeout(xs), Gs())
            })))
          })), ss.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(aB.LoadStylesheetStart), xs = setTimeout((() => {
            fs.matches("playing") && this.play(this.getCurrentTime()), xs = -1, Gs()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ss = [];
        for (const ds of this.service.state.context.events)
          if (ds.type === TB.IncrementalSnapshot && ds.data.source === yB.CanvasMutation) {
            ss.push(this.deserializeAndPreloadCanvasEvents(ds.data, ds));
            ("commands" in ds.data ? ds.data.commands : [ds.data]).forEach((ss => {
              this.preloadImages(ss, ds)
            }))
          } return Promise.all(ss)
      }
      preloadImages(ss, ds) {
        if ("drawImage" === ss.property && "string" === typeof ss.args[0] && !this.imageMap.has(ds)) {
          const ss = document.createElement("canvas"),
            ds = ss.getContext("2d"),
            xs = null == ds ? void 0 : ds.createImageData(ss.width, ss.height);
          null == ds || ds.putImageData(xs, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ss, ds) {
        if (!this.canvasEventMap.has(ds)) {
          const xs = {
            isUnchanged: !0
          };
          if ("commands" in ss) {
            const fs = await Promise.all(ss.commands.map((async ss => {
              const ds = await Promise.all(ss.args.map(dY(this.imageMap, null, xs)));
              return {
                ...ss,
                args: ds
              }
            })));
            !1 === xs.isUnchanged && this.canvasEventMap.set(ds, {
              ...ss,
              commands: fs
            })
          } else {
            const fs = await Promise.all(ss.args.map(dY(this.imageMap, null, xs)));
            !1 === xs.isUnchanged && this.canvasEventMap.set(ds, {
              ...ss,
              args: fs
            })
          }
        }
      }
      applyIncremental(ss, ds) {
        var xs, fs, Bs;
        const {
          data: Gs
        } = ss;
        switch (Gs.source) {
          case yB.Mutation:
            try {
              this.applyMutation(Gs, ds)
            } catch (Ys) {
              this.warn(`Exception in mutation ${Ys.message||Ys}`, Gs)
            }
            break;
          case yB.Drag:
          case yB.TouchMove:
          case yB.MouseMove:
            if (ds) {
              const ss = Gs.positions[Gs.positions.length - 1];
              this.mousePos = {
                x: ss.x,
                y: ss.y,
                id: ss.id,
                debugData: Gs
              }
            } else Gs.positions.forEach((xs => {
              const fs = {
                doAction: () => {
                  this.moveAndHover(xs.x, xs.y, xs.id, ds, Gs)
                },
                delay: xs.timeOffset + ss.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(fs)
            })), this.timer.addAction({
              doAction() {},
              delay: ss.delay - (null == (xs = Gs.positions[0]) ? void 0 : xs.timeOffset)
            });
            break;
          case yB.MouseInteraction: {
            if (-1 === Gs.id) break;
            const ss = new Event(Hs(ZB[Gs.type])),
              xs = this.mirror.dGs(Gs.id);
            if (!xs) return this.debugNodeNotFound(Gs, Gs.id);
            this.emitter.emit(aB.MouseInteraction, {
              type: Gs.type,
              target: xs
            });
            const {
              triggerFocus: fs
            } = this.config;
            switch (Gs.type) {
              case ZB.Blur:
                "blur" in xs && xs.blur();
                break;
              case ZB.Focus:
                fs && xs.focus && xs.focus({
                  preventScroll: !0
                });
                break;
              case ZB.Click:
              case ZB.TouchStart:
              case ZB.TouchEnd:
              case ZB.MouseDown:
              case ZB.MouseUp:
                ds ? (Gs.type === ZB.TouchStart ? this.touchActive = !0 : Gs.type === ZB.TouchEnd && (this.touchActive = !1), Gs.type === ZB.MouseDown ? this.lastMouseDownEvent = [xs, ss] : Gs.type === ZB.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Gs.x || 0,
                  y: Gs.y || 0,
                  id: Gs.id,
                  debugData: Gs
                }) : (Gs.type === ZB.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Gs.x || 0, Gs.y || 0, Gs.id, ds, Gs), Gs.type === ZB.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Gs.type === ZB.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Gs.type === ZB.TouchEnd ? this.mouse.classList.remove("touch-active") : xs.dispatchEvent(ss));
                break;
              case ZB.TouchCancel:
                ds ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                xs.dispatchEvent(ss)
            }
            break
          }
          case yB.Scroll:
            if (-1 === Gs.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.dGs(Gs.id);
              if (!ss) return this.debugNodeNotFound(Gs, Gs.id);
              ss.scrollData = Gs;
              break
            }
            this.applyScroll(Gs, ds);
            break;
          case yB.ViewportResize:
            this.emitter.emit(aB.Resize, {
              width: Gs.width,
              height: Gs.height
            });
            break;
          case yB.Input:
            if (-1 === Gs.id) break;
            if (this.usingVirtualDom) {
              const ss = this.virtualDom.mirror.dGs(Gs.id);
              if (!ss) return this.debugNodeNotFound(Gs, Gs.id);
              ss.inputData = Gs;
              break
            }
            this.applyInput(Gs);
            break;
          case yB.MediaInteraction: {
            const ds = this.usingVirtualDom ? this.virtualDom.mirror.dGs(Gs.id) : this.mirror.dGs(Gs.id);
            if (!ds) return this.debugNodeNotFound(Gs, Gs.id);
            const xs = ds,
              {
                events: fs
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: xs,
              timeOffset: ss.timestamp - fs[0].timestamp,
              mutation: Gs
            });
            break
          }
          case yB.StyleSheetRule:
          case yB.StyleDeclaration:
            this.usingVirtualDom ? Gs.styleId ? this.constructedStyleMutations.push(Gs) : Gs.id && (null == (fs = this.virtualDom.mirror.dGs(Gs.id)) || fs.rules.push(Gs)) : this.applyStyleSheetMutation(Gs);
            break;
          case yB.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const ds = this.virtualDom.mirror.dGs(Gs.id);
              if (!ds) return this.debugNodeNotFound(Gs, Gs.id);
              ds.canvasMutations.push({
                event: ss,
                mutation: Gs
              })
            } else {
              const ds = this.mirror.dGs(Gs.id);
              if (!ds) return this.debugNodeNotFound(Gs, Gs.id);
              JY({
                event: ss,
                mutation: Gs,
                target: ds,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case yB.Font:
            try {
              const ss = new FontFace(Gs.family, Gs.buffer ? new Uint8Array(JSON.parse(Gs.fontSource)) : Gs.fontSource, Gs.descriptors);
              null == (Bs = this.iframe.contentDocument) || Bs.fonts.add(ss)
            } catch (Ys) {
              this.warn(Ys)
            }
            break;
          case yB.Selection:
            if (ds) {
              this.lastSelectionData = Gs;
              break
            }
            this.applySelection(Gs);
            break;
          case yB.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Gs) : this.applyAdoptedStyleSheet(Gs)
        }
      }
      applyMutation(ss, ds) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && ds && (this.usingVirtualDom = !0, lJ(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const rs in this.legacy_missingNodeRetryMap) try {
            const ss = this.legacy_missingNodeRetryMap[rs],
              ds = aJ(ss.node, this.virtualDom, this.mirror);
            ds && (ss.node = ds)
          } catch (Xs) {
            this.warn(Xs)
          }
        const xs = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ss.removes = ss.removes.filter((ds => !!xs.dGs(ds.id) || (this.warnNodeNotFound(ss, ds.id), !1))), ss.removes.forEach((ds => {
          var fs;
          const Bs = xs.dGs(ds.id);
          if (!Bs) return;
          let Gs = xs.dGs(ds.parentId);
          if (!Gs) return this.warnNodeNotFound(ss, ds.parentId);
          if (ds.isShadow && eB(Gs) && (Gs = Gs.shadowRoot), xs.removeNodeFromMap(Bs), Gs) try {
            Gs.removeChild(Bs), this.usingVirtualDom && "#text" === Bs.nodeName && "STYLE" === Gs.nodeName && (null == (fs = Gs.rules) ? void 0 : fs.length) > 0 && (Gs.rules = [])
          } catch (Xs) {
            if (!(Xs instanceof DOMException)) throw Xs;
            this.warn("parent could not remove child in mutation", Gs, Bs, ss)
          }
        }));
        const fs = {
            ...this.legacy_missingNodeRetryMap
          },
          Bs = [],
          Gs = ss => {
            var ds, Gs;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Ys = xs.dGs(ss.parentId);
            if (!Ys) return ss.node.type === lB.Document ? this.newDocumentQueue.push(ss) : Bs.push(ss);
            ss.node.isShadow && (eB(Ys) || Ys.attachShadow({
              mode: "open"
            }), Ys = Ys.shadowRoot);
            let Xs = null,
              rs = null;
            if (ss.previousId && (Xs = xs.dGs(ss.previousId)), ss.nextId && (rs = xs.dGs(ss.nextId)), (ss => {
                let ds = null;
                return ss.nextId && (ds = xs.dGs(ss.nextId)), null !== ss.nextId && void 0 !== ss.nextId && -1 !== ss.nextId && !ds
              })(ss)) return Bs.push(ss);
            if (ss.node.rootId && !xs.dGs(ss.node.rootId)) return;
            const Es = ss.node.rootId ? xs.dGs(ss.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (pB(Ys, xs)) return void this.attachDocumentToIframe(ss, Ys);
            const qs = (ss, ds) => {
                if (!this.usingVirtualDom) {
                  GY(ss);
                  for (const xs of this.config.plugins || []) xs.onBuild && xs.onBuild(ss, {
                    id: ds,
                    replayer: this
                  })
                }
              },
              Ns = Gx(ss.node, {
                doc: Es,
                mirror: xs,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: qs
              });
            if (-1 === ss.previousId || -1 === ss.nextId) return void(fs[ss.node.id] = {
              node: Ns,
              mutation: ss
            });
            const Ks = xs.getMeta(Ys);
            if (Ks && Ks.type === lB.Element && ss.node.type === lB.Text) {
              const ss = Array.isArray(Ys.childNodes) ? Ys.childNodes : Array.from(Ys.childNodes);
              if ("textarea" === Ks.tagName)
                for (const ds of ss) ds.nodeType === Ys.TEXT_NODE && Ys.removeChild(ds);
              else if ("style" === Ks.tagName && 1 === ss.length)
                for (const ds of ss) ds.nodeType !== Ys.TEXT_NODE || xs.hasNode(ds) || (Ns.textContent = ds.textContent, Ys.removeChild(ds))
            } else if ((null == Ks ? void 0 : Ks.type) === lB.Document) {
              const xs = Ys;
              ss.node.type === lB.DocumentType && (null == (ds = xs.childNodes[0]) ? void 0 : ds.nodeType) === Node.DOCUMENT_TYPE_NODE && xs.removeChild(xs.childNodes[0]), "HTML" === Ns.nodeName && xs.documentElement && xs.removeChild(xs.documentElement)
            }
            if (Xs && Xs.nextSibling && Xs.nextSibling.parentNode ? Ys.insertBefore(Ns, Xs.nextSibling) : rs && rs.parentNode ? Ys.contains(rs) ? Ys.insertBefore(Ns, rs) : Ys.insertBefore(Ns, null) : Ys.appendChild(Ns), qs(Ns, ss.node.id), this.usingVirtualDom && "#text" === Ns.nodeName && "STYLE" === Ys.nodeName && (null == (Gs = Ys.rules) ? void 0 : Gs.length) > 0 && (Ys.rules = []), pB(Ns, this.mirror)) {
              const ss = this.mirror.getId(Ns),
                ds = this.newDocumentQueue.find((ds => ds.parentId === ss));
              ds && (this.attachDocumentToIframe(ds, Ns), this.newDocumentQueue = this.newDocumentQueue.filter((ss => ss !== ds)))
            }(ss.previousId || ss.nextId) && this.legacy_resolveMissingNode(fs, Ys, Ns, ss)
          };
        ss.adds.forEach((ss => {
          Gs(ss)
        }));
        const Ys = Date.now();
        for (; Bs.length;) {
          const ss = iB(Bs);
          if (Bs.length = 0, Date.now() - Ys > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ss);
            break
          }
          for (const ds of ss) {
            xs.dGs(ds.value.parentId) ? OB(ds, (ss => {
              Gs(ss)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", ds)
          }
        }
        Object.keys(fs).length && Object.assign(this.legacy_missingNodeRetryMap, fs), bB(ss.texts).forEach((ds => {
          var fs;
          const Bs = xs.dGs(ds.id);
          if (!Bs) {
            if (ss.removes.find((ss => ss.id === ds.id))) return;
            return this.warnNodeNotFound(ss, ds.id)
          }
          const Gs = Bs.parentElement;
          if (ds.value && Gs && "STYLE" === Gs.tagName ? Bs.textContent = sx(ds.value, this.cache) : Bs.textContent = ds.value, this.usingVirtualDom) {
            const ss = Bs.parentNode;
            (null == (fs = null == ss ? void 0 : ss.rules) ? void 0 : fs.length) > 0 && (ss.rules = [])
          }
        })), ss.attributes.forEach((ds => {
          var fs;
          const Bs = xs.dGs(ds.id);
          if (!Bs) {
            if (ss.removes.find((ss => ss.id === ds.id))) return;
            return this.warnNodeNotFound(ss, ds.id)
          }
          for (const ss in ds.attributes)
            if ("string" === typeof ss) {
              const Ys = ds.attributes[ss];
              if (null === Ys) Bs.removeAttribute(ss), "open" === ss && YY(Bs, ds);
              else if ("string" === typeof Ys) try {
                if ("_cssText" === ss && ("LINK" === Bs.nodeName || "STYLE" === Bs.nodeName)) try {
                  const ss = xs.getMeta(Bs),
                    fs = Gx({
                      ...ss,
                      attributes: {
                        ...ss.attributes,
                        ...ds.attributes
                      }
                    }, {
                      doc: Bs.ownerDocument,
                      mirror: xs,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ss.attributes, ds.attributes);
                  const Gs = Bs.nextSibling,
                    Ys = Bs.parentNode;
                  if (fs && Ys) {
                    Ys.removeChild(Bs), Ys.insertBefore(fs, Gs), xs.replace(ds.id, fs);
                    break
                  }
                } catch (Gs) {}
                if ("value" === ss && "TEXTAREA" === Bs.nodeName) {
                  const ss = Bs;
                  ss.childNodes.forEach((ds => ss.removeChild(ds)));
                  const ds = null == (fs = Bs.ownerDocument) ? void 0 : fs.createTextNode(Ys);
                  ds && ss.appendChild(ds)
                } else Bs.setAttribute(ss, Ys);
                "rr_open_mode" === ss && "DIALOG" === Bs.nodeName && GY(Bs, ds)
              } catch (Xs) {
                this.warn("An error occurred may due to the checkout feature.", Xs)
              } else if ("style" === ss) {
                const ss = Ys,
                  ds = Bs;
                for (const xs in ss)
                  if (!1 === ss[xs]) ds.style.removeProperty(xs);
                  else if (ss[xs] instanceof Array) {
                  const fs = ss[xs];
                  ds.style.setProperty(xs, fs[0], fs[1])
                } else {
                  const fs = ss[xs];
                  ds.style.setProperty(xs, fs)
                }
              }
            }
        }))
      }
      applyScroll(ss, ds) {
        var xs, fs;
        const Bs = this.mirror.dGs(ss.id);
        if (!Bs) return this.debugNodeNotFound(ss, ss.id);
        const Gs = this.mirror.getMeta(Bs);
        if (Bs === this.iframe.contentDocument) null == (xs = this.iframe.contentWindow) || xs.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: ds ? "auto" : "smooth"
        });
        else if ((null == Gs ? void 0 : Gs.type) === lB.Document) null == (fs = Bs.defaultView) || fs.scrollTo({
          top: ss.y,
          left: ss.x,
          behavior: ds ? "auto" : "smooth"
        });
        else try {
          Bs.scrollTo({
            top: ss.y,
            left: ss.x,
            behavior: ds ? "auto" : "smooth"
          })
        } catch (Ys) {}
      }
      applyInput(ss) {
        const ds = this.mirror.dGs(ss.id);
        if (!ds) return this.debugNodeNotFound(ss, ss.id);
        try {
          ds.checked = ss.isChecked, ds.value = ss.text
        } catch (xs) {}
      }
      applySelection(ss) {
        try {
          const ds = new Set,
            xs = ss.pL.map((ss => {
              let {
                start: xs,
                startOffset: fs,
                end: Bs,
                endOffset: Gs
              } = ss;
              const Ys = this.mirror.dGs(xs),
                Xs = this.mirror.dGs(Bs);
              if (!Ys || !Xs) return;
              const rs = new Range;
              rs.setStart(Ys, fs), rs.setEnd(Xs, Gs);
              const Es = Ys.ownerDocument,
                qs = null == Es ? void 0 : Es.getSelection();
              return qs && ds.add(qs), {
                range: rs,
                selection: qs
              }
            }));
          ds.forEach((ss => ss.removeAllRanges())), xs.forEach((ss => {
            var ds;
            return ss && (null == (ds = ss.selection) ? void 0 : ds.addRange(ss.range))
          }))
        } catch (ds) {}
      }
      applyStyleSheetMutation(ss) {
        var ds;
        let xs = null;
        ss.styleId ? xs = this.styleMirror.getStyle(ss.styleId) : ss.id && (xs = (null == (ds = this.mirror.dGs(ss.id)) ? void 0 : ds.sheet) || null), xs && (ss.source === yB.StyleSheetRule ? this.applyStyleSheetRule(ss, xs) : ss.source === yB.StyleDeclaration && this.applyStyleDeclaration(ss, xs))
      }
      applyStyleSheetRule(ss, ds) {
        var xs, fs, Bs, Gs;
        if (null == (xs = ss.adds) || xs.forEach((ss => {
            let {
              rule: xs,
              index: fs
            } = ss;
            try {
              if (Array.isArray(fs)) {
                const {
                  positions: ss,
                  index: Bs
                } = SB(fs), Gs = RB(ds.cssRules, ss);
                null == Gs || Gs.insertRule(xs, Bs)
              } else {
                const ss = void 0 === fs ? void 0 : Math.min(fs, ds.cssRules.length);
                null == ds || ds.insertRule(xs, ss)
              }
            } catch (Bs) {}
          })), null == (fs = ss.removes) || fs.forEach((ss => {
            let {
              index: xs
            } = ss;
            try {
              if (Array.isArray(xs)) {
                const {
                  positions: ss,
                  index: fs
                } = SB(xs), Bs = RB(ds.cssRules, ss);
                null == Bs || Bs.deleteRule(fs || 0)
              } else null == ds || ds.deleteRule(xs)
            } catch (fs) {}
          })), "string" === typeof ss.replace) try {
          null == (Bs = ds.replace) || Bs.call(ds, ss.replace)
        } catch (Ys) {}
        if ("string" === typeof ss.replaceSync) try {
          null == (Gs = ds.replaceSync) || Gs.call(ds, ss.replaceSync)
        } catch (Ys) {}
      }
      applyStyleDeclaration(ss, ds) {
        if (ss.set) {
          const xs = RB(ds.rules, ss.index);
          (null == xs ? void 0 : xs.style) && xs.style.setProperty(ss.set.property, ss.set.value, ss.set.priority)
        }
        if (ss.remove) {
          const xs = RB(ds.rules, ss.index);
          (null == xs ? void 0 : xs.style) && xs.style.removeProperty(ss.remove.property)
        }
      }
      applyAdoptedStyleSheet(ss) {
        var ds;
        const xs = this.mirror.dGs(ss.id);
        if (!xs) return;
        null == (ds = ss.styles) || ds.forEach((ss => {
          var ds;
          let fs = null,
            Bs = null;
          if (eB(xs) ? Bs = (null == (ds = xs.ownerDocument) ? void 0 : ds.defaultView) || null : "#document" === xs.nodeName && (Bs = xs.defaultView), Bs) try {
            fs = new Bs.CSSStyleSheet, this.styleMirror.add(fs, ss.styleId), this.applyStyleSheetRule({
              source: yB.StyleSheetRule,
              adds: ss.rules
            }, fs)
          } catch (Gs) {}
        }));
        let fs = 0;
        const Bs = (ss, ds) => {
          const xs = ds.map((ss => this.styleMirror.getStyle(ss))).filter((ss => null !== ss));
          eB(ss) ? ss.shadowRoot.adoptedStyleSheets = xs : "#document" === ss.nodeName && (ss.adoptedStyleSheets = xs), xs.length !== ds.length && fs < 10 && (setTimeout((() => Bs(ss, ds)), 0 + 100 * fs), fs++)
        };
        Bs(xs, ss.styleIds)
      }
      legacy_resolveMissingNode(ss, ds, xs, fs) {
        const {
          previousId: Bs,
          nextId: Gs
        } = fs, Ys = Bs && ss[Bs], Xs = Gs && ss[Gs];
        if (Ys) {
          const {
            node: fs,
            mutation: Bs
          } = Ys;
          ds.insertBefore(fs, xs), delete ss[Bs.node.id], delete this.legacy_missingNodeRetryMap[Bs.node.id], (Bs.previousId || Bs.nextId) && this.legacy_resolveMissingNode(ss, ds, fs, Bs)
        }
        if (Xs) {
          const {
            node: fs,
            mutation: Bs
          } = Xs;
          ds.insertBefore(fs, xs.nextSibling), delete ss[Bs.node.id], delete this.legacy_missingNodeRetryMap[Bs.node.id], (Bs.previousId || Bs.nextId) && this.legacy_resolveMissingNode(ss, ds, fs, Bs)
        }
      }
      moveAndHover(ss, ds, xs, fs, Bs) {
        const Gs = this.mirror.dGs(xs);
        if (!Gs) return this.debugNodeNotFound(Bs, xs);
        const Ys = gB(Gs, this.iframe),
          Xs = ss * Ys.absoluteScale + Ys.x,
          rs = ds * Ys.absoluteScale + Ys.y;
        this.mouse.style.left = `${Xs}px`, this.mouse.style.top = `${rs}px`, fs || this.drawMouseTail({
          x: Xs,
          y: rs
        }), this.hoverElements(Gs)
      }
      drawMouseTail(ss) {
        if (!this.mouseTail) return;
        const {
          lineCap: ds,
          lineWidth: xs,
          strokeStyle: fs,
          duration: Bs
        } = !0 === this.config.mouseTail ? EY : Object.assign({}, EY, this.config.mouseTail), Gs = () => {
          if (!this.mouseTail) return;
          const ss = this.mouseTail.getContext("2d");
          ss && this.tailPositions.length && (ss.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ss.beginPath(), ss.lineWidth = xs, ss.lineCap = ds, ss.strokeStyle = fs, ss.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ds => ss.lineTo(ds.x, ds.y))), ss.stroke())
        };
        this.tailPositions.push(ss), Gs(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((ds => ds !== ss)), Gs()
        }), Bs / this.speedService.state.context.timer.speed)
      }
      hoverElements(ss) {
        var ds;
        null == (ds = this.lastHoveredRootNode || this.iframe.contentDocument) || ds.querySelectorAll(".\\:hover").forEach((ss => {
          ss.classList.remove(":hover")
        })), this.lastHoveredRootNode = ss.getRootNode();
        let xs = ss;
        for (; xs;) xs.classList && xs.classList.add(":hover"), xs = xs.parentElement
      }
      isUserInteraction(ss) {
        return ss.type === TB.IncrementalSnapshot && (ss.data.source > yB.Mutation && ss.data.source <= yB.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(aB.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ss, ds) {
        this.warn(`Node with id '${ds}' not found. `, ss)
      }
      warnCanvasMutationFailed(ss, ds) {
        this.warn("Has error on canvas update", ds, "canvas mutation:", ss)
      }
      debugNodeNotFound(ss, ds) {
        this.debug(`Node with id '${ds}' not found. `, ss)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          this.config.logger.warn(rY, ...ds)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          this.config.logger.log(rY, ...ds)
        }
      }
    }
    const {
      addCustomEvent: KY
    } = TG, {
      freezePage: wY
    } = TG, {
      takeFullSnapshot: LY
    } = TG
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);