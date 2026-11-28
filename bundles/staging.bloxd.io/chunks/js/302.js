/*! For license information please see 2ftl9.302.0a5b7a8e.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  42317: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => HW,
      e: () => cW,
      g: () => Ca
    });
    var dt, qt = Object.defineProperty,
      Kt = (tt, jt, bt) => ((tt, jt, bt) => jt in tt ? qt(tt, jt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bt
      }) : tt[jt] = bt)(tt, "symbol" !== typeof jt ? jt + "" : jt, bt),
      Wt = Object.defineProperty,
      Dt = (tt, jt, bt) => ((tt, jt, bt) => jt in tt ? Wt(tt, jt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bt
      }) : tt[jt] = bt)(tt, "symbol" !== typeof jt ? jt + "" : jt, bt),
      Qt = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Qt || {});
    const Ct = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Jt = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Vt = {},
      pt = {};

    function It(tt) {
      if (Vt[tt]) return Vt[tt];
      const jt = globalThis[tt],
        bt = jt.prototype,
        dt = tt in Ct ? Ct[tt] : void 0,
        qt = Boolean(dt && dt.every((tt => {
          var jt, dt;
          return Boolean(null == (dt = null == (jt = Object.getOwnPropertyDescriptor(bt, tt)) ? void 0 : jt.get) ? void 0 : dt.toString().includes("[native code]"))
        }))),
        Kt = tt in Jt ? Jt[tt] : void 0,
        Wt = Boolean(Kt && Kt.every((tt => {
          var jt;
          return "function" === typeof bt[tt] && (null == (jt = bt[tt]) ? void 0 : jt.toString().includes("[native code]"))
        })));
      if (qt && Wt && !globalThis.Zone) return Vt[tt] = jt.prototype, jt.prototype;
      try {
        const dt = document.createElement("iframe");
        dt.style.display = "none", document.body.appendChild(dt);
        const qt = dt.contentWindow;
        if (!qt) return jt.prototype;
        const Kt = qt[tt].prototype;
        if (!Kt) return dt.remove(), bt;
        const Wt = navigator.userAgent;
        return Wt.includes("Safari") && !Wt.includes("Chrome") ? (dt.classList.add("rr-block"), dt.setAttribute("__rrwebUntaintedMutationObserver", ""), pt[tt] = () => dt.remove()) : dt.remove(), Vt[tt] = Kt
      } catch {
        return bt
      }
    }
    const Tt = {};

    function nt(tt, jt, bt) {
      var dt, qt;
      const Kt = null == (dt = Tt[tt]) ? void 0 : dt[bt];
      if (Kt) return Kt.call(jt);
      const Wt = It(tt),
        Dt = null == (qt = Object.getOwnPropertyDescriptor(Wt, bt)) ? void 0 : qt.get;
      return Dt ? ((Tt[tt] || (Tt[tt] = {}))[bt] = Dt, Dt.call(jt)) : jt[bt]
    }
    const ot = {};

    function rt(tt, jt, bt) {
      const dt = `${tt}.${String(bt)}`;
      if (ot[dt]) return ot[dt].bind(jt);
      const qt = It(tt)[bt];
      return "function" !== typeof qt ? jt[bt] : (ot[dt] = qt, qt.bind(jt))
    }
    let it = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (it = () => (new Date).getTime());
    const Rt = {
      ownerDocument: function(tt) {
        return nt("Node", tt, "ownerDocument")
      },
      childNodes: function(tt) {
        return nt("Node", tt, "childNodes")
      },
      parentNode: function(tt) {
        return nt("Node", tt, "parentNode")
      },
      parentElement: function(tt) {
        return nt("Node", tt, "parentElement")
      },
      textContent: function(tt) {
        return nt("Node", tt, "textContent")
      },
      firstChild: function(tt) {
        return nt("Node", tt, "firstChild")
      },
      lastChild: function(tt) {
        return nt("Node", tt, "lastChild")
      },
      nextSibling: function(tt) {
        return nt("Node", tt, "nextSibling")
      },
      previousSibling: function(tt) {
        return nt("Node", tt, "previousSibling")
      },
      contains: function(tt, jt) {
        return rt("Node", tt, "contains")(jt)
      },
      getRootNode: function(tt) {
        return rt("Node", tt, "getRootNode")()
      },
      host: function(tt) {
        return tt && "host" in tt ? nt("ShadowRoot", tt, "host") : null
      },
      styleSheets: function(tt) {
        return tt.styleSheets
      },
      shadowRoot: function(tt) {
        return tt && "shadowRoot" in tt ? nt("Element", tt, "shadowRoot") : null
      },
      querySelector: function(tt, jt) {
        return nt("Element", tt, "querySelector")(jt)
      },
      querySelectorAll: function(tt, jt) {
        return nt("Element", tt, "querySelectorAll")(jt)
      },
      nowTimestamp: it,
      mutationObserverCtor: function() {
        return [It("MutationObserver").constructor, pt.MutationObserver ?? (() => {})]
      },
      patch: function(tt, jt, bt) {
        try {
          if (!(jt in tt)) return () => {};
          const dt = tt[jt],
            qt = bt(dt);
          return "function" === typeof qt && (qt.prototype = qt.prototype || {}, Object.defineProperties(qt, {
            __rrweb_original__: {
              enumerable: !1,
              value: dt
            }
          })), tt[jt] = qt, () => {
            tt[jt] = dt
          }
        } catch {
          return () => {}
        }
      }
    };

    function zt(tt) {
      return tt.nodeType === tt.ELEMENT_NODE
    }

    function lt(tt) {
      const jt = tt && "host" in tt && "mode" in tt && Rt.host(tt) || null;
      return Boolean(jt && "shadowRoot" in jt && Rt.shadowRoot(jt) === tt)
    }

    function Bt(tt) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(tt)
    }

    function Yt(tt) {
      try {
        const bt = tt.rules || tt.cssRules;
        if (!bt) return null;
        let dt = tt.href;
        !dt && tt.ownerNode && (dt = tt.ownerNode.baseURI);
        const qt = Array.from(bt, (tt => Nt(tt, dt))).join("");
        return (jt = qt).includes(" background-clip: text;") && !jt.includes(" -webkit-background-clip: text;") && (jt = jt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), jt
      } catch (bt) {
        return null
      }
      var jt
    }

    function Nt(tt, jt) {
      if (function(tt) {
          return "styleSheet" in tt
        }(tt)) {
        let jt;
        try {
          jt = Yt(tt.styleSheet) || function(tt) {
            const {
              cssText: jt
            } = tt;
            if (jt.split('"').length < 3) return jt;
            const bt = ["@import", `url(${JSON.stringify(tt.href)})`];
            return "" === tt.layerName ? bt.push("layer") : tt.layerName && bt.push(`layer(${tt.layerName})`), tt.supportsText && bt.push(`supports(${tt.supportsText})`), tt.media.length && bt.push(tt.media.mediaText), bt.join(" ") + ";"
          }(tt)
        } catch (bt) {
          jt = tt.cssText
        }
        return tt.styleSheet.href ? xt(jt, tt.styleSheet.href) : jt
      } {
        let bt = tt.cssText;
        return function(tt) {
          return "selectorText" in tt
        }(tt) && tt.selectorText.includes(":") && (bt = function(tt) {
          const jt = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return tt.replace(jt, "$1\\$2")
        }(bt)), jt ? xt(bt, jt) : bt
      }
    }
    class vt {
      constructor() {
        Dt(this, "idNodeMap", new Map), Dt(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var jt;
        if (!tt) return -1;
        return (null == (jt = this.getMeta(tt)) ? void 0 : jt.id) ?? -1
      }
      Nqt(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const jt = this.getId(tt);
        this.idNodeMap.delete(jt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, jt) {
        const bt = jt.id;
        this.idNodeMap.set(bt, tt), this.nodeMetaMap.set(tt, jt)
      }
      replace(tt, jt) {
        const bt = this.Nqt(tt);
        if (bt) {
          const tt = this.nodeMetaMap.get(bt);
          tt && this.nodeMetaMap.set(jt, tt)
        }
        this.idNodeMap.set(tt, jt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Ot() {
      return new vt
    }

    function St(tt) {
      let {
        element: jt,
        maskInputOptions: bt,
        tagName: dt,
        type: qt,
        value: Kt,
        maskInputFn: Wt
      } = tt, Dt = Kt || "";
      const Qt = qt && Mt(qt);
      return (bt[dt.toLowerCase()] || Qt && bt[Qt]) && (Dt = Wt ? Wt(Dt, jt) : "*".repeat(Dt.length)), Dt
    }

    function Mt(tt) {
      return tt.toLowerCase()
    }
    const Ht = "__rrweb_original__";

    function ct(tt) {
      const jt = tt.type;
      return tt.hasAttribute("data-rr-is-password") ? "password" : jt ? Mt(jt) : null
    }

    function st(tt, jt) {
      let bt;
      try {
        bt = new URL(tt, jt ?? window.location.href)
      } catch (qt) {
        return null
      }
      const dt = bt.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == dt ? void 0 : dt[1]) ?? null
    }
    const mt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      et = /^(?:[a-z+]+:)?\/\//i,
      Ut = /^www\..*/i,
      Gt = /^(data:)([^,]*),(.*)/i;

    function xt(tt, jt) {
      return (tt || "").replace(mt, ((tt, bt, dt, qt, Kt, Wt) => {
        const Dt = dt || Kt || Wt,
          Qt = bt || qt || "";
        if (!Dt) return tt;
        if (et.test(Dt) || Ut.test(Dt)) return `url(${Qt}${Dt}${Qt})`;
        if (Gt.test(Dt)) return `url(${Qt}${Dt}${Qt})`;
        if ("/" === Dt[0]) return `url(${Qt}${function(tt){let jt="";return jt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],jt=jt.split("?")[0],jt}(jt)+Dt}${Qt})`;
        const Ct = Dt.split("#")[0],
          Jt = Dt.substring(Ct.length),
          Vt = jt.split("#")[0].split("/"),
          pt = Ct.split("/");
        Vt.pop();
        for (const jt of pt) "." !== jt && (".." === jt ? Vt.pop() : Vt.push(jt));
        return `url(${Qt}${Vt.join("/")}${Jt}${Qt})`
      }))
    }
    const ht = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Zt = new RegExp(`${ht}|\\b(0)px?`, "g"),
      Pt = new RegExp(ht, "g");

    function ut(tt) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.replace(Pt, "") : tt.replace(Zt, "$1")
    }

    function gt(tt, jt) {
      return function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = Array.from(jt.childNodes),
          qt = [];
        let Kt = 0;
        if (dt.length > 1 && tt && "string" === typeof tt) {
          let jt = ut(tt, bt);
          const Wt = jt.length / tt.length;
          for (let Dt = 1; Dt < dt.length; Dt++)
            if (dt[Dt].textContent && "string" === typeof dt[Dt].textContent) {
              const Qt = ut(dt[Dt].textContent, bt),
                Ct = 100;
              let Jt = 3;
              for (; Jt < Qt.length && (Qt[Jt].match(/[a-zA-Z0-9]/) || -1 !== Qt.indexOf(Qt.substring(0, Jt), 1)); Jt++);
              for (; Jt < Qt.length; Jt++) {
                let Vt = Qt.substring(0, Jt),
                  pt = jt.split(Vt),
                  It = -1;
                if (2 === pt.length) It = pt[0].length;
                else if (pt.length > 2 && "" === pt[0] && "" !== dt[Dt - 1].textContent) It = jt.indexOf(Vt, 1);
                else if (1 === pt.length) {
                  if (Vt = Vt.substring(0, Vt.length - 1), pt = jt.split(Vt), pt.length <= 1) return qt.push(tt), qt;
                  Jt = Ct + 1
                } else Jt === Qt.length - 1 && (It = jt.indexOf(Vt));
                if (pt.length >= 2 && Jt > Ct) {
                  const tt = dt[Dt - 1].textContent;
                  if (tt && "string" === typeof tt) {
                    const bt = ut(tt).length;
                    It = jt.indexOf(Vt, bt)
                  } - 1 === It && (It = pt[0].length)
                }
                if (-1 !== It) {
                  let Dt = Math.floor(It / Wt);
                  for (; Dt > 0 && Dt < tt.length;) {
                    if (Kt += 1, Kt > 50 * dt.length) return qt.push(tt), qt;
                    const Qt = ut(tt.substring(0, Dt), bt);
                    if (Qt.length === It) {
                      qt.push(tt.substring(0, Dt)), tt = tt.substring(Dt), jt = jt.substring(It);
                      break
                    }
                    Qt.length < It ? Dt += Math.max(1, Math.floor((It - Qt.length) / Wt)) : Dt -= Math.max(1, Math.floor((Qt.length - It) * Wt))
                  }
                  break
                }
              }
            }
        }
        return qt.push(tt), qt
      }(tt, jt).join("/* rr_split */")
    }
    let Xt = 1;
    const Et = new RegExp("[^a-z0-9-_:]");

    function Ft() {
      return Xt++
    }
    let yt, Lt;
    const kt = /^[^ \t\n\r\u000c]+/,
      ft = /^[, \t\n\r\u000c]+/;
    const wt = new WeakMap;

    function At(tt, jt) {
      return jt && "" !== jt.trim() ? jj(tt, jt) : jt
    }

    function tj(tt) {
      return Boolean("svg" === tt.tagName || tt.ownerSVGElement)
    }

    function jj(tt, jt) {
      let bt = wt.get(tt);
      if (bt || (bt = tt.createElement("a"), wt.set(tt, bt)), jt) {
        if (jt.startsWith("blob:") || jt.startsWith("data:")) return jt
      } else jt = "";
      return bt.setAttribute("href", jt), bt.href
    }

    function bj(tt, jt, bt, dt) {
      return dt ? "src" === bt || "href" === bt && ("use" !== jt || "#" !== dt[0]) || "xlink:href" === bt && "#" !== dt[0] || "background" === bt && ["table", "td", "th"].includes(jt) ? At(tt, dt) : "srcset" === bt ? function(tt, jt) {
        if ("" === jt.trim()) return jt;
        let bt = 0;

        function dt(tt) {
          let dt;
          const qt = tt.exec(jt.substring(bt));
          return qt ? (dt = qt[0], bt += dt.length, dt) : ""
        }
        const qt = [];
        for (; dt(ft), !(bt >= jt.length);) {
          let Kt = dt(kt);
          if ("," === Kt.slice(-1)) Kt = At(tt, Kt.substring(0, Kt.length - 1)), qt.push(Kt);
          else {
            let dt = "";
            Kt = At(tt, Kt);
            let Wt = !1;
            for (;;) {
              const tt = jt.charAt(bt);
              if ("" === tt) {
                qt.push((Kt + dt).trim());
                break
              }
              if (Wt) ")" === tt && (Wt = !1);
              else {
                if ("," === tt) {
                  bt += 1, qt.push((Kt + dt).trim());
                  break
                }
                "(" === tt && (Wt = !0)
              }
              dt += tt, bt += 1
            }
          }
        }
        return qt.join(", ")
      }(tt, dt) : "style" === bt ? xt(dt, jj(tt)) : "object" === jt && "data" === bt ? At(tt, dt) : dt : dt
    }

    function dj(tt, jt, bt) {
      return ["video", "audio"].includes(tt) && "autoplay" === Mt(jt)
    }

    function qj(tt, jt, bt) {
      if (!tt) return !1;
      if (tt.nodeType !== tt.ELEMENT_NODE) return !!bt && qj(Rt.parentNode(tt), jt, bt);
      for (let dt = tt.classList.length; dt--;) {
        const bt = tt.classList[dt];
        if (jt.test(bt)) return !0
      }
      return !!bt && qj(Rt.parentNode(tt), jt, bt)
    }

    function Kj(tt, jt, bt, dt) {
      let qt;
      if (zt(tt)) {
        if (qt = tt, !Rt.childNodes(qt).length) return !1
      } else {
        if (null === Rt.parentElement(tt)) return !1;
        qt = Rt.parentElement(tt)
      }
      try {
        if ("string" === typeof jt) {
          if (dt) {
            if (qt.closest(`.${jt}`)) return !0
          } else if (qt.classList.contains(jt)) return !0
        } else if (qj(qt, jt, dt)) return !0;
        if (bt)
          if (dt) {
            if (qt.closest(bt)) return !0
          } else if (qt.matches(bt)) return !0
      } catch (Kt) {}
      return !1
    }

    function Wj(tt, jt) {
      const {
        doc: bt,
        mirror: dt,
        blockClass: qt,
        blockSelector: Kt,
        needsMask: Wt,
        inlineStylesheet: Dt,
        maskInputOptions: Ct = {},
        maskTextFn: Jt,
        maskInputFn: Vt,
        dataURLOptions: pt = {},
        inlineImages: It,
        recordCanvas: Tt,
        keepIframeSrcFn: nt,
        newlyAddedElement: ot = !1,
        cssCaptured: rt = !1
      } = jt, it = function(tt, jt) {
        if (!jt.hasNode(tt)) return;
        const bt = jt.getId(tt);
        return 1 === bt ? void 0 : bt
      }(bt, dt);
      switch (tt.nodeType) {
        case tt.DOCUMENT_NODE:
          return "CSS1Compat" !== tt.compatMode ? {
            type: Qt.Document,
            childNodes: [],
            compatMode: tt.compatMode
          } : {
            type: Qt.Document,
            childNodes: []
          };
        case tt.DOCUMENT_TYPE_NODE:
          return {
            type: Qt.DocumentType, name: tt.name, publicId: tt.publicId, systemId: tt.systemId, rootId: it
          };
        case tt.ELEMENT_NODE:
          return function(tt, jt) {
            const {
              doc: bt,
              blockClass: dt,
              blockSelector: qt,
              inlineStylesheet: Kt,
              maskInputOptions: Wt = {},
              maskInputFn: Dt,
              dataURLOptions: Ct = {},
              inlineImages: Jt,
              recordCanvas: Vt,
              keepIframeSrcFn: pt,
              newlyAddedElement: It = !1,
              rootId: Tt
            } = jt, nt = function(tt, jt, bt) {
              try {
                if ("string" === typeof jt) {
                  if (tt.classList.contains(jt)) return !0
                } else
                  for (let bt = tt.classList.length; bt--;) {
                    const dt = tt.classList[bt];
                    if (jt.test(dt)) return !0
                  }
                if (bt) return tt.matches(bt)
              } catch (dt) {}
              return !1
            }(tt, dt, qt), ot = function(tt) {
              if (tt instanceof HTMLFormElement) return "form";
              const jt = Mt(tt.tagName);
              return Et.test(jt) ? "div" : jt
            }(tt);
            let rt = {};
            const it = tt.attributes.length;
            for (let Qt = 0; Qt < it; Qt++) {
              const jt = tt.attributes[Qt];
              dj(ot, jt.name, jt.value) || (rt[jt.name] = bj(bt, ot, Mt(jt.name), jt.value))
            }
            if ("link" === ot && Kt) {
              const jt = Array.from(bt.styleSheets).find((jt => jt.href === tt.href));
              let dt = null;
              jt && (dt = Yt(jt)), dt && (delete rt.rel, delete rt.href, rt._cssText = dt)
            }
            if ("style" === ot && tt.sheet) {
              let jt = Yt(tt.sheet);
              jt && (tt.childNodes.length > 1 && (jt = gt(jt, tt)), rt._cssText = jt)
            }
            if (["input", "textarea", "select"].includes(ot)) {
              const jt = tt.value,
                bt = tt.checked;
              "radio" !== rt.type && "checkbox" !== rt.type && "submit" !== rt.type && "button" !== rt.type && jt ? rt.value = St({
                element: tt,
                type: ct(tt),
                tagName: ot,
                value: jt,
                maskInputOptions: Wt,
                maskInputFn: Dt
              }) : bt && (rt.checked = bt)
            }
            "option" === ot && (tt.selected && !Wt.select ? rt.selected = !0 : delete rt.selected);
            "dialog" === ot && tt.open && (rt.rr_open_mode = tt.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === ot && Vt)
              if ("2d" === tt.__context)(function(tt) {
                const jt = tt.getContext("2d");
                if (!jt) return !0;
                for (let bt = 0; bt < tt.width; bt += 50)
                  for (let dt = 0; dt < tt.height; dt += 50) {
                    const qt = jt.getImageData,
                      Kt = Ht in qt ? qt[Ht] : qt;
                    if (new Uint32Array(Kt.call(jt, bt, dt, Math.min(50, tt.width - bt), Math.min(50, tt.height - dt)).data.buffer).some((tt => 0 !== tt))) return !1
                  }
                return !0
              })(tt) || (rt.rr_dataURL = tt.toDataURL(Ct.type, Ct.quality));
              else if (!("__context" in tt)) {
              const jt = tt.toDataURL(Ct.type, Ct.quality),
                dt = bt.createElement("canvas");
              dt.width = tt.width, dt.height = tt.height;
              jt !== dt.toDataURL(Ct.type, Ct.quality) && (rt.rr_dataURL = jt)
            }
            if ("img" === ot && Jt) {
              yt || (yt = bt.createElement("canvas"), Lt = yt.getContext("2d"));
              const jt = tt,
                dt = jt.currentSrc || jt.getAttribute("src") || "<unknown-src>",
                qt = jt.crossOrigin,
                Kt = () => {
                  jt.removeEventListener("load", Kt);
                  try {
                    yt.width = jt.naturalWidth, yt.height = jt.naturalHeight, Lt.drawImage(jt, 0, 0), rt.rr_dataURL = yt.toDataURL(Ct.type, Ct.quality)
                  } catch (tt) {
                    if ("anonymous" !== jt.crossOrigin) return jt.crossOrigin = "anonymous", void(jt.complete && 0 !== jt.naturalWidth ? Kt() : jt.addEventListener("load", Kt));
                    console.warn(`Cannot inline img src=${dt}! Error: ${tt}`)
                  }
                  "anonymous" === jt.crossOrigin && (qt ? rt.crossOrigin = qt : jt.removeAttribute("crossorigin"))
                };
              jt.complete && 0 !== jt.naturalWidth ? Kt() : jt.addEventListener("load", Kt)
            }
            if (["audio", "video"].includes(ot)) {
              const jt = rt;
              jt.rr_mediaState = tt.paused ? "paused" : "played", jt.rr_mediaCurrentTime = tt.currentTime, jt.rr_mediaPlaybackRate = tt.playbackRate, jt.rr_mediaMuted = tt.muted, jt.rr_mediaLoop = tt.loop, jt.rr_mediaVolume = tt.volume
            }
            It || (tt.scrollLeft && (rt.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (rt.rr_scrollTop = tt.scrollTop));
            if (nt) {
              const {
                width: jt,
                height: bt
              } = tt.getBoundingClientRect();
              rt = {
                class: rt.class,
                rr_width: `${jt}px`,
                rr_height: `${bt}px`
              }
            }
            "iframe" !== ot || pt(rt.src) || (tt.contentDocument || (rt.rr_src = rt.src), delete rt.src);
            let Rt;
            try {
              customElements.get(ot) && (Rt = !0)
            } catch (zt) {}
            return {
              type: Qt.Element,
              tagName: ot,
              attributes: rt,
              childNodes: [],
              isSVG: tj(tt) || void 0,
              needBlock: nt,
              rootId: Tt,
              isCustom: Rt
            }
          }(tt, {
            doc: bt,
            blockClass: qt,
            blockSelector: Kt,
            inlineStylesheet: Dt,
            maskInputOptions: Ct,
            maskInputFn: Vt,
            dataURLOptions: pt,
            inlineImages: It,
            recordCanvas: Tt,
            keepIframeSrcFn: nt,
            newlyAddedElement: ot,
            rootId: it
          });
        case tt.TEXT_NODE:
          return function(tt, jt) {
            const {
              needsMask: bt,
              maskTextFn: dt,
              rootId: qt,
              cssCaptured: Kt
            } = jt, Wt = Rt.parentNode(tt), Dt = Wt && Wt.tagName;
            let Ct = "";
            const Jt = "STYLE" === Dt || void 0,
              Vt = "SCRIPT" === Dt || void 0;
            Vt ? Ct = "SCRIPT_PLACEHOLDER" : Kt || (Ct = Rt.textContent(tt), Jt && Ct && (Ct = xt(Ct, jj(jt.doc))));
            !Jt && !Vt && Ct && bt && (Ct = dt ? dt(Ct, Rt.parentElement(tt)) : Ct.replace(/[\S]/g, "*"));
            return {
              type: Qt.Text,
              textContent: Ct || "",
              rootId: qt
            }
          }(tt, {
            doc: bt,
            needsMask: Wt,
            maskTextFn: Jt,
            rootId: it,
            cssCaptured: rt
          });
        case tt.CDATA_SECTION_NODE:
          return {
            type: Qt.CDATA, textContent: "", rootId: it
          };
        case tt.COMMENT_NODE:
          return {
            type: Qt.Comment, textContent: Rt.textContent(tt) || "", rootId: it
          };
        default:
          return !1
      }
    }

    function Dj(tt) {
      return void 0 === tt || null === tt ? "" : tt.toLowerCase()
    }

    function aj(tt) {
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

    function Qj(tt, jt) {
      const {
        doc: bt,
        mirror: dt,
        blockClass: qt,
        blockSelector: Kt,
        maskTextClass: Wt,
        maskTextSelector: Dt,
        skipChild: Ct = !1,
        inlineStylesheet: Jt = !0,
        maskInputOptions: Vt = {},
        maskTextFn: pt,
        maskInputFn: It,
        slimDOMOptions: Tt,
        dataURLOptions: nt = {},
        inlineImages: ot = !1,
        recordCanvas: rt = !1,
        onSerialize: it,
        onIframeLoad: Yt,
        iframeLoadTimeout: Nt = 5e3,
        onStylesheetLoad: vt,
        stylesheetLoadTimeout: Ot = 5e3,
        keepIframeSrcFn: St = () => !1,
        newlyAddedElement: Mt = !1,
        cssCaptured: Ht = !1
      } = jt;
      let {
        needsMask: ct
      } = jt, {
        preserveWhiteSpace: mt = !0
      } = jt;
      if (!ct) {
        ct = Kj(tt, Wt, Dt, void 0 === ct)
      }
      const et = Wj(tt, {
        doc: bt,
        mirror: dt,
        blockClass: qt,
        blockSelector: Kt,
        needsMask: ct,
        inlineStylesheet: Jt,
        maskInputOptions: Vt,
        maskTextFn: pt,
        maskInputFn: It,
        dataURLOptions: nt,
        inlineImages: ot,
        recordCanvas: rt,
        keepIframeSrcFn: St,
        newlyAddedElement: Mt,
        cssCaptured: Ht
      });
      if (!et) return console.warn(tt, "not serialized"), null;
      let Ut;
      Ut = dt.hasNode(tt) ? dt.getId(tt) : function(tt, jt) {
        if (jt.comment && tt.type === Qt.Comment) return !0;
        if (tt.type === Qt.Element) {
          if (jt.script && ("script" === tt.tagName || "link" === tt.tagName && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === tt.tagName && "prefetch" === tt.attributes.rel && "string" === typeof tt.attributes.href && "js" === st(tt.attributes.href))) return !0;
          if (jt.headFavicon && ("link" === tt.tagName && "shortcut icon" === tt.attributes.rel || "meta" === tt.tagName && (Dj(tt.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Dj(tt.attributes.name) || "icon" === Dj(tt.attributes.rel) || "apple-touch-icon" === Dj(tt.attributes.rel) || "shortcut icon" === Dj(tt.attributes.rel)))) return !0;
          if ("meta" === tt.tagName) {
            if (jt.headMetaDescKeywords && Dj(tt.attributes.name).match(/^description|keywords$/)) return !0;
            if (jt.headMetaSocial && (Dj(tt.attributes.property).match(/^(og|twitter|fb):/) || Dj(tt.attributes.name).match(/^(og|twitter):/) || "pinterest" === Dj(tt.attributes.name))) return !0;
            if (jt.headMetaRobots && ("robots" === Dj(tt.attributes.name) || "googlebot" === Dj(tt.attributes.name) || "bingbot" === Dj(tt.attributes.name))) return !0;
            if (jt.headMetaHttpEquiv && void 0 !== tt.attributes["http-equiv"]) return !0;
            if (jt.headMetaAuthorship && ("author" === Dj(tt.attributes.name) || "generator" === Dj(tt.attributes.name) || "framework" === Dj(tt.attributes.name) || "publisher" === Dj(tt.attributes.name) || "progid" === Dj(tt.attributes.name) || Dj(tt.attributes.property).match(/^article:/) || Dj(tt.attributes.property).match(/^product:/))) return !0;
            if (jt.headMetaVerification && ("google-site-verification" === Dj(tt.attributes.name) || "yandex-verification" === Dj(tt.attributes.name) || "csrf-token" === Dj(tt.attributes.name) || "p:domain_verify" === Dj(tt.attributes.name) || "verify-v1" === Dj(tt.attributes.name) || "verification" === Dj(tt.attributes.name) || "shopify-checkout-api-token" === Dj(tt.attributes.name))) return !0
          }
        }
        return !1
      }(et, Tt) || !mt && et.type === Qt.Text && !et.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ft();
      const Gt = Object.assign(et, {
        id: Ut
      });
      if (dt.add(tt, Gt), -2 === Ut) return null;
      it && it(tt);
      let xt = !Ct;
      if (Gt.type === Qt.Element) {
        xt = xt && !Gt.needBlock, delete Gt.needBlock;
        const jt = Rt.shadowRoot(tt);
        jt && Bt(jt) && (Gt.isShadowHost = !0)
      }
      if ((Gt.type === Qt.Document || Gt.type === Qt.Element) && xt) {
        Tt.headWhitespace && Gt.type === Qt.Element && "head" === Gt.tagName && (mt = !1);
        const jt = {
          doc: bt,
          mirror: dt,
          blockClass: qt,
          blockSelector: Kt,
          needsMask: ct,
          maskTextClass: Wt,
          maskTextSelector: Dt,
          skipChild: Ct,
          inlineStylesheet: Jt,
          maskInputOptions: Vt,
          maskTextFn: pt,
          maskInputFn: It,
          slimDOMOptions: Tt,
          dataURLOptions: nt,
          inlineImages: ot,
          recordCanvas: rt,
          preserveWhiteSpace: mt,
          onSerialize: it,
          onIframeLoad: Yt,
          iframeLoadTimeout: Nt,
          onStylesheetLoad: vt,
          stylesheetLoadTimeout: Ot,
          keepIframeSrcFn: St,
          cssCaptured: !1
        };
        if (Gt.type === Qt.Element && "textarea" === Gt.tagName && void 0 !== Gt.attributes.value);
        else {
          Gt.type === Qt.Element && void 0 !== Gt.attributes._cssText && "string" === typeof Gt.attributes._cssText && (jt.cssCaptured = !0);
          for (const bt of Array.from(Rt.childNodes(tt))) {
            const tt = Qj(bt, jt);
            tt && Gt.childNodes.push(tt)
          }
        }
        let lt = null;
        if (zt(tt) && (lt = Rt.shadowRoot(tt)))
          for (const tt of Array.from(Rt.childNodes(lt))) {
            const bt = Qj(tt, jt);
            bt && (Bt(lt) && (bt.isShadow = !0), Gt.childNodes.push(bt))
          }
      }
      const ht = Rt.parentNode(tt);
      return ht && lt(ht) && Bt(ht) && (Gt.isShadow = !0), Gt.type === Qt.Element && "iframe" === Gt.tagName && function(tt, jt, bt) {
        const dt = tt.contentWindow;
        if (!dt) return;
        let qt, Kt = !1;
        try {
          qt = dt.document.readyState
        } catch (Dt) {
          return
        }
        if ("complete" !== qt) {
          const dt = setTimeout((() => {
            Kt || (jt(), Kt = !0)
          }), bt);
          return void tt.addEventListener("load", (() => {
            clearTimeout(dt), Kt = !0, jt()
          }))
        }
        const Wt = "about:blank";
        if (dt.location.href !== Wt || tt.src === Wt || "" === tt.src) return setTimeout(jt, 0), tt.addEventListener("load", jt);
        tt.addEventListener("load", jt)
      }(tt, (() => {
        const jt = tt.contentDocument;
        if (jt && Yt) {
          const bt = Qj(jt, {
            doc: jt,
            mirror: dt,
            blockClass: qt,
            blockSelector: Kt,
            needsMask: ct,
            maskTextClass: Wt,
            maskTextSelector: Dt,
            skipChild: !1,
            inlineStylesheet: Jt,
            maskInputOptions: Vt,
            maskTextFn: pt,
            maskInputFn: It,
            slimDOMOptions: Tt,
            dataURLOptions: nt,
            inlineImages: ot,
            recordCanvas: rt,
            preserveWhiteSpace: mt,
            onSerialize: it,
            onIframeLoad: Yt,
            iframeLoadTimeout: Nt,
            onStylesheetLoad: vt,
            stylesheetLoadTimeout: Ot,
            keepIframeSrcFn: St
          });
          bt && Yt(tt, bt)
        }
      }), Nt), Gt.type === Qt.Element && "link" === Gt.tagName && "string" === typeof Gt.attributes.rel && ("stylesheet" === Gt.attributes.rel || "preload" === Gt.attributes.rel && "string" === typeof Gt.attributes.href && "css" === st(Gt.attributes.href)) && function(tt, jt, bt) {
        let dt, qt = !1;
        try {
          dt = tt.sheet
        } catch (Wt) {
          return
        }
        if (dt) return;
        const Kt = setTimeout((() => {
          qt || (jt(), qt = !0)
        }), bt);
        tt.addEventListener("load", (() => {
          clearTimeout(Kt), qt = !0, jt()
        }))
      }(tt, (() => {
        if (vt) {
          const jt = Qj(tt, {
            doc: bt,
            mirror: dt,
            blockClass: qt,
            blockSelector: Kt,
            needsMask: ct,
            maskTextClass: Wt,
            maskTextSelector: Dt,
            skipChild: !1,
            inlineStylesheet: Jt,
            maskInputOptions: Vt,
            maskTextFn: pt,
            maskInputFn: It,
            slimDOMOptions: Tt,
            dataURLOptions: nt,
            inlineImages: ot,
            recordCanvas: rt,
            preserveWhiteSpace: mt,
            onSerialize: it,
            onIframeLoad: Yt,
            iframeLoadTimeout: Nt,
            onStylesheetLoad: vt,
            stylesheetLoadTimeout: Ot,
            keepIframeSrcFn: St
          });
          jt && vt(tt, jt)
        }
      }), Ot), Gt
    }
    const Cj = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Jj = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(tt) {
            tt.params.match(Cj) && (tt.params = tt.params.replace(Cj, "$1-$2"))
          }
        })
      },
      Vj = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const tt = [];
          return {
            Rule: function(jt) {
              -1 === tt.indexOf(jt) && (tt.push(jt), jt.selectors.forEach((function(tt) {
                tt.includes(":hover") && (jt.selector += ",\n" + tt.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function pj(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }

    function Ij(tt) {
      if (tt.__esModule) return tt;
      var jt = tt.default;
      if ("function" == typeof jt) {
        var bt = function tt() {
          return this instanceof tt ? Reflect.construct(jt, arguments, this.constructor) : jt.apply(this, arguments)
        };
        bt.prototype = jt.prototype
      } else bt = {};
      return Object.defineProperty(bt, "__esModule", {
        value: !0
      }), Object.keys(tt).forEach((function(jt) {
        var dt = Object.getOwnPropertyDescriptor(tt, jt);
        Object.defineProperty(bt, jt, dt.get ? dt : {
          enumerable: !0,
          get: function() {
            return tt[jt]
          }
        })
      })), bt
    }
    var Tj, nj = {
      exports: {}
    };

    function oj() {
      if (Tj) return nj.exports;
      Tj = 1;
      var tt = String,
        jt = function() {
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
      return nj.exports = jt(), nj.exports.createColors = jt, nj.exports
    }
    const rj = Ij(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ij, Rj;

    function zj() {
      if (Rj) return ij;
      Rj = 1;
      let tt = oj(),
        jt = rj;
      class bt extends Error {
        constructor(tt, jt, dt, qt, Kt, Wt) {
          super(tt), this.name = "CssSyntaxError", this.reason = tt, Kt && (this.file = Kt), qt && (this.source = qt), Wt && (this.plugin = Wt), "undefined" !== typeof jt && "undefined" !== typeof dt && ("number" === typeof jt ? (this.line = jt, this.column = dt) : (this.line = jt.line, this.column = jt.column, this.endLine = dt.line, this.endColumn = dt.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, bt)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(bt) {
          if (!this.source) return "";
          let dt = this.source;
          null == bt && (bt = tt.isColorSupported), jt && bt && (dt = jt(dt));
          let qt, Kt, Wt = dt.split(/\r?\n/),
            Dt = Math.max(this.line - 3, 0),
            Qt = Math.min(this.line + 2, Wt.length),
            Ct = String(Qt).length;
          if (bt) {
            let {
              bold: jt,
              gray: bt,
              red: dt
            } = tt.createColors(!0);
            qt = tt => jt(dt(tt)), Kt = tt => bt(tt)
          } else qt = Kt = tt => tt;
          return Wt.slice(Dt, Qt).map(((tt, jt) => {
            let bt = Dt + 1 + jt,
              dt = " " + (" " + bt).slice(-Ct) + " | ";
            if (bt === this.line) {
              let jt = Kt(dt.replace(/\d/g, " ")) + tt.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return qt(">") + Kt(dt) + tt + "\n " + jt + qt("^")
            }
            return " " + Kt(dt) + tt
          })).join("\n")
        }
        toString() {
          let tt = this.showSourceCode();
          return tt && (tt = "\n\n" + tt + "\n"), this.name + ": " + this.message + tt
        }
      }
      return ij = bt, bt.default = bt, ij
    }
    var lj, Bj, Yj, Nj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, Pj, uj, gj, Xj, Ej, Fj, yj, Lj, kj, fj, wj, Aj, tb, jb, bb, db, qb, Kb, Wb, Db, ab, Qb, Cb, Jb, Vb, pb, Ib, Tb, nb, ob, rb, ib, Rb, zb, lb, Bb = {};

    function Yb() {
      return lj || (lj = 1, Bb.isClean = Symbol("isClean"), Bb.my = Symbol("my")), Bb
    }

    function Nb() {
      if (Yj) return Bj;
      Yj = 1;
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
      class jt {
        constructor(tt) {
          this.builder = tt
        }
        atrule(tt, jt) {
          let bt = "@" + tt.name,
            dt = tt.params ? this.rawValue(tt, "params") : "";
          if ("undefined" !== typeof tt.raws.afterName ? bt += tt.raws.afterName : dt && (bt += " "), tt.nodes) this.block(tt, bt + dt);
          else {
            let qt = (tt.raws.between || "") + (jt ? ";" : "");
            this.builder(bt + dt + qt, tt)
          }
        }
        beforeAfter(tt, jt) {
          let bt;
          bt = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === jt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
          let dt = tt.parent,
            qt = 0;
          for (; dt && "root" !== dt.type;) qt += 1, dt = dt.parent;
          if (bt.includes("\n")) {
            let jt = this.raw(tt, null, "indent");
            if (jt.length)
              for (let tt = 0; tt < qt; tt++) bt += jt
          }
          return bt
        }
        block(tt, jt) {
          let bt, dt = this.raw(tt, "between", "beforeOpen");
          this.builder(jt + dt + "{", tt, "start"), tt.nodes && tt.nodes.length ? (this.body(tt), bt = this.raw(tt, "after")) : bt = this.raw(tt, "after", "emptyBody"), bt && this.builder(bt), this.builder("}", tt, "end")
        }
        body(tt) {
          let jt = tt.nodes.length - 1;
          for (; jt > 0 && "comment" === tt.nodes[jt].type;) jt -= 1;
          let bt = this.raw(tt, "semicolon");
          for (let dt = 0; dt < tt.nodes.length; dt++) {
            let qt = tt.nodes[dt],
              Kt = this.raw(qt, "before");
            Kt && this.builder(Kt), this.stringify(qt, jt !== dt || bt)
          }
        }
        comment(tt) {
          let jt = this.raw(tt, "left", "commentLeft"),
            bt = this.raw(tt, "right", "commentRight");
          this.builder("/*" + jt + tt.text + bt + "*/", tt)
        }
        decl(tt, jt) {
          let bt = this.raw(tt, "between", "colon"),
            dt = tt.prop + bt + this.rawValue(tt, "value");
          tt.important && (dt += tt.raws.important || " !important"), jt && (dt += ";"), this.builder(dt, tt)
        }
        document(tt) {
          this.body(tt)
        }
        raw(jt, bt, dt) {
          let qt;
          if (dt || (dt = bt), bt && (qt = jt.raws[bt], "undefined" !== typeof qt)) return qt;
          let Kt = jt.parent;
          if ("before" === dt) {
            if (!Kt || "root" === Kt.type && Kt.first === jt) return "";
            if (Kt && "document" === Kt.type) return ""
          }
          if (!Kt) return tt[dt];
          let Wt = jt.root();
          if (Wt.rawCache || (Wt.rawCache = {}), "undefined" !== typeof Wt.rawCache[dt]) return Wt.rawCache[dt];
          if ("before" === dt || "after" === dt) return this.beforeAfter(jt, dt);
          {
            let tt = "raw" + ((Dt = dt)[0].toUpperCase() + Dt.slice(1));
            this[tt] ? qt = this[tt](Wt, jt) : Wt.walk((tt => {
              if (qt = tt.raws[bt], "undefined" !== typeof qt) return !1
            }))
          }
          var Dt;
          return "undefined" === typeof qt && (qt = tt[dt]), Wt.rawCache[dt] = qt, qt
        }
        rawBeforeClose(tt) {
          let jt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return jt = tt.raws.after, jt.includes("\n") && (jt = jt.replace(/[^\n]+$/, "")), !1
          })), jt && (jt = jt.replace(/\S/g, "")), jt
        }
        rawBeforeComment(tt, jt) {
          let bt;
          return tt.walkComments((tt => {
            if ("undefined" !== typeof tt.raws.before) return bt = tt.raws.before, bt.includes("\n") && (bt = bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bt ? bt = this.raw(jt, null, "beforeDecl") : bt && (bt = bt.replace(/\S/g, "")), bt
        }
        rawBeforeDecl(tt, jt) {
          let bt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.before) return bt = tt.raws.before, bt.includes("\n") && (bt = bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bt ? bt = this.raw(jt, null, "beforeRule") : bt && (bt = bt.replace(/\S/g, "")), bt
        }
        rawBeforeOpen(tt) {
          let jt;
          return tt.walk((tt => {
            if ("decl" !== tt.type && (jt = tt.raws.between, "undefined" !== typeof jt)) return !1
          })), jt
        }
        rawBeforeRule(tt) {
          let jt;
          return tt.walk((bt => {
            if (bt.nodes && (bt.parent !== tt || tt.first !== bt) && "undefined" !== typeof bt.raws.before) return jt = bt.raws.before, jt.includes("\n") && (jt = jt.replace(/[^\n]+$/, "")), !1
          })), jt && (jt = jt.replace(/\S/g, "")), jt
        }
        rawColon(tt) {
          let jt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.between) return jt = tt.raws.between.replace(/[^\s:]/g, ""), !1
          })), jt
        }
        rawEmptyBody(tt) {
          let jt;
          return tt.walk((tt => {
            if (tt.nodes && 0 === tt.nodes.length && (jt = tt.raws.after, "undefined" !== typeof jt)) return !1
          })), jt
        }
        rawIndent(tt) {
          if (tt.raws.indent) return tt.raws.indent;
          let jt;
          return tt.walk((bt => {
            let dt = bt.parent;
            if (dt && dt !== tt && dt.parent && dt.parent === tt && "undefined" !== typeof bt.raws.before) {
              let tt = bt.raws.before.split("\n");
              return jt = tt[tt.length - 1], jt = jt.replace(/\S/g, ""), !1
            }
          })), jt
        }
        rawSemicolon(tt) {
          let jt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length && "decl" === tt.last.type && (jt = tt.raws.semicolon, "undefined" !== typeof jt)) return !1
          })), jt
        }
        rawValue(tt, jt) {
          let bt = tt[jt],
            dt = tt.raws[jt];
          return dt && dt.value === bt ? dt.raw : bt
        }
        root(tt) {
          this.body(tt), tt.raws.after && this.builder(tt.raws.after)
        }
        rule(tt) {
          this.block(tt, this.rawValue(tt, "selector")), tt.raws.ownSemicolon && this.builder(tt.raws.ownSemicolon, tt, "end")
        }
        stringify(tt, jt) {
          if (!this[tt.type]) throw new Error("Unknown AST node type " + tt.type + ". Maybe you need to change PostCSS stringifier.");
          this[tt.type](tt, jt)
        }
      }
      return Bj = jt, jt.default = jt, Bj
    }

    function vb() {
      if (vj) return Nj;
      vj = 1;
      let tt = Nb();

      function jt(jt, bt) {
        new tt(bt).stringify(jt)
      }
      return Nj = jt, jt.default = jt, Nj
    }

    function Ob() {
      if (Sj) return Oj;
      Sj = 1;
      let {
        isClean: tt,
        my: jt
      } = Yb(), bt = zj(), dt = Nb(), qt = vb();

      function Kt(tt, jt) {
        let bt = new tt.constructor;
        for (let dt in tt) {
          if (!Object.prototype.hasOwnProperty.call(tt, dt)) continue;
          if ("proxyCache" === dt) continue;
          let qt = tt[dt],
            Wt = typeof qt;
          "parent" === dt && "object" === Wt ? jt && (bt[dt] = jt) : "source" === dt ? bt[dt] = qt : Array.isArray(qt) ? bt[dt] = qt.map((tt => Kt(tt, bt))) : ("object" === Wt && null !== qt && (qt = Kt(qt)), bt[dt] = qt)
        }
        return bt
      }
      class Wt {
        constructor() {
          let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[tt] = !1, this[jt] = !0;
          for (let tt in bt)
            if ("nodes" === tt) {
              this.nodes = [];
              for (let jt of bt[tt]) "function" === typeof jt.clone ? this.append(jt.clone()) : this.append(jt)
            } else this[tt] = bt[tt]
        }
        addToError(tt) {
          if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
            let jt = this.source;
            tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${jt.input.from}:${jt.start.line}:${jt.start.column}$&`)
          }
          return tt
        }
        after(tt) {
          return this.parent.insertAfter(this, tt), this
        }
        assign() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let jt in tt) this[jt] = tt[jt];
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
            jt = Kt(this);
          for (let bt in tt) jt[bt] = tt[bt];
          return jt
        }
        cloneAfter() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jt = this.clone(tt);
          return this.parent.insertAfter(this, jt), jt
        }
        cloneBefore() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jt = this.clone(tt);
          return this.parent.insertBefore(this, jt), jt
        }
        error(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: bt,
              start: dt
            } = this.rangeBy(jt);
            return this.source.input.error(tt, {
              column: dt.column,
              line: dt.line
            }, {
              column: bt.column,
              line: bt.line
            }, jt)
          }
          return new bt(tt)
        }
        getProxyProcessor() {
          return {
            get: (tt, jt) => "proxyOf" === jt ? tt : "root" === jt ? () => tt.root().toProxy() : tt[jt],
            set: (tt, jt, bt) => (tt[jt] === bt || (tt[jt] = bt, "prop" !== jt && "value" !== jt && "name" !== jt && "params" !== jt && "important" !== jt && "text" !== jt || tt.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[tt]) {
            this[tt] = !1;
            let jt = this;
            for (; jt = jt.parent;) jt[tt] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt + 1]
        }
        positionBy(tt, jt) {
          let bt = this.source.start;
          if (tt.index) bt = this.positionInside(tt.index, jt);
          else if (tt.word) {
            let dt = (jt = this.toString()).indexOf(tt.word); - 1 !== dt && (bt = this.positionInside(dt, jt))
          }
          return bt
        }
        positionInside(tt, jt) {
          let bt = jt || this.toString(),
            dt = this.source.start.column,
            qt = this.source.start.line;
          for (let Kt = 0; Kt < tt; Kt++) "\n" === bt[Kt] ? (dt = 1, qt += 1) : dt += 1;
          return {
            column: dt,
            line: qt
          }
        }
        prev() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt - 1]
        }
        rangeBy(tt) {
          let jt = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            bt = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: jt.column + 1,
              line: jt.line
            };
          if (tt.word) {
            let dt = this.toString(),
              qt = dt.indexOf(tt.word); - 1 !== qt && (jt = this.positionInside(qt, dt), bt = this.positionInside(qt + tt.word.length, dt))
          } else tt.start ? jt = {
            column: tt.start.column,
            line: tt.start.line
          } : tt.index && (jt = this.positionInside(tt.index)), tt.end ? bt = {
            column: tt.end.column,
            line: tt.end.line
          } : "number" === typeof tt.endIndex ? bt = this.positionInside(tt.endIndex) : tt.index && (bt = this.positionInside(tt.index + 1));
          return (bt.line < jt.line || bt.line === jt.line && bt.column <= jt.column) && (bt = {
            column: jt.column + 1,
            line: jt.line
          }), {
            end: bt,
            start: jt
          }
        }
        raw(tt, jt) {
          return (new dt).raw(this, tt, jt)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let dt = this,
              qt = !1;
            for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
            for (let tt of jt) tt === this ? qt = !0 : qt ? (this.parent.insertAfter(dt, tt), dt = tt) : this.parent.insertBefore(dt, tt);
            qt || this.remove()
          }
          return this
        }
        root() {
          let tt = this;
          for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
          return tt
        }
        toJSON(tt, jt) {
          let bt = {},
            dt = null == jt;
          jt = jt || new Map;
          let qt = 0;
          for (let Kt in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Kt)) continue;
            if ("parent" === Kt || "proxyCache" === Kt) continue;
            let tt = this[Kt];
            if (Array.isArray(tt)) bt[Kt] = tt.map((tt => "object" === typeof tt && tt.toJSON ? tt.toJSON(null, jt) : tt));
            else if ("object" === typeof tt && tt.toJSON) bt[Kt] = tt.toJSON(null, jt);
            else if ("source" === Kt) {
              let dt = jt.get(tt.input);
              null == dt && (dt = qt, jt.set(tt.input, qt), qt++), bt[Kt] = {
                end: tt.end,
                inputId: dt,
                start: tt.start
              }
            } else bt[Kt] = tt
          }
          return dt && (bt.inputs = [...jt.keys()].map((tt => tt.toJSON()))), bt
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qt;
          tt.stringify && (tt = tt.stringify);
          let jt = "";
          return tt(this, (tt => {
            jt += tt
          })), jt
        }
        warn(tt, jt, bt) {
          let dt = {
            node: this
          };
          for (let qt in bt) dt[qt] = bt[qt];
          return tt.warn(jt, dt)
        }
        get proxyOf() {
          return this
        }
      }
      return Oj = Wt, Wt.default = Wt, Oj
    }

    function Sb() {
      if (Hj) return Mj;
      Hj = 1;
      let tt = Ob();
      class jt extends tt {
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
      return Mj = jt, jt.default = jt, Mj
    }

    function Mb() {
      if (sj) return cj;
      sj = 1;
      return cj = {
        nanoid: function() {
          let tt = "",
            jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; jt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return tt
        },
        customAlphabet: function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let bt = "",
              dt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jt;
            for (; dt--;) bt += tt[Math.random() * tt.length | 0];
            return bt
          }
        }
      }, cj
    }

    function Hb() {
      if (ej) return mj;
      ej = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: jt
      } = rj, {
        existsSync: bt,
        readFileSync: dt
      } = rj, {
        dirname: qt,
        join: Kt
      } = rj;
      class Wt {
        constructor(tt, jt) {
          if (!1 === jt.map) return;
          this.loadAnnotation(tt), this.inline = this.startWith(this.annotation, "data:");
          let bt = jt.map ? jt.map.prev : void 0,
            dt = this.loadMap(jt.from, bt);
          !this.mapFile && jt.from && (this.mapFile = jt.from), this.mapFile && (this.root = qt(this.mapFile)), dt && (this.text = dt)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new tt(this.text)), this.consumerCache
        }
        decodeInline(tt) {
          if (/^data:application\/json;charset=utf-?8,/.test(tt) || /^data:application\/json,/.test(tt)) return decodeURIComponent(tt.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(tt) || /^data:application\/json;base64,/.test(tt)) return jt = tt.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(jt, "base64").toString() : window.atob(jt);
          var jt;
          let bt = tt.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + bt)
        }
        getAnnotationURL(tt) {
          return tt.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(tt) {
          return "object" === typeof tt && ("string" === typeof tt.mappings || "string" === typeof tt._mappings || Array.isArray(tt.sections))
        }
        loadAnnotation(tt) {
          let jt = tt.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!jt) return;
          let bt = tt.lastIndexOf(jt.pop()),
            dt = tt.indexOf("*/", bt);
          bt > -1 && dt > -1 && (this.annotation = this.getAnnotationURL(tt.substring(bt, dt)))
        }
        loadFile(tt) {
          if (this.root = qt(tt), bt(tt)) return this.mapFile = tt, dt(tt, "utf-8").toString().trim()
        }
        loadMap(bt, dt) {
          if (!1 === dt) return !1;
          if (dt) {
            if ("string" === typeof dt) return dt;
            if ("function" !== typeof dt) {
              if (dt instanceof tt) return jt.fromSourceMap(dt).toString();
              if (dt instanceof jt) return dt.toString();
              if (this.isMap(dt)) return JSON.stringify(dt);
              throw new Error("Unsupported previous source map format: " + dt.toString())
            } {
              let tt = dt(bt);
              if (tt) {
                let jt = this.loadFile(tt);
                if (!jt) throw new Error("Unable to load previous source map: " + tt.toString());
                return jt
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let tt = this.annotation;
              return bt && (tt = Kt(qt(bt), tt)), this.loadFile(tt)
            }
          }
        }
        startWith(tt, jt) {
          return !!tt && tt.substr(0, jt.length) === jt
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return mj = Wt, Wt.default = Wt, mj
    }

    function cb() {
      if (Gj) return Uj;
      Gj = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: jt
      } = rj, {
        fileURLToPath: bt,
        pathToFileURL: dt
      } = rj, {
        isAbsolute: qt,
        resolve: Kt
      } = rj, {
        nanoid: Wt
      } = Mb(), Dt = rj, Qt = zj(), Ct = Hb(), Jt = Symbol("fromOffsetCache"), Vt = Boolean(tt && jt), pt = Boolean(Kt && qt);
      class It {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === tt || "undefined" === typeof tt || "object" === typeof tt && !tt.toString) throw new Error(`PostCSS received ${tt} instead of CSS string`);
          if (this.css = tt.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, jt.from && (!pt || /^\w+:\/\//.test(jt.from) || qt(jt.from) ? this.file = jt.from : this.file = Kt(jt.from)), pt && Vt) {
            let tt = new Ct(this.css, jt);
            if (tt.text) {
              this.map = tt;
              let jt = tt.consumer().file;
              !this.file && jt && (this.file = this.mapResolve(jt))
            }
          }
          this.file || (this.id = "<input css " + Wt(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(tt, jt, bt) {
          let qt, Kt, Wt, Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (jt && "object" === typeof jt) {
            let tt = jt,
              dt = bt;
            if ("number" === typeof tt.offset) {
              let dt = this.fromOffset(tt.offset);
              jt = dt.line, bt = dt.col
            } else jt = tt.line, bt = tt.column;
            if ("number" === typeof dt.offset) {
              let tt = this.fromOffset(dt.offset);
              Kt = tt.line, Wt = tt.col
            } else Kt = dt.line, Wt = dt.column
          } else if (!bt) {
            let tt = this.fromOffset(jt);
            jt = tt.line, bt = tt.col
          }
          let Ct = this.origin(jt, bt, Kt, Wt);
          return qt = Ct ? new Qt(tt, void 0 === Ct.endLine ? Ct.line : {
            column: Ct.column,
            line: Ct.line
          }, void 0 === Ct.endLine ? Ct.column : {
            column: Ct.endColumn,
            line: Ct.endLine
          }, Ct.source, Ct.file, Dt.plugin) : new Qt(tt, void 0 === Kt ? jt : {
            column: bt,
            line: jt
          }, void 0 === Kt ? bt : {
            column: Wt,
            line: Kt
          }, this.css, this.file, Dt.plugin), qt.input = {
            column: bt,
            endColumn: Wt,
            endLine: Kt,
            line: jt,
            source: this.css
          }, this.file && (dt && (qt.input.url = dt(this.file).toString()), qt.input.file = this.file), qt
        }
        fromOffset(tt) {
          let jt, bt;
          if (this[Jt]) bt = this[Jt];
          else {
            let tt = this.css.split("\n");
            bt = new Array(tt.length);
            let jt = 0;
            for (let dt = 0, qt = tt.length; dt < qt; dt++) bt[dt] = jt, jt += tt[dt].length + 1;
            this[Jt] = bt
          }
          jt = bt[bt.length - 1];
          let dt = 0;
          if (tt >= jt) dt = bt.length - 1;
          else {
            let jt, qt = bt.length - 2;
            for (; dt < qt;)
              if (jt = dt + (qt - dt >> 1), tt < bt[jt]) qt = jt - 1;
              else {
                if (!(tt >= bt[jt + 1])) {
                  dt = jt;
                  break
                }
                dt = jt + 1
              }
          }
          return {
            col: tt - bt[dt] + 1,
            line: dt + 1
          }
        }
        mapResolve(tt) {
          return /^\w+:\/\//.test(tt) ? tt : Kt(this.map.consumer().sourceRoot || this.map.root || ".", tt)
        }
        origin(tt, jt, Kt, Wt) {
          if (!this.map) return !1;
          let Dt, Qt, Ct = this.map.consumer(),
            Jt = Ct.originalPositionFor({
              column: jt,
              line: tt
            });
          if (!Jt.source) return !1;
          "number" === typeof Kt && (Dt = Ct.originalPositionFor({
            column: Wt,
            line: Kt
          })), Qt = qt(Jt.source) ? dt(Jt.source) : new URL(Jt.source, this.map.consumer().sourceRoot || dt(this.map.mapFile));
          let Vt = {
            column: Jt.column,
            endColumn: Dt && Dt.column,
            endLine: Dt && Dt.line,
            line: Jt.line,
            url: Qt.toString()
          };
          if ("file:" === Qt.protocol) {
            if (!bt) throw new Error("file: protocol is not available in this PostCSS build");
            Vt.file = bt(Qt)
          }
          let pt = Ct.sourceContentFor(Jt.source);
          return pt && (Vt.source = pt), Vt
        }
        toJSON() {
          let tt = {};
          for (let jt of ["hasBOM", "css", "file", "id"]) null != this[jt] && (tt[jt] = this[jt]);
          return this.map && (tt.map = {
            ...this.map
          }, tt.map.consumerCache && (tt.map.consumerCache = void 0)), tt
        }
        get from() {
          return this.file || this.id
        }
      }
      return Uj = It, It.default = It, Dt && Dt.registerInput && Dt.registerInput(It), Uj
    }

    function sb() {
      if (hj) return xj;
      hj = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: jt
      } = rj, {
        dirname: bt,
        relative: dt,
        resolve: qt,
        sep: Kt
      } = rj, {
        pathToFileURL: Wt
      } = rj, Dt = cb(), Qt = Boolean(tt && jt), Ct = Boolean(bt && qt && dt && Kt);
      return xj = class {
        constructor(tt, jt, bt, dt) {
          this.stringify = tt, this.mapOpts = bt.map || {}, this.root = jt, this.opts = bt, this.css = dt, this.originalCSS = dt, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let tt;
          tt = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let jt = "\n";
          this.css.includes("\r\n") && (jt = "\r\n"), this.css += jt + "/*# sourceMappingURL=" + tt + " */"
        }
        applyPrevMaps() {
          for (let jt of this.previous()) {
            let dt, qt = this.toUrl(this.path(jt.file)),
              Kt = jt.root || bt(jt.file);
            !1 === this.mapOpts.sourcesContent ? (dt = new tt(jt.text), dt.sourcesContent && (dt.sourcesContent = null)) : dt = jt.consumer(), this.map.applySourceMap(dt, qt, this.toUrl(this.path(Kt)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let tt;
              for (let jt = this.root.nodes.length - 1; jt >= 0; jt--) tt = this.root.nodes[jt], "comment" === tt.type && 0 === tt.text.indexOf("# sourceMappingURL=") && this.root.removeChild(jt)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Ct && Qt && this.isMap()) return this.generateMap();
          {
            let tt = "";
            return this.stringify(this.root, (jt => {
              tt += jt
            })), [tt]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let tt = this.previous()[0].consumer();
            tt.file = this.outputFile(), this.map = jt.fromSourceMap(tt, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new jt({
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
          this.css = "", this.map = new jt({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let tt, bt, dt = 1,
            qt = 1,
            Kt = "<no source>",
            Wt = {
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
          this.stringify(this.root, ((jt, Dt, Qt) => {
            if (this.css += jt, Dt && "end" !== Qt && (Wt.generated.line = dt, Wt.generated.column = qt - 1, Dt.source && Dt.source.start ? (Wt.source = this.sourcePath(Dt), Wt.original.line = Dt.source.start.line, Wt.original.column = Dt.source.start.column - 1, this.map.addMapping(Wt)) : (Wt.source = Kt, Wt.original.line = 1, Wt.original.column = 0, this.map.addMapping(Wt))), tt = jt.match(/\n/g), tt ? (dt += tt.length, bt = jt.lastIndexOf("\n"), qt = jt.length - bt) : qt += jt.length, Dt && "start" !== Qt) {
              let tt = Dt.parent || {
                raws: {}
              };
              ("decl" === Dt.type || "atrule" === Dt.type && !Dt.nodes) && Dt === tt.last && !tt.raws.semicolon || (Dt.source && Dt.source.end ? (Wt.source = this.sourcePath(Dt), Wt.original.line = Dt.source.end.line, Wt.original.column = Dt.source.end.column - 1, Wt.generated.line = dt, Wt.generated.column = qt - 2, this.map.addMapping(Wt)) : (Wt.source = Kt, Wt.original.line = 1, Wt.original.column = 0, Wt.generated.line = dt, Wt.generated.column = qt - 1, this.map.addMapping(Wt)))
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
          let jt = this.memoizedPaths.get(tt);
          if (jt) return jt;
          let Kt = this.opts.to ? bt(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Kt = bt(qt(Kt, this.mapOpts.annotation)));
          let Wt = dt(Kt, tt);
          return this.memoizedPaths.set(tt, Wt), Wt
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((tt => {
              if (tt.source && tt.source.input.map) {
                let jt = tt.source.input.map;
                this.previousMaps.includes(jt) || this.previousMaps.push(jt)
              }
            }));
            else {
              let tt = new Dt(this.originalCSS, this.opts);
              tt.map && this.previousMaps.push(tt.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let tt = {};
          if (this.root) this.root.walk((jt => {
            if (jt.source) {
              let bt = jt.source.input.from;
              if (bt && !tt[bt]) {
                tt[bt] = !0;
                let dt = this.usesFileUrls ? this.toFileUrl(bt) : this.toUrl(this.path(bt));
                this.map.setSourceContent(dt, jt.source.input.css)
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
          let jt = this.memoizedFileURLs.get(tt);
          if (jt) return jt;
          if (Wt) {
            let jt = Wt(tt).toString();
            return this.memoizedFileURLs.set(tt, jt), jt
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(tt) {
          let jt = this.memoizedURLs.get(tt);
          if (jt) return jt;
          "\\" === Kt && (tt = tt.replace(/\\/g, "/"));
          let bt = encodeURI(tt).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(tt, bt), bt
        }
      }
    }

    function mb() {
      if (Pj) return Zj;
      Pj = 1;
      let tt = Ob();
      class jt extends tt {
        constructor(tt) {
          super(tt), this.type = "comment"
        }
      }
      return Zj = jt, jt.default = jt, Zj
    }

    function eb() {
      if (gj) return uj;
      gj = 1;
      let tt, jt, bt, dt, {
          isClean: qt,
          my: Kt
        } = Yb(),
        Wt = Sb(),
        Dt = mb(),
        Qt = Ob();

      function Ct(tt) {
        return tt.map((tt => (tt.nodes && (tt.nodes = Ct(tt.nodes)), delete tt.source, tt)))
      }

      function Jt(tt) {
        if (tt[qt] = !1, tt.proxyOf.nodes)
          for (let jt of tt.proxyOf.nodes) Jt(jt)
      }
      class Vt extends Qt {
        append() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          for (let dt of jt) {
            let tt = this.normalize(dt, this.last);
            for (let jt of tt) this.proxyOf.nodes.push(jt)
          }
          return this.markDirty(), this
        }
        cleanRaws(tt) {
          if (super.cleanRaws(tt), this.nodes)
            for (let jt of this.nodes) jt.cleanRaws(tt)
        }
        each(tt) {
          if (!this.proxyOf.nodes) return;
          let jt, bt, dt = this.getIterator();
          for (; this.indexes[dt] < this.proxyOf.nodes.length && (jt = this.indexes[dt], bt = tt(this.proxyOf.nodes[jt], jt), !1 !== bt);) this.indexes[dt] += 1;
          return delete this.indexes[dt], bt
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
            get: (tt, jt) => "proxyOf" === jt ? tt : tt[jt] ? "each" === jt || "string" === typeof jt && jt.startsWith("walk") ? function() {
              for (var bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
              return tt[jt](...dt.map((tt => "function" === typeof tt ? (jt, bt) => tt(jt.toProxy(), bt) : tt)))
            } : "every" === jt || "some" === jt ? bt => tt[jt]((function(tt) {
              for (var jt = arguments.length, dt = new Array(jt > 1 ? jt - 1 : 0), qt = 1; qt < jt; qt++) dt[qt - 1] = arguments[qt];
              return bt(tt.toProxy(), ...dt)
            })) : "root" === jt ? () => tt.root().toProxy() : "nodes" === jt ? tt.nodes.map((tt => tt.toProxy())) : "first" === jt || "last" === jt ? tt[jt].toProxy() : tt[jt] : tt[jt],
            set: (tt, jt, bt) => (tt[jt] === bt || (tt[jt] = bt, "name" !== jt && "params" !== jt && "selector" !== jt || tt.markDirty()), !0)
          }
        }
        index(tt) {
          return "number" === typeof tt ? tt : (tt.proxyOf && (tt = tt.proxyOf), this.proxyOf.nodes.indexOf(tt))
        }
        insertAfter(tt, jt) {
          let bt, dt = this.index(tt),
            qt = this.normalize(jt, this.proxyOf.nodes[dt]).reverse();
          dt = this.index(tt);
          for (let Kt of qt) this.proxyOf.nodes.splice(dt + 1, 0, Kt);
          for (let Kt in this.indexes) bt = this.indexes[Kt], dt < bt && (this.indexes[Kt] = bt + qt.length);
          return this.markDirty(), this
        }
        insertBefore(tt, jt) {
          let bt, dt = this.index(tt),
            qt = 0 === dt && "prepend",
            Kt = this.normalize(jt, this.proxyOf.nodes[dt], qt).reverse();
          dt = this.index(tt);
          for (let Wt of Kt) this.proxyOf.nodes.splice(dt, 0, Wt);
          for (let Wt in this.indexes) bt = this.indexes[Wt], dt <= bt && (this.indexes[Wt] = bt + Kt.length);
          return this.markDirty(), this
        }
        normalize(dt, Qt) {
          if ("string" === typeof dt) dt = Ct(tt(dt).nodes);
          else if ("undefined" === typeof dt) dt = [];
          else if (Array.isArray(dt)) {
            dt = dt.slice(0);
            for (let tt of dt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if ("root" === dt.type && "document" !== this.type) {
            dt = dt.nodes.slice(0);
            for (let tt of dt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if (dt.type) dt = [dt];
          else if (dt.prop) {
            if ("undefined" === typeof dt.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof dt.value && (dt.value = String(dt.value)), dt = [new Wt(dt)]
          } else if (dt.selector) dt = [new jt(dt)];
          else if (dt.name) dt = [new bt(dt)];
          else {
            if (!dt.text) throw new Error("Unknown node type in node creation");
            dt = [new Dt(dt)]
          }
          return dt.map((tt => (tt[Kt] || Vt.rebuild(tt), (tt = tt.proxyOf).parent && tt.parent.removeChild(tt), tt[qt] && Jt(tt), "undefined" === typeof tt.raws.before && Qt && "undefined" !== typeof Qt.raws.before && (tt.raws.before = Qt.raws.before.replace(/\S/g, "")), tt.parent = this.proxyOf, tt)))
        }
        prepend() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          jt = jt.reverse();
          for (let dt of jt) {
            let tt = this.normalize(dt, this.first, "prepend").reverse();
            for (let jt of tt) this.proxyOf.nodes.unshift(jt);
            for (let jt in this.indexes) this.indexes[jt] = this.indexes[jt] + tt.length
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
          let jt;
          tt = this.index(tt), this.proxyOf.nodes[tt].parent = void 0, this.proxyOf.nodes.splice(tt, 1);
          for (let bt in this.indexes) jt = this.indexes[bt], jt >= tt && (this.indexes[bt] = jt - 1);
          return this.markDirty(), this
        }
        replaceValues(tt, jt, bt) {
          return bt || (bt = jt, jt = {}), this.walkDecls((dt => {
            jt.props && !jt.props.includes(dt.prop) || jt.fast && !dt.value.includes(jt.fast) || (dt.value = dt.value.replace(tt, bt))
          })), this.markDirty(), this
        }
        some(tt) {
          return this.nodes.some(tt)
        }
        walk(tt) {
          return this.each(((jt, bt) => {
            let dt;
            try {
              dt = tt(jt, bt)
            } catch (qt) {
              throw jt.addToError(qt)
            }
            return !1 !== dt && jt.walk && (dt = jt.walk(tt)), dt
          }))
        }
        walkAtRules(tt, jt) {
          return jt ? tt instanceof RegExp ? this.walk(((bt, dt) => {
            if ("atrule" === bt.type && tt.test(bt.name)) return jt(bt, dt)
          })) : this.walk(((bt, dt) => {
            if ("atrule" === bt.type && bt.name === tt) return jt(bt, dt)
          })) : (jt = tt, this.walk(((tt, bt) => {
            if ("atrule" === tt.type) return jt(tt, bt)
          })))
        }
        walkComments(tt) {
          return this.walk(((jt, bt) => {
            if ("comment" === jt.type) return tt(jt, bt)
          }))
        }
        walkDecls(tt, jt) {
          return jt ? tt instanceof RegExp ? this.walk(((bt, dt) => {
            if ("decl" === bt.type && tt.test(bt.prop)) return jt(bt, dt)
          })) : this.walk(((bt, dt) => {
            if ("decl" === bt.type && bt.prop === tt) return jt(bt, dt)
          })) : (jt = tt, this.walk(((tt, bt) => {
            if ("decl" === tt.type) return jt(tt, bt)
          })))
        }
        walkRules(tt, jt) {
          return jt ? tt instanceof RegExp ? this.walk(((bt, dt) => {
            if ("rule" === bt.type && tt.test(bt.selector)) return jt(bt, dt)
          })) : this.walk(((bt, dt) => {
            if ("rule" === bt.type && bt.selector === tt) return jt(bt, dt)
          })) : (jt = tt, this.walk(((tt, bt) => {
            if ("rule" === tt.type) return jt(tt, bt)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Vt.registerParse = jt => {
        tt = jt
      }, Vt.registerRule = tt => {
        jt = tt
      }, Vt.registerAtRule = tt => {
        bt = tt
      }, Vt.registerRoot = tt => {
        dt = tt
      }, uj = Vt, Vt.default = Vt, Vt.rebuild = tt => {
        "atrule" === tt.type ? Object.setPrototypeOf(tt, bt.prototype) : "rule" === tt.type ? Object.setPrototypeOf(tt, jt.prototype) : "decl" === tt.type ? Object.setPrototypeOf(tt, Wt.prototype) : "comment" === tt.type ? Object.setPrototypeOf(tt, Dt.prototype) : "root" === tt.type && Object.setPrototypeOf(tt, dt.prototype), tt[Kt] = !0, tt.nodes && tt.nodes.forEach((tt => {
          Vt.rebuild(tt)
        }))
      }, uj
    }

    function Ub() {
      if (Ej) return Xj;
      Ej = 1;
      let tt, jt, bt = eb();
      class dt extends bt {
        constructor(tt) {
          super({
            type: "document",
            ...tt
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new jt, this, bt).stringify()
        }
      }
      return dt.registerLazyResult = jt => {
        tt = jt
      }, dt.registerProcessor = tt => {
        jt = tt
      }, Xj = dt, dt.default = dt, Xj
    }

    function Gb() {
      if (yj) return Fj;
      yj = 1;
      let tt = {};
      return Fj = function(jt) {
        tt[jt] || (tt[jt] = !0, "undefined" !== typeof console && console.warn && console.warn(jt))
      }
    }

    function xb() {
      if (kj) return Lj;
      kj = 1;
      class tt {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = tt, jt.node && jt.node.source) {
            let tt = jt.node.rangeBy(jt);
            this.line = tt.start.line, this.column = tt.start.column, this.endLine = tt.end.line, this.endColumn = tt.end.column
          }
          for (let bt in jt) this[bt] = jt[bt]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Lj = tt, tt.default = tt, Lj
    }

    function hb() {
      if (wj) return fj;
      wj = 1;
      let tt = xb();
      class jt {
        constructor(tt, jt, bt) {
          this.processor = tt, this.messages = [], this.root = jt, this.opts = bt, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          bt.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (bt.plugin = this.lastPlugin.postcssPlugin);
          let dt = new tt(jt, bt);
          return this.messages.push(dt), dt
        }
        warnings() {
          return this.messages.filter((tt => "warning" === tt.type))
        }
        get content() {
          return this.css
        }
      }
      return fj = jt, jt.default = jt, fj
    }

    function Zb() {
      if (bb) return jb;
      bb = 1;
      let tt = eb();
      class jt extends tt {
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
      return jb = jt, jt.default = jt, tt.registerAtRule(jt), jb
    }

    function Pb() {
      if (qb) return db;
      qb = 1;
      let tt, jt, bt = eb();
      class dt extends bt {
        constructor(tt) {
          super(tt), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(tt, jt, bt) {
          let dt = super.normalize(tt);
          if (jt)
            if ("prepend" === bt) this.nodes.length > 1 ? jt.raws.before = this.nodes[1].raws.before : delete jt.raws.before;
            else if (this.first !== jt)
            for (let qt of dt) qt.raws.before = jt.raws.before;
          return dt
        }
        removeChild(tt, jt) {
          let bt = this.index(tt);
          return !jt && 0 === bt && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[bt].raws.before), super.removeChild(tt)
        }
        toResult() {
          let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new jt, this, bt).stringify()
        }
      }
      return dt.registerLazyResult = jt => {
        tt = jt
      }, dt.registerProcessor = tt => {
        jt = tt
      }, db = dt, dt.default = dt, bt.registerRoot(dt), db
    }

    function ub() {
      if (Wb) return Kb;
      Wb = 1;
      let tt = {
        comma: jt => tt.split(jt, [","], !0),
        space: jt => tt.split(jt, [" ", "\n", "\t"]),
        split(tt, jt, bt) {
          let dt = [],
            qt = "",
            Kt = !1,
            Wt = 0,
            Dt = !1,
            Qt = "",
            Ct = !1;
          for (let Jt of tt) Ct ? Ct = !1 : "\\" === Jt ? Ct = !0 : Dt ? Jt === Qt && (Dt = !1) : '"' === Jt || "'" === Jt ? (Dt = !0, Qt = Jt) : "(" === Jt ? Wt += 1 : ")" === Jt ? Wt > 0 && (Wt -= 1) : 0 === Wt && jt.includes(Jt) && (Kt = !0), Kt ? ("" !== qt && dt.push(qt.trim()), qt = "", Kt = !1) : qt += Jt;
          return (bt || "" !== qt) && dt.push(qt.trim()), dt
        }
      };
      return Kb = tt, tt.default = tt, Kb
    }

    function gb() {
      if (ab) return Db;
      ab = 1;
      let tt = eb(),
        jt = ub();
      class bt extends tt {
        constructor(tt) {
          super(tt), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return jt.comma(this.selector)
        }
        set selectors(tt) {
          let jt = this.selector ? this.selector.match(/,\s*/) : null,
            bt = jt ? jt[0] : "," + this.raw("between", "beforeOpen");
          this.selector = tt.join(bt)
        }
      }
      return Db = bt, bt.default = bt, tt.registerRule(bt), Db
    }

    function Xb() {
      if (Cb) return Qb;
      Cb = 1;
      let tt = Sb(),
        jt = function() {
          if (tb) return Aj;
          tb = 1;
          const tt = "'".charCodeAt(0),
            jt = '"'.charCodeAt(0),
            bt = "\\".charCodeAt(0),
            dt = "/".charCodeAt(0),
            qt = "\n".charCodeAt(0),
            Kt = " ".charCodeAt(0),
            Wt = "\f".charCodeAt(0),
            Dt = "\t".charCodeAt(0),
            Qt = "\r".charCodeAt(0),
            Ct = "[".charCodeAt(0),
            Jt = "]".charCodeAt(0),
            Vt = "(".charCodeAt(0),
            pt = ")".charCodeAt(0),
            It = "{".charCodeAt(0),
            Tt = "}".charCodeAt(0),
            nt = ";".charCodeAt(0),
            ot = "*".charCodeAt(0),
            rt = ":".charCodeAt(0),
            it = "@".charCodeAt(0),
            Rt = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            zt = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            lt = /.[\r\n"'(/\\]/,
            Bt = /[\da-f]/i;
          return Aj = function(Yt) {
            let Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Gt = Yt.css.valueOf(),
              xt = Ut.ignoreErrors,
              ht = Gt.length,
              Zt = 0,
              Pt = [],
              ut = [];

            function gt(tt) {
              throw Yt.error("Unclosed " + tt, Zt)
            }
            return {
              back: function(tt) {
                ut.push(tt)
              },
              endOfFile: function() {
                return 0 === ut.length && Zt >= ht
              },
              nextToken: function(Yt) {
                if (ut.length) return ut.pop();
                if (Zt >= ht) return;
                let Ut = !!Yt && Yt.ignoreUnclosed;
                switch (Nt = Gt.charCodeAt(Zt), Nt) {
                  case qt:
                  case Kt:
                  case Dt:
                  case Qt:
                  case Wt:
                    vt = Zt;
                    do {
                      vt += 1, Nt = Gt.charCodeAt(vt)
                    } while (Nt === Kt || Nt === qt || Nt === Dt || Nt === Qt || Nt === Wt);
                    et = ["space", Gt.slice(Zt, vt)], Zt = vt - 1;
                    break;
                  case Ct:
                  case Jt:
                  case It:
                  case Tt:
                  case rt:
                  case nt:
                  case pt: {
                    let tt = String.fromCharCode(Nt);
                    et = [tt, tt, Zt];
                    break
                  }
                  case Vt:
                    if (st = Pt.length ? Pt.pop()[1] : "", mt = Gt.charCodeAt(Zt + 1), "url" === st && mt !== tt && mt !== jt && mt !== Kt && mt !== qt && mt !== Dt && mt !== Wt && mt !== Qt) {
                      vt = Zt;
                      do {
                        if (Ht = !1, vt = Gt.indexOf(")", vt + 1), -1 === vt) {
                          if (xt || Ut) {
                            vt = Zt;
                            break
                          }
                          gt("bracket")
                        }
                        for (ct = vt; Gt.charCodeAt(ct - 1) === bt;) ct -= 1, Ht = !Ht
                      } while (Ht);
                      et = ["brackets", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt
                    } else vt = Gt.indexOf(")", Zt + 1), St = Gt.slice(Zt, vt + 1), -1 === vt || lt.test(St) ? et = ["(", "(", Zt] : (et = ["brackets", St, Zt, vt], Zt = vt);
                    break;
                  case tt:
                  case jt:
                    Ot = Nt === tt ? "'" : '"', vt = Zt;
                    do {
                      if (Ht = !1, vt = Gt.indexOf(Ot, vt + 1), -1 === vt) {
                        if (xt || Ut) {
                          vt = Zt + 1;
                          break
                        }
                        gt("string")
                      }
                      for (ct = vt; Gt.charCodeAt(ct - 1) === bt;) ct -= 1, Ht = !Ht
                    } while (Ht);
                    et = ["string", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt;
                    break;
                  case it:
                    Rt.lastIndex = Zt + 1, Rt.test(Gt), vt = 0 === Rt.lastIndex ? Gt.length - 1 : Rt.lastIndex - 2, et = ["at-word", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt;
                    break;
                  case bt:
                    for (vt = Zt, Mt = !0; Gt.charCodeAt(vt + 1) === bt;) vt += 1, Mt = !Mt;
                    if (Nt = Gt.charCodeAt(vt + 1), Mt && Nt !== dt && Nt !== Kt && Nt !== qt && Nt !== Dt && Nt !== Qt && Nt !== Wt && (vt += 1, Bt.test(Gt.charAt(vt)))) {
                      for (; Bt.test(Gt.charAt(vt + 1));) vt += 1;
                      Gt.charCodeAt(vt + 1) === Kt && (vt += 1)
                    }
                    et = ["word", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt;
                    break;
                  default:
                    Nt === dt && Gt.charCodeAt(Zt + 1) === ot ? (vt = Gt.indexOf("*/", Zt + 2) + 1, 0 === vt && (xt || Ut ? vt = Gt.length : gt("comment")), et = ["comment", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt) : (zt.lastIndex = Zt + 1, zt.test(Gt), vt = 0 === zt.lastIndex ? Gt.length - 1 : zt.lastIndex - 2, et = ["word", Gt.slice(Zt, vt + 1), Zt, vt], Pt.push(et), Zt = vt)
                }
                return Zt++, et
              },
              position: function() {
                return Zt
              }
            }
          }, Aj
        }(),
        bt = mb(),
        dt = Zb(),
        qt = Pb(),
        Kt = gb();
      const Wt = {
        empty: !0,
        space: !0
      };
      return Qb = class {
        constructor(tt) {
          this.input = tt, this.root = new qt, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: tt,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(tt) {
          let jt, bt, qt, Kt = new dt;
          Kt.name = tt[1].slice(1), "" === Kt.name && this.unnamedAtrule(Kt, tt), this.init(Kt, tt[2]);
          let Wt = !1,
            Dt = !1,
            Qt = [],
            Ct = [];
          for (; !this.tokenizer.endOfFile();) {
            if (jt = (tt = this.tokenizer.nextToken())[0], "(" === jt || "[" === jt ? Ct.push("(" === jt ? ")" : "]") : "{" === jt && Ct.length > 0 ? Ct.push("}") : jt === Ct[Ct.length - 1] && Ct.pop(), 0 === Ct.length) {
              if (";" === jt) {
                Kt.source.end = this.zB(tt[2]), Kt.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === jt) {
                Dt = !0;
                break
              }
              if ("}" === jt) {
                if (Qt.length > 0) {
                  for (qt = Qt.length - 1, bt = Qt[qt]; bt && "space" === bt[0];) bt = Qt[--qt];
                  bt && (Kt.source.end = this.zB(bt[3] || bt[2]), Kt.source.end.offset++)
                }
                this.end(tt);
                break
              }
              Qt.push(tt)
            } else Qt.push(tt);
            if (this.tokenizer.endOfFile()) {
              Wt = !0;
              break
            }
          }
          Kt.raws.between = this.spacesAndCommentsFromEnd(Qt), Qt.length ? (Kt.raws.afterName = this.spacesAndCommentsFromStart(Qt), this.raw(Kt, "params", Qt), Wt && (tt = Qt[Qt.length - 1], Kt.source.end = this.zB(tt[3] || tt[2]), Kt.source.end.offset++, this.spaces = Kt.raws.between, Kt.raws.between = "")) : (Kt.raws.afterName = "", Kt.params = ""), Dt && (Kt.nodes = [], this.current = Kt)
        }
        checkMissedSemicolon(tt) {
          let jt = this.colon(tt);
          if (!1 === jt) return;
          let bt, dt = 0;
          for (let qt = jt - 1; qt >= 0 && (bt = tt[qt], "space" === bt[0] || (dt += 1, 2 !== dt)); qt--);
          throw this.input.error("Missed semicolon", "word" === bt[0] ? bt[3] + 1 : bt[2])
        }
        colon(tt) {
          let jt, bt, dt, qt = 0;
          for (let [Kt, Wt] of tt.entries()) {
            if (jt = Wt, bt = jt[0], "(" === bt && (qt += 1), ")" === bt && (qt -= 1), 0 === qt && ":" === bt) {
              if (dt) {
                if ("word" === dt[0] && "progid" === dt[1]) continue;
                return Kt
              }
              this.doubleColon(jt)
            }
            dt = jt
          }
          return !1
        }
        comment(tt) {
          let jt = new bt;
          this.init(jt, tt[2]), jt.source.end = this.zB(tt[3] || tt[2]), jt.source.end.offset++;
          let dt = tt[1].slice(2, -2);
          if (/^\s*$/.test(dt)) jt.text = "", jt.raws.left = dt, jt.raws.right = "";
          else {
            let tt = dt.match(/^(\s*)([^]*\S)(\s*)$/);
            jt.text = tt[2], jt.raws.left = tt[1], jt.raws.right = tt[3]
          }
        }
        createTokenizer() {
          this.tokenizer = jt(this.input)
        }
        decl(jt, bt) {
          let dt = new tt;
          this.init(dt, jt[0][2]);
          let qt, Kt = jt[jt.length - 1];
          for (";" === Kt[0] && (this.semicolon = !0, jt.pop()), dt.source.end = this.zB(Kt[3] || Kt[2] || function(tt) {
              for (let jt = tt.length - 1; jt >= 0; jt--) {
                let bt = tt[jt],
                  dt = bt[3] || bt[2];
                if (dt) return dt
              }
            }(jt)), dt.source.end.offset++;
            "word" !== jt[0][0];) 1 === jt.length && this.unknownWord(jt), dt.raws.before += jt.shift()[1];
          for (dt.source.start = this.zB(jt[0][2]), dt.prop = ""; jt.length;) {
            let tt = jt[0][0];
            if (":" === tt || "space" === tt || "comment" === tt) break;
            dt.prop += jt.shift()[1]
          }
          for (dt.raws.between = ""; jt.length;) {
            if (qt = jt.shift(), ":" === qt[0]) {
              dt.raws.between += qt[1];
              break
            }
            "word" === qt[0] && /\w/.test(qt[1]) && this.unknownWord([qt]), dt.raws.between += qt[1]
          }
          "_" !== dt.prop[0] && "*" !== dt.prop[0] || (dt.raws.before += dt.prop[0], dt.prop = dt.prop.slice(1));
          let Wt, Dt = [];
          for (; jt.length && (Wt = jt[0][0], "space" === Wt || "comment" === Wt);) Dt.push(jt.shift());
          this.precheckMissedSemicolon(jt);
          for (let tt = jt.length - 1; tt >= 0; tt--) {
            if (qt = jt[tt], "!important" === qt[1].toLowerCase()) {
              dt.important = !0;
              let bt = this.stringFrom(jt, tt);
              bt = this.spacesFromEnd(jt) + bt, " !important" !== bt && (dt.raws.important = bt);
              break
            }
            if ("important" === qt[1].toLowerCase()) {
              let bt = jt.slice(0),
                qt = "";
              for (let jt = tt; jt > 0; jt--) {
                let tt = bt[jt][0];
                if (0 === qt.trim().indexOf("!") && "space" !== tt) break;
                qt = bt.pop()[1] + qt
              }
              0 === qt.trim().indexOf("!") && (dt.important = !0, dt.raws.important = qt, jt = bt)
            }
            if ("space" !== qt[0] && "comment" !== qt[0]) break
          }
          jt.some((tt => "space" !== tt[0] && "comment" !== tt[0])) && (dt.raws.between += Dt.map((tt => tt[1])).join(""), Dt = []), this.raw(dt, "value", Dt.concat(jt), bt), dt.value.includes(":") && !bt && this.checkMissedSemicolon(jt)
        }
        doubleColon(tt) {
          throw this.input.error("Double colon", {
            offset: tt[2]
          }, {
            offset: tt[2] + tt[1].length
          })
        }
        emptyRule(tt) {
          let jt = new Kt;
          this.init(jt, tt[2]), jt.selector = "", jt.raws.between = "", this.current = jt
        }
        end(tt) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zB(tt[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(tt)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zB(this.tokenizer.position())
        }
        freeSemicolon(tt) {
          if (this.spaces += tt[1], this.current.nodes) {
            let tt = this.current.nodes[this.current.nodes.length - 1];
            tt && "rule" === tt.type && !tt.raws.ownSemicolon && (tt.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zB(tt) {
          let jt = this.input.fromOffset(tt);
          return {
            column: jt.col,
            line: jt.line,
            offset: tt
          }
        }
        init(tt, jt) {
          this.current.push(tt), tt.source = {
            input: this.input,
            start: this.zB(jt)
          }, tt.raws.before = this.spaces, this.spaces = "", "comment" !== tt.type && (this.semicolon = !1)
        }
        other(tt) {
          let jt = !1,
            bt = null,
            dt = !1,
            qt = null,
            Kt = [],
            Wt = tt[1].startsWith("--"),
            Dt = [],
            Qt = tt;
          for (; Qt;) {
            if (bt = Qt[0], Dt.push(Qt), "(" === bt || "[" === bt) qt || (qt = Qt), Kt.push("(" === bt ? ")" : "]");
            else if (Wt && dt && "{" === bt) qt || (qt = Qt), Kt.push("}");
            else if (0 === Kt.length) {
              if (";" === bt) {
                if (dt) return void this.decl(Dt, Wt);
                break
              }
              if ("{" === bt) return void this.rule(Dt);
              if ("}" === bt) {
                this.tokenizer.back(Dt.pop()), jt = !0;
                break
              }
              ":" === bt && (dt = !0)
            } else bt === Kt[Kt.length - 1] && (Kt.pop(), 0 === Kt.length && (qt = null));
            Qt = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (jt = !0), Kt.length > 0 && this.unclosedBracket(qt), jt && dt) {
            if (!Wt)
              for (; Dt.length && (Qt = Dt[Dt.length - 1][0], "space" === Qt || "comment" === Qt);) this.tokenizer.back(Dt.pop());
            this.decl(Dt, Wt)
          } else this.unknownWord(Dt)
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
        raw(tt, jt, bt, dt) {
          let qt, Kt, Dt, Qt, Ct = bt.length,
            Jt = "",
            Vt = !0;
          for (let pt = 0; pt < Ct; pt += 1) qt = bt[pt], Kt = qt[0], "space" !== Kt || pt !== Ct - 1 || dt ? "comment" === Kt ? (Qt = bt[pt - 1] ? bt[pt - 1][0] : "empty", Dt = bt[pt + 1] ? bt[pt + 1][0] : "empty", Wt[Qt] || Wt[Dt] || "," === Jt.slice(-1) ? Vt = !1 : Jt += qt[1]) : Jt += qt[1] : Vt = !1;
          if (!Vt) {
            let dt = bt.reduce(((tt, jt) => tt + jt[1]), "");
            tt.raws[jt] = {
              raw: dt,
              value: Jt
            }
          }
          tt[jt] = Jt
        }
        rule(tt) {
          tt.pop();
          let jt = new Kt;
          this.init(jt, tt[0][2]), jt.raws.between = this.spacesAndCommentsFromEnd(tt), this.raw(jt, "selector", tt), this.current = jt
        }
        spacesAndCommentsFromEnd(tt) {
          let jt, bt = "";
          for (; tt.length && (jt = tt[tt.length - 1][0], "space" === jt || "comment" === jt);) bt = tt.pop()[1] + bt;
          return bt
        }
        spacesAndCommentsFromStart(tt) {
          let jt, bt = "";
          for (; tt.length && (jt = tt[0][0], "space" === jt || "comment" === jt);) bt += tt.shift()[1];
          return bt
        }
        spacesFromEnd(tt) {
          let jt, bt = "";
          for (; tt.length && (jt = tt[tt.length - 1][0], "space" === jt);) bt = tt.pop()[1] + bt;
          return bt
        }
        stringFrom(tt, jt) {
          let bt = "";
          for (let dt = jt; dt < tt.length; dt++) bt += tt[dt][1];
          return tt.splice(jt, tt.length - jt), bt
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
        unnamedAtrule(tt, jt) {
          throw this.input.error("At-rule without name", {
            offset: jt[2]
          }, {
            offset: jt[2] + jt[1].length
          })
        }
      }
    }

    function Eb() {
      if (Vb) return Jb;
      Vb = 1;
      let tt = eb(),
        jt = Xb(),
        bt = cb();

      function dt(tt, dt) {
        let qt = new bt(tt, dt),
          Kt = new jt(qt);
        try {
          Kt.parse()
        } catch (Wt) {
          throw Wt
        }
        return Kt.root
      }
      return Jb = dt, dt.default = dt, tt.registerParse(dt), Jb
    }

    function Fb() {
      if (Ib) return pb;
      Ib = 1;
      let {
        isClean: tt,
        my: jt
      } = Yb(), bt = sb(), dt = vb(), qt = eb(), Kt = Ub(), Wt = (Gb(), hb()), Dt = Eb(), Qt = Pb();
      const Ct = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Jt = {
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
        Vt = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function pt(tt) {
        return "object" === typeof tt && "function" === typeof tt.then
      }

      function It(tt) {
        let jt = !1,
          bt = Ct[tt.type];
        return "decl" === tt.type ? jt = tt.prop.toLowerCase() : "atrule" === tt.type && (jt = tt.name.toLowerCase()), jt && tt.append ? [bt, bt + "-" + jt, 0, bt + "Exit", bt + "Exit-" + jt] : jt ? [bt, bt + "-" + jt, bt + "Exit", bt + "Exit-" + jt] : tt.append ? [bt, 0, bt + "Exit"] : [bt, bt + "Exit"]
      }

      function Tt(tt) {
        let jt;
        return jt = "document" === tt.type ? ["Document", 0, "DocumentExit"] : "root" === tt.type ? ["Root", 0, "RootExit"] : It(tt), {
          eventIndex: 0,
          events: jt,
          iterator: 0,
          node: tt,
          visitorIndex: 0,
          visitors: []
        }
      }

      function nt(jt) {
        return jt[tt] = !1, jt.nodes && jt.nodes.forEach((tt => nt(tt))), jt
      }
      let ot = {};
      class rt {
        constructor(tt, bt, dt) {
          let Kt;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof bt || null === bt || "root" !== bt.type && "document" !== bt.type)
            if (bt instanceof rt || bt instanceof Wt) Kt = nt(bt.root), bt.map && ("undefined" === typeof dt.map && (dt.map = {}), dt.map.inline || (dt.map.inline = !1), dt.map.prev = bt.map);
            else {
              let tt = Dt;
              dt.syntax && (tt = dt.syntax.parse), dt.parser && (tt = dt.parser), tt.parse && (tt = tt.parse);
              try {
                Kt = tt(bt, dt)
              } catch (Qt) {
                this.processed = !0, this.error = Qt
              }
              Kt && !Kt[jt] && qt.rebuild(Kt)
            }
          else Kt = nt(bt);
          this.result = new Wt(tt, Kt, dt), this.helpers = {
            ...ot,
            postcss: ot,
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
        handleError(tt, jt) {
          let bt = this.result.lastPlugin;
          try {
            jt && jt.addToError(tt), this.error = tt, "CssSyntaxError" !== tt.name || tt.plugin ? bt.postcssVersion : (tt.plugin = bt.postcssPlugin, tt.setMessage())
          } catch (dt) {
            console && console.error && console.error(dt)
          }
          return tt
        }
        prepareVisitors() {
          this.listeners = {};
          let tt = (tt, jt, bt) => {
            this.listeners[jt] || (this.listeners[jt] = []), this.listeners[jt].push([tt, bt])
          };
          for (let jt of this.plugins)
            if ("object" === typeof jt)
              for (let bt in jt) {
                if (!Jt[bt] && /^[A-Z]/.test(bt)) throw new Error(`Unknown event ${bt} in ${jt.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Vt[bt])
                  if ("object" === typeof jt[bt])
                    for (let dt in jt[bt]) tt(jt, "*" === dt ? bt : bt + "-" + dt.toLowerCase(), jt[bt][dt]);
                  else "function" === typeof jt[bt] && tt(jt, bt, jt[bt])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let tt = 0; tt < this.plugins.length; tt++) {
            let bt = this.plugins[tt],
              dt = this.runOnRoot(bt);
            if (pt(dt)) try {
              await dt
            } catch (jt) {
              throw this.handleError(jt)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jt = this.result.root;
            for (; !jt[tt];) {
              jt[tt] = !0;
              let dt = [Tt(jt)];
              for (; dt.length > 0;) {
                let tt = this.visitTick(dt);
                if (pt(tt)) try {
                  await tt
                } catch (bt) {
                  let tt = dt[dt.length - 1].node;
                  throw this.handleError(bt, tt)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [tt, dt] of this.listeners.OnceExit) {
                this.result.lastPlugin = tt;
                try {
                  if ("document" === jt.type) {
                    let tt = jt.nodes.map((tt => dt(tt, this.helpers)));
                    await Promise.all(tt)
                  } else await dt(jt, this.helpers)
                } catch (bt) {
                  throw this.handleError(bt)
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
                let jt = this.result.root.nodes.map((jt => tt.Once(jt, this.helpers)));
                return pt(jt[0]) ? Promise.all(jt) : jt
              }
              return tt.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof tt) return tt(this.result.root, this.result)
          } catch (jt) {
            throw this.handleError(jt)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let tt = this.result.opts,
            jt = dt;
          tt.syntax && (jt = tt.syntax.stringify), tt.stringifier && (jt = tt.stringifier), jt.stringify && (jt = jt.stringify);
          let qt = new bt(jt, this.result.root, this.result.opts).generate();
          return this.result.css = qt[0], this.result.map = qt[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let tt of this.plugins) {
            if (pt(this.runOnRoot(tt))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jt = this.result.root;
            for (; !jt[tt];) jt[tt] = !0, this.walkSync(jt);
            if (this.listeners.OnceExit)
              if ("document" === jt.type)
                for (let tt of jt.nodes) this.visitSync(this.listeners.OnceExit, tt);
              else this.visitSync(this.listeners.OnceExit, jt)
          }
          return this.result
        }
        then(tt, jt) {
          return this.async().then(tt, jt)
        }
        toString() {
          return this.css
        }
        visitSync(tt, jt) {
          for (let [dt, qt] of tt) {
            let tt;
            this.result.lastPlugin = dt;
            try {
              tt = qt(jt, this.helpers)
            } catch (bt) {
              throw this.handleError(bt, jt.proxyOf)
            }
            if ("root" !== jt.type && "document" !== jt.type && !jt.parent) return !0;
            if (pt(tt)) throw this.getAsyncError()
          }
        }
        visitTick(jt) {
          let bt = jt[jt.length - 1],
            {
              node: dt,
              visitors: qt
            } = bt;
          if ("root" !== dt.type && "document" !== dt.type && !dt.parent) return void jt.pop();
          if (qt.length > 0 && bt.visitorIndex < qt.length) {
            let [tt, jt] = qt[bt.visitorIndex];
            bt.visitorIndex += 1, bt.visitorIndex === qt.length && (bt.visitors = [], bt.visitorIndex = 0), this.result.lastPlugin = tt;
            try {
              return jt(dt.toProxy(), this.helpers)
            } catch (Wt) {
              throw this.handleError(Wt, dt)
            }
          }
          if (0 !== bt.iterator) {
            let qt, Kt = bt.iterator;
            for (; qt = dt.nodes[dt.indexes[Kt]];)
              if (dt.indexes[Kt] += 1, !qt[tt]) return qt[tt] = !0, void jt.push(Tt(qt));
            bt.iterator = 0, delete dt.indexes[Kt]
          }
          let Kt = bt.events;
          for (; bt.eventIndex < Kt.length;) {
            let jt = Kt[bt.eventIndex];
            if (bt.eventIndex += 1, 0 === jt) return void(dt.nodes && dt.nodes.length && (dt[tt] = !0, bt.iterator = dt.getIterator()));
            if (this.listeners[jt]) return void(bt.visitors = this.listeners[jt])
          }
          jt.pop()
        }
        walkSync(jt) {
          jt[tt] = !0;
          let bt = It(jt);
          for (let dt of bt)
            if (0 === dt) jt.nodes && jt.each((jt => {
              jt[tt] || this.walkSync(jt)
            }));
            else {
              let tt = this.listeners[dt];
              if (tt && this.visitSync(tt, jt.toProxy())) return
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
      return rt.registerPostcss = tt => {
        ot = tt
      }, pb = rt, rt.default = rt, Qt.registerLazyResult(rt), Kt.registerLazyResult(rt), pb
    }

    function yb() {
      if (rb) return ob;
      rb = 1;
      let tt = function() {
          if (nb) return Tb;
          nb = 1;
          let tt = sb(),
            jt = vb(),
            bt = (Gb(), Eb());
          const dt = hb();
          class qt {
            constructor(bt, qt, Kt) {
              let Wt;
              qt = qt.toString(), this.stringified = !1, this._processor = bt, this._css = qt, this._opts = Kt, this._map = void 0;
              let Dt = jt;
              this.result = new dt(this._processor, Wt, this._opts), this.result.css = qt;
              let Qt = this;
              Object.defineProperty(this.result, "root", {
                get: () => Qt.root
              });
              let Ct = new tt(Dt, Wt, this._opts, qt);
              if (Ct.isMap()) {
                let [tt, jt] = Ct.generate();
                tt && (this.result.css = tt), jt && (this.result.map = jt)
              } else Ct.clearAnnotation(), this.result.css = Ct.css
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
            then(tt, jt) {
              return this.async().then(tt, jt)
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
              let tt, jt = bt;
              try {
                tt = jt(this._css, this._opts)
              } catch (dt) {
                this.error = dt
              }
              if (this.error) throw this.error;
              return this._root = tt, tt
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Tb = qt, qt.default = qt, Tb
        }(),
        jt = Fb(),
        bt = Ub(),
        dt = Pb();
      class qt {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(tt)
        }
        normalize(tt) {
          let jt = [];
          for (let bt of tt)
            if (!0 === bt.postcss ? bt = bt() : bt.postcss && (bt = bt.postcss), "object" === typeof bt && Array.isArray(bt.plugins)) jt = jt.concat(bt.plugins);
            else if ("object" === typeof bt && bt.postcssPlugin) jt.push(bt);
          else if ("function" === typeof bt) jt.push(bt);
          else {
            if ("object" !== typeof bt || !bt.parse && !bt.stringify) throw new Error(bt + " is not a PostCSS plugin")
          }
          return jt
        }
        process(bt) {
          let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || dt.parser || dt.stringifier || dt.syntax ? new jt(this, bt, dt) : new tt(this, bt, dt)
        }
        use(tt) {
          return this.plugins = this.plugins.concat(this.normalize([tt])), this
        }
      }
      return ob = qt, qt.default = qt, dt.registerProcessor(qt), bt.registerProcessor(qt), ob
    }
    const Lb = pj(function() {
      if (lb) return zb;
      lb = 1;
      let tt = zj(),
        jt = Sb(),
        bt = Fb(),
        dt = eb(),
        qt = yb(),
        Kt = vb(),
        Wt = function() {
          if (Rb) return ib;
          Rb = 1;
          let tt = Sb(),
            jt = Hb(),
            bt = mb(),
            dt = Zb(),
            qt = cb(),
            Kt = Pb(),
            Wt = gb();

          function Dt(Qt, Ct) {
            if (Array.isArray(Qt)) return Qt.map((tt => Dt(tt)));
            let {
              inputs: Jt,
              ...Vt
            } = Qt;
            if (Jt) {
              Ct = [];
              for (let tt of Jt) {
                let bt = {
                  ...tt,
                  __proto__: qt.prototype
                };
                bt.map && (bt.map = {
                  ...bt.map,
                  __proto__: jt.prototype
                }), Ct.push(bt)
              }
            }
            if (Vt.nodes && (Vt.nodes = Qt.nodes.map((tt => Dt(tt, Ct)))), Vt.source) {
              let {
                inputId: tt,
                ...jt
              } = Vt.source;
              Vt.source = jt, null != tt && (Vt.source.input = Ct[tt])
            }
            if ("root" === Vt.type) return new Kt(Vt);
            if ("decl" === Vt.type) return new tt(Vt);
            if ("rule" === Vt.type) return new Wt(Vt);
            if ("comment" === Vt.type) return new bt(Vt);
            if ("atrule" === Vt.type) return new dt(Vt);
            throw new Error("Unknown node type: " + Qt.type)
          }
          return ib = Dt, Dt.default = Dt, ib
        }(),
        Dt = Ub(),
        Qt = xb(),
        Ct = mb(),
        Jt = Zb(),
        Vt = hb(),
        pt = cb(),
        It = Eb(),
        Tt = ub(),
        nt = gb(),
        ot = Pb(),
        rt = Ob();

      function it() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return 1 === jt.length && Array.isArray(jt[0]) && (jt = jt[0]), new qt(jt)
      }
      return it.plugin = function(tt, jt) {
        let bt, dt = !1;

        function Kt() {
          console && console.warn && !dt && (dt = !0, console.warn(tt + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let bt = jt(...arguments);
          return bt.postcssPlugin = tt, bt.postcssVersion = (new qt).version, bt
        }
        return Object.defineProperty(Kt, "postcss", {
          get: () => (bt || (bt = Kt()), bt)
        }), Kt.process = function(tt, jt, bt) {
          return it([Kt(bt)]).process(tt, jt)
        }, Kt
      }, it.stringify = Kt, it.parse = It, it.fromJSON = Wt, it.list = Tt, it.comment = tt => new Ct(tt), it.atRule = tt => new Jt(tt), it.decl = tt => new jt(tt), it.rule = tt => new nt(tt), it.root = tt => new ot(tt), it.document = tt => new Dt(tt), it.CssSyntaxError = tt, it.Declaration = jt, it.pE = dt, it.Processor = qt, it.Document = Dt, it.Comment = Ct, it.Warning = Qt, it.AtRule = Jt, it.Result = Vt, it.Input = pt, it.Rule = nt, it.Root = ot, it.Node = rt, bt.registerPostcss(it), zb = it, it.default = it, zb
    }());
    Lb.stringify, Lb.fromJSON, Lb.plugin, Lb.parse, Lb.list, Lb.document, Lb.comment, Lb.atRule, Lb.rule, Lb.decl, Lb.root, Lb.CssSyntaxError, Lb.Declaration, Lb.pE, Lb.Processor, Lb.Document, Lb.Comment, Lb.Warning, Lb.AtRule, Lb.Result, Lb.Input, Lb.Rule, Lb.Root, Lb.Node;
    const kb = {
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

    function fb(tt, jt) {
      const bt = null == jt ? void 0 : jt.stylesWithHoverClass.get(tt);
      if (bt) return bt;
      let dt = tt;
      try {
        dt = Lb([Jj, Vj]).process(tt).css
      } catch (qt) {
        console.warn("Failed to adapt css for replay", qt)
      }
      return null == jt || jt.stylesWithHoverClass.set(tt, dt), dt
    }

    function wb() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Ab = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      td = new WeakSet;

    function jd(tt) {
      if (tt.UNSAFE_allowUnprotectedRebuild) return;
      const jt = tt.doc.defaultView;
      if (jt && (!td.has(tt.doc) || ! function(tt) {
          if (!tt || "IFRAME" !== tt.tagName) return !1;
          if (!("sandbox" in tt)) return !1;
          const jt = Array.from(tt.sandbox);
          return 1 === jt.length && "allow-same-origin" === jt[0]
        }(jt.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function bd(tt, jt, bt, dt) {
      const {
        doc: qt,
        hackCss: Kt,
        cache: Wt
      } = dt;
      tt.childNodes.length ? function(tt, jt, bt, dt) {
        const qt = [];
        for (const Jt of tt.childNodes) Jt.type === Qt.Text && qt.push(Jt);
        const Kt = jt.split("/* rr_split */");
        for (; Kt.length > 1 && Kt.length > qt.length;) Kt.splice(-2, 2, Kt.slice(-2).join(""));
        let Wt = "";
        bt && (Wt = fb(Kt.join(""), dt));
        let Dt = 0,
          Ct = -1;
        for (let Qt = 0; Qt < qt.length && Qt !== Kt.length; Qt++) {
          const tt = qt[Qt];
          let jt = Kt[Qt];
          const dt = Qt < Kt.length - 1 ? Kt[Qt + 1] : null;
          if (bt && dt) {
            let tt = Dt,
              bt = dt.length;
            bt = Math.min(bt, 30);
            let qt = !1;
            for (; bt > 2; bt--) {
              const jt = dt.substring(0, bt),
                Kt = Wt.substring(Dt).indexOf(jt);
              if (qt = -1 !== Kt, qt) {
                tt += Kt;
                break
              }
            }
            qt || (tt += jt.length), jt = Wt.substring(Dt, tt), Dt = tt
          } else bt && (jt = Wt.substring(Dt)); - 1 !== Ct && (jt = jt.substring(Ct)), dt && (-1 !== Ct || jt.endsWith("0p") && dt.startsWith("x")) && (Ct = dt.indexOf("}"), -1 !== Ct && (Ct += 1, jt += dt.substring(0, Ct))), tt.textContent = jt
        }
      }(tt, bt, Kt, Wt) : (Kt && (bt = fb(bt, Wt)), jt.appendChild(qt.createTextNode(bt)))
    }

    function dd(tt, jt) {
      var bt;
      const {
        doc: dt,
        hackCss: qt,
        cache: Kt
      } = jt;
      switch (tt.type) {
        case Qt.Document:
          return dt.implementation.createDocument(null, "", null);
        case Qt.DocumentType:
          return dt.implementation.createDocumentType(tt.name || "html", tt.publicId, tt.systemId);
        case Qt.Element: {
          const qt = function(tt) {
            let jt = kb[tt.tagName] ? kb[tt.tagName] : tt.tagName;
            return "link" === jt && tt.attributes._cssText && (jt = "style"), jt
          }(tt);
          let Kt;
          tt.isSVG ? Kt = dt.createElementNS("http://www.w3.org/2000/svg", qt) : (tt.isCustom && (null == (bt = dt.defaultView) ? void 0 : bt.customElements) && !dt.defaultView.customElements.get(tt.tagName) && dt.defaultView.customElements.define(tt.tagName, class extends dt.defaultView.HTMLElement {}), Kt = dt.createElement(qt));
          const Dt = {};
          for (const bt in tt.attributes) {
            if (!Object.prototype.hasOwnProperty.call(tt.attributes, bt)) continue;
            let Qt = tt.attributes[bt];
            if (("option" !== qt || "selected" !== bt || !1 !== Qt) && null !== Qt)
              if (!0 === Qt && (Qt = ""), bt.startsWith("rr_")) Dt[bt] = Qt;
              else {
                if ("string" !== typeof Qt);
                else {
                  if ("style" === qt && "_cssText" === bt) {
                    bd(tt, Kt, Qt, jt);
                    continue
                  }
                  if ("textarea" === qt && "value" === bt) {
                    Kt.appendChild(dt.createTextNode(Qt)), tt.childNodes = [];
                    continue
                  }
                }
                try {
                  if (tt.isSVG && "xlink:href" === bt) Kt.setAttributeNS("http://www.w3.org/1999/xlink", bt, Qt.toString());
                  else if ("onload" === bt || "onclick" === bt || "onmouse" === bt.substring(0, 7)) Kt.setAttribute("_" + bt, Qt.toString());
                  else {
                    if ("meta" === qt && "Content-Security-Policy" === tt.attributes["http-equiv"] && "content" === bt) {
                      Kt.setAttribute("csp-content", Qt.toString());
                      continue
                    }
                    "link" === qt && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === qt && "prefetch" === tt.attributes.rel && "string" === typeof tt.attributes.href && "js" === st(tt.attributes.href) || ("img" === qt && tt.attributes.srcset && tt.attributes.rr_dataURL ? Kt.setAttribute("rrweb-original-srcset", tt.attributes.srcset) : Kt.setAttribute(bt, Qt.toString()))
                  }
                } catch (Wt) {}
              }
          }
          for (const jt in Dt) {
            const bt = Dt[jt];
            if ("canvas" === qt && "rr_dataURL" === jt) {
              const tt = dt.createElement("img");
              tt.onload = () => {
                const jt = Kt.getContext("2d");
                jt && jt.drawImage(tt, 0, 0, tt.width, tt.height)
              }, tt.src = bt.toString(), Kt.RRNodeType && (Kt.rr_dataURL = bt.toString())
            } else if ("img" === qt && "rr_dataURL" === jt) {
              const jt = Kt;
              jt.currentSrc.startsWith("data:") || (jt.setAttribute("rrweb-original-src", tt.attributes.src), jt.src = bt.toString())
            }
            if ("rr_width" === jt) Kt.style.setProperty("width", bt.toString());
            else if ("rr_height" === jt) Kt.style.setProperty("height", bt.toString());
            else if ("rr_mediaCurrentTime" === jt && "number" === typeof bt) Kt.currentTime = bt;
            else if ("rr_mediaState" === jt) switch (bt) {
              case "played":
                Kt.play().catch((tt => console.warn("media playback error", tt)));
                break;
              case "paused":
                Kt.pause()
            } else "rr_mediaPlaybackRate" === jt && "number" === typeof bt ? Kt.playbackRate = bt : "rr_mediaMuted" === jt && "boolean" === typeof bt ? Kt.muted = bt : "rr_mediaLoop" === jt && "boolean" === typeof bt ? Kt.loop = bt : "rr_mediaVolume" === jt && "number" === typeof bt ? Kt.volume = bt : "rr_open_mode" === jt && Kt.setAttribute("rr_open_mode", bt)
          }
          if (tt.isShadowHost)
            if (Kt.shadowRoot)
              for (; Kt.shadowRoot.firstChild;) Kt.shadowRoot.removeChild(Kt.shadowRoot.firstChild);
            else Kt.attachShadow({
              mode: "open"
            });
          return "input" !== qt && "textarea" !== qt || Kt.setAttribute("autocomplete", "off"), Kt
        }
        case Qt.Text:
          return tt.isStyle && qt ? dt.createTextNode(fb(tt.textContent, Kt)) : dt.createTextNode(tt.textContent);
        case Qt.CDATA:
          return dt.createCDATASection(tt.textContent);
        case Qt.Comment:
          return dt.createComment(tt.textContent);
        default:
          return null
      }
    }

    function qd(tt, jt) {
      const {
        doc: bt,
        mirror: dt,
        skipChild: qt = !1,
        hackCss: Kt = !0,
        afterAppend: Wt,
        cache: Dt
      } = jt;
      if (dt.has(tt.id)) {
        const jt = dt.Nqt(tt.id),
          bt = dt.getMeta(jt);
        if (Jt = tt, (Ct = bt) && Jt && Ct.type === Jt.type && (Ct.type === Qt.Document ? Ct.compatMode === Jt.compatMode : Ct.type === Qt.DocumentType ? Ct.name === Jt.name && Ct.publicId === Jt.publicId && Ct.systemId === Jt.systemId : Ct.type === Qt.Comment || Ct.type === Qt.Text || Ct.type === Qt.CDATA ? Ct.textContent === Jt.textContent : Ct.type === Qt.Element && Ct.tagName === Jt.tagName && JSON.stringify(Ct.attributes) === JSON.stringify(Jt.attributes) && Ct.isSVG === Jt.isSVG && Ct.needBlock === Jt.needBlock)) return dt.Nqt(tt.id)
      }
      var Ct, Jt;
      let Vt = dd(tt, {
        doc: bt,
        hackCss: Kt,
        cache: Dt
      });
      if (!Vt) return null;
      if (tt.rootId && dt.Nqt(tt.rootId) !== bt && dt.replace(tt.rootId, bt), tt.type === Qt.Document && (bt.close(), bt.open(), "BackCompat" === tt.compatMode && tt.childNodes && tt.childNodes[0].type !== Qt.DocumentType && (tt.childNodes[0].type === Qt.Element && "xmlns" in tt.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === tt.childNodes[0].attributes.xmlns ? bt.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : bt.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Vt = bt), dt.add(Vt, tt), (tt.type === Qt.Document || tt.type === Qt.Element) && !qt)
        for (const pt of tt.childNodes) {
          const jt = qd(pt, {
            doc: bt,
            mirror: dt,
            skipChild: !1,
            hackCss: Kt,
            afterAppend: Wt,
            cache: Dt
          });
          if (jt) {
            if (pt.isShadow && zt(Vt) && Vt.shadowRoot) Vt.shadowRoot.appendChild(jt);
            else if (tt.type === Qt.Document && pt.type == Qt.Element) {
              const tt = jt;
              let bt = null;
              tt.childNodes.forEach((tt => {
                "BODY" === tt.nodeName && (bt = tt)
              })), bt ? (tt.removeChild(bt), Vt.appendChild(jt), tt.appendChild(bt)) : Vt.appendChild(jt)
            } else Vt.appendChild(jt);
            Wt && Wt(jt, pt.id)
          } else console.warn("Failed to rebuild", pt)
        }
      return Vt
    }

    function Kd(tt, jt) {
      jd(jt);
      const {
        doc: bt,
        onVisit: dt,
        hackCss: qt = !0,
        afterAppend: Kt,
        cache: Wt,
        mirror: Dt = new vt
      } = jt, Ct = qd(tt, {
        doc: bt,
        mirror: Dt,
        skipChild: !1,
        hackCss: qt,
        afterAppend: Kt,
        cache: Wt
      });
      return function(tt, jt) {
        for (const dt of tt.getIds()) tt.has(dt) && (bt = tt.Nqt(dt), jt(bt));
        var bt
      }(Dt, (tt => {
        dt && dt(tt),
          function(tt, jt) {
            const bt = jt.getMeta(tt);
            if ((null == bt ? void 0 : bt.type) !== Qt.Element) return;
            const dt = tt;
            for (const qt in bt.attributes) {
              if (!Object.prototype.hasOwnProperty.call(bt.attributes, qt) || !qt.startsWith("rr_")) continue;
              const tt = bt.attributes[qt];
              "rr_scrollLeft" === qt && (dt.scrollLeft = tt), "rr_scrollTop" === qt && (dt.scrollTop = tt)
            }
          }(tt, Dt)
      })), Ct
    }
    var Wd = Object.defineProperty,
      Dd = (tt, jt, bt) => ((tt, jt, bt) => jt in tt ? Wd(tt, jt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bt
      }) : tt[jt] = bt)(tt, "symbol" !== typeof jt ? jt + "" : jt, bt),
      Qd = Object.defineProperty,
      Cd = (tt, jt, bt) => ((tt, jt, bt) => jt in tt ? Qd(tt, jt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bt
      }) : tt[jt] = bt)(tt, "symbol" !== typeof jt ? jt + "" : jt, bt);
    Date.now().toString();
    let Jd = class {
      constructor() {
        Cd(this, "idNodeMap", new Map), Cd(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var jt;
        if (!tt) return -1;
        return (null == (jt = this.getMeta(tt)) ? void 0 : jt.id) ?? -1
      }
      Nqt(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const jt = this.getId(tt);
        this.idNodeMap.delete(jt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, jt) {
        const bt = jt.id;
        this.idNodeMap.set(bt, tt), this.nodeMetaMap.set(tt, jt)
      }
      replace(tt, jt) {
        const bt = this.Nqt(tt);
        if (bt) {
          const tt = this.nodeMetaMap.get(bt);
          tt && this.nodeMetaMap.set(jt, tt)
        }
        this.idNodeMap.set(tt, jt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Vd(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }

    function pd(tt) {
      if (tt.__esModule) return tt;
      var jt = tt.default;
      if ("function" == typeof jt) {
        var bt = function tt() {
          return this instanceof tt ? Reflect.construct(jt, arguments, this.constructor) : jt.apply(this, arguments)
        };
        bt.prototype = jt.prototype
      } else bt = {};
      return Object.defineProperty(bt, "__esModule", {
        value: !0
      }), Object.keys(tt).forEach((function(jt) {
        var dt = Object.getOwnPropertyDescriptor(tt, jt);
        Object.defineProperty(bt, jt, dt.get ? dt : {
          enumerable: !0,
          get: function() {
            return tt[jt]
          }
        })
      })), bt
    }
    var Id, Td = {
      exports: {}
    };

    function nd() {
      if (Id) return Td.exports;
      Id = 1;
      var tt = String,
        jt = function() {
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
      return Td.exports = jt(), Td.exports.createColors = jt, Td.exports
    }
    const od = pd(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var rd, Rd;

    function zd() {
      if (Rd) return rd;
      Rd = 1;
      let tt = nd(),
        jt = od;
      class bt extends Error {
        constructor(tt, jt, dt, qt, Kt, Wt) {
          super(tt), this.name = "CssSyntaxError", this.reason = tt, Kt && (this.file = Kt), qt && (this.source = qt), Wt && (this.plugin = Wt), "undefined" !== typeof jt && "undefined" !== typeof dt && ("number" === typeof jt ? (this.line = jt, this.column = dt) : (this.line = jt.line, this.column = jt.column, this.endLine = dt.line, this.endColumn = dt.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, bt)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(bt) {
          if (!this.source) return "";
          let dt = this.source;
          null == bt && (bt = tt.isColorSupported), jt && bt && (dt = jt(dt));
          let qt, Kt, Wt = dt.split(/\r?\n/),
            Dt = Math.max(this.line - 3, 0),
            Qt = Math.min(this.line + 2, Wt.length),
            Ct = String(Qt).length;
          if (bt) {
            let {
              bold: jt,
              gray: bt,
              red: dt
            } = tt.createColors(!0);
            qt = tt => jt(dt(tt)), Kt = tt => bt(tt)
          } else qt = Kt = tt => tt;
          return Wt.slice(Dt, Qt).map(((tt, jt) => {
            let bt = Dt + 1 + jt,
              dt = " " + (" " + bt).slice(-Ct) + " | ";
            if (bt === this.line) {
              let jt = Kt(dt.replace(/\d/g, " ")) + tt.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return qt(">") + Kt(dt) + tt + "\n " + jt + qt("^")
            }
            return " " + Kt(dt) + tt
          })).join("\n")
        }
        toString() {
          let tt = this.showSourceCode();
          return tt && (tt = "\n\n" + tt + "\n"), this.name + ": " + this.message + tt
        }
      }
      return rd = bt, bt.default = bt, rd
    }
    var ld, Bd, Yd, Nd, vd, Od, Sd, Md, Hd, cd, sd, md, ed, Ud, Gd, xd, hd, Zd, Pd, ud, gd, Xd, Ed, Fd, yd, Ld, kd, fd, wd, Ad, tq, jq, bq, dq, qq, Kq, Wq, Dq, aq, Qq, Cq, Jq, Vq, pq, Iq, Tq, nq, oq, rq, iq, Rq, zq, lq, Bq = {};

    function Yq() {
      return ld || (ld = 1, Bq.isClean = Symbol("isClean"), Bq.my = Symbol("my")), Bq
    }

    function Nq() {
      if (Yd) return Bd;
      Yd = 1;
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
      class jt {
        constructor(tt) {
          this.builder = tt
        }
        atrule(tt, jt) {
          let bt = "@" + tt.name,
            dt = tt.params ? this.rawValue(tt, "params") : "";
          if ("undefined" !== typeof tt.raws.afterName ? bt += tt.raws.afterName : dt && (bt += " "), tt.nodes) this.block(tt, bt + dt);
          else {
            let qt = (tt.raws.between || "") + (jt ? ";" : "");
            this.builder(bt + dt + qt, tt)
          }
        }
        beforeAfter(tt, jt) {
          let bt;
          bt = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === jt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
          let dt = tt.parent,
            qt = 0;
          for (; dt && "root" !== dt.type;) qt += 1, dt = dt.parent;
          if (bt.includes("\n")) {
            let jt = this.raw(tt, null, "indent");
            if (jt.length)
              for (let tt = 0; tt < qt; tt++) bt += jt
          }
          return bt
        }
        block(tt, jt) {
          let bt, dt = this.raw(tt, "between", "beforeOpen");
          this.builder(jt + dt + "{", tt, "start"), tt.nodes && tt.nodes.length ? (this.body(tt), bt = this.raw(tt, "after")) : bt = this.raw(tt, "after", "emptyBody"), bt && this.builder(bt), this.builder("}", tt, "end")
        }
        body(tt) {
          let jt = tt.nodes.length - 1;
          for (; jt > 0 && "comment" === tt.nodes[jt].type;) jt -= 1;
          let bt = this.raw(tt, "semicolon");
          for (let dt = 0; dt < tt.nodes.length; dt++) {
            let qt = tt.nodes[dt],
              Kt = this.raw(qt, "before");
            Kt && this.builder(Kt), this.stringify(qt, jt !== dt || bt)
          }
        }
        comment(tt) {
          let jt = this.raw(tt, "left", "commentLeft"),
            bt = this.raw(tt, "right", "commentRight");
          this.builder("/*" + jt + tt.text + bt + "*/", tt)
        }
        decl(tt, jt) {
          let bt = this.raw(tt, "between", "colon"),
            dt = tt.prop + bt + this.rawValue(tt, "value");
          tt.important && (dt += tt.raws.important || " !important"), jt && (dt += ";"), this.builder(dt, tt)
        }
        document(tt) {
          this.body(tt)
        }
        raw(jt, bt, dt) {
          let qt;
          if (dt || (dt = bt), bt && (qt = jt.raws[bt], "undefined" !== typeof qt)) return qt;
          let Kt = jt.parent;
          if ("before" === dt) {
            if (!Kt || "root" === Kt.type && Kt.first === jt) return "";
            if (Kt && "document" === Kt.type) return ""
          }
          if (!Kt) return tt[dt];
          let Wt = jt.root();
          if (Wt.rawCache || (Wt.rawCache = {}), "undefined" !== typeof Wt.rawCache[dt]) return Wt.rawCache[dt];
          if ("before" === dt || "after" === dt) return this.beforeAfter(jt, dt);
          {
            let tt = "raw" + ((Dt = dt)[0].toUpperCase() + Dt.slice(1));
            this[tt] ? qt = this[tt](Wt, jt) : Wt.walk((tt => {
              if (qt = tt.raws[bt], "undefined" !== typeof qt) return !1
            }))
          }
          var Dt;
          return "undefined" === typeof qt && (qt = tt[dt]), Wt.rawCache[dt] = qt, qt
        }
        rawBeforeClose(tt) {
          let jt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return jt = tt.raws.after, jt.includes("\n") && (jt = jt.replace(/[^\n]+$/, "")), !1
          })), jt && (jt = jt.replace(/\S/g, "")), jt
        }
        rawBeforeComment(tt, jt) {
          let bt;
          return tt.walkComments((tt => {
            if ("undefined" !== typeof tt.raws.before) return bt = tt.raws.before, bt.includes("\n") && (bt = bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bt ? bt = this.raw(jt, null, "beforeDecl") : bt && (bt = bt.replace(/\S/g, "")), bt
        }
        rawBeforeDecl(tt, jt) {
          let bt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.before) return bt = tt.raws.before, bt.includes("\n") && (bt = bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bt ? bt = this.raw(jt, null, "beforeRule") : bt && (bt = bt.replace(/\S/g, "")), bt
        }
        rawBeforeOpen(tt) {
          let jt;
          return tt.walk((tt => {
            if ("decl" !== tt.type && (jt = tt.raws.between, "undefined" !== typeof jt)) return !1
          })), jt
        }
        rawBeforeRule(tt) {
          let jt;
          return tt.walk((bt => {
            if (bt.nodes && (bt.parent !== tt || tt.first !== bt) && "undefined" !== typeof bt.raws.before) return jt = bt.raws.before, jt.includes("\n") && (jt = jt.replace(/[^\n]+$/, "")), !1
          })), jt && (jt = jt.replace(/\S/g, "")), jt
        }
        rawColon(tt) {
          let jt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.between) return jt = tt.raws.between.replace(/[^\s:]/g, ""), !1
          })), jt
        }
        rawEmptyBody(tt) {
          let jt;
          return tt.walk((tt => {
            if (tt.nodes && 0 === tt.nodes.length && (jt = tt.raws.after, "undefined" !== typeof jt)) return !1
          })), jt
        }
        rawIndent(tt) {
          if (tt.raws.indent) return tt.raws.indent;
          let jt;
          return tt.walk((bt => {
            let dt = bt.parent;
            if (dt && dt !== tt && dt.parent && dt.parent === tt && "undefined" !== typeof bt.raws.before) {
              let tt = bt.raws.before.split("\n");
              return jt = tt[tt.length - 1], jt = jt.replace(/\S/g, ""), !1
            }
          })), jt
        }
        rawSemicolon(tt) {
          let jt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length && "decl" === tt.last.type && (jt = tt.raws.semicolon, "undefined" !== typeof jt)) return !1
          })), jt
        }
        rawValue(tt, jt) {
          let bt = tt[jt],
            dt = tt.raws[jt];
          return dt && dt.value === bt ? dt.raw : bt
        }
        root(tt) {
          this.body(tt), tt.raws.after && this.builder(tt.raws.after)
        }
        rule(tt) {
          this.block(tt, this.rawValue(tt, "selector")), tt.raws.ownSemicolon && this.builder(tt.raws.ownSemicolon, tt, "end")
        }
        stringify(tt, jt) {
          if (!this[tt.type]) throw new Error("Unknown AST node type " + tt.type + ". Maybe you need to change PostCSS stringifier.");
          this[tt.type](tt, jt)
        }
      }
      return Bd = jt, jt.default = jt, Bd
    }

    function vq() {
      if (vd) return Nd;
      vd = 1;
      let tt = Nq();

      function jt(jt, bt) {
        new tt(bt).stringify(jt)
      }
      return Nd = jt, jt.default = jt, Nd
    }

    function Oq() {
      if (Sd) return Od;
      Sd = 1;
      let {
        isClean: tt,
        my: jt
      } = Yq(), bt = zd(), dt = Nq(), qt = vq();

      function Kt(tt, jt) {
        let bt = new tt.constructor;
        for (let dt in tt) {
          if (!Object.prototype.hasOwnProperty.call(tt, dt)) continue;
          if ("proxyCache" === dt) continue;
          let qt = tt[dt],
            Wt = typeof qt;
          "parent" === dt && "object" === Wt ? jt && (bt[dt] = jt) : "source" === dt ? bt[dt] = qt : Array.isArray(qt) ? bt[dt] = qt.map((tt => Kt(tt, bt))) : ("object" === Wt && null !== qt && (qt = Kt(qt)), bt[dt] = qt)
        }
        return bt
      }
      class Wt {
        constructor() {
          let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[tt] = !1, this[jt] = !0;
          for (let tt in bt)
            if ("nodes" === tt) {
              this.nodes = [];
              for (let jt of bt[tt]) "function" === typeof jt.clone ? this.append(jt.clone()) : this.append(jt)
            } else this[tt] = bt[tt]
        }
        addToError(tt) {
          if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
            let jt = this.source;
            tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${jt.input.from}:${jt.start.line}:${jt.start.column}$&`)
          }
          return tt
        }
        after(tt) {
          return this.parent.insertAfter(this, tt), this
        }
        assign() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let jt in tt) this[jt] = tt[jt];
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
            jt = Kt(this);
          for (let bt in tt) jt[bt] = tt[bt];
          return jt
        }
        cloneAfter() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jt = this.clone(tt);
          return this.parent.insertAfter(this, jt), jt
        }
        cloneBefore() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jt = this.clone(tt);
          return this.parent.insertBefore(this, jt), jt
        }
        error(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: bt,
              start: dt
            } = this.rangeBy(jt);
            return this.source.input.error(tt, {
              column: dt.column,
              line: dt.line
            }, {
              column: bt.column,
              line: bt.line
            }, jt)
          }
          return new bt(tt)
        }
        getProxyProcessor() {
          return {
            get: (tt, jt) => "proxyOf" === jt ? tt : "root" === jt ? () => tt.root().toProxy() : tt[jt],
            set: (tt, jt, bt) => (tt[jt] === bt || (tt[jt] = bt, "prop" !== jt && "value" !== jt && "name" !== jt && "params" !== jt && "important" !== jt && "text" !== jt || tt.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[tt]) {
            this[tt] = !1;
            let jt = this;
            for (; jt = jt.parent;) jt[tt] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt + 1]
        }
        positionBy(tt, jt) {
          let bt = this.source.start;
          if (tt.index) bt = this.positionInside(tt.index, jt);
          else if (tt.word) {
            let dt = (jt = this.toString()).indexOf(tt.word); - 1 !== dt && (bt = this.positionInside(dt, jt))
          }
          return bt
        }
        positionInside(tt, jt) {
          let bt = jt || this.toString(),
            dt = this.source.start.column,
            qt = this.source.start.line;
          for (let Kt = 0; Kt < tt; Kt++) "\n" === bt[Kt] ? (dt = 1, qt += 1) : dt += 1;
          return {
            column: dt,
            line: qt
          }
        }
        prev() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt - 1]
        }
        rangeBy(tt) {
          let jt = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            bt = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: jt.column + 1,
              line: jt.line
            };
          if (tt.word) {
            let dt = this.toString(),
              qt = dt.indexOf(tt.word); - 1 !== qt && (jt = this.positionInside(qt, dt), bt = this.positionInside(qt + tt.word.length, dt))
          } else tt.start ? jt = {
            column: tt.start.column,
            line: tt.start.line
          } : tt.index && (jt = this.positionInside(tt.index)), tt.end ? bt = {
            column: tt.end.column,
            line: tt.end.line
          } : "number" === typeof tt.endIndex ? bt = this.positionInside(tt.endIndex) : tt.index && (bt = this.positionInside(tt.index + 1));
          return (bt.line < jt.line || bt.line === jt.line && bt.column <= jt.column) && (bt = {
            column: jt.column + 1,
            line: jt.line
          }), {
            end: bt,
            start: jt
          }
        }
        raw(tt, jt) {
          return (new dt).raw(this, tt, jt)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let dt = this,
              qt = !1;
            for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
            for (let tt of jt) tt === this ? qt = !0 : qt ? (this.parent.insertAfter(dt, tt), dt = tt) : this.parent.insertBefore(dt, tt);
            qt || this.remove()
          }
          return this
        }
        root() {
          let tt = this;
          for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
          return tt
        }
        toJSON(tt, jt) {
          let bt = {},
            dt = null == jt;
          jt = jt || new Map;
          let qt = 0;
          for (let Kt in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Kt)) continue;
            if ("parent" === Kt || "proxyCache" === Kt) continue;
            let tt = this[Kt];
            if (Array.isArray(tt)) bt[Kt] = tt.map((tt => "object" === typeof tt && tt.toJSON ? tt.toJSON(null, jt) : tt));
            else if ("object" === typeof tt && tt.toJSON) bt[Kt] = tt.toJSON(null, jt);
            else if ("source" === Kt) {
              let dt = jt.get(tt.input);
              null == dt && (dt = qt, jt.set(tt.input, qt), qt++), bt[Kt] = {
                end: tt.end,
                inputId: dt,
                start: tt.start
              }
            } else bt[Kt] = tt
          }
          return dt && (bt.inputs = [...jt.keys()].map((tt => tt.toJSON()))), bt
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qt;
          tt.stringify && (tt = tt.stringify);
          let jt = "";
          return tt(this, (tt => {
            jt += tt
          })), jt
        }
        warn(tt, jt, bt) {
          let dt = {
            node: this
          };
          for (let qt in bt) dt[qt] = bt[qt];
          return tt.warn(jt, dt)
        }
        get proxyOf() {
          return this
        }
      }
      return Od = Wt, Wt.default = Wt, Od
    }

    function Sq() {
      if (Hd) return Md;
      Hd = 1;
      let tt = Oq();
      class jt extends tt {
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
      return Md = jt, jt.default = jt, Md
    }

    function Mq() {
      if (sd) return cd;
      sd = 1;
      return cd = {
        nanoid: function() {
          let tt = "",
            jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; jt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return tt
        },
        customAlphabet: function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let bt = "",
              dt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jt;
            for (; dt--;) bt += tt[Math.random() * tt.length | 0];
            return bt
          }
        }
      }, cd
    }

    function Hq() {
      if (ed) return md;
      ed = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: jt
      } = od, {
        existsSync: bt,
        readFileSync: dt
      } = od, {
        dirname: qt,
        join: Kt
      } = od;
      class Wt {
        constructor(tt, jt) {
          if (!1 === jt.map) return;
          this.loadAnnotation(tt), this.inline = this.startWith(this.annotation, "data:");
          let bt = jt.map ? jt.map.prev : void 0,
            dt = this.loadMap(jt.from, bt);
          !this.mapFile && jt.from && (this.mapFile = jt.from), this.mapFile && (this.root = qt(this.mapFile)), dt && (this.text = dt)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new tt(this.text)), this.consumerCache
        }
        decodeInline(tt) {
          if (/^data:application\/json;charset=utf-?8,/.test(tt) || /^data:application\/json,/.test(tt)) return decodeURIComponent(tt.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(tt) || /^data:application\/json;base64,/.test(tt)) return jt = tt.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(jt, "base64").toString() : window.atob(jt);
          var jt;
          let bt = tt.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + bt)
        }
        getAnnotationURL(tt) {
          return tt.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(tt) {
          return "object" === typeof tt && ("string" === typeof tt.mappings || "string" === typeof tt._mappings || Array.isArray(tt.sections))
        }
        loadAnnotation(tt) {
          let jt = tt.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!jt) return;
          let bt = tt.lastIndexOf(jt.pop()),
            dt = tt.indexOf("*/", bt);
          bt > -1 && dt > -1 && (this.annotation = this.getAnnotationURL(tt.substring(bt, dt)))
        }
        loadFile(tt) {
          if (this.root = qt(tt), bt(tt)) return this.mapFile = tt, dt(tt, "utf-8").toString().trim()
        }
        loadMap(bt, dt) {
          if (!1 === dt) return !1;
          if (dt) {
            if ("string" === typeof dt) return dt;
            if ("function" !== typeof dt) {
              if (dt instanceof tt) return jt.fromSourceMap(dt).toString();
              if (dt instanceof jt) return dt.toString();
              if (this.isMap(dt)) return JSON.stringify(dt);
              throw new Error("Unsupported previous source map format: " + dt.toString())
            } {
              let tt = dt(bt);
              if (tt) {
                let jt = this.loadFile(tt);
                if (!jt) throw new Error("Unable to load previous source map: " + tt.toString());
                return jt
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let tt = this.annotation;
              return bt && (tt = Kt(qt(bt), tt)), this.loadFile(tt)
            }
          }
        }
        startWith(tt, jt) {
          return !!tt && tt.substr(0, jt.length) === jt
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return md = Wt, Wt.default = Wt, md
    }

    function cq() {
      if (Gd) return Ud;
      Gd = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: jt
      } = od, {
        fileURLToPath: bt,
        pathToFileURL: dt
      } = od, {
        isAbsolute: qt,
        resolve: Kt
      } = od, {
        nanoid: Wt
      } = Mq(), Dt = od, Qt = zd(), Ct = Hq(), Jt = Symbol("fromOffsetCache"), Vt = Boolean(tt && jt), pt = Boolean(Kt && qt);
      class It {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === tt || "undefined" === typeof tt || "object" === typeof tt && !tt.toString) throw new Error(`PostCSS received ${tt} instead of CSS string`);
          if (this.css = tt.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, jt.from && (!pt || /^\w+:\/\//.test(jt.from) || qt(jt.from) ? this.file = jt.from : this.file = Kt(jt.from)), pt && Vt) {
            let tt = new Ct(this.css, jt);
            if (tt.text) {
              this.map = tt;
              let jt = tt.consumer().file;
              !this.file && jt && (this.file = this.mapResolve(jt))
            }
          }
          this.file || (this.id = "<input css " + Wt(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(tt, jt, bt) {
          let qt, Kt, Wt, Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (jt && "object" === typeof jt) {
            let tt = jt,
              dt = bt;
            if ("number" === typeof tt.offset) {
              let dt = this.fromOffset(tt.offset);
              jt = dt.line, bt = dt.col
            } else jt = tt.line, bt = tt.column;
            if ("number" === typeof dt.offset) {
              let tt = this.fromOffset(dt.offset);
              Kt = tt.line, Wt = tt.col
            } else Kt = dt.line, Wt = dt.column
          } else if (!bt) {
            let tt = this.fromOffset(jt);
            jt = tt.line, bt = tt.col
          }
          let Ct = this.origin(jt, bt, Kt, Wt);
          return qt = Ct ? new Qt(tt, void 0 === Ct.endLine ? Ct.line : {
            column: Ct.column,
            line: Ct.line
          }, void 0 === Ct.endLine ? Ct.column : {
            column: Ct.endColumn,
            line: Ct.endLine
          }, Ct.source, Ct.file, Dt.plugin) : new Qt(tt, void 0 === Kt ? jt : {
            column: bt,
            line: jt
          }, void 0 === Kt ? bt : {
            column: Wt,
            line: Kt
          }, this.css, this.file, Dt.plugin), qt.input = {
            column: bt,
            endColumn: Wt,
            endLine: Kt,
            line: jt,
            source: this.css
          }, this.file && (dt && (qt.input.url = dt(this.file).toString()), qt.input.file = this.file), qt
        }
        fromOffset(tt) {
          let jt, bt;
          if (this[Jt]) bt = this[Jt];
          else {
            let tt = this.css.split("\n");
            bt = new Array(tt.length);
            let jt = 0;
            for (let dt = 0, qt = tt.length; dt < qt; dt++) bt[dt] = jt, jt += tt[dt].length + 1;
            this[Jt] = bt
          }
          jt = bt[bt.length - 1];
          let dt = 0;
          if (tt >= jt) dt = bt.length - 1;
          else {
            let jt, qt = bt.length - 2;
            for (; dt < qt;)
              if (jt = dt + (qt - dt >> 1), tt < bt[jt]) qt = jt - 1;
              else {
                if (!(tt >= bt[jt + 1])) {
                  dt = jt;
                  break
                }
                dt = jt + 1
              }
          }
          return {
            col: tt - bt[dt] + 1,
            line: dt + 1
          }
        }
        mapResolve(tt) {
          return /^\w+:\/\//.test(tt) ? tt : Kt(this.map.consumer().sourceRoot || this.map.root || ".", tt)
        }
        origin(tt, jt, Kt, Wt) {
          if (!this.map) return !1;
          let Dt, Qt, Ct = this.map.consumer(),
            Jt = Ct.originalPositionFor({
              column: jt,
              line: tt
            });
          if (!Jt.source) return !1;
          "number" === typeof Kt && (Dt = Ct.originalPositionFor({
            column: Wt,
            line: Kt
          })), Qt = qt(Jt.source) ? dt(Jt.source) : new URL(Jt.source, this.map.consumer().sourceRoot || dt(this.map.mapFile));
          let Vt = {
            column: Jt.column,
            endColumn: Dt && Dt.column,
            endLine: Dt && Dt.line,
            line: Jt.line,
            url: Qt.toString()
          };
          if ("file:" === Qt.protocol) {
            if (!bt) throw new Error("file: protocol is not available in this PostCSS build");
            Vt.file = bt(Qt)
          }
          let pt = Ct.sourceContentFor(Jt.source);
          return pt && (Vt.source = pt), Vt
        }
        toJSON() {
          let tt = {};
          for (let jt of ["hasBOM", "css", "file", "id"]) null != this[jt] && (tt[jt] = this[jt]);
          return this.map && (tt.map = {
            ...this.map
          }, tt.map.consumerCache && (tt.map.consumerCache = void 0)), tt
        }
        get from() {
          return this.file || this.id
        }
      }
      return Ud = It, It.default = It, Dt && Dt.registerInput && Dt.registerInput(It), Ud
    }

    function sq() {
      if (hd) return xd;
      hd = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: jt
      } = od, {
        dirname: bt,
        relative: dt,
        resolve: qt,
        sep: Kt
      } = od, {
        pathToFileURL: Wt
      } = od, Dt = cq(), Qt = Boolean(tt && jt), Ct = Boolean(bt && qt && dt && Kt);
      return xd = class {
        constructor(tt, jt, bt, dt) {
          this.stringify = tt, this.mapOpts = bt.map || {}, this.root = jt, this.opts = bt, this.css = dt, this.originalCSS = dt, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let tt;
          tt = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let jt = "\n";
          this.css.includes("\r\n") && (jt = "\r\n"), this.css += jt + "/*# sourceMappingURL=" + tt + " */"
        }
        applyPrevMaps() {
          for (let jt of this.previous()) {
            let dt, qt = this.toUrl(this.path(jt.file)),
              Kt = jt.root || bt(jt.file);
            !1 === this.mapOpts.sourcesContent ? (dt = new tt(jt.text), dt.sourcesContent && (dt.sourcesContent = null)) : dt = jt.consumer(), this.map.applySourceMap(dt, qt, this.toUrl(this.path(Kt)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let tt;
              for (let jt = this.root.nodes.length - 1; jt >= 0; jt--) tt = this.root.nodes[jt], "comment" === tt.type && 0 === tt.text.indexOf("# sourceMappingURL=") && this.root.removeChild(jt)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Ct && Qt && this.isMap()) return this.generateMap();
          {
            let tt = "";
            return this.stringify(this.root, (jt => {
              tt += jt
            })), [tt]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let tt = this.previous()[0].consumer();
            tt.file = this.outputFile(), this.map = jt.fromSourceMap(tt, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new jt({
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
          this.css = "", this.map = new jt({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let tt, bt, dt = 1,
            qt = 1,
            Kt = "<no source>",
            Wt = {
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
          this.stringify(this.root, ((jt, Dt, Qt) => {
            if (this.css += jt, Dt && "end" !== Qt && (Wt.generated.line = dt, Wt.generated.column = qt - 1, Dt.source && Dt.source.start ? (Wt.source = this.sourcePath(Dt), Wt.original.line = Dt.source.start.line, Wt.original.column = Dt.source.start.column - 1, this.map.addMapping(Wt)) : (Wt.source = Kt, Wt.original.line = 1, Wt.original.column = 0, this.map.addMapping(Wt))), tt = jt.match(/\n/g), tt ? (dt += tt.length, bt = jt.lastIndexOf("\n"), qt = jt.length - bt) : qt += jt.length, Dt && "start" !== Qt) {
              let tt = Dt.parent || {
                raws: {}
              };
              ("decl" === Dt.type || "atrule" === Dt.type && !Dt.nodes) && Dt === tt.last && !tt.raws.semicolon || (Dt.source && Dt.source.end ? (Wt.source = this.sourcePath(Dt), Wt.original.line = Dt.source.end.line, Wt.original.column = Dt.source.end.column - 1, Wt.generated.line = dt, Wt.generated.column = qt - 2, this.map.addMapping(Wt)) : (Wt.source = Kt, Wt.original.line = 1, Wt.original.column = 0, Wt.generated.line = dt, Wt.generated.column = qt - 1, this.map.addMapping(Wt)))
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
          let jt = this.memoizedPaths.get(tt);
          if (jt) return jt;
          let Kt = this.opts.to ? bt(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Kt = bt(qt(Kt, this.mapOpts.annotation)));
          let Wt = dt(Kt, tt);
          return this.memoizedPaths.set(tt, Wt), Wt
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((tt => {
              if (tt.source && tt.source.input.map) {
                let jt = tt.source.input.map;
                this.previousMaps.includes(jt) || this.previousMaps.push(jt)
              }
            }));
            else {
              let tt = new Dt(this.originalCSS, this.opts);
              tt.map && this.previousMaps.push(tt.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let tt = {};
          if (this.root) this.root.walk((jt => {
            if (jt.source) {
              let bt = jt.source.input.from;
              if (bt && !tt[bt]) {
                tt[bt] = !0;
                let dt = this.usesFileUrls ? this.toFileUrl(bt) : this.toUrl(this.path(bt));
                this.map.setSourceContent(dt, jt.source.input.css)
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
          let jt = this.memoizedFileURLs.get(tt);
          if (jt) return jt;
          if (Wt) {
            let jt = Wt(tt).toString();
            return this.memoizedFileURLs.set(tt, jt), jt
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(tt) {
          let jt = this.memoizedURLs.get(tt);
          if (jt) return jt;
          "\\" === Kt && (tt = tt.replace(/\\/g, "/"));
          let bt = encodeURI(tt).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(tt, bt), bt
        }
      }
    }

    function mq() {
      if (Pd) return Zd;
      Pd = 1;
      let tt = Oq();
      class jt extends tt {
        constructor(tt) {
          super(tt), this.type = "comment"
        }
      }
      return Zd = jt, jt.default = jt, Zd
    }

    function eq() {
      if (gd) return ud;
      gd = 1;
      let tt, jt, bt, dt, {
          isClean: qt,
          my: Kt
        } = Yq(),
        Wt = Sq(),
        Dt = mq(),
        Qt = Oq();

      function Ct(tt) {
        return tt.map((tt => (tt.nodes && (tt.nodes = Ct(tt.nodes)), delete tt.source, tt)))
      }

      function Jt(tt) {
        if (tt[qt] = !1, tt.proxyOf.nodes)
          for (let jt of tt.proxyOf.nodes) Jt(jt)
      }
      class Vt extends Qt {
        append() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          for (let dt of jt) {
            let tt = this.normalize(dt, this.last);
            for (let jt of tt) this.proxyOf.nodes.push(jt)
          }
          return this.markDirty(), this
        }
        cleanRaws(tt) {
          if (super.cleanRaws(tt), this.nodes)
            for (let jt of this.nodes) jt.cleanRaws(tt)
        }
        each(tt) {
          if (!this.proxyOf.nodes) return;
          let jt, bt, dt = this.getIterator();
          for (; this.indexes[dt] < this.proxyOf.nodes.length && (jt = this.indexes[dt], bt = tt(this.proxyOf.nodes[jt], jt), !1 !== bt);) this.indexes[dt] += 1;
          return delete this.indexes[dt], bt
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
            get: (tt, jt) => "proxyOf" === jt ? tt : tt[jt] ? "each" === jt || "string" === typeof jt && jt.startsWith("walk") ? function() {
              for (var bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
              return tt[jt](...dt.map((tt => "function" === typeof tt ? (jt, bt) => tt(jt.toProxy(), bt) : tt)))
            } : "every" === jt || "some" === jt ? bt => tt[jt]((function(tt) {
              for (var jt = arguments.length, dt = new Array(jt > 1 ? jt - 1 : 0), qt = 1; qt < jt; qt++) dt[qt - 1] = arguments[qt];
              return bt(tt.toProxy(), ...dt)
            })) : "root" === jt ? () => tt.root().toProxy() : "nodes" === jt ? tt.nodes.map((tt => tt.toProxy())) : "first" === jt || "last" === jt ? tt[jt].toProxy() : tt[jt] : tt[jt],
            set: (tt, jt, bt) => (tt[jt] === bt || (tt[jt] = bt, "name" !== jt && "params" !== jt && "selector" !== jt || tt.markDirty()), !0)
          }
        }
        index(tt) {
          return "number" === typeof tt ? tt : (tt.proxyOf && (tt = tt.proxyOf), this.proxyOf.nodes.indexOf(tt))
        }
        insertAfter(tt, jt) {
          let bt, dt = this.index(tt),
            qt = this.normalize(jt, this.proxyOf.nodes[dt]).reverse();
          dt = this.index(tt);
          for (let Kt of qt) this.proxyOf.nodes.splice(dt + 1, 0, Kt);
          for (let Kt in this.indexes) bt = this.indexes[Kt], dt < bt && (this.indexes[Kt] = bt + qt.length);
          return this.markDirty(), this
        }
        insertBefore(tt, jt) {
          let bt, dt = this.index(tt),
            qt = 0 === dt && "prepend",
            Kt = this.normalize(jt, this.proxyOf.nodes[dt], qt).reverse();
          dt = this.index(tt);
          for (let Wt of Kt) this.proxyOf.nodes.splice(dt, 0, Wt);
          for (let Wt in this.indexes) bt = this.indexes[Wt], dt <= bt && (this.indexes[Wt] = bt + Kt.length);
          return this.markDirty(), this
        }
        normalize(dt, Qt) {
          if ("string" === typeof dt) dt = Ct(tt(dt).nodes);
          else if ("undefined" === typeof dt) dt = [];
          else if (Array.isArray(dt)) {
            dt = dt.slice(0);
            for (let tt of dt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if ("root" === dt.type && "document" !== this.type) {
            dt = dt.nodes.slice(0);
            for (let tt of dt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if (dt.type) dt = [dt];
          else if (dt.prop) {
            if ("undefined" === typeof dt.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof dt.value && (dt.value = String(dt.value)), dt = [new Wt(dt)]
          } else if (dt.selector) dt = [new jt(dt)];
          else if (dt.name) dt = [new bt(dt)];
          else {
            if (!dt.text) throw new Error("Unknown node type in node creation");
            dt = [new Dt(dt)]
          }
          return dt.map((tt => (tt[Kt] || Vt.rebuild(tt), (tt = tt.proxyOf).parent && tt.parent.removeChild(tt), tt[qt] && Jt(tt), "undefined" === typeof tt.raws.before && Qt && "undefined" !== typeof Qt.raws.before && (tt.raws.before = Qt.raws.before.replace(/\S/g, "")), tt.parent = this.proxyOf, tt)))
        }
        prepend() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          jt = jt.reverse();
          for (let dt of jt) {
            let tt = this.normalize(dt, this.first, "prepend").reverse();
            for (let jt of tt) this.proxyOf.nodes.unshift(jt);
            for (let jt in this.indexes) this.indexes[jt] = this.indexes[jt] + tt.length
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
          let jt;
          tt = this.index(tt), this.proxyOf.nodes[tt].parent = void 0, this.proxyOf.nodes.splice(tt, 1);
          for (let bt in this.indexes) jt = this.indexes[bt], jt >= tt && (this.indexes[bt] = jt - 1);
          return this.markDirty(), this
        }
        replaceValues(tt, jt, bt) {
          return bt || (bt = jt, jt = {}), this.walkDecls((dt => {
            jt.props && !jt.props.includes(dt.prop) || jt.fast && !dt.value.includes(jt.fast) || (dt.value = dt.value.replace(tt, bt))
          })), this.markDirty(), this
        }
        some(tt) {
          return this.nodes.some(tt)
        }
        walk(tt) {
          return this.each(((jt, bt) => {
            let dt;
            try {
              dt = tt(jt, bt)
            } catch (qt) {
              throw jt.addToError(qt)
            }
            return !1 !== dt && jt.walk && (dt = jt.walk(tt)), dt
          }))
        }
        walkAtRules(tt, jt) {
          return jt ? tt instanceof RegExp ? this.walk(((bt, dt) => {
            if ("atrule" === bt.type && tt.test(bt.name)) return jt(bt, dt)
          })) : this.walk(((bt, dt) => {
            if ("atrule" === bt.type && bt.name === tt) return jt(bt, dt)
          })) : (jt = tt, this.walk(((tt, bt) => {
            if ("atrule" === tt.type) return jt(tt, bt)
          })))
        }
        walkComments(tt) {
          return this.walk(((jt, bt) => {
            if ("comment" === jt.type) return tt(jt, bt)
          }))
        }
        walkDecls(tt, jt) {
          return jt ? tt instanceof RegExp ? this.walk(((bt, dt) => {
            if ("decl" === bt.type && tt.test(bt.prop)) return jt(bt, dt)
          })) : this.walk(((bt, dt) => {
            if ("decl" === bt.type && bt.prop === tt) return jt(bt, dt)
          })) : (jt = tt, this.walk(((tt, bt) => {
            if ("decl" === tt.type) return jt(tt, bt)
          })))
        }
        walkRules(tt, jt) {
          return jt ? tt instanceof RegExp ? this.walk(((bt, dt) => {
            if ("rule" === bt.type && tt.test(bt.selector)) return jt(bt, dt)
          })) : this.walk(((bt, dt) => {
            if ("rule" === bt.type && bt.selector === tt) return jt(bt, dt)
          })) : (jt = tt, this.walk(((tt, bt) => {
            if ("rule" === tt.type) return jt(tt, bt)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Vt.registerParse = jt => {
        tt = jt
      }, Vt.registerRule = tt => {
        jt = tt
      }, Vt.registerAtRule = tt => {
        bt = tt
      }, Vt.registerRoot = tt => {
        dt = tt
      }, ud = Vt, Vt.default = Vt, Vt.rebuild = tt => {
        "atrule" === tt.type ? Object.setPrototypeOf(tt, bt.prototype) : "rule" === tt.type ? Object.setPrototypeOf(tt, jt.prototype) : "decl" === tt.type ? Object.setPrototypeOf(tt, Wt.prototype) : "comment" === tt.type ? Object.setPrototypeOf(tt, Dt.prototype) : "root" === tt.type && Object.setPrototypeOf(tt, dt.prototype), tt[Kt] = !0, tt.nodes && tt.nodes.forEach((tt => {
          Vt.rebuild(tt)
        }))
      }, ud
    }

    function Uq() {
      if (Ed) return Xd;
      Ed = 1;
      let tt, jt, bt = eq();
      class dt extends bt {
        constructor(tt) {
          super({
            type: "document",
            ...tt
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new jt, this, bt).stringify()
        }
      }
      return dt.registerLazyResult = jt => {
        tt = jt
      }, dt.registerProcessor = tt => {
        jt = tt
      }, Xd = dt, dt.default = dt, Xd
    }

    function Gq() {
      if (yd) return Fd;
      yd = 1;
      let tt = {};
      return Fd = function(jt) {
        tt[jt] || (tt[jt] = !0, "undefined" !== typeof console && console.warn && console.warn(jt))
      }
    }

    function xq() {
      if (kd) return Ld;
      kd = 1;
      class tt {
        constructor(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = tt, jt.node && jt.node.source) {
            let tt = jt.node.rangeBy(jt);
            this.line = tt.start.line, this.column = tt.start.column, this.endLine = tt.end.line, this.endColumn = tt.end.column
          }
          for (let bt in jt) this[bt] = jt[bt]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Ld = tt, tt.default = tt, Ld
    }

    function hq() {
      if (wd) return fd;
      wd = 1;
      let tt = xq();
      class jt {
        constructor(tt, jt, bt) {
          this.processor = tt, this.messages = [], this.root = jt, this.opts = bt, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(jt) {
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          bt.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (bt.plugin = this.lastPlugin.postcssPlugin);
          let dt = new tt(jt, bt);
          return this.messages.push(dt), dt
        }
        warnings() {
          return this.messages.filter((tt => "warning" === tt.type))
        }
        get content() {
          return this.css
        }
      }
      return fd = jt, jt.default = jt, fd
    }

    function Zq() {
      if (bq) return jq;
      bq = 1;
      let tt = eq();
      class jt extends tt {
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
      return jq = jt, jt.default = jt, tt.registerAtRule(jt), jq
    }

    function Pq() {
      if (qq) return dq;
      qq = 1;
      let tt, jt, bt = eq();
      class dt extends bt {
        constructor(tt) {
          super(tt), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(tt, jt, bt) {
          let dt = super.normalize(tt);
          if (jt)
            if ("prepend" === bt) this.nodes.length > 1 ? jt.raws.before = this.nodes[1].raws.before : delete jt.raws.before;
            else if (this.first !== jt)
            for (let qt of dt) qt.raws.before = jt.raws.before;
          return dt
        }
        removeChild(tt, jt) {
          let bt = this.index(tt);
          return !jt && 0 === bt && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[bt].raws.before), super.removeChild(tt)
        }
        toResult() {
          let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new jt, this, bt).stringify()
        }
      }
      return dt.registerLazyResult = jt => {
        tt = jt
      }, dt.registerProcessor = tt => {
        jt = tt
      }, dq = dt, dt.default = dt, bt.registerRoot(dt), dq
    }

    function uq() {
      if (Wq) return Kq;
      Wq = 1;
      let tt = {
        comma: jt => tt.split(jt, [","], !0),
        space: jt => tt.split(jt, [" ", "\n", "\t"]),
        split(tt, jt, bt) {
          let dt = [],
            qt = "",
            Kt = !1,
            Wt = 0,
            Dt = !1,
            Qt = "",
            Ct = !1;
          for (let Jt of tt) Ct ? Ct = !1 : "\\" === Jt ? Ct = !0 : Dt ? Jt === Qt && (Dt = !1) : '"' === Jt || "'" === Jt ? (Dt = !0, Qt = Jt) : "(" === Jt ? Wt += 1 : ")" === Jt ? Wt > 0 && (Wt -= 1) : 0 === Wt && jt.includes(Jt) && (Kt = !0), Kt ? ("" !== qt && dt.push(qt.trim()), qt = "", Kt = !1) : qt += Jt;
          return (bt || "" !== qt) && dt.push(qt.trim()), dt
        }
      };
      return Kq = tt, tt.default = tt, Kq
    }

    function gq() {
      if (aq) return Dq;
      aq = 1;
      let tt = eq(),
        jt = uq();
      class bt extends tt {
        constructor(tt) {
          super(tt), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return jt.comma(this.selector)
        }
        set selectors(tt) {
          let jt = this.selector ? this.selector.match(/,\s*/) : null,
            bt = jt ? jt[0] : "," + this.raw("between", "beforeOpen");
          this.selector = tt.join(bt)
        }
      }
      return Dq = bt, bt.default = bt, tt.registerRule(bt), Dq
    }

    function Xq() {
      if (Cq) return Qq;
      Cq = 1;
      let tt = Sq(),
        jt = function() {
          if (tq) return Ad;
          tq = 1;
          const tt = "'".charCodeAt(0),
            jt = '"'.charCodeAt(0),
            bt = "\\".charCodeAt(0),
            dt = "/".charCodeAt(0),
            qt = "\n".charCodeAt(0),
            Kt = " ".charCodeAt(0),
            Wt = "\f".charCodeAt(0),
            Dt = "\t".charCodeAt(0),
            Qt = "\r".charCodeAt(0),
            Ct = "[".charCodeAt(0),
            Jt = "]".charCodeAt(0),
            Vt = "(".charCodeAt(0),
            pt = ")".charCodeAt(0),
            It = "{".charCodeAt(0),
            Tt = "}".charCodeAt(0),
            nt = ";".charCodeAt(0),
            ot = "*".charCodeAt(0),
            rt = ":".charCodeAt(0),
            it = "@".charCodeAt(0),
            Rt = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            zt = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            lt = /.[\r\n"'(/\\]/,
            Bt = /[\da-f]/i;
          return Ad = function(Yt) {
            let Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Gt = Yt.css.valueOf(),
              xt = Ut.ignoreErrors,
              ht = Gt.length,
              Zt = 0,
              Pt = [],
              ut = [];

            function gt(tt) {
              throw Yt.error("Unclosed " + tt, Zt)
            }
            return {
              back: function(tt) {
                ut.push(tt)
              },
              endOfFile: function() {
                return 0 === ut.length && Zt >= ht
              },
              nextToken: function(Yt) {
                if (ut.length) return ut.pop();
                if (Zt >= ht) return;
                let Ut = !!Yt && Yt.ignoreUnclosed;
                switch (Nt = Gt.charCodeAt(Zt), Nt) {
                  case qt:
                  case Kt:
                  case Dt:
                  case Qt:
                  case Wt:
                    vt = Zt;
                    do {
                      vt += 1, Nt = Gt.charCodeAt(vt)
                    } while (Nt === Kt || Nt === qt || Nt === Dt || Nt === Qt || Nt === Wt);
                    et = ["space", Gt.slice(Zt, vt)], Zt = vt - 1;
                    break;
                  case Ct:
                  case Jt:
                  case It:
                  case Tt:
                  case rt:
                  case nt:
                  case pt: {
                    let tt = String.fromCharCode(Nt);
                    et = [tt, tt, Zt];
                    break
                  }
                  case Vt:
                    if (st = Pt.length ? Pt.pop()[1] : "", mt = Gt.charCodeAt(Zt + 1), "url" === st && mt !== tt && mt !== jt && mt !== Kt && mt !== qt && mt !== Dt && mt !== Wt && mt !== Qt) {
                      vt = Zt;
                      do {
                        if (Ht = !1, vt = Gt.indexOf(")", vt + 1), -1 === vt) {
                          if (xt || Ut) {
                            vt = Zt;
                            break
                          }
                          gt("bracket")
                        }
                        for (ct = vt; Gt.charCodeAt(ct - 1) === bt;) ct -= 1, Ht = !Ht
                      } while (Ht);
                      et = ["brackets", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt
                    } else vt = Gt.indexOf(")", Zt + 1), St = Gt.slice(Zt, vt + 1), -1 === vt || lt.test(St) ? et = ["(", "(", Zt] : (et = ["brackets", St, Zt, vt], Zt = vt);
                    break;
                  case tt:
                  case jt:
                    Ot = Nt === tt ? "'" : '"', vt = Zt;
                    do {
                      if (Ht = !1, vt = Gt.indexOf(Ot, vt + 1), -1 === vt) {
                        if (xt || Ut) {
                          vt = Zt + 1;
                          break
                        }
                        gt("string")
                      }
                      for (ct = vt; Gt.charCodeAt(ct - 1) === bt;) ct -= 1, Ht = !Ht
                    } while (Ht);
                    et = ["string", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt;
                    break;
                  case it:
                    Rt.lastIndex = Zt + 1, Rt.test(Gt), vt = 0 === Rt.lastIndex ? Gt.length - 1 : Rt.lastIndex - 2, et = ["at-word", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt;
                    break;
                  case bt:
                    for (vt = Zt, Mt = !0; Gt.charCodeAt(vt + 1) === bt;) vt += 1, Mt = !Mt;
                    if (Nt = Gt.charCodeAt(vt + 1), Mt && Nt !== dt && Nt !== Kt && Nt !== qt && Nt !== Dt && Nt !== Qt && Nt !== Wt && (vt += 1, Bt.test(Gt.charAt(vt)))) {
                      for (; Bt.test(Gt.charAt(vt + 1));) vt += 1;
                      Gt.charCodeAt(vt + 1) === Kt && (vt += 1)
                    }
                    et = ["word", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt;
                    break;
                  default:
                    Nt === dt && Gt.charCodeAt(Zt + 1) === ot ? (vt = Gt.indexOf("*/", Zt + 2) + 1, 0 === vt && (xt || Ut ? vt = Gt.length : gt("comment")), et = ["comment", Gt.slice(Zt, vt + 1), Zt, vt], Zt = vt) : (zt.lastIndex = Zt + 1, zt.test(Gt), vt = 0 === zt.lastIndex ? Gt.length - 1 : zt.lastIndex - 2, et = ["word", Gt.slice(Zt, vt + 1), Zt, vt], Pt.push(et), Zt = vt)
                }
                return Zt++, et
              },
              position: function() {
                return Zt
              }
            }
          }, Ad
        }(),
        bt = mq(),
        dt = Zq(),
        qt = Pq(),
        Kt = gq();
      const Wt = {
        empty: !0,
        space: !0
      };
      return Qq = class {
        constructor(tt) {
          this.input = tt, this.root = new qt, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: tt,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(tt) {
          let jt, bt, qt, Kt = new dt;
          Kt.name = tt[1].slice(1), "" === Kt.name && this.unnamedAtrule(Kt, tt), this.init(Kt, tt[2]);
          let Wt = !1,
            Dt = !1,
            Qt = [],
            Ct = [];
          for (; !this.tokenizer.endOfFile();) {
            if (jt = (tt = this.tokenizer.nextToken())[0], "(" === jt || "[" === jt ? Ct.push("(" === jt ? ")" : "]") : "{" === jt && Ct.length > 0 ? Ct.push("}") : jt === Ct[Ct.length - 1] && Ct.pop(), 0 === Ct.length) {
              if (";" === jt) {
                Kt.source.end = this.zB(tt[2]), Kt.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === jt) {
                Dt = !0;
                break
              }
              if ("}" === jt) {
                if (Qt.length > 0) {
                  for (qt = Qt.length - 1, bt = Qt[qt]; bt && "space" === bt[0];) bt = Qt[--qt];
                  bt && (Kt.source.end = this.zB(bt[3] || bt[2]), Kt.source.end.offset++)
                }
                this.end(tt);
                break
              }
              Qt.push(tt)
            } else Qt.push(tt);
            if (this.tokenizer.endOfFile()) {
              Wt = !0;
              break
            }
          }
          Kt.raws.between = this.spacesAndCommentsFromEnd(Qt), Qt.length ? (Kt.raws.afterName = this.spacesAndCommentsFromStart(Qt), this.raw(Kt, "params", Qt), Wt && (tt = Qt[Qt.length - 1], Kt.source.end = this.zB(tt[3] || tt[2]), Kt.source.end.offset++, this.spaces = Kt.raws.between, Kt.raws.between = "")) : (Kt.raws.afterName = "", Kt.params = ""), Dt && (Kt.nodes = [], this.current = Kt)
        }
        checkMissedSemicolon(tt) {
          let jt = this.colon(tt);
          if (!1 === jt) return;
          let bt, dt = 0;
          for (let qt = jt - 1; qt >= 0 && (bt = tt[qt], "space" === bt[0] || (dt += 1, 2 !== dt)); qt--);
          throw this.input.error("Missed semicolon", "word" === bt[0] ? bt[3] + 1 : bt[2])
        }
        colon(tt) {
          let jt, bt, dt, qt = 0;
          for (let [Kt, Wt] of tt.entries()) {
            if (jt = Wt, bt = jt[0], "(" === bt && (qt += 1), ")" === bt && (qt -= 1), 0 === qt && ":" === bt) {
              if (dt) {
                if ("word" === dt[0] && "progid" === dt[1]) continue;
                return Kt
              }
              this.doubleColon(jt)
            }
            dt = jt
          }
          return !1
        }
        comment(tt) {
          let jt = new bt;
          this.init(jt, tt[2]), jt.source.end = this.zB(tt[3] || tt[2]), jt.source.end.offset++;
          let dt = tt[1].slice(2, -2);
          if (/^\s*$/.test(dt)) jt.text = "", jt.raws.left = dt, jt.raws.right = "";
          else {
            let tt = dt.match(/^(\s*)([^]*\S)(\s*)$/);
            jt.text = tt[2], jt.raws.left = tt[1], jt.raws.right = tt[3]
          }
        }
        createTokenizer() {
          this.tokenizer = jt(this.input)
        }
        decl(jt, bt) {
          let dt = new tt;
          this.init(dt, jt[0][2]);
          let qt, Kt = jt[jt.length - 1];
          for (";" === Kt[0] && (this.semicolon = !0, jt.pop()), dt.source.end = this.zB(Kt[3] || Kt[2] || function(tt) {
              for (let jt = tt.length - 1; jt >= 0; jt--) {
                let bt = tt[jt],
                  dt = bt[3] || bt[2];
                if (dt) return dt
              }
            }(jt)), dt.source.end.offset++;
            "word" !== jt[0][0];) 1 === jt.length && this.unknownWord(jt), dt.raws.before += jt.shift()[1];
          for (dt.source.start = this.zB(jt[0][2]), dt.prop = ""; jt.length;) {
            let tt = jt[0][0];
            if (":" === tt || "space" === tt || "comment" === tt) break;
            dt.prop += jt.shift()[1]
          }
          for (dt.raws.between = ""; jt.length;) {
            if (qt = jt.shift(), ":" === qt[0]) {
              dt.raws.between += qt[1];
              break
            }
            "word" === qt[0] && /\w/.test(qt[1]) && this.unknownWord([qt]), dt.raws.between += qt[1]
          }
          "_" !== dt.prop[0] && "*" !== dt.prop[0] || (dt.raws.before += dt.prop[0], dt.prop = dt.prop.slice(1));
          let Wt, Dt = [];
          for (; jt.length && (Wt = jt[0][0], "space" === Wt || "comment" === Wt);) Dt.push(jt.shift());
          this.precheckMissedSemicolon(jt);
          for (let tt = jt.length - 1; tt >= 0; tt--) {
            if (qt = jt[tt], "!important" === qt[1].toLowerCase()) {
              dt.important = !0;
              let bt = this.stringFrom(jt, tt);
              bt = this.spacesFromEnd(jt) + bt, " !important" !== bt && (dt.raws.important = bt);
              break
            }
            if ("important" === qt[1].toLowerCase()) {
              let bt = jt.slice(0),
                qt = "";
              for (let jt = tt; jt > 0; jt--) {
                let tt = bt[jt][0];
                if (0 === qt.trim().indexOf("!") && "space" !== tt) break;
                qt = bt.pop()[1] + qt
              }
              0 === qt.trim().indexOf("!") && (dt.important = !0, dt.raws.important = qt, jt = bt)
            }
            if ("space" !== qt[0] && "comment" !== qt[0]) break
          }
          jt.some((tt => "space" !== tt[0] && "comment" !== tt[0])) && (dt.raws.between += Dt.map((tt => tt[1])).join(""), Dt = []), this.raw(dt, "value", Dt.concat(jt), bt), dt.value.includes(":") && !bt && this.checkMissedSemicolon(jt)
        }
        doubleColon(tt) {
          throw this.input.error("Double colon", {
            offset: tt[2]
          }, {
            offset: tt[2] + tt[1].length
          })
        }
        emptyRule(tt) {
          let jt = new Kt;
          this.init(jt, tt[2]), jt.selector = "", jt.raws.between = "", this.current = jt
        }
        end(tt) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zB(tt[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(tt)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zB(this.tokenizer.position())
        }
        freeSemicolon(tt) {
          if (this.spaces += tt[1], this.current.nodes) {
            let tt = this.current.nodes[this.current.nodes.length - 1];
            tt && "rule" === tt.type && !tt.raws.ownSemicolon && (tt.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zB(tt) {
          let jt = this.input.fromOffset(tt);
          return {
            column: jt.col,
            line: jt.line,
            offset: tt
          }
        }
        init(tt, jt) {
          this.current.push(tt), tt.source = {
            input: this.input,
            start: this.zB(jt)
          }, tt.raws.before = this.spaces, this.spaces = "", "comment" !== tt.type && (this.semicolon = !1)
        }
        other(tt) {
          let jt = !1,
            bt = null,
            dt = !1,
            qt = null,
            Kt = [],
            Wt = tt[1].startsWith("--"),
            Dt = [],
            Qt = tt;
          for (; Qt;) {
            if (bt = Qt[0], Dt.push(Qt), "(" === bt || "[" === bt) qt || (qt = Qt), Kt.push("(" === bt ? ")" : "]");
            else if (Wt && dt && "{" === bt) qt || (qt = Qt), Kt.push("}");
            else if (0 === Kt.length) {
              if (";" === bt) {
                if (dt) return void this.decl(Dt, Wt);
                break
              }
              if ("{" === bt) return void this.rule(Dt);
              if ("}" === bt) {
                this.tokenizer.back(Dt.pop()), jt = !0;
                break
              }
              ":" === bt && (dt = !0)
            } else bt === Kt[Kt.length - 1] && (Kt.pop(), 0 === Kt.length && (qt = null));
            Qt = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (jt = !0), Kt.length > 0 && this.unclosedBracket(qt), jt && dt) {
            if (!Wt)
              for (; Dt.length && (Qt = Dt[Dt.length - 1][0], "space" === Qt || "comment" === Qt);) this.tokenizer.back(Dt.pop());
            this.decl(Dt, Wt)
          } else this.unknownWord(Dt)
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
        raw(tt, jt, bt, dt) {
          let qt, Kt, Dt, Qt, Ct = bt.length,
            Jt = "",
            Vt = !0;
          for (let pt = 0; pt < Ct; pt += 1) qt = bt[pt], Kt = qt[0], "space" !== Kt || pt !== Ct - 1 || dt ? "comment" === Kt ? (Qt = bt[pt - 1] ? bt[pt - 1][0] : "empty", Dt = bt[pt + 1] ? bt[pt + 1][0] : "empty", Wt[Qt] || Wt[Dt] || "," === Jt.slice(-1) ? Vt = !1 : Jt += qt[1]) : Jt += qt[1] : Vt = !1;
          if (!Vt) {
            let dt = bt.reduce(((tt, jt) => tt + jt[1]), "");
            tt.raws[jt] = {
              raw: dt,
              value: Jt
            }
          }
          tt[jt] = Jt
        }
        rule(tt) {
          tt.pop();
          let jt = new Kt;
          this.init(jt, tt[0][2]), jt.raws.between = this.spacesAndCommentsFromEnd(tt), this.raw(jt, "selector", tt), this.current = jt
        }
        spacesAndCommentsFromEnd(tt) {
          let jt, bt = "";
          for (; tt.length && (jt = tt[tt.length - 1][0], "space" === jt || "comment" === jt);) bt = tt.pop()[1] + bt;
          return bt
        }
        spacesAndCommentsFromStart(tt) {
          let jt, bt = "";
          for (; tt.length && (jt = tt[0][0], "space" === jt || "comment" === jt);) bt += tt.shift()[1];
          return bt
        }
        spacesFromEnd(tt) {
          let jt, bt = "";
          for (; tt.length && (jt = tt[tt.length - 1][0], "space" === jt);) bt = tt.pop()[1] + bt;
          return bt
        }
        stringFrom(tt, jt) {
          let bt = "";
          for (let dt = jt; dt < tt.length; dt++) bt += tt[dt][1];
          return tt.splice(jt, tt.length - jt), bt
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
        unnamedAtrule(tt, jt) {
          throw this.input.error("At-rule without name", {
            offset: jt[2]
          }, {
            offset: jt[2] + jt[1].length
          })
        }
      }
    }

    function Eq() {
      if (Vq) return Jq;
      Vq = 1;
      let tt = eq(),
        jt = Xq(),
        bt = cq();

      function dt(tt, dt) {
        let qt = new bt(tt, dt),
          Kt = new jt(qt);
        try {
          Kt.parse()
        } catch (Wt) {
          throw Wt
        }
        return Kt.root
      }
      return Jq = dt, dt.default = dt, tt.registerParse(dt), Jq
    }

    function Fq() {
      if (Iq) return pq;
      Iq = 1;
      let {
        isClean: tt,
        my: jt
      } = Yq(), bt = sq(), dt = vq(), qt = eq(), Kt = Uq(), Wt = (Gq(), hq()), Dt = Eq(), Qt = Pq();
      const Ct = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Jt = {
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
        Vt = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function pt(tt) {
        return "object" === typeof tt && "function" === typeof tt.then
      }

      function It(tt) {
        let jt = !1,
          bt = Ct[tt.type];
        return "decl" === tt.type ? jt = tt.prop.toLowerCase() : "atrule" === tt.type && (jt = tt.name.toLowerCase()), jt && tt.append ? [bt, bt + "-" + jt, 0, bt + "Exit", bt + "Exit-" + jt] : jt ? [bt, bt + "-" + jt, bt + "Exit", bt + "Exit-" + jt] : tt.append ? [bt, 0, bt + "Exit"] : [bt, bt + "Exit"]
      }

      function Tt(tt) {
        let jt;
        return jt = "document" === tt.type ? ["Document", 0, "DocumentExit"] : "root" === tt.type ? ["Root", 0, "RootExit"] : It(tt), {
          eventIndex: 0,
          events: jt,
          iterator: 0,
          node: tt,
          visitorIndex: 0,
          visitors: []
        }
      }

      function nt(jt) {
        return jt[tt] = !1, jt.nodes && jt.nodes.forEach((tt => nt(tt))), jt
      }
      let ot = {};
      class rt {
        constructor(tt, bt, dt) {
          let Kt;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof bt || null === bt || "root" !== bt.type && "document" !== bt.type)
            if (bt instanceof rt || bt instanceof Wt) Kt = nt(bt.root), bt.map && ("undefined" === typeof dt.map && (dt.map = {}), dt.map.inline || (dt.map.inline = !1), dt.map.prev = bt.map);
            else {
              let tt = Dt;
              dt.syntax && (tt = dt.syntax.parse), dt.parser && (tt = dt.parser), tt.parse && (tt = tt.parse);
              try {
                Kt = tt(bt, dt)
              } catch (Qt) {
                this.processed = !0, this.error = Qt
              }
              Kt && !Kt[jt] && qt.rebuild(Kt)
            }
          else Kt = nt(bt);
          this.result = new Wt(tt, Kt, dt), this.helpers = {
            ...ot,
            postcss: ot,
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
        handleError(tt, jt) {
          let bt = this.result.lastPlugin;
          try {
            jt && jt.addToError(tt), this.error = tt, "CssSyntaxError" !== tt.name || tt.plugin ? bt.postcssVersion : (tt.plugin = bt.postcssPlugin, tt.setMessage())
          } catch (dt) {
            console && console.error && console.error(dt)
          }
          return tt
        }
        prepareVisitors() {
          this.listeners = {};
          let tt = (tt, jt, bt) => {
            this.listeners[jt] || (this.listeners[jt] = []), this.listeners[jt].push([tt, bt])
          };
          for (let jt of this.plugins)
            if ("object" === typeof jt)
              for (let bt in jt) {
                if (!Jt[bt] && /^[A-Z]/.test(bt)) throw new Error(`Unknown event ${bt} in ${jt.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Vt[bt])
                  if ("object" === typeof jt[bt])
                    for (let dt in jt[bt]) tt(jt, "*" === dt ? bt : bt + "-" + dt.toLowerCase(), jt[bt][dt]);
                  else "function" === typeof jt[bt] && tt(jt, bt, jt[bt])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let tt = 0; tt < this.plugins.length; tt++) {
            let bt = this.plugins[tt],
              dt = this.runOnRoot(bt);
            if (pt(dt)) try {
              await dt
            } catch (jt) {
              throw this.handleError(jt)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jt = this.result.root;
            for (; !jt[tt];) {
              jt[tt] = !0;
              let dt = [Tt(jt)];
              for (; dt.length > 0;) {
                let tt = this.visitTick(dt);
                if (pt(tt)) try {
                  await tt
                } catch (bt) {
                  let tt = dt[dt.length - 1].node;
                  throw this.handleError(bt, tt)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [tt, dt] of this.listeners.OnceExit) {
                this.result.lastPlugin = tt;
                try {
                  if ("document" === jt.type) {
                    let tt = jt.nodes.map((tt => dt(tt, this.helpers)));
                    await Promise.all(tt)
                  } else await dt(jt, this.helpers)
                } catch (bt) {
                  throw this.handleError(bt)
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
                let jt = this.result.root.nodes.map((jt => tt.Once(jt, this.helpers)));
                return pt(jt[0]) ? Promise.all(jt) : jt
              }
              return tt.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof tt) return tt(this.result.root, this.result)
          } catch (jt) {
            throw this.handleError(jt)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let tt = this.result.opts,
            jt = dt;
          tt.syntax && (jt = tt.syntax.stringify), tt.stringifier && (jt = tt.stringifier), jt.stringify && (jt = jt.stringify);
          let qt = new bt(jt, this.result.root, this.result.opts).generate();
          return this.result.css = qt[0], this.result.map = qt[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let tt of this.plugins) {
            if (pt(this.runOnRoot(tt))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jt = this.result.root;
            for (; !jt[tt];) jt[tt] = !0, this.walkSync(jt);
            if (this.listeners.OnceExit)
              if ("document" === jt.type)
                for (let tt of jt.nodes) this.visitSync(this.listeners.OnceExit, tt);
              else this.visitSync(this.listeners.OnceExit, jt)
          }
          return this.result
        }
        then(tt, jt) {
          return this.async().then(tt, jt)
        }
        toString() {
          return this.css
        }
        visitSync(tt, jt) {
          for (let [dt, qt] of tt) {
            let tt;
            this.result.lastPlugin = dt;
            try {
              tt = qt(jt, this.helpers)
            } catch (bt) {
              throw this.handleError(bt, jt.proxyOf)
            }
            if ("root" !== jt.type && "document" !== jt.type && !jt.parent) return !0;
            if (pt(tt)) throw this.getAsyncError()
          }
        }
        visitTick(jt) {
          let bt = jt[jt.length - 1],
            {
              node: dt,
              visitors: qt
            } = bt;
          if ("root" !== dt.type && "document" !== dt.type && !dt.parent) return void jt.pop();
          if (qt.length > 0 && bt.visitorIndex < qt.length) {
            let [tt, jt] = qt[bt.visitorIndex];
            bt.visitorIndex += 1, bt.visitorIndex === qt.length && (bt.visitors = [], bt.visitorIndex = 0), this.result.lastPlugin = tt;
            try {
              return jt(dt.toProxy(), this.helpers)
            } catch (Wt) {
              throw this.handleError(Wt, dt)
            }
          }
          if (0 !== bt.iterator) {
            let qt, Kt = bt.iterator;
            for (; qt = dt.nodes[dt.indexes[Kt]];)
              if (dt.indexes[Kt] += 1, !qt[tt]) return qt[tt] = !0, void jt.push(Tt(qt));
            bt.iterator = 0, delete dt.indexes[Kt]
          }
          let Kt = bt.events;
          for (; bt.eventIndex < Kt.length;) {
            let jt = Kt[bt.eventIndex];
            if (bt.eventIndex += 1, 0 === jt) return void(dt.nodes && dt.nodes.length && (dt[tt] = !0, bt.iterator = dt.getIterator()));
            if (this.listeners[jt]) return void(bt.visitors = this.listeners[jt])
          }
          jt.pop()
        }
        walkSync(jt) {
          jt[tt] = !0;
          let bt = It(jt);
          for (let dt of bt)
            if (0 === dt) jt.nodes && jt.each((jt => {
              jt[tt] || this.walkSync(jt)
            }));
            else {
              let tt = this.listeners[dt];
              if (tt && this.visitSync(tt, jt.toProxy())) return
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
      return rt.registerPostcss = tt => {
        ot = tt
      }, pq = rt, rt.default = rt, Qt.registerLazyResult(rt), Kt.registerLazyResult(rt), pq
    }

    function yq() {
      if (rq) return oq;
      rq = 1;
      let tt = function() {
          if (nq) return Tq;
          nq = 1;
          let tt = sq(),
            jt = vq(),
            bt = (Gq(), Eq());
          const dt = hq();
          class qt {
            constructor(bt, qt, Kt) {
              let Wt;
              qt = qt.toString(), this.stringified = !1, this._processor = bt, this._css = qt, this._opts = Kt, this._map = void 0;
              let Dt = jt;
              this.result = new dt(this._processor, Wt, this._opts), this.result.css = qt;
              let Qt = this;
              Object.defineProperty(this.result, "root", {
                get: () => Qt.root
              });
              let Ct = new tt(Dt, Wt, this._opts, qt);
              if (Ct.isMap()) {
                let [tt, jt] = Ct.generate();
                tt && (this.result.css = tt), jt && (this.result.map = jt)
              } else Ct.clearAnnotation(), this.result.css = Ct.css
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
            then(tt, jt) {
              return this.async().then(tt, jt)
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
              let tt, jt = bt;
              try {
                tt = jt(this._css, this._opts)
              } catch (dt) {
                this.error = dt
              }
              if (this.error) throw this.error;
              return this._root = tt, tt
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Tq = qt, qt.default = qt, Tq
        }(),
        jt = Fq(),
        bt = Uq(),
        dt = Pq();
      class qt {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(tt)
        }
        normalize(tt) {
          let jt = [];
          for (let bt of tt)
            if (!0 === bt.postcss ? bt = bt() : bt.postcss && (bt = bt.postcss), "object" === typeof bt && Array.isArray(bt.plugins)) jt = jt.concat(bt.plugins);
            else if ("object" === typeof bt && bt.postcssPlugin) jt.push(bt);
          else if ("function" === typeof bt) jt.push(bt);
          else {
            if ("object" !== typeof bt || !bt.parse && !bt.stringify) throw new Error(bt + " is not a PostCSS plugin")
          }
          return jt
        }
        process(bt) {
          let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || dt.parser || dt.stringifier || dt.syntax ? new jt(this, bt, dt) : new tt(this, bt, dt)
        }
        use(tt) {
          return this.plugins = this.plugins.concat(this.normalize([tt])), this
        }
      }
      return oq = qt, qt.default = qt, dt.registerProcessor(qt), bt.registerProcessor(qt), oq
    }
    const Lq = Vd(function() {
      if (lq) return zq;
      lq = 1;
      let tt = zd(),
        jt = Sq(),
        bt = Fq(),
        dt = eq(),
        qt = yq(),
        Kt = vq(),
        Wt = function() {
          if (Rq) return iq;
          Rq = 1;
          let tt = Sq(),
            jt = Hq(),
            bt = mq(),
            dt = Zq(),
            qt = cq(),
            Kt = Pq(),
            Wt = gq();

          function Dt(Qt, Ct) {
            if (Array.isArray(Qt)) return Qt.map((tt => Dt(tt)));
            let {
              inputs: Jt,
              ...Vt
            } = Qt;
            if (Jt) {
              Ct = [];
              for (let tt of Jt) {
                let bt = {
                  ...tt,
                  __proto__: qt.prototype
                };
                bt.map && (bt.map = {
                  ...bt.map,
                  __proto__: jt.prototype
                }), Ct.push(bt)
              }
            }
            if (Vt.nodes && (Vt.nodes = Qt.nodes.map((tt => Dt(tt, Ct)))), Vt.source) {
              let {
                inputId: tt,
                ...jt
              } = Vt.source;
              Vt.source = jt, null != tt && (Vt.source.input = Ct[tt])
            }
            if ("root" === Vt.type) return new Kt(Vt);
            if ("decl" === Vt.type) return new tt(Vt);
            if ("rule" === Vt.type) return new Wt(Vt);
            if ("comment" === Vt.type) return new bt(Vt);
            if ("atrule" === Vt.type) return new dt(Vt);
            throw new Error("Unknown node type: " + Qt.type)
          }
          return iq = Dt, Dt.default = Dt, iq
        }(),
        Dt = Uq(),
        Qt = xq(),
        Ct = mq(),
        Jt = Zq(),
        Vt = hq(),
        pt = cq(),
        It = Eq(),
        Tt = uq(),
        nt = gq(),
        ot = Pq(),
        rt = Oq();

      function it() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return 1 === jt.length && Array.isArray(jt[0]) && (jt = jt[0]), new qt(jt)
      }
      return it.plugin = function(tt, jt) {
        let bt, dt = !1;

        function Kt() {
          console && console.warn && !dt && (dt = !0, console.warn(tt + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let bt = jt(...arguments);
          return bt.postcssPlugin = tt, bt.postcssVersion = (new qt).version, bt
        }
        return Object.defineProperty(Kt, "postcss", {
          get: () => (bt || (bt = Kt()), bt)
        }), Kt.process = function(tt, jt, bt) {
          return it([Kt(bt)]).process(tt, jt)
        }, Kt
      }, it.stringify = Kt, it.parse = It, it.fromJSON = Wt, it.list = Tt, it.comment = tt => new Ct(tt), it.atRule = tt => new Jt(tt), it.decl = tt => new jt(tt), it.rule = tt => new nt(tt), it.root = tt => new ot(tt), it.document = tt => new Dt(tt), it.CssSyntaxError = tt, it.Declaration = jt, it.pE = dt, it.Processor = qt, it.Document = Dt, it.Comment = Ct, it.Warning = Qt, it.AtRule = Jt, it.Result = Vt, it.Input = pt, it.Rule = nt, it.Root = ot, it.Node = rt, bt.registerPostcss(it), zq = it, it.default = it, zq
    }());
    Lq.stringify, Lq.fromJSON, Lq.plugin, Lq.parse, Lq.list, Lq.document, Lq.comment, Lq.atRule, Lq.rule, Lq.decl, Lq.root, Lq.CssSyntaxError, Lq.Declaration, Lq.pE, Lq.Processor, Lq.Document, Lq.Comment, Lq.Warning, Lq.AtRule, Lq.Result, Lq.Input, Lq.Rule, Lq.Root, Lq.Node;
    var kq = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(kq || {});

    function fq(tt) {
      const jt = [];
      for (const bt in tt) {
        const dt = tt[bt];
        if ("string" !== typeof dt) continue;
        const qt = bK(bt);
        jt.push(`${qt}: ${dt};`)
      }
      return jt.join(" ")
    }
    const wq = /-([a-z])/g,
      Aq = /^--[a-zA-Z0-9-]+$/,
      tK = tt => Aq.test(tt) ? tt : tt.replace(wq, ((tt, jt) => jt ? jt.toUpperCase() : "")),
      jK = /\B([A-Z])/g,
      bK = tt => tt.replace(jK, "-$1").toLowerCase();
    class dK {
      constructor() {
        Dd(this, "parentElement", null), Dd(this, "parentNode", null), Dd(this, "ownerDocument"), Dd(this, "firstChild", null), Dd(this, "lastChild", null), Dd(this, "previousSibling", null), Dd(this, "nextSibling", null), Dd(this, "ELEMENT_NODE", 1), Dd(this, "TEXT_NODE", 3), Dd(this, "nodeType"), Dd(this, "nodeName"), Dd(this, "RRNodeType")
      }
      get childNodes() {
        const tt = [];
        let jt = this.firstChild;
        for (; jt;) tt.push(jt), jt = jt.nextSibling;
        return tt
      }
      contains(tt) {
        if (!(tt instanceof dK)) return !1;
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
      insertBefore(tt, jt) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(tt) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class qK extends dK {
      constructor() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        super(jt), Dd(this, "nodeType", 9), Dd(this, "nodeName", "#document"), Dd(this, "compatMode", "CSS1Compat"), Dd(this, "RRNodeType", kq.Document), Dd(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((tt => tt.RRNodeType === kq.Element && "HTML" === tt.tagName)) || null
      }
      get body() {
        var tt;
        return (null == (tt = this.documentElement) ? void 0 : tt.childNodes.find((tt => tt.RRNodeType === kq.Element && "BODY" === tt.tagName))) || null
      }
      get head() {
        var tt;
        return (null == (tt = this.documentElement) ? void 0 : tt.childNodes.find((tt => tt.RRNodeType === kq.Element && "HEAD" === tt.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(tt) {
        const jt = tt.RRNodeType;
        if ((jt === kq.Element || jt === kq.DocumentType) && this.childNodes.some((tt => tt.RRNodeType === jt))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${jt===kq.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const bt = pK(this, tt);
        return bt.parentElement = null, bt
      }
      insertBefore(tt, jt) {
        const bt = tt.RRNodeType;
        if ((bt === kq.Element || bt === kq.DocumentType) && this.childNodes.some((tt => tt.RRNodeType === bt))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${bt===kq.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const dt = IK(this, tt, jt);
        return dt.parentElement = null, dt
      }
      removeChild(tt) {
        return TK(this, tt)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(tt) {
        let jt;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === tt ? jt = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === tt && (jt = "-//W3C//DTD HTML 4.0 Transitional//EN"), jt) {
          const tt = this.createDocumentType("html", jt, "");
          this.open(), this.appendChild(tt)
        }
      }
      createDocument(tt, jt, bt) {
        return new qK
      }
      createDocumentType(tt, jt, bt) {
        const dt = new KK(tt, jt, bt);
        return dt.ownerDocument = this, dt
      }
      createElement(tt) {
        const jt = new WK(tt);
        return jt.ownerDocument = this, jt
      }
      createElementNS(tt, jt) {
        return this.createElement(jt)
      }
      createTextNode(tt) {
        const jt = new QK(tt);
        return jt.ownerDocument = this, jt
      }
      createComment(tt) {
        const jt = new CK(tt);
        return jt.ownerDocument = this, jt
      }
      createCDATASection(tt) {
        const jt = new JK(tt);
        return jt.ownerDocument = this, jt
      }
      toString() {
        return "RRDocument"
      }
    }
    class KK extends dK {
      constructor(tt, jt, bt) {
        super(), Dd(this, "nodeType", 10), Dd(this, "RRNodeType", kq.DocumentType), Dd(this, "name"), Dd(this, "publicId"), Dd(this, "systemId"), Dd(this, "textContent", null), this.name = tt, this.publicId = jt, this.systemId = bt, this.nodeName = tt
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class WK extends dK {
      constructor(tt) {
        super(), Dd(this, "nodeType", 1), Dd(this, "RRNodeType", kq.Element), Dd(this, "tagName"), Dd(this, "attributes", {}), Dd(this, "shadowRoot", null), Dd(this, "scrollLeft"), Dd(this, "scrollTop"), this.tagName = tt.toUpperCase(), this.nodeName = tt.toUpperCase()
      }
      get textContent() {
        let tt = "";
        return this.childNodes.forEach((jt => tt += jt.textContent)), tt
      }
      set textContent(tt) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(tt))
      }
      get classList() {
        return new VK(this.attributes.class, (tt => {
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
            const jt = {},
              bt = /:(.+)/;
            return tt.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(tt) {
              if (tt) {
                const dt = tt.split(bt);
                dt.length > 1 && (jt[tK(dt[0].trim())] = dt[1].trim())
              }
            })), jt
          }(this.attributes.style) : {},
          jt = /\B([A-Z])/g;
        return tt.setProperty = (bt, dt, qt) => {
          if (jt.test(bt)) return;
          const Kt = tK(bt);
          dt ? tt[Kt] = dt : delete tt[Kt], "important" === qt && (tt[Kt] += " !important"), this.attributes.style = fq(tt)
        }, tt.removeProperty = bt => {
          if (jt.test(bt)) return "";
          const dt = tK(bt),
            qt = tt[dt] || "";
          return delete tt[dt], this.attributes.style = fq(tt), qt
        }, tt
      }
      getAttribute(tt) {
        return void 0 === this.attributes[tt] ? null : this.attributes[tt]
      }
      setAttribute(tt, jt) {
        this.attributes[tt] = jt
      }
      setAttributeNS(tt, jt, bt) {
        this.setAttribute(jt, bt)
      }
      removeAttribute(tt) {
        delete this.attributes[tt]
      }
      appendChild(tt) {
        return pK(this, tt)
      }
      insertBefore(tt, jt) {
        return IK(this, tt, jt)
      }
      removeChild(tt) {
        return TK(this, tt)
      }
      attachShadow(tt) {
        const jt = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = jt, jt
      }
      dispatchEvent(tt) {
        return !0
      }
      toString() {
        let tt = "";
        for (const jt in this.attributes) tt += `${jt}="${this.attributes[jt]}" `;
        return `${this.tagName} ${tt}`
      }
    }
    class DK extends WK {
      constructor() {
        super(...arguments), Dd(this, "currentTime"), Dd(this, "volume"), Dd(this, "paused"), Dd(this, "muted"), Dd(this, "playbackRate"), Dd(this, "loop")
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
    class aK extends WK {
      constructor() {
        super(...arguments), Dd(this, "tagName", "DIALOG"), Dd(this, "nodeName", "DIALOG")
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
    class QK extends dK {
      constructor(tt) {
        super(), Dd(this, "nodeType", 3), Dd(this, "nodeName", "#text"), Dd(this, "RRNodeType", kq.Text), Dd(this, "data"), this.data = tt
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
    class CK extends dK {
      constructor(tt) {
        super(), Dd(this, "nodeType", 8), Dd(this, "nodeName", "#comment"), Dd(this, "RRNodeType", kq.Comment), Dd(this, "data"), this.data = tt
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
    class JK extends dK {
      constructor(tt) {
        super(), Dd(this, "nodeName", "#cdata-section"), Dd(this, "nodeType", 4), Dd(this, "RRNodeType", kq.CDATA), Dd(this, "data"), this.data = tt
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
    class VK {
      constructor(tt, jt) {
        var bt = this;
        if (Dd(this, "onChange"), Dd(this, "classes", []), Dd(this, "add", (function() {
            for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
            for (const qt of jt) {
              const tt = String(qt);
              bt.classes.indexOf(tt) >= 0 || bt.classes.push(tt)
            }
            bt.onChange && bt.onChange(bt.classes.join(" "))
          })), Dd(this, "remove", (function() {
            for (var tt = arguments.length, jt = new Array(tt), dt = 0; dt < tt; dt++) jt[dt] = arguments[dt];
            bt.classes = bt.classes.filter((tt => -1 === jt.indexOf(tt))), bt.onChange && bt.onChange(bt.classes.join(" "))
          })), tt) {
          const jt = tt.trim().split(/\s+/);
          this.classes.push(...jt)
        }
        this.onChange = jt
      }
    }

    function pK(tt, jt) {
      return jt.parentNode && jt.parentNode.removeChild(jt), tt.lastChild ? (tt.lastChild.nextSibling = jt, jt.previousSibling = tt.lastChild) : (tt.firstChild = jt, jt.previousSibling = null), tt.lastChild = jt, jt.nextSibling = null, jt.parentNode = tt, jt.parentElement = tt, jt.ownerDocument = tt.ownerDocument, jt
    }

    function IK(tt, jt, bt) {
      if (!bt) return pK(tt, jt);
      if (bt.parentNode !== tt) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return jt === bt || (jt.parentNode && jt.parentNode.removeChild(jt), jt.previousSibling = bt.previousSibling, bt.previousSibling = jt, jt.nextSibling = bt, jt.previousSibling ? jt.previousSibling.nextSibling = jt : tt.firstChild = jt, jt.parentElement = tt, jt.parentNode = tt, jt.ownerDocument = tt.ownerDocument), jt
    }

    function TK(tt, jt) {
      if (jt.parentNode !== tt) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return jt.previousSibling ? jt.previousSibling.nextSibling = jt.nextSibling : tt.firstChild = jt.nextSibling, jt.nextSibling ? jt.nextSibling.previousSibling = jt.previousSibling : tt.lastChild = jt.previousSibling, jt.previousSibling = null, jt.nextSibling = null, jt.parentElement = null, jt.parentNode = null, jt
    }
    var nK = (tt => (tt[tt.PLACEHOLDER = 0] = "PLACEHOLDER", tt[tt.ELEMENT_NODE = 1] = "ELEMENT_NODE", tt[tt.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", tt[tt.TEXT_NODE = 3] = "TEXT_NODE", tt[tt.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", tt[tt.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", tt[tt.ENTITY_NODE = 6] = "ENTITY_NODE", tt[tt.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", tt[tt.COMMENT_NODE = 8] = "COMMENT_NODE", tt[tt.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", tt[tt.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", tt[tt.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", tt))(nK || {});
    const oK = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      rK = {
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
    let iK = null;

    function RK(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt.mirror || jt.ownerDocument.mirror;
      tt = function(tt, jt, bt, dt) {
          var qt;
          bt.afterAppend && !iK && (iK = new WeakSet, setTimeout((() => {
            iK = null
          }), 0));
          if (!BK(tt, jt)) {
            const Kt = lK(jt, bt.mirror, dt);
            null == (qt = tt.parentNode) || qt.replaceChild(Kt, tt), tt = Kt
          }
          switch (jt.RRNodeType) {
            case kq.Document:
              if (!YK(tt, jt, bt.mirror, dt)) {
                const qt = dt.getMeta(jt);
                qt && (bt.mirror.removeNodeFromMap(tt), tt.close(), tt.open(), bt.mirror.add(tt, qt), null == iK || iK.add(tt))
              }
              break;
            case kq.Element: {
              const qt = tt,
                Kt = jt;
              switch (Kt.tagName) {
                case "IFRAME": {
                  const qt = tt.contentDocument;
                  if (!qt) break;
                  RK(qt, jt.contentDocument, bt, dt);
                  break
                }
              }
              Kt.shadowRoot && (qt.shadowRoot || qt.attachShadow({
                  mode: "open"
                }), zK(qt.shadowRoot, Kt.shadowRoot, bt, dt)),
                function(tt, jt, bt) {
                  const dt = tt.attributes,
                    qt = jt.attributes;
                  for (const Wt in qt) {
                    const dt = qt[Wt],
                      Dt = bt.getMeta(jt);
                    if ((null == Dt ? void 0 : Dt.isSVG) && oK[Wt]) tt.setAttributeNS(oK[Wt], Wt, dt);
                    else if ("CANVAS" === jt.tagName && "rr_dataURL" === Wt) {
                      const jt = document.createElement("img");
                      jt.src = dt, jt.onload = () => {
                        const bt = tt.getContext("2d");
                        bt && bt.drawImage(jt, 0, 0, jt.width, jt.height)
                      }
                    } else {
                      if ("IFRAME" === jt.tagName && "srcdoc" === Wt) continue;
                      try {
                        tt.setAttribute(Wt, dt)
                      } catch (Kt) {
                        console.warn(Kt)
                      }
                    }
                  }
                  for (const {
                      name: Wt
                    }
                    of Array.from(dt)) Wt in qt || tt.removeAttribute(Wt);
                  jt.scrollLeft && (tt.scrollLeft = jt.scrollLeft), jt.scrollTop && (tt.scrollTop = jt.scrollTop)
                }(qt, Kt, dt);
              break
            }
          }
          return tt
        }(tt, jt, bt, dt), zK(tt, jt, bt, dt),
        function(tt, jt, bt) {
          var dt;
          switch (jt.RRNodeType) {
            case kq.Document: {
              const tt = jt.scrollData;
              tt && bt.applyScroll(tt, !0);
              break
            }
            case kq.Element: {
              const dt = tt,
                Kt = jt;
              switch (Kt.scrollData && bt.applyScroll(Kt.scrollData, !0), Kt.inputData && bt.applyInput(Kt.inputData), Kt.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const jt = tt,
                    bt = Kt;
                  void 0 !== bt.paused && (bt.paused ? jt.pause() : jt.play()), void 0 !== bt.muted && (jt.muted = bt.muted), void 0 !== bt.volume && (jt.volume = bt.volume), void 0 !== bt.currentTime && (jt.currentTime = bt.currentTime), void 0 !== bt.playbackRate && (jt.playbackRate = bt.playbackRate), void 0 !== bt.loop && (jt.loop = bt.loop);
                  break
                }
                case "CANVAS": {
                  const qt = jt;
                  if (null !== qt.rr_dataURL) {
                    const tt = document.createElement("img");
                    tt.onload = () => {
                      const jt = dt.getContext("2d");
                      jt && jt.drawImage(tt, 0, 0, tt.width, tt.height)
                    }, tt.src = qt.rr_dataURL
                  }
                  qt.canvasMutations.forEach((jt => bt.applyCanvas(jt.event, jt.mutation, tt)));
                  break
                }
                case "STYLE": {
                  const tt = dt.sheet;
                  tt && jt.rules.forEach((jt => bt.applyStyleSheetMutation(jt, tt)));
                  break
                }
                case "DIALOG": {
                  const tt = dt,
                    jt = Kt,
                    bt = tt.open,
                    Wt = tt.matches("dialog:modal"),
                    Dt = jt.open,
                    Qt = jt.isModal,
                    Ct = Wt !== Qt,
                    Jt = bt !== Dt;
                  if ((Ct || bt && Jt) && tt.close(), Dt && (Jt || Ct)) try {
                    Qt ? tt.showModal() : tt.show()
                  } catch (qt) {
                    console.warn(qt)
                  }
                  break
                }
              }
              break
            }
            case kq.Text:
            case kq.Comment:
            case kq.CDATA:
              tt.textContent !== jt.data && (tt.textContent = jt.data)
          }(null == iK ? void 0 : iK.has(tt)) && (iK.delete(tt), null == (dt = bt.afterAppend) || dt.call(bt, tt, bt.mirror.getId(tt)))
        }(tt, jt, bt)
    }

    function zK(tt, jt, bt, dt) {
      const qt = Array.from(tt.childNodes),
        Kt = jt.childNodes;
      if (0 === qt.length && 0 === Kt.length) return;
      let Wt, Dt, Qt = 0,
        Ct = qt.length - 1,
        Jt = 0,
        Vt = Kt.length - 1,
        pt = qt[Qt],
        It = qt[Ct],
        Tt = Kt[Jt],
        nt = Kt[Vt];
      for (; Qt <= Ct && Jt <= Vt;)
        if (void 0 === pt) pt = qt[++Qt];
        else if (void 0 === It) It = qt[--Ct];
      else if (YK(pt, Tt, bt.mirror, dt)) pt = qt[++Qt], Tt = Kt[++Jt];
      else if (YK(It, nt, bt.mirror, dt)) It = qt[--Ct], nt = Kt[--Vt];
      else if (YK(pt, nt, bt.mirror, dt)) {
        try {
          tt.insertBefore(pt, It.nextSibling)
        } catch (it) {
          console.warn(it)
        }
        pt = qt[++Qt], nt = Kt[--Vt]
      } else if (YK(It, Tt, bt.mirror, dt)) {
        try {
          tt.insertBefore(It, pt)
        } catch (it) {
          console.warn(it)
        }
        It = qt[--Ct], Tt = Kt[++Jt]
      } else {
        if (!Wt) {
          Wt = {};
          for (let tt = Qt; tt <= Ct; tt++) {
            const jt = qt[tt];
            jt && bt.mirror.hasNode(jt) && (Wt[bt.mirror.getId(jt)] = tt)
          }
        }
        Dt = Wt[dt.getId(Tt)];
        const jt = qt[Dt];
        if (void 0 !== Dt && jt && YK(jt, Tt, bt.mirror, dt)) {
          try {
            tt.insertBefore(jt, pt)
          } catch (it) {
            console.warn(it)
          }
          qt[Dt] = void 0
        } else {
          const jt = lK(Tt, bt.mirror, dt);
          "#document" === tt.nodeName && pt && (jt.nodeType === jt.DOCUMENT_TYPE_NODE && pt.nodeType === pt.DOCUMENT_TYPE_NODE || jt.nodeType === jt.ELEMENT_NODE && pt.nodeType === pt.ELEMENT_NODE) && (tt.removeChild(pt), bt.mirror.removeNodeFromMap(pt), pt = qt[++Qt]);
          try {
            tt.insertBefore(jt, pt || null)
          } catch (it) {
            console.warn(it)
          }
        }
        Tt = Kt[++Jt]
      }
      if (Qt > Ct) {
        const jt = Kt[Vt + 1];
        let qt = null;
        for (jt && (qt = bt.mirror.Nqt(dt.getId(jt))); Jt <= Vt; ++Jt) {
          const jt = lK(Kt[Jt], bt.mirror, dt);
          try {
            tt.insertBefore(jt, qt)
          } catch (it) {
            console.warn(it)
          }
        }
      } else if (Jt > Vt)
        for (; Qt <= Ct; Qt++) {
          const jt = qt[Qt];
          if (jt && jt.parentNode === tt) try {
            tt.removeChild(jt), bt.mirror.removeNodeFromMap(jt)
          } catch (it) {
            console.warn(it)
          }
        }
      let ot = tt.firstChild,
        rt = jt.firstChild;
      for (; null !== ot && null !== rt;) RK(ot, rt, bt, dt), ot = ot.nextSibling, rt = rt.nextSibling
    }

    function lK(tt, jt, bt) {
      const dt = bt.getId(tt),
        qt = bt.getMeta(tt);
      let Kt = null;
      if (dt > -1 && (Kt = jt.Nqt(dt)), null !== Kt && BK(Kt, tt)) return Kt;
      switch (tt.RRNodeType) {
        case kq.Document:
          Kt = new Document;
          break;
        case kq.DocumentType:
          Kt = document.implementation.createDocumentType(tt.name, tt.publicId, tt.systemId);
          break;
        case kq.Element: {
          let jt = tt.tagName.toLowerCase();
          jt = rK[jt] || jt, Kt = qt && "isSVG" in qt && (null == qt ? void 0 : qt.isSVG) ? document.createElementNS(oK.svg, jt) : document.createElement(tt.tagName);
          break
        }
        case kq.Text:
          Kt = document.createTextNode(tt.data);
          break;
        case kq.Comment:
          Kt = document.createComment(tt.data);
          break;
        case kq.CDATA:
          Kt = document.createCDATASection(tt.data)
      }
      qt && jt.add(Kt, {
        ...qt
      });
      try {
        null == iK || iK.add(Kt)
      } catch (Wt) {}
      return Kt
    }

    function BK(tt, jt) {
      return tt.nodeType === jt.nodeType && (tt.nodeType !== tt.ELEMENT_NODE || tt.tagName.toUpperCase() === jt.tagName)
    }

    function YK(tt, jt, bt, dt) {
      const qt = bt.getId(tt),
        Kt = dt.getId(jt);
      return -1 !== qt && qt === Kt && BK(tt, jt)
    }
    class NK extends qK {
      constructor(tt) {
        super(), Dd(this, "UNSERIALIZED_STARTING_ID", -2), Dd(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Dd(this, "mirror", new hK), Dd(this, "scrollData", null), tt && (this.mirror = tt)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(tt, jt, bt) {
        return new NK
      }
      createDocumentType(tt, jt, bt) {
        const dt = new vK(tt, jt, bt);
        return dt.ownerDocument = this, dt
      }
      createElement(tt) {
        const jt = tt.toUpperCase();
        let bt;
        switch (jt) {
          case "AUDIO":
          case "VIDEO":
            bt = new SK(jt);
            break;
          case "IFRAME":
            bt = new sK(jt, this.mirror);
            break;
          case "CANVAS":
            bt = new HK(jt);
            break;
          case "STYLE":
            bt = new cK(jt);
            break;
          case "DIALOG":
            bt = new MK(jt);
            break;
          default:
            bt = new OK(jt)
        }
        return bt.ownerDocument = this, bt
      }
      createComment(tt) {
        const jt = new eK(tt);
        return jt.ownerDocument = this, jt
      }
      createCDATASection(tt) {
        const jt = new UK(tt);
        return jt.ownerDocument = this, jt
      }
      createTextNode(tt) {
        const jt = new mK(tt);
        return jt.ownerDocument = this, jt
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const vK = KK;
    class OK extends WK {
      constructor() {
        super(...arguments), Dd(this, "inputData", null), Dd(this, "scrollData", null)
      }
    }
    class SK extends DK {}
    class MK extends aK {}
    class HK extends OK {
      constructor() {
        super(...arguments), Dd(this, "rr_dataURL", null), Dd(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class cK extends OK {
      constructor() {
        super(...arguments), Dd(this, "rules", [])
      }
    }
    class sK extends OK {
      constructor(tt, jt) {
        super(tt), Dd(this, "contentDocument", new NK), this.contentDocument.mirror = jt
      }
    }
    const mK = QK,
      eK = CK,
      UK = JK;

    function GK(tt, jt, bt, dt) {
      let qt;
      switch (tt.nodeType) {
        case nK.DOCUMENT_NODE:
          dt && "IFRAME" === dt.nodeName ? qt = dt.contentDocument : (qt = jt, qt.compatMode = tt.compatMode);
          break;
        case nK.DOCUMENT_TYPE_NODE: {
          const bt = tt;
          qt = jt.createDocumentType(bt.name, bt.publicId, bt.systemId);
          break
        }
        case nK.ELEMENT_NODE: {
          const bt = tt,
            dt = (Kt = bt) instanceof HTMLFormElement ? "FORM" : Kt.tagName.toUpperCase();
          qt = jt.createElement(dt);
          const Wt = qt;
          for (const {
              name: tt,
              value: jt
            }
            of Array.from(bt.attributes)) Wt.attributes[tt] = jt;
          bt.scrollLeft && (Wt.scrollLeft = bt.scrollLeft), bt.scrollTop && (Wt.scrollTop = bt.scrollTop);
          break
        }
        case nK.TEXT_NODE:
          qt = jt.createTextNode(tt.textContent || "");
          break;
        case nK.CDATA_SECTION_NODE:
          qt = jt.createCDATASection(tt.data);
          break;
        case nK.COMMENT_NODE:
          qt = jt.createComment(tt.textContent || "");
          break;
        case nK.DOCUMENT_FRAGMENT_NODE:
          qt = dt.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Kt;
      let Wt = bt.getMeta(tt);
      return jt instanceof NK && (Wt || (Wt = ZK(qt, jt.unserializedId), bt.add(tt, Wt)), jt.mirror.add(qt, {
        ...Wt
      })), qt
    }

    function xK(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Jd,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new NK;
      return function tt(dt, qt) {
        const Kt = GK(dt, bt, jt, qt);
        if (null !== Kt)
          if ("IFRAME" !== (null == qt ? void 0 : qt.nodeName) && dt.nodeType !== nK.DOCUMENT_FRAGMENT_NODE && (null == qt || qt.appendChild(Kt), Kt.parentNode = qt, Kt.parentElement = qt), "IFRAME" === dt.nodeName) {
            const jt = dt.contentDocument;
            jt && tt(jt, Kt)
          } else dt.nodeType !== nK.DOCUMENT_NODE && dt.nodeType !== nK.ELEMENT_NODE && dt.nodeType !== nK.DOCUMENT_FRAGMENT_NODE || (dt.nodeType === nK.ELEMENT_NODE && dt.shadowRoot && tt(dt.shadowRoot, Kt), dt.childNodes.forEach((jt => tt(jt, Kt))))
      }(tt, null), bt
    }
    class hK {
      constructor() {
        Dd(this, "idNodeMap", new Map), Dd(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var jt;
        if (!tt) return -1;
        return (null == (jt = this.getMeta(tt)) ? void 0 : jt.id) ?? -1
      }
      Nqt(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const jt = this.getId(tt);
        this.idNodeMap.delete(jt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, jt) {
        const bt = jt.id;
        this.idNodeMap.set(bt, tt), this.nodeMetaMap.set(tt, jt)
      }
      replace(tt, jt) {
        const bt = this.Nqt(tt);
        if (bt) {
          const tt = this.nodeMetaMap.get(bt);
          tt && this.nodeMetaMap.set(jt, tt)
        }
        this.idNodeMap.set(tt, jt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ZK(tt, jt) {
      switch (tt.RRNodeType) {
        case kq.Document:
          return {
            id: jt, type: tt.RRNodeType, childNodes: []
          };
        case kq.DocumentType: {
          const bt = tt;
          return {
            id: jt,
            type: tt.RRNodeType,
            name: bt.name,
            publicId: bt.publicId,
            systemId: bt.systemId
          }
        }
        case kq.Element:
          return {
            id: jt, type: tt.RRNodeType, tagName: tt.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case kq.Text:
        case kq.Comment:
          return {
            id: jt, type: tt.RRNodeType, textContent: tt.textContent || ""
          };
        case kq.CDATA:
          return {
            id: jt, type: tt.RRNodeType, textContent: ""
          }
      }
    }
    const PK = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      uK = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      gK = {},
      XK = {};

    function EK(tt) {
      if (gK[tt]) return gK[tt];
      const jt = globalThis[tt],
        bt = jt.prototype,
        dt = tt in PK ? PK[tt] : void 0,
        qt = Boolean(dt && dt.every((tt => {
          var jt, dt;
          return Boolean(null == (dt = null == (jt = Object.getOwnPropertyDescriptor(bt, tt)) ? void 0 : jt.get) ? void 0 : dt.toString().includes("[native code]"))
        }))),
        Kt = tt in uK ? uK[tt] : void 0,
        Wt = Boolean(Kt && Kt.every((tt => {
          var jt;
          return "function" === typeof bt[tt] && (null == (jt = bt[tt]) ? void 0 : jt.toString().includes("[native code]"))
        })));
      if (qt && Wt && !globalThis.Zone) return gK[tt] = jt.prototype, jt.prototype;
      try {
        const dt = document.createElement("iframe");
        dt.style.display = "none", document.body.appendChild(dt);
        const qt = dt.contentWindow;
        if (!qt) return jt.prototype;
        const Kt = qt[tt].prototype;
        if (!Kt) return dt.remove(), bt;
        const Wt = navigator.userAgent;
        return Wt.includes("Safari") && !Wt.includes("Chrome") ? (dt.classList.add("rr-block"), dt.setAttribute("__rrwebUntaintedMutationObserver", ""), XK[tt] = () => dt.remove()) : dt.remove(), gK[tt] = Kt
      } catch {
        return bt
      }
    }
    const FK = {};

    function yK(tt, jt, bt) {
      var dt, qt;
      const Kt = null == (dt = FK[tt]) ? void 0 : dt[bt];
      if (Kt) return Kt.call(jt);
      const Wt = EK(tt),
        Dt = null == (qt = Object.getOwnPropertyDescriptor(Wt, bt)) ? void 0 : qt.get;
      return Dt ? ((FK[tt] || (FK[tt] = {}))[bt] = Dt, Dt.call(jt)) : jt[bt]
    }
    const LK = {};

    function kK(tt, jt, bt) {
      const dt = `${tt}.${String(bt)}`;
      if (LK[dt]) return LK[dt].bind(jt);
      const qt = EK(tt)[bt];
      return "function" !== typeof qt ? jt[bt] : (LK[dt] = qt, qt.bind(jt))
    }

    function fK() {
      return [EK("MutationObserver").constructor, XK.MutationObserver ?? (() => {})]
    }
    let wK = Date.now;

    function AK(tt, jt, bt) {
      try {
        if (!(jt in tt)) return () => {};
        const dt = tt[jt],
          qt = bt(dt);
        return "function" === typeof qt && (qt.prototype = qt.prototype || {}, Object.defineProperties(qt, {
          __rrweb_original__: {
            enumerable: !1,
            value: dt
          }
        })), tt[jt] = qt, () => {
          tt[jt] = dt
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (wK = () => (new Date).getTime());
    const tW = {
      ownerDocument: function(tt) {
        return yK("Node", tt, "ownerDocument")
      },
      childNodes: function(tt) {
        return yK("Node", tt, "childNodes")
      },
      parentNode: function(tt) {
        return yK("Node", tt, "parentNode")
      },
      parentElement: function(tt) {
        return yK("Node", tt, "parentElement")
      },
      textContent: function(tt) {
        return yK("Node", tt, "textContent")
      },
      firstChild: function(tt) {
        return yK("Node", tt, "firstChild")
      },
      lastChild: function(tt) {
        return yK("Node", tt, "lastChild")
      },
      nextSibling: function(tt) {
        return yK("Node", tt, "nextSibling")
      },
      previousSibling: function(tt) {
        return yK("Node", tt, "previousSibling")
      },
      contains: function(tt, jt) {
        return kK("Node", tt, "contains")(jt)
      },
      getRootNode: function(tt) {
        return kK("Node", tt, "getRootNode")()
      },
      host: function(tt) {
        return tt && "host" in tt ? yK("ShadowRoot", tt, "host") : null
      },
      styleSheets: function(tt) {
        return tt.styleSheets
      },
      shadowRoot: function(tt) {
        return tt && "shadowRoot" in tt ? yK("Element", tt, "shadowRoot") : null
      },
      querySelector: function(tt, jt) {
        return yK("Element", tt, "querySelector")(jt)
      },
      querySelectorAll: function(tt, jt) {
        return yK("Element", tt, "querySelectorAll")(jt)
      },
      nowTimestamp: wK,
      mutationObserverCtor: fK,
      patch: AK
    };

    function jW(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const dt = {
        capture: !0,
        passive: !0
      };
      return bt.addEventListener(tt, jt, dt), () => bt.removeEventListener(tt, jt, dt)
    }
    const bW = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let dW = {
      map: {},
      getId: () => (console.error(bW), -1),
      Nqt: () => (console.error(bW), null),
      removeNodeFromMap() {
        console.error(bW)
      },
      has: () => (console.error(bW), !1),
      reset() {
        console.error(bW)
      }
    };

    function qW(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dt = null,
        qt = 0;
      return function() {
        for (var Kt = arguments.length, Wt = new Array(Kt), Dt = 0; Dt < Kt; Dt++) Wt[Dt] = arguments[Dt];
        const Qt = Date.now();
        qt || !1 !== bt.leading || (qt = Qt);
        const Ct = jt - (Qt - qt),
          Jt = this;
        Ct <= 0 || Ct > jt ? (dt && (clearTimeout(dt), dt = null), qt = Qt, tt.apply(Jt, Wt)) : dt || !1 === bt.trailing || (dt = setTimeout((() => {
          qt = !1 === bt.leading ? 0 : Date.now(), dt = null, tt.apply(Jt, Wt)
        }), Ct))
      }
    }

    function KW(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Kt = qt.Object.getOwnPropertyDescriptor(tt, jt);
      return qt.Object.defineProperty(tt, jt, dt ? bt : {
        set(tt) {
          setTimeout((() => {
            bt.set.call(this, tt)
          }), 0), Kt && Kt.set && Kt.set.call(this, tt)
        }
      }), () => KW(tt, jt, Kt || {}, !0)
    }

    function WW(tt) {
      var jt, bt, dt, qt;
      const Kt = tt.document;
      return {
        left: Kt.scrollingElement ? Kt.scrollingElement.scrollLeft : void 0 !== tt.pageXOffset ? tt.pageXOffset : Kt.documentElement.scrollLeft || (null == Kt ? void 0 : Kt.body) && (null == (jt = tW.parentElement(Kt.body)) ? void 0 : jt.scrollLeft) || (null == (bt = null == Kt ? void 0 : Kt.body) ? void 0 : bt.scrollLeft) || 0,
        top: Kt.scrollingElement ? Kt.scrollingElement.scrollTop : void 0 !== tt.pageYOffset ? tt.pageYOffset : (null == Kt ? void 0 : Kt.documentElement.scrollTop) || (null == Kt ? void 0 : Kt.body) && (null == (dt = tW.parentElement(Kt.body)) ? void 0 : dt.scrollTop) || (null == (qt = null == Kt ? void 0 : Kt.body) ? void 0 : qt.scrollTop) || 0
      }
    }

    function DW() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function aW() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function QW(tt) {
      if (!tt) return null;
      return tt.nodeType === tt.ELEMENT_NODE ? tt : tW.parentElement(tt)
    }

    function CW(tt, jt, bt, dt) {
      if (!tt) return !1;
      const qt = QW(tt);
      if (!qt) return !1;
      try {
        if ("string" === typeof jt) {
          if (qt.classList.contains(jt)) return !0;
          if (dt && null !== qt.closest("." + jt)) return !0
        } else if (qj(qt, jt, dt)) return !0
      } catch (Kt) {}
      if (bt) {
        if (qt.matches(bt)) return !0;
        if (dt && null !== qt.closest(bt)) return !0
      }
      return !1
    }

    function JW(tt, jt) {
      return -1 !== jt.getId(tt)
    }

    function VW(tt, jt, bt) {
      return !("TITLE" !== tt.tagName || !bt.headTitleMutations) || -2 === jt.getId(tt)
    }

    function pW(tt, jt) {
      if (lt(tt)) return !1;
      const bt = jt.getId(tt);
      if (!jt.has(bt)) return !0;
      const dt = tW.parentNode(tt);
      return (!dt || dt.nodeType !== tt.DOCUMENT_NODE) && (!dt || pW(dt, jt))
    }

    function IW(tt) {
      return Boolean(tt.changedTouches)
    }

    function TW() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in tt && !tt.NodeList.prototype.forEach && (tt.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in tt && !tt.DOMTokenList.prototype.forEach && (tt.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function nW(tt) {
      const jt = {},
        bt = (tt, bt) => {
          const dt = {
            value: tt,
            parent: bt,
            children: []
          };
          return jt[tt.node.id] = dt, dt
        },
        dt = [];
      for (const qt of tt) {
        const {
          nextId: tt,
          parentId: Kt
        } = qt;
        if (tt && tt in jt) {
          const Kt = jt[tt];
          if (Kt.parent) {
            const tt = Kt.parent.children.indexOf(Kt);
            Kt.parent.children.splice(tt, 0, bt(qt, Kt.parent))
          } else {
            const tt = dt.indexOf(Kt);
            dt.splice(tt, 0, bt(qt, null))
          }
        } else if (Kt in jt) {
          const tt = jt[Kt];
          tt.children.push(bt(qt, tt))
        } else dt.push(bt(qt, null))
      }
      return dt
    }

    function oW(tt, jt) {
      jt(tt.value);
      for (let bt = tt.children.length - 1; bt >= 0; bt--) oW(tt.children[bt], jt)
    }

    function rW(tt, jt) {
      return Boolean("IFRAME" === tt.nodeName && jt.getMeta(tt))
    }

    function iW(tt, jt) {
      return Boolean("LINK" === tt.nodeName && tt.nodeType === tt.ELEMENT_NODE && tt.getAttribute && "stylesheet" === tt.getAttribute("rel") && jt.getMeta(tt))
    }

    function RW(tt, jt) {
      var bt, dt;
      const qt = null == (dt = null == (bt = tt.ownerDocument) ? void 0 : bt.defaultView) ? void 0 : dt.frameElement;
      if (!qt || qt === jt) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Kt = qt.getBoundingClientRect(),
        Wt = RW(qt, jt),
        Dt = Kt.height / qt.clientHeight;
      return {
        x: Kt.x * Wt.relativeScale + Wt.x,
        y: Kt.y * Wt.relativeScale + Wt.y,
        relativeScale: Dt,
        absoluteScale: Wt.absoluteScale * Dt
      }
    }

    function zW(tt) {
      return !!tt && (tt instanceof dK && "shadowRoot" in tt ? Boolean(tt.shadowRoot) : Boolean(tW.shadowRoot(tt)))
    }

    function lW(tt, jt) {
      const bt = null == tt ? void 0 : tt[jt[0]];
      return bt ? 1 === jt.length ? bt : lW(bt.cssRules, jt.slice(1)) : null
    }

    function BW(tt) {
      const jt = [...tt],
        bt = jt.pop();
      return {
        positions: jt,
        index: bt
      }
    }

    function YW(tt) {
      const jt = new Set,
        bt = [];
      for (let dt = tt.length; dt--;) {
        const qt = tt[dt];
        jt.has(qt.id) || (bt.push(qt), jt.add(qt.id))
      }
      return bt
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (dW = new Proxy(dW, {
      get: (tt, jt, bt) => ("map" === jt && console.error(bW), Reflect.get(tt, jt, bt))
    }));
    class NW {
      constructor() {
        Kt(this, "id", 1), Kt(this, "styleIDMap", new WeakMap), Kt(this, "idStyleMap", new Map)
      }
      getId(tt) {
        return this.styleIDMap.get(tt) ?? -1
      }
      has(tt) {
        return this.styleIDMap.has(tt)
      }
      add(tt, jt) {
        if (this.has(tt)) return this.getId(tt);
        let bt;
        return bt = void 0 === jt ? this.id++ : jt, this.styleIDMap.set(tt, bt), this.idStyleMap.set(bt, tt), bt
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

    function vW(tt) {
      var jt;
      let bt = null;
      return "getRootNode" in tt && (null == (jt = tW.getRootNode(tt)) ? void 0 : jt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && tW.host(tW.getRootNode(tt)) && (bt = tW.host(tW.getRootNode(tt))), bt
    }

    function OW(tt) {
      let jt, bt = tt;
      for (; jt = vW(bt);) bt = jt;
      return bt
    }

    function SW(tt) {
      const jt = tW.ownerDocument(tt);
      if (!jt) return !1;
      const bt = OW(tt);
      return tW.contains(jt, bt)
    }

    function MW(tt) {
      const jt = tW.ownerDocument(tt);
      return !!jt && (tW.contains(jt, tt) || SW(tt))
    }
    Symbol.toStringTag;
    var HW = (tt => (tt[tt.DomContentLoaded = 0] = "DomContentLoaded", tt[tt.Load = 1] = "Load", tt[tt.FullSnapshot = 2] = "FullSnapshot", tt[tt.IncrementalSnapshot = 3] = "IncrementalSnapshot", tt[tt.Meta = 4] = "Meta", tt[tt.Custom = 5] = "Custom", tt[tt.Plugin = 6] = "Plugin", tt[tt.Asset = 7] = "Asset", tt))(HW || {}),
      cW = (tt => (tt[tt.Mutation = 0] = "Mutation", tt[tt.MouseMove = 1] = "MouseMove", tt[tt.MouseInteraction = 2] = "MouseInteraction", tt[tt.Scroll = 3] = "Scroll", tt[tt.ViewportResize = 4] = "ViewportResize", tt[tt.Input = 5] = "Input", tt[tt.TouchMove = 6] = "TouchMove", tt[tt.MediaInteraction = 7] = "MediaInteraction", tt[tt.StyleSheetRule = 8] = "StyleSheetRule", tt[tt.CanvasMutation = 9] = "CanvasMutation", tt[tt.Font = 10] = "Font", tt[tt.Log = 11] = "Log", tt[tt.Drag = 12] = "Drag", tt[tt.StyleDeclaration = 13] = "StyleDeclaration", tt[tt.Selection = 14] = "Selection", tt[tt.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", tt[tt.CustomElement = 16] = "CustomElement", tt))(cW || {}),
      sW = (tt => (tt[tt.MouseUp = 0] = "MouseUp", tt[tt.MouseDown = 1] = "MouseDown", tt[tt.Click = 2] = "Click", tt[tt.ContextMenu = 3] = "ContextMenu", tt[tt.DblClick = 4] = "DblClick", tt[tt.Focus = 5] = "Focus", tt[tt.Blur = 6] = "Blur", tt[tt.TouchStart = 7] = "TouchStart", tt[tt.TouchMove_Departed = 8] = "TouchMove_Departed", tt[tt.TouchEnd = 9] = "TouchEnd", tt[tt.TouchCancel = 10] = "TouchCancel", tt))(sW || {}),
      mW = (tt => (tt[tt.Mouse = 0] = "Mouse", tt[tt.Pen = 1] = "Pen", tt[tt.Touch = 2] = "Touch", tt))(mW || {}),
      eW = (tt => (tt[tt["2D"] = 0] = "2D", tt[tt.WebGL = 1] = "WebGL", tt[tt.WebGL2 = 2] = "WebGL2", tt))(eW || {}),
      UW = (tt => (tt[tt.Play = 0] = "Play", tt[tt.Pause = 1] = "Pause", tt[tt.Seeked = 2] = "Seeked", tt[tt.VolumeChange = 3] = "VolumeChange", tt[tt.RateChange = 4] = "RateChange", tt))(UW || {}),
      GW = (tt => (tt.Start = "start", tt.Pause = "pause", tt.Resume = "resume", tt.Resize = "resize", tt.Finish = "finish", tt.FullsnapshotRebuilded = "fullsnapshot-rebuilded", tt.LoadStylesheetStart = "load-stylesheet-start", tt.LoadStylesheetEnd = "load-stylesheet-end", tt.SkipStart = "skip-start", tt.SkipEnd = "skip-end", tt.MouseInteraction = "mouse-interaction", tt.EventCast = "event-cast", tt.CustomEvent = "custom-event", tt.Flush = "flush", tt.StateChange = "state-change", tt.PlayBack = "play-back", tt.Destroy = "destroy", tt))(GW || {}),
      xW = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(xW || {});
    const hW = (tt, jt) => `${tt}@${jt}`;
    class ZW {
      constructor() {
        Kt(this, "frozen", !1), Kt(this, "locked", !1), Kt(this, "texts", []), Kt(this, "attributes", []), Kt(this, "attributeMap", new WeakMap), Kt(this, "removes", []), Kt(this, "mapRemoves", []), Kt(this, "movedMap", {}), Kt(this, "addedSet", new Set), Kt(this, "movedSet", new Set), Kt(this, "droppedSet", new Set), Kt(this, "removesSubTreeCache", new Set), Kt(this, "mutationCb"), Kt(this, "blockClass"), Kt(this, "blockSelector"), Kt(this, "maskTextClass"), Kt(this, "maskTextSelector"), Kt(this, "inlineStylesheet"), Kt(this, "maskInputOptions"), Kt(this, "maskTextFn"), Kt(this, "maskInputFn"), Kt(this, "keepIframeSrcFn"), Kt(this, "recordCanvas"), Kt(this, "inlineImages"), Kt(this, "slimDOMOptions"), Kt(this, "dataURLOptions"), Kt(this, "doc"), Kt(this, "mirror"), Kt(this, "iframeManager"), Kt(this, "stylesheetManager"), Kt(this, "shadowDomManager"), Kt(this, "canvasManager"), Kt(this, "processedNodeManager"), Kt(this, "unattachedDoc"), Kt(this, "processMutations", (tt => {
          tt.forEach(this.processMutation), this.emit()
        })), Kt(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const tt = [],
            jt = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Vt of this.movedSet) {
            const tt = tW.parentNode(Vt);
            this.removesSubTreeCache.has(tt) && !this.movedSet.has(tt) || this.addedSet.add(Vt)
          }
          let bt = null,
            dt = null,
            qt = -1,
            Kt = null,
            Wt = !1;
          const Dt = new Set,
            Qt = this.addedSet.values();
          let Ct = Qt.next();
          for (; this.addedSet.size;) {
            if (null !== bt && this.addedSet.has(tW.previousSibling(bt))) Kt = bt, bt = tW.previousSibling(bt);
            else {
              for (this.addedSet.has(Ct.value) || (Ct = Qt.next()), bt = Ct.value; dt = tW.parentNode(bt), this.addedSet.has(dt);) bt = dt;
              if (Dt.has(dt)) dt = null;
              else if (dt) {
                if (MW(dt) ? (Wt = uW(this.droppedSet, dt) || this.removesSubTreeCache.has(dt), Wt && uW(this.movedSet, bt) && (Wt = !1)) : Wt = !0, this.addedSet.has(tW.lastChild(dt))) bt = tW.lastChild(dt), Kt = null;
                else
                  for (; Kt = tW.nextSibling(bt), this.addedSet.has(Kt);) bt = Kt;
                if (qt = lt(dt) ? this.mirror.getId(vW(bt)) : this.mirror.getId(dt), -1 === qt && dt.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const tt = tW.host(dt);
                  qt = this.mirror.getId(tt)
                }
              }
            }
            if (this.addedSet.delete(bt), !dt || -1 === qt) {
              Dt.add(bt);
              continue
            }
            if (Wt) {
              this.droppedSet.add(bt);
              continue
            }
            let Jt = !1;
            if (bt.nodeType === Node.TEXT_NODE) {
              const tt = dt.tagName;
              if ("TEXTAREA" === tt) continue;
              "STYLE" === tt && jt.has(qt) && (Jt = !0)
            }
            let Vt = Kt ? this.mirror.getId(Kt) : null;
            for (; - 2 === Vt;) Kt = Kt && tW.nextSibling(Kt), Vt = Kt && this.mirror.getId(Kt);
            if (-1 === Vt) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Kt), bt = null;
              continue
            }
            const pt = Qj(bt, {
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
                rW(tt, this.mirror) && this.iframeManager.addIframe(tt), iW(tt, this.mirror) && this.stylesheetManager.trackLinkElement(tt), zW(bt) && this.shadowDomManager.addShadowRoot(tW.shadowRoot(bt), this.doc)
              },
              onIframeLoad: (tt, jt) => {
                this.iframeManager.attachIframe(tt, jt), this.shadowDomManager.observeAttachShadow(tt)
              },
              onStylesheetLoad: (tt, jt) => {
                this.stylesheetManager.attachLinkElement(tt, jt)
              },
              cssCaptured: Jt
            });
            pt && (tt.push({
              parentId: qt,
              nextId: Vt,
              node: pt
            }), jt.add(pt.id))
          }
          const Jt = {
            texts: this.texts.map((tt => {
              const jt = tt.node,
                bt = tW.parentNode(jt);
              return bt && "TEXTAREA" === bt.tagName && this.genTextAreaValueMutation(bt), {
                id: this.mirror.getId(jt),
                value: tt.value
              }
            })).filter((tt => !jt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
            attributes: this.attributes.map((tt => {
              const {
                attributes: jt
              } = tt;
              if ("string" === typeof jt.style) {
                const bt = JSON.stringify(tt.styleDiff),
                  dt = JSON.stringify(tt._unchangedStyles);
                bt.length < jt.style.length && (bt + dt).split("var(").length === jt.style.split("var(").length && (jt.style = tt.styleDiff)
              }
              return {
                id: this.mirror.getId(tt.node),
                attributes: jt
              }
            })).filter((tt => !jt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
            removes: this.removes,
            adds: tt
          };
          (Jt.texts.length || Jt.attributes.length || Jt.removes.length || Jt.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Jt))
        })), Kt(this, "genTextAreaValueMutation", (tt => {
          let jt = this.attributeMap.get(tt);
          jt || (jt = {
            node: tt,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(jt), this.attributeMap.set(tt, jt));
          const bt = Array.from(tW.childNodes(tt), (tt => tW.textContent(tt) || "")).join("");
          jt.attributes.value = St({
            element: tt,
            maskInputOptions: this.maskInputOptions,
            tagName: tt.tagName,
            type: ct(tt),
            value: bt,
            maskInputFn: this.maskInputFn
          })
        })), Kt(this, "processMutation", (tt => {
          if (!VW(tt.target, this.mirror, this.slimDOMOptions)) switch (tt.type) {
            case "characterData": {
              const jt = tW.textContent(tt.target);
              CW(tt.target, this.blockClass, this.blockSelector, !1) || jt === tt.oldValue || this.texts.push({
                value: Kj(tt.target, this.maskTextClass, this.maskTextSelector, !0) && jt ? this.maskTextFn ? this.maskTextFn(jt, QW(tt.target)) : jt.replace(/[\S]/g, "*") : jt,
                node: tt.target
              });
              break
            }
            case "attributes": {
              const bt = tt.target,
                dt = Mt(bt.tagName);
              let qt = tt.attributeName,
                Kt = tt.target.getAttribute(qt);
              if ("value" === qt) {
                const tt = ct(bt);
                Kt = St({
                  element: bt,
                  maskInputOptions: this.maskInputOptions,
                  tagName: bt.tagName,
                  type: tt,
                  value: Kt,
                  maskInputFn: this.maskInputFn
                })
              }
              if (CW(tt.target, this.blockClass, this.blockSelector, !1) || Kt === tt.oldValue) return;
              let Wt = this.attributeMap.get(tt.target);
              if ("iframe" === dt && "src" === qt && !this.keepIframeSrcFn(Kt)) {
                if (bt.contentDocument) return;
                qt = "rr_src"
              }
              if (Wt || (Wt = {
                  node: tt.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Wt), this.attributeMap.set(tt.target, Wt)), "type" === qt && "input" === dt && "password" === (tt.oldValue || "").toLowerCase() && bt.setAttribute("data-rr-is-password", "true"), !dj(dt, qt))
                if (Wt.attributes[qt] = bj(this.doc, dt, Mt(qt), Kt), "style" === qt) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (jt) {
                    this.unattachedDoc = this.doc
                  }
                  const dt = this.unattachedDoc.createElement("span");
                  tt.oldValue && dt.setAttribute("style", tt.oldValue);
                  for (const tt of Array.from(bt.style)) {
                    const jt = bt.style.getPropertyValue(tt),
                      qt = bt.style.getPropertyPriority(tt);
                    jt !== dt.style.getPropertyValue(tt) || qt !== dt.style.getPropertyPriority(tt) ? Wt.styleDiff[tt] = "" === qt ? jt : [jt, qt] : Wt._unchangedStyles[tt] = [jt, qt]
                  }
                  for (const tt of Array.from(dt.style)) "" === bt.style.getPropertyValue(tt) && (Wt.styleDiff[tt] = !1)
                } else "open" === qt && "DIALOG" === bt.tagName && (bt.matches("dialog:modal") ? Wt.attributes.rr_open_mode = "modal" : Wt.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (CW(tt.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === tt.target.tagName) return void this.genTextAreaValueMutation(tt.target);
              tt.addedNodes.forEach((jt => this.genAdds(jt, tt.target))), tt.removedNodes.forEach((jt => {
                const bt = this.mirror.getId(jt),
                  dt = lt(tt.target) ? this.mirror.getId(tW.host(tt.target)) : this.mirror.getId(tt.target);
                CW(tt.target, this.blockClass, this.blockSelector, !1) || VW(jt, this.mirror, this.slimDOMOptions) || !JW(jt, this.mirror) || (this.addedSet.has(jt) ? (PW(this.addedSet, jt), this.droppedSet.add(jt)) : this.addedSet.has(tt.target) && -1 === bt || pW(tt.target, this.mirror) || (this.movedSet.has(jt) && this.movedMap[hW(bt, dt)] ? PW(this.movedSet, jt) : (this.removes.push({
                  parentId: dt,
                  id: bt,
                  isShadow: !(!lt(tt.target) || !Bt(tt.target)) || void 0
                }), function(tt, jt) {
                  const bt = [tt];
                  for (; bt.length;) {
                    const tt = bt.pop();
                    jt.has(tt) || (jt.add(tt), tW.childNodes(tt).forEach((tt => bt.push(tt))))
                  }
                }(jt, this.removesSubTreeCache))), this.mapRemoves.push(jt))
              }))
          }
        })), Kt(this, "genAdds", ((tt, jt) => {
          if (!this.processedNodeManager.inOtherBuffer(tt, this) && !this.addedSet.has(tt) && !this.movedSet.has(tt)) {
            if (this.mirror.hasNode(tt)) {
              if (VW(tt, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(tt);
              let bt = null;
              jt && this.mirror.hasNode(jt) && (bt = this.mirror.getId(jt)), bt && -1 !== bt && (this.movedMap[hW(this.mirror.getId(tt), bt)] = !0)
            } else this.addedSet.add(tt), this.droppedSet.delete(tt);
            CW(tt, this.blockClass, this.blockSelector, !1) || (tW.childNodes(tt).forEach((tt => this.genAdds(tt))), zW(tt) && tW.childNodes(tW.shadowRoot(tt)).forEach((jt => {
              this.processedNodeManager.add(jt, this), this.genAdds(jt, tt)
            })))
          }
        }))
      }
      init(tt) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((jt => {
          this[jt] = tt[jt]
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

    function PW(tt, jt) {
      tt.delete(jt), tW.childNodes(jt).forEach((jt => PW(tt, jt)))
    }

    function uW(tt, jt) {
      return 0 !== tt.size && gW(tt, jt)
    }

    function gW(tt, jt) {
      if (tt.has(jt)) return !0;
      const bt = tW.parentNode(jt);
      return !!bt && gW(tt, bt)
    }
    let XW;
    const EW = tt => {
        if (!XW) return tt;
        return function() {
          try {
            return tt(...arguments)
          } catch (jt) {
            if (XW && !0 === XW(jt)) return;
            throw jt
          }
        }
      },
      FW = [];

    function yW(tt) {
      try {
        if ("composedPath" in tt) {
          const jt = tt.composedPath();
          if (jt.length) return jt[0]
        } else if ("path" in tt && tt.path.length) return tt.path[0]
      } catch {}
      return tt && tt.target
    }

    function LW(tt, jt) {
      const bt = new ZW;
      FW.push(bt), bt.init(tt);
      const [dt, qt] = fK(), Kt = new dt(EW(bt.processMutations.bind(bt)));
      return Kt.observe(jt, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Kt, qt]
    }

    function kW(tt) {
      let {
        mouseInteractionCb: jt,
        doc: bt,
        mirror: dt,
        blockClass: qt,
        blockSelector: Kt,
        sampling: Wt
      } = tt;
      if (!1 === Wt.mouseInteraction) return () => {};
      const Dt = !0 === Wt.mouseInteraction || void 0 === Wt.mouseInteraction ? {} : Wt.mouseInteraction,
        Qt = [];
      let Ct = null;
      return Object.keys(sW).filter((tt => Number.isNaN(Number(tt)) && !tt.endsWith("_Departed") && !1 !== Dt[tt])).forEach((tt => {
        let Wt = Mt(tt);
        const Dt = (tt => bt => {
          const Wt = yW(bt);
          if (CW(Wt, qt, Kt, !0)) return;
          let Dt = null,
            Qt = tt;
          if ("pointerType" in bt) {
            switch (bt.pointerType) {
              case "mouse":
                Dt = mW.Mouse;
                break;
              case "touch":
                Dt = mW.Touch;
                break;
              case "pen":
                Dt = mW.Pen
            }
            Dt === mW.Touch ? sW[tt] === sW.MouseDown ? Qt = "TouchStart" : sW[tt] === sW.MouseUp && (Qt = "TouchEnd") : mW.Pen
          } else IW(bt) && (Dt = mW.Touch);
          null !== Dt ? (Ct = Dt, (Qt.startsWith("Touch") && Dt === mW.Touch || Qt.startsWith("Mouse") && Dt === mW.Mouse) && (Dt = null)) : sW[tt] === sW.Click && (Dt = Ct, Ct = null);
          const Jt = IW(bt) ? bt.changedTouches[0] : bt;
          if (!Jt) return;
          const Vt = dt.getId(Wt),
            {
              clientX: pt,
              clientY: It
            } = Jt;
          EW(jt)({
            type: sW[Qt],
            id: Vt,
            x: pt,
            y: It,
            ...null !== Dt && {
              pointerType: Dt
            }
          })
        })(tt);
        if (window.PointerEvent) switch (sW[tt]) {
          case sW.MouseDown:
          case sW.MouseUp:
            Wt = Wt.replace("mouse", "pointer");
            break;
          case sW.TouchStart:
          case sW.TouchEnd:
            return
        }
        Qt.push(jW(Wt, Dt, bt))
      })), EW((() => {
        Qt.forEach((tt => tt()))
      }))
    }

    function fW(tt) {
      let {
        scrollCb: jt,
        doc: bt,
        mirror: dt,
        blockClass: qt,
        blockSelector: Kt,
        sampling: Wt
      } = tt;
      const Dt = EW(qW(EW((tt => {
        const Wt = yW(tt);
        if (!Wt || CW(Wt, qt, Kt, !0)) return;
        const Dt = dt.getId(Wt);
        if (Wt === bt && bt.defaultView) {
          const tt = WW(bt.defaultView);
          jt({
            id: Dt,
            x: tt.left,
            y: tt.top
          })
        } else jt({
          id: Dt,
          x: Wt.scrollLeft,
          y: Wt.scrollTop
        })
      })), Wt.scroll || 100));
      return jW("scroll", Dt, bt)
    }
    const wW = ["INPUT", "TEXTAREA", "SELECT"],
      AW = new WeakMap;

    function tD(tt) {
      return function tt(jt, bt) {
        if (qD("CSSGroupingRule") && jt.parentRule instanceof CSSGroupingRule || qD("CSSMediaRule") && jt.parentRule instanceof CSSMediaRule || qD("CSSSupportsRule") && jt.parentRule instanceof CSSSupportsRule || qD("CSSConditionRule") && jt.parentRule instanceof CSSConditionRule) {
          const dt = Array.from(jt.parentRule.cssRules).indexOf(jt);
          return bt.unshift(dt), tt(jt.parentRule, bt)
        }
        if (jt.parentStyleSheet) {
          const tt = Array.from(jt.parentStyleSheet.cssRules).indexOf(jt);
          bt.unshift(tt)
        }
        return bt
      }(tt, [])
    }

    function jD(tt, jt, bt) {
      let dt, qt;
      return tt ? (tt.ownerNode ? dt = jt.getId(tt.ownerNode) : qt = bt.getId(tt), {
        styleId: qt,
        id: dt
      }) : {}
    }

    function bD(tt, jt) {
      let {
        mirror: bt,
        stylesheetManager: dt
      } = tt;
      var qt, Kt, Wt;
      let Dt = null;
      Dt = "#document" === jt.nodeName ? bt.getId(jt) : bt.getId(tW.host(jt));
      const Qt = "#document" === jt.nodeName ? null == (qt = jt.defaultView) ? void 0 : qt.Document : null == (Wt = null == (Kt = jt.ownerDocument) ? void 0 : Kt.defaultView) ? void 0 : Wt.ShadowRoot,
        Ct = (null == Qt ? void 0 : Qt.prototype) ? Object.getOwnPropertyDescriptor(null == Qt ? void 0 : Qt.prototype, "adoptedStyleSheets") : void 0;
      return null !== Dt && -1 !== Dt && Qt && Ct ? (Object.defineProperty(jt, "adoptedStyleSheets", {
        configurable: Ct.configurable,
        enumerable: Ct.enumerable,
        get() {
          var tt;
          return null == (tt = Ct.get) ? void 0 : tt.call(this)
        },
        set(tt) {
          var jt;
          const bt = null == (jt = Ct.set) ? void 0 : jt.call(this, tt);
          if (null !== Dt && -1 !== Dt) try {
            dt.adoptStyleSheets(tt, Dt)
          } catch (qt) {}
          return bt
        }
      }), EW((() => {
        Object.defineProperty(jt, "adoptedStyleSheets", {
          configurable: Ct.configurable,
          enumerable: Ct.enumerable,
          get: Ct.get,
          set: Ct.set
        })
      }))) : () => {}
    }

    function dD(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bt = tt.doc.defaultView;
      if (!bt) return () => {};
      let dt;
      ! function(tt, jt) {
        const {
          mutationCb: bt,
          mousemoveCb: dt,
          mouseInteractionCb: qt,
          scrollCb: Kt,
          viewportResizeCb: Wt,
          inputCb: Dt,
          mediaInteractionCb: Qt,
          styleSheetRuleCb: Ct,
          styleDeclarationCb: Jt,
          canvasMutationCb: Vt,
          fontCb: pt,
          selectionCb: It,
          customElementCb: Tt
        } = tt;
        tt.mutationCb = function() {
          jt.mutation && jt.mutation(...arguments), bt(...arguments)
        }, tt.mousemoveCb = function() {
          jt.mousemove && jt.mousemove(...arguments), dt(...arguments)
        }, tt.mouseInteractionCb = function() {
          jt.mouseInteraction && jt.mouseInteraction(...arguments), qt(...arguments)
        }, tt.scrollCb = function() {
          jt.scroll && jt.scroll(...arguments), Kt(...arguments)
        }, tt.viewportResizeCb = function() {
          jt.viewportResize && jt.viewportResize(...arguments), Wt(...arguments)
        }, tt.inputCb = function() {
          jt.input && jt.input(...arguments), Dt(...arguments)
        }, tt.mediaInteractionCb = function() {
          jt.mediaInteaction && jt.mediaInteaction(...arguments), Qt(...arguments)
        }, tt.styleSheetRuleCb = function() {
          jt.styleSheetRule && jt.styleSheetRule(...arguments), Ct(...arguments)
        }, tt.styleDeclarationCb = function() {
          jt.styleDeclaration && jt.styleDeclaration(...arguments), Jt(...arguments)
        }, tt.canvasMutationCb = function() {
          jt.canvasMutation && jt.canvasMutation(...arguments), Vt(...arguments)
        }, tt.fontCb = function() {
          jt.font && jt.font(...arguments), pt(...arguments)
        }, tt.selectionCb = function() {
          jt.selection && jt.selection(...arguments), It(...arguments)
        }, tt.customElementCb = function() {
          jt.customElement && jt.customElement(...arguments), Tt(...arguments)
        }
      }(tt, jt);
      let qt = () => {};
      tt.recordDOM && ([dt, qt] = LW(tt, tt.doc));
      const Kt = function(tt) {
          let {
            mousemoveCb: jt,
            sampling: bt,
            doc: dt,
            mirror: qt
          } = tt;
          if (!1 === bt.mousemove) return () => {};
          const Kt = "number" === typeof bt.mousemove ? bt.mousemove : 50,
            Wt = "number" === typeof bt.mousemoveCallback ? bt.mousemoveCallback : 500;
          let Dt, Qt = [];
          const Ct = qW(EW((tt => {
              const bt = Date.now() - Dt;
              jt(Qt.map((tt => (tt.timeOffset -= bt, tt))), tt), Qt = [], Dt = null
            })), Wt),
            Jt = EW(qW(EW((tt => {
              const jt = yW(tt),
                {
                  clientX: bt,
                  clientY: dt
                } = IW(tt) ? tt.changedTouches[0] : tt;
              Dt || (Dt = wK()), Qt.push({
                x: bt,
                y: dt,
                id: qt.getId(jt),
                timeOffset: wK() - Dt
              }), Ct("undefined" !== typeof DragEvent && tt instanceof DragEvent ? cW.Drag : tt instanceof MouseEvent ? cW.MouseMove : cW.TouchMove)
            })), Kt, {
              trailing: !1
            })),
            Vt = [jW("mousemove", Jt, dt), jW("touchmove", Jt, dt), jW("drag", Jt, dt)];
          return EW((() => {
            Vt.forEach((tt => tt()))
          }))
        }(tt),
        Wt = kW(tt),
        Dt = fW(tt),
        Qt = function(tt, jt) {
          let {
            viewportResizeCb: bt
          } = tt, {
            win: dt
          } = jt, qt = -1, Kt = -1;
          return jW("resize", EW(qW(EW((() => {
            const tt = DW(),
              jt = aW();
            qt === tt && Kt === jt || (bt({
              width: Number(jt),
              height: Number(tt)
            }), qt = tt, Kt = jt)
          })), 200)), dt)
        }(tt, {
          win: bt
        }),
        Ct = function(tt) {
          let {
            inputCb: jt,
            doc: bt,
            mirror: dt,
            blockClass: qt,
            blockSelector: Kt,
            ignoreClass: Wt,
            ignoreSelector: Dt,
            maskInputOptions: Qt,
            maskInputFn: Ct,
            sampling: Jt,
            userTriggeredOnInput: Vt
          } = tt;

          function pt(tt) {
            let jt = yW(tt);
            const dt = tt.isTrusted,
              Jt = jt && jt.tagName;
            if (jt && "OPTION" === Jt && (jt = tW.parentElement(jt)), !jt || !Jt || wW.indexOf(Jt) < 0 || CW(jt, qt, Kt, !0)) return;
            if (jt.classList.contains(Wt) || Dt && jt.matches(Dt)) return;
            let pt = jt.value,
              Tt = !1;
            const nt = ct(jt) || "";
            "radio" === nt || "checkbox" === nt ? Tt = jt.checked : (Qt[Jt.toLowerCase()] || Qt[nt]) && (pt = St({
              element: jt,
              maskInputOptions: Qt,
              tagName: Jt,
              type: nt,
              value: pt,
              maskInputFn: Ct
            })), It(jt, Vt ? {
              text: pt,
              isChecked: Tt,
              userTriggered: dt
            } : {
              text: pt,
              isChecked: Tt
            });
            const ot = jt.name;
            "radio" === nt && ot && Tt && bt.querySelectorAll(`input[type="radio"][name="${ot}"]`).forEach((tt => {
              if (tt !== jt) {
                const jt = tt.value;
                It(tt, Vt ? {
                  text: jt,
                  isChecked: !Tt,
                  userTriggered: !1
                } : {
                  text: jt,
                  isChecked: !Tt
                })
              }
            }))
          }

          function It(tt, bt) {
            const qt = AW.get(tt);
            if (!qt || qt.text !== bt.text || qt.isChecked !== bt.isChecked) {
              AW.set(tt, bt);
              const qt = dt.getId(tt);
              EW(jt)({
                ...bt,
                id: qt
              })
            }
          }
          const Tt = ("last" === Jt.input ? ["change"] : ["input", "change"]).map((tt => jW(tt, EW(pt), bt))),
            nt = bt.defaultView;
          if (!nt) return () => {
            Tt.forEach((tt => tt()))
          };
          const ot = nt.Object.getOwnPropertyDescriptor(nt.HTMLInputElement.prototype, "value"),
            rt = [
              [nt.HTMLInputElement.prototype, "value"],
              [nt.HTMLInputElement.prototype, "checked"],
              [nt.HTMLSelectElement.prototype, "value"],
              [nt.HTMLTextAreaElement.prototype, "value"],
              [nt.HTMLSelectElement.prototype, "selectedIndex"],
              [nt.HTMLOptionElement.prototype, "selected"]
            ];
          return ot && ot.set && Tt.push(...rt.map((tt => KW(tt[0], tt[1], {
            set() {
              EW(pt)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, nt)))), EW((() => {
            Tt.forEach((tt => tt()))
          }))
        }(tt),
        Jt = function(tt) {
          let {
            mediaInteractionCb: jt,
            blockClass: bt,
            blockSelector: dt,
            mirror: qt,
            sampling: Kt,
            doc: Wt
          } = tt;
          const Dt = EW((tt => qW(EW((Kt => {
              const Wt = yW(Kt);
              if (!Wt || CW(Wt, bt, dt, !0)) return;
              const {
                currentTime: Dt,
                volume: Qt,
                muted: Ct,
                playbackRate: Jt,
                loop: Vt
              } = Wt;
              jt({
                type: tt,
                id: qt.getId(Wt),
                currentTime: Dt,
                volume: Qt,
                muted: Ct,
                playbackRate: Jt,
                loop: Vt
              })
            })), Kt.media || 500))),
            Qt = [jW("play", Dt(UW.Play), Wt), jW("pause", Dt(UW.Pause), Wt), jW("seeked", Dt(UW.Seeked), Wt), jW("volumechange", Dt(UW.VolumeChange), Wt), jW("ratechange", Dt(UW.RateChange), Wt)];
          return EW((() => {
            Qt.forEach((tt => tt()))
          }))
        }(tt);
      let Vt = () => {},
        pt = () => {},
        It = () => {},
        Tt = () => {};
      tt.recordDOM && (Vt = function(tt, jt) {
        let {
          styleSheetRuleCb: bt,
          mirror: dt,
          stylesheetManager: qt
        } = tt, {
          win: Kt
        } = jt;
        if (!Kt.CSSStyleSheet || !Kt.CSSStyleSheet.prototype) return () => {};
        const Wt = Kt.CSSStyleSheet.prototype.insertRule;
        Kt.CSSStyleSheet.prototype.insertRule = new Proxy(Wt, {
          apply: EW(((tt, jt, Kt) => {
            const [Wt, Dt] = Kt, {
              id: Qt,
              styleId: Ct
            } = jD(jt, dt, qt.styleMirror);
            return (Qt && -1 !== Qt || Ct && -1 !== Ct) && bt({
              id: Qt,
              styleId: Ct,
              adds: [{
                rule: Wt,
                index: Dt
              }]
            }), tt.apply(jt, Kt)
          }))
        }), Kt.CSSStyleSheet.prototype.addRule = function(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const dt = `${tt} { ${jt} }`;
          return Kt.CSSStyleSheet.prototype.insertRule.apply(this, [dt, bt])
        };
        const Dt = Kt.CSSStyleSheet.prototype.deleteRule;
        let Qt, Ct;
        Kt.CSSStyleSheet.prototype.deleteRule = new Proxy(Dt, {
          apply: EW(((tt, jt, Kt) => {
            const [Wt] = Kt, {
              id: Dt,
              styleId: Qt
            } = jD(jt, dt, qt.styleMirror);
            return (Dt && -1 !== Dt || Qt && -1 !== Qt) && bt({
              id: Dt,
              styleId: Qt,
              removes: [{
                index: Wt
              }]
            }), tt.apply(jt, Kt)
          }))
        }), Kt.CSSStyleSheet.prototype.removeRule = function(tt) {
          return Kt.CSSStyleSheet.prototype.deleteRule.apply(this, [tt])
        }, Kt.CSSStyleSheet.prototype.replace && (Qt = Kt.CSSStyleSheet.prototype.replace, Kt.CSSStyleSheet.prototype.replace = new Proxy(Qt, {
          apply: EW(((tt, jt, Kt) => {
            const [Wt] = Kt, {
              id: Dt,
              styleId: Qt
            } = jD(jt, dt, qt.styleMirror);
            return (Dt && -1 !== Dt || Qt && -1 !== Qt) && bt({
              id: Dt,
              styleId: Qt,
              replace: Wt
            }), tt.apply(jt, Kt)
          }))
        })), Kt.CSSStyleSheet.prototype.replaceSync && (Ct = Kt.CSSStyleSheet.prototype.replaceSync, Kt.CSSStyleSheet.prototype.replaceSync = new Proxy(Ct, {
          apply: EW(((tt, jt, Kt) => {
            const [Wt] = Kt, {
              id: Dt,
              styleId: Qt
            } = jD(jt, dt, qt.styleMirror);
            return (Dt && -1 !== Dt || Qt && -1 !== Qt) && bt({
              id: Dt,
              styleId: Qt,
              replaceSync: Wt
            }), tt.apply(jt, Kt)
          }))
        }));
        const Jt = {};
        KD("CSSGroupingRule") ? Jt.CSSGroupingRule = Kt.CSSGroupingRule : (KD("CSSMediaRule") && (Jt.CSSMediaRule = Kt.CSSMediaRule), KD("CSSConditionRule") && (Jt.CSSConditionRule = Kt.CSSConditionRule), KD("CSSSupportsRule") && (Jt.CSSSupportsRule = Kt.CSSSupportsRule));
        const Vt = {};
        return Object.entries(Jt).forEach((tt => {
          let [jt, Kt] = tt;
          Vt[jt] = {
            insertRule: Kt.prototype.insertRule,
            deleteRule: Kt.prototype.deleteRule
          }, Kt.prototype.insertRule = new Proxy(Vt[jt].insertRule, {
            apply: EW(((tt, jt, Kt) => {
              const [Wt, Dt] = Kt, {
                id: Qt,
                styleId: Ct
              } = jD(jt.parentStyleSheet, dt, qt.styleMirror);
              return (Qt && -1 !== Qt || Ct && -1 !== Ct) && bt({
                id: Qt,
                styleId: Ct,
                adds: [{
                  rule: Wt,
                  index: [...tD(jt), Dt || 0]
                }]
              }), tt.apply(jt, Kt)
            }))
          }), Kt.prototype.deleteRule = new Proxy(Vt[jt].deleteRule, {
            apply: EW(((tt, jt, Kt) => {
              const [Wt] = Kt, {
                id: Dt,
                styleId: Qt
              } = jD(jt.parentStyleSheet, dt, qt.styleMirror);
              return (Dt && -1 !== Dt || Qt && -1 !== Qt) && bt({
                id: Dt,
                styleId: Qt,
                removes: [{
                  index: [...tD(jt), Wt]
                }]
              }), tt.apply(jt, Kt)
            }))
          })
        })), EW((() => {
          Kt.CSSStyleSheet.prototype.insertRule = Wt, Kt.CSSStyleSheet.prototype.deleteRule = Dt, Qt && (Kt.CSSStyleSheet.prototype.replace = Qt), Ct && (Kt.CSSStyleSheet.prototype.replaceSync = Ct), Object.entries(Jt).forEach((tt => {
            let [jt, bt] = tt;
            bt.prototype.insertRule = Vt[jt].insertRule, bt.prototype.deleteRule = Vt[jt].deleteRule
          }))
        }))
      }(tt, {
        win: bt
      }), pt = bD(tt, tt.doc), It = function(tt, jt) {
        let {
          styleDeclarationCb: bt,
          mirror: dt,
          ignoreCSSAttributes: qt,
          stylesheetManager: Kt
        } = tt, {
          win: Wt
        } = jt;
        const Dt = Wt.CSSStyleDeclaration.prototype.setProperty;
        Wt.CSSStyleDeclaration.prototype.setProperty = new Proxy(Dt, {
          apply: EW(((tt, jt, Wt) => {
            var Qt;
            const [Ct, Jt, Vt] = Wt;
            if (qt.has(Ct)) return Dt.apply(jt, [Ct, Jt, Vt]);
            const {
              id: pt,
              styleId: It
            } = jD(null == (Qt = jt.parentRule) ? void 0 : Qt.parentStyleSheet, dt, Kt.styleMirror);
            return (pt && -1 !== pt || It && -1 !== It) && bt({
              id: pt,
              styleId: It,
              set: {
                property: Ct,
                value: Jt,
                priority: Vt
              },
              index: tD(jt.parentRule)
            }), tt.apply(jt, Wt)
          }))
        });
        const Qt = Wt.CSSStyleDeclaration.prototype.removeProperty;
        return Wt.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Qt, {
          apply: EW(((tt, jt, Wt) => {
            var Dt;
            const [Ct] = Wt;
            if (qt.has(Ct)) return Qt.apply(jt, [Ct]);
            const {
              id: Jt,
              styleId: Vt
            } = jD(null == (Dt = jt.parentRule) ? void 0 : Dt.parentStyleSheet, dt, Kt.styleMirror);
            return (Jt && -1 !== Jt || Vt && -1 !== Vt) && bt({
              id: Jt,
              styleId: Vt,
              remove: {
                property: Ct
              },
              index: tD(jt.parentRule)
            }), tt.apply(jt, Wt)
          }))
        }), EW((() => {
          Wt.CSSStyleDeclaration.prototype.setProperty = Dt, Wt.CSSStyleDeclaration.prototype.removeProperty = Qt
        }))
      }(tt, {
        win: bt
      }), tt.collectFonts && (Tt = function(tt) {
        let {
          fontCb: jt,
          doc: bt
        } = tt;
        const dt = bt.defaultView;
        if (!dt) return () => {};
        const qt = [],
          Kt = new WeakMap,
          Wt = dt.FontFace;
        dt.FontFace = function(tt, jt, bt) {
          const dt = new Wt(tt, jt, bt);
          return Kt.set(dt, {
            family: tt,
            buffer: "string" !== typeof jt,
            descriptors: bt,
            fontSource: "string" === typeof jt ? jt : JSON.stringify(Array.from(new Uint8Array(jt)))
          }), dt
        };
        const Dt = AK(bt.fonts, "add", (function(tt) {
          return function(bt) {
            return setTimeout(EW((() => {
              const tt = Kt.get(bt);
              tt && (jt(tt), Kt.delete(bt))
            })), 0), tt.apply(this, [bt])
          }
        }));
        return qt.push((() => {
          dt.FontFace = Wt
        })), qt.push(Dt), EW((() => {
          qt.forEach((tt => tt()))
        }))
      }(tt)));
      const nt = function(tt) {
          const {
            doc: jt,
            mirror: bt,
            blockClass: dt,
            blockSelector: qt,
            selectionCb: Kt
          } = tt;
          let Wt = !0;
          const Dt = EW((() => {
            const tt = jt.getSelection();
            if (!tt || Wt && (null == tt ? void 0 : tt.isCollapsed)) return;
            Wt = tt.isCollapsed || !1;
            const Dt = [],
              Qt = tt.rangeCount || 0;
            for (let jt = 0; jt < Qt; jt++) {
              const Kt = tt.getRangeAt(jt),
                {
                  startContainer: Wt,
                  startOffset: Qt,
                  endContainer: Ct,
                  endOffset: Jt
                } = Kt;
              CW(Wt, dt, qt, !0) || CW(Ct, dt, qt, !0) || Dt.push({
                start: bt.getId(Wt),
                startOffset: Qt,
                end: bt.getId(Ct),
                endOffset: Jt
              })
            }
            Kt({
              Dn: Dt
            })
          }));
          return Dt(), jW("selectionchange", Dt)
        }(tt),
        ot = function(tt) {
          let {
            doc: jt,
            customElementCb: bt
          } = tt;
          const dt = jt.defaultView;
          return dt && dt.customElements ? AK(dt.customElements, "define", (function(tt) {
            return function(jt, dt, qt) {
              try {
                bt({
                  define: {
                    name: jt
                  }
                })
              } catch (Kt) {
                console.warn(`Custom element callback failed for ${jt}`)
              }
              return tt.apply(this, [jt, dt, qt])
            }
          })) : () => {}
        }(tt),
        rt = [];
      for (const it of tt.plugins) rt.push(it.observer(it.callback, bt, it.options));
      return EW((() => {
        FW.forEach((tt => tt.reset())), null == dt || dt.disconnect(), qt(), Kt(), Wt(), Dt(), Qt(), Ct(), Jt(), Vt(), pt(), It(), Tt(), nt(), ot(), rt.forEach((tt => tt()))
      }))
    }

    function qD(tt) {
      return "undefined" !== typeof window[tt]
    }

    function KD(tt) {
      return Boolean("undefined" !== typeof window[tt] && window[tt].prototype && "insertRule" in window[tt].prototype && "deleteRule" in window[tt].prototype)
    }
    class WD {
      constructor(tt) {
        Kt(this, "iframeIdToRemoteIdMap", new WeakMap), Kt(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = tt
      }
      getId(tt, jt, bt, dt) {
        const qt = bt || this.getIdToRemoteIdMap(tt),
          Kt = dt || this.getRemoteIdToIdMap(tt);
        let Wt = qt.get(jt);
        return Wt || (Wt = this.generateIdFn(), qt.set(jt, Wt), Kt.set(Wt, jt)), Wt
      }
      getIds(tt, jt) {
        const bt = this.getIdToRemoteIdMap(tt),
          dt = this.getRemoteIdToIdMap(tt);
        return jt.map((jt => this.getId(tt, jt, bt, dt)))
      }
      getRemoteId(tt, jt, bt) {
        const dt = bt || this.getRemoteIdToIdMap(tt);
        if ("number" !== typeof jt) return jt;
        const qt = dt.get(jt);
        return qt || -1
      }
      getRemoteIds(tt, jt) {
        const bt = this.getRemoteIdToIdMap(tt);
        return jt.map((jt => this.getRemoteId(tt, jt, bt)))
      }
      reset(tt) {
        if (!tt) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(tt), this.iframeRemoteIdToIdMap.delete(tt)
      }
      getIdToRemoteIdMap(tt) {
        let jt = this.iframeIdToRemoteIdMap.get(tt);
        return jt || (jt = new Map, this.iframeIdToRemoteIdMap.set(tt, jt)), jt
      }
      getRemoteIdToIdMap(tt) {
        let jt = this.iframeRemoteIdToIdMap.get(tt);
        return jt || (jt = new Map, this.iframeRemoteIdToIdMap.set(tt, jt)), jt
      }
    }
    class DD {
      constructor(tt) {
        Kt(this, "iframes", new WeakMap), Kt(this, "crossOriginIframeMap", new WeakMap), Kt(this, "crossOriginIframeMirror", new WD(Ft)), Kt(this, "crossOriginIframeStyleMirror"), Kt(this, "crossOriginIframeRootIdMap", new WeakMap), Kt(this, "mirror"), Kt(this, "mutationCb"), Kt(this, "wrappedEmit"), Kt(this, "loadListener"), Kt(this, "stylesheetManager"), Kt(this, "recordCrossOriginIframes"), this.mutationCb = tt.mutationCb, this.wrappedEmit = tt.wrappedEmit, this.stylesheetManager = tt.stylesheetManager, this.recordCrossOriginIframes = tt.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new WD(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = tt.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(tt) {
        this.iframes.set(tt, !0), tt.contentWindow && this.crossOriginIframeMap.set(tt.contentWindow, tt)
      }
      addLoadListener(tt) {
        this.loadListener = tt
      }
      attachIframe(tt, jt) {
        var bt, dt;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(tt),
            nextId: null,
            node: jt
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (bt = tt.contentWindow) || bt.addEventListener("message", this.handleMessage.bind(this))), null == (dt = this.loadListener) || dt.call(this, tt), tt.contentDocument && tt.contentDocument.adoptedStyleSheets && tt.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(tt.contentDocument.adoptedStyleSheets, this.mirror.getId(tt.contentDocument))
      }
      handleMessage(tt) {
        const jt = tt;
        if ("rrweb" !== jt.data.type || jt.origin !== jt.data.origin) return;
        if (!tt.source) return;
        const bt = this.crossOriginIframeMap.get(tt.source);
        if (!bt) return;
        const dt = this.transformCrossOriginEvent(bt, jt.data.event);
        dt && this.wrappedEmit(dt, jt.data.isCheckout)
      }
      transformCrossOriginEvent(tt, jt) {
        var bt;
        switch (jt.type) {
          case HW.FullSnapshot: {
            this.crossOriginIframeMirror.reset(tt), this.crossOriginIframeStyleMirror.reset(tt), this.replaceIdOnNode(jt.data.node, tt);
            const bt = jt.data.node.id;
            return this.crossOriginIframeRootIdMap.set(tt, bt), this.patchRootIdOnNode(jt.data.node, bt), {
              timestamp: jt.timestamp,
              type: HW.IncrementalSnapshot,
              data: {
                source: cW.Mutation,
                adds: [{
                  parentId: this.mirror.getId(tt),
                  nextId: null,
                  node: jt.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case HW.Meta:
          case HW.Load:
          case HW.DomContentLoaded:
            return !1;
          case HW.Plugin:
            return jt;
          case HW.Custom:
            return this.replaceIds(jt.data.payload, tt, ["id", "parentId", "previousId", "nextId"]), jt;
          case HW.IncrementalSnapshot:
            switch (jt.data.source) {
              case cW.Mutation:
                return jt.data.adds.forEach((jt => {
                  this.replaceIds(jt, tt, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(jt.node, tt);
                  const bt = this.crossOriginIframeRootIdMap.get(tt);
                  bt && this.patchRootIdOnNode(jt.node, bt)
                })), jt.data.removes.forEach((jt => {
                  this.replaceIds(jt, tt, ["parentId", "id"])
                })), jt.data.attributes.forEach((jt => {
                  this.replaceIds(jt, tt, ["id"])
                })), jt.data.texts.forEach((jt => {
                  this.replaceIds(jt, tt, ["id"])
                })), jt;
              case cW.Drag:
              case cW.TouchMove:
              case cW.MouseMove:
                return jt.data.positions.forEach((jt => {
                  this.replaceIds(jt, tt, ["id"])
                })), jt;
              case cW.ViewportResize:
                return !1;
              case cW.MediaInteraction:
              case cW.MouseInteraction:
              case cW.Scroll:
              case cW.CanvasMutation:
              case cW.Input:
                return this.replaceIds(jt.data, tt, ["id"]), jt;
              case cW.StyleSheetRule:
              case cW.StyleDeclaration:
                return this.replaceIds(jt.data, tt, ["id"]), this.replaceStyleIds(jt.data, tt, ["styleId"]), jt;
              case cW.Font:
                return jt;
              case cW.Selection:
                return jt.data.Dn.forEach((jt => {
                  this.replaceIds(jt, tt, ["start", "end"])
                })), jt;
              case cW.AdoptedStyleSheet:
                return this.replaceIds(jt.data, tt, ["id"]), this.replaceStyleIds(jt.data, tt, ["styleIds"]), null == (bt = jt.data.styles) || bt.forEach((jt => {
                  this.replaceStyleIds(jt, tt, ["styleId"])
                })), jt
            }
        }
        return !1
      }
      replace(tt, jt, bt, dt) {
        for (const qt of dt)(Array.isArray(jt[qt]) || "number" === typeof jt[qt]) && (Array.isArray(jt[qt]) ? jt[qt] = tt.getIds(bt, jt[qt]) : jt[qt] = tt.getId(bt, jt[qt]));
        return jt
      }
      replaceIds(tt, jt, bt) {
        return this.replace(this.crossOriginIframeMirror, tt, jt, bt)
      }
      replaceStyleIds(tt, jt, bt) {
        return this.replace(this.crossOriginIframeStyleMirror, tt, jt, bt)
      }
      replaceIdOnNode(tt, jt) {
        this.replaceIds(tt, jt, ["id", "rootId"]), "childNodes" in tt && tt.childNodes.forEach((tt => {
          this.replaceIdOnNode(tt, jt)
        }))
      }
      patchRootIdOnNode(tt, jt) {
        tt.type === xW.Document || tt.rootId || (tt.rootId = jt), "childNodes" in tt && tt.childNodes.forEach((tt => {
          this.patchRootIdOnNode(tt, jt)
        }))
      }
    }
    class aD {
      constructor(tt) {
        Kt(this, "shadowDoms", new WeakSet), Kt(this, "mutationCb"), Kt(this, "scrollCb"), Kt(this, "bypassOptions"), Kt(this, "mirror"), Kt(this, "restoreHandlers", []), this.mutationCb = tt.mutationCb, this.scrollCb = tt.scrollCb, this.bypassOptions = tt.bypassOptions, this.mirror = tt.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(tt, jt) {
        if (!Bt(tt)) return;
        if (this.shadowDoms.has(tt)) return;
        this.shadowDoms.add(tt);
        const [bt] = LW({
          ...this.bypassOptions,
          doc: jt,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, tt);
        this.restoreHandlers.push((() => bt.disconnect())), this.restoreHandlers.push(fW({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: tt,
          mirror: this.mirror
        })), setTimeout((() => {
          tt.adoptedStyleSheets && tt.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(tt.adoptedStyleSheets, this.mirror.getId(tW.host(tt))), this.restoreHandlers.push(bD({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, tt))
        }), 0)
      }
      observeAttachShadow(tt) {
        tt.contentWindow && tt.contentDocument && this.patchAttachShadow(tt.contentWindow.Element, tt.contentDocument)
      }
      patchAttachShadow(tt, jt) {
        const bt = this;
        this.restoreHandlers.push(AK(tt.prototype, "attachShadow", (function(tt) {
          return function(dt) {
            const qt = tt.call(this, dt),
              Kt = tW.shadowRoot(this);
            return Kt && MW(this) && bt.addShadowRoot(Kt, jt), qt
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((tt => {
          try {
            tt()
          } catch (jt) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var QD = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", CD = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), JD = 0; JD < 64; JD++) CD[QD.charCodeAt(JD)] = JD;
    const VD = new Map;
    const pD = (tt, jt, bt) => {
      if (!tt || !nD(tt, jt) && "object" !== typeof tt) return;
      const dt = function(tt, jt) {
        let bt = VD.get(tt);
        return bt || (bt = new Map, VD.set(tt, bt)), bt.has(jt) || bt.set(jt, []), bt.get(jt)
      }(bt, tt.constructor.name);
      let qt = dt.indexOf(tt);
      return -1 === qt && (qt = dt.length, dt.push(tt)), qt
    };

    function ID(tt, jt, bt) {
      if (tt instanceof Array) return tt.map((tt => ID(tt, jt, bt)));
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
            var jt, bt = new Uint8Array(tt),
              dt = bt.length,
              qt = "";
            for (jt = 0; jt < dt; jt += 3) qt += QD[bt[jt] >> 2], qt += QD[(3 & bt[jt]) << 4 | bt[jt + 1] >> 4], qt += QD[(15 & bt[jt + 1]) << 2 | bt[jt + 2] >> 6], qt += QD[63 & bt[jt + 2]];
            return dt % 3 === 2 ? qt = qt.substring(0, qt.length - 1) + "=" : dt % 3 === 1 && (qt = qt.substring(0, qt.length - 2) + "=="), qt
          }(tt)
        }
      }
      if (tt instanceof DataView) {
        return {
          rr_type: tt.constructor.name,
          args: [ID(tt.buffer, jt, bt), tt.byteOffset, tt.byteLength]
        }
      }
      if (tt instanceof HTMLImageElement) {
        const jt = tt.constructor.name,
          {
            src: bt
          } = tt;
        return {
          rr_type: jt,
          src: bt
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
          args: [ID(tt.data, jt, bt), tt.width, tt.height]
        }
      }
      if (nD(tt, jt) || "object" === typeof tt) {
        return {
          rr_type: tt.constructor.name,
          index: pD(tt, jt, bt)
        }
      }
      return tt
    }
    const TD = (tt, jt, bt) => tt.map((tt => ID(tt, jt, bt))),
      nD = (tt, jt) => {
        const bt = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((tt => "function" === typeof jt[tt]));
        return Boolean(bt.find((bt => tt instanceof jt[bt])))
      };

    function oD(tt, jt, bt, dt) {
      const qt = [];
      try {
        const Kt = AK(tt.HTMLCanvasElement.prototype, "getContext", (function(tt) {
          return function(qt) {
            for (var Kt = arguments.length, Wt = new Array(Kt > 1 ? Kt - 1 : 0), Dt = 1; Dt < Kt; Dt++) Wt[Dt - 1] = arguments[Dt];
            if (!CW(this, jt, bt, !0)) {
              const tt = function(tt) {
                return "experimental-webgl" === tt ? "webgl" : tt
              }(qt);
              if ("__context" in this || (this.__context = tt), dt && ["webgl", "webgl2"].includes(tt))
                if (Wt[0] && "object" === typeof Wt[0]) {
                  const tt = Wt[0];
                  tt.preserveDrawingBuffer || (tt.preserveDrawingBuffer = !0)
                } else Wt.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return tt.apply(this, [qt, ...Wt])
          }
        }));
        qt.push(Kt)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        qt.forEach((tt => tt()))
      }
    }

    function rD(tt, jt, bt, dt, qt, Kt) {
      const Wt = [],
        Dt = Object.getOwnPropertyNames(tt);
      for (const Qt of Dt)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Qt)) try {
          if ("function" !== typeof tt[Qt]) continue;
          const Dt = AK(tt, Qt, (function(tt) {
            return function() {
              for (var Wt = arguments.length, Dt = new Array(Wt), Ct = 0; Ct < Wt; Ct++) Dt[Ct] = arguments[Ct];
              const Jt = tt.apply(this, Dt);
              if (pD(Jt, Kt, this), "tagName" in this.canvas && !CW(this.canvas, dt, qt, !0)) {
                const tt = TD(Dt, Kt, this),
                  dt = {
                    type: jt,
                    property: Qt,
                    args: tt
                  };
                bt(this.canvas, dt)
              }
              return Jt
            }
          }));
          Wt.push(Dt)
        } catch {
          const dt = KW(tt, Qt, {
            set(tt) {
              bt(this.canvas, {
                type: jt,
                property: Qt,
                args: [tt],
                setter: !0
              })
            }
          });
          Wt.push(dt)
        }
      return Wt
    }
    const iD = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      RD = "undefined" !== typeof self && self.Blob && new Blob([iD], {
        type: "text/javascript;charset=utf-8"
      });

    function zD(tt) {
      let jt;
      try {
        if (jt = RD && (self.URL || self.webkitURL).createObjectURL(RD), !jt) throw "";
        const bt = new Worker(jt, {
          name: null == tt ? void 0 : tt.name
        });
        return bt.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(jt)
        })), bt
      } catch (bt) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(iD), {
          name: null == tt ? void 0 : tt.name
        })
      } finally {
        jt && (self.URL || self.webkitURL).revokeObjectURL(jt)
      }
    }
    class lD {
      constructor(tt) {
        Kt(this, "pendingCanvasMutations", new Map), Kt(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Kt(this, "mirror"), Kt(this, "mutationCb"), Kt(this, "resetObservers"), Kt(this, "frozen", !1), Kt(this, "locked", !1), Kt(this, "processMutation", ((tt, jt) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(tt) || this.pendingCanvasMutations.set(tt, []), this.pendingCanvasMutations.get(tt).push(jt)
        }));
        const {
          sampling: jt = "all",
          win: bt,
          blockClass: dt,
          blockSelector: qt,
          recordCanvas: Wt,
          dataURLOptions: Dt
        } = tt;
        this.mutationCb = tt.mutationCb, this.mirror = tt.mirror, Wt && "all" === jt && this.initCanvasMutationObserver(bt, dt, qt), Wt && "number" === typeof jt && this.initCanvasFPSObserver(jt, bt, dt, qt, {
          dataURLOptions: Dt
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
      initCanvasFPSObserver(tt, jt, bt, dt, qt) {
        const Kt = oD(jt, bt, dt, !0),
          Wt = new Map,
          Dt = new zD;
        Dt.onmessage = tt => {
          const {
            id: jt
          } = tt.data;
          if (Wt.set(jt, !1), !("base64" in tt.data)) return;
          const {
            base64: bt,
            type: dt,
            width: qt,
            height: Kt
          } = tt.data;
          this.mutationCb({
            id: jt,
            type: eW["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, qt, Kt]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: bt
                  }],
                  type: dt
                }]
              }, 0, 0]
            }]
          })
        };
        const Qt = 1e3 / tt;
        let Ct, Jt = 0;
        const Vt = tt => {
          Jt && tt - Jt < Qt || (Jt = tt, (() => {
            const tt = [];
            return jt.document.querySelectorAll("canvas").forEach((jt => {
              CW(jt, bt, dt, !0) || tt.push(jt)
            })), tt
          })().forEach((async tt => {
            var jt;
            const bt = this.mirror.getId(tt);
            if (Wt.get(bt)) return;
            if (0 === tt.width || 0 === tt.height) return;
            if (Wt.set(bt, !0), ["webgl", "webgl2"].includes(tt.__context)) {
              const bt = tt.getContext(tt.__context);
              !1 === (null == (jt = null == bt ? void 0 : bt.getContextAttributes()) ? void 0 : jt.preserveDrawingBuffer) && bt.clear(bt.COLOR_BUFFER_BIT)
            }
            const dt = await createImageBitmap(tt);
            Dt.postMessage({
              id: bt,
              bitmap: dt,
              width: tt.width,
              height: tt.height,
              dataURLOptions: qt.dataURLOptions
            }, [dt])
          }))), Ct = requestAnimationFrame(Vt)
        };
        Ct = requestAnimationFrame(Vt), this.resetObservers = () => {
          Kt(), cancelAnimationFrame(Ct)
        }
      }
      initCanvasMutationObserver(tt, jt, bt) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const dt = oD(tt, jt, bt, !1),
          qt = function(tt, jt, bt, dt) {
            const qt = [],
              Kt = Object.getOwnPropertyNames(jt.CanvasRenderingContext2D.prototype);
            for (const Wt of Kt) try {
              if ("function" !== typeof jt.CanvasRenderingContext2D.prototype[Wt]) continue;
              const Kt = AK(jt.CanvasRenderingContext2D.prototype, Wt, (function(qt) {
                return function() {
                  for (var Kt = arguments.length, Dt = new Array(Kt), Qt = 0; Qt < Kt; Qt++) Dt[Qt] = arguments[Qt];
                  return CW(this.canvas, bt, dt, !0) || setTimeout((() => {
                    const bt = TD(Dt, jt, this);
                    tt(this.canvas, {
                      type: eW["2D"],
                      property: Wt,
                      args: bt
                    })
                  }), 0), qt.apply(this, Dt)
                }
              }));
              qt.push(Kt)
            } catch {
              const bt = KW(jt.CanvasRenderingContext2D.prototype, Wt, {
                set(jt) {
                  tt(this.canvas, {
                    type: eW["2D"],
                    property: Wt,
                    args: [jt],
                    setter: !0
                  })
                }
              });
              qt.push(bt)
            }
            return () => {
              qt.forEach((tt => tt()))
            }
          }(this.processMutation.bind(this), tt, jt, bt),
          Kt = function(tt, jt, bt, dt) {
            const qt = [];
            return "undefined" !== typeof jt.WebGLRenderingContext && qt.push(...rD(jt.WebGLRenderingContext.prototype, eW.WebGL, tt, bt, dt, jt)), "undefined" !== typeof jt.WebGL2RenderingContext && qt.push(...rD(jt.WebGL2RenderingContext.prototype, eW.WebGL2, tt, bt, dt, jt)), () => {
              qt.forEach((tt => tt()))
            }
          }(this.processMutation.bind(this), tt, jt, bt);
        this.resetObservers = () => {
          dt(), qt(), Kt()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const tt = jt => {
          this.rafStamps.latestId = jt, requestAnimationFrame(tt)
        };
        requestAnimationFrame(tt)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((tt, jt) => {
          const bt = this.mirror.getId(jt);
          this.flushPendingCanvasMutationFor(jt, bt)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(tt, jt) {
        if (this.frozen || this.locked) return;
        const bt = this.pendingCanvasMutations.get(tt);
        if (!bt || -1 === jt) return;
        const dt = bt.map((tt => {
            const {
              type: jt,
              ...bt
            } = tt;
            return bt
          })),
          {
            type: qt
          } = bt[0];
        this.mutationCb({
          id: jt,
          type: qt,
          commands: dt
        }), this.pendingCanvasMutations.delete(tt)
      }
    }
    class BD {
      constructor(tt) {
        Kt(this, "trackedLinkElements", new WeakSet), Kt(this, "mutationCb"), Kt(this, "adoptedStyleSheetCb"), Kt(this, "styleMirror", new NW), this.mutationCb = tt.mutationCb, this.adoptedStyleSheetCb = tt.adoptedStyleSheetCb
      }
      attachLinkElement(tt, jt) {
        "_cssText" in jt.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: jt.id,
            attributes: jt.attributes
          }]
        }), this.trackLinkElement(tt)
      }
      trackLinkElement(tt) {
        this.trackedLinkElements.has(tt) || (this.trackedLinkElements.add(tt), this.trackStylesheetInLinkElement(tt))
      }
      adoptStyleSheets(tt, jt) {
        if (0 === tt.length) return;
        const bt = {
            id: jt,
            styleIds: []
          },
          dt = [];
        for (const qt of tt) {
          let tt;
          this.styleMirror.has(qt) ? tt = this.styleMirror.getId(qt) : (tt = this.styleMirror.add(qt), dt.push({
            styleId: tt,
            rules: Array.from(qt.rules || CSSRule, ((tt, jt) => ({
              rule: Nt(tt, qt.href),
              index: jt
            })))
          })), bt.styleIds.push(tt)
        }
        dt.length > 0 && (bt.styles = dt), this.adoptedStyleSheetCb(bt)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(tt) {}
    }
    class YD {
      constructor() {
        Kt(this, "nodeMap", new WeakMap), Kt(this, "active", !1)
      }
      inOtherBuffer(tt, jt) {
        const bt = this.nodeMap.get(tt);
        return bt && Array.from(bt).some((tt => tt !== jt))
      }
      add(tt, jt) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(tt, (this.nodeMap.get(tt) || new Set).add(jt))
      }
      destroy() {}
    }
    let ND, vD, OD, SD = !1;
    try {
      if (2 !== Array.from([1], (tt => 2 * tt))[0]) {
        const tt = document.createElement("iframe");
        document.body.appendChild(tt), Array.from = (null == (dt = tt.contentWindow) ? void 0 : dt.Array.from) || Array.from, document.body.removeChild(tt)
      }
    } catch (Ia) {
      console.debug("Unable to override Array.from", Ia)
    }
    const MD = Ot();

    function HD() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: jt,
        checkoutEveryNms: bt,
        checkoutEveryNth: dt,
        blockClass: qt = "rr-block",
        blockSelector: Kt = null,
        ignoreClass: Wt = "rr-ignore",
        ignoreSelector: Dt = null,
        maskTextClass: Qt = "rr-mask",
        maskTextSelector: Ct = null,
        inlineStylesheet: Jt = !0,
        maskAllInputs: Vt,
        maskInputOptions: pt,
        slimDOMOptions: It,
        maskInputFn: Tt,
        maskTextFn: nt,
        hooks: ot,
        packFn: rt,
        sampling: it = {},
        dataURLOptions: Rt = {},
        mousemoveWait: zt,
        recordDOM: lt = !0,
        recordCanvas: Bt = !1,
        recordCrossOriginIframes: Yt = !1,
        recordAfter: Nt = ("DOMContentLoaded" === tt.recordAfter ? tt.recordAfter : "load"),
        userTriggeredOnInput: Ot = !1,
        collectFonts: St = !1,
        inlineImages: Mt = !1,
        plugins: Ht,
        keepIframeSrcFn: ct = () => !1,
        ignoreCSSAttributes: st = new Set([]),
        errorHandler: mt
      } = tt;
      XW = mt;
      const et = !Yt || window.parent === window;
      let Ut = !1;
      if (!et) try {
        window.parent.document && (Ut = !1)
      } catch (kt) {
        Ut = !0
      }
      if (et && !jt) throw new Error("emit function is required");
      if (!et && !Ut) return () => {};
      void 0 !== zt && void 0 === it.mousemove && (it.mousemove = zt), MD.reset();
      const Gt = !0 === Vt ? {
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
        } : void 0 !== pt ? pt : {
          password: !0
        },
        xt = aj(It);
      let ht;
      TW();
      let Zt = 0;
      const Pt = tt => {
        for (const jt of Ht || []) jt.eventProcessor && (tt = jt.eventProcessor(tt));
        return rt && !Ut && (tt = rt(tt)), tt
      };
      ND = (tt, qt) => {
        var Kt;
        const Wt = tt;
        if (Wt.timestamp = wK(), !(null == (Kt = FW[0]) ? void 0 : Kt.isFrozen()) || Wt.type === HW.FullSnapshot || Wt.type === HW.IncrementalSnapshot && Wt.data.source === cW.Mutation || FW.forEach((tt => tt.unfreeze())), et) null == jt || jt(Pt(Wt), qt);
        else if (Ut) {
          const tt = {
            type: "rrweb",
            event: Pt(Wt),
            origin: window.location.origin,
            isCheckout: qt
          };
          window.parent.postMessage(tt, "*")
        }
        if (Wt.type === HW.FullSnapshot) ht = Wt, Zt = 0;
        else if (Wt.type === HW.IncrementalSnapshot) {
          if (Wt.data.source === cW.Mutation && Wt.data.isAttachIframe) return;
          Zt++;
          const tt = dt && Zt >= dt,
            jt = bt && Wt.timestamp - ht.timestamp > bt;
          (tt || jt) && vD(!0)
        }
      };
      const ut = tt => {
          ND({
            type: HW.IncrementalSnapshot,
            data: {
              source: cW.Mutation,
              ...tt
            }
          })
        },
        gt = tt => ND({
          type: HW.IncrementalSnapshot,
          data: {
            source: cW.Scroll,
            ...tt
          }
        }),
        Xt = tt => ND({
          type: HW.IncrementalSnapshot,
          data: {
            source: cW.CanvasMutation,
            ...tt
          }
        }),
        Et = new BD({
          mutationCb: ut,
          adoptedStyleSheetCb: tt => ND({
            type: HW.IncrementalSnapshot,
            data: {
              source: cW.AdoptedStyleSheet,
              ...tt
            }
          })
        }),
        Ft = new DD({
          mirror: MD,
          mutationCb: ut,
          stylesheetManager: Et,
          recordCrossOriginIframes: Yt,
          wrappedEmit: ND
        });
      for (const vt of Ht || []) vt.getMirror && vt.getMirror({
        nodeMirror: MD,
        crossOriginIframeMirror: Ft.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ft.crossOriginIframeStyleMirror
      });
      const yt = new YD;
      OD = new lD({
        recordCanvas: Bt,
        mutationCb: Xt,
        win: window,
        blockClass: qt,
        blockSelector: Kt,
        mirror: MD,
        sampling: it.canvas,
        dataURLOptions: Rt
      });
      const Lt = new aD({
        mutationCb: ut,
        scrollCb: gt,
        bypassOptions: {
          blockClass: qt,
          blockSelector: Kt,
          maskTextClass: Qt,
          maskTextSelector: Ct,
          inlineStylesheet: Jt,
          maskInputOptions: Gt,
          dataURLOptions: Rt,
          maskTextFn: nt,
          maskInputFn: Tt,
          recordCanvas: Bt,
          inlineImages: Mt,
          sampling: it,
          slimDOMOptions: xt,
          iframeManager: Ft,
          stylesheetManager: Et,
          canvasManager: OD,
          keepIframeSrcFn: ct,
          processedNodeManager: yt
        },
        mirror: MD
      });
      vD = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!lt) return;
        ND({
          type: HW.Meta,
          data: {
            href: window.location.href,
            width: aW(),
            height: DW()
          }
        }, tt), Et.reset(), Lt.init(), FW.forEach((tt => tt.lock()));
        const jt = function(tt, jt) {
          const {
            mirror: bt = new vt,
            blockClass: dt = "rr-block",
            blockSelector: qt = null,
            maskTextClass: Kt = "rr-mask",
            maskTextSelector: Wt = null,
            inlineStylesheet: Dt = !0,
            inlineImages: Qt = !1,
            recordCanvas: Ct = !1,
            maskAllInputs: Jt = !1,
            maskTextFn: Vt,
            maskInputFn: pt,
            slimDOM: It = !1,
            dataURLOptions: Tt,
            preserveWhiteSpace: nt,
            onSerialize: ot,
            onIframeLoad: rt,
            iframeLoadTimeout: it,
            onStylesheetLoad: Rt,
            stylesheetLoadTimeout: zt,
            keepIframeSrcFn: lt = () => !1
          } = jt;
          return Qj(tt, {
            doc: tt,
            mirror: bt,
            blockClass: dt,
            blockSelector: qt,
            maskTextClass: Kt,
            maskTextSelector: Wt,
            skipChild: !1,
            inlineStylesheet: Dt,
            maskInputOptions: !0 === Jt ? {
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
            } : !1 === Jt ? {
              password: !0
            } : Jt,
            maskTextFn: Vt,
            maskInputFn: pt,
            slimDOMOptions: aj(It),
            dataURLOptions: Tt,
            inlineImages: Qt,
            recordCanvas: Ct,
            preserveWhiteSpace: nt,
            onSerialize: ot,
            onIframeLoad: rt,
            iframeLoadTimeout: it,
            onStylesheetLoad: Rt,
            stylesheetLoadTimeout: zt,
            keepIframeSrcFn: lt,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: MD,
          blockClass: qt,
          blockSelector: Kt,
          maskTextClass: Qt,
          maskTextSelector: Ct,
          inlineStylesheet: Jt,
          maskAllInputs: Gt,
          maskTextFn: nt,
          maskInputFn: Tt,
          slimDOM: xt,
          dataURLOptions: Rt,
          recordCanvas: Bt,
          inlineImages: Mt,
          onSerialize: tt => {
            rW(tt, MD) && Ft.addIframe(tt), iW(tt, MD) && Et.trackLinkElement(tt), zW(tt) && Lt.addShadowRoot(tW.shadowRoot(tt), document)
          },
          onIframeLoad: (tt, jt) => {
            Ft.attachIframe(tt, jt), Lt.observeAttachShadow(tt)
          },
          onStylesheetLoad: (tt, jt) => {
            Et.attachLinkElement(tt, jt)
          },
          keepIframeSrcFn: ct
        });
        if (!jt) return console.warn("Failed to snapshot the document");
        ND({
          type: HW.FullSnapshot,
          data: {
            node: jt,
            initialOffset: WW(window)
          }
        }, tt), FW.forEach((tt => tt.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Et.adoptStyleSheets(document.adoptedStyleSheets, MD.getId(document))
      };
      try {
        const tt = [],
          jt = tt => {
            var jt;
            return EW(dD)({
              mutationCb: ut,
              mousemoveCb: (tt, jt) => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: jt,
                  positions: tt
                }
              }),
              mouseInteractionCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.MouseInteraction,
                  ...tt
                }
              }),
              scrollCb: gt,
              viewportResizeCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.ViewportResize,
                  ...tt
                }
              }),
              inputCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.Input,
                  ...tt
                }
              }),
              mediaInteractionCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.MediaInteraction,
                  ...tt
                }
              }),
              styleSheetRuleCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.StyleSheetRule,
                  ...tt
                }
              }),
              styleDeclarationCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.StyleDeclaration,
                  ...tt
                }
              }),
              canvasMutationCb: Xt,
              fontCb: tt => ND({
                type: HW.IncrementalSnapshot,
                data: {
                  source: cW.Font,
                  ...tt
                }
              }),
              selectionCb: tt => {
                ND({
                  type: HW.IncrementalSnapshot,
                  data: {
                    source: cW.Selection,
                    ...tt
                  }
                })
              },
              customElementCb: tt => {
                ND({
                  type: HW.IncrementalSnapshot,
                  data: {
                    source: cW.CustomElement,
                    ...tt
                  }
                })
              },
              blockClass: qt,
              ignoreClass: Wt,
              ignoreSelector: Dt,
              maskTextClass: Qt,
              maskTextSelector: Ct,
              maskInputOptions: Gt,
              inlineStylesheet: Jt,
              sampling: it,
              recordDOM: lt,
              recordCanvas: Bt,
              inlineImages: Mt,
              userTriggeredOnInput: Ot,
              collectFonts: St,
              doc: tt,
              maskInputFn: Tt,
              maskTextFn: nt,
              keepIframeSrcFn: ct,
              blockSelector: Kt,
              slimDOMOptions: xt,
              dataURLOptions: Rt,
              mirror: MD,
              iframeManager: Ft,
              stylesheetManager: Et,
              shadowDomManager: Lt,
              processedNodeManager: yt,
              canvasManager: OD,
              ignoreCSSAttributes: st,
              plugins: (null == (jt = null == Ht ? void 0 : Ht.filter((tt => tt.observer))) ? void 0 : jt.map((tt => ({
                observer: tt.observer,
                options: tt.options,
                callback: jt => ND({
                  type: HW.Plugin,
                  data: {
                    plugin: tt.name,
                    payload: jt
                  }
                })
              })))) || []
            }, ot)
          };
        Ft.addLoadListener((bt => {
          try {
            tt.push(jt(bt.contentDocument))
          } catch (dt) {
            console.warn(dt)
          }
        }));
        const bt = () => {
          vD(), tt.push(jt(document)), SD = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? bt() : (tt.push(jW("DOMContentLoaded", (() => {
          ND({
            type: HW.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Nt && bt()
        }))), tt.push(jW("load", (() => {
          ND({
            type: HW.Load,
            data: {}
          }), "load" === Nt && bt()
        }), window))), () => {
          tt.forEach((tt => {
            try {
              tt()
            } catch (jt) {
              String(jt).toLowerCase().includes("cross-origin") || console.warn(jt)
            }
          })), yt.destroy(), SD = !1, XW = void 0
        }
      } catch (ft) {
        console.warn(ft)
      }
    }

    function cD() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in jt.documentElement.style && !0 !== tt.__forceSmoothScrollPolyfill__) return;
      const bt = tt.HTMLElement || tt.Element,
        dt = {
          scroll: tt.scroll || tt.scrollTo,
          scrollBy: tt.scrollBy,
          elementScroll: bt.prototype.scroll || Dt,
          scrollIntoView: bt.prototype.scrollIntoView
        },
        qt = tt.performance && tt.performance.now ? tt.performance.now.bind(tt.performance) : Date.now;
      const Kt = (Wt = tt.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Wt) ? 1 : 0);
      var Wt;

      function Dt(tt, jt) {
        this.scrollLeft = tt, this.scrollTop = jt
      }

      function Qt(tt) {
        if (null === tt || "object" !== typeof tt || void 0 === tt.behavior || "auto" === tt.behavior || "instant" === tt.behavior) return !0;
        if ("object" === typeof tt && "smooth" === tt.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + tt.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Ct(tt, jt) {
        return "Y" === jt ? tt.clientHeight + Kt < tt.scrollHeight : "X" === jt ? tt.clientWidth + Kt < tt.scrollWidth : void 0
      }

      function Jt(jt, bt) {
        const dt = tt.getComputedStyle(jt, null)["overflow" + bt];
        return "auto" === dt || "scroll" === dt
      }

      function Vt(tt) {
        const jt = Ct(tt, "Y") && Jt(tt, "Y"),
          bt = Ct(tt, "X") && Jt(tt, "X");
        return jt || bt
      }

      function pt(jt) {
        let bt, dt, Kt, Wt = (qt() - jt.startTime) / 468;
        var Dt;
        Wt = Wt > 1 ? 1 : Wt, Dt = Wt, bt = .5 * (1 - Math.cos(Math.PI * Dt)), dt = jt.startX + (jt.x - jt.startX) * bt, Kt = jt.startY + (jt.y - jt.startY) * bt, jt.method.call(jt.scrollable, dt, Kt), dt === jt.x && Kt === jt.y || tt.requestAnimationFrame(pt.bind(tt, jt))
      }

      function It(bt, Kt, Wt) {
        let Qt, Ct, Jt, Vt;
        const It = qt();
        bt === jt.body ? (Qt = tt, Ct = tt.scrollX || tt.pageXOffset, Jt = tt.scrollY || tt.pageYOffset, Vt = dt.scroll) : (Qt = bt, Ct = bt.scrollLeft, Jt = bt.scrollTop, Vt = Dt), pt({
          scrollable: Qt,
          method: Vt,
          startTime: It,
          startX: Ct,
          startY: Jt,
          x: Kt,
          y: Wt
        })
      }
      tt.scroll = tt.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Qt(arguments[0]) ? It.call(tt, jt.body, void 0 !== arguments[0].left ? ~~arguments[0].left : tt.scrollX || tt.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : tt.scrollY || tt.pageYOffset) : dt.scroll.call(tt, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : tt.scrollX || tt.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : tt.scrollY || tt.pageYOffset))
      }, tt.scrollBy = function() {
        void 0 !== arguments[0] && (Qt(arguments[0]) ? dt.scrollBy.call(tt, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : It.call(tt, jt.body, ~~arguments[0].left + (tt.scrollX || tt.pageXOffset), ~~arguments[0].top + (tt.scrollY || tt.pageYOffset)))
      }, bt.prototype.scroll = bt.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Qt(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void dt.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const tt = arguments[0].left,
          jt = arguments[0].top;
        It.call(this, this, "undefined" === typeof tt ? this.scrollLeft : ~~tt, "undefined" === typeof jt ? this.scrollTop : ~~jt)
      }, bt.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Qt(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : dt.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, bt.prototype.scrollIntoView = function() {
        if (!0 === Qt(arguments[0])) return void dt.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const bt = function(tt) {
            for (; tt !== jt.body && !1 === Vt(tt);) tt = tt.parentNode || tt.host;
            return tt
          }(this),
          qt = bt.getBoundingClientRect(),
          Kt = this.getBoundingClientRect();
        bt !== jt.body ? (It.call(this, bt, bt.scrollLeft + Kt.left - qt.left, bt.scrollTop + Kt.top - qt.top), "fixed" !== tt.getComputedStyle(bt).position && tt.scrollBy({
          left: qt.left,
          top: qt.top,
          behavior: "smooth"
        })) : tt.scrollBy({
          left: Kt.left,
          top: Kt.top,
          behavior: "smooth"
        })
      }
    }
    HD.addCustomEvent = (tt, jt) => {
      if (!SD) throw new Error("please add custom event after start recording");
      ND({
        type: HW.Custom,
        data: {
          tag: tt,
          payload: jt
        }
      })
    }, HD.freezePage = () => {
      FW.forEach((tt => tt.freeze()))
    }, HD.takeFullSnapshot = tt => {
      if (!SD) throw new Error("please take full snapshot after start recording");
      vD(tt)
    }, HD.mirror = MD;
    class sD {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          jt = arguments.length > 1 ? arguments[1] : void 0;
        Kt(this, "timeOffset", 0), Kt(this, "speed"), Kt(this, "actions"), Kt(this, "raf", null), Kt(this, "lastTimestamp"), this.actions = tt, this.speed = jt.speed
      }
      addAction(tt) {
        const jt = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= tt.delay) this.actions.push(tt);
        else {
          const jt = this.findActionIndex(tt);
          this.actions.splice(jt, 0, tt)
        }
        jt && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let jt = 0,
          bt = this.actions.length - 1;
        for (; jt <= bt;) {
          const dt = Math.floor((jt + bt) / 2);
          if (this.actions[dt].delay < tt.delay) jt = dt + 1;
          else {
            if (!(this.actions[dt].delay > tt.delay)) return dt + 1;
            bt = dt - 1
          }
        }
        return jt
      }
    }

    function mD(tt, jt) {
      if (tt.type === HW.IncrementalSnapshot && tt.data.source === cW.MouseMove && tt.data.positions && tt.data.positions.length) {
        const bt = tt.data.positions[0].timeOffset,
          dt = tt.timestamp + bt;
        return tt.delay = dt - jt, dt - jt
      }
      return tt.delay = tt.timestamp - jt, tt.delay
    }

    function eD(tt, jt) {
      var bt = "function" == typeof Symbol && tt[Symbol.iterator];
      if (!bt) return tt;
      var dt, qt, Kt = bt.call(tt),
        Wt = [];
      try {
        for (;
          (void 0 === jt || jt-- > 0) && !(dt = Kt.next()).done;) Wt.push(dt.value)
      } catch (Dt) {
        qt = {
          error: Dt
        }
      } finally {
        try {
          dt && !dt.done && (bt = Kt.return) && bt.call(Kt)
        } finally {
          if (qt) throw qt.error
        }
      }
      return Wt
    }
    var UD, GD;
    (GD = UD || (UD = {}))[GD.NotStarted = 0] = "NotStarted", GD[GD.Running = 1] = "Running", GD[GD.Stopped = 2] = "Stopped";
    var xD = {
      type: "xstate.init"
    };

    function hD(tt) {
      return void 0 === tt ? [] : [].concat(tt)
    }

    function ZD(tt) {
      return {
        type: "xstate.assign",
        assignment: tt
      }
    }

    function PD(tt, jt) {
      return "string" == typeof(tt = "string" == typeof tt && jt && jt[tt] ? jt[tt] : tt) ? {
        type: tt
      } : "function" == typeof tt ? {
        type: tt.name,
        exec: tt
      } : tt
    }

    function uD(tt) {
      return function(jt) {
        return tt === jt
      }
    }

    function gD(tt) {
      return "string" == typeof tt ? {
        type: tt
      } : tt
    }

    function XD(tt, jt) {
      return {
        value: tt,
        context: jt,
        actions: [],
        changed: !1,
        matches: uD(tt)
      }
    }

    function ED(tt, jt, bt) {
      var dt = jt,
        qt = !1;
      return [tt.filter((function(tt) {
        if ("xstate.assign" === tt.type) {
          qt = !0;
          var jt = Object.assign({}, dt);
          return "function" == typeof tt.assignment ? jt = tt.assignment(dt, bt) : Object.keys(tt.assignment).forEach((function(qt) {
            jt[qt] = "function" == typeof tt.assignment[qt] ? tt.assignment[qt](dt, bt) : tt.assignment[qt]
          })), dt = jt, !1
        }
        return !0
      })), dt, qt]
    }

    function FD(tt, jt) {
      void 0 === jt && (jt = {});
      var bt = eD(ED(hD(tt.states[tt.initial].entry).map((function(tt) {
          return PD(tt, jt.actions)
        })), tt.context, xD), 2),
        dt = bt[0],
        qt = bt[1],
        Kt = {
          config: tt,
          _options: jt,
          initialState: {
            value: tt.initial,
            actions: dt,
            context: qt,
            matches: uD(tt.initial)
          },
          transition: function(jt, bt) {
            var dt, qt, Wt = "string" == typeof jt ? {
                value: jt,
                context: tt.context
              } : jt,
              Dt = Wt.value,
              Qt = Wt.context,
              Ct = gD(bt),
              Jt = tt.states[Dt];
            if (Jt.on) {
              var Vt = hD(Jt.on[Ct.type]);
              try {
                for (var pt = function(tt) {
                    var jt = "function" == typeof Symbol && Symbol.iterator,
                      bt = jt && tt[jt],
                      dt = 0;
                    if (bt) return bt.call(tt);
                    if (tt && "number" == typeof tt.length) return {
                      next: function() {
                        return tt && dt >= tt.length && (tt = void 0), {
                          value: tt && tt[dt++],
                          done: !tt
                        }
                      }
                    };
                    throw new TypeError(jt ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Vt), It = pt.next(); !It.done; It = pt.next()) {
                  var Tt = It.value;
                  if (void 0 === Tt) return XD(Dt, Qt);
                  var nt = "string" == typeof Tt ? {
                      target: Tt
                    } : Tt,
                    ot = nt.target,
                    rt = nt.actions,
                    it = void 0 === rt ? [] : rt,
                    Rt = nt.cond,
                    zt = void 0 === Rt ? function() {
                      return !0
                    } : Rt,
                    lt = void 0 === ot,
                    Bt = null != ot ? ot : Dt,
                    Yt = tt.states[Bt];
                  if (zt(Qt, Ct)) {
                    var Nt = eD(ED((lt ? hD(it) : [].concat(Jt.exit, it, Yt.entry).filter((function(tt) {
                        return tt
                      }))).map((function(tt) {
                        return PD(tt, Kt._options.actions)
                      })), Qt, Ct), 3),
                      vt = Nt[0],
                      Ot = Nt[1],
                      St = Nt[2],
                      Mt = null != ot ? ot : Dt;
                    return {
                      value: Mt,
                      context: Ot,
                      actions: vt,
                      changed: ot !== Dt || vt.length > 0 || St,
                      matches: uD(Mt)
                    }
                  }
                }
              } catch (GD) {
                dt = {
                  error: GD
                }
              } finally {
                try {
                  It && !It.done && (qt = pt.return) && qt.call(pt)
                } finally {
                  if (dt) throw dt.error
                }
              }
            }
            return XD(Dt, Qt)
          }
        };
      return Kt
    }
    var yD = function(tt, jt) {
      return tt.actions.forEach((function(bt) {
        var dt = bt.exec;
        return dt && dt(tt.context, jt)
      }))
    };

    function LD(tt) {
      var jt = tt.initialState,
        bt = UD.NotStarted,
        dt = new Set,
        qt = {
          _machine: tt,
          send: function(qt) {
            bt === UD.Running && (jt = tt.transition(jt, qt), yD(jt, gD(qt)), dt.forEach((function(tt) {
              return tt(jt)
            })))
          },
          subscribe: function(tt) {
            return dt.add(tt), tt(jt), {
              unsubscribe: function() {
                return dt.delete(tt)
              }
            }
          },
          start: function(dt) {
            if (dt) {
              var Kt = "object" == typeof dt ? dt : {
                context: tt.config.context,
                value: dt
              };
              jt = {
                value: Kt.value,
                actions: [],
                context: Kt.context,
                matches: uD(Kt.value)
              }
            }
            return bt = UD.Running, yD(jt, xD), qt
          },
          stop: function() {
            return bt = UD.Stopped, dt.clear(), qt
          },
          get state() {
            return jt
          },
          get status() {
            return bt
          }
        };
      return qt
    }

    function kD(tt, jt) {
      let {
        getCastFn: bt,
        applyEventsSynchronously: dt,
        emitter: qt
      } = jt;
      return LD(FD({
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
          castEvent: ZD({
            lastPlayedEvent: (tt, jt) => "CAST_EVENT" === jt.type ? jt.payload.event : tt.lastPlayedEvent
          }),
          recordTimeOffset: ZD(((tt, jt) => {
            let bt = tt.timeOffset;
            return "payload" in jt && "timeOffset" in jt.payload && (bt = jt.payload.timeOffset), {
              ...tt,
              timeOffset: bt,
              baselineTime: tt.events[0].timestamp + bt
            }
          })),
          play(tt) {
            var jt;
            const {
              timer: Kt,
              events: Wt,
              baselineTime: Dt,
              lastPlayedEvent: Qt
            } = tt;
            Kt.clear();
            for (const bt of Wt) mD(bt, Dt);
            const Ct = function(tt, jt) {
              for (let bt = tt.length - 1; bt >= 0; bt--) {
                const dt = tt[bt];
                if (dt.type === HW.Meta && dt.timestamp <= jt) return tt.slice(bt)
              }
              return tt
            }(Wt, Dt);
            let Jt = null == Qt ? void 0 : Qt.timestamp;
            (null == Qt ? void 0 : Qt.type) === HW.IncrementalSnapshot && Qt.data.source === cW.MouseMove && (Jt = Qt.timestamp + (null == (jt = Qt.data.positions[0]) ? void 0 : jt.timeOffset)), Dt < (Jt || 0) && qt.emit(GW.PlayBack);
            const Vt = new Array;
            for (const dt of Ct)
              if (!(Jt && Jt < Dt && (dt.timestamp <= Jt || dt === Qt)))
                if (dt.timestamp < Dt) Vt.push(dt);
                else {
                  const tt = bt(dt, !1);
                  Kt.addAction({
                    doAction: () => {
                      tt()
                    },
                    delay: dt.delay
                  })
                } dt(Vt), qt.emit(GW.Flush), Kt.start()
          },
          pause(tt) {
            tt.timer.clear()
          },
          resetLastPlayedEvent: ZD((tt => ({
            ...tt,
            lastPlayedEvent: null
          }))),
          startLive: ZD({
            baselineTime: (tt, jt) => (tt.timer.start(), "TO_LIVE" === jt.type && jt.payload.baselineTime ? jt.payload.baselineTime : Date.now())
          }),
          addEvent: ZD(((tt, jt) => {
            const {
              baselineTime: dt,
              timer: qt,
              events: Kt
            } = tt;
            if ("ADD_EVENT" === jt.type) {
              const {
                event: tt
              } = jt.payload;
              mD(tt, dt);
              let Wt = Kt.length - 1;
              if (!Kt[Wt] || Kt[Wt].timestamp <= tt.timestamp) Kt.push(tt);
              else {
                let jt = -1,
                  bt = 0;
                for (; bt <= Wt;) {
                  const jt = Math.floor((bt + Wt) / 2);
                  Kt[jt].timestamp <= tt.timestamp ? bt = jt + 1 : Wt = jt - 1
                } - 1 === jt && (jt = bt), Kt.splice(jt, 0, tt)
              }
              const Dt = tt.timestamp < dt,
                Qt = bt(tt, Dt);
              Dt ? Qt() : qt.isActive() && qt.addAction({
                doAction: () => {
                  Qt()
                },
                delay: tt.delay
              })
            }
            return {
              ...tt,
              events: Kt
            }
          }))
        }
      }))
    }
    const fD = new Map;

    function wD(tt, jt) {
      let bt = fD.get(tt);
      return bt || (bt = new Map, fD.set(tt, bt)), bt.has(jt) || bt.set(jt, []), bt.get(jt)
    }

    function AD(tt, jt, bt) {
      return async dt => {
        if (dt && "object" === typeof dt && "rr_type" in dt) {
          if (bt && (bt.isUnchanged = !1), "ImageBitmap" === dt.rr_type && "args" in dt) {
            const qt = await AD(tt, jt, bt)(dt.args);
            return await createImageBitmap.apply(null, qt)
          }
          if ("index" in dt) {
            if (bt || null === jt) return dt;
            const {
              rr_type: tt,
              index: qt
            } = dt;
            return wD(jt, tt)[qt]
          }
          if ("args" in dt) {
            const {
              rr_type: qt,
              args: Kt
            } = dt;
            return new(0, window[qt])(...await Promise.all(Kt.map(AD(tt, jt, bt))))
          }
          if ("base64" in dt) return function(tt) {
            var jt, bt, dt, qt, Kt, Wt = .75 * tt.length,
              Dt = tt.length,
              Qt = 0;
            "=" === tt[tt.length - 1] && (Wt--, "=" === tt[tt.length - 2] && Wt--);
            var Ct = new ArrayBuffer(Wt),
              Jt = new Uint8Array(Ct);
            for (jt = 0; jt < Dt; jt += 4) bt = CD[tt.charCodeAt(jt)], dt = CD[tt.charCodeAt(jt + 1)], qt = CD[tt.charCodeAt(jt + 2)], Kt = CD[tt.charCodeAt(jt + 3)], Jt[Qt++] = bt << 2 | dt >> 4, Jt[Qt++] = (15 & dt) << 4 | qt >> 2, Jt[Qt++] = (3 & qt) << 6 | 63 & Kt;
            return Ct
          }(dt.base64);
          if ("src" in dt) {
            const jt = tt.get(dt.src);
            if (jt) return jt;
            {
              const jt = new Image;
              return jt.src = dt.src, tt.set(dt.src, jt), jt
            }
          }
          if ("data" in dt && "Blob" === dt.rr_type) {
            const qt = await Promise.all(dt.data.map(AD(tt, jt, bt)));
            return new Blob(qt, {
              type: dt.type
            })
          }
        } else if (Array.isArray(dt)) {
          return await Promise.all(dt.map(AD(tt, jt, bt)))
        }
        return dt
      }
    }
    const ta = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ja(tt) {
      let {
        mutation: jt,
        target: bt,
        type: dt,
        imageMap: qt,
        errorHandler: Kt
      } = tt;
      try {
        const tt = function(tt, jt) {
          try {
            return jt === eW.WebGL ? tt.getContext("webgl") || tt.getContext("experimental-webgl") : tt.getContext("webgl2")
          } catch (bt) {
            return null
          }
        }(bt, dt);
        if (!tt) return;
        if (jt.setter) return void(tt[jt.property] = jt.args[0]);
        const Kt = tt[jt.property],
          Wt = await Promise.all(jt.args.map(AD(qt, tt)));
        ! function(tt, jt) {
          if (!(null == jt ? void 0 : jt.constructor)) return;
          const {
            name: bt
          } = jt.constructor;
          if (!ta.includes(bt)) return;
          const dt = wD(tt, bt);
          dt.includes(jt) || dt.push(jt)
        }(tt, Kt.apply(tt, Wt))
      } catch (Wt) {
        Kt(jt, Wt)
      }
    }
    async function ba(tt) {
      let {
        event: jt,
        mutation: bt,
        target: dt,
        imageMap: qt,
        canvasEventMap: Kt,
        errorHandler: Wt
      } = tt;
      try {
        const tt = Kt.get(jt) || bt,
          Dt = "commands" in tt ? tt.commands : [tt];
        if ([eW.WebGL, eW.WebGL2].includes(bt.type)) {
          for (let tt = 0; tt < Dt.length; tt++) {
            const jt = Dt[tt];
            await ja({
              mutation: jt,
              type: bt.type,
              target: dt,
              imageMap: qt,
              errorHandler: Wt
            })
          }
          return
        }
        await async function(tt) {
          let {
            event: jt,
            mutations: bt,
            target: dt,
            imageMap: qt,
            errorHandler: Kt
          } = tt;
          const Wt = dt.getContext("2d");
          if (!Wt) return void Kt(bt[0], new Error("Canvas context is null"));
          const Dt = bt.map((async tt => Promise.all(tt.args.map(AD(qt, Wt)))));
          (await Promise.all(Dt)).forEach(((tt, dt) => {
            const Dt = bt[dt];
            try {
              if (Dt.setter) return void(Wt[Dt.property] = Dt.args[0]);
              const bt = Wt[Dt.property];
              "drawImage" === Dt.property && "string" === typeof Dt.args[0] ? (qt.get(jt), bt.apply(Wt, Dt.args)) : bt.apply(Wt, tt)
            } catch (Qt) {
              Kt(Dt, Qt)
            }
          }))
        }({
          event: jt,
          mutations: Dt,
          target: dt,
          imageMap: qt,
          errorHandler: Wt
        })
      } catch (Dt) {
        Wt(bt, Dt)
      }
    }
    class da {
      constructor(tt) {
        Kt(this, "mediaMap", new Map), Kt(this, "warn"), Kt(this, "service"), Kt(this, "speedService"), Kt(this, "emitter"), Kt(this, "getCurrentTime"), Kt(this, "metadataCallbackMap", new Map), this.warn = tt.warn, this.service = tt.service, this.speedService = tt.speedService, this.emitter = tt.emitter, this.getCurrentTime = tt.getCurrentTime, this.emitter.on(GW.Start, this.start.bind(this)), this.emitter.on(GW.SkipStart, this.start.bind(this)), this.emitter.on(GW.Pause, this.pause.bind(this)), this.emitter.on(GW.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((jt, bt) => {
          this.syncTargetWithState(bt), tt.pause && bt.pause()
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
          time: jt,
          target: bt,
          mediaState: dt
        } = tt;
        if (dt.isPlaying) {
          const tt = (jt - dt.lastInteractionTimeOffset) / 1e3 * dt.playbackRate,
            qt = "duration" in bt && bt.duration;
          if (Number.isNaN(qt)) return void this.waitForMetadata(bt);
          let Kt = dt.currentTimeAtLastInteraction + tt;
          bt.loop && !1 !== qt && (Kt %= qt), bt.currentTime = Kt
        } else bt.pause(), bt.currentTime = dt.currentTimeAtLastInteraction
      }
      waitForMetadata(tt) {
        if (this.metadataCallbackMap.has(tt)) return;
        if (!("addEventListener" in tt)) return;
        const jt = () => {
          this.metadataCallbackMap.delete(tt);
          const jt = this.mediaMap.get(tt);
          jt && this.seekTo({
            time: this.getCurrentTime(),
            target: tt,
            mediaState: jt
          })
        };
        this.metadataCallbackMap.set(tt, jt), tt.addEventListener("loadedmetadata", jt, {
          once: !0
        })
      }
      getMediaStateFromMutation(tt) {
        let {
          target: jt,
          timeOffset: bt,
          mutation: dt
        } = tt;
        const qt = this.mediaMap.get(jt),
          {
            type: Kt,
            playbackRate: Wt,
            currentTime: Dt,
            muted: Qt,
            volume: Ct,
            loop: Jt
          } = dt;
        return {
          isPlaying: Kt === UW.Play || Kt !== UW.Pause && ((null == qt ? void 0 : qt.isPlaying) || null !== jt.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Dt ?? (null == qt ? void 0 : qt.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: bt,
          playbackRate: Wt ?? (null == qt ? void 0 : qt.playbackRate) ?? 1,
          volume: Ct ?? (null == qt ? void 0 : qt.volume) ?? 1,
          muted: Qt ?? (null == qt ? void 0 : qt.muted) ?? null === jt.getAttribute("muted"),
          loop: Jt ?? (null == qt ? void 0 : qt.loop) ?? null === jt.getAttribute("loop")
        }
      }
      syncTargetWithState(tt) {
        const jt = this.mediaMap.get(tt);
        if (!jt) return;
        const {
          muted: bt,
          loop: dt,
          volume: qt,
          isPlaying: Kt
        } = jt, Wt = this.service.state.matches("paused"), Dt = jt.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: tt,
            mediaState: jt
          }), tt.volume !== qt && (tt.volume = qt), tt.muted = bt, tt.loop = dt, tt.playbackRate !== Dt && (tt.playbackRate = Dt), Kt && !Wt ? tt.play() : tt.pause()
        } catch (Qt) {
          this.warn(`Failed to replay media interactions: ${Qt.message||Qt}`)
        }
      }
      addMediaElements(tt, jt, bt) {
        if (!["AUDIO", "VIDEO"].includes(tt.nodeName)) return;
        const dt = tt,
          qt = bt.getMeta(dt);
        if (!qt || !("attributes" in qt)) return;
        const Kt = this.service.state.matches("paused"),
          Wt = qt.attributes;
        let Dt = !1;
        Dt = Wt.rr_mediaState ? "played" === Wt.rr_mediaState : null !== dt.getAttribute("autoplay"), Dt && Kt && dt.pause();
        let Qt = 1;
        "number" === typeof Wt.rr_mediaPlaybackRate && (Qt = Wt.rr_mediaPlaybackRate);
        let Ct = !1;
        Ct = "boolean" === typeof Wt.rr_mediaMuted ? Wt.rr_mediaMuted : null !== dt.getAttribute("muted");
        let Jt = !1;
        Jt = "boolean" === typeof Wt.rr_mediaLoop ? Wt.rr_mediaLoop : null !== dt.getAttribute("loop");
        let Vt = 1;
        "number" === typeof Wt.rr_mediaVolume && (Vt = Wt.rr_mediaVolume);
        let pt = 0;
        "number" === typeof Wt.rr_mediaCurrentTime && (pt = Wt.rr_mediaCurrentTime), this.mediaMap.set(dt, {
          isPlaying: Dt,
          currentTimeAtLastInteraction: pt,
          lastInteractionTimeOffset: jt,
          playbackRate: Qt,
          volume: Vt,
          muted: Ct,
          loop: Jt
        }), this.syncTargetWithState(dt)
      }
      mediaMutation(tt) {
        let {
          target: jt,
          timeOffset: bt,
          mutation: dt
        } = tt;
        this.mediaMap.set(jt, this.getMediaStateFromMutation({
          target: jt,
          timeOffset: bt,
          mutation: dt
        })), this.syncTargetWithState(jt)
      }
      isSupportedMediaElement(tt) {
        return ["AUDIO", "VIDEO"].includes(tt.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function qa(tt, jt) {
      if ("DIALOG" !== tt.nodeName || tt instanceof dK) return;
      const bt = tt,
        dt = bt.open,
        qt = dt && bt.matches("dialog:modal"),
        Kt = bt.getAttribute("rr_open_mode"),
        Wt = "string" === typeof(null == jt ? void 0 : jt.attributes.open) || "string" === typeof bt.getAttribute("open"),
        Dt = "modal" === Kt;
      dt && !(qt && "non-modal" === Kt || !qt && Dt) || (bt.isConnected ? (dt && bt.close(), Wt && (Dt ? bt.showModal() : bt.show())) : console.warn("dialog is not attached to the dom", bt))
    }

    function Ka(tt, jt) {
      if ("DIALOG" !== tt.nodeName || tt instanceof dK) return;
      const bt = tt;
      bt.isConnected ? null === jt.attributes.open && (bt.removeAttribute("open"), bt.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", bt)
    }
    const Wa = function(tt) {
        return {
          all: tt = tt || new Map,
          on: function(jt, bt) {
            var dt = tt.get(jt);
            dt ? dt.push(bt) : tt.set(jt, [bt])
          },
          off: function(jt, bt) {
            var dt = tt.get(jt);
            dt && (bt ? dt.splice(dt.indexOf(bt) >>> 0, 1) : tt.set(jt, []))
          },
          emit: function(jt, bt) {
            var dt = tt.get(jt);
            dt && dt.slice().map((function(tt) {
              tt(bt)
            })), (dt = tt.get("*")) && dt.slice().map((function(tt) {
              tt(jt, bt)
            }))
          }
        }
      },
      Da = "[replayer]",
      aa = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Qa(tt) {
      return tt.type == HW.IncrementalSnapshot && (tt.data.source == cW.TouchMove || tt.data.source == cW.MouseInteraction && tt.data.type == sW.TouchStart)
    }
    class Ca {
      constructor(tt, jt) {
        var bt = this;
        if (Kt(this, "wrapper"), Kt(this, "iframe"), Kt(this, "UNSAFE_replayCanvas", !1), Kt(this, "service"), Kt(this, "speedService"), Kt(this, "config"), Kt(this, "usingVirtualDom", !1), Kt(this, "virtualDom", new NK), Kt(this, "mouse"), Kt(this, "mouseTail", null), Kt(this, "tailPositions", []), Kt(this, "emitter", Wa()), Kt(this, "nextUserInteractionEvent"), Kt(this, "legacy_missingNodeRetryMap", {}), Kt(this, "cache", wb()), Kt(this, "imageMap", new Map), Kt(this, "canvasEventMap", new Map), Kt(this, "mirror", Ot()), Kt(this, "styleMirror", new NW), Kt(this, "mediaManager"), Kt(this, "firstFullSnapshot", null), Kt(this, "newDocumentQueue", []), Kt(this, "mousePos", null), Kt(this, "touchActive", null), Kt(this, "lastMouseDownEvent", null), Kt(this, "lastHoveredRootNode"), Kt(this, "lastSelectionData", null), Kt(this, "constructedStyleMutations", []), Kt(this, "adoptedStyleSheets", []), Kt(this, "handleResize", (tt => {
            this.iframe.style.display = "inherit";
            for (const jt of [this.mouseTail, this.iframe]) jt && (jt.setAttribute("width", String(tt.width)), jt.setAttribute("height", String(tt.height)))
          })), Kt(this, "applyEventsSynchronously", (tt => {
            for (const jt of tt) {
              switch (jt.type) {
                case HW.DomContentLoaded:
                case HW.Load:
                  continue;
                case HW.FullSnapshot:
                case HW.Meta:
                case HW.Plugin:
                case HW.IncrementalSnapshot:
              }
              this.getCastFn(jt, !0)()
            }
          })), Kt(this, "getCastFn", (function(tt) {
            let jt, dt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (tt.type) {
              case HW.DomContentLoaded:
              case HW.Load:
                break;
              case HW.Custom:
                jt = () => {
                  bt.emitter.emit(GW.CustomEvent, tt)
                };
                break;
              case HW.Meta:
                jt = () => bt.emitter.emit(GW.Resize, {
                  width: tt.data.width,
                  height: tt.data.height
                });
                break;
              case HW.FullSnapshot:
                jt = () => {
                  var jt;
                  if (bt.firstFullSnapshot) {
                    if (bt.firstFullSnapshot === tt) return void(bt.firstFullSnapshot = !0)
                  } else bt.firstFullSnapshot = !0;
                  bt.mediaManager.reset(), bt.styleMirror.reset(), bt.rebuildFullSnapshot(tt, dt), null == (jt = bt.iframe.contentWindow) || jt.scrollTo(tt.data.initialOffset)
                };
                break;
              case HW.IncrementalSnapshot:
                jt = () => {
                  if (bt.applyIncremental(tt, dt), !dt && (tt === bt.nextUserInteractionEvent && (bt.nextUserInteractionEvent = null, bt.backToNormal()), bt.config.skipInactive && !bt.nextUserInteractionEvent)) {
                    for (const jt of bt.service.state.context.events)
                      if (!(jt.timestamp <= tt.timestamp) && bt.isUserInteraction(jt)) {
                        jt.delay - tt.delay > bt.config.inactivePeriodThreshold * bt.speedService.state.context.timer.speed && (bt.nextUserInteractionEvent = jt);
                        break
                      } if (bt.nextUserInteractionEvent) {
                      const jt = bt.nextUserInteractionEvent.delay - tt.delay,
                        dt = {
                          speed: Math.min(Math.round(jt / 5e3), bt.config.maxSpeed)
                        };
                      bt.speedService.send({
                        type: "FAST_FORWARD",
                        payload: dt
                      }), bt.emitter.emit(GW.SkipStart, dt)
                    }
                  }
                }
            }
            return () => {
              jt && jt();
              for (const jt of bt.config.plugins || []) jt.handler && jt.handler(tt, dt, {
                replayer: bt
              });
              bt.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: tt
                }
              });
              const qt = bt.service.state.context.events.length - 1;
              if (!bt.config.liveMode && tt === bt.service.state.context.events[qt]) {
                const jt = () => {
                  qt < bt.service.state.context.events.length - 1 || (bt.backToNormal(), bt.service.send("END"), bt.emitter.emit(GW.Finish))
                };
                let dt = 50;
                tt.type === HW.IncrementalSnapshot && tt.data.source === cW.MouseMove && tt.data.positions.length && (dt += Math.max(0, -tt.data.positions[0].timeOffset)), setTimeout(jt, dt)
              }
              bt.emitter.emit(GW.EventCast, tt)
            }
          })), !(null == jt ? void 0 : jt.liveMode) && tt.length < 2) throw new Error("Replayer need at least 2 events.");
        const dt = {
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
          mouseTail: aa,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, dt, jt), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(GW.Resize, this.handleResize), this.setupDom();
        for (const Kt of this.config.plugins || []) Kt.getMirror && Kt.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(GW.Flush, (() => {
          if (this.usingVirtualDom) {
            const bt = {
              mirror: this.mirror,
              applyCanvas: (tt, jt, bt) => {
                ba({
                  event: tt,
                  mutation: jt,
                  target: bt,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (tt, jt) => {
                tt.source === cW.StyleSheetRule ? this.applyStyleSheetRule(tt, jt) : tt.source === cW.StyleDeclaration && this.applyStyleDeclaration(tt, jt)
              },
              afterAppend: (tt, jt) => {
                for (const bt of this.config.plugins || []) bt.onBuild && bt.onBuild(tt, {
                  id: jt,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              RK(this.iframe.contentDocument, this.virtualDom, bt, this.virtualDom.mirror)
            } catch (tt) {
              this.warn(tt)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const tt in this.legacy_missingNodeRetryMap) try {
                const jt = this.legacy_missingNodeRetryMap[tt],
                  dt = lK(jt.node, this.mirror, this.virtualDom.mirror);
                RK(dt, jt.node, bt, this.virtualDom.mirror), jt.node = dt
              } catch (jt) {
                this.warn(jt)
              }
            this.constructedStyleMutations.forEach((tt => {
              this.applyStyleSheetMutation(tt)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((tt => {
              this.applyAdoptedStyleSheet(tt)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [tt, jt] = this.lastMouseDownEvent;
            tt.dispatchEvent(jt)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(GW.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const qt = new sD([], {
          speed: this.config.speed
        });
        this.service = kD({
          events: tt.map((tt => jt && jt.unpackFn ? jt.unpackFn(tt) : tt)).sort(((tt, jt) => tt.timestamp - jt.timestamp)),
          timer: qt,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((tt => {
          this.emitter.emit(GW.StateChange, {
            player: tt
          })
        })), this.speedService = LD(FD({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: qt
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
            setSpeed: (tt, jt) => {
              "payload" in jt && tt.timer.setSpeed(jt.payload.speed)
            },
            recordSpeed: ZD({
              normalSpeed: tt => tt.timer.speed
            }),
            restoreSpeed: tt => {
              tt.timer.setSpeed(tt.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((tt => {
          this.emitter.emit(GW.StateChange, {
            speed: tt
          })
        })), this.mediaManager = new da({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Wt = this.service.state.context.events.find((tt => tt.type === HW.Meta)),
          Dt = this.service.state.context.events.find((tt => tt.type === HW.FullSnapshot));
        if (Wt) {
          const {
            width: tt,
            height: jt
          } = Wt.data;
          setTimeout((() => {
            this.emitter.emit(GW.Resize, {
              width: tt,
              height: jt
            })
          }), 0)
        }
        Dt && setTimeout((() => {
          var tt;
          this.firstFullSnapshot || (this.firstFullSnapshot = Dt, this.rebuildFullSnapshot(Dt), null == (tt = this.iframe.contentWindow) || tt.scrollTo(Dt.data.initialOffset))
        }), 1), this.service.state.context.events.find(Qa) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(tt, jt) {
        return this.emitter.on(tt, jt), this
      }
      off(tt, jt) {
        return this.emitter.off(tt, jt), this
      }
      setConfig(tt) {
        Object.keys(tt).forEach((jt => {
          tt[jt], this.config[jt] = tt[jt]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof tt.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: tt.speed
          }
        }), "undefined" !== typeof tt.mouseTail && (!1 === tt.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const tt = this.service.state.context.events[0],
          jt = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: tt.timestamp,
          endTime: jt.timestamp,
          totalTime: jt.timestamp - tt.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: tt,
          events: jt
        } = this.service.state.context;
        return tt - jt[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var jt, bt;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: tt
          }
        }), null == (bt = null == (jt = this.iframe.contentDocument) ? void 0 : jt.getElementsByTagName("html")[0]) || bt.classList.remove("rrweb-paused"), this.emitter.emit(GW.Start)
      }
      pause(tt) {
        var jt, bt;
        void 0 === tt && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof tt && (this.play(tt), this.service.send({
          type: "PAUSE"
        })), null == (bt = null == (jt = this.iframe.contentDocument) ? void 0 : jt.getElementsByTagName("html")[0]) || bt.classList.add("rrweb-paused"), this.emitter.emit(GW.Pause)
      }
      resume() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(tt), this.emitter.emit(GW.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(GW.Destroy)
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
        const jt = this.config.unpackFn ? this.config.unpackFn(tt) : tt;
        Qa(jt) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: jt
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
        this.cache = wb()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(tt) {
          var jt;
          if (!tt.root.isConnected) throw new Error(Ab);
          const bt = tt.root.ownerDocument.createElement("iframe");
          for (const [qt, Kt] of Object.entries(tt.iframeAttributes || {})) "sandbox" !== qt && bt.setAttribute(qt, Kt);
          bt.setAttribute("sandbox", "allow-same-origin"), tt.root.appendChild(bt);
          const dt = bt.contentDocument;
          if (!dt || !bt.contentWindow) throw null == (jt = bt.parentNode) || jt.removeChild(bt), new Error(Ab);
          return td.add(dt), bt
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (cD(this.iframe.contentWindow, this.iframe.contentDocument), TW(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const bt = [],
          dt = new Set,
          qt = (jt, qt) => {
            if ("DIALOG" === jt.nodeName && dt.add(jt), this.collectIframeAndAttachDocument(bt, jt), this.mediaManager.isSupportedMediaElement(jt)) {
              const {
                events: bt
              } = this.service.state.context;
              this.mediaManager.addMediaElements(jt, tt.timestamp - bt[0].timestamp, this.mirror)
            }
            for (const tt of this.config.plugins || []) tt.onBuild && tt.onBuild(jt, {
              id: qt,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Kd(tt.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: qt,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), qt(this.iframe.contentDocument, tt.data.node.id);
        for (const {
            mutationInQueue: Dt,
            builtNode: Qt
          }
          of bt) this.attachDocumentToIframe(Dt, Qt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== Dt));
        const {
          documentElement: Kt,
          head: Wt
        } = this.iframe.contentDocument;
        this.insertStyleRules(Kt, Wt), dt.forEach((tt => qa(tt))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(GW.FullsnapshotRebuilded, tt), jt || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(tt, jt) {
        var bt;
        const dt = (qt = this.config.blockClass, [`.${qt} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var qt;
        if (this.config.pauseAnimation && dt.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), dt.length)
          if (this.usingVirtualDom) {
            const bt = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(bt, ZK(bt, this.virtualDom.unserializedId)), tt.insertBefore(bt, jt), bt.rules.push({
              source: cW.StyleSheetRule,
              adds: dt.map(((tt, jt) => ({
                rule: tt,
                index: jt
              })))
            })
          } else {
            const qt = document.createElement("style");
            tt.insertBefore(qt, jt);
            for (let tt = 0; tt < dt.length; tt++) null == (bt = qt.sheet) || bt.insertRule(dt[tt], tt)
          }
      }
      attachDocumentToIframe(tt, jt) {
        const bt = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          dt = [],
          qt = new Set,
          Kt = (tt, Kt) => {
            "DIALOG" === tt.nodeName && qt.add(tt), this.collectIframeAndAttachDocument(dt, tt);
            const Wt = bt.getMeta(tt);
            if ((null == Wt ? void 0 : Wt.type) === xW.Element && "HTML" === (null == Wt ? void 0 : Wt.tagName.toUpperCase())) {
              const {
                documentElement: tt,
                head: bt
              } = jt.contentDocument;
              this.insertStyleRules(tt, bt)
            }
            if (!this.usingVirtualDom)
              for (const jt of this.config.plugins || []) jt.onBuild && jt.onBuild(tt, {
                id: Kt,
                replayer: this
              })
          };
        qd(tt.node, {
          doc: jt.contentDocument,
          mirror: bt,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Kt,
          cache: this.cache
        }), Kt(jt.contentDocument, tt.node.id);
        for (const {
            mutationInQueue: Wt,
            builtNode: Dt
          }
          of dt) this.attachDocumentToIframe(Wt, Dt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== Wt));
        qt.forEach((tt => qa(tt)))
      }
      collectIframeAndAttachDocument(tt, jt) {
        if (rW(jt, this.mirror)) {
          const bt = this.newDocumentQueue.find((tt => tt.parentId === this.mirror.getId(jt)));
          bt && tt.push({
            mutationInQueue: bt,
            builtNode: jt
          })
        }
      }
      waitForStylesheetLoad() {
        var tt;
        const jt = null == (tt = this.iframe.contentDocument) ? void 0 : tt.head;
        if (jt) {
          const tt = new Set;
          let bt, dt = this.service.state;
          const qt = () => {
            dt = this.service.state
          };
          this.emitter.on(GW.Start, qt), this.emitter.on(GW.Pause, qt);
          const Kt = () => {
            this.emitter.off(GW.Start, qt), this.emitter.off(GW.Pause, qt)
          };
          jt.querySelectorAll('link[rel="stylesheet"]').forEach((jt => {
            jt.sheet || (tt.add(jt), jt.addEventListener("load", (() => {
              tt.delete(jt), 0 === tt.size && -1 !== bt && (dt.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(GW.LoadStylesheetEnd), bt && clearTimeout(bt), Kt())
            })))
          })), tt.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(GW.LoadStylesheetStart), bt = setTimeout((() => {
            dt.matches("playing") && this.play(this.getCurrentTime()), bt = -1, Kt()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const tt = [];
        for (const jt of this.service.state.context.events)
          if (jt.type === HW.IncrementalSnapshot && jt.data.source === cW.CanvasMutation) {
            tt.push(this.deserializeAndPreloadCanvasEvents(jt.data, jt));
            ("commands" in jt.data ? jt.data.commands : [jt.data]).forEach((tt => {
              this.preloadImages(tt, jt)
            }))
          } return Promise.all(tt)
      }
      preloadImages(tt, jt) {
        if ("drawImage" === tt.property && "string" === typeof tt.args[0] && !this.imageMap.has(jt)) {
          const tt = document.createElement("canvas"),
            jt = tt.getContext("2d"),
            bt = null == jt ? void 0 : jt.createImageData(tt.width, tt.height);
          null == jt || jt.putImageData(bt, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(tt, jt) {
        if (!this.canvasEventMap.has(jt)) {
          const bt = {
            isUnchanged: !0
          };
          if ("commands" in tt) {
            const dt = await Promise.all(tt.commands.map((async tt => {
              const jt = await Promise.all(tt.args.map(AD(this.imageMap, null, bt)));
              return {
                ...tt,
                args: jt
              }
            })));
            !1 === bt.isUnchanged && this.canvasEventMap.set(jt, {
              ...tt,
              commands: dt
            })
          } else {
            const dt = await Promise.all(tt.args.map(AD(this.imageMap, null, bt)));
            !1 === bt.isUnchanged && this.canvasEventMap.set(jt, {
              ...tt,
              args: dt
            })
          }
        }
      }
      applyIncremental(tt, jt) {
        var bt, dt, qt;
        const {
          data: Kt
        } = tt;
        switch (Kt.source) {
          case cW.Mutation:
            try {
              this.applyMutation(Kt, jt)
            } catch (Wt) {
              this.warn(`Exception in mutation ${Wt.message||Wt}`, Kt)
            }
            break;
          case cW.Drag:
          case cW.TouchMove:
          case cW.MouseMove:
            if (jt) {
              const tt = Kt.positions[Kt.positions.length - 1];
              this.mousePos = {
                x: tt.x,
                y: tt.y,
                id: tt.id,
                debugData: Kt
              }
            } else Kt.positions.forEach((bt => {
              const dt = {
                doAction: () => {
                  this.moveAndHover(bt.x, bt.y, bt.id, jt, Kt)
                },
                delay: bt.timeOffset + tt.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(dt)
            })), this.timer.addAction({
              doAction() {},
              delay: tt.delay - (null == (bt = Kt.positions[0]) ? void 0 : bt.timeOffset)
            });
            break;
          case cW.MouseInteraction: {
            if (-1 === Kt.id) break;
            const tt = new Event(Mt(sW[Kt.type])),
              bt = this.mirror.Nqt(Kt.id);
            if (!bt) return this.debugNodeNotFound(Kt, Kt.id);
            this.emitter.emit(GW.MouseInteraction, {
              type: Kt.type,
              target: bt
            });
            const {
              triggerFocus: dt
            } = this.config;
            switch (Kt.type) {
              case sW.Blur:
                "blur" in bt && bt.blur();
                break;
              case sW.Focus:
                dt && bt.focus && bt.focus({
                  preventScroll: !0
                });
                break;
              case sW.Click:
              case sW.TouchStart:
              case sW.TouchEnd:
              case sW.MouseDown:
              case sW.MouseUp:
                jt ? (Kt.type === sW.TouchStart ? this.touchActive = !0 : Kt.type === sW.TouchEnd && (this.touchActive = !1), Kt.type === sW.MouseDown ? this.lastMouseDownEvent = [bt, tt] : Kt.type === sW.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Kt.x || 0,
                  y: Kt.y || 0,
                  id: Kt.id,
                  debugData: Kt
                }) : (Kt.type === sW.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Kt.x || 0, Kt.y || 0, Kt.id, jt, Kt), Kt.type === sW.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Kt.type === sW.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Kt.type === sW.TouchEnd ? this.mouse.classList.remove("touch-active") : bt.dispatchEvent(tt));
                break;
              case sW.TouchCancel:
                jt ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                bt.dispatchEvent(tt)
            }
            break
          }
          case cW.Scroll:
            if (-1 === Kt.id) break;
            if (this.usingVirtualDom) {
              const tt = this.virtualDom.mirror.Nqt(Kt.id);
              if (!tt) return this.debugNodeNotFound(Kt, Kt.id);
              tt.scrollData = Kt;
              break
            }
            this.applyScroll(Kt, jt);
            break;
          case cW.ViewportResize:
            this.emitter.emit(GW.Resize, {
              width: Kt.width,
              height: Kt.height
            });
            break;
          case cW.Input:
            if (-1 === Kt.id) break;
            if (this.usingVirtualDom) {
              const tt = this.virtualDom.mirror.Nqt(Kt.id);
              if (!tt) return this.debugNodeNotFound(Kt, Kt.id);
              tt.inputData = Kt;
              break
            }
            this.applyInput(Kt);
            break;
          case cW.MediaInteraction: {
            const jt = this.usingVirtualDom ? this.virtualDom.mirror.Nqt(Kt.id) : this.mirror.Nqt(Kt.id);
            if (!jt) return this.debugNodeNotFound(Kt, Kt.id);
            const bt = jt,
              {
                events: dt
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: bt,
              timeOffset: tt.timestamp - dt[0].timestamp,
              mutation: Kt
            });
            break
          }
          case cW.StyleSheetRule:
          case cW.StyleDeclaration:
            this.usingVirtualDom ? Kt.styleId ? this.constructedStyleMutations.push(Kt) : Kt.id && (null == (dt = this.virtualDom.mirror.Nqt(Kt.id)) || dt.rules.push(Kt)) : this.applyStyleSheetMutation(Kt);
            break;
          case cW.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const jt = this.virtualDom.mirror.Nqt(Kt.id);
              if (!jt) return this.debugNodeNotFound(Kt, Kt.id);
              jt.canvasMutations.push({
                event: tt,
                mutation: Kt
              })
            } else {
              const jt = this.mirror.Nqt(Kt.id);
              if (!jt) return this.debugNodeNotFound(Kt, Kt.id);
              ba({
                event: tt,
                mutation: Kt,
                target: jt,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case cW.Font:
            try {
              const tt = new FontFace(Kt.family, Kt.buffer ? new Uint8Array(JSON.parse(Kt.fontSource)) : Kt.fontSource, Kt.descriptors);
              null == (qt = this.iframe.contentDocument) || qt.fonts.add(tt)
            } catch (Wt) {
              this.warn(Wt)
            }
            break;
          case cW.Selection:
            if (jt) {
              this.lastSelectionData = Kt;
              break
            }
            this.applySelection(Kt);
            break;
          case cW.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Kt) : this.applyAdoptedStyleSheet(Kt)
        }
      }
      applyMutation(tt, jt) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && jt && (this.usingVirtualDom = !0, xK(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Qt in this.legacy_missingNodeRetryMap) try {
            const tt = this.legacy_missingNodeRetryMap[Qt],
              jt = GK(tt.node, this.virtualDom, this.mirror);
            jt && (tt.node = jt)
          } catch (Dt) {
            this.warn(Dt)
          }
        const bt = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        tt.removes = tt.removes.filter((jt => !!bt.Nqt(jt.id) || (this.warnNodeNotFound(tt, jt.id), !1))), tt.removes.forEach((jt => {
          var dt;
          const qt = bt.Nqt(jt.id);
          if (!qt) return;
          let Kt = bt.Nqt(jt.parentId);
          if (!Kt) return this.warnNodeNotFound(tt, jt.parentId);
          if (jt.isShadow && zW(Kt) && (Kt = Kt.shadowRoot), bt.removeNodeFromMap(qt), Kt) try {
            Kt.removeChild(qt), this.usingVirtualDom && "#text" === qt.nodeName && "STYLE" === Kt.nodeName && (null == (dt = Kt.rules) ? void 0 : dt.length) > 0 && (Kt.rules = [])
          } catch (Dt) {
            if (!(Dt instanceof DOMException)) throw Dt;
            this.warn("parent could not remove child in mutation", Kt, qt, tt)
          }
        }));
        const dt = {
            ...this.legacy_missingNodeRetryMap
          },
          qt = [],
          Kt = tt => {
            var jt, Kt;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Wt = bt.Nqt(tt.parentId);
            if (!Wt) return tt.node.type === xW.Document ? this.newDocumentQueue.push(tt) : qt.push(tt);
            tt.node.isShadow && (zW(Wt) || Wt.attachShadow({
              mode: "open"
            }), Wt = Wt.shadowRoot);
            let Dt = null,
              Qt = null;
            if (tt.previousId && (Dt = bt.Nqt(tt.previousId)), tt.nextId && (Qt = bt.Nqt(tt.nextId)), (tt => {
                let jt = null;
                return tt.nextId && (jt = bt.Nqt(tt.nextId)), null !== tt.nextId && void 0 !== tt.nextId && -1 !== tt.nextId && !jt
              })(tt)) return qt.push(tt);
            if (tt.node.rootId && !bt.Nqt(tt.node.rootId)) return;
            const Ct = tt.node.rootId ? bt.Nqt(tt.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (rW(Wt, bt)) return void this.attachDocumentToIframe(tt, Wt);
            const Jt = (tt, jt) => {
                if (!this.usingVirtualDom) {
                  qa(tt);
                  for (const bt of this.config.plugins || []) bt.onBuild && bt.onBuild(tt, {
                    id: jt,
                    replayer: this
                  })
                }
              },
              Vt = qd(tt.node, {
                doc: Ct,
                mirror: bt,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Jt
              });
            if (-1 === tt.previousId || -1 === tt.nextId) return void(dt[tt.node.id] = {
              node: Vt,
              mutation: tt
            });
            const pt = bt.getMeta(Wt);
            if (pt && pt.type === xW.Element && tt.node.type === xW.Text) {
              const tt = Array.isArray(Wt.childNodes) ? Wt.childNodes : Array.from(Wt.childNodes);
              if ("textarea" === pt.tagName)
                for (const jt of tt) jt.nodeType === Wt.TEXT_NODE && Wt.removeChild(jt);
              else if ("style" === pt.tagName && 1 === tt.length)
                for (const jt of tt) jt.nodeType !== Wt.TEXT_NODE || bt.hasNode(jt) || (Vt.textContent = jt.textContent, Wt.removeChild(jt))
            } else if ((null == pt ? void 0 : pt.type) === xW.Document) {
              const bt = Wt;
              tt.node.type === xW.DocumentType && (null == (jt = bt.childNodes[0]) ? void 0 : jt.nodeType) === Node.DOCUMENT_TYPE_NODE && bt.removeChild(bt.childNodes[0]), "HTML" === Vt.nodeName && bt.documentElement && bt.removeChild(bt.documentElement)
            }
            if (Dt && Dt.nextSibling && Dt.nextSibling.parentNode ? Wt.insertBefore(Vt, Dt.nextSibling) : Qt && Qt.parentNode ? Wt.contains(Qt) ? Wt.insertBefore(Vt, Qt) : Wt.insertBefore(Vt, null) : Wt.appendChild(Vt), Jt(Vt, tt.node.id), this.usingVirtualDom && "#text" === Vt.nodeName && "STYLE" === Wt.nodeName && (null == (Kt = Wt.rules) ? void 0 : Kt.length) > 0 && (Wt.rules = []), rW(Vt, this.mirror)) {
              const tt = this.mirror.getId(Vt),
                jt = this.newDocumentQueue.find((jt => jt.parentId === tt));
              jt && (this.attachDocumentToIframe(jt, Vt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== jt)))
            }(tt.previousId || tt.nextId) && this.legacy_resolveMissingNode(dt, Wt, Vt, tt)
          };
        tt.adds.forEach((tt => {
          Kt(tt)
        }));
        const Wt = Date.now();
        for (; qt.length;) {
          const tt = nW(qt);
          if (qt.length = 0, Date.now() - Wt > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", tt);
            break
          }
          for (const jt of tt) {
            bt.Nqt(jt.value.parentId) ? oW(jt, (tt => {
              Kt(tt)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", jt)
          }
        }
        Object.keys(dt).length && Object.assign(this.legacy_missingNodeRetryMap, dt), YW(tt.texts).forEach((jt => {
          var dt;
          const qt = bt.Nqt(jt.id);
          if (!qt) {
            if (tt.removes.find((tt => tt.id === jt.id))) return;
            return this.warnNodeNotFound(tt, jt.id)
          }
          const Kt = qt.parentElement;
          if (jt.value && Kt && "STYLE" === Kt.tagName ? qt.textContent = fb(jt.value, this.cache) : qt.textContent = jt.value, this.usingVirtualDom) {
            const tt = qt.parentNode;
            (null == (dt = null == tt ? void 0 : tt.rules) ? void 0 : dt.length) > 0 && (tt.rules = [])
          }
        })), tt.attributes.forEach((jt => {
          var dt;
          const qt = bt.Nqt(jt.id);
          if (!qt) {
            if (tt.removes.find((tt => tt.id === jt.id))) return;
            return this.warnNodeNotFound(tt, jt.id)
          }
          for (const tt in jt.attributes)
            if ("string" === typeof tt) {
              const Wt = jt.attributes[tt];
              if (null === Wt) qt.removeAttribute(tt), "open" === tt && Ka(qt, jt);
              else if ("string" === typeof Wt) try {
                if ("_cssText" === tt && ("LINK" === qt.nodeName || "STYLE" === qt.nodeName)) try {
                  const tt = bt.getMeta(qt),
                    dt = qd({
                      ...tt,
                      attributes: {
                        ...tt.attributes,
                        ...jt.attributes
                      }
                    }, {
                      doc: qt.ownerDocument,
                      mirror: bt,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(tt.attributes, jt.attributes);
                  const Kt = qt.nextSibling,
                    Wt = qt.parentNode;
                  if (dt && Wt) {
                    Wt.removeChild(qt), Wt.insertBefore(dt, Kt), bt.replace(jt.id, dt);
                    break
                  }
                } catch (Kt) {}
                if ("value" === tt && "TEXTAREA" === qt.nodeName) {
                  const tt = qt;
                  tt.childNodes.forEach((jt => tt.removeChild(jt)));
                  const jt = null == (dt = qt.ownerDocument) ? void 0 : dt.createTextNode(Wt);
                  jt && tt.appendChild(jt)
                } else qt.setAttribute(tt, Wt);
                "rr_open_mode" === tt && "DIALOG" === qt.nodeName && qa(qt, jt)
              } catch (Dt) {
                this.warn("An error occurred may due to the checkout feature.", Dt)
              } else if ("style" === tt) {
                const tt = Wt,
                  jt = qt;
                for (const bt in tt)
                  if (!1 === tt[bt]) jt.style.removeProperty(bt);
                  else if (tt[bt] instanceof Array) {
                  const dt = tt[bt];
                  jt.style.setProperty(bt, dt[0], dt[1])
                } else {
                  const dt = tt[bt];
                  jt.style.setProperty(bt, dt)
                }
              }
            }
        }))
      }
      applyScroll(tt, jt) {
        var bt, dt;
        const qt = this.mirror.Nqt(tt.id);
        if (!qt) return this.debugNodeNotFound(tt, tt.id);
        const Kt = this.mirror.getMeta(qt);
        if (qt === this.iframe.contentDocument) null == (bt = this.iframe.contentWindow) || bt.scrollTo({
          top: tt.y,
          left: tt.x,
          behavior: jt ? "auto" : "smooth"
        });
        else if ((null == Kt ? void 0 : Kt.type) === xW.Document) null == (dt = qt.defaultView) || dt.scrollTo({
          top: tt.y,
          left: tt.x,
          behavior: jt ? "auto" : "smooth"
        });
        else try {
          qt.scrollTo({
            top: tt.y,
            left: tt.x,
            behavior: jt ? "auto" : "smooth"
          })
        } catch (Wt) {}
      }
      applyInput(tt) {
        const jt = this.mirror.Nqt(tt.id);
        if (!jt) return this.debugNodeNotFound(tt, tt.id);
        try {
          jt.checked = tt.isChecked, jt.value = tt.text
        } catch (bt) {}
      }
      applySelection(tt) {
        try {
          const jt = new Set,
            bt = tt.Dn.map((tt => {
              let {
                start: bt,
                startOffset: dt,
                end: qt,
                endOffset: Kt
              } = tt;
              const Wt = this.mirror.Nqt(bt),
                Dt = this.mirror.Nqt(qt);
              if (!Wt || !Dt) return;
              const Qt = new Range;
              Qt.setStart(Wt, dt), Qt.setEnd(Dt, Kt);
              const Ct = Wt.ownerDocument,
                Jt = null == Ct ? void 0 : Ct.getSelection();
              return Jt && jt.add(Jt), {
                range: Qt,
                selection: Jt
              }
            }));
          jt.forEach((tt => tt.removeAllRanges())), bt.forEach((tt => {
            var jt;
            return tt && (null == (jt = tt.selection) ? void 0 : jt.addRange(tt.range))
          }))
        } catch (jt) {}
      }
      applyStyleSheetMutation(tt) {
        var jt;
        let bt = null;
        tt.styleId ? bt = this.styleMirror.getStyle(tt.styleId) : tt.id && (bt = (null == (jt = this.mirror.Nqt(tt.id)) ? void 0 : jt.sheet) || null), bt && (tt.source === cW.StyleSheetRule ? this.applyStyleSheetRule(tt, bt) : tt.source === cW.StyleDeclaration && this.applyStyleDeclaration(tt, bt))
      }
      applyStyleSheetRule(tt, jt) {
        var bt, dt, qt, Kt;
        if (null == (bt = tt.adds) || bt.forEach((tt => {
            let {
              rule: bt,
              index: dt
            } = tt;
            try {
              if (Array.isArray(dt)) {
                const {
                  positions: tt,
                  index: qt
                } = BW(dt), Kt = lW(jt.cssRules, tt);
                null == Kt || Kt.insertRule(bt, qt)
              } else {
                const tt = void 0 === dt ? void 0 : Math.min(dt, jt.cssRules.length);
                null == jt || jt.insertRule(bt, tt)
              }
            } catch (qt) {}
          })), null == (dt = tt.removes) || dt.forEach((tt => {
            let {
              index: bt
            } = tt;
            try {
              if (Array.isArray(bt)) {
                const {
                  positions: tt,
                  index: dt
                } = BW(bt), qt = lW(jt.cssRules, tt);
                null == qt || qt.deleteRule(dt || 0)
              } else null == jt || jt.deleteRule(bt)
            } catch (dt) {}
          })), "string" === typeof tt.replace) try {
          null == (qt = jt.replace) || qt.call(jt, tt.replace)
        } catch (Wt) {}
        if ("string" === typeof tt.replaceSync) try {
          null == (Kt = jt.replaceSync) || Kt.call(jt, tt.replaceSync)
        } catch (Wt) {}
      }
      applyStyleDeclaration(tt, jt) {
        if (tt.set) {
          const bt = lW(jt.rules, tt.index);
          (null == bt ? void 0 : bt.style) && bt.style.setProperty(tt.set.property, tt.set.value, tt.set.priority)
        }
        if (tt.remove) {
          const bt = lW(jt.rules, tt.index);
          (null == bt ? void 0 : bt.style) && bt.style.removeProperty(tt.remove.property)
        }
      }
      applyAdoptedStyleSheet(tt) {
        var jt;
        const bt = this.mirror.Nqt(tt.id);
        if (!bt) return;
        null == (jt = tt.styles) || jt.forEach((tt => {
          var jt;
          let dt = null,
            qt = null;
          if (zW(bt) ? qt = (null == (jt = bt.ownerDocument) ? void 0 : jt.defaultView) || null : "#document" === bt.nodeName && (qt = bt.defaultView), qt) try {
            dt = new qt.CSSStyleSheet, this.styleMirror.add(dt, tt.styleId), this.applyStyleSheetRule({
              source: cW.StyleSheetRule,
              adds: tt.rules
            }, dt)
          } catch (Kt) {}
        }));
        let dt = 0;
        const qt = (tt, jt) => {
          const bt = jt.map((tt => this.styleMirror.getStyle(tt))).filter((tt => null !== tt));
          zW(tt) ? tt.shadowRoot.adoptedStyleSheets = bt : "#document" === tt.nodeName && (tt.adoptedStyleSheets = bt), bt.length !== jt.length && dt < 10 && (setTimeout((() => qt(tt, jt)), 0 + 100 * dt), dt++)
        };
        qt(bt, tt.styleIds)
      }
      legacy_resolveMissingNode(tt, jt, bt, dt) {
        const {
          previousId: qt,
          nextId: Kt
        } = dt, Wt = qt && tt[qt], Dt = Kt && tt[Kt];
        if (Wt) {
          const {
            node: dt,
            mutation: qt
          } = Wt;
          jt.insertBefore(dt, bt), delete tt[qt.node.id], delete this.legacy_missingNodeRetryMap[qt.node.id], (qt.previousId || qt.nextId) && this.legacy_resolveMissingNode(tt, jt, dt, qt)
        }
        if (Dt) {
          const {
            node: dt,
            mutation: qt
          } = Dt;
          jt.insertBefore(dt, bt.nextSibling), delete tt[qt.node.id], delete this.legacy_missingNodeRetryMap[qt.node.id], (qt.previousId || qt.nextId) && this.legacy_resolveMissingNode(tt, jt, dt, qt)
        }
      }
      moveAndHover(tt, jt, bt, dt, qt) {
        const Kt = this.mirror.Nqt(bt);
        if (!Kt) return this.debugNodeNotFound(qt, bt);
        const Wt = RW(Kt, this.iframe),
          Dt = tt * Wt.absoluteScale + Wt.x,
          Qt = jt * Wt.absoluteScale + Wt.y;
        this.mouse.style.left = `${Dt}px`, this.mouse.style.top = `${Qt}px`, dt || this.drawMouseTail({
          x: Dt,
          y: Qt
        }), this.hoverElements(Kt)
      }
      drawMouseTail(tt) {
        if (!this.mouseTail) return;
        const {
          lineCap: jt,
          lineWidth: bt,
          strokeStyle: dt,
          duration: qt
        } = !0 === this.config.mouseTail ? aa : Object.assign({}, aa, this.config.mouseTail), Kt = () => {
          if (!this.mouseTail) return;
          const tt = this.mouseTail.getContext("2d");
          tt && this.tailPositions.length && (tt.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), tt.beginPath(), tt.lineWidth = bt, tt.lineCap = jt, tt.strokeStyle = dt, tt.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((jt => tt.lineTo(jt.x, jt.y))), tt.stroke())
        };
        this.tailPositions.push(tt), Kt(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((jt => jt !== tt)), Kt()
        }), qt / this.speedService.state.context.timer.speed)
      }
      hoverElements(tt) {
        var jt;
        null == (jt = this.lastHoveredRootNode || this.iframe.contentDocument) || jt.querySelectorAll(".\\:hover").forEach((tt => {
          tt.classList.remove(":hover")
        })), this.lastHoveredRootNode = tt.getRootNode();
        let bt = tt;
        for (; bt;) bt.classList && bt.classList.add(":hover"), bt = bt.parentElement
      }
      isUserInteraction(tt) {
        return tt.type === HW.IncrementalSnapshot && (tt.data.source > cW.Mutation && tt.data.source <= cW.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(GW.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(tt, jt) {
        this.warn(`Node with id '${jt}' not found. `, tt)
      }
      warnCanvasMutationFailed(tt, jt) {
        this.warn("Has error on canvas update", jt, "canvas mutation:", tt)
      }
      debugNodeNotFound(tt, jt) {
        this.debug(`Node with id '${jt}' not found. `, tt)
      }
      warn() {
        if (this.config.showWarning) {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          this.config.logger.warn(Da, ...jt)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          this.config.logger.log(Da, ...jt)
        }
      }
    }
    const {
      addCustomEvent: Ja
    } = HD, {
      freezePage: Va
    } = HD, {
      takeFullSnapshot: pa
    } = HD
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);