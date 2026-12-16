/*! For license information please see awn0ps.343.4396f641.chunk.js.LICENSE.txt */
export const id = 343;
export const ids = [343];
export const modules = {
  43596: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => mj,
      g: () => fj,
      j: () => Bj,
      l: () => Lo
    });
    var Fw, Dw = Object.defineProperty,
      uw = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? Dw(ww, Pw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Uw
      }) : ww[Pw] = Uw)(ww, "symbol" !== typeof Pw ? Pw + "" : Pw, Uw),
      jw = Object.defineProperty,
      pw = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? jw(ww, Pw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Uw
      }) : ww[Pw] = Uw)(ww, "symbol" !== typeof Pw ? Pw + "" : Pw, Uw),
      ow = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(ow || {});
    const Lw = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Kw = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      tw = {},
      ew = {};

    function Qw(ww) {
      if (tw[ww]) return tw[ww];
      const Pw = globalThis[ww],
        Uw = Pw.prototype,
        Fw = ww in Lw ? Lw[ww] : void 0,
        Dw = Boolean(Fw && Fw.every((ww => {
          var Pw, Fw;
          return Boolean(null == (Fw = null == (Pw = Object.getOwnPropertyDescriptor(Uw, ww)) ? void 0 : Pw.get) ? void 0 : Fw.toString().includes("[native code]"))
        }))),
        uw = ww in Kw ? Kw[ww] : void 0,
        jw = Boolean(uw && uw.every((ww => {
          var Pw;
          return "function" === typeof Uw[ww] && (null == (Pw = Uw[ww]) ? void 0 : Pw.toString().includes("[native code]"))
        })));
      if (Dw && jw && !globalThis.Zone) return tw[ww] = Pw.prototype, Pw.prototype;
      try {
        const Fw = document.createElement("iframe");
        Fw.style.display = "none", document.body.appendChild(Fw);
        const Dw = Fw.contentWindow;
        if (!Dw) return Pw.prototype;
        const uw = Dw[ww].prototype;
        if (!uw) return Fw.remove(), Uw;
        const jw = navigator.userAgent;
        return jw.includes("Safari") && !jw.includes("Chrome") ? (Fw.classList.add("rr-block"), Fw.setAttribute("__rrwebUntaintedMutationObserver", ""), ew[ww] = () => Fw.remove()) : Fw.remove(), tw[ww] = uw
      } catch {
        return Uw
      }
    }
    const hw = {};

    function Ew(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = null == (Fw = hw[ww]) ? void 0 : Fw[Uw];
      if (uw) return uw.call(Pw);
      const jw = Qw(ww),
        pw = null == (Dw = Object.getOwnPropertyDescriptor(jw, Uw)) ? void 0 : Dw.get;
      return pw ? ((hw[ww] || (hw[ww] = {}))[Uw] = pw, pw.call(Pw)) : Pw[Uw]
    }
    const Zw = {};

    function gw(ww, Pw, Uw) {
      const Fw = `${ww}.${String(Uw)}`;
      if (Zw[Fw]) return Zw[Fw].bind(Pw);
      const Dw = Qw(ww)[Uw];
      return "function" !== typeof Dw ? Pw[Uw] : (Zw[Fw] = Dw, Dw.bind(Pw))
    }
    let Ww = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ww = () => (new Date).getTime());
    const nw = {
      ownerDocument: function(ww) {
        return Ew("Node", ww, "ownerDocument")
      },
      childNodes: function(ww) {
        return Ew("Node", ww, "childNodes")
      },
      parentNode: function(ww) {
        return Ew("Node", ww, "parentNode")
      },
      parentElement: function(ww) {
        return Ew("Node", ww, "parentElement")
      },
      textContent: function(ww) {
        return Ew("Node", ww, "textContent")
      },
      firstChild: function(ww) {
        return Ew("Node", ww, "firstChild")
      },
      lastChild: function(ww) {
        return Ew("Node", ww, "lastChild")
      },
      nextSibling: function(ww) {
        return Ew("Node", ww, "nextSibling")
      },
      previousSibling: function(ww) {
        return Ew("Node", ww, "previousSibling")
      },
      contains: function(ww, Pw) {
        return gw("Node", ww, "contains")(Pw)
      },
      getRootNode: function(ww) {
        return gw("Node", ww, "getRootNode")()
      },
      host: function(ww) {
        return ww && "host" in ww ? Ew("ShadowRoot", ww, "host") : null
      },
      styleSheets: function(ww) {
        return ww.styleSheets
      },
      shadowRoot: function(ww) {
        return ww && "shadowRoot" in ww ? Ew("Element", ww, "shadowRoot") : null
      },
      querySelector: function(ww, Pw) {
        return Ew("Element", ww, "querySelector")(Pw)
      },
      querySelectorAll: function(ww, Pw) {
        return Ew("Element", ww, "querySelectorAll")(Pw)
      },
      nowTimestamp: Ww,
      mutationObserverCtor: function() {
        return [Qw("MutationObserver").constructor, ew.MutationObserver ?? (() => {})]
      },
      patch: function(ww, Pw, Uw) {
        try {
          if (!(Pw in ww)) return () => {};
          const Fw = ww[Pw],
            Dw = Uw(Fw);
          return "function" === typeof Dw && (Dw.prototype = Dw.prototype || {}, Object.defineProperties(Dw, {
            __rrweb_original__: {
              enumerable: !1,
              value: Fw
            }
          })), ww[Pw] = Dw, () => {
            ww[Pw] = Fw
          }
        } catch {
          return () => {}
        }
      }
    };

    function sw(ww) {
      return ww.nodeType === ww.ELEMENT_NODE
    }

    function aw(ww) {
      const Pw = ww && "host" in ww && "mode" in ww && nw.host(ww) || null;
      return Boolean(Pw && "shadowRoot" in Pw && nw.shadowRoot(Pw) === ww)
    }

    function Aw(ww) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ww)
    }

    function lw(ww) {
      try {
        const Uw = ww.rules || ww.cssRules;
        if (!Uw) return null;
        let Fw = ww.href;
        !Fw && ww.ownerNode && (Fw = ww.ownerNode.baseURI);
        const Dw = Array.from(Uw, (ww => dw(ww, Fw))).join("");
        return (Pw = Dw).includes(" background-clip: text;") && !Pw.includes(" -webkit-background-clip: text;") && (Pw = Pw.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Pw
      } catch (Uw) {
        return null
      }
      var Pw
    }

    function dw(ww, Pw) {
      if (function(ww) {
          return "styleSheet" in ww
        }(ww)) {
        let Pw;
        try {
          Pw = lw(ww.styleSheet) || function(ww) {
            const {
              cssText: Pw
            } = ww;
            if (Pw.split('"').length < 3) return Pw;
            const Uw = ["@import", `url(${JSON.stringify(ww.href)})`];
            return "" === ww.layerName ? Uw.push("layer") : ww.layerName && Uw.push(`layer(${ww.layerName})`), ww.supportsText && Uw.push(`supports(${ww.supportsText})`), ww.media.length && Uw.push(ww.media.mediaText), Uw.join(" ") + ";"
          }(ww)
        } catch (Uw) {
          Pw = ww.cssText
        }
        return ww.styleSheet.href ? xw(Pw, ww.styleSheet.href) : Pw
      } {
        let Uw = ww.cssText;
        return function(ww) {
          return "selectorText" in ww
        }(ww) && ww.selectorText.includes(":") && (Uw = function(ww) {
          const Pw = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ww.replace(Pw, "$1\\$2")
        }(Uw)), Pw ? xw(Uw, Pw) : Uw
      }
    }
    class Hw {
      constructor() {
        pw(this, "idNodeMap", new Map), pw(this, "nodeMetaMap", new WeakMap)
      }
      getId(ww) {
        var Pw;
        if (!ww) return -1;
        return (null == (Pw = this.getMeta(ww)) ? void 0 : Pw.id) ?? -1
      }
      Qy(ww) {
        return this.idNodeMap.get(ww) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ww) {
        return this.nodeMetaMap.get(ww) || null
      }
      removeNodeFromMap(ww) {
        const Pw = this.getId(ww);
        this.idNodeMap.delete(Pw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
      }
      has(ww) {
        return this.idNodeMap.has(ww)
      }
      hasNode(ww) {
        return this.nodeMetaMap.has(ww)
      }
      add(ww, Pw) {
        const Uw = Pw.id;
        this.idNodeMap.set(Uw, ww), this.nodeMetaMap.set(ww, Pw)
      }
      replace(ww, Pw) {
        const Uw = this.Qy(ww);
        if (Uw) {
          const ww = this.nodeMetaMap.get(Uw);
          ww && this.nodeMetaMap.set(Pw, ww)
        }
        this.idNodeMap.set(ww, Pw)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function qw() {
      return new Hw
    }

    function Mw(ww) {
      let {
        element: Pw,
        maskInputOptions: Uw,
        tagName: Fw,
        type: Dw,
        value: uw,
        maskInputFn: jw
      } = ww, pw = uw || "";
      const ow = Dw && mw(Dw);
      return (Uw[Fw.toLowerCase()] || ow && Uw[ow]) && (pw = jw ? jw(pw, Pw) : "*".repeat(pw.length)), pw
    }

    function mw(ww) {
      return ww.toLowerCase()
    }
    const fw = "__rrweb_original__";

    function Bw(ww) {
      const Pw = ww.type;
      return ww.hasAttribute("data-rr-is-password") ? "password" : Pw ? mw(Pw) : null
    }

    function zw(ww, Pw) {
      let Uw;
      try {
        Uw = new URL(ww, Pw ?? window.location.href)
      } catch (Dw) {
        return null
      }
      const Fw = Uw.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Fw ? void 0 : Fw[1]) ?? null
    }
    const Yw = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Sw = /^(?:[a-z+]+:)?\/\//i,
      iw = /^www\..*/i,
      kw = /^(data:)([^,]*),(.*)/i;

    function xw(ww, Pw) {
      return (ww || "").replace(Yw, ((ww, Uw, Fw, Dw, uw, jw) => {
        const pw = Fw || uw || jw,
          ow = Uw || Dw || "";
        if (!pw) return ww;
        if (Sw.test(pw) || iw.test(pw)) return `url(${ow}${pw}${ow})`;
        if (kw.test(pw)) return `url(${ow}${pw}${ow})`;
        if ("/" === pw[0]) return `url(${ow}${function(ww){let Pw="";return Pw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],Pw=Pw.split("?")[0],Pw}(Pw)+pw}${ow})`;
        const Lw = pw.split("#")[0],
          Kw = pw.substring(Lw.length),
          tw = Pw.split("#")[0].split("/"),
          ew = Lw.split("/");
        tw.pop();
        for (const Pw of ew) "." !== Pw && (".." === Pw ? tw.pop() : tw.push(Pw));
        return `url(${ow}${tw.join("/")}${Kw}${ow})`
      }))
    }
    const Gw = "(?:/\\*[^*]*\\*/)|[\\s;]",
      vw = new RegExp(`${Gw}|\\b(0)px?`, "g"),
      Cw = new RegExp(Gw, "g");

    function yw(ww) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ww.replace(Cw, "") : ww.replace(vw, "$1")
    }

    function Rw(ww, Pw) {
      return function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = Array.from(Pw.childNodes),
          Dw = [];
        let uw = 0;
        if (Fw.length > 1 && ww && "string" === typeof ww) {
          let Pw = yw(ww, Uw);
          const jw = Pw.length / ww.length;
          for (let pw = 1; pw < Fw.length; pw++)
            if (Fw[pw].textContent && "string" === typeof Fw[pw].textContent) {
              const ow = yw(Fw[pw].textContent, Uw),
                Lw = 100;
              let Kw = 3;
              for (; Kw < ow.length && (ow[Kw].match(/[a-zA-Z0-9]/) || -1 !== ow.indexOf(ow.substring(0, Kw), 1)); Kw++);
              for (; Kw < ow.length; Kw++) {
                let tw = ow.substring(0, Kw),
                  ew = Pw.split(tw),
                  Qw = -1;
                if (2 === ew.length) Qw = ew[0].length;
                else if (ew.length > 2 && "" === ew[0] && "" !== Fw[pw - 1].textContent) Qw = Pw.indexOf(tw, 1);
                else if (1 === ew.length) {
                  if (tw = tw.substring(0, tw.length - 1), ew = Pw.split(tw), ew.length <= 1) return Dw.push(ww), Dw;
                  Kw = Lw + 1
                } else Kw === ow.length - 1 && (Qw = Pw.indexOf(tw));
                if (ew.length >= 2 && Kw > Lw) {
                  const ww = Fw[pw - 1].textContent;
                  if (ww && "string" === typeof ww) {
                    const Uw = yw(ww).length;
                    Qw = Pw.indexOf(tw, Uw)
                  } - 1 === Qw && (Qw = ew[0].length)
                }
                if (-1 !== Qw) {
                  let pw = Math.floor(Qw / jw);
                  for (; pw > 0 && pw < ww.length;) {
                    if (uw += 1, uw > 50 * Fw.length) return Dw.push(ww), Dw;
                    const ow = yw(ww.substring(0, pw), Uw);
                    if (ow.length === Qw) {
                      Dw.push(ww.substring(0, pw)), ww = ww.substring(pw), Pw = Pw.substring(Qw);
                      break
                    }
                    ow.length < Qw ? pw += Math.max(1, Math.floor((Qw - ow.length) / jw)) : pw -= Math.max(1, Math.floor((ow.length - Qw) * jw))
                  }
                  break
                }
              }
            }
        }
        return Dw.push(ww), Dw
      }(ww, Pw).join("/* rr_split */")
    }
    let Ow = 1;
    const Tw = new RegExp("[^a-z0-9-_:]");

    function Jw() {
      return Ow++
    }
    let Vw, rw;
    const Iw = /^[^ \t\n\r\u000c]+/,
      Xw = /^[, \t\n\r\u000c]+/;
    const Nw = new WeakMap;

    function bw(ww, Pw) {
      return Pw && "" !== Pw.trim() ? PP(ww, Pw) : Pw
    }

    function wP(ww) {
      return Boolean("svg" === ww.tagName || ww.ownerSVGElement)
    }

    function PP(ww, Pw) {
      let Uw = Nw.get(ww);
      if (Uw || (Uw = ww.createElement("a"), Nw.set(ww, Uw)), Pw) {
        if (Pw.startsWith("blob:") || Pw.startsWith("data:")) return Pw
      } else Pw = "";
      return Uw.setAttribute("href", Pw), Uw.href
    }

    function UP(ww, Pw, Uw, Fw) {
      return Fw ? "src" === Uw || "href" === Uw && ("use" !== Pw || "#" !== Fw[0]) || "xlink:href" === Uw && "#" !== Fw[0] || "background" === Uw && ["table", "td", "th"].includes(Pw) ? bw(ww, Fw) : "srcset" === Uw ? function(ww, Pw) {
        if ("" === Pw.trim()) return Pw;
        let Uw = 0;

        function Fw(ww) {
          let Fw;
          const Dw = ww.exec(Pw.substring(Uw));
          return Dw ? (Fw = Dw[0], Uw += Fw.length, Fw) : ""
        }
        const Dw = [];
        for (; Fw(Xw), !(Uw >= Pw.length);) {
          let uw = Fw(Iw);
          if ("," === uw.slice(-1)) uw = bw(ww, uw.substring(0, uw.length - 1)), Dw.push(uw);
          else {
            let Fw = "";
            uw = bw(ww, uw);
            let jw = !1;
            for (;;) {
              const ww = Pw.charAt(Uw);
              if ("" === ww) {
                Dw.push((uw + Fw).trim());
                break
              }
              if (jw) ")" === ww && (jw = !1);
              else {
                if ("," === ww) {
                  Uw += 1, Dw.push((uw + Fw).trim());
                  break
                }
                "(" === ww && (jw = !0)
              }
              Fw += ww, Uw += 1
            }
          }
        }
        return Dw.join(", ")
      }(ww, Fw) : "style" === Uw ? xw(Fw, PP(ww)) : "object" === Pw && "data" === Uw ? bw(ww, Fw) : Fw : Fw
    }

    function FP(ww, Pw, Uw) {
      return ["video", "audio"].includes(ww) && "autoplay" === mw(Pw)
    }

    function DP(ww, Pw, Uw) {
      if (!ww) return !1;
      if (ww.nodeType !== ww.ELEMENT_NODE) return !!Uw && DP(nw.parentNode(ww), Pw, Uw);
      for (let Fw = ww.classList.length; Fw--;) {
        const Uw = ww.classList[Fw];
        if (Pw.test(Uw)) return !0
      }
      return !!Uw && DP(nw.parentNode(ww), Pw, Uw)
    }

    function uP(ww, Pw, Uw, Fw) {
      let Dw;
      if (sw(ww)) {
        if (Dw = ww, !nw.childNodes(Dw).length) return !1
      } else {
        if (null === nw.parentElement(ww)) return !1;
        Dw = nw.parentElement(ww)
      }
      try {
        if ("string" === typeof Pw) {
          if (Fw) {
            if (Dw.closest(`.${Pw}`)) return !0
          } else if (Dw.classList.contains(Pw)) return !0
        } else if (DP(Dw, Pw, Fw)) return !0;
        if (Uw)
          if (Fw) {
            if (Dw.closest(Uw)) return !0
          } else if (Dw.matches(Uw)) return !0
      } catch (uw) {}
      return !1
    }

    function jP(ww, Pw) {
      const {
        doc: Uw,
        mirror: Fw,
        blockClass: Dw,
        blockSelector: uw,
        needsMask: jw,
        inlineStylesheet: pw,
        maskInputOptions: Lw = {},
        maskTextFn: Kw,
        maskInputFn: tw,
        dataURLOptions: ew = {},
        inlineImages: Qw,
        recordCanvas: hw,
        keepIframeSrcFn: Ew,
        newlyAddedElement: Zw = !1,
        cssCaptured: gw = !1
      } = Pw, Ww = function(ww, Pw) {
        if (!Pw.hasNode(ww)) return;
        const Uw = Pw.getId(ww);
        return 1 === Uw ? void 0 : Uw
      }(Uw, Fw);
      switch (ww.nodeType) {
        case ww.DOCUMENT_NODE:
          return "CSS1Compat" !== ww.compatMode ? {
            type: ow.Document,
            childNodes: [],
            compatMode: ww.compatMode
          } : {
            type: ow.Document,
            childNodes: []
          };
        case ww.DOCUMENT_TYPE_NODE:
          return {
            type: ow.DocumentType, name: ww.name, publicId: ww.publicId, systemId: ww.systemId, rootId: Ww
          };
        case ww.ELEMENT_NODE:
          return function(ww, Pw) {
            const {
              doc: Uw,
              blockClass: Fw,
              blockSelector: Dw,
              inlineStylesheet: uw,
              maskInputOptions: jw = {},
              maskInputFn: pw,
              dataURLOptions: Lw = {},
              inlineImages: Kw,
              recordCanvas: tw,
              keepIframeSrcFn: ew,
              newlyAddedElement: Qw = !1,
              rootId: hw
            } = Pw, Ew = function(ww, Pw, Uw) {
              try {
                if ("string" === typeof Pw) {
                  if (ww.classList.contains(Pw)) return !0
                } else
                  for (let Uw = ww.classList.length; Uw--;) {
                    const Fw = ww.classList[Uw];
                    if (Pw.test(Fw)) return !0
                  }
                if (Uw) return ww.matches(Uw)
              } catch (Fw) {}
              return !1
            }(ww, Fw, Dw), Zw = function(ww) {
              if (ww instanceof HTMLFormElement) return "form";
              const Pw = mw(ww.tagName);
              return Tw.test(Pw) ? "div" : Pw
            }(ww);
            let gw = {};
            const Ww = ww.attributes.length;
            for (let ow = 0; ow < Ww; ow++) {
              const Pw = ww.attributes[ow];
              FP(Zw, Pw.name, Pw.value) || (gw[Pw.name] = UP(Uw, Zw, mw(Pw.name), Pw.value))
            }
            if ("link" === Zw && uw) {
              const Pw = Array.from(Uw.styleSheets).find((Pw => Pw.href === ww.href));
              let Fw = null;
              Pw && (Fw = lw(Pw)), Fw && (delete gw.rel, delete gw.href, gw._cssText = Fw)
            }
            if ("style" === Zw && ww.sheet) {
              let Pw = lw(ww.sheet);
              Pw && (ww.childNodes.length > 1 && (Pw = Rw(Pw, ww)), gw._cssText = Pw)
            }
            if (["input", "textarea", "select"].includes(Zw)) {
              const Pw = ww.value,
                Uw = ww.checked;
              "radio" !== gw.type && "checkbox" !== gw.type && "submit" !== gw.type && "button" !== gw.type && Pw ? gw.value = Mw({
                element: ww,
                type: Bw(ww),
                tagName: Zw,
                value: Pw,
                maskInputOptions: jw,
                maskInputFn: pw
              }) : Uw && (gw.checked = Uw)
            }
            "option" === Zw && (ww.selected && !jw.select ? gw.selected = !0 : delete gw.selected);
            "dialog" === Zw && ww.open && (gw.rr_open_mode = ww.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Zw && tw)
              if ("2d" === ww.__context)(function(ww) {
                const Pw = ww.getContext("2d");
                if (!Pw) return !0;
                for (let Uw = 0; Uw < ww.width; Uw += 50)
                  for (let Fw = 0; Fw < ww.height; Fw += 50) {
                    const Dw = Pw.getImageData,
                      uw = fw in Dw ? Dw[fw] : Dw;
                    if (new Uint32Array(uw.call(Pw, Uw, Fw, Math.min(50, ww.width - Uw), Math.min(50, ww.height - Fw)).data.buffer).some((ww => 0 !== ww))) return !1
                  }
                return !0
              })(ww) || (gw.rr_dataURL = ww.toDataURL(Lw.type, Lw.quality));
              else if (!("__context" in ww)) {
              const Pw = ww.toDataURL(Lw.type, Lw.quality),
                Fw = Uw.createElement("canvas");
              Fw.width = ww.width, Fw.height = ww.height;
              Pw !== Fw.toDataURL(Lw.type, Lw.quality) && (gw.rr_dataURL = Pw)
            }
            if ("img" === Zw && Kw) {
              Vw || (Vw = Uw.createElement("canvas"), rw = Vw.getContext("2d"));
              const Pw = ww,
                Fw = Pw.currentSrc || Pw.getAttribute("src") || "<unknown-src>",
                Dw = Pw.crossOrigin,
                uw = () => {
                  Pw.removeEventListener("load", uw);
                  try {
                    Vw.width = Pw.naturalWidth, Vw.height = Pw.naturalHeight, rw.drawImage(Pw, 0, 0), gw.rr_dataURL = Vw.toDataURL(Lw.type, Lw.quality)
                  } catch (ww) {
                    if ("anonymous" !== Pw.crossOrigin) return Pw.crossOrigin = "anonymous", void(Pw.complete && 0 !== Pw.naturalWidth ? uw() : Pw.addEventListener("load", uw));
                    console.warn(`Cannot inline img src=${Fw}! Error: ${ww}`)
                  }
                  "anonymous" === Pw.crossOrigin && (Dw ? gw.crossOrigin = Dw : Pw.removeAttribute("crossorigin"))
                };
              Pw.complete && 0 !== Pw.naturalWidth ? uw() : Pw.addEventListener("load", uw)
            }
            if (["audio", "video"].includes(Zw)) {
              const Pw = gw;
              Pw.rr_mediaState = ww.paused ? "paused" : "played", Pw.rr_mediaCurrentTime = ww.currentTime, Pw.rr_mediaPlaybackRate = ww.playbackRate, Pw.rr_mediaMuted = ww.muted, Pw.rr_mediaLoop = ww.loop, Pw.rr_mediaVolume = ww.volume
            }
            Qw || (ww.scrollLeft && (gw.rr_scrollLeft = ww.scrollLeft), ww.scrollTop && (gw.rr_scrollTop = ww.scrollTop));
            if (Ew) {
              const {
                width: Pw,
                height: Uw
              } = ww.getBoundingClientRect();
              gw = {
                class: gw.class,
                rr_width: `${Pw}px`,
                rr_height: `${Uw}px`
              }
            }
            "iframe" !== Zw || ew(gw.src) || (ww.contentDocument || (gw.rr_src = gw.src), delete gw.src);
            let nw;
            try {
              customElements.get(Zw) && (nw = !0)
            } catch (sw) {}
            return {
              type: ow.Element,
              tagName: Zw,
              attributes: gw,
              childNodes: [],
              isSVG: wP(ww) || void 0,
              needBlock: Ew,
              rootId: hw,
              isCustom: nw
            }
          }(ww, {
            doc: Uw,
            blockClass: Dw,
            blockSelector: uw,
            inlineStylesheet: pw,
            maskInputOptions: Lw,
            maskInputFn: tw,
            dataURLOptions: ew,
            inlineImages: Qw,
            recordCanvas: hw,
            keepIframeSrcFn: Ew,
            newlyAddedElement: Zw,
            rootId: Ww
          });
        case ww.TEXT_NODE:
          return function(ww, Pw) {
            const {
              needsMask: Uw,
              maskTextFn: Fw,
              rootId: Dw,
              cssCaptured: uw
            } = Pw, jw = nw.parentNode(ww), pw = jw && jw.tagName;
            let Lw = "";
            const Kw = "STYLE" === pw || void 0,
              tw = "SCRIPT" === pw || void 0;
            tw ? Lw = "SCRIPT_PLACEHOLDER" : uw || (Lw = nw.textContent(ww), Kw && Lw && (Lw = xw(Lw, PP(Pw.doc))));
            !Kw && !tw && Lw && Uw && (Lw = Fw ? Fw(Lw, nw.parentElement(ww)) : Lw.replace(/[\S]/g, "*"));
            return {
              type: ow.Text,
              textContent: Lw || "",
              rootId: Dw
            }
          }(ww, {
            doc: Uw,
            needsMask: jw,
            maskTextFn: Kw,
            rootId: Ww,
            cssCaptured: gw
          });
        case ww.CDATA_SECTION_NODE:
          return {
            type: ow.CDATA, textContent: "", rootId: Ww
          };
        case ww.COMMENT_NODE:
          return {
            type: ow.Comment, textContent: nw.textContent(ww) || "", rootId: Ww
          };
        default:
          return !1
      }
    }

    function pP(ww) {
      return void 0 === ww || null === ww ? "" : ww.toLowerCase()
    }

    function oP(ww) {
      return !0 === ww || "all" === ww ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === ww,
        headMetaDescKeywords: "all" === ww,
        headTitleMutations: "all" === ww
      } : ww || {}
    }

    function LP(ww, Pw) {
      const {
        doc: Uw,
        mirror: Fw,
        blockClass: Dw,
        blockSelector: uw,
        maskTextClass: jw,
        maskTextSelector: pw,
        skipChild: Lw = !1,
        inlineStylesheet: Kw = !0,
        maskInputOptions: tw = {},
        maskTextFn: ew,
        maskInputFn: Qw,
        slimDOMOptions: hw,
        dataURLOptions: Ew = {},
        inlineImages: Zw = !1,
        recordCanvas: gw = !1,
        onSerialize: Ww,
        onIframeLoad: lw,
        iframeLoadTimeout: dw = 5e3,
        onStylesheetLoad: Hw,
        stylesheetLoadTimeout: qw = 5e3,
        keepIframeSrcFn: Mw = () => !1,
        newlyAddedElement: mw = !1,
        cssCaptured: fw = !1
      } = Pw;
      let {
        needsMask: Bw
      } = Pw, {
        preserveWhiteSpace: Yw = !0
      } = Pw;
      if (!Bw) {
        Bw = uP(ww, jw, pw, void 0 === Bw)
      }
      const Sw = jP(ww, {
        doc: Uw,
        mirror: Fw,
        blockClass: Dw,
        blockSelector: uw,
        needsMask: Bw,
        inlineStylesheet: Kw,
        maskInputOptions: tw,
        maskTextFn: ew,
        maskInputFn: Qw,
        dataURLOptions: Ew,
        inlineImages: Zw,
        recordCanvas: gw,
        keepIframeSrcFn: Mw,
        newlyAddedElement: mw,
        cssCaptured: fw
      });
      if (!Sw) return console.warn(ww, "not serialized"), null;
      let iw;
      iw = Fw.hasNode(ww) ? Fw.getId(ww) : function(ww, Pw) {
        if (Pw.comment && ww.type === ow.Comment) return !0;
        if (ww.type === ow.Element) {
          if (Pw.script && ("script" === ww.tagName || "link" === ww.tagName && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === ww.tagName && "prefetch" === ww.attributes.rel && "string" === typeof ww.attributes.href && "js" === zw(ww.attributes.href))) return !0;
          if (Pw.headFavicon && ("link" === ww.tagName && "shortcut icon" === ww.attributes.rel || "meta" === ww.tagName && (pP(ww.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pP(ww.attributes.name) || "icon" === pP(ww.attributes.rel) || "apple-touch-icon" === pP(ww.attributes.rel) || "shortcut icon" === pP(ww.attributes.rel)))) return !0;
          if ("meta" === ww.tagName) {
            if (Pw.headMetaDescKeywords && pP(ww.attributes.name).match(/^description|keywords$/)) return !0;
            if (Pw.headMetaSocial && (pP(ww.attributes.property).match(/^(og|twitter|fb):/) || pP(ww.attributes.name).match(/^(og|twitter):/) || "pinterest" === pP(ww.attributes.name))) return !0;
            if (Pw.headMetaRobots && ("robots" === pP(ww.attributes.name) || "googlebot" === pP(ww.attributes.name) || "bingbot" === pP(ww.attributes.name))) return !0;
            if (Pw.headMetaHttpEquiv && void 0 !== ww.attributes["http-equiv"]) return !0;
            if (Pw.headMetaAuthorship && ("author" === pP(ww.attributes.name) || "generator" === pP(ww.attributes.name) || "framework" === pP(ww.attributes.name) || "publisher" === pP(ww.attributes.name) || "progid" === pP(ww.attributes.name) || pP(ww.attributes.property).match(/^article:/) || pP(ww.attributes.property).match(/^product:/))) return !0;
            if (Pw.headMetaVerification && ("google-site-verification" === pP(ww.attributes.name) || "yandex-verification" === pP(ww.attributes.name) || "csrf-token" === pP(ww.attributes.name) || "p:domain_verify" === pP(ww.attributes.name) || "verify-v1" === pP(ww.attributes.name) || "verification" === pP(ww.attributes.name) || "shopify-checkout-api-token" === pP(ww.attributes.name))) return !0
          }
        }
        return !1
      }(Sw, hw) || !Yw && Sw.type === ow.Text && !Sw.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Jw();
      const kw = Object.assign(Sw, {
        id: iw
      });
      if (Fw.add(ww, kw), -2 === iw) return null;
      Ww && Ww(ww);
      let xw = !Lw;
      if (kw.type === ow.Element) {
        xw = xw && !kw.needBlock, delete kw.needBlock;
        const Pw = nw.shadowRoot(ww);
        Pw && Aw(Pw) && (kw.isShadowHost = !0)
      }
      if ((kw.type === ow.Document || kw.type === ow.Element) && xw) {
        hw.headWhitespace && kw.type === ow.Element && "head" === kw.tagName && (Yw = !1);
        const Pw = {
          doc: Uw,
          mirror: Fw,
          blockClass: Dw,
          blockSelector: uw,
          needsMask: Bw,
          maskTextClass: jw,
          maskTextSelector: pw,
          skipChild: Lw,
          inlineStylesheet: Kw,
          maskInputOptions: tw,
          maskTextFn: ew,
          maskInputFn: Qw,
          slimDOMOptions: hw,
          dataURLOptions: Ew,
          inlineImages: Zw,
          recordCanvas: gw,
          preserveWhiteSpace: Yw,
          onSerialize: Ww,
          onIframeLoad: lw,
          iframeLoadTimeout: dw,
          onStylesheetLoad: Hw,
          stylesheetLoadTimeout: qw,
          keepIframeSrcFn: Mw,
          cssCaptured: !1
        };
        if (kw.type === ow.Element && "textarea" === kw.tagName && void 0 !== kw.attributes.value);
        else {
          kw.type === ow.Element && void 0 !== kw.attributes._cssText && "string" === typeof kw.attributes._cssText && (Pw.cssCaptured = !0);
          for (const Uw of Array.from(nw.childNodes(ww))) {
            const ww = LP(Uw, Pw);
            ww && kw.childNodes.push(ww)
          }
        }
        let aw = null;
        if (sw(ww) && (aw = nw.shadowRoot(ww)))
          for (const ww of Array.from(nw.childNodes(aw))) {
            const Uw = LP(ww, Pw);
            Uw && (Aw(aw) && (Uw.isShadow = !0), kw.childNodes.push(Uw))
          }
      }
      const Gw = nw.parentNode(ww);
      return Gw && aw(Gw) && Aw(Gw) && (kw.isShadow = !0), kw.type === ow.Element && "iframe" === kw.tagName && function(ww, Pw, Uw) {
        const Fw = ww.contentWindow;
        if (!Fw) return;
        let Dw, uw = !1;
        try {
          Dw = Fw.document.readyState
        } catch (pw) {
          return
        }
        if ("complete" !== Dw) {
          const Fw = setTimeout((() => {
            uw || (Pw(), uw = !0)
          }), Uw);
          return void ww.addEventListener("load", (() => {
            clearTimeout(Fw), uw = !0, Pw()
          }))
        }
        const jw = "about:blank";
        if (Fw.location.href !== jw || ww.src === jw || "" === ww.src) return setTimeout(Pw, 0), ww.addEventListener("load", Pw);
        ww.addEventListener("load", Pw)
      }(ww, (() => {
        const Pw = ww.contentDocument;
        if (Pw && lw) {
          const Uw = LP(Pw, {
            doc: Pw,
            mirror: Fw,
            blockClass: Dw,
            blockSelector: uw,
            needsMask: Bw,
            maskTextClass: jw,
            maskTextSelector: pw,
            skipChild: !1,
            inlineStylesheet: Kw,
            maskInputOptions: tw,
            maskTextFn: ew,
            maskInputFn: Qw,
            slimDOMOptions: hw,
            dataURLOptions: Ew,
            inlineImages: Zw,
            recordCanvas: gw,
            preserveWhiteSpace: Yw,
            onSerialize: Ww,
            onIframeLoad: lw,
            iframeLoadTimeout: dw,
            onStylesheetLoad: Hw,
            stylesheetLoadTimeout: qw,
            keepIframeSrcFn: Mw
          });
          Uw && lw(ww, Uw)
        }
      }), dw), kw.type === ow.Element && "link" === kw.tagName && "string" === typeof kw.attributes.rel && ("stylesheet" === kw.attributes.rel || "preload" === kw.attributes.rel && "string" === typeof kw.attributes.href && "css" === zw(kw.attributes.href)) && function(ww, Pw, Uw) {
        let Fw, Dw = !1;
        try {
          Fw = ww.sheet
        } catch (jw) {
          return
        }
        if (Fw) return;
        const uw = setTimeout((() => {
          Dw || (Pw(), Dw = !0)
        }), Uw);
        ww.addEventListener("load", (() => {
          clearTimeout(uw), Dw = !0, Pw()
        }))
      }(ww, (() => {
        if (Hw) {
          const Pw = LP(ww, {
            doc: Uw,
            mirror: Fw,
            blockClass: Dw,
            blockSelector: uw,
            needsMask: Bw,
            maskTextClass: jw,
            maskTextSelector: pw,
            skipChild: !1,
            inlineStylesheet: Kw,
            maskInputOptions: tw,
            maskTextFn: ew,
            maskInputFn: Qw,
            slimDOMOptions: hw,
            dataURLOptions: Ew,
            inlineImages: Zw,
            recordCanvas: gw,
            preserveWhiteSpace: Yw,
            onSerialize: Ww,
            onIframeLoad: lw,
            iframeLoadTimeout: dw,
            onStylesheetLoad: Hw,
            stylesheetLoadTimeout: qw,
            keepIframeSrcFn: Mw
          });
          Pw && Hw(ww, Pw)
        }
      }), qw), kw
    }
    const KP = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      tP = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ww) {
            ww.params.match(KP) && (ww.params = ww.params.replace(KP, "$1-$2"))
          }
        })
      },
      eP = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ww = [];
          return {
            Rule: function(Pw) {
              -1 === ww.indexOf(Pw) && (ww.push(Pw), Pw.selectors.forEach((function(ww) {
                ww.includes(":hover") && (Pw.selector += ",\n" + ww.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function QP(ww) {
      return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
    }

    function hP(ww) {
      if (ww.__esModule) return ww;
      var Pw = ww.default;
      if ("function" == typeof Pw) {
        var Uw = function ww() {
          return this instanceof ww ? Reflect.construct(Pw, arguments, this.constructor) : Pw.apply(this, arguments)
        };
        Uw.prototype = Pw.prototype
      } else Uw = {};
      return Object.defineProperty(Uw, "__esModule", {
        value: !0
      }), Object.keys(ww).forEach((function(Pw) {
        var Fw = Object.getOwnPropertyDescriptor(ww, Pw);
        Object.defineProperty(Uw, Pw, Fw.get ? Fw : {
          enumerable: !0,
          get: function() {
            return ww[Pw]
          }
        })
      })), Uw
    }
    var EP, ZP = {
      exports: {}
    };

    function gP() {
      if (EP) return ZP.exports;
      EP = 1;
      var ww = String,
        Pw = function() {
          return {
            isColorSupported: !1,
            reset: ww,
            bold: ww,
            dim: ww,
            italic: ww,
            underline: ww,
            inverse: ww,
            hidden: ww,
            strikethrough: ww,
            black: ww,
            red: ww,
            green: ww,
            yellow: ww,
            blue: ww,
            magenta: ww,
            cyan: ww,
            white: ww,
            gray: ww,
            bgBlack: ww,
            bgRed: ww,
            bgGreen: ww,
            bgYellow: ww,
            bgBlue: ww,
            bgMagenta: ww,
            bgCyan: ww,
            bgWhite: ww
          }
        };
      return ZP.exports = Pw(), ZP.exports.createColors = Pw, ZP.exports
    }
    const WP = hP(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var nP, sP;

    function aP() {
      if (sP) return nP;
      sP = 1;
      let ww = gP(),
        Pw = WP;
      class Uw extends Error {
        constructor(ww, Pw, Fw, Dw, uw, jw) {
          super(ww), this.name = "CssSyntaxError", this.reason = ww, uw && (this.file = uw), Dw && (this.source = Dw), jw && (this.plugin = jw), "undefined" !== typeof Pw && "undefined" !== typeof Fw && ("number" === typeof Pw ? (this.line = Pw, this.column = Fw) : (this.line = Pw.line, this.column = Pw.column, this.endLine = Fw.line, this.endColumn = Fw.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Uw)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Uw) {
          if (!this.source) return "";
          let Fw = this.source;
          null == Uw && (Uw = ww.isColorSupported), Pw && Uw && (Fw = Pw(Fw));
          let Dw, uw, jw = Fw.split(/\r?\n/),
            pw = Math.max(this.line - 3, 0),
            ow = Math.min(this.line + 2, jw.length),
            Lw = String(ow).length;
          if (Uw) {
            let {
              bold: Pw,
              gray: Uw,
              red: Fw
            } = ww.createColors(!0);
            Dw = ww => Pw(Fw(ww)), uw = ww => Uw(ww)
          } else Dw = uw = ww => ww;
          return jw.slice(pw, ow).map(((ww, Pw) => {
            let Uw = pw + 1 + Pw,
              Fw = " " + (" " + Uw).slice(-Lw) + " | ";
            if (Uw === this.line) {
              let Pw = uw(Fw.replace(/\d/g, " ")) + ww.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Dw(">") + uw(Fw) + ww + "\n " + Pw + Dw("^")
            }
            return " " + uw(Fw) + ww
          })).join("\n")
        }
        toString() {
          let ww = this.showSourceCode();
          return ww && (ww = "\n\n" + ww + "\n"), this.name + ": " + this.message + ww
        }
      }
      return nP = Uw, Uw.default = Uw, nP
    }
    var AP, lP, dP, HP, qP, MP, mP, fP, BP, zP, YP, SP, iP, kP, xP, GP, vP, CP, yP, RP, OP, cP, TP, JP, VP, rP, IP, XP, NP, bP, wU, PU, UU, FU, DU, uU, jU, pU, oU, LU, KU, tU, eU, QU, hU, EU, ZU, gU, WU, nU, sU, aU, AU, lU = {};

    function dU() {
      return AP || (AP = 1, lU.isClean = Symbol("isClean"), lU.my = Symbol("my")), lU
    }

    function HU() {
      if (dP) return lP;
      dP = 1;
      const ww = {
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
      class Pw {
        constructor(ww) {
          this.builder = ww
        }
        atrule(ww, Pw) {
          let Uw = "@" + ww.name,
            Fw = ww.params ? this.rawValue(ww, "params") : "";
          if ("undefined" !== typeof ww.raws.afterName ? Uw += ww.raws.afterName : Fw && (Uw += " "), ww.nodes) this.block(ww, Uw + Fw);
          else {
            let Dw = (ww.raws.between || "") + (Pw ? ";" : "");
            this.builder(Uw + Fw + Dw, ww)
          }
        }
        beforeAfter(ww, Pw) {
          let Uw;
          Uw = "decl" === ww.type ? this.raw(ww, null, "beforeDecl") : "comment" === ww.type ? this.raw(ww, null, "beforeComment") : "before" === Pw ? this.raw(ww, null, "beforeRule") : this.raw(ww, null, "beforeClose");
          let Fw = ww.parent,
            Dw = 0;
          for (; Fw && "root" !== Fw.type;) Dw += 1, Fw = Fw.parent;
          if (Uw.includes("\n")) {
            let Pw = this.raw(ww, null, "indent");
            if (Pw.length)
              for (let ww = 0; ww < Dw; ww++) Uw += Pw
          }
          return Uw
        }
        block(ww, Pw) {
          let Uw, Fw = this.raw(ww, "between", "beforeOpen");
          this.builder(Pw + Fw + "{", ww, "start"), ww.nodes && ww.nodes.length ? (this.body(ww), Uw = this.raw(ww, "after")) : Uw = this.raw(ww, "after", "emptyBody"), Uw && this.builder(Uw), this.builder("}", ww, "end")
        }
        body(ww) {
          let Pw = ww.nodes.length - 1;
          for (; Pw > 0 && "comment" === ww.nodes[Pw].type;) Pw -= 1;
          let Uw = this.raw(ww, "semicolon");
          for (let Fw = 0; Fw < ww.nodes.length; Fw++) {
            let Dw = ww.nodes[Fw],
              uw = this.raw(Dw, "before");
            uw && this.builder(uw), this.stringify(Dw, Pw !== Fw || Uw)
          }
        }
        comment(ww) {
          let Pw = this.raw(ww, "left", "commentLeft"),
            Uw = this.raw(ww, "right", "commentRight");
          this.builder("/*" + Pw + ww.text + Uw + "*/", ww)
        }
        decl(ww, Pw) {
          let Uw = this.raw(ww, "between", "colon"),
            Fw = ww.prop + Uw + this.rawValue(ww, "value");
          ww.important && (Fw += ww.raws.important || " !important"), Pw && (Fw += ";"), this.builder(Fw, ww)
        }
        document(ww) {
          this.body(ww)
        }
        raw(Pw, Uw, Fw) {
          let Dw;
          if (Fw || (Fw = Uw), Uw && (Dw = Pw.raws[Uw], "undefined" !== typeof Dw)) return Dw;
          let uw = Pw.parent;
          if ("before" === Fw) {
            if (!uw || "root" === uw.type && uw.first === Pw) return "";
            if (uw && "document" === uw.type) return ""
          }
          if (!uw) return ww[Fw];
          let jw = Pw.root();
          if (jw.rawCache || (jw.rawCache = {}), "undefined" !== typeof jw.rawCache[Fw]) return jw.rawCache[Fw];
          if ("before" === Fw || "after" === Fw) return this.beforeAfter(Pw, Fw);
          {
            let ww = "raw" + ((pw = Fw)[0].toUpperCase() + pw.slice(1));
            this[ww] ? Dw = this[ww](jw, Pw) : jw.walk((ww => {
              if (Dw = ww.raws[Uw], "undefined" !== typeof Dw) return !1
            }))
          }
          var pw;
          return "undefined" === typeof Dw && (Dw = ww[Fw]), jw.rawCache[Fw] = Dw, Dw
        }
        rawBeforeClose(ww) {
          let Pw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length > 0 && "undefined" !== typeof ww.raws.after) return Pw = ww.raws.after, Pw.includes("\n") && (Pw = Pw.replace(/[^\n]+$/, "")), !1
          })), Pw && (Pw = Pw.replace(/\S/g, "")), Pw
        }
        rawBeforeComment(ww, Pw) {
          let Uw;
          return ww.walkComments((ww => {
            if ("undefined" !== typeof ww.raws.before) return Uw = ww.raws.before, Uw.includes("\n") && (Uw = Uw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Uw ? Uw = this.raw(Pw, null, "beforeDecl") : Uw && (Uw = Uw.replace(/\S/g, "")), Uw
        }
        rawBeforeDecl(ww, Pw) {
          let Uw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.before) return Uw = ww.raws.before, Uw.includes("\n") && (Uw = Uw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Uw ? Uw = this.raw(Pw, null, "beforeRule") : Uw && (Uw = Uw.replace(/\S/g, "")), Uw
        }
        rawBeforeOpen(ww) {
          let Pw;
          return ww.walk((ww => {
            if ("decl" !== ww.type && (Pw = ww.raws.between, "undefined" !== typeof Pw)) return !1
          })), Pw
        }
        rawBeforeRule(ww) {
          let Pw;
          return ww.walk((Uw => {
            if (Uw.nodes && (Uw.parent !== ww || ww.first !== Uw) && "undefined" !== typeof Uw.raws.before) return Pw = Uw.raws.before, Pw.includes("\n") && (Pw = Pw.replace(/[^\n]+$/, "")), !1
          })), Pw && (Pw = Pw.replace(/\S/g, "")), Pw
        }
        rawColon(ww) {
          let Pw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.between) return Pw = ww.raws.between.replace(/[^\s:]/g, ""), !1
          })), Pw
        }
        rawEmptyBody(ww) {
          let Pw;
          return ww.walk((ww => {
            if (ww.nodes && 0 === ww.nodes.length && (Pw = ww.raws.after, "undefined" !== typeof Pw)) return !1
          })), Pw
        }
        rawIndent(ww) {
          if (ww.raws.indent) return ww.raws.indent;
          let Pw;
          return ww.walk((Uw => {
            let Fw = Uw.parent;
            if (Fw && Fw !== ww && Fw.parent && Fw.parent === ww && "undefined" !== typeof Uw.raws.before) {
              let ww = Uw.raws.before.split("\n");
              return Pw = ww[ww.length - 1], Pw = Pw.replace(/\S/g, ""), !1
            }
          })), Pw
        }
        rawSemicolon(ww) {
          let Pw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length && "decl" === ww.last.type && (Pw = ww.raws.semicolon, "undefined" !== typeof Pw)) return !1
          })), Pw
        }
        rawValue(ww, Pw) {
          let Uw = ww[Pw],
            Fw = ww.raws[Pw];
          return Fw && Fw.value === Uw ? Fw.raw : Uw
        }
        root(ww) {
          this.body(ww), ww.raws.after && this.builder(ww.raws.after)
        }
        rule(ww) {
          this.block(ww, this.rawValue(ww, "selector")), ww.raws.ownSemicolon && this.builder(ww.raws.ownSemicolon, ww, "end")
        }
        stringify(ww, Pw) {
          if (!this[ww.type]) throw new Error("Unknown AST node type " + ww.type + ". Maybe you need to change PostCSS stringifier.");
          this[ww.type](ww, Pw)
        }
      }
      return lP = Pw, Pw.default = Pw, lP
    }

    function qU() {
      if (qP) return HP;
      qP = 1;
      let ww = HU();

      function Pw(Pw, Uw) {
        new ww(Uw).stringify(Pw)
      }
      return HP = Pw, Pw.default = Pw, HP
    }

    function MU() {
      if (mP) return MP;
      mP = 1;
      let {
        isClean: ww,
        my: Pw
      } = dU(), Uw = aP(), Fw = HU(), Dw = qU();

      function uw(ww, Pw) {
        let Uw = new ww.constructor;
        for (let Fw in ww) {
          if (!Object.prototype.hasOwnProperty.call(ww, Fw)) continue;
          if ("proxyCache" === Fw) continue;
          let Dw = ww[Fw],
            jw = typeof Dw;
          "parent" === Fw && "object" === jw ? Pw && (Uw[Fw] = Pw) : "source" === Fw ? Uw[Fw] = Dw : Array.isArray(Dw) ? Uw[Fw] = Dw.map((ww => uw(ww, Uw))) : ("object" === jw && null !== Dw && (Dw = uw(Dw)), Uw[Fw] = Dw)
        }
        return Uw
      }
      class jw {
        constructor() {
          let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ww] = !1, this[Pw] = !0;
          for (let ww in Uw)
            if ("nodes" === ww) {
              this.nodes = [];
              for (let Pw of Uw[ww]) "function" === typeof Pw.clone ? this.append(Pw.clone()) : this.append(Pw)
            } else this[ww] = Uw[ww]
        }
        addToError(ww) {
          if (ww.postcssNode = this, ww.stack && this.source && /\n\s{4}at /.test(ww.stack)) {
            let Pw = this.source;
            ww.stack = ww.stack.replace(/\n\s{4}at /, `$&${Pw.input.from}:${Pw.start.line}:${Pw.start.column}$&`)
          }
          return ww
        }
        after(ww) {
          return this.parent.insertAfter(this, ww), this
        }
        assign() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Pw in ww) this[Pw] = ww[Pw];
          return this
        }
        before(ww) {
          return this.parent.insertBefore(this, ww), this
        }
        cleanRaws(ww) {
          delete this.raws.before, delete this.raws.after, ww || delete this.raws.between
        }
        clone() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pw = uw(this);
          for (let Uw in ww) Pw[Uw] = ww[Uw];
          return Pw
        }
        cloneAfter() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pw = this.clone(ww);
          return this.parent.insertAfter(this, Pw), Pw
        }
        cloneBefore() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pw = this.clone(ww);
          return this.parent.insertBefore(this, Pw), Pw
        }
        error(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Uw,
              start: Fw
            } = this.rangeBy(Pw);
            return this.source.input.error(ww, {
              column: Fw.column,
              line: Fw.line
            }, {
              column: Uw.column,
              line: Uw.line
            }, Pw)
          }
          return new Uw(ww)
        }
        getProxyProcessor() {
          return {
            get: (ww, Pw) => "proxyOf" === Pw ? ww : "root" === Pw ? () => ww.root().toProxy() : ww[Pw],
            set: (ww, Pw, Uw) => (ww[Pw] === Uw || (ww[Pw] = Uw, "prop" !== Pw && "value" !== Pw && "name" !== Pw && "params" !== Pw && "important" !== Pw && "text" !== Pw || ww.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ww]) {
            this[ww] = !1;
            let Pw = this;
            for (; Pw = Pw.parent;) Pw[ww] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww + 1]
        }
        positionBy(ww, Pw) {
          let Uw = this.source.start;
          if (ww.index) Uw = this.positionInside(ww.index, Pw);
          else if (ww.word) {
            let Fw = (Pw = this.toString()).indexOf(ww.word); - 1 !== Fw && (Uw = this.positionInside(Fw, Pw))
          }
          return Uw
        }
        positionInside(ww, Pw) {
          let Uw = Pw || this.toString(),
            Fw = this.source.start.column,
            Dw = this.source.start.line;
          for (let uw = 0; uw < ww; uw++) "\n" === Uw[uw] ? (Fw = 1, Dw += 1) : Fw += 1;
          return {
            column: Fw,
            line: Dw
          }
        }
        prev() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww - 1]
        }
        rangeBy(ww) {
          let Pw = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Uw = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Pw.column + 1,
              line: Pw.line
            };
          if (ww.word) {
            let Fw = this.toString(),
              Dw = Fw.indexOf(ww.word); - 1 !== Dw && (Pw = this.positionInside(Dw, Fw), Uw = this.positionInside(Dw + ww.word.length, Fw))
          } else ww.start ? Pw = {
            column: ww.start.column,
            line: ww.start.line
          } : ww.index && (Pw = this.positionInside(ww.index)), ww.end ? Uw = {
            column: ww.end.column,
            line: ww.end.line
          } : "number" === typeof ww.endIndex ? Uw = this.positionInside(ww.endIndex) : ww.index && (Uw = this.positionInside(ww.index + 1));
          return (Uw.line < Pw.line || Uw.line === Pw.line && Uw.column <= Pw.column) && (Uw = {
            column: Pw.column + 1,
            line: Pw.line
          }), {
            end: Uw,
            start: Pw
          }
        }
        raw(ww, Pw) {
          return (new Fw).raw(this, ww, Pw)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Fw = this,
              Dw = !1;
            for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
            for (let ww of Pw) ww === this ? Dw = !0 : Dw ? (this.parent.insertAfter(Fw, ww), Fw = ww) : this.parent.insertBefore(Fw, ww);
            Dw || this.remove()
          }
          return this
        }
        root() {
          let ww = this;
          for (; ww.parent && "document" !== ww.parent.type;) ww = ww.parent;
          return ww
        }
        toJSON(ww, Pw) {
          let Uw = {},
            Fw = null == Pw;
          Pw = Pw || new Map;
          let Dw = 0;
          for (let uw in this) {
            if (!Object.prototype.hasOwnProperty.call(this, uw)) continue;
            if ("parent" === uw || "proxyCache" === uw) continue;
            let ww = this[uw];
            if (Array.isArray(ww)) Uw[uw] = ww.map((ww => "object" === typeof ww && ww.toJSON ? ww.toJSON(null, Pw) : ww));
            else if ("object" === typeof ww && ww.toJSON) Uw[uw] = ww.toJSON(null, Pw);
            else if ("source" === uw) {
              let Fw = Pw.get(ww.input);
              null == Fw && (Fw = Dw, Pw.set(ww.input, Dw), Dw++), Uw[uw] = {
                end: ww.end,
                inputId: Fw,
                start: ww.start
              }
            } else Uw[uw] = ww
          }
          return Fw && (Uw.inputs = [...Pw.keys()].map((ww => ww.toJSON()))), Uw
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
          ww.stringify && (ww = ww.stringify);
          let Pw = "";
          return ww(this, (ww => {
            Pw += ww
          })), Pw
        }
        warn(ww, Pw, Uw) {
          let Fw = {
            node: this
          };
          for (let Dw in Uw) Fw[Dw] = Uw[Dw];
          return ww.warn(Pw, Fw)
        }
        get proxyOf() {
          return this
        }
      }
      return MP = jw, jw.default = jw, MP
    }

    function mU() {
      if (BP) return fP;
      BP = 1;
      let ww = MU();
      class Pw extends ww {
        constructor(ww) {
          ww && "undefined" !== typeof ww.value && "string" !== typeof ww.value && (ww = {
            ...ww,
            value: String(ww.value)
          }), super(ww), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return fP = Pw, Pw.default = Pw, fP
    }

    function fU() {
      if (YP) return zP;
      YP = 1;
      return zP = {
        nanoid: function() {
          let ww = "",
            Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Pw--;) ww += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ww
        },
        customAlphabet: function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Uw = "",
              Fw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pw;
            for (; Fw--;) Uw += ww[Math.random() * ww.length | 0];
            return Uw
          }
        }
      }, zP
    }

    function BU() {
      if (iP) return SP;
      iP = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: Pw
      } = WP, {
        existsSync: Uw,
        readFileSync: Fw
      } = WP, {
        dirname: Dw,
        join: uw
      } = WP;
      class jw {
        constructor(ww, Pw) {
          if (!1 === Pw.map) return;
          this.loadAnnotation(ww), this.inline = this.startWith(this.annotation, "data:");
          let Uw = Pw.map ? Pw.map.prev : void 0,
            Fw = this.loadMap(Pw.from, Uw);
          !this.mapFile && Pw.from && (this.mapFile = Pw.from), this.mapFile && (this.root = Dw(this.mapFile)), Fw && (this.text = Fw)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ww(this.text)), this.consumerCache
        }
        decodeInline(ww) {
          if (/^data:application\/json;charset=utf-?8,/.test(ww) || /^data:application\/json,/.test(ww)) return decodeURIComponent(ww.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ww) || /^data:application\/json;base64,/.test(ww)) return Pw = ww.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Pw, "base64").toString() : window.atob(Pw);
          var Pw;
          let Uw = ww.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Uw)
        }
        getAnnotationURL(ww) {
          return ww.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ww) {
          return "object" === typeof ww && ("string" === typeof ww.mappings || "string" === typeof ww._mappings || Array.isArray(ww.sections))
        }
        loadAnnotation(ww) {
          let Pw = ww.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Pw) return;
          let Uw = ww.lastIndexOf(Pw.pop()),
            Fw = ww.indexOf("*/", Uw);
          Uw > -1 && Fw > -1 && (this.annotation = this.getAnnotationURL(ww.substring(Uw, Fw)))
        }
        loadFile(ww) {
          if (this.root = Dw(ww), Uw(ww)) return this.mapFile = ww, Fw(ww, "utf-8").toString().trim()
        }
        loadMap(Uw, Fw) {
          if (!1 === Fw) return !1;
          if (Fw) {
            if ("string" === typeof Fw) return Fw;
            if ("function" !== typeof Fw) {
              if (Fw instanceof ww) return Pw.fromSourceMap(Fw).toString();
              if (Fw instanceof Pw) return Fw.toString();
              if (this.isMap(Fw)) return JSON.stringify(Fw);
              throw new Error("Unsupported previous source map format: " + Fw.toString())
            } {
              let ww = Fw(Uw);
              if (ww) {
                let Pw = this.loadFile(ww);
                if (!Pw) throw new Error("Unable to load previous source map: " + ww.toString());
                return Pw
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ww = this.annotation;
              return Uw && (ww = uw(Dw(Uw), ww)), this.loadFile(ww)
            }
          }
        }
        startWith(ww, Pw) {
          return !!ww && ww.substr(0, Pw.length) === Pw
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return SP = jw, jw.default = jw, SP
    }

    function zU() {
      if (xP) return kP;
      xP = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: Pw
      } = WP, {
        fileURLToPath: Uw,
        pathToFileURL: Fw
      } = WP, {
        isAbsolute: Dw,
        resolve: uw
      } = WP, {
        nanoid: jw
      } = fU(), pw = WP, ow = aP(), Lw = BU(), Kw = Symbol("fromOffsetCache"), tw = Boolean(ww && Pw), ew = Boolean(uw && Dw);
      class Qw {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ww || "undefined" === typeof ww || "object" === typeof ww && !ww.toString) throw new Error(`PostCSS received ${ww} instead of CSS string`);
          if (this.css = ww.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Pw.from && (!ew || /^\w+:\/\//.test(Pw.from) || Dw(Pw.from) ? this.file = Pw.from : this.file = uw(Pw.from)), ew && tw) {
            let ww = new Lw(this.css, Pw);
            if (ww.text) {
              this.map = ww;
              let Pw = ww.consumer().file;
              !this.file && Pw && (this.file = this.mapResolve(Pw))
            }
          }
          this.file || (this.id = "<input css " + jw(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ww, Pw, Uw) {
          let Dw, uw, jw, pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Pw && "object" === typeof Pw) {
            let ww = Pw,
              Fw = Uw;
            if ("number" === typeof ww.offset) {
              let Fw = this.fromOffset(ww.offset);
              Pw = Fw.line, Uw = Fw.col
            } else Pw = ww.line, Uw = ww.column;
            if ("number" === typeof Fw.offset) {
              let ww = this.fromOffset(Fw.offset);
              uw = ww.line, jw = ww.col
            } else uw = Fw.line, jw = Fw.column
          } else if (!Uw) {
            let ww = this.fromOffset(Pw);
            Pw = ww.line, Uw = ww.col
          }
          let Lw = this.origin(Pw, Uw, uw, jw);
          return Dw = Lw ? new ow(ww, void 0 === Lw.endLine ? Lw.line : {
            column: Lw.column,
            line: Lw.line
          }, void 0 === Lw.endLine ? Lw.column : {
            column: Lw.endColumn,
            line: Lw.endLine
          }, Lw.source, Lw.file, pw.plugin) : new ow(ww, void 0 === uw ? Pw : {
            column: Uw,
            line: Pw
          }, void 0 === uw ? Uw : {
            column: jw,
            line: uw
          }, this.css, this.file, pw.plugin), Dw.input = {
            column: Uw,
            endColumn: jw,
            endLine: uw,
            line: Pw,
            source: this.css
          }, this.file && (Fw && (Dw.input.url = Fw(this.file).toString()), Dw.input.file = this.file), Dw
        }
        fromOffset(ww) {
          let Pw, Uw;
          if (this[Kw]) Uw = this[Kw];
          else {
            let ww = this.css.split("\n");
            Uw = new Array(ww.length);
            let Pw = 0;
            for (let Fw = 0, Dw = ww.length; Fw < Dw; Fw++) Uw[Fw] = Pw, Pw += ww[Fw].length + 1;
            this[Kw] = Uw
          }
          Pw = Uw[Uw.length - 1];
          let Fw = 0;
          if (ww >= Pw) Fw = Uw.length - 1;
          else {
            let Pw, Dw = Uw.length - 2;
            for (; Fw < Dw;)
              if (Pw = Fw + (Dw - Fw >> 1), ww < Uw[Pw]) Dw = Pw - 1;
              else {
                if (!(ww >= Uw[Pw + 1])) {
                  Fw = Pw;
                  break
                }
                Fw = Pw + 1
              }
          }
          return {
            col: ww - Uw[Fw] + 1,
            line: Fw + 1
          }
        }
        mapResolve(ww) {
          return /^\w+:\/\//.test(ww) ? ww : uw(this.map.consumer().sourceRoot || this.map.root || ".", ww)
        }
        origin(ww, Pw, uw, jw) {
          if (!this.map) return !1;
          let pw, ow, Lw = this.map.consumer(),
            Kw = Lw.originalPositionFor({
              column: Pw,
              line: ww
            });
          if (!Kw.source) return !1;
          "number" === typeof uw && (pw = Lw.originalPositionFor({
            column: jw,
            line: uw
          })), ow = Dw(Kw.source) ? Fw(Kw.source) : new URL(Kw.source, this.map.consumer().sourceRoot || Fw(this.map.mapFile));
          let tw = {
            column: Kw.column,
            endColumn: pw && pw.column,
            endLine: pw && pw.line,
            line: Kw.line,
            url: ow.toString()
          };
          if ("file:" === ow.protocol) {
            if (!Uw) throw new Error("file: protocol is not available in this PostCSS build");
            tw.file = Uw(ow)
          }
          let ew = Lw.sourceContentFor(Kw.source);
          return ew && (tw.source = ew), tw
        }
        toJSON() {
          let ww = {};
          for (let Pw of ["hasBOM", "css", "file", "id"]) null != this[Pw] && (ww[Pw] = this[Pw]);
          return this.map && (ww.map = {
            ...this.map
          }, ww.map.consumerCache && (ww.map.consumerCache = void 0)), ww
        }
        get from() {
          return this.file || this.id
        }
      }
      return kP = Qw, Qw.default = Qw, pw && pw.registerInput && pw.registerInput(Qw), kP
    }

    function YU() {
      if (vP) return GP;
      vP = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: Pw
      } = WP, {
        dirname: Uw,
        relative: Fw,
        resolve: Dw,
        sep: uw
      } = WP, {
        pathToFileURL: jw
      } = WP, pw = zU(), ow = Boolean(ww && Pw), Lw = Boolean(Uw && Dw && Fw && uw);
      return GP = class {
        constructor(ww, Pw, Uw, Fw) {
          this.stringify = ww, this.mapOpts = Uw.map || {}, this.root = Pw, this.opts = Uw, this.css = Fw, this.originalCSS = Fw, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ww;
          ww = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Pw = "\n";
          this.css.includes("\r\n") && (Pw = "\r\n"), this.css += Pw + "/*# sourceMappingURL=" + ww + " */"
        }
        applyPrevMaps() {
          for (let Pw of this.previous()) {
            let Fw, Dw = this.toUrl(this.path(Pw.file)),
              uw = Pw.root || Uw(Pw.file);
            !1 === this.mapOpts.sourcesContent ? (Fw = new ww(Pw.text), Fw.sourcesContent && (Fw.sourcesContent = null)) : Fw = Pw.consumer(), this.map.applySourceMap(Fw, Dw, this.toUrl(this.path(uw)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ww;
              for (let Pw = this.root.nodes.length - 1; Pw >= 0; Pw--) ww = this.root.nodes[Pw], "comment" === ww.type && 0 === ww.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Pw)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Lw && ow && this.isMap()) return this.generateMap();
          {
            let ww = "";
            return this.stringify(this.root, (Pw => {
              ww += Pw
            })), [ww]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ww = this.previous()[0].consumer();
            ww.file = this.outputFile(), this.map = Pw.fromSourceMap(ww, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Pw({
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
          this.css = "", this.map = new Pw({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ww, Uw, Fw = 1,
            Dw = 1,
            uw = "<no source>",
            jw = {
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
          this.stringify(this.root, ((Pw, pw, ow) => {
            if (this.css += Pw, pw && "end" !== ow && (jw.generated.line = Fw, jw.generated.column = Dw - 1, pw.source && pw.source.start ? (jw.source = this.sourcePath(pw), jw.original.line = pw.source.start.line, jw.original.column = pw.source.start.column - 1, this.map.addMapping(jw)) : (jw.source = uw, jw.original.line = 1, jw.original.column = 0, this.map.addMapping(jw))), ww = Pw.match(/\n/g), ww ? (Fw += ww.length, Uw = Pw.lastIndexOf("\n"), Dw = Pw.length - Uw) : Dw += Pw.length, pw && "start" !== ow) {
              let ww = pw.parent || {
                raws: {}
              };
              ("decl" === pw.type || "atrule" === pw.type && !pw.nodes) && pw === ww.last && !ww.raws.semicolon || (pw.source && pw.source.end ? (jw.source = this.sourcePath(pw), jw.original.line = pw.source.end.line, jw.original.column = pw.source.end.column - 1, jw.generated.line = Fw, jw.generated.column = Dw - 2, this.map.addMapping(jw)) : (jw.source = uw, jw.original.line = 1, jw.original.column = 0, jw.generated.line = Fw, jw.generated.column = Dw - 1, this.map.addMapping(jw)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ww => ww.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ww = this.mapOpts.annotation;
          return ("undefined" === typeof ww || !0 === ww) && (!this.previous().length || this.previous().some((ww => ww.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ww => ww.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ww) {
          if (this.mapOpts.absolute) return ww;
          if (60 === ww.charCodeAt(0)) return ww;
          if (/^\w+:\/\//.test(ww)) return ww;
          let Pw = this.memoizedPaths.get(ww);
          if (Pw) return Pw;
          let uw = this.opts.to ? Uw(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (uw = Uw(Dw(uw, this.mapOpts.annotation)));
          let jw = Fw(uw, ww);
          return this.memoizedPaths.set(ww, jw), jw
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ww => {
              if (ww.source && ww.source.input.map) {
                let Pw = ww.source.input.map;
                this.previousMaps.includes(Pw) || this.previousMaps.push(Pw)
              }
            }));
            else {
              let ww = new pw(this.originalCSS, this.opts);
              ww.map && this.previousMaps.push(ww.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ww = {};
          if (this.root) this.root.walk((Pw => {
            if (Pw.source) {
              let Uw = Pw.source.input.from;
              if (Uw && !ww[Uw]) {
                ww[Uw] = !0;
                let Fw = this.usesFileUrls ? this.toFileUrl(Uw) : this.toUrl(this.path(Uw));
                this.map.setSourceContent(Fw, Pw.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ww = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ww, this.css)
          }
        }
        sourcePath(ww) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ww.source.input.from) : this.toUrl(this.path(ww.source.input.from))
        }
        toBase64(ww) {
          return Buffer ? Buffer.from(ww).toString("base64") : window.btoa(unescape(encodeURIComponent(ww)))
        }
        toFileUrl(ww) {
          let Pw = this.memoizedFileURLs.get(ww);
          if (Pw) return Pw;
          if (jw) {
            let Pw = jw(ww).toString();
            return this.memoizedFileURLs.set(ww, Pw), Pw
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ww) {
          let Pw = this.memoizedURLs.get(ww);
          if (Pw) return Pw;
          "\\" === uw && (ww = ww.replace(/\\/g, "/"));
          let Uw = encodeURI(ww).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ww, Uw), Uw
        }
      }
    }

    function SU() {
      if (yP) return CP;
      yP = 1;
      let ww = MU();
      class Pw extends ww {
        constructor(ww) {
          super(ww), this.type = "comment"
        }
      }
      return CP = Pw, Pw.default = Pw, CP
    }

    function iU() {
      if (OP) return RP;
      OP = 1;
      let ww, Pw, Uw, Fw, {
          isClean: Dw,
          my: uw
        } = dU(),
        jw = mU(),
        pw = SU(),
        ow = MU();

      function Lw(ww) {
        return ww.map((ww => (ww.nodes && (ww.nodes = Lw(ww.nodes)), delete ww.source, ww)))
      }

      function Kw(ww) {
        if (ww[Dw] = !1, ww.proxyOf.nodes)
          for (let Pw of ww.proxyOf.nodes) Kw(Pw)
      }
      class tw extends ow {
        append() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          for (let Fw of Pw) {
            let ww = this.normalize(Fw, this.last);
            for (let Pw of ww) this.proxyOf.nodes.push(Pw)
          }
          return this.markDirty(), this
        }
        cleanRaws(ww) {
          if (super.cleanRaws(ww), this.nodes)
            for (let Pw of this.nodes) Pw.cleanRaws(ww)
        }
        each(ww) {
          if (!this.proxyOf.nodes) return;
          let Pw, Uw, Fw = this.getIterator();
          for (; this.indexes[Fw] < this.proxyOf.nodes.length && (Pw = this.indexes[Fw], Uw = ww(this.proxyOf.nodes[Pw], Pw), !1 !== Uw);) this.indexes[Fw] += 1;
          return delete this.indexes[Fw], Uw
        }
        every(ww) {
          return this.nodes.every(ww)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ww = this.lastEach;
          return this.indexes[ww] = 0, ww
        }
        getProxyProcessor() {
          return {
            get: (ww, Pw) => "proxyOf" === Pw ? ww : ww[Pw] ? "each" === Pw || "string" === typeof Pw && Pw.startsWith("walk") ? function() {
              for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
              return ww[Pw](...Fw.map((ww => "function" === typeof ww ? (Pw, Uw) => ww(Pw.toProxy(), Uw) : ww)))
            } : "every" === Pw || "some" === Pw ? Uw => ww[Pw]((function(ww) {
              for (var Pw = arguments.length, Fw = new Array(Pw > 1 ? Pw - 1 : 0), Dw = 1; Dw < Pw; Dw++) Fw[Dw - 1] = arguments[Dw];
              return Uw(ww.toProxy(), ...Fw)
            })) : "root" === Pw ? () => ww.root().toProxy() : "nodes" === Pw ? ww.nodes.map((ww => ww.toProxy())) : "first" === Pw || "last" === Pw ? ww[Pw].toProxy() : ww[Pw] : ww[Pw],
            set: (ww, Pw, Uw) => (ww[Pw] === Uw || (ww[Pw] = Uw, "name" !== Pw && "params" !== Pw && "selector" !== Pw || ww.markDirty()), !0)
          }
        }
        index(ww) {
          return "number" === typeof ww ? ww : (ww.proxyOf && (ww = ww.proxyOf), this.proxyOf.nodes.indexOf(ww))
        }
        insertAfter(ww, Pw) {
          let Uw, Fw = this.index(ww),
            Dw = this.normalize(Pw, this.proxyOf.nodes[Fw]).reverse();
          Fw = this.index(ww);
          for (let uw of Dw) this.proxyOf.nodes.splice(Fw + 1, 0, uw);
          for (let uw in this.indexes) Uw = this.indexes[uw], Fw < Uw && (this.indexes[uw] = Uw + Dw.length);
          return this.markDirty(), this
        }
        insertBefore(ww, Pw) {
          let Uw, Fw = this.index(ww),
            Dw = 0 === Fw && "prepend",
            uw = this.normalize(Pw, this.proxyOf.nodes[Fw], Dw).reverse();
          Fw = this.index(ww);
          for (let jw of uw) this.proxyOf.nodes.splice(Fw, 0, jw);
          for (let jw in this.indexes) Uw = this.indexes[jw], Fw <= Uw && (this.indexes[jw] = Uw + uw.length);
          return this.markDirty(), this
        }
        normalize(Fw, ow) {
          if ("string" === typeof Fw) Fw = Lw(ww(Fw).nodes);
          else if ("undefined" === typeof Fw) Fw = [];
          else if (Array.isArray(Fw)) {
            Fw = Fw.slice(0);
            for (let ww of Fw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if ("root" === Fw.type && "document" !== this.type) {
            Fw = Fw.nodes.slice(0);
            for (let ww of Fw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if (Fw.type) Fw = [Fw];
          else if (Fw.prop) {
            if ("undefined" === typeof Fw.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Fw.value && (Fw.value = String(Fw.value)), Fw = [new jw(Fw)]
          } else if (Fw.selector) Fw = [new Pw(Fw)];
          else if (Fw.name) Fw = [new Uw(Fw)];
          else {
            if (!Fw.text) throw new Error("Unknown node type in node creation");
            Fw = [new pw(Fw)]
          }
          return Fw.map((ww => (ww[uw] || tw.rebuild(ww), (ww = ww.proxyOf).parent && ww.parent.removeChild(ww), ww[Dw] && Kw(ww), "undefined" === typeof ww.raws.before && ow && "undefined" !== typeof ow.raws.before && (ww.raws.before = ow.raws.before.replace(/\S/g, "")), ww.parent = this.proxyOf, ww)))
        }
        prepend() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          Pw = Pw.reverse();
          for (let Fw of Pw) {
            let ww = this.normalize(Fw, this.first, "prepend").reverse();
            for (let Pw of ww) this.proxyOf.nodes.unshift(Pw);
            for (let Pw in this.indexes) this.indexes[Pw] = this.indexes[Pw] + ww.length
          }
          return this.markDirty(), this
        }
        push(ww) {
          return ww.parent = this, this.proxyOf.nodes.push(ww), this
        }
        removeAll() {
          for (let ww of this.proxyOf.nodes) ww.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ww) {
          let Pw;
          ww = this.index(ww), this.proxyOf.nodes[ww].parent = void 0, this.proxyOf.nodes.splice(ww, 1);
          for (let Uw in this.indexes) Pw = this.indexes[Uw], Pw >= ww && (this.indexes[Uw] = Pw - 1);
          return this.markDirty(), this
        }
        replaceValues(ww, Pw, Uw) {
          return Uw || (Uw = Pw, Pw = {}), this.walkDecls((Fw => {
            Pw.props && !Pw.props.includes(Fw.prop) || Pw.fast && !Fw.value.includes(Pw.fast) || (Fw.value = Fw.value.replace(ww, Uw))
          })), this.markDirty(), this
        }
        some(ww) {
          return this.nodes.some(ww)
        }
        walk(ww) {
          return this.each(((Pw, Uw) => {
            let Fw;
            try {
              Fw = ww(Pw, Uw)
            } catch (Dw) {
              throw Pw.addToError(Dw)
            }
            return !1 !== Fw && Pw.walk && (Fw = Pw.walk(ww)), Fw
          }))
        }
        walkAtRules(ww, Pw) {
          return Pw ? ww instanceof RegExp ? this.walk(((Uw, Fw) => {
            if ("atrule" === Uw.type && ww.test(Uw.name)) return Pw(Uw, Fw)
          })) : this.walk(((Uw, Fw) => {
            if ("atrule" === Uw.type && Uw.name === ww) return Pw(Uw, Fw)
          })) : (Pw = ww, this.walk(((ww, Uw) => {
            if ("atrule" === ww.type) return Pw(ww, Uw)
          })))
        }
        walkComments(ww) {
          return this.walk(((Pw, Uw) => {
            if ("comment" === Pw.type) return ww(Pw, Uw)
          }))
        }
        walkDecls(ww, Pw) {
          return Pw ? ww instanceof RegExp ? this.walk(((Uw, Fw) => {
            if ("decl" === Uw.type && ww.test(Uw.prop)) return Pw(Uw, Fw)
          })) : this.walk(((Uw, Fw) => {
            if ("decl" === Uw.type && Uw.prop === ww) return Pw(Uw, Fw)
          })) : (Pw = ww, this.walk(((ww, Uw) => {
            if ("decl" === ww.type) return Pw(ww, Uw)
          })))
        }
        walkRules(ww, Pw) {
          return Pw ? ww instanceof RegExp ? this.walk(((Uw, Fw) => {
            if ("rule" === Uw.type && ww.test(Uw.selector)) return Pw(Uw, Fw)
          })) : this.walk(((Uw, Fw) => {
            if ("rule" === Uw.type && Uw.selector === ww) return Pw(Uw, Fw)
          })) : (Pw = ww, this.walk(((ww, Uw) => {
            if ("rule" === ww.type) return Pw(ww, Uw)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return tw.registerParse = Pw => {
        ww = Pw
      }, tw.registerRule = ww => {
        Pw = ww
      }, tw.registerAtRule = ww => {
        Uw = ww
      }, tw.registerRoot = ww => {
        Fw = ww
      }, RP = tw, tw.default = tw, tw.rebuild = ww => {
        "atrule" === ww.type ? Object.setPrototypeOf(ww, Uw.prototype) : "rule" === ww.type ? Object.setPrototypeOf(ww, Pw.prototype) : "decl" === ww.type ? Object.setPrototypeOf(ww, jw.prototype) : "comment" === ww.type ? Object.setPrototypeOf(ww, pw.prototype) : "root" === ww.type && Object.setPrototypeOf(ww, Fw.prototype), ww[uw] = !0, ww.nodes && ww.nodes.forEach((ww => {
          tw.rebuild(ww)
        }))
      }, RP
    }

    function kU() {
      if (TP) return cP;
      TP = 1;
      let ww, Pw, Uw = iU();
      class Fw extends Uw {
        constructor(ww) {
          super({
            type: "document",
            ...ww
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new Pw, this, Uw).stringify()
        }
      }
      return Fw.registerLazyResult = Pw => {
        ww = Pw
      }, Fw.registerProcessor = ww => {
        Pw = ww
      }, cP = Fw, Fw.default = Fw, cP
    }

    function xU() {
      if (VP) return JP;
      VP = 1;
      let ww = {};
      return JP = function(Pw) {
        ww[Pw] || (ww[Pw] = !0, "undefined" !== typeof console && console.warn && console.warn(Pw))
      }
    }

    function GU() {
      if (IP) return rP;
      IP = 1;
      class ww {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ww, Pw.node && Pw.node.source) {
            let ww = Pw.node.rangeBy(Pw);
            this.line = ww.start.line, this.column = ww.start.column, this.endLine = ww.end.line, this.endColumn = ww.end.column
          }
          for (let Uw in Pw) this[Uw] = Pw[Uw]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return rP = ww, ww.default = ww, rP
    }

    function vU() {
      if (NP) return XP;
      NP = 1;
      let ww = GU();
      class Pw {
        constructor(ww, Pw, Uw) {
          this.processor = ww, this.messages = [], this.root = Pw, this.opts = Uw, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Pw) {
          let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Uw.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Uw.plugin = this.lastPlugin.postcssPlugin);
          let Fw = new ww(Pw, Uw);
          return this.messages.push(Fw), Fw
        }
        warnings() {
          return this.messages.filter((ww => "warning" === ww.type))
        }
        get content() {
          return this.css
        }
      }
      return XP = Pw, Pw.default = Pw, XP
    }

    function CU() {
      if (UU) return PU;
      UU = 1;
      let ww = iU();
      class Pw extends ww {
        constructor(ww) {
          super(ww), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return PU = Pw, Pw.default = Pw, ww.registerAtRule(Pw), PU
    }

    function yU() {
      if (DU) return FU;
      DU = 1;
      let ww, Pw, Uw = iU();
      class Fw extends Uw {
        constructor(ww) {
          super(ww), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ww, Pw, Uw) {
          let Fw = super.normalize(ww);
          if (Pw)
            if ("prepend" === Uw) this.nodes.length > 1 ? Pw.raws.before = this.nodes[1].raws.before : delete Pw.raws.before;
            else if (this.first !== Pw)
            for (let Dw of Fw) Dw.raws.before = Pw.raws.before;
          return Fw
        }
        removeChild(ww, Pw) {
          let Uw = this.index(ww);
          return !Pw && 0 === Uw && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Uw].raws.before), super.removeChild(ww)
        }
        toResult() {
          let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new Pw, this, Uw).stringify()
        }
      }
      return Fw.registerLazyResult = Pw => {
        ww = Pw
      }, Fw.registerProcessor = ww => {
        Pw = ww
      }, FU = Fw, Fw.default = Fw, Uw.registerRoot(Fw), FU
    }

    function RU() {
      if (jU) return uU;
      jU = 1;
      let ww = {
        comma: Pw => ww.split(Pw, [","], !0),
        space: Pw => ww.split(Pw, [" ", "\n", "\t"]),
        split(ww, Pw, Uw) {
          let Fw = [],
            Dw = "",
            uw = !1,
            jw = 0,
            pw = !1,
            ow = "",
            Lw = !1;
          for (let Kw of ww) Lw ? Lw = !1 : "\\" === Kw ? Lw = !0 : pw ? Kw === ow && (pw = !1) : '"' === Kw || "'" === Kw ? (pw = !0, ow = Kw) : "(" === Kw ? jw += 1 : ")" === Kw ? jw > 0 && (jw -= 1) : 0 === jw && Pw.includes(Kw) && (uw = !0), uw ? ("" !== Dw && Fw.push(Dw.trim()), Dw = "", uw = !1) : Dw += Kw;
          return (Uw || "" !== Dw) && Fw.push(Dw.trim()), Fw
        }
      };
      return uU = ww, ww.default = ww, uU
    }

    function OU() {
      if (oU) return pU;
      oU = 1;
      let ww = iU(),
        Pw = RU();
      class Uw extends ww {
        constructor(ww) {
          super(ww), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Pw.comma(this.selector)
        }
        set selectors(ww) {
          let Pw = this.selector ? this.selector.match(/,\s*/) : null,
            Uw = Pw ? Pw[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ww.join(Uw)
        }
      }
      return pU = Uw, Uw.default = Uw, ww.registerRule(Uw), pU
    }

    function cU() {
      if (KU) return LU;
      KU = 1;
      let ww = mU(),
        Pw = function() {
          if (wU) return bP;
          wU = 1;
          const ww = "'".charCodeAt(0),
            Pw = '"'.charCodeAt(0),
            Uw = "\\".charCodeAt(0),
            Fw = "/".charCodeAt(0),
            Dw = "\n".charCodeAt(0),
            uw = " ".charCodeAt(0),
            jw = "\f".charCodeAt(0),
            pw = "\t".charCodeAt(0),
            ow = "\r".charCodeAt(0),
            Lw = "[".charCodeAt(0),
            Kw = "]".charCodeAt(0),
            tw = "(".charCodeAt(0),
            ew = ")".charCodeAt(0),
            Qw = "{".charCodeAt(0),
            hw = "}".charCodeAt(0),
            Ew = ";".charCodeAt(0),
            Zw = "*".charCodeAt(0),
            gw = ":".charCodeAt(0),
            Ww = "@".charCodeAt(0),
            nw = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            sw = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            aw = /.[\r\n"'(/\\]/,
            Aw = /[\da-f]/i;
          return bP = function(lw) {
            let dw, Hw, qw, Mw, mw, fw, Bw, zw, Yw, Sw, iw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              kw = lw.css.valueOf(),
              xw = iw.ignoreErrors,
              Gw = kw.length,
              vw = 0,
              Cw = [],
              yw = [];

            function Rw(ww) {
              throw lw.error("Unclosed " + ww, vw)
            }
            return {
              back: function(ww) {
                yw.push(ww)
              },
              endOfFile: function() {
                return 0 === yw.length && vw >= Gw
              },
              nextToken: function(lw) {
                if (yw.length) return yw.pop();
                if (vw >= Gw) return;
                let iw = !!lw && lw.ignoreUnclosed;
                switch (dw = kw.charCodeAt(vw), dw) {
                  case Dw:
                  case uw:
                  case pw:
                  case ow:
                  case jw:
                    Hw = vw;
                    do {
                      Hw += 1, dw = kw.charCodeAt(Hw)
                    } while (dw === uw || dw === Dw || dw === pw || dw === ow || dw === jw);
                    Sw = ["space", kw.slice(vw, Hw)], vw = Hw - 1;
                    break;
                  case Lw:
                  case Kw:
                  case Qw:
                  case hw:
                  case gw:
                  case Ew:
                  case ew: {
                    let ww = String.fromCharCode(dw);
                    Sw = [ww, ww, vw];
                    break
                  }
                  case tw:
                    if (zw = Cw.length ? Cw.pop()[1] : "", Yw = kw.charCodeAt(vw + 1), "url" === zw && Yw !== ww && Yw !== Pw && Yw !== uw && Yw !== Dw && Yw !== pw && Yw !== jw && Yw !== ow) {
                      Hw = vw;
                      do {
                        if (fw = !1, Hw = kw.indexOf(")", Hw + 1), -1 === Hw) {
                          if (xw || iw) {
                            Hw = vw;
                            break
                          }
                          Rw("bracket")
                        }
                        for (Bw = Hw; kw.charCodeAt(Bw - 1) === Uw;) Bw -= 1, fw = !fw
                      } while (fw);
                      Sw = ["brackets", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw
                    } else Hw = kw.indexOf(")", vw + 1), Mw = kw.slice(vw, Hw + 1), -1 === Hw || aw.test(Mw) ? Sw = ["(", "(", vw] : (Sw = ["brackets", Mw, vw, Hw], vw = Hw);
                    break;
                  case ww:
                  case Pw:
                    qw = dw === ww ? "'" : '"', Hw = vw;
                    do {
                      if (fw = !1, Hw = kw.indexOf(qw, Hw + 1), -1 === Hw) {
                        if (xw || iw) {
                          Hw = vw + 1;
                          break
                        }
                        Rw("string")
                      }
                      for (Bw = Hw; kw.charCodeAt(Bw - 1) === Uw;) Bw -= 1, fw = !fw
                    } while (fw);
                    Sw = ["string", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw;
                    break;
                  case Ww:
                    nw.lastIndex = vw + 1, nw.test(kw), Hw = 0 === nw.lastIndex ? kw.length - 1 : nw.lastIndex - 2, Sw = ["at-word", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw;
                    break;
                  case Uw:
                    for (Hw = vw, mw = !0; kw.charCodeAt(Hw + 1) === Uw;) Hw += 1, mw = !mw;
                    if (dw = kw.charCodeAt(Hw + 1), mw && dw !== Fw && dw !== uw && dw !== Dw && dw !== pw && dw !== ow && dw !== jw && (Hw += 1, Aw.test(kw.charAt(Hw)))) {
                      for (; Aw.test(kw.charAt(Hw + 1));) Hw += 1;
                      kw.charCodeAt(Hw + 1) === uw && (Hw += 1)
                    }
                    Sw = ["word", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw;
                    break;
                  default:
                    dw === Fw && kw.charCodeAt(vw + 1) === Zw ? (Hw = kw.indexOf("*/", vw + 2) + 1, 0 === Hw && (xw || iw ? Hw = kw.length : Rw("comment")), Sw = ["comment", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw) : (sw.lastIndex = vw + 1, sw.test(kw), Hw = 0 === sw.lastIndex ? kw.length - 1 : sw.lastIndex - 2, Sw = ["word", kw.slice(vw, Hw + 1), vw, Hw], Cw.push(Sw), vw = Hw)
                }
                return vw++, Sw
              },
              position: function() {
                return vw
              }
            }
          }, bP
        }(),
        Uw = SU(),
        Fw = CU(),
        Dw = yU(),
        uw = OU();
      const jw = {
        empty: !0,
        space: !0
      };
      return LU = class {
        constructor(ww) {
          this.input = ww, this.root = new Dw, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ww,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ww) {
          let Pw, Uw, Dw, uw = new Fw;
          uw.name = ww[1].slice(1), "" === uw.name && this.unnamedAtrule(uw, ww), this.init(uw, ww[2]);
          let jw = !1,
            pw = !1,
            ow = [],
            Lw = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Pw = (ww = this.tokenizer.nextToken())[0], "(" === Pw || "[" === Pw ? Lw.push("(" === Pw ? ")" : "]") : "{" === Pw && Lw.length > 0 ? Lw.push("}") : Pw === Lw[Lw.length - 1] && Lw.pop(), 0 === Lw.length) {
              if (";" === Pw) {
                uw.source.end = this.pH(ww[2]), uw.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Pw) {
                pw = !0;
                break
              }
              if ("}" === Pw) {
                if (ow.length > 0) {
                  for (Dw = ow.length - 1, Uw = ow[Dw]; Uw && "space" === Uw[0];) Uw = ow[--Dw];
                  Uw && (uw.source.end = this.pH(Uw[3] || Uw[2]), uw.source.end.offset++)
                }
                this.end(ww);
                break
              }
              ow.push(ww)
            } else ow.push(ww);
            if (this.tokenizer.endOfFile()) {
              jw = !0;
              break
            }
          }
          uw.raws.between = this.spacesAndCommentsFromEnd(ow), ow.length ? (uw.raws.afterName = this.spacesAndCommentsFromStart(ow), this.raw(uw, "params", ow), jw && (ww = ow[ow.length - 1], uw.source.end = this.pH(ww[3] || ww[2]), uw.source.end.offset++, this.spaces = uw.raws.between, uw.raws.between = "")) : (uw.raws.afterName = "", uw.params = ""), pw && (uw.nodes = [], this.current = uw)
        }
        checkMissedSemicolon(ww) {
          let Pw = this.colon(ww);
          if (!1 === Pw) return;
          let Uw, Fw = 0;
          for (let Dw = Pw - 1; Dw >= 0 && (Uw = ww[Dw], "space" === Uw[0] || (Fw += 1, 2 !== Fw)); Dw--);
          throw this.input.error("Missed semicolon", "word" === Uw[0] ? Uw[3] + 1 : Uw[2])
        }
        colon(ww) {
          let Pw, Uw, Fw, Dw = 0;
          for (let [uw, jw] of ww.entries()) {
            if (Pw = jw, Uw = Pw[0], "(" === Uw && (Dw += 1), ")" === Uw && (Dw -= 1), 0 === Dw && ":" === Uw) {
              if (Fw) {
                if ("word" === Fw[0] && "progid" === Fw[1]) continue;
                return uw
              }
              this.doubleColon(Pw)
            }
            Fw = Pw
          }
          return !1
        }
        comment(ww) {
          let Pw = new Uw;
          this.init(Pw, ww[2]), Pw.source.end = this.pH(ww[3] || ww[2]), Pw.source.end.offset++;
          let Fw = ww[1].slice(2, -2);
          if (/^\s*$/.test(Fw)) Pw.text = "", Pw.raws.left = Fw, Pw.raws.right = "";
          else {
            let ww = Fw.match(/^(\s*)([^]*\S)(\s*)$/);
            Pw.text = ww[2], Pw.raws.left = ww[1], Pw.raws.right = ww[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Pw(this.input)
        }
        decl(Pw, Uw) {
          let Fw = new ww;
          this.init(Fw, Pw[0][2]);
          let Dw, uw = Pw[Pw.length - 1];
          for (";" === uw[0] && (this.semicolon = !0, Pw.pop()), Fw.source.end = this.pH(uw[3] || uw[2] || function(ww) {
              for (let Pw = ww.length - 1; Pw >= 0; Pw--) {
                let Uw = ww[Pw],
                  Fw = Uw[3] || Uw[2];
                if (Fw) return Fw
              }
            }(Pw)), Fw.source.end.offset++;
            "word" !== Pw[0][0];) 1 === Pw.length && this.unknownWord(Pw), Fw.raws.before += Pw.shift()[1];
          for (Fw.source.start = this.pH(Pw[0][2]), Fw.prop = ""; Pw.length;) {
            let ww = Pw[0][0];
            if (":" === ww || "space" === ww || "comment" === ww) break;
            Fw.prop += Pw.shift()[1]
          }
          for (Fw.raws.between = ""; Pw.length;) {
            if (Dw = Pw.shift(), ":" === Dw[0]) {
              Fw.raws.between += Dw[1];
              break
            }
            "word" === Dw[0] && /\w/.test(Dw[1]) && this.unknownWord([Dw]), Fw.raws.between += Dw[1]
          }
          "_" !== Fw.prop[0] && "*" !== Fw.prop[0] || (Fw.raws.before += Fw.prop[0], Fw.prop = Fw.prop.slice(1));
          let jw, pw = [];
          for (; Pw.length && (jw = Pw[0][0], "space" === jw || "comment" === jw);) pw.push(Pw.shift());
          this.precheckMissedSemicolon(Pw);
          for (let ww = Pw.length - 1; ww >= 0; ww--) {
            if (Dw = Pw[ww], "!important" === Dw[1].toLowerCase()) {
              Fw.important = !0;
              let Uw = this.stringFrom(Pw, ww);
              Uw = this.spacesFromEnd(Pw) + Uw, " !important" !== Uw && (Fw.raws.important = Uw);
              break
            }
            if ("important" === Dw[1].toLowerCase()) {
              let Uw = Pw.slice(0),
                Dw = "";
              for (let Pw = ww; Pw > 0; Pw--) {
                let ww = Uw[Pw][0];
                if (0 === Dw.trim().indexOf("!") && "space" !== ww) break;
                Dw = Uw.pop()[1] + Dw
              }
              0 === Dw.trim().indexOf("!") && (Fw.important = !0, Fw.raws.important = Dw, Pw = Uw)
            }
            if ("space" !== Dw[0] && "comment" !== Dw[0]) break
          }
          Pw.some((ww => "space" !== ww[0] && "comment" !== ww[0])) && (Fw.raws.between += pw.map((ww => ww[1])).join(""), pw = []), this.raw(Fw, "value", pw.concat(Pw), Uw), Fw.value.includes(":") && !Uw && this.checkMissedSemicolon(Pw)
        }
        doubleColon(ww) {
          throw this.input.error("Double colon", {
            offset: ww[2]
          }, {
            offset: ww[2] + ww[1].length
          })
        }
        emptyRule(ww) {
          let Pw = new uw;
          this.init(Pw, ww[2]), Pw.selector = "", Pw.raws.between = "", this.current = Pw
        }
        end(ww) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.pH(ww[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ww)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.pH(this.tokenizer.position())
        }
        freeSemicolon(ww) {
          if (this.spaces += ww[1], this.current.nodes) {
            let ww = this.current.nodes[this.current.nodes.length - 1];
            ww && "rule" === ww.type && !ww.raws.ownSemicolon && (ww.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        pH(ww) {
          let Pw = this.input.fromOffset(ww);
          return {
            column: Pw.col,
            line: Pw.line,
            offset: ww
          }
        }
        init(ww, Pw) {
          this.current.push(ww), ww.source = {
            input: this.input,
            start: this.pH(Pw)
          }, ww.raws.before = this.spaces, this.spaces = "", "comment" !== ww.type && (this.semicolon = !1)
        }
        other(ww) {
          let Pw = !1,
            Uw = null,
            Fw = !1,
            Dw = null,
            uw = [],
            jw = ww[1].startsWith("--"),
            pw = [],
            ow = ww;
          for (; ow;) {
            if (Uw = ow[0], pw.push(ow), "(" === Uw || "[" === Uw) Dw || (Dw = ow), uw.push("(" === Uw ? ")" : "]");
            else if (jw && Fw && "{" === Uw) Dw || (Dw = ow), uw.push("}");
            else if (0 === uw.length) {
              if (";" === Uw) {
                if (Fw) return void this.decl(pw, jw);
                break
              }
              if ("{" === Uw) return void this.rule(pw);
              if ("}" === Uw) {
                this.tokenizer.back(pw.pop()), Pw = !0;
                break
              }
              ":" === Uw && (Fw = !0)
            } else Uw === uw[uw.length - 1] && (uw.pop(), 0 === uw.length && (Dw = null));
            ow = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Pw = !0), uw.length > 0 && this.unclosedBracket(Dw), Pw && Fw) {
            if (!jw)
              for (; pw.length && (ow = pw[pw.length - 1][0], "space" === ow || "comment" === ow);) this.tokenizer.back(pw.pop());
            this.decl(pw, jw)
          } else this.unknownWord(pw)
        }
        parse() {
          let ww;
          for (; !this.tokenizer.endOfFile();) switch (ww = this.tokenizer.nextToken(), ww[0]) {
            case "space":
              this.spaces += ww[1];
              break;
            case ";":
              this.freeSemicolon(ww);
              break;
            case "}":
              this.end(ww);
              break;
            case "comment":
              this.comment(ww);
              break;
            case "at-word":
              this.atrule(ww);
              break;
            case "{":
              this.emptyRule(ww);
              break;
            default:
              this.other(ww)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ww, Pw, Uw, Fw) {
          let Dw, uw, pw, ow, Lw = Uw.length,
            Kw = "",
            tw = !0;
          for (let ew = 0; ew < Lw; ew += 1) Dw = Uw[ew], uw = Dw[0], "space" !== uw || ew !== Lw - 1 || Fw ? "comment" === uw ? (ow = Uw[ew - 1] ? Uw[ew - 1][0] : "empty", pw = Uw[ew + 1] ? Uw[ew + 1][0] : "empty", jw[ow] || jw[pw] || "," === Kw.slice(-1) ? tw = !1 : Kw += Dw[1]) : Kw += Dw[1] : tw = !1;
          if (!tw) {
            let Fw = Uw.reduce(((ww, Pw) => ww + Pw[1]), "");
            ww.raws[Pw] = {
              raw: Fw,
              value: Kw
            }
          }
          ww[Pw] = Kw
        }
        rule(ww) {
          ww.pop();
          let Pw = new uw;
          this.init(Pw, ww[0][2]), Pw.raws.between = this.spacesAndCommentsFromEnd(ww), this.raw(Pw, "selector", ww), this.current = Pw
        }
        spacesAndCommentsFromEnd(ww) {
          let Pw, Uw = "";
          for (; ww.length && (Pw = ww[ww.length - 1][0], "space" === Pw || "comment" === Pw);) Uw = ww.pop()[1] + Uw;
          return Uw
        }
        spacesAndCommentsFromStart(ww) {
          let Pw, Uw = "";
          for (; ww.length && (Pw = ww[0][0], "space" === Pw || "comment" === Pw);) Uw += ww.shift()[1];
          return Uw
        }
        spacesFromEnd(ww) {
          let Pw, Uw = "";
          for (; ww.length && (Pw = ww[ww.length - 1][0], "space" === Pw);) Uw = ww.pop()[1] + Uw;
          return Uw
        }
        stringFrom(ww, Pw) {
          let Uw = "";
          for (let Fw = Pw; Fw < ww.length; Fw++) Uw += ww[Fw][1];
          return ww.splice(Pw, ww.length - Pw), Uw
        }
        unclosedBlock() {
          let ww = this.current.source.start;
          throw this.input.error("Unclosed block", ww.line, ww.column)
        }
        unclosedBracket(ww) {
          throw this.input.error("Unclosed bracket", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unexpectedClose(ww) {
          throw this.input.error("Unexpected }", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unknownWord(ww) {
          throw this.input.error("Unknown word", {
            offset: ww[0][2]
          }, {
            offset: ww[0][2] + ww[0][1].length
          })
        }
        unnamedAtrule(ww, Pw) {
          throw this.input.error("At-rule without name", {
            offset: Pw[2]
          }, {
            offset: Pw[2] + Pw[1].length
          })
        }
      }
    }

    function TU() {
      if (eU) return tU;
      eU = 1;
      let ww = iU(),
        Pw = cU(),
        Uw = zU();

      function Fw(ww, Fw) {
        let Dw = new Uw(ww, Fw),
          uw = new Pw(Dw);
        try {
          uw.parse()
        } catch (jw) {
          throw jw
        }
        return uw.root
      }
      return tU = Fw, Fw.default = Fw, ww.registerParse(Fw), tU
    }

    function JU() {
      if (hU) return QU;
      hU = 1;
      let {
        isClean: ww,
        my: Pw
      } = dU(), Uw = YU(), Fw = qU(), Dw = iU(), uw = kU(), jw = (xU(), vU()), pw = TU(), ow = yU();
      const Lw = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Kw = {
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
        tw = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ew(ww) {
        return "object" === typeof ww && "function" === typeof ww.then
      }

      function Qw(ww) {
        let Pw = !1,
          Uw = Lw[ww.type];
        return "decl" === ww.type ? Pw = ww.prop.toLowerCase() : "atrule" === ww.type && (Pw = ww.name.toLowerCase()), Pw && ww.append ? [Uw, Uw + "-" + Pw, 0, Uw + "Exit", Uw + "Exit-" + Pw] : Pw ? [Uw, Uw + "-" + Pw, Uw + "Exit", Uw + "Exit-" + Pw] : ww.append ? [Uw, 0, Uw + "Exit"] : [Uw, Uw + "Exit"]
      }

      function hw(ww) {
        let Pw;
        return Pw = "document" === ww.type ? ["Document", 0, "DocumentExit"] : "root" === ww.type ? ["Root", 0, "RootExit"] : Qw(ww), {
          eventIndex: 0,
          events: Pw,
          iterator: 0,
          node: ww,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Ew(Pw) {
        return Pw[ww] = !1, Pw.nodes && Pw.nodes.forEach((ww => Ew(ww))), Pw
      }
      let Zw = {};
      class gw {
        constructor(ww, Uw, Fw) {
          let uw;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Uw || null === Uw || "root" !== Uw.type && "document" !== Uw.type)
            if (Uw instanceof gw || Uw instanceof jw) uw = Ew(Uw.root), Uw.map && ("undefined" === typeof Fw.map && (Fw.map = {}), Fw.map.inline || (Fw.map.inline = !1), Fw.map.prev = Uw.map);
            else {
              let ww = pw;
              Fw.syntax && (ww = Fw.syntax.parse), Fw.parser && (ww = Fw.parser), ww.parse && (ww = ww.parse);
              try {
                uw = ww(Uw, Fw)
              } catch (ow) {
                this.processed = !0, this.error = ow
              }
              uw && !uw[Pw] && Dw.rebuild(uw)
            }
          else uw = Ew(Uw);
          this.result = new jw(ww, uw, Fw), this.helpers = {
            ...Zw,
            postcss: Zw,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ww => "object" === typeof ww && ww.prepare ? {
            ...ww,
            ...ww.prepare(this.result)
          } : ww))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ww) {
          return this.async().catch(ww)
        } finally(ww) {
          return this.async().then(ww, ww)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ww, Pw) {
          let Uw = this.result.lastPlugin;
          try {
            Pw && Pw.addToError(ww), this.error = ww, "CssSyntaxError" !== ww.name || ww.plugin ? Uw.postcssVersion : (ww.plugin = Uw.postcssPlugin, ww.setMessage())
          } catch (Fw) {
            console && console.error && console.error(Fw)
          }
          return ww
        }
        prepareVisitors() {
          this.listeners = {};
          let ww = (ww, Pw, Uw) => {
            this.listeners[Pw] || (this.listeners[Pw] = []), this.listeners[Pw].push([ww, Uw])
          };
          for (let Pw of this.plugins)
            if ("object" === typeof Pw)
              for (let Uw in Pw) {
                if (!Kw[Uw] && /^[A-Z]/.test(Uw)) throw new Error(`Unknown event ${Uw} in ${Pw.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!tw[Uw])
                  if ("object" === typeof Pw[Uw])
                    for (let Fw in Pw[Uw]) ww(Pw, "*" === Fw ? Uw : Uw + "-" + Fw.toLowerCase(), Pw[Uw][Fw]);
                  else "function" === typeof Pw[Uw] && ww(Pw, Uw, Pw[Uw])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ww = 0; ww < this.plugins.length; ww++) {
            let Uw = this.plugins[ww],
              Fw = this.runOnRoot(Uw);
            if (ew(Fw)) try {
              await Fw
            } catch (Pw) {
              throw this.handleError(Pw)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pw = this.result.root;
            for (; !Pw[ww];) {
              Pw[ww] = !0;
              let Fw = [hw(Pw)];
              for (; Fw.length > 0;) {
                let ww = this.visitTick(Fw);
                if (ew(ww)) try {
                  await ww
                } catch (Uw) {
                  let ww = Fw[Fw.length - 1].node;
                  throw this.handleError(Uw, ww)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ww, Fw] of this.listeners.OnceExit) {
                this.result.lastPlugin = ww;
                try {
                  if ("document" === Pw.type) {
                    let ww = Pw.nodes.map((ww => Fw(ww, this.helpers)));
                    await Promise.all(ww)
                  } else await Fw(Pw, this.helpers)
                } catch (Uw) {
                  throw this.handleError(Uw)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ww) {
          this.result.lastPlugin = ww;
          try {
            if ("object" === typeof ww && ww.Once) {
              if ("document" === this.result.root.type) {
                let Pw = this.result.root.nodes.map((Pw => ww.Once(Pw, this.helpers)));
                return ew(Pw[0]) ? Promise.all(Pw) : Pw
              }
              return ww.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ww) return ww(this.result.root, this.result)
          } catch (Pw) {
            throw this.handleError(Pw)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ww = this.result.opts,
            Pw = Fw;
          ww.syntax && (Pw = ww.syntax.stringify), ww.stringifier && (Pw = ww.stringifier), Pw.stringify && (Pw = Pw.stringify);
          let Dw = new Uw(Pw, this.result.root, this.result.opts).generate();
          return this.result.css = Dw[0], this.result.map = Dw[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ww of this.plugins) {
            if (ew(this.runOnRoot(ww))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pw = this.result.root;
            for (; !Pw[ww];) Pw[ww] = !0, this.walkSync(Pw);
            if (this.listeners.OnceExit)
              if ("document" === Pw.type)
                for (let ww of Pw.nodes) this.visitSync(this.listeners.OnceExit, ww);
              else this.visitSync(this.listeners.OnceExit, Pw)
          }
          return this.result
        }
        then(ww, Pw) {
          return this.async().then(ww, Pw)
        }
        toString() {
          return this.css
        }
        visitSync(ww, Pw) {
          for (let [Fw, Dw] of ww) {
            let ww;
            this.result.lastPlugin = Fw;
            try {
              ww = Dw(Pw, this.helpers)
            } catch (Uw) {
              throw this.handleError(Uw, Pw.proxyOf)
            }
            if ("root" !== Pw.type && "document" !== Pw.type && !Pw.parent) return !0;
            if (ew(ww)) throw this.getAsyncError()
          }
        }
        visitTick(Pw) {
          let Uw = Pw[Pw.length - 1],
            {
              node: Fw,
              visitors: Dw
            } = Uw;
          if ("root" !== Fw.type && "document" !== Fw.type && !Fw.parent) return void Pw.pop();
          if (Dw.length > 0 && Uw.visitorIndex < Dw.length) {
            let [ww, Pw] = Dw[Uw.visitorIndex];
            Uw.visitorIndex += 1, Uw.visitorIndex === Dw.length && (Uw.visitors = [], Uw.visitorIndex = 0), this.result.lastPlugin = ww;
            try {
              return Pw(Fw.toProxy(), this.helpers)
            } catch (jw) {
              throw this.handleError(jw, Fw)
            }
          }
          if (0 !== Uw.iterator) {
            let Dw, uw = Uw.iterator;
            for (; Dw = Fw.nodes[Fw.indexes[uw]];)
              if (Fw.indexes[uw] += 1, !Dw[ww]) return Dw[ww] = !0, void Pw.push(hw(Dw));
            Uw.iterator = 0, delete Fw.indexes[uw]
          }
          let uw = Uw.events;
          for (; Uw.eventIndex < uw.length;) {
            let Pw = uw[Uw.eventIndex];
            if (Uw.eventIndex += 1, 0 === Pw) return void(Fw.nodes && Fw.nodes.length && (Fw[ww] = !0, Uw.iterator = Fw.getIterator()));
            if (this.listeners[Pw]) return void(Uw.visitors = this.listeners[Pw])
          }
          Pw.pop()
        }
        walkSync(Pw) {
          Pw[ww] = !0;
          let Uw = Qw(Pw);
          for (let Fw of Uw)
            if (0 === Fw) Pw.nodes && Pw.each((Pw => {
              Pw[ww] || this.walkSync(Pw)
            }));
            else {
              let ww = this.listeners[Fw];
              if (ww && this.visitSync(ww, Pw.toProxy())) return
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
      return gw.registerPostcss = ww => {
        Zw = ww
      }, QU = gw, gw.default = gw, ow.registerLazyResult(gw), uw.registerLazyResult(gw), QU
    }

    function VU() {
      if (WU) return gU;
      WU = 1;
      let ww = function() {
          if (ZU) return EU;
          ZU = 1;
          let ww = YU(),
            Pw = qU(),
            Uw = (xU(), TU());
          const Fw = vU();
          class Dw {
            constructor(Uw, Dw, uw) {
              let jw;
              Dw = Dw.toString(), this.stringified = !1, this._processor = Uw, this._css = Dw, this._opts = uw, this._map = void 0;
              let pw = Pw;
              this.result = new Fw(this._processor, jw, this._opts), this.result.css = Dw;
              let ow = this;
              Object.defineProperty(this.result, "root", {
                get: () => ow.root
              });
              let Lw = new ww(pw, jw, this._opts, Dw);
              if (Lw.isMap()) {
                let [ww, Pw] = Lw.generate();
                ww && (this.result.css = ww), Pw && (this.result.map = Pw)
              } else Lw.clearAnnotation(), this.result.css = Lw.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ww) {
              return this.async().catch(ww)
            } finally(ww) {
              return this.async().then(ww, ww)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ww, Pw) {
              return this.async().then(ww, Pw)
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
              let ww, Pw = Uw;
              try {
                ww = Pw(this._css, this._opts)
              } catch (Fw) {
                this.error = Fw
              }
              if (this.error) throw this.error;
              return this._root = ww, ww
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return EU = Dw, Dw.default = Dw, EU
        }(),
        Pw = JU(),
        Uw = kU(),
        Fw = yU();
      class Dw {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ww)
        }
        normalize(ww) {
          let Pw = [];
          for (let Uw of ww)
            if (!0 === Uw.postcss ? Uw = Uw() : Uw.postcss && (Uw = Uw.postcss), "object" === typeof Uw && Array.isArray(Uw.plugins)) Pw = Pw.concat(Uw.plugins);
            else if ("object" === typeof Uw && Uw.postcssPlugin) Pw.push(Uw);
          else if ("function" === typeof Uw) Pw.push(Uw);
          else {
            if ("object" !== typeof Uw || !Uw.parse && !Uw.stringify) throw new Error(Uw + " is not a PostCSS plugin")
          }
          return Pw
        }
        process(Uw) {
          let Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Fw.parser || Fw.stringifier || Fw.syntax ? new Pw(this, Uw, Fw) : new ww(this, Uw, Fw)
        }
        use(ww) {
          return this.plugins = this.plugins.concat(this.normalize([ww])), this
        }
      }
      return gU = Dw, Dw.default = Dw, Fw.registerProcessor(Dw), Uw.registerProcessor(Dw), gU
    }
    const rU = QP(function() {
      if (AU) return aU;
      AU = 1;
      let ww = aP(),
        Pw = mU(),
        Uw = JU(),
        Fw = iU(),
        Dw = VU(),
        uw = qU(),
        jw = function() {
          if (sU) return nU;
          sU = 1;
          let ww = mU(),
            Pw = BU(),
            Uw = SU(),
            Fw = CU(),
            Dw = zU(),
            uw = yU(),
            jw = OU();

          function pw(ow, Lw) {
            if (Array.isArray(ow)) return ow.map((ww => pw(ww)));
            let {
              inputs: Kw,
              ...tw
            } = ow;
            if (Kw) {
              Lw = [];
              for (let ww of Kw) {
                let Uw = {
                  ...ww,
                  __proto__: Dw.prototype
                };
                Uw.map && (Uw.map = {
                  ...Uw.map,
                  __proto__: Pw.prototype
                }), Lw.push(Uw)
              }
            }
            if (tw.nodes && (tw.nodes = ow.nodes.map((ww => pw(ww, Lw)))), tw.source) {
              let {
                inputId: ww,
                ...Pw
              } = tw.source;
              tw.source = Pw, null != ww && (tw.source.input = Lw[ww])
            }
            if ("root" === tw.type) return new uw(tw);
            if ("decl" === tw.type) return new ww(tw);
            if ("rule" === tw.type) return new jw(tw);
            if ("comment" === tw.type) return new Uw(tw);
            if ("atrule" === tw.type) return new Fw(tw);
            throw new Error("Unknown node type: " + ow.type)
          }
          return nU = pw, pw.default = pw, nU
        }(),
        pw = kU(),
        ow = GU(),
        Lw = SU(),
        Kw = CU(),
        tw = vU(),
        ew = zU(),
        Qw = TU(),
        hw = RU(),
        Ew = OU(),
        Zw = yU(),
        gw = MU();

      function Ww() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return 1 === Pw.length && Array.isArray(Pw[0]) && (Pw = Pw[0]), new Dw(Pw)
      }
      return Ww.plugin = function(ww, Pw) {
        let Uw, Fw = !1;

        function uw() {
          console && console.warn && !Fw && (Fw = !0, console.warn(ww + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ww + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Uw = Pw(...arguments);
          return Uw.postcssPlugin = ww, Uw.postcssVersion = (new Dw).version, Uw
        }
        return Object.defineProperty(uw, "postcss", {
          get: () => (Uw || (Uw = uw()), Uw)
        }), uw.process = function(ww, Pw, Uw) {
          return Ww([uw(Uw)]).process(ww, Pw)
        }, uw
      }, Ww.stringify = uw, Ww.parse = Qw, Ww.fromJSON = jw, Ww.list = hw, Ww.comment = ww => new Lw(ww), Ww.atRule = ww => new Kw(ww), Ww.decl = ww => new Pw(ww), Ww.rule = ww => new Ew(ww), Ww.root = ww => new Zw(ww), Ww.document = ww => new pw(ww), Ww.CssSyntaxError = ww, Ww.Declaration = Pw, Ww.vFw = Fw, Ww.Processor = Dw, Ww.Document = pw, Ww.Comment = Lw, Ww.Warning = ow, Ww.AtRule = Kw, Ww.Result = tw, Ww.Input = ew, Ww.Rule = Ew, Ww.Root = Zw, Ww.Node = gw, Uw.registerPostcss(Ww), aU = Ww, Ww.default = Ww, aU
    }());
    rU.stringify, rU.fromJSON, rU.plugin, rU.parse, rU.list, rU.document, rU.comment, rU.atRule, rU.rule, rU.decl, rU.root, rU.CssSyntaxError, rU.Declaration, rU.vFw, rU.Processor, rU.Document, rU.Comment, rU.Warning, rU.AtRule, rU.Result, rU.Input, rU.Rule, rU.Root, rU.Node;
    const IU = {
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

    function XU(ww, Pw) {
      const Uw = null == Pw ? void 0 : Pw.stylesWithHoverClass.get(ww);
      if (Uw) return Uw;
      let Fw = ww;
      try {
        Fw = rU([tP, eP]).process(ww).css
      } catch (Dw) {
        console.warn("Failed to adapt css for replay", Dw)
      }
      return null == Pw || Pw.stylesWithHoverClass.set(ww, Fw), Fw
    }

    function NU() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const bU = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      wF = new WeakSet;

    function PF(ww) {
      if (ww.UNSAFE_allowUnprotectedRebuild) return;
      const Pw = ww.doc.defaultView;
      if (Pw && (!wF.has(ww.doc) || ! function(ww) {
          if (!ww || "IFRAME" !== ww.tagName) return !1;
          if (!("sandbox" in ww)) return !1;
          const Pw = Array.from(ww.sandbox);
          return 1 === Pw.length && "allow-same-origin" === Pw[0]
        }(Pw.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function UF(ww, Pw, Uw, Fw) {
      const {
        doc: Dw,
        hackCss: uw,
        cache: jw
      } = Fw;
      ww.childNodes.length ? function(ww, Pw, Uw, Fw) {
        const Dw = [];
        for (const Kw of ww.childNodes) Kw.type === ow.Text && Dw.push(Kw);
        const uw = Pw.split("/* rr_split */");
        for (; uw.length > 1 && uw.length > Dw.length;) uw.splice(-2, 2, uw.slice(-2).join(""));
        let jw = "";
        Uw && (jw = XU(uw.join(""), Fw));
        let pw = 0,
          Lw = -1;
        for (let ow = 0; ow < Dw.length && ow !== uw.length; ow++) {
          const ww = Dw[ow];
          let Pw = uw[ow];
          const Fw = ow < uw.length - 1 ? uw[ow + 1] : null;
          if (Uw && Fw) {
            let ww = pw,
              Uw = Fw.length;
            Uw = Math.min(Uw, 30);
            let Dw = !1;
            for (; Uw > 2; Uw--) {
              const Pw = Fw.substring(0, Uw),
                uw = jw.substring(pw).indexOf(Pw);
              if (Dw = -1 !== uw, Dw) {
                ww += uw;
                break
              }
            }
            Dw || (ww += Pw.length), Pw = jw.substring(pw, ww), pw = ww
          } else Uw && (Pw = jw.substring(pw)); - 1 !== Lw && (Pw = Pw.substring(Lw)), Fw && (-1 !== Lw || Pw.endsWith("0p") && Fw.startsWith("x")) && (Lw = Fw.indexOf("}"), -1 !== Lw && (Lw += 1, Pw += Fw.substring(0, Lw))), ww.textContent = Pw
        }
      }(ww, Uw, uw, jw) : (uw && (Uw = XU(Uw, jw)), Pw.appendChild(Dw.createTextNode(Uw)))
    }

    function FF(ww, Pw) {
      var Uw;
      const {
        doc: Fw,
        hackCss: Dw,
        cache: uw
      } = Pw;
      switch (ww.type) {
        case ow.Document:
          return Fw.implementation.createDocument(null, "", null);
        case ow.DocumentType:
          return Fw.implementation.createDocumentType(ww.name || "html", ww.publicId, ww.systemId);
        case ow.Element: {
          const Dw = function(ww) {
            let Pw = IU[ww.tagName] ? IU[ww.tagName] : ww.tagName;
            return "link" === Pw && ww.attributes._cssText && (Pw = "style"), Pw
          }(ww);
          let uw;
          ww.isSVG ? uw = Fw.createElementNS("http://www.w3.org/2000/svg", Dw) : (ww.isCustom && (null == (Uw = Fw.defaultView) ? void 0 : Uw.customElements) && !Fw.defaultView.customElements.get(ww.tagName) && Fw.defaultView.customElements.define(ww.tagName, class extends Fw.defaultView.HTMLElement {}), uw = Fw.createElement(Dw));
          const pw = {};
          for (const Uw in ww.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ww.attributes, Uw)) continue;
            let ow = ww.attributes[Uw];
            if (("option" !== Dw || "selected" !== Uw || !1 !== ow) && null !== ow)
              if (!0 === ow && (ow = ""), Uw.startsWith("rr_")) pw[Uw] = ow;
              else {
                if ("string" !== typeof ow);
                else {
                  if ("style" === Dw && "_cssText" === Uw) {
                    UF(ww, uw, ow, Pw);
                    continue
                  }
                  if ("textarea" === Dw && "value" === Uw) {
                    uw.appendChild(Fw.createTextNode(ow)), ww.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ww.isSVG && "xlink:href" === Uw) uw.setAttributeNS("http://www.w3.org/1999/xlink", Uw, ow.toString());
                  else if ("onload" === Uw || "onclick" === Uw || "onmouse" === Uw.substring(0, 7)) uw.setAttribute("_" + Uw, ow.toString());
                  else {
                    if ("meta" === Dw && "Content-Security-Policy" === ww.attributes["http-equiv"] && "content" === Uw) {
                      uw.setAttribute("csp-content", ow.toString());
                      continue
                    }
                    "link" === Dw && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === Dw && "prefetch" === ww.attributes.rel && "string" === typeof ww.attributes.href && "js" === zw(ww.attributes.href) || ("img" === Dw && ww.attributes.srcset && ww.attributes.rr_dataURL ? uw.setAttribute("rrweb-original-srcset", ww.attributes.srcset) : uw.setAttribute(Uw, ow.toString()))
                  }
                } catch (jw) {}
              }
          }
          for (const Pw in pw) {
            const Uw = pw[Pw];
            if ("canvas" === Dw && "rr_dataURL" === Pw) {
              const ww = Fw.createElement("img");
              ww.onload = () => {
                const Pw = uw.getContext("2d");
                Pw && Pw.drawImage(ww, 0, 0, ww.width, ww.height)
              }, ww.src = Uw.toString(), uw.RRNodeType && (uw.rr_dataURL = Uw.toString())
            } else if ("img" === Dw && "rr_dataURL" === Pw) {
              const Pw = uw;
              Pw.currentSrc.startsWith("data:") || (Pw.setAttribute("rrweb-original-src", ww.attributes.src), Pw.src = Uw.toString())
            }
            if ("rr_width" === Pw) uw.style.setProperty("width", Uw.toString());
            else if ("rr_height" === Pw) uw.style.setProperty("height", Uw.toString());
            else if ("rr_mediaCurrentTime" === Pw && "number" === typeof Uw) uw.currentTime = Uw;
            else if ("rr_mediaState" === Pw) switch (Uw) {
              case "played":
                uw.play().catch((ww => console.warn("media playback error", ww)));
                break;
              case "paused":
                uw.pause()
            } else "rr_mediaPlaybackRate" === Pw && "number" === typeof Uw ? uw.playbackRate = Uw : "rr_mediaMuted" === Pw && "boolean" === typeof Uw ? uw.muted = Uw : "rr_mediaLoop" === Pw && "boolean" === typeof Uw ? uw.loop = Uw : "rr_mediaVolume" === Pw && "number" === typeof Uw ? uw.volume = Uw : "rr_open_mode" === Pw && uw.setAttribute("rr_open_mode", Uw)
          }
          if (ww.isShadowHost)
            if (uw.shadowRoot)
              for (; uw.shadowRoot.firstChild;) uw.shadowRoot.removeChild(uw.shadowRoot.firstChild);
            else uw.attachShadow({
              mode: "open"
            });
          return "input" !== Dw && "textarea" !== Dw || uw.setAttribute("autocomplete", "off"), uw
        }
        case ow.Text:
          return ww.isStyle && Dw ? Fw.createTextNode(XU(ww.textContent, uw)) : Fw.createTextNode(ww.textContent);
        case ow.CDATA:
          return Fw.createCDATASection(ww.textContent);
        case ow.Comment:
          return Fw.createComment(ww.textContent);
        default:
          return null
      }
    }

    function DF(ww, Pw) {
      const {
        doc: Uw,
        mirror: Fw,
        skipChild: Dw = !1,
        hackCss: uw = !0,
        afterAppend: jw,
        cache: pw
      } = Pw;
      if (Fw.has(ww.id)) {
        const Pw = Fw.Qy(ww.id),
          Uw = Fw.getMeta(Pw);
        if (Kw = ww, (Lw = Uw) && Kw && Lw.type === Kw.type && (Lw.type === ow.Document ? Lw.compatMode === Kw.compatMode : Lw.type === ow.DocumentType ? Lw.name === Kw.name && Lw.publicId === Kw.publicId && Lw.systemId === Kw.systemId : Lw.type === ow.Comment || Lw.type === ow.Text || Lw.type === ow.CDATA ? Lw.textContent === Kw.textContent : Lw.type === ow.Element && Lw.tagName === Kw.tagName && JSON.stringify(Lw.attributes) === JSON.stringify(Kw.attributes) && Lw.isSVG === Kw.isSVG && Lw.needBlock === Kw.needBlock)) return Fw.Qy(ww.id)
      }
      var Lw, Kw;
      let tw = FF(ww, {
        doc: Uw,
        hackCss: uw,
        cache: pw
      });
      if (!tw) return null;
      if (ww.rootId && Fw.Qy(ww.rootId) !== Uw && Fw.replace(ww.rootId, Uw), ww.type === ow.Document && (Uw.close(), Uw.open(), "BackCompat" === ww.compatMode && ww.childNodes && ww.childNodes[0].type !== ow.DocumentType && (ww.childNodes[0].type === ow.Element && "xmlns" in ww.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ww.childNodes[0].attributes.xmlns ? Uw.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Uw.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), tw = Uw), Fw.add(tw, ww), (ww.type === ow.Document || ww.type === ow.Element) && !Dw)
        for (const ew of ww.childNodes) {
          const Pw = DF(ew, {
            doc: Uw,
            mirror: Fw,
            skipChild: !1,
            hackCss: uw,
            afterAppend: jw,
            cache: pw
          });
          if (Pw) {
            if (ew.isShadow && sw(tw) && tw.shadowRoot) tw.shadowRoot.appendChild(Pw);
            else if (ww.type === ow.Document && ew.type == ow.Element) {
              const ww = Pw;
              let Uw = null;
              ww.childNodes.forEach((ww => {
                "BODY" === ww.nodeName && (Uw = ww)
              })), Uw ? (ww.removeChild(Uw), tw.appendChild(Pw), ww.appendChild(Uw)) : tw.appendChild(Pw)
            } else tw.appendChild(Pw);
            jw && jw(Pw, ew.id)
          } else console.warn("Failed to rebuild", ew)
        }
      return tw
    }

    function uF(ww, Pw) {
      PF(Pw);
      const {
        doc: Uw,
        onVisit: Fw,
        hackCss: Dw = !0,
        afterAppend: uw,
        cache: jw,
        mirror: pw = new Hw
      } = Pw, Lw = DF(ww, {
        doc: Uw,
        mirror: pw,
        skipChild: !1,
        hackCss: Dw,
        afterAppend: uw,
        cache: jw
      });
      return function(ww, Pw) {
        for (const Fw of ww.getIds()) ww.has(Fw) && (Uw = ww.Qy(Fw), Pw(Uw));
        var Uw
      }(pw, (ww => {
        Fw && Fw(ww),
          function(ww, Pw) {
            const Uw = Pw.getMeta(ww);
            if ((null == Uw ? void 0 : Uw.type) !== ow.Element) return;
            const Fw = ww;
            for (const Dw in Uw.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Uw.attributes, Dw) || !Dw.startsWith("rr_")) continue;
              const ww = Uw.attributes[Dw];
              "rr_scrollLeft" === Dw && (Fw.scrollLeft = ww), "rr_scrollTop" === Dw && (Fw.scrollTop = ww)
            }
          }(ww, pw)
      })), Lw
    }
    var jF = Object.defineProperty,
      pF = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? jF(ww, Pw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Uw
      }) : ww[Pw] = Uw)(ww, "symbol" !== typeof Pw ? Pw + "" : Pw, Uw),
      oF = Object.defineProperty,
      LF = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? oF(ww, Pw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Uw
      }) : ww[Pw] = Uw)(ww, "symbol" !== typeof Pw ? Pw + "" : Pw, Uw);
    Date.now().toString();
    let KF = class {
      constructor() {
        LF(this, "idNodeMap", new Map), LF(this, "nodeMetaMap", new WeakMap)
      }
      getId(ww) {
        var Pw;
        if (!ww) return -1;
        return (null == (Pw = this.getMeta(ww)) ? void 0 : Pw.id) ?? -1
      }
      Qy(ww) {
        return this.idNodeMap.get(ww) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ww) {
        return this.nodeMetaMap.get(ww) || null
      }
      removeNodeFromMap(ww) {
        const Pw = this.getId(ww);
        this.idNodeMap.delete(Pw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
      }
      has(ww) {
        return this.idNodeMap.has(ww)
      }
      hasNode(ww) {
        return this.nodeMetaMap.has(ww)
      }
      add(ww, Pw) {
        const Uw = Pw.id;
        this.idNodeMap.set(Uw, ww), this.nodeMetaMap.set(ww, Pw)
      }
      replace(ww, Pw) {
        const Uw = this.Qy(ww);
        if (Uw) {
          const ww = this.nodeMetaMap.get(Uw);
          ww && this.nodeMetaMap.set(Pw, ww)
        }
        this.idNodeMap.set(ww, Pw)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function tF(ww) {
      return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
    }

    function eF(ww) {
      if (ww.__esModule) return ww;
      var Pw = ww.default;
      if ("function" == typeof Pw) {
        var Uw = function ww() {
          return this instanceof ww ? Reflect.construct(Pw, arguments, this.constructor) : Pw.apply(this, arguments)
        };
        Uw.prototype = Pw.prototype
      } else Uw = {};
      return Object.defineProperty(Uw, "__esModule", {
        value: !0
      }), Object.keys(ww).forEach((function(Pw) {
        var Fw = Object.getOwnPropertyDescriptor(ww, Pw);
        Object.defineProperty(Uw, Pw, Fw.get ? Fw : {
          enumerable: !0,
          get: function() {
            return ww[Pw]
          }
        })
      })), Uw
    }
    var QF, hF = {
      exports: {}
    };

    function EF() {
      if (QF) return hF.exports;
      QF = 1;
      var ww = String,
        Pw = function() {
          return {
            isColorSupported: !1,
            reset: ww,
            bold: ww,
            dim: ww,
            italic: ww,
            underline: ww,
            inverse: ww,
            hidden: ww,
            strikethrough: ww,
            black: ww,
            red: ww,
            green: ww,
            yellow: ww,
            blue: ww,
            magenta: ww,
            cyan: ww,
            white: ww,
            gray: ww,
            bgBlack: ww,
            bgRed: ww,
            bgGreen: ww,
            bgYellow: ww,
            bgBlue: ww,
            bgMagenta: ww,
            bgCyan: ww,
            bgWhite: ww
          }
        };
      return hF.exports = Pw(), hF.exports.createColors = Pw, hF.exports
    }
    const ZF = eF(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var gF, WF;

    function nF() {
      if (WF) return gF;
      WF = 1;
      let ww = EF(),
        Pw = ZF;
      class Uw extends Error {
        constructor(ww, Pw, Fw, Dw, uw, jw) {
          super(ww), this.name = "CssSyntaxError", this.reason = ww, uw && (this.file = uw), Dw && (this.source = Dw), jw && (this.plugin = jw), "undefined" !== typeof Pw && "undefined" !== typeof Fw && ("number" === typeof Pw ? (this.line = Pw, this.column = Fw) : (this.line = Pw.line, this.column = Pw.column, this.endLine = Fw.line, this.endColumn = Fw.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Uw)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Uw) {
          if (!this.source) return "";
          let Fw = this.source;
          null == Uw && (Uw = ww.isColorSupported), Pw && Uw && (Fw = Pw(Fw));
          let Dw, uw, jw = Fw.split(/\r?\n/),
            pw = Math.max(this.line - 3, 0),
            ow = Math.min(this.line + 2, jw.length),
            Lw = String(ow).length;
          if (Uw) {
            let {
              bold: Pw,
              gray: Uw,
              red: Fw
            } = ww.createColors(!0);
            Dw = ww => Pw(Fw(ww)), uw = ww => Uw(ww)
          } else Dw = uw = ww => ww;
          return jw.slice(pw, ow).map(((ww, Pw) => {
            let Uw = pw + 1 + Pw,
              Fw = " " + (" " + Uw).slice(-Lw) + " | ";
            if (Uw === this.line) {
              let Pw = uw(Fw.replace(/\d/g, " ")) + ww.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Dw(">") + uw(Fw) + ww + "\n " + Pw + Dw("^")
            }
            return " " + uw(Fw) + ww
          })).join("\n")
        }
        toString() {
          let ww = this.showSourceCode();
          return ww && (ww = "\n\n" + ww + "\n"), this.name + ": " + this.message + ww
        }
      }
      return gF = Uw, Uw.default = Uw, gF
    }
    var sF, aF, AF, lF, dF, HF, qF, MF, mF, fF, BF, zF, YF, SF, iF, kF, xF, GF, vF, CF, yF, RF, OF, cF, TF, JF, VF, rF, IF, XF, NF, bF, wD, PD, UD, FD, DD, uD, jD, pD, oD, LD, KD, tD, eD, QD, hD, ED, ZD, gD, WD, nD, sD, aD = {};

    function AD() {
      return sF || (sF = 1, aD.isClean = Symbol("isClean"), aD.my = Symbol("my")), aD
    }

    function lD() {
      if (AF) return aF;
      AF = 1;
      const ww = {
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
      class Pw {
        constructor(ww) {
          this.builder = ww
        }
        atrule(ww, Pw) {
          let Uw = "@" + ww.name,
            Fw = ww.params ? this.rawValue(ww, "params") : "";
          if ("undefined" !== typeof ww.raws.afterName ? Uw += ww.raws.afterName : Fw && (Uw += " "), ww.nodes) this.block(ww, Uw + Fw);
          else {
            let Dw = (ww.raws.between || "") + (Pw ? ";" : "");
            this.builder(Uw + Fw + Dw, ww)
          }
        }
        beforeAfter(ww, Pw) {
          let Uw;
          Uw = "decl" === ww.type ? this.raw(ww, null, "beforeDecl") : "comment" === ww.type ? this.raw(ww, null, "beforeComment") : "before" === Pw ? this.raw(ww, null, "beforeRule") : this.raw(ww, null, "beforeClose");
          let Fw = ww.parent,
            Dw = 0;
          for (; Fw && "root" !== Fw.type;) Dw += 1, Fw = Fw.parent;
          if (Uw.includes("\n")) {
            let Pw = this.raw(ww, null, "indent");
            if (Pw.length)
              for (let ww = 0; ww < Dw; ww++) Uw += Pw
          }
          return Uw
        }
        block(ww, Pw) {
          let Uw, Fw = this.raw(ww, "between", "beforeOpen");
          this.builder(Pw + Fw + "{", ww, "start"), ww.nodes && ww.nodes.length ? (this.body(ww), Uw = this.raw(ww, "after")) : Uw = this.raw(ww, "after", "emptyBody"), Uw && this.builder(Uw), this.builder("}", ww, "end")
        }
        body(ww) {
          let Pw = ww.nodes.length - 1;
          for (; Pw > 0 && "comment" === ww.nodes[Pw].type;) Pw -= 1;
          let Uw = this.raw(ww, "semicolon");
          for (let Fw = 0; Fw < ww.nodes.length; Fw++) {
            let Dw = ww.nodes[Fw],
              uw = this.raw(Dw, "before");
            uw && this.builder(uw), this.stringify(Dw, Pw !== Fw || Uw)
          }
        }
        comment(ww) {
          let Pw = this.raw(ww, "left", "commentLeft"),
            Uw = this.raw(ww, "right", "commentRight");
          this.builder("/*" + Pw + ww.text + Uw + "*/", ww)
        }
        decl(ww, Pw) {
          let Uw = this.raw(ww, "between", "colon"),
            Fw = ww.prop + Uw + this.rawValue(ww, "value");
          ww.important && (Fw += ww.raws.important || " !important"), Pw && (Fw += ";"), this.builder(Fw, ww)
        }
        document(ww) {
          this.body(ww)
        }
        raw(Pw, Uw, Fw) {
          let Dw;
          if (Fw || (Fw = Uw), Uw && (Dw = Pw.raws[Uw], "undefined" !== typeof Dw)) return Dw;
          let uw = Pw.parent;
          if ("before" === Fw) {
            if (!uw || "root" === uw.type && uw.first === Pw) return "";
            if (uw && "document" === uw.type) return ""
          }
          if (!uw) return ww[Fw];
          let jw = Pw.root();
          if (jw.rawCache || (jw.rawCache = {}), "undefined" !== typeof jw.rawCache[Fw]) return jw.rawCache[Fw];
          if ("before" === Fw || "after" === Fw) return this.beforeAfter(Pw, Fw);
          {
            let ww = "raw" + ((pw = Fw)[0].toUpperCase() + pw.slice(1));
            this[ww] ? Dw = this[ww](jw, Pw) : jw.walk((ww => {
              if (Dw = ww.raws[Uw], "undefined" !== typeof Dw) return !1
            }))
          }
          var pw;
          return "undefined" === typeof Dw && (Dw = ww[Fw]), jw.rawCache[Fw] = Dw, Dw
        }
        rawBeforeClose(ww) {
          let Pw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length > 0 && "undefined" !== typeof ww.raws.after) return Pw = ww.raws.after, Pw.includes("\n") && (Pw = Pw.replace(/[^\n]+$/, "")), !1
          })), Pw && (Pw = Pw.replace(/\S/g, "")), Pw
        }
        rawBeforeComment(ww, Pw) {
          let Uw;
          return ww.walkComments((ww => {
            if ("undefined" !== typeof ww.raws.before) return Uw = ww.raws.before, Uw.includes("\n") && (Uw = Uw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Uw ? Uw = this.raw(Pw, null, "beforeDecl") : Uw && (Uw = Uw.replace(/\S/g, "")), Uw
        }
        rawBeforeDecl(ww, Pw) {
          let Uw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.before) return Uw = ww.raws.before, Uw.includes("\n") && (Uw = Uw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Uw ? Uw = this.raw(Pw, null, "beforeRule") : Uw && (Uw = Uw.replace(/\S/g, "")), Uw
        }
        rawBeforeOpen(ww) {
          let Pw;
          return ww.walk((ww => {
            if ("decl" !== ww.type && (Pw = ww.raws.between, "undefined" !== typeof Pw)) return !1
          })), Pw
        }
        rawBeforeRule(ww) {
          let Pw;
          return ww.walk((Uw => {
            if (Uw.nodes && (Uw.parent !== ww || ww.first !== Uw) && "undefined" !== typeof Uw.raws.before) return Pw = Uw.raws.before, Pw.includes("\n") && (Pw = Pw.replace(/[^\n]+$/, "")), !1
          })), Pw && (Pw = Pw.replace(/\S/g, "")), Pw
        }
        rawColon(ww) {
          let Pw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.between) return Pw = ww.raws.between.replace(/[^\s:]/g, ""), !1
          })), Pw
        }
        rawEmptyBody(ww) {
          let Pw;
          return ww.walk((ww => {
            if (ww.nodes && 0 === ww.nodes.length && (Pw = ww.raws.after, "undefined" !== typeof Pw)) return !1
          })), Pw
        }
        rawIndent(ww) {
          if (ww.raws.indent) return ww.raws.indent;
          let Pw;
          return ww.walk((Uw => {
            let Fw = Uw.parent;
            if (Fw && Fw !== ww && Fw.parent && Fw.parent === ww && "undefined" !== typeof Uw.raws.before) {
              let ww = Uw.raws.before.split("\n");
              return Pw = ww[ww.length - 1], Pw = Pw.replace(/\S/g, ""), !1
            }
          })), Pw
        }
        rawSemicolon(ww) {
          let Pw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length && "decl" === ww.last.type && (Pw = ww.raws.semicolon, "undefined" !== typeof Pw)) return !1
          })), Pw
        }
        rawValue(ww, Pw) {
          let Uw = ww[Pw],
            Fw = ww.raws[Pw];
          return Fw && Fw.value === Uw ? Fw.raw : Uw
        }
        root(ww) {
          this.body(ww), ww.raws.after && this.builder(ww.raws.after)
        }
        rule(ww) {
          this.block(ww, this.rawValue(ww, "selector")), ww.raws.ownSemicolon && this.builder(ww.raws.ownSemicolon, ww, "end")
        }
        stringify(ww, Pw) {
          if (!this[ww.type]) throw new Error("Unknown AST node type " + ww.type + ". Maybe you need to change PostCSS stringifier.");
          this[ww.type](ww, Pw)
        }
      }
      return aF = Pw, Pw.default = Pw, aF
    }

    function dD() {
      if (dF) return lF;
      dF = 1;
      let ww = lD();

      function Pw(Pw, Uw) {
        new ww(Uw).stringify(Pw)
      }
      return lF = Pw, Pw.default = Pw, lF
    }

    function HD() {
      if (qF) return HF;
      qF = 1;
      let {
        isClean: ww,
        my: Pw
      } = AD(), Uw = nF(), Fw = lD(), Dw = dD();

      function uw(ww, Pw) {
        let Uw = new ww.constructor;
        for (let Fw in ww) {
          if (!Object.prototype.hasOwnProperty.call(ww, Fw)) continue;
          if ("proxyCache" === Fw) continue;
          let Dw = ww[Fw],
            jw = typeof Dw;
          "parent" === Fw && "object" === jw ? Pw && (Uw[Fw] = Pw) : "source" === Fw ? Uw[Fw] = Dw : Array.isArray(Dw) ? Uw[Fw] = Dw.map((ww => uw(ww, Uw))) : ("object" === jw && null !== Dw && (Dw = uw(Dw)), Uw[Fw] = Dw)
        }
        return Uw
      }
      class jw {
        constructor() {
          let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ww] = !1, this[Pw] = !0;
          for (let ww in Uw)
            if ("nodes" === ww) {
              this.nodes = [];
              for (let Pw of Uw[ww]) "function" === typeof Pw.clone ? this.append(Pw.clone()) : this.append(Pw)
            } else this[ww] = Uw[ww]
        }
        addToError(ww) {
          if (ww.postcssNode = this, ww.stack && this.source && /\n\s{4}at /.test(ww.stack)) {
            let Pw = this.source;
            ww.stack = ww.stack.replace(/\n\s{4}at /, `$&${Pw.input.from}:${Pw.start.line}:${Pw.start.column}$&`)
          }
          return ww
        }
        after(ww) {
          return this.parent.insertAfter(this, ww), this
        }
        assign() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Pw in ww) this[Pw] = ww[Pw];
          return this
        }
        before(ww) {
          return this.parent.insertBefore(this, ww), this
        }
        cleanRaws(ww) {
          delete this.raws.before, delete this.raws.after, ww || delete this.raws.between
        }
        clone() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pw = uw(this);
          for (let Uw in ww) Pw[Uw] = ww[Uw];
          return Pw
        }
        cloneAfter() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pw = this.clone(ww);
          return this.parent.insertAfter(this, Pw), Pw
        }
        cloneBefore() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pw = this.clone(ww);
          return this.parent.insertBefore(this, Pw), Pw
        }
        error(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Uw,
              start: Fw
            } = this.rangeBy(Pw);
            return this.source.input.error(ww, {
              column: Fw.column,
              line: Fw.line
            }, {
              column: Uw.column,
              line: Uw.line
            }, Pw)
          }
          return new Uw(ww)
        }
        getProxyProcessor() {
          return {
            get: (ww, Pw) => "proxyOf" === Pw ? ww : "root" === Pw ? () => ww.root().toProxy() : ww[Pw],
            set: (ww, Pw, Uw) => (ww[Pw] === Uw || (ww[Pw] = Uw, "prop" !== Pw && "value" !== Pw && "name" !== Pw && "params" !== Pw && "important" !== Pw && "text" !== Pw || ww.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ww]) {
            this[ww] = !1;
            let Pw = this;
            for (; Pw = Pw.parent;) Pw[ww] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww + 1]
        }
        positionBy(ww, Pw) {
          let Uw = this.source.start;
          if (ww.index) Uw = this.positionInside(ww.index, Pw);
          else if (ww.word) {
            let Fw = (Pw = this.toString()).indexOf(ww.word); - 1 !== Fw && (Uw = this.positionInside(Fw, Pw))
          }
          return Uw
        }
        positionInside(ww, Pw) {
          let Uw = Pw || this.toString(),
            Fw = this.source.start.column,
            Dw = this.source.start.line;
          for (let uw = 0; uw < ww; uw++) "\n" === Uw[uw] ? (Fw = 1, Dw += 1) : Fw += 1;
          return {
            column: Fw,
            line: Dw
          }
        }
        prev() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww - 1]
        }
        rangeBy(ww) {
          let Pw = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Uw = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Pw.column + 1,
              line: Pw.line
            };
          if (ww.word) {
            let Fw = this.toString(),
              Dw = Fw.indexOf(ww.word); - 1 !== Dw && (Pw = this.positionInside(Dw, Fw), Uw = this.positionInside(Dw + ww.word.length, Fw))
          } else ww.start ? Pw = {
            column: ww.start.column,
            line: ww.start.line
          } : ww.index && (Pw = this.positionInside(ww.index)), ww.end ? Uw = {
            column: ww.end.column,
            line: ww.end.line
          } : "number" === typeof ww.endIndex ? Uw = this.positionInside(ww.endIndex) : ww.index && (Uw = this.positionInside(ww.index + 1));
          return (Uw.line < Pw.line || Uw.line === Pw.line && Uw.column <= Pw.column) && (Uw = {
            column: Pw.column + 1,
            line: Pw.line
          }), {
            end: Uw,
            start: Pw
          }
        }
        raw(ww, Pw) {
          return (new Fw).raw(this, ww, Pw)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Fw = this,
              Dw = !1;
            for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
            for (let ww of Pw) ww === this ? Dw = !0 : Dw ? (this.parent.insertAfter(Fw, ww), Fw = ww) : this.parent.insertBefore(Fw, ww);
            Dw || this.remove()
          }
          return this
        }
        root() {
          let ww = this;
          for (; ww.parent && "document" !== ww.parent.type;) ww = ww.parent;
          return ww
        }
        toJSON(ww, Pw) {
          let Uw = {},
            Fw = null == Pw;
          Pw = Pw || new Map;
          let Dw = 0;
          for (let uw in this) {
            if (!Object.prototype.hasOwnProperty.call(this, uw)) continue;
            if ("parent" === uw || "proxyCache" === uw) continue;
            let ww = this[uw];
            if (Array.isArray(ww)) Uw[uw] = ww.map((ww => "object" === typeof ww && ww.toJSON ? ww.toJSON(null, Pw) : ww));
            else if ("object" === typeof ww && ww.toJSON) Uw[uw] = ww.toJSON(null, Pw);
            else if ("source" === uw) {
              let Fw = Pw.get(ww.input);
              null == Fw && (Fw = Dw, Pw.set(ww.input, Dw), Dw++), Uw[uw] = {
                end: ww.end,
                inputId: Fw,
                start: ww.start
              }
            } else Uw[uw] = ww
          }
          return Fw && (Uw.inputs = [...Pw.keys()].map((ww => ww.toJSON()))), Uw
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
          ww.stringify && (ww = ww.stringify);
          let Pw = "";
          return ww(this, (ww => {
            Pw += ww
          })), Pw
        }
        warn(ww, Pw, Uw) {
          let Fw = {
            node: this
          };
          for (let Dw in Uw) Fw[Dw] = Uw[Dw];
          return ww.warn(Pw, Fw)
        }
        get proxyOf() {
          return this
        }
      }
      return HF = jw, jw.default = jw, HF
    }

    function qD() {
      if (mF) return MF;
      mF = 1;
      let ww = HD();
      class Pw extends ww {
        constructor(ww) {
          ww && "undefined" !== typeof ww.value && "string" !== typeof ww.value && (ww = {
            ...ww,
            value: String(ww.value)
          }), super(ww), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return MF = Pw, Pw.default = Pw, MF
    }

    function MD() {
      if (BF) return fF;
      BF = 1;
      return fF = {
        nanoid: function() {
          let ww = "",
            Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Pw--;) ww += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ww
        },
        customAlphabet: function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Uw = "",
              Fw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pw;
            for (; Fw--;) Uw += ww[Math.random() * ww.length | 0];
            return Uw
          }
        }
      }, fF
    }

    function mD() {
      if (YF) return zF;
      YF = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: Pw
      } = ZF, {
        existsSync: Uw,
        readFileSync: Fw
      } = ZF, {
        dirname: Dw,
        join: uw
      } = ZF;
      class jw {
        constructor(ww, Pw) {
          if (!1 === Pw.map) return;
          this.loadAnnotation(ww), this.inline = this.startWith(this.annotation, "data:");
          let Uw = Pw.map ? Pw.map.prev : void 0,
            Fw = this.loadMap(Pw.from, Uw);
          !this.mapFile && Pw.from && (this.mapFile = Pw.from), this.mapFile && (this.root = Dw(this.mapFile)), Fw && (this.text = Fw)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ww(this.text)), this.consumerCache
        }
        decodeInline(ww) {
          if (/^data:application\/json;charset=utf-?8,/.test(ww) || /^data:application\/json,/.test(ww)) return decodeURIComponent(ww.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ww) || /^data:application\/json;base64,/.test(ww)) return Pw = ww.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Pw, "base64").toString() : window.atob(Pw);
          var Pw;
          let Uw = ww.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Uw)
        }
        getAnnotationURL(ww) {
          return ww.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ww) {
          return "object" === typeof ww && ("string" === typeof ww.mappings || "string" === typeof ww._mappings || Array.isArray(ww.sections))
        }
        loadAnnotation(ww) {
          let Pw = ww.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Pw) return;
          let Uw = ww.lastIndexOf(Pw.pop()),
            Fw = ww.indexOf("*/", Uw);
          Uw > -1 && Fw > -1 && (this.annotation = this.getAnnotationURL(ww.substring(Uw, Fw)))
        }
        loadFile(ww) {
          if (this.root = Dw(ww), Uw(ww)) return this.mapFile = ww, Fw(ww, "utf-8").toString().trim()
        }
        loadMap(Uw, Fw) {
          if (!1 === Fw) return !1;
          if (Fw) {
            if ("string" === typeof Fw) return Fw;
            if ("function" !== typeof Fw) {
              if (Fw instanceof ww) return Pw.fromSourceMap(Fw).toString();
              if (Fw instanceof Pw) return Fw.toString();
              if (this.isMap(Fw)) return JSON.stringify(Fw);
              throw new Error("Unsupported previous source map format: " + Fw.toString())
            } {
              let ww = Fw(Uw);
              if (ww) {
                let Pw = this.loadFile(ww);
                if (!Pw) throw new Error("Unable to load previous source map: " + ww.toString());
                return Pw
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ww = this.annotation;
              return Uw && (ww = uw(Dw(Uw), ww)), this.loadFile(ww)
            }
          }
        }
        startWith(ww, Pw) {
          return !!ww && ww.substr(0, Pw.length) === Pw
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return zF = jw, jw.default = jw, zF
    }

    function fD() {
      if (iF) return SF;
      iF = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: Pw
      } = ZF, {
        fileURLToPath: Uw,
        pathToFileURL: Fw
      } = ZF, {
        isAbsolute: Dw,
        resolve: uw
      } = ZF, {
        nanoid: jw
      } = MD(), pw = ZF, ow = nF(), Lw = mD(), Kw = Symbol("fromOffsetCache"), tw = Boolean(ww && Pw), ew = Boolean(uw && Dw);
      class Qw {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ww || "undefined" === typeof ww || "object" === typeof ww && !ww.toString) throw new Error(`PostCSS received ${ww} instead of CSS string`);
          if (this.css = ww.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Pw.from && (!ew || /^\w+:\/\//.test(Pw.from) || Dw(Pw.from) ? this.file = Pw.from : this.file = uw(Pw.from)), ew && tw) {
            let ww = new Lw(this.css, Pw);
            if (ww.text) {
              this.map = ww;
              let Pw = ww.consumer().file;
              !this.file && Pw && (this.file = this.mapResolve(Pw))
            }
          }
          this.file || (this.id = "<input css " + jw(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ww, Pw, Uw) {
          let Dw, uw, jw, pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Pw && "object" === typeof Pw) {
            let ww = Pw,
              Fw = Uw;
            if ("number" === typeof ww.offset) {
              let Fw = this.fromOffset(ww.offset);
              Pw = Fw.line, Uw = Fw.col
            } else Pw = ww.line, Uw = ww.column;
            if ("number" === typeof Fw.offset) {
              let ww = this.fromOffset(Fw.offset);
              uw = ww.line, jw = ww.col
            } else uw = Fw.line, jw = Fw.column
          } else if (!Uw) {
            let ww = this.fromOffset(Pw);
            Pw = ww.line, Uw = ww.col
          }
          let Lw = this.origin(Pw, Uw, uw, jw);
          return Dw = Lw ? new ow(ww, void 0 === Lw.endLine ? Lw.line : {
            column: Lw.column,
            line: Lw.line
          }, void 0 === Lw.endLine ? Lw.column : {
            column: Lw.endColumn,
            line: Lw.endLine
          }, Lw.source, Lw.file, pw.plugin) : new ow(ww, void 0 === uw ? Pw : {
            column: Uw,
            line: Pw
          }, void 0 === uw ? Uw : {
            column: jw,
            line: uw
          }, this.css, this.file, pw.plugin), Dw.input = {
            column: Uw,
            endColumn: jw,
            endLine: uw,
            line: Pw,
            source: this.css
          }, this.file && (Fw && (Dw.input.url = Fw(this.file).toString()), Dw.input.file = this.file), Dw
        }
        fromOffset(ww) {
          let Pw, Uw;
          if (this[Kw]) Uw = this[Kw];
          else {
            let ww = this.css.split("\n");
            Uw = new Array(ww.length);
            let Pw = 0;
            for (let Fw = 0, Dw = ww.length; Fw < Dw; Fw++) Uw[Fw] = Pw, Pw += ww[Fw].length + 1;
            this[Kw] = Uw
          }
          Pw = Uw[Uw.length - 1];
          let Fw = 0;
          if (ww >= Pw) Fw = Uw.length - 1;
          else {
            let Pw, Dw = Uw.length - 2;
            for (; Fw < Dw;)
              if (Pw = Fw + (Dw - Fw >> 1), ww < Uw[Pw]) Dw = Pw - 1;
              else {
                if (!(ww >= Uw[Pw + 1])) {
                  Fw = Pw;
                  break
                }
                Fw = Pw + 1
              }
          }
          return {
            col: ww - Uw[Fw] + 1,
            line: Fw + 1
          }
        }
        mapResolve(ww) {
          return /^\w+:\/\//.test(ww) ? ww : uw(this.map.consumer().sourceRoot || this.map.root || ".", ww)
        }
        origin(ww, Pw, uw, jw) {
          if (!this.map) return !1;
          let pw, ow, Lw = this.map.consumer(),
            Kw = Lw.originalPositionFor({
              column: Pw,
              line: ww
            });
          if (!Kw.source) return !1;
          "number" === typeof uw && (pw = Lw.originalPositionFor({
            column: jw,
            line: uw
          })), ow = Dw(Kw.source) ? Fw(Kw.source) : new URL(Kw.source, this.map.consumer().sourceRoot || Fw(this.map.mapFile));
          let tw = {
            column: Kw.column,
            endColumn: pw && pw.column,
            endLine: pw && pw.line,
            line: Kw.line,
            url: ow.toString()
          };
          if ("file:" === ow.protocol) {
            if (!Uw) throw new Error("file: protocol is not available in this PostCSS build");
            tw.file = Uw(ow)
          }
          let ew = Lw.sourceContentFor(Kw.source);
          return ew && (tw.source = ew), tw
        }
        toJSON() {
          let ww = {};
          for (let Pw of ["hasBOM", "css", "file", "id"]) null != this[Pw] && (ww[Pw] = this[Pw]);
          return this.map && (ww.map = {
            ...this.map
          }, ww.map.consumerCache && (ww.map.consumerCache = void 0)), ww
        }
        get from() {
          return this.file || this.id
        }
      }
      return SF = Qw, Qw.default = Qw, pw && pw.registerInput && pw.registerInput(Qw), SF
    }

    function BD() {
      if (xF) return kF;
      xF = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: Pw
      } = ZF, {
        dirname: Uw,
        relative: Fw,
        resolve: Dw,
        sep: uw
      } = ZF, {
        pathToFileURL: jw
      } = ZF, pw = fD(), ow = Boolean(ww && Pw), Lw = Boolean(Uw && Dw && Fw && uw);
      return kF = class {
        constructor(ww, Pw, Uw, Fw) {
          this.stringify = ww, this.mapOpts = Uw.map || {}, this.root = Pw, this.opts = Uw, this.css = Fw, this.originalCSS = Fw, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ww;
          ww = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Pw = "\n";
          this.css.includes("\r\n") && (Pw = "\r\n"), this.css += Pw + "/*# sourceMappingURL=" + ww + " */"
        }
        applyPrevMaps() {
          for (let Pw of this.previous()) {
            let Fw, Dw = this.toUrl(this.path(Pw.file)),
              uw = Pw.root || Uw(Pw.file);
            !1 === this.mapOpts.sourcesContent ? (Fw = new ww(Pw.text), Fw.sourcesContent && (Fw.sourcesContent = null)) : Fw = Pw.consumer(), this.map.applySourceMap(Fw, Dw, this.toUrl(this.path(uw)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ww;
              for (let Pw = this.root.nodes.length - 1; Pw >= 0; Pw--) ww = this.root.nodes[Pw], "comment" === ww.type && 0 === ww.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Pw)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Lw && ow && this.isMap()) return this.generateMap();
          {
            let ww = "";
            return this.stringify(this.root, (Pw => {
              ww += Pw
            })), [ww]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ww = this.previous()[0].consumer();
            ww.file = this.outputFile(), this.map = Pw.fromSourceMap(ww, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Pw({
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
          this.css = "", this.map = new Pw({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ww, Uw, Fw = 1,
            Dw = 1,
            uw = "<no source>",
            jw = {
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
          this.stringify(this.root, ((Pw, pw, ow) => {
            if (this.css += Pw, pw && "end" !== ow && (jw.generated.line = Fw, jw.generated.column = Dw - 1, pw.source && pw.source.start ? (jw.source = this.sourcePath(pw), jw.original.line = pw.source.start.line, jw.original.column = pw.source.start.column - 1, this.map.addMapping(jw)) : (jw.source = uw, jw.original.line = 1, jw.original.column = 0, this.map.addMapping(jw))), ww = Pw.match(/\n/g), ww ? (Fw += ww.length, Uw = Pw.lastIndexOf("\n"), Dw = Pw.length - Uw) : Dw += Pw.length, pw && "start" !== ow) {
              let ww = pw.parent || {
                raws: {}
              };
              ("decl" === pw.type || "atrule" === pw.type && !pw.nodes) && pw === ww.last && !ww.raws.semicolon || (pw.source && pw.source.end ? (jw.source = this.sourcePath(pw), jw.original.line = pw.source.end.line, jw.original.column = pw.source.end.column - 1, jw.generated.line = Fw, jw.generated.column = Dw - 2, this.map.addMapping(jw)) : (jw.source = uw, jw.original.line = 1, jw.original.column = 0, jw.generated.line = Fw, jw.generated.column = Dw - 1, this.map.addMapping(jw)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ww => ww.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ww = this.mapOpts.annotation;
          return ("undefined" === typeof ww || !0 === ww) && (!this.previous().length || this.previous().some((ww => ww.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ww => ww.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ww) {
          if (this.mapOpts.absolute) return ww;
          if (60 === ww.charCodeAt(0)) return ww;
          if (/^\w+:\/\//.test(ww)) return ww;
          let Pw = this.memoizedPaths.get(ww);
          if (Pw) return Pw;
          let uw = this.opts.to ? Uw(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (uw = Uw(Dw(uw, this.mapOpts.annotation)));
          let jw = Fw(uw, ww);
          return this.memoizedPaths.set(ww, jw), jw
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ww => {
              if (ww.source && ww.source.input.map) {
                let Pw = ww.source.input.map;
                this.previousMaps.includes(Pw) || this.previousMaps.push(Pw)
              }
            }));
            else {
              let ww = new pw(this.originalCSS, this.opts);
              ww.map && this.previousMaps.push(ww.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ww = {};
          if (this.root) this.root.walk((Pw => {
            if (Pw.source) {
              let Uw = Pw.source.input.from;
              if (Uw && !ww[Uw]) {
                ww[Uw] = !0;
                let Fw = this.usesFileUrls ? this.toFileUrl(Uw) : this.toUrl(this.path(Uw));
                this.map.setSourceContent(Fw, Pw.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ww = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ww, this.css)
          }
        }
        sourcePath(ww) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ww.source.input.from) : this.toUrl(this.path(ww.source.input.from))
        }
        toBase64(ww) {
          return Buffer ? Buffer.from(ww).toString("base64") : window.btoa(unescape(encodeURIComponent(ww)))
        }
        toFileUrl(ww) {
          let Pw = this.memoizedFileURLs.get(ww);
          if (Pw) return Pw;
          if (jw) {
            let Pw = jw(ww).toString();
            return this.memoizedFileURLs.set(ww, Pw), Pw
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ww) {
          let Pw = this.memoizedURLs.get(ww);
          if (Pw) return Pw;
          "\\" === uw && (ww = ww.replace(/\\/g, "/"));
          let Uw = encodeURI(ww).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ww, Uw), Uw
        }
      }
    }

    function zD() {
      if (vF) return GF;
      vF = 1;
      let ww = HD();
      class Pw extends ww {
        constructor(ww) {
          super(ww), this.type = "comment"
        }
      }
      return GF = Pw, Pw.default = Pw, GF
    }

    function YD() {
      if (yF) return CF;
      yF = 1;
      let ww, Pw, Uw, Fw, {
          isClean: Dw,
          my: uw
        } = AD(),
        jw = qD(),
        pw = zD(),
        ow = HD();

      function Lw(ww) {
        return ww.map((ww => (ww.nodes && (ww.nodes = Lw(ww.nodes)), delete ww.source, ww)))
      }

      function Kw(ww) {
        if (ww[Dw] = !1, ww.proxyOf.nodes)
          for (let Pw of ww.proxyOf.nodes) Kw(Pw)
      }
      class tw extends ow {
        append() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          for (let Fw of Pw) {
            let ww = this.normalize(Fw, this.last);
            for (let Pw of ww) this.proxyOf.nodes.push(Pw)
          }
          return this.markDirty(), this
        }
        cleanRaws(ww) {
          if (super.cleanRaws(ww), this.nodes)
            for (let Pw of this.nodes) Pw.cleanRaws(ww)
        }
        each(ww) {
          if (!this.proxyOf.nodes) return;
          let Pw, Uw, Fw = this.getIterator();
          for (; this.indexes[Fw] < this.proxyOf.nodes.length && (Pw = this.indexes[Fw], Uw = ww(this.proxyOf.nodes[Pw], Pw), !1 !== Uw);) this.indexes[Fw] += 1;
          return delete this.indexes[Fw], Uw
        }
        every(ww) {
          return this.nodes.every(ww)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ww = this.lastEach;
          return this.indexes[ww] = 0, ww
        }
        getProxyProcessor() {
          return {
            get: (ww, Pw) => "proxyOf" === Pw ? ww : ww[Pw] ? "each" === Pw || "string" === typeof Pw && Pw.startsWith("walk") ? function() {
              for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
              return ww[Pw](...Fw.map((ww => "function" === typeof ww ? (Pw, Uw) => ww(Pw.toProxy(), Uw) : ww)))
            } : "every" === Pw || "some" === Pw ? Uw => ww[Pw]((function(ww) {
              for (var Pw = arguments.length, Fw = new Array(Pw > 1 ? Pw - 1 : 0), Dw = 1; Dw < Pw; Dw++) Fw[Dw - 1] = arguments[Dw];
              return Uw(ww.toProxy(), ...Fw)
            })) : "root" === Pw ? () => ww.root().toProxy() : "nodes" === Pw ? ww.nodes.map((ww => ww.toProxy())) : "first" === Pw || "last" === Pw ? ww[Pw].toProxy() : ww[Pw] : ww[Pw],
            set: (ww, Pw, Uw) => (ww[Pw] === Uw || (ww[Pw] = Uw, "name" !== Pw && "params" !== Pw && "selector" !== Pw || ww.markDirty()), !0)
          }
        }
        index(ww) {
          return "number" === typeof ww ? ww : (ww.proxyOf && (ww = ww.proxyOf), this.proxyOf.nodes.indexOf(ww))
        }
        insertAfter(ww, Pw) {
          let Uw, Fw = this.index(ww),
            Dw = this.normalize(Pw, this.proxyOf.nodes[Fw]).reverse();
          Fw = this.index(ww);
          for (let uw of Dw) this.proxyOf.nodes.splice(Fw + 1, 0, uw);
          for (let uw in this.indexes) Uw = this.indexes[uw], Fw < Uw && (this.indexes[uw] = Uw + Dw.length);
          return this.markDirty(), this
        }
        insertBefore(ww, Pw) {
          let Uw, Fw = this.index(ww),
            Dw = 0 === Fw && "prepend",
            uw = this.normalize(Pw, this.proxyOf.nodes[Fw], Dw).reverse();
          Fw = this.index(ww);
          for (let jw of uw) this.proxyOf.nodes.splice(Fw, 0, jw);
          for (let jw in this.indexes) Uw = this.indexes[jw], Fw <= Uw && (this.indexes[jw] = Uw + uw.length);
          return this.markDirty(), this
        }
        normalize(Fw, ow) {
          if ("string" === typeof Fw) Fw = Lw(ww(Fw).nodes);
          else if ("undefined" === typeof Fw) Fw = [];
          else if (Array.isArray(Fw)) {
            Fw = Fw.slice(0);
            for (let ww of Fw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if ("root" === Fw.type && "document" !== this.type) {
            Fw = Fw.nodes.slice(0);
            for (let ww of Fw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if (Fw.type) Fw = [Fw];
          else if (Fw.prop) {
            if ("undefined" === typeof Fw.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Fw.value && (Fw.value = String(Fw.value)), Fw = [new jw(Fw)]
          } else if (Fw.selector) Fw = [new Pw(Fw)];
          else if (Fw.name) Fw = [new Uw(Fw)];
          else {
            if (!Fw.text) throw new Error("Unknown node type in node creation");
            Fw = [new pw(Fw)]
          }
          return Fw.map((ww => (ww[uw] || tw.rebuild(ww), (ww = ww.proxyOf).parent && ww.parent.removeChild(ww), ww[Dw] && Kw(ww), "undefined" === typeof ww.raws.before && ow && "undefined" !== typeof ow.raws.before && (ww.raws.before = ow.raws.before.replace(/\S/g, "")), ww.parent = this.proxyOf, ww)))
        }
        prepend() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          Pw = Pw.reverse();
          for (let Fw of Pw) {
            let ww = this.normalize(Fw, this.first, "prepend").reverse();
            for (let Pw of ww) this.proxyOf.nodes.unshift(Pw);
            for (let Pw in this.indexes) this.indexes[Pw] = this.indexes[Pw] + ww.length
          }
          return this.markDirty(), this
        }
        push(ww) {
          return ww.parent = this, this.proxyOf.nodes.push(ww), this
        }
        removeAll() {
          for (let ww of this.proxyOf.nodes) ww.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ww) {
          let Pw;
          ww = this.index(ww), this.proxyOf.nodes[ww].parent = void 0, this.proxyOf.nodes.splice(ww, 1);
          for (let Uw in this.indexes) Pw = this.indexes[Uw], Pw >= ww && (this.indexes[Uw] = Pw - 1);
          return this.markDirty(), this
        }
        replaceValues(ww, Pw, Uw) {
          return Uw || (Uw = Pw, Pw = {}), this.walkDecls((Fw => {
            Pw.props && !Pw.props.includes(Fw.prop) || Pw.fast && !Fw.value.includes(Pw.fast) || (Fw.value = Fw.value.replace(ww, Uw))
          })), this.markDirty(), this
        }
        some(ww) {
          return this.nodes.some(ww)
        }
        walk(ww) {
          return this.each(((Pw, Uw) => {
            let Fw;
            try {
              Fw = ww(Pw, Uw)
            } catch (Dw) {
              throw Pw.addToError(Dw)
            }
            return !1 !== Fw && Pw.walk && (Fw = Pw.walk(ww)), Fw
          }))
        }
        walkAtRules(ww, Pw) {
          return Pw ? ww instanceof RegExp ? this.walk(((Uw, Fw) => {
            if ("atrule" === Uw.type && ww.test(Uw.name)) return Pw(Uw, Fw)
          })) : this.walk(((Uw, Fw) => {
            if ("atrule" === Uw.type && Uw.name === ww) return Pw(Uw, Fw)
          })) : (Pw = ww, this.walk(((ww, Uw) => {
            if ("atrule" === ww.type) return Pw(ww, Uw)
          })))
        }
        walkComments(ww) {
          return this.walk(((Pw, Uw) => {
            if ("comment" === Pw.type) return ww(Pw, Uw)
          }))
        }
        walkDecls(ww, Pw) {
          return Pw ? ww instanceof RegExp ? this.walk(((Uw, Fw) => {
            if ("decl" === Uw.type && ww.test(Uw.prop)) return Pw(Uw, Fw)
          })) : this.walk(((Uw, Fw) => {
            if ("decl" === Uw.type && Uw.prop === ww) return Pw(Uw, Fw)
          })) : (Pw = ww, this.walk(((ww, Uw) => {
            if ("decl" === ww.type) return Pw(ww, Uw)
          })))
        }
        walkRules(ww, Pw) {
          return Pw ? ww instanceof RegExp ? this.walk(((Uw, Fw) => {
            if ("rule" === Uw.type && ww.test(Uw.selector)) return Pw(Uw, Fw)
          })) : this.walk(((Uw, Fw) => {
            if ("rule" === Uw.type && Uw.selector === ww) return Pw(Uw, Fw)
          })) : (Pw = ww, this.walk(((ww, Uw) => {
            if ("rule" === ww.type) return Pw(ww, Uw)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return tw.registerParse = Pw => {
        ww = Pw
      }, tw.registerRule = ww => {
        Pw = ww
      }, tw.registerAtRule = ww => {
        Uw = ww
      }, tw.registerRoot = ww => {
        Fw = ww
      }, CF = tw, tw.default = tw, tw.rebuild = ww => {
        "atrule" === ww.type ? Object.setPrototypeOf(ww, Uw.prototype) : "rule" === ww.type ? Object.setPrototypeOf(ww, Pw.prototype) : "decl" === ww.type ? Object.setPrototypeOf(ww, jw.prototype) : "comment" === ww.type ? Object.setPrototypeOf(ww, pw.prototype) : "root" === ww.type && Object.setPrototypeOf(ww, Fw.prototype), ww[uw] = !0, ww.nodes && ww.nodes.forEach((ww => {
          tw.rebuild(ww)
        }))
      }, CF
    }

    function SD() {
      if (OF) return RF;
      OF = 1;
      let ww, Pw, Uw = YD();
      class Fw extends Uw {
        constructor(ww) {
          super({
            type: "document",
            ...ww
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new Pw, this, Uw).stringify()
        }
      }
      return Fw.registerLazyResult = Pw => {
        ww = Pw
      }, Fw.registerProcessor = ww => {
        Pw = ww
      }, RF = Fw, Fw.default = Fw, RF
    }

    function iD() {
      if (TF) return cF;
      TF = 1;
      let ww = {};
      return cF = function(Pw) {
        ww[Pw] || (ww[Pw] = !0, "undefined" !== typeof console && console.warn && console.warn(Pw))
      }
    }

    function kD() {
      if (VF) return JF;
      VF = 1;
      class ww {
        constructor(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ww, Pw.node && Pw.node.source) {
            let ww = Pw.node.rangeBy(Pw);
            this.line = ww.start.line, this.column = ww.start.column, this.endLine = ww.end.line, this.endColumn = ww.end.column
          }
          for (let Uw in Pw) this[Uw] = Pw[Uw]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return JF = ww, ww.default = ww, JF
    }

    function xD() {
      if (IF) return rF;
      IF = 1;
      let ww = kD();
      class Pw {
        constructor(ww, Pw, Uw) {
          this.processor = ww, this.messages = [], this.root = Pw, this.opts = Uw, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Pw) {
          let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Uw.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Uw.plugin = this.lastPlugin.postcssPlugin);
          let Fw = new ww(Pw, Uw);
          return this.messages.push(Fw), Fw
        }
        warnings() {
          return this.messages.filter((ww => "warning" === ww.type))
        }
        get content() {
          return this.css
        }
      }
      return rF = Pw, Pw.default = Pw, rF
    }

    function GD() {
      if (wD) return bF;
      wD = 1;
      let ww = YD();
      class Pw extends ww {
        constructor(ww) {
          super(ww), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return bF = Pw, Pw.default = Pw, ww.registerAtRule(Pw), bF
    }

    function vD() {
      if (UD) return PD;
      UD = 1;
      let ww, Pw, Uw = YD();
      class Fw extends Uw {
        constructor(ww) {
          super(ww), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ww, Pw, Uw) {
          let Fw = super.normalize(ww);
          if (Pw)
            if ("prepend" === Uw) this.nodes.length > 1 ? Pw.raws.before = this.nodes[1].raws.before : delete Pw.raws.before;
            else if (this.first !== Pw)
            for (let Dw of Fw) Dw.raws.before = Pw.raws.before;
          return Fw
        }
        removeChild(ww, Pw) {
          let Uw = this.index(ww);
          return !Pw && 0 === Uw && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Uw].raws.before), super.removeChild(ww)
        }
        toResult() {
          let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new Pw, this, Uw).stringify()
        }
      }
      return Fw.registerLazyResult = Pw => {
        ww = Pw
      }, Fw.registerProcessor = ww => {
        Pw = ww
      }, PD = Fw, Fw.default = Fw, Uw.registerRoot(Fw), PD
    }

    function CD() {
      if (DD) return FD;
      DD = 1;
      let ww = {
        comma: Pw => ww.split(Pw, [","], !0),
        space: Pw => ww.split(Pw, [" ", "\n", "\t"]),
        split(ww, Pw, Uw) {
          let Fw = [],
            Dw = "",
            uw = !1,
            jw = 0,
            pw = !1,
            ow = "",
            Lw = !1;
          for (let Kw of ww) Lw ? Lw = !1 : "\\" === Kw ? Lw = !0 : pw ? Kw === ow && (pw = !1) : '"' === Kw || "'" === Kw ? (pw = !0, ow = Kw) : "(" === Kw ? jw += 1 : ")" === Kw ? jw > 0 && (jw -= 1) : 0 === jw && Pw.includes(Kw) && (uw = !0), uw ? ("" !== Dw && Fw.push(Dw.trim()), Dw = "", uw = !1) : Dw += Kw;
          return (Uw || "" !== Dw) && Fw.push(Dw.trim()), Fw
        }
      };
      return FD = ww, ww.default = ww, FD
    }

    function yD() {
      if (jD) return uD;
      jD = 1;
      let ww = YD(),
        Pw = CD();
      class Uw extends ww {
        constructor(ww) {
          super(ww), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Pw.comma(this.selector)
        }
        set selectors(ww) {
          let Pw = this.selector ? this.selector.match(/,\s*/) : null,
            Uw = Pw ? Pw[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ww.join(Uw)
        }
      }
      return uD = Uw, Uw.default = Uw, ww.registerRule(Uw), uD
    }

    function RD() {
      if (oD) return pD;
      oD = 1;
      let ww = qD(),
        Pw = function() {
          if (NF) return XF;
          NF = 1;
          const ww = "'".charCodeAt(0),
            Pw = '"'.charCodeAt(0),
            Uw = "\\".charCodeAt(0),
            Fw = "/".charCodeAt(0),
            Dw = "\n".charCodeAt(0),
            uw = " ".charCodeAt(0),
            jw = "\f".charCodeAt(0),
            pw = "\t".charCodeAt(0),
            ow = "\r".charCodeAt(0),
            Lw = "[".charCodeAt(0),
            Kw = "]".charCodeAt(0),
            tw = "(".charCodeAt(0),
            ew = ")".charCodeAt(0),
            Qw = "{".charCodeAt(0),
            hw = "}".charCodeAt(0),
            Ew = ";".charCodeAt(0),
            Zw = "*".charCodeAt(0),
            gw = ":".charCodeAt(0),
            Ww = "@".charCodeAt(0),
            nw = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            sw = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            aw = /.[\r\n"'(/\\]/,
            Aw = /[\da-f]/i;
          return XF = function(lw) {
            let dw, Hw, qw, Mw, mw, fw, Bw, zw, Yw, Sw, iw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              kw = lw.css.valueOf(),
              xw = iw.ignoreErrors,
              Gw = kw.length,
              vw = 0,
              Cw = [],
              yw = [];

            function Rw(ww) {
              throw lw.error("Unclosed " + ww, vw)
            }
            return {
              back: function(ww) {
                yw.push(ww)
              },
              endOfFile: function() {
                return 0 === yw.length && vw >= Gw
              },
              nextToken: function(lw) {
                if (yw.length) return yw.pop();
                if (vw >= Gw) return;
                let iw = !!lw && lw.ignoreUnclosed;
                switch (dw = kw.charCodeAt(vw), dw) {
                  case Dw:
                  case uw:
                  case pw:
                  case ow:
                  case jw:
                    Hw = vw;
                    do {
                      Hw += 1, dw = kw.charCodeAt(Hw)
                    } while (dw === uw || dw === Dw || dw === pw || dw === ow || dw === jw);
                    Sw = ["space", kw.slice(vw, Hw)], vw = Hw - 1;
                    break;
                  case Lw:
                  case Kw:
                  case Qw:
                  case hw:
                  case gw:
                  case Ew:
                  case ew: {
                    let ww = String.fromCharCode(dw);
                    Sw = [ww, ww, vw];
                    break
                  }
                  case tw:
                    if (zw = Cw.length ? Cw.pop()[1] : "", Yw = kw.charCodeAt(vw + 1), "url" === zw && Yw !== ww && Yw !== Pw && Yw !== uw && Yw !== Dw && Yw !== pw && Yw !== jw && Yw !== ow) {
                      Hw = vw;
                      do {
                        if (fw = !1, Hw = kw.indexOf(")", Hw + 1), -1 === Hw) {
                          if (xw || iw) {
                            Hw = vw;
                            break
                          }
                          Rw("bracket")
                        }
                        for (Bw = Hw; kw.charCodeAt(Bw - 1) === Uw;) Bw -= 1, fw = !fw
                      } while (fw);
                      Sw = ["brackets", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw
                    } else Hw = kw.indexOf(")", vw + 1), Mw = kw.slice(vw, Hw + 1), -1 === Hw || aw.test(Mw) ? Sw = ["(", "(", vw] : (Sw = ["brackets", Mw, vw, Hw], vw = Hw);
                    break;
                  case ww:
                  case Pw:
                    qw = dw === ww ? "'" : '"', Hw = vw;
                    do {
                      if (fw = !1, Hw = kw.indexOf(qw, Hw + 1), -1 === Hw) {
                        if (xw || iw) {
                          Hw = vw + 1;
                          break
                        }
                        Rw("string")
                      }
                      for (Bw = Hw; kw.charCodeAt(Bw - 1) === Uw;) Bw -= 1, fw = !fw
                    } while (fw);
                    Sw = ["string", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw;
                    break;
                  case Ww:
                    nw.lastIndex = vw + 1, nw.test(kw), Hw = 0 === nw.lastIndex ? kw.length - 1 : nw.lastIndex - 2, Sw = ["at-word", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw;
                    break;
                  case Uw:
                    for (Hw = vw, mw = !0; kw.charCodeAt(Hw + 1) === Uw;) Hw += 1, mw = !mw;
                    if (dw = kw.charCodeAt(Hw + 1), mw && dw !== Fw && dw !== uw && dw !== Dw && dw !== pw && dw !== ow && dw !== jw && (Hw += 1, Aw.test(kw.charAt(Hw)))) {
                      for (; Aw.test(kw.charAt(Hw + 1));) Hw += 1;
                      kw.charCodeAt(Hw + 1) === uw && (Hw += 1)
                    }
                    Sw = ["word", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw;
                    break;
                  default:
                    dw === Fw && kw.charCodeAt(vw + 1) === Zw ? (Hw = kw.indexOf("*/", vw + 2) + 1, 0 === Hw && (xw || iw ? Hw = kw.length : Rw("comment")), Sw = ["comment", kw.slice(vw, Hw + 1), vw, Hw], vw = Hw) : (sw.lastIndex = vw + 1, sw.test(kw), Hw = 0 === sw.lastIndex ? kw.length - 1 : sw.lastIndex - 2, Sw = ["word", kw.slice(vw, Hw + 1), vw, Hw], Cw.push(Sw), vw = Hw)
                }
                return vw++, Sw
              },
              position: function() {
                return vw
              }
            }
          }, XF
        }(),
        Uw = zD(),
        Fw = GD(),
        Dw = vD(),
        uw = yD();
      const jw = {
        empty: !0,
        space: !0
      };
      return pD = class {
        constructor(ww) {
          this.input = ww, this.root = new Dw, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ww,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ww) {
          let Pw, Uw, Dw, uw = new Fw;
          uw.name = ww[1].slice(1), "" === uw.name && this.unnamedAtrule(uw, ww), this.init(uw, ww[2]);
          let jw = !1,
            pw = !1,
            ow = [],
            Lw = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Pw = (ww = this.tokenizer.nextToken())[0], "(" === Pw || "[" === Pw ? Lw.push("(" === Pw ? ")" : "]") : "{" === Pw && Lw.length > 0 ? Lw.push("}") : Pw === Lw[Lw.length - 1] && Lw.pop(), 0 === Lw.length) {
              if (";" === Pw) {
                uw.source.end = this.pH(ww[2]), uw.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Pw) {
                pw = !0;
                break
              }
              if ("}" === Pw) {
                if (ow.length > 0) {
                  for (Dw = ow.length - 1, Uw = ow[Dw]; Uw && "space" === Uw[0];) Uw = ow[--Dw];
                  Uw && (uw.source.end = this.pH(Uw[3] || Uw[2]), uw.source.end.offset++)
                }
                this.end(ww);
                break
              }
              ow.push(ww)
            } else ow.push(ww);
            if (this.tokenizer.endOfFile()) {
              jw = !0;
              break
            }
          }
          uw.raws.between = this.spacesAndCommentsFromEnd(ow), ow.length ? (uw.raws.afterName = this.spacesAndCommentsFromStart(ow), this.raw(uw, "params", ow), jw && (ww = ow[ow.length - 1], uw.source.end = this.pH(ww[3] || ww[2]), uw.source.end.offset++, this.spaces = uw.raws.between, uw.raws.between = "")) : (uw.raws.afterName = "", uw.params = ""), pw && (uw.nodes = [], this.current = uw)
        }
        checkMissedSemicolon(ww) {
          let Pw = this.colon(ww);
          if (!1 === Pw) return;
          let Uw, Fw = 0;
          for (let Dw = Pw - 1; Dw >= 0 && (Uw = ww[Dw], "space" === Uw[0] || (Fw += 1, 2 !== Fw)); Dw--);
          throw this.input.error("Missed semicolon", "word" === Uw[0] ? Uw[3] + 1 : Uw[2])
        }
        colon(ww) {
          let Pw, Uw, Fw, Dw = 0;
          for (let [uw, jw] of ww.entries()) {
            if (Pw = jw, Uw = Pw[0], "(" === Uw && (Dw += 1), ")" === Uw && (Dw -= 1), 0 === Dw && ":" === Uw) {
              if (Fw) {
                if ("word" === Fw[0] && "progid" === Fw[1]) continue;
                return uw
              }
              this.doubleColon(Pw)
            }
            Fw = Pw
          }
          return !1
        }
        comment(ww) {
          let Pw = new Uw;
          this.init(Pw, ww[2]), Pw.source.end = this.pH(ww[3] || ww[2]), Pw.source.end.offset++;
          let Fw = ww[1].slice(2, -2);
          if (/^\s*$/.test(Fw)) Pw.text = "", Pw.raws.left = Fw, Pw.raws.right = "";
          else {
            let ww = Fw.match(/^(\s*)([^]*\S)(\s*)$/);
            Pw.text = ww[2], Pw.raws.left = ww[1], Pw.raws.right = ww[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Pw(this.input)
        }
        decl(Pw, Uw) {
          let Fw = new ww;
          this.init(Fw, Pw[0][2]);
          let Dw, uw = Pw[Pw.length - 1];
          for (";" === uw[0] && (this.semicolon = !0, Pw.pop()), Fw.source.end = this.pH(uw[3] || uw[2] || function(ww) {
              for (let Pw = ww.length - 1; Pw >= 0; Pw--) {
                let Uw = ww[Pw],
                  Fw = Uw[3] || Uw[2];
                if (Fw) return Fw
              }
            }(Pw)), Fw.source.end.offset++;
            "word" !== Pw[0][0];) 1 === Pw.length && this.unknownWord(Pw), Fw.raws.before += Pw.shift()[1];
          for (Fw.source.start = this.pH(Pw[0][2]), Fw.prop = ""; Pw.length;) {
            let ww = Pw[0][0];
            if (":" === ww || "space" === ww || "comment" === ww) break;
            Fw.prop += Pw.shift()[1]
          }
          for (Fw.raws.between = ""; Pw.length;) {
            if (Dw = Pw.shift(), ":" === Dw[0]) {
              Fw.raws.between += Dw[1];
              break
            }
            "word" === Dw[0] && /\w/.test(Dw[1]) && this.unknownWord([Dw]), Fw.raws.between += Dw[1]
          }
          "_" !== Fw.prop[0] && "*" !== Fw.prop[0] || (Fw.raws.before += Fw.prop[0], Fw.prop = Fw.prop.slice(1));
          let jw, pw = [];
          for (; Pw.length && (jw = Pw[0][0], "space" === jw || "comment" === jw);) pw.push(Pw.shift());
          this.precheckMissedSemicolon(Pw);
          for (let ww = Pw.length - 1; ww >= 0; ww--) {
            if (Dw = Pw[ww], "!important" === Dw[1].toLowerCase()) {
              Fw.important = !0;
              let Uw = this.stringFrom(Pw, ww);
              Uw = this.spacesFromEnd(Pw) + Uw, " !important" !== Uw && (Fw.raws.important = Uw);
              break
            }
            if ("important" === Dw[1].toLowerCase()) {
              let Uw = Pw.slice(0),
                Dw = "";
              for (let Pw = ww; Pw > 0; Pw--) {
                let ww = Uw[Pw][0];
                if (0 === Dw.trim().indexOf("!") && "space" !== ww) break;
                Dw = Uw.pop()[1] + Dw
              }
              0 === Dw.trim().indexOf("!") && (Fw.important = !0, Fw.raws.important = Dw, Pw = Uw)
            }
            if ("space" !== Dw[0] && "comment" !== Dw[0]) break
          }
          Pw.some((ww => "space" !== ww[0] && "comment" !== ww[0])) && (Fw.raws.between += pw.map((ww => ww[1])).join(""), pw = []), this.raw(Fw, "value", pw.concat(Pw), Uw), Fw.value.includes(":") && !Uw && this.checkMissedSemicolon(Pw)
        }
        doubleColon(ww) {
          throw this.input.error("Double colon", {
            offset: ww[2]
          }, {
            offset: ww[2] + ww[1].length
          })
        }
        emptyRule(ww) {
          let Pw = new uw;
          this.init(Pw, ww[2]), Pw.selector = "", Pw.raws.between = "", this.current = Pw
        }
        end(ww) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.pH(ww[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ww)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.pH(this.tokenizer.position())
        }
        freeSemicolon(ww) {
          if (this.spaces += ww[1], this.current.nodes) {
            let ww = this.current.nodes[this.current.nodes.length - 1];
            ww && "rule" === ww.type && !ww.raws.ownSemicolon && (ww.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        pH(ww) {
          let Pw = this.input.fromOffset(ww);
          return {
            column: Pw.col,
            line: Pw.line,
            offset: ww
          }
        }
        init(ww, Pw) {
          this.current.push(ww), ww.source = {
            input: this.input,
            start: this.pH(Pw)
          }, ww.raws.before = this.spaces, this.spaces = "", "comment" !== ww.type && (this.semicolon = !1)
        }
        other(ww) {
          let Pw = !1,
            Uw = null,
            Fw = !1,
            Dw = null,
            uw = [],
            jw = ww[1].startsWith("--"),
            pw = [],
            ow = ww;
          for (; ow;) {
            if (Uw = ow[0], pw.push(ow), "(" === Uw || "[" === Uw) Dw || (Dw = ow), uw.push("(" === Uw ? ")" : "]");
            else if (jw && Fw && "{" === Uw) Dw || (Dw = ow), uw.push("}");
            else if (0 === uw.length) {
              if (";" === Uw) {
                if (Fw) return void this.decl(pw, jw);
                break
              }
              if ("{" === Uw) return void this.rule(pw);
              if ("}" === Uw) {
                this.tokenizer.back(pw.pop()), Pw = !0;
                break
              }
              ":" === Uw && (Fw = !0)
            } else Uw === uw[uw.length - 1] && (uw.pop(), 0 === uw.length && (Dw = null));
            ow = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Pw = !0), uw.length > 0 && this.unclosedBracket(Dw), Pw && Fw) {
            if (!jw)
              for (; pw.length && (ow = pw[pw.length - 1][0], "space" === ow || "comment" === ow);) this.tokenizer.back(pw.pop());
            this.decl(pw, jw)
          } else this.unknownWord(pw)
        }
        parse() {
          let ww;
          for (; !this.tokenizer.endOfFile();) switch (ww = this.tokenizer.nextToken(), ww[0]) {
            case "space":
              this.spaces += ww[1];
              break;
            case ";":
              this.freeSemicolon(ww);
              break;
            case "}":
              this.end(ww);
              break;
            case "comment":
              this.comment(ww);
              break;
            case "at-word":
              this.atrule(ww);
              break;
            case "{":
              this.emptyRule(ww);
              break;
            default:
              this.other(ww)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ww, Pw, Uw, Fw) {
          let Dw, uw, pw, ow, Lw = Uw.length,
            Kw = "",
            tw = !0;
          for (let ew = 0; ew < Lw; ew += 1) Dw = Uw[ew], uw = Dw[0], "space" !== uw || ew !== Lw - 1 || Fw ? "comment" === uw ? (ow = Uw[ew - 1] ? Uw[ew - 1][0] : "empty", pw = Uw[ew + 1] ? Uw[ew + 1][0] : "empty", jw[ow] || jw[pw] || "," === Kw.slice(-1) ? tw = !1 : Kw += Dw[1]) : Kw += Dw[1] : tw = !1;
          if (!tw) {
            let Fw = Uw.reduce(((ww, Pw) => ww + Pw[1]), "");
            ww.raws[Pw] = {
              raw: Fw,
              value: Kw
            }
          }
          ww[Pw] = Kw
        }
        rule(ww) {
          ww.pop();
          let Pw = new uw;
          this.init(Pw, ww[0][2]), Pw.raws.between = this.spacesAndCommentsFromEnd(ww), this.raw(Pw, "selector", ww), this.current = Pw
        }
        spacesAndCommentsFromEnd(ww) {
          let Pw, Uw = "";
          for (; ww.length && (Pw = ww[ww.length - 1][0], "space" === Pw || "comment" === Pw);) Uw = ww.pop()[1] + Uw;
          return Uw
        }
        spacesAndCommentsFromStart(ww) {
          let Pw, Uw = "";
          for (; ww.length && (Pw = ww[0][0], "space" === Pw || "comment" === Pw);) Uw += ww.shift()[1];
          return Uw
        }
        spacesFromEnd(ww) {
          let Pw, Uw = "";
          for (; ww.length && (Pw = ww[ww.length - 1][0], "space" === Pw);) Uw = ww.pop()[1] + Uw;
          return Uw
        }
        stringFrom(ww, Pw) {
          let Uw = "";
          for (let Fw = Pw; Fw < ww.length; Fw++) Uw += ww[Fw][1];
          return ww.splice(Pw, ww.length - Pw), Uw
        }
        unclosedBlock() {
          let ww = this.current.source.start;
          throw this.input.error("Unclosed block", ww.line, ww.column)
        }
        unclosedBracket(ww) {
          throw this.input.error("Unclosed bracket", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unexpectedClose(ww) {
          throw this.input.error("Unexpected }", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unknownWord(ww) {
          throw this.input.error("Unknown word", {
            offset: ww[0][2]
          }, {
            offset: ww[0][2] + ww[0][1].length
          })
        }
        unnamedAtrule(ww, Pw) {
          throw this.input.error("At-rule without name", {
            offset: Pw[2]
          }, {
            offset: Pw[2] + Pw[1].length
          })
        }
      }
    }

    function OD() {
      if (KD) return LD;
      KD = 1;
      let ww = YD(),
        Pw = RD(),
        Uw = fD();

      function Fw(ww, Fw) {
        let Dw = new Uw(ww, Fw),
          uw = new Pw(Dw);
        try {
          uw.parse()
        } catch (jw) {
          throw jw
        }
        return uw.root
      }
      return LD = Fw, Fw.default = Fw, ww.registerParse(Fw), LD
    }

    function cD() {
      if (eD) return tD;
      eD = 1;
      let {
        isClean: ww,
        my: Pw
      } = AD(), Uw = BD(), Fw = dD(), Dw = YD(), uw = SD(), jw = (iD(), xD()), pw = OD(), ow = vD();
      const Lw = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Kw = {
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
        tw = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ew(ww) {
        return "object" === typeof ww && "function" === typeof ww.then
      }

      function Qw(ww) {
        let Pw = !1,
          Uw = Lw[ww.type];
        return "decl" === ww.type ? Pw = ww.prop.toLowerCase() : "atrule" === ww.type && (Pw = ww.name.toLowerCase()), Pw && ww.append ? [Uw, Uw + "-" + Pw, 0, Uw + "Exit", Uw + "Exit-" + Pw] : Pw ? [Uw, Uw + "-" + Pw, Uw + "Exit", Uw + "Exit-" + Pw] : ww.append ? [Uw, 0, Uw + "Exit"] : [Uw, Uw + "Exit"]
      }

      function hw(ww) {
        let Pw;
        return Pw = "document" === ww.type ? ["Document", 0, "DocumentExit"] : "root" === ww.type ? ["Root", 0, "RootExit"] : Qw(ww), {
          eventIndex: 0,
          events: Pw,
          iterator: 0,
          node: ww,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Ew(Pw) {
        return Pw[ww] = !1, Pw.nodes && Pw.nodes.forEach((ww => Ew(ww))), Pw
      }
      let Zw = {};
      class gw {
        constructor(ww, Uw, Fw) {
          let uw;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Uw || null === Uw || "root" !== Uw.type && "document" !== Uw.type)
            if (Uw instanceof gw || Uw instanceof jw) uw = Ew(Uw.root), Uw.map && ("undefined" === typeof Fw.map && (Fw.map = {}), Fw.map.inline || (Fw.map.inline = !1), Fw.map.prev = Uw.map);
            else {
              let ww = pw;
              Fw.syntax && (ww = Fw.syntax.parse), Fw.parser && (ww = Fw.parser), ww.parse && (ww = ww.parse);
              try {
                uw = ww(Uw, Fw)
              } catch (ow) {
                this.processed = !0, this.error = ow
              }
              uw && !uw[Pw] && Dw.rebuild(uw)
            }
          else uw = Ew(Uw);
          this.result = new jw(ww, uw, Fw), this.helpers = {
            ...Zw,
            postcss: Zw,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ww => "object" === typeof ww && ww.prepare ? {
            ...ww,
            ...ww.prepare(this.result)
          } : ww))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ww) {
          return this.async().catch(ww)
        } finally(ww) {
          return this.async().then(ww, ww)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ww, Pw) {
          let Uw = this.result.lastPlugin;
          try {
            Pw && Pw.addToError(ww), this.error = ww, "CssSyntaxError" !== ww.name || ww.plugin ? Uw.postcssVersion : (ww.plugin = Uw.postcssPlugin, ww.setMessage())
          } catch (Fw) {
            console && console.error && console.error(Fw)
          }
          return ww
        }
        prepareVisitors() {
          this.listeners = {};
          let ww = (ww, Pw, Uw) => {
            this.listeners[Pw] || (this.listeners[Pw] = []), this.listeners[Pw].push([ww, Uw])
          };
          for (let Pw of this.plugins)
            if ("object" === typeof Pw)
              for (let Uw in Pw) {
                if (!Kw[Uw] && /^[A-Z]/.test(Uw)) throw new Error(`Unknown event ${Uw} in ${Pw.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!tw[Uw])
                  if ("object" === typeof Pw[Uw])
                    for (let Fw in Pw[Uw]) ww(Pw, "*" === Fw ? Uw : Uw + "-" + Fw.toLowerCase(), Pw[Uw][Fw]);
                  else "function" === typeof Pw[Uw] && ww(Pw, Uw, Pw[Uw])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ww = 0; ww < this.plugins.length; ww++) {
            let Uw = this.plugins[ww],
              Fw = this.runOnRoot(Uw);
            if (ew(Fw)) try {
              await Fw
            } catch (Pw) {
              throw this.handleError(Pw)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pw = this.result.root;
            for (; !Pw[ww];) {
              Pw[ww] = !0;
              let Fw = [hw(Pw)];
              for (; Fw.length > 0;) {
                let ww = this.visitTick(Fw);
                if (ew(ww)) try {
                  await ww
                } catch (Uw) {
                  let ww = Fw[Fw.length - 1].node;
                  throw this.handleError(Uw, ww)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ww, Fw] of this.listeners.OnceExit) {
                this.result.lastPlugin = ww;
                try {
                  if ("document" === Pw.type) {
                    let ww = Pw.nodes.map((ww => Fw(ww, this.helpers)));
                    await Promise.all(ww)
                  } else await Fw(Pw, this.helpers)
                } catch (Uw) {
                  throw this.handleError(Uw)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ww) {
          this.result.lastPlugin = ww;
          try {
            if ("object" === typeof ww && ww.Once) {
              if ("document" === this.result.root.type) {
                let Pw = this.result.root.nodes.map((Pw => ww.Once(Pw, this.helpers)));
                return ew(Pw[0]) ? Promise.all(Pw) : Pw
              }
              return ww.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ww) return ww(this.result.root, this.result)
          } catch (Pw) {
            throw this.handleError(Pw)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ww = this.result.opts,
            Pw = Fw;
          ww.syntax && (Pw = ww.syntax.stringify), ww.stringifier && (Pw = ww.stringifier), Pw.stringify && (Pw = Pw.stringify);
          let Dw = new Uw(Pw, this.result.root, this.result.opts).generate();
          return this.result.css = Dw[0], this.result.map = Dw[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ww of this.plugins) {
            if (ew(this.runOnRoot(ww))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pw = this.result.root;
            for (; !Pw[ww];) Pw[ww] = !0, this.walkSync(Pw);
            if (this.listeners.OnceExit)
              if ("document" === Pw.type)
                for (let ww of Pw.nodes) this.visitSync(this.listeners.OnceExit, ww);
              else this.visitSync(this.listeners.OnceExit, Pw)
          }
          return this.result
        }
        then(ww, Pw) {
          return this.async().then(ww, Pw)
        }
        toString() {
          return this.css
        }
        visitSync(ww, Pw) {
          for (let [Fw, Dw] of ww) {
            let ww;
            this.result.lastPlugin = Fw;
            try {
              ww = Dw(Pw, this.helpers)
            } catch (Uw) {
              throw this.handleError(Uw, Pw.proxyOf)
            }
            if ("root" !== Pw.type && "document" !== Pw.type && !Pw.parent) return !0;
            if (ew(ww)) throw this.getAsyncError()
          }
        }
        visitTick(Pw) {
          let Uw = Pw[Pw.length - 1],
            {
              node: Fw,
              visitors: Dw
            } = Uw;
          if ("root" !== Fw.type && "document" !== Fw.type && !Fw.parent) return void Pw.pop();
          if (Dw.length > 0 && Uw.visitorIndex < Dw.length) {
            let [ww, Pw] = Dw[Uw.visitorIndex];
            Uw.visitorIndex += 1, Uw.visitorIndex === Dw.length && (Uw.visitors = [], Uw.visitorIndex = 0), this.result.lastPlugin = ww;
            try {
              return Pw(Fw.toProxy(), this.helpers)
            } catch (jw) {
              throw this.handleError(jw, Fw)
            }
          }
          if (0 !== Uw.iterator) {
            let Dw, uw = Uw.iterator;
            for (; Dw = Fw.nodes[Fw.indexes[uw]];)
              if (Fw.indexes[uw] += 1, !Dw[ww]) return Dw[ww] = !0, void Pw.push(hw(Dw));
            Uw.iterator = 0, delete Fw.indexes[uw]
          }
          let uw = Uw.events;
          for (; Uw.eventIndex < uw.length;) {
            let Pw = uw[Uw.eventIndex];
            if (Uw.eventIndex += 1, 0 === Pw) return void(Fw.nodes && Fw.nodes.length && (Fw[ww] = !0, Uw.iterator = Fw.getIterator()));
            if (this.listeners[Pw]) return void(Uw.visitors = this.listeners[Pw])
          }
          Pw.pop()
        }
        walkSync(Pw) {
          Pw[ww] = !0;
          let Uw = Qw(Pw);
          for (let Fw of Uw)
            if (0 === Fw) Pw.nodes && Pw.each((Pw => {
              Pw[ww] || this.walkSync(Pw)
            }));
            else {
              let ww = this.listeners[Fw];
              if (ww && this.visitSync(ww, Pw.toProxy())) return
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
      return gw.registerPostcss = ww => {
        Zw = ww
      }, tD = gw, gw.default = gw, ow.registerLazyResult(gw), uw.registerLazyResult(gw), tD
    }

    function TD() {
      if (ZD) return ED;
      ZD = 1;
      let ww = function() {
          if (hD) return QD;
          hD = 1;
          let ww = BD(),
            Pw = dD(),
            Uw = (iD(), OD());
          const Fw = xD();
          class Dw {
            constructor(Uw, Dw, uw) {
              let jw;
              Dw = Dw.toString(), this.stringified = !1, this._processor = Uw, this._css = Dw, this._opts = uw, this._map = void 0;
              let pw = Pw;
              this.result = new Fw(this._processor, jw, this._opts), this.result.css = Dw;
              let ow = this;
              Object.defineProperty(this.result, "root", {
                get: () => ow.root
              });
              let Lw = new ww(pw, jw, this._opts, Dw);
              if (Lw.isMap()) {
                let [ww, Pw] = Lw.generate();
                ww && (this.result.css = ww), Pw && (this.result.map = Pw)
              } else Lw.clearAnnotation(), this.result.css = Lw.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ww) {
              return this.async().catch(ww)
            } finally(ww) {
              return this.async().then(ww, ww)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ww, Pw) {
              return this.async().then(ww, Pw)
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
              let ww, Pw = Uw;
              try {
                ww = Pw(this._css, this._opts)
              } catch (Fw) {
                this.error = Fw
              }
              if (this.error) throw this.error;
              return this._root = ww, ww
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return QD = Dw, Dw.default = Dw, QD
        }(),
        Pw = cD(),
        Uw = SD(),
        Fw = vD();
      class Dw {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ww)
        }
        normalize(ww) {
          let Pw = [];
          for (let Uw of ww)
            if (!0 === Uw.postcss ? Uw = Uw() : Uw.postcss && (Uw = Uw.postcss), "object" === typeof Uw && Array.isArray(Uw.plugins)) Pw = Pw.concat(Uw.plugins);
            else if ("object" === typeof Uw && Uw.postcssPlugin) Pw.push(Uw);
          else if ("function" === typeof Uw) Pw.push(Uw);
          else {
            if ("object" !== typeof Uw || !Uw.parse && !Uw.stringify) throw new Error(Uw + " is not a PostCSS plugin")
          }
          return Pw
        }
        process(Uw) {
          let Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Fw.parser || Fw.stringifier || Fw.syntax ? new Pw(this, Uw, Fw) : new ww(this, Uw, Fw)
        }
        use(ww) {
          return this.plugins = this.plugins.concat(this.normalize([ww])), this
        }
      }
      return ED = Dw, Dw.default = Dw, Fw.registerProcessor(Dw), Uw.registerProcessor(Dw), ED
    }
    const JD = tF(function() {
      if (sD) return nD;
      sD = 1;
      let ww = nF(),
        Pw = qD(),
        Uw = cD(),
        Fw = YD(),
        Dw = TD(),
        uw = dD(),
        jw = function() {
          if (WD) return gD;
          WD = 1;
          let ww = qD(),
            Pw = mD(),
            Uw = zD(),
            Fw = GD(),
            Dw = fD(),
            uw = vD(),
            jw = yD();

          function pw(ow, Lw) {
            if (Array.isArray(ow)) return ow.map((ww => pw(ww)));
            let {
              inputs: Kw,
              ...tw
            } = ow;
            if (Kw) {
              Lw = [];
              for (let ww of Kw) {
                let Uw = {
                  ...ww,
                  __proto__: Dw.prototype
                };
                Uw.map && (Uw.map = {
                  ...Uw.map,
                  __proto__: Pw.prototype
                }), Lw.push(Uw)
              }
            }
            if (tw.nodes && (tw.nodes = ow.nodes.map((ww => pw(ww, Lw)))), tw.source) {
              let {
                inputId: ww,
                ...Pw
              } = tw.source;
              tw.source = Pw, null != ww && (tw.source.input = Lw[ww])
            }
            if ("root" === tw.type) return new uw(tw);
            if ("decl" === tw.type) return new ww(tw);
            if ("rule" === tw.type) return new jw(tw);
            if ("comment" === tw.type) return new Uw(tw);
            if ("atrule" === tw.type) return new Fw(tw);
            throw new Error("Unknown node type: " + ow.type)
          }
          return gD = pw, pw.default = pw, gD
        }(),
        pw = SD(),
        ow = kD(),
        Lw = zD(),
        Kw = GD(),
        tw = xD(),
        ew = fD(),
        Qw = OD(),
        hw = CD(),
        Ew = yD(),
        Zw = vD(),
        gw = HD();

      function Ww() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return 1 === Pw.length && Array.isArray(Pw[0]) && (Pw = Pw[0]), new Dw(Pw)
      }
      return Ww.plugin = function(ww, Pw) {
        let Uw, Fw = !1;

        function uw() {
          console && console.warn && !Fw && (Fw = !0, console.warn(ww + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ww + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Uw = Pw(...arguments);
          return Uw.postcssPlugin = ww, Uw.postcssVersion = (new Dw).version, Uw
        }
        return Object.defineProperty(uw, "postcss", {
          get: () => (Uw || (Uw = uw()), Uw)
        }), uw.process = function(ww, Pw, Uw) {
          return Ww([uw(Uw)]).process(ww, Pw)
        }, uw
      }, Ww.stringify = uw, Ww.parse = Qw, Ww.fromJSON = jw, Ww.list = hw, Ww.comment = ww => new Lw(ww), Ww.atRule = ww => new Kw(ww), Ww.decl = ww => new Pw(ww), Ww.rule = ww => new Ew(ww), Ww.root = ww => new Zw(ww), Ww.document = ww => new pw(ww), Ww.CssSyntaxError = ww, Ww.Declaration = Pw, Ww.vFw = Fw, Ww.Processor = Dw, Ww.Document = pw, Ww.Comment = Lw, Ww.Warning = ow, Ww.AtRule = Kw, Ww.Result = tw, Ww.Input = ew, Ww.Rule = Ew, Ww.Root = Zw, Ww.Node = gw, Uw.registerPostcss(Ww), nD = Ww, Ww.default = Ww, nD
    }());
    JD.stringify, JD.fromJSON, JD.plugin, JD.parse, JD.list, JD.document, JD.comment, JD.atRule, JD.rule, JD.decl, JD.root, JD.CssSyntaxError, JD.Declaration, JD.vFw, JD.Processor, JD.Document, JD.Comment, JD.Warning, JD.AtRule, JD.Result, JD.Input, JD.Rule, JD.Root, JD.Node;
    var VD = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(VD || {});

    function rD(ww) {
      const Pw = [];
      for (const Uw in ww) {
        const Fw = ww[Uw];
        if ("string" !== typeof Fw) continue;
        const Dw = wu(Uw);
        Pw.push(`${Dw}: ${Fw};`)
      }
      return Pw.join(" ")
    }
    const ID = /-([a-z])/g,
      XD = /^--[a-zA-Z0-9-]+$/,
      ND = ww => XD.test(ww) ? ww : ww.replace(ID, ((ww, Pw) => Pw ? Pw.toUpperCase() : "")),
      bD = /\B([A-Z])/g,
      wu = ww => ww.replace(bD, "-$1").toLowerCase();
    class Pu {
      constructor() {
        pF(this, "parentElement", null), pF(this, "parentNode", null), pF(this, "ownerDocument"), pF(this, "firstChild", null), pF(this, "lastChild", null), pF(this, "previousSibling", null), pF(this, "nextSibling", null), pF(this, "ELEMENT_NODE", 1), pF(this, "TEXT_NODE", 3), pF(this, "nodeType"), pF(this, "nodeName"), pF(this, "RRNodeType")
      }
      get childNodes() {
        const ww = [];
        let Pw = this.firstChild;
        for (; Pw;) ww.push(Pw), Pw = Pw.nextSibling;
        return ww
      }
      contains(ww) {
        if (!(ww instanceof Pu)) return !1;
        if (ww.ownerDocument !== this.ownerDocument) return !1;
        if (ww === this) return !0;
        for (; ww.parentNode;) {
          if (ww.parentNode === this) return !0;
          ww = ww.parentNode
        }
        return !1
      }
      appendChild(ww) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(ww, Pw) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ww) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Uu extends Pu {
      constructor() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        super(Pw), pF(this, "nodeType", 9), pF(this, "nodeName", "#document"), pF(this, "compatMode", "CSS1Compat"), pF(this, "RRNodeType", VD.Document), pF(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ww => ww.RRNodeType === VD.Element && "HTML" === ww.tagName)) || null
      }
      get body() {
        var ww;
        return (null == (ww = this.documentElement) ? void 0 : ww.childNodes.find((ww => ww.RRNodeType === VD.Element && "BODY" === ww.tagName))) || null
      }
      get head() {
        var ww;
        return (null == (ww = this.documentElement) ? void 0 : ww.childNodes.find((ww => ww.RRNodeType === VD.Element && "HEAD" === ww.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ww) {
        const Pw = ww.RRNodeType;
        if ((Pw === VD.Element || Pw === VD.DocumentType) && this.childNodes.some((ww => ww.RRNodeType === Pw))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Pw===VD.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Uw = tu(this, ww);
        return Uw.parentElement = null, Uw
      }
      insertBefore(ww, Pw) {
        const Uw = ww.RRNodeType;
        if ((Uw === VD.Element || Uw === VD.DocumentType) && this.childNodes.some((ww => ww.RRNodeType === Uw))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Uw===VD.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Fw = eu(this, ww, Pw);
        return Fw.parentElement = null, Fw
      }
      removeChild(ww) {
        return Qu(this, ww)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ww) {
        let Pw;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ww ? Pw = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ww && (Pw = "-//W3C//DTD HTML 4.0 Transitional//EN"), Pw) {
          const ww = this.createDocumentType("html", Pw, "");
          this.open(), this.appendChild(ww)
        }
      }
      createDocument(ww, Pw, Uw) {
        return new Uu
      }
      createDocumentType(ww, Pw, Uw) {
        const Fw = new Fu(ww, Pw, Uw);
        return Fw.ownerDocument = this, Fw
      }
      createElement(ww) {
        const Pw = new Du(ww);
        return Pw.ownerDocument = this, Pw
      }
      createElementNS(ww, Pw) {
        return this.createElement(Pw)
      }
      createTextNode(ww) {
        const Pw = new pu(ww);
        return Pw.ownerDocument = this, Pw
      }
      createComment(ww) {
        const Pw = new ou(ww);
        return Pw.ownerDocument = this, Pw
      }
      createCDATASection(ww) {
        const Pw = new Lu(ww);
        return Pw.ownerDocument = this, Pw
      }
      toString() {
        return "RRDocument"
      }
    }
    class Fu extends Pu {
      constructor(ww, Pw, Uw) {
        super(), pF(this, "nodeType", 10), pF(this, "RRNodeType", VD.DocumentType), pF(this, "name"), pF(this, "publicId"), pF(this, "systemId"), pF(this, "textContent", null), this.name = ww, this.publicId = Pw, this.systemId = Uw, this.nodeName = ww
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Du extends Pu {
      constructor(ww) {
        super(), pF(this, "nodeType", 1), pF(this, "RRNodeType", VD.Element), pF(this, "tagName"), pF(this, "attributes", {}), pF(this, "shadowRoot", null), pF(this, "scrollLeft"), pF(this, "scrollTop"), this.tagName = ww.toUpperCase(), this.nodeName = ww.toUpperCase()
      }
      get textContent() {
        let ww = "";
        return this.childNodes.forEach((Pw => ww += Pw.textContent)), ww
      }
      set textContent(ww) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ww))
      }
      get classList() {
        return new Ku(this.attributes.class, (ww => {
          this.attributes.class = ww
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ww = this.attributes.style ? function(ww) {
            const Pw = {},
              Uw = /:(.+)/;
            return ww.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ww) {
              if (ww) {
                const Fw = ww.split(Uw);
                Fw.length > 1 && (Pw[ND(Fw[0].trim())] = Fw[1].trim())
              }
            })), Pw
          }(this.attributes.style) : {},
          Pw = /\B([A-Z])/g;
        return ww.setProperty = (Uw, Fw, Dw) => {
          if (Pw.test(Uw)) return;
          const uw = ND(Uw);
          Fw ? ww[uw] = Fw : delete ww[uw], "important" === Dw && (ww[uw] += " !important"), this.attributes.style = rD(ww)
        }, ww.removeProperty = Uw => {
          if (Pw.test(Uw)) return "";
          const Fw = ND(Uw),
            Dw = ww[Fw] || "";
          return delete ww[Fw], this.attributes.style = rD(ww), Dw
        }, ww
      }
      getAttribute(ww) {
        return void 0 === this.attributes[ww] ? null : this.attributes[ww]
      }
      setAttribute(ww, Pw) {
        this.attributes[ww] = Pw
      }
      setAttributeNS(ww, Pw, Uw) {
        this.setAttribute(Pw, Uw)
      }
      removeAttribute(ww) {
        delete this.attributes[ww]
      }
      appendChild(ww) {
        return tu(this, ww)
      }
      insertBefore(ww, Pw) {
        return eu(this, ww, Pw)
      }
      removeChild(ww) {
        return Qu(this, ww)
      }
      attachShadow(ww) {
        const Pw = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Pw, Pw
      }
      dispatchEvent(ww) {
        return !0
      }
      toString() {
        let ww = "";
        for (const Pw in this.attributes) ww += `${Pw}="${this.attributes[Pw]}" `;
        return `${this.tagName} ${ww}`
      }
    }
    class uu extends Du {
      constructor() {
        super(...arguments), pF(this, "currentTime"), pF(this, "volume"), pF(this, "paused"), pF(this, "muted"), pF(this, "playbackRate"), pF(this, "loop")
      }
      attachShadow(ww) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class ju extends Du {
      constructor() {
        super(...arguments), pF(this, "tagName", "DIALOG"), pF(this, "nodeName", "DIALOG")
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
    class pu extends Pu {
      constructor(ww) {
        super(), pF(this, "nodeType", 3), pF(this, "nodeName", "#text"), pF(this, "RRNodeType", VD.Text), pF(this, "data"), this.data = ww
      }
      get textContent() {
        return this.data
      }
      set textContent(ww) {
        this.data = ww
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class ou extends Pu {
      constructor(ww) {
        super(), pF(this, "nodeType", 8), pF(this, "nodeName", "#comment"), pF(this, "RRNodeType", VD.Comment), pF(this, "data"), this.data = ww
      }
      get textContent() {
        return this.data
      }
      set textContent(ww) {
        this.data = ww
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Lu extends Pu {
      constructor(ww) {
        super(), pF(this, "nodeName", "#cdata-section"), pF(this, "nodeType", 4), pF(this, "RRNodeType", VD.CDATA), pF(this, "data"), this.data = ww
      }
      get textContent() {
        return this.data
      }
      set textContent(ww) {
        this.data = ww
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Ku {
      constructor(ww, Pw) {
        var Uw = this;
        if (pF(this, "onChange"), pF(this, "classes", []), pF(this, "add", (function() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            for (const Dw of Pw) {
              const ww = String(Dw);
              Uw.classes.indexOf(ww) >= 0 || Uw.classes.push(ww)
            }
            Uw.onChange && Uw.onChange(Uw.classes.join(" "))
          })), pF(this, "remove", (function() {
            for (var ww = arguments.length, Pw = new Array(ww), Fw = 0; Fw < ww; Fw++) Pw[Fw] = arguments[Fw];
            Uw.classes = Uw.classes.filter((ww => -1 === Pw.indexOf(ww))), Uw.onChange && Uw.onChange(Uw.classes.join(" "))
          })), ww) {
          const Pw = ww.trim().split(/\s+/);
          this.classes.push(...Pw)
        }
        this.onChange = Pw
      }
    }

    function tu(ww, Pw) {
      return Pw.parentNode && Pw.parentNode.removeChild(Pw), ww.lastChild ? (ww.lastChild.nextSibling = Pw, Pw.previousSibling = ww.lastChild) : (ww.firstChild = Pw, Pw.previousSibling = null), ww.lastChild = Pw, Pw.nextSibling = null, Pw.parentNode = ww, Pw.parentElement = ww, Pw.ownerDocument = ww.ownerDocument, Pw
    }

    function eu(ww, Pw, Uw) {
      if (!Uw) return tu(ww, Pw);
      if (Uw.parentNode !== ww) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Pw === Uw || (Pw.parentNode && Pw.parentNode.removeChild(Pw), Pw.previousSibling = Uw.previousSibling, Uw.previousSibling = Pw, Pw.nextSibling = Uw, Pw.previousSibling ? Pw.previousSibling.nextSibling = Pw : ww.firstChild = Pw, Pw.parentElement = ww, Pw.parentNode = ww, Pw.ownerDocument = ww.ownerDocument), Pw
    }

    function Qu(ww, Pw) {
      if (Pw.parentNode !== ww) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Pw.previousSibling ? Pw.previousSibling.nextSibling = Pw.nextSibling : ww.firstChild = Pw.nextSibling, Pw.nextSibling ? Pw.nextSibling.previousSibling = Pw.previousSibling : ww.lastChild = Pw.previousSibling, Pw.previousSibling = null, Pw.nextSibling = null, Pw.parentElement = null, Pw.parentNode = null, Pw
    }
    var hu = (ww => (ww[ww.PLACEHOLDER = 0] = "PLACEHOLDER", ww[ww.ELEMENT_NODE = 1] = "ELEMENT_NODE", ww[ww.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ww[ww.TEXT_NODE = 3] = "TEXT_NODE", ww[ww.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ww[ww.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ww[ww.ENTITY_NODE = 6] = "ENTITY_NODE", ww[ww.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ww[ww.COMMENT_NODE = 8] = "COMMENT_NODE", ww[ww.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ww[ww.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ww[ww.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ww))(hu || {});
    const Eu = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Zu = {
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
    let gu = null;

    function Wu(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pw.mirror || Pw.ownerDocument.mirror;
      ww = function(ww, Pw, Uw, Fw) {
          var Dw;
          Uw.afterAppend && !gu && (gu = new WeakSet, setTimeout((() => {
            gu = null
          }), 0));
          if (!au(ww, Pw)) {
            const uw = su(Pw, Uw.mirror, Fw);
            null == (Dw = ww.parentNode) || Dw.replaceChild(uw, ww), ww = uw
          }
          switch (Pw.RRNodeType) {
            case VD.Document:
              if (!Au(ww, Pw, Uw.mirror, Fw)) {
                const Dw = Fw.getMeta(Pw);
                Dw && (Uw.mirror.removeNodeFromMap(ww), ww.close(), ww.open(), Uw.mirror.add(ww, Dw), null == gu || gu.add(ww))
              }
              break;
            case VD.Element: {
              const Dw = ww,
                uw = Pw;
              switch (uw.tagName) {
                case "IFRAME": {
                  const Dw = ww.contentDocument;
                  if (!Dw) break;
                  Wu(Dw, Pw.contentDocument, Uw, Fw);
                  break
                }
              }
              uw.shadowRoot && (Dw.shadowRoot || Dw.attachShadow({
                  mode: "open"
                }), nu(Dw.shadowRoot, uw.shadowRoot, Uw, Fw)),
                function(ww, Pw, Uw) {
                  const Fw = ww.attributes,
                    Dw = Pw.attributes;
                  for (const jw in Dw) {
                    const Fw = Dw[jw],
                      pw = Uw.getMeta(Pw);
                    if ((null == pw ? void 0 : pw.isSVG) && Eu[jw]) ww.setAttributeNS(Eu[jw], jw, Fw);
                    else if ("CANVAS" === Pw.tagName && "rr_dataURL" === jw) {
                      const Pw = document.createElement("img");
                      Pw.src = Fw, Pw.onload = () => {
                        const Uw = ww.getContext("2d");
                        Uw && Uw.drawImage(Pw, 0, 0, Pw.width, Pw.height)
                      }
                    } else {
                      if ("IFRAME" === Pw.tagName && "srcdoc" === jw) continue;
                      try {
                        ww.setAttribute(jw, Fw)
                      } catch (uw) {
                        console.warn(uw)
                      }
                    }
                  }
                  for (const {
                      name: jw
                    }
                    of Array.from(Fw)) jw in Dw || ww.removeAttribute(jw);
                  Pw.scrollLeft && (ww.scrollLeft = Pw.scrollLeft), Pw.scrollTop && (ww.scrollTop = Pw.scrollTop)
                }(Dw, uw, Fw);
              break
            }
          }
          return ww
        }(ww, Pw, Uw, Fw), nu(ww, Pw, Uw, Fw),
        function(ww, Pw, Uw) {
          var Fw;
          switch (Pw.RRNodeType) {
            case VD.Document: {
              const ww = Pw.scrollData;
              ww && Uw.applyScroll(ww, !0);
              break
            }
            case VD.Element: {
              const Fw = ww,
                uw = Pw;
              switch (uw.scrollData && Uw.applyScroll(uw.scrollData, !0), uw.inputData && Uw.applyInput(uw.inputData), uw.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Pw = ww,
                    Uw = uw;
                  void 0 !== Uw.paused && (Uw.paused ? Pw.pause() : Pw.play()), void 0 !== Uw.muted && (Pw.muted = Uw.muted), void 0 !== Uw.volume && (Pw.volume = Uw.volume), void 0 !== Uw.currentTime && (Pw.currentTime = Uw.currentTime), void 0 !== Uw.playbackRate && (Pw.playbackRate = Uw.playbackRate), void 0 !== Uw.loop && (Pw.loop = Uw.loop);
                  break
                }
                case "CANVAS": {
                  const Dw = Pw;
                  if (null !== Dw.rr_dataURL) {
                    const ww = document.createElement("img");
                    ww.onload = () => {
                      const Pw = Fw.getContext("2d");
                      Pw && Pw.drawImage(ww, 0, 0, ww.width, ww.height)
                    }, ww.src = Dw.rr_dataURL
                  }
                  Dw.canvasMutations.forEach((Pw => Uw.applyCanvas(Pw.event, Pw.mutation, ww)));
                  break
                }
                case "STYLE": {
                  const ww = Fw.sheet;
                  ww && Pw.rules.forEach((Pw => Uw.applyStyleSheetMutation(Pw, ww)));
                  break
                }
                case "DIALOG": {
                  const ww = Fw,
                    Pw = uw,
                    Uw = ww.open,
                    jw = ww.matches("dialog:modal"),
                    pw = Pw.open,
                    ow = Pw.isModal,
                    Lw = jw !== ow,
                    Kw = Uw !== pw;
                  if ((Lw || Uw && Kw) && ww.close(), pw && (Kw || Lw)) try {
                    ow ? ww.showModal() : ww.show()
                  } catch (Dw) {
                    console.warn(Dw)
                  }
                  break
                }
              }
              break
            }
            case VD.Text:
            case VD.Comment:
            case VD.CDATA:
              ww.textContent !== Pw.data && (ww.textContent = Pw.data)
          }(null == gu ? void 0 : gu.has(ww)) && (gu.delete(ww), null == (Fw = Uw.afterAppend) || Fw.call(Uw, ww, Uw.mirror.getId(ww)))
        }(ww, Pw, Uw)
    }

    function nu(ww, Pw, Uw, Fw) {
      const Dw = Array.from(ww.childNodes),
        uw = Pw.childNodes;
      if (0 === Dw.length && 0 === uw.length) return;
      let jw, pw, ow = 0,
        Lw = Dw.length - 1,
        Kw = 0,
        tw = uw.length - 1,
        ew = Dw[ow],
        Qw = Dw[Lw],
        hw = uw[Kw],
        Ew = uw[tw];
      for (; ow <= Lw && Kw <= tw;)
        if (void 0 === ew) ew = Dw[++ow];
        else if (void 0 === Qw) Qw = Dw[--Lw];
      else if (Au(ew, hw, Uw.mirror, Fw)) ew = Dw[++ow], hw = uw[++Kw];
      else if (Au(Qw, Ew, Uw.mirror, Fw)) Qw = Dw[--Lw], Ew = uw[--tw];
      else if (Au(ew, Ew, Uw.mirror, Fw)) {
        try {
          ww.insertBefore(ew, Qw.nextSibling)
        } catch (Ww) {
          console.warn(Ww)
        }
        ew = Dw[++ow], Ew = uw[--tw]
      } else if (Au(Qw, hw, Uw.mirror, Fw)) {
        try {
          ww.insertBefore(Qw, ew)
        } catch (Ww) {
          console.warn(Ww)
        }
        Qw = Dw[--Lw], hw = uw[++Kw]
      } else {
        if (!jw) {
          jw = {};
          for (let ww = ow; ww <= Lw; ww++) {
            const Pw = Dw[ww];
            Pw && Uw.mirror.hasNode(Pw) && (jw[Uw.mirror.getId(Pw)] = ww)
          }
        }
        pw = jw[Fw.getId(hw)];
        const Pw = Dw[pw];
        if (void 0 !== pw && Pw && Au(Pw, hw, Uw.mirror, Fw)) {
          try {
            ww.insertBefore(Pw, ew)
          } catch (Ww) {
            console.warn(Ww)
          }
          Dw[pw] = void 0
        } else {
          const Pw = su(hw, Uw.mirror, Fw);
          "#document" === ww.nodeName && ew && (Pw.nodeType === Pw.DOCUMENT_TYPE_NODE && ew.nodeType === ew.DOCUMENT_TYPE_NODE || Pw.nodeType === Pw.ELEMENT_NODE && ew.nodeType === ew.ELEMENT_NODE) && (ww.removeChild(ew), Uw.mirror.removeNodeFromMap(ew), ew = Dw[++ow]);
          try {
            ww.insertBefore(Pw, ew || null)
          } catch (Ww) {
            console.warn(Ww)
          }
        }
        hw = uw[++Kw]
      }
      if (ow > Lw) {
        const Pw = uw[tw + 1];
        let Dw = null;
        for (Pw && (Dw = Uw.mirror.Qy(Fw.getId(Pw))); Kw <= tw; ++Kw) {
          const Pw = su(uw[Kw], Uw.mirror, Fw);
          try {
            ww.insertBefore(Pw, Dw)
          } catch (Ww) {
            console.warn(Ww)
          }
        }
      } else if (Kw > tw)
        for (; ow <= Lw; ow++) {
          const Pw = Dw[ow];
          if (Pw && Pw.parentNode === ww) try {
            ww.removeChild(Pw), Uw.mirror.removeNodeFromMap(Pw)
          } catch (Ww) {
            console.warn(Ww)
          }
        }
      let Zw = ww.firstChild,
        gw = Pw.firstChild;
      for (; null !== Zw && null !== gw;) Wu(Zw, gw, Uw, Fw), Zw = Zw.nextSibling, gw = gw.nextSibling
    }

    function su(ww, Pw, Uw) {
      const Fw = Uw.getId(ww),
        Dw = Uw.getMeta(ww);
      let uw = null;
      if (Fw > -1 && (uw = Pw.Qy(Fw)), null !== uw && au(uw, ww)) return uw;
      switch (ww.RRNodeType) {
        case VD.Document:
          uw = new Document;
          break;
        case VD.DocumentType:
          uw = document.implementation.createDocumentType(ww.name, ww.publicId, ww.systemId);
          break;
        case VD.Element: {
          let Pw = ww.tagName.toLowerCase();
          Pw = Zu[Pw] || Pw, uw = Dw && "isSVG" in Dw && (null == Dw ? void 0 : Dw.isSVG) ? document.createElementNS(Eu.svg, Pw) : document.createElement(ww.tagName);
          break
        }
        case VD.Text:
          uw = document.createTextNode(ww.data);
          break;
        case VD.Comment:
          uw = document.createComment(ww.data);
          break;
        case VD.CDATA:
          uw = document.createCDATASection(ww.data)
      }
      Dw && Pw.add(uw, {
        ...Dw
      });
      try {
        null == gu || gu.add(uw)
      } catch (jw) {}
      return uw
    }

    function au(ww, Pw) {
      return ww.nodeType === Pw.nodeType && (ww.nodeType !== ww.ELEMENT_NODE || ww.tagName.toUpperCase() === Pw.tagName)
    }

    function Au(ww, Pw, Uw, Fw) {
      const Dw = Uw.getId(ww),
        uw = Fw.getId(Pw);
      return -1 !== Dw && Dw === uw && au(ww, Pw)
    }
    class lu extends Uu {
      constructor(ww) {
        super(), pF(this, "UNSERIALIZED_STARTING_ID", -2), pF(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), pF(this, "mirror", new xu), pF(this, "scrollData", null), ww && (this.mirror = ww)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ww, Pw, Uw) {
        return new lu
      }
      createDocumentType(ww, Pw, Uw) {
        const Fw = new du(ww, Pw, Uw);
        return Fw.ownerDocument = this, Fw
      }
      createElement(ww) {
        const Pw = ww.toUpperCase();
        let Uw;
        switch (Pw) {
          case "AUDIO":
          case "VIDEO":
            Uw = new qu(Pw);
            break;
          case "IFRAME":
            Uw = new Bu(Pw, this.mirror);
            break;
          case "CANVAS":
            Uw = new mu(Pw);
            break;
          case "STYLE":
            Uw = new fu(Pw);
            break;
          case "DIALOG":
            Uw = new Mu(Pw);
            break;
          default:
            Uw = new Hu(Pw)
        }
        return Uw.ownerDocument = this, Uw
      }
      createComment(ww) {
        const Pw = new Yu(ww);
        return Pw.ownerDocument = this, Pw
      }
      createCDATASection(ww) {
        const Pw = new Su(ww);
        return Pw.ownerDocument = this, Pw
      }
      createTextNode(ww) {
        const Pw = new zu(ww);
        return Pw.ownerDocument = this, Pw
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const du = Fu;
    class Hu extends Du {
      constructor() {
        super(...arguments), pF(this, "inputData", null), pF(this, "scrollData", null)
      }
    }
    class qu extends uu {}
    class Mu extends ju {}
    class mu extends Hu {
      constructor() {
        super(...arguments), pF(this, "rr_dataURL", null), pF(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class fu extends Hu {
      constructor() {
        super(...arguments), pF(this, "rules", [])
      }
    }
    class Bu extends Hu {
      constructor(ww, Pw) {
        super(ww), pF(this, "contentDocument", new lu), this.contentDocument.mirror = Pw
      }
    }
    const zu = pu,
      Yu = ou,
      Su = Lu;

    function iu(ww, Pw, Uw, Fw) {
      let Dw;
      switch (ww.nodeType) {
        case hu.DOCUMENT_NODE:
          Fw && "IFRAME" === Fw.nodeName ? Dw = Fw.contentDocument : (Dw = Pw, Dw.compatMode = ww.compatMode);
          break;
        case hu.DOCUMENT_TYPE_NODE: {
          const Uw = ww;
          Dw = Pw.createDocumentType(Uw.name, Uw.publicId, Uw.systemId);
          break
        }
        case hu.ELEMENT_NODE: {
          const Uw = ww,
            Fw = (uw = Uw) instanceof HTMLFormElement ? "FORM" : uw.tagName.toUpperCase();
          Dw = Pw.createElement(Fw);
          const jw = Dw;
          for (const {
              name: ww,
              value: Pw
            }
            of Array.from(Uw.attributes)) jw.attributes[ww] = Pw;
          Uw.scrollLeft && (jw.scrollLeft = Uw.scrollLeft), Uw.scrollTop && (jw.scrollTop = Uw.scrollTop);
          break
        }
        case hu.TEXT_NODE:
          Dw = Pw.createTextNode(ww.textContent || "");
          break;
        case hu.CDATA_SECTION_NODE:
          Dw = Pw.createCDATASection(ww.data);
          break;
        case hu.COMMENT_NODE:
          Dw = Pw.createComment(ww.textContent || "");
          break;
        case hu.DOCUMENT_FRAGMENT_NODE:
          Dw = Fw.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var uw;
      let jw = Uw.getMeta(ww);
      return Pw instanceof lu && (jw || (jw = Gu(Dw, Pw.unserializedId), Uw.add(ww, jw)), Pw.mirror.add(Dw, {
        ...jw
      })), Dw
    }

    function ku(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new KF,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new lu;
      return function ww(Fw, Dw) {
        const uw = iu(Fw, Uw, Pw, Dw);
        if (null !== uw)
          if ("IFRAME" !== (null == Dw ? void 0 : Dw.nodeName) && Fw.nodeType !== hu.DOCUMENT_FRAGMENT_NODE && (null == Dw || Dw.appendChild(uw), uw.parentNode = Dw, uw.parentElement = Dw), "IFRAME" === Fw.nodeName) {
            const Pw = Fw.contentDocument;
            Pw && ww(Pw, uw)
          } else Fw.nodeType !== hu.DOCUMENT_NODE && Fw.nodeType !== hu.ELEMENT_NODE && Fw.nodeType !== hu.DOCUMENT_FRAGMENT_NODE || (Fw.nodeType === hu.ELEMENT_NODE && Fw.shadowRoot && ww(Fw.shadowRoot, uw), Fw.childNodes.forEach((Pw => ww(Pw, uw))))
      }(ww, null), Uw
    }
    class xu {
      constructor() {
        pF(this, "idNodeMap", new Map), pF(this, "nodeMetaMap", new WeakMap)
      }
      getId(ww) {
        var Pw;
        if (!ww) return -1;
        return (null == (Pw = this.getMeta(ww)) ? void 0 : Pw.id) ?? -1
      }
      Qy(ww) {
        return this.idNodeMap.get(ww) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ww) {
        return this.nodeMetaMap.get(ww) || null
      }
      removeNodeFromMap(ww) {
        const Pw = this.getId(ww);
        this.idNodeMap.delete(Pw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
      }
      has(ww) {
        return this.idNodeMap.has(ww)
      }
      hasNode(ww) {
        return this.nodeMetaMap.has(ww)
      }
      add(ww, Pw) {
        const Uw = Pw.id;
        this.idNodeMap.set(Uw, ww), this.nodeMetaMap.set(ww, Pw)
      }
      replace(ww, Pw) {
        const Uw = this.Qy(ww);
        if (Uw) {
          const ww = this.nodeMetaMap.get(Uw);
          ww && this.nodeMetaMap.set(Pw, ww)
        }
        this.idNodeMap.set(ww, Pw)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Gu(ww, Pw) {
      switch (ww.RRNodeType) {
        case VD.Document:
          return {
            id: Pw, type: ww.RRNodeType, childNodes: []
          };
        case VD.DocumentType: {
          const Uw = ww;
          return {
            id: Pw,
            type: ww.RRNodeType,
            name: Uw.name,
            publicId: Uw.publicId,
            systemId: Uw.systemId
          }
        }
        case VD.Element:
          return {
            id: Pw, type: ww.RRNodeType, tagName: ww.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case VD.Text:
        case VD.Comment:
          return {
            id: Pw, type: ww.RRNodeType, textContent: ww.textContent || ""
          };
        case VD.CDATA:
          return {
            id: Pw, type: ww.RRNodeType, textContent: ""
          }
      }
    }
    const vu = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Cu = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      yu = {},
      Ru = {};

    function Ou(ww) {
      if (yu[ww]) return yu[ww];
      const Pw = globalThis[ww],
        Uw = Pw.prototype,
        Fw = ww in vu ? vu[ww] : void 0,
        Dw = Boolean(Fw && Fw.every((ww => {
          var Pw, Fw;
          return Boolean(null == (Fw = null == (Pw = Object.getOwnPropertyDescriptor(Uw, ww)) ? void 0 : Pw.get) ? void 0 : Fw.toString().includes("[native code]"))
        }))),
        uw = ww in Cu ? Cu[ww] : void 0,
        jw = Boolean(uw && uw.every((ww => {
          var Pw;
          return "function" === typeof Uw[ww] && (null == (Pw = Uw[ww]) ? void 0 : Pw.toString().includes("[native code]"))
        })));
      if (Dw && jw && !globalThis.Zone) return yu[ww] = Pw.prototype, Pw.prototype;
      try {
        const Fw = document.createElement("iframe");
        Fw.style.display = "none", document.body.appendChild(Fw);
        const Dw = Fw.contentWindow;
        if (!Dw) return Pw.prototype;
        const uw = Dw[ww].prototype;
        if (!uw) return Fw.remove(), Uw;
        const jw = navigator.userAgent;
        return jw.includes("Safari") && !jw.includes("Chrome") ? (Fw.classList.add("rr-block"), Fw.setAttribute("__rrwebUntaintedMutationObserver", ""), Ru[ww] = () => Fw.remove()) : Fw.remove(), yu[ww] = uw
      } catch {
        return Uw
      }
    }
    const cu = {};

    function Tu(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = null == (Fw = cu[ww]) ? void 0 : Fw[Uw];
      if (uw) return uw.call(Pw);
      const jw = Ou(ww),
        pw = null == (Dw = Object.getOwnPropertyDescriptor(jw, Uw)) ? void 0 : Dw.get;
      return pw ? ((cu[ww] || (cu[ww] = {}))[Uw] = pw, pw.call(Pw)) : Pw[Uw]
    }
    const Ju = {};

    function Vu(ww, Pw, Uw) {
      const Fw = `${ww}.${String(Uw)}`;
      if (Ju[Fw]) return Ju[Fw].bind(Pw);
      const Dw = Ou(ww)[Uw];
      return "function" !== typeof Dw ? Pw[Uw] : (Ju[Fw] = Dw, Dw.bind(Pw))
    }

    function ru() {
      return [Ou("MutationObserver").constructor, Ru.MutationObserver ?? (() => {})]
    }
    let Iu = Date.now;

    function Xu(ww, Pw, Uw) {
      try {
        if (!(Pw in ww)) return () => {};
        const Fw = ww[Pw],
          Dw = Uw(Fw);
        return "function" === typeof Dw && (Dw.prototype = Dw.prototype || {}, Object.defineProperties(Dw, {
          __rrweb_original__: {
            enumerable: !1,
            value: Fw
          }
        })), ww[Pw] = Dw, () => {
          ww[Pw] = Fw
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Iu = () => (new Date).getTime());
    const Nu = {
      ownerDocument: function(ww) {
        return Tu("Node", ww, "ownerDocument")
      },
      childNodes: function(ww) {
        return Tu("Node", ww, "childNodes")
      },
      parentNode: function(ww) {
        return Tu("Node", ww, "parentNode")
      },
      parentElement: function(ww) {
        return Tu("Node", ww, "parentElement")
      },
      textContent: function(ww) {
        return Tu("Node", ww, "textContent")
      },
      firstChild: function(ww) {
        return Tu("Node", ww, "firstChild")
      },
      lastChild: function(ww) {
        return Tu("Node", ww, "lastChild")
      },
      nextSibling: function(ww) {
        return Tu("Node", ww, "nextSibling")
      },
      previousSibling: function(ww) {
        return Tu("Node", ww, "previousSibling")
      },
      contains: function(ww, Pw) {
        return Vu("Node", ww, "contains")(Pw)
      },
      getRootNode: function(ww) {
        return Vu("Node", ww, "getRootNode")()
      },
      host: function(ww) {
        return ww && "host" in ww ? Tu("ShadowRoot", ww, "host") : null
      },
      styleSheets: function(ww) {
        return ww.styleSheets
      },
      shadowRoot: function(ww) {
        return ww && "shadowRoot" in ww ? Tu("Element", ww, "shadowRoot") : null
      },
      querySelector: function(ww, Pw) {
        return Tu("Element", ww, "querySelector")(Pw)
      },
      querySelectorAll: function(ww, Pw) {
        return Tu("Element", ww, "querySelectorAll")(Pw)
      },
      nowTimestamp: Iu,
      mutationObserverCtor: ru,
      patch: Xu
    };

    function bu(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Fw = {
        capture: !0,
        passive: !0
      };
      return Uw.addEventListener(ww, Pw, Fw), () => Uw.removeEventListener(ww, Pw, Fw)
    }
    const wj = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Pj = {
      map: {},
      getId: () => (console.error(wj), -1),
      Qy: () => (console.error(wj), null),
      removeNodeFromMap() {
        console.error(wj)
      },
      has: () => (console.error(wj), !1),
      reset() {
        console.error(wj)
      }
    };

    function Uj(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Fw = null,
        Dw = 0;
      return function() {
        for (var uw = arguments.length, jw = new Array(uw), pw = 0; pw < uw; pw++) jw[pw] = arguments[pw];
        const ow = Date.now();
        Dw || !1 !== Uw.leading || (Dw = ow);
        const Lw = Pw - (ow - Dw),
          Kw = this;
        Lw <= 0 || Lw > Pw ? (Fw && (clearTimeout(Fw), Fw = null), Dw = ow, ww.apply(Kw, jw)) : Fw || !1 === Uw.trailing || (Fw = setTimeout((() => {
          Dw = !1 === Uw.leading ? 0 : Date.now(), Fw = null, ww.apply(Kw, jw)
        }), Lw))
      }
    }

    function Fj(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const uw = Dw.Object.getOwnPropertyDescriptor(ww, Pw);
      return Dw.Object.defineProperty(ww, Pw, Fw ? Uw : {
        set(ww) {
          setTimeout((() => {
            Uw.set.call(this, ww)
          }), 0), uw && uw.set && uw.set.call(this, ww)
        }
      }), () => Fj(ww, Pw, uw || {}, !0)
    }

    function Dj(ww) {
      var Pw, Uw, Fw, Dw;
      const uw = ww.document;
      return {
        left: uw.scrollingElement ? uw.scrollingElement.scrollLeft : void 0 !== ww.pageXOffset ? ww.pageXOffset : uw.documentElement.scrollLeft || (null == uw ? void 0 : uw.body) && (null == (Pw = Nu.parentElement(uw.body)) ? void 0 : Pw.scrollLeft) || (null == (Uw = null == uw ? void 0 : uw.body) ? void 0 : Uw.scrollLeft) || 0,
        top: uw.scrollingElement ? uw.scrollingElement.scrollTop : void 0 !== ww.pageYOffset ? ww.pageYOffset : (null == uw ? void 0 : uw.documentElement.scrollTop) || (null == uw ? void 0 : uw.body) && (null == (Fw = Nu.parentElement(uw.body)) ? void 0 : Fw.scrollTop) || (null == (Dw = null == uw ? void 0 : uw.body) ? void 0 : Dw.scrollTop) || 0
      }
    }

    function uj() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function jj() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function pj(ww) {
      if (!ww) return null;
      return ww.nodeType === ww.ELEMENT_NODE ? ww : Nu.parentElement(ww)
    }

    function oj(ww, Pw, Uw, Fw) {
      if (!ww) return !1;
      const Dw = pj(ww);
      if (!Dw) return !1;
      try {
        if ("string" === typeof Pw) {
          if (Dw.classList.contains(Pw)) return !0;
          if (Fw && null !== Dw.closest("." + Pw)) return !0
        } else if (DP(Dw, Pw, Fw)) return !0
      } catch (uw) {}
      if (Uw) {
        if (Dw.matches(Uw)) return !0;
        if (Fw && null !== Dw.closest(Uw)) return !0
      }
      return !1
    }

    function Lj(ww, Pw) {
      return -1 !== Pw.getId(ww)
    }

    function Kj(ww, Pw, Uw) {
      return !("TITLE" !== ww.tagName || !Uw.headTitleMutations) || -2 === Pw.getId(ww)
    }

    function tj(ww, Pw) {
      if (aw(ww)) return !1;
      const Uw = Pw.getId(ww);
      if (!Pw.has(Uw)) return !0;
      const Fw = Nu.parentNode(ww);
      return (!Fw || Fw.nodeType !== ww.DOCUMENT_NODE) && (!Fw || tj(Fw, Pw))
    }

    function ej(ww) {
      return Boolean(ww.changedTouches)
    }

    function Qj() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ww && !ww.NodeList.prototype.forEach && (ww.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ww && !ww.DOMTokenList.prototype.forEach && (ww.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function hj(ww) {
      const Pw = {},
        Uw = (ww, Uw) => {
          const Fw = {
            value: ww,
            parent: Uw,
            children: []
          };
          return Pw[ww.node.id] = Fw, Fw
        },
        Fw = [];
      for (const Dw of ww) {
        const {
          nextId: ww,
          parentId: uw
        } = Dw;
        if (ww && ww in Pw) {
          const uw = Pw[ww];
          if (uw.parent) {
            const ww = uw.parent.children.indexOf(uw);
            uw.parent.children.splice(ww, 0, Uw(Dw, uw.parent))
          } else {
            const ww = Fw.indexOf(uw);
            Fw.splice(ww, 0, Uw(Dw, null))
          }
        } else if (uw in Pw) {
          const ww = Pw[uw];
          ww.children.push(Uw(Dw, ww))
        } else Fw.push(Uw(Dw, null))
      }
      return Fw
    }

    function Ej(ww, Pw) {
      Pw(ww.value);
      for (let Uw = ww.children.length - 1; Uw >= 0; Uw--) Ej(ww.children[Uw], Pw)
    }

    function Zj(ww, Pw) {
      return Boolean("IFRAME" === ww.nodeName && Pw.getMeta(ww))
    }

    function gj(ww, Pw) {
      return Boolean("LINK" === ww.nodeName && ww.nodeType === ww.ELEMENT_NODE && ww.getAttribute && "stylesheet" === ww.getAttribute("rel") && Pw.getMeta(ww))
    }

    function Wj(ww, Pw) {
      var Uw, Fw;
      const Dw = null == (Fw = null == (Uw = ww.ownerDocument) ? void 0 : Uw.defaultView) ? void 0 : Fw.frameElement;
      if (!Dw || Dw === Pw) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const uw = Dw.getBoundingClientRect(),
        jw = Wj(Dw, Pw),
        pw = uw.height / Dw.clientHeight;
      return {
        x: uw.x * jw.relativeScale + jw.x,
        y: uw.y * jw.relativeScale + jw.y,
        relativeScale: pw,
        absoluteScale: jw.absoluteScale * pw
      }
    }

    function nj(ww) {
      return !!ww && (ww instanceof Pu && "shadowRoot" in ww ? Boolean(ww.shadowRoot) : Boolean(Nu.shadowRoot(ww)))
    }

    function sj(ww, Pw) {
      const Uw = null == ww ? void 0 : ww[Pw[0]];
      return Uw ? 1 === Pw.length ? Uw : sj(Uw.cssRules, Pw.slice(1)) : null
    }

    function aj(ww) {
      const Pw = [...ww],
        Uw = Pw.pop();
      return {
        positions: Pw,
        index: Uw
      }
    }

    function Aj(ww) {
      const Pw = new Set,
        Uw = [];
      for (let Fw = ww.length; Fw--;) {
        const Dw = ww[Fw];
        Pw.has(Dw.id) || (Uw.push(Dw), Pw.add(Dw.id))
      }
      return Uw
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Pj = new Proxy(Pj, {
      get: (ww, Pw, Uw) => ("map" === Pw && console.error(wj), Reflect.get(ww, Pw, Uw))
    }));
    class lj {
      constructor() {
        uw(this, "id", 1), uw(this, "styleIDMap", new WeakMap), uw(this, "idStyleMap", new Map)
      }
      getId(ww) {
        return this.styleIDMap.get(ww) ?? -1
      }
      has(ww) {
        return this.styleIDMap.has(ww)
      }
      add(ww, Pw) {
        if (this.has(ww)) return this.getId(ww);
        let Uw;
        return Uw = void 0 === Pw ? this.id++ : Pw, this.styleIDMap.set(ww, Uw), this.idStyleMap.set(Uw, ww), Uw
      }
      getStyle(ww) {
        return this.idStyleMap.get(ww) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function dj(ww) {
      var Pw;
      let Uw = null;
      return "getRootNode" in ww && (null == (Pw = Nu.getRootNode(ww)) ? void 0 : Pw.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Nu.host(Nu.getRootNode(ww)) && (Uw = Nu.host(Nu.getRootNode(ww))), Uw
    }

    function Hj(ww) {
      let Pw, Uw = ww;
      for (; Pw = dj(Uw);) Uw = Pw;
      return Uw
    }

    function qj(ww) {
      const Pw = Nu.ownerDocument(ww);
      if (!Pw) return !1;
      const Uw = Hj(ww);
      return Nu.contains(Pw, Uw)
    }

    function Mj(ww) {
      const Pw = Nu.ownerDocument(ww);
      return !!Pw && (Nu.contains(Pw, ww) || qj(ww))
    }
    Symbol.toStringTag;
    var mj = (ww => (ww[ww.DomContentLoaded = 0] = "DomContentLoaded", ww[ww.Load = 1] = "Load", ww[ww.FullSnapshot = 2] = "FullSnapshot", ww[ww.IncrementalSnapshot = 3] = "IncrementalSnapshot", ww[ww.Meta = 4] = "Meta", ww[ww.Custom = 5] = "Custom", ww[ww.Plugin = 6] = "Plugin", ww[ww.Asset = 7] = "Asset", ww))(mj || {}),
      fj = (ww => (ww[ww.Mutation = 0] = "Mutation", ww[ww.MouseMove = 1] = "MouseMove", ww[ww.MouseInteraction = 2] = "MouseInteraction", ww[ww.Scroll = 3] = "Scroll", ww[ww.ViewportResize = 4] = "ViewportResize", ww[ww.Input = 5] = "Input", ww[ww.TouchMove = 6] = "TouchMove", ww[ww.MediaInteraction = 7] = "MediaInteraction", ww[ww.StyleSheetRule = 8] = "StyleSheetRule", ww[ww.CanvasMutation = 9] = "CanvasMutation", ww[ww.Font = 10] = "Font", ww[ww.Log = 11] = "Log", ww[ww.Drag = 12] = "Drag", ww[ww.StyleDeclaration = 13] = "StyleDeclaration", ww[ww.Selection = 14] = "Selection", ww[ww.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ww[ww.CustomElement = 16] = "CustomElement", ww))(fj || {}),
      Bj = (ww => (ww[ww.MouseUp = 0] = "MouseUp", ww[ww.MouseDown = 1] = "MouseDown", ww[ww.Click = 2] = "Click", ww[ww.ContextMenu = 3] = "ContextMenu", ww[ww.DblClick = 4] = "DblClick", ww[ww.Focus = 5] = "Focus", ww[ww.Blur = 6] = "Blur", ww[ww.TouchStart = 7] = "TouchStart", ww[ww.TouchMove_Departed = 8] = "TouchMove_Departed", ww[ww.TouchEnd = 9] = "TouchEnd", ww[ww.TouchCancel = 10] = "TouchCancel", ww))(Bj || {}),
      zj = (ww => (ww[ww.Mouse = 0] = "Mouse", ww[ww.Pen = 1] = "Pen", ww[ww.Touch = 2] = "Touch", ww))(zj || {}),
      Yj = (ww => (ww[ww["2D"] = 0] = "2D", ww[ww.WebGL = 1] = "WebGL", ww[ww.WebGL2 = 2] = "WebGL2", ww))(Yj || {}),
      Sj = (ww => (ww[ww.Play = 0] = "Play", ww[ww.Pause = 1] = "Pause", ww[ww.Seeked = 2] = "Seeked", ww[ww.VolumeChange = 3] = "VolumeChange", ww[ww.RateChange = 4] = "RateChange", ww))(Sj || {}),
      ij = (ww => (ww.Start = "start", ww.Pause = "pause", ww.Resume = "resume", ww.Resize = "resize", ww.Finish = "finish", ww.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ww.LoadStylesheetStart = "load-stylesheet-start", ww.LoadStylesheetEnd = "load-stylesheet-end", ww.SkipStart = "skip-start", ww.SkipEnd = "skip-end", ww.MouseInteraction = "mouse-interaction", ww.EventCast = "event-cast", ww.CustomEvent = "custom-event", ww.Flush = "flush", ww.StateChange = "state-change", ww.PlayBack = "play-back", ww.Destroy = "destroy", ww))(ij || {}),
      kj = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(kj || {});
    const xj = (ww, Pw) => `${ww}@${Pw}`;
    class Gj {
      constructor() {
        uw(this, "frozen", !1), uw(this, "locked", !1), uw(this, "texts", []), uw(this, "attributes", []), uw(this, "attributeMap", new WeakMap), uw(this, "removes", []), uw(this, "mapRemoves", []), uw(this, "movedMap", {}), uw(this, "addedSet", new Set), uw(this, "movedSet", new Set), uw(this, "droppedSet", new Set), uw(this, "removesSubTreeCache", new Set), uw(this, "mutationCb"), uw(this, "blockClass"), uw(this, "blockSelector"), uw(this, "maskTextClass"), uw(this, "maskTextSelector"), uw(this, "inlineStylesheet"), uw(this, "maskInputOptions"), uw(this, "maskTextFn"), uw(this, "maskInputFn"), uw(this, "keepIframeSrcFn"), uw(this, "recordCanvas"), uw(this, "inlineImages"), uw(this, "slimDOMOptions"), uw(this, "dataURLOptions"), uw(this, "doc"), uw(this, "mirror"), uw(this, "iframeManager"), uw(this, "stylesheetManager"), uw(this, "shadowDomManager"), uw(this, "canvasManager"), uw(this, "processedNodeManager"), uw(this, "unattachedDoc"), uw(this, "processMutations", (ww => {
          ww.forEach(this.processMutation), this.emit()
        })), uw(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ww = [],
            Pw = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const tw of this.movedSet) {
            const ww = Nu.parentNode(tw);
            this.removesSubTreeCache.has(ww) && !this.movedSet.has(ww) || this.addedSet.add(tw)
          }
          let Uw = null,
            Fw = null,
            Dw = -1,
            uw = null,
            jw = !1;
          const pw = new Set,
            ow = this.addedSet.values();
          let Lw = ow.next();
          for (; this.addedSet.size;) {
            if (null !== Uw && this.addedSet.has(Nu.previousSibling(Uw))) uw = Uw, Uw = Nu.previousSibling(Uw);
            else {
              for (this.addedSet.has(Lw.value) || (Lw = ow.next()), Uw = Lw.value; Fw = Nu.parentNode(Uw), this.addedSet.has(Fw);) Uw = Fw;
              if (pw.has(Fw)) Fw = null;
              else if (Fw) {
                if (Mj(Fw) ? (jw = Cj(this.droppedSet, Fw) || this.removesSubTreeCache.has(Fw), jw && Cj(this.movedSet, Uw) && (jw = !1)) : jw = !0, this.addedSet.has(Nu.lastChild(Fw))) Uw = Nu.lastChild(Fw), uw = null;
                else
                  for (; uw = Nu.nextSibling(Uw), this.addedSet.has(uw);) Uw = uw;
                if (Dw = aw(Fw) ? this.mirror.getId(dj(Uw)) : this.mirror.getId(Fw), -1 === Dw && Fw.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ww = Nu.host(Fw);
                  Dw = this.mirror.getId(ww)
                }
              }
            }
            if (this.addedSet.delete(Uw), !Fw || -1 === Dw) {
              pw.add(Uw);
              continue
            }
            if (jw) {
              this.droppedSet.add(Uw);
              continue
            }
            let Kw = !1;
            if (Uw.nodeType === Node.TEXT_NODE) {
              const ww = Fw.tagName;
              if ("TEXTAREA" === ww) continue;
              "STYLE" === ww && Pw.has(Dw) && (Kw = !0)
            }
            let tw = uw ? this.mirror.getId(uw) : null;
            for (; - 2 === tw;) uw = uw && Nu.nextSibling(uw), tw = uw && this.mirror.getId(uw);
            if (-1 === tw) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", uw), Uw = null;
              continue
            }
            const ew = LP(Uw, {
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
              onSerialize: ww => {
                Zj(ww, this.mirror) && this.iframeManager.addIframe(ww), gj(ww, this.mirror) && this.stylesheetManager.trackLinkElement(ww), nj(Uw) && this.shadowDomManager.addShadowRoot(Nu.shadowRoot(Uw), this.doc)
              },
              onIframeLoad: (ww, Pw) => {
                this.iframeManager.attachIframe(ww, Pw), this.shadowDomManager.observeAttachShadow(ww)
              },
              onStylesheetLoad: (ww, Pw) => {
                this.stylesheetManager.attachLinkElement(ww, Pw)
              },
              cssCaptured: Kw
            });
            ew && (ww.push({
              parentId: Dw,
              nextId: tw,
              node: ew
            }), Pw.add(ew.id))
          }
          const Kw = {
            texts: this.texts.map((ww => {
              const Pw = ww.node,
                Uw = Nu.parentNode(Pw);
              return Uw && "TEXTAREA" === Uw.tagName && this.genTextAreaValueMutation(Uw), {
                id: this.mirror.getId(Pw),
                value: ww.value
              }
            })).filter((ww => !Pw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
            attributes: this.attributes.map((ww => {
              const {
                attributes: Pw
              } = ww;
              if ("string" === typeof Pw.style) {
                const Uw = JSON.stringify(ww.styleDiff),
                  Fw = JSON.stringify(ww._unchangedStyles);
                Uw.length < Pw.style.length && (Uw + Fw).split("var(").length === Pw.style.split("var(").length && (Pw.style = ww.styleDiff)
              }
              return {
                id: this.mirror.getId(ww.node),
                attributes: Pw
              }
            })).filter((ww => !Pw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
            removes: this.removes,
            adds: ww
          };
          (Kw.texts.length || Kw.attributes.length || Kw.removes.length || Kw.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Kw))
        })), uw(this, "genTextAreaValueMutation", (ww => {
          let Pw = this.attributeMap.get(ww);
          Pw || (Pw = {
            node: ww,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Pw), this.attributeMap.set(ww, Pw));
          const Uw = Array.from(Nu.childNodes(ww), (ww => Nu.textContent(ww) || "")).join("");
          Pw.attributes.value = Mw({
            element: ww,
            maskInputOptions: this.maskInputOptions,
            tagName: ww.tagName,
            type: Bw(ww),
            value: Uw,
            maskInputFn: this.maskInputFn
          })
        })), uw(this, "processMutation", (ww => {
          if (!Kj(ww.target, this.mirror, this.slimDOMOptions)) switch (ww.type) {
            case "characterData": {
              const Pw = Nu.textContent(ww.target);
              oj(ww.target, this.blockClass, this.blockSelector, !1) || Pw === ww.oldValue || this.texts.push({
                value: uP(ww.target, this.maskTextClass, this.maskTextSelector, !0) && Pw ? this.maskTextFn ? this.maskTextFn(Pw, pj(ww.target)) : Pw.replace(/[\S]/g, "*") : Pw,
                node: ww.target
              });
              break
            }
            case "attributes": {
              const Uw = ww.target,
                Fw = mw(Uw.tagName);
              let Dw = ww.attributeName,
                uw = ww.target.getAttribute(Dw);
              if ("value" === Dw) {
                const ww = Bw(Uw);
                uw = Mw({
                  element: Uw,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Uw.tagName,
                  type: ww,
                  value: uw,
                  maskInputFn: this.maskInputFn
                })
              }
              if (oj(ww.target, this.blockClass, this.blockSelector, !1) || uw === ww.oldValue) return;
              let jw = this.attributeMap.get(ww.target);
              if ("iframe" === Fw && "src" === Dw && !this.keepIframeSrcFn(uw)) {
                if (Uw.contentDocument) return;
                Dw = "rr_src"
              }
              if (jw || (jw = {
                  node: ww.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(jw), this.attributeMap.set(ww.target, jw)), "type" === Dw && "input" === Fw && "password" === (ww.oldValue || "").toLowerCase() && Uw.setAttribute("data-rr-is-password", "true"), !FP(Fw, Dw))
                if (jw.attributes[Dw] = UP(this.doc, Fw, mw(Dw), uw), "style" === Dw) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Pw) {
                    this.unattachedDoc = this.doc
                  }
                  const Fw = this.unattachedDoc.createElement("span");
                  ww.oldValue && Fw.setAttribute("style", ww.oldValue);
                  for (const ww of Array.from(Uw.style)) {
                    const Pw = Uw.style.getPropertyValue(ww),
                      Dw = Uw.style.getPropertyPriority(ww);
                    Pw !== Fw.style.getPropertyValue(ww) || Dw !== Fw.style.getPropertyPriority(ww) ? jw.styleDiff[ww] = "" === Dw ? Pw : [Pw, Dw] : jw._unchangedStyles[ww] = [Pw, Dw]
                  }
                  for (const ww of Array.from(Fw.style)) "" === Uw.style.getPropertyValue(ww) && (jw.styleDiff[ww] = !1)
                } else "open" === Dw && "DIALOG" === Uw.tagName && (Uw.matches("dialog:modal") ? jw.attributes.rr_open_mode = "modal" : jw.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (oj(ww.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ww.target.tagName) return void this.genTextAreaValueMutation(ww.target);
              ww.addedNodes.forEach((Pw => this.genAdds(Pw, ww.target))), ww.removedNodes.forEach((Pw => {
                const Uw = this.mirror.getId(Pw),
                  Fw = aw(ww.target) ? this.mirror.getId(Nu.host(ww.target)) : this.mirror.getId(ww.target);
                oj(ww.target, this.blockClass, this.blockSelector, !1) || Kj(Pw, this.mirror, this.slimDOMOptions) || !Lj(Pw, this.mirror) || (this.addedSet.has(Pw) ? (vj(this.addedSet, Pw), this.droppedSet.add(Pw)) : this.addedSet.has(ww.target) && -1 === Uw || tj(ww.target, this.mirror) || (this.movedSet.has(Pw) && this.movedMap[xj(Uw, Fw)] ? vj(this.movedSet, Pw) : (this.removes.push({
                  parentId: Fw,
                  id: Uw,
                  isShadow: !(!aw(ww.target) || !Aw(ww.target)) || void 0
                }), function(ww, Pw) {
                  const Uw = [ww];
                  for (; Uw.length;) {
                    const ww = Uw.pop();
                    Pw.has(ww) || (Pw.add(ww), Nu.childNodes(ww).forEach((ww => Uw.push(ww))))
                  }
                }(Pw, this.removesSubTreeCache))), this.mapRemoves.push(Pw))
              }))
          }
        })), uw(this, "genAdds", ((ww, Pw) => {
          if (!this.processedNodeManager.inOtherBuffer(ww, this) && !this.addedSet.has(ww) && !this.movedSet.has(ww)) {
            if (this.mirror.hasNode(ww)) {
              if (Kj(ww, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ww);
              let Uw = null;
              Pw && this.mirror.hasNode(Pw) && (Uw = this.mirror.getId(Pw)), Uw && -1 !== Uw && (this.movedMap[xj(this.mirror.getId(ww), Uw)] = !0)
            } else this.addedSet.add(ww), this.droppedSet.delete(ww);
            oj(ww, this.blockClass, this.blockSelector, !1) || (Nu.childNodes(ww).forEach((ww => this.genAdds(ww))), nj(ww) && Nu.childNodes(Nu.shadowRoot(ww)).forEach((Pw => {
              this.processedNodeManager.add(Pw, this), this.genAdds(Pw, ww)
            })))
          }
        }))
      }
      init(ww) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Pw => {
          this[Pw] = ww[Pw]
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

    function vj(ww, Pw) {
      ww.delete(Pw), Nu.childNodes(Pw).forEach((Pw => vj(ww, Pw)))
    }

    function Cj(ww, Pw) {
      return 0 !== ww.size && yj(ww, Pw)
    }

    function yj(ww, Pw) {
      if (ww.has(Pw)) return !0;
      const Uw = Nu.parentNode(Pw);
      return !!Uw && yj(ww, Uw)
    }
    let Rj;
    const Oj = ww => {
        if (!Rj) return ww;
        return function() {
          try {
            return ww(...arguments)
          } catch (Pw) {
            if (Rj && !0 === Rj(Pw)) return;
            throw Pw
          }
        }
      },
      cj = [];

    function Tj(ww) {
      try {
        if ("composedPath" in ww) {
          const Pw = ww.composedPath();
          if (Pw.length) return Pw[0]
        } else if ("path" in ww && ww.path.length) return ww.path[0]
      } catch {}
      return ww && ww.target
    }

    function Jj(ww, Pw) {
      const Uw = new Gj;
      cj.push(Uw), Uw.init(ww);
      const [Fw, Dw] = ru(), uw = new Fw(Oj(Uw.processMutations.bind(Uw)));
      return uw.observe(Pw, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [uw, Dw]
    }

    function Vj(ww) {
      let {
        mouseInteractionCb: Pw,
        doc: Uw,
        mirror: Fw,
        blockClass: Dw,
        blockSelector: uw,
        sampling: jw
      } = ww;
      if (!1 === jw.mouseInteraction) return () => {};
      const pw = !0 === jw.mouseInteraction || void 0 === jw.mouseInteraction ? {} : jw.mouseInteraction,
        ow = [];
      let Lw = null;
      return Object.keys(Bj).filter((ww => Number.isNaN(Number(ww)) && !ww.endsWith("_Departed") && !1 !== pw[ww])).forEach((ww => {
        let jw = mw(ww);
        const pw = (ww => Uw => {
          const jw = Tj(Uw);
          if (oj(jw, Dw, uw, !0)) return;
          let pw = null,
            ow = ww;
          if ("pointerType" in Uw) {
            switch (Uw.pointerType) {
              case "mouse":
                pw = zj.Mouse;
                break;
              case "touch":
                pw = zj.Touch;
                break;
              case "pen":
                pw = zj.Pen
            }
            pw === zj.Touch ? Bj[ww] === Bj.MouseDown ? ow = "TouchStart" : Bj[ww] === Bj.MouseUp && (ow = "TouchEnd") : zj.Pen
          } else ej(Uw) && (pw = zj.Touch);
          null !== pw ? (Lw = pw, (ow.startsWith("Touch") && pw === zj.Touch || ow.startsWith("Mouse") && pw === zj.Mouse) && (pw = null)) : Bj[ww] === Bj.Click && (pw = Lw, Lw = null);
          const Kw = ej(Uw) ? Uw.changedTouches[0] : Uw;
          if (!Kw) return;
          const tw = Fw.getId(jw),
            {
              clientX: ew,
              clientY: Qw
            } = Kw;
          Oj(Pw)({
            type: Bj[ow],
            id: tw,
            x: ew,
            y: Qw,
            ...null !== pw && {
              pointerType: pw
            }
          })
        })(ww);
        if (window.PointerEvent) switch (Bj[ww]) {
          case Bj.MouseDown:
          case Bj.MouseUp:
            jw = jw.replace("mouse", "pointer");
            break;
          case Bj.TouchStart:
          case Bj.TouchEnd:
            return
        }
        ow.push(bu(jw, pw, Uw))
      })), Oj((() => {
        ow.forEach((ww => ww()))
      }))
    }

    function rj(ww) {
      let {
        scrollCb: Pw,
        doc: Uw,
        mirror: Fw,
        blockClass: Dw,
        blockSelector: uw,
        sampling: jw
      } = ww;
      const pw = Oj(Uj(Oj((ww => {
        const jw = Tj(ww);
        if (!jw || oj(jw, Dw, uw, !0)) return;
        const pw = Fw.getId(jw);
        if (jw === Uw && Uw.defaultView) {
          const ww = Dj(Uw.defaultView);
          Pw({
            id: pw,
            x: ww.left,
            y: ww.top
          })
        } else Pw({
          id: pw,
          x: jw.scrollLeft,
          y: jw.scrollTop
        })
      })), jw.scroll || 100));
      return bu("scroll", pw, Uw)
    }
    const Ij = ["INPUT", "TEXTAREA", "SELECT"],
      Xj = new WeakMap;

    function Nj(ww) {
      return function ww(Pw, Uw) {
        if (Up("CSSGroupingRule") && Pw.parentRule instanceof CSSGroupingRule || Up("CSSMediaRule") && Pw.parentRule instanceof CSSMediaRule || Up("CSSSupportsRule") && Pw.parentRule instanceof CSSSupportsRule || Up("CSSConditionRule") && Pw.parentRule instanceof CSSConditionRule) {
          const Fw = Array.from(Pw.parentRule.cssRules).indexOf(Pw);
          return Uw.unshift(Fw), ww(Pw.parentRule, Uw)
        }
        if (Pw.parentStyleSheet) {
          const ww = Array.from(Pw.parentStyleSheet.cssRules).indexOf(Pw);
          Uw.unshift(ww)
        }
        return Uw
      }(ww, [])
    }

    function bj(ww, Pw, Uw) {
      let Fw, Dw;
      return ww ? (ww.ownerNode ? Fw = Pw.getId(ww.ownerNode) : Dw = Uw.getId(ww), {
        styleId: Dw,
        id: Fw
      }) : {}
    }

    function wp(ww, Pw) {
      let {
        mirror: Uw,
        stylesheetManager: Fw
      } = ww;
      var Dw, uw, jw;
      let pw = null;
      pw = "#document" === Pw.nodeName ? Uw.getId(Pw) : Uw.getId(Nu.host(Pw));
      const ow = "#document" === Pw.nodeName ? null == (Dw = Pw.defaultView) ? void 0 : Dw.Document : null == (jw = null == (uw = Pw.ownerDocument) ? void 0 : uw.defaultView) ? void 0 : jw.ShadowRoot,
        Lw = (null == ow ? void 0 : ow.prototype) ? Object.getOwnPropertyDescriptor(null == ow ? void 0 : ow.prototype, "adoptedStyleSheets") : void 0;
      return null !== pw && -1 !== pw && ow && Lw ? (Object.defineProperty(Pw, "adoptedStyleSheets", {
        configurable: Lw.configurable,
        enumerable: Lw.enumerable,
        get() {
          var ww;
          return null == (ww = Lw.get) ? void 0 : ww.call(this)
        },
        set(ww) {
          var Pw;
          const Uw = null == (Pw = Lw.set) ? void 0 : Pw.call(this, ww);
          if (null !== pw && -1 !== pw) try {
            Fw.adoptStyleSheets(ww, pw)
          } catch (Dw) {}
          return Uw
        }
      }), Oj((() => {
        Object.defineProperty(Pw, "adoptedStyleSheets", {
          configurable: Lw.configurable,
          enumerable: Lw.enumerable,
          get: Lw.get,
          set: Lw.set
        })
      }))) : () => {}
    }

    function Pp(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Uw = ww.doc.defaultView;
      if (!Uw) return () => {};
      let Fw;
      ! function(ww, Pw) {
        const {
          mutationCb: Uw,
          mousemoveCb: Fw,
          mouseInteractionCb: Dw,
          scrollCb: uw,
          viewportResizeCb: jw,
          inputCb: pw,
          mediaInteractionCb: ow,
          styleSheetRuleCb: Lw,
          styleDeclarationCb: Kw,
          canvasMutationCb: tw,
          fontCb: ew,
          selectionCb: Qw,
          customElementCb: hw
        } = ww;
        ww.mutationCb = function() {
          Pw.mutation && Pw.mutation(...arguments), Uw(...arguments)
        }, ww.mousemoveCb = function() {
          Pw.mousemove && Pw.mousemove(...arguments), Fw(...arguments)
        }, ww.mouseInteractionCb = function() {
          Pw.mouseInteraction && Pw.mouseInteraction(...arguments), Dw(...arguments)
        }, ww.scrollCb = function() {
          Pw.scroll && Pw.scroll(...arguments), uw(...arguments)
        }, ww.viewportResizeCb = function() {
          Pw.viewportResize && Pw.viewportResize(...arguments), jw(...arguments)
        }, ww.inputCb = function() {
          Pw.input && Pw.input(...arguments), pw(...arguments)
        }, ww.mediaInteractionCb = function() {
          Pw.mediaInteaction && Pw.mediaInteaction(...arguments), ow(...arguments)
        }, ww.styleSheetRuleCb = function() {
          Pw.styleSheetRule && Pw.styleSheetRule(...arguments), Lw(...arguments)
        }, ww.styleDeclarationCb = function() {
          Pw.styleDeclaration && Pw.styleDeclaration(...arguments), Kw(...arguments)
        }, ww.canvasMutationCb = function() {
          Pw.canvasMutation && Pw.canvasMutation(...arguments), tw(...arguments)
        }, ww.fontCb = function() {
          Pw.font && Pw.font(...arguments), ew(...arguments)
        }, ww.selectionCb = function() {
          Pw.selection && Pw.selection(...arguments), Qw(...arguments)
        }, ww.customElementCb = function() {
          Pw.customElement && Pw.customElement(...arguments), hw(...arguments)
        }
      }(ww, Pw);
      let Dw = () => {};
      ww.recordDOM && ([Fw, Dw] = Jj(ww, ww.doc));
      const uw = function(ww) {
          let {
            mousemoveCb: Pw,
            sampling: Uw,
            doc: Fw,
            mirror: Dw
          } = ww;
          if (!1 === Uw.mousemove) return () => {};
          const uw = "number" === typeof Uw.mousemove ? Uw.mousemove : 50,
            jw = "number" === typeof Uw.mousemoveCallback ? Uw.mousemoveCallback : 500;
          let pw, ow = [];
          const Lw = Uj(Oj((ww => {
              const Uw = Date.now() - pw;
              Pw(ow.map((ww => (ww.timeOffset -= Uw, ww))), ww), ow = [], pw = null
            })), jw),
            Kw = Oj(Uj(Oj((ww => {
              const Pw = Tj(ww),
                {
                  clientX: Uw,
                  clientY: Fw
                } = ej(ww) ? ww.changedTouches[0] : ww;
              pw || (pw = Iu()), ow.push({
                x: Uw,
                y: Fw,
                id: Dw.getId(Pw),
                timeOffset: Iu() - pw
              }), Lw("undefined" !== typeof DragEvent && ww instanceof DragEvent ? fj.Drag : ww instanceof MouseEvent ? fj.MouseMove : fj.TouchMove)
            })), uw, {
              trailing: !1
            })),
            tw = [bu("mousemove", Kw, Fw), bu("touchmove", Kw, Fw), bu("drag", Kw, Fw)];
          return Oj((() => {
            tw.forEach((ww => ww()))
          }))
        }(ww),
        jw = Vj(ww),
        pw = rj(ww),
        ow = function(ww, Pw) {
          let {
            viewportResizeCb: Uw
          } = ww, {
            win: Fw
          } = Pw, Dw = -1, uw = -1;
          return bu("resize", Oj(Uj(Oj((() => {
            const ww = uj(),
              Pw = jj();
            Dw === ww && uw === Pw || (Uw({
              width: Number(Pw),
              height: Number(ww)
            }), Dw = ww, uw = Pw)
          })), 200)), Fw)
        }(ww, {
          win: Uw
        }),
        Lw = function(ww) {
          let {
            inputCb: Pw,
            doc: Uw,
            mirror: Fw,
            blockClass: Dw,
            blockSelector: uw,
            ignoreClass: jw,
            ignoreSelector: pw,
            maskInputOptions: ow,
            maskInputFn: Lw,
            sampling: Kw,
            userTriggeredOnInput: tw
          } = ww;

          function ew(ww) {
            let Pw = Tj(ww);
            const Fw = ww.isTrusted,
              Kw = Pw && Pw.tagName;
            if (Pw && "OPTION" === Kw && (Pw = Nu.parentElement(Pw)), !Pw || !Kw || Ij.indexOf(Kw) < 0 || oj(Pw, Dw, uw, !0)) return;
            if (Pw.classList.contains(jw) || pw && Pw.matches(pw)) return;
            let ew = Pw.value,
              hw = !1;
            const Ew = Bw(Pw) || "";
            "radio" === Ew || "checkbox" === Ew ? hw = Pw.checked : (ow[Kw.toLowerCase()] || ow[Ew]) && (ew = Mw({
              element: Pw,
              maskInputOptions: ow,
              tagName: Kw,
              type: Ew,
              value: ew,
              maskInputFn: Lw
            })), Qw(Pw, tw ? {
              text: ew,
              isChecked: hw,
              userTriggered: Fw
            } : {
              text: ew,
              isChecked: hw
            });
            const Zw = Pw.name;
            "radio" === Ew && Zw && hw && Uw.querySelectorAll(`input[type="radio"][name="${Zw}"]`).forEach((ww => {
              if (ww !== Pw) {
                const Pw = ww.value;
                Qw(ww, tw ? {
                  text: Pw,
                  isChecked: !hw,
                  userTriggered: !1
                } : {
                  text: Pw,
                  isChecked: !hw
                })
              }
            }))
          }

          function Qw(ww, Uw) {
            const Dw = Xj.get(ww);
            if (!Dw || Dw.text !== Uw.text || Dw.isChecked !== Uw.isChecked) {
              Xj.set(ww, Uw);
              const Dw = Fw.getId(ww);
              Oj(Pw)({
                ...Uw,
                id: Dw
              })
            }
          }
          const hw = ("last" === Kw.input ? ["change"] : ["input", "change"]).map((ww => bu(ww, Oj(ew), Uw))),
            Ew = Uw.defaultView;
          if (!Ew) return () => {
            hw.forEach((ww => ww()))
          };
          const Zw = Ew.Object.getOwnPropertyDescriptor(Ew.HTMLInputElement.prototype, "value"),
            gw = [
              [Ew.HTMLInputElement.prototype, "value"],
              [Ew.HTMLInputElement.prototype, "checked"],
              [Ew.HTMLSelectElement.prototype, "value"],
              [Ew.HTMLTextAreaElement.prototype, "value"],
              [Ew.HTMLSelectElement.prototype, "selectedIndex"],
              [Ew.HTMLOptionElement.prototype, "selected"]
            ];
          return Zw && Zw.set && hw.push(...gw.map((ww => Fj(ww[0], ww[1], {
            set() {
              Oj(ew)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Ew)))), Oj((() => {
            hw.forEach((ww => ww()))
          }))
        }(ww),
        Kw = function(ww) {
          let {
            mediaInteractionCb: Pw,
            blockClass: Uw,
            blockSelector: Fw,
            mirror: Dw,
            sampling: uw,
            doc: jw
          } = ww;
          const pw = Oj((ww => Uj(Oj((uw => {
              const jw = Tj(uw);
              if (!jw || oj(jw, Uw, Fw, !0)) return;
              const {
                currentTime: pw,
                volume: ow,
                muted: Lw,
                playbackRate: Kw,
                loop: tw
              } = jw;
              Pw({
                type: ww,
                id: Dw.getId(jw),
                currentTime: pw,
                volume: ow,
                muted: Lw,
                playbackRate: Kw,
                loop: tw
              })
            })), uw.media || 500))),
            ow = [bu("play", pw(Sj.Play), jw), bu("pause", pw(Sj.Pause), jw), bu("seeked", pw(Sj.Seeked), jw), bu("volumechange", pw(Sj.VolumeChange), jw), bu("ratechange", pw(Sj.RateChange), jw)];
          return Oj((() => {
            ow.forEach((ww => ww()))
          }))
        }(ww);
      let tw = () => {},
        ew = () => {},
        Qw = () => {},
        hw = () => {};
      ww.recordDOM && (tw = function(ww, Pw) {
        let {
          styleSheetRuleCb: Uw,
          mirror: Fw,
          stylesheetManager: Dw
        } = ww, {
          win: uw
        } = Pw;
        if (!uw.CSSStyleSheet || !uw.CSSStyleSheet.prototype) return () => {};
        const jw = uw.CSSStyleSheet.prototype.insertRule;
        uw.CSSStyleSheet.prototype.insertRule = new Proxy(jw, {
          apply: Oj(((ww, Pw, uw) => {
            const [jw, pw] = uw, {
              id: ow,
              styleId: Lw
            } = bj(Pw, Fw, Dw.styleMirror);
            return (ow && -1 !== ow || Lw && -1 !== Lw) && Uw({
              id: ow,
              styleId: Lw,
              adds: [{
                rule: jw,
                index: pw
              }]
            }), ww.apply(Pw, uw)
          }))
        }), uw.CSSStyleSheet.prototype.addRule = function(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Fw = `${ww} { ${Pw} }`;
          return uw.CSSStyleSheet.prototype.insertRule.apply(this, [Fw, Uw])
        };
        const pw = uw.CSSStyleSheet.prototype.deleteRule;
        let ow, Lw;
        uw.CSSStyleSheet.prototype.deleteRule = new Proxy(pw, {
          apply: Oj(((ww, Pw, uw) => {
            const [jw] = uw, {
              id: pw,
              styleId: ow
            } = bj(Pw, Fw, Dw.styleMirror);
            return (pw && -1 !== pw || ow && -1 !== ow) && Uw({
              id: pw,
              styleId: ow,
              removes: [{
                index: jw
              }]
            }), ww.apply(Pw, uw)
          }))
        }), uw.CSSStyleSheet.prototype.removeRule = function(ww) {
          return uw.CSSStyleSheet.prototype.deleteRule.apply(this, [ww])
        }, uw.CSSStyleSheet.prototype.replace && (ow = uw.CSSStyleSheet.prototype.replace, uw.CSSStyleSheet.prototype.replace = new Proxy(ow, {
          apply: Oj(((ww, Pw, uw) => {
            const [jw] = uw, {
              id: pw,
              styleId: ow
            } = bj(Pw, Fw, Dw.styleMirror);
            return (pw && -1 !== pw || ow && -1 !== ow) && Uw({
              id: pw,
              styleId: ow,
              replace: jw
            }), ww.apply(Pw, uw)
          }))
        })), uw.CSSStyleSheet.prototype.replaceSync && (Lw = uw.CSSStyleSheet.prototype.replaceSync, uw.CSSStyleSheet.prototype.replaceSync = new Proxy(Lw, {
          apply: Oj(((ww, Pw, uw) => {
            const [jw] = uw, {
              id: pw,
              styleId: ow
            } = bj(Pw, Fw, Dw.styleMirror);
            return (pw && -1 !== pw || ow && -1 !== ow) && Uw({
              id: pw,
              styleId: ow,
              replaceSync: jw
            }), ww.apply(Pw, uw)
          }))
        }));
        const Kw = {};
        Fp("CSSGroupingRule") ? Kw.CSSGroupingRule = uw.CSSGroupingRule : (Fp("CSSMediaRule") && (Kw.CSSMediaRule = uw.CSSMediaRule), Fp("CSSConditionRule") && (Kw.CSSConditionRule = uw.CSSConditionRule), Fp("CSSSupportsRule") && (Kw.CSSSupportsRule = uw.CSSSupportsRule));
        const tw = {};
        return Object.entries(Kw).forEach((ww => {
          let [Pw, uw] = ww;
          tw[Pw] = {
            insertRule: uw.prototype.insertRule,
            deleteRule: uw.prototype.deleteRule
          }, uw.prototype.insertRule = new Proxy(tw[Pw].insertRule, {
            apply: Oj(((ww, Pw, uw) => {
              const [jw, pw] = uw, {
                id: ow,
                styleId: Lw
              } = bj(Pw.parentStyleSheet, Fw, Dw.styleMirror);
              return (ow && -1 !== ow || Lw && -1 !== Lw) && Uw({
                id: ow,
                styleId: Lw,
                adds: [{
                  rule: jw,
                  index: [...Nj(Pw), pw || 0]
                }]
              }), ww.apply(Pw, uw)
            }))
          }), uw.prototype.deleteRule = new Proxy(tw[Pw].deleteRule, {
            apply: Oj(((ww, Pw, uw) => {
              const [jw] = uw, {
                id: pw,
                styleId: ow
              } = bj(Pw.parentStyleSheet, Fw, Dw.styleMirror);
              return (pw && -1 !== pw || ow && -1 !== ow) && Uw({
                id: pw,
                styleId: ow,
                removes: [{
                  index: [...Nj(Pw), jw]
                }]
              }), ww.apply(Pw, uw)
            }))
          })
        })), Oj((() => {
          uw.CSSStyleSheet.prototype.insertRule = jw, uw.CSSStyleSheet.prototype.deleteRule = pw, ow && (uw.CSSStyleSheet.prototype.replace = ow), Lw && (uw.CSSStyleSheet.prototype.replaceSync = Lw), Object.entries(Kw).forEach((ww => {
            let [Pw, Uw] = ww;
            Uw.prototype.insertRule = tw[Pw].insertRule, Uw.prototype.deleteRule = tw[Pw].deleteRule
          }))
        }))
      }(ww, {
        win: Uw
      }), ew = wp(ww, ww.doc), Qw = function(ww, Pw) {
        let {
          styleDeclarationCb: Uw,
          mirror: Fw,
          ignoreCSSAttributes: Dw,
          stylesheetManager: uw
        } = ww, {
          win: jw
        } = Pw;
        const pw = jw.CSSStyleDeclaration.prototype.setProperty;
        jw.CSSStyleDeclaration.prototype.setProperty = new Proxy(pw, {
          apply: Oj(((ww, Pw, jw) => {
            var ow;
            const [Lw, Kw, tw] = jw;
            if (Dw.has(Lw)) return pw.apply(Pw, [Lw, Kw, tw]);
            const {
              id: ew,
              styleId: Qw
            } = bj(null == (ow = Pw.parentRule) ? void 0 : ow.parentStyleSheet, Fw, uw.styleMirror);
            return (ew && -1 !== ew || Qw && -1 !== Qw) && Uw({
              id: ew,
              styleId: Qw,
              set: {
                property: Lw,
                value: Kw,
                priority: tw
              },
              index: Nj(Pw.parentRule)
            }), ww.apply(Pw, jw)
          }))
        });
        const ow = jw.CSSStyleDeclaration.prototype.removeProperty;
        return jw.CSSStyleDeclaration.prototype.removeProperty = new Proxy(ow, {
          apply: Oj(((ww, Pw, jw) => {
            var pw;
            const [Lw] = jw;
            if (Dw.has(Lw)) return ow.apply(Pw, [Lw]);
            const {
              id: Kw,
              styleId: tw
            } = bj(null == (pw = Pw.parentRule) ? void 0 : pw.parentStyleSheet, Fw, uw.styleMirror);
            return (Kw && -1 !== Kw || tw && -1 !== tw) && Uw({
              id: Kw,
              styleId: tw,
              remove: {
                property: Lw
              },
              index: Nj(Pw.parentRule)
            }), ww.apply(Pw, jw)
          }))
        }), Oj((() => {
          jw.CSSStyleDeclaration.prototype.setProperty = pw, jw.CSSStyleDeclaration.prototype.removeProperty = ow
        }))
      }(ww, {
        win: Uw
      }), ww.collectFonts && (hw = function(ww) {
        let {
          fontCb: Pw,
          doc: Uw
        } = ww;
        const Fw = Uw.defaultView;
        if (!Fw) return () => {};
        const Dw = [],
          uw = new WeakMap,
          jw = Fw.FontFace;
        Fw.FontFace = function(ww, Pw, Uw) {
          const Fw = new jw(ww, Pw, Uw);
          return uw.set(Fw, {
            family: ww,
            buffer: "string" !== typeof Pw,
            descriptors: Uw,
            fontSource: "string" === typeof Pw ? Pw : JSON.stringify(Array.from(new Uint8Array(Pw)))
          }), Fw
        };
        const pw = Xu(Uw.fonts, "add", (function(ww) {
          return function(Uw) {
            return setTimeout(Oj((() => {
              const ww = uw.get(Uw);
              ww && (Pw(ww), uw.delete(Uw))
            })), 0), ww.apply(this, [Uw])
          }
        }));
        return Dw.push((() => {
          Fw.FontFace = jw
        })), Dw.push(pw), Oj((() => {
          Dw.forEach((ww => ww()))
        }))
      }(ww)));
      const Ew = function(ww) {
          const {
            doc: Pw,
            mirror: Uw,
            blockClass: Fw,
            blockSelector: Dw,
            selectionCb: uw
          } = ww;
          let jw = !0;
          const pw = Oj((() => {
            const ww = Pw.getSelection();
            if (!ww || jw && (null == ww ? void 0 : ww.isCollapsed)) return;
            jw = ww.isCollapsed || !1;
            const pw = [],
              ow = ww.rangeCount || 0;
            for (let Pw = 0; Pw < ow; Pw++) {
              const uw = ww.getRangeAt(Pw),
                {
                  startContainer: jw,
                  startOffset: ow,
                  endContainer: Lw,
                  endOffset: Kw
                } = uw;
              oj(jw, Fw, Dw, !0) || oj(Lw, Fw, Dw, !0) || pw.push({
                start: Uw.getId(jw),
                startOffset: ow,
                end: Uw.getId(Lw),
                endOffset: Kw
              })
            }
            uw({
              Le: pw
            })
          }));
          return pw(), bu("selectionchange", pw)
        }(ww),
        Zw = function(ww) {
          let {
            doc: Pw,
            customElementCb: Uw
          } = ww;
          const Fw = Pw.defaultView;
          return Fw && Fw.customElements ? Xu(Fw.customElements, "define", (function(ww) {
            return function(Pw, Fw, Dw) {
              try {
                Uw({
                  define: {
                    name: Pw
                  }
                })
              } catch (uw) {
                console.warn(`Custom element callback failed for ${Pw}`)
              }
              return ww.apply(this, [Pw, Fw, Dw])
            }
          })) : () => {}
        }(ww),
        gw = [];
      for (const Ww of ww.plugins) gw.push(Ww.observer(Ww.callback, Uw, Ww.options));
      return Oj((() => {
        cj.forEach((ww => ww.reset())), null == Fw || Fw.disconnect(), Dw(), uw(), jw(), pw(), ow(), Lw(), Kw(), tw(), ew(), Qw(), hw(), Ew(), Zw(), gw.forEach((ww => ww()))
      }))
    }

    function Up(ww) {
      return "undefined" !== typeof window[ww]
    }

    function Fp(ww) {
      return Boolean("undefined" !== typeof window[ww] && window[ww].prototype && "insertRule" in window[ww].prototype && "deleteRule" in window[ww].prototype)
    }
    class Dp {
      constructor(ww) {
        uw(this, "iframeIdToRemoteIdMap", new WeakMap), uw(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ww
      }
      getId(ww, Pw, Uw, Fw) {
        const Dw = Uw || this.getIdToRemoteIdMap(ww),
          uw = Fw || this.getRemoteIdToIdMap(ww);
        let jw = Dw.get(Pw);
        return jw || (jw = this.generateIdFn(), Dw.set(Pw, jw), uw.set(jw, Pw)), jw
      }
      getIds(ww, Pw) {
        const Uw = this.getIdToRemoteIdMap(ww),
          Fw = this.getRemoteIdToIdMap(ww);
        return Pw.map((Pw => this.getId(ww, Pw, Uw, Fw)))
      }
      getRemoteId(ww, Pw, Uw) {
        const Fw = Uw || this.getRemoteIdToIdMap(ww);
        if ("number" !== typeof Pw) return Pw;
        const Dw = Fw.get(Pw);
        return Dw || -1
      }
      getRemoteIds(ww, Pw) {
        const Uw = this.getRemoteIdToIdMap(ww);
        return Pw.map((Pw => this.getRemoteId(ww, Pw, Uw)))
      }
      reset(ww) {
        if (!ww) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ww), this.iframeRemoteIdToIdMap.delete(ww)
      }
      getIdToRemoteIdMap(ww) {
        let Pw = this.iframeIdToRemoteIdMap.get(ww);
        return Pw || (Pw = new Map, this.iframeIdToRemoteIdMap.set(ww, Pw)), Pw
      }
      getRemoteIdToIdMap(ww) {
        let Pw = this.iframeRemoteIdToIdMap.get(ww);
        return Pw || (Pw = new Map, this.iframeRemoteIdToIdMap.set(ww, Pw)), Pw
      }
    }
    class jp {
      constructor(ww) {
        uw(this, "iframes", new WeakMap), uw(this, "crossOriginIframeMap", new WeakMap), uw(this, "crossOriginIframeMirror", new Dp(Jw)), uw(this, "crossOriginIframeStyleMirror"), uw(this, "crossOriginIframeRootIdMap", new WeakMap), uw(this, "mirror"), uw(this, "mutationCb"), uw(this, "wrappedEmit"), uw(this, "loadListener"), uw(this, "stylesheetManager"), uw(this, "recordCrossOriginIframes"), this.mutationCb = ww.mutationCb, this.wrappedEmit = ww.wrappedEmit, this.stylesheetManager = ww.stylesheetManager, this.recordCrossOriginIframes = ww.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Dp(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ww.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ww) {
        this.iframes.set(ww, !0), ww.contentWindow && this.crossOriginIframeMap.set(ww.contentWindow, ww)
      }
      addLoadListener(ww) {
        this.loadListener = ww
      }
      attachIframe(ww, Pw) {
        var Uw, Fw;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ww),
            nextId: null,
            node: Pw
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Uw = ww.contentWindow) || Uw.addEventListener("message", this.handleMessage.bind(this))), null == (Fw = this.loadListener) || Fw.call(this, ww), ww.contentDocument && ww.contentDocument.adoptedStyleSheets && ww.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ww.contentDocument.adoptedStyleSheets, this.mirror.getId(ww.contentDocument))
      }
      handleMessage(ww) {
        const Pw = ww;
        if ("rrweb" !== Pw.data.type || Pw.origin !== Pw.data.origin) return;
        if (!ww.source) return;
        const Uw = this.crossOriginIframeMap.get(ww.source);
        if (!Uw) return;
        const Fw = this.transformCrossOriginEvent(Uw, Pw.data.event);
        Fw && this.wrappedEmit(Fw, Pw.data.isCheckout)
      }
      transformCrossOriginEvent(ww, Pw) {
        var Uw;
        switch (Pw.type) {
          case mj.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ww), this.crossOriginIframeStyleMirror.reset(ww), this.replaceIdOnNode(Pw.data.node, ww);
            const Uw = Pw.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ww, Uw), this.patchRootIdOnNode(Pw.data.node, Uw), {
              timestamp: Pw.timestamp,
              type: mj.IncrementalSnapshot,
              data: {
                source: fj.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ww),
                  nextId: null,
                  node: Pw.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case mj.Meta:
          case mj.Load:
          case mj.DomContentLoaded:
            return !1;
          case mj.Plugin:
            return Pw;
          case mj.Custom:
            return this.replaceIds(Pw.data.payload, ww, ["id", "parentId", "previousId", "nextId"]), Pw;
          case mj.IncrementalSnapshot:
            switch (Pw.data.source) {
              case fj.Mutation:
                return Pw.data.adds.forEach((Pw => {
                  this.replaceIds(Pw, ww, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Pw.node, ww);
                  const Uw = this.crossOriginIframeRootIdMap.get(ww);
                  Uw && this.patchRootIdOnNode(Pw.node, Uw)
                })), Pw.data.removes.forEach((Pw => {
                  this.replaceIds(Pw, ww, ["parentId", "id"])
                })), Pw.data.attributes.forEach((Pw => {
                  this.replaceIds(Pw, ww, ["id"])
                })), Pw.data.texts.forEach((Pw => {
                  this.replaceIds(Pw, ww, ["id"])
                })), Pw;
              case fj.Drag:
              case fj.TouchMove:
              case fj.MouseMove:
                return Pw.data.positions.forEach((Pw => {
                  this.replaceIds(Pw, ww, ["id"])
                })), Pw;
              case fj.ViewportResize:
                return !1;
              case fj.MediaInteraction:
              case fj.MouseInteraction:
              case fj.Scroll:
              case fj.CanvasMutation:
              case fj.Input:
                return this.replaceIds(Pw.data, ww, ["id"]), Pw;
              case fj.StyleSheetRule:
              case fj.StyleDeclaration:
                return this.replaceIds(Pw.data, ww, ["id"]), this.replaceStyleIds(Pw.data, ww, ["styleId"]), Pw;
              case fj.Font:
                return Pw;
              case fj.Selection:
                return Pw.data.Le.forEach((Pw => {
                  this.replaceIds(Pw, ww, ["start", "end"])
                })), Pw;
              case fj.AdoptedStyleSheet:
                return this.replaceIds(Pw.data, ww, ["id"]), this.replaceStyleIds(Pw.data, ww, ["styleIds"]), null == (Uw = Pw.data.styles) || Uw.forEach((Pw => {
                  this.replaceStyleIds(Pw, ww, ["styleId"])
                })), Pw
            }
        }
        return !1
      }
      replace(ww, Pw, Uw, Fw) {
        for (const Dw of Fw)(Array.isArray(Pw[Dw]) || "number" === typeof Pw[Dw]) && (Array.isArray(Pw[Dw]) ? Pw[Dw] = ww.getIds(Uw, Pw[Dw]) : Pw[Dw] = ww.getId(Uw, Pw[Dw]));
        return Pw
      }
      replaceIds(ww, Pw, Uw) {
        return this.replace(this.crossOriginIframeMirror, ww, Pw, Uw)
      }
      replaceStyleIds(ww, Pw, Uw) {
        return this.replace(this.crossOriginIframeStyleMirror, ww, Pw, Uw)
      }
      replaceIdOnNode(ww, Pw) {
        this.replaceIds(ww, Pw, ["id", "rootId"]), "childNodes" in ww && ww.childNodes.forEach((ww => {
          this.replaceIdOnNode(ww, Pw)
        }))
      }
      patchRootIdOnNode(ww, Pw) {
        ww.type === kj.Document || ww.rootId || (ww.rootId = Pw), "childNodes" in ww && ww.childNodes.forEach((ww => {
          this.patchRootIdOnNode(ww, Pw)
        }))
      }
    }
    class pp {
      constructor(ww) {
        uw(this, "shadowDoms", new WeakSet), uw(this, "mutationCb"), uw(this, "scrollCb"), uw(this, "bypassOptions"), uw(this, "mirror"), uw(this, "restoreHandlers", []), this.mutationCb = ww.mutationCb, this.scrollCb = ww.scrollCb, this.bypassOptions = ww.bypassOptions, this.mirror = ww.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ww, Pw) {
        if (!Aw(ww)) return;
        if (this.shadowDoms.has(ww)) return;
        this.shadowDoms.add(ww);
        const [Uw] = Jj({
          ...this.bypassOptions,
          doc: Pw,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ww);
        this.restoreHandlers.push((() => Uw.disconnect())), this.restoreHandlers.push(rj({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ww,
          mirror: this.mirror
        })), setTimeout((() => {
          ww.adoptedStyleSheets && ww.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ww.adoptedStyleSheets, this.mirror.getId(Nu.host(ww))), this.restoreHandlers.push(wp({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ww))
        }), 0)
      }
      observeAttachShadow(ww) {
        ww.contentWindow && ww.contentDocument && this.patchAttachShadow(ww.contentWindow.Element, ww.contentDocument)
      }
      patchAttachShadow(ww, Pw) {
        const Uw = this;
        this.restoreHandlers.push(Xu(ww.prototype, "attachShadow", (function(ww) {
          return function(Fw) {
            const Dw = ww.call(this, Fw),
              uw = Nu.shadowRoot(this);
            return uw && Mj(this) && Uw.addShadowRoot(uw, Pw), Dw
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ww => {
          try {
            ww()
          } catch (Pw) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var op = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Lp = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Kp = 0; Kp < 64; Kp++) Lp[op.charCodeAt(Kp)] = Kp;
    const tp = new Map;
    const ep = (ww, Pw, Uw) => {
      if (!ww || !Ep(ww, Pw) && "object" !== typeof ww) return;
      const Fw = function(ww, Pw) {
        let Uw = tp.get(ww);
        return Uw || (Uw = new Map, tp.set(ww, Uw)), Uw.has(Pw) || Uw.set(Pw, []), Uw.get(Pw)
      }(Uw, ww.constructor.name);
      let Dw = Fw.indexOf(ww);
      return -1 === Dw && (Dw = Fw.length, Fw.push(ww)), Dw
    };

    function Qp(ww, Pw, Uw) {
      if (ww instanceof Array) return ww.map((ww => Qp(ww, Pw, Uw)));
      if (null === ww) return ww;
      if (ww instanceof Float32Array || ww instanceof Float64Array || ww instanceof Int32Array || ww instanceof Uint32Array || ww instanceof Uint8Array || ww instanceof Uint16Array || ww instanceof Int16Array || ww instanceof Int8Array || ww instanceof Uint8ClampedArray) {
        return {
          rr_type: ww.constructor.name,
          args: [Object.values(ww)]
        }
      }
      if (ww instanceof ArrayBuffer) {
        return {
          rr_type: ww.constructor.name,
          base64: function(ww) {
            var Pw, Uw = new Uint8Array(ww),
              Fw = Uw.length,
              Dw = "";
            for (Pw = 0; Pw < Fw; Pw += 3) Dw += op[Uw[Pw] >> 2], Dw += op[(3 & Uw[Pw]) << 4 | Uw[Pw + 1] >> 4], Dw += op[(15 & Uw[Pw + 1]) << 2 | Uw[Pw + 2] >> 6], Dw += op[63 & Uw[Pw + 2]];
            return Fw % 3 === 2 ? Dw = Dw.substring(0, Dw.length - 1) + "=" : Fw % 3 === 1 && (Dw = Dw.substring(0, Dw.length - 2) + "=="), Dw
          }(ww)
        }
      }
      if (ww instanceof DataView) {
        return {
          rr_type: ww.constructor.name,
          args: [Qp(ww.buffer, Pw, Uw), ww.byteOffset, ww.byteLength]
        }
      }
      if (ww instanceof HTMLImageElement) {
        const Pw = ww.constructor.name,
          {
            src: Uw
          } = ww;
        return {
          rr_type: Pw,
          src: Uw
        }
      }
      if (ww instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: ww.toDataURL()
        }
      }
      if (ww instanceof ImageData) {
        return {
          rr_type: ww.constructor.name,
          args: [Qp(ww.data, Pw, Uw), ww.width, ww.height]
        }
      }
      if (Ep(ww, Pw) || "object" === typeof ww) {
        return {
          rr_type: ww.constructor.name,
          index: ep(ww, Pw, Uw)
        }
      }
      return ww
    }
    const hp = (ww, Pw, Uw) => ww.map((ww => Qp(ww, Pw, Uw))),
      Ep = (ww, Pw) => {
        const Uw = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ww => "function" === typeof Pw[ww]));
        return Boolean(Uw.find((Uw => ww instanceof Pw[Uw])))
      };

    function Zp(ww, Pw, Uw, Fw) {
      const Dw = [];
      try {
        const uw = Xu(ww.HTMLCanvasElement.prototype, "getContext", (function(ww) {
          return function(Dw) {
            for (var uw = arguments.length, jw = new Array(uw > 1 ? uw - 1 : 0), pw = 1; pw < uw; pw++) jw[pw - 1] = arguments[pw];
            if (!oj(this, Pw, Uw, !0)) {
              const ww = function(ww) {
                return "experimental-webgl" === ww ? "webgl" : ww
              }(Dw);
              if ("__context" in this || (this.__context = ww), Fw && ["webgl", "webgl2"].includes(ww))
                if (jw[0] && "object" === typeof jw[0]) {
                  const ww = jw[0];
                  ww.preserveDrawingBuffer || (ww.preserveDrawingBuffer = !0)
                } else jw.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ww.apply(this, [Dw, ...jw])
          }
        }));
        Dw.push(uw)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Dw.forEach((ww => ww()))
      }
    }

    function gp(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = [],
        pw = Object.getOwnPropertyNames(ww);
      for (const ow of pw)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(ow)) try {
          if ("function" !== typeof ww[ow]) continue;
          const pw = Xu(ww, ow, (function(ww) {
            return function() {
              for (var jw = arguments.length, pw = new Array(jw), Lw = 0; Lw < jw; Lw++) pw[Lw] = arguments[Lw];
              const Kw = ww.apply(this, pw);
              if (ep(Kw, uw, this), "tagName" in this.canvas && !oj(this.canvas, Fw, Dw, !0)) {
                const ww = hp(pw, uw, this),
                  Fw = {
                    type: Pw,
                    property: ow,
                    args: ww
                  };
                Uw(this.canvas, Fw)
              }
              return Kw
            }
          }));
          jw.push(pw)
        } catch {
          const Fw = Fj(ww, ow, {
            set(ww) {
              Uw(this.canvas, {
                type: Pw,
                property: ow,
                args: [ww],
                setter: !0
              })
            }
          });
          jw.push(Fw)
        }
      return jw
    }
    const Wp = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      np = "undefined" !== typeof self && self.Blob && new Blob([Wp], {
        type: "text/javascript;charset=utf-8"
      });

    function sp(ww) {
      let Pw;
      try {
        if (Pw = np && (self.URL || self.webkitURL).createObjectURL(np), !Pw) throw "";
        const Uw = new Worker(Pw, {
          name: null == ww ? void 0 : ww.name
        });
        return Uw.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Pw)
        })), Uw
      } catch (Uw) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Wp), {
          name: null == ww ? void 0 : ww.name
        })
      } finally {
        Pw && (self.URL || self.webkitURL).revokeObjectURL(Pw)
      }
    }
    class ap {
      constructor(ww) {
        uw(this, "pendingCanvasMutations", new Map), uw(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), uw(this, "mirror"), uw(this, "mutationCb"), uw(this, "resetObservers"), uw(this, "frozen", !1), uw(this, "locked", !1), uw(this, "processMutation", ((ww, Pw) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ww) || this.pendingCanvasMutations.set(ww, []), this.pendingCanvasMutations.get(ww).push(Pw)
        }));
        const {
          sampling: Pw = "all",
          win: Uw,
          blockClass: Fw,
          blockSelector: Dw,
          recordCanvas: jw,
          dataURLOptions: pw
        } = ww;
        this.mutationCb = ww.mutationCb, this.mirror = ww.mirror, jw && "all" === Pw && this.initCanvasMutationObserver(Uw, Fw, Dw), jw && "number" === typeof Pw && this.initCanvasFPSObserver(Pw, Uw, Fw, Dw, {
          dataURLOptions: pw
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
      initCanvasFPSObserver(ww, Pw, Uw, Fw, Dw) {
        const uw = Zp(Pw, Uw, Fw, !0),
          jw = new Map,
          pw = new sp;
        pw.onmessage = ww => {
          const {
            id: Pw
          } = ww.data;
          if (jw.set(Pw, !1), !("base64" in ww.data)) return;
          const {
            base64: Uw,
            type: Fw,
            width: Dw,
            height: uw
          } = ww.data;
          this.mutationCb({
            id: Pw,
            type: Yj["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Dw, uw]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Uw
                  }],
                  type: Fw
                }]
              }, 0, 0]
            }]
          })
        };
        const ow = 1e3 / ww;
        let Lw, Kw = 0;
        const tw = ww => {
          Kw && ww - Kw < ow || (Kw = ww, (() => {
            const ww = [];
            return Pw.document.querySelectorAll("canvas").forEach((Pw => {
              oj(Pw, Uw, Fw, !0) || ww.push(Pw)
            })), ww
          })().forEach((async ww => {
            var Pw;
            const Uw = this.mirror.getId(ww);
            if (jw.get(Uw)) return;
            if (0 === ww.width || 0 === ww.height) return;
            if (jw.set(Uw, !0), ["webgl", "webgl2"].includes(ww.__context)) {
              const Uw = ww.getContext(ww.__context);
              !1 === (null == (Pw = null == Uw ? void 0 : Uw.getContextAttributes()) ? void 0 : Pw.preserveDrawingBuffer) && Uw.clear(Uw.COLOR_BUFFER_BIT)
            }
            const Fw = await createImageBitmap(ww);
            pw.postMessage({
              id: Uw,
              bitmap: Fw,
              width: ww.width,
              height: ww.height,
              dataURLOptions: Dw.dataURLOptions
            }, [Fw])
          }))), Lw = requestAnimationFrame(tw)
        };
        Lw = requestAnimationFrame(tw), this.resetObservers = () => {
          uw(), cancelAnimationFrame(Lw)
        }
      }
      initCanvasMutationObserver(ww, Pw, Uw) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Fw = Zp(ww, Pw, Uw, !1),
          Dw = function(ww, Pw, Uw, Fw) {
            const Dw = [],
              uw = Object.getOwnPropertyNames(Pw.CanvasRenderingContext2D.prototype);
            for (const jw of uw) try {
              if ("function" !== typeof Pw.CanvasRenderingContext2D.prototype[jw]) continue;
              const uw = Xu(Pw.CanvasRenderingContext2D.prototype, jw, (function(Dw) {
                return function() {
                  for (var uw = arguments.length, pw = new Array(uw), ow = 0; ow < uw; ow++) pw[ow] = arguments[ow];
                  return oj(this.canvas, Uw, Fw, !0) || setTimeout((() => {
                    const Uw = hp(pw, Pw, this);
                    ww(this.canvas, {
                      type: Yj["2D"],
                      property: jw,
                      args: Uw
                    })
                  }), 0), Dw.apply(this, pw)
                }
              }));
              Dw.push(uw)
            } catch {
              const Uw = Fj(Pw.CanvasRenderingContext2D.prototype, jw, {
                set(Pw) {
                  ww(this.canvas, {
                    type: Yj["2D"],
                    property: jw,
                    args: [Pw],
                    setter: !0
                  })
                }
              });
              Dw.push(Uw)
            }
            return () => {
              Dw.forEach((ww => ww()))
            }
          }(this.processMutation.bind(this), ww, Pw, Uw),
          uw = function(ww, Pw, Uw, Fw) {
            const Dw = [];
            return "undefined" !== typeof Pw.WebGLRenderingContext && Dw.push(...gp(Pw.WebGLRenderingContext.prototype, Yj.WebGL, ww, Uw, Fw, Pw)), "undefined" !== typeof Pw.WebGL2RenderingContext && Dw.push(...gp(Pw.WebGL2RenderingContext.prototype, Yj.WebGL2, ww, Uw, Fw, Pw)), () => {
              Dw.forEach((ww => ww()))
            }
          }(this.processMutation.bind(this), ww, Pw, Uw);
        this.resetObservers = () => {
          Fw(), Dw(), uw()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ww = Pw => {
          this.rafStamps.latestId = Pw, requestAnimationFrame(ww)
        };
        requestAnimationFrame(ww)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ww, Pw) => {
          const Uw = this.mirror.getId(Pw);
          this.flushPendingCanvasMutationFor(Pw, Uw)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ww, Pw) {
        if (this.frozen || this.locked) return;
        const Uw = this.pendingCanvasMutations.get(ww);
        if (!Uw || -1 === Pw) return;
        const Fw = Uw.map((ww => {
            const {
              type: Pw,
              ...Uw
            } = ww;
            return Uw
          })),
          {
            type: Dw
          } = Uw[0];
        this.mutationCb({
          id: Pw,
          type: Dw,
          commands: Fw
        }), this.pendingCanvasMutations.delete(ww)
      }
    }
    class Ap {
      constructor(ww) {
        uw(this, "trackedLinkElements", new WeakSet), uw(this, "mutationCb"), uw(this, "adoptedStyleSheetCb"), uw(this, "styleMirror", new lj), this.mutationCb = ww.mutationCb, this.adoptedStyleSheetCb = ww.adoptedStyleSheetCb
      }
      attachLinkElement(ww, Pw) {
        "_cssText" in Pw.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Pw.id,
            attributes: Pw.attributes
          }]
        }), this.trackLinkElement(ww)
      }
      trackLinkElement(ww) {
        this.trackedLinkElements.has(ww) || (this.trackedLinkElements.add(ww), this.trackStylesheetInLinkElement(ww))
      }
      adoptStyleSheets(ww, Pw) {
        if (0 === ww.length) return;
        const Uw = {
            id: Pw,
            styleIds: []
          },
          Fw = [];
        for (const Dw of ww) {
          let ww;
          this.styleMirror.has(Dw) ? ww = this.styleMirror.getId(Dw) : (ww = this.styleMirror.add(Dw), Fw.push({
            styleId: ww,
            rules: Array.from(Dw.rules || CSSRule, ((ww, Pw) => ({
              rule: dw(ww, Dw.href),
              index: Pw
            })))
          })), Uw.styleIds.push(ww)
        }
        Fw.length > 0 && (Uw.styles = Fw), this.adoptedStyleSheetCb(Uw)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ww) {}
    }
    class lp {
      constructor() {
        uw(this, "nodeMap", new WeakMap), uw(this, "active", !1)
      }
      inOtherBuffer(ww, Pw) {
        const Uw = this.nodeMap.get(ww);
        return Uw && Array.from(Uw).some((ww => ww !== Pw))
      }
      add(ww, Pw) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ww, (this.nodeMap.get(ww) || new Set).add(Pw))
      }
      destroy() {}
    }
    let dp, Hp, qp, Mp = !1;
    try {
      if (2 !== Array.from([1], (ww => 2 * ww))[0]) {
        const ww = document.createElement("iframe");
        document.body.appendChild(ww), Array.from = (null == (Fw = ww.contentWindow) ? void 0 : Fw.Array.from) || Array.from, document.body.removeChild(ww)
      }
    } catch (Qo) {
      console.debug("Unable to override Array.from", Qo)
    }
    const mp = qw();

    function fp() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Pw,
        checkoutEveryNms: Uw,
        checkoutEveryNth: Fw,
        blockClass: Dw = "rr-block",
        blockSelector: uw = null,
        ignoreClass: jw = "rr-ignore",
        ignoreSelector: pw = null,
        maskTextClass: ow = "rr-mask",
        maskTextSelector: Lw = null,
        inlineStylesheet: Kw = !0,
        maskAllInputs: tw,
        maskInputOptions: ew,
        slimDOMOptions: Qw,
        maskInputFn: hw,
        maskTextFn: Ew,
        hooks: Zw,
        packFn: gw,
        sampling: Ww = {},
        dataURLOptions: nw = {},
        mousemoveWait: sw,
        recordDOM: aw = !0,
        recordCanvas: Aw = !1,
        recordCrossOriginIframes: lw = !1,
        recordAfter: dw = ("DOMContentLoaded" === ww.recordAfter ? ww.recordAfter : "load"),
        userTriggeredOnInput: qw = !1,
        collectFonts: Mw = !1,
        inlineImages: mw = !1,
        plugins: fw,
        keepIframeSrcFn: Bw = () => !1,
        ignoreCSSAttributes: zw = new Set([]),
        errorHandler: Yw
      } = ww;
      Rj = Yw;
      const Sw = !lw || window.parent === window;
      let iw = !1;
      if (!Sw) try {
        window.parent.document && (iw = !1)
      } catch (Iw) {
        iw = !0
      }
      if (Sw && !Pw) throw new Error("emit function is required");
      if (!Sw && !iw) return () => {};
      void 0 !== sw && void 0 === Ww.mousemove && (Ww.mousemove = sw), mp.reset();
      const kw = !0 === tw ? {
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
        } : void 0 !== ew ? ew : {
          password: !0
        },
        xw = oP(Qw);
      let Gw;
      Qj();
      let vw = 0;
      const Cw = ww => {
        for (const Pw of fw || []) Pw.eventProcessor && (ww = Pw.eventProcessor(ww));
        return gw && !iw && (ww = gw(ww)), ww
      };
      dp = (ww, Dw) => {
        var uw;
        const jw = ww;
        if (jw.timestamp = Iu(), !(null == (uw = cj[0]) ? void 0 : uw.isFrozen()) || jw.type === mj.FullSnapshot || jw.type === mj.IncrementalSnapshot && jw.data.source === fj.Mutation || cj.forEach((ww => ww.unfreeze())), Sw) null == Pw || Pw(Cw(jw), Dw);
        else if (iw) {
          const ww = {
            type: "rrweb",
            event: Cw(jw),
            origin: window.location.origin,
            isCheckout: Dw
          };
          window.parent.postMessage(ww, "*")
        }
        if (jw.type === mj.FullSnapshot) Gw = jw, vw = 0;
        else if (jw.type === mj.IncrementalSnapshot) {
          if (jw.data.source === fj.Mutation && jw.data.isAttachIframe) return;
          vw++;
          const ww = Fw && vw >= Fw,
            Pw = Uw && jw.timestamp - Gw.timestamp > Uw;
          (ww || Pw) && Hp(!0)
        }
      };
      const yw = ww => {
          dp({
            type: mj.IncrementalSnapshot,
            data: {
              source: fj.Mutation,
              ...ww
            }
          })
        },
        Rw = ww => dp({
          type: mj.IncrementalSnapshot,
          data: {
            source: fj.Scroll,
            ...ww
          }
        }),
        Ow = ww => dp({
          type: mj.IncrementalSnapshot,
          data: {
            source: fj.CanvasMutation,
            ...ww
          }
        }),
        Tw = new Ap({
          mutationCb: yw,
          adoptedStyleSheetCb: ww => dp({
            type: mj.IncrementalSnapshot,
            data: {
              source: fj.AdoptedStyleSheet,
              ...ww
            }
          })
        }),
        Jw = new jp({
          mirror: mp,
          mutationCb: yw,
          stylesheetManager: Tw,
          recordCrossOriginIframes: lw,
          wrappedEmit: dp
        });
      for (const Hw of fw || []) Hw.getMirror && Hw.getMirror({
        nodeMirror: mp,
        crossOriginIframeMirror: Jw.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Jw.crossOriginIframeStyleMirror
      });
      const Vw = new lp;
      qp = new ap({
        recordCanvas: Aw,
        mutationCb: Ow,
        win: window,
        blockClass: Dw,
        blockSelector: uw,
        mirror: mp,
        sampling: Ww.canvas,
        dataURLOptions: nw
      });
      const rw = new pp({
        mutationCb: yw,
        scrollCb: Rw,
        bypassOptions: {
          blockClass: Dw,
          blockSelector: uw,
          maskTextClass: ow,
          maskTextSelector: Lw,
          inlineStylesheet: Kw,
          maskInputOptions: kw,
          dataURLOptions: nw,
          maskTextFn: Ew,
          maskInputFn: hw,
          recordCanvas: Aw,
          inlineImages: mw,
          sampling: Ww,
          slimDOMOptions: xw,
          iframeManager: Jw,
          stylesheetManager: Tw,
          canvasManager: qp,
          keepIframeSrcFn: Bw,
          processedNodeManager: Vw
        },
        mirror: mp
      });
      Hp = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!aw) return;
        dp({
          type: mj.Meta,
          data: {
            href: window.location.href,
            width: jj(),
            height: uj()
          }
        }, ww), Tw.reset(), rw.init(), cj.forEach((ww => ww.lock()));
        const Pw = function(ww, Pw) {
          const {
            mirror: Uw = new Hw,
            blockClass: Fw = "rr-block",
            blockSelector: Dw = null,
            maskTextClass: uw = "rr-mask",
            maskTextSelector: jw = null,
            inlineStylesheet: pw = !0,
            inlineImages: ow = !1,
            recordCanvas: Lw = !1,
            maskAllInputs: Kw = !1,
            maskTextFn: tw,
            maskInputFn: ew,
            slimDOM: Qw = !1,
            dataURLOptions: hw,
            preserveWhiteSpace: Ew,
            onSerialize: Zw,
            onIframeLoad: gw,
            iframeLoadTimeout: Ww,
            onStylesheetLoad: nw,
            stylesheetLoadTimeout: sw,
            keepIframeSrcFn: aw = () => !1
          } = Pw;
          return LP(ww, {
            doc: ww,
            mirror: Uw,
            blockClass: Fw,
            blockSelector: Dw,
            maskTextClass: uw,
            maskTextSelector: jw,
            skipChild: !1,
            inlineStylesheet: pw,
            maskInputOptions: !0 === Kw ? {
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
            } : !1 === Kw ? {
              password: !0
            } : Kw,
            maskTextFn: tw,
            maskInputFn: ew,
            slimDOMOptions: oP(Qw),
            dataURLOptions: hw,
            inlineImages: ow,
            recordCanvas: Lw,
            preserveWhiteSpace: Ew,
            onSerialize: Zw,
            onIframeLoad: gw,
            iframeLoadTimeout: Ww,
            onStylesheetLoad: nw,
            stylesheetLoadTimeout: sw,
            keepIframeSrcFn: aw,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: mp,
          blockClass: Dw,
          blockSelector: uw,
          maskTextClass: ow,
          maskTextSelector: Lw,
          inlineStylesheet: Kw,
          maskAllInputs: kw,
          maskTextFn: Ew,
          maskInputFn: hw,
          slimDOM: xw,
          dataURLOptions: nw,
          recordCanvas: Aw,
          inlineImages: mw,
          onSerialize: ww => {
            Zj(ww, mp) && Jw.addIframe(ww), gj(ww, mp) && Tw.trackLinkElement(ww), nj(ww) && rw.addShadowRoot(Nu.shadowRoot(ww), document)
          },
          onIframeLoad: (ww, Pw) => {
            Jw.attachIframe(ww, Pw), rw.observeAttachShadow(ww)
          },
          onStylesheetLoad: (ww, Pw) => {
            Tw.attachLinkElement(ww, Pw)
          },
          keepIframeSrcFn: Bw
        });
        if (!Pw) return console.warn("Failed to snapshot the document");
        dp({
          type: mj.FullSnapshot,
          data: {
            node: Pw,
            initialOffset: Dj(window)
          }
        }, ww), cj.forEach((ww => ww.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Tw.adoptStyleSheets(document.adoptedStyleSheets, mp.getId(document))
      };
      try {
        const ww = [],
          Pw = ww => {
            var Pw;
            return Oj(Pp)({
              mutationCb: yw,
              mousemoveCb: (ww, Pw) => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: Pw,
                  positions: ww
                }
              }),
              mouseInteractionCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.MouseInteraction,
                  ...ww
                }
              }),
              scrollCb: Rw,
              viewportResizeCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.ViewportResize,
                  ...ww
                }
              }),
              inputCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.Input,
                  ...ww
                }
              }),
              mediaInteractionCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.MediaInteraction,
                  ...ww
                }
              }),
              styleSheetRuleCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.StyleSheetRule,
                  ...ww
                }
              }),
              styleDeclarationCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.StyleDeclaration,
                  ...ww
                }
              }),
              canvasMutationCb: Ow,
              fontCb: ww => dp({
                type: mj.IncrementalSnapshot,
                data: {
                  source: fj.Font,
                  ...ww
                }
              }),
              selectionCb: ww => {
                dp({
                  type: mj.IncrementalSnapshot,
                  data: {
                    source: fj.Selection,
                    ...ww
                  }
                })
              },
              customElementCb: ww => {
                dp({
                  type: mj.IncrementalSnapshot,
                  data: {
                    source: fj.CustomElement,
                    ...ww
                  }
                })
              },
              blockClass: Dw,
              ignoreClass: jw,
              ignoreSelector: pw,
              maskTextClass: ow,
              maskTextSelector: Lw,
              maskInputOptions: kw,
              inlineStylesheet: Kw,
              sampling: Ww,
              recordDOM: aw,
              recordCanvas: Aw,
              inlineImages: mw,
              userTriggeredOnInput: qw,
              collectFonts: Mw,
              doc: ww,
              maskInputFn: hw,
              maskTextFn: Ew,
              keepIframeSrcFn: Bw,
              blockSelector: uw,
              slimDOMOptions: xw,
              dataURLOptions: nw,
              mirror: mp,
              iframeManager: Jw,
              stylesheetManager: Tw,
              shadowDomManager: rw,
              processedNodeManager: Vw,
              canvasManager: qp,
              ignoreCSSAttributes: zw,
              plugins: (null == (Pw = null == fw ? void 0 : fw.filter((ww => ww.observer))) ? void 0 : Pw.map((ww => ({
                observer: ww.observer,
                options: ww.options,
                callback: Pw => dp({
                  type: mj.Plugin,
                  data: {
                    plugin: ww.name,
                    payload: Pw
                  }
                })
              })))) || []
            }, Zw)
          };
        Jw.addLoadListener((Uw => {
          try {
            ww.push(Pw(Uw.contentDocument))
          } catch (Fw) {
            console.warn(Fw)
          }
        }));
        const Uw = () => {
          Hp(), ww.push(Pw(document)), Mp = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Uw() : (ww.push(bu("DOMContentLoaded", (() => {
          dp({
            type: mj.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === dw && Uw()
        }))), ww.push(bu("load", (() => {
          dp({
            type: mj.Load,
            data: {}
          }), "load" === dw && Uw()
        }), window))), () => {
          ww.forEach((ww => {
            try {
              ww()
            } catch (Pw) {
              String(Pw).toLowerCase().includes("cross-origin") || console.warn(Pw)
            }
          })), Vw.destroy(), Mp = !1, Rj = void 0
        }
      } catch (Xw) {
        console.warn(Xw)
      }
    }

    function Bp() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Pw.documentElement.style && !0 !== ww.__forceSmoothScrollPolyfill__) return;
      const Uw = ww.HTMLElement || ww.Element,
        Fw = {
          scroll: ww.scroll || ww.scrollTo,
          scrollBy: ww.scrollBy,
          elementScroll: Uw.prototype.scroll || pw,
          scrollIntoView: Uw.prototype.scrollIntoView
        },
        Dw = ww.performance && ww.performance.now ? ww.performance.now.bind(ww.performance) : Date.now;
      const uw = (jw = ww.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(jw) ? 1 : 0);
      var jw;

      function pw(ww, Pw) {
        this.scrollLeft = ww, this.scrollTop = Pw
      }

      function ow(ww) {
        if (null === ww || "object" !== typeof ww || void 0 === ww.behavior || "auto" === ww.behavior || "instant" === ww.behavior) return !0;
        if ("object" === typeof ww && "smooth" === ww.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ww.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Lw(ww, Pw) {
        return "Y" === Pw ? ww.clientHeight + uw < ww.scrollHeight : "X" === Pw ? ww.clientWidth + uw < ww.scrollWidth : void 0
      }

      function Kw(Pw, Uw) {
        const Fw = ww.getComputedStyle(Pw, null)["overflow" + Uw];
        return "auto" === Fw || "scroll" === Fw
      }

      function tw(ww) {
        const Pw = Lw(ww, "Y") && Kw(ww, "Y"),
          Uw = Lw(ww, "X") && Kw(ww, "X");
        return Pw || Uw
      }

      function ew(Pw) {
        let Uw, Fw, uw, jw = (Dw() - Pw.startTime) / 468;
        var pw;
        jw = jw > 1 ? 1 : jw, pw = jw, Uw = .5 * (1 - Math.cos(Math.PI * pw)), Fw = Pw.startX + (Pw.x - Pw.startX) * Uw, uw = Pw.startY + (Pw.y - Pw.startY) * Uw, Pw.method.call(Pw.scrollable, Fw, uw), Fw === Pw.x && uw === Pw.y || ww.requestAnimationFrame(ew.bind(ww, Pw))
      }

      function Qw(Uw, uw, jw) {
        let ow, Lw, Kw, tw;
        const Qw = Dw();
        Uw === Pw.body ? (ow = ww, Lw = ww.scrollX || ww.pageXOffset, Kw = ww.scrollY || ww.pageYOffset, tw = Fw.scroll) : (ow = Uw, Lw = Uw.scrollLeft, Kw = Uw.scrollTop, tw = pw), ew({
          scrollable: ow,
          method: tw,
          startTime: Qw,
          startX: Lw,
          startY: Kw,
          x: uw,
          y: jw
        })
      }
      ww.scroll = ww.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== ow(arguments[0]) ? Qw.call(ww, Pw.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ww.scrollX || ww.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ww.scrollY || ww.pageYOffset) : Fw.scroll.call(ww, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ww.scrollX || ww.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ww.scrollY || ww.pageYOffset))
      }, ww.scrollBy = function() {
        void 0 !== arguments[0] && (ow(arguments[0]) ? Fw.scrollBy.call(ww, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Qw.call(ww, Pw.body, ~~arguments[0].left + (ww.scrollX || ww.pageXOffset), ~~arguments[0].top + (ww.scrollY || ww.pageYOffset)))
      }, Uw.prototype.scroll = Uw.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === ow(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Fw.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ww = arguments[0].left,
          Pw = arguments[0].top;
        Qw.call(this, this, "undefined" === typeof ww ? this.scrollLeft : ~~ww, "undefined" === typeof Pw ? this.scrollTop : ~~Pw)
      }, Uw.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== ow(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Fw.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Uw.prototype.scrollIntoView = function() {
        if (!0 === ow(arguments[0])) return void Fw.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Uw = function(ww) {
            for (; ww !== Pw.body && !1 === tw(ww);) ww = ww.parentNode || ww.host;
            return ww
          }(this),
          Dw = Uw.getBoundingClientRect(),
          uw = this.getBoundingClientRect();
        Uw !== Pw.body ? (Qw.call(this, Uw, Uw.scrollLeft + uw.left - Dw.left, Uw.scrollTop + uw.top - Dw.top), "fixed" !== ww.getComputedStyle(Uw).position && ww.scrollBy({
          left: Dw.left,
          top: Dw.top,
          behavior: "smooth"
        })) : ww.scrollBy({
          left: uw.left,
          top: uw.top,
          behavior: "smooth"
        })
      }
    }
    fp.addCustomEvent = (ww, Pw) => {
      if (!Mp) throw new Error("please add custom event after start recording");
      dp({
        type: mj.Custom,
        data: {
          tag: ww,
          payload: Pw
        }
      })
    }, fp.freezePage = () => {
      cj.forEach((ww => ww.freeze()))
    }, fp.takeFullSnapshot = ww => {
      if (!Mp) throw new Error("please take full snapshot after start recording");
      Hp(ww)
    }, fp.mirror = mp;
    class zp {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Pw = arguments.length > 1 ? arguments[1] : void 0;
        uw(this, "timeOffset", 0), uw(this, "speed"), uw(this, "actions"), uw(this, "raf", null), uw(this, "lastTimestamp"), this.actions = ww, this.speed = Pw.speed
      }
      addAction(ww) {
        const Pw = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ww.delay) this.actions.push(ww);
        else {
          const Pw = this.findActionIndex(ww);
          this.actions.splice(Pw, 0, ww)
        }
        Pw && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ww = performance.now();
        for (this.timeOffset += (ww - this.lastTimestamp) * this.speed, this.lastTimestamp = ww; this.actions.length;) {
          const ww = this.actions[0];
          if (!(this.timeOffset >= ww.delay)) break;
          this.actions.shift(), ww.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ww) {
        this.speed = ww
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ww) {
        let Pw = 0,
          Uw = this.actions.length - 1;
        for (; Pw <= Uw;) {
          const Fw = Math.floor((Pw + Uw) / 2);
          if (this.actions[Fw].delay < ww.delay) Pw = Fw + 1;
          else {
            if (!(this.actions[Fw].delay > ww.delay)) return Fw + 1;
            Uw = Fw - 1
          }
        }
        return Pw
      }
    }

    function Yp(ww, Pw) {
      if (ww.type === mj.IncrementalSnapshot && ww.data.source === fj.MouseMove && ww.data.positions && ww.data.positions.length) {
        const Uw = ww.data.positions[0].timeOffset,
          Fw = ww.timestamp + Uw;
        return ww.delay = Fw - Pw, Fw - Pw
      }
      return ww.delay = ww.timestamp - Pw, ww.delay
    }

    function Sp(ww, Pw) {
      var Uw = "function" == typeof Symbol && ww[Symbol.iterator];
      if (!Uw) return ww;
      var Fw, Dw, uw = Uw.call(ww),
        jw = [];
      try {
        for (;
          (void 0 === Pw || Pw-- > 0) && !(Fw = uw.next()).done;) jw.push(Fw.value)
      } catch (pw) {
        Dw = {
          error: pw
        }
      } finally {
        try {
          Fw && !Fw.done && (Uw = uw.return) && Uw.call(uw)
        } finally {
          if (Dw) throw Dw.error
        }
      }
      return jw
    }
    var ip, kp;
    (kp = ip || (ip = {}))[kp.NotStarted = 0] = "NotStarted", kp[kp.Running = 1] = "Running", kp[kp.Stopped = 2] = "Stopped";
    var xp = {
      type: "xstate.init"
    };

    function Gp(ww) {
      return void 0 === ww ? [] : [].concat(ww)
    }

    function vp(ww) {
      return {
        type: "xstate.assign",
        assignment: ww
      }
    }

    function Cp(ww, Pw) {
      return "string" == typeof(ww = "string" == typeof ww && Pw && Pw[ww] ? Pw[ww] : ww) ? {
        type: ww
      } : "function" == typeof ww ? {
        type: ww.name,
        exec: ww
      } : ww
    }

    function yp(ww) {
      return function(Pw) {
        return ww === Pw
      }
    }

    function Rp(ww) {
      return "string" == typeof ww ? {
        type: ww
      } : ww
    }

    function Op(ww, Pw) {
      return {
        value: ww,
        context: Pw,
        actions: [],
        changed: !1,
        matches: yp(ww)
      }
    }

    function cp(ww, Pw, Uw) {
      var Fw = Pw,
        Dw = !1;
      return [ww.filter((function(ww) {
        if ("xstate.assign" === ww.type) {
          Dw = !0;
          var Pw = Object.assign({}, Fw);
          return "function" == typeof ww.assignment ? Pw = ww.assignment(Fw, Uw) : Object.keys(ww.assignment).forEach((function(Dw) {
            Pw[Dw] = "function" == typeof ww.assignment[Dw] ? ww.assignment[Dw](Fw, Uw) : ww.assignment[Dw]
          })), Fw = Pw, !1
        }
        return !0
      })), Fw, Dw]
    }

    function Tp(ww, Pw) {
      void 0 === Pw && (Pw = {});
      var Uw = Sp(cp(Gp(ww.states[ww.initial].entry).map((function(ww) {
          return Cp(ww, Pw.actions)
        })), ww.context, xp), 2),
        Fw = Uw[0],
        Dw = Uw[1],
        uw = {
          config: ww,
          _options: Pw,
          initialState: {
            value: ww.initial,
            actions: Fw,
            context: Dw,
            matches: yp(ww.initial)
          },
          transition: function(Pw, Uw) {
            var Fw, Dw, jw = "string" == typeof Pw ? {
                value: Pw,
                context: ww.context
              } : Pw,
              pw = jw.value,
              ow = jw.context,
              Lw = Rp(Uw),
              Kw = ww.states[pw];
            if (Kw.on) {
              var tw = Gp(Kw.on[Lw.type]);
              try {
                for (var ew = function(ww) {
                    var Pw = "function" == typeof Symbol && Symbol.iterator,
                      Uw = Pw && ww[Pw],
                      Fw = 0;
                    if (Uw) return Uw.call(ww);
                    if (ww && "number" == typeof ww.length) return {
                      next: function() {
                        return ww && Fw >= ww.length && (ww = void 0), {
                          value: ww && ww[Fw++],
                          done: !ww
                        }
                      }
                    };
                    throw new TypeError(Pw ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(tw), Qw = ew.next(); !Qw.done; Qw = ew.next()) {
                  var hw = Qw.value;
                  if (void 0 === hw) return Op(pw, ow);
                  var Ew = "string" == typeof hw ? {
                      target: hw
                    } : hw,
                    Zw = Ew.target,
                    gw = Ew.actions,
                    Ww = void 0 === gw ? [] : gw,
                    nw = Ew.cond,
                    sw = void 0 === nw ? function() {
                      return !0
                    } : nw,
                    aw = void 0 === Zw,
                    Aw = null != Zw ? Zw : pw,
                    lw = ww.states[Aw];
                  if (sw(ow, Lw)) {
                    var dw = Sp(cp((aw ? Gp(Ww) : [].concat(Kw.exit, Ww, lw.entry).filter((function(ww) {
                        return ww
                      }))).map((function(ww) {
                        return Cp(ww, uw._options.actions)
                      })), ow, Lw), 3),
                      Hw = dw[0],
                      qw = dw[1],
                      Mw = dw[2],
                      mw = null != Zw ? Zw : pw;
                    return {
                      value: mw,
                      context: qw,
                      actions: Hw,
                      changed: Zw !== pw || Hw.length > 0 || Mw,
                      matches: yp(mw)
                    }
                  }
                }
              } catch (kp) {
                Fw = {
                  error: kp
                }
              } finally {
                try {
                  Qw && !Qw.done && (Dw = ew.return) && Dw.call(ew)
                } finally {
                  if (Fw) throw Fw.error
                }
              }
            }
            return Op(pw, ow)
          }
        };
      return uw
    }
    var Jp = function(ww, Pw) {
      return ww.actions.forEach((function(Uw) {
        var Fw = Uw.exec;
        return Fw && Fw(ww.context, Pw)
      }))
    };

    function Vp(ww) {
      var Pw = ww.initialState,
        Uw = ip.NotStarted,
        Fw = new Set,
        Dw = {
          _machine: ww,
          send: function(Dw) {
            Uw === ip.Running && (Pw = ww.transition(Pw, Dw), Jp(Pw, Rp(Dw)), Fw.forEach((function(ww) {
              return ww(Pw)
            })))
          },
          subscribe: function(ww) {
            return Fw.add(ww), ww(Pw), {
              unsubscribe: function() {
                return Fw.delete(ww)
              }
            }
          },
          start: function(Fw) {
            if (Fw) {
              var uw = "object" == typeof Fw ? Fw : {
                context: ww.config.context,
                value: Fw
              };
              Pw = {
                value: uw.value,
                actions: [],
                context: uw.context,
                matches: yp(uw.value)
              }
            }
            return Uw = ip.Running, Jp(Pw, xp), Dw
          },
          stop: function() {
            return Uw = ip.Stopped, Fw.clear(), Dw
          },
          get state() {
            return Pw
          },
          get status() {
            return Uw
          }
        };
      return Dw
    }

    function rp(ww, Pw) {
      let {
        getCastFn: Uw,
        applyEventsSynchronously: Fw,
        emitter: Dw
      } = Pw;
      return Vp(Tp({
        id: "player",
        context: ww,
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
          castEvent: vp({
            lastPlayedEvent: (ww, Pw) => "CAST_EVENT" === Pw.type ? Pw.payload.event : ww.lastPlayedEvent
          }),
          recordTimeOffset: vp(((ww, Pw) => {
            let Uw = ww.timeOffset;
            return "payload" in Pw && "timeOffset" in Pw.payload && (Uw = Pw.payload.timeOffset), {
              ...ww,
              timeOffset: Uw,
              baselineTime: ww.events[0].timestamp + Uw
            }
          })),
          play(ww) {
            var Pw;
            const {
              timer: uw,
              events: jw,
              baselineTime: pw,
              lastPlayedEvent: ow
            } = ww;
            uw.clear();
            for (const Uw of jw) Yp(Uw, pw);
            const Lw = function(ww, Pw) {
              for (let Uw = ww.length - 1; Uw >= 0; Uw--) {
                const Fw = ww[Uw];
                if (Fw.type === mj.Meta && Fw.timestamp <= Pw) return ww.slice(Uw)
              }
              return ww
            }(jw, pw);
            let Kw = null == ow ? void 0 : ow.timestamp;
            (null == ow ? void 0 : ow.type) === mj.IncrementalSnapshot && ow.data.source === fj.MouseMove && (Kw = ow.timestamp + (null == (Pw = ow.data.positions[0]) ? void 0 : Pw.timeOffset)), pw < (Kw || 0) && Dw.emit(ij.PlayBack);
            const tw = new Array;
            for (const Fw of Lw)
              if (!(Kw && Kw < pw && (Fw.timestamp <= Kw || Fw === ow)))
                if (Fw.timestamp < pw) tw.push(Fw);
                else {
                  const ww = Uw(Fw, !1);
                  uw.addAction({
                    doAction: () => {
                      ww()
                    },
                    delay: Fw.delay
                  })
                } Fw(tw), Dw.emit(ij.Flush), uw.start()
          },
          pause(ww) {
            ww.timer.clear()
          },
          resetLastPlayedEvent: vp((ww => ({
            ...ww,
            lastPlayedEvent: null
          }))),
          startLive: vp({
            baselineTime: (ww, Pw) => (ww.timer.start(), "TO_LIVE" === Pw.type && Pw.payload.baselineTime ? Pw.payload.baselineTime : Date.now())
          }),
          addEvent: vp(((ww, Pw) => {
            const {
              baselineTime: Fw,
              timer: Dw,
              events: uw
            } = ww;
            if ("ADD_EVENT" === Pw.type) {
              const {
                event: ww
              } = Pw.payload;
              Yp(ww, Fw);
              let jw = uw.length - 1;
              if (!uw[jw] || uw[jw].timestamp <= ww.timestamp) uw.push(ww);
              else {
                let Pw = -1,
                  Uw = 0;
                for (; Uw <= jw;) {
                  const Pw = Math.floor((Uw + jw) / 2);
                  uw[Pw].timestamp <= ww.timestamp ? Uw = Pw + 1 : jw = Pw - 1
                } - 1 === Pw && (Pw = Uw), uw.splice(Pw, 0, ww)
              }
              const pw = ww.timestamp < Fw,
                ow = Uw(ww, pw);
              pw ? ow() : Dw.isActive() && Dw.addAction({
                doAction: () => {
                  ow()
                },
                delay: ww.delay
              })
            }
            return {
              ...ww,
              events: uw
            }
          }))
        }
      }))
    }
    const Ip = new Map;

    function Xp(ww, Pw) {
      let Uw = Ip.get(ww);
      return Uw || (Uw = new Map, Ip.set(ww, Uw)), Uw.has(Pw) || Uw.set(Pw, []), Uw.get(Pw)
    }

    function Np(ww, Pw, Uw) {
      return async Fw => {
        if (Fw && "object" === typeof Fw && "rr_type" in Fw) {
          if (Uw && (Uw.isUnchanged = !1), "ImageBitmap" === Fw.rr_type && "args" in Fw) {
            const Dw = await Np(ww, Pw, Uw)(Fw.args);
            return await createImageBitmap.apply(null, Dw)
          }
          if ("index" in Fw) {
            if (Uw || null === Pw) return Fw;
            const {
              rr_type: ww,
              index: Dw
            } = Fw;
            return Xp(Pw, ww)[Dw]
          }
          if ("args" in Fw) {
            const {
              rr_type: Dw,
              args: uw
            } = Fw;
            return new(0, window[Dw])(...await Promise.all(uw.map(Np(ww, Pw, Uw))))
          }
          if ("base64" in Fw) return function(ww) {
            var Pw, Uw, Fw, Dw, uw, jw = .75 * ww.length,
              pw = ww.length,
              ow = 0;
            "=" === ww[ww.length - 1] && (jw--, "=" === ww[ww.length - 2] && jw--);
            var Lw = new ArrayBuffer(jw),
              Kw = new Uint8Array(Lw);
            for (Pw = 0; Pw < pw; Pw += 4) Uw = Lp[ww.charCodeAt(Pw)], Fw = Lp[ww.charCodeAt(Pw + 1)], Dw = Lp[ww.charCodeAt(Pw + 2)], uw = Lp[ww.charCodeAt(Pw + 3)], Kw[ow++] = Uw << 2 | Fw >> 4, Kw[ow++] = (15 & Fw) << 4 | Dw >> 2, Kw[ow++] = (3 & Dw) << 6 | 63 & uw;
            return Lw
          }(Fw.base64);
          if ("src" in Fw) {
            const Pw = ww.get(Fw.src);
            if (Pw) return Pw;
            {
              const Pw = new Image;
              return Pw.src = Fw.src, ww.set(Fw.src, Pw), Pw
            }
          }
          if ("data" in Fw && "Blob" === Fw.rr_type) {
            const Dw = await Promise.all(Fw.data.map(Np(ww, Pw, Uw)));
            return new Blob(Dw, {
              type: Fw.type
            })
          }
        } else if (Array.isArray(Fw)) {
          return await Promise.all(Fw.map(Np(ww, Pw, Uw)))
        }
        return Fw
      }
    }
    const bp = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function wo(ww) {
      let {
        mutation: Pw,
        target: Uw,
        type: Fw,
        imageMap: Dw,
        errorHandler: uw
      } = ww;
      try {
        const ww = function(ww, Pw) {
          try {
            return Pw === Yj.WebGL ? ww.getContext("webgl") || ww.getContext("experimental-webgl") : ww.getContext("webgl2")
          } catch (Uw) {
            return null
          }
        }(Uw, Fw);
        if (!ww) return;
        if (Pw.setter) return void(ww[Pw.property] = Pw.args[0]);
        const uw = ww[Pw.property],
          jw = await Promise.all(Pw.args.map(Np(Dw, ww)));
        ! function(ww, Pw) {
          if (!(null == Pw ? void 0 : Pw.constructor)) return;
          const {
            name: Uw
          } = Pw.constructor;
          if (!bp.includes(Uw)) return;
          const Fw = Xp(ww, Uw);
          Fw.includes(Pw) || Fw.push(Pw)
        }(ww, uw.apply(ww, jw))
      } catch (jw) {
        uw(Pw, jw)
      }
    }
    async function Po(ww) {
      let {
        event: Pw,
        mutation: Uw,
        target: Fw,
        imageMap: Dw,
        canvasEventMap: uw,
        errorHandler: jw
      } = ww;
      try {
        const ww = uw.get(Pw) || Uw,
          pw = "commands" in ww ? ww.commands : [ww];
        if ([Yj.WebGL, Yj.WebGL2].includes(Uw.type)) {
          for (let ww = 0; ww < pw.length; ww++) {
            const Pw = pw[ww];
            await wo({
              mutation: Pw,
              type: Uw.type,
              target: Fw,
              imageMap: Dw,
              errorHandler: jw
            })
          }
          return
        }
        await async function(ww) {
          let {
            event: Pw,
            mutations: Uw,
            target: Fw,
            imageMap: Dw,
            errorHandler: uw
          } = ww;
          const jw = Fw.getContext("2d");
          if (!jw) return void uw(Uw[0], new Error("Canvas context is null"));
          const pw = Uw.map((async ww => Promise.all(ww.args.map(Np(Dw, jw)))));
          (await Promise.all(pw)).forEach(((ww, Fw) => {
            const pw = Uw[Fw];
            try {
              if (pw.setter) return void(jw[pw.property] = pw.args[0]);
              const Uw = jw[pw.property];
              "drawImage" === pw.property && "string" === typeof pw.args[0] ? (Dw.get(Pw), Uw.apply(jw, pw.args)) : Uw.apply(jw, ww)
            } catch (ow) {
              uw(pw, ow)
            }
          }))
        }({
          event: Pw,
          mutations: pw,
          target: Fw,
          imageMap: Dw,
          errorHandler: jw
        })
      } catch (pw) {
        jw(Uw, pw)
      }
    }
    class Uo {
      constructor(ww) {
        uw(this, "mediaMap", new Map), uw(this, "warn"), uw(this, "service"), uw(this, "speedService"), uw(this, "emitter"), uw(this, "getCurrentTime"), uw(this, "metadataCallbackMap", new Map), this.warn = ww.warn, this.service = ww.service, this.speedService = ww.speedService, this.emitter = ww.emitter, this.getCurrentTime = ww.getCurrentTime, this.emitter.on(ij.Start, this.start.bind(this)), this.emitter.on(ij.SkipStart, this.start.bind(this)), this.emitter.on(ij.Pause, this.pause.bind(this)), this.emitter.on(ij.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Pw, Uw) => {
          this.syncTargetWithState(Uw), ww.pause && Uw.pause()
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
      seekTo(ww) {
        let {
          time: Pw,
          target: Uw,
          mediaState: Fw
        } = ww;
        if (Fw.isPlaying) {
          const ww = (Pw - Fw.lastInteractionTimeOffset) / 1e3 * Fw.playbackRate,
            Dw = "duration" in Uw && Uw.duration;
          if (Number.isNaN(Dw)) return void this.waitForMetadata(Uw);
          let uw = Fw.currentTimeAtLastInteraction + ww;
          Uw.loop && !1 !== Dw && (uw %= Dw), Uw.currentTime = uw
        } else Uw.pause(), Uw.currentTime = Fw.currentTimeAtLastInteraction
      }
      waitForMetadata(ww) {
        if (this.metadataCallbackMap.has(ww)) return;
        if (!("addEventListener" in ww)) return;
        const Pw = () => {
          this.metadataCallbackMap.delete(ww);
          const Pw = this.mediaMap.get(ww);
          Pw && this.seekTo({
            time: this.getCurrentTime(),
            target: ww,
            mediaState: Pw
          })
        };
        this.metadataCallbackMap.set(ww, Pw), ww.addEventListener("loadedmetadata", Pw, {
          once: !0
        })
      }
      getMediaStateFromMutation(ww) {
        let {
          target: Pw,
          timeOffset: Uw,
          mutation: Fw
        } = ww;
        const Dw = this.mediaMap.get(Pw),
          {
            type: uw,
            playbackRate: jw,
            currentTime: pw,
            muted: ow,
            volume: Lw,
            loop: Kw
          } = Fw;
        return {
          isPlaying: uw === Sj.Play || uw !== Sj.Pause && ((null == Dw ? void 0 : Dw.isPlaying) || null !== Pw.getAttribute("autoplay")),
          currentTimeAtLastInteraction: pw ?? (null == Dw ? void 0 : Dw.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Uw,
          playbackRate: jw ?? (null == Dw ? void 0 : Dw.playbackRate) ?? 1,
          volume: Lw ?? (null == Dw ? void 0 : Dw.volume) ?? 1,
          muted: ow ?? (null == Dw ? void 0 : Dw.muted) ?? null === Pw.getAttribute("muted"),
          loop: Kw ?? (null == Dw ? void 0 : Dw.loop) ?? null === Pw.getAttribute("loop")
        }
      }
      syncTargetWithState(ww) {
        const Pw = this.mediaMap.get(ww);
        if (!Pw) return;
        const {
          muted: Uw,
          loop: Fw,
          volume: Dw,
          isPlaying: uw
        } = Pw, jw = this.service.state.matches("paused"), pw = Pw.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ww,
            mediaState: Pw
          }), ww.volume !== Dw && (ww.volume = Dw), ww.muted = Uw, ww.loop = Fw, ww.playbackRate !== pw && (ww.playbackRate = pw), uw && !jw ? ww.play() : ww.pause()
        } catch (ow) {
          this.warn(`Failed to replay media interactions: ${ow.message||ow}`)
        }
      }
      addMediaElements(ww, Pw, Uw) {
        if (!["AUDIO", "VIDEO"].includes(ww.nodeName)) return;
        const Fw = ww,
          Dw = Uw.getMeta(Fw);
        if (!Dw || !("attributes" in Dw)) return;
        const uw = this.service.state.matches("paused"),
          jw = Dw.attributes;
        let pw = !1;
        pw = jw.rr_mediaState ? "played" === jw.rr_mediaState : null !== Fw.getAttribute("autoplay"), pw && uw && Fw.pause();
        let ow = 1;
        "number" === typeof jw.rr_mediaPlaybackRate && (ow = jw.rr_mediaPlaybackRate);
        let Lw = !1;
        Lw = "boolean" === typeof jw.rr_mediaMuted ? jw.rr_mediaMuted : null !== Fw.getAttribute("muted");
        let Kw = !1;
        Kw = "boolean" === typeof jw.rr_mediaLoop ? jw.rr_mediaLoop : null !== Fw.getAttribute("loop");
        let tw = 1;
        "number" === typeof jw.rr_mediaVolume && (tw = jw.rr_mediaVolume);
        let ew = 0;
        "number" === typeof jw.rr_mediaCurrentTime && (ew = jw.rr_mediaCurrentTime), this.mediaMap.set(Fw, {
          isPlaying: pw,
          currentTimeAtLastInteraction: ew,
          lastInteractionTimeOffset: Pw,
          playbackRate: ow,
          volume: tw,
          muted: Lw,
          loop: Kw
        }), this.syncTargetWithState(Fw)
      }
      mediaMutation(ww) {
        let {
          target: Pw,
          timeOffset: Uw,
          mutation: Fw
        } = ww;
        this.mediaMap.set(Pw, this.getMediaStateFromMutation({
          target: Pw,
          timeOffset: Uw,
          mutation: Fw
        })), this.syncTargetWithState(Pw)
      }
      isSupportedMediaElement(ww) {
        return ["AUDIO", "VIDEO"].includes(ww.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Fo(ww, Pw) {
      if ("DIALOG" !== ww.nodeName || ww instanceof Pu) return;
      const Uw = ww,
        Fw = Uw.open,
        Dw = Fw && Uw.matches("dialog:modal"),
        uw = Uw.getAttribute("rr_open_mode"),
        jw = "string" === typeof(null == Pw ? void 0 : Pw.attributes.open) || "string" === typeof Uw.getAttribute("open"),
        pw = "modal" === uw;
      Fw && !(Dw && "non-modal" === uw || !Dw && pw) || (Uw.isConnected ? (Fw && Uw.close(), jw && (pw ? Uw.showModal() : Uw.show())) : console.warn("dialog is not attached to the dom", Uw))
    }

    function Do(ww, Pw) {
      if ("DIALOG" !== ww.nodeName || ww instanceof Pu) return;
      const Uw = ww;
      Uw.isConnected ? null === Pw.attributes.open && (Uw.removeAttribute("open"), Uw.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Uw)
    }
    const uo = function(ww) {
        return {
          all: ww = ww || new Map,
          on: function(Pw, Uw) {
            var Fw = ww.get(Pw);
            Fw ? Fw.push(Uw) : ww.set(Pw, [Uw])
          },
          off: function(Pw, Uw) {
            var Fw = ww.get(Pw);
            Fw && (Uw ? Fw.splice(Fw.indexOf(Uw) >>> 0, 1) : ww.set(Pw, []))
          },
          emit: function(Pw, Uw) {
            var Fw = ww.get(Pw);
            Fw && Fw.slice().map((function(ww) {
              ww(Uw)
            })), (Fw = ww.get("*")) && Fw.slice().map((function(ww) {
              ww(Pw, Uw)
            }))
          }
        }
      },
      jo = "[replayer]",
      po = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function oo(ww) {
      return ww.type == mj.IncrementalSnapshot && (ww.data.source == fj.TouchMove || ww.data.source == fj.MouseInteraction && ww.data.type == Bj.TouchStart)
    }
    class Lo {
      constructor(ww, Pw) {
        var Uw = this;
        if (uw(this, "wrapper"), uw(this, "iframe"), uw(this, "UNSAFE_replayCanvas", !1), uw(this, "service"), uw(this, "speedService"), uw(this, "config"), uw(this, "usingVirtualDom", !1), uw(this, "virtualDom", new lu), uw(this, "mouse"), uw(this, "mouseTail", null), uw(this, "tailPositions", []), uw(this, "emitter", uo()), uw(this, "nextUserInteractionEvent"), uw(this, "legacy_missingNodeRetryMap", {}), uw(this, "cache", NU()), uw(this, "imageMap", new Map), uw(this, "canvasEventMap", new Map), uw(this, "mirror", qw()), uw(this, "styleMirror", new lj), uw(this, "mediaManager"), uw(this, "firstFullSnapshot", null), uw(this, "newDocumentQueue", []), uw(this, "mousePos", null), uw(this, "touchActive", null), uw(this, "lastMouseDownEvent", null), uw(this, "lastHoveredRootNode"), uw(this, "lastSelectionData", null), uw(this, "constructedStyleMutations", []), uw(this, "adoptedStyleSheets", []), uw(this, "handleResize", (ww => {
            this.iframe.style.display = "inherit";
            for (const Pw of [this.mouseTail, this.iframe]) Pw && (Pw.setAttribute("width", String(ww.width)), Pw.setAttribute("height", String(ww.height)))
          })), uw(this, "applyEventsSynchronously", (ww => {
            for (const Pw of ww) {
              switch (Pw.type) {
                case mj.DomContentLoaded:
                case mj.Load:
                  continue;
                case mj.FullSnapshot:
                case mj.Meta:
                case mj.Plugin:
                case mj.IncrementalSnapshot:
              }
              this.getCastFn(Pw, !0)()
            }
          })), uw(this, "getCastFn", (function(ww) {
            let Pw, Fw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ww.type) {
              case mj.DomContentLoaded:
              case mj.Load:
                break;
              case mj.Custom:
                Pw = () => {
                  Uw.emitter.emit(ij.CustomEvent, ww)
                };
                break;
              case mj.Meta:
                Pw = () => Uw.emitter.emit(ij.Resize, {
                  width: ww.data.width,
                  height: ww.data.height
                });
                break;
              case mj.FullSnapshot:
                Pw = () => {
                  var Pw;
                  if (Uw.firstFullSnapshot) {
                    if (Uw.firstFullSnapshot === ww) return void(Uw.firstFullSnapshot = !0)
                  } else Uw.firstFullSnapshot = !0;
                  Uw.mediaManager.reset(), Uw.styleMirror.reset(), Uw.rebuildFullSnapshot(ww, Fw), null == (Pw = Uw.iframe.contentWindow) || Pw.scrollTo(ww.data.initialOffset)
                };
                break;
              case mj.IncrementalSnapshot:
                Pw = () => {
                  if (Uw.applyIncremental(ww, Fw), !Fw && (ww === Uw.nextUserInteractionEvent && (Uw.nextUserInteractionEvent = null, Uw.backToNormal()), Uw.config.skipInactive && !Uw.nextUserInteractionEvent)) {
                    for (const Pw of Uw.service.state.context.events)
                      if (!(Pw.timestamp <= ww.timestamp) && Uw.isUserInteraction(Pw)) {
                        Pw.delay - ww.delay > Uw.config.inactivePeriodThreshold * Uw.speedService.state.context.timer.speed && (Uw.nextUserInteractionEvent = Pw);
                        break
                      } if (Uw.nextUserInteractionEvent) {
                      const Pw = Uw.nextUserInteractionEvent.delay - ww.delay,
                        Fw = {
                          speed: Math.min(Math.round(Pw / 5e3), Uw.config.maxSpeed)
                        };
                      Uw.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Fw
                      }), Uw.emitter.emit(ij.SkipStart, Fw)
                    }
                  }
                }
            }
            return () => {
              Pw && Pw();
              for (const Pw of Uw.config.plugins || []) Pw.handler && Pw.handler(ww, Fw, {
                replayer: Uw
              });
              Uw.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ww
                }
              });
              const Dw = Uw.service.state.context.events.length - 1;
              if (!Uw.config.liveMode && ww === Uw.service.state.context.events[Dw]) {
                const Pw = () => {
                  Dw < Uw.service.state.context.events.length - 1 || (Uw.backToNormal(), Uw.service.send("END"), Uw.emitter.emit(ij.Finish))
                };
                let Fw = 50;
                ww.type === mj.IncrementalSnapshot && ww.data.source === fj.MouseMove && ww.data.positions.length && (Fw += Math.max(0, -ww.data.positions[0].timeOffset)), setTimeout(Pw, Fw)
              }
              Uw.emitter.emit(ij.EventCast, ww)
            }
          })), !(null == Pw ? void 0 : Pw.liveMode) && ww.length < 2) throw new Error("Replayer need at least 2 events.");
        const Fw = {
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
          mouseTail: po,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Fw, Pw), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(ij.Resize, this.handleResize), this.setupDom();
        for (const uw of this.config.plugins || []) uw.getMirror && uw.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(ij.Flush, (() => {
          if (this.usingVirtualDom) {
            const Uw = {
              mirror: this.mirror,
              applyCanvas: (ww, Pw, Uw) => {
                Po({
                  event: ww,
                  mutation: Pw,
                  target: Uw,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ww, Pw) => {
                ww.source === fj.StyleSheetRule ? this.applyStyleSheetRule(ww, Pw) : ww.source === fj.StyleDeclaration && this.applyStyleDeclaration(ww, Pw)
              },
              afterAppend: (ww, Pw) => {
                for (const Uw of this.config.plugins || []) Uw.onBuild && Uw.onBuild(ww, {
                  id: Pw,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Wu(this.iframe.contentDocument, this.virtualDom, Uw, this.virtualDom.mirror)
            } catch (ww) {
              this.warn(ww)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ww in this.legacy_missingNodeRetryMap) try {
                const Pw = this.legacy_missingNodeRetryMap[ww],
                  Fw = su(Pw.node, this.mirror, this.virtualDom.mirror);
                Wu(Fw, Pw.node, Uw, this.virtualDom.mirror), Pw.node = Fw
              } catch (Pw) {
                this.warn(Pw)
              }
            this.constructedStyleMutations.forEach((ww => {
              this.applyStyleSheetMutation(ww)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ww => {
              this.applyAdoptedStyleSheet(ww)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ww, Pw] = this.lastMouseDownEvent;
            ww.dispatchEvent(Pw)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(ij.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Dw = new zp([], {
          speed: this.config.speed
        });
        this.service = rp({
          events: ww.map((ww => Pw && Pw.unpackFn ? Pw.unpackFn(ww) : ww)).sort(((ww, Pw) => ww.timestamp - Pw.timestamp)),
          timer: Dw,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ww => {
          this.emitter.emit(ij.StateChange, {
            player: ww
          })
        })), this.speedService = Vp(Tp({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Dw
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
            setSpeed: (ww, Pw) => {
              "payload" in Pw && ww.timer.setSpeed(Pw.payload.speed)
            },
            recordSpeed: vp({
              normalSpeed: ww => ww.timer.speed
            }),
            restoreSpeed: ww => {
              ww.timer.setSpeed(ww.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ww => {
          this.emitter.emit(ij.StateChange, {
            speed: ww
          })
        })), this.mediaManager = new Uo({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const jw = this.service.state.context.events.find((ww => ww.type === mj.Meta)),
          pw = this.service.state.context.events.find((ww => ww.type === mj.FullSnapshot));
        if (jw) {
          const {
            width: ww,
            height: Pw
          } = jw.data;
          setTimeout((() => {
            this.emitter.emit(ij.Resize, {
              width: ww,
              height: Pw
            })
          }), 0)
        }
        pw && setTimeout((() => {
          var ww;
          this.firstFullSnapshot || (this.firstFullSnapshot = pw, this.rebuildFullSnapshot(pw), null == (ww = this.iframe.contentWindow) || ww.scrollTo(pw.data.initialOffset))
        }), 1), this.service.state.context.events.find(oo) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ww, Pw) {
        return this.emitter.on(ww, Pw), this
      }
      off(ww, Pw) {
        return this.emitter.off(ww, Pw), this
      }
      setConfig(ww) {
        Object.keys(ww).forEach((Pw => {
          ww[Pw], this.config[Pw] = ww[Pw]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ww.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ww.speed
          }
        }), "undefined" !== typeof ww.mouseTail && (!1 === ww.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ww = this.service.state.context.events[0],
          Pw = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ww.timestamp,
          endTime: Pw.timestamp,
          totalTime: Pw.timestamp - ww.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ww,
          events: Pw
        } = this.service.state.context;
        return ww - Pw[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Pw, Uw;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ww
          }
        }), null == (Uw = null == (Pw = this.iframe.contentDocument) ? void 0 : Pw.getElementsByTagName("html")[0]) || Uw.classList.remove("rrweb-paused"), this.emitter.emit(ij.Start)
      }
      pause(ww) {
        var Pw, Uw;
        void 0 === ww && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ww && (this.play(ww), this.service.send({
          type: "PAUSE"
        })), null == (Uw = null == (Pw = this.iframe.contentDocument) ? void 0 : Pw.getElementsByTagName("html")[0]) || Uw.classList.add("rrweb-paused"), this.emitter.emit(ij.Pause)
      }
      resume() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ww), this.emitter.emit(ij.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(ij.Destroy)
      }
      startLive(ww) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ww
          }
        })
      }
      addEvent(ww) {
        const Pw = this.config.unpackFn ? this.config.unpackFn(ww) : ww;
        oo(Pw) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Pw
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
        this.cache = NU()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ww) {
          var Pw;
          if (!ww.root.isConnected) throw new Error(bU);
          const Uw = ww.root.ownerDocument.createElement("iframe");
          for (const [Dw, uw] of Object.entries(ww.iframeAttributes || {})) "sandbox" !== Dw && Uw.setAttribute(Dw, uw);
          Uw.setAttribute("sandbox", "allow-same-origin"), ww.root.appendChild(Uw);
          const Fw = Uw.contentDocument;
          if (!Fw || !Uw.contentWindow) throw null == (Pw = Uw.parentNode) || Pw.removeChild(Uw), new Error(bU);
          return wF.add(Fw), Uw
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Bp(this.iframe.contentWindow, this.iframe.contentDocument), Qj(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Uw = [],
          Fw = new Set,
          Dw = (Pw, Dw) => {
            if ("DIALOG" === Pw.nodeName && Fw.add(Pw), this.collectIframeAndAttachDocument(Uw, Pw), this.mediaManager.isSupportedMediaElement(Pw)) {
              const {
                events: Uw
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Pw, ww.timestamp - Uw[0].timestamp, this.mirror)
            }
            for (const ww of this.config.plugins || []) ww.onBuild && ww.onBuild(Pw, {
              id: Dw,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), uF(ww.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Dw,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Dw(this.iframe.contentDocument, ww.data.node.id);
        for (const {
            mutationInQueue: pw,
            builtNode: ow
          }
          of Uw) this.attachDocumentToIframe(pw, ow), this.newDocumentQueue = this.newDocumentQueue.filter((ww => ww !== pw));
        const {
          documentElement: uw,
          head: jw
        } = this.iframe.contentDocument;
        this.insertStyleRules(uw, jw), Fw.forEach((ww => Fo(ww))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(ij.FullsnapshotRebuilded, ww), Pw || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ww, Pw) {
        var Uw;
        const Fw = (Dw = this.config.blockClass, [`.${Dw} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Dw;
        if (this.config.pauseAnimation && Fw.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Fw.length)
          if (this.usingVirtualDom) {
            const Uw = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Uw, Gu(Uw, this.virtualDom.unserializedId)), ww.insertBefore(Uw, Pw), Uw.rules.push({
              source: fj.StyleSheetRule,
              adds: Fw.map(((ww, Pw) => ({
                rule: ww,
                index: Pw
              })))
            })
          } else {
            const Dw = document.createElement("style");
            ww.insertBefore(Dw, Pw);
            for (let ww = 0; ww < Fw.length; ww++) null == (Uw = Dw.sheet) || Uw.insertRule(Fw[ww], ww)
          }
      }
      attachDocumentToIframe(ww, Pw) {
        const Uw = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Fw = [],
          Dw = new Set,
          uw = (ww, uw) => {
            "DIALOG" === ww.nodeName && Dw.add(ww), this.collectIframeAndAttachDocument(Fw, ww);
            const jw = Uw.getMeta(ww);
            if ((null == jw ? void 0 : jw.type) === kj.Element && "HTML" === (null == jw ? void 0 : jw.tagName.toUpperCase())) {
              const {
                documentElement: ww,
                head: Uw
              } = Pw.contentDocument;
              this.insertStyleRules(ww, Uw)
            }
            if (!this.usingVirtualDom)
              for (const Pw of this.config.plugins || []) Pw.onBuild && Pw.onBuild(ww, {
                id: uw,
                replayer: this
              })
          };
        DF(ww.node, {
          doc: Pw.contentDocument,
          mirror: Uw,
          hackCss: !0,
          skipChild: !1,
          afterAppend: uw,
          cache: this.cache
        }), uw(Pw.contentDocument, ww.node.id);
        for (const {
            mutationInQueue: jw,
            builtNode: pw
          }
          of Fw) this.attachDocumentToIframe(jw, pw), this.newDocumentQueue = this.newDocumentQueue.filter((ww => ww !== jw));
        Dw.forEach((ww => Fo(ww)))
      }
      collectIframeAndAttachDocument(ww, Pw) {
        if (Zj(Pw, this.mirror)) {
          const Uw = this.newDocumentQueue.find((ww => ww.parentId === this.mirror.getId(Pw)));
          Uw && ww.push({
            mutationInQueue: Uw,
            builtNode: Pw
          })
        }
      }
      waitForStylesheetLoad() {
        var ww;
        const Pw = null == (ww = this.iframe.contentDocument) ? void 0 : ww.head;
        if (Pw) {
          const ww = new Set;
          let Uw, Fw = this.service.state;
          const Dw = () => {
            Fw = this.service.state
          };
          this.emitter.on(ij.Start, Dw), this.emitter.on(ij.Pause, Dw);
          const uw = () => {
            this.emitter.off(ij.Start, Dw), this.emitter.off(ij.Pause, Dw)
          };
          Pw.querySelectorAll('link[rel="stylesheet"]').forEach((Pw => {
            Pw.sheet || (ww.add(Pw), Pw.addEventListener("load", (() => {
              ww.delete(Pw), 0 === ww.size && -1 !== Uw && (Fw.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(ij.LoadStylesheetEnd), Uw && clearTimeout(Uw), uw())
            })))
          })), ww.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(ij.LoadStylesheetStart), Uw = setTimeout((() => {
            Fw.matches("playing") && this.play(this.getCurrentTime()), Uw = -1, uw()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ww = [];
        for (const Pw of this.service.state.context.events)
          if (Pw.type === mj.IncrementalSnapshot && Pw.data.source === fj.CanvasMutation) {
            ww.push(this.deserializeAndPreloadCanvasEvents(Pw.data, Pw));
            ("commands" in Pw.data ? Pw.data.commands : [Pw.data]).forEach((ww => {
              this.preloadImages(ww, Pw)
            }))
          } return Promise.all(ww)
      }
      preloadImages(ww, Pw) {
        if ("drawImage" === ww.property && "string" === typeof ww.args[0] && !this.imageMap.has(Pw)) {
          const ww = document.createElement("canvas"),
            Pw = ww.getContext("2d"),
            Uw = null == Pw ? void 0 : Pw.createImageData(ww.width, ww.height);
          null == Pw || Pw.putImageData(Uw, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ww, Pw) {
        if (!this.canvasEventMap.has(Pw)) {
          const Uw = {
            isUnchanged: !0
          };
          if ("commands" in ww) {
            const Fw = await Promise.all(ww.commands.map((async ww => {
              const Pw = await Promise.all(ww.args.map(Np(this.imageMap, null, Uw)));
              return {
                ...ww,
                args: Pw
              }
            })));
            !1 === Uw.isUnchanged && this.canvasEventMap.set(Pw, {
              ...ww,
              commands: Fw
            })
          } else {
            const Fw = await Promise.all(ww.args.map(Np(this.imageMap, null, Uw)));
            !1 === Uw.isUnchanged && this.canvasEventMap.set(Pw, {
              ...ww,
              args: Fw
            })
          }
        }
      }
      applyIncremental(ww, Pw) {
        var Uw, Fw, Dw;
        const {
          data: uw
        } = ww;
        switch (uw.source) {
          case fj.Mutation:
            try {
              this.applyMutation(uw, Pw)
            } catch (jw) {
              this.warn(`Exception in mutation ${jw.message||jw}`, uw)
            }
            break;
          case fj.Drag:
          case fj.TouchMove:
          case fj.MouseMove:
            if (Pw) {
              const ww = uw.positions[uw.positions.length - 1];
              this.mousePos = {
                x: ww.x,
                y: ww.y,
                id: ww.id,
                debugData: uw
              }
            } else uw.positions.forEach((Uw => {
              const Fw = {
                doAction: () => {
                  this.moveAndHover(Uw.x, Uw.y, Uw.id, Pw, uw)
                },
                delay: Uw.timeOffset + ww.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Fw)
            })), this.timer.addAction({
              doAction() {},
              delay: ww.delay - (null == (Uw = uw.positions[0]) ? void 0 : Uw.timeOffset)
            });
            break;
          case fj.MouseInteraction: {
            if (-1 === uw.id) break;
            const ww = new Event(mw(Bj[uw.type])),
              Uw = this.mirror.Qy(uw.id);
            if (!Uw) return this.debugNodeNotFound(uw, uw.id);
            this.emitter.emit(ij.MouseInteraction, {
              type: uw.type,
              target: Uw
            });
            const {
              triggerFocus: Fw
            } = this.config;
            switch (uw.type) {
              case Bj.Blur:
                "blur" in Uw && Uw.blur();
                break;
              case Bj.Focus:
                Fw && Uw.focus && Uw.focus({
                  preventScroll: !0
                });
                break;
              case Bj.Click:
              case Bj.TouchStart:
              case Bj.TouchEnd:
              case Bj.MouseDown:
              case Bj.MouseUp:
                Pw ? (uw.type === Bj.TouchStart ? this.touchActive = !0 : uw.type === Bj.TouchEnd && (this.touchActive = !1), uw.type === Bj.MouseDown ? this.lastMouseDownEvent = [Uw, ww] : uw.type === Bj.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: uw.x || 0,
                  y: uw.y || 0,
                  id: uw.id,
                  debugData: uw
                }) : (uw.type === Bj.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(uw.x || 0, uw.y || 0, uw.id, Pw, uw), uw.type === Bj.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : uw.type === Bj.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : uw.type === Bj.TouchEnd ? this.mouse.classList.remove("touch-active") : Uw.dispatchEvent(ww));
                break;
              case Bj.TouchCancel:
                Pw ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Uw.dispatchEvent(ww)
            }
            break
          }
          case fj.Scroll:
            if (-1 === uw.id) break;
            if (this.usingVirtualDom) {
              const ww = this.virtualDom.mirror.Qy(uw.id);
              if (!ww) return this.debugNodeNotFound(uw, uw.id);
              ww.scrollData = uw;
              break
            }
            this.applyScroll(uw, Pw);
            break;
          case fj.ViewportResize:
            this.emitter.emit(ij.Resize, {
              width: uw.width,
              height: uw.height
            });
            break;
          case fj.Input:
            if (-1 === uw.id) break;
            if (this.usingVirtualDom) {
              const ww = this.virtualDom.mirror.Qy(uw.id);
              if (!ww) return this.debugNodeNotFound(uw, uw.id);
              ww.inputData = uw;
              break
            }
            this.applyInput(uw);
            break;
          case fj.MediaInteraction: {
            const Pw = this.usingVirtualDom ? this.virtualDom.mirror.Qy(uw.id) : this.mirror.Qy(uw.id);
            if (!Pw) return this.debugNodeNotFound(uw, uw.id);
            const Uw = Pw,
              {
                events: Fw
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Uw,
              timeOffset: ww.timestamp - Fw[0].timestamp,
              mutation: uw
            });
            break
          }
          case fj.StyleSheetRule:
          case fj.StyleDeclaration:
            this.usingVirtualDom ? uw.styleId ? this.constructedStyleMutations.push(uw) : uw.id && (null == (Fw = this.virtualDom.mirror.Qy(uw.id)) || Fw.rules.push(uw)) : this.applyStyleSheetMutation(uw);
            break;
          case fj.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Pw = this.virtualDom.mirror.Qy(uw.id);
              if (!Pw) return this.debugNodeNotFound(uw, uw.id);
              Pw.canvasMutations.push({
                event: ww,
                mutation: uw
              })
            } else {
              const Pw = this.mirror.Qy(uw.id);
              if (!Pw) return this.debugNodeNotFound(uw, uw.id);
              Po({
                event: ww,
                mutation: uw,
                target: Pw,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case fj.Font:
            try {
              const ww = new FontFace(uw.family, uw.buffer ? new Uint8Array(JSON.parse(uw.fontSource)) : uw.fontSource, uw.descriptors);
              null == (Dw = this.iframe.contentDocument) || Dw.fonts.add(ww)
            } catch (jw) {
              this.warn(jw)
            }
            break;
          case fj.Selection:
            if (Pw) {
              this.lastSelectionData = uw;
              break
            }
            this.applySelection(uw);
            break;
          case fj.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(uw) : this.applyAdoptedStyleSheet(uw)
        }
      }
      applyMutation(ww, Pw) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Pw && (this.usingVirtualDom = !0, ku(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const ow in this.legacy_missingNodeRetryMap) try {
            const ww = this.legacy_missingNodeRetryMap[ow],
              Pw = iu(ww.node, this.virtualDom, this.mirror);
            Pw && (ww.node = Pw)
          } catch (pw) {
            this.warn(pw)
          }
        const Uw = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ww.removes = ww.removes.filter((Pw => !!Uw.Qy(Pw.id) || (this.warnNodeNotFound(ww, Pw.id), !1))), ww.removes.forEach((Pw => {
          var Fw;
          const Dw = Uw.Qy(Pw.id);
          if (!Dw) return;
          let uw = Uw.Qy(Pw.parentId);
          if (!uw) return this.warnNodeNotFound(ww, Pw.parentId);
          if (Pw.isShadow && nj(uw) && (uw = uw.shadowRoot), Uw.removeNodeFromMap(Dw), uw) try {
            uw.removeChild(Dw), this.usingVirtualDom && "#text" === Dw.nodeName && "STYLE" === uw.nodeName && (null == (Fw = uw.rules) ? void 0 : Fw.length) > 0 && (uw.rules = [])
          } catch (pw) {
            if (!(pw instanceof DOMException)) throw pw;
            this.warn("parent could not remove child in mutation", uw, Dw, ww)
          }
        }));
        const Fw = {
            ...this.legacy_missingNodeRetryMap
          },
          Dw = [],
          uw = ww => {
            var Pw, uw;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let jw = Uw.Qy(ww.parentId);
            if (!jw) return ww.node.type === kj.Document ? this.newDocumentQueue.push(ww) : Dw.push(ww);
            ww.node.isShadow && (nj(jw) || jw.attachShadow({
              mode: "open"
            }), jw = jw.shadowRoot);
            let pw = null,
              ow = null;
            if (ww.previousId && (pw = Uw.Qy(ww.previousId)), ww.nextId && (ow = Uw.Qy(ww.nextId)), (ww => {
                let Pw = null;
                return ww.nextId && (Pw = Uw.Qy(ww.nextId)), null !== ww.nextId && void 0 !== ww.nextId && -1 !== ww.nextId && !Pw
              })(ww)) return Dw.push(ww);
            if (ww.node.rootId && !Uw.Qy(ww.node.rootId)) return;
            const Lw = ww.node.rootId ? Uw.Qy(ww.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Zj(jw, Uw)) return void this.attachDocumentToIframe(ww, jw);
            const Kw = (ww, Pw) => {
                if (!this.usingVirtualDom) {
                  Fo(ww);
                  for (const Uw of this.config.plugins || []) Uw.onBuild && Uw.onBuild(ww, {
                    id: Pw,
                    replayer: this
                  })
                }
              },
              tw = DF(ww.node, {
                doc: Lw,
                mirror: Uw,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Kw
              });
            if (-1 === ww.previousId || -1 === ww.nextId) return void(Fw[ww.node.id] = {
              node: tw,
              mutation: ww
            });
            const ew = Uw.getMeta(jw);
            if (ew && ew.type === kj.Element && ww.node.type === kj.Text) {
              const ww = Array.isArray(jw.childNodes) ? jw.childNodes : Array.from(jw.childNodes);
              if ("textarea" === ew.tagName)
                for (const Pw of ww) Pw.nodeType === jw.TEXT_NODE && jw.removeChild(Pw);
              else if ("style" === ew.tagName && 1 === ww.length)
                for (const Pw of ww) Pw.nodeType !== jw.TEXT_NODE || Uw.hasNode(Pw) || (tw.textContent = Pw.textContent, jw.removeChild(Pw))
            } else if ((null == ew ? void 0 : ew.type) === kj.Document) {
              const Uw = jw;
              ww.node.type === kj.DocumentType && (null == (Pw = Uw.childNodes[0]) ? void 0 : Pw.nodeType) === Node.DOCUMENT_TYPE_NODE && Uw.removeChild(Uw.childNodes[0]), "HTML" === tw.nodeName && Uw.documentElement && Uw.removeChild(Uw.documentElement)
            }
            if (pw && pw.nextSibling && pw.nextSibling.parentNode ? jw.insertBefore(tw, pw.nextSibling) : ow && ow.parentNode ? jw.contains(ow) ? jw.insertBefore(tw, ow) : jw.insertBefore(tw, null) : jw.appendChild(tw), Kw(tw, ww.node.id), this.usingVirtualDom && "#text" === tw.nodeName && "STYLE" === jw.nodeName && (null == (uw = jw.rules) ? void 0 : uw.length) > 0 && (jw.rules = []), Zj(tw, this.mirror)) {
              const ww = this.mirror.getId(tw),
                Pw = this.newDocumentQueue.find((Pw => Pw.parentId === ww));
              Pw && (this.attachDocumentToIframe(Pw, tw), this.newDocumentQueue = this.newDocumentQueue.filter((ww => ww !== Pw)))
            }(ww.previousId || ww.nextId) && this.legacy_resolveMissingNode(Fw, jw, tw, ww)
          };
        ww.adds.forEach((ww => {
          uw(ww)
        }));
        const jw = Date.now();
        for (; Dw.length;) {
          const ww = hj(Dw);
          if (Dw.length = 0, Date.now() - jw > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ww);
            break
          }
          for (const Pw of ww) {
            Uw.Qy(Pw.value.parentId) ? Ej(Pw, (ww => {
              uw(ww)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Pw)
          }
        }
        Object.keys(Fw).length && Object.assign(this.legacy_missingNodeRetryMap, Fw), Aj(ww.texts).forEach((Pw => {
          var Fw;
          const Dw = Uw.Qy(Pw.id);
          if (!Dw) {
            if (ww.removes.find((ww => ww.id === Pw.id))) return;
            return this.warnNodeNotFound(ww, Pw.id)
          }
          const uw = Dw.parentElement;
          if (Pw.value && uw && "STYLE" === uw.tagName ? Dw.textContent = XU(Pw.value, this.cache) : Dw.textContent = Pw.value, this.usingVirtualDom) {
            const ww = Dw.parentNode;
            (null == (Fw = null == ww ? void 0 : ww.rules) ? void 0 : Fw.length) > 0 && (ww.rules = [])
          }
        })), ww.attributes.forEach((Pw => {
          var Fw;
          const Dw = Uw.Qy(Pw.id);
          if (!Dw) {
            if (ww.removes.find((ww => ww.id === Pw.id))) return;
            return this.warnNodeNotFound(ww, Pw.id)
          }
          for (const ww in Pw.attributes)
            if ("string" === typeof ww) {
              const jw = Pw.attributes[ww];
              if (null === jw) Dw.removeAttribute(ww), "open" === ww && Do(Dw, Pw);
              else if ("string" === typeof jw) try {
                if ("_cssText" === ww && ("LINK" === Dw.nodeName || "STYLE" === Dw.nodeName)) try {
                  const ww = Uw.getMeta(Dw),
                    Fw = DF({
                      ...ww,
                      attributes: {
                        ...ww.attributes,
                        ...Pw.attributes
                      }
                    }, {
                      doc: Dw.ownerDocument,
                      mirror: Uw,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ww.attributes, Pw.attributes);
                  const uw = Dw.nextSibling,
                    jw = Dw.parentNode;
                  if (Fw && jw) {
                    jw.removeChild(Dw), jw.insertBefore(Fw, uw), Uw.replace(Pw.id, Fw);
                    break
                  }
                } catch (uw) {}
                if ("value" === ww && "TEXTAREA" === Dw.nodeName) {
                  const ww = Dw;
                  ww.childNodes.forEach((Pw => ww.removeChild(Pw)));
                  const Pw = null == (Fw = Dw.ownerDocument) ? void 0 : Fw.createTextNode(jw);
                  Pw && ww.appendChild(Pw)
                } else Dw.setAttribute(ww, jw);
                "rr_open_mode" === ww && "DIALOG" === Dw.nodeName && Fo(Dw, Pw)
              } catch (pw) {
                this.warn("An error occurred may due to the checkout feature.", pw)
              } else if ("style" === ww) {
                const ww = jw,
                  Pw = Dw;
                for (const Uw in ww)
                  if (!1 === ww[Uw]) Pw.style.removeProperty(Uw);
                  else if (ww[Uw] instanceof Array) {
                  const Fw = ww[Uw];
                  Pw.style.setProperty(Uw, Fw[0], Fw[1])
                } else {
                  const Fw = ww[Uw];
                  Pw.style.setProperty(Uw, Fw)
                }
              }
            }
        }))
      }
      applyScroll(ww, Pw) {
        var Uw, Fw;
        const Dw = this.mirror.Qy(ww.id);
        if (!Dw) return this.debugNodeNotFound(ww, ww.id);
        const uw = this.mirror.getMeta(Dw);
        if (Dw === this.iframe.contentDocument) null == (Uw = this.iframe.contentWindow) || Uw.scrollTo({
          top: ww.y,
          left: ww.x,
          behavior: Pw ? "auto" : "smooth"
        });
        else if ((null == uw ? void 0 : uw.type) === kj.Document) null == (Fw = Dw.defaultView) || Fw.scrollTo({
          top: ww.y,
          left: ww.x,
          behavior: Pw ? "auto" : "smooth"
        });
        else try {
          Dw.scrollTo({
            top: ww.y,
            left: ww.x,
            behavior: Pw ? "auto" : "smooth"
          })
        } catch (jw) {}
      }
      applyInput(ww) {
        const Pw = this.mirror.Qy(ww.id);
        if (!Pw) return this.debugNodeNotFound(ww, ww.id);
        try {
          Pw.checked = ww.isChecked, Pw.value = ww.text
        } catch (Uw) {}
      }
      applySelection(ww) {
        try {
          const Pw = new Set,
            Uw = ww.Le.map((ww => {
              let {
                start: Uw,
                startOffset: Fw,
                end: Dw,
                endOffset: uw
              } = ww;
              const jw = this.mirror.Qy(Uw),
                pw = this.mirror.Qy(Dw);
              if (!jw || !pw) return;
              const ow = new Range;
              ow.setStart(jw, Fw), ow.setEnd(pw, uw);
              const Lw = jw.ownerDocument,
                Kw = null == Lw ? void 0 : Lw.getSelection();
              return Kw && Pw.add(Kw), {
                range: ow,
                selection: Kw
              }
            }));
          Pw.forEach((ww => ww.removeAllRanges())), Uw.forEach((ww => {
            var Pw;
            return ww && (null == (Pw = ww.selection) ? void 0 : Pw.addRange(ww.range))
          }))
        } catch (Pw) {}
      }
      applyStyleSheetMutation(ww) {
        var Pw;
        let Uw = null;
        ww.styleId ? Uw = this.styleMirror.getStyle(ww.styleId) : ww.id && (Uw = (null == (Pw = this.mirror.Qy(ww.id)) ? void 0 : Pw.sheet) || null), Uw && (ww.source === fj.StyleSheetRule ? this.applyStyleSheetRule(ww, Uw) : ww.source === fj.StyleDeclaration && this.applyStyleDeclaration(ww, Uw))
      }
      applyStyleSheetRule(ww, Pw) {
        var Uw, Fw, Dw, uw;
        if (null == (Uw = ww.adds) || Uw.forEach((ww => {
            let {
              rule: Uw,
              index: Fw
            } = ww;
            try {
              if (Array.isArray(Fw)) {
                const {
                  positions: ww,
                  index: Dw
                } = aj(Fw), uw = sj(Pw.cssRules, ww);
                null == uw || uw.insertRule(Uw, Dw)
              } else {
                const ww = void 0 === Fw ? void 0 : Math.min(Fw, Pw.cssRules.length);
                null == Pw || Pw.insertRule(Uw, ww)
              }
            } catch (Dw) {}
          })), null == (Fw = ww.removes) || Fw.forEach((ww => {
            let {
              index: Uw
            } = ww;
            try {
              if (Array.isArray(Uw)) {
                const {
                  positions: ww,
                  index: Fw
                } = aj(Uw), Dw = sj(Pw.cssRules, ww);
                null == Dw || Dw.deleteRule(Fw || 0)
              } else null == Pw || Pw.deleteRule(Uw)
            } catch (Fw) {}
          })), "string" === typeof ww.replace) try {
          null == (Dw = Pw.replace) || Dw.call(Pw, ww.replace)
        } catch (jw) {}
        if ("string" === typeof ww.replaceSync) try {
          null == (uw = Pw.replaceSync) || uw.call(Pw, ww.replaceSync)
        } catch (jw) {}
      }
      applyStyleDeclaration(ww, Pw) {
        if (ww.set) {
          const Uw = sj(Pw.rules, ww.index);
          (null == Uw ? void 0 : Uw.style) && Uw.style.setProperty(ww.set.property, ww.set.value, ww.set.priority)
        }
        if (ww.remove) {
          const Uw = sj(Pw.rules, ww.index);
          (null == Uw ? void 0 : Uw.style) && Uw.style.removeProperty(ww.remove.property)
        }
      }
      applyAdoptedStyleSheet(ww) {
        var Pw;
        const Uw = this.mirror.Qy(ww.id);
        if (!Uw) return;
        null == (Pw = ww.styles) || Pw.forEach((ww => {
          var Pw;
          let Fw = null,
            Dw = null;
          if (nj(Uw) ? Dw = (null == (Pw = Uw.ownerDocument) ? void 0 : Pw.defaultView) || null : "#document" === Uw.nodeName && (Dw = Uw.defaultView), Dw) try {
            Fw = new Dw.CSSStyleSheet, this.styleMirror.add(Fw, ww.styleId), this.applyStyleSheetRule({
              source: fj.StyleSheetRule,
              adds: ww.rules
            }, Fw)
          } catch (uw) {}
        }));
        let Fw = 0;
        const Dw = (ww, Pw) => {
          const Uw = Pw.map((ww => this.styleMirror.getStyle(ww))).filter((ww => null !== ww));
          nj(ww) ? ww.shadowRoot.adoptedStyleSheets = Uw : "#document" === ww.nodeName && (ww.adoptedStyleSheets = Uw), Uw.length !== Pw.length && Fw < 10 && (setTimeout((() => Dw(ww, Pw)), 0 + 100 * Fw), Fw++)
        };
        Dw(Uw, ww.styleIds)
      }
      legacy_resolveMissingNode(ww, Pw, Uw, Fw) {
        const {
          previousId: Dw,
          nextId: uw
        } = Fw, jw = Dw && ww[Dw], pw = uw && ww[uw];
        if (jw) {
          const {
            node: Fw,
            mutation: Dw
          } = jw;
          Pw.insertBefore(Fw, Uw), delete ww[Dw.node.id], delete this.legacy_missingNodeRetryMap[Dw.node.id], (Dw.previousId || Dw.nextId) && this.legacy_resolveMissingNode(ww, Pw, Fw, Dw)
        }
        if (pw) {
          const {
            node: Fw,
            mutation: Dw
          } = pw;
          Pw.insertBefore(Fw, Uw.nextSibling), delete ww[Dw.node.id], delete this.legacy_missingNodeRetryMap[Dw.node.id], (Dw.previousId || Dw.nextId) && this.legacy_resolveMissingNode(ww, Pw, Fw, Dw)
        }
      }
      moveAndHover(ww, Pw, Uw, Fw, Dw) {
        const uw = this.mirror.Qy(Uw);
        if (!uw) return this.debugNodeNotFound(Dw, Uw);
        const jw = Wj(uw, this.iframe),
          pw = ww * jw.absoluteScale + jw.x,
          ow = Pw * jw.absoluteScale + jw.y;
        this.mouse.style.left = `${pw}px`, this.mouse.style.top = `${ow}px`, Fw || this.drawMouseTail({
          x: pw,
          y: ow
        }), this.hoverElements(uw)
      }
      drawMouseTail(ww) {
        if (!this.mouseTail) return;
        const {
          lineCap: Pw,
          lineWidth: Uw,
          strokeStyle: Fw,
          duration: Dw
        } = !0 === this.config.mouseTail ? po : Object.assign({}, po, this.config.mouseTail), uw = () => {
          if (!this.mouseTail) return;
          const ww = this.mouseTail.getContext("2d");
          ww && this.tailPositions.length && (ww.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ww.beginPath(), ww.lineWidth = Uw, ww.lineCap = Pw, ww.strokeStyle = Fw, ww.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Pw => ww.lineTo(Pw.x, Pw.y))), ww.stroke())
        };
        this.tailPositions.push(ww), uw(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Pw => Pw !== ww)), uw()
        }), Dw / this.speedService.state.context.timer.speed)
      }
      hoverElements(ww) {
        var Pw;
        null == (Pw = this.lastHoveredRootNode || this.iframe.contentDocument) || Pw.querySelectorAll(".\\:hover").forEach((ww => {
          ww.classList.remove(":hover")
        })), this.lastHoveredRootNode = ww.getRootNode();
        let Uw = ww;
        for (; Uw;) Uw.classList && Uw.classList.add(":hover"), Uw = Uw.parentElement
      }
      isUserInteraction(ww) {
        return ww.type === mj.IncrementalSnapshot && (ww.data.source > fj.Mutation && ww.data.source <= fj.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(ij.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ww, Pw) {
        this.warn(`Node with id '${Pw}' not found. `, ww)
      }
      warnCanvasMutationFailed(ww, Pw) {
        this.warn("Has error on canvas update", Pw, "canvas mutation:", ww)
      }
      debugNodeNotFound(ww, Pw) {
        this.debug(`Node with id '${Pw}' not found. `, ww)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          this.config.logger.warn(jo, ...Pw)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          this.config.logger.log(jo, ...Pw)
        }
      }
    }
    const {
      addCustomEvent: Ko
    } = fp, {
      freezePage: to
    } = fp, {
      takeFullSnapshot: eo
    } = fp
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);