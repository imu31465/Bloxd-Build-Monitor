/*! For license information please see 8wx45.340.aefd9640.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45334: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Xb,
      e: () => sb,
      g: () => db,
      k: () => eG
    });
    var Lt, Rt = Object.defineProperty,
      At = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? Rt(tt, pt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ht
      }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
      bt = Object.defineProperty,
      Ut = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? bt(tt, pt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ht
      }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
      Gt = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Gt || {});
    const et = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      kt = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      mt = {},
      Tt = {};

    function Ot(tt) {
      if (mt[tt]) return mt[tt];
      const pt = globalThis[tt],
        ht = pt.prototype,
        Lt = tt in et ? et[tt] : void 0,
        Rt = Boolean(Lt && Lt.every((tt => {
          var pt, Lt;
          return Boolean(null == (Lt = null == (pt = Object.getOwnPropertyDescriptor(ht, tt)) ? void 0 : pt.get) ? void 0 : Lt.toString().includes("[native code]"))
        }))),
        At = tt in kt ? kt[tt] : void 0,
        bt = Boolean(At && At.every((tt => {
          var pt;
          return "function" === typeof ht[tt] && (null == (pt = ht[tt]) ? void 0 : pt.toString().includes("[native code]"))
        })));
      if (Rt && bt && !globalThis.Zone) return mt[tt] = pt.prototype, pt.prototype;
      try {
        const Lt = document.createElement("iframe");
        Lt.style.display = "none", document.body.appendChild(Lt);
        const Rt = Lt.contentWindow;
        if (!Rt) return pt.prototype;
        const At = Rt[tt].prototype;
        if (!At) return Lt.remove(), ht;
        const bt = navigator.userAgent;
        return bt.includes("Safari") && !bt.includes("Chrome") ? (Lt.classList.add("rr-block"), Lt.setAttribute("__rrwebUntaintedMutationObserver", ""), Tt[tt] = () => Lt.remove()) : Lt.remove(), mt[tt] = At
      } catch {
        return ht
      }
    }
    const rt = {};

    function ft(tt, pt, ht) {
      var Lt, Rt;
      const At = null == (Lt = rt[tt]) ? void 0 : Lt[ht];
      if (At) return At.call(pt);
      const bt = Ot(tt),
        Ut = null == (Rt = Object.getOwnPropertyDescriptor(bt, ht)) ? void 0 : Rt.get;
      return Ut ? ((rt[tt] || (rt[tt] = {}))[ht] = Ut, Ut.call(pt)) : pt[ht]
    }
    const Kt = {};

    function it(tt, pt, ht) {
      const Lt = `${tt}.${String(ht)}`;
      if (Kt[Lt]) return Kt[Lt].bind(pt);
      const Rt = Ot(tt)[ht];
      return "function" !== typeof Rt ? pt[ht] : (Kt[Lt] = Rt, Rt.bind(pt))
    }
    let qt = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (qt = () => (new Date).getTime());
    const ot = {
      ownerDocument: function(tt) {
        return ft("Node", tt, "ownerDocument")
      },
      childNodes: function(tt) {
        return ft("Node", tt, "childNodes")
      },
      parentNode: function(tt) {
        return ft("Node", tt, "parentNode")
      },
      parentElement: function(tt) {
        return ft("Node", tt, "parentElement")
      },
      textContent: function(tt) {
        return ft("Node", tt, "textContent")
      },
      firstChild: function(tt) {
        return ft("Node", tt, "firstChild")
      },
      lastChild: function(tt) {
        return ft("Node", tt, "lastChild")
      },
      nextSibling: function(tt) {
        return ft("Node", tt, "nextSibling")
      },
      previousSibling: function(tt) {
        return ft("Node", tt, "previousSibling")
      },
      contains: function(tt, pt) {
        return it("Node", tt, "contains")(pt)
      },
      getRootNode: function(tt) {
        return it("Node", tt, "getRootNode")()
      },
      host: function(tt) {
        return tt && "host" in tt ? ft("ShadowRoot", tt, "host") : null
      },
      styleSheets: function(tt) {
        return tt.styleSheets
      },
      shadowRoot: function(tt) {
        return tt && "shadowRoot" in tt ? ft("Element", tt, "shadowRoot") : null
      },
      querySelector: function(tt, pt) {
        return ft("Element", tt, "querySelector")(pt)
      },
      querySelectorAll: function(tt, pt) {
        return ft("Element", tt, "querySelectorAll")(pt)
      },
      nowTimestamp: qt,
      mutationObserverCtor: function() {
        return [Ot("MutationObserver").constructor, Tt.MutationObserver ?? (() => {})]
      },
      patch: function(tt, pt, ht) {
        try {
          if (!(pt in tt)) return () => {};
          const Lt = tt[pt],
            Rt = ht(Lt);
          return "function" === typeof Rt && (Rt.prototype = Rt.prototype || {}, Object.defineProperties(Rt, {
            __rrweb_original__: {
              enumerable: !1,
              value: Lt
            }
          })), tt[pt] = Rt, () => {
            tt[pt] = Lt
          }
        } catch {
          return () => {}
        }
      }
    };

    function It(tt) {
      return tt.nodeType === tt.ELEMENT_NODE
    }

    function Qt(tt) {
      const pt = tt && "host" in tt && "mode" in tt && ot.host(tt) || null;
      return Boolean(pt && "shadowRoot" in pt && ot.shadowRoot(pt) === tt)
    }

    function Yt(tt) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(tt)
    }

    function Bt(tt) {
      try {
        const ht = tt.rules || tt.cssRules;
        if (!ht) return null;
        let Lt = tt.href;
        !Lt && tt.ownerNode && (Lt = tt.ownerNode.baseURI);
        const Rt = Array.from(ht, (tt => Dt(tt, Lt))).join("");
        return (pt = Rt).includes(" background-clip: text;") && !pt.includes(" -webkit-background-clip: text;") && (pt = pt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), pt
      } catch (ht) {
        return null
      }
      var pt
    }

    function Dt(tt, pt) {
      if (function(tt) {
          return "styleSheet" in tt
        }(tt)) {
        let pt;
        try {
          pt = Bt(tt.styleSheet) || function(tt) {
            const {
              cssText: pt
            } = tt;
            if (pt.split('"').length < 3) return pt;
            const ht = ["@import", `url(${JSON.stringify(tt.href)})`];
            return "" === tt.layerName ? ht.push("layer") : tt.layerName && ht.push(`layer(${tt.layerName})`), tt.supportsText && ht.push(`supports(${tt.supportsText})`), tt.media.length && ht.push(tt.media.mediaText), ht.join(" ") + ";"
          }(tt)
        } catch (ht) {
          pt = tt.cssText
        }
        return tt.styleSheet.href ? Ft(pt, tt.styleSheet.href) : pt
      } {
        let ht = tt.cssText;
        return function(tt) {
          return "selectorText" in tt
        }(tt) && tt.selectorText.includes(":") && (ht = function(tt) {
          const pt = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return tt.replace(pt, "$1\\$2")
        }(ht)), pt ? Ft(ht, pt) : ht
      }
    }
    class Mt {
      constructor() {
        Ut(this, "idNodeMap", new Map), Ut(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var pt;
        if (!tt) return -1;
        return (null == (pt = this.getMeta(tt)) ? void 0 : pt.id) ?? -1
      }
      Bbt(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const pt = this.getId(tt);
        this.idNodeMap.delete(pt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, pt) {
        const ht = pt.id;
        this.idNodeMap.set(ht, tt), this.nodeMetaMap.set(tt, pt)
      }
      replace(tt, pt) {
        const ht = this.Bbt(tt);
        if (ht) {
          const tt = this.nodeMetaMap.get(ht);
          tt && this.nodeMetaMap.set(pt, tt)
        }
        this.idNodeMap.set(tt, pt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Ct() {
      return new Mt
    }

    function jt(tt) {
      let {
        element: pt,
        maskInputOptions: ht,
        tagName: Lt,
        type: Rt,
        value: At,
        maskInputFn: bt
      } = tt, Ut = At || "";
      const Gt = Rt && lt(Rt);
      return (ht[Lt.toLowerCase()] || Gt && ht[Gt]) && (Ut = bt ? bt(Ut, pt) : "*".repeat(Ut.length)), Ut
    }

    function lt(tt) {
      return tt.toLowerCase()
    }
    const Xt = "__rrweb_original__";

    function st(tt) {
      const pt = tt.type;
      return tt.hasAttribute("data-rr-is-password") ? "password" : pt ? lt(pt) : null
    }

    function dt(tt, pt) {
      let ht;
      try {
        ht = new URL(tt, pt ?? window.location.href)
      } catch (Rt) {
        return null
      }
      const Lt = ht.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Lt ? void 0 : Lt[1]) ?? null
    }
    const Wt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      ut = /^(?:[a-z+]+:)?\/\//i,
      Pt = /^www\..*/i,
      gt = /^(data:)([^,]*),(.*)/i;

    function Ft(tt, pt) {
      return (tt || "").replace(Wt, ((tt, ht, Lt, Rt, At, bt) => {
        const Ut = Lt || At || bt,
          Gt = ht || Rt || "";
        if (!Ut) return tt;
        if (ut.test(Ut) || Pt.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
        if (gt.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
        if ("/" === Ut[0]) return `url(${Gt}${function(tt){let pt="";return pt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],pt=pt.split("?")[0],pt}(pt)+Ut}${Gt})`;
        const et = Ut.split("#")[0],
          kt = Ut.substring(et.length),
          mt = pt.split("#")[0].split("/"),
          Tt = et.split("/");
        mt.pop();
        for (const pt of Tt) "." !== pt && (".." === pt ? mt.pop() : mt.push(pt));
        return `url(${Gt}${mt.join("/")}${kt}${Gt})`
      }))
    }
    const nt = "(?:/\\*[^*]*\\*/)|[\\s;]",
      vt = new RegExp(`${nt}|\\b(0)px?`, "g"),
      Zt = new RegExp(nt, "g");

    function yt(tt) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.replace(Zt, "") : tt.replace(vt, "$1")
    }

    function Nt(tt, pt) {
      return function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = Array.from(pt.childNodes),
          Rt = [];
        let At = 0;
        if (Lt.length > 1 && tt && "string" === typeof tt) {
          let pt = yt(tt, ht);
          const bt = pt.length / tt.length;
          for (let Ut = 1; Ut < Lt.length; Ut++)
            if (Lt[Ut].textContent && "string" === typeof Lt[Ut].textContent) {
              const Gt = yt(Lt[Ut].textContent, ht),
                et = 100;
              let kt = 3;
              for (; kt < Gt.length && (Gt[kt].match(/[a-zA-Z0-9]/) || -1 !== Gt.indexOf(Gt.substring(0, kt), 1)); kt++);
              for (; kt < Gt.length; kt++) {
                let mt = Gt.substring(0, kt),
                  Tt = pt.split(mt),
                  Ot = -1;
                if (2 === Tt.length) Ot = Tt[0].length;
                else if (Tt.length > 2 && "" === Tt[0] && "" !== Lt[Ut - 1].textContent) Ot = pt.indexOf(mt, 1);
                else if (1 === Tt.length) {
                  if (mt = mt.substring(0, mt.length - 1), Tt = pt.split(mt), Tt.length <= 1) return Rt.push(tt), Rt;
                  kt = et + 1
                } else kt === Gt.length - 1 && (Ot = pt.indexOf(mt));
                if (Tt.length >= 2 && kt > et) {
                  const tt = Lt[Ut - 1].textContent;
                  if (tt && "string" === typeof tt) {
                    const ht = yt(tt).length;
                    Ot = pt.indexOf(mt, ht)
                  } - 1 === Ot && (Ot = Tt[0].length)
                }
                if (-1 !== Ot) {
                  let Ut = Math.floor(Ot / bt);
                  for (; Ut > 0 && Ut < tt.length;) {
                    if (At += 1, At > 50 * Lt.length) return Rt.push(tt), Rt;
                    const Gt = yt(tt.substring(0, Ut), ht);
                    if (Gt.length === Ot) {
                      Rt.push(tt.substring(0, Ut)), tt = tt.substring(Ut), pt = pt.substring(Ot);
                      break
                    }
                    Gt.length < Ot ? Ut += Math.max(1, Math.floor((Ot - Gt.length) / bt)) : Ut -= Math.max(1, Math.floor((Gt.length - Ot) * bt))
                  }
                  break
                }
              }
            }
        }
        return Rt.push(tt), Rt
      }(tt, pt).join("/* rr_split */")
    }
    let wt = 1;
    const xt = new RegExp("[^a-z0-9-_:]");

    function Ht() {
      return wt++
    }
    let Vt, ct;
    const zt = /^[^ \t\n\r\u000c]+/,
      Et = /^[, \t\n\r\u000c]+/;
    const St = new WeakMap;

    function Jt(tt, pt) {
      return pt && "" !== pt.trim() ? pp(tt, pt) : pt
    }

    function tp(tt) {
      return Boolean("svg" === tt.tagName || tt.ownerSVGElement)
    }

    function pp(tt, pt) {
      let ht = St.get(tt);
      if (ht || (ht = tt.createElement("a"), St.set(tt, ht)), pt) {
        if (pt.startsWith("blob:") || pt.startsWith("data:")) return pt
      } else pt = "";
      return ht.setAttribute("href", pt), ht.href
    }

    function hp(tt, pt, ht, Lt) {
      return Lt ? "src" === ht || "href" === ht && ("use" !== pt || "#" !== Lt[0]) || "xlink:href" === ht && "#" !== Lt[0] || "background" === ht && ["table", "td", "th"].includes(pt) ? Jt(tt, Lt) : "srcset" === ht ? function(tt, pt) {
        if ("" === pt.trim()) return pt;
        let ht = 0;

        function Lt(tt) {
          let Lt;
          const Rt = tt.exec(pt.substring(ht));
          return Rt ? (Lt = Rt[0], ht += Lt.length, Lt) : ""
        }
        const Rt = [];
        for (; Lt(Et), !(ht >= pt.length);) {
          let At = Lt(zt);
          if ("," === At.slice(-1)) At = Jt(tt, At.substring(0, At.length - 1)), Rt.push(At);
          else {
            let Lt = "";
            At = Jt(tt, At);
            let bt = !1;
            for (;;) {
              const tt = pt.charAt(ht);
              if ("" === tt) {
                Rt.push((At + Lt).trim());
                break
              }
              if (bt) ")" === tt && (bt = !1);
              else {
                if ("," === tt) {
                  ht += 1, Rt.push((At + Lt).trim());
                  break
                }
                "(" === tt && (bt = !0)
              }
              Lt += tt, ht += 1
            }
          }
        }
        return Rt.join(", ")
      }(tt, Lt) : "style" === ht ? Ft(Lt, pp(tt)) : "object" === pt && "data" === ht ? Jt(tt, Lt) : Lt : Lt
    }

    function Lp(tt, pt, ht) {
      return ["video", "audio"].includes(tt) && "autoplay" === lt(pt)
    }

    function Rp(tt, pt, ht) {
      if (!tt) return !1;
      if (tt.nodeType !== tt.ELEMENT_NODE) return !!ht && Rp(ot.parentNode(tt), pt, ht);
      for (let Lt = tt.classList.length; Lt--;) {
        const ht = tt.classList[Lt];
        if (pt.test(ht)) return !0
      }
      return !!ht && Rp(ot.parentNode(tt), pt, ht)
    }

    function Ap(tt, pt, ht, Lt) {
      let Rt;
      if (It(tt)) {
        if (Rt = tt, !ot.childNodes(Rt).length) return !1
      } else {
        if (null === ot.parentElement(tt)) return !1;
        Rt = ot.parentElement(tt)
      }
      try {
        if ("string" === typeof pt) {
          if (Lt) {
            if (Rt.closest(`.${pt}`)) return !0
          } else if (Rt.classList.contains(pt)) return !0
        } else if (Rp(Rt, pt, Lt)) return !0;
        if (ht)
          if (Lt) {
            if (Rt.closest(ht)) return !0
          } else if (Rt.matches(ht)) return !0
      } catch (At) {}
      return !1
    }

    function bp(tt, pt) {
      const {
        doc: ht,
        mirror: Lt,
        blockClass: Rt,
        blockSelector: At,
        needsMask: bt,
        inlineStylesheet: Ut,
        maskInputOptions: et = {},
        maskTextFn: kt,
        maskInputFn: mt,
        dataURLOptions: Tt = {},
        inlineImages: Ot,
        recordCanvas: rt,
        keepIframeSrcFn: ft,
        newlyAddedElement: Kt = !1,
        cssCaptured: it = !1
      } = pt, qt = function(tt, pt) {
        if (!pt.hasNode(tt)) return;
        const ht = pt.getId(tt);
        return 1 === ht ? void 0 : ht
      }(ht, Lt);
      switch (tt.nodeType) {
        case tt.DOCUMENT_NODE:
          return "CSS1Compat" !== tt.compatMode ? {
            type: Gt.Document,
            childNodes: [],
            compatMode: tt.compatMode
          } : {
            type: Gt.Document,
            childNodes: []
          };
        case tt.DOCUMENT_TYPE_NODE:
          return {
            type: Gt.DocumentType, name: tt.name, publicId: tt.publicId, systemId: tt.systemId, rootId: qt
          };
        case tt.ELEMENT_NODE:
          return function(tt, pt) {
            const {
              doc: ht,
              blockClass: Lt,
              blockSelector: Rt,
              inlineStylesheet: At,
              maskInputOptions: bt = {},
              maskInputFn: Ut,
              dataURLOptions: et = {},
              inlineImages: kt,
              recordCanvas: mt,
              keepIframeSrcFn: Tt,
              newlyAddedElement: Ot = !1,
              rootId: rt
            } = pt, ft = function(tt, pt, ht) {
              try {
                if ("string" === typeof pt) {
                  if (tt.classList.contains(pt)) return !0
                } else
                  for (let ht = tt.classList.length; ht--;) {
                    const Lt = tt.classList[ht];
                    if (pt.test(Lt)) return !0
                  }
                if (ht) return tt.matches(ht)
              } catch (Lt) {}
              return !1
            }(tt, Lt, Rt), Kt = function(tt) {
              if (tt instanceof HTMLFormElement) return "form";
              const pt = lt(tt.tagName);
              return xt.test(pt) ? "div" : pt
            }(tt);
            let it = {};
            const qt = tt.attributes.length;
            for (let Gt = 0; Gt < qt; Gt++) {
              const pt = tt.attributes[Gt];
              Lp(Kt, pt.name, pt.value) || (it[pt.name] = hp(ht, Kt, lt(pt.name), pt.value))
            }
            if ("link" === Kt && At) {
              const pt = Array.from(ht.styleSheets).find((pt => pt.href === tt.href));
              let Lt = null;
              pt && (Lt = Bt(pt)), Lt && (delete it.rel, delete it.href, it._cssText = Lt)
            }
            if ("style" === Kt && tt.sheet) {
              let pt = Bt(tt.sheet);
              pt && (tt.childNodes.length > 1 && (pt = Nt(pt, tt)), it._cssText = pt)
            }
            if (["input", "textarea", "select"].includes(Kt)) {
              const pt = tt.value,
                ht = tt.checked;
              "radio" !== it.type && "checkbox" !== it.type && "submit" !== it.type && "button" !== it.type && pt ? it.value = jt({
                element: tt,
                type: st(tt),
                tagName: Kt,
                value: pt,
                maskInputOptions: bt,
                maskInputFn: Ut
              }) : ht && (it.checked = ht)
            }
            "option" === Kt && (tt.selected && !bt.select ? it.selected = !0 : delete it.selected);
            "dialog" === Kt && tt.open && (it.rr_open_mode = tt.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Kt && mt)
              if ("2d" === tt.__context)(function(tt) {
                const pt = tt.getContext("2d");
                if (!pt) return !0;
                for (let ht = 0; ht < tt.width; ht += 50)
                  for (let Lt = 0; Lt < tt.height; Lt += 50) {
                    const Rt = pt.getImageData,
                      At = Xt in Rt ? Rt[Xt] : Rt;
                    if (new Uint32Array(At.call(pt, ht, Lt, Math.min(50, tt.width - ht), Math.min(50, tt.height - Lt)).data.buffer).some((tt => 0 !== tt))) return !1
                  }
                return !0
              })(tt) || (it.rr_dataURL = tt.toDataURL(et.type, et.quality));
              else if (!("__context" in tt)) {
              const pt = tt.toDataURL(et.type, et.quality),
                Lt = ht.createElement("canvas");
              Lt.width = tt.width, Lt.height = tt.height;
              pt !== Lt.toDataURL(et.type, et.quality) && (it.rr_dataURL = pt)
            }
            if ("img" === Kt && kt) {
              Vt || (Vt = ht.createElement("canvas"), ct = Vt.getContext("2d"));
              const pt = tt,
                Lt = pt.currentSrc || pt.getAttribute("src") || "<unknown-src>",
                Rt = pt.crossOrigin,
                At = () => {
                  pt.removeEventListener("load", At);
                  try {
                    Vt.width = pt.naturalWidth, Vt.height = pt.naturalHeight, ct.drawImage(pt, 0, 0), it.rr_dataURL = Vt.toDataURL(et.type, et.quality)
                  } catch (tt) {
                    if ("anonymous" !== pt.crossOrigin) return pt.crossOrigin = "anonymous", void(pt.complete && 0 !== pt.naturalWidth ? At() : pt.addEventListener("load", At));
                    console.warn(`Cannot inline img src=${Lt}! Error: ${tt}`)
                  }
                  "anonymous" === pt.crossOrigin && (Rt ? it.crossOrigin = Rt : pt.removeAttribute("crossorigin"))
                };
              pt.complete && 0 !== pt.naturalWidth ? At() : pt.addEventListener("load", At)
            }
            if (["audio", "video"].includes(Kt)) {
              const pt = it;
              pt.rr_mediaState = tt.paused ? "paused" : "played", pt.rr_mediaCurrentTime = tt.currentTime, pt.rr_mediaPlaybackRate = tt.playbackRate, pt.rr_mediaMuted = tt.muted, pt.rr_mediaLoop = tt.loop, pt.rr_mediaVolume = tt.volume
            }
            Ot || (tt.scrollLeft && (it.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (it.rr_scrollTop = tt.scrollTop));
            if (ft) {
              const {
                width: pt,
                height: ht
              } = tt.getBoundingClientRect();
              it = {
                class: it.class,
                rr_width: `${pt}px`,
                rr_height: `${ht}px`
              }
            }
            "iframe" !== Kt || Tt(it.src) || (tt.contentDocument || (it.rr_src = it.src), delete it.src);
            let ot;
            try {
              customElements.get(Kt) && (ot = !0)
            } catch (It) {}
            return {
              type: Gt.Element,
              tagName: Kt,
              attributes: it,
              childNodes: [],
              isSVG: tp(tt) || void 0,
              needBlock: ft,
              rootId: rt,
              isCustom: ot
            }
          }(tt, {
            doc: ht,
            blockClass: Rt,
            blockSelector: At,
            inlineStylesheet: Ut,
            maskInputOptions: et,
            maskInputFn: mt,
            dataURLOptions: Tt,
            inlineImages: Ot,
            recordCanvas: rt,
            keepIframeSrcFn: ft,
            newlyAddedElement: Kt,
            rootId: qt
          });
        case tt.TEXT_NODE:
          return function(tt, pt) {
            const {
              needsMask: ht,
              maskTextFn: Lt,
              rootId: Rt,
              cssCaptured: At
            } = pt, bt = ot.parentNode(tt), Ut = bt && bt.tagName;
            let et = "";
            const kt = "STYLE" === Ut || void 0,
              mt = "SCRIPT" === Ut || void 0;
            mt ? et = "SCRIPT_PLACEHOLDER" : At || (et = ot.textContent(tt), kt && et && (et = Ft(et, pp(pt.doc))));
            !kt && !mt && et && ht && (et = Lt ? Lt(et, ot.parentElement(tt)) : et.replace(/[\S]/g, "*"));
            return {
              type: Gt.Text,
              textContent: et || "",
              rootId: Rt
            }
          }(tt, {
            doc: ht,
            needsMask: bt,
            maskTextFn: kt,
            rootId: qt,
            cssCaptured: it
          });
        case tt.CDATA_SECTION_NODE:
          return {
            type: Gt.CDATA, textContent: "", rootId: qt
          };
        case tt.COMMENT_NODE:
          return {
            type: Gt.Comment, textContent: ot.textContent(tt) || "", rootId: qt
          };
        default:
          return !1
      }
    }

    function Up(tt) {
      return void 0 === tt || null === tt ? "" : tt.toLowerCase()
    }

    function Gp(tt) {
      return !0 === tt || "all" === tt ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === tt,
        headMetaDescKeywords: "all" === tt,
        headTitleMutations: "all" === tt
      } : tt || {}
    }

    function ep(tt, pt) {
      const {
        doc: ht,
        mirror: Lt,
        blockClass: Rt,
        blockSelector: At,
        maskTextClass: bt,
        maskTextSelector: Ut,
        skipChild: et = !1,
        inlineStylesheet: kt = !0,
        maskInputOptions: mt = {},
        maskTextFn: Tt,
        maskInputFn: Ot,
        slimDOMOptions: rt,
        dataURLOptions: ft = {},
        inlineImages: Kt = !1,
        recordCanvas: it = !1,
        onSerialize: qt,
        onIframeLoad: Bt,
        iframeLoadTimeout: Dt = 5e3,
        onStylesheetLoad: Mt,
        stylesheetLoadTimeout: Ct = 5e3,
        keepIframeSrcFn: jt = () => !1,
        newlyAddedElement: lt = !1,
        cssCaptured: Xt = !1
      } = pt;
      let {
        needsMask: st
      } = pt, {
        preserveWhiteSpace: Wt = !0
      } = pt;
      if (!st) {
        st = Ap(tt, bt, Ut, void 0 === st)
      }
      const ut = bp(tt, {
        doc: ht,
        mirror: Lt,
        blockClass: Rt,
        blockSelector: At,
        needsMask: st,
        inlineStylesheet: kt,
        maskInputOptions: mt,
        maskTextFn: Tt,
        maskInputFn: Ot,
        dataURLOptions: ft,
        inlineImages: Kt,
        recordCanvas: it,
        keepIframeSrcFn: jt,
        newlyAddedElement: lt,
        cssCaptured: Xt
      });
      if (!ut) return console.warn(tt, "not serialized"), null;
      let Pt;
      Pt = Lt.hasNode(tt) ? Lt.getId(tt) : function(tt, pt) {
        if (pt.comment && tt.type === Gt.Comment) return !0;
        if (tt.type === Gt.Element) {
          if (pt.script && ("script" === tt.tagName || "link" === tt.tagName && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === tt.tagName && "prefetch" === tt.attributes.rel && "string" === typeof tt.attributes.href && "js" === dt(tt.attributes.href))) return !0;
          if (pt.headFavicon && ("link" === tt.tagName && "shortcut icon" === tt.attributes.rel || "meta" === tt.tagName && (Up(tt.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Up(tt.attributes.name) || "icon" === Up(tt.attributes.rel) || "apple-touch-icon" === Up(tt.attributes.rel) || "shortcut icon" === Up(tt.attributes.rel)))) return !0;
          if ("meta" === tt.tagName) {
            if (pt.headMetaDescKeywords && Up(tt.attributes.name).match(/^description|keywords$/)) return !0;
            if (pt.headMetaSocial && (Up(tt.attributes.property).match(/^(og|twitter|fb):/) || Up(tt.attributes.name).match(/^(og|twitter):/) || "pinterest" === Up(tt.attributes.name))) return !0;
            if (pt.headMetaRobots && ("robots" === Up(tt.attributes.name) || "googlebot" === Up(tt.attributes.name) || "bingbot" === Up(tt.attributes.name))) return !0;
            if (pt.headMetaHttpEquiv && void 0 !== tt.attributes["http-equiv"]) return !0;
            if (pt.headMetaAuthorship && ("author" === Up(tt.attributes.name) || "generator" === Up(tt.attributes.name) || "framework" === Up(tt.attributes.name) || "publisher" === Up(tt.attributes.name) || "progid" === Up(tt.attributes.name) || Up(tt.attributes.property).match(/^article:/) || Up(tt.attributes.property).match(/^product:/))) return !0;
            if (pt.headMetaVerification && ("google-site-verification" === Up(tt.attributes.name) || "yandex-verification" === Up(tt.attributes.name) || "csrf-token" === Up(tt.attributes.name) || "p:domain_verify" === Up(tt.attributes.name) || "verify-v1" === Up(tt.attributes.name) || "verification" === Up(tt.attributes.name) || "shopify-checkout-api-token" === Up(tt.attributes.name))) return !0
          }
        }
        return !1
      }(ut, rt) || !Wt && ut.type === Gt.Text && !ut.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ht();
      const gt = Object.assign(ut, {
        id: Pt
      });
      if (Lt.add(tt, gt), -2 === Pt) return null;
      qt && qt(tt);
      let Ft = !et;
      if (gt.type === Gt.Element) {
        Ft = Ft && !gt.needBlock, delete gt.needBlock;
        const pt = ot.shadowRoot(tt);
        pt && Yt(pt) && (gt.isShadowHost = !0)
      }
      if ((gt.type === Gt.Document || gt.type === Gt.Element) && Ft) {
        rt.headWhitespace && gt.type === Gt.Element && "head" === gt.tagName && (Wt = !1);
        const pt = {
          doc: ht,
          mirror: Lt,
          blockClass: Rt,
          blockSelector: At,
          needsMask: st,
          maskTextClass: bt,
          maskTextSelector: Ut,
          skipChild: et,
          inlineStylesheet: kt,
          maskInputOptions: mt,
          maskTextFn: Tt,
          maskInputFn: Ot,
          slimDOMOptions: rt,
          dataURLOptions: ft,
          inlineImages: Kt,
          recordCanvas: it,
          preserveWhiteSpace: Wt,
          onSerialize: qt,
          onIframeLoad: Bt,
          iframeLoadTimeout: Dt,
          onStylesheetLoad: Mt,
          stylesheetLoadTimeout: Ct,
          keepIframeSrcFn: jt,
          cssCaptured: !1
        };
        if (gt.type === Gt.Element && "textarea" === gt.tagName && void 0 !== gt.attributes.value);
        else {
          gt.type === Gt.Element && void 0 !== gt.attributes._cssText && "string" === typeof gt.attributes._cssText && (pt.cssCaptured = !0);
          for (const ht of Array.from(ot.childNodes(tt))) {
            const tt = ep(ht, pt);
            tt && gt.childNodes.push(tt)
          }
        }
        let Qt = null;
        if (It(tt) && (Qt = ot.shadowRoot(tt)))
          for (const tt of Array.from(ot.childNodes(Qt))) {
            const ht = ep(tt, pt);
            ht && (Yt(Qt) && (ht.isShadow = !0), gt.childNodes.push(ht))
          }
      }
      const nt = ot.parentNode(tt);
      return nt && Qt(nt) && Yt(nt) && (gt.isShadow = !0), gt.type === Gt.Element && "iframe" === gt.tagName && function(tt, pt, ht) {
        const Lt = tt.contentWindow;
        if (!Lt) return;
        let Rt, At = !1;
        try {
          Rt = Lt.document.readyState
        } catch (Ut) {
          return
        }
        if ("complete" !== Rt) {
          const Lt = setTimeout((() => {
            At || (pt(), At = !0)
          }), ht);
          return void tt.addEventListener("load", (() => {
            clearTimeout(Lt), At = !0, pt()
          }))
        }
        const bt = "about:blank";
        if (Lt.location.href !== bt || tt.src === bt || "" === tt.src) return setTimeout(pt, 0), tt.addEventListener("load", pt);
        tt.addEventListener("load", pt)
      }(tt, (() => {
        const pt = tt.contentDocument;
        if (pt && Bt) {
          const ht = ep(pt, {
            doc: pt,
            mirror: Lt,
            blockClass: Rt,
            blockSelector: At,
            needsMask: st,
            maskTextClass: bt,
            maskTextSelector: Ut,
            skipChild: !1,
            inlineStylesheet: kt,
            maskInputOptions: mt,
            maskTextFn: Tt,
            maskInputFn: Ot,
            slimDOMOptions: rt,
            dataURLOptions: ft,
            inlineImages: Kt,
            recordCanvas: it,
            preserveWhiteSpace: Wt,
            onSerialize: qt,
            onIframeLoad: Bt,
            iframeLoadTimeout: Dt,
            onStylesheetLoad: Mt,
            stylesheetLoadTimeout: Ct,
            keepIframeSrcFn: jt
          });
          ht && Bt(tt, ht)
        }
      }), Dt), gt.type === Gt.Element && "link" === gt.tagName && "string" === typeof gt.attributes.rel && ("stylesheet" === gt.attributes.rel || "preload" === gt.attributes.rel && "string" === typeof gt.attributes.href && "css" === dt(gt.attributes.href)) && function(tt, pt, ht) {
        let Lt, Rt = !1;
        try {
          Lt = tt.sheet
        } catch (bt) {
          return
        }
        if (Lt) return;
        const At = setTimeout((() => {
          Rt || (pt(), Rt = !0)
        }), ht);
        tt.addEventListener("load", (() => {
          clearTimeout(At), Rt = !0, pt()
        }))
      }(tt, (() => {
        if (Mt) {
          const pt = ep(tt, {
            doc: ht,
            mirror: Lt,
            blockClass: Rt,
            blockSelector: At,
            needsMask: st,
            maskTextClass: bt,
            maskTextSelector: Ut,
            skipChild: !1,
            inlineStylesheet: kt,
            maskInputOptions: mt,
            maskTextFn: Tt,
            maskInputFn: Ot,
            slimDOMOptions: rt,
            dataURLOptions: ft,
            inlineImages: Kt,
            recordCanvas: it,
            preserveWhiteSpace: Wt,
            onSerialize: qt,
            onIframeLoad: Bt,
            iframeLoadTimeout: Dt,
            onStylesheetLoad: Mt,
            stylesheetLoadTimeout: Ct,
            keepIframeSrcFn: jt
          });
          pt && Mt(tt, pt)
        }
      }), Ct), gt
    }
    const kp = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      mp = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(tt) {
            tt.params.match(kp) && (tt.params = tt.params.replace(kp, "$1-$2"))
          }
        })
      },
      Tp = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const tt = [];
          return {
            Rule: function(pt) {
              -1 === tt.indexOf(pt) && (tt.push(pt), pt.selectors.forEach((function(tt) {
                tt.includes(":hover") && (pt.selector += ",\n" + tt.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Op(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }

    function rp(tt) {
      if (tt.__esModule) return tt;
      var pt = tt.default;
      if ("function" == typeof pt) {
        var ht = function tt() {
          return this instanceof tt ? Reflect.construct(pt, arguments, this.constructor) : pt.apply(this, arguments)
        };
        ht.prototype = pt.prototype
      } else ht = {};
      return Object.defineProperty(ht, "__esModule", {
        value: !0
      }), Object.keys(tt).forEach((function(pt) {
        var Lt = Object.getOwnPropertyDescriptor(tt, pt);
        Object.defineProperty(ht, pt, Lt.get ? Lt : {
          enumerable: !0,
          get: function() {
            return tt[pt]
          }
        })
      })), ht
    }
    var fp, Kp = {
      exports: {}
    };

    function ip() {
      if (fp) return Kp.exports;
      fp = 1;
      var tt = String,
        pt = function() {
          return {
            isColorSupported: !1,
            reset: tt,
            bold: tt,
            dim: tt,
            italic: tt,
            underline: tt,
            inverse: tt,
            hidden: tt,
            strikethrough: tt,
            black: tt,
            red: tt,
            green: tt,
            yellow: tt,
            blue: tt,
            magenta: tt,
            cyan: tt,
            white: tt,
            gray: tt,
            bgBlack: tt,
            bgRed: tt,
            bgGreen: tt,
            bgYellow: tt,
            bgBlue: tt,
            bgMagenta: tt,
            bgCyan: tt,
            bgWhite: tt
          }
        };
      return Kp.exports = pt(), Kp.exports.createColors = pt, Kp.exports
    }
    const qp = rp(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var op, Ip;

    function Qp() {
      if (Ip) return op;
      Ip = 1;
      let tt = ip(),
        pt = qp;
      class ht extends Error {
        constructor(tt, pt, Lt, Rt, At, bt) {
          super(tt), this.name = "CssSyntaxError", this.reason = tt, At && (this.file = At), Rt && (this.source = Rt), bt && (this.plugin = bt), "undefined" !== typeof pt && "undefined" !== typeof Lt && ("number" === typeof pt ? (this.line = pt, this.column = Lt) : (this.line = pt.line, this.column = pt.column, this.endLine = Lt.line, this.endColumn = Lt.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, ht)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(ht) {
          if (!this.source) return "";
          let Lt = this.source;
          null == ht && (ht = tt.isColorSupported), pt && ht && (Lt = pt(Lt));
          let Rt, At, bt = Lt.split(/\r?\n/),
            Ut = Math.max(this.line - 3, 0),
            Gt = Math.min(this.line + 2, bt.length),
            et = String(Gt).length;
          if (ht) {
            let {
              bold: pt,
              gray: ht,
              red: Lt
            } = tt.createColors(!0);
            Rt = tt => pt(Lt(tt)), At = tt => ht(tt)
          } else Rt = At = tt => tt;
          return bt.slice(Ut, Gt).map(((tt, pt) => {
            let ht = Ut + 1 + pt,
              Lt = " " + (" " + ht).slice(-et) + " | ";
            if (ht === this.line) {
              let pt = At(Lt.replace(/\d/g, " ")) + tt.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Rt(">") + At(Lt) + tt + "\n " + pt + Rt("^")
            }
            return " " + At(Lt) + tt
          })).join("\n")
        }
        toString() {
          let tt = this.showSourceCode();
          return tt && (tt = "\n\n" + tt + "\n"), this.name + ": " + this.message + tt
        }
      }
      return op = ht, ht.default = ht, op
    }
    var Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh = {};

    function Mh() {
      return Yp || (Yp = 1, Dh.isClean = Symbol("isClean"), Dh.my = Symbol("my")), Dh
    }

    function Ch() {
      if (Dp) return Bp;
      Dp = 1;
      const tt = {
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
      class pt {
        constructor(tt) {
          this.builder = tt
        }
        atrule(tt, pt) {
          let ht = "@" + tt.name,
            Lt = tt.params ? this.rawValue(tt, "params") : "";
          if ("undefined" !== typeof tt.raws.afterName ? ht += tt.raws.afterName : Lt && (ht += " "), tt.nodes) this.block(tt, ht + Lt);
          else {
            let Rt = (tt.raws.between || "") + (pt ? ";" : "");
            this.builder(ht + Lt + Rt, tt)
          }
        }
        beforeAfter(tt, pt) {
          let ht;
          ht = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === pt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
          let Lt = tt.parent,
            Rt = 0;
          for (; Lt && "root" !== Lt.type;) Rt += 1, Lt = Lt.parent;
          if (ht.includes("\n")) {
            let pt = this.raw(tt, null, "indent");
            if (pt.length)
              for (let tt = 0; tt < Rt; tt++) ht += pt
          }
          return ht
        }
        block(tt, pt) {
          let ht, Lt = this.raw(tt, "between", "beforeOpen");
          this.builder(pt + Lt + "{", tt, "start"), tt.nodes && tt.nodes.length ? (this.body(tt), ht = this.raw(tt, "after")) : ht = this.raw(tt, "after", "emptyBody"), ht && this.builder(ht), this.builder("}", tt, "end")
        }
        body(tt) {
          let pt = tt.nodes.length - 1;
          for (; pt > 0 && "comment" === tt.nodes[pt].type;) pt -= 1;
          let ht = this.raw(tt, "semicolon");
          for (let Lt = 0; Lt < tt.nodes.length; Lt++) {
            let Rt = tt.nodes[Lt],
              At = this.raw(Rt, "before");
            At && this.builder(At), this.stringify(Rt, pt !== Lt || ht)
          }
        }
        comment(tt) {
          let pt = this.raw(tt, "left", "commentLeft"),
            ht = this.raw(tt, "right", "commentRight");
          this.builder("/*" + pt + tt.text + ht + "*/", tt)
        }
        decl(tt, pt) {
          let ht = this.raw(tt, "between", "colon"),
            Lt = tt.prop + ht + this.rawValue(tt, "value");
          tt.important && (Lt += tt.raws.important || " !important"), pt && (Lt += ";"), this.builder(Lt, tt)
        }
        document(tt) {
          this.body(tt)
        }
        raw(pt, ht, Lt) {
          let Rt;
          if (Lt || (Lt = ht), ht && (Rt = pt.raws[ht], "undefined" !== typeof Rt)) return Rt;
          let At = pt.parent;
          if ("before" === Lt) {
            if (!At || "root" === At.type && At.first === pt) return "";
            if (At && "document" === At.type) return ""
          }
          if (!At) return tt[Lt];
          let bt = pt.root();
          if (bt.rawCache || (bt.rawCache = {}), "undefined" !== typeof bt.rawCache[Lt]) return bt.rawCache[Lt];
          if ("before" === Lt || "after" === Lt) return this.beforeAfter(pt, Lt);
          {
            let tt = "raw" + ((Ut = Lt)[0].toUpperCase() + Ut.slice(1));
            this[tt] ? Rt = this[tt](bt, pt) : bt.walk((tt => {
              if (Rt = tt.raws[ht], "undefined" !== typeof Rt) return !1
            }))
          }
          var Ut;
          return "undefined" === typeof Rt && (Rt = tt[Lt]), bt.rawCache[Lt] = Rt, Rt
        }
        rawBeforeClose(tt) {
          let pt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return pt = tt.raws.after, pt.includes("\n") && (pt = pt.replace(/[^\n]+$/, "")), !1
          })), pt && (pt = pt.replace(/\S/g, "")), pt
        }
        rawBeforeComment(tt, pt) {
          let ht;
          return tt.walkComments((tt => {
            if ("undefined" !== typeof tt.raws.before) return ht = tt.raws.before, ht.includes("\n") && (ht = ht.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ht ? ht = this.raw(pt, null, "beforeDecl") : ht && (ht = ht.replace(/\S/g, "")), ht
        }
        rawBeforeDecl(tt, pt) {
          let ht;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.before) return ht = tt.raws.before, ht.includes("\n") && (ht = ht.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ht ? ht = this.raw(pt, null, "beforeRule") : ht && (ht = ht.replace(/\S/g, "")), ht
        }
        rawBeforeOpen(tt) {
          let pt;
          return tt.walk((tt => {
            if ("decl" !== tt.type && (pt = tt.raws.between, "undefined" !== typeof pt)) return !1
          })), pt
        }
        rawBeforeRule(tt) {
          let pt;
          return tt.walk((ht => {
            if (ht.nodes && (ht.parent !== tt || tt.first !== ht) && "undefined" !== typeof ht.raws.before) return pt = ht.raws.before, pt.includes("\n") && (pt = pt.replace(/[^\n]+$/, "")), !1
          })), pt && (pt = pt.replace(/\S/g, "")), pt
        }
        rawColon(tt) {
          let pt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.between) return pt = tt.raws.between.replace(/[^\s:]/g, ""), !1
          })), pt
        }
        rawEmptyBody(tt) {
          let pt;
          return tt.walk((tt => {
            if (tt.nodes && 0 === tt.nodes.length && (pt = tt.raws.after, "undefined" !== typeof pt)) return !1
          })), pt
        }
        rawIndent(tt) {
          if (tt.raws.indent) return tt.raws.indent;
          let pt;
          return tt.walk((ht => {
            let Lt = ht.parent;
            if (Lt && Lt !== tt && Lt.parent && Lt.parent === tt && "undefined" !== typeof ht.raws.before) {
              let tt = ht.raws.before.split("\n");
              return pt = tt[tt.length - 1], pt = pt.replace(/\S/g, ""), !1
            }
          })), pt
        }
        rawSemicolon(tt) {
          let pt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length && "decl" === tt.last.type && (pt = tt.raws.semicolon, "undefined" !== typeof pt)) return !1
          })), pt
        }
        rawValue(tt, pt) {
          let ht = tt[pt],
            Lt = tt.raws[pt];
          return Lt && Lt.value === ht ? Lt.raw : ht
        }
        root(tt) {
          this.body(tt), tt.raws.after && this.builder(tt.raws.after)
        }
        rule(tt) {
          this.block(tt, this.rawValue(tt, "selector")), tt.raws.ownSemicolon && this.builder(tt.raws.ownSemicolon, tt, "end")
        }
        stringify(tt, pt) {
          if (!this[tt.type]) throw new Error("Unknown AST node type " + tt.type + ". Maybe you need to change PostCSS stringifier.");
          this[tt.type](tt, pt)
        }
      }
      return Bp = pt, pt.default = pt, Bp
    }

    function jh() {
      if (Cp) return Mp;
      Cp = 1;
      let tt = Ch();

      function pt(pt, ht) {
        new tt(ht).stringify(pt)
      }
      return Mp = pt, pt.default = pt, Mp
    }

    function lh() {
      if (lp) return jp;
      lp = 1;
      let {
        isClean: tt,
        my: pt
      } = Mh(), ht = Qp(), Lt = Ch(), Rt = jh();

      function At(tt, pt) {
        let ht = new tt.constructor;
        for (let Lt in tt) {
          if (!Object.prototype.hasOwnProperty.call(tt, Lt)) continue;
          if ("proxyCache" === Lt) continue;
          let Rt = tt[Lt],
            bt = typeof Rt;
          "parent" === Lt && "object" === bt ? pt && (ht[Lt] = pt) : "source" === Lt ? ht[Lt] = Rt : Array.isArray(Rt) ? ht[Lt] = Rt.map((tt => At(tt, ht))) : ("object" === bt && null !== Rt && (Rt = At(Rt)), ht[Lt] = Rt)
        }
        return ht
      }
      class bt {
        constructor() {
          let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[tt] = !1, this[pt] = !0;
          for (let tt in ht)
            if ("nodes" === tt) {
              this.nodes = [];
              for (let pt of ht[tt]) "function" === typeof pt.clone ? this.append(pt.clone()) : this.append(pt)
            } else this[tt] = ht[tt]
        }
        addToError(tt) {
          if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
            let pt = this.source;
            tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${pt.input.from}:${pt.start.line}:${pt.start.column}$&`)
          }
          return tt
        }
        after(tt) {
          return this.parent.insertAfter(this, tt), this
        }
        assign() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let pt in tt) this[pt] = tt[pt];
          return this
        }
        before(tt) {
          return this.parent.insertBefore(this, tt), this
        }
        cleanRaws(tt) {
          delete this.raws.before, delete this.raws.after, tt || delete this.raws.between
        }
        clone() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pt = At(this);
          for (let ht in tt) pt[ht] = tt[ht];
          return pt
        }
        cloneAfter() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pt = this.clone(tt);
          return this.parent.insertAfter(this, pt), pt
        }
        cloneBefore() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pt = this.clone(tt);
          return this.parent.insertBefore(this, pt), pt
        }
        error(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: ht,
              start: Lt
            } = this.rangeBy(pt);
            return this.source.input.error(tt, {
              column: Lt.column,
              line: Lt.line
            }, {
              column: ht.column,
              line: ht.line
            }, pt)
          }
          return new ht(tt)
        }
        getProxyProcessor() {
          return {
            get: (tt, pt) => "proxyOf" === pt ? tt : "root" === pt ? () => tt.root().toProxy() : tt[pt],
            set: (tt, pt, ht) => (tt[pt] === ht || (tt[pt] = ht, "prop" !== pt && "value" !== pt && "name" !== pt && "params" !== pt && "important" !== pt && "text" !== pt || tt.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[tt]) {
            this[tt] = !1;
            let pt = this;
            for (; pt = pt.parent;) pt[tt] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt + 1]
        }
        positionBy(tt, pt) {
          let ht = this.source.start;
          if (tt.index) ht = this.positionInside(tt.index, pt);
          else if (tt.word) {
            let Lt = (pt = this.toString()).indexOf(tt.word); - 1 !== Lt && (ht = this.positionInside(Lt, pt))
          }
          return ht
        }
        positionInside(tt, pt) {
          let ht = pt || this.toString(),
            Lt = this.source.start.column,
            Rt = this.source.start.line;
          for (let At = 0; At < tt; At++) "\n" === ht[At] ? (Lt = 1, Rt += 1) : Lt += 1;
          return {
            column: Lt,
            line: Rt
          }
        }
        prev() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt - 1]
        }
        rangeBy(tt) {
          let pt = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            ht = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: pt.column + 1,
              line: pt.line
            };
          if (tt.word) {
            let Lt = this.toString(),
              Rt = Lt.indexOf(tt.word); - 1 !== Rt && (pt = this.positionInside(Rt, Lt), ht = this.positionInside(Rt + tt.word.length, Lt))
          } else tt.start ? pt = {
            column: tt.start.column,
            line: tt.start.line
          } : tt.index && (pt = this.positionInside(tt.index)), tt.end ? ht = {
            column: tt.end.column,
            line: tt.end.line
          } : "number" === typeof tt.endIndex ? ht = this.positionInside(tt.endIndex) : tt.index && (ht = this.positionInside(tt.index + 1));
          return (ht.line < pt.line || ht.line === pt.line && ht.column <= pt.column) && (ht = {
            column: pt.column + 1,
            line: pt.line
          }), {
            end: ht,
            start: pt
          }
        }
        raw(tt, pt) {
          return (new Lt).raw(this, tt, pt)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Lt = this,
              Rt = !1;
            for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
            for (let tt of pt) tt === this ? Rt = !0 : Rt ? (this.parent.insertAfter(Lt, tt), Lt = tt) : this.parent.insertBefore(Lt, tt);
            Rt || this.remove()
          }
          return this
        }
        root() {
          let tt = this;
          for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
          return tt
        }
        toJSON(tt, pt) {
          let ht = {},
            Lt = null == pt;
          pt = pt || new Map;
          let Rt = 0;
          for (let At in this) {
            if (!Object.prototype.hasOwnProperty.call(this, At)) continue;
            if ("parent" === At || "proxyCache" === At) continue;
            let tt = this[At];
            if (Array.isArray(tt)) ht[At] = tt.map((tt => "object" === typeof tt && tt.toJSON ? tt.toJSON(null, pt) : tt));
            else if ("object" === typeof tt && tt.toJSON) ht[At] = tt.toJSON(null, pt);
            else if ("source" === At) {
              let Lt = pt.get(tt.input);
              null == Lt && (Lt = Rt, pt.set(tt.input, Rt), Rt++), ht[At] = {
                end: tt.end,
                inputId: Lt,
                start: tt.start
              }
            } else ht[At] = tt
          }
          return Lt && (ht.inputs = [...pt.keys()].map((tt => tt.toJSON()))), ht
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt;
          tt.stringify && (tt = tt.stringify);
          let pt = "";
          return tt(this, (tt => {
            pt += tt
          })), pt
        }
        warn(tt, pt, ht) {
          let Lt = {
            node: this
          };
          for (let Rt in ht) Lt[Rt] = ht[Rt];
          return tt.warn(pt, Lt)
        }
        get proxyOf() {
          return this
        }
      }
      return jp = bt, bt.default = bt, jp
    }

    function Xh() {
      if (sp) return Xp;
      sp = 1;
      let tt = lh();
      class pt extends tt {
        constructor(tt) {
          tt && "undefined" !== typeof tt.value && "string" !== typeof tt.value && (tt = {
            ...tt,
            value: String(tt.value)
          }), super(tt), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Xp = pt, pt.default = pt, Xp
    }

    function sh() {
      if (Wp) return dp;
      Wp = 1;
      return dp = {
        nanoid: function() {
          let tt = "",
            pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; pt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return tt
        },
        customAlphabet: function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let ht = "",
              Lt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pt;
            for (; Lt--;) ht += tt[Math.random() * tt.length | 0];
            return ht
          }
        }
      }, dp
    }

    function dh() {
      if (gp) return Pp;
      gp = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: pt
      } = qp, {
        existsSync: ht,
        readFileSync: Lt
      } = qp, {
        dirname: Rt,
        join: At
      } = qp;
      class bt {
        constructor(tt, pt) {
          if (!1 === pt.map) return;
          this.loadAnnotation(tt), this.inline = this.startWith(this.annotation, "data:");
          let ht = pt.map ? pt.map.prev : void 0,
            Lt = this.loadMap(pt.from, ht);
          !this.mapFile && pt.from && (this.mapFile = pt.from), this.mapFile && (this.root = Rt(this.mapFile)), Lt && (this.text = Lt)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new tt(this.text)), this.consumerCache
        }
        decodeInline(tt) {
          if (/^data:application\/json;charset=utf-?8,/.test(tt) || /^data:application\/json,/.test(tt)) return decodeURIComponent(tt.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(tt) || /^data:application\/json;base64,/.test(tt)) return pt = tt.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(pt, "base64").toString() : window.atob(pt);
          var pt;
          let ht = tt.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + ht)
        }
        getAnnotationURL(tt) {
          return tt.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(tt) {
          return "object" === typeof tt && ("string" === typeof tt.mappings || "string" === typeof tt._mappings || Array.isArray(tt.sections))
        }
        loadAnnotation(tt) {
          let pt = tt.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!pt) return;
          let ht = tt.lastIndexOf(pt.pop()),
            Lt = tt.indexOf("*/", ht);
          ht > -1 && Lt > -1 && (this.annotation = this.getAnnotationURL(tt.substring(ht, Lt)))
        }
        loadFile(tt) {
          if (this.root = Rt(tt), ht(tt)) return this.mapFile = tt, Lt(tt, "utf-8").toString().trim()
        }
        loadMap(ht, Lt) {
          if (!1 === Lt) return !1;
          if (Lt) {
            if ("string" === typeof Lt) return Lt;
            if ("function" !== typeof Lt) {
              if (Lt instanceof tt) return pt.fromSourceMap(Lt).toString();
              if (Lt instanceof pt) return Lt.toString();
              if (this.isMap(Lt)) return JSON.stringify(Lt);
              throw new Error("Unsupported previous source map format: " + Lt.toString())
            } {
              let tt = Lt(ht);
              if (tt) {
                let pt = this.loadFile(tt);
                if (!pt) throw new Error("Unable to load previous source map: " + tt.toString());
                return pt
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let tt = this.annotation;
              return ht && (tt = At(Rt(ht), tt)), this.loadFile(tt)
            }
          }
        }
        startWith(tt, pt) {
          return !!tt && tt.substr(0, pt.length) === pt
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Pp = bt, bt.default = bt, Pp
    }

    function Wh() {
      if (np) return Fp;
      np = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: pt
      } = qp, {
        fileURLToPath: ht,
        pathToFileURL: Lt
      } = qp, {
        isAbsolute: Rt,
        resolve: At
      } = qp, {
        nanoid: bt
      } = sh(), Ut = qp, Gt = Qp(), et = dh(), kt = Symbol("fromOffsetCache"), mt = Boolean(tt && pt), Tt = Boolean(At && Rt);
      class Ot {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === tt || "undefined" === typeof tt || "object" === typeof tt && !tt.toString) throw new Error(`PostCSS received ${tt} instead of CSS string`);
          if (this.css = tt.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, pt.from && (!Tt || /^\w+:\/\//.test(pt.from) || Rt(pt.from) ? this.file = pt.from : this.file = At(pt.from)), Tt && mt) {
            let tt = new et(this.css, pt);
            if (tt.text) {
              this.map = tt;
              let pt = tt.consumer().file;
              !this.file && pt && (this.file = this.mapResolve(pt))
            }
          }
          this.file || (this.id = "<input css " + bt(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(tt, pt, ht) {
          let Rt, At, bt, Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (pt && "object" === typeof pt) {
            let tt = pt,
              Lt = ht;
            if ("number" === typeof tt.offset) {
              let Lt = this.fromOffset(tt.offset);
              pt = Lt.line, ht = Lt.col
            } else pt = tt.line, ht = tt.column;
            if ("number" === typeof Lt.offset) {
              let tt = this.fromOffset(Lt.offset);
              At = tt.line, bt = tt.col
            } else At = Lt.line, bt = Lt.column
          } else if (!ht) {
            let tt = this.fromOffset(pt);
            pt = tt.line, ht = tt.col
          }
          let et = this.origin(pt, ht, At, bt);
          return Rt = et ? new Gt(tt, void 0 === et.endLine ? et.line : {
            column: et.column,
            line: et.line
          }, void 0 === et.endLine ? et.column : {
            column: et.endColumn,
            line: et.endLine
          }, et.source, et.file, Ut.plugin) : new Gt(tt, void 0 === At ? pt : {
            column: ht,
            line: pt
          }, void 0 === At ? ht : {
            column: bt,
            line: At
          }, this.css, this.file, Ut.plugin), Rt.input = {
            column: ht,
            endColumn: bt,
            endLine: At,
            line: pt,
            source: this.css
          }, this.file && (Lt && (Rt.input.url = Lt(this.file).toString()), Rt.input.file = this.file), Rt
        }
        fromOffset(tt) {
          let pt, ht;
          if (this[kt]) ht = this[kt];
          else {
            let tt = this.css.split("\n");
            ht = new Array(tt.length);
            let pt = 0;
            for (let Lt = 0, Rt = tt.length; Lt < Rt; Lt++) ht[Lt] = pt, pt += tt[Lt].length + 1;
            this[kt] = ht
          }
          pt = ht[ht.length - 1];
          let Lt = 0;
          if (tt >= pt) Lt = ht.length - 1;
          else {
            let pt, Rt = ht.length - 2;
            for (; Lt < Rt;)
              if (pt = Lt + (Rt - Lt >> 1), tt < ht[pt]) Rt = pt - 1;
              else {
                if (!(tt >= ht[pt + 1])) {
                  Lt = pt;
                  break
                }
                Lt = pt + 1
              }
          }
          return {
            col: tt - ht[Lt] + 1,
            line: Lt + 1
          }
        }
        mapResolve(tt) {
          return /^\w+:\/\//.test(tt) ? tt : At(this.map.consumer().sourceRoot || this.map.root || ".", tt)
        }
        origin(tt, pt, At, bt) {
          if (!this.map) return !1;
          let Ut, Gt, et = this.map.consumer(),
            kt = et.originalPositionFor({
              column: pt,
              line: tt
            });
          if (!kt.source) return !1;
          "number" === typeof At && (Ut = et.originalPositionFor({
            column: bt,
            line: At
          })), Gt = Rt(kt.source) ? Lt(kt.source) : new URL(kt.source, this.map.consumer().sourceRoot || Lt(this.map.mapFile));
          let mt = {
            column: kt.column,
            endColumn: Ut && Ut.column,
            endLine: Ut && Ut.line,
            line: kt.line,
            url: Gt.toString()
          };
          if ("file:" === Gt.protocol) {
            if (!ht) throw new Error("file: protocol is not available in this PostCSS build");
            mt.file = ht(Gt)
          }
          let Tt = et.sourceContentFor(kt.source);
          return Tt && (mt.source = Tt), mt
        }
        toJSON() {
          let tt = {};
          for (let pt of ["hasBOM", "css", "file", "id"]) null != this[pt] && (tt[pt] = this[pt]);
          return this.map && (tt.map = {
            ...this.map
          }, tt.map.consumerCache && (tt.map.consumerCache = void 0)), tt
        }
        get from() {
          return this.file || this.id
        }
      }
      return Fp = Ot, Ot.default = Ot, Ut && Ut.registerInput && Ut.registerInput(Ot), Fp
    }

    function uh() {
      if (Zp) return vp;
      Zp = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: pt
      } = qp, {
        dirname: ht,
        relative: Lt,
        resolve: Rt,
        sep: At
      } = qp, {
        pathToFileURL: bt
      } = qp, Ut = Wh(), Gt = Boolean(tt && pt), et = Boolean(ht && Rt && Lt && At);
      return vp = class {
        constructor(tt, pt, ht, Lt) {
          this.stringify = tt, this.mapOpts = ht.map || {}, this.root = pt, this.opts = ht, this.css = Lt, this.originalCSS = Lt, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let tt;
          tt = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let pt = "\n";
          this.css.includes("\r\n") && (pt = "\r\n"), this.css += pt + "/*# sourceMappingURL=" + tt + " */"
        }
        applyPrevMaps() {
          for (let pt of this.previous()) {
            let Lt, Rt = this.toUrl(this.path(pt.file)),
              At = pt.root || ht(pt.file);
            !1 === this.mapOpts.sourcesContent ? (Lt = new tt(pt.text), Lt.sourcesContent && (Lt.sourcesContent = null)) : Lt = pt.consumer(), this.map.applySourceMap(Lt, Rt, this.toUrl(this.path(At)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let tt;
              for (let pt = this.root.nodes.length - 1; pt >= 0; pt--) tt = this.root.nodes[pt], "comment" === tt.type && 0 === tt.text.indexOf("# sourceMappingURL=") && this.root.removeChild(pt)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), et && Gt && this.isMap()) return this.generateMap();
          {
            let tt = "";
            return this.stringify(this.root, (pt => {
              tt += pt
            })), [tt]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let tt = this.previous()[0].consumer();
            tt.file = this.outputFile(), this.map = pt.fromSourceMap(tt, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new pt({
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
          this.css = "", this.map = new pt({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let tt, ht, Lt = 1,
            Rt = 1,
            At = "<no source>",
            bt = {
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
          this.stringify(this.root, ((pt, Ut, Gt) => {
            if (this.css += pt, Ut && "end" !== Gt && (bt.generated.line = Lt, bt.generated.column = Rt - 1, Ut.source && Ut.source.start ? (bt.source = this.sourcePath(Ut), bt.original.line = Ut.source.start.line, bt.original.column = Ut.source.start.column - 1, this.map.addMapping(bt)) : (bt.source = At, bt.original.line = 1, bt.original.column = 0, this.map.addMapping(bt))), tt = pt.match(/\n/g), tt ? (Lt += tt.length, ht = pt.lastIndexOf("\n"), Rt = pt.length - ht) : Rt += pt.length, Ut && "start" !== Gt) {
              let tt = Ut.parent || {
                raws: {}
              };
              ("decl" === Ut.type || "atrule" === Ut.type && !Ut.nodes) && Ut === tt.last && !tt.raws.semicolon || (Ut.source && Ut.source.end ? (bt.source = this.sourcePath(Ut), bt.original.line = Ut.source.end.line, bt.original.column = Ut.source.end.column - 1, bt.generated.line = Lt, bt.generated.column = Rt - 2, this.map.addMapping(bt)) : (bt.source = At, bt.original.line = 1, bt.original.column = 0, bt.generated.line = Lt, bt.generated.column = Rt - 1, this.map.addMapping(bt)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((tt => tt.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let tt = this.mapOpts.annotation;
          return ("undefined" === typeof tt || !0 === tt) && (!this.previous().length || this.previous().some((tt => tt.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((tt => tt.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(tt) {
          if (this.mapOpts.absolute) return tt;
          if (60 === tt.charCodeAt(0)) return tt;
          if (/^\w+:\/\//.test(tt)) return tt;
          let pt = this.memoizedPaths.get(tt);
          if (pt) return pt;
          let At = this.opts.to ? ht(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (At = ht(Rt(At, this.mapOpts.annotation)));
          let bt = Lt(At, tt);
          return this.memoizedPaths.set(tt, bt), bt
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((tt => {
              if (tt.source && tt.source.input.map) {
                let pt = tt.source.input.map;
                this.previousMaps.includes(pt) || this.previousMaps.push(pt)
              }
            }));
            else {
              let tt = new Ut(this.originalCSS, this.opts);
              tt.map && this.previousMaps.push(tt.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let tt = {};
          if (this.root) this.root.walk((pt => {
            if (pt.source) {
              let ht = pt.source.input.from;
              if (ht && !tt[ht]) {
                tt[ht] = !0;
                let Lt = this.usesFileUrls ? this.toFileUrl(ht) : this.toUrl(this.path(ht));
                this.map.setSourceContent(Lt, pt.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let tt = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(tt, this.css)
          }
        }
        sourcePath(tt) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(tt.source.input.from) : this.toUrl(this.path(tt.source.input.from))
        }
        toBase64(tt) {
          return Buffer ? Buffer.from(tt).toString("base64") : window.btoa(unescape(encodeURIComponent(tt)))
        }
        toFileUrl(tt) {
          let pt = this.memoizedFileURLs.get(tt);
          if (pt) return pt;
          if (bt) {
            let pt = bt(tt).toString();
            return this.memoizedFileURLs.set(tt, pt), pt
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(tt) {
          let pt = this.memoizedURLs.get(tt);
          if (pt) return pt;
          "\\" === At && (tt = tt.replace(/\\/g, "/"));
          let ht = encodeURI(tt).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(tt, ht), ht
        }
      }
    }

    function Ph() {
      if (Np) return yp;
      Np = 1;
      let tt = lh();
      class pt extends tt {
        constructor(tt) {
          super(tt), this.type = "comment"
        }
      }
      return yp = pt, pt.default = pt, yp
    }

    function gh() {
      if (xp) return wp;
      xp = 1;
      let tt, pt, ht, Lt, {
          isClean: Rt,
          my: At
        } = Mh(),
        bt = Xh(),
        Ut = Ph(),
        Gt = lh();

      function et(tt) {
        return tt.map((tt => (tt.nodes && (tt.nodes = et(tt.nodes)), delete tt.source, tt)))
      }

      function kt(tt) {
        if (tt[Rt] = !1, tt.proxyOf.nodes)
          for (let pt of tt.proxyOf.nodes) kt(pt)
      }
      class mt extends Gt {
        append() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          for (let Lt of pt) {
            let tt = this.normalize(Lt, this.last);
            for (let pt of tt) this.proxyOf.nodes.push(pt)
          }
          return this.markDirty(), this
        }
        cleanRaws(tt) {
          if (super.cleanRaws(tt), this.nodes)
            for (let pt of this.nodes) pt.cleanRaws(tt)
        }
        each(tt) {
          if (!this.proxyOf.nodes) return;
          let pt, ht, Lt = this.getIterator();
          for (; this.indexes[Lt] < this.proxyOf.nodes.length && (pt = this.indexes[Lt], ht = tt(this.proxyOf.nodes[pt], pt), !1 !== ht);) this.indexes[Lt] += 1;
          return delete this.indexes[Lt], ht
        }
        every(tt) {
          return this.nodes.every(tt)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let tt = this.lastEach;
          return this.indexes[tt] = 0, tt
        }
        getProxyProcessor() {
          return {
            get: (tt, pt) => "proxyOf" === pt ? tt : tt[pt] ? "each" === pt || "string" === typeof pt && pt.startsWith("walk") ? function() {
              for (var ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
              return tt[pt](...Lt.map((tt => "function" === typeof tt ? (pt, ht) => tt(pt.toProxy(), ht) : tt)))
            } : "every" === pt || "some" === pt ? ht => tt[pt]((function(tt) {
              for (var pt = arguments.length, Lt = new Array(pt > 1 ? pt - 1 : 0), Rt = 1; Rt < pt; Rt++) Lt[Rt - 1] = arguments[Rt];
              return ht(tt.toProxy(), ...Lt)
            })) : "root" === pt ? () => tt.root().toProxy() : "nodes" === pt ? tt.nodes.map((tt => tt.toProxy())) : "first" === pt || "last" === pt ? tt[pt].toProxy() : tt[pt] : tt[pt],
            set: (tt, pt, ht) => (tt[pt] === ht || (tt[pt] = ht, "name" !== pt && "params" !== pt && "selector" !== pt || tt.markDirty()), !0)
          }
        }
        index(tt) {
          return "number" === typeof tt ? tt : (tt.proxyOf && (tt = tt.proxyOf), this.proxyOf.nodes.indexOf(tt))
        }
        insertAfter(tt, pt) {
          let ht, Lt = this.index(tt),
            Rt = this.normalize(pt, this.proxyOf.nodes[Lt]).reverse();
          Lt = this.index(tt);
          for (let At of Rt) this.proxyOf.nodes.splice(Lt + 1, 0, At);
          for (let At in this.indexes) ht = this.indexes[At], Lt < ht && (this.indexes[At] = ht + Rt.length);
          return this.markDirty(), this
        }
        insertBefore(tt, pt) {
          let ht, Lt = this.index(tt),
            Rt = 0 === Lt && "prepend",
            At = this.normalize(pt, this.proxyOf.nodes[Lt], Rt).reverse();
          Lt = this.index(tt);
          for (let bt of At) this.proxyOf.nodes.splice(Lt, 0, bt);
          for (let bt in this.indexes) ht = this.indexes[bt], Lt <= ht && (this.indexes[bt] = ht + At.length);
          return this.markDirty(), this
        }
        normalize(Lt, Gt) {
          if ("string" === typeof Lt) Lt = et(tt(Lt).nodes);
          else if ("undefined" === typeof Lt) Lt = [];
          else if (Array.isArray(Lt)) {
            Lt = Lt.slice(0);
            for (let tt of Lt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if ("root" === Lt.type && "document" !== this.type) {
            Lt = Lt.nodes.slice(0);
            for (let tt of Lt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if (Lt.type) Lt = [Lt];
          else if (Lt.prop) {
            if ("undefined" === typeof Lt.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Lt.value && (Lt.value = String(Lt.value)), Lt = [new bt(Lt)]
          } else if (Lt.selector) Lt = [new pt(Lt)];
          else if (Lt.name) Lt = [new ht(Lt)];
          else {
            if (!Lt.text) throw new Error("Unknown node type in node creation");
            Lt = [new Ut(Lt)]
          }
          return Lt.map((tt => (tt[At] || mt.rebuild(tt), (tt = tt.proxyOf).parent && tt.parent.removeChild(tt), tt[Rt] && kt(tt), "undefined" === typeof tt.raws.before && Gt && "undefined" !== typeof Gt.raws.before && (tt.raws.before = Gt.raws.before.replace(/\S/g, "")), tt.parent = this.proxyOf, tt)))
        }
        prepend() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          pt = pt.reverse();
          for (let Lt of pt) {
            let tt = this.normalize(Lt, this.first, "prepend").reverse();
            for (let pt of tt) this.proxyOf.nodes.unshift(pt);
            for (let pt in this.indexes) this.indexes[pt] = this.indexes[pt] + tt.length
          }
          return this.markDirty(), this
        }
        push(tt) {
          return tt.parent = this, this.proxyOf.nodes.push(tt), this
        }
        removeAll() {
          for (let tt of this.proxyOf.nodes) tt.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(tt) {
          let pt;
          tt = this.index(tt), this.proxyOf.nodes[tt].parent = void 0, this.proxyOf.nodes.splice(tt, 1);
          for (let ht in this.indexes) pt = this.indexes[ht], pt >= tt && (this.indexes[ht] = pt - 1);
          return this.markDirty(), this
        }
        replaceValues(tt, pt, ht) {
          return ht || (ht = pt, pt = {}), this.walkDecls((Lt => {
            pt.props && !pt.props.includes(Lt.prop) || pt.fast && !Lt.value.includes(pt.fast) || (Lt.value = Lt.value.replace(tt, ht))
          })), this.markDirty(), this
        }
        some(tt) {
          return this.nodes.some(tt)
        }
        walk(tt) {
          return this.each(((pt, ht) => {
            let Lt;
            try {
              Lt = tt(pt, ht)
            } catch (Rt) {
              throw pt.addToError(Rt)
            }
            return !1 !== Lt && pt.walk && (Lt = pt.walk(tt)), Lt
          }))
        }
        walkAtRules(tt, pt) {
          return pt ? tt instanceof RegExp ? this.walk(((ht, Lt) => {
            if ("atrule" === ht.type && tt.test(ht.name)) return pt(ht, Lt)
          })) : this.walk(((ht, Lt) => {
            if ("atrule" === ht.type && ht.name === tt) return pt(ht, Lt)
          })) : (pt = tt, this.walk(((tt, ht) => {
            if ("atrule" === tt.type) return pt(tt, ht)
          })))
        }
        walkComments(tt) {
          return this.walk(((pt, ht) => {
            if ("comment" === pt.type) return tt(pt, ht)
          }))
        }
        walkDecls(tt, pt) {
          return pt ? tt instanceof RegExp ? this.walk(((ht, Lt) => {
            if ("decl" === ht.type && tt.test(ht.prop)) return pt(ht, Lt)
          })) : this.walk(((ht, Lt) => {
            if ("decl" === ht.type && ht.prop === tt) return pt(ht, Lt)
          })) : (pt = tt, this.walk(((tt, ht) => {
            if ("decl" === tt.type) return pt(tt, ht)
          })))
        }
        walkRules(tt, pt) {
          return pt ? tt instanceof RegExp ? this.walk(((ht, Lt) => {
            if ("rule" === ht.type && tt.test(ht.selector)) return pt(ht, Lt)
          })) : this.walk(((ht, Lt) => {
            if ("rule" === ht.type && ht.selector === tt) return pt(ht, Lt)
          })) : (pt = tt, this.walk(((tt, ht) => {
            if ("rule" === tt.type) return pt(tt, ht)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return mt.registerParse = pt => {
        tt = pt
      }, mt.registerRule = tt => {
        pt = tt
      }, mt.registerAtRule = tt => {
        ht = tt
      }, mt.registerRoot = tt => {
        Lt = tt
      }, wp = mt, mt.default = mt, mt.rebuild = tt => {
        "atrule" === tt.type ? Object.setPrototypeOf(tt, ht.prototype) : "rule" === tt.type ? Object.setPrototypeOf(tt, pt.prototype) : "decl" === tt.type ? Object.setPrototypeOf(tt, bt.prototype) : "comment" === tt.type ? Object.setPrototypeOf(tt, Ut.prototype) : "root" === tt.type && Object.setPrototypeOf(tt, Lt.prototype), tt[At] = !0, tt.nodes && tt.nodes.forEach((tt => {
          mt.rebuild(tt)
        }))
      }, wp
    }

    function Fh() {
      if (Vp) return Hp;
      Vp = 1;
      let tt, pt, ht = gh();
      class Lt extends ht {
        constructor(tt) {
          super({
            type: "document",
            ...tt
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new pt, this, ht).stringify()
        }
      }
      return Lt.registerLazyResult = pt => {
        tt = pt
      }, Lt.registerProcessor = tt => {
        pt = tt
      }, Hp = Lt, Lt.default = Lt, Hp
    }

    function nh() {
      if (zp) return cp;
      zp = 1;
      let tt = {};
      return cp = function(pt) {
        tt[pt] || (tt[pt] = !0, "undefined" !== typeof console && console.warn && console.warn(pt))
      }
    }

    function vh() {
      if (Ep) return ap;
      Ep = 1;
      class tt {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = tt, pt.node && pt.node.source) {
            let tt = pt.node.rangeBy(pt);
            this.line = tt.start.line, this.column = tt.start.column, this.endLine = tt.end.line, this.endColumn = tt.end.column
          }
          for (let ht in pt) this[ht] = pt[ht]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ap = tt, tt.default = tt, ap
    }

    function Zh() {
      if (Jp) return Sp;
      Jp = 1;
      let tt = vh();
      class pt {
        constructor(tt, pt, ht) {
          this.processor = tt, this.messages = [], this.root = pt, this.opts = ht, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          ht.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (ht.plugin = this.lastPlugin.postcssPlugin);
          let Lt = new tt(pt, ht);
          return this.messages.push(Lt), Lt
        }
        warnings() {
          return this.messages.filter((tt => "warning" === tt.type))
        }
        get content() {
          return this.css
        }
      }
      return Sp = pt, pt.default = pt, Sp
    }

    function yh() {
      if (Lh) return hh;
      Lh = 1;
      let tt = gh();
      class pt extends tt {
        constructor(tt) {
          super(tt), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return hh = pt, pt.default = pt, tt.registerAtRule(pt), hh
    }

    function Nh() {
      if (Ah) return Rh;
      Ah = 1;
      let tt, pt, ht = gh();
      class Lt extends ht {
        constructor(tt) {
          super(tt), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(tt, pt, ht) {
          let Lt = super.normalize(tt);
          if (pt)
            if ("prepend" === ht) this.nodes.length > 1 ? pt.raws.before = this.nodes[1].raws.before : delete pt.raws.before;
            else if (this.first !== pt)
            for (let Rt of Lt) Rt.raws.before = pt.raws.before;
          return Lt
        }
        removeChild(tt, pt) {
          let ht = this.index(tt);
          return !pt && 0 === ht && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[ht].raws.before), super.removeChild(tt)
        }
        toResult() {
          let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new pt, this, ht).stringify()
        }
      }
      return Lt.registerLazyResult = pt => {
        tt = pt
      }, Lt.registerProcessor = tt => {
        pt = tt
      }, Rh = Lt, Lt.default = Lt, ht.registerRoot(Lt), Rh
    }

    function wh() {
      if (Uh) return bh;
      Uh = 1;
      let tt = {
        comma: pt => tt.split(pt, [","], !0),
        space: pt => tt.split(pt, [" ", "\n", "\t"]),
        split(tt, pt, ht) {
          let Lt = [],
            Rt = "",
            At = !1,
            bt = 0,
            Ut = !1,
            Gt = "",
            et = !1;
          for (let kt of tt) et ? et = !1 : "\\" === kt ? et = !0 : Ut ? kt === Gt && (Ut = !1) : '"' === kt || "'" === kt ? (Ut = !0, Gt = kt) : "(" === kt ? bt += 1 : ")" === kt ? bt > 0 && (bt -= 1) : 0 === bt && pt.includes(kt) && (At = !0), At ? ("" !== Rt && Lt.push(Rt.trim()), Rt = "", At = !1) : Rt += kt;
          return (ht || "" !== Rt) && Lt.push(Rt.trim()), Lt
        }
      };
      return bh = tt, tt.default = tt, bh
    }

    function xh() {
      if (eh) return Gh;
      eh = 1;
      let tt = gh(),
        pt = wh();
      class ht extends tt {
        constructor(tt) {
          super(tt), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return pt.comma(this.selector)
        }
        set selectors(tt) {
          let pt = this.selector ? this.selector.match(/,\s*/) : null,
            ht = pt ? pt[0] : "," + this.raw("between", "beforeOpen");
          this.selector = tt.join(ht)
        }
      }
      return Gh = ht, ht.default = ht, tt.registerRule(ht), Gh
    }

    function Hh() {
      if (mh) return kh;
      mh = 1;
      let tt = Xh(),
        pt = function() {
          if (ph) return th;
          ph = 1;
          const tt = "'".charCodeAt(0),
            pt = '"'.charCodeAt(0),
            ht = "\\".charCodeAt(0),
            Lt = "/".charCodeAt(0),
            Rt = "\n".charCodeAt(0),
            At = " ".charCodeAt(0),
            bt = "\f".charCodeAt(0),
            Ut = "\t".charCodeAt(0),
            Gt = "\r".charCodeAt(0),
            et = "[".charCodeAt(0),
            kt = "]".charCodeAt(0),
            mt = "(".charCodeAt(0),
            Tt = ")".charCodeAt(0),
            Ot = "{".charCodeAt(0),
            rt = "}".charCodeAt(0),
            ft = ";".charCodeAt(0),
            Kt = "*".charCodeAt(0),
            it = ":".charCodeAt(0),
            qt = "@".charCodeAt(0),
            ot = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            It = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Qt = /.[\r\n"'(/\\]/,
            Yt = /[\da-f]/i;
          return th = function(Bt) {
            let Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              gt = Bt.css.valueOf(),
              Ft = Pt.ignoreErrors,
              nt = gt.length,
              vt = 0,
              Zt = [],
              yt = [];

            function Nt(tt) {
              throw Bt.error("Unclosed " + tt, vt)
            }
            return {
              back: function(tt) {
                yt.push(tt)
              },
              endOfFile: function() {
                return 0 === yt.length && vt >= nt
              },
              nextToken: function(Bt) {
                if (yt.length) return yt.pop();
                if (vt >= nt) return;
                let Pt = !!Bt && Bt.ignoreUnclosed;
                switch (Dt = gt.charCodeAt(vt), Dt) {
                  case Rt:
                  case At:
                  case Ut:
                  case Gt:
                  case bt:
                    Mt = vt;
                    do {
                      Mt += 1, Dt = gt.charCodeAt(Mt)
                    } while (Dt === At || Dt === Rt || Dt === Ut || Dt === Gt || Dt === bt);
                    ut = ["space", gt.slice(vt, Mt)], vt = Mt - 1;
                    break;
                  case et:
                  case kt:
                  case Ot:
                  case rt:
                  case it:
                  case ft:
                  case Tt: {
                    let tt = String.fromCharCode(Dt);
                    ut = [tt, tt, vt];
                    break
                  }
                  case mt:
                    if (dt = Zt.length ? Zt.pop()[1] : "", Wt = gt.charCodeAt(vt + 1), "url" === dt && Wt !== tt && Wt !== pt && Wt !== At && Wt !== Rt && Wt !== Ut && Wt !== bt && Wt !== Gt) {
                      Mt = vt;
                      do {
                        if (Xt = !1, Mt = gt.indexOf(")", Mt + 1), -1 === Mt) {
                          if (Ft || Pt) {
                            Mt = vt;
                            break
                          }
                          Nt("bracket")
                        }
                        for (st = Mt; gt.charCodeAt(st - 1) === ht;) st -= 1, Xt = !Xt
                      } while (Xt);
                      ut = ["brackets", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt
                    } else Mt = gt.indexOf(")", vt + 1), jt = gt.slice(vt, Mt + 1), -1 === Mt || Qt.test(jt) ? ut = ["(", "(", vt] : (ut = ["brackets", jt, vt, Mt], vt = Mt);
                    break;
                  case tt:
                  case pt:
                    Ct = Dt === tt ? "'" : '"', Mt = vt;
                    do {
                      if (Xt = !1, Mt = gt.indexOf(Ct, Mt + 1), -1 === Mt) {
                        if (Ft || Pt) {
                          Mt = vt + 1;
                          break
                        }
                        Nt("string")
                      }
                      for (st = Mt; gt.charCodeAt(st - 1) === ht;) st -= 1, Xt = !Xt
                    } while (Xt);
                    ut = ["string", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt;
                    break;
                  case qt:
                    ot.lastIndex = vt + 1, ot.test(gt), Mt = 0 === ot.lastIndex ? gt.length - 1 : ot.lastIndex - 2, ut = ["at-word", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt;
                    break;
                  case ht:
                    for (Mt = vt, lt = !0; gt.charCodeAt(Mt + 1) === ht;) Mt += 1, lt = !lt;
                    if (Dt = gt.charCodeAt(Mt + 1), lt && Dt !== Lt && Dt !== At && Dt !== Rt && Dt !== Ut && Dt !== Gt && Dt !== bt && (Mt += 1, Yt.test(gt.charAt(Mt)))) {
                      for (; Yt.test(gt.charAt(Mt + 1));) Mt += 1;
                      gt.charCodeAt(Mt + 1) === At && (Mt += 1)
                    }
                    ut = ["word", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt;
                    break;
                  default:
                    Dt === Lt && gt.charCodeAt(vt + 1) === Kt ? (Mt = gt.indexOf("*/", vt + 2) + 1, 0 === Mt && (Ft || Pt ? Mt = gt.length : Nt("comment")), ut = ["comment", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt) : (It.lastIndex = vt + 1, It.test(gt), Mt = 0 === It.lastIndex ? gt.length - 1 : It.lastIndex - 2, ut = ["word", gt.slice(vt, Mt + 1), vt, Mt], Zt.push(ut), vt = Mt)
                }
                return vt++, ut
              },
              position: function() {
                return vt
              }
            }
          }, th
        }(),
        ht = Ph(),
        Lt = yh(),
        Rt = Nh(),
        At = xh();
      const bt = {
        empty: !0,
        space: !0
      };
      return kh = class {
        constructor(tt) {
          this.input = tt, this.root = new Rt, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: tt,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(tt) {
          let pt, ht, Rt, At = new Lt;
          At.name = tt[1].slice(1), "" === At.name && this.unnamedAtrule(At, tt), this.init(At, tt[2]);
          let bt = !1,
            Ut = !1,
            Gt = [],
            et = [];
          for (; !this.tokenizer.endOfFile();) {
            if (pt = (tt = this.tokenizer.nextToken())[0], "(" === pt || "[" === pt ? et.push("(" === pt ? ")" : "]") : "{" === pt && et.length > 0 ? et.push("}") : pt === et[et.length - 1] && et.pop(), 0 === et.length) {
              if (";" === pt) {
                At.source.end = this.EY(tt[2]), At.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === pt) {
                Ut = !0;
                break
              }
              if ("}" === pt) {
                if (Gt.length > 0) {
                  for (Rt = Gt.length - 1, ht = Gt[Rt]; ht && "space" === ht[0];) ht = Gt[--Rt];
                  ht && (At.source.end = this.EY(ht[3] || ht[2]), At.source.end.offset++)
                }
                this.end(tt);
                break
              }
              Gt.push(tt)
            } else Gt.push(tt);
            if (this.tokenizer.endOfFile()) {
              bt = !0;
              break
            }
          }
          At.raws.between = this.spacesAndCommentsFromEnd(Gt), Gt.length ? (At.raws.afterName = this.spacesAndCommentsFromStart(Gt), this.raw(At, "params", Gt), bt && (tt = Gt[Gt.length - 1], At.source.end = this.EY(tt[3] || tt[2]), At.source.end.offset++, this.spaces = At.raws.between, At.raws.between = "")) : (At.raws.afterName = "", At.params = ""), Ut && (At.nodes = [], this.current = At)
        }
        checkMissedSemicolon(tt) {
          let pt = this.colon(tt);
          if (!1 === pt) return;
          let ht, Lt = 0;
          for (let Rt = pt - 1; Rt >= 0 && (ht = tt[Rt], "space" === ht[0] || (Lt += 1, 2 !== Lt)); Rt--);
          throw this.input.error("Missed semicolon", "word" === ht[0] ? ht[3] + 1 : ht[2])
        }
        colon(tt) {
          let pt, ht, Lt, Rt = 0;
          for (let [At, bt] of tt.entries()) {
            if (pt = bt, ht = pt[0], "(" === ht && (Rt += 1), ")" === ht && (Rt -= 1), 0 === Rt && ":" === ht) {
              if (Lt) {
                if ("word" === Lt[0] && "progid" === Lt[1]) continue;
                return At
              }
              this.doubleColon(pt)
            }
            Lt = pt
          }
          return !1
        }
        comment(tt) {
          let pt = new ht;
          this.init(pt, tt[2]), pt.source.end = this.EY(tt[3] || tt[2]), pt.source.end.offset++;
          let Lt = tt[1].slice(2, -2);
          if (/^\s*$/.test(Lt)) pt.text = "", pt.raws.left = Lt, pt.raws.right = "";
          else {
            let tt = Lt.match(/^(\s*)([^]*\S)(\s*)$/);
            pt.text = tt[2], pt.raws.left = tt[1], pt.raws.right = tt[3]
          }
        }
        createTokenizer() {
          this.tokenizer = pt(this.input)
        }
        decl(pt, ht) {
          let Lt = new tt;
          this.init(Lt, pt[0][2]);
          let Rt, At = pt[pt.length - 1];
          for (";" === At[0] && (this.semicolon = !0, pt.pop()), Lt.source.end = this.EY(At[3] || At[2] || function(tt) {
              for (let pt = tt.length - 1; pt >= 0; pt--) {
                let ht = tt[pt],
                  Lt = ht[3] || ht[2];
                if (Lt) return Lt
              }
            }(pt)), Lt.source.end.offset++;
            "word" !== pt[0][0];) 1 === pt.length && this.unknownWord(pt), Lt.raws.before += pt.shift()[1];
          for (Lt.source.start = this.EY(pt[0][2]), Lt.prop = ""; pt.length;) {
            let tt = pt[0][0];
            if (":" === tt || "space" === tt || "comment" === tt) break;
            Lt.prop += pt.shift()[1]
          }
          for (Lt.raws.between = ""; pt.length;) {
            if (Rt = pt.shift(), ":" === Rt[0]) {
              Lt.raws.between += Rt[1];
              break
            }
            "word" === Rt[0] && /\w/.test(Rt[1]) && this.unknownWord([Rt]), Lt.raws.between += Rt[1]
          }
          "_" !== Lt.prop[0] && "*" !== Lt.prop[0] || (Lt.raws.before += Lt.prop[0], Lt.prop = Lt.prop.slice(1));
          let bt, Ut = [];
          for (; pt.length && (bt = pt[0][0], "space" === bt || "comment" === bt);) Ut.push(pt.shift());
          this.precheckMissedSemicolon(pt);
          for (let tt = pt.length - 1; tt >= 0; tt--) {
            if (Rt = pt[tt], "!important" === Rt[1].toLowerCase()) {
              Lt.important = !0;
              let ht = this.stringFrom(pt, tt);
              ht = this.spacesFromEnd(pt) + ht, " !important" !== ht && (Lt.raws.important = ht);
              break
            }
            if ("important" === Rt[1].toLowerCase()) {
              let ht = pt.slice(0),
                Rt = "";
              for (let pt = tt; pt > 0; pt--) {
                let tt = ht[pt][0];
                if (0 === Rt.trim().indexOf("!") && "space" !== tt) break;
                Rt = ht.pop()[1] + Rt
              }
              0 === Rt.trim().indexOf("!") && (Lt.important = !0, Lt.raws.important = Rt, pt = ht)
            }
            if ("space" !== Rt[0] && "comment" !== Rt[0]) break
          }
          pt.some((tt => "space" !== tt[0] && "comment" !== tt[0])) && (Lt.raws.between += Ut.map((tt => tt[1])).join(""), Ut = []), this.raw(Lt, "value", Ut.concat(pt), ht), Lt.value.includes(":") && !ht && this.checkMissedSemicolon(pt)
        }
        doubleColon(tt) {
          throw this.input.error("Double colon", {
            offset: tt[2]
          }, {
            offset: tt[2] + tt[1].length
          })
        }
        emptyRule(tt) {
          let pt = new At;
          this.init(pt, tt[2]), pt.selector = "", pt.raws.between = "", this.current = pt
        }
        end(tt) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.EY(tt[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(tt)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.EY(this.tokenizer.position())
        }
        freeSemicolon(tt) {
          if (this.spaces += tt[1], this.current.nodes) {
            let tt = this.current.nodes[this.current.nodes.length - 1];
            tt && "rule" === tt.type && !tt.raws.ownSemicolon && (tt.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        EY(tt) {
          let pt = this.input.fromOffset(tt);
          return {
            column: pt.col,
            line: pt.line,
            offset: tt
          }
        }
        init(tt, pt) {
          this.current.push(tt), tt.source = {
            input: this.input,
            start: this.EY(pt)
          }, tt.raws.before = this.spaces, this.spaces = "", "comment" !== tt.type && (this.semicolon = !1)
        }
        other(tt) {
          let pt = !1,
            ht = null,
            Lt = !1,
            Rt = null,
            At = [],
            bt = tt[1].startsWith("--"),
            Ut = [],
            Gt = tt;
          for (; Gt;) {
            if (ht = Gt[0], Ut.push(Gt), "(" === ht || "[" === ht) Rt || (Rt = Gt), At.push("(" === ht ? ")" : "]");
            else if (bt && Lt && "{" === ht) Rt || (Rt = Gt), At.push("}");
            else if (0 === At.length) {
              if (";" === ht) {
                if (Lt) return void this.decl(Ut, bt);
                break
              }
              if ("{" === ht) return void this.rule(Ut);
              if ("}" === ht) {
                this.tokenizer.back(Ut.pop()), pt = !0;
                break
              }
              ":" === ht && (Lt = !0)
            } else ht === At[At.length - 1] && (At.pop(), 0 === At.length && (Rt = null));
            Gt = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (pt = !0), At.length > 0 && this.unclosedBracket(Rt), pt && Lt) {
            if (!bt)
              for (; Ut.length && (Gt = Ut[Ut.length - 1][0], "space" === Gt || "comment" === Gt);) this.tokenizer.back(Ut.pop());
            this.decl(Ut, bt)
          } else this.unknownWord(Ut)
        }
        parse() {
          let tt;
          for (; !this.tokenizer.endOfFile();) switch (tt = this.tokenizer.nextToken(), tt[0]) {
            case "space":
              this.spaces += tt[1];
              break;
            case ";":
              this.freeSemicolon(tt);
              break;
            case "}":
              this.end(tt);
              break;
            case "comment":
              this.comment(tt);
              break;
            case "at-word":
              this.atrule(tt);
              break;
            case "{":
              this.emptyRule(tt);
              break;
            default:
              this.other(tt)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(tt, pt, ht, Lt) {
          let Rt, At, Ut, Gt, et = ht.length,
            kt = "",
            mt = !0;
          for (let Tt = 0; Tt < et; Tt += 1) Rt = ht[Tt], At = Rt[0], "space" !== At || Tt !== et - 1 || Lt ? "comment" === At ? (Gt = ht[Tt - 1] ? ht[Tt - 1][0] : "empty", Ut = ht[Tt + 1] ? ht[Tt + 1][0] : "empty", bt[Gt] || bt[Ut] || "," === kt.slice(-1) ? mt = !1 : kt += Rt[1]) : kt += Rt[1] : mt = !1;
          if (!mt) {
            let Lt = ht.reduce(((tt, pt) => tt + pt[1]), "");
            tt.raws[pt] = {
              raw: Lt,
              value: kt
            }
          }
          tt[pt] = kt
        }
        rule(tt) {
          tt.pop();
          let pt = new At;
          this.init(pt, tt[0][2]), pt.raws.between = this.spacesAndCommentsFromEnd(tt), this.raw(pt, "selector", tt), this.current = pt
        }
        spacesAndCommentsFromEnd(tt) {
          let pt, ht = "";
          for (; tt.length && (pt = tt[tt.length - 1][0], "space" === pt || "comment" === pt);) ht = tt.pop()[1] + ht;
          return ht
        }
        spacesAndCommentsFromStart(tt) {
          let pt, ht = "";
          for (; tt.length && (pt = tt[0][0], "space" === pt || "comment" === pt);) ht += tt.shift()[1];
          return ht
        }
        spacesFromEnd(tt) {
          let pt, ht = "";
          for (; tt.length && (pt = tt[tt.length - 1][0], "space" === pt);) ht = tt.pop()[1] + ht;
          return ht
        }
        stringFrom(tt, pt) {
          let ht = "";
          for (let Lt = pt; Lt < tt.length; Lt++) ht += tt[Lt][1];
          return tt.splice(pt, tt.length - pt), ht
        }
        unclosedBlock() {
          let tt = this.current.source.start;
          throw this.input.error("Unclosed block", tt.line, tt.column)
        }
        unclosedBracket(tt) {
          throw this.input.error("Unclosed bracket", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unexpectedClose(tt) {
          throw this.input.error("Unexpected }", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unknownWord(tt) {
          throw this.input.error("Unknown word", {
            offset: tt[0][2]
          }, {
            offset: tt[0][2] + tt[0][1].length
          })
        }
        unnamedAtrule(tt, pt) {
          throw this.input.error("At-rule without name", {
            offset: pt[2]
          }, {
            offset: pt[2] + pt[1].length
          })
        }
      }
    }

    function Vh() {
      if (Oh) return Th;
      Oh = 1;
      let tt = gh(),
        pt = Hh(),
        ht = Wh();

      function Lt(tt, Lt) {
        let Rt = new ht(tt, Lt),
          At = new pt(Rt);
        try {
          At.parse()
        } catch (bt) {
          throw bt
        }
        return At.root
      }
      return Th = Lt, Lt.default = Lt, tt.registerParse(Lt), Th
    }

    function ch() {
      if (fh) return rh;
      fh = 1;
      let {
        isClean: tt,
        my: pt
      } = Mh(), ht = uh(), Lt = jh(), Rt = gh(), At = Fh(), bt = (nh(), Zh()), Ut = Vh(), Gt = Nh();
      const et = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        kt = {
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
        mt = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Tt(tt) {
        return "object" === typeof tt && "function" === typeof tt.then
      }

      function Ot(tt) {
        let pt = !1,
          ht = et[tt.type];
        return "decl" === tt.type ? pt = tt.prop.toLowerCase() : "atrule" === tt.type && (pt = tt.name.toLowerCase()), pt && tt.append ? [ht, ht + "-" + pt, 0, ht + "Exit", ht + "Exit-" + pt] : pt ? [ht, ht + "-" + pt, ht + "Exit", ht + "Exit-" + pt] : tt.append ? [ht, 0, ht + "Exit"] : [ht, ht + "Exit"]
      }

      function rt(tt) {
        let pt;
        return pt = "document" === tt.type ? ["Document", 0, "DocumentExit"] : "root" === tt.type ? ["Root", 0, "RootExit"] : Ot(tt), {
          eventIndex: 0,
          events: pt,
          iterator: 0,
          node: tt,
          visitorIndex: 0,
          visitors: []
        }
      }

      function ft(pt) {
        return pt[tt] = !1, pt.nodes && pt.nodes.forEach((tt => ft(tt))), pt
      }
      let Kt = {};
      class it {
        constructor(tt, ht, Lt) {
          let At;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof ht || null === ht || "root" !== ht.type && "document" !== ht.type)
            if (ht instanceof it || ht instanceof bt) At = ft(ht.root), ht.map && ("undefined" === typeof Lt.map && (Lt.map = {}), Lt.map.inline || (Lt.map.inline = !1), Lt.map.prev = ht.map);
            else {
              let tt = Ut;
              Lt.syntax && (tt = Lt.syntax.parse), Lt.parser && (tt = Lt.parser), tt.parse && (tt = tt.parse);
              try {
                At = tt(ht, Lt)
              } catch (Gt) {
                this.processed = !0, this.error = Gt
              }
              At && !At[pt] && Rt.rebuild(At)
            }
          else At = ft(ht);
          this.result = new bt(tt, At, Lt), this.helpers = {
            ...Kt,
            postcss: Kt,
            result: this.result
          }, this.plugins = this.processor.plugins.map((tt => "object" === typeof tt && tt.prepare ? {
            ...tt,
            ...tt.prepare(this.result)
          } : tt))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (tt) {
          return this.async().catch(tt)
        } finally(tt) {
          return this.async().then(tt, tt)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(tt, pt) {
          let ht = this.result.lastPlugin;
          try {
            pt && pt.addToError(tt), this.error = tt, "CssSyntaxError" !== tt.name || tt.plugin ? ht.postcssVersion : (tt.plugin = ht.postcssPlugin, tt.setMessage())
          } catch (Lt) {
            console && console.error && console.error(Lt)
          }
          return tt
        }
        prepareVisitors() {
          this.listeners = {};
          let tt = (tt, pt, ht) => {
            this.listeners[pt] || (this.listeners[pt] = []), this.listeners[pt].push([tt, ht])
          };
          for (let pt of this.plugins)
            if ("object" === typeof pt)
              for (let ht in pt) {
                if (!kt[ht] && /^[A-Z]/.test(ht)) throw new Error(`Unknown event ${ht} in ${pt.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!mt[ht])
                  if ("object" === typeof pt[ht])
                    for (let Lt in pt[ht]) tt(pt, "*" === Lt ? ht : ht + "-" + Lt.toLowerCase(), pt[ht][Lt]);
                  else "function" === typeof pt[ht] && tt(pt, ht, pt[ht])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let tt = 0; tt < this.plugins.length; tt++) {
            let ht = this.plugins[tt],
              Lt = this.runOnRoot(ht);
            if (Tt(Lt)) try {
              await Lt
            } catch (pt) {
              throw this.handleError(pt)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pt = this.result.root;
            for (; !pt[tt];) {
              pt[tt] = !0;
              let Lt = [rt(pt)];
              for (; Lt.length > 0;) {
                let tt = this.visitTick(Lt);
                if (Tt(tt)) try {
                  await tt
                } catch (ht) {
                  let tt = Lt[Lt.length - 1].node;
                  throw this.handleError(ht, tt)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [tt, Lt] of this.listeners.OnceExit) {
                this.result.lastPlugin = tt;
                try {
                  if ("document" === pt.type) {
                    let tt = pt.nodes.map((tt => Lt(tt, this.helpers)));
                    await Promise.all(tt)
                  } else await Lt(pt, this.helpers)
                } catch (ht) {
                  throw this.handleError(ht)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(tt) {
          this.result.lastPlugin = tt;
          try {
            if ("object" === typeof tt && tt.Once) {
              if ("document" === this.result.root.type) {
                let pt = this.result.root.nodes.map((pt => tt.Once(pt, this.helpers)));
                return Tt(pt[0]) ? Promise.all(pt) : pt
              }
              return tt.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof tt) return tt(this.result.root, this.result)
          } catch (pt) {
            throw this.handleError(pt)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let tt = this.result.opts,
            pt = Lt;
          tt.syntax && (pt = tt.syntax.stringify), tt.stringifier && (pt = tt.stringifier), pt.stringify && (pt = pt.stringify);
          let Rt = new ht(pt, this.result.root, this.result.opts).generate();
          return this.result.css = Rt[0], this.result.map = Rt[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let tt of this.plugins) {
            if (Tt(this.runOnRoot(tt))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pt = this.result.root;
            for (; !pt[tt];) pt[tt] = !0, this.walkSync(pt);
            if (this.listeners.OnceExit)
              if ("document" === pt.type)
                for (let tt of pt.nodes) this.visitSync(this.listeners.OnceExit, tt);
              else this.visitSync(this.listeners.OnceExit, pt)
          }
          return this.result
        }
        then(tt, pt) {
          return this.async().then(tt, pt)
        }
        toString() {
          return this.css
        }
        visitSync(tt, pt) {
          for (let [Lt, Rt] of tt) {
            let tt;
            this.result.lastPlugin = Lt;
            try {
              tt = Rt(pt, this.helpers)
            } catch (ht) {
              throw this.handleError(ht, pt.proxyOf)
            }
            if ("root" !== pt.type && "document" !== pt.type && !pt.parent) return !0;
            if (Tt(tt)) throw this.getAsyncError()
          }
        }
        visitTick(pt) {
          let ht = pt[pt.length - 1],
            {
              node: Lt,
              visitors: Rt
            } = ht;
          if ("root" !== Lt.type && "document" !== Lt.type && !Lt.parent) return void pt.pop();
          if (Rt.length > 0 && ht.visitorIndex < Rt.length) {
            let [tt, pt] = Rt[ht.visitorIndex];
            ht.visitorIndex += 1, ht.visitorIndex === Rt.length && (ht.visitors = [], ht.visitorIndex = 0), this.result.lastPlugin = tt;
            try {
              return pt(Lt.toProxy(), this.helpers)
            } catch (bt) {
              throw this.handleError(bt, Lt)
            }
          }
          if (0 !== ht.iterator) {
            let Rt, At = ht.iterator;
            for (; Rt = Lt.nodes[Lt.indexes[At]];)
              if (Lt.indexes[At] += 1, !Rt[tt]) return Rt[tt] = !0, void pt.push(rt(Rt));
            ht.iterator = 0, delete Lt.indexes[At]
          }
          let At = ht.events;
          for (; ht.eventIndex < At.length;) {
            let pt = At[ht.eventIndex];
            if (ht.eventIndex += 1, 0 === pt) return void(Lt.nodes && Lt.nodes.length && (Lt[tt] = !0, ht.iterator = Lt.getIterator()));
            if (this.listeners[pt]) return void(ht.visitors = this.listeners[pt])
          }
          pt.pop()
        }
        walkSync(pt) {
          pt[tt] = !0;
          let ht = Ot(pt);
          for (let Lt of ht)
            if (0 === Lt) pt.nodes && pt.each((pt => {
              pt[tt] || this.walkSync(pt)
            }));
            else {
              let tt = this.listeners[Lt];
              if (tt && this.visitSync(tt, pt.toProxy())) return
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
      return it.registerPostcss = tt => {
        Kt = tt
      }, rh = it, it.default = it, Gt.registerLazyResult(it), At.registerLazyResult(it), rh
    }

    function zh() {
      if (oh) return qh;
      oh = 1;
      let tt = function() {
          if (ih) return Kh;
          ih = 1;
          let tt = uh(),
            pt = jh(),
            ht = (nh(), Vh());
          const Lt = Zh();
          class Rt {
            constructor(ht, Rt, At) {
              let bt;
              Rt = Rt.toString(), this.stringified = !1, this._processor = ht, this._css = Rt, this._opts = At, this._map = void 0;
              let Ut = pt;
              this.result = new Lt(this._processor, bt, this._opts), this.result.css = Rt;
              let Gt = this;
              Object.defineProperty(this.result, "root", {
                get: () => Gt.root
              });
              let et = new tt(Ut, bt, this._opts, Rt);
              if (et.isMap()) {
                let [tt, pt] = et.generate();
                tt && (this.result.css = tt), pt && (this.result.map = pt)
              } else et.clearAnnotation(), this.result.css = et.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (tt) {
              return this.async().catch(tt)
            } finally(tt) {
              return this.async().then(tt, tt)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(tt, pt) {
              return this.async().then(tt, pt)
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
              let tt, pt = ht;
              try {
                tt = pt(this._css, this._opts)
              } catch (Lt) {
                this.error = Lt
              }
              if (this.error) throw this.error;
              return this._root = tt, tt
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Kh = Rt, Rt.default = Rt, Kh
        }(),
        pt = ch(),
        ht = Fh(),
        Lt = Nh();
      class Rt {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(tt)
        }
        normalize(tt) {
          let pt = [];
          for (let ht of tt)
            if (!0 === ht.postcss ? ht = ht() : ht.postcss && (ht = ht.postcss), "object" === typeof ht && Array.isArray(ht.plugins)) pt = pt.concat(ht.plugins);
            else if ("object" === typeof ht && ht.postcssPlugin) pt.push(ht);
          else if ("function" === typeof ht) pt.push(ht);
          else {
            if ("object" !== typeof ht || !ht.parse && !ht.stringify) throw new Error(ht + " is not a PostCSS plugin")
          }
          return pt
        }
        process(ht) {
          let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Lt.parser || Lt.stringifier || Lt.syntax ? new pt(this, ht, Lt) : new tt(this, ht, Lt)
        }
        use(tt) {
          return this.plugins = this.plugins.concat(this.normalize([tt])), this
        }
      }
      return qh = Rt, Rt.default = Rt, Lt.registerProcessor(Rt), ht.registerProcessor(Rt), qh
    }
    const ah = Op(function() {
      if (Bh) return Yh;
      Bh = 1;
      let tt = Qp(),
        pt = Xh(),
        ht = ch(),
        Lt = gh(),
        Rt = zh(),
        At = jh(),
        bt = function() {
          if (Qh) return Ih;
          Qh = 1;
          let tt = Xh(),
            pt = dh(),
            ht = Ph(),
            Lt = yh(),
            Rt = Wh(),
            At = Nh(),
            bt = xh();

          function Ut(Gt, et) {
            if (Array.isArray(Gt)) return Gt.map((tt => Ut(tt)));
            let {
              inputs: kt,
              ...mt
            } = Gt;
            if (kt) {
              et = [];
              for (let tt of kt) {
                let ht = {
                  ...tt,
                  __proto__: Rt.prototype
                };
                ht.map && (ht.map = {
                  ...ht.map,
                  __proto__: pt.prototype
                }), et.push(ht)
              }
            }
            if (mt.nodes && (mt.nodes = Gt.nodes.map((tt => Ut(tt, et)))), mt.source) {
              let {
                inputId: tt,
                ...pt
              } = mt.source;
              mt.source = pt, null != tt && (mt.source.input = et[tt])
            }
            if ("root" === mt.type) return new At(mt);
            if ("decl" === mt.type) return new tt(mt);
            if ("rule" === mt.type) return new bt(mt);
            if ("comment" === mt.type) return new ht(mt);
            if ("atrule" === mt.type) return new Lt(mt);
            throw new Error("Unknown node type: " + Gt.type)
          }
          return Ih = Ut, Ut.default = Ut, Ih
        }(),
        Ut = Fh(),
        Gt = vh(),
        et = Ph(),
        kt = yh(),
        mt = Zh(),
        Tt = Wh(),
        Ot = Vh(),
        rt = wh(),
        ft = xh(),
        Kt = Nh(),
        it = lh();

      function qt() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return 1 === pt.length && Array.isArray(pt[0]) && (pt = pt[0]), new Rt(pt)
      }
      return qt.plugin = function(tt, pt) {
        let ht, Lt = !1;

        function At() {
          console && console.warn && !Lt && (Lt = !0, console.warn(tt + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(tt + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let ht = pt(...arguments);
          return ht.postcssPlugin = tt, ht.postcssVersion = (new Rt).version, ht
        }
        return Object.defineProperty(At, "postcss", {
          get: () => (ht || (ht = At()), ht)
        }), At.process = function(tt, pt, ht) {
          return qt([At(ht)]).process(tt, pt)
        }, At
      }, qt.stringify = At, qt.parse = Ot, qt.fromJSON = bt, qt.list = rt, qt.comment = tt => new et(tt), qt.atRule = tt => new kt(tt), qt.decl = tt => new pt(tt), qt.rule = tt => new ft(tt), qt.root = tt => new Kt(tt), qt.document = tt => new Ut(tt), qt.CssSyntaxError = tt, qt.Declaration = pt, qt.R7 = Lt, qt.Processor = Rt, qt.Document = Ut, qt.Comment = et, qt.Warning = Gt, qt.AtRule = kt, qt.Result = mt, qt.Input = Tt, qt.Rule = ft, qt.Root = Kt, qt.Node = it, ht.registerPostcss(qt), Yh = qt, qt.default = qt, Yh
    }());
    ah.stringify, ah.fromJSON, ah.plugin, ah.parse, ah.list, ah.document, ah.comment, ah.atRule, ah.rule, ah.decl, ah.root, ah.CssSyntaxError, ah.Declaration, ah.R7, ah.Processor, ah.Document, ah.Comment, ah.Warning, ah.AtRule, ah.Result, ah.Input, ah.Rule, ah.Root, ah.Node;
    const Eh = {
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

    function Sh(tt, pt) {
      const ht = null == pt ? void 0 : pt.stylesWithHoverClass.get(tt);
      if (ht) return ht;
      let Lt = tt;
      try {
        Lt = ah([mp, Tp]).process(tt).css
      } catch (Rt) {
        console.warn("Failed to adapt css for replay", Rt)
      }
      return null == pt || pt.stylesWithHoverClass.set(tt, Lt), Lt
    }

    function Jh() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const tL = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      pL = new WeakSet;

    function hL(tt) {
      if (tt.UNSAFE_allowUnprotectedRebuild) return;
      const pt = tt.doc.defaultView;
      if (pt && (!pL.has(tt.doc) || ! function(tt) {
          if (!tt || "IFRAME" !== tt.tagName) return !1;
          if (!("sandbox" in tt)) return !1;
          const pt = Array.from(tt.sandbox);
          return 1 === pt.length && "allow-same-origin" === pt[0]
        }(pt.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function LL(tt, pt, ht, Lt) {
      const {
        doc: Rt,
        hackCss: At,
        cache: bt
      } = Lt;
      tt.childNodes.length ? function(tt, pt, ht, Lt) {
        const Rt = [];
        for (const kt of tt.childNodes) kt.type === Gt.Text && Rt.push(kt);
        const At = pt.split("/* rr_split */");
        for (; At.length > 1 && At.length > Rt.length;) At.splice(-2, 2, At.slice(-2).join(""));
        let bt = "";
        ht && (bt = Sh(At.join(""), Lt));
        let Ut = 0,
          et = -1;
        for (let Gt = 0; Gt < Rt.length && Gt !== At.length; Gt++) {
          const tt = Rt[Gt];
          let pt = At[Gt];
          const Lt = Gt < At.length - 1 ? At[Gt + 1] : null;
          if (ht && Lt) {
            let tt = Ut,
              ht = Lt.length;
            ht = Math.min(ht, 30);
            let Rt = !1;
            for (; ht > 2; ht--) {
              const pt = Lt.substring(0, ht),
                At = bt.substring(Ut).indexOf(pt);
              if (Rt = -1 !== At, Rt) {
                tt += At;
                break
              }
            }
            Rt || (tt += pt.length), pt = bt.substring(Ut, tt), Ut = tt
          } else ht && (pt = bt.substring(Ut)); - 1 !== et && (pt = pt.substring(et)), Lt && (-1 !== et || pt.endsWith("0p") && Lt.startsWith("x")) && (et = Lt.indexOf("}"), -1 !== et && (et += 1, pt += Lt.substring(0, et))), tt.textContent = pt
        }
      }(tt, ht, At, bt) : (At && (ht = Sh(ht, bt)), pt.appendChild(Rt.createTextNode(ht)))
    }

    function RL(tt, pt) {
      var ht;
      const {
        doc: Lt,
        hackCss: Rt,
        cache: At
      } = pt;
      switch (tt.type) {
        case Gt.Document:
          return Lt.implementation.createDocument(null, "", null);
        case Gt.DocumentType:
          return Lt.implementation.createDocumentType(tt.name || "html", tt.publicId, tt.systemId);
        case Gt.Element: {
          const Rt = function(tt) {
            let pt = Eh[tt.tagName] ? Eh[tt.tagName] : tt.tagName;
            return "link" === pt && tt.attributes._cssText && (pt = "style"), pt
          }(tt);
          let At;
          tt.isSVG ? At = Lt.createElementNS("http://www.w3.org/2000/svg", Rt) : (tt.isCustom && (null == (ht = Lt.defaultView) ? void 0 : ht.customElements) && !Lt.defaultView.customElements.get(tt.tagName) && Lt.defaultView.customElements.define(tt.tagName, class extends Lt.defaultView.HTMLElement {}), At = Lt.createElement(Rt));
          const Ut = {};
          for (const ht in tt.attributes) {
            if (!Object.prototype.hasOwnProperty.call(tt.attributes, ht)) continue;
            let Gt = tt.attributes[ht];
            if (("option" !== Rt || "selected" !== ht || !1 !== Gt) && null !== Gt)
              if (!0 === Gt && (Gt = ""), ht.startsWith("rr_")) Ut[ht] = Gt;
              else {
                if ("string" !== typeof Gt);
                else {
                  if ("style" === Rt && "_cssText" === ht) {
                    LL(tt, At, Gt, pt);
                    continue
                  }
                  if ("textarea" === Rt && "value" === ht) {
                    At.appendChild(Lt.createTextNode(Gt)), tt.childNodes = [];
                    continue
                  }
                }
                try {
                  if (tt.isSVG && "xlink:href" === ht) At.setAttributeNS("http://www.w3.org/1999/xlink", ht, Gt.toString());
                  else if ("onload" === ht || "onclick" === ht || "onmouse" === ht.substring(0, 7)) At.setAttribute("_" + ht, Gt.toString());
                  else {
                    if ("meta" === Rt && "Content-Security-Policy" === tt.attributes["http-equiv"] && "content" === ht) {
                      At.setAttribute("csp-content", Gt.toString());
                      continue
                    }
                    "link" === Rt && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === Rt && "prefetch" === tt.attributes.rel && "string" === typeof tt.attributes.href && "js" === dt(tt.attributes.href) || ("img" === Rt && tt.attributes.srcset && tt.attributes.rr_dataURL ? At.setAttribute("rrweb-original-srcset", tt.attributes.srcset) : At.setAttribute(ht, Gt.toString()))
                  }
                } catch (bt) {}
              }
          }
          for (const pt in Ut) {
            const ht = Ut[pt];
            if ("canvas" === Rt && "rr_dataURL" === pt) {
              const tt = Lt.createElement("img");
              tt.onload = () => {
                const pt = At.getContext("2d");
                pt && pt.drawImage(tt, 0, 0, tt.width, tt.height)
              }, tt.src = ht.toString(), At.RRNodeType && (At.rr_dataURL = ht.toString())
            } else if ("img" === Rt && "rr_dataURL" === pt) {
              const pt = At;
              pt.currentSrc.startsWith("data:") || (pt.setAttribute("rrweb-original-src", tt.attributes.src), pt.src = ht.toString())
            }
            if ("rr_width" === pt) At.style.setProperty("width", ht.toString());
            else if ("rr_height" === pt) At.style.setProperty("height", ht.toString());
            else if ("rr_mediaCurrentTime" === pt && "number" === typeof ht) At.currentTime = ht;
            else if ("rr_mediaState" === pt) switch (ht) {
              case "played":
                At.play().catch((tt => console.warn("media playback error", tt)));
                break;
              case "paused":
                At.pause()
            } else "rr_mediaPlaybackRate" === pt && "number" === typeof ht ? At.playbackRate = ht : "rr_mediaMuted" === pt && "boolean" === typeof ht ? At.muted = ht : "rr_mediaLoop" === pt && "boolean" === typeof ht ? At.loop = ht : "rr_mediaVolume" === pt && "number" === typeof ht ? At.volume = ht : "rr_open_mode" === pt && At.setAttribute("rr_open_mode", ht)
          }
          if (tt.isShadowHost)
            if (At.shadowRoot)
              for (; At.shadowRoot.firstChild;) At.shadowRoot.removeChild(At.shadowRoot.firstChild);
            else At.attachShadow({
              mode: "open"
            });
          return "input" !== Rt && "textarea" !== Rt || At.setAttribute("autocomplete", "off"), At
        }
        case Gt.Text:
          return tt.isStyle && Rt ? Lt.createTextNode(Sh(tt.textContent, At)) : Lt.createTextNode(tt.textContent);
        case Gt.CDATA:
          return Lt.createCDATASection(tt.textContent);
        case Gt.Comment:
          return Lt.createComment(tt.textContent);
        default:
          return null
      }
    }

    function AL(tt, pt) {
      const {
        doc: ht,
        mirror: Lt,
        skipChild: Rt = !1,
        hackCss: At = !0,
        afterAppend: bt,
        cache: Ut
      } = pt;
      if (Lt.has(tt.id)) {
        const pt = Lt.Bbt(tt.id),
          ht = Lt.getMeta(pt);
        if (kt = tt, (et = ht) && kt && et.type === kt.type && (et.type === Gt.Document ? et.compatMode === kt.compatMode : et.type === Gt.DocumentType ? et.name === kt.name && et.publicId === kt.publicId && et.systemId === kt.systemId : et.type === Gt.Comment || et.type === Gt.Text || et.type === Gt.CDATA ? et.textContent === kt.textContent : et.type === Gt.Element && et.tagName === kt.tagName && JSON.stringify(et.attributes) === JSON.stringify(kt.attributes) && et.isSVG === kt.isSVG && et.needBlock === kt.needBlock)) return Lt.Bbt(tt.id)
      }
      var et, kt;
      let mt = RL(tt, {
        doc: ht,
        hackCss: At,
        cache: Ut
      });
      if (!mt) return null;
      if (tt.rootId && Lt.Bbt(tt.rootId) !== ht && Lt.replace(tt.rootId, ht), tt.type === Gt.Document && (ht.close(), ht.open(), "BackCompat" === tt.compatMode && tt.childNodes && tt.childNodes[0].type !== Gt.DocumentType && (tt.childNodes[0].type === Gt.Element && "xmlns" in tt.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === tt.childNodes[0].attributes.xmlns ? ht.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : ht.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), mt = ht), Lt.add(mt, tt), (tt.type === Gt.Document || tt.type === Gt.Element) && !Rt)
        for (const Tt of tt.childNodes) {
          const pt = AL(Tt, {
            doc: ht,
            mirror: Lt,
            skipChild: !1,
            hackCss: At,
            afterAppend: bt,
            cache: Ut
          });
          if (pt) {
            if (Tt.isShadow && It(mt) && mt.shadowRoot) mt.shadowRoot.appendChild(pt);
            else if (tt.type === Gt.Document && Tt.type == Gt.Element) {
              const tt = pt;
              let ht = null;
              tt.childNodes.forEach((tt => {
                "BODY" === tt.nodeName && (ht = tt)
              })), ht ? (tt.removeChild(ht), mt.appendChild(pt), tt.appendChild(ht)) : mt.appendChild(pt)
            } else mt.appendChild(pt);
            bt && bt(pt, Tt.id)
          } else console.warn("Failed to rebuild", Tt)
        }
      return mt
    }

    function bL(tt, pt) {
      hL(pt);
      const {
        doc: ht,
        onVisit: Lt,
        hackCss: Rt = !0,
        afterAppend: At,
        cache: bt,
        mirror: Ut = new Mt
      } = pt, et = AL(tt, {
        doc: ht,
        mirror: Ut,
        skipChild: !1,
        hackCss: Rt,
        afterAppend: At,
        cache: bt
      });
      return function(tt, pt) {
        for (const Lt of tt.getIds()) tt.has(Lt) && (ht = tt.Bbt(Lt), pt(ht));
        var ht
      }(Ut, (tt => {
        Lt && Lt(tt),
          function(tt, pt) {
            const ht = pt.getMeta(tt);
            if ((null == ht ? void 0 : ht.type) !== Gt.Element) return;
            const Lt = tt;
            for (const Rt in ht.attributes) {
              if (!Object.prototype.hasOwnProperty.call(ht.attributes, Rt) || !Rt.startsWith("rr_")) continue;
              const tt = ht.attributes[Rt];
              "rr_scrollLeft" === Rt && (Lt.scrollLeft = tt), "rr_scrollTop" === Rt && (Lt.scrollTop = tt)
            }
          }(tt, Ut)
      })), et
    }
    var UL = Object.defineProperty,
      GL = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? UL(tt, pt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ht
      }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
      eL = Object.defineProperty,
      kL = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? eL(tt, pt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ht
      }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht);
    Date.now().toString();
    let mL = class {
      constructor() {
        kL(this, "idNodeMap", new Map), kL(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var pt;
        if (!tt) return -1;
        return (null == (pt = this.getMeta(tt)) ? void 0 : pt.id) ?? -1
      }
      Bbt(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const pt = this.getId(tt);
        this.idNodeMap.delete(pt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, pt) {
        const ht = pt.id;
        this.idNodeMap.set(ht, tt), this.nodeMetaMap.set(tt, pt)
      }
      replace(tt, pt) {
        const ht = this.Bbt(tt);
        if (ht) {
          const tt = this.nodeMetaMap.get(ht);
          tt && this.nodeMetaMap.set(pt, tt)
        }
        this.idNodeMap.set(tt, pt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function TL(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }

    function OL(tt) {
      if (tt.__esModule) return tt;
      var pt = tt.default;
      if ("function" == typeof pt) {
        var ht = function tt() {
          return this instanceof tt ? Reflect.construct(pt, arguments, this.constructor) : pt.apply(this, arguments)
        };
        ht.prototype = pt.prototype
      } else ht = {};
      return Object.defineProperty(ht, "__esModule", {
        value: !0
      }), Object.keys(tt).forEach((function(pt) {
        var Lt = Object.getOwnPropertyDescriptor(tt, pt);
        Object.defineProperty(ht, pt, Lt.get ? Lt : {
          enumerable: !0,
          get: function() {
            return tt[pt]
          }
        })
      })), ht
    }
    var rL, fL = {
      exports: {}
    };

    function KL() {
      if (rL) return fL.exports;
      rL = 1;
      var tt = String,
        pt = function() {
          return {
            isColorSupported: !1,
            reset: tt,
            bold: tt,
            dim: tt,
            italic: tt,
            underline: tt,
            inverse: tt,
            hidden: tt,
            strikethrough: tt,
            black: tt,
            red: tt,
            green: tt,
            yellow: tt,
            blue: tt,
            magenta: tt,
            cyan: tt,
            white: tt,
            gray: tt,
            bgBlack: tt,
            bgRed: tt,
            bgGreen: tt,
            bgYellow: tt,
            bgBlue: tt,
            bgMagenta: tt,
            bgCyan: tt,
            bgWhite: tt
          }
        };
      return fL.exports = pt(), fL.exports.createColors = pt, fL.exports
    }
    const iL = OL(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var qL, oL;

    function IL() {
      if (oL) return qL;
      oL = 1;
      let tt = KL(),
        pt = iL;
      class ht extends Error {
        constructor(tt, pt, Lt, Rt, At, bt) {
          super(tt), this.name = "CssSyntaxError", this.reason = tt, At && (this.file = At), Rt && (this.source = Rt), bt && (this.plugin = bt), "undefined" !== typeof pt && "undefined" !== typeof Lt && ("number" === typeof pt ? (this.line = pt, this.column = Lt) : (this.line = pt.line, this.column = pt.column, this.endLine = Lt.line, this.endColumn = Lt.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, ht)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(ht) {
          if (!this.source) return "";
          let Lt = this.source;
          null == ht && (ht = tt.isColorSupported), pt && ht && (Lt = pt(Lt));
          let Rt, At, bt = Lt.split(/\r?\n/),
            Ut = Math.max(this.line - 3, 0),
            Gt = Math.min(this.line + 2, bt.length),
            et = String(Gt).length;
          if (ht) {
            let {
              bold: pt,
              gray: ht,
              red: Lt
            } = tt.createColors(!0);
            Rt = tt => pt(Lt(tt)), At = tt => ht(tt)
          } else Rt = At = tt => tt;
          return bt.slice(Ut, Gt).map(((tt, pt) => {
            let ht = Ut + 1 + pt,
              Lt = " " + (" " + ht).slice(-et) + " | ";
            if (ht === this.line) {
              let pt = At(Lt.replace(/\d/g, " ")) + tt.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Rt(">") + At(Lt) + tt + "\n " + pt + Rt("^")
            }
            return " " + At(Lt) + tt
          })).join("\n")
        }
        toString() {
          let tt = this.showSourceCode();
          return tt && (tt = "\n\n" + tt + "\n"), this.name + ": " + this.message + tt
        }
      }
      return qL = ht, ht.default = ht, qL
    }
    var QL, YL, BL, DL, ML, CL, jL, lL, XL, sL, dL, WL, uL, PL, gL, FL, nL, vL, ZL, yL, NL, wL, xL, HL, VL, cL, zL, aL, EL, SL, JL, tR, pR, hR, LR, RR, AR, bR, UR, GR, eR, kR, mR, TR, OR, rR, fR, KR, iR, qR, oR, IR, QR, YR = {};

    function BR() {
      return QL || (QL = 1, YR.isClean = Symbol("isClean"), YR.my = Symbol("my")), YR
    }

    function DR() {
      if (BL) return YL;
      BL = 1;
      const tt = {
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
      class pt {
        constructor(tt) {
          this.builder = tt
        }
        atrule(tt, pt) {
          let ht = "@" + tt.name,
            Lt = tt.params ? this.rawValue(tt, "params") : "";
          if ("undefined" !== typeof tt.raws.afterName ? ht += tt.raws.afterName : Lt && (ht += " "), tt.nodes) this.block(tt, ht + Lt);
          else {
            let Rt = (tt.raws.between || "") + (pt ? ";" : "");
            this.builder(ht + Lt + Rt, tt)
          }
        }
        beforeAfter(tt, pt) {
          let ht;
          ht = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === pt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
          let Lt = tt.parent,
            Rt = 0;
          for (; Lt && "root" !== Lt.type;) Rt += 1, Lt = Lt.parent;
          if (ht.includes("\n")) {
            let pt = this.raw(tt, null, "indent");
            if (pt.length)
              for (let tt = 0; tt < Rt; tt++) ht += pt
          }
          return ht
        }
        block(tt, pt) {
          let ht, Lt = this.raw(tt, "between", "beforeOpen");
          this.builder(pt + Lt + "{", tt, "start"), tt.nodes && tt.nodes.length ? (this.body(tt), ht = this.raw(tt, "after")) : ht = this.raw(tt, "after", "emptyBody"), ht && this.builder(ht), this.builder("}", tt, "end")
        }
        body(tt) {
          let pt = tt.nodes.length - 1;
          for (; pt > 0 && "comment" === tt.nodes[pt].type;) pt -= 1;
          let ht = this.raw(tt, "semicolon");
          for (let Lt = 0; Lt < tt.nodes.length; Lt++) {
            let Rt = tt.nodes[Lt],
              At = this.raw(Rt, "before");
            At && this.builder(At), this.stringify(Rt, pt !== Lt || ht)
          }
        }
        comment(tt) {
          let pt = this.raw(tt, "left", "commentLeft"),
            ht = this.raw(tt, "right", "commentRight");
          this.builder("/*" + pt + tt.text + ht + "*/", tt)
        }
        decl(tt, pt) {
          let ht = this.raw(tt, "between", "colon"),
            Lt = tt.prop + ht + this.rawValue(tt, "value");
          tt.important && (Lt += tt.raws.important || " !important"), pt && (Lt += ";"), this.builder(Lt, tt)
        }
        document(tt) {
          this.body(tt)
        }
        raw(pt, ht, Lt) {
          let Rt;
          if (Lt || (Lt = ht), ht && (Rt = pt.raws[ht], "undefined" !== typeof Rt)) return Rt;
          let At = pt.parent;
          if ("before" === Lt) {
            if (!At || "root" === At.type && At.first === pt) return "";
            if (At && "document" === At.type) return ""
          }
          if (!At) return tt[Lt];
          let bt = pt.root();
          if (bt.rawCache || (bt.rawCache = {}), "undefined" !== typeof bt.rawCache[Lt]) return bt.rawCache[Lt];
          if ("before" === Lt || "after" === Lt) return this.beforeAfter(pt, Lt);
          {
            let tt = "raw" + ((Ut = Lt)[0].toUpperCase() + Ut.slice(1));
            this[tt] ? Rt = this[tt](bt, pt) : bt.walk((tt => {
              if (Rt = tt.raws[ht], "undefined" !== typeof Rt) return !1
            }))
          }
          var Ut;
          return "undefined" === typeof Rt && (Rt = tt[Lt]), bt.rawCache[Lt] = Rt, Rt
        }
        rawBeforeClose(tt) {
          let pt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return pt = tt.raws.after, pt.includes("\n") && (pt = pt.replace(/[^\n]+$/, "")), !1
          })), pt && (pt = pt.replace(/\S/g, "")), pt
        }
        rawBeforeComment(tt, pt) {
          let ht;
          return tt.walkComments((tt => {
            if ("undefined" !== typeof tt.raws.before) return ht = tt.raws.before, ht.includes("\n") && (ht = ht.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ht ? ht = this.raw(pt, null, "beforeDecl") : ht && (ht = ht.replace(/\S/g, "")), ht
        }
        rawBeforeDecl(tt, pt) {
          let ht;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.before) return ht = tt.raws.before, ht.includes("\n") && (ht = ht.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof ht ? ht = this.raw(pt, null, "beforeRule") : ht && (ht = ht.replace(/\S/g, "")), ht
        }
        rawBeforeOpen(tt) {
          let pt;
          return tt.walk((tt => {
            if ("decl" !== tt.type && (pt = tt.raws.between, "undefined" !== typeof pt)) return !1
          })), pt
        }
        rawBeforeRule(tt) {
          let pt;
          return tt.walk((ht => {
            if (ht.nodes && (ht.parent !== tt || tt.first !== ht) && "undefined" !== typeof ht.raws.before) return pt = ht.raws.before, pt.includes("\n") && (pt = pt.replace(/[^\n]+$/, "")), !1
          })), pt && (pt = pt.replace(/\S/g, "")), pt
        }
        rawColon(tt) {
          let pt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.between) return pt = tt.raws.between.replace(/[^\s:]/g, ""), !1
          })), pt
        }
        rawEmptyBody(tt) {
          let pt;
          return tt.walk((tt => {
            if (tt.nodes && 0 === tt.nodes.length && (pt = tt.raws.after, "undefined" !== typeof pt)) return !1
          })), pt
        }
        rawIndent(tt) {
          if (tt.raws.indent) return tt.raws.indent;
          let pt;
          return tt.walk((ht => {
            let Lt = ht.parent;
            if (Lt && Lt !== tt && Lt.parent && Lt.parent === tt && "undefined" !== typeof ht.raws.before) {
              let tt = ht.raws.before.split("\n");
              return pt = tt[tt.length - 1], pt = pt.replace(/\S/g, ""), !1
            }
          })), pt
        }
        rawSemicolon(tt) {
          let pt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length && "decl" === tt.last.type && (pt = tt.raws.semicolon, "undefined" !== typeof pt)) return !1
          })), pt
        }
        rawValue(tt, pt) {
          let ht = tt[pt],
            Lt = tt.raws[pt];
          return Lt && Lt.value === ht ? Lt.raw : ht
        }
        root(tt) {
          this.body(tt), tt.raws.after && this.builder(tt.raws.after)
        }
        rule(tt) {
          this.block(tt, this.rawValue(tt, "selector")), tt.raws.ownSemicolon && this.builder(tt.raws.ownSemicolon, tt, "end")
        }
        stringify(tt, pt) {
          if (!this[tt.type]) throw new Error("Unknown AST node type " + tt.type + ". Maybe you need to change PostCSS stringifier.");
          this[tt.type](tt, pt)
        }
      }
      return YL = pt, pt.default = pt, YL
    }

    function MR() {
      if (ML) return DL;
      ML = 1;
      let tt = DR();

      function pt(pt, ht) {
        new tt(ht).stringify(pt)
      }
      return DL = pt, pt.default = pt, DL
    }

    function CR() {
      if (jL) return CL;
      jL = 1;
      let {
        isClean: tt,
        my: pt
      } = BR(), ht = IL(), Lt = DR(), Rt = MR();

      function At(tt, pt) {
        let ht = new tt.constructor;
        for (let Lt in tt) {
          if (!Object.prototype.hasOwnProperty.call(tt, Lt)) continue;
          if ("proxyCache" === Lt) continue;
          let Rt = tt[Lt],
            bt = typeof Rt;
          "parent" === Lt && "object" === bt ? pt && (ht[Lt] = pt) : "source" === Lt ? ht[Lt] = Rt : Array.isArray(Rt) ? ht[Lt] = Rt.map((tt => At(tt, ht))) : ("object" === bt && null !== Rt && (Rt = At(Rt)), ht[Lt] = Rt)
        }
        return ht
      }
      class bt {
        constructor() {
          let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[tt] = !1, this[pt] = !0;
          for (let tt in ht)
            if ("nodes" === tt) {
              this.nodes = [];
              for (let pt of ht[tt]) "function" === typeof pt.clone ? this.append(pt.clone()) : this.append(pt)
            } else this[tt] = ht[tt]
        }
        addToError(tt) {
          if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
            let pt = this.source;
            tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${pt.input.from}:${pt.start.line}:${pt.start.column}$&`)
          }
          return tt
        }
        after(tt) {
          return this.parent.insertAfter(this, tt), this
        }
        assign() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let pt in tt) this[pt] = tt[pt];
          return this
        }
        before(tt) {
          return this.parent.insertBefore(this, tt), this
        }
        cleanRaws(tt) {
          delete this.raws.before, delete this.raws.after, tt || delete this.raws.between
        }
        clone() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pt = At(this);
          for (let ht in tt) pt[ht] = tt[ht];
          return pt
        }
        cloneAfter() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pt = this.clone(tt);
          return this.parent.insertAfter(this, pt), pt
        }
        cloneBefore() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pt = this.clone(tt);
          return this.parent.insertBefore(this, pt), pt
        }
        error(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: ht,
              start: Lt
            } = this.rangeBy(pt);
            return this.source.input.error(tt, {
              column: Lt.column,
              line: Lt.line
            }, {
              column: ht.column,
              line: ht.line
            }, pt)
          }
          return new ht(tt)
        }
        getProxyProcessor() {
          return {
            get: (tt, pt) => "proxyOf" === pt ? tt : "root" === pt ? () => tt.root().toProxy() : tt[pt],
            set: (tt, pt, ht) => (tt[pt] === ht || (tt[pt] = ht, "prop" !== pt && "value" !== pt && "name" !== pt && "params" !== pt && "important" !== pt && "text" !== pt || tt.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[tt]) {
            this[tt] = !1;
            let pt = this;
            for (; pt = pt.parent;) pt[tt] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt + 1]
        }
        positionBy(tt, pt) {
          let ht = this.source.start;
          if (tt.index) ht = this.positionInside(tt.index, pt);
          else if (tt.word) {
            let Lt = (pt = this.toString()).indexOf(tt.word); - 1 !== Lt && (ht = this.positionInside(Lt, pt))
          }
          return ht
        }
        positionInside(tt, pt) {
          let ht = pt || this.toString(),
            Lt = this.source.start.column,
            Rt = this.source.start.line;
          for (let At = 0; At < tt; At++) "\n" === ht[At] ? (Lt = 1, Rt += 1) : Lt += 1;
          return {
            column: Lt,
            line: Rt
          }
        }
        prev() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt - 1]
        }
        rangeBy(tt) {
          let pt = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            ht = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: pt.column + 1,
              line: pt.line
            };
          if (tt.word) {
            let Lt = this.toString(),
              Rt = Lt.indexOf(tt.word); - 1 !== Rt && (pt = this.positionInside(Rt, Lt), ht = this.positionInside(Rt + tt.word.length, Lt))
          } else tt.start ? pt = {
            column: tt.start.column,
            line: tt.start.line
          } : tt.index && (pt = this.positionInside(tt.index)), tt.end ? ht = {
            column: tt.end.column,
            line: tt.end.line
          } : "number" === typeof tt.endIndex ? ht = this.positionInside(tt.endIndex) : tt.index && (ht = this.positionInside(tt.index + 1));
          return (ht.line < pt.line || ht.line === pt.line && ht.column <= pt.column) && (ht = {
            column: pt.column + 1,
            line: pt.line
          }), {
            end: ht,
            start: pt
          }
        }
        raw(tt, pt) {
          return (new Lt).raw(this, tt, pt)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Lt = this,
              Rt = !1;
            for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
            for (let tt of pt) tt === this ? Rt = !0 : Rt ? (this.parent.insertAfter(Lt, tt), Lt = tt) : this.parent.insertBefore(Lt, tt);
            Rt || this.remove()
          }
          return this
        }
        root() {
          let tt = this;
          for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
          return tt
        }
        toJSON(tt, pt) {
          let ht = {},
            Lt = null == pt;
          pt = pt || new Map;
          let Rt = 0;
          for (let At in this) {
            if (!Object.prototype.hasOwnProperty.call(this, At)) continue;
            if ("parent" === At || "proxyCache" === At) continue;
            let tt = this[At];
            if (Array.isArray(tt)) ht[At] = tt.map((tt => "object" === typeof tt && tt.toJSON ? tt.toJSON(null, pt) : tt));
            else if ("object" === typeof tt && tt.toJSON) ht[At] = tt.toJSON(null, pt);
            else if ("source" === At) {
              let Lt = pt.get(tt.input);
              null == Lt && (Lt = Rt, pt.set(tt.input, Rt), Rt++), ht[At] = {
                end: tt.end,
                inputId: Lt,
                start: tt.start
              }
            } else ht[At] = tt
          }
          return Lt && (ht.inputs = [...pt.keys()].map((tt => tt.toJSON()))), ht
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt;
          tt.stringify && (tt = tt.stringify);
          let pt = "";
          return tt(this, (tt => {
            pt += tt
          })), pt
        }
        warn(tt, pt, ht) {
          let Lt = {
            node: this
          };
          for (let Rt in ht) Lt[Rt] = ht[Rt];
          return tt.warn(pt, Lt)
        }
        get proxyOf() {
          return this
        }
      }
      return CL = bt, bt.default = bt, CL
    }

    function jR() {
      if (XL) return lL;
      XL = 1;
      let tt = CR();
      class pt extends tt {
        constructor(tt) {
          tt && "undefined" !== typeof tt.value && "string" !== typeof tt.value && (tt = {
            ...tt,
            value: String(tt.value)
          }), super(tt), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return lL = pt, pt.default = pt, lL
    }

    function lR() {
      if (dL) return sL;
      dL = 1;
      return sL = {
        nanoid: function() {
          let tt = "",
            pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; pt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return tt
        },
        customAlphabet: function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let ht = "",
              Lt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pt;
            for (; Lt--;) ht += tt[Math.random() * tt.length | 0];
            return ht
          }
        }
      }, sL
    }

    function XR() {
      if (uL) return WL;
      uL = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: pt
      } = iL, {
        existsSync: ht,
        readFileSync: Lt
      } = iL, {
        dirname: Rt,
        join: At
      } = iL;
      class bt {
        constructor(tt, pt) {
          if (!1 === pt.map) return;
          this.loadAnnotation(tt), this.inline = this.startWith(this.annotation, "data:");
          let ht = pt.map ? pt.map.prev : void 0,
            Lt = this.loadMap(pt.from, ht);
          !this.mapFile && pt.from && (this.mapFile = pt.from), this.mapFile && (this.root = Rt(this.mapFile)), Lt && (this.text = Lt)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new tt(this.text)), this.consumerCache
        }
        decodeInline(tt) {
          if (/^data:application\/json;charset=utf-?8,/.test(tt) || /^data:application\/json,/.test(tt)) return decodeURIComponent(tt.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(tt) || /^data:application\/json;base64,/.test(tt)) return pt = tt.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(pt, "base64").toString() : window.atob(pt);
          var pt;
          let ht = tt.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + ht)
        }
        getAnnotationURL(tt) {
          return tt.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(tt) {
          return "object" === typeof tt && ("string" === typeof tt.mappings || "string" === typeof tt._mappings || Array.isArray(tt.sections))
        }
        loadAnnotation(tt) {
          let pt = tt.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!pt) return;
          let ht = tt.lastIndexOf(pt.pop()),
            Lt = tt.indexOf("*/", ht);
          ht > -1 && Lt > -1 && (this.annotation = this.getAnnotationURL(tt.substring(ht, Lt)))
        }
        loadFile(tt) {
          if (this.root = Rt(tt), ht(tt)) return this.mapFile = tt, Lt(tt, "utf-8").toString().trim()
        }
        loadMap(ht, Lt) {
          if (!1 === Lt) return !1;
          if (Lt) {
            if ("string" === typeof Lt) return Lt;
            if ("function" !== typeof Lt) {
              if (Lt instanceof tt) return pt.fromSourceMap(Lt).toString();
              if (Lt instanceof pt) return Lt.toString();
              if (this.isMap(Lt)) return JSON.stringify(Lt);
              throw new Error("Unsupported previous source map format: " + Lt.toString())
            } {
              let tt = Lt(ht);
              if (tt) {
                let pt = this.loadFile(tt);
                if (!pt) throw new Error("Unable to load previous source map: " + tt.toString());
                return pt
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let tt = this.annotation;
              return ht && (tt = At(Rt(ht), tt)), this.loadFile(tt)
            }
          }
        }
        startWith(tt, pt) {
          return !!tt && tt.substr(0, pt.length) === pt
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return WL = bt, bt.default = bt, WL
    }

    function sR() {
      if (gL) return PL;
      gL = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: pt
      } = iL, {
        fileURLToPath: ht,
        pathToFileURL: Lt
      } = iL, {
        isAbsolute: Rt,
        resolve: At
      } = iL, {
        nanoid: bt
      } = lR(), Ut = iL, Gt = IL(), et = XR(), kt = Symbol("fromOffsetCache"), mt = Boolean(tt && pt), Tt = Boolean(At && Rt);
      class Ot {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === tt || "undefined" === typeof tt || "object" === typeof tt && !tt.toString) throw new Error(`PostCSS received ${tt} instead of CSS string`);
          if (this.css = tt.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, pt.from && (!Tt || /^\w+:\/\//.test(pt.from) || Rt(pt.from) ? this.file = pt.from : this.file = At(pt.from)), Tt && mt) {
            let tt = new et(this.css, pt);
            if (tt.text) {
              this.map = tt;
              let pt = tt.consumer().file;
              !this.file && pt && (this.file = this.mapResolve(pt))
            }
          }
          this.file || (this.id = "<input css " + bt(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(tt, pt, ht) {
          let Rt, At, bt, Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (pt && "object" === typeof pt) {
            let tt = pt,
              Lt = ht;
            if ("number" === typeof tt.offset) {
              let Lt = this.fromOffset(tt.offset);
              pt = Lt.line, ht = Lt.col
            } else pt = tt.line, ht = tt.column;
            if ("number" === typeof Lt.offset) {
              let tt = this.fromOffset(Lt.offset);
              At = tt.line, bt = tt.col
            } else At = Lt.line, bt = Lt.column
          } else if (!ht) {
            let tt = this.fromOffset(pt);
            pt = tt.line, ht = tt.col
          }
          let et = this.origin(pt, ht, At, bt);
          return Rt = et ? new Gt(tt, void 0 === et.endLine ? et.line : {
            column: et.column,
            line: et.line
          }, void 0 === et.endLine ? et.column : {
            column: et.endColumn,
            line: et.endLine
          }, et.source, et.file, Ut.plugin) : new Gt(tt, void 0 === At ? pt : {
            column: ht,
            line: pt
          }, void 0 === At ? ht : {
            column: bt,
            line: At
          }, this.css, this.file, Ut.plugin), Rt.input = {
            column: ht,
            endColumn: bt,
            endLine: At,
            line: pt,
            source: this.css
          }, this.file && (Lt && (Rt.input.url = Lt(this.file).toString()), Rt.input.file = this.file), Rt
        }
        fromOffset(tt) {
          let pt, ht;
          if (this[kt]) ht = this[kt];
          else {
            let tt = this.css.split("\n");
            ht = new Array(tt.length);
            let pt = 0;
            for (let Lt = 0, Rt = tt.length; Lt < Rt; Lt++) ht[Lt] = pt, pt += tt[Lt].length + 1;
            this[kt] = ht
          }
          pt = ht[ht.length - 1];
          let Lt = 0;
          if (tt >= pt) Lt = ht.length - 1;
          else {
            let pt, Rt = ht.length - 2;
            for (; Lt < Rt;)
              if (pt = Lt + (Rt - Lt >> 1), tt < ht[pt]) Rt = pt - 1;
              else {
                if (!(tt >= ht[pt + 1])) {
                  Lt = pt;
                  break
                }
                Lt = pt + 1
              }
          }
          return {
            col: tt - ht[Lt] + 1,
            line: Lt + 1
          }
        }
        mapResolve(tt) {
          return /^\w+:\/\//.test(tt) ? tt : At(this.map.consumer().sourceRoot || this.map.root || ".", tt)
        }
        origin(tt, pt, At, bt) {
          if (!this.map) return !1;
          let Ut, Gt, et = this.map.consumer(),
            kt = et.originalPositionFor({
              column: pt,
              line: tt
            });
          if (!kt.source) return !1;
          "number" === typeof At && (Ut = et.originalPositionFor({
            column: bt,
            line: At
          })), Gt = Rt(kt.source) ? Lt(kt.source) : new URL(kt.source, this.map.consumer().sourceRoot || Lt(this.map.mapFile));
          let mt = {
            column: kt.column,
            endColumn: Ut && Ut.column,
            endLine: Ut && Ut.line,
            line: kt.line,
            url: Gt.toString()
          };
          if ("file:" === Gt.protocol) {
            if (!ht) throw new Error("file: protocol is not available in this PostCSS build");
            mt.file = ht(Gt)
          }
          let Tt = et.sourceContentFor(kt.source);
          return Tt && (mt.source = Tt), mt
        }
        toJSON() {
          let tt = {};
          for (let pt of ["hasBOM", "css", "file", "id"]) null != this[pt] && (tt[pt] = this[pt]);
          return this.map && (tt.map = {
            ...this.map
          }, tt.map.consumerCache && (tt.map.consumerCache = void 0)), tt
        }
        get from() {
          return this.file || this.id
        }
      }
      return PL = Ot, Ot.default = Ot, Ut && Ut.registerInput && Ut.registerInput(Ot), PL
    }

    function dR() {
      if (nL) return FL;
      nL = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: pt
      } = iL, {
        dirname: ht,
        relative: Lt,
        resolve: Rt,
        sep: At
      } = iL, {
        pathToFileURL: bt
      } = iL, Ut = sR(), Gt = Boolean(tt && pt), et = Boolean(ht && Rt && Lt && At);
      return FL = class {
        constructor(tt, pt, ht, Lt) {
          this.stringify = tt, this.mapOpts = ht.map || {}, this.root = pt, this.opts = ht, this.css = Lt, this.originalCSS = Lt, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let tt;
          tt = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let pt = "\n";
          this.css.includes("\r\n") && (pt = "\r\n"), this.css += pt + "/*# sourceMappingURL=" + tt + " */"
        }
        applyPrevMaps() {
          for (let pt of this.previous()) {
            let Lt, Rt = this.toUrl(this.path(pt.file)),
              At = pt.root || ht(pt.file);
            !1 === this.mapOpts.sourcesContent ? (Lt = new tt(pt.text), Lt.sourcesContent && (Lt.sourcesContent = null)) : Lt = pt.consumer(), this.map.applySourceMap(Lt, Rt, this.toUrl(this.path(At)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let tt;
              for (let pt = this.root.nodes.length - 1; pt >= 0; pt--) tt = this.root.nodes[pt], "comment" === tt.type && 0 === tt.text.indexOf("# sourceMappingURL=") && this.root.removeChild(pt)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), et && Gt && this.isMap()) return this.generateMap();
          {
            let tt = "";
            return this.stringify(this.root, (pt => {
              tt += pt
            })), [tt]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let tt = this.previous()[0].consumer();
            tt.file = this.outputFile(), this.map = pt.fromSourceMap(tt, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new pt({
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
          this.css = "", this.map = new pt({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let tt, ht, Lt = 1,
            Rt = 1,
            At = "<no source>",
            bt = {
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
          this.stringify(this.root, ((pt, Ut, Gt) => {
            if (this.css += pt, Ut && "end" !== Gt && (bt.generated.line = Lt, bt.generated.column = Rt - 1, Ut.source && Ut.source.start ? (bt.source = this.sourcePath(Ut), bt.original.line = Ut.source.start.line, bt.original.column = Ut.source.start.column - 1, this.map.addMapping(bt)) : (bt.source = At, bt.original.line = 1, bt.original.column = 0, this.map.addMapping(bt))), tt = pt.match(/\n/g), tt ? (Lt += tt.length, ht = pt.lastIndexOf("\n"), Rt = pt.length - ht) : Rt += pt.length, Ut && "start" !== Gt) {
              let tt = Ut.parent || {
                raws: {}
              };
              ("decl" === Ut.type || "atrule" === Ut.type && !Ut.nodes) && Ut === tt.last && !tt.raws.semicolon || (Ut.source && Ut.source.end ? (bt.source = this.sourcePath(Ut), bt.original.line = Ut.source.end.line, bt.original.column = Ut.source.end.column - 1, bt.generated.line = Lt, bt.generated.column = Rt - 2, this.map.addMapping(bt)) : (bt.source = At, bt.original.line = 1, bt.original.column = 0, bt.generated.line = Lt, bt.generated.column = Rt - 1, this.map.addMapping(bt)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((tt => tt.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let tt = this.mapOpts.annotation;
          return ("undefined" === typeof tt || !0 === tt) && (!this.previous().length || this.previous().some((tt => tt.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((tt => tt.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(tt) {
          if (this.mapOpts.absolute) return tt;
          if (60 === tt.charCodeAt(0)) return tt;
          if (/^\w+:\/\//.test(tt)) return tt;
          let pt = this.memoizedPaths.get(tt);
          if (pt) return pt;
          let At = this.opts.to ? ht(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (At = ht(Rt(At, this.mapOpts.annotation)));
          let bt = Lt(At, tt);
          return this.memoizedPaths.set(tt, bt), bt
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((tt => {
              if (tt.source && tt.source.input.map) {
                let pt = tt.source.input.map;
                this.previousMaps.includes(pt) || this.previousMaps.push(pt)
              }
            }));
            else {
              let tt = new Ut(this.originalCSS, this.opts);
              tt.map && this.previousMaps.push(tt.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let tt = {};
          if (this.root) this.root.walk((pt => {
            if (pt.source) {
              let ht = pt.source.input.from;
              if (ht && !tt[ht]) {
                tt[ht] = !0;
                let Lt = this.usesFileUrls ? this.toFileUrl(ht) : this.toUrl(this.path(ht));
                this.map.setSourceContent(Lt, pt.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let tt = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(tt, this.css)
          }
        }
        sourcePath(tt) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(tt.source.input.from) : this.toUrl(this.path(tt.source.input.from))
        }
        toBase64(tt) {
          return Buffer ? Buffer.from(tt).toString("base64") : window.btoa(unescape(encodeURIComponent(tt)))
        }
        toFileUrl(tt) {
          let pt = this.memoizedFileURLs.get(tt);
          if (pt) return pt;
          if (bt) {
            let pt = bt(tt).toString();
            return this.memoizedFileURLs.set(tt, pt), pt
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(tt) {
          let pt = this.memoizedURLs.get(tt);
          if (pt) return pt;
          "\\" === At && (tt = tt.replace(/\\/g, "/"));
          let ht = encodeURI(tt).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(tt, ht), ht
        }
      }
    }

    function WR() {
      if (ZL) return vL;
      ZL = 1;
      let tt = CR();
      class pt extends tt {
        constructor(tt) {
          super(tt), this.type = "comment"
        }
      }
      return vL = pt, pt.default = pt, vL
    }

    function uR() {
      if (NL) return yL;
      NL = 1;
      let tt, pt, ht, Lt, {
          isClean: Rt,
          my: At
        } = BR(),
        bt = jR(),
        Ut = WR(),
        Gt = CR();

      function et(tt) {
        return tt.map((tt => (tt.nodes && (tt.nodes = et(tt.nodes)), delete tt.source, tt)))
      }

      function kt(tt) {
        if (tt[Rt] = !1, tt.proxyOf.nodes)
          for (let pt of tt.proxyOf.nodes) kt(pt)
      }
      class mt extends Gt {
        append() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          for (let Lt of pt) {
            let tt = this.normalize(Lt, this.last);
            for (let pt of tt) this.proxyOf.nodes.push(pt)
          }
          return this.markDirty(), this
        }
        cleanRaws(tt) {
          if (super.cleanRaws(tt), this.nodes)
            for (let pt of this.nodes) pt.cleanRaws(tt)
        }
        each(tt) {
          if (!this.proxyOf.nodes) return;
          let pt, ht, Lt = this.getIterator();
          for (; this.indexes[Lt] < this.proxyOf.nodes.length && (pt = this.indexes[Lt], ht = tt(this.proxyOf.nodes[pt], pt), !1 !== ht);) this.indexes[Lt] += 1;
          return delete this.indexes[Lt], ht
        }
        every(tt) {
          return this.nodes.every(tt)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let tt = this.lastEach;
          return this.indexes[tt] = 0, tt
        }
        getProxyProcessor() {
          return {
            get: (tt, pt) => "proxyOf" === pt ? tt : tt[pt] ? "each" === pt || "string" === typeof pt && pt.startsWith("walk") ? function() {
              for (var ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
              return tt[pt](...Lt.map((tt => "function" === typeof tt ? (pt, ht) => tt(pt.toProxy(), ht) : tt)))
            } : "every" === pt || "some" === pt ? ht => tt[pt]((function(tt) {
              for (var pt = arguments.length, Lt = new Array(pt > 1 ? pt - 1 : 0), Rt = 1; Rt < pt; Rt++) Lt[Rt - 1] = arguments[Rt];
              return ht(tt.toProxy(), ...Lt)
            })) : "root" === pt ? () => tt.root().toProxy() : "nodes" === pt ? tt.nodes.map((tt => tt.toProxy())) : "first" === pt || "last" === pt ? tt[pt].toProxy() : tt[pt] : tt[pt],
            set: (tt, pt, ht) => (tt[pt] === ht || (tt[pt] = ht, "name" !== pt && "params" !== pt && "selector" !== pt || tt.markDirty()), !0)
          }
        }
        index(tt) {
          return "number" === typeof tt ? tt : (tt.proxyOf && (tt = tt.proxyOf), this.proxyOf.nodes.indexOf(tt))
        }
        insertAfter(tt, pt) {
          let ht, Lt = this.index(tt),
            Rt = this.normalize(pt, this.proxyOf.nodes[Lt]).reverse();
          Lt = this.index(tt);
          for (let At of Rt) this.proxyOf.nodes.splice(Lt + 1, 0, At);
          for (let At in this.indexes) ht = this.indexes[At], Lt < ht && (this.indexes[At] = ht + Rt.length);
          return this.markDirty(), this
        }
        insertBefore(tt, pt) {
          let ht, Lt = this.index(tt),
            Rt = 0 === Lt && "prepend",
            At = this.normalize(pt, this.proxyOf.nodes[Lt], Rt).reverse();
          Lt = this.index(tt);
          for (let bt of At) this.proxyOf.nodes.splice(Lt, 0, bt);
          for (let bt in this.indexes) ht = this.indexes[bt], Lt <= ht && (this.indexes[bt] = ht + At.length);
          return this.markDirty(), this
        }
        normalize(Lt, Gt) {
          if ("string" === typeof Lt) Lt = et(tt(Lt).nodes);
          else if ("undefined" === typeof Lt) Lt = [];
          else if (Array.isArray(Lt)) {
            Lt = Lt.slice(0);
            for (let tt of Lt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if ("root" === Lt.type && "document" !== this.type) {
            Lt = Lt.nodes.slice(0);
            for (let tt of Lt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if (Lt.type) Lt = [Lt];
          else if (Lt.prop) {
            if ("undefined" === typeof Lt.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Lt.value && (Lt.value = String(Lt.value)), Lt = [new bt(Lt)]
          } else if (Lt.selector) Lt = [new pt(Lt)];
          else if (Lt.name) Lt = [new ht(Lt)];
          else {
            if (!Lt.text) throw new Error("Unknown node type in node creation");
            Lt = [new Ut(Lt)]
          }
          return Lt.map((tt => (tt[At] || mt.rebuild(tt), (tt = tt.proxyOf).parent && tt.parent.removeChild(tt), tt[Rt] && kt(tt), "undefined" === typeof tt.raws.before && Gt && "undefined" !== typeof Gt.raws.before && (tt.raws.before = Gt.raws.before.replace(/\S/g, "")), tt.parent = this.proxyOf, tt)))
        }
        prepend() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          pt = pt.reverse();
          for (let Lt of pt) {
            let tt = this.normalize(Lt, this.first, "prepend").reverse();
            for (let pt of tt) this.proxyOf.nodes.unshift(pt);
            for (let pt in this.indexes) this.indexes[pt] = this.indexes[pt] + tt.length
          }
          return this.markDirty(), this
        }
        push(tt) {
          return tt.parent = this, this.proxyOf.nodes.push(tt), this
        }
        removeAll() {
          for (let tt of this.proxyOf.nodes) tt.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(tt) {
          let pt;
          tt = this.index(tt), this.proxyOf.nodes[tt].parent = void 0, this.proxyOf.nodes.splice(tt, 1);
          for (let ht in this.indexes) pt = this.indexes[ht], pt >= tt && (this.indexes[ht] = pt - 1);
          return this.markDirty(), this
        }
        replaceValues(tt, pt, ht) {
          return ht || (ht = pt, pt = {}), this.walkDecls((Lt => {
            pt.props && !pt.props.includes(Lt.prop) || pt.fast && !Lt.value.includes(pt.fast) || (Lt.value = Lt.value.replace(tt, ht))
          })), this.markDirty(), this
        }
        some(tt) {
          return this.nodes.some(tt)
        }
        walk(tt) {
          return this.each(((pt, ht) => {
            let Lt;
            try {
              Lt = tt(pt, ht)
            } catch (Rt) {
              throw pt.addToError(Rt)
            }
            return !1 !== Lt && pt.walk && (Lt = pt.walk(tt)), Lt
          }))
        }
        walkAtRules(tt, pt) {
          return pt ? tt instanceof RegExp ? this.walk(((ht, Lt) => {
            if ("atrule" === ht.type && tt.test(ht.name)) return pt(ht, Lt)
          })) : this.walk(((ht, Lt) => {
            if ("atrule" === ht.type && ht.name === tt) return pt(ht, Lt)
          })) : (pt = tt, this.walk(((tt, ht) => {
            if ("atrule" === tt.type) return pt(tt, ht)
          })))
        }
        walkComments(tt) {
          return this.walk(((pt, ht) => {
            if ("comment" === pt.type) return tt(pt, ht)
          }))
        }
        walkDecls(tt, pt) {
          return pt ? tt instanceof RegExp ? this.walk(((ht, Lt) => {
            if ("decl" === ht.type && tt.test(ht.prop)) return pt(ht, Lt)
          })) : this.walk(((ht, Lt) => {
            if ("decl" === ht.type && ht.prop === tt) return pt(ht, Lt)
          })) : (pt = tt, this.walk(((tt, ht) => {
            if ("decl" === tt.type) return pt(tt, ht)
          })))
        }
        walkRules(tt, pt) {
          return pt ? tt instanceof RegExp ? this.walk(((ht, Lt) => {
            if ("rule" === ht.type && tt.test(ht.selector)) return pt(ht, Lt)
          })) : this.walk(((ht, Lt) => {
            if ("rule" === ht.type && ht.selector === tt) return pt(ht, Lt)
          })) : (pt = tt, this.walk(((tt, ht) => {
            if ("rule" === tt.type) return pt(tt, ht)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return mt.registerParse = pt => {
        tt = pt
      }, mt.registerRule = tt => {
        pt = tt
      }, mt.registerAtRule = tt => {
        ht = tt
      }, mt.registerRoot = tt => {
        Lt = tt
      }, yL = mt, mt.default = mt, mt.rebuild = tt => {
        "atrule" === tt.type ? Object.setPrototypeOf(tt, ht.prototype) : "rule" === tt.type ? Object.setPrototypeOf(tt, pt.prototype) : "decl" === tt.type ? Object.setPrototypeOf(tt, bt.prototype) : "comment" === tt.type ? Object.setPrototypeOf(tt, Ut.prototype) : "root" === tt.type && Object.setPrototypeOf(tt, Lt.prototype), tt[At] = !0, tt.nodes && tt.nodes.forEach((tt => {
          mt.rebuild(tt)
        }))
      }, yL
    }

    function PR() {
      if (xL) return wL;
      xL = 1;
      let tt, pt, ht = uR();
      class Lt extends ht {
        constructor(tt) {
          super({
            type: "document",
            ...tt
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new pt, this, ht).stringify()
        }
      }
      return Lt.registerLazyResult = pt => {
        tt = pt
      }, Lt.registerProcessor = tt => {
        pt = tt
      }, wL = Lt, Lt.default = Lt, wL
    }

    function gR() {
      if (VL) return HL;
      VL = 1;
      let tt = {};
      return HL = function(pt) {
        tt[pt] || (tt[pt] = !0, "undefined" !== typeof console && console.warn && console.warn(pt))
      }
    }

    function FR() {
      if (zL) return cL;
      zL = 1;
      class tt {
        constructor(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = tt, pt.node && pt.node.source) {
            let tt = pt.node.rangeBy(pt);
            this.line = tt.start.line, this.column = tt.start.column, this.endLine = tt.end.line, this.endColumn = tt.end.column
          }
          for (let ht in pt) this[ht] = pt[ht]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return cL = tt, tt.default = tt, cL
    }

    function nR() {
      if (EL) return aL;
      EL = 1;
      let tt = FR();
      class pt {
        constructor(tt, pt, ht) {
          this.processor = tt, this.messages = [], this.root = pt, this.opts = ht, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(pt) {
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          ht.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (ht.plugin = this.lastPlugin.postcssPlugin);
          let Lt = new tt(pt, ht);
          return this.messages.push(Lt), Lt
        }
        warnings() {
          return this.messages.filter((tt => "warning" === tt.type))
        }
        get content() {
          return this.css
        }
      }
      return aL = pt, pt.default = pt, aL
    }

    function vR() {
      if (pR) return tR;
      pR = 1;
      let tt = uR();
      class pt extends tt {
        constructor(tt) {
          super(tt), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return tR = pt, pt.default = pt, tt.registerAtRule(pt), tR
    }

    function ZR() {
      if (LR) return hR;
      LR = 1;
      let tt, pt, ht = uR();
      class Lt extends ht {
        constructor(tt) {
          super(tt), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(tt, pt, ht) {
          let Lt = super.normalize(tt);
          if (pt)
            if ("prepend" === ht) this.nodes.length > 1 ? pt.raws.before = this.nodes[1].raws.before : delete pt.raws.before;
            else if (this.first !== pt)
            for (let Rt of Lt) Rt.raws.before = pt.raws.before;
          return Lt
        }
        removeChild(tt, pt) {
          let ht = this.index(tt);
          return !pt && 0 === ht && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[ht].raws.before), super.removeChild(tt)
        }
        toResult() {
          let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new pt, this, ht).stringify()
        }
      }
      return Lt.registerLazyResult = pt => {
        tt = pt
      }, Lt.registerProcessor = tt => {
        pt = tt
      }, hR = Lt, Lt.default = Lt, ht.registerRoot(Lt), hR
    }

    function yR() {
      if (AR) return RR;
      AR = 1;
      let tt = {
        comma: pt => tt.split(pt, [","], !0),
        space: pt => tt.split(pt, [" ", "\n", "\t"]),
        split(tt, pt, ht) {
          let Lt = [],
            Rt = "",
            At = !1,
            bt = 0,
            Ut = !1,
            Gt = "",
            et = !1;
          for (let kt of tt) et ? et = !1 : "\\" === kt ? et = !0 : Ut ? kt === Gt && (Ut = !1) : '"' === kt || "'" === kt ? (Ut = !0, Gt = kt) : "(" === kt ? bt += 1 : ")" === kt ? bt > 0 && (bt -= 1) : 0 === bt && pt.includes(kt) && (At = !0), At ? ("" !== Rt && Lt.push(Rt.trim()), Rt = "", At = !1) : Rt += kt;
          return (ht || "" !== Rt) && Lt.push(Rt.trim()), Lt
        }
      };
      return RR = tt, tt.default = tt, RR
    }

    function NR() {
      if (UR) return bR;
      UR = 1;
      let tt = uR(),
        pt = yR();
      class ht extends tt {
        constructor(tt) {
          super(tt), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return pt.comma(this.selector)
        }
        set selectors(tt) {
          let pt = this.selector ? this.selector.match(/,\s*/) : null,
            ht = pt ? pt[0] : "," + this.raw("between", "beforeOpen");
          this.selector = tt.join(ht)
        }
      }
      return bR = ht, ht.default = ht, tt.registerRule(ht), bR
    }

    function wR() {
      if (eR) return GR;
      eR = 1;
      let tt = jR(),
        pt = function() {
          if (JL) return SL;
          JL = 1;
          const tt = "'".charCodeAt(0),
            pt = '"'.charCodeAt(0),
            ht = "\\".charCodeAt(0),
            Lt = "/".charCodeAt(0),
            Rt = "\n".charCodeAt(0),
            At = " ".charCodeAt(0),
            bt = "\f".charCodeAt(0),
            Ut = "\t".charCodeAt(0),
            Gt = "\r".charCodeAt(0),
            et = "[".charCodeAt(0),
            kt = "]".charCodeAt(0),
            mt = "(".charCodeAt(0),
            Tt = ")".charCodeAt(0),
            Ot = "{".charCodeAt(0),
            rt = "}".charCodeAt(0),
            ft = ";".charCodeAt(0),
            Kt = "*".charCodeAt(0),
            it = ":".charCodeAt(0),
            qt = "@".charCodeAt(0),
            ot = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            It = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Qt = /.[\r\n"'(/\\]/,
            Yt = /[\da-f]/i;
          return SL = function(Bt) {
            let Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              gt = Bt.css.valueOf(),
              Ft = Pt.ignoreErrors,
              nt = gt.length,
              vt = 0,
              Zt = [],
              yt = [];

            function Nt(tt) {
              throw Bt.error("Unclosed " + tt, vt)
            }
            return {
              back: function(tt) {
                yt.push(tt)
              },
              endOfFile: function() {
                return 0 === yt.length && vt >= nt
              },
              nextToken: function(Bt) {
                if (yt.length) return yt.pop();
                if (vt >= nt) return;
                let Pt = !!Bt && Bt.ignoreUnclosed;
                switch (Dt = gt.charCodeAt(vt), Dt) {
                  case Rt:
                  case At:
                  case Ut:
                  case Gt:
                  case bt:
                    Mt = vt;
                    do {
                      Mt += 1, Dt = gt.charCodeAt(Mt)
                    } while (Dt === At || Dt === Rt || Dt === Ut || Dt === Gt || Dt === bt);
                    ut = ["space", gt.slice(vt, Mt)], vt = Mt - 1;
                    break;
                  case et:
                  case kt:
                  case Ot:
                  case rt:
                  case it:
                  case ft:
                  case Tt: {
                    let tt = String.fromCharCode(Dt);
                    ut = [tt, tt, vt];
                    break
                  }
                  case mt:
                    if (dt = Zt.length ? Zt.pop()[1] : "", Wt = gt.charCodeAt(vt + 1), "url" === dt && Wt !== tt && Wt !== pt && Wt !== At && Wt !== Rt && Wt !== Ut && Wt !== bt && Wt !== Gt) {
                      Mt = vt;
                      do {
                        if (Xt = !1, Mt = gt.indexOf(")", Mt + 1), -1 === Mt) {
                          if (Ft || Pt) {
                            Mt = vt;
                            break
                          }
                          Nt("bracket")
                        }
                        for (st = Mt; gt.charCodeAt(st - 1) === ht;) st -= 1, Xt = !Xt
                      } while (Xt);
                      ut = ["brackets", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt
                    } else Mt = gt.indexOf(")", vt + 1), jt = gt.slice(vt, Mt + 1), -1 === Mt || Qt.test(jt) ? ut = ["(", "(", vt] : (ut = ["brackets", jt, vt, Mt], vt = Mt);
                    break;
                  case tt:
                  case pt:
                    Ct = Dt === tt ? "'" : '"', Mt = vt;
                    do {
                      if (Xt = !1, Mt = gt.indexOf(Ct, Mt + 1), -1 === Mt) {
                        if (Ft || Pt) {
                          Mt = vt + 1;
                          break
                        }
                        Nt("string")
                      }
                      for (st = Mt; gt.charCodeAt(st - 1) === ht;) st -= 1, Xt = !Xt
                    } while (Xt);
                    ut = ["string", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt;
                    break;
                  case qt:
                    ot.lastIndex = vt + 1, ot.test(gt), Mt = 0 === ot.lastIndex ? gt.length - 1 : ot.lastIndex - 2, ut = ["at-word", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt;
                    break;
                  case ht:
                    for (Mt = vt, lt = !0; gt.charCodeAt(Mt + 1) === ht;) Mt += 1, lt = !lt;
                    if (Dt = gt.charCodeAt(Mt + 1), lt && Dt !== Lt && Dt !== At && Dt !== Rt && Dt !== Ut && Dt !== Gt && Dt !== bt && (Mt += 1, Yt.test(gt.charAt(Mt)))) {
                      for (; Yt.test(gt.charAt(Mt + 1));) Mt += 1;
                      gt.charCodeAt(Mt + 1) === At && (Mt += 1)
                    }
                    ut = ["word", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt;
                    break;
                  default:
                    Dt === Lt && gt.charCodeAt(vt + 1) === Kt ? (Mt = gt.indexOf("*/", vt + 2) + 1, 0 === Mt && (Ft || Pt ? Mt = gt.length : Nt("comment")), ut = ["comment", gt.slice(vt, Mt + 1), vt, Mt], vt = Mt) : (It.lastIndex = vt + 1, It.test(gt), Mt = 0 === It.lastIndex ? gt.length - 1 : It.lastIndex - 2, ut = ["word", gt.slice(vt, Mt + 1), vt, Mt], Zt.push(ut), vt = Mt)
                }
                return vt++, ut
              },
              position: function() {
                return vt
              }
            }
          }, SL
        }(),
        ht = WR(),
        Lt = vR(),
        Rt = ZR(),
        At = NR();
      const bt = {
        empty: !0,
        space: !0
      };
      return GR = class {
        constructor(tt) {
          this.input = tt, this.root = new Rt, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: tt,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(tt) {
          let pt, ht, Rt, At = new Lt;
          At.name = tt[1].slice(1), "" === At.name && this.unnamedAtrule(At, tt), this.init(At, tt[2]);
          let bt = !1,
            Ut = !1,
            Gt = [],
            et = [];
          for (; !this.tokenizer.endOfFile();) {
            if (pt = (tt = this.tokenizer.nextToken())[0], "(" === pt || "[" === pt ? et.push("(" === pt ? ")" : "]") : "{" === pt && et.length > 0 ? et.push("}") : pt === et[et.length - 1] && et.pop(), 0 === et.length) {
              if (";" === pt) {
                At.source.end = this.EY(tt[2]), At.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === pt) {
                Ut = !0;
                break
              }
              if ("}" === pt) {
                if (Gt.length > 0) {
                  for (Rt = Gt.length - 1, ht = Gt[Rt]; ht && "space" === ht[0];) ht = Gt[--Rt];
                  ht && (At.source.end = this.EY(ht[3] || ht[2]), At.source.end.offset++)
                }
                this.end(tt);
                break
              }
              Gt.push(tt)
            } else Gt.push(tt);
            if (this.tokenizer.endOfFile()) {
              bt = !0;
              break
            }
          }
          At.raws.between = this.spacesAndCommentsFromEnd(Gt), Gt.length ? (At.raws.afterName = this.spacesAndCommentsFromStart(Gt), this.raw(At, "params", Gt), bt && (tt = Gt[Gt.length - 1], At.source.end = this.EY(tt[3] || tt[2]), At.source.end.offset++, this.spaces = At.raws.between, At.raws.between = "")) : (At.raws.afterName = "", At.params = ""), Ut && (At.nodes = [], this.current = At)
        }
        checkMissedSemicolon(tt) {
          let pt = this.colon(tt);
          if (!1 === pt) return;
          let ht, Lt = 0;
          for (let Rt = pt - 1; Rt >= 0 && (ht = tt[Rt], "space" === ht[0] || (Lt += 1, 2 !== Lt)); Rt--);
          throw this.input.error("Missed semicolon", "word" === ht[0] ? ht[3] + 1 : ht[2])
        }
        colon(tt) {
          let pt, ht, Lt, Rt = 0;
          for (let [At, bt] of tt.entries()) {
            if (pt = bt, ht = pt[0], "(" === ht && (Rt += 1), ")" === ht && (Rt -= 1), 0 === Rt && ":" === ht) {
              if (Lt) {
                if ("word" === Lt[0] && "progid" === Lt[1]) continue;
                return At
              }
              this.doubleColon(pt)
            }
            Lt = pt
          }
          return !1
        }
        comment(tt) {
          let pt = new ht;
          this.init(pt, tt[2]), pt.source.end = this.EY(tt[3] || tt[2]), pt.source.end.offset++;
          let Lt = tt[1].slice(2, -2);
          if (/^\s*$/.test(Lt)) pt.text = "", pt.raws.left = Lt, pt.raws.right = "";
          else {
            let tt = Lt.match(/^(\s*)([^]*\S)(\s*)$/);
            pt.text = tt[2], pt.raws.left = tt[1], pt.raws.right = tt[3]
          }
        }
        createTokenizer() {
          this.tokenizer = pt(this.input)
        }
        decl(pt, ht) {
          let Lt = new tt;
          this.init(Lt, pt[0][2]);
          let Rt, At = pt[pt.length - 1];
          for (";" === At[0] && (this.semicolon = !0, pt.pop()), Lt.source.end = this.EY(At[3] || At[2] || function(tt) {
              for (let pt = tt.length - 1; pt >= 0; pt--) {
                let ht = tt[pt],
                  Lt = ht[3] || ht[2];
                if (Lt) return Lt
              }
            }(pt)), Lt.source.end.offset++;
            "word" !== pt[0][0];) 1 === pt.length && this.unknownWord(pt), Lt.raws.before += pt.shift()[1];
          for (Lt.source.start = this.EY(pt[0][2]), Lt.prop = ""; pt.length;) {
            let tt = pt[0][0];
            if (":" === tt || "space" === tt || "comment" === tt) break;
            Lt.prop += pt.shift()[1]
          }
          for (Lt.raws.between = ""; pt.length;) {
            if (Rt = pt.shift(), ":" === Rt[0]) {
              Lt.raws.between += Rt[1];
              break
            }
            "word" === Rt[0] && /\w/.test(Rt[1]) && this.unknownWord([Rt]), Lt.raws.between += Rt[1]
          }
          "_" !== Lt.prop[0] && "*" !== Lt.prop[0] || (Lt.raws.before += Lt.prop[0], Lt.prop = Lt.prop.slice(1));
          let bt, Ut = [];
          for (; pt.length && (bt = pt[0][0], "space" === bt || "comment" === bt);) Ut.push(pt.shift());
          this.precheckMissedSemicolon(pt);
          for (let tt = pt.length - 1; tt >= 0; tt--) {
            if (Rt = pt[tt], "!important" === Rt[1].toLowerCase()) {
              Lt.important = !0;
              let ht = this.stringFrom(pt, tt);
              ht = this.spacesFromEnd(pt) + ht, " !important" !== ht && (Lt.raws.important = ht);
              break
            }
            if ("important" === Rt[1].toLowerCase()) {
              let ht = pt.slice(0),
                Rt = "";
              for (let pt = tt; pt > 0; pt--) {
                let tt = ht[pt][0];
                if (0 === Rt.trim().indexOf("!") && "space" !== tt) break;
                Rt = ht.pop()[1] + Rt
              }
              0 === Rt.trim().indexOf("!") && (Lt.important = !0, Lt.raws.important = Rt, pt = ht)
            }
            if ("space" !== Rt[0] && "comment" !== Rt[0]) break
          }
          pt.some((tt => "space" !== tt[0] && "comment" !== tt[0])) && (Lt.raws.between += Ut.map((tt => tt[1])).join(""), Ut = []), this.raw(Lt, "value", Ut.concat(pt), ht), Lt.value.includes(":") && !ht && this.checkMissedSemicolon(pt)
        }
        doubleColon(tt) {
          throw this.input.error("Double colon", {
            offset: tt[2]
          }, {
            offset: tt[2] + tt[1].length
          })
        }
        emptyRule(tt) {
          let pt = new At;
          this.init(pt, tt[2]), pt.selector = "", pt.raws.between = "", this.current = pt
        }
        end(tt) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.EY(tt[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(tt)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.EY(this.tokenizer.position())
        }
        freeSemicolon(tt) {
          if (this.spaces += tt[1], this.current.nodes) {
            let tt = this.current.nodes[this.current.nodes.length - 1];
            tt && "rule" === tt.type && !tt.raws.ownSemicolon && (tt.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        EY(tt) {
          let pt = this.input.fromOffset(tt);
          return {
            column: pt.col,
            line: pt.line,
            offset: tt
          }
        }
        init(tt, pt) {
          this.current.push(tt), tt.source = {
            input: this.input,
            start: this.EY(pt)
          }, tt.raws.before = this.spaces, this.spaces = "", "comment" !== tt.type && (this.semicolon = !1)
        }
        other(tt) {
          let pt = !1,
            ht = null,
            Lt = !1,
            Rt = null,
            At = [],
            bt = tt[1].startsWith("--"),
            Ut = [],
            Gt = tt;
          for (; Gt;) {
            if (ht = Gt[0], Ut.push(Gt), "(" === ht || "[" === ht) Rt || (Rt = Gt), At.push("(" === ht ? ")" : "]");
            else if (bt && Lt && "{" === ht) Rt || (Rt = Gt), At.push("}");
            else if (0 === At.length) {
              if (";" === ht) {
                if (Lt) return void this.decl(Ut, bt);
                break
              }
              if ("{" === ht) return void this.rule(Ut);
              if ("}" === ht) {
                this.tokenizer.back(Ut.pop()), pt = !0;
                break
              }
              ":" === ht && (Lt = !0)
            } else ht === At[At.length - 1] && (At.pop(), 0 === At.length && (Rt = null));
            Gt = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (pt = !0), At.length > 0 && this.unclosedBracket(Rt), pt && Lt) {
            if (!bt)
              for (; Ut.length && (Gt = Ut[Ut.length - 1][0], "space" === Gt || "comment" === Gt);) this.tokenizer.back(Ut.pop());
            this.decl(Ut, bt)
          } else this.unknownWord(Ut)
        }
        parse() {
          let tt;
          for (; !this.tokenizer.endOfFile();) switch (tt = this.tokenizer.nextToken(), tt[0]) {
            case "space":
              this.spaces += tt[1];
              break;
            case ";":
              this.freeSemicolon(tt);
              break;
            case "}":
              this.end(tt);
              break;
            case "comment":
              this.comment(tt);
              break;
            case "at-word":
              this.atrule(tt);
              break;
            case "{":
              this.emptyRule(tt);
              break;
            default:
              this.other(tt)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(tt, pt, ht, Lt) {
          let Rt, At, Ut, Gt, et = ht.length,
            kt = "",
            mt = !0;
          for (let Tt = 0; Tt < et; Tt += 1) Rt = ht[Tt], At = Rt[0], "space" !== At || Tt !== et - 1 || Lt ? "comment" === At ? (Gt = ht[Tt - 1] ? ht[Tt - 1][0] : "empty", Ut = ht[Tt + 1] ? ht[Tt + 1][0] : "empty", bt[Gt] || bt[Ut] || "," === kt.slice(-1) ? mt = !1 : kt += Rt[1]) : kt += Rt[1] : mt = !1;
          if (!mt) {
            let Lt = ht.reduce(((tt, pt) => tt + pt[1]), "");
            tt.raws[pt] = {
              raw: Lt,
              value: kt
            }
          }
          tt[pt] = kt
        }
        rule(tt) {
          tt.pop();
          let pt = new At;
          this.init(pt, tt[0][2]), pt.raws.between = this.spacesAndCommentsFromEnd(tt), this.raw(pt, "selector", tt), this.current = pt
        }
        spacesAndCommentsFromEnd(tt) {
          let pt, ht = "";
          for (; tt.length && (pt = tt[tt.length - 1][0], "space" === pt || "comment" === pt);) ht = tt.pop()[1] + ht;
          return ht
        }
        spacesAndCommentsFromStart(tt) {
          let pt, ht = "";
          for (; tt.length && (pt = tt[0][0], "space" === pt || "comment" === pt);) ht += tt.shift()[1];
          return ht
        }
        spacesFromEnd(tt) {
          let pt, ht = "";
          for (; tt.length && (pt = tt[tt.length - 1][0], "space" === pt);) ht = tt.pop()[1] + ht;
          return ht
        }
        stringFrom(tt, pt) {
          let ht = "";
          for (let Lt = pt; Lt < tt.length; Lt++) ht += tt[Lt][1];
          return tt.splice(pt, tt.length - pt), ht
        }
        unclosedBlock() {
          let tt = this.current.source.start;
          throw this.input.error("Unclosed block", tt.line, tt.column)
        }
        unclosedBracket(tt) {
          throw this.input.error("Unclosed bracket", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unexpectedClose(tt) {
          throw this.input.error("Unexpected }", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unknownWord(tt) {
          throw this.input.error("Unknown word", {
            offset: tt[0][2]
          }, {
            offset: tt[0][2] + tt[0][1].length
          })
        }
        unnamedAtrule(tt, pt) {
          throw this.input.error("At-rule without name", {
            offset: pt[2]
          }, {
            offset: pt[2] + pt[1].length
          })
        }
      }
    }

    function xR() {
      if (mR) return kR;
      mR = 1;
      let tt = uR(),
        pt = wR(),
        ht = sR();

      function Lt(tt, Lt) {
        let Rt = new ht(tt, Lt),
          At = new pt(Rt);
        try {
          At.parse()
        } catch (bt) {
          throw bt
        }
        return At.root
      }
      return kR = Lt, Lt.default = Lt, tt.registerParse(Lt), kR
    }

    function HR() {
      if (OR) return TR;
      OR = 1;
      let {
        isClean: tt,
        my: pt
      } = BR(), ht = dR(), Lt = MR(), Rt = uR(), At = PR(), bt = (gR(), nR()), Ut = xR(), Gt = ZR();
      const et = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        kt = {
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
        mt = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Tt(tt) {
        return "object" === typeof tt && "function" === typeof tt.then
      }

      function Ot(tt) {
        let pt = !1,
          ht = et[tt.type];
        return "decl" === tt.type ? pt = tt.prop.toLowerCase() : "atrule" === tt.type && (pt = tt.name.toLowerCase()), pt && tt.append ? [ht, ht + "-" + pt, 0, ht + "Exit", ht + "Exit-" + pt] : pt ? [ht, ht + "-" + pt, ht + "Exit", ht + "Exit-" + pt] : tt.append ? [ht, 0, ht + "Exit"] : [ht, ht + "Exit"]
      }

      function rt(tt) {
        let pt;
        return pt = "document" === tt.type ? ["Document", 0, "DocumentExit"] : "root" === tt.type ? ["Root", 0, "RootExit"] : Ot(tt), {
          eventIndex: 0,
          events: pt,
          iterator: 0,
          node: tt,
          visitorIndex: 0,
          visitors: []
        }
      }

      function ft(pt) {
        return pt[tt] = !1, pt.nodes && pt.nodes.forEach((tt => ft(tt))), pt
      }
      let Kt = {};
      class it {
        constructor(tt, ht, Lt) {
          let At;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof ht || null === ht || "root" !== ht.type && "document" !== ht.type)
            if (ht instanceof it || ht instanceof bt) At = ft(ht.root), ht.map && ("undefined" === typeof Lt.map && (Lt.map = {}), Lt.map.inline || (Lt.map.inline = !1), Lt.map.prev = ht.map);
            else {
              let tt = Ut;
              Lt.syntax && (tt = Lt.syntax.parse), Lt.parser && (tt = Lt.parser), tt.parse && (tt = tt.parse);
              try {
                At = tt(ht, Lt)
              } catch (Gt) {
                this.processed = !0, this.error = Gt
              }
              At && !At[pt] && Rt.rebuild(At)
            }
          else At = ft(ht);
          this.result = new bt(tt, At, Lt), this.helpers = {
            ...Kt,
            postcss: Kt,
            result: this.result
          }, this.plugins = this.processor.plugins.map((tt => "object" === typeof tt && tt.prepare ? {
            ...tt,
            ...tt.prepare(this.result)
          } : tt))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (tt) {
          return this.async().catch(tt)
        } finally(tt) {
          return this.async().then(tt, tt)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(tt, pt) {
          let ht = this.result.lastPlugin;
          try {
            pt && pt.addToError(tt), this.error = tt, "CssSyntaxError" !== tt.name || tt.plugin ? ht.postcssVersion : (tt.plugin = ht.postcssPlugin, tt.setMessage())
          } catch (Lt) {
            console && console.error && console.error(Lt)
          }
          return tt
        }
        prepareVisitors() {
          this.listeners = {};
          let tt = (tt, pt, ht) => {
            this.listeners[pt] || (this.listeners[pt] = []), this.listeners[pt].push([tt, ht])
          };
          for (let pt of this.plugins)
            if ("object" === typeof pt)
              for (let ht in pt) {
                if (!kt[ht] && /^[A-Z]/.test(ht)) throw new Error(`Unknown event ${ht} in ${pt.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!mt[ht])
                  if ("object" === typeof pt[ht])
                    for (let Lt in pt[ht]) tt(pt, "*" === Lt ? ht : ht + "-" + Lt.toLowerCase(), pt[ht][Lt]);
                  else "function" === typeof pt[ht] && tt(pt, ht, pt[ht])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let tt = 0; tt < this.plugins.length; tt++) {
            let ht = this.plugins[tt],
              Lt = this.runOnRoot(ht);
            if (Tt(Lt)) try {
              await Lt
            } catch (pt) {
              throw this.handleError(pt)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pt = this.result.root;
            for (; !pt[tt];) {
              pt[tt] = !0;
              let Lt = [rt(pt)];
              for (; Lt.length > 0;) {
                let tt = this.visitTick(Lt);
                if (Tt(tt)) try {
                  await tt
                } catch (ht) {
                  let tt = Lt[Lt.length - 1].node;
                  throw this.handleError(ht, tt)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [tt, Lt] of this.listeners.OnceExit) {
                this.result.lastPlugin = tt;
                try {
                  if ("document" === pt.type) {
                    let tt = pt.nodes.map((tt => Lt(tt, this.helpers)));
                    await Promise.all(tt)
                  } else await Lt(pt, this.helpers)
                } catch (ht) {
                  throw this.handleError(ht)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(tt) {
          this.result.lastPlugin = tt;
          try {
            if ("object" === typeof tt && tt.Once) {
              if ("document" === this.result.root.type) {
                let pt = this.result.root.nodes.map((pt => tt.Once(pt, this.helpers)));
                return Tt(pt[0]) ? Promise.all(pt) : pt
              }
              return tt.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof tt) return tt(this.result.root, this.result)
          } catch (pt) {
            throw this.handleError(pt)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let tt = this.result.opts,
            pt = Lt;
          tt.syntax && (pt = tt.syntax.stringify), tt.stringifier && (pt = tt.stringifier), pt.stringify && (pt = pt.stringify);
          let Rt = new ht(pt, this.result.root, this.result.opts).generate();
          return this.result.css = Rt[0], this.result.map = Rt[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let tt of this.plugins) {
            if (Tt(this.runOnRoot(tt))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pt = this.result.root;
            for (; !pt[tt];) pt[tt] = !0, this.walkSync(pt);
            if (this.listeners.OnceExit)
              if ("document" === pt.type)
                for (let tt of pt.nodes) this.visitSync(this.listeners.OnceExit, tt);
              else this.visitSync(this.listeners.OnceExit, pt)
          }
          return this.result
        }
        then(tt, pt) {
          return this.async().then(tt, pt)
        }
        toString() {
          return this.css
        }
        visitSync(tt, pt) {
          for (let [Lt, Rt] of tt) {
            let tt;
            this.result.lastPlugin = Lt;
            try {
              tt = Rt(pt, this.helpers)
            } catch (ht) {
              throw this.handleError(ht, pt.proxyOf)
            }
            if ("root" !== pt.type && "document" !== pt.type && !pt.parent) return !0;
            if (Tt(tt)) throw this.getAsyncError()
          }
        }
        visitTick(pt) {
          let ht = pt[pt.length - 1],
            {
              node: Lt,
              visitors: Rt
            } = ht;
          if ("root" !== Lt.type && "document" !== Lt.type && !Lt.parent) return void pt.pop();
          if (Rt.length > 0 && ht.visitorIndex < Rt.length) {
            let [tt, pt] = Rt[ht.visitorIndex];
            ht.visitorIndex += 1, ht.visitorIndex === Rt.length && (ht.visitors = [], ht.visitorIndex = 0), this.result.lastPlugin = tt;
            try {
              return pt(Lt.toProxy(), this.helpers)
            } catch (bt) {
              throw this.handleError(bt, Lt)
            }
          }
          if (0 !== ht.iterator) {
            let Rt, At = ht.iterator;
            for (; Rt = Lt.nodes[Lt.indexes[At]];)
              if (Lt.indexes[At] += 1, !Rt[tt]) return Rt[tt] = !0, void pt.push(rt(Rt));
            ht.iterator = 0, delete Lt.indexes[At]
          }
          let At = ht.events;
          for (; ht.eventIndex < At.length;) {
            let pt = At[ht.eventIndex];
            if (ht.eventIndex += 1, 0 === pt) return void(Lt.nodes && Lt.nodes.length && (Lt[tt] = !0, ht.iterator = Lt.getIterator()));
            if (this.listeners[pt]) return void(ht.visitors = this.listeners[pt])
          }
          pt.pop()
        }
        walkSync(pt) {
          pt[tt] = !0;
          let ht = Ot(pt);
          for (let Lt of ht)
            if (0 === Lt) pt.nodes && pt.each((pt => {
              pt[tt] || this.walkSync(pt)
            }));
            else {
              let tt = this.listeners[Lt];
              if (tt && this.visitSync(tt, pt.toProxy())) return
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
      return it.registerPostcss = tt => {
        Kt = tt
      }, TR = it, it.default = it, Gt.registerLazyResult(it), At.registerLazyResult(it), TR
    }

    function VR() {
      if (iR) return KR;
      iR = 1;
      let tt = function() {
          if (fR) return rR;
          fR = 1;
          let tt = dR(),
            pt = MR(),
            ht = (gR(), xR());
          const Lt = nR();
          class Rt {
            constructor(ht, Rt, At) {
              let bt;
              Rt = Rt.toString(), this.stringified = !1, this._processor = ht, this._css = Rt, this._opts = At, this._map = void 0;
              let Ut = pt;
              this.result = new Lt(this._processor, bt, this._opts), this.result.css = Rt;
              let Gt = this;
              Object.defineProperty(this.result, "root", {
                get: () => Gt.root
              });
              let et = new tt(Ut, bt, this._opts, Rt);
              if (et.isMap()) {
                let [tt, pt] = et.generate();
                tt && (this.result.css = tt), pt && (this.result.map = pt)
              } else et.clearAnnotation(), this.result.css = et.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (tt) {
              return this.async().catch(tt)
            } finally(tt) {
              return this.async().then(tt, tt)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(tt, pt) {
              return this.async().then(tt, pt)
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
              let tt, pt = ht;
              try {
                tt = pt(this._css, this._opts)
              } catch (Lt) {
                this.error = Lt
              }
              if (this.error) throw this.error;
              return this._root = tt, tt
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return rR = Rt, Rt.default = Rt, rR
        }(),
        pt = HR(),
        ht = PR(),
        Lt = ZR();
      class Rt {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(tt)
        }
        normalize(tt) {
          let pt = [];
          for (let ht of tt)
            if (!0 === ht.postcss ? ht = ht() : ht.postcss && (ht = ht.postcss), "object" === typeof ht && Array.isArray(ht.plugins)) pt = pt.concat(ht.plugins);
            else if ("object" === typeof ht && ht.postcssPlugin) pt.push(ht);
          else if ("function" === typeof ht) pt.push(ht);
          else {
            if ("object" !== typeof ht || !ht.parse && !ht.stringify) throw new Error(ht + " is not a PostCSS plugin")
          }
          return pt
        }
        process(ht) {
          let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Lt.parser || Lt.stringifier || Lt.syntax ? new pt(this, ht, Lt) : new tt(this, ht, Lt)
        }
        use(tt) {
          return this.plugins = this.plugins.concat(this.normalize([tt])), this
        }
      }
      return KR = Rt, Rt.default = Rt, Lt.registerProcessor(Rt), ht.registerProcessor(Rt), KR
    }
    const cR = TL(function() {
      if (QR) return IR;
      QR = 1;
      let tt = IL(),
        pt = jR(),
        ht = HR(),
        Lt = uR(),
        Rt = VR(),
        At = MR(),
        bt = function() {
          if (oR) return qR;
          oR = 1;
          let tt = jR(),
            pt = XR(),
            ht = WR(),
            Lt = vR(),
            Rt = sR(),
            At = ZR(),
            bt = NR();

          function Ut(Gt, et) {
            if (Array.isArray(Gt)) return Gt.map((tt => Ut(tt)));
            let {
              inputs: kt,
              ...mt
            } = Gt;
            if (kt) {
              et = [];
              for (let tt of kt) {
                let ht = {
                  ...tt,
                  __proto__: Rt.prototype
                };
                ht.map && (ht.map = {
                  ...ht.map,
                  __proto__: pt.prototype
                }), et.push(ht)
              }
            }
            if (mt.nodes && (mt.nodes = Gt.nodes.map((tt => Ut(tt, et)))), mt.source) {
              let {
                inputId: tt,
                ...pt
              } = mt.source;
              mt.source = pt, null != tt && (mt.source.input = et[tt])
            }
            if ("root" === mt.type) return new At(mt);
            if ("decl" === mt.type) return new tt(mt);
            if ("rule" === mt.type) return new bt(mt);
            if ("comment" === mt.type) return new ht(mt);
            if ("atrule" === mt.type) return new Lt(mt);
            throw new Error("Unknown node type: " + Gt.type)
          }
          return qR = Ut, Ut.default = Ut, qR
        }(),
        Ut = PR(),
        Gt = FR(),
        et = WR(),
        kt = vR(),
        mt = nR(),
        Tt = sR(),
        Ot = xR(),
        rt = yR(),
        ft = NR(),
        Kt = ZR(),
        it = CR();

      function qt() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return 1 === pt.length && Array.isArray(pt[0]) && (pt = pt[0]), new Rt(pt)
      }
      return qt.plugin = function(tt, pt) {
        let ht, Lt = !1;

        function At() {
          console && console.warn && !Lt && (Lt = !0, console.warn(tt + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(tt + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let ht = pt(...arguments);
          return ht.postcssPlugin = tt, ht.postcssVersion = (new Rt).version, ht
        }
        return Object.defineProperty(At, "postcss", {
          get: () => (ht || (ht = At()), ht)
        }), At.process = function(tt, pt, ht) {
          return qt([At(ht)]).process(tt, pt)
        }, At
      }, qt.stringify = At, qt.parse = Ot, qt.fromJSON = bt, qt.list = rt, qt.comment = tt => new et(tt), qt.atRule = tt => new kt(tt), qt.decl = tt => new pt(tt), qt.rule = tt => new ft(tt), qt.root = tt => new Kt(tt), qt.document = tt => new Ut(tt), qt.CssSyntaxError = tt, qt.Declaration = pt, qt.R7 = Lt, qt.Processor = Rt, qt.Document = Ut, qt.Comment = et, qt.Warning = Gt, qt.AtRule = kt, qt.Result = mt, qt.Input = Tt, qt.Rule = ft, qt.Root = Kt, qt.Node = it, ht.registerPostcss(qt), IR = qt, qt.default = qt, IR
    }());
    cR.stringify, cR.fromJSON, cR.plugin, cR.parse, cR.list, cR.document, cR.comment, cR.atRule, cR.rule, cR.decl, cR.root, cR.CssSyntaxError, cR.Declaration, cR.R7, cR.Processor, cR.Document, cR.Comment, cR.Warning, cR.AtRule, cR.Result, cR.Input, cR.Rule, cR.Root, cR.Node;
    var zR = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(zR || {});

    function aR(tt) {
      const pt = [];
      for (const ht in tt) {
        const Lt = tt[ht];
        if ("string" !== typeof Lt) continue;
        const Rt = pA(ht);
        pt.push(`${Rt}: ${Lt};`)
      }
      return pt.join(" ")
    }
    const ER = /-([a-z])/g,
      SR = /^--[a-zA-Z0-9-]+$/,
      JR = tt => SR.test(tt) ? tt : tt.replace(ER, ((tt, pt) => pt ? pt.toUpperCase() : "")),
      tA = /\B([A-Z])/g,
      pA = tt => tt.replace(tA, "-$1").toLowerCase();
    class hA {
      constructor() {
        GL(this, "parentElement", null), GL(this, "parentNode", null), GL(this, "ownerDocument"), GL(this, "firstChild", null), GL(this, "lastChild", null), GL(this, "previousSibling", null), GL(this, "nextSibling", null), GL(this, "ELEMENT_NODE", 1), GL(this, "TEXT_NODE", 3), GL(this, "nodeType"), GL(this, "nodeName"), GL(this, "RRNodeType")
      }
      get childNodes() {
        const tt = [];
        let pt = this.firstChild;
        for (; pt;) tt.push(pt), pt = pt.nextSibling;
        return tt
      }
      contains(tt) {
        if (!(tt instanceof hA)) return !1;
        if (tt.ownerDocument !== this.ownerDocument) return !1;
        if (tt === this) return !0;
        for (; tt.parentNode;) {
          if (tt.parentNode === this) return !0;
          tt = tt.parentNode
        }
        return !1
      }
      appendChild(tt) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(tt, pt) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(tt) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class LA extends hA {
      constructor() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        super(pt), GL(this, "nodeType", 9), GL(this, "nodeName", "#document"), GL(this, "compatMode", "CSS1Compat"), GL(this, "RRNodeType", zR.Document), GL(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((tt => tt.RRNodeType === zR.Element && "HTML" === tt.tagName)) || null
      }
      get body() {
        var tt;
        return (null == (tt = this.documentElement) ? void 0 : tt.childNodes.find((tt => tt.RRNodeType === zR.Element && "BODY" === tt.tagName))) || null
      }
      get head() {
        var tt;
        return (null == (tt = this.documentElement) ? void 0 : tt.childNodes.find((tt => tt.RRNodeType === zR.Element && "HEAD" === tt.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(tt) {
        const pt = tt.RRNodeType;
        if ((pt === zR.Element || pt === zR.DocumentType) && this.childNodes.some((tt => tt.RRNodeType === pt))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${pt===zR.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const ht = TA(this, tt);
        return ht.parentElement = null, ht
      }
      insertBefore(tt, pt) {
        const ht = tt.RRNodeType;
        if ((ht === zR.Element || ht === zR.DocumentType) && this.childNodes.some((tt => tt.RRNodeType === ht))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${ht===zR.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Lt = OA(this, tt, pt);
        return Lt.parentElement = null, Lt
      }
      removeChild(tt) {
        return rA(this, tt)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(tt) {
        let pt;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === tt ? pt = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === tt && (pt = "-//W3C//DTD HTML 4.0 Transitional//EN"), pt) {
          const tt = this.createDocumentType("html", pt, "");
          this.open(), this.appendChild(tt)
        }
      }
      createDocument(tt, pt, ht) {
        return new LA
      }
      createDocumentType(tt, pt, ht) {
        const Lt = new RA(tt, pt, ht);
        return Lt.ownerDocument = this, Lt
      }
      createElement(tt) {
        const pt = new AA(tt);
        return pt.ownerDocument = this, pt
      }
      createElementNS(tt, pt) {
        return this.createElement(pt)
      }
      createTextNode(tt) {
        const pt = new GA(tt);
        return pt.ownerDocument = this, pt
      }
      createComment(tt) {
        const pt = new eA(tt);
        return pt.ownerDocument = this, pt
      }
      createCDATASection(tt) {
        const pt = new kA(tt);
        return pt.ownerDocument = this, pt
      }
      toString() {
        return "RRDocument"
      }
    }
    class RA extends hA {
      constructor(tt, pt, ht) {
        super(), GL(this, "nodeType", 10), GL(this, "RRNodeType", zR.DocumentType), GL(this, "name"), GL(this, "publicId"), GL(this, "systemId"), GL(this, "textContent", null), this.name = tt, this.publicId = pt, this.systemId = ht, this.nodeName = tt
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class AA extends hA {
      constructor(tt) {
        super(), GL(this, "nodeType", 1), GL(this, "RRNodeType", zR.Element), GL(this, "tagName"), GL(this, "attributes", {}), GL(this, "shadowRoot", null), GL(this, "scrollLeft"), GL(this, "scrollTop"), this.tagName = tt.toUpperCase(), this.nodeName = tt.toUpperCase()
      }
      get textContent() {
        let tt = "";
        return this.childNodes.forEach((pt => tt += pt.textContent)), tt
      }
      set textContent(tt) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(tt))
      }
      get classList() {
        return new mA(this.attributes.class, (tt => {
          this.attributes.class = tt
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const tt = this.attributes.style ? function(tt) {
            const pt = {},
              ht = /:(.+)/;
            return tt.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(tt) {
              if (tt) {
                const Lt = tt.split(ht);
                Lt.length > 1 && (pt[JR(Lt[0].trim())] = Lt[1].trim())
              }
            })), pt
          }(this.attributes.style) : {},
          pt = /\B([A-Z])/g;
        return tt.setProperty = (ht, Lt, Rt) => {
          if (pt.test(ht)) return;
          const At = JR(ht);
          Lt ? tt[At] = Lt : delete tt[At], "important" === Rt && (tt[At] += " !important"), this.attributes.style = aR(tt)
        }, tt.removeProperty = ht => {
          if (pt.test(ht)) return "";
          const Lt = JR(ht),
            Rt = tt[Lt] || "";
          return delete tt[Lt], this.attributes.style = aR(tt), Rt
        }, tt
      }
      getAttribute(tt) {
        return void 0 === this.attributes[tt] ? null : this.attributes[tt]
      }
      setAttribute(tt, pt) {
        this.attributes[tt] = pt
      }
      setAttributeNS(tt, pt, ht) {
        this.setAttribute(pt, ht)
      }
      removeAttribute(tt) {
        delete this.attributes[tt]
      }
      appendChild(tt) {
        return TA(this, tt)
      }
      insertBefore(tt, pt) {
        return OA(this, tt, pt)
      }
      removeChild(tt) {
        return rA(this, tt)
      }
      attachShadow(tt) {
        const pt = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = pt, pt
      }
      dispatchEvent(tt) {
        return !0
      }
      toString() {
        let tt = "";
        for (const pt in this.attributes) tt += `${pt}="${this.attributes[pt]}" `;
        return `${this.tagName} ${tt}`
      }
    }
    class bA extends AA {
      constructor() {
        super(...arguments), GL(this, "currentTime"), GL(this, "volume"), GL(this, "paused"), GL(this, "muted"), GL(this, "playbackRate"), GL(this, "loop")
      }
      attachShadow(tt) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class UA extends AA {
      constructor() {
        super(...arguments), GL(this, "tagName", "DIALOG"), GL(this, "nodeName", "DIALOG")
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
    class GA extends hA {
      constructor(tt) {
        super(), GL(this, "nodeType", 3), GL(this, "nodeName", "#text"), GL(this, "RRNodeType", zR.Text), GL(this, "data"), this.data = tt
      }
      get textContent() {
        return this.data
      }
      set textContent(tt) {
        this.data = tt
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class eA extends hA {
      constructor(tt) {
        super(), GL(this, "nodeType", 8), GL(this, "nodeName", "#comment"), GL(this, "RRNodeType", zR.Comment), GL(this, "data"), this.data = tt
      }
      get textContent() {
        return this.data
      }
      set textContent(tt) {
        this.data = tt
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class kA extends hA {
      constructor(tt) {
        super(), GL(this, "nodeName", "#cdata-section"), GL(this, "nodeType", 4), GL(this, "RRNodeType", zR.CDATA), GL(this, "data"), this.data = tt
      }
      get textContent() {
        return this.data
      }
      set textContent(tt) {
        this.data = tt
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class mA {
      constructor(tt, pt) {
        var ht = this;
        if (GL(this, "onChange"), GL(this, "classes", []), GL(this, "add", (function() {
            for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
            for (const Rt of pt) {
              const tt = String(Rt);
              ht.classes.indexOf(tt) >= 0 || ht.classes.push(tt)
            }
            ht.onChange && ht.onChange(ht.classes.join(" "))
          })), GL(this, "remove", (function() {
            for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
            ht.classes = ht.classes.filter((tt => -1 === pt.indexOf(tt))), ht.onChange && ht.onChange(ht.classes.join(" "))
          })), tt) {
          const pt = tt.trim().split(/\s+/);
          this.classes.push(...pt)
        }
        this.onChange = pt
      }
    }

    function TA(tt, pt) {
      return pt.parentNode && pt.parentNode.removeChild(pt), tt.lastChild ? (tt.lastChild.nextSibling = pt, pt.previousSibling = tt.lastChild) : (tt.firstChild = pt, pt.previousSibling = null), tt.lastChild = pt, pt.nextSibling = null, pt.parentNode = tt, pt.parentElement = tt, pt.ownerDocument = tt.ownerDocument, pt
    }

    function OA(tt, pt, ht) {
      if (!ht) return TA(tt, pt);
      if (ht.parentNode !== tt) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return pt === ht || (pt.parentNode && pt.parentNode.removeChild(pt), pt.previousSibling = ht.previousSibling, ht.previousSibling = pt, pt.nextSibling = ht, pt.previousSibling ? pt.previousSibling.nextSibling = pt : tt.firstChild = pt, pt.parentElement = tt, pt.parentNode = tt, pt.ownerDocument = tt.ownerDocument), pt
    }

    function rA(tt, pt) {
      if (pt.parentNode !== tt) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return pt.previousSibling ? pt.previousSibling.nextSibling = pt.nextSibling : tt.firstChild = pt.nextSibling, pt.nextSibling ? pt.nextSibling.previousSibling = pt.previousSibling : tt.lastChild = pt.previousSibling, pt.previousSibling = null, pt.nextSibling = null, pt.parentElement = null, pt.parentNode = null, pt
    }
    var fA = (tt => (tt[tt.PLACEHOLDER = 0] = "PLACEHOLDER", tt[tt.ELEMENT_NODE = 1] = "ELEMENT_NODE", tt[tt.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", tt[tt.TEXT_NODE = 3] = "TEXT_NODE", tt[tt.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", tt[tt.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", tt[tt.ENTITY_NODE = 6] = "ENTITY_NODE", tt[tt.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", tt[tt.COMMENT_NODE = 8] = "COMMENT_NODE", tt[tt.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", tt[tt.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", tt[tt.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", tt))(fA || {});
    const KA = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      iA = {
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
    let qA = null;

    function oA(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pt.mirror || pt.ownerDocument.mirror;
      tt = function(tt, pt, ht, Lt) {
          var Rt;
          ht.afterAppend && !qA && (qA = new WeakSet, setTimeout((() => {
            qA = null
          }), 0));
          if (!YA(tt, pt)) {
            const At = QA(pt, ht.mirror, Lt);
            null == (Rt = tt.parentNode) || Rt.replaceChild(At, tt), tt = At
          }
          switch (pt.RRNodeType) {
            case zR.Document:
              if (!BA(tt, pt, ht.mirror, Lt)) {
                const Rt = Lt.getMeta(pt);
                Rt && (ht.mirror.removeNodeFromMap(tt), tt.close(), tt.open(), ht.mirror.add(tt, Rt), null == qA || qA.add(tt))
              }
              break;
            case zR.Element: {
              const Rt = tt,
                At = pt;
              switch (At.tagName) {
                case "IFRAME": {
                  const Rt = tt.contentDocument;
                  if (!Rt) break;
                  oA(Rt, pt.contentDocument, ht, Lt);
                  break
                }
              }
              At.shadowRoot && (Rt.shadowRoot || Rt.attachShadow({
                  mode: "open"
                }), IA(Rt.shadowRoot, At.shadowRoot, ht, Lt)),
                function(tt, pt, ht) {
                  const Lt = tt.attributes,
                    Rt = pt.attributes;
                  for (const bt in Rt) {
                    const Lt = Rt[bt],
                      Ut = ht.getMeta(pt);
                    if ((null == Ut ? void 0 : Ut.isSVG) && KA[bt]) tt.setAttributeNS(KA[bt], bt, Lt);
                    else if ("CANVAS" === pt.tagName && "rr_dataURL" === bt) {
                      const pt = document.createElement("img");
                      pt.src = Lt, pt.onload = () => {
                        const ht = tt.getContext("2d");
                        ht && ht.drawImage(pt, 0, 0, pt.width, pt.height)
                      }
                    } else {
                      if ("IFRAME" === pt.tagName && "srcdoc" === bt) continue;
                      try {
                        tt.setAttribute(bt, Lt)
                      } catch (At) {
                        console.warn(At)
                      }
                    }
                  }
                  for (const {
                      name: bt
                    }
                    of Array.from(Lt)) bt in Rt || tt.removeAttribute(bt);
                  pt.scrollLeft && (tt.scrollLeft = pt.scrollLeft), pt.scrollTop && (tt.scrollTop = pt.scrollTop)
                }(Rt, At, Lt);
              break
            }
          }
          return tt
        }(tt, pt, ht, Lt), IA(tt, pt, ht, Lt),
        function(tt, pt, ht) {
          var Lt;
          switch (pt.RRNodeType) {
            case zR.Document: {
              const tt = pt.scrollData;
              tt && ht.applyScroll(tt, !0);
              break
            }
            case zR.Element: {
              const Lt = tt,
                At = pt;
              switch (At.scrollData && ht.applyScroll(At.scrollData, !0), At.inputData && ht.applyInput(At.inputData), At.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const pt = tt,
                    ht = At;
                  void 0 !== ht.paused && (ht.paused ? pt.pause() : pt.play()), void 0 !== ht.muted && (pt.muted = ht.muted), void 0 !== ht.volume && (pt.volume = ht.volume), void 0 !== ht.currentTime && (pt.currentTime = ht.currentTime), void 0 !== ht.playbackRate && (pt.playbackRate = ht.playbackRate), void 0 !== ht.loop && (pt.loop = ht.loop);
                  break
                }
                case "CANVAS": {
                  const Rt = pt;
                  if (null !== Rt.rr_dataURL) {
                    const tt = document.createElement("img");
                    tt.onload = () => {
                      const pt = Lt.getContext("2d");
                      pt && pt.drawImage(tt, 0, 0, tt.width, tt.height)
                    }, tt.src = Rt.rr_dataURL
                  }
                  Rt.canvasMutations.forEach((pt => ht.applyCanvas(pt.event, pt.mutation, tt)));
                  break
                }
                case "STYLE": {
                  const tt = Lt.sheet;
                  tt && pt.rules.forEach((pt => ht.applyStyleSheetMutation(pt, tt)));
                  break
                }
                case "DIALOG": {
                  const tt = Lt,
                    pt = At,
                    ht = tt.open,
                    bt = tt.matches("dialog:modal"),
                    Ut = pt.open,
                    Gt = pt.isModal,
                    et = bt !== Gt,
                    kt = ht !== Ut;
                  if ((et || ht && kt) && tt.close(), Ut && (kt || et)) try {
                    Gt ? tt.showModal() : tt.show()
                  } catch (Rt) {
                    console.warn(Rt)
                  }
                  break
                }
              }
              break
            }
            case zR.Text:
            case zR.Comment:
            case zR.CDATA:
              tt.textContent !== pt.data && (tt.textContent = pt.data)
          }(null == qA ? void 0 : qA.has(tt)) && (qA.delete(tt), null == (Lt = ht.afterAppend) || Lt.call(ht, tt, ht.mirror.getId(tt)))
        }(tt, pt, ht)
    }

    function IA(tt, pt, ht, Lt) {
      const Rt = Array.from(tt.childNodes),
        At = pt.childNodes;
      if (0 === Rt.length && 0 === At.length) return;
      let bt, Ut, Gt = 0,
        et = Rt.length - 1,
        kt = 0,
        mt = At.length - 1,
        Tt = Rt[Gt],
        Ot = Rt[et],
        rt = At[kt],
        ft = At[mt];
      for (; Gt <= et && kt <= mt;)
        if (void 0 === Tt) Tt = Rt[++Gt];
        else if (void 0 === Ot) Ot = Rt[--et];
      else if (BA(Tt, rt, ht.mirror, Lt)) Tt = Rt[++Gt], rt = At[++kt];
      else if (BA(Ot, ft, ht.mirror, Lt)) Ot = Rt[--et], ft = At[--mt];
      else if (BA(Tt, ft, ht.mirror, Lt)) {
        try {
          tt.insertBefore(Tt, Ot.nextSibling)
        } catch (qt) {
          console.warn(qt)
        }
        Tt = Rt[++Gt], ft = At[--mt]
      } else if (BA(Ot, rt, ht.mirror, Lt)) {
        try {
          tt.insertBefore(Ot, Tt)
        } catch (qt) {
          console.warn(qt)
        }
        Ot = Rt[--et], rt = At[++kt]
      } else {
        if (!bt) {
          bt = {};
          for (let tt = Gt; tt <= et; tt++) {
            const pt = Rt[tt];
            pt && ht.mirror.hasNode(pt) && (bt[ht.mirror.getId(pt)] = tt)
          }
        }
        Ut = bt[Lt.getId(rt)];
        const pt = Rt[Ut];
        if (void 0 !== Ut && pt && BA(pt, rt, ht.mirror, Lt)) {
          try {
            tt.insertBefore(pt, Tt)
          } catch (qt) {
            console.warn(qt)
          }
          Rt[Ut] = void 0
        } else {
          const pt = QA(rt, ht.mirror, Lt);
          "#document" === tt.nodeName && Tt && (pt.nodeType === pt.DOCUMENT_TYPE_NODE && Tt.nodeType === Tt.DOCUMENT_TYPE_NODE || pt.nodeType === pt.ELEMENT_NODE && Tt.nodeType === Tt.ELEMENT_NODE) && (tt.removeChild(Tt), ht.mirror.removeNodeFromMap(Tt), Tt = Rt[++Gt]);
          try {
            tt.insertBefore(pt, Tt || null)
          } catch (qt) {
            console.warn(qt)
          }
        }
        rt = At[++kt]
      }
      if (Gt > et) {
        const pt = At[mt + 1];
        let Rt = null;
        for (pt && (Rt = ht.mirror.Bbt(Lt.getId(pt))); kt <= mt; ++kt) {
          const pt = QA(At[kt], ht.mirror, Lt);
          try {
            tt.insertBefore(pt, Rt)
          } catch (qt) {
            console.warn(qt)
          }
        }
      } else if (kt > mt)
        for (; Gt <= et; Gt++) {
          const pt = Rt[Gt];
          if (pt && pt.parentNode === tt) try {
            tt.removeChild(pt), ht.mirror.removeNodeFromMap(pt)
          } catch (qt) {
            console.warn(qt)
          }
        }
      let Kt = tt.firstChild,
        it = pt.firstChild;
      for (; null !== Kt && null !== it;) oA(Kt, it, ht, Lt), Kt = Kt.nextSibling, it = it.nextSibling
    }

    function QA(tt, pt, ht) {
      const Lt = ht.getId(tt),
        Rt = ht.getMeta(tt);
      let At = null;
      if (Lt > -1 && (At = pt.Bbt(Lt)), null !== At && YA(At, tt)) return At;
      switch (tt.RRNodeType) {
        case zR.Document:
          At = new Document;
          break;
        case zR.DocumentType:
          At = document.implementation.createDocumentType(tt.name, tt.publicId, tt.systemId);
          break;
        case zR.Element: {
          let pt = tt.tagName.toLowerCase();
          pt = iA[pt] || pt, At = Rt && "isSVG" in Rt && (null == Rt ? void 0 : Rt.isSVG) ? document.createElementNS(KA.svg, pt) : document.createElement(tt.tagName);
          break
        }
        case zR.Text:
          At = document.createTextNode(tt.data);
          break;
        case zR.Comment:
          At = document.createComment(tt.data);
          break;
        case zR.CDATA:
          At = document.createCDATASection(tt.data)
      }
      Rt && pt.add(At, {
        ...Rt
      });
      try {
        null == qA || qA.add(At)
      } catch (bt) {}
      return At
    }

    function YA(tt, pt) {
      return tt.nodeType === pt.nodeType && (tt.nodeType !== tt.ELEMENT_NODE || tt.tagName.toUpperCase() === pt.tagName)
    }

    function BA(tt, pt, ht, Lt) {
      const Rt = ht.getId(tt),
        At = Lt.getId(pt);
      return -1 !== Rt && Rt === At && YA(tt, pt)
    }
    class DA extends LA {
      constructor(tt) {
        super(), GL(this, "UNSERIALIZED_STARTING_ID", -2), GL(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), GL(this, "mirror", new nA), GL(this, "scrollData", null), tt && (this.mirror = tt)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(tt, pt, ht) {
        return new DA
      }
      createDocumentType(tt, pt, ht) {
        const Lt = new MA(tt, pt, ht);
        return Lt.ownerDocument = this, Lt
      }
      createElement(tt) {
        const pt = tt.toUpperCase();
        let ht;
        switch (pt) {
          case "AUDIO":
          case "VIDEO":
            ht = new jA(pt);
            break;
          case "IFRAME":
            ht = new dA(pt, this.mirror);
            break;
          case "CANVAS":
            ht = new XA(pt);
            break;
          case "STYLE":
            ht = new sA(pt);
            break;
          case "DIALOG":
            ht = new lA(pt);
            break;
          default:
            ht = new CA(pt)
        }
        return ht.ownerDocument = this, ht
      }
      createComment(tt) {
        const pt = new uA(tt);
        return pt.ownerDocument = this, pt
      }
      createCDATASection(tt) {
        const pt = new PA(tt);
        return pt.ownerDocument = this, pt
      }
      createTextNode(tt) {
        const pt = new WA(tt);
        return pt.ownerDocument = this, pt
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const MA = RA;
    class CA extends AA {
      constructor() {
        super(...arguments), GL(this, "inputData", null), GL(this, "scrollData", null)
      }
    }
    class jA extends bA {}
    class lA extends UA {}
    class XA extends CA {
      constructor() {
        super(...arguments), GL(this, "rr_dataURL", null), GL(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class sA extends CA {
      constructor() {
        super(...arguments), GL(this, "rules", [])
      }
    }
    class dA extends CA {
      constructor(tt, pt) {
        super(tt), GL(this, "contentDocument", new DA), this.contentDocument.mirror = pt
      }
    }
    const WA = GA,
      uA = eA,
      PA = kA;

    function gA(tt, pt, ht, Lt) {
      let Rt;
      switch (tt.nodeType) {
        case fA.DOCUMENT_NODE:
          Lt && "IFRAME" === Lt.nodeName ? Rt = Lt.contentDocument : (Rt = pt, Rt.compatMode = tt.compatMode);
          break;
        case fA.DOCUMENT_TYPE_NODE: {
          const ht = tt;
          Rt = pt.createDocumentType(ht.name, ht.publicId, ht.systemId);
          break
        }
        case fA.ELEMENT_NODE: {
          const ht = tt,
            Lt = (At = ht) instanceof HTMLFormElement ? "FORM" : At.tagName.toUpperCase();
          Rt = pt.createElement(Lt);
          const bt = Rt;
          for (const {
              name: tt,
              value: pt
            }
            of Array.from(ht.attributes)) bt.attributes[tt] = pt;
          ht.scrollLeft && (bt.scrollLeft = ht.scrollLeft), ht.scrollTop && (bt.scrollTop = ht.scrollTop);
          break
        }
        case fA.TEXT_NODE:
          Rt = pt.createTextNode(tt.textContent || "");
          break;
        case fA.CDATA_SECTION_NODE:
          Rt = pt.createCDATASection(tt.data);
          break;
        case fA.COMMENT_NODE:
          Rt = pt.createComment(tt.textContent || "");
          break;
        case fA.DOCUMENT_FRAGMENT_NODE:
          Rt = Lt.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var At;
      let bt = ht.getMeta(tt);
      return pt instanceof DA && (bt || (bt = vA(Rt, pt.unserializedId), ht.add(tt, bt)), pt.mirror.add(Rt, {
        ...bt
      })), Rt
    }

    function FA(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new mL,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new DA;
      return function tt(Lt, Rt) {
        const At = gA(Lt, ht, pt, Rt);
        if (null !== At)
          if ("IFRAME" !== (null == Rt ? void 0 : Rt.nodeName) && Lt.nodeType !== fA.DOCUMENT_FRAGMENT_NODE && (null == Rt || Rt.appendChild(At), At.parentNode = Rt, At.parentElement = Rt), "IFRAME" === Lt.nodeName) {
            const pt = Lt.contentDocument;
            pt && tt(pt, At)
          } else Lt.nodeType !== fA.DOCUMENT_NODE && Lt.nodeType !== fA.ELEMENT_NODE && Lt.nodeType !== fA.DOCUMENT_FRAGMENT_NODE || (Lt.nodeType === fA.ELEMENT_NODE && Lt.shadowRoot && tt(Lt.shadowRoot, At), Lt.childNodes.forEach((pt => tt(pt, At))))
      }(tt, null), ht
    }
    class nA {
      constructor() {
        GL(this, "idNodeMap", new Map), GL(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var pt;
        if (!tt) return -1;
        return (null == (pt = this.getMeta(tt)) ? void 0 : pt.id) ?? -1
      }
      Bbt(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const pt = this.getId(tt);
        this.idNodeMap.delete(pt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, pt) {
        const ht = pt.id;
        this.idNodeMap.set(ht, tt), this.nodeMetaMap.set(tt, pt)
      }
      replace(tt, pt) {
        const ht = this.Bbt(tt);
        if (ht) {
          const tt = this.nodeMetaMap.get(ht);
          tt && this.nodeMetaMap.set(pt, tt)
        }
        this.idNodeMap.set(tt, pt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function vA(tt, pt) {
      switch (tt.RRNodeType) {
        case zR.Document:
          return {
            id: pt, type: tt.RRNodeType, childNodes: []
          };
        case zR.DocumentType: {
          const ht = tt;
          return {
            id: pt,
            type: tt.RRNodeType,
            name: ht.name,
            publicId: ht.publicId,
            systemId: ht.systemId
          }
        }
        case zR.Element:
          return {
            id: pt, type: tt.RRNodeType, tagName: tt.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case zR.Text:
        case zR.Comment:
          return {
            id: pt, type: tt.RRNodeType, textContent: tt.textContent || ""
          };
        case zR.CDATA:
          return {
            id: pt, type: tt.RRNodeType, textContent: ""
          }
      }
    }
    const ZA = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      yA = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      NA = {},
      wA = {};

    function xA(tt) {
      if (NA[tt]) return NA[tt];
      const pt = globalThis[tt],
        ht = pt.prototype,
        Lt = tt in ZA ? ZA[tt] : void 0,
        Rt = Boolean(Lt && Lt.every((tt => {
          var pt, Lt;
          return Boolean(null == (Lt = null == (pt = Object.getOwnPropertyDescriptor(ht, tt)) ? void 0 : pt.get) ? void 0 : Lt.toString().includes("[native code]"))
        }))),
        At = tt in yA ? yA[tt] : void 0,
        bt = Boolean(At && At.every((tt => {
          var pt;
          return "function" === typeof ht[tt] && (null == (pt = ht[tt]) ? void 0 : pt.toString().includes("[native code]"))
        })));
      if (Rt && bt && !globalThis.Zone) return NA[tt] = pt.prototype, pt.prototype;
      try {
        const Lt = document.createElement("iframe");
        Lt.style.display = "none", document.body.appendChild(Lt);
        const Rt = Lt.contentWindow;
        if (!Rt) return pt.prototype;
        const At = Rt[tt].prototype;
        if (!At) return Lt.remove(), ht;
        const bt = navigator.userAgent;
        return bt.includes("Safari") && !bt.includes("Chrome") ? (Lt.classList.add("rr-block"), Lt.setAttribute("__rrwebUntaintedMutationObserver", ""), wA[tt] = () => Lt.remove()) : Lt.remove(), NA[tt] = At
      } catch {
        return ht
      }
    }
    const HA = {};

    function VA(tt, pt, ht) {
      var Lt, Rt;
      const At = null == (Lt = HA[tt]) ? void 0 : Lt[ht];
      if (At) return At.call(pt);
      const bt = xA(tt),
        Ut = null == (Rt = Object.getOwnPropertyDescriptor(bt, ht)) ? void 0 : Rt.get;
      return Ut ? ((HA[tt] || (HA[tt] = {}))[ht] = Ut, Ut.call(pt)) : pt[ht]
    }
    const cA = {};

    function zA(tt, pt, ht) {
      const Lt = `${tt}.${String(ht)}`;
      if (cA[Lt]) return cA[Lt].bind(pt);
      const Rt = xA(tt)[ht];
      return "function" !== typeof Rt ? pt[ht] : (cA[Lt] = Rt, Rt.bind(pt))
    }

    function aA() {
      return [xA("MutationObserver").constructor, wA.MutationObserver ?? (() => {})]
    }
    let EA = Date.now;

    function SA(tt, pt, ht) {
      try {
        if (!(pt in tt)) return () => {};
        const Lt = tt[pt],
          Rt = ht(Lt);
        return "function" === typeof Rt && (Rt.prototype = Rt.prototype || {}, Object.defineProperties(Rt, {
          __rrweb_original__: {
            enumerable: !1,
            value: Lt
          }
        })), tt[pt] = Rt, () => {
          tt[pt] = Lt
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (EA = () => (new Date).getTime());
    const JA = {
      ownerDocument: function(tt) {
        return VA("Node", tt, "ownerDocument")
      },
      childNodes: function(tt) {
        return VA("Node", tt, "childNodes")
      },
      parentNode: function(tt) {
        return VA("Node", tt, "parentNode")
      },
      parentElement: function(tt) {
        return VA("Node", tt, "parentElement")
      },
      textContent: function(tt) {
        return VA("Node", tt, "textContent")
      },
      firstChild: function(tt) {
        return VA("Node", tt, "firstChild")
      },
      lastChild: function(tt) {
        return VA("Node", tt, "lastChild")
      },
      nextSibling: function(tt) {
        return VA("Node", tt, "nextSibling")
      },
      previousSibling: function(tt) {
        return VA("Node", tt, "previousSibling")
      },
      contains: function(tt, pt) {
        return zA("Node", tt, "contains")(pt)
      },
      getRootNode: function(tt) {
        return zA("Node", tt, "getRootNode")()
      },
      host: function(tt) {
        return tt && "host" in tt ? VA("ShadowRoot", tt, "host") : null
      },
      styleSheets: function(tt) {
        return tt.styleSheets
      },
      shadowRoot: function(tt) {
        return tt && "shadowRoot" in tt ? VA("Element", tt, "shadowRoot") : null
      },
      querySelector: function(tt, pt) {
        return VA("Element", tt, "querySelector")(pt)
      },
      querySelectorAll: function(tt, pt) {
        return VA("Element", tt, "querySelectorAll")(pt)
      },
      nowTimestamp: EA,
      mutationObserverCtor: aA,
      patch: SA
    };

    function tb(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Lt = {
        capture: !0,
        passive: !0
      };
      return ht.addEventListener(tt, pt, Lt), () => ht.removeEventListener(tt, pt, Lt)
    }
    const pb = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let hb = {
      map: {},
      getId: () => (console.error(pb), -1),
      Bbt: () => (console.error(pb), null),
      removeNodeFromMap() {
        console.error(pb)
      },
      has: () => (console.error(pb), !1),
      reset() {
        console.error(pb)
      }
    };

    function Lb(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Lt = null,
        Rt = 0;
      return function() {
        for (var At = arguments.length, bt = new Array(At), Ut = 0; Ut < At; Ut++) bt[Ut] = arguments[Ut];
        const Gt = Date.now();
        Rt || !1 !== ht.leading || (Rt = Gt);
        const et = pt - (Gt - Rt),
          kt = this;
        et <= 0 || et > pt ? (Lt && (clearTimeout(Lt), Lt = null), Rt = Gt, tt.apply(kt, bt)) : Lt || !1 === ht.trailing || (Lt = setTimeout((() => {
          Rt = !1 === ht.leading ? 0 : Date.now(), Lt = null, tt.apply(kt, bt)
        }), et))
      }
    }

    function Rb(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const At = Rt.Object.getOwnPropertyDescriptor(tt, pt);
      return Rt.Object.defineProperty(tt, pt, Lt ? ht : {
        set(tt) {
          setTimeout((() => {
            ht.set.call(this, tt)
          }), 0), At && At.set && At.set.call(this, tt)
        }
      }), () => Rb(tt, pt, At || {}, !0)
    }

    function Ab(tt) {
      var pt, ht, Lt, Rt;
      const At = tt.document;
      return {
        left: At.scrollingElement ? At.scrollingElement.scrollLeft : void 0 !== tt.pageXOffset ? tt.pageXOffset : At.documentElement.scrollLeft || (null == At ? void 0 : At.body) && (null == (pt = JA.parentElement(At.body)) ? void 0 : pt.scrollLeft) || (null == (ht = null == At ? void 0 : At.body) ? void 0 : ht.scrollLeft) || 0,
        top: At.scrollingElement ? At.scrollingElement.scrollTop : void 0 !== tt.pageYOffset ? tt.pageYOffset : (null == At ? void 0 : At.documentElement.scrollTop) || (null == At ? void 0 : At.body) && (null == (Lt = JA.parentElement(At.body)) ? void 0 : Lt.scrollTop) || (null == (Rt = null == At ? void 0 : At.body) ? void 0 : Rt.scrollTop) || 0
      }
    }

    function bb() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Ub() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Gb(tt) {
      if (!tt) return null;
      return tt.nodeType === tt.ELEMENT_NODE ? tt : JA.parentElement(tt)
    }

    function eb(tt, pt, ht, Lt) {
      if (!tt) return !1;
      const Rt = Gb(tt);
      if (!Rt) return !1;
      try {
        if ("string" === typeof pt) {
          if (Rt.classList.contains(pt)) return !0;
          if (Lt && null !== Rt.closest("." + pt)) return !0
        } else if (Rp(Rt, pt, Lt)) return !0
      } catch (At) {}
      if (ht) {
        if (Rt.matches(ht)) return !0;
        if (Lt && null !== Rt.closest(ht)) return !0
      }
      return !1
    }

    function kb(tt, pt) {
      return -1 !== pt.getId(tt)
    }

    function mb(tt, pt, ht) {
      return !("TITLE" !== tt.tagName || !ht.headTitleMutations) || -2 === pt.getId(tt)
    }

    function Tb(tt, pt) {
      if (Qt(tt)) return !1;
      const ht = pt.getId(tt);
      if (!pt.has(ht)) return !0;
      const Lt = JA.parentNode(tt);
      return (!Lt || Lt.nodeType !== tt.DOCUMENT_NODE) && (!Lt || Tb(Lt, pt))
    }

    function Ob(tt) {
      return Boolean(tt.changedTouches)
    }

    function rb() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in tt && !tt.NodeList.prototype.forEach && (tt.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in tt && !tt.DOMTokenList.prototype.forEach && (tt.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function fb(tt) {
      const pt = {},
        ht = (tt, ht) => {
          const Lt = {
            value: tt,
            parent: ht,
            children: []
          };
          return pt[tt.node.id] = Lt, Lt
        },
        Lt = [];
      for (const Rt of tt) {
        const {
          nextId: tt,
          parentId: At
        } = Rt;
        if (tt && tt in pt) {
          const At = pt[tt];
          if (At.parent) {
            const tt = At.parent.children.indexOf(At);
            At.parent.children.splice(tt, 0, ht(Rt, At.parent))
          } else {
            const tt = Lt.indexOf(At);
            Lt.splice(tt, 0, ht(Rt, null))
          }
        } else if (At in pt) {
          const tt = pt[At];
          tt.children.push(ht(Rt, tt))
        } else Lt.push(ht(Rt, null))
      }
      return Lt
    }

    function Kb(tt, pt) {
      pt(tt.value);
      for (let ht = tt.children.length - 1; ht >= 0; ht--) Kb(tt.children[ht], pt)
    }

    function ib(tt, pt) {
      return Boolean("IFRAME" === tt.nodeName && pt.getMeta(tt))
    }

    function qb(tt, pt) {
      return Boolean("LINK" === tt.nodeName && tt.nodeType === tt.ELEMENT_NODE && tt.getAttribute && "stylesheet" === tt.getAttribute("rel") && pt.getMeta(tt))
    }

    function ob(tt, pt) {
      var ht, Lt;
      const Rt = null == (Lt = null == (ht = tt.ownerDocument) ? void 0 : ht.defaultView) ? void 0 : Lt.frameElement;
      if (!Rt || Rt === pt) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const At = Rt.getBoundingClientRect(),
        bt = ob(Rt, pt),
        Ut = At.height / Rt.clientHeight;
      return {
        x: At.x * bt.relativeScale + bt.x,
        y: At.y * bt.relativeScale + bt.y,
        relativeScale: Ut,
        absoluteScale: bt.absoluteScale * Ut
      }
    }

    function Ib(tt) {
      return !!tt && (tt instanceof hA && "shadowRoot" in tt ? Boolean(tt.shadowRoot) : Boolean(JA.shadowRoot(tt)))
    }

    function Qb(tt, pt) {
      const ht = null == tt ? void 0 : tt[pt[0]];
      return ht ? 1 === pt.length ? ht : Qb(ht.cssRules, pt.slice(1)) : null
    }

    function Yb(tt) {
      const pt = [...tt],
        ht = pt.pop();
      return {
        positions: pt,
        index: ht
      }
    }

    function Bb(tt) {
      const pt = new Set,
        ht = [];
      for (let Lt = tt.length; Lt--;) {
        const Rt = tt[Lt];
        pt.has(Rt.id) || (ht.push(Rt), pt.add(Rt.id))
      }
      return ht
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (hb = new Proxy(hb, {
      get: (tt, pt, ht) => ("map" === pt && console.error(pb), Reflect.get(tt, pt, ht))
    }));
    class Db {
      constructor() {
        At(this, "id", 1), At(this, "styleIDMap", new WeakMap), At(this, "idStyleMap", new Map)
      }
      getId(tt) {
        return this.styleIDMap.get(tt) ?? -1
      }
      has(tt) {
        return this.styleIDMap.has(tt)
      }
      add(tt, pt) {
        if (this.has(tt)) return this.getId(tt);
        let ht;
        return ht = void 0 === pt ? this.id++ : pt, this.styleIDMap.set(tt, ht), this.idStyleMap.set(ht, tt), ht
      }
      getStyle(tt) {
        return this.idStyleMap.get(tt) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function Mb(tt) {
      var pt;
      let ht = null;
      return "getRootNode" in tt && (null == (pt = JA.getRootNode(tt)) ? void 0 : pt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && JA.host(JA.getRootNode(tt)) && (ht = JA.host(JA.getRootNode(tt))), ht
    }

    function Cb(tt) {
      let pt, ht = tt;
      for (; pt = Mb(ht);) ht = pt;
      return ht
    }

    function jb(tt) {
      const pt = JA.ownerDocument(tt);
      if (!pt) return !1;
      const ht = Cb(tt);
      return JA.contains(pt, ht)
    }

    function lb(tt) {
      const pt = JA.ownerDocument(tt);
      return !!pt && (JA.contains(pt, tt) || jb(tt))
    }
    Symbol.toStringTag;
    var Xb = (tt => (tt[tt.DomContentLoaded = 0] = "DomContentLoaded", tt[tt.Load = 1] = "Load", tt[tt.FullSnapshot = 2] = "FullSnapshot", tt[tt.IncrementalSnapshot = 3] = "IncrementalSnapshot", tt[tt.Meta = 4] = "Meta", tt[tt.Custom = 5] = "Custom", tt[tt.Plugin = 6] = "Plugin", tt[tt.Asset = 7] = "Asset", tt))(Xb || {}),
      sb = (tt => (tt[tt.Mutation = 0] = "Mutation", tt[tt.MouseMove = 1] = "MouseMove", tt[tt.MouseInteraction = 2] = "MouseInteraction", tt[tt.Scroll = 3] = "Scroll", tt[tt.ViewportResize = 4] = "ViewportResize", tt[tt.Input = 5] = "Input", tt[tt.TouchMove = 6] = "TouchMove", tt[tt.MediaInteraction = 7] = "MediaInteraction", tt[tt.StyleSheetRule = 8] = "StyleSheetRule", tt[tt.CanvasMutation = 9] = "CanvasMutation", tt[tt.Font = 10] = "Font", tt[tt.Log = 11] = "Log", tt[tt.Drag = 12] = "Drag", tt[tt.StyleDeclaration = 13] = "StyleDeclaration", tt[tt.Selection = 14] = "Selection", tt[tt.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", tt[tt.CustomElement = 16] = "CustomElement", tt))(sb || {}),
      db = (tt => (tt[tt.MouseUp = 0] = "MouseUp", tt[tt.MouseDown = 1] = "MouseDown", tt[tt.Click = 2] = "Click", tt[tt.ContextMenu = 3] = "ContextMenu", tt[tt.DblClick = 4] = "DblClick", tt[tt.Focus = 5] = "Focus", tt[tt.Blur = 6] = "Blur", tt[tt.TouchStart = 7] = "TouchStart", tt[tt.TouchMove_Departed = 8] = "TouchMove_Departed", tt[tt.TouchEnd = 9] = "TouchEnd", tt[tt.TouchCancel = 10] = "TouchCancel", tt))(db || {}),
      Wb = (tt => (tt[tt.Mouse = 0] = "Mouse", tt[tt.Pen = 1] = "Pen", tt[tt.Touch = 2] = "Touch", tt))(Wb || {}),
      ub = (tt => (tt[tt["2D"] = 0] = "2D", tt[tt.WebGL = 1] = "WebGL", tt[tt.WebGL2 = 2] = "WebGL2", tt))(ub || {}),
      Pb = (tt => (tt[tt.Play = 0] = "Play", tt[tt.Pause = 1] = "Pause", tt[tt.Seeked = 2] = "Seeked", tt[tt.VolumeChange = 3] = "VolumeChange", tt[tt.RateChange = 4] = "RateChange", tt))(Pb || {}),
      gb = (tt => (tt.Start = "start", tt.Pause = "pause", tt.Resume = "resume", tt.Resize = "resize", tt.Finish = "finish", tt.FullsnapshotRebuilded = "fullsnapshot-rebuilded", tt.LoadStylesheetStart = "load-stylesheet-start", tt.LoadStylesheetEnd = "load-stylesheet-end", tt.SkipStart = "skip-start", tt.SkipEnd = "skip-end", tt.MouseInteraction = "mouse-interaction", tt.EventCast = "event-cast", tt.CustomEvent = "custom-event", tt.Flush = "flush", tt.StateChange = "state-change", tt.PlayBack = "play-back", tt.Destroy = "destroy", tt))(gb || {}),
      Fb = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Fb || {});
    const nb = (tt, pt) => `${tt}@${pt}`;
    class vb {
      constructor() {
        At(this, "frozen", !1), At(this, "locked", !1), At(this, "texts", []), At(this, "attributes", []), At(this, "attributeMap", new WeakMap), At(this, "removes", []), At(this, "mapRemoves", []), At(this, "movedMap", {}), At(this, "addedSet", new Set), At(this, "movedSet", new Set), At(this, "droppedSet", new Set), At(this, "removesSubTreeCache", new Set), At(this, "mutationCb"), At(this, "blockClass"), At(this, "blockSelector"), At(this, "maskTextClass"), At(this, "maskTextSelector"), At(this, "inlineStylesheet"), At(this, "maskInputOptions"), At(this, "maskTextFn"), At(this, "maskInputFn"), At(this, "keepIframeSrcFn"), At(this, "recordCanvas"), At(this, "inlineImages"), At(this, "slimDOMOptions"), At(this, "dataURLOptions"), At(this, "doc"), At(this, "mirror"), At(this, "iframeManager"), At(this, "stylesheetManager"), At(this, "shadowDomManager"), At(this, "canvasManager"), At(this, "processedNodeManager"), At(this, "unattachedDoc"), At(this, "processMutations", (tt => {
          tt.forEach(this.processMutation), this.emit()
        })), At(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const tt = [],
            pt = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const mt of this.movedSet) {
            const tt = JA.parentNode(mt);
            this.removesSubTreeCache.has(tt) && !this.movedSet.has(tt) || this.addedSet.add(mt)
          }
          let ht = null,
            Lt = null,
            Rt = -1,
            At = null,
            bt = !1;
          const Ut = new Set,
            Gt = this.addedSet.values();
          let et = Gt.next();
          for (; this.addedSet.size;) {
            if (null !== ht && this.addedSet.has(JA.previousSibling(ht))) At = ht, ht = JA.previousSibling(ht);
            else {
              for (this.addedSet.has(et.value) || (et = Gt.next()), ht = et.value; Lt = JA.parentNode(ht), this.addedSet.has(Lt);) ht = Lt;
              if (Ut.has(Lt)) Lt = null;
              else if (Lt) {
                if (lb(Lt) ? (bt = yb(this.droppedSet, Lt) || this.removesSubTreeCache.has(Lt), bt && yb(this.movedSet, ht) && (bt = !1)) : bt = !0, this.addedSet.has(JA.lastChild(Lt))) ht = JA.lastChild(Lt), At = null;
                else
                  for (; At = JA.nextSibling(ht), this.addedSet.has(At);) ht = At;
                if (Rt = Qt(Lt) ? this.mirror.getId(Mb(ht)) : this.mirror.getId(Lt), -1 === Rt && Lt.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const tt = JA.host(Lt);
                  Rt = this.mirror.getId(tt)
                }
              }
            }
            if (this.addedSet.delete(ht), !Lt || -1 === Rt) {
              Ut.add(ht);
              continue
            }
            if (bt) {
              this.droppedSet.add(ht);
              continue
            }
            let kt = !1;
            if (ht.nodeType === Node.TEXT_NODE) {
              const tt = Lt.tagName;
              if ("TEXTAREA" === tt) continue;
              "STYLE" === tt && pt.has(Rt) && (kt = !0)
            }
            let mt = At ? this.mirror.getId(At) : null;
            for (; - 2 === mt;) At = At && JA.nextSibling(At), mt = At && this.mirror.getId(At);
            if (-1 === mt) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", At), ht = null;
              continue
            }
            const Tt = ep(ht, {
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
              onSerialize: tt => {
                ib(tt, this.mirror) && this.iframeManager.addIframe(tt), qb(tt, this.mirror) && this.stylesheetManager.trackLinkElement(tt), Ib(ht) && this.shadowDomManager.addShadowRoot(JA.shadowRoot(ht), this.doc)
              },
              onIframeLoad: (tt, pt) => {
                this.iframeManager.attachIframe(tt, pt), this.shadowDomManager.observeAttachShadow(tt)
              },
              onStylesheetLoad: (tt, pt) => {
                this.stylesheetManager.attachLinkElement(tt, pt)
              },
              cssCaptured: kt
            });
            Tt && (tt.push({
              parentId: Rt,
              nextId: mt,
              node: Tt
            }), pt.add(Tt.id))
          }
          const kt = {
            texts: this.texts.map((tt => {
              const pt = tt.node,
                ht = JA.parentNode(pt);
              return ht && "TEXTAREA" === ht.tagName && this.genTextAreaValueMutation(ht), {
                id: this.mirror.getId(pt),
                value: tt.value
              }
            })).filter((tt => !pt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
            attributes: this.attributes.map((tt => {
              const {
                attributes: pt
              } = tt;
              if ("string" === typeof pt.style) {
                const ht = JSON.stringify(tt.styleDiff),
                  Lt = JSON.stringify(tt._unchangedStyles);
                ht.length < pt.style.length && (ht + Lt).split("var(").length === pt.style.split("var(").length && (pt.style = tt.styleDiff)
              }
              return {
                id: this.mirror.getId(tt.node),
                attributes: pt
              }
            })).filter((tt => !pt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
            removes: this.removes,
            adds: tt
          };
          (kt.texts.length || kt.attributes.length || kt.removes.length || kt.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(kt))
        })), At(this, "genTextAreaValueMutation", (tt => {
          let pt = this.attributeMap.get(tt);
          pt || (pt = {
            node: tt,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(pt), this.attributeMap.set(tt, pt));
          const ht = Array.from(JA.childNodes(tt), (tt => JA.textContent(tt) || "")).join("");
          pt.attributes.value = jt({
            element: tt,
            maskInputOptions: this.maskInputOptions,
            tagName: tt.tagName,
            type: st(tt),
            value: ht,
            maskInputFn: this.maskInputFn
          })
        })), At(this, "processMutation", (tt => {
          if (!mb(tt.target, this.mirror, this.slimDOMOptions)) switch (tt.type) {
            case "characterData": {
              const pt = JA.textContent(tt.target);
              eb(tt.target, this.blockClass, this.blockSelector, !1) || pt === tt.oldValue || this.texts.push({
                value: Ap(tt.target, this.maskTextClass, this.maskTextSelector, !0) && pt ? this.maskTextFn ? this.maskTextFn(pt, Gb(tt.target)) : pt.replace(/[\S]/g, "*") : pt,
                node: tt.target
              });
              break
            }
            case "attributes": {
              const ht = tt.target,
                Lt = lt(ht.tagName);
              let Rt = tt.attributeName,
                At = tt.target.getAttribute(Rt);
              if ("value" === Rt) {
                const tt = st(ht);
                At = jt({
                  element: ht,
                  maskInputOptions: this.maskInputOptions,
                  tagName: ht.tagName,
                  type: tt,
                  value: At,
                  maskInputFn: this.maskInputFn
                })
              }
              if (eb(tt.target, this.blockClass, this.blockSelector, !1) || At === tt.oldValue) return;
              let bt = this.attributeMap.get(tt.target);
              if ("iframe" === Lt && "src" === Rt && !this.keepIframeSrcFn(At)) {
                if (ht.contentDocument) return;
                Rt = "rr_src"
              }
              if (bt || (bt = {
                  node: tt.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(bt), this.attributeMap.set(tt.target, bt)), "type" === Rt && "input" === Lt && "password" === (tt.oldValue || "").toLowerCase() && ht.setAttribute("data-rr-is-password", "true"), !Lp(Lt, Rt))
                if (bt.attributes[Rt] = hp(this.doc, Lt, lt(Rt), At), "style" === Rt) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (pt) {
                    this.unattachedDoc = this.doc
                  }
                  const Lt = this.unattachedDoc.createElement("span");
                  tt.oldValue && Lt.setAttribute("style", tt.oldValue);
                  for (const tt of Array.from(ht.style)) {
                    const pt = ht.style.getPropertyValue(tt),
                      Rt = ht.style.getPropertyPriority(tt);
                    pt !== Lt.style.getPropertyValue(tt) || Rt !== Lt.style.getPropertyPriority(tt) ? bt.styleDiff[tt] = "" === Rt ? pt : [pt, Rt] : bt._unchangedStyles[tt] = [pt, Rt]
                  }
                  for (const tt of Array.from(Lt.style)) "" === ht.style.getPropertyValue(tt) && (bt.styleDiff[tt] = !1)
                } else "open" === Rt && "DIALOG" === ht.tagName && (ht.matches("dialog:modal") ? bt.attributes.rr_open_mode = "modal" : bt.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (eb(tt.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === tt.target.tagName) return void this.genTextAreaValueMutation(tt.target);
              tt.addedNodes.forEach((pt => this.genAdds(pt, tt.target))), tt.removedNodes.forEach((pt => {
                const ht = this.mirror.getId(pt),
                  Lt = Qt(tt.target) ? this.mirror.getId(JA.host(tt.target)) : this.mirror.getId(tt.target);
                eb(tt.target, this.blockClass, this.blockSelector, !1) || mb(pt, this.mirror, this.slimDOMOptions) || !kb(pt, this.mirror) || (this.addedSet.has(pt) ? (Zb(this.addedSet, pt), this.droppedSet.add(pt)) : this.addedSet.has(tt.target) && -1 === ht || Tb(tt.target, this.mirror) || (this.movedSet.has(pt) && this.movedMap[nb(ht, Lt)] ? Zb(this.movedSet, pt) : (this.removes.push({
                  parentId: Lt,
                  id: ht,
                  isShadow: !(!Qt(tt.target) || !Yt(tt.target)) || void 0
                }), function(tt, pt) {
                  const ht = [tt];
                  for (; ht.length;) {
                    const tt = ht.pop();
                    pt.has(tt) || (pt.add(tt), JA.childNodes(tt).forEach((tt => ht.push(tt))))
                  }
                }(pt, this.removesSubTreeCache))), this.mapRemoves.push(pt))
              }))
          }
        })), At(this, "genAdds", ((tt, pt) => {
          if (!this.processedNodeManager.inOtherBuffer(tt, this) && !this.addedSet.has(tt) && !this.movedSet.has(tt)) {
            if (this.mirror.hasNode(tt)) {
              if (mb(tt, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(tt);
              let ht = null;
              pt && this.mirror.hasNode(pt) && (ht = this.mirror.getId(pt)), ht && -1 !== ht && (this.movedMap[nb(this.mirror.getId(tt), ht)] = !0)
            } else this.addedSet.add(tt), this.droppedSet.delete(tt);
            eb(tt, this.blockClass, this.blockSelector, !1) || (JA.childNodes(tt).forEach((tt => this.genAdds(tt))), Ib(tt) && JA.childNodes(JA.shadowRoot(tt)).forEach((pt => {
              this.processedNodeManager.add(pt, this), this.genAdds(pt, tt)
            })))
          }
        }))
      }
      init(tt) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((pt => {
          this[pt] = tt[pt]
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

    function Zb(tt, pt) {
      tt.delete(pt), JA.childNodes(pt).forEach((pt => Zb(tt, pt)))
    }

    function yb(tt, pt) {
      return 0 !== tt.size && Nb(tt, pt)
    }

    function Nb(tt, pt) {
      if (tt.has(pt)) return !0;
      const ht = JA.parentNode(pt);
      return !!ht && Nb(tt, ht)
    }
    let wb;
    const xb = tt => {
        if (!wb) return tt;
        return function() {
          try {
            return tt(...arguments)
          } catch (pt) {
            if (wb && !0 === wb(pt)) return;
            throw pt
          }
        }
      },
      Hb = [];

    function Vb(tt) {
      try {
        if ("composedPath" in tt) {
          const pt = tt.composedPath();
          if (pt.length) return pt[0]
        } else if ("path" in tt && tt.path.length) return tt.path[0]
      } catch {}
      return tt && tt.target
    }

    function cb(tt, pt) {
      const ht = new vb;
      Hb.push(ht), ht.init(tt);
      const [Lt, Rt] = aA(), At = new Lt(xb(ht.processMutations.bind(ht)));
      return At.observe(pt, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [At, Rt]
    }

    function zb(tt) {
      let {
        mouseInteractionCb: pt,
        doc: ht,
        mirror: Lt,
        blockClass: Rt,
        blockSelector: At,
        sampling: bt
      } = tt;
      if (!1 === bt.mouseInteraction) return () => {};
      const Ut = !0 === bt.mouseInteraction || void 0 === bt.mouseInteraction ? {} : bt.mouseInteraction,
        Gt = [];
      let et = null;
      return Object.keys(db).filter((tt => Number.isNaN(Number(tt)) && !tt.endsWith("_Departed") && !1 !== Ut[tt])).forEach((tt => {
        let bt = lt(tt);
        const Ut = (tt => ht => {
          const bt = Vb(ht);
          if (eb(bt, Rt, At, !0)) return;
          let Ut = null,
            Gt = tt;
          if ("pointerType" in ht) {
            switch (ht.pointerType) {
              case "mouse":
                Ut = Wb.Mouse;
                break;
              case "touch":
                Ut = Wb.Touch;
                break;
              case "pen":
                Ut = Wb.Pen
            }
            Ut === Wb.Touch ? db[tt] === db.MouseDown ? Gt = "TouchStart" : db[tt] === db.MouseUp && (Gt = "TouchEnd") : Wb.Pen
          } else Ob(ht) && (Ut = Wb.Touch);
          null !== Ut ? (et = Ut, (Gt.startsWith("Touch") && Ut === Wb.Touch || Gt.startsWith("Mouse") && Ut === Wb.Mouse) && (Ut = null)) : db[tt] === db.Click && (Ut = et, et = null);
          const kt = Ob(ht) ? ht.changedTouches[0] : ht;
          if (!kt) return;
          const mt = Lt.getId(bt),
            {
              clientX: Tt,
              clientY: Ot
            } = kt;
          xb(pt)({
            type: db[Gt],
            id: mt,
            x: Tt,
            y: Ot,
            ...null !== Ut && {
              pointerType: Ut
            }
          })
        })(tt);
        if (window.PointerEvent) switch (db[tt]) {
          case db.MouseDown:
          case db.MouseUp:
            bt = bt.replace("mouse", "pointer");
            break;
          case db.TouchStart:
          case db.TouchEnd:
            return
        }
        Gt.push(tb(bt, Ut, ht))
      })), xb((() => {
        Gt.forEach((tt => tt()))
      }))
    }

    function ab(tt) {
      let {
        scrollCb: pt,
        doc: ht,
        mirror: Lt,
        blockClass: Rt,
        blockSelector: At,
        sampling: bt
      } = tt;
      const Ut = xb(Lb(xb((tt => {
        const bt = Vb(tt);
        if (!bt || eb(bt, Rt, At, !0)) return;
        const Ut = Lt.getId(bt);
        if (bt === ht && ht.defaultView) {
          const tt = Ab(ht.defaultView);
          pt({
            id: Ut,
            x: tt.left,
            y: tt.top
          })
        } else pt({
          id: Ut,
          x: bt.scrollLeft,
          y: bt.scrollTop
        })
      })), bt.scroll || 100));
      return tb("scroll", Ut, ht)
    }
    const Eb = ["INPUT", "TEXTAREA", "SELECT"],
      Sb = new WeakMap;

    function Jb(tt) {
      return function tt(pt, ht) {
        if (LU("CSSGroupingRule") && pt.parentRule instanceof CSSGroupingRule || LU("CSSMediaRule") && pt.parentRule instanceof CSSMediaRule || LU("CSSSupportsRule") && pt.parentRule instanceof CSSSupportsRule || LU("CSSConditionRule") && pt.parentRule instanceof CSSConditionRule) {
          const Lt = Array.from(pt.parentRule.cssRules).indexOf(pt);
          return ht.unshift(Lt), tt(pt.parentRule, ht)
        }
        if (pt.parentStyleSheet) {
          const tt = Array.from(pt.parentStyleSheet.cssRules).indexOf(pt);
          ht.unshift(tt)
        }
        return ht
      }(tt, [])
    }

    function tU(tt, pt, ht) {
      let Lt, Rt;
      return tt ? (tt.ownerNode ? Lt = pt.getId(tt.ownerNode) : Rt = ht.getId(tt), {
        styleId: Rt,
        id: Lt
      }) : {}
    }

    function pU(tt, pt) {
      let {
        mirror: ht,
        stylesheetManager: Lt
      } = tt;
      var Rt, At, bt;
      let Ut = null;
      Ut = "#document" === pt.nodeName ? ht.getId(pt) : ht.getId(JA.host(pt));
      const Gt = "#document" === pt.nodeName ? null == (Rt = pt.defaultView) ? void 0 : Rt.Document : null == (bt = null == (At = pt.ownerDocument) ? void 0 : At.defaultView) ? void 0 : bt.ShadowRoot,
        et = (null == Gt ? void 0 : Gt.prototype) ? Object.getOwnPropertyDescriptor(null == Gt ? void 0 : Gt.prototype, "adoptedStyleSheets") : void 0;
      return null !== Ut && -1 !== Ut && Gt && et ? (Object.defineProperty(pt, "adoptedStyleSheets", {
        configurable: et.configurable,
        enumerable: et.enumerable,
        get() {
          var tt;
          return null == (tt = et.get) ? void 0 : tt.call(this)
        },
        set(tt) {
          var pt;
          const ht = null == (pt = et.set) ? void 0 : pt.call(this, tt);
          if (null !== Ut && -1 !== Ut) try {
            Lt.adoptStyleSheets(tt, Ut)
          } catch (Rt) {}
          return ht
        }
      }), xb((() => {
        Object.defineProperty(pt, "adoptedStyleSheets", {
          configurable: et.configurable,
          enumerable: et.enumerable,
          get: et.get,
          set: et.set
        })
      }))) : () => {}
    }

    function hU(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ht = tt.doc.defaultView;
      if (!ht) return () => {};
      let Lt;
      ! function(tt, pt) {
        const {
          mutationCb: ht,
          mousemoveCb: Lt,
          mouseInteractionCb: Rt,
          scrollCb: At,
          viewportResizeCb: bt,
          inputCb: Ut,
          mediaInteractionCb: Gt,
          styleSheetRuleCb: et,
          styleDeclarationCb: kt,
          canvasMutationCb: mt,
          fontCb: Tt,
          selectionCb: Ot,
          customElementCb: rt
        } = tt;
        tt.mutationCb = function() {
          pt.mutation && pt.mutation(...arguments), ht(...arguments)
        }, tt.mousemoveCb = function() {
          pt.mousemove && pt.mousemove(...arguments), Lt(...arguments)
        }, tt.mouseInteractionCb = function() {
          pt.mouseInteraction && pt.mouseInteraction(...arguments), Rt(...arguments)
        }, tt.scrollCb = function() {
          pt.scroll && pt.scroll(...arguments), At(...arguments)
        }, tt.viewportResizeCb = function() {
          pt.viewportResize && pt.viewportResize(...arguments), bt(...arguments)
        }, tt.inputCb = function() {
          pt.input && pt.input(...arguments), Ut(...arguments)
        }, tt.mediaInteractionCb = function() {
          pt.mediaInteaction && pt.mediaInteaction(...arguments), Gt(...arguments)
        }, tt.styleSheetRuleCb = function() {
          pt.styleSheetRule && pt.styleSheetRule(...arguments), et(...arguments)
        }, tt.styleDeclarationCb = function() {
          pt.styleDeclaration && pt.styleDeclaration(...arguments), kt(...arguments)
        }, tt.canvasMutationCb = function() {
          pt.canvasMutation && pt.canvasMutation(...arguments), mt(...arguments)
        }, tt.fontCb = function() {
          pt.font && pt.font(...arguments), Tt(...arguments)
        }, tt.selectionCb = function() {
          pt.selection && pt.selection(...arguments), Ot(...arguments)
        }, tt.customElementCb = function() {
          pt.customElement && pt.customElement(...arguments), rt(...arguments)
        }
      }(tt, pt);
      let Rt = () => {};
      tt.recordDOM && ([Lt, Rt] = cb(tt, tt.doc));
      const At = function(tt) {
          let {
            mousemoveCb: pt,
            sampling: ht,
            doc: Lt,
            mirror: Rt
          } = tt;
          if (!1 === ht.mousemove) return () => {};
          const At = "number" === typeof ht.mousemove ? ht.mousemove : 50,
            bt = "number" === typeof ht.mousemoveCallback ? ht.mousemoveCallback : 500;
          let Ut, Gt = [];
          const et = Lb(xb((tt => {
              const ht = Date.now() - Ut;
              pt(Gt.map((tt => (tt.timeOffset -= ht, tt))), tt), Gt = [], Ut = null
            })), bt),
            kt = xb(Lb(xb((tt => {
              const pt = Vb(tt),
                {
                  clientX: ht,
                  clientY: Lt
                } = Ob(tt) ? tt.changedTouches[0] : tt;
              Ut || (Ut = EA()), Gt.push({
                x: ht,
                y: Lt,
                id: Rt.getId(pt),
                timeOffset: EA() - Ut
              }), et("undefined" !== typeof DragEvent && tt instanceof DragEvent ? sb.Drag : tt instanceof MouseEvent ? sb.MouseMove : sb.TouchMove)
            })), At, {
              trailing: !1
            })),
            mt = [tb("mousemove", kt, Lt), tb("touchmove", kt, Lt), tb("drag", kt, Lt)];
          return xb((() => {
            mt.forEach((tt => tt()))
          }))
        }(tt),
        bt = zb(tt),
        Ut = ab(tt),
        Gt = function(tt, pt) {
          let {
            viewportResizeCb: ht
          } = tt, {
            win: Lt
          } = pt, Rt = -1, At = -1;
          return tb("resize", xb(Lb(xb((() => {
            const tt = bb(),
              pt = Ub();
            Rt === tt && At === pt || (ht({
              width: Number(pt),
              height: Number(tt)
            }), Rt = tt, At = pt)
          })), 200)), Lt)
        }(tt, {
          win: ht
        }),
        et = function(tt) {
          let {
            inputCb: pt,
            doc: ht,
            mirror: Lt,
            blockClass: Rt,
            blockSelector: At,
            ignoreClass: bt,
            ignoreSelector: Ut,
            maskInputOptions: Gt,
            maskInputFn: et,
            sampling: kt,
            userTriggeredOnInput: mt
          } = tt;

          function Tt(tt) {
            let pt = Vb(tt);
            const Lt = tt.isTrusted,
              kt = pt && pt.tagName;
            if (pt && "OPTION" === kt && (pt = JA.parentElement(pt)), !pt || !kt || Eb.indexOf(kt) < 0 || eb(pt, Rt, At, !0)) return;
            if (pt.classList.contains(bt) || Ut && pt.matches(Ut)) return;
            let Tt = pt.value,
              rt = !1;
            const ft = st(pt) || "";
            "radio" === ft || "checkbox" === ft ? rt = pt.checked : (Gt[kt.toLowerCase()] || Gt[ft]) && (Tt = jt({
              element: pt,
              maskInputOptions: Gt,
              tagName: kt,
              type: ft,
              value: Tt,
              maskInputFn: et
            })), Ot(pt, mt ? {
              text: Tt,
              isChecked: rt,
              userTriggered: Lt
            } : {
              text: Tt,
              isChecked: rt
            });
            const Kt = pt.name;
            "radio" === ft && Kt && rt && ht.querySelectorAll(`input[type="radio"][name="${Kt}"]`).forEach((tt => {
              if (tt !== pt) {
                const pt = tt.value;
                Ot(tt, mt ? {
                  text: pt,
                  isChecked: !rt,
                  userTriggered: !1
                } : {
                  text: pt,
                  isChecked: !rt
                })
              }
            }))
          }

          function Ot(tt, ht) {
            const Rt = Sb.get(tt);
            if (!Rt || Rt.text !== ht.text || Rt.isChecked !== ht.isChecked) {
              Sb.set(tt, ht);
              const Rt = Lt.getId(tt);
              xb(pt)({
                ...ht,
                id: Rt
              })
            }
          }
          const rt = ("last" === kt.input ? ["change"] : ["input", "change"]).map((tt => tb(tt, xb(Tt), ht))),
            ft = ht.defaultView;
          if (!ft) return () => {
            rt.forEach((tt => tt()))
          };
          const Kt = ft.Object.getOwnPropertyDescriptor(ft.HTMLInputElement.prototype, "value"),
            it = [
              [ft.HTMLInputElement.prototype, "value"],
              [ft.HTMLInputElement.prototype, "checked"],
              [ft.HTMLSelectElement.prototype, "value"],
              [ft.HTMLTextAreaElement.prototype, "value"],
              [ft.HTMLSelectElement.prototype, "selectedIndex"],
              [ft.HTMLOptionElement.prototype, "selected"]
            ];
          return Kt && Kt.set && rt.push(...it.map((tt => Rb(tt[0], tt[1], {
            set() {
              xb(Tt)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, ft)))), xb((() => {
            rt.forEach((tt => tt()))
          }))
        }(tt),
        kt = function(tt) {
          let {
            mediaInteractionCb: pt,
            blockClass: ht,
            blockSelector: Lt,
            mirror: Rt,
            sampling: At,
            doc: bt
          } = tt;
          const Ut = xb((tt => Lb(xb((At => {
              const bt = Vb(At);
              if (!bt || eb(bt, ht, Lt, !0)) return;
              const {
                currentTime: Ut,
                volume: Gt,
                muted: et,
                playbackRate: kt,
                loop: mt
              } = bt;
              pt({
                type: tt,
                id: Rt.getId(bt),
                currentTime: Ut,
                volume: Gt,
                muted: et,
                playbackRate: kt,
                loop: mt
              })
            })), At.media || 500))),
            Gt = [tb("play", Ut(Pb.Play), bt), tb("pause", Ut(Pb.Pause), bt), tb("seeked", Ut(Pb.Seeked), bt), tb("volumechange", Ut(Pb.VolumeChange), bt), tb("ratechange", Ut(Pb.RateChange), bt)];
          return xb((() => {
            Gt.forEach((tt => tt()))
          }))
        }(tt);
      let mt = () => {},
        Tt = () => {},
        Ot = () => {},
        rt = () => {};
      tt.recordDOM && (mt = function(tt, pt) {
        let {
          styleSheetRuleCb: ht,
          mirror: Lt,
          stylesheetManager: Rt
        } = tt, {
          win: At
        } = pt;
        if (!At.CSSStyleSheet || !At.CSSStyleSheet.prototype) return () => {};
        const bt = At.CSSStyleSheet.prototype.insertRule;
        At.CSSStyleSheet.prototype.insertRule = new Proxy(bt, {
          apply: xb(((tt, pt, At) => {
            const [bt, Ut] = At, {
              id: Gt,
              styleId: et
            } = tU(pt, Lt, Rt.styleMirror);
            return (Gt && -1 !== Gt || et && -1 !== et) && ht({
              id: Gt,
              styleId: et,
              adds: [{
                rule: bt,
                index: Ut
              }]
            }), tt.apply(pt, At)
          }))
        }), At.CSSStyleSheet.prototype.addRule = function(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Lt = `${tt} { ${pt} }`;
          return At.CSSStyleSheet.prototype.insertRule.apply(this, [Lt, ht])
        };
        const Ut = At.CSSStyleSheet.prototype.deleteRule;
        let Gt, et;
        At.CSSStyleSheet.prototype.deleteRule = new Proxy(Ut, {
          apply: xb(((tt, pt, At) => {
            const [bt] = At, {
              id: Ut,
              styleId: Gt
            } = tU(pt, Lt, Rt.styleMirror);
            return (Ut && -1 !== Ut || Gt && -1 !== Gt) && ht({
              id: Ut,
              styleId: Gt,
              removes: [{
                index: bt
              }]
            }), tt.apply(pt, At)
          }))
        }), At.CSSStyleSheet.prototype.removeRule = function(tt) {
          return At.CSSStyleSheet.prototype.deleteRule.apply(this, [tt])
        }, At.CSSStyleSheet.prototype.replace && (Gt = At.CSSStyleSheet.prototype.replace, At.CSSStyleSheet.prototype.replace = new Proxy(Gt, {
          apply: xb(((tt, pt, At) => {
            const [bt] = At, {
              id: Ut,
              styleId: Gt
            } = tU(pt, Lt, Rt.styleMirror);
            return (Ut && -1 !== Ut || Gt && -1 !== Gt) && ht({
              id: Ut,
              styleId: Gt,
              replace: bt
            }), tt.apply(pt, At)
          }))
        })), At.CSSStyleSheet.prototype.replaceSync && (et = At.CSSStyleSheet.prototype.replaceSync, At.CSSStyleSheet.prototype.replaceSync = new Proxy(et, {
          apply: xb(((tt, pt, At) => {
            const [bt] = At, {
              id: Ut,
              styleId: Gt
            } = tU(pt, Lt, Rt.styleMirror);
            return (Ut && -1 !== Ut || Gt && -1 !== Gt) && ht({
              id: Ut,
              styleId: Gt,
              replaceSync: bt
            }), tt.apply(pt, At)
          }))
        }));
        const kt = {};
        RU("CSSGroupingRule") ? kt.CSSGroupingRule = At.CSSGroupingRule : (RU("CSSMediaRule") && (kt.CSSMediaRule = At.CSSMediaRule), RU("CSSConditionRule") && (kt.CSSConditionRule = At.CSSConditionRule), RU("CSSSupportsRule") && (kt.CSSSupportsRule = At.CSSSupportsRule));
        const mt = {};
        return Object.entries(kt).forEach((tt => {
          let [pt, At] = tt;
          mt[pt] = {
            insertRule: At.prototype.insertRule,
            deleteRule: At.prototype.deleteRule
          }, At.prototype.insertRule = new Proxy(mt[pt].insertRule, {
            apply: xb(((tt, pt, At) => {
              const [bt, Ut] = At, {
                id: Gt,
                styleId: et
              } = tU(pt.parentStyleSheet, Lt, Rt.styleMirror);
              return (Gt && -1 !== Gt || et && -1 !== et) && ht({
                id: Gt,
                styleId: et,
                adds: [{
                  rule: bt,
                  index: [...Jb(pt), Ut || 0]
                }]
              }), tt.apply(pt, At)
            }))
          }), At.prototype.deleteRule = new Proxy(mt[pt].deleteRule, {
            apply: xb(((tt, pt, At) => {
              const [bt] = At, {
                id: Ut,
                styleId: Gt
              } = tU(pt.parentStyleSheet, Lt, Rt.styleMirror);
              return (Ut && -1 !== Ut || Gt && -1 !== Gt) && ht({
                id: Ut,
                styleId: Gt,
                removes: [{
                  index: [...Jb(pt), bt]
                }]
              }), tt.apply(pt, At)
            }))
          })
        })), xb((() => {
          At.CSSStyleSheet.prototype.insertRule = bt, At.CSSStyleSheet.prototype.deleteRule = Ut, Gt && (At.CSSStyleSheet.prototype.replace = Gt), et && (At.CSSStyleSheet.prototype.replaceSync = et), Object.entries(kt).forEach((tt => {
            let [pt, ht] = tt;
            ht.prototype.insertRule = mt[pt].insertRule, ht.prototype.deleteRule = mt[pt].deleteRule
          }))
        }))
      }(tt, {
        win: ht
      }), Tt = pU(tt, tt.doc), Ot = function(tt, pt) {
        let {
          styleDeclarationCb: ht,
          mirror: Lt,
          ignoreCSSAttributes: Rt,
          stylesheetManager: At
        } = tt, {
          win: bt
        } = pt;
        const Ut = bt.CSSStyleDeclaration.prototype.setProperty;
        bt.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ut, {
          apply: xb(((tt, pt, bt) => {
            var Gt;
            const [et, kt, mt] = bt;
            if (Rt.has(et)) return Ut.apply(pt, [et, kt, mt]);
            const {
              id: Tt,
              styleId: Ot
            } = tU(null == (Gt = pt.parentRule) ? void 0 : Gt.parentStyleSheet, Lt, At.styleMirror);
            return (Tt && -1 !== Tt || Ot && -1 !== Ot) && ht({
              id: Tt,
              styleId: Ot,
              set: {
                property: et,
                value: kt,
                priority: mt
              },
              index: Jb(pt.parentRule)
            }), tt.apply(pt, bt)
          }))
        });
        const Gt = bt.CSSStyleDeclaration.prototype.removeProperty;
        return bt.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Gt, {
          apply: xb(((tt, pt, bt) => {
            var Ut;
            const [et] = bt;
            if (Rt.has(et)) return Gt.apply(pt, [et]);
            const {
              id: kt,
              styleId: mt
            } = tU(null == (Ut = pt.parentRule) ? void 0 : Ut.parentStyleSheet, Lt, At.styleMirror);
            return (kt && -1 !== kt || mt && -1 !== mt) && ht({
              id: kt,
              styleId: mt,
              remove: {
                property: et
              },
              index: Jb(pt.parentRule)
            }), tt.apply(pt, bt)
          }))
        }), xb((() => {
          bt.CSSStyleDeclaration.prototype.setProperty = Ut, bt.CSSStyleDeclaration.prototype.removeProperty = Gt
        }))
      }(tt, {
        win: ht
      }), tt.collectFonts && (rt = function(tt) {
        let {
          fontCb: pt,
          doc: ht
        } = tt;
        const Lt = ht.defaultView;
        if (!Lt) return () => {};
        const Rt = [],
          At = new WeakMap,
          bt = Lt.FontFace;
        Lt.FontFace = function(tt, pt, ht) {
          const Lt = new bt(tt, pt, ht);
          return At.set(Lt, {
            family: tt,
            buffer: "string" !== typeof pt,
            descriptors: ht,
            fontSource: "string" === typeof pt ? pt : JSON.stringify(Array.from(new Uint8Array(pt)))
          }), Lt
        };
        const Ut = SA(ht.fonts, "add", (function(tt) {
          return function(ht) {
            return setTimeout(xb((() => {
              const tt = At.get(ht);
              tt && (pt(tt), At.delete(ht))
            })), 0), tt.apply(this, [ht])
          }
        }));
        return Rt.push((() => {
          Lt.FontFace = bt
        })), Rt.push(Ut), xb((() => {
          Rt.forEach((tt => tt()))
        }))
      }(tt)));
      const ft = function(tt) {
          const {
            doc: pt,
            mirror: ht,
            blockClass: Lt,
            blockSelector: Rt,
            selectionCb: At
          } = tt;
          let bt = !0;
          const Ut = xb((() => {
            const tt = pt.getSelection();
            if (!tt || bt && (null == tt ? void 0 : tt.isCollapsed)) return;
            bt = tt.isCollapsed || !1;
            const Ut = [],
              Gt = tt.rangeCount || 0;
            for (let pt = 0; pt < Gt; pt++) {
              const At = tt.getRangeAt(pt),
                {
                  startContainer: bt,
                  startOffset: Gt,
                  endContainer: et,
                  endOffset: kt
                } = At;
              eb(bt, Lt, Rt, !0) || eb(et, Lt, Rt, !0) || Ut.push({
                start: ht.getId(bt),
                startOffset: Gt,
                end: ht.getId(et),
                endOffset: kt
              })
            }
            At({
              CK: Ut
            })
          }));
          return Ut(), tb("selectionchange", Ut)
        }(tt),
        Kt = function(tt) {
          let {
            doc: pt,
            customElementCb: ht
          } = tt;
          const Lt = pt.defaultView;
          return Lt && Lt.customElements ? SA(Lt.customElements, "define", (function(tt) {
            return function(pt, Lt, Rt) {
              try {
                ht({
                  define: {
                    name: pt
                  }
                })
              } catch (At) {
                console.warn(`Custom element callback failed for ${pt}`)
              }
              return tt.apply(this, [pt, Lt, Rt])
            }
          })) : () => {}
        }(tt),
        it = [];
      for (const qt of tt.plugins) it.push(qt.observer(qt.callback, ht, qt.options));
      return xb((() => {
        Hb.forEach((tt => tt.reset())), null == Lt || Lt.disconnect(), Rt(), At(), bt(), Ut(), Gt(), et(), kt(), mt(), Tt(), Ot(), rt(), ft(), Kt(), it.forEach((tt => tt()))
      }))
    }

    function LU(tt) {
      return "undefined" !== typeof window[tt]
    }

    function RU(tt) {
      return Boolean("undefined" !== typeof window[tt] && window[tt].prototype && "insertRule" in window[tt].prototype && "deleteRule" in window[tt].prototype)
    }
    class AU {
      constructor(tt) {
        At(this, "iframeIdToRemoteIdMap", new WeakMap), At(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = tt
      }
      getId(tt, pt, ht, Lt) {
        const Rt = ht || this.getIdToRemoteIdMap(tt),
          At = Lt || this.getRemoteIdToIdMap(tt);
        let bt = Rt.get(pt);
        return bt || (bt = this.generateIdFn(), Rt.set(pt, bt), At.set(bt, pt)), bt
      }
      getIds(tt, pt) {
        const ht = this.getIdToRemoteIdMap(tt),
          Lt = this.getRemoteIdToIdMap(tt);
        return pt.map((pt => this.getId(tt, pt, ht, Lt)))
      }
      getRemoteId(tt, pt, ht) {
        const Lt = ht || this.getRemoteIdToIdMap(tt);
        if ("number" !== typeof pt) return pt;
        const Rt = Lt.get(pt);
        return Rt || -1
      }
      getRemoteIds(tt, pt) {
        const ht = this.getRemoteIdToIdMap(tt);
        return pt.map((pt => this.getRemoteId(tt, pt, ht)))
      }
      reset(tt) {
        if (!tt) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(tt), this.iframeRemoteIdToIdMap.delete(tt)
      }
      getIdToRemoteIdMap(tt) {
        let pt = this.iframeIdToRemoteIdMap.get(tt);
        return pt || (pt = new Map, this.iframeIdToRemoteIdMap.set(tt, pt)), pt
      }
      getRemoteIdToIdMap(tt) {
        let pt = this.iframeRemoteIdToIdMap.get(tt);
        return pt || (pt = new Map, this.iframeRemoteIdToIdMap.set(tt, pt)), pt
      }
    }
    class bU {
      constructor(tt) {
        At(this, "iframes", new WeakMap), At(this, "crossOriginIframeMap", new WeakMap), At(this, "crossOriginIframeMirror", new AU(Ht)), At(this, "crossOriginIframeStyleMirror"), At(this, "crossOriginIframeRootIdMap", new WeakMap), At(this, "mirror"), At(this, "mutationCb"), At(this, "wrappedEmit"), At(this, "loadListener"), At(this, "stylesheetManager"), At(this, "recordCrossOriginIframes"), this.mutationCb = tt.mutationCb, this.wrappedEmit = tt.wrappedEmit, this.stylesheetManager = tt.stylesheetManager, this.recordCrossOriginIframes = tt.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new AU(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = tt.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(tt) {
        this.iframes.set(tt, !0), tt.contentWindow && this.crossOriginIframeMap.set(tt.contentWindow, tt)
      }
      addLoadListener(tt) {
        this.loadListener = tt
      }
      attachIframe(tt, pt) {
        var ht, Lt;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(tt),
            nextId: null,
            node: pt
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (ht = tt.contentWindow) || ht.addEventListener("message", this.handleMessage.bind(this))), null == (Lt = this.loadListener) || Lt.call(this, tt), tt.contentDocument && tt.contentDocument.adoptedStyleSheets && tt.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(tt.contentDocument.adoptedStyleSheets, this.mirror.getId(tt.contentDocument))
      }
      handleMessage(tt) {
        const pt = tt;
        if ("rrweb" !== pt.data.type || pt.origin !== pt.data.origin) return;
        if (!tt.source) return;
        const ht = this.crossOriginIframeMap.get(tt.source);
        if (!ht) return;
        const Lt = this.transformCrossOriginEvent(ht, pt.data.event);
        Lt && this.wrappedEmit(Lt, pt.data.isCheckout)
      }
      transformCrossOriginEvent(tt, pt) {
        var ht;
        switch (pt.type) {
          case Xb.FullSnapshot: {
            this.crossOriginIframeMirror.reset(tt), this.crossOriginIframeStyleMirror.reset(tt), this.replaceIdOnNode(pt.data.node, tt);
            const ht = pt.data.node.id;
            return this.crossOriginIframeRootIdMap.set(tt, ht), this.patchRootIdOnNode(pt.data.node, ht), {
              timestamp: pt.timestamp,
              type: Xb.IncrementalSnapshot,
              data: {
                source: sb.Mutation,
                adds: [{
                  parentId: this.mirror.getId(tt),
                  nextId: null,
                  node: pt.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Xb.Meta:
          case Xb.Load:
          case Xb.DomContentLoaded:
            return !1;
          case Xb.Plugin:
            return pt;
          case Xb.Custom:
            return this.replaceIds(pt.data.payload, tt, ["id", "parentId", "previousId", "nextId"]), pt;
          case Xb.IncrementalSnapshot:
            switch (pt.data.source) {
              case sb.Mutation:
                return pt.data.adds.forEach((pt => {
                  this.replaceIds(pt, tt, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(pt.node, tt);
                  const ht = this.crossOriginIframeRootIdMap.get(tt);
                  ht && this.patchRootIdOnNode(pt.node, ht)
                })), pt.data.removes.forEach((pt => {
                  this.replaceIds(pt, tt, ["parentId", "id"])
                })), pt.data.attributes.forEach((pt => {
                  this.replaceIds(pt, tt, ["id"])
                })), pt.data.texts.forEach((pt => {
                  this.replaceIds(pt, tt, ["id"])
                })), pt;
              case sb.Drag:
              case sb.TouchMove:
              case sb.MouseMove:
                return pt.data.positions.forEach((pt => {
                  this.replaceIds(pt, tt, ["id"])
                })), pt;
              case sb.ViewportResize:
                return !1;
              case sb.MediaInteraction:
              case sb.MouseInteraction:
              case sb.Scroll:
              case sb.CanvasMutation:
              case sb.Input:
                return this.replaceIds(pt.data, tt, ["id"]), pt;
              case sb.StyleSheetRule:
              case sb.StyleDeclaration:
                return this.replaceIds(pt.data, tt, ["id"]), this.replaceStyleIds(pt.data, tt, ["styleId"]), pt;
              case sb.Font:
                return pt;
              case sb.Selection:
                return pt.data.CK.forEach((pt => {
                  this.replaceIds(pt, tt, ["start", "end"])
                })), pt;
              case sb.AdoptedStyleSheet:
                return this.replaceIds(pt.data, tt, ["id"]), this.replaceStyleIds(pt.data, tt, ["styleIds"]), null == (ht = pt.data.styles) || ht.forEach((pt => {
                  this.replaceStyleIds(pt, tt, ["styleId"])
                })), pt
            }
        }
        return !1
      }
      replace(tt, pt, ht, Lt) {
        for (const Rt of Lt)(Array.isArray(pt[Rt]) || "number" === typeof pt[Rt]) && (Array.isArray(pt[Rt]) ? pt[Rt] = tt.getIds(ht, pt[Rt]) : pt[Rt] = tt.getId(ht, pt[Rt]));
        return pt
      }
      replaceIds(tt, pt, ht) {
        return this.replace(this.crossOriginIframeMirror, tt, pt, ht)
      }
      replaceStyleIds(tt, pt, ht) {
        return this.replace(this.crossOriginIframeStyleMirror, tt, pt, ht)
      }
      replaceIdOnNode(tt, pt) {
        this.replaceIds(tt, pt, ["id", "rootId"]), "childNodes" in tt && tt.childNodes.forEach((tt => {
          this.replaceIdOnNode(tt, pt)
        }))
      }
      patchRootIdOnNode(tt, pt) {
        tt.type === Fb.Document || tt.rootId || (tt.rootId = pt), "childNodes" in tt && tt.childNodes.forEach((tt => {
          this.patchRootIdOnNode(tt, pt)
        }))
      }
    }
    class UU {
      constructor(tt) {
        At(this, "shadowDoms", new WeakSet), At(this, "mutationCb"), At(this, "scrollCb"), At(this, "bypassOptions"), At(this, "mirror"), At(this, "restoreHandlers", []), this.mutationCb = tt.mutationCb, this.scrollCb = tt.scrollCb, this.bypassOptions = tt.bypassOptions, this.mirror = tt.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(tt, pt) {
        if (!Yt(tt)) return;
        if (this.shadowDoms.has(tt)) return;
        this.shadowDoms.add(tt);
        const [ht] = cb({
          ...this.bypassOptions,
          doc: pt,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, tt);
        this.restoreHandlers.push((() => ht.disconnect())), this.restoreHandlers.push(ab({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: tt,
          mirror: this.mirror
        })), setTimeout((() => {
          tt.adoptedStyleSheets && tt.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(tt.adoptedStyleSheets, this.mirror.getId(JA.host(tt))), this.restoreHandlers.push(pU({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, tt))
        }), 0)
      }
      observeAttachShadow(tt) {
        tt.contentWindow && tt.contentDocument && this.patchAttachShadow(tt.contentWindow.Element, tt.contentDocument)
      }
      patchAttachShadow(tt, pt) {
        const ht = this;
        this.restoreHandlers.push(SA(tt.prototype, "attachShadow", (function(tt) {
          return function(Lt) {
            const Rt = tt.call(this, Lt),
              At = JA.shadowRoot(this);
            return At && lb(this) && ht.addShadowRoot(At, pt), Rt
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((tt => {
          try {
            tt()
          } catch (pt) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var GU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", eU = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), kU = 0; kU < 64; kU++) eU[GU.charCodeAt(kU)] = kU;
    const mU = new Map;
    const TU = (tt, pt, ht) => {
      if (!tt || !fU(tt, pt) && "object" !== typeof tt) return;
      const Lt = function(tt, pt) {
        let ht = mU.get(tt);
        return ht || (ht = new Map, mU.set(tt, ht)), ht.has(pt) || ht.set(pt, []), ht.get(pt)
      }(ht, tt.constructor.name);
      let Rt = Lt.indexOf(tt);
      return -1 === Rt && (Rt = Lt.length, Lt.push(tt)), Rt
    };

    function OU(tt, pt, ht) {
      if (tt instanceof Array) return tt.map((tt => OU(tt, pt, ht)));
      if (null === tt) return tt;
      if (tt instanceof Float32Array || tt instanceof Float64Array || tt instanceof Int32Array || tt instanceof Uint32Array || tt instanceof Uint8Array || tt instanceof Uint16Array || tt instanceof Int16Array || tt instanceof Int8Array || tt instanceof Uint8ClampedArray) {
        return {
          rr_type: tt.constructor.name,
          args: [Object.values(tt)]
        }
      }
      if (tt instanceof ArrayBuffer) {
        return {
          rr_type: tt.constructor.name,
          base64: function(tt) {
            var pt, ht = new Uint8Array(tt),
              Lt = ht.length,
              Rt = "";
            for (pt = 0; pt < Lt; pt += 3) Rt += GU[ht[pt] >> 2], Rt += GU[(3 & ht[pt]) << 4 | ht[pt + 1] >> 4], Rt += GU[(15 & ht[pt + 1]) << 2 | ht[pt + 2] >> 6], Rt += GU[63 & ht[pt + 2]];
            return Lt % 3 === 2 ? Rt = Rt.substring(0, Rt.length - 1) + "=" : Lt % 3 === 1 && (Rt = Rt.substring(0, Rt.length - 2) + "=="), Rt
          }(tt)
        }
      }
      if (tt instanceof DataView) {
        return {
          rr_type: tt.constructor.name,
          args: [OU(tt.buffer, pt, ht), tt.byteOffset, tt.byteLength]
        }
      }
      if (tt instanceof HTMLImageElement) {
        const pt = tt.constructor.name,
          {
            src: ht
          } = tt;
        return {
          rr_type: pt,
          src: ht
        }
      }
      if (tt instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: tt.toDataURL()
        }
      }
      if (tt instanceof ImageData) {
        return {
          rr_type: tt.constructor.name,
          args: [OU(tt.data, pt, ht), tt.width, tt.height]
        }
      }
      if (fU(tt, pt) || "object" === typeof tt) {
        return {
          rr_type: tt.constructor.name,
          index: TU(tt, pt, ht)
        }
      }
      return tt
    }
    const rU = (tt, pt, ht) => tt.map((tt => OU(tt, pt, ht))),
      fU = (tt, pt) => {
        const ht = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((tt => "function" === typeof pt[tt]));
        return Boolean(ht.find((ht => tt instanceof pt[ht])))
      };

    function KU(tt, pt, ht, Lt) {
      const Rt = [];
      try {
        const At = SA(tt.HTMLCanvasElement.prototype, "getContext", (function(tt) {
          return function(Rt) {
            for (var At = arguments.length, bt = new Array(At > 1 ? At - 1 : 0), Ut = 1; Ut < At; Ut++) bt[Ut - 1] = arguments[Ut];
            if (!eb(this, pt, ht, !0)) {
              const tt = function(tt) {
                return "experimental-webgl" === tt ? "webgl" : tt
              }(Rt);
              if ("__context" in this || (this.__context = tt), Lt && ["webgl", "webgl2"].includes(tt))
                if (bt[0] && "object" === typeof bt[0]) {
                  const tt = bt[0];
                  tt.preserveDrawingBuffer || (tt.preserveDrawingBuffer = !0)
                } else bt.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return tt.apply(this, [Rt, ...bt])
          }
        }));
        Rt.push(At)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Rt.forEach((tt => tt()))
      }
    }

    function iU(tt, pt, ht, Lt, Rt, At) {
      const bt = [],
        Ut = Object.getOwnPropertyNames(tt);
      for (const Gt of Ut)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Gt)) try {
          if ("function" !== typeof tt[Gt]) continue;
          const Ut = SA(tt, Gt, (function(tt) {
            return function() {
              for (var bt = arguments.length, Ut = new Array(bt), et = 0; et < bt; et++) Ut[et] = arguments[et];
              const kt = tt.apply(this, Ut);
              if (TU(kt, At, this), "tagName" in this.canvas && !eb(this.canvas, Lt, Rt, !0)) {
                const tt = rU(Ut, At, this),
                  Lt = {
                    type: pt,
                    property: Gt,
                    args: tt
                  };
                ht(this.canvas, Lt)
              }
              return kt
            }
          }));
          bt.push(Ut)
        } catch {
          const Lt = Rb(tt, Gt, {
            set(tt) {
              ht(this.canvas, {
                type: pt,
                property: Gt,
                args: [tt],
                setter: !0
              })
            }
          });
          bt.push(Lt)
        }
      return bt
    }
    const qU = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      oU = "undefined" !== typeof self && self.Blob && new Blob([qU], {
        type: "text/javascript;charset=utf-8"
      });

    function IU(tt) {
      let pt;
      try {
        if (pt = oU && (self.URL || self.webkitURL).createObjectURL(oU), !pt) throw "";
        const ht = new Worker(pt, {
          name: null == tt ? void 0 : tt.name
        });
        return ht.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(pt)
        })), ht
      } catch (ht) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(qU), {
          name: null == tt ? void 0 : tt.name
        })
      } finally {
        pt && (self.URL || self.webkitURL).revokeObjectURL(pt)
      }
    }
    class QU {
      constructor(tt) {
        At(this, "pendingCanvasMutations", new Map), At(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), At(this, "mirror"), At(this, "mutationCb"), At(this, "resetObservers"), At(this, "frozen", !1), At(this, "locked", !1), At(this, "processMutation", ((tt, pt) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(tt) || this.pendingCanvasMutations.set(tt, []), this.pendingCanvasMutations.get(tt).push(pt)
        }));
        const {
          sampling: pt = "all",
          win: ht,
          blockClass: Lt,
          blockSelector: Rt,
          recordCanvas: bt,
          dataURLOptions: Ut
        } = tt;
        this.mutationCb = tt.mutationCb, this.mirror = tt.mirror, bt && "all" === pt && this.initCanvasMutationObserver(ht, Lt, Rt), bt && "number" === typeof pt && this.initCanvasFPSObserver(pt, ht, Lt, Rt, {
          dataURLOptions: Ut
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
      initCanvasFPSObserver(tt, pt, ht, Lt, Rt) {
        const At = KU(pt, ht, Lt, !0),
          bt = new Map,
          Ut = new IU;
        Ut.onmessage = tt => {
          const {
            id: pt
          } = tt.data;
          if (bt.set(pt, !1), !("base64" in tt.data)) return;
          const {
            base64: ht,
            type: Lt,
            width: Rt,
            height: At
          } = tt.data;
          this.mutationCb({
            id: pt,
            type: ub["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Rt, At]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: ht
                  }],
                  type: Lt
                }]
              }, 0, 0]
            }]
          })
        };
        const Gt = 1e3 / tt;
        let et, kt = 0;
        const mt = tt => {
          kt && tt - kt < Gt || (kt = tt, (() => {
            const tt = [];
            return pt.document.querySelectorAll("canvas").forEach((pt => {
              eb(pt, ht, Lt, !0) || tt.push(pt)
            })), tt
          })().forEach((async tt => {
            var pt;
            const ht = this.mirror.getId(tt);
            if (bt.get(ht)) return;
            if (0 === tt.width || 0 === tt.height) return;
            if (bt.set(ht, !0), ["webgl", "webgl2"].includes(tt.__context)) {
              const ht = tt.getContext(tt.__context);
              !1 === (null == (pt = null == ht ? void 0 : ht.getContextAttributes()) ? void 0 : pt.preserveDrawingBuffer) && ht.clear(ht.COLOR_BUFFER_BIT)
            }
            const Lt = await createImageBitmap(tt);
            Ut.postMessage({
              id: ht,
              bitmap: Lt,
              width: tt.width,
              height: tt.height,
              dataURLOptions: Rt.dataURLOptions
            }, [Lt])
          }))), et = requestAnimationFrame(mt)
        };
        et = requestAnimationFrame(mt), this.resetObservers = () => {
          At(), cancelAnimationFrame(et)
        }
      }
      initCanvasMutationObserver(tt, pt, ht) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Lt = KU(tt, pt, ht, !1),
          Rt = function(tt, pt, ht, Lt) {
            const Rt = [],
              At = Object.getOwnPropertyNames(pt.CanvasRenderingContext2D.prototype);
            for (const bt of At) try {
              if ("function" !== typeof pt.CanvasRenderingContext2D.prototype[bt]) continue;
              const At = SA(pt.CanvasRenderingContext2D.prototype, bt, (function(Rt) {
                return function() {
                  for (var At = arguments.length, Ut = new Array(At), Gt = 0; Gt < At; Gt++) Ut[Gt] = arguments[Gt];
                  return eb(this.canvas, ht, Lt, !0) || setTimeout((() => {
                    const ht = rU(Ut, pt, this);
                    tt(this.canvas, {
                      type: ub["2D"],
                      property: bt,
                      args: ht
                    })
                  }), 0), Rt.apply(this, Ut)
                }
              }));
              Rt.push(At)
            } catch {
              const ht = Rb(pt.CanvasRenderingContext2D.prototype, bt, {
                set(pt) {
                  tt(this.canvas, {
                    type: ub["2D"],
                    property: bt,
                    args: [pt],
                    setter: !0
                  })
                }
              });
              Rt.push(ht)
            }
            return () => {
              Rt.forEach((tt => tt()))
            }
          }(this.processMutation.bind(this), tt, pt, ht),
          At = function(tt, pt, ht, Lt) {
            const Rt = [];
            return "undefined" !== typeof pt.WebGLRenderingContext && Rt.push(...iU(pt.WebGLRenderingContext.prototype, ub.WebGL, tt, ht, Lt, pt)), "undefined" !== typeof pt.WebGL2RenderingContext && Rt.push(...iU(pt.WebGL2RenderingContext.prototype, ub.WebGL2, tt, ht, Lt, pt)), () => {
              Rt.forEach((tt => tt()))
            }
          }(this.processMutation.bind(this), tt, pt, ht);
        this.resetObservers = () => {
          Lt(), Rt(), At()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const tt = pt => {
          this.rafStamps.latestId = pt, requestAnimationFrame(tt)
        };
        requestAnimationFrame(tt)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((tt, pt) => {
          const ht = this.mirror.getId(pt);
          this.flushPendingCanvasMutationFor(pt, ht)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(tt, pt) {
        if (this.frozen || this.locked) return;
        const ht = this.pendingCanvasMutations.get(tt);
        if (!ht || -1 === pt) return;
        const Lt = ht.map((tt => {
            const {
              type: pt,
              ...ht
            } = tt;
            return ht
          })),
          {
            type: Rt
          } = ht[0];
        this.mutationCb({
          id: pt,
          type: Rt,
          commands: Lt
        }), this.pendingCanvasMutations.delete(tt)
      }
    }
    class YU {
      constructor(tt) {
        At(this, "trackedLinkElements", new WeakSet), At(this, "mutationCb"), At(this, "adoptedStyleSheetCb"), At(this, "styleMirror", new Db), this.mutationCb = tt.mutationCb, this.adoptedStyleSheetCb = tt.adoptedStyleSheetCb
      }
      attachLinkElement(tt, pt) {
        "_cssText" in pt.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: pt.id,
            attributes: pt.attributes
          }]
        }), this.trackLinkElement(tt)
      }
      trackLinkElement(tt) {
        this.trackedLinkElements.has(tt) || (this.trackedLinkElements.add(tt), this.trackStylesheetInLinkElement(tt))
      }
      adoptStyleSheets(tt, pt) {
        if (0 === tt.length) return;
        const ht = {
            id: pt,
            styleIds: []
          },
          Lt = [];
        for (const Rt of tt) {
          let tt;
          this.styleMirror.has(Rt) ? tt = this.styleMirror.getId(Rt) : (tt = this.styleMirror.add(Rt), Lt.push({
            styleId: tt,
            rules: Array.from(Rt.rules || CSSRule, ((tt, pt) => ({
              rule: Dt(tt, Rt.href),
              index: pt
            })))
          })), ht.styleIds.push(tt)
        }
        Lt.length > 0 && (ht.styles = Lt), this.adoptedStyleSheetCb(ht)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(tt) {}
    }
    class BU {
      constructor() {
        At(this, "nodeMap", new WeakMap), At(this, "active", !1)
      }
      inOtherBuffer(tt, pt) {
        const ht = this.nodeMap.get(tt);
        return ht && Array.from(ht).some((tt => tt !== pt))
      }
      add(tt, pt) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(tt, (this.nodeMap.get(tt) || new Set).add(pt))
      }
      destroy() {}
    }
    let DU, MU, CU, jU = !1;
    try {
      if (2 !== Array.from([1], (tt => 2 * tt))[0]) {
        const tt = document.createElement("iframe");
        document.body.appendChild(tt), Array.from = (null == (Lt = tt.contentWindow) ? void 0 : Lt.Array.from) || Array.from, document.body.removeChild(tt)
      }
    } catch (OG) {
      console.debug("Unable to override Array.from", OG)
    }
    const lU = Ct();

    function XU() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: pt,
        checkoutEveryNms: ht,
        checkoutEveryNth: Lt,
        blockClass: Rt = "rr-block",
        blockSelector: At = null,
        ignoreClass: bt = "rr-ignore",
        ignoreSelector: Ut = null,
        maskTextClass: Gt = "rr-mask",
        maskTextSelector: et = null,
        inlineStylesheet: kt = !0,
        maskAllInputs: mt,
        maskInputOptions: Tt,
        slimDOMOptions: Ot,
        maskInputFn: rt,
        maskTextFn: ft,
        hooks: Kt,
        packFn: it,
        sampling: qt = {},
        dataURLOptions: ot = {},
        mousemoveWait: It,
        recordDOM: Qt = !0,
        recordCanvas: Yt = !1,
        recordCrossOriginIframes: Bt = !1,
        recordAfter: Dt = ("DOMContentLoaded" === tt.recordAfter ? tt.recordAfter : "load"),
        userTriggeredOnInput: Ct = !1,
        collectFonts: jt = !1,
        inlineImages: lt = !1,
        plugins: Xt,
        keepIframeSrcFn: st = () => !1,
        ignoreCSSAttributes: dt = new Set([]),
        errorHandler: Wt
      } = tt;
      wb = Wt;
      const ut = !Bt || window.parent === window;
      let Pt = !1;
      if (!ut) try {
        window.parent.document && (Pt = !1)
      } catch (zt) {
        Pt = !0
      }
      if (ut && !pt) throw new Error("emit function is required");
      if (!ut && !Pt) return () => {};
      void 0 !== It && void 0 === qt.mousemove && (qt.mousemove = It), lU.reset();
      const gt = !0 === mt ? {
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
        } : void 0 !== Tt ? Tt : {
          password: !0
        },
        Ft = Gp(Ot);
      let nt;
      rb();
      let vt = 0;
      const Zt = tt => {
        for (const pt of Xt || []) pt.eventProcessor && (tt = pt.eventProcessor(tt));
        return it && !Pt && (tt = it(tt)), tt
      };
      DU = (tt, Rt) => {
        var At;
        const bt = tt;
        if (bt.timestamp = EA(), !(null == (At = Hb[0]) ? void 0 : At.isFrozen()) || bt.type === Xb.FullSnapshot || bt.type === Xb.IncrementalSnapshot && bt.data.source === sb.Mutation || Hb.forEach((tt => tt.unfreeze())), ut) null == pt || pt(Zt(bt), Rt);
        else if (Pt) {
          const tt = {
            type: "rrweb",
            event: Zt(bt),
            origin: window.location.origin,
            isCheckout: Rt
          };
          window.parent.postMessage(tt, "*")
        }
        if (bt.type === Xb.FullSnapshot) nt = bt, vt = 0;
        else if (bt.type === Xb.IncrementalSnapshot) {
          if (bt.data.source === sb.Mutation && bt.data.isAttachIframe) return;
          vt++;
          const tt = Lt && vt >= Lt,
            pt = ht && bt.timestamp - nt.timestamp > ht;
          (tt || pt) && MU(!0)
        }
      };
      const yt = tt => {
          DU({
            type: Xb.IncrementalSnapshot,
            data: {
              source: sb.Mutation,
              ...tt
            }
          })
        },
        Nt = tt => DU({
          type: Xb.IncrementalSnapshot,
          data: {
            source: sb.Scroll,
            ...tt
          }
        }),
        wt = tt => DU({
          type: Xb.IncrementalSnapshot,
          data: {
            source: sb.CanvasMutation,
            ...tt
          }
        }),
        xt = new YU({
          mutationCb: yt,
          adoptedStyleSheetCb: tt => DU({
            type: Xb.IncrementalSnapshot,
            data: {
              source: sb.AdoptedStyleSheet,
              ...tt
            }
          })
        }),
        Ht = new bU({
          mirror: lU,
          mutationCb: yt,
          stylesheetManager: xt,
          recordCrossOriginIframes: Bt,
          wrappedEmit: DU
        });
      for (const Mt of Xt || []) Mt.getMirror && Mt.getMirror({
        nodeMirror: lU,
        crossOriginIframeMirror: Ht.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ht.crossOriginIframeStyleMirror
      });
      const Vt = new BU;
      CU = new QU({
        recordCanvas: Yt,
        mutationCb: wt,
        win: window,
        blockClass: Rt,
        blockSelector: At,
        mirror: lU,
        sampling: qt.canvas,
        dataURLOptions: ot
      });
      const ct = new UU({
        mutationCb: yt,
        scrollCb: Nt,
        bypassOptions: {
          blockClass: Rt,
          blockSelector: At,
          maskTextClass: Gt,
          maskTextSelector: et,
          inlineStylesheet: kt,
          maskInputOptions: gt,
          dataURLOptions: ot,
          maskTextFn: ft,
          maskInputFn: rt,
          recordCanvas: Yt,
          inlineImages: lt,
          sampling: qt,
          slimDOMOptions: Ft,
          iframeManager: Ht,
          stylesheetManager: xt,
          canvasManager: CU,
          keepIframeSrcFn: st,
          processedNodeManager: Vt
        },
        mirror: lU
      });
      MU = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Qt) return;
        DU({
          type: Xb.Meta,
          data: {
            href: window.location.href,
            width: Ub(),
            height: bb()
          }
        }, tt), xt.reset(), ct.init(), Hb.forEach((tt => tt.lock()));
        const pt = function(tt, pt) {
          const {
            mirror: ht = new Mt,
            blockClass: Lt = "rr-block",
            blockSelector: Rt = null,
            maskTextClass: At = "rr-mask",
            maskTextSelector: bt = null,
            inlineStylesheet: Ut = !0,
            inlineImages: Gt = !1,
            recordCanvas: et = !1,
            maskAllInputs: kt = !1,
            maskTextFn: mt,
            maskInputFn: Tt,
            slimDOM: Ot = !1,
            dataURLOptions: rt,
            preserveWhiteSpace: ft,
            onSerialize: Kt,
            onIframeLoad: it,
            iframeLoadTimeout: qt,
            onStylesheetLoad: ot,
            stylesheetLoadTimeout: It,
            keepIframeSrcFn: Qt = () => !1
          } = pt;
          return ep(tt, {
            doc: tt,
            mirror: ht,
            blockClass: Lt,
            blockSelector: Rt,
            maskTextClass: At,
            maskTextSelector: bt,
            skipChild: !1,
            inlineStylesheet: Ut,
            maskInputOptions: !0 === kt ? {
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
            } : !1 === kt ? {
              password: !0
            } : kt,
            maskTextFn: mt,
            maskInputFn: Tt,
            slimDOMOptions: Gp(Ot),
            dataURLOptions: rt,
            inlineImages: Gt,
            recordCanvas: et,
            preserveWhiteSpace: ft,
            onSerialize: Kt,
            onIframeLoad: it,
            iframeLoadTimeout: qt,
            onStylesheetLoad: ot,
            stylesheetLoadTimeout: It,
            keepIframeSrcFn: Qt,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: lU,
          blockClass: Rt,
          blockSelector: At,
          maskTextClass: Gt,
          maskTextSelector: et,
          inlineStylesheet: kt,
          maskAllInputs: gt,
          maskTextFn: ft,
          maskInputFn: rt,
          slimDOM: Ft,
          dataURLOptions: ot,
          recordCanvas: Yt,
          inlineImages: lt,
          onSerialize: tt => {
            ib(tt, lU) && Ht.addIframe(tt), qb(tt, lU) && xt.trackLinkElement(tt), Ib(tt) && ct.addShadowRoot(JA.shadowRoot(tt), document)
          },
          onIframeLoad: (tt, pt) => {
            Ht.attachIframe(tt, pt), ct.observeAttachShadow(tt)
          },
          onStylesheetLoad: (tt, pt) => {
            xt.attachLinkElement(tt, pt)
          },
          keepIframeSrcFn: st
        });
        if (!pt) return console.warn("Failed to snapshot the document");
        DU({
          type: Xb.FullSnapshot,
          data: {
            node: pt,
            initialOffset: Ab(window)
          }
        }, tt), Hb.forEach((tt => tt.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && xt.adoptStyleSheets(document.adoptedStyleSheets, lU.getId(document))
      };
      try {
        const tt = [],
          pt = tt => {
            var pt;
            return xb(hU)({
              mutationCb: yt,
              mousemoveCb: (tt, pt) => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: pt,
                  positions: tt
                }
              }),
              mouseInteractionCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.MouseInteraction,
                  ...tt
                }
              }),
              scrollCb: Nt,
              viewportResizeCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.ViewportResize,
                  ...tt
                }
              }),
              inputCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.Input,
                  ...tt
                }
              }),
              mediaInteractionCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.MediaInteraction,
                  ...tt
                }
              }),
              styleSheetRuleCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.StyleSheetRule,
                  ...tt
                }
              }),
              styleDeclarationCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.StyleDeclaration,
                  ...tt
                }
              }),
              canvasMutationCb: wt,
              fontCb: tt => DU({
                type: Xb.IncrementalSnapshot,
                data: {
                  source: sb.Font,
                  ...tt
                }
              }),
              selectionCb: tt => {
                DU({
                  type: Xb.IncrementalSnapshot,
                  data: {
                    source: sb.Selection,
                    ...tt
                  }
                })
              },
              customElementCb: tt => {
                DU({
                  type: Xb.IncrementalSnapshot,
                  data: {
                    source: sb.CustomElement,
                    ...tt
                  }
                })
              },
              blockClass: Rt,
              ignoreClass: bt,
              ignoreSelector: Ut,
              maskTextClass: Gt,
              maskTextSelector: et,
              maskInputOptions: gt,
              inlineStylesheet: kt,
              sampling: qt,
              recordDOM: Qt,
              recordCanvas: Yt,
              inlineImages: lt,
              userTriggeredOnInput: Ct,
              collectFonts: jt,
              doc: tt,
              maskInputFn: rt,
              maskTextFn: ft,
              keepIframeSrcFn: st,
              blockSelector: At,
              slimDOMOptions: Ft,
              dataURLOptions: ot,
              mirror: lU,
              iframeManager: Ht,
              stylesheetManager: xt,
              shadowDomManager: ct,
              processedNodeManager: Vt,
              canvasManager: CU,
              ignoreCSSAttributes: dt,
              plugins: (null == (pt = null == Xt ? void 0 : Xt.filter((tt => tt.observer))) ? void 0 : pt.map((tt => ({
                observer: tt.observer,
                options: tt.options,
                callback: pt => DU({
                  type: Xb.Plugin,
                  data: {
                    plugin: tt.name,
                    payload: pt
                  }
                })
              })))) || []
            }, Kt)
          };
        Ht.addLoadListener((ht => {
          try {
            tt.push(pt(ht.contentDocument))
          } catch (Lt) {
            console.warn(Lt)
          }
        }));
        const ht = () => {
          MU(), tt.push(pt(document)), jU = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? ht() : (tt.push(tb("DOMContentLoaded", (() => {
          DU({
            type: Xb.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Dt && ht()
        }))), tt.push(tb("load", (() => {
          DU({
            type: Xb.Load,
            data: {}
          }), "load" === Dt && ht()
        }), window))), () => {
          tt.forEach((tt => {
            try {
              tt()
            } catch (pt) {
              String(pt).toLowerCase().includes("cross-origin") || console.warn(pt)
            }
          })), Vt.destroy(), jU = !1, wb = void 0
        }
      } catch (Et) {
        console.warn(Et)
      }
    }

    function sU() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in pt.documentElement.style && !0 !== tt.__forceSmoothScrollPolyfill__) return;
      const ht = tt.HTMLElement || tt.Element,
        Lt = {
          scroll: tt.scroll || tt.scrollTo,
          scrollBy: tt.scrollBy,
          elementScroll: ht.prototype.scroll || Ut,
          scrollIntoView: ht.prototype.scrollIntoView
        },
        Rt = tt.performance && tt.performance.now ? tt.performance.now.bind(tt.performance) : Date.now;
      const At = (bt = tt.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(bt) ? 1 : 0);
      var bt;

      function Ut(tt, pt) {
        this.scrollLeft = tt, this.scrollTop = pt
      }

      function Gt(tt) {
        if (null === tt || "object" !== typeof tt || void 0 === tt.behavior || "auto" === tt.behavior || "instant" === tt.behavior) return !0;
        if ("object" === typeof tt && "smooth" === tt.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + tt.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function et(tt, pt) {
        return "Y" === pt ? tt.clientHeight + At < tt.scrollHeight : "X" === pt ? tt.clientWidth + At < tt.scrollWidth : void 0
      }

      function kt(pt, ht) {
        const Lt = tt.getComputedStyle(pt, null)["overflow" + ht];
        return "auto" === Lt || "scroll" === Lt
      }

      function mt(tt) {
        const pt = et(tt, "Y") && kt(tt, "Y"),
          ht = et(tt, "X") && kt(tt, "X");
        return pt || ht
      }

      function Tt(pt) {
        let ht, Lt, At, bt = (Rt() - pt.startTime) / 468;
        var Ut;
        bt = bt > 1 ? 1 : bt, Ut = bt, ht = .5 * (1 - Math.cos(Math.PI * Ut)), Lt = pt.startX + (pt.x - pt.startX) * ht, At = pt.startY + (pt.y - pt.startY) * ht, pt.method.call(pt.scrollable, Lt, At), Lt === pt.x && At === pt.y || tt.requestAnimationFrame(Tt.bind(tt, pt))
      }

      function Ot(ht, At, bt) {
        let Gt, et, kt, mt;
        const Ot = Rt();
        ht === pt.body ? (Gt = tt, et = tt.scrollX || tt.pageXOffset, kt = tt.scrollY || tt.pageYOffset, mt = Lt.scroll) : (Gt = ht, et = ht.scrollLeft, kt = ht.scrollTop, mt = Ut), Tt({
          scrollable: Gt,
          method: mt,
          startTime: Ot,
          startX: et,
          startY: kt,
          x: At,
          y: bt
        })
      }
      tt.scroll = tt.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Gt(arguments[0]) ? Ot.call(tt, pt.body, void 0 !== arguments[0].left ? ~~arguments[0].left : tt.scrollX || tt.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : tt.scrollY || tt.pageYOffset) : Lt.scroll.call(tt, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : tt.scrollX || tt.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : tt.scrollY || tt.pageYOffset))
      }, tt.scrollBy = function() {
        void 0 !== arguments[0] && (Gt(arguments[0]) ? Lt.scrollBy.call(tt, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Ot.call(tt, pt.body, ~~arguments[0].left + (tt.scrollX || tt.pageXOffset), ~~arguments[0].top + (tt.scrollY || tt.pageYOffset)))
      }, ht.prototype.scroll = ht.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Gt(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Lt.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const tt = arguments[0].left,
          pt = arguments[0].top;
        Ot.call(this, this, "undefined" === typeof tt ? this.scrollLeft : ~~tt, "undefined" === typeof pt ? this.scrollTop : ~~pt)
      }, ht.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Gt(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Lt.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, ht.prototype.scrollIntoView = function() {
        if (!0 === Gt(arguments[0])) return void Lt.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const ht = function(tt) {
            for (; tt !== pt.body && !1 === mt(tt);) tt = tt.parentNode || tt.host;
            return tt
          }(this),
          Rt = ht.getBoundingClientRect(),
          At = this.getBoundingClientRect();
        ht !== pt.body ? (Ot.call(this, ht, ht.scrollLeft + At.left - Rt.left, ht.scrollTop + At.top - Rt.top), "fixed" !== tt.getComputedStyle(ht).position && tt.scrollBy({
          left: Rt.left,
          top: Rt.top,
          behavior: "smooth"
        })) : tt.scrollBy({
          left: At.left,
          top: At.top,
          behavior: "smooth"
        })
      }
    }
    XU.addCustomEvent = (tt, pt) => {
      if (!jU) throw new Error("please add custom event after start recording");
      DU({
        type: Xb.Custom,
        data: {
          tag: tt,
          payload: pt
        }
      })
    }, XU.freezePage = () => {
      Hb.forEach((tt => tt.freeze()))
    }, XU.takeFullSnapshot = tt => {
      if (!jU) throw new Error("please take full snapshot after start recording");
      MU(tt)
    }, XU.mirror = lU;
    class dU {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          pt = arguments.length > 1 ? arguments[1] : void 0;
        At(this, "timeOffset", 0), At(this, "speed"), At(this, "actions"), At(this, "raf", null), At(this, "lastTimestamp"), this.actions = tt, this.speed = pt.speed
      }
      addAction(tt) {
        const pt = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= tt.delay) this.actions.push(tt);
        else {
          const pt = this.findActionIndex(tt);
          this.actions.splice(pt, 0, tt)
        }
        pt && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const tt = performance.now();
        for (this.timeOffset += (tt - this.lastTimestamp) * this.speed, this.lastTimestamp = tt; this.actions.length;) {
          const tt = this.actions[0];
          if (!(this.timeOffset >= tt.delay)) break;
          this.actions.shift(), tt.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(tt) {
        this.speed = tt
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(tt) {
        let pt = 0,
          ht = this.actions.length - 1;
        for (; pt <= ht;) {
          const Lt = Math.floor((pt + ht) / 2);
          if (this.actions[Lt].delay < tt.delay) pt = Lt + 1;
          else {
            if (!(this.actions[Lt].delay > tt.delay)) return Lt + 1;
            ht = Lt - 1
          }
        }
        return pt
      }
    }

    function WU(tt, pt) {
      if (tt.type === Xb.IncrementalSnapshot && tt.data.source === sb.MouseMove && tt.data.positions && tt.data.positions.length) {
        const ht = tt.data.positions[0].timeOffset,
          Lt = tt.timestamp + ht;
        return tt.delay = Lt - pt, Lt - pt
      }
      return tt.delay = tt.timestamp - pt, tt.delay
    }

    function uU(tt, pt) {
      var ht = "function" == typeof Symbol && tt[Symbol.iterator];
      if (!ht) return tt;
      var Lt, Rt, At = ht.call(tt),
        bt = [];
      try {
        for (;
          (void 0 === pt || pt-- > 0) && !(Lt = At.next()).done;) bt.push(Lt.value)
      } catch (Ut) {
        Rt = {
          error: Ut
        }
      } finally {
        try {
          Lt && !Lt.done && (ht = At.return) && ht.call(At)
        } finally {
          if (Rt) throw Rt.error
        }
      }
      return bt
    }
    var PU, gU;
    (gU = PU || (PU = {}))[gU.NotStarted = 0] = "NotStarted", gU[gU.Running = 1] = "Running", gU[gU.Stopped = 2] = "Stopped";
    var FU = {
      type: "xstate.init"
    };

    function nU(tt) {
      return void 0 === tt ? [] : [].concat(tt)
    }

    function vU(tt) {
      return {
        type: "xstate.assign",
        assignment: tt
      }
    }

    function ZU(tt, pt) {
      return "string" == typeof(tt = "string" == typeof tt && pt && pt[tt] ? pt[tt] : tt) ? {
        type: tt
      } : "function" == typeof tt ? {
        type: tt.name,
        exec: tt
      } : tt
    }

    function yU(tt) {
      return function(pt) {
        return tt === pt
      }
    }

    function NU(tt) {
      return "string" == typeof tt ? {
        type: tt
      } : tt
    }

    function wU(tt, pt) {
      return {
        value: tt,
        context: pt,
        actions: [],
        changed: !1,
        matches: yU(tt)
      }
    }

    function xU(tt, pt, ht) {
      var Lt = pt,
        Rt = !1;
      return [tt.filter((function(tt) {
        if ("xstate.assign" === tt.type) {
          Rt = !0;
          var pt = Object.assign({}, Lt);
          return "function" == typeof tt.assignment ? pt = tt.assignment(Lt, ht) : Object.keys(tt.assignment).forEach((function(Rt) {
            pt[Rt] = "function" == typeof tt.assignment[Rt] ? tt.assignment[Rt](Lt, ht) : tt.assignment[Rt]
          })), Lt = pt, !1
        }
        return !0
      })), Lt, Rt]
    }

    function HU(tt, pt) {
      void 0 === pt && (pt = {});
      var ht = uU(xU(nU(tt.states[tt.initial].entry).map((function(tt) {
          return ZU(tt, pt.actions)
        })), tt.context, FU), 2),
        Lt = ht[0],
        Rt = ht[1],
        At = {
          config: tt,
          _options: pt,
          initialState: {
            value: tt.initial,
            actions: Lt,
            context: Rt,
            matches: yU(tt.initial)
          },
          transition: function(pt, ht) {
            var Lt, Rt, bt = "string" == typeof pt ? {
                value: pt,
                context: tt.context
              } : pt,
              Ut = bt.value,
              Gt = bt.context,
              et = NU(ht),
              kt = tt.states[Ut];
            if (kt.on) {
              var mt = nU(kt.on[et.type]);
              try {
                for (var Tt = function(tt) {
                    var pt = "function" == typeof Symbol && Symbol.iterator,
                      ht = pt && tt[pt],
                      Lt = 0;
                    if (ht) return ht.call(tt);
                    if (tt && "number" == typeof tt.length) return {
                      next: function() {
                        return tt && Lt >= tt.length && (tt = void 0), {
                          value: tt && tt[Lt++],
                          done: !tt
                        }
                      }
                    };
                    throw new TypeError(pt ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(mt), Ot = Tt.next(); !Ot.done; Ot = Tt.next()) {
                  var rt = Ot.value;
                  if (void 0 === rt) return wU(Ut, Gt);
                  var ft = "string" == typeof rt ? {
                      target: rt
                    } : rt,
                    Kt = ft.target,
                    it = ft.actions,
                    qt = void 0 === it ? [] : it,
                    ot = ft.cond,
                    It = void 0 === ot ? function() {
                      return !0
                    } : ot,
                    Qt = void 0 === Kt,
                    Yt = null != Kt ? Kt : Ut,
                    Bt = tt.states[Yt];
                  if (It(Gt, et)) {
                    var Dt = uU(xU((Qt ? nU(qt) : [].concat(kt.exit, qt, Bt.entry).filter((function(tt) {
                        return tt
                      }))).map((function(tt) {
                        return ZU(tt, At._options.actions)
                      })), Gt, et), 3),
                      Mt = Dt[0],
                      Ct = Dt[1],
                      jt = Dt[2],
                      lt = null != Kt ? Kt : Ut;
                    return {
                      value: lt,
                      context: Ct,
                      actions: Mt,
                      changed: Kt !== Ut || Mt.length > 0 || jt,
                      matches: yU(lt)
                    }
                  }
                }
              } catch (gU) {
                Lt = {
                  error: gU
                }
              } finally {
                try {
                  Ot && !Ot.done && (Rt = Tt.return) && Rt.call(Tt)
                } finally {
                  if (Lt) throw Lt.error
                }
              }
            }
            return wU(Ut, Gt)
          }
        };
      return At
    }
    var VU = function(tt, pt) {
      return tt.actions.forEach((function(ht) {
        var Lt = ht.exec;
        return Lt && Lt(tt.context, pt)
      }))
    };

    function cU(tt) {
      var pt = tt.initialState,
        ht = PU.NotStarted,
        Lt = new Set,
        Rt = {
          _machine: tt,
          send: function(Rt) {
            ht === PU.Running && (pt = tt.transition(pt, Rt), VU(pt, NU(Rt)), Lt.forEach((function(tt) {
              return tt(pt)
            })))
          },
          subscribe: function(tt) {
            return Lt.add(tt), tt(pt), {
              unsubscribe: function() {
                return Lt.delete(tt)
              }
            }
          },
          start: function(Lt) {
            if (Lt) {
              var At = "object" == typeof Lt ? Lt : {
                context: tt.config.context,
                value: Lt
              };
              pt = {
                value: At.value,
                actions: [],
                context: At.context,
                matches: yU(At.value)
              }
            }
            return ht = PU.Running, VU(pt, FU), Rt
          },
          stop: function() {
            return ht = PU.Stopped, Lt.clear(), Rt
          },
          get state() {
            return pt
          },
          get status() {
            return ht
          }
        };
      return Rt
    }

    function zU(tt, pt) {
      let {
        getCastFn: ht,
        applyEventsSynchronously: Lt,
        emitter: Rt
      } = pt;
      return cU(HU({
        id: "player",
        context: tt,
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
          castEvent: vU({
            lastPlayedEvent: (tt, pt) => "CAST_EVENT" === pt.type ? pt.payload.event : tt.lastPlayedEvent
          }),
          recordTimeOffset: vU(((tt, pt) => {
            let ht = tt.timeOffset;
            return "payload" in pt && "timeOffset" in pt.payload && (ht = pt.payload.timeOffset), {
              ...tt,
              timeOffset: ht,
              baselineTime: tt.events[0].timestamp + ht
            }
          })),
          play(tt) {
            var pt;
            const {
              timer: At,
              events: bt,
              baselineTime: Ut,
              lastPlayedEvent: Gt
            } = tt;
            At.clear();
            for (const ht of bt) WU(ht, Ut);
            const et = function(tt, pt) {
              for (let ht = tt.length - 1; ht >= 0; ht--) {
                const Lt = tt[ht];
                if (Lt.type === Xb.Meta && Lt.timestamp <= pt) return tt.slice(ht)
              }
              return tt
            }(bt, Ut);
            let kt = null == Gt ? void 0 : Gt.timestamp;
            (null == Gt ? void 0 : Gt.type) === Xb.IncrementalSnapshot && Gt.data.source === sb.MouseMove && (kt = Gt.timestamp + (null == (pt = Gt.data.positions[0]) ? void 0 : pt.timeOffset)), Ut < (kt || 0) && Rt.emit(gb.PlayBack);
            const mt = new Array;
            for (const Lt of et)
              if (!(kt && kt < Ut && (Lt.timestamp <= kt || Lt === Gt)))
                if (Lt.timestamp < Ut) mt.push(Lt);
                else {
                  const tt = ht(Lt, !1);
                  At.addAction({
                    doAction: () => {
                      tt()
                    },
                    delay: Lt.delay
                  })
                } Lt(mt), Rt.emit(gb.Flush), At.start()
          },
          pause(tt) {
            tt.timer.clear()
          },
          resetLastPlayedEvent: vU((tt => ({
            ...tt,
            lastPlayedEvent: null
          }))),
          startLive: vU({
            baselineTime: (tt, pt) => (tt.timer.start(), "TO_LIVE" === pt.type && pt.payload.baselineTime ? pt.payload.baselineTime : Date.now())
          }),
          addEvent: vU(((tt, pt) => {
            const {
              baselineTime: Lt,
              timer: Rt,
              events: At
            } = tt;
            if ("ADD_EVENT" === pt.type) {
              const {
                event: tt
              } = pt.payload;
              WU(tt, Lt);
              let bt = At.length - 1;
              if (!At[bt] || At[bt].timestamp <= tt.timestamp) At.push(tt);
              else {
                let pt = -1,
                  ht = 0;
                for (; ht <= bt;) {
                  const pt = Math.floor((ht + bt) / 2);
                  At[pt].timestamp <= tt.timestamp ? ht = pt + 1 : bt = pt - 1
                } - 1 === pt && (pt = ht), At.splice(pt, 0, tt)
              }
              const Ut = tt.timestamp < Lt,
                Gt = ht(tt, Ut);
              Ut ? Gt() : Rt.isActive() && Rt.addAction({
                doAction: () => {
                  Gt()
                },
                delay: tt.delay
              })
            }
            return {
              ...tt,
              events: At
            }
          }))
        }
      }))
    }
    const aU = new Map;

    function EU(tt, pt) {
      let ht = aU.get(tt);
      return ht || (ht = new Map, aU.set(tt, ht)), ht.has(pt) || ht.set(pt, []), ht.get(pt)
    }

    function SU(tt, pt, ht) {
      return async Lt => {
        if (Lt && "object" === typeof Lt && "rr_type" in Lt) {
          if (ht && (ht.isUnchanged = !1), "ImageBitmap" === Lt.rr_type && "args" in Lt) {
            const Rt = await SU(tt, pt, ht)(Lt.args);
            return await createImageBitmap.apply(null, Rt)
          }
          if ("index" in Lt) {
            if (ht || null === pt) return Lt;
            const {
              rr_type: tt,
              index: Rt
            } = Lt;
            return EU(pt, tt)[Rt]
          }
          if ("args" in Lt) {
            const {
              rr_type: Rt,
              args: At
            } = Lt;
            return new(0, window[Rt])(...await Promise.all(At.map(SU(tt, pt, ht))))
          }
          if ("base64" in Lt) return function(tt) {
            var pt, ht, Lt, Rt, At, bt = .75 * tt.length,
              Ut = tt.length,
              Gt = 0;
            "=" === tt[tt.length - 1] && (bt--, "=" === tt[tt.length - 2] && bt--);
            var et = new ArrayBuffer(bt),
              kt = new Uint8Array(et);
            for (pt = 0; pt < Ut; pt += 4) ht = eU[tt.charCodeAt(pt)], Lt = eU[tt.charCodeAt(pt + 1)], Rt = eU[tt.charCodeAt(pt + 2)], At = eU[tt.charCodeAt(pt + 3)], kt[Gt++] = ht << 2 | Lt >> 4, kt[Gt++] = (15 & Lt) << 4 | Rt >> 2, kt[Gt++] = (3 & Rt) << 6 | 63 & At;
            return et
          }(Lt.base64);
          if ("src" in Lt) {
            const pt = tt.get(Lt.src);
            if (pt) return pt;
            {
              const pt = new Image;
              return pt.src = Lt.src, tt.set(Lt.src, pt), pt
            }
          }
          if ("data" in Lt && "Blob" === Lt.rr_type) {
            const Rt = await Promise.all(Lt.data.map(SU(tt, pt, ht)));
            return new Blob(Rt, {
              type: Lt.type
            })
          }
        } else if (Array.isArray(Lt)) {
          return await Promise.all(Lt.map(SU(tt, pt, ht)))
        }
        return Lt
      }
    }
    const JU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function tG(tt) {
      let {
        mutation: pt,
        target: ht,
        type: Lt,
        imageMap: Rt,
        errorHandler: At
      } = tt;
      try {
        const tt = function(tt, pt) {
          try {
            return pt === ub.WebGL ? tt.getContext("webgl") || tt.getContext("experimental-webgl") : tt.getContext("webgl2")
          } catch (ht) {
            return null
          }
        }(ht, Lt);
        if (!tt) return;
        if (pt.setter) return void(tt[pt.property] = pt.args[0]);
        const At = tt[pt.property],
          bt = await Promise.all(pt.args.map(SU(Rt, tt)));
        ! function(tt, pt) {
          if (!(null == pt ? void 0 : pt.constructor)) return;
          const {
            name: ht
          } = pt.constructor;
          if (!JU.includes(ht)) return;
          const Lt = EU(tt, ht);
          Lt.includes(pt) || Lt.push(pt)
        }(tt, At.apply(tt, bt))
      } catch (bt) {
        At(pt, bt)
      }
    }
    async function pG(tt) {
      let {
        event: pt,
        mutation: ht,
        target: Lt,
        imageMap: Rt,
        canvasEventMap: At,
        errorHandler: bt
      } = tt;
      try {
        const tt = At.get(pt) || ht,
          Ut = "commands" in tt ? tt.commands : [tt];
        if ([ub.WebGL, ub.WebGL2].includes(ht.type)) {
          for (let tt = 0; tt < Ut.length; tt++) {
            const pt = Ut[tt];
            await tG({
              mutation: pt,
              type: ht.type,
              target: Lt,
              imageMap: Rt,
              errorHandler: bt
            })
          }
          return
        }
        await async function(tt) {
          let {
            event: pt,
            mutations: ht,
            target: Lt,
            imageMap: Rt,
            errorHandler: At
          } = tt;
          const bt = Lt.getContext("2d");
          if (!bt) return void At(ht[0], new Error("Canvas context is null"));
          const Ut = ht.map((async tt => Promise.all(tt.args.map(SU(Rt, bt)))));
          (await Promise.all(Ut)).forEach(((tt, Lt) => {
            const Ut = ht[Lt];
            try {
              if (Ut.setter) return void(bt[Ut.property] = Ut.args[0]);
              const ht = bt[Ut.property];
              "drawImage" === Ut.property && "string" === typeof Ut.args[0] ? (Rt.get(pt), ht.apply(bt, Ut.args)) : ht.apply(bt, tt)
            } catch (Gt) {
              At(Ut, Gt)
            }
          }))
        }({
          event: pt,
          mutations: Ut,
          target: Lt,
          imageMap: Rt,
          errorHandler: bt
        })
      } catch (Ut) {
        bt(ht, Ut)
      }
    }
    class hG {
      constructor(tt) {
        At(this, "mediaMap", new Map), At(this, "warn"), At(this, "service"), At(this, "speedService"), At(this, "emitter"), At(this, "getCurrentTime"), At(this, "metadataCallbackMap", new Map), this.warn = tt.warn, this.service = tt.service, this.speedService = tt.speedService, this.emitter = tt.emitter, this.getCurrentTime = tt.getCurrentTime, this.emitter.on(gb.Start, this.start.bind(this)), this.emitter.on(gb.SkipStart, this.start.bind(this)), this.emitter.on(gb.Pause, this.pause.bind(this)), this.emitter.on(gb.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((pt, ht) => {
          this.syncTargetWithState(ht), tt.pause && ht.pause()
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
      seekTo(tt) {
        let {
          time: pt,
          target: ht,
          mediaState: Lt
        } = tt;
        if (Lt.isPlaying) {
          const tt = (pt - Lt.lastInteractionTimeOffset) / 1e3 * Lt.playbackRate,
            Rt = "duration" in ht && ht.duration;
          if (Number.isNaN(Rt)) return void this.waitForMetadata(ht);
          let At = Lt.currentTimeAtLastInteraction + tt;
          ht.loop && !1 !== Rt && (At %= Rt), ht.currentTime = At
        } else ht.pause(), ht.currentTime = Lt.currentTimeAtLastInteraction
      }
      waitForMetadata(tt) {
        if (this.metadataCallbackMap.has(tt)) return;
        if (!("addEventListener" in tt)) return;
        const pt = () => {
          this.metadataCallbackMap.delete(tt);
          const pt = this.mediaMap.get(tt);
          pt && this.seekTo({
            time: this.getCurrentTime(),
            target: tt,
            mediaState: pt
          })
        };
        this.metadataCallbackMap.set(tt, pt), tt.addEventListener("loadedmetadata", pt, {
          once: !0
        })
      }
      getMediaStateFromMutation(tt) {
        let {
          target: pt,
          timeOffset: ht,
          mutation: Lt
        } = tt;
        const Rt = this.mediaMap.get(pt),
          {
            type: At,
            playbackRate: bt,
            currentTime: Ut,
            muted: Gt,
            volume: et,
            loop: kt
          } = Lt;
        return {
          isPlaying: At === Pb.Play || At !== Pb.Pause && ((null == Rt ? void 0 : Rt.isPlaying) || null !== pt.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Ut ?? (null == Rt ? void 0 : Rt.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: ht,
          playbackRate: bt ?? (null == Rt ? void 0 : Rt.playbackRate) ?? 1,
          volume: et ?? (null == Rt ? void 0 : Rt.volume) ?? 1,
          muted: Gt ?? (null == Rt ? void 0 : Rt.muted) ?? null === pt.getAttribute("muted"),
          loop: kt ?? (null == Rt ? void 0 : Rt.loop) ?? null === pt.getAttribute("loop")
        }
      }
      syncTargetWithState(tt) {
        const pt = this.mediaMap.get(tt);
        if (!pt) return;
        const {
          muted: ht,
          loop: Lt,
          volume: Rt,
          isPlaying: At
        } = pt, bt = this.service.state.matches("paused"), Ut = pt.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: tt,
            mediaState: pt
          }), tt.volume !== Rt && (tt.volume = Rt), tt.muted = ht, tt.loop = Lt, tt.playbackRate !== Ut && (tt.playbackRate = Ut), At && !bt ? tt.play() : tt.pause()
        } catch (Gt) {
          this.warn(`Failed to replay media interactions: ${Gt.message||Gt}`)
        }
      }
      addMediaElements(tt, pt, ht) {
        if (!["AUDIO", "VIDEO"].includes(tt.nodeName)) return;
        const Lt = tt,
          Rt = ht.getMeta(Lt);
        if (!Rt || !("attributes" in Rt)) return;
        const At = this.service.state.matches("paused"),
          bt = Rt.attributes;
        let Ut = !1;
        Ut = bt.rr_mediaState ? "played" === bt.rr_mediaState : null !== Lt.getAttribute("autoplay"), Ut && At && Lt.pause();
        let Gt = 1;
        "number" === typeof bt.rr_mediaPlaybackRate && (Gt = bt.rr_mediaPlaybackRate);
        let et = !1;
        et = "boolean" === typeof bt.rr_mediaMuted ? bt.rr_mediaMuted : null !== Lt.getAttribute("muted");
        let kt = !1;
        kt = "boolean" === typeof bt.rr_mediaLoop ? bt.rr_mediaLoop : null !== Lt.getAttribute("loop");
        let mt = 1;
        "number" === typeof bt.rr_mediaVolume && (mt = bt.rr_mediaVolume);
        let Tt = 0;
        "number" === typeof bt.rr_mediaCurrentTime && (Tt = bt.rr_mediaCurrentTime), this.mediaMap.set(Lt, {
          isPlaying: Ut,
          currentTimeAtLastInteraction: Tt,
          lastInteractionTimeOffset: pt,
          playbackRate: Gt,
          volume: mt,
          muted: et,
          loop: kt
        }), this.syncTargetWithState(Lt)
      }
      mediaMutation(tt) {
        let {
          target: pt,
          timeOffset: ht,
          mutation: Lt
        } = tt;
        this.mediaMap.set(pt, this.getMediaStateFromMutation({
          target: pt,
          timeOffset: ht,
          mutation: Lt
        })), this.syncTargetWithState(pt)
      }
      isSupportedMediaElement(tt) {
        return ["AUDIO", "VIDEO"].includes(tt.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function LG(tt, pt) {
      if ("DIALOG" !== tt.nodeName || tt instanceof hA) return;
      const ht = tt,
        Lt = ht.open,
        Rt = Lt && ht.matches("dialog:modal"),
        At = ht.getAttribute("rr_open_mode"),
        bt = "string" === typeof(null == pt ? void 0 : pt.attributes.open) || "string" === typeof ht.getAttribute("open"),
        Ut = "modal" === At;
      Lt && !(Rt && "non-modal" === At || !Rt && Ut) || (ht.isConnected ? (Lt && ht.close(), bt && (Ut ? ht.showModal() : ht.show())) : console.warn("dialog is not attached to the dom", ht))
    }

    function RG(tt, pt) {
      if ("DIALOG" !== tt.nodeName || tt instanceof hA) return;
      const ht = tt;
      ht.isConnected ? null === pt.attributes.open && (ht.removeAttribute("open"), ht.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", ht)
    }
    const AG = function(tt) {
        return {
          all: tt = tt || new Map,
          on: function(pt, ht) {
            var Lt = tt.get(pt);
            Lt ? Lt.push(ht) : tt.set(pt, [ht])
          },
          off: function(pt, ht) {
            var Lt = tt.get(pt);
            Lt && (ht ? Lt.splice(Lt.indexOf(ht) >>> 0, 1) : tt.set(pt, []))
          },
          emit: function(pt, ht) {
            var Lt = tt.get(pt);
            Lt && Lt.slice().map((function(tt) {
              tt(ht)
            })), (Lt = tt.get("*")) && Lt.slice().map((function(tt) {
              tt(pt, ht)
            }))
          }
        }
      },
      bG = "[replayer]",
      UG = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function GG(tt) {
      return tt.type == Xb.IncrementalSnapshot && (tt.data.source == sb.TouchMove || tt.data.source == sb.MouseInteraction && tt.data.type == db.TouchStart)
    }
    class eG {
      constructor(tt, pt) {
        var ht = this;
        if (At(this, "wrapper"), At(this, "iframe"), At(this, "UNSAFE_replayCanvas", !1), At(this, "service"), At(this, "speedService"), At(this, "config"), At(this, "usingVirtualDom", !1), At(this, "virtualDom", new DA), At(this, "mouse"), At(this, "mouseTail", null), At(this, "tailPositions", []), At(this, "emitter", AG()), At(this, "nextUserInteractionEvent"), At(this, "legacy_missingNodeRetryMap", {}), At(this, "cache", Jh()), At(this, "imageMap", new Map), At(this, "canvasEventMap", new Map), At(this, "mirror", Ct()), At(this, "styleMirror", new Db), At(this, "mediaManager"), At(this, "firstFullSnapshot", null), At(this, "newDocumentQueue", []), At(this, "mousePos", null), At(this, "touchActive", null), At(this, "lastMouseDownEvent", null), At(this, "lastHoveredRootNode"), At(this, "lastSelectionData", null), At(this, "constructedStyleMutations", []), At(this, "adoptedStyleSheets", []), At(this, "handleResize", (tt => {
            this.iframe.style.display = "inherit";
            for (const pt of [this.mouseTail, this.iframe]) pt && (pt.setAttribute("width", String(tt.width)), pt.setAttribute("height", String(tt.height)))
          })), At(this, "applyEventsSynchronously", (tt => {
            for (const pt of tt) {
              switch (pt.type) {
                case Xb.DomContentLoaded:
                case Xb.Load:
                  continue;
                case Xb.FullSnapshot:
                case Xb.Meta:
                case Xb.Plugin:
                case Xb.IncrementalSnapshot:
              }
              this.getCastFn(pt, !0)()
            }
          })), At(this, "getCastFn", (function(tt) {
            let pt, Lt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (tt.type) {
              case Xb.DomContentLoaded:
              case Xb.Load:
                break;
              case Xb.Custom:
                pt = () => {
                  ht.emitter.emit(gb.CustomEvent, tt)
                };
                break;
              case Xb.Meta:
                pt = () => ht.emitter.emit(gb.Resize, {
                  width: tt.data.width,
                  height: tt.data.height
                });
                break;
              case Xb.FullSnapshot:
                pt = () => {
                  var pt;
                  if (ht.firstFullSnapshot) {
                    if (ht.firstFullSnapshot === tt) return void(ht.firstFullSnapshot = !0)
                  } else ht.firstFullSnapshot = !0;
                  ht.mediaManager.reset(), ht.styleMirror.reset(), ht.rebuildFullSnapshot(tt, Lt), null == (pt = ht.iframe.contentWindow) || pt.scrollTo(tt.data.initialOffset)
                };
                break;
              case Xb.IncrementalSnapshot:
                pt = () => {
                  if (ht.applyIncremental(tt, Lt), !Lt && (tt === ht.nextUserInteractionEvent && (ht.nextUserInteractionEvent = null, ht.backToNormal()), ht.config.skipInactive && !ht.nextUserInteractionEvent)) {
                    for (const pt of ht.service.state.context.events)
                      if (!(pt.timestamp <= tt.timestamp) && ht.isUserInteraction(pt)) {
                        pt.delay - tt.delay > ht.config.inactivePeriodThreshold * ht.speedService.state.context.timer.speed && (ht.nextUserInteractionEvent = pt);
                        break
                      } if (ht.nextUserInteractionEvent) {
                      const pt = ht.nextUserInteractionEvent.delay - tt.delay,
                        Lt = {
                          speed: Math.min(Math.round(pt / 5e3), ht.config.maxSpeed)
                        };
                      ht.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Lt
                      }), ht.emitter.emit(gb.SkipStart, Lt)
                    }
                  }
                }
            }
            return () => {
              pt && pt();
              for (const pt of ht.config.plugins || []) pt.handler && pt.handler(tt, Lt, {
                replayer: ht
              });
              ht.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: tt
                }
              });
              const Rt = ht.service.state.context.events.length - 1;
              if (!ht.config.liveMode && tt === ht.service.state.context.events[Rt]) {
                const pt = () => {
                  Rt < ht.service.state.context.events.length - 1 || (ht.backToNormal(), ht.service.send("END"), ht.emitter.emit(gb.Finish))
                };
                let Lt = 50;
                tt.type === Xb.IncrementalSnapshot && tt.data.source === sb.MouseMove && tt.data.positions.length && (Lt += Math.max(0, -tt.data.positions[0].timeOffset)), setTimeout(pt, Lt)
              }
              ht.emitter.emit(gb.EventCast, tt)
            }
          })), !(null == pt ? void 0 : pt.liveMode) && tt.length < 2) throw new Error("Replayer need at least 2 events.");
        const Lt = {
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
          mouseTail: UG,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Lt, pt), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(gb.Resize, this.handleResize), this.setupDom();
        for (const At of this.config.plugins || []) At.getMirror && At.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(gb.Flush, (() => {
          if (this.usingVirtualDom) {
            const ht = {
              mirror: this.mirror,
              applyCanvas: (tt, pt, ht) => {
                pG({
                  event: tt,
                  mutation: pt,
                  target: ht,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (tt, pt) => {
                tt.source === sb.StyleSheetRule ? this.applyStyleSheetRule(tt, pt) : tt.source === sb.StyleDeclaration && this.applyStyleDeclaration(tt, pt)
              },
              afterAppend: (tt, pt) => {
                for (const ht of this.config.plugins || []) ht.onBuild && ht.onBuild(tt, {
                  id: pt,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              oA(this.iframe.contentDocument, this.virtualDom, ht, this.virtualDom.mirror)
            } catch (tt) {
              this.warn(tt)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const tt in this.legacy_missingNodeRetryMap) try {
                const pt = this.legacy_missingNodeRetryMap[tt],
                  Lt = QA(pt.node, this.mirror, this.virtualDom.mirror);
                oA(Lt, pt.node, ht, this.virtualDom.mirror), pt.node = Lt
              } catch (pt) {
                this.warn(pt)
              }
            this.constructedStyleMutations.forEach((tt => {
              this.applyStyleSheetMutation(tt)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((tt => {
              this.applyAdoptedStyleSheet(tt)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [tt, pt] = this.lastMouseDownEvent;
            tt.dispatchEvent(pt)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(gb.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Rt = new dU([], {
          speed: this.config.speed
        });
        this.service = zU({
          events: tt.map((tt => pt && pt.unpackFn ? pt.unpackFn(tt) : tt)).sort(((tt, pt) => tt.timestamp - pt.timestamp)),
          timer: Rt,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((tt => {
          this.emitter.emit(gb.StateChange, {
            player: tt
          })
        })), this.speedService = cU(HU({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Rt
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
            setSpeed: (tt, pt) => {
              "payload" in pt && tt.timer.setSpeed(pt.payload.speed)
            },
            recordSpeed: vU({
              normalSpeed: tt => tt.timer.speed
            }),
            restoreSpeed: tt => {
              tt.timer.setSpeed(tt.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((tt => {
          this.emitter.emit(gb.StateChange, {
            speed: tt
          })
        })), this.mediaManager = new hG({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const bt = this.service.state.context.events.find((tt => tt.type === Xb.Meta)),
          Ut = this.service.state.context.events.find((tt => tt.type === Xb.FullSnapshot));
        if (bt) {
          const {
            width: tt,
            height: pt
          } = bt.data;
          setTimeout((() => {
            this.emitter.emit(gb.Resize, {
              width: tt,
              height: pt
            })
          }), 0)
        }
        Ut && setTimeout((() => {
          var tt;
          this.firstFullSnapshot || (this.firstFullSnapshot = Ut, this.rebuildFullSnapshot(Ut), null == (tt = this.iframe.contentWindow) || tt.scrollTo(Ut.data.initialOffset))
        }), 1), this.service.state.context.events.find(GG) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(tt, pt) {
        return this.emitter.on(tt, pt), this
      }
      off(tt, pt) {
        return this.emitter.off(tt, pt), this
      }
      setConfig(tt) {
        Object.keys(tt).forEach((pt => {
          tt[pt], this.config[pt] = tt[pt]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof tt.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: tt.speed
          }
        }), "undefined" !== typeof tt.mouseTail && (!1 === tt.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const tt = this.service.state.context.events[0],
          pt = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: tt.timestamp,
          endTime: pt.timestamp,
          totalTime: pt.timestamp - tt.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: tt,
          events: pt
        } = this.service.state.context;
        return tt - pt[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var pt, ht;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: tt
          }
        }), null == (ht = null == (pt = this.iframe.contentDocument) ? void 0 : pt.getElementsByTagName("html")[0]) || ht.classList.remove("rrweb-paused"), this.emitter.emit(gb.Start)
      }
      pause(tt) {
        var pt, ht;
        void 0 === tt && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof tt && (this.play(tt), this.service.send({
          type: "PAUSE"
        })), null == (ht = null == (pt = this.iframe.contentDocument) ? void 0 : pt.getElementsByTagName("html")[0]) || ht.classList.add("rrweb-paused"), this.emitter.emit(gb.Pause)
      }
      resume() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(tt), this.emitter.emit(gb.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gb.Destroy)
      }
      startLive(tt) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: tt
          }
        })
      }
      addEvent(tt) {
        const pt = this.config.unpackFn ? this.config.unpackFn(tt) : tt;
        GG(pt) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: pt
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
        this.cache = Jh()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(tt) {
          var pt;
          if (!tt.root.isConnected) throw new Error(tL);
          const ht = tt.root.ownerDocument.createElement("iframe");
          for (const [Rt, At] of Object.entries(tt.iframeAttributes || {})) "sandbox" !== Rt && ht.setAttribute(Rt, At);
          ht.setAttribute("sandbox", "allow-same-origin"), tt.root.appendChild(ht);
          const Lt = ht.contentDocument;
          if (!Lt || !ht.contentWindow) throw null == (pt = ht.parentNode) || pt.removeChild(ht), new Error(tL);
          return pL.add(Lt), ht
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (sU(this.iframe.contentWindow, this.iframe.contentDocument), rb(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const ht = [],
          Lt = new Set,
          Rt = (pt, Rt) => {
            if ("DIALOG" === pt.nodeName && Lt.add(pt), this.collectIframeAndAttachDocument(ht, pt), this.mediaManager.isSupportedMediaElement(pt)) {
              const {
                events: ht
              } = this.service.state.context;
              this.mediaManager.addMediaElements(pt, tt.timestamp - ht[0].timestamp, this.mirror)
            }
            for (const tt of this.config.plugins || []) tt.onBuild && tt.onBuild(pt, {
              id: Rt,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), bL(tt.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Rt,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Rt(this.iframe.contentDocument, tt.data.node.id);
        for (const {
            mutationInQueue: Ut,
            builtNode: Gt
          }
          of ht) this.attachDocumentToIframe(Ut, Gt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== Ut));
        const {
          documentElement: At,
          head: bt
        } = this.iframe.contentDocument;
        this.insertStyleRules(At, bt), Lt.forEach((tt => LG(tt))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(gb.FullsnapshotRebuilded, tt), pt || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(tt, pt) {
        var ht;
        const Lt = (Rt = this.config.blockClass, [`.${Rt} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Rt;
        if (this.config.pauseAnimation && Lt.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Lt.length)
          if (this.usingVirtualDom) {
            const ht = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(ht, vA(ht, this.virtualDom.unserializedId)), tt.insertBefore(ht, pt), ht.rules.push({
              source: sb.StyleSheetRule,
              adds: Lt.map(((tt, pt) => ({
                rule: tt,
                index: pt
              })))
            })
          } else {
            const Rt = document.createElement("style");
            tt.insertBefore(Rt, pt);
            for (let tt = 0; tt < Lt.length; tt++) null == (ht = Rt.sheet) || ht.insertRule(Lt[tt], tt)
          }
      }
      attachDocumentToIframe(tt, pt) {
        const ht = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Lt = [],
          Rt = new Set,
          At = (tt, At) => {
            "DIALOG" === tt.nodeName && Rt.add(tt), this.collectIframeAndAttachDocument(Lt, tt);
            const bt = ht.getMeta(tt);
            if ((null == bt ? void 0 : bt.type) === Fb.Element && "HTML" === (null == bt ? void 0 : bt.tagName.toUpperCase())) {
              const {
                documentElement: tt,
                head: ht
              } = pt.contentDocument;
              this.insertStyleRules(tt, ht)
            }
            if (!this.usingVirtualDom)
              for (const pt of this.config.plugins || []) pt.onBuild && pt.onBuild(tt, {
                id: At,
                replayer: this
              })
          };
        AL(tt.node, {
          doc: pt.contentDocument,
          mirror: ht,
          hackCss: !0,
          skipChild: !1,
          afterAppend: At,
          cache: this.cache
        }), At(pt.contentDocument, tt.node.id);
        for (const {
            mutationInQueue: bt,
            builtNode: Ut
          }
          of Lt) this.attachDocumentToIframe(bt, Ut), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== bt));
        Rt.forEach((tt => LG(tt)))
      }
      collectIframeAndAttachDocument(tt, pt) {
        if (ib(pt, this.mirror)) {
          const ht = this.newDocumentQueue.find((tt => tt.parentId === this.mirror.getId(pt)));
          ht && tt.push({
            mutationInQueue: ht,
            builtNode: pt
          })
        }
      }
      waitForStylesheetLoad() {
        var tt;
        const pt = null == (tt = this.iframe.contentDocument) ? void 0 : tt.head;
        if (pt) {
          const tt = new Set;
          let ht, Lt = this.service.state;
          const Rt = () => {
            Lt = this.service.state
          };
          this.emitter.on(gb.Start, Rt), this.emitter.on(gb.Pause, Rt);
          const At = () => {
            this.emitter.off(gb.Start, Rt), this.emitter.off(gb.Pause, Rt)
          };
          pt.querySelectorAll('link[rel="stylesheet"]').forEach((pt => {
            pt.sheet || (tt.add(pt), pt.addEventListener("load", (() => {
              tt.delete(pt), 0 === tt.size && -1 !== ht && (Lt.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gb.LoadStylesheetEnd), ht && clearTimeout(ht), At())
            })))
          })), tt.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(gb.LoadStylesheetStart), ht = setTimeout((() => {
            Lt.matches("playing") && this.play(this.getCurrentTime()), ht = -1, At()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const tt = [];
        for (const pt of this.service.state.context.events)
          if (pt.type === Xb.IncrementalSnapshot && pt.data.source === sb.CanvasMutation) {
            tt.push(this.deserializeAndPreloadCanvasEvents(pt.data, pt));
            ("commands" in pt.data ? pt.data.commands : [pt.data]).forEach((tt => {
              this.preloadImages(tt, pt)
            }))
          } return Promise.all(tt)
      }
      preloadImages(tt, pt) {
        if ("drawImage" === tt.property && "string" === typeof tt.args[0] && !this.imageMap.has(pt)) {
          const tt = document.createElement("canvas"),
            pt = tt.getContext("2d"),
            ht = null == pt ? void 0 : pt.createImageData(tt.width, tt.height);
          null == pt || pt.putImageData(ht, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(tt, pt) {
        if (!this.canvasEventMap.has(pt)) {
          const ht = {
            isUnchanged: !0
          };
          if ("commands" in tt) {
            const Lt = await Promise.all(tt.commands.map((async tt => {
              const pt = await Promise.all(tt.args.map(SU(this.imageMap, null, ht)));
              return {
                ...tt,
                args: pt
              }
            })));
            !1 === ht.isUnchanged && this.canvasEventMap.set(pt, {
              ...tt,
              commands: Lt
            })
          } else {
            const Lt = await Promise.all(tt.args.map(SU(this.imageMap, null, ht)));
            !1 === ht.isUnchanged && this.canvasEventMap.set(pt, {
              ...tt,
              args: Lt
            })
          }
        }
      }
      applyIncremental(tt, pt) {
        var ht, Lt, Rt;
        const {
          data: At
        } = tt;
        switch (At.source) {
          case sb.Mutation:
            try {
              this.applyMutation(At, pt)
            } catch (bt) {
              this.warn(`Exception in mutation ${bt.message||bt}`, At)
            }
            break;
          case sb.Drag:
          case sb.TouchMove:
          case sb.MouseMove:
            if (pt) {
              const tt = At.positions[At.positions.length - 1];
              this.mousePos = {
                x: tt.x,
                y: tt.y,
                id: tt.id,
                debugData: At
              }
            } else At.positions.forEach((ht => {
              const Lt = {
                doAction: () => {
                  this.moveAndHover(ht.x, ht.y, ht.id, pt, At)
                },
                delay: ht.timeOffset + tt.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Lt)
            })), this.timer.addAction({
              doAction() {},
              delay: tt.delay - (null == (ht = At.positions[0]) ? void 0 : ht.timeOffset)
            });
            break;
          case sb.MouseInteraction: {
            if (-1 === At.id) break;
            const tt = new Event(lt(db[At.type])),
              ht = this.mirror.Bbt(At.id);
            if (!ht) return this.debugNodeNotFound(At, At.id);
            this.emitter.emit(gb.MouseInteraction, {
              type: At.type,
              target: ht
            });
            const {
              triggerFocus: Lt
            } = this.config;
            switch (At.type) {
              case db.Blur:
                "blur" in ht && ht.blur();
                break;
              case db.Focus:
                Lt && ht.focus && ht.focus({
                  preventScroll: !0
                });
                break;
              case db.Click:
              case db.TouchStart:
              case db.TouchEnd:
              case db.MouseDown:
              case db.MouseUp:
                pt ? (At.type === db.TouchStart ? this.touchActive = !0 : At.type === db.TouchEnd && (this.touchActive = !1), At.type === db.MouseDown ? this.lastMouseDownEvent = [ht, tt] : At.type === db.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: At.x || 0,
                  y: At.y || 0,
                  id: At.id,
                  debugData: At
                }) : (At.type === db.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(At.x || 0, At.y || 0, At.id, pt, At), At.type === db.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : At.type === db.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : At.type === db.TouchEnd ? this.mouse.classList.remove("touch-active") : ht.dispatchEvent(tt));
                break;
              case db.TouchCancel:
                pt ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                ht.dispatchEvent(tt)
            }
            break
          }
          case sb.Scroll:
            if (-1 === At.id) break;
            if (this.usingVirtualDom) {
              const tt = this.virtualDom.mirror.Bbt(At.id);
              if (!tt) return this.debugNodeNotFound(At, At.id);
              tt.scrollData = At;
              break
            }
            this.applyScroll(At, pt);
            break;
          case sb.ViewportResize:
            this.emitter.emit(gb.Resize, {
              width: At.width,
              height: At.height
            });
            break;
          case sb.Input:
            if (-1 === At.id) break;
            if (this.usingVirtualDom) {
              const tt = this.virtualDom.mirror.Bbt(At.id);
              if (!tt) return this.debugNodeNotFound(At, At.id);
              tt.inputData = At;
              break
            }
            this.applyInput(At);
            break;
          case sb.MediaInteraction: {
            const pt = this.usingVirtualDom ? this.virtualDom.mirror.Bbt(At.id) : this.mirror.Bbt(At.id);
            if (!pt) return this.debugNodeNotFound(At, At.id);
            const ht = pt,
              {
                events: Lt
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: ht,
              timeOffset: tt.timestamp - Lt[0].timestamp,
              mutation: At
            });
            break
          }
          case sb.StyleSheetRule:
          case sb.StyleDeclaration:
            this.usingVirtualDom ? At.styleId ? this.constructedStyleMutations.push(At) : At.id && (null == (Lt = this.virtualDom.mirror.Bbt(At.id)) || Lt.rules.push(At)) : this.applyStyleSheetMutation(At);
            break;
          case sb.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const pt = this.virtualDom.mirror.Bbt(At.id);
              if (!pt) return this.debugNodeNotFound(At, At.id);
              pt.canvasMutations.push({
                event: tt,
                mutation: At
              })
            } else {
              const pt = this.mirror.Bbt(At.id);
              if (!pt) return this.debugNodeNotFound(At, At.id);
              pG({
                event: tt,
                mutation: At,
                target: pt,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case sb.Font:
            try {
              const tt = new FontFace(At.family, At.buffer ? new Uint8Array(JSON.parse(At.fontSource)) : At.fontSource, At.descriptors);
              null == (Rt = this.iframe.contentDocument) || Rt.fonts.add(tt)
            } catch (bt) {
              this.warn(bt)
            }
            break;
          case sb.Selection:
            if (pt) {
              this.lastSelectionData = At;
              break
            }
            this.applySelection(At);
            break;
          case sb.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(At) : this.applyAdoptedStyleSheet(At)
        }
      }
      applyMutation(tt, pt) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && pt && (this.usingVirtualDom = !0, FA(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Gt in this.legacy_missingNodeRetryMap) try {
            const tt = this.legacy_missingNodeRetryMap[Gt],
              pt = gA(tt.node, this.virtualDom, this.mirror);
            pt && (tt.node = pt)
          } catch (Ut) {
            this.warn(Ut)
          }
        const ht = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        tt.removes = tt.removes.filter((pt => !!ht.Bbt(pt.id) || (this.warnNodeNotFound(tt, pt.id), !1))), tt.removes.forEach((pt => {
          var Lt;
          const Rt = ht.Bbt(pt.id);
          if (!Rt) return;
          let At = ht.Bbt(pt.parentId);
          if (!At) return this.warnNodeNotFound(tt, pt.parentId);
          if (pt.isShadow && Ib(At) && (At = At.shadowRoot), ht.removeNodeFromMap(Rt), At) try {
            At.removeChild(Rt), this.usingVirtualDom && "#text" === Rt.nodeName && "STYLE" === At.nodeName && (null == (Lt = At.rules) ? void 0 : Lt.length) > 0 && (At.rules = [])
          } catch (Ut) {
            if (!(Ut instanceof DOMException)) throw Ut;
            this.warn("parent could not remove child in mutation", At, Rt, tt)
          }
        }));
        const Lt = {
            ...this.legacy_missingNodeRetryMap
          },
          Rt = [],
          At = tt => {
            var pt, At;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let bt = ht.Bbt(tt.parentId);
            if (!bt) return tt.node.type === Fb.Document ? this.newDocumentQueue.push(tt) : Rt.push(tt);
            tt.node.isShadow && (Ib(bt) || bt.attachShadow({
              mode: "open"
            }), bt = bt.shadowRoot);
            let Ut = null,
              Gt = null;
            if (tt.previousId && (Ut = ht.Bbt(tt.previousId)), tt.nextId && (Gt = ht.Bbt(tt.nextId)), (tt => {
                let pt = null;
                return tt.nextId && (pt = ht.Bbt(tt.nextId)), null !== tt.nextId && void 0 !== tt.nextId && -1 !== tt.nextId && !pt
              })(tt)) return Rt.push(tt);
            if (tt.node.rootId && !ht.Bbt(tt.node.rootId)) return;
            const et = tt.node.rootId ? ht.Bbt(tt.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (ib(bt, ht)) return void this.attachDocumentToIframe(tt, bt);
            const kt = (tt, pt) => {
                if (!this.usingVirtualDom) {
                  LG(tt);
                  for (const ht of this.config.plugins || []) ht.onBuild && ht.onBuild(tt, {
                    id: pt,
                    replayer: this
                  })
                }
              },
              mt = AL(tt.node, {
                doc: et,
                mirror: ht,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: kt
              });
            if (-1 === tt.previousId || -1 === tt.nextId) return void(Lt[tt.node.id] = {
              node: mt,
              mutation: tt
            });
            const Tt = ht.getMeta(bt);
            if (Tt && Tt.type === Fb.Element && tt.node.type === Fb.Text) {
              const tt = Array.isArray(bt.childNodes) ? bt.childNodes : Array.from(bt.childNodes);
              if ("textarea" === Tt.tagName)
                for (const pt of tt) pt.nodeType === bt.TEXT_NODE && bt.removeChild(pt);
              else if ("style" === Tt.tagName && 1 === tt.length)
                for (const pt of tt) pt.nodeType !== bt.TEXT_NODE || ht.hasNode(pt) || (mt.textContent = pt.textContent, bt.removeChild(pt))
            } else if ((null == Tt ? void 0 : Tt.type) === Fb.Document) {
              const ht = bt;
              tt.node.type === Fb.DocumentType && (null == (pt = ht.childNodes[0]) ? void 0 : pt.nodeType) === Node.DOCUMENT_TYPE_NODE && ht.removeChild(ht.childNodes[0]), "HTML" === mt.nodeName && ht.documentElement && ht.removeChild(ht.documentElement)
            }
            if (Ut && Ut.nextSibling && Ut.nextSibling.parentNode ? bt.insertBefore(mt, Ut.nextSibling) : Gt && Gt.parentNode ? bt.contains(Gt) ? bt.insertBefore(mt, Gt) : bt.insertBefore(mt, null) : bt.appendChild(mt), kt(mt, tt.node.id), this.usingVirtualDom && "#text" === mt.nodeName && "STYLE" === bt.nodeName && (null == (At = bt.rules) ? void 0 : At.length) > 0 && (bt.rules = []), ib(mt, this.mirror)) {
              const tt = this.mirror.getId(mt),
                pt = this.newDocumentQueue.find((pt => pt.parentId === tt));
              pt && (this.attachDocumentToIframe(pt, mt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== pt)))
            }(tt.previousId || tt.nextId) && this.legacy_resolveMissingNode(Lt, bt, mt, tt)
          };
        tt.adds.forEach((tt => {
          At(tt)
        }));
        const bt = Date.now();
        for (; Rt.length;) {
          const tt = fb(Rt);
          if (Rt.length = 0, Date.now() - bt > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", tt);
            break
          }
          for (const pt of tt) {
            ht.Bbt(pt.value.parentId) ? Kb(pt, (tt => {
              At(tt)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", pt)
          }
        }
        Object.keys(Lt).length && Object.assign(this.legacy_missingNodeRetryMap, Lt), Bb(tt.texts).forEach((pt => {
          var Lt;
          const Rt = ht.Bbt(pt.id);
          if (!Rt) {
            if (tt.removes.find((tt => tt.id === pt.id))) return;
            return this.warnNodeNotFound(tt, pt.id)
          }
          const At = Rt.parentElement;
          if (pt.value && At && "STYLE" === At.tagName ? Rt.textContent = Sh(pt.value, this.cache) : Rt.textContent = pt.value, this.usingVirtualDom) {
            const tt = Rt.parentNode;
            (null == (Lt = null == tt ? void 0 : tt.rules) ? void 0 : Lt.length) > 0 && (tt.rules = [])
          }
        })), tt.attributes.forEach((pt => {
          var Lt;
          const Rt = ht.Bbt(pt.id);
          if (!Rt) {
            if (tt.removes.find((tt => tt.id === pt.id))) return;
            return this.warnNodeNotFound(tt, pt.id)
          }
          for (const tt in pt.attributes)
            if ("string" === typeof tt) {
              const bt = pt.attributes[tt];
              if (null === bt) Rt.removeAttribute(tt), "open" === tt && RG(Rt, pt);
              else if ("string" === typeof bt) try {
                if ("_cssText" === tt && ("LINK" === Rt.nodeName || "STYLE" === Rt.nodeName)) try {
                  const tt = ht.getMeta(Rt),
                    Lt = AL({
                      ...tt,
                      attributes: {
                        ...tt.attributes,
                        ...pt.attributes
                      }
                    }, {
                      doc: Rt.ownerDocument,
                      mirror: ht,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(tt.attributes, pt.attributes);
                  const At = Rt.nextSibling,
                    bt = Rt.parentNode;
                  if (Lt && bt) {
                    bt.removeChild(Rt), bt.insertBefore(Lt, At), ht.replace(pt.id, Lt);
                    break
                  }
                } catch (At) {}
                if ("value" === tt && "TEXTAREA" === Rt.nodeName) {
                  const tt = Rt;
                  tt.childNodes.forEach((pt => tt.removeChild(pt)));
                  const pt = null == (Lt = Rt.ownerDocument) ? void 0 : Lt.createTextNode(bt);
                  pt && tt.appendChild(pt)
                } else Rt.setAttribute(tt, bt);
                "rr_open_mode" === tt && "DIALOG" === Rt.nodeName && LG(Rt, pt)
              } catch (Ut) {
                this.warn("An error occurred may due to the checkout feature.", Ut)
              } else if ("style" === tt) {
                const tt = bt,
                  pt = Rt;
                for (const ht in tt)
                  if (!1 === tt[ht]) pt.style.removeProperty(ht);
                  else if (tt[ht] instanceof Array) {
                  const Lt = tt[ht];
                  pt.style.setProperty(ht, Lt[0], Lt[1])
                } else {
                  const Lt = tt[ht];
                  pt.style.setProperty(ht, Lt)
                }
              }
            }
        }))
      }
      applyScroll(tt, pt) {
        var ht, Lt;
        const Rt = this.mirror.Bbt(tt.id);
        if (!Rt) return this.debugNodeNotFound(tt, tt.id);
        const At = this.mirror.getMeta(Rt);
        if (Rt === this.iframe.contentDocument) null == (ht = this.iframe.contentWindow) || ht.scrollTo({
          top: tt.y,
          left: tt.x,
          behavior: pt ? "auto" : "smooth"
        });
        else if ((null == At ? void 0 : At.type) === Fb.Document) null == (Lt = Rt.defaultView) || Lt.scrollTo({
          top: tt.y,
          left: tt.x,
          behavior: pt ? "auto" : "smooth"
        });
        else try {
          Rt.scrollTo({
            top: tt.y,
            left: tt.x,
            behavior: pt ? "auto" : "smooth"
          })
        } catch (bt) {}
      }
      applyInput(tt) {
        const pt = this.mirror.Bbt(tt.id);
        if (!pt) return this.debugNodeNotFound(tt, tt.id);
        try {
          pt.checked = tt.isChecked, pt.value = tt.text
        } catch (ht) {}
      }
      applySelection(tt) {
        try {
          const pt = new Set,
            ht = tt.CK.map((tt => {
              let {
                start: ht,
                startOffset: Lt,
                end: Rt,
                endOffset: At
              } = tt;
              const bt = this.mirror.Bbt(ht),
                Ut = this.mirror.Bbt(Rt);
              if (!bt || !Ut) return;
              const Gt = new Range;
              Gt.setStart(bt, Lt), Gt.setEnd(Ut, At);
              const et = bt.ownerDocument,
                kt = null == et ? void 0 : et.getSelection();
              return kt && pt.add(kt), {
                range: Gt,
                selection: kt
              }
            }));
          pt.forEach((tt => tt.removeAllRanges())), ht.forEach((tt => {
            var pt;
            return tt && (null == (pt = tt.selection) ? void 0 : pt.addRange(tt.range))
          }))
        } catch (pt) {}
      }
      applyStyleSheetMutation(tt) {
        var pt;
        let ht = null;
        tt.styleId ? ht = this.styleMirror.getStyle(tt.styleId) : tt.id && (ht = (null == (pt = this.mirror.Bbt(tt.id)) ? void 0 : pt.sheet) || null), ht && (tt.source === sb.StyleSheetRule ? this.applyStyleSheetRule(tt, ht) : tt.source === sb.StyleDeclaration && this.applyStyleDeclaration(tt, ht))
      }
      applyStyleSheetRule(tt, pt) {
        var ht, Lt, Rt, At;
        if (null == (ht = tt.adds) || ht.forEach((tt => {
            let {
              rule: ht,
              index: Lt
            } = tt;
            try {
              if (Array.isArray(Lt)) {
                const {
                  positions: tt,
                  index: Rt
                } = Yb(Lt), At = Qb(pt.cssRules, tt);
                null == At || At.insertRule(ht, Rt)
              } else {
                const tt = void 0 === Lt ? void 0 : Math.min(Lt, pt.cssRules.length);
                null == pt || pt.insertRule(ht, tt)
              }
            } catch (Rt) {}
          })), null == (Lt = tt.removes) || Lt.forEach((tt => {
            let {
              index: ht
            } = tt;
            try {
              if (Array.isArray(ht)) {
                const {
                  positions: tt,
                  index: Lt
                } = Yb(ht), Rt = Qb(pt.cssRules, tt);
                null == Rt || Rt.deleteRule(Lt || 0)
              } else null == pt || pt.deleteRule(ht)
            } catch (Lt) {}
          })), "string" === typeof tt.replace) try {
          null == (Rt = pt.replace) || Rt.call(pt, tt.replace)
        } catch (bt) {}
        if ("string" === typeof tt.replaceSync) try {
          null == (At = pt.replaceSync) || At.call(pt, tt.replaceSync)
        } catch (bt) {}
      }
      applyStyleDeclaration(tt, pt) {
        if (tt.set) {
          const ht = Qb(pt.rules, tt.index);
          (null == ht ? void 0 : ht.style) && ht.style.setProperty(tt.set.property, tt.set.value, tt.set.priority)
        }
        if (tt.remove) {
          const ht = Qb(pt.rules, tt.index);
          (null == ht ? void 0 : ht.style) && ht.style.removeProperty(tt.remove.property)
        }
      }
      applyAdoptedStyleSheet(tt) {
        var pt;
        const ht = this.mirror.Bbt(tt.id);
        if (!ht) return;
        null == (pt = tt.styles) || pt.forEach((tt => {
          var pt;
          let Lt = null,
            Rt = null;
          if (Ib(ht) ? Rt = (null == (pt = ht.ownerDocument) ? void 0 : pt.defaultView) || null : "#document" === ht.nodeName && (Rt = ht.defaultView), Rt) try {
            Lt = new Rt.CSSStyleSheet, this.styleMirror.add(Lt, tt.styleId), this.applyStyleSheetRule({
              source: sb.StyleSheetRule,
              adds: tt.rules
            }, Lt)
          } catch (At) {}
        }));
        let Lt = 0;
        const Rt = (tt, pt) => {
          const ht = pt.map((tt => this.styleMirror.getStyle(tt))).filter((tt => null !== tt));
          Ib(tt) ? tt.shadowRoot.adoptedStyleSheets = ht : "#document" === tt.nodeName && (tt.adoptedStyleSheets = ht), ht.length !== pt.length && Lt < 10 && (setTimeout((() => Rt(tt, pt)), 0 + 100 * Lt), Lt++)
        };
        Rt(ht, tt.styleIds)
      }
      legacy_resolveMissingNode(tt, pt, ht, Lt) {
        const {
          previousId: Rt,
          nextId: At
        } = Lt, bt = Rt && tt[Rt], Ut = At && tt[At];
        if (bt) {
          const {
            node: Lt,
            mutation: Rt
          } = bt;
          pt.insertBefore(Lt, ht), delete tt[Rt.node.id], delete this.legacy_missingNodeRetryMap[Rt.node.id], (Rt.previousId || Rt.nextId) && this.legacy_resolveMissingNode(tt, pt, Lt, Rt)
        }
        if (Ut) {
          const {
            node: Lt,
            mutation: Rt
          } = Ut;
          pt.insertBefore(Lt, ht.nextSibling), delete tt[Rt.node.id], delete this.legacy_missingNodeRetryMap[Rt.node.id], (Rt.previousId || Rt.nextId) && this.legacy_resolveMissingNode(tt, pt, Lt, Rt)
        }
      }
      moveAndHover(tt, pt, ht, Lt, Rt) {
        const At = this.mirror.Bbt(ht);
        if (!At) return this.debugNodeNotFound(Rt, ht);
        const bt = ob(At, this.iframe),
          Ut = tt * bt.absoluteScale + bt.x,
          Gt = pt * bt.absoluteScale + bt.y;
        this.mouse.style.left = `${Ut}px`, this.mouse.style.top = `${Gt}px`, Lt || this.drawMouseTail({
          x: Ut,
          y: Gt
        }), this.hoverElements(At)
      }
      drawMouseTail(tt) {
        if (!this.mouseTail) return;
        const {
          lineCap: pt,
          lineWidth: ht,
          strokeStyle: Lt,
          duration: Rt
        } = !0 === this.config.mouseTail ? UG : Object.assign({}, UG, this.config.mouseTail), At = () => {
          if (!this.mouseTail) return;
          const tt = this.mouseTail.getContext("2d");
          tt && this.tailPositions.length && (tt.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), tt.beginPath(), tt.lineWidth = ht, tt.lineCap = pt, tt.strokeStyle = Lt, tt.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((pt => tt.lineTo(pt.x, pt.y))), tt.stroke())
        };
        this.tailPositions.push(tt), At(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((pt => pt !== tt)), At()
        }), Rt / this.speedService.state.context.timer.speed)
      }
      hoverElements(tt) {
        var pt;
        null == (pt = this.lastHoveredRootNode || this.iframe.contentDocument) || pt.querySelectorAll(".\\:hover").forEach((tt => {
          tt.classList.remove(":hover")
        })), this.lastHoveredRootNode = tt.getRootNode();
        let ht = tt;
        for (; ht;) ht.classList && ht.classList.add(":hover"), ht = ht.parentElement
      }
      isUserInteraction(tt) {
        return tt.type === Xb.IncrementalSnapshot && (tt.data.source > sb.Mutation && tt.data.source <= sb.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(gb.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(tt, pt) {
        this.warn(`Node with id '${pt}' not found. `, tt)
      }
      warnCanvasMutationFailed(tt, pt) {
        this.warn("Has error on canvas update", pt, "canvas mutation:", tt)
      }
      debugNodeNotFound(tt, pt) {
        this.debug(`Node with id '${pt}' not found. `, tt)
      }
      warn() {
        if (this.config.showWarning) {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          this.config.logger.warn(bG, ...pt)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          this.config.logger.log(bG, ...pt)
        }
      }
    }
    const {
      addCustomEvent: kG
    } = XU, {
      freezePage: mG
    } = XU, {
      takeFullSnapshot: TG
    } = XU
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);