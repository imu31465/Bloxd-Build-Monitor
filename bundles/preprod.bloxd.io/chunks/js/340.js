/*! For license information please see gzjsf9.340.ff81cd12.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44544: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => qT,
      e: () => bT,
      h: () => rT,
      j: () => Yi
    });
    var Xk, Sk = Object.defineProperty,
      Tk = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? Sk(kk, ek, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ck
      }) : kk[ek] = Ck)(kk, "symbol" !== typeof ek ? ek + "" : ek, Ck),
      wk = Object.defineProperty,
      ik = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? wk(kk, ek, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ck
      }) : kk[ek] = Ck)(kk, "symbol" !== typeof ek ? ek + "" : ek, Ck),
      Gk = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(Gk || {});
    const Vk = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Yk = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      dk = {},
      uk = {};

    function Kk(kk) {
      if (dk[kk]) return dk[kk];
      const ek = globalThis[kk],
        Ck = ek.prototype,
        Xk = kk in Vk ? Vk[kk] : void 0,
        Sk = Boolean(Xk && Xk.every((kk => {
          var ek, Xk;
          return Boolean(null == (Xk = null == (ek = Object.getOwnPropertyDescriptor(Ck, kk)) ? void 0 : ek.get) ? void 0 : Xk.toString().includes("[native code]"))
        }))),
        Tk = kk in Yk ? Yk[kk] : void 0,
        wk = Boolean(Tk && Tk.every((kk => {
          var ek;
          return "function" === typeof Ck[kk] && (null == (ek = Ck[kk]) ? void 0 : ek.toString().includes("[native code]"))
        })));
      if (Sk && wk && !globalThis.Zone) return dk[kk] = ek.prototype, ek.prototype;
      try {
        const Xk = document.createElement("iframe");
        Xk.style.display = "none", document.body.appendChild(Xk);
        const Sk = Xk.contentWindow;
        if (!Sk) return ek.prototype;
        const Tk = Sk[kk].prototype;
        if (!Tk) return Xk.remove(), Ck;
        const wk = navigator.userAgent;
        return wk.includes("Safari") && !wk.includes("Chrome") ? (Xk.classList.add("rr-block"), Xk.setAttribute("__rrwebUntaintedMutationObserver", ""), uk[kk] = () => Xk.remove()) : Xk.remove(), dk[kk] = Tk
      } catch {
        return Ck
      }
    }
    const Qk = {};

    function Jk(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = null == (Xk = Qk[kk]) ? void 0 : Xk[Ck];
      if (Tk) return Tk.call(ek);
      const wk = Kk(kk),
        ik = null == (Sk = Object.getOwnPropertyDescriptor(wk, Ck)) ? void 0 : Sk.get;
      return ik ? ((Qk[kk] || (Qk[kk] = {}))[Ck] = ik, ik.call(ek)) : ek[Ck]
    }
    const Pk = {};

    function xk(kk, ek, Ck) {
      const Xk = `${kk}.${String(Ck)}`;
      if (Pk[Xk]) return Pk[Xk].bind(ek);
      const Sk = Kk(kk)[Ck];
      return "function" !== typeof Sk ? ek[Ck] : (Pk[Xk] = Sk, Sk.bind(ek))
    }
    let ck = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ck = () => (new Date).getTime());
    const Ak = {
      ownerDocument: function(kk) {
        return Jk("Node", kk, "ownerDocument")
      },
      childNodes: function(kk) {
        return Jk("Node", kk, "childNodes")
      },
      parentNode: function(kk) {
        return Jk("Node", kk, "parentNode")
      },
      parentElement: function(kk) {
        return Jk("Node", kk, "parentElement")
      },
      textContent: function(kk) {
        return Jk("Node", kk, "textContent")
      },
      firstChild: function(kk) {
        return Jk("Node", kk, "firstChild")
      },
      lastChild: function(kk) {
        return Jk("Node", kk, "lastChild")
      },
      nextSibling: function(kk) {
        return Jk("Node", kk, "nextSibling")
      },
      previousSibling: function(kk) {
        return Jk("Node", kk, "previousSibling")
      },
      contains: function(kk, ek) {
        return xk("Node", kk, "contains")(ek)
      },
      getRootNode: function(kk) {
        return xk("Node", kk, "getRootNode")()
      },
      host: function(kk) {
        return kk && "host" in kk ? Jk("ShadowRoot", kk, "host") : null
      },
      styleSheets: function(kk) {
        return kk.styleSheets
      },
      shadowRoot: function(kk) {
        return kk && "shadowRoot" in kk ? Jk("Element", kk, "shadowRoot") : null
      },
      querySelector: function(kk, ek) {
        return Jk("Element", kk, "querySelector")(ek)
      },
      querySelectorAll: function(kk, ek) {
        return Jk("Element", kk, "querySelectorAll")(ek)
      },
      nowTimestamp: ck,
      mutationObserverCtor: function() {
        return [Kk("MutationObserver").constructor, uk.MutationObserver ?? (() => {})]
      },
      patch: function(kk, ek, Ck) {
        try {
          if (!(ek in kk)) return () => {};
          const Xk = kk[ek],
            Sk = Ck(Xk);
          return "function" === typeof Sk && (Sk.prototype = Sk.prototype || {}, Object.defineProperties(Sk, {
            __rrweb_original__: {
              enumerable: !1,
              value: Xk
            }
          })), kk[ek] = Sk, () => {
            kk[ek] = Xk
          }
        } catch {
          return () => {}
        }
      }
    };

    function yk(kk) {
      return kk.nodeType === kk.ELEMENT_NODE
    }

    function Uk(kk) {
      const ek = kk && "host" in kk && "mode" in kk && Ak.host(kk) || null;
      return Boolean(ek && "shadowRoot" in ek && Ak.shadowRoot(ek) === kk)
    }

    function Rk(kk) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(kk)
    }

    function lk(kk) {
      try {
        const Ck = kk.rules || kk.cssRules;
        if (!Ck) return null;
        let Xk = kk.href;
        !Xk && kk.ownerNode && (Xk = kk.ownerNode.baseURI);
        const Sk = Array.from(Ck, (kk => pk(kk, Xk))).join("");
        return (ek = Sk).includes(" background-clip: text;") && !ek.includes(" -webkit-background-clip: text;") && (ek = ek.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ek
      } catch (Ck) {
        return null
      }
      var ek
    }

    function pk(kk, ek) {
      if (function(kk) {
          return "styleSheet" in kk
        }(kk)) {
        let ek;
        try {
          ek = lk(kk.styleSheet) || function(kk) {
            const {
              cssText: ek
            } = kk;
            if (ek.split('"').length < 3) return ek;
            const Ck = ["@import", `url(${JSON.stringify(kk.href)})`];
            return "" === kk.layerName ? Ck.push("layer") : kk.layerName && Ck.push(`layer(${kk.layerName})`), kk.supportsText && Ck.push(`supports(${kk.supportsText})`), kk.media.length && Ck.push(kk.media.mediaText), Ck.join(" ") + ";"
          }(kk)
        } catch (Ck) {
          ek = kk.cssText
        }
        return kk.styleSheet.href ? hk(ek, kk.styleSheet.href) : ek
      } {
        let Ck = kk.cssText;
        return function(kk) {
          return "selectorText" in kk
        }(kk) && kk.selectorText.includes(":") && (Ck = function(kk) {
          const ek = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return kk.replace(ek, "$1\\$2")
        }(Ck)), ek ? hk(Ck, ek) : Ck
      }
    }
    class nk {
      constructor() {
        ik(this, "idNodeMap", new Map), ik(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var ek;
        if (!kk) return -1;
        return (null == (ek = this.getMeta(kk)) ? void 0 : ek.id) ?? -1
      }
      getNode(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const ek = this.getId(kk);
        this.idNodeMap.delete(ek), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, ek) {
        const Ck = ek.id;
        this.idNodeMap.set(Ck, kk), this.nodeMetaMap.set(kk, ek)
      }
      replace(kk, ek) {
        const Ck = this.getNode(kk);
        if (Ck) {
          const kk = this.nodeMetaMap.get(Ck);
          kk && this.nodeMetaMap.set(ek, kk)
        }
        this.idNodeMap.set(kk, ek)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function fk() {
      return new nk
    }

    function Zk(kk) {
      let {
        element: ek,
        maskInputOptions: Ck,
        tagName: Xk,
        type: Sk,
        value: Tk,
        maskInputFn: wk
      } = kk, ik = Tk || "";
      const Gk = Sk && ak(Sk);
      return (Ck[Xk.toLowerCase()] || Gk && Ck[Gk]) && (ik = wk ? wk(ik, ek) : "*".repeat(ik.length)), ik
    }

    function ak(kk) {
      return kk.toLowerCase()
    }
    const qk = "__rrweb_original__";

    function bk(kk) {
      const ek = kk.type;
      return kk.hasAttribute("data-rr-is-password") ? "password" : ek ? ak(ek) : null
    }

    function rk(kk, ek) {
      let Ck;
      try {
        Ck = new URL(kk, ek ?? window.location.href)
      } catch (Sk) {
        return null
      }
      const Xk = Ck.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Xk ? void 0 : Xk[1]) ?? null
    }
    const Mk = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      jk = /^(?:[a-z+]+:)?\/\//i,
      Lk = /^www\..*/i,
      zk = /^(data:)([^,]*),(.*)/i;

    function hk(kk, ek) {
      return (kk || "").replace(Mk, ((kk, Ck, Xk, Sk, Tk, wk) => {
        const ik = Xk || Tk || wk,
          Gk = Ck || Sk || "";
        if (!ik) return kk;
        if (jk.test(ik) || Lk.test(ik)) return `url(${Gk}${ik}${Gk})`;
        if (zk.test(ik)) return `url(${Gk}${ik}${Gk})`;
        if ("/" === ik[0]) return `url(${Gk}${function(kk){let ek="";return ek=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],ek=ek.split("?")[0],ek}(ek)+ik}${Gk})`;
        const Vk = ik.split("#")[0],
          Yk = ik.substring(Vk.length),
          dk = ek.split("#")[0].split("/"),
          uk = Vk.split("/");
        dk.pop();
        for (const ek of uk) "." !== ek && (".." === ek ? dk.pop() : dk.push(ek));
        return `url(${Gk}${dk.join("/")}${Yk}${Gk})`
      }))
    }
    const Dk = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Ek = new RegExp(`${Dk}|\\b(0)px?`, "g"),
      sk = new RegExp(Dk, "g");

    function Ik(kk) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.replace(sk, "") : kk.replace(Ek, "$1")
    }

    function tk(kk, ek) {
      return function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = Array.from(ek.childNodes),
          Sk = [];
        let Tk = 0;
        if (Xk.length > 1 && kk && "string" === typeof kk) {
          let ek = Ik(kk, Ck);
          const wk = ek.length / kk.length;
          for (let ik = 1; ik < Xk.length; ik++)
            if (Xk[ik].textContent && "string" === typeof Xk[ik].textContent) {
              const Gk = Ik(Xk[ik].textContent, Ck),
                Vk = 100;
              let Yk = 3;
              for (; Yk < Gk.length && (Gk[Yk].match(/[a-zA-Z0-9]/) || -1 !== Gk.indexOf(Gk.substring(0, Yk), 1)); Yk++);
              for (; Yk < Gk.length; Yk++) {
                let dk = Gk.substring(0, Yk),
                  uk = ek.split(dk),
                  Kk = -1;
                if (2 === uk.length) Kk = uk[0].length;
                else if (uk.length > 2 && "" === uk[0] && "" !== Xk[ik - 1].textContent) Kk = ek.indexOf(dk, 1);
                else if (1 === uk.length) {
                  if (dk = dk.substring(0, dk.length - 1), uk = ek.split(dk), uk.length <= 1) return Sk.push(kk), Sk;
                  Yk = Vk + 1
                } else Yk === Gk.length - 1 && (Kk = ek.indexOf(dk));
                if (uk.length >= 2 && Yk > Vk) {
                  const kk = Xk[ik - 1].textContent;
                  if (kk && "string" === typeof kk) {
                    const Ck = Ik(kk).length;
                    Kk = ek.indexOf(dk, Ck)
                  } - 1 === Kk && (Kk = uk[0].length)
                }
                if (-1 !== Kk) {
                  let ik = Math.floor(Kk / wk);
                  for (; ik > 0 && ik < kk.length;) {
                    if (Tk += 1, Tk > 50 * Xk.length) return Sk.push(kk), Sk;
                    const Gk = Ik(kk.substring(0, ik), Ck);
                    if (Gk.length === Kk) {
                      Sk.push(kk.substring(0, ik)), kk = kk.substring(ik), ek = ek.substring(Kk);
                      break
                    }
                    Gk.length < Kk ? ik += Math.max(1, Math.floor((Kk - Gk.length) / wk)) : ik -= Math.max(1, Math.floor((Gk.length - Kk) * wk))
                  }
                  break
                }
              }
            }
        }
        return Sk.push(kk), Sk
      }(kk, ek).join("/* rr_split */")
    }
    let Wk = 1;
    const Hk = new RegExp("[^a-z0-9-_:]");

    function vk() {
      return Wk++
    }
    let mk, Ok;
    const gk = /^[^ \t\n\r\u000c]+/,
      Nk = /^[, \t\n\r\u000c]+/;
    const Bk = new WeakMap;

    function Fk(kk, ek) {
      return ek && "" !== ek.trim() ? ee(kk, ek) : ek
    }

    function ke(kk) {
      return Boolean("svg" === kk.tagName || kk.ownerSVGElement)
    }

    function ee(kk, ek) {
      let Ck = Bk.get(kk);
      if (Ck || (Ck = kk.createElement("a"), Bk.set(kk, Ck)), ek) {
        if (ek.startsWith("blob:") || ek.startsWith("data:")) return ek
      } else ek = "";
      return Ck.setAttribute("href", ek), Ck.href
    }

    function Ce(kk, ek, Ck, Xk) {
      return Xk ? "src" === Ck || "href" === Ck && ("use" !== ek || "#" !== Xk[0]) || "xlink:href" === Ck && "#" !== Xk[0] || "background" === Ck && ["table", "td", "th"].includes(ek) ? Fk(kk, Xk) : "srcset" === Ck ? function(kk, ek) {
        if ("" === ek.trim()) return ek;
        let Ck = 0;

        function Xk(kk) {
          let Xk;
          const Sk = kk.exec(ek.substring(Ck));
          return Sk ? (Xk = Sk[0], Ck += Xk.length, Xk) : ""
        }
        const Sk = [];
        for (; Xk(Nk), !(Ck >= ek.length);) {
          let Tk = Xk(gk);
          if ("," === Tk.slice(-1)) Tk = Fk(kk, Tk.substring(0, Tk.length - 1)), Sk.push(Tk);
          else {
            let Xk = "";
            Tk = Fk(kk, Tk);
            let wk = !1;
            for (;;) {
              const kk = ek.charAt(Ck);
              if ("" === kk) {
                Sk.push((Tk + Xk).trim());
                break
              }
              if (wk) ")" === kk && (wk = !1);
              else {
                if ("," === kk) {
                  Ck += 1, Sk.push((Tk + Xk).trim());
                  break
                }
                "(" === kk && (wk = !0)
              }
              Xk += kk, Ck += 1
            }
          }
        }
        return Sk.join(", ")
      }(kk, Xk) : "style" === Ck ? hk(Xk, ee(kk)) : "object" === ek && "data" === Ck ? Fk(kk, Xk) : Xk : Xk
    }

    function Xe(kk, ek, Ck) {
      return ["video", "audio"].includes(kk) && "autoplay" === ak(ek)
    }

    function Se(kk, ek, Ck) {
      if (!kk) return !1;
      if (kk.nodeType !== kk.ELEMENT_NODE) return !!Ck && Se(Ak.parentNode(kk), ek, Ck);
      for (let Xk = kk.classList.length; Xk--;) {
        const Ck = kk.classList[Xk];
        if (ek.test(Ck)) return !0
      }
      return !!Ck && Se(Ak.parentNode(kk), ek, Ck)
    }

    function oe(kk, ek, Ck, Xk) {
      let Sk;
      if (yk(kk)) {
        if (Sk = kk, !Ak.childNodes(Sk).length) return !1
      } else {
        if (null === Ak.parentElement(kk)) return !1;
        Sk = Ak.parentElement(kk)
      }
      try {
        if ("string" === typeof ek) {
          if (Xk) {
            if (Sk.closest(`.${ek}`)) return !0
          } else if (Sk.classList.contains(ek)) return !0
        } else if (Se(Sk, ek, Xk)) return !0;
        if (Ck)
          if (Xk) {
            if (Sk.closest(Ck)) return !0
          } else if (Sk.matches(Ck)) return !0
      } catch (Tk) {}
      return !1
    }

    function Te(kk, ek) {
      const {
        doc: Ck,
        mirror: Xk,
        blockClass: Sk,
        blockSelector: Tk,
        needsMask: wk,
        inlineStylesheet: ik,
        maskInputOptions: Vk = {},
        maskTextFn: Yk,
        maskInputFn: dk,
        dataURLOptions: uk = {},
        inlineImages: Kk,
        recordCanvas: Qk,
        keepIframeSrcFn: Jk,
        newlyAddedElement: Pk = !1,
        cssCaptured: xk = !1
      } = ek, ck = function(kk, ek) {
        if (!ek.hasNode(kk)) return;
        const Ck = ek.getId(kk);
        return 1 === Ck ? void 0 : Ck
      }(Ck, Xk);
      switch (kk.nodeType) {
        case kk.DOCUMENT_NODE:
          return "CSS1Compat" !== kk.compatMode ? {
            type: Gk.Document,
            childNodes: [],
            compatMode: kk.compatMode
          } : {
            type: Gk.Document,
            childNodes: []
          };
        case kk.DOCUMENT_TYPE_NODE:
          return {
            type: Gk.DocumentType, name: kk.name, publicId: kk.publicId, systemId: kk.systemId, rootId: ck
          };
        case kk.ELEMENT_NODE:
          return function(kk, ek) {
            const {
              doc: Ck,
              blockClass: Xk,
              blockSelector: Sk,
              inlineStylesheet: Tk,
              maskInputOptions: wk = {},
              maskInputFn: ik,
              dataURLOptions: Vk = {},
              inlineImages: Yk,
              recordCanvas: dk,
              keepIframeSrcFn: uk,
              newlyAddedElement: Kk = !1,
              rootId: Qk
            } = ek, Jk = function(kk, ek, Ck) {
              try {
                if ("string" === typeof ek) {
                  if (kk.classList.contains(ek)) return !0
                } else
                  for (let Ck = kk.classList.length; Ck--;) {
                    const Xk = kk.classList[Ck];
                    if (ek.test(Xk)) return !0
                  }
                if (Ck) return kk.matches(Ck)
              } catch (Xk) {}
              return !1
            }(kk, Xk, Sk), Pk = function(kk) {
              if (kk instanceof HTMLFormElement) return "form";
              const ek = ak(kk.tagName);
              return Hk.test(ek) ? "div" : ek
            }(kk);
            let xk = {};
            const ck = kk.attributes.length;
            for (let Gk = 0; Gk < ck; Gk++) {
              const ek = kk.attributes[Gk];
              Xe(Pk, ek.name, ek.value) || (xk[ek.name] = Ce(Ck, Pk, ak(ek.name), ek.value))
            }
            if ("link" === Pk && Tk) {
              const ek = Array.from(Ck.styleSheets).find((ek => ek.href === kk.href));
              let Xk = null;
              ek && (Xk = lk(ek)), Xk && (delete xk.rel, delete xk.href, xk._cssText = Xk)
            }
            if ("style" === Pk && kk.sheet) {
              let ek = lk(kk.sheet);
              ek && (kk.childNodes.length > 1 && (ek = tk(ek, kk)), xk._cssText = ek)
            }
            if (["input", "textarea", "select"].includes(Pk)) {
              const ek = kk.value,
                Ck = kk.checked;
              "radio" !== xk.type && "checkbox" !== xk.type && "submit" !== xk.type && "button" !== xk.type && ek ? xk.value = Zk({
                element: kk,
                type: bk(kk),
                tagName: Pk,
                value: ek,
                maskInputOptions: wk,
                maskInputFn: ik
              }) : Ck && (xk.checked = Ck)
            }
            "option" === Pk && (kk.selected && !wk.select ? xk.selected = !0 : delete xk.selected);
            "dialog" === Pk && kk.open && (xk.rr_open_mode = kk.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Pk && dk)
              if ("2d" === kk.__context)(function(kk) {
                const ek = kk.getContext("2d");
                if (!ek) return !0;
                for (let Ck = 0; Ck < kk.width; Ck += 50)
                  for (let Xk = 0; Xk < kk.height; Xk += 50) {
                    const Sk = ek.getImageData,
                      Tk = qk in Sk ? Sk[qk] : Sk;
                    if (new Uint32Array(Tk.call(ek, Ck, Xk, Math.min(50, kk.width - Ck), Math.min(50, kk.height - Xk)).data.buffer).some((kk => 0 !== kk))) return !1
                  }
                return !0
              })(kk) || (xk.rr_dataURL = kk.toDataURL(Vk.type, Vk.quality));
              else if (!("__context" in kk)) {
              const ek = kk.toDataURL(Vk.type, Vk.quality),
                Xk = Ck.createElement("canvas");
              Xk.width = kk.width, Xk.height = kk.height;
              ek !== Xk.toDataURL(Vk.type, Vk.quality) && (xk.rr_dataURL = ek)
            }
            if ("img" === Pk && Yk) {
              mk || (mk = Ck.createElement("canvas"), Ok = mk.getContext("2d"));
              const ek = kk,
                Xk = ek.currentSrc || ek.getAttribute("src") || "<unknown-src>",
                Sk = ek.crossOrigin,
                Tk = () => {
                  ek.removeEventListener("load", Tk);
                  try {
                    mk.width = ek.naturalWidth, mk.height = ek.naturalHeight, Ok.drawImage(ek, 0, 0), xk.rr_dataURL = mk.toDataURL(Vk.type, Vk.quality)
                  } catch (kk) {
                    if ("anonymous" !== ek.crossOrigin) return ek.crossOrigin = "anonymous", void(ek.complete && 0 !== ek.naturalWidth ? Tk() : ek.addEventListener("load", Tk));
                    console.warn(`Cannot inline img src=${Xk}! Error: ${kk}`)
                  }
                  "anonymous" === ek.crossOrigin && (Sk ? xk.crossOrigin = Sk : ek.removeAttribute("crossorigin"))
                };
              ek.complete && 0 !== ek.naturalWidth ? Tk() : ek.addEventListener("load", Tk)
            }
            if (["audio", "video"].includes(Pk)) {
              const ek = xk;
              ek.rr_mediaState = kk.paused ? "paused" : "played", ek.rr_mediaCurrentTime = kk.currentTime, ek.rr_mediaPlaybackRate = kk.playbackRate, ek.rr_mediaMuted = kk.muted, ek.rr_mediaLoop = kk.loop, ek.rr_mediaVolume = kk.volume
            }
            Kk || (kk.scrollLeft && (xk.rr_scrollLeft = kk.scrollLeft), kk.scrollTop && (xk.rr_scrollTop = kk.scrollTop));
            if (Jk) {
              const {
                width: ek,
                height: Ck
              } = kk.getBoundingClientRect();
              xk = {
                class: xk.class,
                rr_width: `${ek}px`,
                rr_height: `${Ck}px`
              }
            }
            "iframe" !== Pk || uk(xk.src) || (kk.contentDocument || (xk.rr_src = xk.src), delete xk.src);
            let Ak;
            try {
              customElements.get(Pk) && (Ak = !0)
            } catch (yk) {}
            return {
              type: Gk.Element,
              tagName: Pk,
              attributes: xk,
              childNodes: [],
              isSVG: ke(kk) || void 0,
              needBlock: Jk,
              rootId: Qk,
              isCustom: Ak
            }
          }(kk, {
            doc: Ck,
            blockClass: Sk,
            blockSelector: Tk,
            inlineStylesheet: ik,
            maskInputOptions: Vk,
            maskInputFn: dk,
            dataURLOptions: uk,
            inlineImages: Kk,
            recordCanvas: Qk,
            keepIframeSrcFn: Jk,
            newlyAddedElement: Pk,
            rootId: ck
          });
        case kk.TEXT_NODE:
          return function(kk, ek) {
            const {
              needsMask: Ck,
              maskTextFn: Xk,
              rootId: Sk,
              cssCaptured: Tk
            } = ek, wk = Ak.parentNode(kk), ik = wk && wk.tagName;
            let Vk = "";
            const Yk = "STYLE" === ik || void 0,
              dk = "SCRIPT" === ik || void 0;
            dk ? Vk = "SCRIPT_PLACEHOLDER" : Tk || (Vk = Ak.textContent(kk), Yk && Vk && (Vk = hk(Vk, ee(ek.doc))));
            !Yk && !dk && Vk && Ck && (Vk = Xk ? Xk(Vk, Ak.parentElement(kk)) : Vk.replace(/[\S]/g, "*"));
            return {
              type: Gk.Text,
              textContent: Vk || "",
              rootId: Sk
            }
          }(kk, {
            doc: Ck,
            needsMask: wk,
            maskTextFn: Yk,
            rootId: ck,
            cssCaptured: xk
          });
        case kk.CDATA_SECTION_NODE:
          return {
            type: Gk.CDATA, textContent: "", rootId: ck
          };
        case kk.COMMENT_NODE:
          return {
            type: Gk.Comment, textContent: Ak.textContent(kk) || "", rootId: ck
          };
        default:
          return !1
      }
    }

    function we(kk) {
      return void 0 === kk || null === kk ? "" : kk.toLowerCase()
    }

    function ie(kk) {
      return !0 === kk || "all" === kk ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === kk,
        headMetaDescKeywords: "all" === kk,
        headTitleMutations: "all" === kk
      } : kk || {}
    }

    function Ge(kk, ek) {
      const {
        doc: Ck,
        mirror: Xk,
        blockClass: Sk,
        blockSelector: Tk,
        maskTextClass: wk,
        maskTextSelector: ik,
        skipChild: Vk = !1,
        inlineStylesheet: Yk = !0,
        maskInputOptions: dk = {},
        maskTextFn: uk,
        maskInputFn: Kk,
        slimDOMOptions: Qk,
        dataURLOptions: Jk = {},
        inlineImages: Pk = !1,
        recordCanvas: xk = !1,
        onSerialize: ck,
        onIframeLoad: lk,
        iframeLoadTimeout: pk = 5e3,
        onStylesheetLoad: nk,
        stylesheetLoadTimeout: fk = 5e3,
        keepIframeSrcFn: Zk = () => !1,
        newlyAddedElement: ak = !1,
        cssCaptured: qk = !1
      } = ek;
      let {
        needsMask: bk
      } = ek, {
        preserveWhiteSpace: Mk = !0
      } = ek;
      if (!bk) {
        bk = oe(kk, wk, ik, void 0 === bk)
      }
      const jk = Te(kk, {
        doc: Ck,
        mirror: Xk,
        blockClass: Sk,
        blockSelector: Tk,
        needsMask: bk,
        inlineStylesheet: Yk,
        maskInputOptions: dk,
        maskTextFn: uk,
        maskInputFn: Kk,
        dataURLOptions: Jk,
        inlineImages: Pk,
        recordCanvas: xk,
        keepIframeSrcFn: Zk,
        newlyAddedElement: ak,
        cssCaptured: qk
      });
      if (!jk) return console.warn(kk, "not serialized"), null;
      let Lk;
      Lk = Xk.hasNode(kk) ? Xk.getId(kk) : function(kk, ek) {
        if (ek.comment && kk.type === Gk.Comment) return !0;
        if (kk.type === Gk.Element) {
          if (ek.script && ("script" === kk.tagName || "link" === kk.tagName && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === kk.tagName && "prefetch" === kk.attributes.rel && "string" === typeof kk.attributes.href && "js" === rk(kk.attributes.href))) return !0;
          if (ek.headFavicon && ("link" === kk.tagName && "shortcut icon" === kk.attributes.rel || "meta" === kk.tagName && (we(kk.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === we(kk.attributes.name) || "icon" === we(kk.attributes.rel) || "apple-touch-icon" === we(kk.attributes.rel) || "shortcut icon" === we(kk.attributes.rel)))) return !0;
          if ("meta" === kk.tagName) {
            if (ek.headMetaDescKeywords && we(kk.attributes.name).match(/^description|keywords$/)) return !0;
            if (ek.headMetaSocial && (we(kk.attributes.property).match(/^(og|twitter|fb):/) || we(kk.attributes.name).match(/^(og|twitter):/) || "pinterest" === we(kk.attributes.name))) return !0;
            if (ek.headMetaRobots && ("robots" === we(kk.attributes.name) || "googlebot" === we(kk.attributes.name) || "bingbot" === we(kk.attributes.name))) return !0;
            if (ek.headMetaHttpEquiv && void 0 !== kk.attributes["http-equiv"]) return !0;
            if (ek.headMetaAuthorship && ("author" === we(kk.attributes.name) || "generator" === we(kk.attributes.name) || "framework" === we(kk.attributes.name) || "publisher" === we(kk.attributes.name) || "progid" === we(kk.attributes.name) || we(kk.attributes.property).match(/^article:/) || we(kk.attributes.property).match(/^product:/))) return !0;
            if (ek.headMetaVerification && ("google-site-verification" === we(kk.attributes.name) || "yandex-verification" === we(kk.attributes.name) || "csrf-token" === we(kk.attributes.name) || "p:domain_verify" === we(kk.attributes.name) || "verify-v1" === we(kk.attributes.name) || "verification" === we(kk.attributes.name) || "shopify-checkout-api-token" === we(kk.attributes.name))) return !0
          }
        }
        return !1
      }(jk, Qk) || !Mk && jk.type === Gk.Text && !jk.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : vk();
      const zk = Object.assign(jk, {
        id: Lk
      });
      if (Xk.add(kk, zk), -2 === Lk) return null;
      ck && ck(kk);
      let hk = !Vk;
      if (zk.type === Gk.Element) {
        hk = hk && !zk.needBlock, delete zk.needBlock;
        const ek = Ak.shadowRoot(kk);
        ek && Rk(ek) && (zk.isShadowHost = !0)
      }
      if ((zk.type === Gk.Document || zk.type === Gk.Element) && hk) {
        Qk.headWhitespace && zk.type === Gk.Element && "head" === zk.tagName && (Mk = !1);
        const ek = {
          doc: Ck,
          mirror: Xk,
          blockClass: Sk,
          blockSelector: Tk,
          needsMask: bk,
          maskTextClass: wk,
          maskTextSelector: ik,
          skipChild: Vk,
          inlineStylesheet: Yk,
          maskInputOptions: dk,
          maskTextFn: uk,
          maskInputFn: Kk,
          slimDOMOptions: Qk,
          dataURLOptions: Jk,
          inlineImages: Pk,
          recordCanvas: xk,
          preserveWhiteSpace: Mk,
          onSerialize: ck,
          onIframeLoad: lk,
          iframeLoadTimeout: pk,
          onStylesheetLoad: nk,
          stylesheetLoadTimeout: fk,
          keepIframeSrcFn: Zk,
          cssCaptured: !1
        };
        if (zk.type === Gk.Element && "textarea" === zk.tagName && void 0 !== zk.attributes.value);
        else {
          zk.type === Gk.Element && void 0 !== zk.attributes._cssText && "string" === typeof zk.attributes._cssText && (ek.cssCaptured = !0);
          for (const Ck of Array.from(Ak.childNodes(kk))) {
            const kk = Ge(Ck, ek);
            kk && zk.childNodes.push(kk)
          }
        }
        let Uk = null;
        if (yk(kk) && (Uk = Ak.shadowRoot(kk)))
          for (const kk of Array.from(Ak.childNodes(Uk))) {
            const Ck = Ge(kk, ek);
            Ck && (Rk(Uk) && (Ck.isShadow = !0), zk.childNodes.push(Ck))
          }
      }
      const Dk = Ak.parentNode(kk);
      return Dk && Uk(Dk) && Rk(Dk) && (zk.isShadow = !0), zk.type === Gk.Element && "iframe" === zk.tagName && function(kk, ek, Ck) {
        const Xk = kk.contentWindow;
        if (!Xk) return;
        let Sk, Tk = !1;
        try {
          Sk = Xk.document.readyState
        } catch (ik) {
          return
        }
        if ("complete" !== Sk) {
          const Xk = setTimeout((() => {
            Tk || (ek(), Tk = !0)
          }), Ck);
          return void kk.addEventListener("load", (() => {
            clearTimeout(Xk), Tk = !0, ek()
          }))
        }
        const wk = "about:blank";
        if (Xk.location.href !== wk || kk.src === wk || "" === kk.src) return setTimeout(ek, 0), kk.addEventListener("load", ek);
        kk.addEventListener("load", ek)
      }(kk, (() => {
        const ek = kk.contentDocument;
        if (ek && lk) {
          const Ck = Ge(ek, {
            doc: ek,
            mirror: Xk,
            blockClass: Sk,
            blockSelector: Tk,
            needsMask: bk,
            maskTextClass: wk,
            maskTextSelector: ik,
            skipChild: !1,
            inlineStylesheet: Yk,
            maskInputOptions: dk,
            maskTextFn: uk,
            maskInputFn: Kk,
            slimDOMOptions: Qk,
            dataURLOptions: Jk,
            inlineImages: Pk,
            recordCanvas: xk,
            preserveWhiteSpace: Mk,
            onSerialize: ck,
            onIframeLoad: lk,
            iframeLoadTimeout: pk,
            onStylesheetLoad: nk,
            stylesheetLoadTimeout: fk,
            keepIframeSrcFn: Zk
          });
          Ck && lk(kk, Ck)
        }
      }), pk), zk.type === Gk.Element && "link" === zk.tagName && "string" === typeof zk.attributes.rel && ("stylesheet" === zk.attributes.rel || "preload" === zk.attributes.rel && "string" === typeof zk.attributes.href && "css" === rk(zk.attributes.href)) && function(kk, ek, Ck) {
        let Xk, Sk = !1;
        try {
          Xk = kk.sheet
        } catch (wk) {
          return
        }
        if (Xk) return;
        const Tk = setTimeout((() => {
          Sk || (ek(), Sk = !0)
        }), Ck);
        kk.addEventListener("load", (() => {
          clearTimeout(Tk), Sk = !0, ek()
        }))
      }(kk, (() => {
        if (nk) {
          const ek = Ge(kk, {
            doc: Ck,
            mirror: Xk,
            blockClass: Sk,
            blockSelector: Tk,
            needsMask: bk,
            maskTextClass: wk,
            maskTextSelector: ik,
            skipChild: !1,
            inlineStylesheet: Yk,
            maskInputOptions: dk,
            maskTextFn: uk,
            maskInputFn: Kk,
            slimDOMOptions: Qk,
            dataURLOptions: Jk,
            inlineImages: Pk,
            recordCanvas: xk,
            preserveWhiteSpace: Mk,
            onSerialize: ck,
            onIframeLoad: lk,
            iframeLoadTimeout: pk,
            onStylesheetLoad: nk,
            stylesheetLoadTimeout: fk,
            keepIframeSrcFn: Zk
          });
          ek && nk(kk, ek)
        }
      }), fk), zk
    }
    const Ve = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Ye = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(kk) {
            kk.params.match(Ve) && (kk.params = kk.params.replace(Ve, "$1-$2"))
          }
        })
      },
      de = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const kk = [];
          return {
            Rule: function(ek) {
              -1 === kk.indexOf(ek) && (kk.push(ek), ek.selectors.forEach((function(kk) {
                kk.includes(":hover") && (ek.selector += ",\n" + kk.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function ue(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }

    function Ke(kk) {
      if (kk.__esModule) return kk;
      var ek = kk.default;
      if ("function" == typeof ek) {
        var Ck = function kk() {
          return this instanceof kk ? Reflect.construct(ek, arguments, this.constructor) : ek.apply(this, arguments)
        };
        Ck.prototype = ek.prototype
      } else Ck = {};
      return Object.defineProperty(Ck, "__esModule", {
        value: !0
      }), Object.keys(kk).forEach((function(ek) {
        var Xk = Object.getOwnPropertyDescriptor(kk, ek);
        Object.defineProperty(Ck, ek, Xk.get ? Xk : {
          enumerable: !0,
          get: function() {
            return kk[ek]
          }
        })
      })), Ck
    }
    var Qe, Je = {
      exports: {}
    };

    function Pe() {
      if (Qe) return Je.exports;
      Qe = 1;
      var kk = String,
        ek = function() {
          return {
            isColorSupported: !1,
            reset: kk,
            bold: kk,
            dim: kk,
            italic: kk,
            underline: kk,
            inverse: kk,
            hidden: kk,
            strikethrough: kk,
            black: kk,
            red: kk,
            green: kk,
            yellow: kk,
            blue: kk,
            magenta: kk,
            cyan: kk,
            white: kk,
            gray: kk,
            bgBlack: kk,
            bgRed: kk,
            bgGreen: kk,
            bgYellow: kk,
            bgBlue: kk,
            bgMagenta: kk,
            bgCyan: kk,
            bgWhite: kk
          }
        };
      return Je.exports = ek(), Je.exports.createColors = ek, Je.exports
    }
    const xe = Ke(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ce, Ae;

    function ye() {
      if (Ae) return ce;
      Ae = 1;
      let kk = Pe(),
        ek = xe;
      class Ck extends Error {
        constructor(kk, ek, Xk, Sk, Tk, wk) {
          super(kk), this.name = "CssSyntaxError", this.reason = kk, Tk && (this.file = Tk), Sk && (this.source = Sk), wk && (this.plugin = wk), "undefined" !== typeof ek && "undefined" !== typeof Xk && ("number" === typeof ek ? (this.line = ek, this.column = Xk) : (this.line = ek.line, this.column = ek.column, this.endLine = Xk.line, this.endColumn = Xk.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ck)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ck) {
          if (!this.source) return "";
          let Xk = this.source;
          null == Ck && (Ck = kk.isColorSupported), ek && Ck && (Xk = ek(Xk));
          let Sk, Tk, wk = Xk.split(/\r?\n/),
            ik = Math.max(this.line - 3, 0),
            Gk = Math.min(this.line + 2, wk.length),
            Vk = String(Gk).length;
          if (Ck) {
            let {
              bold: ek,
              gray: Ck,
              red: Xk
            } = kk.createColors(!0);
            Sk = kk => ek(Xk(kk)), Tk = kk => Ck(kk)
          } else Sk = Tk = kk => kk;
          return wk.slice(ik, Gk).map(((kk, ek) => {
            let Ck = ik + 1 + ek,
              Xk = " " + (" " + Ck).slice(-Vk) + " | ";
            if (Ck === this.line) {
              let ek = Tk(Xk.replace(/\d/g, " ")) + kk.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Sk(">") + Tk(Xk) + kk + "\n " + ek + Sk("^")
            }
            return " " + Tk(Xk) + kk
          })).join("\n")
        }
        toString() {
          let kk = this.showSourceCode();
          return kk && (kk = "\n\n" + kk + "\n"), this.name + ": " + this.message + kk
        }
      }
      return ce = Ck, Ck.default = Ck, ce
    }
    var Ue, Re, le, pe, ne, fe, Ze, ae, qe, be, re, Me, je, Le, ze, he, De, Ee, se, Ie, te, We, He, ve, me, Oe, ge, Ne, Be, Fe, kC, eC, CC, XC, SC, oC, TC, wC, iC, GC, VC, YC, dC, uC, KC, QC, JC, PC, xC, cC, AC, yC, UC, RC = {};

    function lC() {
      return Ue || (Ue = 1, RC.isClean = Symbol("isClean"), RC.my = Symbol("my")), RC
    }

    function pC() {
      if (le) return Re;
      le = 1;
      const kk = {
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
      class ek {
        constructor(kk) {
          this.builder = kk
        }
        atrule(kk, ek) {
          let Ck = "@" + kk.name,
            Xk = kk.params ? this.rawValue(kk, "params") : "";
          if ("undefined" !== typeof kk.raws.afterName ? Ck += kk.raws.afterName : Xk && (Ck += " "), kk.nodes) this.block(kk, Ck + Xk);
          else {
            let Sk = (kk.raws.between || "") + (ek ? ";" : "");
            this.builder(Ck + Xk + Sk, kk)
          }
        }
        beforeAfter(kk, ek) {
          let Ck;
          Ck = "decl" === kk.type ? this.raw(kk, null, "beforeDecl") : "comment" === kk.type ? this.raw(kk, null, "beforeComment") : "before" === ek ? this.raw(kk, null, "beforeRule") : this.raw(kk, null, "beforeClose");
          let Xk = kk.parent,
            Sk = 0;
          for (; Xk && "root" !== Xk.type;) Sk += 1, Xk = Xk.parent;
          if (Ck.includes("\n")) {
            let ek = this.raw(kk, null, "indent");
            if (ek.length)
              for (let kk = 0; kk < Sk; kk++) Ck += ek
          }
          return Ck
        }
        block(kk, ek) {
          let Ck, Xk = this.raw(kk, "between", "beforeOpen");
          this.builder(ek + Xk + "{", kk, "start"), kk.nodes && kk.nodes.length ? (this.body(kk), Ck = this.raw(kk, "after")) : Ck = this.raw(kk, "after", "emptyBody"), Ck && this.builder(Ck), this.builder("}", kk, "end")
        }
        body(kk) {
          let ek = kk.nodes.length - 1;
          for (; ek > 0 && "comment" === kk.nodes[ek].type;) ek -= 1;
          let Ck = this.raw(kk, "semicolon");
          for (let Xk = 0; Xk < kk.nodes.length; Xk++) {
            let Sk = kk.nodes[Xk],
              Tk = this.raw(Sk, "before");
            Tk && this.builder(Tk), this.stringify(Sk, ek !== Xk || Ck)
          }
        }
        comment(kk) {
          let ek = this.raw(kk, "left", "commentLeft"),
            Ck = this.raw(kk, "right", "commentRight");
          this.builder("/*" + ek + kk.text + Ck + "*/", kk)
        }
        decl(kk, ek) {
          let Ck = this.raw(kk, "between", "colon"),
            Xk = kk.prop + Ck + this.rawValue(kk, "value");
          kk.important && (Xk += kk.raws.important || " !important"), ek && (Xk += ";"), this.builder(Xk, kk)
        }
        document(kk) {
          this.body(kk)
        }
        raw(ek, Ck, Xk) {
          let Sk;
          if (Xk || (Xk = Ck), Ck && (Sk = ek.raws[Ck], "undefined" !== typeof Sk)) return Sk;
          let Tk = ek.parent;
          if ("before" === Xk) {
            if (!Tk || "root" === Tk.type && Tk.first === ek) return "";
            if (Tk && "document" === Tk.type) return ""
          }
          if (!Tk) return kk[Xk];
          let wk = ek.root();
          if (wk.rawCache || (wk.rawCache = {}), "undefined" !== typeof wk.rawCache[Xk]) return wk.rawCache[Xk];
          if ("before" === Xk || "after" === Xk) return this.beforeAfter(ek, Xk);
          {
            let kk = "raw" + ((ik = Xk)[0].toUpperCase() + ik.slice(1));
            this[kk] ? Sk = this[kk](wk, ek) : wk.walk((kk => {
              if (Sk = kk.raws[Ck], "undefined" !== typeof Sk) return !1
            }))
          }
          var ik;
          return "undefined" === typeof Sk && (Sk = kk[Xk]), wk.rawCache[Xk] = Sk, Sk
        }
        rawBeforeClose(kk) {
          let ek;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return ek = kk.raws.after, ek.includes("\n") && (ek = ek.replace(/[^\n]+$/, "")), !1
          })), ek && (ek = ek.replace(/\S/g, "")), ek
        }
        rawBeforeComment(kk, ek) {
          let Ck;
          return kk.walkComments((kk => {
            if ("undefined" !== typeof kk.raws.before) return Ck = kk.raws.before, Ck.includes("\n") && (Ck = Ck.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ck ? Ck = this.raw(ek, null, "beforeDecl") : Ck && (Ck = Ck.replace(/\S/g, "")), Ck
        }
        rawBeforeDecl(kk, ek) {
          let Ck;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.before) return Ck = kk.raws.before, Ck.includes("\n") && (Ck = Ck.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ck ? Ck = this.raw(ek, null, "beforeRule") : Ck && (Ck = Ck.replace(/\S/g, "")), Ck
        }
        rawBeforeOpen(kk) {
          let ek;
          return kk.walk((kk => {
            if ("decl" !== kk.type && (ek = kk.raws.between, "undefined" !== typeof ek)) return !1
          })), ek
        }
        rawBeforeRule(kk) {
          let ek;
          return kk.walk((Ck => {
            if (Ck.nodes && (Ck.parent !== kk || kk.first !== Ck) && "undefined" !== typeof Ck.raws.before) return ek = Ck.raws.before, ek.includes("\n") && (ek = ek.replace(/[^\n]+$/, "")), !1
          })), ek && (ek = ek.replace(/\S/g, "")), ek
        }
        rawColon(kk) {
          let ek;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.between) return ek = kk.raws.between.replace(/[^\s:]/g, ""), !1
          })), ek
        }
        rawEmptyBody(kk) {
          let ek;
          return kk.walk((kk => {
            if (kk.nodes && 0 === kk.nodes.length && (ek = kk.raws.after, "undefined" !== typeof ek)) return !1
          })), ek
        }
        rawIndent(kk) {
          if (kk.raws.indent) return kk.raws.indent;
          let ek;
          return kk.walk((Ck => {
            let Xk = Ck.parent;
            if (Xk && Xk !== kk && Xk.parent && Xk.parent === kk && "undefined" !== typeof Ck.raws.before) {
              let kk = Ck.raws.before.split("\n");
              return ek = kk[kk.length - 1], ek = ek.replace(/\S/g, ""), !1
            }
          })), ek
        }
        rawSemicolon(kk) {
          let ek;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length && "decl" === kk.last.type && (ek = kk.raws.semicolon, "undefined" !== typeof ek)) return !1
          })), ek
        }
        rawValue(kk, ek) {
          let Ck = kk[ek],
            Xk = kk.raws[ek];
          return Xk && Xk.value === Ck ? Xk.raw : Ck
        }
        root(kk) {
          this.body(kk), kk.raws.after && this.builder(kk.raws.after)
        }
        rule(kk) {
          this.block(kk, this.rawValue(kk, "selector")), kk.raws.ownSemicolon && this.builder(kk.raws.ownSemicolon, kk, "end")
        }
        stringify(kk, ek) {
          if (!this[kk.type]) throw new Error("Unknown AST node type " + kk.type + ". Maybe you need to change PostCSS stringifier.");
          this[kk.type](kk, ek)
        }
      }
      return Re = ek, ek.default = ek, Re
    }

    function nC() {
      if (ne) return pe;
      ne = 1;
      let kk = pC();

      function ek(ek, Ck) {
        new kk(Ck).stringify(ek)
      }
      return pe = ek, ek.default = ek, pe
    }

    function fC() {
      if (Ze) return fe;
      Ze = 1;
      let {
        isClean: kk,
        my: ek
      } = lC(), Ck = ye(), Xk = pC(), Sk = nC();

      function Tk(kk, ek) {
        let Ck = new kk.constructor;
        for (let Xk in kk) {
          if (!Object.prototype.hasOwnProperty.call(kk, Xk)) continue;
          if ("proxyCache" === Xk) continue;
          let Sk = kk[Xk],
            wk = typeof Sk;
          "parent" === Xk && "object" === wk ? ek && (Ck[Xk] = ek) : "source" === Xk ? Ck[Xk] = Sk : Array.isArray(Sk) ? Ck[Xk] = Sk.map((kk => Tk(kk, Ck))) : ("object" === wk && null !== Sk && (Sk = Tk(Sk)), Ck[Xk] = Sk)
        }
        return Ck
      }
      class wk {
        constructor() {
          let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[kk] = !1, this[ek] = !0;
          for (let kk in Ck)
            if ("nodes" === kk) {
              this.nodes = [];
              for (let ek of Ck[kk]) "function" === typeof ek.clone ? this.append(ek.clone()) : this.append(ek)
            } else this[kk] = Ck[kk]
        }
        addToError(kk) {
          if (kk.postcssNode = this, kk.stack && this.source && /\n\s{4}at /.test(kk.stack)) {
            let ek = this.source;
            kk.stack = kk.stack.replace(/\n\s{4}at /, `$&${ek.input.from}:${ek.start.line}:${ek.start.column}$&`)
          }
          return kk
        }
        after(kk) {
          return this.parent.insertAfter(this, kk), this
        }
        assign() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ek in kk) this[ek] = kk[ek];
          return this
        }
        before(kk) {
          return this.parent.insertBefore(this, kk), this
        }
        cleanRaws(kk) {
          delete this.raws.before, delete this.raws.after, kk || delete this.raws.between
        }
        clone() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ek = Tk(this);
          for (let Ck in kk) ek[Ck] = kk[Ck];
          return ek
        }
        cloneAfter() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ek = this.clone(kk);
          return this.parent.insertAfter(this, ek), ek
        }
        cloneBefore() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ek = this.clone(kk);
          return this.parent.insertBefore(this, ek), ek
        }
        error(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ck,
              start: Xk
            } = this.rangeBy(ek);
            return this.source.input.error(kk, {
              column: Xk.column,
              line: Xk.line
            }, {
              column: Ck.column,
              line: Ck.line
            }, ek)
          }
          return new Ck(kk)
        }
        getProxyProcessor() {
          return {
            get: (kk, ek) => "proxyOf" === ek ? kk : "root" === ek ? () => kk.root().toProxy() : kk[ek],
            set: (kk, ek, Ck) => (kk[ek] === Ck || (kk[ek] = Ck, "prop" !== ek && "value" !== ek && "name" !== ek && "params" !== ek && "important" !== ek && "text" !== ek || kk.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[kk]) {
            this[kk] = !1;
            let ek = this;
            for (; ek = ek.parent;) ek[kk] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk + 1]
        }
        positionBy(kk, ek) {
          let Ck = this.source.start;
          if (kk.index) Ck = this.positionInside(kk.index, ek);
          else if (kk.word) {
            let Xk = (ek = this.toString()).indexOf(kk.word); - 1 !== Xk && (Ck = this.positionInside(Xk, ek))
          }
          return Ck
        }
        positionInside(kk, ek) {
          let Ck = ek || this.toString(),
            Xk = this.source.start.column,
            Sk = this.source.start.line;
          for (let Tk = 0; Tk < kk; Tk++) "\n" === Ck[Tk] ? (Xk = 1, Sk += 1) : Xk += 1;
          return {
            column: Xk,
            line: Sk
          }
        }
        prev() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk - 1]
        }
        rangeBy(kk) {
          let ek = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ck = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ek.column + 1,
              line: ek.line
            };
          if (kk.word) {
            let Xk = this.toString(),
              Sk = Xk.indexOf(kk.word); - 1 !== Sk && (ek = this.positionInside(Sk, Xk), Ck = this.positionInside(Sk + kk.word.length, Xk))
          } else kk.start ? ek = {
            column: kk.start.column,
            line: kk.start.line
          } : kk.index && (ek = this.positionInside(kk.index)), kk.end ? Ck = {
            column: kk.end.column,
            line: kk.end.line
          } : "number" === typeof kk.endIndex ? Ck = this.positionInside(kk.endIndex) : kk.index && (Ck = this.positionInside(kk.index + 1));
          return (Ck.line < ek.line || Ck.line === ek.line && Ck.column <= ek.column) && (Ck = {
            column: ek.column + 1,
            line: ek.line
          }), {
            end: Ck,
            start: ek
          }
        }
        raw(kk, ek) {
          return (new Xk).raw(this, kk, ek)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Xk = this,
              Sk = !1;
            for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
            for (let kk of ek) kk === this ? Sk = !0 : Sk ? (this.parent.insertAfter(Xk, kk), Xk = kk) : this.parent.insertBefore(Xk, kk);
            Sk || this.remove()
          }
          return this
        }
        root() {
          let kk = this;
          for (; kk.parent && "document" !== kk.parent.type;) kk = kk.parent;
          return kk
        }
        toJSON(kk, ek) {
          let Ck = {},
            Xk = null == ek;
          ek = ek || new Map;
          let Sk = 0;
          for (let Tk in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Tk)) continue;
            if ("parent" === Tk || "proxyCache" === Tk) continue;
            let kk = this[Tk];
            if (Array.isArray(kk)) Ck[Tk] = kk.map((kk => "object" === typeof kk && kk.toJSON ? kk.toJSON(null, ek) : kk));
            else if ("object" === typeof kk && kk.toJSON) Ck[Tk] = kk.toJSON(null, ek);
            else if ("source" === Tk) {
              let Xk = ek.get(kk.input);
              null == Xk && (Xk = Sk, ek.set(kk.input, Sk), Sk++), Ck[Tk] = {
                end: kk.end,
                inputId: Xk,
                start: kk.start
              }
            } else Ck[Tk] = kk
          }
          return Xk && (Ck.inputs = [...ek.keys()].map((kk => kk.toJSON()))), Ck
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk;
          kk.stringify && (kk = kk.stringify);
          let ek = "";
          return kk(this, (kk => {
            ek += kk
          })), ek
        }
        warn(kk, ek, Ck) {
          let Xk = {
            node: this
          };
          for (let Sk in Ck) Xk[Sk] = Ck[Sk];
          return kk.warn(ek, Xk)
        }
        get proxyOf() {
          return this
        }
      }
      return fe = wk, wk.default = wk, fe
    }

    function ZC() {
      if (qe) return ae;
      qe = 1;
      let kk = fC();
      class ek extends kk {
        constructor(kk) {
          kk && "undefined" !== typeof kk.value && "string" !== typeof kk.value && (kk = {
            ...kk,
            value: String(kk.value)
          }), super(kk), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return ae = ek, ek.default = ek, ae
    }

    function aC() {
      if (re) return be;
      re = 1;
      return be = {
        nanoid: function() {
          let kk = "",
            ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ek--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return kk
        },
        customAlphabet: function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ck = "",
              Xk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ek;
            for (; Xk--;) Ck += kk[Math.random() * kk.length | 0];
            return Ck
          }
        }
      }, be
    }

    function qC() {
      if (je) return Me;
      je = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: ek
      } = xe, {
        existsSync: Ck,
        readFileSync: Xk
      } = xe, {
        dirname: Sk,
        join: Tk
      } = xe;
      class wk {
        constructor(kk, ek) {
          if (!1 === ek.map) return;
          this.loadAnnotation(kk), this.inline = this.startWith(this.annotation, "data:");
          let Ck = ek.map ? ek.map.prev : void 0,
            Xk = this.loadMap(ek.from, Ck);
          !this.mapFile && ek.from && (this.mapFile = ek.from), this.mapFile && (this.root = Sk(this.mapFile)), Xk && (this.text = Xk)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new kk(this.text)), this.consumerCache
        }
        decodeInline(kk) {
          if (/^data:application\/json;charset=utf-?8,/.test(kk) || /^data:application\/json,/.test(kk)) return decodeURIComponent(kk.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(kk) || /^data:application\/json;base64,/.test(kk)) return ek = kk.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ek, "base64").toString() : window.atob(ek);
          var ek;
          let Ck = kk.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ck)
        }
        getAnnotationURL(kk) {
          return kk.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(kk) {
          return "object" === typeof kk && ("string" === typeof kk.mappings || "string" === typeof kk._mappings || Array.isArray(kk.sections))
        }
        loadAnnotation(kk) {
          let ek = kk.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ek) return;
          let Ck = kk.lastIndexOf(ek.pop()),
            Xk = kk.indexOf("*/", Ck);
          Ck > -1 && Xk > -1 && (this.annotation = this.getAnnotationURL(kk.substring(Ck, Xk)))
        }
        loadFile(kk) {
          if (this.root = Sk(kk), Ck(kk)) return this.mapFile = kk, Xk(kk, "utf-8").toString().trim()
        }
        loadMap(Ck, Xk) {
          if (!1 === Xk) return !1;
          if (Xk) {
            if ("string" === typeof Xk) return Xk;
            if ("function" !== typeof Xk) {
              if (Xk instanceof kk) return ek.fromSourceMap(Xk).toString();
              if (Xk instanceof ek) return Xk.toString();
              if (this.isMap(Xk)) return JSON.stringify(Xk);
              throw new Error("Unsupported previous source map format: " + Xk.toString())
            } {
              let kk = Xk(Ck);
              if (kk) {
                let ek = this.loadFile(kk);
                if (!ek) throw new Error("Unable to load previous source map: " + kk.toString());
                return ek
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let kk = this.annotation;
              return Ck && (kk = Tk(Sk(Ck), kk)), this.loadFile(kk)
            }
          }
        }
        startWith(kk, ek) {
          return !!kk && kk.substr(0, ek.length) === ek
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Me = wk, wk.default = wk, Me
    }

    function bC() {
      if (ze) return Le;
      ze = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: ek
      } = xe, {
        fileURLToPath: Ck,
        pathToFileURL: Xk
      } = xe, {
        isAbsolute: Sk,
        resolve: Tk
      } = xe, {
        nanoid: wk
      } = aC(), ik = xe, Gk = ye(), Vk = qC(), Yk = Symbol("fromOffsetCache"), dk = Boolean(kk && ek), uk = Boolean(Tk && Sk);
      class Kk {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === kk || "undefined" === typeof kk || "object" === typeof kk && !kk.toString) throw new Error(`PostCSS received ${kk} instead of CSS string`);
          if (this.css = kk.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ek.from && (!uk || /^\w+:\/\//.test(ek.from) || Sk(ek.from) ? this.file = ek.from : this.file = Tk(ek.from)), uk && dk) {
            let kk = new Vk(this.css, ek);
            if (kk.text) {
              this.map = kk;
              let ek = kk.consumer().file;
              !this.file && ek && (this.file = this.mapResolve(ek))
            }
          }
          this.file || (this.id = "<input css " + wk(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(kk, ek, Ck) {
          let Sk, Tk, wk, ik = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ek && "object" === typeof ek) {
            let kk = ek,
              Xk = Ck;
            if ("number" === typeof kk.offset) {
              let Xk = this.fromOffset(kk.offset);
              ek = Xk.line, Ck = Xk.col
            } else ek = kk.line, Ck = kk.column;
            if ("number" === typeof Xk.offset) {
              let kk = this.fromOffset(Xk.offset);
              Tk = kk.line, wk = kk.col
            } else Tk = Xk.line, wk = Xk.column
          } else if (!Ck) {
            let kk = this.fromOffset(ek);
            ek = kk.line, Ck = kk.col
          }
          let Vk = this.origin(ek, Ck, Tk, wk);
          return Sk = Vk ? new Gk(kk, void 0 === Vk.endLine ? Vk.line : {
            column: Vk.column,
            line: Vk.line
          }, void 0 === Vk.endLine ? Vk.column : {
            column: Vk.endColumn,
            line: Vk.endLine
          }, Vk.source, Vk.file, ik.plugin) : new Gk(kk, void 0 === Tk ? ek : {
            column: Ck,
            line: ek
          }, void 0 === Tk ? Ck : {
            column: wk,
            line: Tk
          }, this.css, this.file, ik.plugin), Sk.input = {
            column: Ck,
            endColumn: wk,
            endLine: Tk,
            line: ek,
            source: this.css
          }, this.file && (Xk && (Sk.input.url = Xk(this.file).toString()), Sk.input.file = this.file), Sk
        }
        fromOffset(kk) {
          let ek, Ck;
          if (this[Yk]) Ck = this[Yk];
          else {
            let kk = this.css.split("\n");
            Ck = new Array(kk.length);
            let ek = 0;
            for (let Xk = 0, Sk = kk.length; Xk < Sk; Xk++) Ck[Xk] = ek, ek += kk[Xk].length + 1;
            this[Yk] = Ck
          }
          ek = Ck[Ck.length - 1];
          let Xk = 0;
          if (kk >= ek) Xk = Ck.length - 1;
          else {
            let ek, Sk = Ck.length - 2;
            for (; Xk < Sk;)
              if (ek = Xk + (Sk - Xk >> 1), kk < Ck[ek]) Sk = ek - 1;
              else {
                if (!(kk >= Ck[ek + 1])) {
                  Xk = ek;
                  break
                }
                Xk = ek + 1
              }
          }
          return {
            col: kk - Ck[Xk] + 1,
            line: Xk + 1
          }
        }
        mapResolve(kk) {
          return /^\w+:\/\//.test(kk) ? kk : Tk(this.map.consumer().sourceRoot || this.map.root || ".", kk)
        }
        origin(kk, ek, Tk, wk) {
          if (!this.map) return !1;
          let ik, Gk, Vk = this.map.consumer(),
            Yk = Vk.originalPositionFor({
              column: ek,
              line: kk
            });
          if (!Yk.source) return !1;
          "number" === typeof Tk && (ik = Vk.originalPositionFor({
            column: wk,
            line: Tk
          })), Gk = Sk(Yk.source) ? Xk(Yk.source) : new URL(Yk.source, this.map.consumer().sourceRoot || Xk(this.map.mapFile));
          let dk = {
            column: Yk.column,
            endColumn: ik && ik.column,
            endLine: ik && ik.line,
            line: Yk.line,
            url: Gk.toString()
          };
          if ("file:" === Gk.protocol) {
            if (!Ck) throw new Error("file: protocol is not available in this PostCSS build");
            dk.file = Ck(Gk)
          }
          let uk = Vk.sourceContentFor(Yk.source);
          return uk && (dk.source = uk), dk
        }
        toJSON() {
          let kk = {};
          for (let ek of ["hasBOM", "css", "file", "id"]) null != this[ek] && (kk[ek] = this[ek]);
          return this.map && (kk.map = {
            ...this.map
          }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
        }
        get from() {
          return this.file || this.id
        }
      }
      return Le = Kk, Kk.default = Kk, ik && ik.registerInput && ik.registerInput(Kk), Le
    }

    function rC() {
      if (De) return he;
      De = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: ek
      } = xe, {
        dirname: Ck,
        relative: Xk,
        resolve: Sk,
        sep: Tk
      } = xe, {
        pathToFileURL: wk
      } = xe, ik = bC(), Gk = Boolean(kk && ek), Vk = Boolean(Ck && Sk && Xk && Tk);
      return he = class {
        constructor(kk, ek, Ck, Xk) {
          this.stringify = kk, this.mapOpts = Ck.map || {}, this.root = ek, this.opts = Ck, this.css = Xk, this.originalCSS = Xk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let kk;
          kk = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ek = "\n";
          this.css.includes("\r\n") && (ek = "\r\n"), this.css += ek + "/*# sourceMappingURL=" + kk + " */"
        }
        applyPrevMaps() {
          for (let ek of this.previous()) {
            let Xk, Sk = this.toUrl(this.path(ek.file)),
              Tk = ek.root || Ck(ek.file);
            !1 === this.mapOpts.sourcesContent ? (Xk = new kk(ek.text), Xk.sourcesContent && (Xk.sourcesContent = null)) : Xk = ek.consumer(), this.map.applySourceMap(Xk, Sk, this.toUrl(this.path(Tk)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let kk;
              for (let ek = this.root.nodes.length - 1; ek >= 0; ek--) kk = this.root.nodes[ek], "comment" === kk.type && 0 === kk.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ek)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Vk && Gk && this.isMap()) return this.generateMap();
          {
            let kk = "";
            return this.stringify(this.root, (ek => {
              kk += ek
            })), [kk]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let kk = this.previous()[0].consumer();
            kk.file = this.outputFile(), this.map = ek.fromSourceMap(kk, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ek({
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
          this.css = "", this.map = new ek({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let kk, Ck, Xk = 1,
            Sk = 1,
            Tk = "<no source>",
            wk = {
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
          this.stringify(this.root, ((ek, ik, Gk) => {
            if (this.css += ek, ik && "end" !== Gk && (wk.generated.line = Xk, wk.generated.column = Sk - 1, ik.source && ik.source.start ? (wk.source = this.sourcePath(ik), wk.original.line = ik.source.start.line, wk.original.column = ik.source.start.column - 1, this.map.addMapping(wk)) : (wk.source = Tk, wk.original.line = 1, wk.original.column = 0, this.map.addMapping(wk))), kk = ek.match(/\n/g), kk ? (Xk += kk.length, Ck = ek.lastIndexOf("\n"), Sk = ek.length - Ck) : Sk += ek.length, ik && "start" !== Gk) {
              let kk = ik.parent || {
                raws: {}
              };
              ("decl" === ik.type || "atrule" === ik.type && !ik.nodes) && ik === kk.last && !kk.raws.semicolon || (ik.source && ik.source.end ? (wk.source = this.sourcePath(ik), wk.original.line = ik.source.end.line, wk.original.column = ik.source.end.column - 1, wk.generated.line = Xk, wk.generated.column = Sk - 2, this.map.addMapping(wk)) : (wk.source = Tk, wk.original.line = 1, wk.original.column = 0, wk.generated.line = Xk, wk.generated.column = Sk - 1, this.map.addMapping(wk)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((kk => kk.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let kk = this.mapOpts.annotation;
          return ("undefined" === typeof kk || !0 === kk) && (!this.previous().length || this.previous().some((kk => kk.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((kk => kk.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(kk) {
          if (this.mapOpts.absolute) return kk;
          if (60 === kk.charCodeAt(0)) return kk;
          if (/^\w+:\/\//.test(kk)) return kk;
          let ek = this.memoizedPaths.get(kk);
          if (ek) return ek;
          let Tk = this.opts.to ? Ck(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Tk = Ck(Sk(Tk, this.mapOpts.annotation)));
          let wk = Xk(Tk, kk);
          return this.memoizedPaths.set(kk, wk), wk
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((kk => {
              if (kk.source && kk.source.input.map) {
                let ek = kk.source.input.map;
                this.previousMaps.includes(ek) || this.previousMaps.push(ek)
              }
            }));
            else {
              let kk = new ik(this.originalCSS, this.opts);
              kk.map && this.previousMaps.push(kk.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let kk = {};
          if (this.root) this.root.walk((ek => {
            if (ek.source) {
              let Ck = ek.source.input.from;
              if (Ck && !kk[Ck]) {
                kk[Ck] = !0;
                let Xk = this.usesFileUrls ? this.toFileUrl(Ck) : this.toUrl(this.path(Ck));
                this.map.setSourceContent(Xk, ek.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let kk = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(kk, this.css)
          }
        }
        sourcePath(kk) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(kk.source.input.from) : this.toUrl(this.path(kk.source.input.from))
        }
        toBase64(kk) {
          return Buffer ? Buffer.from(kk).toString("base64") : window.btoa(unescape(encodeURIComponent(kk)))
        }
        toFileUrl(kk) {
          let ek = this.memoizedFileURLs.get(kk);
          if (ek) return ek;
          if (wk) {
            let ek = wk(kk).toString();
            return this.memoizedFileURLs.set(kk, ek), ek
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(kk) {
          let ek = this.memoizedURLs.get(kk);
          if (ek) return ek;
          "\\" === Tk && (kk = kk.replace(/\\/g, "/"));
          let Ck = encodeURI(kk).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(kk, Ck), Ck
        }
      }
    }

    function MC() {
      if (se) return Ee;
      se = 1;
      let kk = fC();
      class ek extends kk {
        constructor(kk) {
          super(kk), this.type = "comment"
        }
      }
      return Ee = ek, ek.default = ek, Ee
    }

    function jC() {
      if (te) return Ie;
      te = 1;
      let kk, ek, Ck, Xk, {
          isClean: Sk,
          my: Tk
        } = lC(),
        wk = ZC(),
        ik = MC(),
        Gk = fC();

      function Vk(kk) {
        return kk.map((kk => (kk.nodes && (kk.nodes = Vk(kk.nodes)), delete kk.source, kk)))
      }

      function Yk(kk) {
        if (kk[Sk] = !1, kk.proxyOf.nodes)
          for (let ek of kk.proxyOf.nodes) Yk(ek)
      }
      class dk extends Gk {
        append() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          for (let Xk of ek) {
            let kk = this.normalize(Xk, this.last);
            for (let ek of kk) this.proxyOf.nodes.push(ek)
          }
          return this.markDirty(), this
        }
        cleanRaws(kk) {
          if (super.cleanRaws(kk), this.nodes)
            for (let ek of this.nodes) ek.cleanRaws(kk)
        }
        each(kk) {
          if (!this.proxyOf.nodes) return;
          let ek, Ck, Xk = this.getIterator();
          for (; this.indexes[Xk] < this.proxyOf.nodes.length && (ek = this.indexes[Xk], Ck = kk(this.proxyOf.nodes[ek], ek), !1 !== Ck);) this.indexes[Xk] += 1;
          return delete this.indexes[Xk], Ck
        }
        every(kk) {
          return this.nodes.every(kk)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let kk = this.lastEach;
          return this.indexes[kk] = 0, kk
        }
        getProxyProcessor() {
          return {
            get: (kk, ek) => "proxyOf" === ek ? kk : kk[ek] ? "each" === ek || "string" === typeof ek && ek.startsWith("walk") ? function() {
              for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
              return kk[ek](...Xk.map((kk => "function" === typeof kk ? (ek, Ck) => kk(ek.toProxy(), Ck) : kk)))
            } : "every" === ek || "some" === ek ? Ck => kk[ek]((function(kk) {
              for (var ek = arguments.length, Xk = new Array(ek > 1 ? ek - 1 : 0), Sk = 1; Sk < ek; Sk++) Xk[Sk - 1] = arguments[Sk];
              return Ck(kk.toProxy(), ...Xk)
            })) : "root" === ek ? () => kk.root().toProxy() : "nodes" === ek ? kk.nodes.map((kk => kk.toProxy())) : "first" === ek || "last" === ek ? kk[ek].toProxy() : kk[ek] : kk[ek],
            set: (kk, ek, Ck) => (kk[ek] === Ck || (kk[ek] = Ck, "name" !== ek && "params" !== ek && "selector" !== ek || kk.markDirty()), !0)
          }
        }
        index(kk) {
          return "number" === typeof kk ? kk : (kk.proxyOf && (kk = kk.proxyOf), this.proxyOf.nodes.indexOf(kk))
        }
        insertAfter(kk, ek) {
          let Ck, Xk = this.index(kk),
            Sk = this.normalize(ek, this.proxyOf.nodes[Xk]).reverse();
          Xk = this.index(kk);
          for (let Tk of Sk) this.proxyOf.nodes.splice(Xk + 1, 0, Tk);
          for (let Tk in this.indexes) Ck = this.indexes[Tk], Xk < Ck && (this.indexes[Tk] = Ck + Sk.length);
          return this.markDirty(), this
        }
        insertBefore(kk, ek) {
          let Ck, Xk = this.index(kk),
            Sk = 0 === Xk && "prepend",
            Tk = this.normalize(ek, this.proxyOf.nodes[Xk], Sk).reverse();
          Xk = this.index(kk);
          for (let wk of Tk) this.proxyOf.nodes.splice(Xk, 0, wk);
          for (let wk in this.indexes) Ck = this.indexes[wk], Xk <= Ck && (this.indexes[wk] = Ck + Tk.length);
          return this.markDirty(), this
        }
        normalize(Xk, Gk) {
          if ("string" === typeof Xk) Xk = Vk(kk(Xk).nodes);
          else if ("undefined" === typeof Xk) Xk = [];
          else if (Array.isArray(Xk)) {
            Xk = Xk.slice(0);
            for (let kk of Xk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if ("root" === Xk.type && "document" !== this.type) {
            Xk = Xk.nodes.slice(0);
            for (let kk of Xk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if (Xk.type) Xk = [Xk];
          else if (Xk.prop) {
            if ("undefined" === typeof Xk.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Xk.value && (Xk.value = String(Xk.value)), Xk = [new wk(Xk)]
          } else if (Xk.selector) Xk = [new ek(Xk)];
          else if (Xk.name) Xk = [new Ck(Xk)];
          else {
            if (!Xk.text) throw new Error("Unknown node type in node creation");
            Xk = [new ik(Xk)]
          }
          return Xk.map((kk => (kk[Tk] || dk.rebuild(kk), (kk = kk.proxyOf).parent && kk.parent.removeChild(kk), kk[Sk] && Yk(kk), "undefined" === typeof kk.raws.before && Gk && "undefined" !== typeof Gk.raws.before && (kk.raws.before = Gk.raws.before.replace(/\S/g, "")), kk.parent = this.proxyOf, kk)))
        }
        prepend() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          ek = ek.reverse();
          for (let Xk of ek) {
            let kk = this.normalize(Xk, this.first, "prepend").reverse();
            for (let ek of kk) this.proxyOf.nodes.unshift(ek);
            for (let ek in this.indexes) this.indexes[ek] = this.indexes[ek] + kk.length
          }
          return this.markDirty(), this
        }
        push(kk) {
          return kk.parent = this, this.proxyOf.nodes.push(kk), this
        }
        removeAll() {
          for (let kk of this.proxyOf.nodes) kk.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(kk) {
          let ek;
          kk = this.index(kk), this.proxyOf.nodes[kk].parent = void 0, this.proxyOf.nodes.splice(kk, 1);
          for (let Ck in this.indexes) ek = this.indexes[Ck], ek >= kk && (this.indexes[Ck] = ek - 1);
          return this.markDirty(), this
        }
        replaceValues(kk, ek, Ck) {
          return Ck || (Ck = ek, ek = {}), this.walkDecls((Xk => {
            ek.props && !ek.props.includes(Xk.prop) || ek.fast && !Xk.value.includes(ek.fast) || (Xk.value = Xk.value.replace(kk, Ck))
          })), this.markDirty(), this
        }
        some(kk) {
          return this.nodes.some(kk)
        }
        walk(kk) {
          return this.each(((ek, Ck) => {
            let Xk;
            try {
              Xk = kk(ek, Ck)
            } catch (Sk) {
              throw ek.addToError(Sk)
            }
            return !1 !== Xk && ek.walk && (Xk = ek.walk(kk)), Xk
          }))
        }
        walkAtRules(kk, ek) {
          return ek ? kk instanceof RegExp ? this.walk(((Ck, Xk) => {
            if ("atrule" === Ck.type && kk.test(Ck.name)) return ek(Ck, Xk)
          })) : this.walk(((Ck, Xk) => {
            if ("atrule" === Ck.type && Ck.name === kk) return ek(Ck, Xk)
          })) : (ek = kk, this.walk(((kk, Ck) => {
            if ("atrule" === kk.type) return ek(kk, Ck)
          })))
        }
        walkComments(kk) {
          return this.walk(((ek, Ck) => {
            if ("comment" === ek.type) return kk(ek, Ck)
          }))
        }
        walkDecls(kk, ek) {
          return ek ? kk instanceof RegExp ? this.walk(((Ck, Xk) => {
            if ("decl" === Ck.type && kk.test(Ck.prop)) return ek(Ck, Xk)
          })) : this.walk(((Ck, Xk) => {
            if ("decl" === Ck.type && Ck.prop === kk) return ek(Ck, Xk)
          })) : (ek = kk, this.walk(((kk, Ck) => {
            if ("decl" === kk.type) return ek(kk, Ck)
          })))
        }
        walkRules(kk, ek) {
          return ek ? kk instanceof RegExp ? this.walk(((Ck, Xk) => {
            if ("rule" === Ck.type && kk.test(Ck.selector)) return ek(Ck, Xk)
          })) : this.walk(((Ck, Xk) => {
            if ("rule" === Ck.type && Ck.selector === kk) return ek(Ck, Xk)
          })) : (ek = kk, this.walk(((kk, Ck) => {
            if ("rule" === kk.type) return ek(kk, Ck)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return dk.registerParse = ek => {
        kk = ek
      }, dk.registerRule = kk => {
        ek = kk
      }, dk.registerAtRule = kk => {
        Ck = kk
      }, dk.registerRoot = kk => {
        Xk = kk
      }, Ie = dk, dk.default = dk, dk.rebuild = kk => {
        "atrule" === kk.type ? Object.setPrototypeOf(kk, Ck.prototype) : "rule" === kk.type ? Object.setPrototypeOf(kk, ek.prototype) : "decl" === kk.type ? Object.setPrototypeOf(kk, wk.prototype) : "comment" === kk.type ? Object.setPrototypeOf(kk, ik.prototype) : "root" === kk.type && Object.setPrototypeOf(kk, Xk.prototype), kk[Tk] = !0, kk.nodes && kk.nodes.forEach((kk => {
          dk.rebuild(kk)
        }))
      }, Ie
    }

    function LC() {
      if (He) return We;
      He = 1;
      let kk, ek, Ck = jC();
      class Xk extends Ck {
        constructor(kk) {
          super({
            type: "document",
            ...kk
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new ek, this, Ck).stringify()
        }
      }
      return Xk.registerLazyResult = ek => {
        kk = ek
      }, Xk.registerProcessor = kk => {
        ek = kk
      }, We = Xk, Xk.default = Xk, We
    }

    function zC() {
      if (me) return ve;
      me = 1;
      let kk = {};
      return ve = function(ek) {
        kk[ek] || (kk[ek] = !0, "undefined" !== typeof console && console.warn && console.warn(ek))
      }
    }

    function hC() {
      if (ge) return Oe;
      ge = 1;
      class kk {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = kk, ek.node && ek.node.source) {
            let kk = ek.node.rangeBy(ek);
            this.line = kk.start.line, this.column = kk.start.column, this.endLine = kk.end.line, this.endColumn = kk.end.column
          }
          for (let Ck in ek) this[Ck] = ek[Ck]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Oe = kk, kk.default = kk, Oe
    }

    function DC() {
      if (Be) return Ne;
      Be = 1;
      let kk = hC();
      class ek {
        constructor(kk, ek, Ck) {
          this.processor = kk, this.messages = [], this.root = ek, this.opts = Ck, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ek) {
          let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ck.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ck.plugin = this.lastPlugin.postcssPlugin);
          let Xk = new kk(ek, Ck);
          return this.messages.push(Xk), Xk
        }
        warnings() {
          return this.messages.filter((kk => "warning" === kk.type))
        }
        get content() {
          return this.css
        }
      }
      return Ne = ek, ek.default = ek, Ne
    }

    function EC() {
      if (CC) return eC;
      CC = 1;
      let kk = jC();
      class ek extends kk {
        constructor(kk) {
          super(kk), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return eC = ek, ek.default = ek, kk.registerAtRule(ek), eC
    }

    function sC() {
      if (SC) return XC;
      SC = 1;
      let kk, ek, Ck = jC();
      class Xk extends Ck {
        constructor(kk) {
          super(kk), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(kk, ek, Ck) {
          let Xk = super.normalize(kk);
          if (ek)
            if ("prepend" === Ck) this.nodes.length > 1 ? ek.raws.before = this.nodes[1].raws.before : delete ek.raws.before;
            else if (this.first !== ek)
            for (let Sk of Xk) Sk.raws.before = ek.raws.before;
          return Xk
        }
        removeChild(kk, ek) {
          let Ck = this.index(kk);
          return !ek && 0 === Ck && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ck].raws.before), super.removeChild(kk)
        }
        toResult() {
          let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new ek, this, Ck).stringify()
        }
      }
      return Xk.registerLazyResult = ek => {
        kk = ek
      }, Xk.registerProcessor = kk => {
        ek = kk
      }, XC = Xk, Xk.default = Xk, Ck.registerRoot(Xk), XC
    }

    function IC() {
      if (TC) return oC;
      TC = 1;
      let kk = {
        comma: ek => kk.split(ek, [","], !0),
        space: ek => kk.split(ek, [" ", "\n", "\t"]),
        split(kk, ek, Ck) {
          let Xk = [],
            Sk = "",
            Tk = !1,
            wk = 0,
            ik = !1,
            Gk = "",
            Vk = !1;
          for (let Yk of kk) Vk ? Vk = !1 : "\\" === Yk ? Vk = !0 : ik ? Yk === Gk && (ik = !1) : '"' === Yk || "'" === Yk ? (ik = !0, Gk = Yk) : "(" === Yk ? wk += 1 : ")" === Yk ? wk > 0 && (wk -= 1) : 0 === wk && ek.includes(Yk) && (Tk = !0), Tk ? ("" !== Sk && Xk.push(Sk.trim()), Sk = "", Tk = !1) : Sk += Yk;
          return (Ck || "" !== Sk) && Xk.push(Sk.trim()), Xk
        }
      };
      return oC = kk, kk.default = kk, oC
    }

    function tC() {
      if (iC) return wC;
      iC = 1;
      let kk = jC(),
        ek = IC();
      class Ck extends kk {
        constructor(kk) {
          super(kk), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ek.comma(this.selector)
        }
        set selectors(kk) {
          let ek = this.selector ? this.selector.match(/,\s*/) : null,
            Ck = ek ? ek[0] : "," + this.raw("between", "beforeOpen");
          this.selector = kk.join(Ck)
        }
      }
      return wC = Ck, Ck.default = Ck, kk.registerRule(Ck), wC
    }

    function WC() {
      if (VC) return GC;
      VC = 1;
      let kk = ZC(),
        ek = function() {
          if (kC) return Fe;
          kC = 1;
          const kk = "'".charCodeAt(0),
            ek = '"'.charCodeAt(0),
            Ck = "\\".charCodeAt(0),
            Xk = "/".charCodeAt(0),
            Sk = "\n".charCodeAt(0),
            Tk = " ".charCodeAt(0),
            wk = "\f".charCodeAt(0),
            ik = "\t".charCodeAt(0),
            Gk = "\r".charCodeAt(0),
            Vk = "[".charCodeAt(0),
            Yk = "]".charCodeAt(0),
            dk = "(".charCodeAt(0),
            uk = ")".charCodeAt(0),
            Kk = "{".charCodeAt(0),
            Qk = "}".charCodeAt(0),
            Jk = ";".charCodeAt(0),
            Pk = "*".charCodeAt(0),
            xk = ":".charCodeAt(0),
            ck = "@".charCodeAt(0),
            Ak = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            yk = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Uk = /.[\r\n"'(/\\]/,
            Rk = /[\da-f]/i;
          return Fe = function(lk) {
            let pk, nk, fk, Zk, ak, qk, bk, rk, Mk, jk, Lk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              zk = lk.css.valueOf(),
              hk = Lk.ignoreErrors,
              Dk = zk.length,
              Ek = 0,
              sk = [],
              Ik = [];

            function tk(kk) {
              throw lk.error("Unclosed " + kk, Ek)
            }
            return {
              back: function(kk) {
                Ik.push(kk)
              },
              endOfFile: function() {
                return 0 === Ik.length && Ek >= Dk
              },
              nextToken: function(lk) {
                if (Ik.length) return Ik.pop();
                if (Ek >= Dk) return;
                let Lk = !!lk && lk.ignoreUnclosed;
                switch (pk = zk.charCodeAt(Ek), pk) {
                  case Sk:
                  case Tk:
                  case ik:
                  case Gk:
                  case wk:
                    nk = Ek;
                    do {
                      nk += 1, pk = zk.charCodeAt(nk)
                    } while (pk === Tk || pk === Sk || pk === ik || pk === Gk || pk === wk);
                    jk = ["space", zk.slice(Ek, nk)], Ek = nk - 1;
                    break;
                  case Vk:
                  case Yk:
                  case Kk:
                  case Qk:
                  case xk:
                  case Jk:
                  case uk: {
                    let kk = String.fromCharCode(pk);
                    jk = [kk, kk, Ek];
                    break
                  }
                  case dk:
                    if (rk = sk.length ? sk.pop()[1] : "", Mk = zk.charCodeAt(Ek + 1), "url" === rk && Mk !== kk && Mk !== ek && Mk !== Tk && Mk !== Sk && Mk !== ik && Mk !== wk && Mk !== Gk) {
                      nk = Ek;
                      do {
                        if (qk = !1, nk = zk.indexOf(")", nk + 1), -1 === nk) {
                          if (hk || Lk) {
                            nk = Ek;
                            break
                          }
                          tk("bracket")
                        }
                        for (bk = nk; zk.charCodeAt(bk - 1) === Ck;) bk -= 1, qk = !qk
                      } while (qk);
                      jk = ["brackets", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk
                    } else nk = zk.indexOf(")", Ek + 1), Zk = zk.slice(Ek, nk + 1), -1 === nk || Uk.test(Zk) ? jk = ["(", "(", Ek] : (jk = ["brackets", Zk, Ek, nk], Ek = nk);
                    break;
                  case kk:
                  case ek:
                    fk = pk === kk ? "'" : '"', nk = Ek;
                    do {
                      if (qk = !1, nk = zk.indexOf(fk, nk + 1), -1 === nk) {
                        if (hk || Lk) {
                          nk = Ek + 1;
                          break
                        }
                        tk("string")
                      }
                      for (bk = nk; zk.charCodeAt(bk - 1) === Ck;) bk -= 1, qk = !qk
                    } while (qk);
                    jk = ["string", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk;
                    break;
                  case ck:
                    Ak.lastIndex = Ek + 1, Ak.test(zk), nk = 0 === Ak.lastIndex ? zk.length - 1 : Ak.lastIndex - 2, jk = ["at-word", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk;
                    break;
                  case Ck:
                    for (nk = Ek, ak = !0; zk.charCodeAt(nk + 1) === Ck;) nk += 1, ak = !ak;
                    if (pk = zk.charCodeAt(nk + 1), ak && pk !== Xk && pk !== Tk && pk !== Sk && pk !== ik && pk !== Gk && pk !== wk && (nk += 1, Rk.test(zk.charAt(nk)))) {
                      for (; Rk.test(zk.charAt(nk + 1));) nk += 1;
                      zk.charCodeAt(nk + 1) === Tk && (nk += 1)
                    }
                    jk = ["word", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk;
                    break;
                  default:
                    pk === Xk && zk.charCodeAt(Ek + 1) === Pk ? (nk = zk.indexOf("*/", Ek + 2) + 1, 0 === nk && (hk || Lk ? nk = zk.length : tk("comment")), jk = ["comment", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk) : (yk.lastIndex = Ek + 1, yk.test(zk), nk = 0 === yk.lastIndex ? zk.length - 1 : yk.lastIndex - 2, jk = ["word", zk.slice(Ek, nk + 1), Ek, nk], sk.push(jk), Ek = nk)
                }
                return Ek++, jk
              },
              position: function() {
                return Ek
              }
            }
          }, Fe
        }(),
        Ck = MC(),
        Xk = EC(),
        Sk = sC(),
        Tk = tC();
      const wk = {
        empty: !0,
        space: !0
      };
      return GC = class {
        constructor(kk) {
          this.input = kk, this.root = new Sk, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: kk,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(kk) {
          let ek, Ck, Sk, Tk = new Xk;
          Tk.name = kk[1].slice(1), "" === Tk.name && this.unnamedAtrule(Tk, kk), this.init(Tk, kk[2]);
          let wk = !1,
            ik = !1,
            Gk = [],
            Vk = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ek = (kk = this.tokenizer.nextToken())[0], "(" === ek || "[" === ek ? Vk.push("(" === ek ? ")" : "]") : "{" === ek && Vk.length > 0 ? Vk.push("}") : ek === Vk[Vk.length - 1] && Vk.pop(), 0 === Vk.length) {
              if (";" === ek) {
                Tk.source.end = this.Fy(kk[2]), Tk.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ek) {
                ik = !0;
                break
              }
              if ("}" === ek) {
                if (Gk.length > 0) {
                  for (Sk = Gk.length - 1, Ck = Gk[Sk]; Ck && "space" === Ck[0];) Ck = Gk[--Sk];
                  Ck && (Tk.source.end = this.Fy(Ck[3] || Ck[2]), Tk.source.end.offset++)
                }
                this.end(kk);
                break
              }
              Gk.push(kk)
            } else Gk.push(kk);
            if (this.tokenizer.endOfFile()) {
              wk = !0;
              break
            }
          }
          Tk.raws.between = this.spacesAndCommentsFromEnd(Gk), Gk.length ? (Tk.raws.afterName = this.spacesAndCommentsFromStart(Gk), this.raw(Tk, "params", Gk), wk && (kk = Gk[Gk.length - 1], Tk.source.end = this.Fy(kk[3] || kk[2]), Tk.source.end.offset++, this.spaces = Tk.raws.between, Tk.raws.between = "")) : (Tk.raws.afterName = "", Tk.params = ""), ik && (Tk.nodes = [], this.current = Tk)
        }
        checkMissedSemicolon(kk) {
          let ek = this.colon(kk);
          if (!1 === ek) return;
          let Ck, Xk = 0;
          for (let Sk = ek - 1; Sk >= 0 && (Ck = kk[Sk], "space" === Ck[0] || (Xk += 1, 2 !== Xk)); Sk--);
          throw this.input.error("Missed semicolon", "word" === Ck[0] ? Ck[3] + 1 : Ck[2])
        }
        colon(kk) {
          let ek, Ck, Xk, Sk = 0;
          for (let [Tk, wk] of kk.entries()) {
            if (ek = wk, Ck = ek[0], "(" === Ck && (Sk += 1), ")" === Ck && (Sk -= 1), 0 === Sk && ":" === Ck) {
              if (Xk) {
                if ("word" === Xk[0] && "progid" === Xk[1]) continue;
                return Tk
              }
              this.doubleColon(ek)
            }
            Xk = ek
          }
          return !1
        }
        comment(kk) {
          let ek = new Ck;
          this.init(ek, kk[2]), ek.source.end = this.Fy(kk[3] || kk[2]), ek.source.end.offset++;
          let Xk = kk[1].slice(2, -2);
          if (/^\s*$/.test(Xk)) ek.text = "", ek.raws.left = Xk, ek.raws.right = "";
          else {
            let kk = Xk.match(/^(\s*)([^]*\S)(\s*)$/);
            ek.text = kk[2], ek.raws.left = kk[1], ek.raws.right = kk[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ek(this.input)
        }
        decl(ek, Ck) {
          let Xk = new kk;
          this.init(Xk, ek[0][2]);
          let Sk, Tk = ek[ek.length - 1];
          for (";" === Tk[0] && (this.semicolon = !0, ek.pop()), Xk.source.end = this.Fy(Tk[3] || Tk[2] || function(kk) {
              for (let ek = kk.length - 1; ek >= 0; ek--) {
                let Ck = kk[ek],
                  Xk = Ck[3] || Ck[2];
                if (Xk) return Xk
              }
            }(ek)), Xk.source.end.offset++;
            "word" !== ek[0][0];) 1 === ek.length && this.unknownWord(ek), Xk.raws.before += ek.shift()[1];
          for (Xk.source.start = this.Fy(ek[0][2]), Xk.prop = ""; ek.length;) {
            let kk = ek[0][0];
            if (":" === kk || "space" === kk || "comment" === kk) break;
            Xk.prop += ek.shift()[1]
          }
          for (Xk.raws.between = ""; ek.length;) {
            if (Sk = ek.shift(), ":" === Sk[0]) {
              Xk.raws.between += Sk[1];
              break
            }
            "word" === Sk[0] && /\w/.test(Sk[1]) && this.unknownWord([Sk]), Xk.raws.between += Sk[1]
          }
          "_" !== Xk.prop[0] && "*" !== Xk.prop[0] || (Xk.raws.before += Xk.prop[0], Xk.prop = Xk.prop.slice(1));
          let wk, ik = [];
          for (; ek.length && (wk = ek[0][0], "space" === wk || "comment" === wk);) ik.push(ek.shift());
          this.precheckMissedSemicolon(ek);
          for (let kk = ek.length - 1; kk >= 0; kk--) {
            if (Sk = ek[kk], "!important" === Sk[1].toLowerCase()) {
              Xk.important = !0;
              let Ck = this.stringFrom(ek, kk);
              Ck = this.spacesFromEnd(ek) + Ck, " !important" !== Ck && (Xk.raws.important = Ck);
              break
            }
            if ("important" === Sk[1].toLowerCase()) {
              let Ck = ek.slice(0),
                Sk = "";
              for (let ek = kk; ek > 0; ek--) {
                let kk = Ck[ek][0];
                if (0 === Sk.trim().indexOf("!") && "space" !== kk) break;
                Sk = Ck.pop()[1] + Sk
              }
              0 === Sk.trim().indexOf("!") && (Xk.important = !0, Xk.raws.important = Sk, ek = Ck)
            }
            if ("space" !== Sk[0] && "comment" !== Sk[0]) break
          }
          ek.some((kk => "space" !== kk[0] && "comment" !== kk[0])) && (Xk.raws.between += ik.map((kk => kk[1])).join(""), ik = []), this.raw(Xk, "value", ik.concat(ek), Ck), Xk.value.includes(":") && !Ck && this.checkMissedSemicolon(ek)
        }
        doubleColon(kk) {
          throw this.input.error("Double colon", {
            offset: kk[2]
          }, {
            offset: kk[2] + kk[1].length
          })
        }
        emptyRule(kk) {
          let ek = new Tk;
          this.init(ek, kk[2]), ek.selector = "", ek.raws.between = "", this.current = ek
        }
        end(kk) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Fy(kk[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(kk)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Fy(this.tokenizer.position())
        }
        freeSemicolon(kk) {
          if (this.spaces += kk[1], this.current.nodes) {
            let kk = this.current.nodes[this.current.nodes.length - 1];
            kk && "rule" === kk.type && !kk.raws.ownSemicolon && (kk.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Fy(kk) {
          let ek = this.input.fromOffset(kk);
          return {
            column: ek.col,
            line: ek.line,
            offset: kk
          }
        }
        init(kk, ek) {
          this.current.push(kk), kk.source = {
            input: this.input,
            start: this.Fy(ek)
          }, kk.raws.before = this.spaces, this.spaces = "", "comment" !== kk.type && (this.semicolon = !1)
        }
        other(kk) {
          let ek = !1,
            Ck = null,
            Xk = !1,
            Sk = null,
            Tk = [],
            wk = kk[1].startsWith("--"),
            ik = [],
            Gk = kk;
          for (; Gk;) {
            if (Ck = Gk[0], ik.push(Gk), "(" === Ck || "[" === Ck) Sk || (Sk = Gk), Tk.push("(" === Ck ? ")" : "]");
            else if (wk && Xk && "{" === Ck) Sk || (Sk = Gk), Tk.push("}");
            else if (0 === Tk.length) {
              if (";" === Ck) {
                if (Xk) return void this.decl(ik, wk);
                break
              }
              if ("{" === Ck) return void this.rule(ik);
              if ("}" === Ck) {
                this.tokenizer.back(ik.pop()), ek = !0;
                break
              }
              ":" === Ck && (Xk = !0)
            } else Ck === Tk[Tk.length - 1] && (Tk.pop(), 0 === Tk.length && (Sk = null));
            Gk = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ek = !0), Tk.length > 0 && this.unclosedBracket(Sk), ek && Xk) {
            if (!wk)
              for (; ik.length && (Gk = ik[ik.length - 1][0], "space" === Gk || "comment" === Gk);) this.tokenizer.back(ik.pop());
            this.decl(ik, wk)
          } else this.unknownWord(ik)
        }
        parse() {
          let kk;
          for (; !this.tokenizer.endOfFile();) switch (kk = this.tokenizer.nextToken(), kk[0]) {
            case "space":
              this.spaces += kk[1];
              break;
            case ";":
              this.freeSemicolon(kk);
              break;
            case "}":
              this.end(kk);
              break;
            case "comment":
              this.comment(kk);
              break;
            case "at-word":
              this.atrule(kk);
              break;
            case "{":
              this.emptyRule(kk);
              break;
            default:
              this.other(kk)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(kk, ek, Ck, Xk) {
          let Sk, Tk, ik, Gk, Vk = Ck.length,
            Yk = "",
            dk = !0;
          for (let uk = 0; uk < Vk; uk += 1) Sk = Ck[uk], Tk = Sk[0], "space" !== Tk || uk !== Vk - 1 || Xk ? "comment" === Tk ? (Gk = Ck[uk - 1] ? Ck[uk - 1][0] : "empty", ik = Ck[uk + 1] ? Ck[uk + 1][0] : "empty", wk[Gk] || wk[ik] || "," === Yk.slice(-1) ? dk = !1 : Yk += Sk[1]) : Yk += Sk[1] : dk = !1;
          if (!dk) {
            let Xk = Ck.reduce(((kk, ek) => kk + ek[1]), "");
            kk.raws[ek] = {
              raw: Xk,
              value: Yk
            }
          }
          kk[ek] = Yk
        }
        rule(kk) {
          kk.pop();
          let ek = new Tk;
          this.init(ek, kk[0][2]), ek.raws.between = this.spacesAndCommentsFromEnd(kk), this.raw(ek, "selector", kk), this.current = ek
        }
        spacesAndCommentsFromEnd(kk) {
          let ek, Ck = "";
          for (; kk.length && (ek = kk[kk.length - 1][0], "space" === ek || "comment" === ek);) Ck = kk.pop()[1] + Ck;
          return Ck
        }
        spacesAndCommentsFromStart(kk) {
          let ek, Ck = "";
          for (; kk.length && (ek = kk[0][0], "space" === ek || "comment" === ek);) Ck += kk.shift()[1];
          return Ck
        }
        spacesFromEnd(kk) {
          let ek, Ck = "";
          for (; kk.length && (ek = kk[kk.length - 1][0], "space" === ek);) Ck = kk.pop()[1] + Ck;
          return Ck
        }
        stringFrom(kk, ek) {
          let Ck = "";
          for (let Xk = ek; Xk < kk.length; Xk++) Ck += kk[Xk][1];
          return kk.splice(ek, kk.length - ek), Ck
        }
        unclosedBlock() {
          let kk = this.current.source.start;
          throw this.input.error("Unclosed block", kk.line, kk.column)
        }
        unclosedBracket(kk) {
          throw this.input.error("Unclosed bracket", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unexpectedClose(kk) {
          throw this.input.error("Unexpected }", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unknownWord(kk) {
          throw this.input.error("Unknown word", {
            offset: kk[0][2]
          }, {
            offset: kk[0][2] + kk[0][1].length
          })
        }
        unnamedAtrule(kk, ek) {
          throw this.input.error("At-rule without name", {
            offset: ek[2]
          }, {
            offset: ek[2] + ek[1].length
          })
        }
      }
    }

    function HC() {
      if (dC) return YC;
      dC = 1;
      let kk = jC(),
        ek = WC(),
        Ck = bC();

      function Xk(kk, Xk) {
        let Sk = new Ck(kk, Xk),
          Tk = new ek(Sk);
        try {
          Tk.parse()
        } catch (wk) {
          throw wk
        }
        return Tk.root
      }
      return YC = Xk, Xk.default = Xk, kk.registerParse(Xk), YC
    }

    function vC() {
      if (KC) return uC;
      KC = 1;
      let {
        isClean: kk,
        my: ek
      } = lC(), Ck = rC(), Xk = nC(), Sk = jC(), Tk = LC(), wk = (zC(), DC()), ik = HC(), Gk = sC();
      const Vk = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Yk = {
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
        dk = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function uk(kk) {
        return "object" === typeof kk && "function" === typeof kk.then
      }

      function Kk(kk) {
        let ek = !1,
          Ck = Vk[kk.type];
        return "decl" === kk.type ? ek = kk.prop.toLowerCase() : "atrule" === kk.type && (ek = kk.name.toLowerCase()), ek && kk.append ? [Ck, Ck + "-" + ek, 0, Ck + "Exit", Ck + "Exit-" + ek] : ek ? [Ck, Ck + "-" + ek, Ck + "Exit", Ck + "Exit-" + ek] : kk.append ? [Ck, 0, Ck + "Exit"] : [Ck, Ck + "Exit"]
      }

      function Qk(kk) {
        let ek;
        return ek = "document" === kk.type ? ["Document", 0, "DocumentExit"] : "root" === kk.type ? ["Root", 0, "RootExit"] : Kk(kk), {
          eventIndex: 0,
          events: ek,
          iterator: 0,
          node: kk,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Jk(ek) {
        return ek[kk] = !1, ek.nodes && ek.nodes.forEach((kk => Jk(kk))), ek
      }
      let Pk = {};
      class xk {
        constructor(kk, Ck, Xk) {
          let Tk;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ck || null === Ck || "root" !== Ck.type && "document" !== Ck.type)
            if (Ck instanceof xk || Ck instanceof wk) Tk = Jk(Ck.root), Ck.map && ("undefined" === typeof Xk.map && (Xk.map = {}), Xk.map.inline || (Xk.map.inline = !1), Xk.map.prev = Ck.map);
            else {
              let kk = ik;
              Xk.syntax && (kk = Xk.syntax.parse), Xk.parser && (kk = Xk.parser), kk.parse && (kk = kk.parse);
              try {
                Tk = kk(Ck, Xk)
              } catch (Gk) {
                this.processed = !0, this.error = Gk
              }
              Tk && !Tk[ek] && Sk.rebuild(Tk)
            }
          else Tk = Jk(Ck);
          this.result = new wk(kk, Tk, Xk), this.helpers = {
            ...Pk,
            postcss: Pk,
            result: this.result
          }, this.plugins = this.processor.plugins.map((kk => "object" === typeof kk && kk.prepare ? {
            ...kk,
            ...kk.prepare(this.result)
          } : kk))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (kk) {
          return this.async().catch(kk)
        } finally(kk) {
          return this.async().then(kk, kk)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(kk, ek) {
          let Ck = this.result.lastPlugin;
          try {
            ek && ek.addToError(kk), this.error = kk, "CssSyntaxError" !== kk.name || kk.plugin ? Ck.postcssVersion : (kk.plugin = Ck.postcssPlugin, kk.setMessage())
          } catch (Xk) {
            console && console.error && console.error(Xk)
          }
          return kk
        }
        prepareVisitors() {
          this.listeners = {};
          let kk = (kk, ek, Ck) => {
            this.listeners[ek] || (this.listeners[ek] = []), this.listeners[ek].push([kk, Ck])
          };
          for (let ek of this.plugins)
            if ("object" === typeof ek)
              for (let Ck in ek) {
                if (!Yk[Ck] && /^[A-Z]/.test(Ck)) throw new Error(`Unknown event ${Ck} in ${ek.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!dk[Ck])
                  if ("object" === typeof ek[Ck])
                    for (let Xk in ek[Ck]) kk(ek, "*" === Xk ? Ck : Ck + "-" + Xk.toLowerCase(), ek[Ck][Xk]);
                  else "function" === typeof ek[Ck] && kk(ek, Ck, ek[Ck])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let kk = 0; kk < this.plugins.length; kk++) {
            let Ck = this.plugins[kk],
              Xk = this.runOnRoot(Ck);
            if (uk(Xk)) try {
              await Xk
            } catch (ek) {
              throw this.handleError(ek)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ek = this.result.root;
            for (; !ek[kk];) {
              ek[kk] = !0;
              let Xk = [Qk(ek)];
              for (; Xk.length > 0;) {
                let kk = this.visitTick(Xk);
                if (uk(kk)) try {
                  await kk
                } catch (Ck) {
                  let kk = Xk[Xk.length - 1].node;
                  throw this.handleError(Ck, kk)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [kk, Xk] of this.listeners.OnceExit) {
                this.result.lastPlugin = kk;
                try {
                  if ("document" === ek.type) {
                    let kk = ek.nodes.map((kk => Xk(kk, this.helpers)));
                    await Promise.all(kk)
                  } else await Xk(ek, this.helpers)
                } catch (Ck) {
                  throw this.handleError(Ck)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(kk) {
          this.result.lastPlugin = kk;
          try {
            if ("object" === typeof kk && kk.Once) {
              if ("document" === this.result.root.type) {
                let ek = this.result.root.nodes.map((ek => kk.Once(ek, this.helpers)));
                return uk(ek[0]) ? Promise.all(ek) : ek
              }
              return kk.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof kk) return kk(this.result.root, this.result)
          } catch (ek) {
            throw this.handleError(ek)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let kk = this.result.opts,
            ek = Xk;
          kk.syntax && (ek = kk.syntax.stringify), kk.stringifier && (ek = kk.stringifier), ek.stringify && (ek = ek.stringify);
          let Sk = new Ck(ek, this.result.root, this.result.opts).generate();
          return this.result.css = Sk[0], this.result.map = Sk[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let kk of this.plugins) {
            if (uk(this.runOnRoot(kk))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ek = this.result.root;
            for (; !ek[kk];) ek[kk] = !0, this.walkSync(ek);
            if (this.listeners.OnceExit)
              if ("document" === ek.type)
                for (let kk of ek.nodes) this.visitSync(this.listeners.OnceExit, kk);
              else this.visitSync(this.listeners.OnceExit, ek)
          }
          return this.result
        }
        then(kk, ek) {
          return this.async().then(kk, ek)
        }
        toString() {
          return this.css
        }
        visitSync(kk, ek) {
          for (let [Xk, Sk] of kk) {
            let kk;
            this.result.lastPlugin = Xk;
            try {
              kk = Sk(ek, this.helpers)
            } catch (Ck) {
              throw this.handleError(Ck, ek.proxyOf)
            }
            if ("root" !== ek.type && "document" !== ek.type && !ek.parent) return !0;
            if (uk(kk)) throw this.getAsyncError()
          }
        }
        visitTick(ek) {
          let Ck = ek[ek.length - 1],
            {
              node: Xk,
              visitors: Sk
            } = Ck;
          if ("root" !== Xk.type && "document" !== Xk.type && !Xk.parent) return void ek.pop();
          if (Sk.length > 0 && Ck.visitorIndex < Sk.length) {
            let [kk, ek] = Sk[Ck.visitorIndex];
            Ck.visitorIndex += 1, Ck.visitorIndex === Sk.length && (Ck.visitors = [], Ck.visitorIndex = 0), this.result.lastPlugin = kk;
            try {
              return ek(Xk.toProxy(), this.helpers)
            } catch (wk) {
              throw this.handleError(wk, Xk)
            }
          }
          if (0 !== Ck.iterator) {
            let Sk, Tk = Ck.iterator;
            for (; Sk = Xk.nodes[Xk.indexes[Tk]];)
              if (Xk.indexes[Tk] += 1, !Sk[kk]) return Sk[kk] = !0, void ek.push(Qk(Sk));
            Ck.iterator = 0, delete Xk.indexes[Tk]
          }
          let Tk = Ck.events;
          for (; Ck.eventIndex < Tk.length;) {
            let ek = Tk[Ck.eventIndex];
            if (Ck.eventIndex += 1, 0 === ek) return void(Xk.nodes && Xk.nodes.length && (Xk[kk] = !0, Ck.iterator = Xk.getIterator()));
            if (this.listeners[ek]) return void(Ck.visitors = this.listeners[ek])
          }
          ek.pop()
        }
        walkSync(ek) {
          ek[kk] = !0;
          let Ck = Kk(ek);
          for (let Xk of Ck)
            if (0 === Xk) ek.nodes && ek.each((ek => {
              ek[kk] || this.walkSync(ek)
            }));
            else {
              let kk = this.listeners[Xk];
              if (kk && this.visitSync(kk, ek.toProxy())) return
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
      return xk.registerPostcss = kk => {
        Pk = kk
      }, uC = xk, xk.default = xk, Gk.registerLazyResult(xk), Tk.registerLazyResult(xk), uC
    }

    function mC() {
      if (xC) return PC;
      xC = 1;
      let kk = function() {
          if (JC) return QC;
          JC = 1;
          let kk = rC(),
            ek = nC(),
            Ck = (zC(), HC());
          const Xk = DC();
          class Sk {
            constructor(Ck, Sk, Tk) {
              let wk;
              Sk = Sk.toString(), this.stringified = !1, this._processor = Ck, this._css = Sk, this._opts = Tk, this._map = void 0;
              let ik = ek;
              this.result = new Xk(this._processor, wk, this._opts), this.result.css = Sk;
              let Gk = this;
              Object.defineProperty(this.result, "root", {
                get: () => Gk.root
              });
              let Vk = new kk(ik, wk, this._opts, Sk);
              if (Vk.isMap()) {
                let [kk, ek] = Vk.generate();
                kk && (this.result.css = kk), ek && (this.result.map = ek)
              } else Vk.clearAnnotation(), this.result.css = Vk.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (kk) {
              return this.async().catch(kk)
            } finally(kk) {
              return this.async().then(kk, kk)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(kk, ek) {
              return this.async().then(kk, ek)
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
              let kk, ek = Ck;
              try {
                kk = ek(this._css, this._opts)
              } catch (Xk) {
                this.error = Xk
              }
              if (this.error) throw this.error;
              return this._root = kk, kk
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return QC = Sk, Sk.default = Sk, QC
        }(),
        ek = vC(),
        Ck = LC(),
        Xk = sC();
      class Sk {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(kk)
        }
        normalize(kk) {
          let ek = [];
          for (let Ck of kk)
            if (!0 === Ck.postcss ? Ck = Ck() : Ck.postcss && (Ck = Ck.postcss), "object" === typeof Ck && Array.isArray(Ck.plugins)) ek = ek.concat(Ck.plugins);
            else if ("object" === typeof Ck && Ck.postcssPlugin) ek.push(Ck);
          else if ("function" === typeof Ck) ek.push(Ck);
          else {
            if ("object" !== typeof Ck || !Ck.parse && !Ck.stringify) throw new Error(Ck + " is not a PostCSS plugin")
          }
          return ek
        }
        process(Ck) {
          let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Xk.parser || Xk.stringifier || Xk.syntax ? new ek(this, Ck, Xk) : new kk(this, Ck, Xk)
        }
        use(kk) {
          return this.plugins = this.plugins.concat(this.normalize([kk])), this
        }
      }
      return PC = Sk, Sk.default = Sk, Xk.registerProcessor(Sk), Ck.registerProcessor(Sk), PC
    }
    const OC = ue(function() {
      if (UC) return yC;
      UC = 1;
      let kk = ye(),
        ek = ZC(),
        Ck = vC(),
        Xk = jC(),
        Sk = mC(),
        Tk = nC(),
        wk = function() {
          if (AC) return cC;
          AC = 1;
          let kk = ZC(),
            ek = qC(),
            Ck = MC(),
            Xk = EC(),
            Sk = bC(),
            Tk = sC(),
            wk = tC();

          function ik(Gk, Vk) {
            if (Array.isArray(Gk)) return Gk.map((kk => ik(kk)));
            let {
              inputs: Yk,
              ...dk
            } = Gk;
            if (Yk) {
              Vk = [];
              for (let kk of Yk) {
                let Ck = {
                  ...kk,
                  __proto__: Sk.prototype
                };
                Ck.map && (Ck.map = {
                  ...Ck.map,
                  __proto__: ek.prototype
                }), Vk.push(Ck)
              }
            }
            if (dk.nodes && (dk.nodes = Gk.nodes.map((kk => ik(kk, Vk)))), dk.source) {
              let {
                inputId: kk,
                ...ek
              } = dk.source;
              dk.source = ek, null != kk && (dk.source.input = Vk[kk])
            }
            if ("root" === dk.type) return new Tk(dk);
            if ("decl" === dk.type) return new kk(dk);
            if ("rule" === dk.type) return new wk(dk);
            if ("comment" === dk.type) return new Ck(dk);
            if ("atrule" === dk.type) return new Xk(dk);
            throw new Error("Unknown node type: " + Gk.type)
          }
          return cC = ik, ik.default = ik, cC
        }(),
        ik = LC(),
        Gk = hC(),
        Vk = MC(),
        Yk = EC(),
        dk = DC(),
        uk = bC(),
        Kk = HC(),
        Qk = IC(),
        Jk = tC(),
        Pk = sC(),
        xk = fC();

      function ck() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return 1 === ek.length && Array.isArray(ek[0]) && (ek = ek[0]), new Sk(ek)
      }
      return ck.plugin = function(kk, ek) {
        let Ck, Xk = !1;

        function Tk() {
          console && console.warn && !Xk && (Xk = !0, console.warn(kk + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(kk + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Ck = ek(...arguments);
          return Ck.postcssPlugin = kk, Ck.postcssVersion = (new Sk).version, Ck
        }
        return Object.defineProperty(Tk, "postcss", {
          get: () => (Ck || (Ck = Tk()), Ck)
        }), Tk.process = function(kk, ek, Ck) {
          return ck([Tk(Ck)]).process(kk, ek)
        }, Tk
      }, ck.stringify = Tk, ck.parse = Kk, ck.fromJSON = wk, ck.list = Qk, ck.comment = kk => new Vk(kk), ck.atRule = kk => new Yk(kk), ck.decl = kk => new ek(kk), ck.rule = kk => new Jk(kk), ck.root = kk => new Pk(kk), ck.document = kk => new ik(kk), ck.CssSyntaxError = kk, ck.Declaration = ek, ck.Container = Xk, ck.Processor = Sk, ck.Document = ik, ck.Comment = Vk, ck.Warning = Gk, ck.AtRule = Yk, ck.Result = dk, ck.Input = uk, ck.Rule = Jk, ck.Root = Pk, ck.Node = xk, Ck.registerPostcss(ck), yC = ck, ck.default = ck, yC
    }());
    OC.stringify, OC.fromJSON, OC.plugin, OC.parse, OC.list, OC.document, OC.comment, OC.atRule, OC.rule, OC.decl, OC.root, OC.CssSyntaxError, OC.Declaration, OC.Container, OC.Processor, OC.Document, OC.Comment, OC.Warning, OC.AtRule, OC.Result, OC.Input, OC.Rule, OC.Root, OC.Node;
    const gC = {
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

    function NC(kk, ek) {
      const Ck = null == ek ? void 0 : ek.stylesWithHoverClass.get(kk);
      if (Ck) return Ck;
      let Xk = kk;
      try {
        Xk = OC([Ye, de]).process(kk).css
      } catch (Sk) {
        console.warn("Failed to adapt css for replay", Sk)
      }
      return null == ek || ek.stylesWithHoverClass.set(kk, Xk), Xk
    }

    function BC() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const FC = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      kX = new WeakSet;

    function eX(kk) {
      if (kk.UNSAFE_allowUnprotectedRebuild) return;
      const ek = kk.doc.defaultView;
      if (ek && (!kX.has(kk.doc) || ! function(kk) {
          if (!kk || "IFRAME" !== kk.tagName) return !1;
          if (!("sandbox" in kk)) return !1;
          const ek = Array.from(kk.sandbox);
          return 1 === ek.length && "allow-same-origin" === ek[0]
        }(ek.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function CX(kk, ek, Ck, Xk) {
      const {
        doc: Sk,
        hackCss: Tk,
        cache: wk
      } = Xk;
      kk.childNodes.length ? function(kk, ek, Ck, Xk) {
        const Sk = [];
        for (const Yk of kk.childNodes) Yk.type === Gk.Text && Sk.push(Yk);
        const Tk = ek.split("/* rr_split */");
        for (; Tk.length > 1 && Tk.length > Sk.length;) Tk.splice(-2, 2, Tk.slice(-2).join(""));
        let wk = "";
        Ck && (wk = NC(Tk.join(""), Xk));
        let ik = 0,
          Vk = -1;
        for (let Gk = 0; Gk < Sk.length && Gk !== Tk.length; Gk++) {
          const kk = Sk[Gk];
          let ek = Tk[Gk];
          const Xk = Gk < Tk.length - 1 ? Tk[Gk + 1] : null;
          if (Ck && Xk) {
            let kk = ik,
              Ck = Xk.length;
            Ck = Math.min(Ck, 30);
            let Sk = !1;
            for (; Ck > 2; Ck--) {
              const ek = Xk.substring(0, Ck),
                Tk = wk.substring(ik).indexOf(ek);
              if (Sk = -1 !== Tk, Sk) {
                kk += Tk;
                break
              }
            }
            Sk || (kk += ek.length), ek = wk.substring(ik, kk), ik = kk
          } else Ck && (ek = wk.substring(ik)); - 1 !== Vk && (ek = ek.substring(Vk)), Xk && (-1 !== Vk || ek.endsWith("0p") && Xk.startsWith("x")) && (Vk = Xk.indexOf("}"), -1 !== Vk && (Vk += 1, ek += Xk.substring(0, Vk))), kk.textContent = ek
        }
      }(kk, Ck, Tk, wk) : (Tk && (Ck = NC(Ck, wk)), ek.appendChild(Sk.createTextNode(Ck)))
    }

    function XX(kk, ek) {
      var Ck;
      const {
        doc: Xk,
        hackCss: Sk,
        cache: Tk
      } = ek;
      switch (kk.type) {
        case Gk.Document:
          return Xk.implementation.createDocument(null, "", null);
        case Gk.DocumentType:
          return Xk.implementation.createDocumentType(kk.name || "html", kk.publicId, kk.systemId);
        case Gk.Element: {
          const Sk = function(kk) {
            let ek = gC[kk.tagName] ? gC[kk.tagName] : kk.tagName;
            return "link" === ek && kk.attributes._cssText && (ek = "style"), ek
          }(kk);
          let Tk;
          kk.isSVG ? Tk = Xk.createElementNS("http://www.w3.org/2000/svg", Sk) : (kk.isCustom && (null == (Ck = Xk.defaultView) ? void 0 : Ck.customElements) && !Xk.defaultView.customElements.get(kk.tagName) && Xk.defaultView.customElements.define(kk.tagName, class extends Xk.defaultView.HTMLElement {}), Tk = Xk.createElement(Sk));
          const ik = {};
          for (const Ck in kk.attributes) {
            if (!Object.prototype.hasOwnProperty.call(kk.attributes, Ck)) continue;
            let Gk = kk.attributes[Ck];
            if (("option" !== Sk || "selected" !== Ck || !1 !== Gk) && null !== Gk)
              if (!0 === Gk && (Gk = ""), Ck.startsWith("rr_")) ik[Ck] = Gk;
              else {
                if ("string" !== typeof Gk);
                else {
                  if ("style" === Sk && "_cssText" === Ck) {
                    CX(kk, Tk, Gk, ek);
                    continue
                  }
                  if ("textarea" === Sk && "value" === Ck) {
                    Tk.appendChild(Xk.createTextNode(Gk)), kk.childNodes = [];
                    continue
                  }
                }
                try {
                  if (kk.isSVG && "xlink:href" === Ck) Tk.setAttributeNS("http://www.w3.org/1999/xlink", Ck, Gk.toString());
                  else if ("onload" === Ck || "onclick" === Ck || "onmouse" === Ck.substring(0, 7)) Tk.setAttribute("_" + Ck, Gk.toString());
                  else {
                    if ("meta" === Sk && "Content-Security-Policy" === kk.attributes["http-equiv"] && "content" === Ck) {
                      Tk.setAttribute("csp-content", Gk.toString());
                      continue
                    }
                    "link" === Sk && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === Sk && "prefetch" === kk.attributes.rel && "string" === typeof kk.attributes.href && "js" === rk(kk.attributes.href) || ("img" === Sk && kk.attributes.srcset && kk.attributes.rr_dataURL ? Tk.setAttribute("rrweb-original-srcset", kk.attributes.srcset) : Tk.setAttribute(Ck, Gk.toString()))
                  }
                } catch (wk) {}
              }
          }
          for (const ek in ik) {
            const Ck = ik[ek];
            if ("canvas" === Sk && "rr_dataURL" === ek) {
              const kk = Xk.createElement("img");
              kk.onload = () => {
                const ek = Tk.getContext("2d");
                ek && ek.drawImage(kk, 0, 0, kk.width, kk.height)
              }, kk.src = Ck.toString(), Tk.RRNodeType && (Tk.rr_dataURL = Ck.toString())
            } else if ("img" === Sk && "rr_dataURL" === ek) {
              const ek = Tk;
              ek.currentSrc.startsWith("data:") || (ek.setAttribute("rrweb-original-src", kk.attributes.src), ek.src = Ck.toString())
            }
            if ("rr_width" === ek) Tk.style.setProperty("width", Ck.toString());
            else if ("rr_height" === ek) Tk.style.setProperty("height", Ck.toString());
            else if ("rr_mediaCurrentTime" === ek && "number" === typeof Ck) Tk.currentTime = Ck;
            else if ("rr_mediaState" === ek) switch (Ck) {
              case "played":
                Tk.play().catch((kk => console.warn("media playback error", kk)));
                break;
              case "paused":
                Tk.pause()
            } else "rr_mediaPlaybackRate" === ek && "number" === typeof Ck ? Tk.playbackRate = Ck : "rr_mediaMuted" === ek && "boolean" === typeof Ck ? Tk.muted = Ck : "rr_mediaLoop" === ek && "boolean" === typeof Ck ? Tk.loop = Ck : "rr_mediaVolume" === ek && "number" === typeof Ck ? Tk.volume = Ck : "rr_open_mode" === ek && Tk.setAttribute("rr_open_mode", Ck)
          }
          if (kk.isShadowHost)
            if (Tk.shadowRoot)
              for (; Tk.shadowRoot.firstChild;) Tk.shadowRoot.removeChild(Tk.shadowRoot.firstChild);
            else Tk.attachShadow({
              mode: "open"
            });
          return "input" !== Sk && "textarea" !== Sk || Tk.setAttribute("autocomplete", "off"), Tk
        }
        case Gk.Text:
          return kk.isStyle && Sk ? Xk.createTextNode(NC(kk.textContent, Tk)) : Xk.createTextNode(kk.textContent);
        case Gk.CDATA:
          return Xk.createCDATASection(kk.textContent);
        case Gk.Comment:
          return Xk.createComment(kk.textContent);
        default:
          return null
      }
    }

    function SX(kk, ek) {
      const {
        doc: Ck,
        mirror: Xk,
        skipChild: Sk = !1,
        hackCss: Tk = !0,
        afterAppend: wk,
        cache: ik
      } = ek;
      if (Xk.has(kk.id)) {
        const ek = Xk.getNode(kk.id),
          Ck = Xk.getMeta(ek);
        if (Yk = kk, (Vk = Ck) && Yk && Vk.type === Yk.type && (Vk.type === Gk.Document ? Vk.compatMode === Yk.compatMode : Vk.type === Gk.DocumentType ? Vk.name === Yk.name && Vk.publicId === Yk.publicId && Vk.systemId === Yk.systemId : Vk.type === Gk.Comment || Vk.type === Gk.Text || Vk.type === Gk.CDATA ? Vk.textContent === Yk.textContent : Vk.type === Gk.Element && Vk.tagName === Yk.tagName && JSON.stringify(Vk.attributes) === JSON.stringify(Yk.attributes) && Vk.isSVG === Yk.isSVG && Vk.needBlock === Yk.needBlock)) return Xk.getNode(kk.id)
      }
      var Vk, Yk;
      let dk = XX(kk, {
        doc: Ck,
        hackCss: Tk,
        cache: ik
      });
      if (!dk) return null;
      if (kk.rootId && Xk.getNode(kk.rootId) !== Ck && Xk.replace(kk.rootId, Ck), kk.type === Gk.Document && (Ck.close(), Ck.open(), "BackCompat" === kk.compatMode && kk.childNodes && kk.childNodes[0].type !== Gk.DocumentType && (kk.childNodes[0].type === Gk.Element && "xmlns" in kk.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === kk.childNodes[0].attributes.xmlns ? Ck.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Ck.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), dk = Ck), Xk.add(dk, kk), (kk.type === Gk.Document || kk.type === Gk.Element) && !Sk)
        for (const uk of kk.childNodes) {
          const ek = SX(uk, {
            doc: Ck,
            mirror: Xk,
            skipChild: !1,
            hackCss: Tk,
            afterAppend: wk,
            cache: ik
          });
          if (ek) {
            if (uk.isShadow && yk(dk) && dk.shadowRoot) dk.shadowRoot.appendChild(ek);
            else if (kk.type === Gk.Document && uk.type == Gk.Element) {
              const kk = ek;
              let Ck = null;
              kk.childNodes.forEach((kk => {
                "BODY" === kk.nodeName && (Ck = kk)
              })), Ck ? (kk.removeChild(Ck), dk.appendChild(ek), kk.appendChild(Ck)) : dk.appendChild(ek)
            } else dk.appendChild(ek);
            wk && wk(ek, uk.id)
          } else console.warn("Failed to rebuild", uk)
        }
      return dk
    }

    function oX(kk, ek) {
      eX(ek);
      const {
        doc: Ck,
        onVisit: Xk,
        hackCss: Sk = !0,
        afterAppend: Tk,
        cache: wk,
        mirror: ik = new nk
      } = ek, Vk = SX(kk, {
        doc: Ck,
        mirror: ik,
        skipChild: !1,
        hackCss: Sk,
        afterAppend: Tk,
        cache: wk
      });
      return function(kk, ek) {
        for (const Xk of kk.getIds()) kk.has(Xk) && (Ck = kk.getNode(Xk), ek(Ck));
        var Ck
      }(ik, (kk => {
        Xk && Xk(kk),
          function(kk, ek) {
            const Ck = ek.getMeta(kk);
            if ((null == Ck ? void 0 : Ck.type) !== Gk.Element) return;
            const Xk = kk;
            for (const Sk in Ck.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Ck.attributes, Sk) || !Sk.startsWith("rr_")) continue;
              const kk = Ck.attributes[Sk];
              "rr_scrollLeft" === Sk && (Xk.scrollLeft = kk), "rr_scrollTop" === Sk && (Xk.scrollTop = kk)
            }
          }(kk, ik)
      })), Vk
    }
    var TX = Object.defineProperty,
      wX = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? TX(kk, ek, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ck
      }) : kk[ek] = Ck)(kk, "symbol" !== typeof ek ? ek + "" : ek, Ck),
      iX = Object.defineProperty,
      GX = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? iX(kk, ek, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ck
      }) : kk[ek] = Ck)(kk, "symbol" !== typeof ek ? ek + "" : ek, Ck);
    Date.now().toString();
    let VX = class {
      constructor() {
        GX(this, "idNodeMap", new Map), GX(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var ek;
        if (!kk) return -1;
        return (null == (ek = this.getMeta(kk)) ? void 0 : ek.id) ?? -1
      }
      getNode(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const ek = this.getId(kk);
        this.idNodeMap.delete(ek), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, ek) {
        const Ck = ek.id;
        this.idNodeMap.set(Ck, kk), this.nodeMetaMap.set(kk, ek)
      }
      replace(kk, ek) {
        const Ck = this.getNode(kk);
        if (Ck) {
          const kk = this.nodeMetaMap.get(Ck);
          kk && this.nodeMetaMap.set(ek, kk)
        }
        this.idNodeMap.set(kk, ek)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function YX(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }

    function dX(kk) {
      if (kk.__esModule) return kk;
      var ek = kk.default;
      if ("function" == typeof ek) {
        var Ck = function kk() {
          return this instanceof kk ? Reflect.construct(ek, arguments, this.constructor) : ek.apply(this, arguments)
        };
        Ck.prototype = ek.prototype
      } else Ck = {};
      return Object.defineProperty(Ck, "__esModule", {
        value: !0
      }), Object.keys(kk).forEach((function(ek) {
        var Xk = Object.getOwnPropertyDescriptor(kk, ek);
        Object.defineProperty(Ck, ek, Xk.get ? Xk : {
          enumerable: !0,
          get: function() {
            return kk[ek]
          }
        })
      })), Ck
    }
    var uX, KX = {
      exports: {}
    };

    function QX() {
      if (uX) return KX.exports;
      uX = 1;
      var kk = String,
        ek = function() {
          return {
            isColorSupported: !1,
            reset: kk,
            bold: kk,
            dim: kk,
            italic: kk,
            underline: kk,
            inverse: kk,
            hidden: kk,
            strikethrough: kk,
            black: kk,
            red: kk,
            green: kk,
            yellow: kk,
            blue: kk,
            magenta: kk,
            cyan: kk,
            white: kk,
            gray: kk,
            bgBlack: kk,
            bgRed: kk,
            bgGreen: kk,
            bgYellow: kk,
            bgBlue: kk,
            bgMagenta: kk,
            bgCyan: kk,
            bgWhite: kk
          }
        };
      return KX.exports = ek(), KX.exports.createColors = ek, KX.exports
    }
    const JX = dX(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var PX, xX;

    function cX() {
      if (xX) return PX;
      xX = 1;
      let kk = QX(),
        ek = JX;
      class Ck extends Error {
        constructor(kk, ek, Xk, Sk, Tk, wk) {
          super(kk), this.name = "CssSyntaxError", this.reason = kk, Tk && (this.file = Tk), Sk && (this.source = Sk), wk && (this.plugin = wk), "undefined" !== typeof ek && "undefined" !== typeof Xk && ("number" === typeof ek ? (this.line = ek, this.column = Xk) : (this.line = ek.line, this.column = ek.column, this.endLine = Xk.line, this.endColumn = Xk.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ck)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ck) {
          if (!this.source) return "";
          let Xk = this.source;
          null == Ck && (Ck = kk.isColorSupported), ek && Ck && (Xk = ek(Xk));
          let Sk, Tk, wk = Xk.split(/\r?\n/),
            ik = Math.max(this.line - 3, 0),
            Gk = Math.min(this.line + 2, wk.length),
            Vk = String(Gk).length;
          if (Ck) {
            let {
              bold: ek,
              gray: Ck,
              red: Xk
            } = kk.createColors(!0);
            Sk = kk => ek(Xk(kk)), Tk = kk => Ck(kk)
          } else Sk = Tk = kk => kk;
          return wk.slice(ik, Gk).map(((kk, ek) => {
            let Ck = ik + 1 + ek,
              Xk = " " + (" " + Ck).slice(-Vk) + " | ";
            if (Ck === this.line) {
              let ek = Tk(Xk.replace(/\d/g, " ")) + kk.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Sk(">") + Tk(Xk) + kk + "\n " + ek + Sk("^")
            }
            return " " + Tk(Xk) + kk
          })).join("\n")
        }
        toString() {
          let kk = this.showSourceCode();
          return kk && (kk = "\n\n" + kk + "\n"), this.name + ": " + this.message + kk
        }
      }
      return PX = Ck, Ck.default = Ck, PX
    }
    var AX, yX, UX, RX, lX, pX, nX, fX, ZX, aX, qX, bX, rX, MX, jX, LX, zX, hX, DX, EX, sX, IX, tX, WX, HX, vX, mX, OX, gX, NX, BX, FX, kS, eS, CS, XS, SS, oS, TS, wS, iS, GS, VS, YS, dS, uS, KS, QS, JS, PS, xS, cS, AS, yS = {};

    function US() {
      return AX || (AX = 1, yS.isClean = Symbol("isClean"), yS.my = Symbol("my")), yS
    }

    function RS() {
      if (UX) return yX;
      UX = 1;
      const kk = {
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
      class ek {
        constructor(kk) {
          this.builder = kk
        }
        atrule(kk, ek) {
          let Ck = "@" + kk.name,
            Xk = kk.params ? this.rawValue(kk, "params") : "";
          if ("undefined" !== typeof kk.raws.afterName ? Ck += kk.raws.afterName : Xk && (Ck += " "), kk.nodes) this.block(kk, Ck + Xk);
          else {
            let Sk = (kk.raws.between || "") + (ek ? ";" : "");
            this.builder(Ck + Xk + Sk, kk)
          }
        }
        beforeAfter(kk, ek) {
          let Ck;
          Ck = "decl" === kk.type ? this.raw(kk, null, "beforeDecl") : "comment" === kk.type ? this.raw(kk, null, "beforeComment") : "before" === ek ? this.raw(kk, null, "beforeRule") : this.raw(kk, null, "beforeClose");
          let Xk = kk.parent,
            Sk = 0;
          for (; Xk && "root" !== Xk.type;) Sk += 1, Xk = Xk.parent;
          if (Ck.includes("\n")) {
            let ek = this.raw(kk, null, "indent");
            if (ek.length)
              for (let kk = 0; kk < Sk; kk++) Ck += ek
          }
          return Ck
        }
        block(kk, ek) {
          let Ck, Xk = this.raw(kk, "between", "beforeOpen");
          this.builder(ek + Xk + "{", kk, "start"), kk.nodes && kk.nodes.length ? (this.body(kk), Ck = this.raw(kk, "after")) : Ck = this.raw(kk, "after", "emptyBody"), Ck && this.builder(Ck), this.builder("}", kk, "end")
        }
        body(kk) {
          let ek = kk.nodes.length - 1;
          for (; ek > 0 && "comment" === kk.nodes[ek].type;) ek -= 1;
          let Ck = this.raw(kk, "semicolon");
          for (let Xk = 0; Xk < kk.nodes.length; Xk++) {
            let Sk = kk.nodes[Xk],
              Tk = this.raw(Sk, "before");
            Tk && this.builder(Tk), this.stringify(Sk, ek !== Xk || Ck)
          }
        }
        comment(kk) {
          let ek = this.raw(kk, "left", "commentLeft"),
            Ck = this.raw(kk, "right", "commentRight");
          this.builder("/*" + ek + kk.text + Ck + "*/", kk)
        }
        decl(kk, ek) {
          let Ck = this.raw(kk, "between", "colon"),
            Xk = kk.prop + Ck + this.rawValue(kk, "value");
          kk.important && (Xk += kk.raws.important || " !important"), ek && (Xk += ";"), this.builder(Xk, kk)
        }
        document(kk) {
          this.body(kk)
        }
        raw(ek, Ck, Xk) {
          let Sk;
          if (Xk || (Xk = Ck), Ck && (Sk = ek.raws[Ck], "undefined" !== typeof Sk)) return Sk;
          let Tk = ek.parent;
          if ("before" === Xk) {
            if (!Tk || "root" === Tk.type && Tk.first === ek) return "";
            if (Tk && "document" === Tk.type) return ""
          }
          if (!Tk) return kk[Xk];
          let wk = ek.root();
          if (wk.rawCache || (wk.rawCache = {}), "undefined" !== typeof wk.rawCache[Xk]) return wk.rawCache[Xk];
          if ("before" === Xk || "after" === Xk) return this.beforeAfter(ek, Xk);
          {
            let kk = "raw" + ((ik = Xk)[0].toUpperCase() + ik.slice(1));
            this[kk] ? Sk = this[kk](wk, ek) : wk.walk((kk => {
              if (Sk = kk.raws[Ck], "undefined" !== typeof Sk) return !1
            }))
          }
          var ik;
          return "undefined" === typeof Sk && (Sk = kk[Xk]), wk.rawCache[Xk] = Sk, Sk
        }
        rawBeforeClose(kk) {
          let ek;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return ek = kk.raws.after, ek.includes("\n") && (ek = ek.replace(/[^\n]+$/, "")), !1
          })), ek && (ek = ek.replace(/\S/g, "")), ek
        }
        rawBeforeComment(kk, ek) {
          let Ck;
          return kk.walkComments((kk => {
            if ("undefined" !== typeof kk.raws.before) return Ck = kk.raws.before, Ck.includes("\n") && (Ck = Ck.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ck ? Ck = this.raw(ek, null, "beforeDecl") : Ck && (Ck = Ck.replace(/\S/g, "")), Ck
        }
        rawBeforeDecl(kk, ek) {
          let Ck;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.before) return Ck = kk.raws.before, Ck.includes("\n") && (Ck = Ck.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ck ? Ck = this.raw(ek, null, "beforeRule") : Ck && (Ck = Ck.replace(/\S/g, "")), Ck
        }
        rawBeforeOpen(kk) {
          let ek;
          return kk.walk((kk => {
            if ("decl" !== kk.type && (ek = kk.raws.between, "undefined" !== typeof ek)) return !1
          })), ek
        }
        rawBeforeRule(kk) {
          let ek;
          return kk.walk((Ck => {
            if (Ck.nodes && (Ck.parent !== kk || kk.first !== Ck) && "undefined" !== typeof Ck.raws.before) return ek = Ck.raws.before, ek.includes("\n") && (ek = ek.replace(/[^\n]+$/, "")), !1
          })), ek && (ek = ek.replace(/\S/g, "")), ek
        }
        rawColon(kk) {
          let ek;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.between) return ek = kk.raws.between.replace(/[^\s:]/g, ""), !1
          })), ek
        }
        rawEmptyBody(kk) {
          let ek;
          return kk.walk((kk => {
            if (kk.nodes && 0 === kk.nodes.length && (ek = kk.raws.after, "undefined" !== typeof ek)) return !1
          })), ek
        }
        rawIndent(kk) {
          if (kk.raws.indent) return kk.raws.indent;
          let ek;
          return kk.walk((Ck => {
            let Xk = Ck.parent;
            if (Xk && Xk !== kk && Xk.parent && Xk.parent === kk && "undefined" !== typeof Ck.raws.before) {
              let kk = Ck.raws.before.split("\n");
              return ek = kk[kk.length - 1], ek = ek.replace(/\S/g, ""), !1
            }
          })), ek
        }
        rawSemicolon(kk) {
          let ek;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length && "decl" === kk.last.type && (ek = kk.raws.semicolon, "undefined" !== typeof ek)) return !1
          })), ek
        }
        rawValue(kk, ek) {
          let Ck = kk[ek],
            Xk = kk.raws[ek];
          return Xk && Xk.value === Ck ? Xk.raw : Ck
        }
        root(kk) {
          this.body(kk), kk.raws.after && this.builder(kk.raws.after)
        }
        rule(kk) {
          this.block(kk, this.rawValue(kk, "selector")), kk.raws.ownSemicolon && this.builder(kk.raws.ownSemicolon, kk, "end")
        }
        stringify(kk, ek) {
          if (!this[kk.type]) throw new Error("Unknown AST node type " + kk.type + ". Maybe you need to change PostCSS stringifier.");
          this[kk.type](kk, ek)
        }
      }
      return yX = ek, ek.default = ek, yX
    }

    function lS() {
      if (lX) return RX;
      lX = 1;
      let kk = RS();

      function ek(ek, Ck) {
        new kk(Ck).stringify(ek)
      }
      return RX = ek, ek.default = ek, RX
    }

    function pS() {
      if (nX) return pX;
      nX = 1;
      let {
        isClean: kk,
        my: ek
      } = US(), Ck = cX(), Xk = RS(), Sk = lS();

      function Tk(kk, ek) {
        let Ck = new kk.constructor;
        for (let Xk in kk) {
          if (!Object.prototype.hasOwnProperty.call(kk, Xk)) continue;
          if ("proxyCache" === Xk) continue;
          let Sk = kk[Xk],
            wk = typeof Sk;
          "parent" === Xk && "object" === wk ? ek && (Ck[Xk] = ek) : "source" === Xk ? Ck[Xk] = Sk : Array.isArray(Sk) ? Ck[Xk] = Sk.map((kk => Tk(kk, Ck))) : ("object" === wk && null !== Sk && (Sk = Tk(Sk)), Ck[Xk] = Sk)
        }
        return Ck
      }
      class wk {
        constructor() {
          let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[kk] = !1, this[ek] = !0;
          for (let kk in Ck)
            if ("nodes" === kk) {
              this.nodes = [];
              for (let ek of Ck[kk]) "function" === typeof ek.clone ? this.append(ek.clone()) : this.append(ek)
            } else this[kk] = Ck[kk]
        }
        addToError(kk) {
          if (kk.postcssNode = this, kk.stack && this.source && /\n\s{4}at /.test(kk.stack)) {
            let ek = this.source;
            kk.stack = kk.stack.replace(/\n\s{4}at /, `$&${ek.input.from}:${ek.start.line}:${ek.start.column}$&`)
          }
          return kk
        }
        after(kk) {
          return this.parent.insertAfter(this, kk), this
        }
        assign() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ek in kk) this[ek] = kk[ek];
          return this
        }
        before(kk) {
          return this.parent.insertBefore(this, kk), this
        }
        cleanRaws(kk) {
          delete this.raws.before, delete this.raws.after, kk || delete this.raws.between
        }
        clone() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ek = Tk(this);
          for (let Ck in kk) ek[Ck] = kk[Ck];
          return ek
        }
        cloneAfter() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ek = this.clone(kk);
          return this.parent.insertAfter(this, ek), ek
        }
        cloneBefore() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ek = this.clone(kk);
          return this.parent.insertBefore(this, ek), ek
        }
        error(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ck,
              start: Xk
            } = this.rangeBy(ek);
            return this.source.input.error(kk, {
              column: Xk.column,
              line: Xk.line
            }, {
              column: Ck.column,
              line: Ck.line
            }, ek)
          }
          return new Ck(kk)
        }
        getProxyProcessor() {
          return {
            get: (kk, ek) => "proxyOf" === ek ? kk : "root" === ek ? () => kk.root().toProxy() : kk[ek],
            set: (kk, ek, Ck) => (kk[ek] === Ck || (kk[ek] = Ck, "prop" !== ek && "value" !== ek && "name" !== ek && "params" !== ek && "important" !== ek && "text" !== ek || kk.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[kk]) {
            this[kk] = !1;
            let ek = this;
            for (; ek = ek.parent;) ek[kk] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk + 1]
        }
        positionBy(kk, ek) {
          let Ck = this.source.start;
          if (kk.index) Ck = this.positionInside(kk.index, ek);
          else if (kk.word) {
            let Xk = (ek = this.toString()).indexOf(kk.word); - 1 !== Xk && (Ck = this.positionInside(Xk, ek))
          }
          return Ck
        }
        positionInside(kk, ek) {
          let Ck = ek || this.toString(),
            Xk = this.source.start.column,
            Sk = this.source.start.line;
          for (let Tk = 0; Tk < kk; Tk++) "\n" === Ck[Tk] ? (Xk = 1, Sk += 1) : Xk += 1;
          return {
            column: Xk,
            line: Sk
          }
        }
        prev() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk - 1]
        }
        rangeBy(kk) {
          let ek = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ck = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ek.column + 1,
              line: ek.line
            };
          if (kk.word) {
            let Xk = this.toString(),
              Sk = Xk.indexOf(kk.word); - 1 !== Sk && (ek = this.positionInside(Sk, Xk), Ck = this.positionInside(Sk + kk.word.length, Xk))
          } else kk.start ? ek = {
            column: kk.start.column,
            line: kk.start.line
          } : kk.index && (ek = this.positionInside(kk.index)), kk.end ? Ck = {
            column: kk.end.column,
            line: kk.end.line
          } : "number" === typeof kk.endIndex ? Ck = this.positionInside(kk.endIndex) : kk.index && (Ck = this.positionInside(kk.index + 1));
          return (Ck.line < ek.line || Ck.line === ek.line && Ck.column <= ek.column) && (Ck = {
            column: ek.column + 1,
            line: ek.line
          }), {
            end: Ck,
            start: ek
          }
        }
        raw(kk, ek) {
          return (new Xk).raw(this, kk, ek)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Xk = this,
              Sk = !1;
            for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
            for (let kk of ek) kk === this ? Sk = !0 : Sk ? (this.parent.insertAfter(Xk, kk), Xk = kk) : this.parent.insertBefore(Xk, kk);
            Sk || this.remove()
          }
          return this
        }
        root() {
          let kk = this;
          for (; kk.parent && "document" !== kk.parent.type;) kk = kk.parent;
          return kk
        }
        toJSON(kk, ek) {
          let Ck = {},
            Xk = null == ek;
          ek = ek || new Map;
          let Sk = 0;
          for (let Tk in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Tk)) continue;
            if ("parent" === Tk || "proxyCache" === Tk) continue;
            let kk = this[Tk];
            if (Array.isArray(kk)) Ck[Tk] = kk.map((kk => "object" === typeof kk && kk.toJSON ? kk.toJSON(null, ek) : kk));
            else if ("object" === typeof kk && kk.toJSON) Ck[Tk] = kk.toJSON(null, ek);
            else if ("source" === Tk) {
              let Xk = ek.get(kk.input);
              null == Xk && (Xk = Sk, ek.set(kk.input, Sk), Sk++), Ck[Tk] = {
                end: kk.end,
                inputId: Xk,
                start: kk.start
              }
            } else Ck[Tk] = kk
          }
          return Xk && (Ck.inputs = [...ek.keys()].map((kk => kk.toJSON()))), Ck
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk;
          kk.stringify && (kk = kk.stringify);
          let ek = "";
          return kk(this, (kk => {
            ek += kk
          })), ek
        }
        warn(kk, ek, Ck) {
          let Xk = {
            node: this
          };
          for (let Sk in Ck) Xk[Sk] = Ck[Sk];
          return kk.warn(ek, Xk)
        }
        get proxyOf() {
          return this
        }
      }
      return pX = wk, wk.default = wk, pX
    }

    function nS() {
      if (ZX) return fX;
      ZX = 1;
      let kk = pS();
      class ek extends kk {
        constructor(kk) {
          kk && "undefined" !== typeof kk.value && "string" !== typeof kk.value && (kk = {
            ...kk,
            value: String(kk.value)
          }), super(kk), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return fX = ek, ek.default = ek, fX
    }

    function fS() {
      if (qX) return aX;
      qX = 1;
      return aX = {
        nanoid: function() {
          let kk = "",
            ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ek--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return kk
        },
        customAlphabet: function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ck = "",
              Xk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ek;
            for (; Xk--;) Ck += kk[Math.random() * kk.length | 0];
            return Ck
          }
        }
      }, aX
    }

    function ZS() {
      if (rX) return bX;
      rX = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: ek
      } = JX, {
        existsSync: Ck,
        readFileSync: Xk
      } = JX, {
        dirname: Sk,
        join: Tk
      } = JX;
      class wk {
        constructor(kk, ek) {
          if (!1 === ek.map) return;
          this.loadAnnotation(kk), this.inline = this.startWith(this.annotation, "data:");
          let Ck = ek.map ? ek.map.prev : void 0,
            Xk = this.loadMap(ek.from, Ck);
          !this.mapFile && ek.from && (this.mapFile = ek.from), this.mapFile && (this.root = Sk(this.mapFile)), Xk && (this.text = Xk)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new kk(this.text)), this.consumerCache
        }
        decodeInline(kk) {
          if (/^data:application\/json;charset=utf-?8,/.test(kk) || /^data:application\/json,/.test(kk)) return decodeURIComponent(kk.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(kk) || /^data:application\/json;base64,/.test(kk)) return ek = kk.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ek, "base64").toString() : window.atob(ek);
          var ek;
          let Ck = kk.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ck)
        }
        getAnnotationURL(kk) {
          return kk.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(kk) {
          return "object" === typeof kk && ("string" === typeof kk.mappings || "string" === typeof kk._mappings || Array.isArray(kk.sections))
        }
        loadAnnotation(kk) {
          let ek = kk.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ek) return;
          let Ck = kk.lastIndexOf(ek.pop()),
            Xk = kk.indexOf("*/", Ck);
          Ck > -1 && Xk > -1 && (this.annotation = this.getAnnotationURL(kk.substring(Ck, Xk)))
        }
        loadFile(kk) {
          if (this.root = Sk(kk), Ck(kk)) return this.mapFile = kk, Xk(kk, "utf-8").toString().trim()
        }
        loadMap(Ck, Xk) {
          if (!1 === Xk) return !1;
          if (Xk) {
            if ("string" === typeof Xk) return Xk;
            if ("function" !== typeof Xk) {
              if (Xk instanceof kk) return ek.fromSourceMap(Xk).toString();
              if (Xk instanceof ek) return Xk.toString();
              if (this.isMap(Xk)) return JSON.stringify(Xk);
              throw new Error("Unsupported previous source map format: " + Xk.toString())
            } {
              let kk = Xk(Ck);
              if (kk) {
                let ek = this.loadFile(kk);
                if (!ek) throw new Error("Unable to load previous source map: " + kk.toString());
                return ek
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let kk = this.annotation;
              return Ck && (kk = Tk(Sk(Ck), kk)), this.loadFile(kk)
            }
          }
        }
        startWith(kk, ek) {
          return !!kk && kk.substr(0, ek.length) === ek
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return bX = wk, wk.default = wk, bX
    }

    function aS() {
      if (jX) return MX;
      jX = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: ek
      } = JX, {
        fileURLToPath: Ck,
        pathToFileURL: Xk
      } = JX, {
        isAbsolute: Sk,
        resolve: Tk
      } = JX, {
        nanoid: wk
      } = fS(), ik = JX, Gk = cX(), Vk = ZS(), Yk = Symbol("fromOffsetCache"), dk = Boolean(kk && ek), uk = Boolean(Tk && Sk);
      class Kk {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === kk || "undefined" === typeof kk || "object" === typeof kk && !kk.toString) throw new Error(`PostCSS received ${kk} instead of CSS string`);
          if (this.css = kk.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ek.from && (!uk || /^\w+:\/\//.test(ek.from) || Sk(ek.from) ? this.file = ek.from : this.file = Tk(ek.from)), uk && dk) {
            let kk = new Vk(this.css, ek);
            if (kk.text) {
              this.map = kk;
              let ek = kk.consumer().file;
              !this.file && ek && (this.file = this.mapResolve(ek))
            }
          }
          this.file || (this.id = "<input css " + wk(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(kk, ek, Ck) {
          let Sk, Tk, wk, ik = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ek && "object" === typeof ek) {
            let kk = ek,
              Xk = Ck;
            if ("number" === typeof kk.offset) {
              let Xk = this.fromOffset(kk.offset);
              ek = Xk.line, Ck = Xk.col
            } else ek = kk.line, Ck = kk.column;
            if ("number" === typeof Xk.offset) {
              let kk = this.fromOffset(Xk.offset);
              Tk = kk.line, wk = kk.col
            } else Tk = Xk.line, wk = Xk.column
          } else if (!Ck) {
            let kk = this.fromOffset(ek);
            ek = kk.line, Ck = kk.col
          }
          let Vk = this.origin(ek, Ck, Tk, wk);
          return Sk = Vk ? new Gk(kk, void 0 === Vk.endLine ? Vk.line : {
            column: Vk.column,
            line: Vk.line
          }, void 0 === Vk.endLine ? Vk.column : {
            column: Vk.endColumn,
            line: Vk.endLine
          }, Vk.source, Vk.file, ik.plugin) : new Gk(kk, void 0 === Tk ? ek : {
            column: Ck,
            line: ek
          }, void 0 === Tk ? Ck : {
            column: wk,
            line: Tk
          }, this.css, this.file, ik.plugin), Sk.input = {
            column: Ck,
            endColumn: wk,
            endLine: Tk,
            line: ek,
            source: this.css
          }, this.file && (Xk && (Sk.input.url = Xk(this.file).toString()), Sk.input.file = this.file), Sk
        }
        fromOffset(kk) {
          let ek, Ck;
          if (this[Yk]) Ck = this[Yk];
          else {
            let kk = this.css.split("\n");
            Ck = new Array(kk.length);
            let ek = 0;
            for (let Xk = 0, Sk = kk.length; Xk < Sk; Xk++) Ck[Xk] = ek, ek += kk[Xk].length + 1;
            this[Yk] = Ck
          }
          ek = Ck[Ck.length - 1];
          let Xk = 0;
          if (kk >= ek) Xk = Ck.length - 1;
          else {
            let ek, Sk = Ck.length - 2;
            for (; Xk < Sk;)
              if (ek = Xk + (Sk - Xk >> 1), kk < Ck[ek]) Sk = ek - 1;
              else {
                if (!(kk >= Ck[ek + 1])) {
                  Xk = ek;
                  break
                }
                Xk = ek + 1
              }
          }
          return {
            col: kk - Ck[Xk] + 1,
            line: Xk + 1
          }
        }
        mapResolve(kk) {
          return /^\w+:\/\//.test(kk) ? kk : Tk(this.map.consumer().sourceRoot || this.map.root || ".", kk)
        }
        origin(kk, ek, Tk, wk) {
          if (!this.map) return !1;
          let ik, Gk, Vk = this.map.consumer(),
            Yk = Vk.originalPositionFor({
              column: ek,
              line: kk
            });
          if (!Yk.source) return !1;
          "number" === typeof Tk && (ik = Vk.originalPositionFor({
            column: wk,
            line: Tk
          })), Gk = Sk(Yk.source) ? Xk(Yk.source) : new URL(Yk.source, this.map.consumer().sourceRoot || Xk(this.map.mapFile));
          let dk = {
            column: Yk.column,
            endColumn: ik && ik.column,
            endLine: ik && ik.line,
            line: Yk.line,
            url: Gk.toString()
          };
          if ("file:" === Gk.protocol) {
            if (!Ck) throw new Error("file: protocol is not available in this PostCSS build");
            dk.file = Ck(Gk)
          }
          let uk = Vk.sourceContentFor(Yk.source);
          return uk && (dk.source = uk), dk
        }
        toJSON() {
          let kk = {};
          for (let ek of ["hasBOM", "css", "file", "id"]) null != this[ek] && (kk[ek] = this[ek]);
          return this.map && (kk.map = {
            ...this.map
          }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
        }
        get from() {
          return this.file || this.id
        }
      }
      return MX = Kk, Kk.default = Kk, ik && ik.registerInput && ik.registerInput(Kk), MX
    }

    function qS() {
      if (zX) return LX;
      zX = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: ek
      } = JX, {
        dirname: Ck,
        relative: Xk,
        resolve: Sk,
        sep: Tk
      } = JX, {
        pathToFileURL: wk
      } = JX, ik = aS(), Gk = Boolean(kk && ek), Vk = Boolean(Ck && Sk && Xk && Tk);
      return LX = class {
        constructor(kk, ek, Ck, Xk) {
          this.stringify = kk, this.mapOpts = Ck.map || {}, this.root = ek, this.opts = Ck, this.css = Xk, this.originalCSS = Xk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let kk;
          kk = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ek = "\n";
          this.css.includes("\r\n") && (ek = "\r\n"), this.css += ek + "/*# sourceMappingURL=" + kk + " */"
        }
        applyPrevMaps() {
          for (let ek of this.previous()) {
            let Xk, Sk = this.toUrl(this.path(ek.file)),
              Tk = ek.root || Ck(ek.file);
            !1 === this.mapOpts.sourcesContent ? (Xk = new kk(ek.text), Xk.sourcesContent && (Xk.sourcesContent = null)) : Xk = ek.consumer(), this.map.applySourceMap(Xk, Sk, this.toUrl(this.path(Tk)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let kk;
              for (let ek = this.root.nodes.length - 1; ek >= 0; ek--) kk = this.root.nodes[ek], "comment" === kk.type && 0 === kk.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ek)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Vk && Gk && this.isMap()) return this.generateMap();
          {
            let kk = "";
            return this.stringify(this.root, (ek => {
              kk += ek
            })), [kk]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let kk = this.previous()[0].consumer();
            kk.file = this.outputFile(), this.map = ek.fromSourceMap(kk, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ek({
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
          this.css = "", this.map = new ek({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let kk, Ck, Xk = 1,
            Sk = 1,
            Tk = "<no source>",
            wk = {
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
          this.stringify(this.root, ((ek, ik, Gk) => {
            if (this.css += ek, ik && "end" !== Gk && (wk.generated.line = Xk, wk.generated.column = Sk - 1, ik.source && ik.source.start ? (wk.source = this.sourcePath(ik), wk.original.line = ik.source.start.line, wk.original.column = ik.source.start.column - 1, this.map.addMapping(wk)) : (wk.source = Tk, wk.original.line = 1, wk.original.column = 0, this.map.addMapping(wk))), kk = ek.match(/\n/g), kk ? (Xk += kk.length, Ck = ek.lastIndexOf("\n"), Sk = ek.length - Ck) : Sk += ek.length, ik && "start" !== Gk) {
              let kk = ik.parent || {
                raws: {}
              };
              ("decl" === ik.type || "atrule" === ik.type && !ik.nodes) && ik === kk.last && !kk.raws.semicolon || (ik.source && ik.source.end ? (wk.source = this.sourcePath(ik), wk.original.line = ik.source.end.line, wk.original.column = ik.source.end.column - 1, wk.generated.line = Xk, wk.generated.column = Sk - 2, this.map.addMapping(wk)) : (wk.source = Tk, wk.original.line = 1, wk.original.column = 0, wk.generated.line = Xk, wk.generated.column = Sk - 1, this.map.addMapping(wk)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((kk => kk.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let kk = this.mapOpts.annotation;
          return ("undefined" === typeof kk || !0 === kk) && (!this.previous().length || this.previous().some((kk => kk.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((kk => kk.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(kk) {
          if (this.mapOpts.absolute) return kk;
          if (60 === kk.charCodeAt(0)) return kk;
          if (/^\w+:\/\//.test(kk)) return kk;
          let ek = this.memoizedPaths.get(kk);
          if (ek) return ek;
          let Tk = this.opts.to ? Ck(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Tk = Ck(Sk(Tk, this.mapOpts.annotation)));
          let wk = Xk(Tk, kk);
          return this.memoizedPaths.set(kk, wk), wk
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((kk => {
              if (kk.source && kk.source.input.map) {
                let ek = kk.source.input.map;
                this.previousMaps.includes(ek) || this.previousMaps.push(ek)
              }
            }));
            else {
              let kk = new ik(this.originalCSS, this.opts);
              kk.map && this.previousMaps.push(kk.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let kk = {};
          if (this.root) this.root.walk((ek => {
            if (ek.source) {
              let Ck = ek.source.input.from;
              if (Ck && !kk[Ck]) {
                kk[Ck] = !0;
                let Xk = this.usesFileUrls ? this.toFileUrl(Ck) : this.toUrl(this.path(Ck));
                this.map.setSourceContent(Xk, ek.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let kk = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(kk, this.css)
          }
        }
        sourcePath(kk) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(kk.source.input.from) : this.toUrl(this.path(kk.source.input.from))
        }
        toBase64(kk) {
          return Buffer ? Buffer.from(kk).toString("base64") : window.btoa(unescape(encodeURIComponent(kk)))
        }
        toFileUrl(kk) {
          let ek = this.memoizedFileURLs.get(kk);
          if (ek) return ek;
          if (wk) {
            let ek = wk(kk).toString();
            return this.memoizedFileURLs.set(kk, ek), ek
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(kk) {
          let ek = this.memoizedURLs.get(kk);
          if (ek) return ek;
          "\\" === Tk && (kk = kk.replace(/\\/g, "/"));
          let Ck = encodeURI(kk).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(kk, Ck), Ck
        }
      }
    }

    function bS() {
      if (DX) return hX;
      DX = 1;
      let kk = pS();
      class ek extends kk {
        constructor(kk) {
          super(kk), this.type = "comment"
        }
      }
      return hX = ek, ek.default = ek, hX
    }

    function rS() {
      if (sX) return EX;
      sX = 1;
      let kk, ek, Ck, Xk, {
          isClean: Sk,
          my: Tk
        } = US(),
        wk = nS(),
        ik = bS(),
        Gk = pS();

      function Vk(kk) {
        return kk.map((kk => (kk.nodes && (kk.nodes = Vk(kk.nodes)), delete kk.source, kk)))
      }

      function Yk(kk) {
        if (kk[Sk] = !1, kk.proxyOf.nodes)
          for (let ek of kk.proxyOf.nodes) Yk(ek)
      }
      class dk extends Gk {
        append() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          for (let Xk of ek) {
            let kk = this.normalize(Xk, this.last);
            for (let ek of kk) this.proxyOf.nodes.push(ek)
          }
          return this.markDirty(), this
        }
        cleanRaws(kk) {
          if (super.cleanRaws(kk), this.nodes)
            for (let ek of this.nodes) ek.cleanRaws(kk)
        }
        each(kk) {
          if (!this.proxyOf.nodes) return;
          let ek, Ck, Xk = this.getIterator();
          for (; this.indexes[Xk] < this.proxyOf.nodes.length && (ek = this.indexes[Xk], Ck = kk(this.proxyOf.nodes[ek], ek), !1 !== Ck);) this.indexes[Xk] += 1;
          return delete this.indexes[Xk], Ck
        }
        every(kk) {
          return this.nodes.every(kk)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let kk = this.lastEach;
          return this.indexes[kk] = 0, kk
        }
        getProxyProcessor() {
          return {
            get: (kk, ek) => "proxyOf" === ek ? kk : kk[ek] ? "each" === ek || "string" === typeof ek && ek.startsWith("walk") ? function() {
              for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
              return kk[ek](...Xk.map((kk => "function" === typeof kk ? (ek, Ck) => kk(ek.toProxy(), Ck) : kk)))
            } : "every" === ek || "some" === ek ? Ck => kk[ek]((function(kk) {
              for (var ek = arguments.length, Xk = new Array(ek > 1 ? ek - 1 : 0), Sk = 1; Sk < ek; Sk++) Xk[Sk - 1] = arguments[Sk];
              return Ck(kk.toProxy(), ...Xk)
            })) : "root" === ek ? () => kk.root().toProxy() : "nodes" === ek ? kk.nodes.map((kk => kk.toProxy())) : "first" === ek || "last" === ek ? kk[ek].toProxy() : kk[ek] : kk[ek],
            set: (kk, ek, Ck) => (kk[ek] === Ck || (kk[ek] = Ck, "name" !== ek && "params" !== ek && "selector" !== ek || kk.markDirty()), !0)
          }
        }
        index(kk) {
          return "number" === typeof kk ? kk : (kk.proxyOf && (kk = kk.proxyOf), this.proxyOf.nodes.indexOf(kk))
        }
        insertAfter(kk, ek) {
          let Ck, Xk = this.index(kk),
            Sk = this.normalize(ek, this.proxyOf.nodes[Xk]).reverse();
          Xk = this.index(kk);
          for (let Tk of Sk) this.proxyOf.nodes.splice(Xk + 1, 0, Tk);
          for (let Tk in this.indexes) Ck = this.indexes[Tk], Xk < Ck && (this.indexes[Tk] = Ck + Sk.length);
          return this.markDirty(), this
        }
        insertBefore(kk, ek) {
          let Ck, Xk = this.index(kk),
            Sk = 0 === Xk && "prepend",
            Tk = this.normalize(ek, this.proxyOf.nodes[Xk], Sk).reverse();
          Xk = this.index(kk);
          for (let wk of Tk) this.proxyOf.nodes.splice(Xk, 0, wk);
          for (let wk in this.indexes) Ck = this.indexes[wk], Xk <= Ck && (this.indexes[wk] = Ck + Tk.length);
          return this.markDirty(), this
        }
        normalize(Xk, Gk) {
          if ("string" === typeof Xk) Xk = Vk(kk(Xk).nodes);
          else if ("undefined" === typeof Xk) Xk = [];
          else if (Array.isArray(Xk)) {
            Xk = Xk.slice(0);
            for (let kk of Xk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if ("root" === Xk.type && "document" !== this.type) {
            Xk = Xk.nodes.slice(0);
            for (let kk of Xk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if (Xk.type) Xk = [Xk];
          else if (Xk.prop) {
            if ("undefined" === typeof Xk.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Xk.value && (Xk.value = String(Xk.value)), Xk = [new wk(Xk)]
          } else if (Xk.selector) Xk = [new ek(Xk)];
          else if (Xk.name) Xk = [new Ck(Xk)];
          else {
            if (!Xk.text) throw new Error("Unknown node type in node creation");
            Xk = [new ik(Xk)]
          }
          return Xk.map((kk => (kk[Tk] || dk.rebuild(kk), (kk = kk.proxyOf).parent && kk.parent.removeChild(kk), kk[Sk] && Yk(kk), "undefined" === typeof kk.raws.before && Gk && "undefined" !== typeof Gk.raws.before && (kk.raws.before = Gk.raws.before.replace(/\S/g, "")), kk.parent = this.proxyOf, kk)))
        }
        prepend() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          ek = ek.reverse();
          for (let Xk of ek) {
            let kk = this.normalize(Xk, this.first, "prepend").reverse();
            for (let ek of kk) this.proxyOf.nodes.unshift(ek);
            for (let ek in this.indexes) this.indexes[ek] = this.indexes[ek] + kk.length
          }
          return this.markDirty(), this
        }
        push(kk) {
          return kk.parent = this, this.proxyOf.nodes.push(kk), this
        }
        removeAll() {
          for (let kk of this.proxyOf.nodes) kk.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(kk) {
          let ek;
          kk = this.index(kk), this.proxyOf.nodes[kk].parent = void 0, this.proxyOf.nodes.splice(kk, 1);
          for (let Ck in this.indexes) ek = this.indexes[Ck], ek >= kk && (this.indexes[Ck] = ek - 1);
          return this.markDirty(), this
        }
        replaceValues(kk, ek, Ck) {
          return Ck || (Ck = ek, ek = {}), this.walkDecls((Xk => {
            ek.props && !ek.props.includes(Xk.prop) || ek.fast && !Xk.value.includes(ek.fast) || (Xk.value = Xk.value.replace(kk, Ck))
          })), this.markDirty(), this
        }
        some(kk) {
          return this.nodes.some(kk)
        }
        walk(kk) {
          return this.each(((ek, Ck) => {
            let Xk;
            try {
              Xk = kk(ek, Ck)
            } catch (Sk) {
              throw ek.addToError(Sk)
            }
            return !1 !== Xk && ek.walk && (Xk = ek.walk(kk)), Xk
          }))
        }
        walkAtRules(kk, ek) {
          return ek ? kk instanceof RegExp ? this.walk(((Ck, Xk) => {
            if ("atrule" === Ck.type && kk.test(Ck.name)) return ek(Ck, Xk)
          })) : this.walk(((Ck, Xk) => {
            if ("atrule" === Ck.type && Ck.name === kk) return ek(Ck, Xk)
          })) : (ek = kk, this.walk(((kk, Ck) => {
            if ("atrule" === kk.type) return ek(kk, Ck)
          })))
        }
        walkComments(kk) {
          return this.walk(((ek, Ck) => {
            if ("comment" === ek.type) return kk(ek, Ck)
          }))
        }
        walkDecls(kk, ek) {
          return ek ? kk instanceof RegExp ? this.walk(((Ck, Xk) => {
            if ("decl" === Ck.type && kk.test(Ck.prop)) return ek(Ck, Xk)
          })) : this.walk(((Ck, Xk) => {
            if ("decl" === Ck.type && Ck.prop === kk) return ek(Ck, Xk)
          })) : (ek = kk, this.walk(((kk, Ck) => {
            if ("decl" === kk.type) return ek(kk, Ck)
          })))
        }
        walkRules(kk, ek) {
          return ek ? kk instanceof RegExp ? this.walk(((Ck, Xk) => {
            if ("rule" === Ck.type && kk.test(Ck.selector)) return ek(Ck, Xk)
          })) : this.walk(((Ck, Xk) => {
            if ("rule" === Ck.type && Ck.selector === kk) return ek(Ck, Xk)
          })) : (ek = kk, this.walk(((kk, Ck) => {
            if ("rule" === kk.type) return ek(kk, Ck)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return dk.registerParse = ek => {
        kk = ek
      }, dk.registerRule = kk => {
        ek = kk
      }, dk.registerAtRule = kk => {
        Ck = kk
      }, dk.registerRoot = kk => {
        Xk = kk
      }, EX = dk, dk.default = dk, dk.rebuild = kk => {
        "atrule" === kk.type ? Object.setPrototypeOf(kk, Ck.prototype) : "rule" === kk.type ? Object.setPrototypeOf(kk, ek.prototype) : "decl" === kk.type ? Object.setPrototypeOf(kk, wk.prototype) : "comment" === kk.type ? Object.setPrototypeOf(kk, ik.prototype) : "root" === kk.type && Object.setPrototypeOf(kk, Xk.prototype), kk[Tk] = !0, kk.nodes && kk.nodes.forEach((kk => {
          dk.rebuild(kk)
        }))
      }, EX
    }

    function MS() {
      if (tX) return IX;
      tX = 1;
      let kk, ek, Ck = rS();
      class Xk extends Ck {
        constructor(kk) {
          super({
            type: "document",
            ...kk
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new ek, this, Ck).stringify()
        }
      }
      return Xk.registerLazyResult = ek => {
        kk = ek
      }, Xk.registerProcessor = kk => {
        ek = kk
      }, IX = Xk, Xk.default = Xk, IX
    }

    function jS() {
      if (HX) return WX;
      HX = 1;
      let kk = {};
      return WX = function(ek) {
        kk[ek] || (kk[ek] = !0, "undefined" !== typeof console && console.warn && console.warn(ek))
      }
    }

    function LS() {
      if (mX) return vX;
      mX = 1;
      class kk {
        constructor(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = kk, ek.node && ek.node.source) {
            let kk = ek.node.rangeBy(ek);
            this.line = kk.start.line, this.column = kk.start.column, this.endLine = kk.end.line, this.endColumn = kk.end.column
          }
          for (let Ck in ek) this[Ck] = ek[Ck]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return vX = kk, kk.default = kk, vX
    }

    function zS() {
      if (gX) return OX;
      gX = 1;
      let kk = LS();
      class ek {
        constructor(kk, ek, Ck) {
          this.processor = kk, this.messages = [], this.root = ek, this.opts = Ck, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ek) {
          let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ck.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ck.plugin = this.lastPlugin.postcssPlugin);
          let Xk = new kk(ek, Ck);
          return this.messages.push(Xk), Xk
        }
        warnings() {
          return this.messages.filter((kk => "warning" === kk.type))
        }
        get content() {
          return this.css
        }
      }
      return OX = ek, ek.default = ek, OX
    }

    function hS() {
      if (kS) return FX;
      kS = 1;
      let kk = rS();
      class ek extends kk {
        constructor(kk) {
          super(kk), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return FX = ek, ek.default = ek, kk.registerAtRule(ek), FX
    }

    function DS() {
      if (CS) return eS;
      CS = 1;
      let kk, ek, Ck = rS();
      class Xk extends Ck {
        constructor(kk) {
          super(kk), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(kk, ek, Ck) {
          let Xk = super.normalize(kk);
          if (ek)
            if ("prepend" === Ck) this.nodes.length > 1 ? ek.raws.before = this.nodes[1].raws.before : delete ek.raws.before;
            else if (this.first !== ek)
            for (let Sk of Xk) Sk.raws.before = ek.raws.before;
          return Xk
        }
        removeChild(kk, ek) {
          let Ck = this.index(kk);
          return !ek && 0 === Ck && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ck].raws.before), super.removeChild(kk)
        }
        toResult() {
          let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new ek, this, Ck).stringify()
        }
      }
      return Xk.registerLazyResult = ek => {
        kk = ek
      }, Xk.registerProcessor = kk => {
        ek = kk
      }, eS = Xk, Xk.default = Xk, Ck.registerRoot(Xk), eS
    }

    function ES() {
      if (SS) return XS;
      SS = 1;
      let kk = {
        comma: ek => kk.split(ek, [","], !0),
        space: ek => kk.split(ek, [" ", "\n", "\t"]),
        split(kk, ek, Ck) {
          let Xk = [],
            Sk = "",
            Tk = !1,
            wk = 0,
            ik = !1,
            Gk = "",
            Vk = !1;
          for (let Yk of kk) Vk ? Vk = !1 : "\\" === Yk ? Vk = !0 : ik ? Yk === Gk && (ik = !1) : '"' === Yk || "'" === Yk ? (ik = !0, Gk = Yk) : "(" === Yk ? wk += 1 : ")" === Yk ? wk > 0 && (wk -= 1) : 0 === wk && ek.includes(Yk) && (Tk = !0), Tk ? ("" !== Sk && Xk.push(Sk.trim()), Sk = "", Tk = !1) : Sk += Yk;
          return (Ck || "" !== Sk) && Xk.push(Sk.trim()), Xk
        }
      };
      return XS = kk, kk.default = kk, XS
    }

    function sS() {
      if (TS) return oS;
      TS = 1;
      let kk = rS(),
        ek = ES();
      class Ck extends kk {
        constructor(kk) {
          super(kk), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ek.comma(this.selector)
        }
        set selectors(kk) {
          let ek = this.selector ? this.selector.match(/,\s*/) : null,
            Ck = ek ? ek[0] : "," + this.raw("between", "beforeOpen");
          this.selector = kk.join(Ck)
        }
      }
      return oS = Ck, Ck.default = Ck, kk.registerRule(Ck), oS
    }

    function IS() {
      if (iS) return wS;
      iS = 1;
      let kk = nS(),
        ek = function() {
          if (BX) return NX;
          BX = 1;
          const kk = "'".charCodeAt(0),
            ek = '"'.charCodeAt(0),
            Ck = "\\".charCodeAt(0),
            Xk = "/".charCodeAt(0),
            Sk = "\n".charCodeAt(0),
            Tk = " ".charCodeAt(0),
            wk = "\f".charCodeAt(0),
            ik = "\t".charCodeAt(0),
            Gk = "\r".charCodeAt(0),
            Vk = "[".charCodeAt(0),
            Yk = "]".charCodeAt(0),
            dk = "(".charCodeAt(0),
            uk = ")".charCodeAt(0),
            Kk = "{".charCodeAt(0),
            Qk = "}".charCodeAt(0),
            Jk = ";".charCodeAt(0),
            Pk = "*".charCodeAt(0),
            xk = ":".charCodeAt(0),
            ck = "@".charCodeAt(0),
            Ak = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            yk = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Uk = /.[\r\n"'(/\\]/,
            Rk = /[\da-f]/i;
          return NX = function(lk) {
            let pk, nk, fk, Zk, ak, qk, bk, rk, Mk, jk, Lk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              zk = lk.css.valueOf(),
              hk = Lk.ignoreErrors,
              Dk = zk.length,
              Ek = 0,
              sk = [],
              Ik = [];

            function tk(kk) {
              throw lk.error("Unclosed " + kk, Ek)
            }
            return {
              back: function(kk) {
                Ik.push(kk)
              },
              endOfFile: function() {
                return 0 === Ik.length && Ek >= Dk
              },
              nextToken: function(lk) {
                if (Ik.length) return Ik.pop();
                if (Ek >= Dk) return;
                let Lk = !!lk && lk.ignoreUnclosed;
                switch (pk = zk.charCodeAt(Ek), pk) {
                  case Sk:
                  case Tk:
                  case ik:
                  case Gk:
                  case wk:
                    nk = Ek;
                    do {
                      nk += 1, pk = zk.charCodeAt(nk)
                    } while (pk === Tk || pk === Sk || pk === ik || pk === Gk || pk === wk);
                    jk = ["space", zk.slice(Ek, nk)], Ek = nk - 1;
                    break;
                  case Vk:
                  case Yk:
                  case Kk:
                  case Qk:
                  case xk:
                  case Jk:
                  case uk: {
                    let kk = String.fromCharCode(pk);
                    jk = [kk, kk, Ek];
                    break
                  }
                  case dk:
                    if (rk = sk.length ? sk.pop()[1] : "", Mk = zk.charCodeAt(Ek + 1), "url" === rk && Mk !== kk && Mk !== ek && Mk !== Tk && Mk !== Sk && Mk !== ik && Mk !== wk && Mk !== Gk) {
                      nk = Ek;
                      do {
                        if (qk = !1, nk = zk.indexOf(")", nk + 1), -1 === nk) {
                          if (hk || Lk) {
                            nk = Ek;
                            break
                          }
                          tk("bracket")
                        }
                        for (bk = nk; zk.charCodeAt(bk - 1) === Ck;) bk -= 1, qk = !qk
                      } while (qk);
                      jk = ["brackets", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk
                    } else nk = zk.indexOf(")", Ek + 1), Zk = zk.slice(Ek, nk + 1), -1 === nk || Uk.test(Zk) ? jk = ["(", "(", Ek] : (jk = ["brackets", Zk, Ek, nk], Ek = nk);
                    break;
                  case kk:
                  case ek:
                    fk = pk === kk ? "'" : '"', nk = Ek;
                    do {
                      if (qk = !1, nk = zk.indexOf(fk, nk + 1), -1 === nk) {
                        if (hk || Lk) {
                          nk = Ek + 1;
                          break
                        }
                        tk("string")
                      }
                      for (bk = nk; zk.charCodeAt(bk - 1) === Ck;) bk -= 1, qk = !qk
                    } while (qk);
                    jk = ["string", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk;
                    break;
                  case ck:
                    Ak.lastIndex = Ek + 1, Ak.test(zk), nk = 0 === Ak.lastIndex ? zk.length - 1 : Ak.lastIndex - 2, jk = ["at-word", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk;
                    break;
                  case Ck:
                    for (nk = Ek, ak = !0; zk.charCodeAt(nk + 1) === Ck;) nk += 1, ak = !ak;
                    if (pk = zk.charCodeAt(nk + 1), ak && pk !== Xk && pk !== Tk && pk !== Sk && pk !== ik && pk !== Gk && pk !== wk && (nk += 1, Rk.test(zk.charAt(nk)))) {
                      for (; Rk.test(zk.charAt(nk + 1));) nk += 1;
                      zk.charCodeAt(nk + 1) === Tk && (nk += 1)
                    }
                    jk = ["word", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk;
                    break;
                  default:
                    pk === Xk && zk.charCodeAt(Ek + 1) === Pk ? (nk = zk.indexOf("*/", Ek + 2) + 1, 0 === nk && (hk || Lk ? nk = zk.length : tk("comment")), jk = ["comment", zk.slice(Ek, nk + 1), Ek, nk], Ek = nk) : (yk.lastIndex = Ek + 1, yk.test(zk), nk = 0 === yk.lastIndex ? zk.length - 1 : yk.lastIndex - 2, jk = ["word", zk.slice(Ek, nk + 1), Ek, nk], sk.push(jk), Ek = nk)
                }
                return Ek++, jk
              },
              position: function() {
                return Ek
              }
            }
          }, NX
        }(),
        Ck = bS(),
        Xk = hS(),
        Sk = DS(),
        Tk = sS();
      const wk = {
        empty: !0,
        space: !0
      };
      return wS = class {
        constructor(kk) {
          this.input = kk, this.root = new Sk, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: kk,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(kk) {
          let ek, Ck, Sk, Tk = new Xk;
          Tk.name = kk[1].slice(1), "" === Tk.name && this.unnamedAtrule(Tk, kk), this.init(Tk, kk[2]);
          let wk = !1,
            ik = !1,
            Gk = [],
            Vk = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ek = (kk = this.tokenizer.nextToken())[0], "(" === ek || "[" === ek ? Vk.push("(" === ek ? ")" : "]") : "{" === ek && Vk.length > 0 ? Vk.push("}") : ek === Vk[Vk.length - 1] && Vk.pop(), 0 === Vk.length) {
              if (";" === ek) {
                Tk.source.end = this.Fy(kk[2]), Tk.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ek) {
                ik = !0;
                break
              }
              if ("}" === ek) {
                if (Gk.length > 0) {
                  for (Sk = Gk.length - 1, Ck = Gk[Sk]; Ck && "space" === Ck[0];) Ck = Gk[--Sk];
                  Ck && (Tk.source.end = this.Fy(Ck[3] || Ck[2]), Tk.source.end.offset++)
                }
                this.end(kk);
                break
              }
              Gk.push(kk)
            } else Gk.push(kk);
            if (this.tokenizer.endOfFile()) {
              wk = !0;
              break
            }
          }
          Tk.raws.between = this.spacesAndCommentsFromEnd(Gk), Gk.length ? (Tk.raws.afterName = this.spacesAndCommentsFromStart(Gk), this.raw(Tk, "params", Gk), wk && (kk = Gk[Gk.length - 1], Tk.source.end = this.Fy(kk[3] || kk[2]), Tk.source.end.offset++, this.spaces = Tk.raws.between, Tk.raws.between = "")) : (Tk.raws.afterName = "", Tk.params = ""), ik && (Tk.nodes = [], this.current = Tk)
        }
        checkMissedSemicolon(kk) {
          let ek = this.colon(kk);
          if (!1 === ek) return;
          let Ck, Xk = 0;
          for (let Sk = ek - 1; Sk >= 0 && (Ck = kk[Sk], "space" === Ck[0] || (Xk += 1, 2 !== Xk)); Sk--);
          throw this.input.error("Missed semicolon", "word" === Ck[0] ? Ck[3] + 1 : Ck[2])
        }
        colon(kk) {
          let ek, Ck, Xk, Sk = 0;
          for (let [Tk, wk] of kk.entries()) {
            if (ek = wk, Ck = ek[0], "(" === Ck && (Sk += 1), ")" === Ck && (Sk -= 1), 0 === Sk && ":" === Ck) {
              if (Xk) {
                if ("word" === Xk[0] && "progid" === Xk[1]) continue;
                return Tk
              }
              this.doubleColon(ek)
            }
            Xk = ek
          }
          return !1
        }
        comment(kk) {
          let ek = new Ck;
          this.init(ek, kk[2]), ek.source.end = this.Fy(kk[3] || kk[2]), ek.source.end.offset++;
          let Xk = kk[1].slice(2, -2);
          if (/^\s*$/.test(Xk)) ek.text = "", ek.raws.left = Xk, ek.raws.right = "";
          else {
            let kk = Xk.match(/^(\s*)([^]*\S)(\s*)$/);
            ek.text = kk[2], ek.raws.left = kk[1], ek.raws.right = kk[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ek(this.input)
        }
        decl(ek, Ck) {
          let Xk = new kk;
          this.init(Xk, ek[0][2]);
          let Sk, Tk = ek[ek.length - 1];
          for (";" === Tk[0] && (this.semicolon = !0, ek.pop()), Xk.source.end = this.Fy(Tk[3] || Tk[2] || function(kk) {
              for (let ek = kk.length - 1; ek >= 0; ek--) {
                let Ck = kk[ek],
                  Xk = Ck[3] || Ck[2];
                if (Xk) return Xk
              }
            }(ek)), Xk.source.end.offset++;
            "word" !== ek[0][0];) 1 === ek.length && this.unknownWord(ek), Xk.raws.before += ek.shift()[1];
          for (Xk.source.start = this.Fy(ek[0][2]), Xk.prop = ""; ek.length;) {
            let kk = ek[0][0];
            if (":" === kk || "space" === kk || "comment" === kk) break;
            Xk.prop += ek.shift()[1]
          }
          for (Xk.raws.between = ""; ek.length;) {
            if (Sk = ek.shift(), ":" === Sk[0]) {
              Xk.raws.between += Sk[1];
              break
            }
            "word" === Sk[0] && /\w/.test(Sk[1]) && this.unknownWord([Sk]), Xk.raws.between += Sk[1]
          }
          "_" !== Xk.prop[0] && "*" !== Xk.prop[0] || (Xk.raws.before += Xk.prop[0], Xk.prop = Xk.prop.slice(1));
          let wk, ik = [];
          for (; ek.length && (wk = ek[0][0], "space" === wk || "comment" === wk);) ik.push(ek.shift());
          this.precheckMissedSemicolon(ek);
          for (let kk = ek.length - 1; kk >= 0; kk--) {
            if (Sk = ek[kk], "!important" === Sk[1].toLowerCase()) {
              Xk.important = !0;
              let Ck = this.stringFrom(ek, kk);
              Ck = this.spacesFromEnd(ek) + Ck, " !important" !== Ck && (Xk.raws.important = Ck);
              break
            }
            if ("important" === Sk[1].toLowerCase()) {
              let Ck = ek.slice(0),
                Sk = "";
              for (let ek = kk; ek > 0; ek--) {
                let kk = Ck[ek][0];
                if (0 === Sk.trim().indexOf("!") && "space" !== kk) break;
                Sk = Ck.pop()[1] + Sk
              }
              0 === Sk.trim().indexOf("!") && (Xk.important = !0, Xk.raws.important = Sk, ek = Ck)
            }
            if ("space" !== Sk[0] && "comment" !== Sk[0]) break
          }
          ek.some((kk => "space" !== kk[0] && "comment" !== kk[0])) && (Xk.raws.between += ik.map((kk => kk[1])).join(""), ik = []), this.raw(Xk, "value", ik.concat(ek), Ck), Xk.value.includes(":") && !Ck && this.checkMissedSemicolon(ek)
        }
        doubleColon(kk) {
          throw this.input.error("Double colon", {
            offset: kk[2]
          }, {
            offset: kk[2] + kk[1].length
          })
        }
        emptyRule(kk) {
          let ek = new Tk;
          this.init(ek, kk[2]), ek.selector = "", ek.raws.between = "", this.current = ek
        }
        end(kk) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Fy(kk[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(kk)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Fy(this.tokenizer.position())
        }
        freeSemicolon(kk) {
          if (this.spaces += kk[1], this.current.nodes) {
            let kk = this.current.nodes[this.current.nodes.length - 1];
            kk && "rule" === kk.type && !kk.raws.ownSemicolon && (kk.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Fy(kk) {
          let ek = this.input.fromOffset(kk);
          return {
            column: ek.col,
            line: ek.line,
            offset: kk
          }
        }
        init(kk, ek) {
          this.current.push(kk), kk.source = {
            input: this.input,
            start: this.Fy(ek)
          }, kk.raws.before = this.spaces, this.spaces = "", "comment" !== kk.type && (this.semicolon = !1)
        }
        other(kk) {
          let ek = !1,
            Ck = null,
            Xk = !1,
            Sk = null,
            Tk = [],
            wk = kk[1].startsWith("--"),
            ik = [],
            Gk = kk;
          for (; Gk;) {
            if (Ck = Gk[0], ik.push(Gk), "(" === Ck || "[" === Ck) Sk || (Sk = Gk), Tk.push("(" === Ck ? ")" : "]");
            else if (wk && Xk && "{" === Ck) Sk || (Sk = Gk), Tk.push("}");
            else if (0 === Tk.length) {
              if (";" === Ck) {
                if (Xk) return void this.decl(ik, wk);
                break
              }
              if ("{" === Ck) return void this.rule(ik);
              if ("}" === Ck) {
                this.tokenizer.back(ik.pop()), ek = !0;
                break
              }
              ":" === Ck && (Xk = !0)
            } else Ck === Tk[Tk.length - 1] && (Tk.pop(), 0 === Tk.length && (Sk = null));
            Gk = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ek = !0), Tk.length > 0 && this.unclosedBracket(Sk), ek && Xk) {
            if (!wk)
              for (; ik.length && (Gk = ik[ik.length - 1][0], "space" === Gk || "comment" === Gk);) this.tokenizer.back(ik.pop());
            this.decl(ik, wk)
          } else this.unknownWord(ik)
        }
        parse() {
          let kk;
          for (; !this.tokenizer.endOfFile();) switch (kk = this.tokenizer.nextToken(), kk[0]) {
            case "space":
              this.spaces += kk[1];
              break;
            case ";":
              this.freeSemicolon(kk);
              break;
            case "}":
              this.end(kk);
              break;
            case "comment":
              this.comment(kk);
              break;
            case "at-word":
              this.atrule(kk);
              break;
            case "{":
              this.emptyRule(kk);
              break;
            default:
              this.other(kk)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(kk, ek, Ck, Xk) {
          let Sk, Tk, ik, Gk, Vk = Ck.length,
            Yk = "",
            dk = !0;
          for (let uk = 0; uk < Vk; uk += 1) Sk = Ck[uk], Tk = Sk[0], "space" !== Tk || uk !== Vk - 1 || Xk ? "comment" === Tk ? (Gk = Ck[uk - 1] ? Ck[uk - 1][0] : "empty", ik = Ck[uk + 1] ? Ck[uk + 1][0] : "empty", wk[Gk] || wk[ik] || "," === Yk.slice(-1) ? dk = !1 : Yk += Sk[1]) : Yk += Sk[1] : dk = !1;
          if (!dk) {
            let Xk = Ck.reduce(((kk, ek) => kk + ek[1]), "");
            kk.raws[ek] = {
              raw: Xk,
              value: Yk
            }
          }
          kk[ek] = Yk
        }
        rule(kk) {
          kk.pop();
          let ek = new Tk;
          this.init(ek, kk[0][2]), ek.raws.between = this.spacesAndCommentsFromEnd(kk), this.raw(ek, "selector", kk), this.current = ek
        }
        spacesAndCommentsFromEnd(kk) {
          let ek, Ck = "";
          for (; kk.length && (ek = kk[kk.length - 1][0], "space" === ek || "comment" === ek);) Ck = kk.pop()[1] + Ck;
          return Ck
        }
        spacesAndCommentsFromStart(kk) {
          let ek, Ck = "";
          for (; kk.length && (ek = kk[0][0], "space" === ek || "comment" === ek);) Ck += kk.shift()[1];
          return Ck
        }
        spacesFromEnd(kk) {
          let ek, Ck = "";
          for (; kk.length && (ek = kk[kk.length - 1][0], "space" === ek);) Ck = kk.pop()[1] + Ck;
          return Ck
        }
        stringFrom(kk, ek) {
          let Ck = "";
          for (let Xk = ek; Xk < kk.length; Xk++) Ck += kk[Xk][1];
          return kk.splice(ek, kk.length - ek), Ck
        }
        unclosedBlock() {
          let kk = this.current.source.start;
          throw this.input.error("Unclosed block", kk.line, kk.column)
        }
        unclosedBracket(kk) {
          throw this.input.error("Unclosed bracket", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unexpectedClose(kk) {
          throw this.input.error("Unexpected }", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unknownWord(kk) {
          throw this.input.error("Unknown word", {
            offset: kk[0][2]
          }, {
            offset: kk[0][2] + kk[0][1].length
          })
        }
        unnamedAtrule(kk, ek) {
          throw this.input.error("At-rule without name", {
            offset: ek[2]
          }, {
            offset: ek[2] + ek[1].length
          })
        }
      }
    }

    function tS() {
      if (VS) return GS;
      VS = 1;
      let kk = rS(),
        ek = IS(),
        Ck = aS();

      function Xk(kk, Xk) {
        let Sk = new Ck(kk, Xk),
          Tk = new ek(Sk);
        try {
          Tk.parse()
        } catch (wk) {
          throw wk
        }
        return Tk.root
      }
      return GS = Xk, Xk.default = Xk, kk.registerParse(Xk), GS
    }

    function WS() {
      if (dS) return YS;
      dS = 1;
      let {
        isClean: kk,
        my: ek
      } = US(), Ck = qS(), Xk = lS(), Sk = rS(), Tk = MS(), wk = (jS(), zS()), ik = tS(), Gk = DS();
      const Vk = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Yk = {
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
        dk = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function uk(kk) {
        return "object" === typeof kk && "function" === typeof kk.then
      }

      function Kk(kk) {
        let ek = !1,
          Ck = Vk[kk.type];
        return "decl" === kk.type ? ek = kk.prop.toLowerCase() : "atrule" === kk.type && (ek = kk.name.toLowerCase()), ek && kk.append ? [Ck, Ck + "-" + ek, 0, Ck + "Exit", Ck + "Exit-" + ek] : ek ? [Ck, Ck + "-" + ek, Ck + "Exit", Ck + "Exit-" + ek] : kk.append ? [Ck, 0, Ck + "Exit"] : [Ck, Ck + "Exit"]
      }

      function Qk(kk) {
        let ek;
        return ek = "document" === kk.type ? ["Document", 0, "DocumentExit"] : "root" === kk.type ? ["Root", 0, "RootExit"] : Kk(kk), {
          eventIndex: 0,
          events: ek,
          iterator: 0,
          node: kk,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Jk(ek) {
        return ek[kk] = !1, ek.nodes && ek.nodes.forEach((kk => Jk(kk))), ek
      }
      let Pk = {};
      class xk {
        constructor(kk, Ck, Xk) {
          let Tk;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ck || null === Ck || "root" !== Ck.type && "document" !== Ck.type)
            if (Ck instanceof xk || Ck instanceof wk) Tk = Jk(Ck.root), Ck.map && ("undefined" === typeof Xk.map && (Xk.map = {}), Xk.map.inline || (Xk.map.inline = !1), Xk.map.prev = Ck.map);
            else {
              let kk = ik;
              Xk.syntax && (kk = Xk.syntax.parse), Xk.parser && (kk = Xk.parser), kk.parse && (kk = kk.parse);
              try {
                Tk = kk(Ck, Xk)
              } catch (Gk) {
                this.processed = !0, this.error = Gk
              }
              Tk && !Tk[ek] && Sk.rebuild(Tk)
            }
          else Tk = Jk(Ck);
          this.result = new wk(kk, Tk, Xk), this.helpers = {
            ...Pk,
            postcss: Pk,
            result: this.result
          }, this.plugins = this.processor.plugins.map((kk => "object" === typeof kk && kk.prepare ? {
            ...kk,
            ...kk.prepare(this.result)
          } : kk))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (kk) {
          return this.async().catch(kk)
        } finally(kk) {
          return this.async().then(kk, kk)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(kk, ek) {
          let Ck = this.result.lastPlugin;
          try {
            ek && ek.addToError(kk), this.error = kk, "CssSyntaxError" !== kk.name || kk.plugin ? Ck.postcssVersion : (kk.plugin = Ck.postcssPlugin, kk.setMessage())
          } catch (Xk) {
            console && console.error && console.error(Xk)
          }
          return kk
        }
        prepareVisitors() {
          this.listeners = {};
          let kk = (kk, ek, Ck) => {
            this.listeners[ek] || (this.listeners[ek] = []), this.listeners[ek].push([kk, Ck])
          };
          for (let ek of this.plugins)
            if ("object" === typeof ek)
              for (let Ck in ek) {
                if (!Yk[Ck] && /^[A-Z]/.test(Ck)) throw new Error(`Unknown event ${Ck} in ${ek.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!dk[Ck])
                  if ("object" === typeof ek[Ck])
                    for (let Xk in ek[Ck]) kk(ek, "*" === Xk ? Ck : Ck + "-" + Xk.toLowerCase(), ek[Ck][Xk]);
                  else "function" === typeof ek[Ck] && kk(ek, Ck, ek[Ck])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let kk = 0; kk < this.plugins.length; kk++) {
            let Ck = this.plugins[kk],
              Xk = this.runOnRoot(Ck);
            if (uk(Xk)) try {
              await Xk
            } catch (ek) {
              throw this.handleError(ek)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ek = this.result.root;
            for (; !ek[kk];) {
              ek[kk] = !0;
              let Xk = [Qk(ek)];
              for (; Xk.length > 0;) {
                let kk = this.visitTick(Xk);
                if (uk(kk)) try {
                  await kk
                } catch (Ck) {
                  let kk = Xk[Xk.length - 1].node;
                  throw this.handleError(Ck, kk)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [kk, Xk] of this.listeners.OnceExit) {
                this.result.lastPlugin = kk;
                try {
                  if ("document" === ek.type) {
                    let kk = ek.nodes.map((kk => Xk(kk, this.helpers)));
                    await Promise.all(kk)
                  } else await Xk(ek, this.helpers)
                } catch (Ck) {
                  throw this.handleError(Ck)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(kk) {
          this.result.lastPlugin = kk;
          try {
            if ("object" === typeof kk && kk.Once) {
              if ("document" === this.result.root.type) {
                let ek = this.result.root.nodes.map((ek => kk.Once(ek, this.helpers)));
                return uk(ek[0]) ? Promise.all(ek) : ek
              }
              return kk.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof kk) return kk(this.result.root, this.result)
          } catch (ek) {
            throw this.handleError(ek)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let kk = this.result.opts,
            ek = Xk;
          kk.syntax && (ek = kk.syntax.stringify), kk.stringifier && (ek = kk.stringifier), ek.stringify && (ek = ek.stringify);
          let Sk = new Ck(ek, this.result.root, this.result.opts).generate();
          return this.result.css = Sk[0], this.result.map = Sk[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let kk of this.plugins) {
            if (uk(this.runOnRoot(kk))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ek = this.result.root;
            for (; !ek[kk];) ek[kk] = !0, this.walkSync(ek);
            if (this.listeners.OnceExit)
              if ("document" === ek.type)
                for (let kk of ek.nodes) this.visitSync(this.listeners.OnceExit, kk);
              else this.visitSync(this.listeners.OnceExit, ek)
          }
          return this.result
        }
        then(kk, ek) {
          return this.async().then(kk, ek)
        }
        toString() {
          return this.css
        }
        visitSync(kk, ek) {
          for (let [Xk, Sk] of kk) {
            let kk;
            this.result.lastPlugin = Xk;
            try {
              kk = Sk(ek, this.helpers)
            } catch (Ck) {
              throw this.handleError(Ck, ek.proxyOf)
            }
            if ("root" !== ek.type && "document" !== ek.type && !ek.parent) return !0;
            if (uk(kk)) throw this.getAsyncError()
          }
        }
        visitTick(ek) {
          let Ck = ek[ek.length - 1],
            {
              node: Xk,
              visitors: Sk
            } = Ck;
          if ("root" !== Xk.type && "document" !== Xk.type && !Xk.parent) return void ek.pop();
          if (Sk.length > 0 && Ck.visitorIndex < Sk.length) {
            let [kk, ek] = Sk[Ck.visitorIndex];
            Ck.visitorIndex += 1, Ck.visitorIndex === Sk.length && (Ck.visitors = [], Ck.visitorIndex = 0), this.result.lastPlugin = kk;
            try {
              return ek(Xk.toProxy(), this.helpers)
            } catch (wk) {
              throw this.handleError(wk, Xk)
            }
          }
          if (0 !== Ck.iterator) {
            let Sk, Tk = Ck.iterator;
            for (; Sk = Xk.nodes[Xk.indexes[Tk]];)
              if (Xk.indexes[Tk] += 1, !Sk[kk]) return Sk[kk] = !0, void ek.push(Qk(Sk));
            Ck.iterator = 0, delete Xk.indexes[Tk]
          }
          let Tk = Ck.events;
          for (; Ck.eventIndex < Tk.length;) {
            let ek = Tk[Ck.eventIndex];
            if (Ck.eventIndex += 1, 0 === ek) return void(Xk.nodes && Xk.nodes.length && (Xk[kk] = !0, Ck.iterator = Xk.getIterator()));
            if (this.listeners[ek]) return void(Ck.visitors = this.listeners[ek])
          }
          ek.pop()
        }
        walkSync(ek) {
          ek[kk] = !0;
          let Ck = Kk(ek);
          for (let Xk of Ck)
            if (0 === Xk) ek.nodes && ek.each((ek => {
              ek[kk] || this.walkSync(ek)
            }));
            else {
              let kk = this.listeners[Xk];
              if (kk && this.visitSync(kk, ek.toProxy())) return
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
      return xk.registerPostcss = kk => {
        Pk = kk
      }, YS = xk, xk.default = xk, Gk.registerLazyResult(xk), Tk.registerLazyResult(xk), YS
    }

    function HS() {
      if (JS) return QS;
      JS = 1;
      let kk = function() {
          if (KS) return uS;
          KS = 1;
          let kk = qS(),
            ek = lS(),
            Ck = (jS(), tS());
          const Xk = zS();
          class Sk {
            constructor(Ck, Sk, Tk) {
              let wk;
              Sk = Sk.toString(), this.stringified = !1, this._processor = Ck, this._css = Sk, this._opts = Tk, this._map = void 0;
              let ik = ek;
              this.result = new Xk(this._processor, wk, this._opts), this.result.css = Sk;
              let Gk = this;
              Object.defineProperty(this.result, "root", {
                get: () => Gk.root
              });
              let Vk = new kk(ik, wk, this._opts, Sk);
              if (Vk.isMap()) {
                let [kk, ek] = Vk.generate();
                kk && (this.result.css = kk), ek && (this.result.map = ek)
              } else Vk.clearAnnotation(), this.result.css = Vk.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (kk) {
              return this.async().catch(kk)
            } finally(kk) {
              return this.async().then(kk, kk)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(kk, ek) {
              return this.async().then(kk, ek)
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
              let kk, ek = Ck;
              try {
                kk = ek(this._css, this._opts)
              } catch (Xk) {
                this.error = Xk
              }
              if (this.error) throw this.error;
              return this._root = kk, kk
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return uS = Sk, Sk.default = Sk, uS
        }(),
        ek = WS(),
        Ck = MS(),
        Xk = DS();
      class Sk {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(kk)
        }
        normalize(kk) {
          let ek = [];
          for (let Ck of kk)
            if (!0 === Ck.postcss ? Ck = Ck() : Ck.postcss && (Ck = Ck.postcss), "object" === typeof Ck && Array.isArray(Ck.plugins)) ek = ek.concat(Ck.plugins);
            else if ("object" === typeof Ck && Ck.postcssPlugin) ek.push(Ck);
          else if ("function" === typeof Ck) ek.push(Ck);
          else {
            if ("object" !== typeof Ck || !Ck.parse && !Ck.stringify) throw new Error(Ck + " is not a PostCSS plugin")
          }
          return ek
        }
        process(Ck) {
          let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Xk.parser || Xk.stringifier || Xk.syntax ? new ek(this, Ck, Xk) : new kk(this, Ck, Xk)
        }
        use(kk) {
          return this.plugins = this.plugins.concat(this.normalize([kk])), this
        }
      }
      return QS = Sk, Sk.default = Sk, Xk.registerProcessor(Sk), Ck.registerProcessor(Sk), QS
    }
    const vS = YX(function() {
      if (AS) return cS;
      AS = 1;
      let kk = cX(),
        ek = nS(),
        Ck = WS(),
        Xk = rS(),
        Sk = HS(),
        Tk = lS(),
        wk = function() {
          if (xS) return PS;
          xS = 1;
          let kk = nS(),
            ek = ZS(),
            Ck = bS(),
            Xk = hS(),
            Sk = aS(),
            Tk = DS(),
            wk = sS();

          function ik(Gk, Vk) {
            if (Array.isArray(Gk)) return Gk.map((kk => ik(kk)));
            let {
              inputs: Yk,
              ...dk
            } = Gk;
            if (Yk) {
              Vk = [];
              for (let kk of Yk) {
                let Ck = {
                  ...kk,
                  __proto__: Sk.prototype
                };
                Ck.map && (Ck.map = {
                  ...Ck.map,
                  __proto__: ek.prototype
                }), Vk.push(Ck)
              }
            }
            if (dk.nodes && (dk.nodes = Gk.nodes.map((kk => ik(kk, Vk)))), dk.source) {
              let {
                inputId: kk,
                ...ek
              } = dk.source;
              dk.source = ek, null != kk && (dk.source.input = Vk[kk])
            }
            if ("root" === dk.type) return new Tk(dk);
            if ("decl" === dk.type) return new kk(dk);
            if ("rule" === dk.type) return new wk(dk);
            if ("comment" === dk.type) return new Ck(dk);
            if ("atrule" === dk.type) return new Xk(dk);
            throw new Error("Unknown node type: " + Gk.type)
          }
          return PS = ik, ik.default = ik, PS
        }(),
        ik = MS(),
        Gk = LS(),
        Vk = bS(),
        Yk = hS(),
        dk = zS(),
        uk = aS(),
        Kk = tS(),
        Qk = ES(),
        Jk = sS(),
        Pk = DS(),
        xk = pS();

      function ck() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return 1 === ek.length && Array.isArray(ek[0]) && (ek = ek[0]), new Sk(ek)
      }
      return ck.plugin = function(kk, ek) {
        let Ck, Xk = !1;

        function Tk() {
          console && console.warn && !Xk && (Xk = !0, console.warn(kk + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(kk + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Ck = ek(...arguments);
          return Ck.postcssPlugin = kk, Ck.postcssVersion = (new Sk).version, Ck
        }
        return Object.defineProperty(Tk, "postcss", {
          get: () => (Ck || (Ck = Tk()), Ck)
        }), Tk.process = function(kk, ek, Ck) {
          return ck([Tk(Ck)]).process(kk, ek)
        }, Tk
      }, ck.stringify = Tk, ck.parse = Kk, ck.fromJSON = wk, ck.list = Qk, ck.comment = kk => new Vk(kk), ck.atRule = kk => new Yk(kk), ck.decl = kk => new ek(kk), ck.rule = kk => new Jk(kk), ck.root = kk => new Pk(kk), ck.document = kk => new ik(kk), ck.CssSyntaxError = kk, ck.Declaration = ek, ck.Container = Xk, ck.Processor = Sk, ck.Document = ik, ck.Comment = Vk, ck.Warning = Gk, ck.AtRule = Yk, ck.Result = dk, ck.Input = uk, ck.Rule = Jk, ck.Root = Pk, ck.Node = xk, Ck.registerPostcss(ck), cS = ck, ck.default = ck, cS
    }());
    vS.stringify, vS.fromJSON, vS.plugin, vS.parse, vS.list, vS.document, vS.comment, vS.atRule, vS.rule, vS.decl, vS.root, vS.CssSyntaxError, vS.Declaration, vS.Container, vS.Processor, vS.Document, vS.Comment, vS.Warning, vS.AtRule, vS.Result, vS.Input, vS.Rule, vS.Root, vS.Node;
    var mS = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(mS || {});

    function OS(kk) {
      const ek = [];
      for (const Ck in kk) {
        const Xk = kk[Ck];
        if ("string" !== typeof Xk) continue;
        const Sk = ko(Ck);
        ek.push(`${Sk}: ${Xk};`)
      }
      return ek.join(" ")
    }
    const gS = /-([a-z])/g,
      NS = /^--[a-zA-Z0-9-]+$/,
      BS = kk => NS.test(kk) ? kk : kk.replace(gS, ((kk, ek) => ek ? ek.toUpperCase() : "")),
      FS = /\B([A-Z])/g,
      ko = kk => kk.replace(FS, "-$1").toLowerCase();
    class eo {
      constructor() {
        wX(this, "parentElement", null), wX(this, "parentNode", null), wX(this, "ownerDocument"), wX(this, "firstChild", null), wX(this, "lastChild", null), wX(this, "previousSibling", null), wX(this, "nextSibling", null), wX(this, "ELEMENT_NODE", 1), wX(this, "TEXT_NODE", 3), wX(this, "nodeType"), wX(this, "nodeName"), wX(this, "RRNodeType")
      }
      get childNodes() {
        const kk = [];
        let ek = this.firstChild;
        for (; ek;) kk.push(ek), ek = ek.nextSibling;
        return kk
      }
      contains(kk) {
        if (!(kk instanceof eo)) return !1;
        if (kk.ownerDocument !== this.ownerDocument) return !1;
        if (kk === this) return !0;
        for (; kk.parentNode;) {
          if (kk.parentNode === this) return !0;
          kk = kk.parentNode
        }
        return !1
      }
      appendChild(kk) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(kk, ek) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(kk) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Co extends eo {
      constructor() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        super(ek), wX(this, "nodeType", 9), wX(this, "nodeName", "#document"), wX(this, "compatMode", "CSS1Compat"), wX(this, "RRNodeType", mS.Document), wX(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((kk => kk.RRNodeType === mS.Element && "HTML" === kk.tagName)) || null
      }
      get body() {
        var kk;
        return (null == (kk = this.documentElement) ? void 0 : kk.childNodes.find((kk => kk.RRNodeType === mS.Element && "BODY" === kk.tagName))) || null
      }
      get head() {
        var kk;
        return (null == (kk = this.documentElement) ? void 0 : kk.childNodes.find((kk => kk.RRNodeType === mS.Element && "HEAD" === kk.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(kk) {
        const ek = kk.RRNodeType;
        if ((ek === mS.Element || ek === mS.DocumentType) && this.childNodes.some((kk => kk.RRNodeType === ek))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ek===mS.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Ck = Yo(this, kk);
        return Ck.parentElement = null, Ck
      }
      insertBefore(kk, ek) {
        const Ck = kk.RRNodeType;
        if ((Ck === mS.Element || Ck === mS.DocumentType) && this.childNodes.some((kk => kk.RRNodeType === Ck))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Ck===mS.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Xk = uo(this, kk, ek);
        return Xk.parentElement = null, Xk
      }
      removeChild(kk) {
        return Ko(this, kk)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(kk) {
        let ek;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === kk ? ek = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === kk && (ek = "-//W3C//DTD HTML 4.0 Transitional//EN"), ek) {
          const kk = this.createDocumentType("html", ek, "");
          this.open(), this.appendChild(kk)
        }
      }
      createDocument(kk, ek, Ck) {
        return new Co
      }
      createDocumentType(kk, ek, Ck) {
        const Xk = new Xo(kk, ek, Ck);
        return Xk.ownerDocument = this, Xk
      }
      createElement(kk) {
        const ek = new So(kk);
        return ek.ownerDocument = this, ek
      }
      createElementNS(kk, ek) {
        return this.createElement(ek)
      }
      createTextNode(kk) {
        const ek = new wo(kk);
        return ek.ownerDocument = this, ek
      }
      createComment(kk) {
        const ek = new io(kk);
        return ek.ownerDocument = this, ek
      }
      createCDATASection(kk) {
        const ek = new Go(kk);
        return ek.ownerDocument = this, ek
      }
      toString() {
        return "RRDocument"
      }
    }
    class Xo extends eo {
      constructor(kk, ek, Ck) {
        super(), wX(this, "nodeType", 10), wX(this, "RRNodeType", mS.DocumentType), wX(this, "name"), wX(this, "publicId"), wX(this, "systemId"), wX(this, "textContent", null), this.name = kk, this.publicId = ek, this.systemId = Ck, this.nodeName = kk
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class So extends eo {
      constructor(kk) {
        super(), wX(this, "nodeType", 1), wX(this, "RRNodeType", mS.Element), wX(this, "tagName"), wX(this, "attributes", {}), wX(this, "shadowRoot", null), wX(this, "scrollLeft"), wX(this, "scrollTop"), this.tagName = kk.toUpperCase(), this.nodeName = kk.toUpperCase()
      }
      get textContent() {
        let kk = "";
        return this.childNodes.forEach((ek => kk += ek.textContent)), kk
      }
      set textContent(kk) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(kk))
      }
      get classList() {
        return new Vo(this.attributes.class, (kk => {
          this.attributes.class = kk
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const kk = this.attributes.style ? function(kk) {
            const ek = {},
              Ck = /:(.+)/;
            return kk.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(kk) {
              if (kk) {
                const Xk = kk.split(Ck);
                Xk.length > 1 && (ek[BS(Xk[0].trim())] = Xk[1].trim())
              }
            })), ek
          }(this.attributes.style) : {},
          ek = /\B([A-Z])/g;
        return kk.setProperty = (Ck, Xk, Sk) => {
          if (ek.test(Ck)) return;
          const Tk = BS(Ck);
          Xk ? kk[Tk] = Xk : delete kk[Tk], "important" === Sk && (kk[Tk] += " !important"), this.attributes.style = OS(kk)
        }, kk.removeProperty = Ck => {
          if (ek.test(Ck)) return "";
          const Xk = BS(Ck),
            Sk = kk[Xk] || "";
          return delete kk[Xk], this.attributes.style = OS(kk), Sk
        }, kk
      }
      getAttribute(kk) {
        return void 0 === this.attributes[kk] ? null : this.attributes[kk]
      }
      setAttribute(kk, ek) {
        this.attributes[kk] = ek
      }
      setAttributeNS(kk, ek, Ck) {
        this.setAttribute(ek, Ck)
      }
      removeAttribute(kk) {
        delete this.attributes[kk]
      }
      appendChild(kk) {
        return Yo(this, kk)
      }
      insertBefore(kk, ek) {
        return uo(this, kk, ek)
      }
      removeChild(kk) {
        return Ko(this, kk)
      }
      attachShadow(kk) {
        const ek = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = ek, ek
      }
      dispatchEvent(kk) {
        return !0
      }
      toString() {
        let kk = "";
        for (const ek in this.attributes) kk += `${ek}="${this.attributes[ek]}" `;
        return `${this.tagName} ${kk}`
      }
    }
    class oo extends So {
      constructor() {
        super(...arguments), wX(this, "currentTime"), wX(this, "volume"), wX(this, "paused"), wX(this, "muted"), wX(this, "playbackRate"), wX(this, "loop")
      }
      attachShadow(kk) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class To extends So {
      constructor() {
        super(...arguments), wX(this, "tagName", "DIALOG"), wX(this, "nodeName", "DIALOG")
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
    class wo extends eo {
      constructor(kk) {
        super(), wX(this, "nodeType", 3), wX(this, "nodeName", "#text"), wX(this, "RRNodeType", mS.Text), wX(this, "data"), this.data = kk
      }
      get textContent() {
        return this.data
      }
      set textContent(kk) {
        this.data = kk
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class io extends eo {
      constructor(kk) {
        super(), wX(this, "nodeType", 8), wX(this, "nodeName", "#comment"), wX(this, "RRNodeType", mS.Comment), wX(this, "data"), this.data = kk
      }
      get textContent() {
        return this.data
      }
      set textContent(kk) {
        this.data = kk
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Go extends eo {
      constructor(kk) {
        super(), wX(this, "nodeName", "#cdata-section"), wX(this, "nodeType", 4), wX(this, "RRNodeType", mS.CDATA), wX(this, "data"), this.data = kk
      }
      get textContent() {
        return this.data
      }
      set textContent(kk) {
        this.data = kk
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Vo {
      constructor(kk, ek) {
        var Ck = this;
        if (wX(this, "onChange"), wX(this, "classes", []), wX(this, "add", (function() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            for (const Sk of ek) {
              const kk = String(Sk);
              Ck.classes.indexOf(kk) >= 0 || Ck.classes.push(kk)
            }
            Ck.onChange && Ck.onChange(Ck.classes.join(" "))
          })), wX(this, "remove", (function() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            Ck.classes = Ck.classes.filter((kk => -1 === ek.indexOf(kk))), Ck.onChange && Ck.onChange(Ck.classes.join(" "))
          })), kk) {
          const ek = kk.trim().split(/\s+/);
          this.classes.push(...ek)
        }
        this.onChange = ek
      }
    }

    function Yo(kk, ek) {
      return ek.parentNode && ek.parentNode.removeChild(ek), kk.lastChild ? (kk.lastChild.nextSibling = ek, ek.previousSibling = kk.lastChild) : (kk.firstChild = ek, ek.previousSibling = null), kk.lastChild = ek, ek.nextSibling = null, ek.parentNode = kk, ek.parentElement = kk, ek.ownerDocument = kk.ownerDocument, ek
    }

    function uo(kk, ek, Ck) {
      if (!Ck) return Yo(kk, ek);
      if (Ck.parentNode !== kk) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return ek === Ck || (ek.parentNode && ek.parentNode.removeChild(ek), ek.previousSibling = Ck.previousSibling, Ck.previousSibling = ek, ek.nextSibling = Ck, ek.previousSibling ? ek.previousSibling.nextSibling = ek : kk.firstChild = ek, ek.parentElement = kk, ek.parentNode = kk, ek.ownerDocument = kk.ownerDocument), ek
    }

    function Ko(kk, ek) {
      if (ek.parentNode !== kk) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return ek.previousSibling ? ek.previousSibling.nextSibling = ek.nextSibling : kk.firstChild = ek.nextSibling, ek.nextSibling ? ek.nextSibling.previousSibling = ek.previousSibling : kk.lastChild = ek.previousSibling, ek.previousSibling = null, ek.nextSibling = null, ek.parentElement = null, ek.parentNode = null, ek
    }
    var Qo = (kk => (kk[kk.PLACEHOLDER = 0] = "PLACEHOLDER", kk[kk.ELEMENT_NODE = 1] = "ELEMENT_NODE", kk[kk.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", kk[kk.TEXT_NODE = 3] = "TEXT_NODE", kk[kk.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", kk[kk.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", kk[kk.ENTITY_NODE = 6] = "ENTITY_NODE", kk[kk.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", kk[kk.COMMENT_NODE = 8] = "COMMENT_NODE", kk[kk.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", kk[kk.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", kk[kk.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", kk))(Qo || {});
    const Jo = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Po = {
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
    let xo = null;

    function co(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ek.mirror || ek.ownerDocument.mirror;
      kk = function(kk, ek, Ck, Xk) {
          var Sk;
          Ck.afterAppend && !xo && (xo = new WeakSet, setTimeout((() => {
            xo = null
          }), 0));
          if (!Uo(kk, ek)) {
            const Tk = yo(ek, Ck.mirror, Xk);
            null == (Sk = kk.parentNode) || Sk.replaceChild(Tk, kk), kk = Tk
          }
          switch (ek.RRNodeType) {
            case mS.Document:
              if (!Ro(kk, ek, Ck.mirror, Xk)) {
                const Sk = Xk.getMeta(ek);
                Sk && (Ck.mirror.removeNodeFromMap(kk), kk.close(), kk.open(), Ck.mirror.add(kk, Sk), null == xo || xo.add(kk))
              }
              break;
            case mS.Element: {
              const Sk = kk,
                Tk = ek;
              switch (Tk.tagName) {
                case "IFRAME": {
                  const Sk = kk.contentDocument;
                  if (!Sk) break;
                  co(Sk, ek.contentDocument, Ck, Xk);
                  break
                }
              }
              Tk.shadowRoot && (Sk.shadowRoot || Sk.attachShadow({
                  mode: "open"
                }), Ao(Sk.shadowRoot, Tk.shadowRoot, Ck, Xk)),
                function(kk, ek, Ck) {
                  const Xk = kk.attributes,
                    Sk = ek.attributes;
                  for (const wk in Sk) {
                    const Xk = Sk[wk],
                      ik = Ck.getMeta(ek);
                    if ((null == ik ? void 0 : ik.isSVG) && Jo[wk]) kk.setAttributeNS(Jo[wk], wk, Xk);
                    else if ("CANVAS" === ek.tagName && "rr_dataURL" === wk) {
                      const ek = document.createElement("img");
                      ek.src = Xk, ek.onload = () => {
                        const Ck = kk.getContext("2d");
                        Ck && Ck.drawImage(ek, 0, 0, ek.width, ek.height)
                      }
                    } else {
                      if ("IFRAME" === ek.tagName && "srcdoc" === wk) continue;
                      try {
                        kk.setAttribute(wk, Xk)
                      } catch (Tk) {
                        console.warn(Tk)
                      }
                    }
                  }
                  for (const {
                      name: wk
                    }
                    of Array.from(Xk)) wk in Sk || kk.removeAttribute(wk);
                  ek.scrollLeft && (kk.scrollLeft = ek.scrollLeft), ek.scrollTop && (kk.scrollTop = ek.scrollTop)
                }(Sk, Tk, Xk);
              break
            }
          }
          return kk
        }(kk, ek, Ck, Xk), Ao(kk, ek, Ck, Xk),
        function(kk, ek, Ck) {
          var Xk;
          switch (ek.RRNodeType) {
            case mS.Document: {
              const kk = ek.scrollData;
              kk && Ck.applyScroll(kk, !0);
              break
            }
            case mS.Element: {
              const Xk = kk,
                Tk = ek;
              switch (Tk.scrollData && Ck.applyScroll(Tk.scrollData, !0), Tk.inputData && Ck.applyInput(Tk.inputData), Tk.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const ek = kk,
                    Ck = Tk;
                  void 0 !== Ck.paused && (Ck.paused ? ek.pause() : ek.play()), void 0 !== Ck.muted && (ek.muted = Ck.muted), void 0 !== Ck.volume && (ek.volume = Ck.volume), void 0 !== Ck.currentTime && (ek.currentTime = Ck.currentTime), void 0 !== Ck.playbackRate && (ek.playbackRate = Ck.playbackRate), void 0 !== Ck.loop && (ek.loop = Ck.loop);
                  break
                }
                case "CANVAS": {
                  const Sk = ek;
                  if (null !== Sk.rr_dataURL) {
                    const kk = document.createElement("img");
                    kk.onload = () => {
                      const ek = Xk.getContext("2d");
                      ek && ek.drawImage(kk, 0, 0, kk.width, kk.height)
                    }, kk.src = Sk.rr_dataURL
                  }
                  Sk.canvasMutations.forEach((ek => Ck.applyCanvas(ek.event, ek.mutation, kk)));
                  break
                }
                case "STYLE": {
                  const kk = Xk.sheet;
                  kk && ek.rules.forEach((ek => Ck.applyStyleSheetMutation(ek, kk)));
                  break
                }
                case "DIALOG": {
                  const kk = Xk,
                    ek = Tk,
                    Ck = kk.open,
                    wk = kk.matches("dialog:modal"),
                    ik = ek.open,
                    Gk = ek.isModal,
                    Vk = wk !== Gk,
                    Yk = Ck !== ik;
                  if ((Vk || Ck && Yk) && kk.close(), ik && (Yk || Vk)) try {
                    Gk ? kk.showModal() : kk.show()
                  } catch (Sk) {
                    console.warn(Sk)
                  }
                  break
                }
              }
              break
            }
            case mS.Text:
            case mS.Comment:
            case mS.CDATA:
              kk.textContent !== ek.data && (kk.textContent = ek.data)
          }(null == xo ? void 0 : xo.has(kk)) && (xo.delete(kk), null == (Xk = Ck.afterAppend) || Xk.call(Ck, kk, Ck.mirror.getId(kk)))
        }(kk, ek, Ck)
    }

    function Ao(kk, ek, Ck, Xk) {
      const Sk = Array.from(kk.childNodes),
        Tk = ek.childNodes;
      if (0 === Sk.length && 0 === Tk.length) return;
      let wk, ik, Gk = 0,
        Vk = Sk.length - 1,
        Yk = 0,
        dk = Tk.length - 1,
        uk = Sk[Gk],
        Kk = Sk[Vk],
        Qk = Tk[Yk],
        Jk = Tk[dk];
      for (; Gk <= Vk && Yk <= dk;)
        if (void 0 === uk) uk = Sk[++Gk];
        else if (void 0 === Kk) Kk = Sk[--Vk];
      else if (Ro(uk, Qk, Ck.mirror, Xk)) uk = Sk[++Gk], Qk = Tk[++Yk];
      else if (Ro(Kk, Jk, Ck.mirror, Xk)) Kk = Sk[--Vk], Jk = Tk[--dk];
      else if (Ro(uk, Jk, Ck.mirror, Xk)) {
        try {
          kk.insertBefore(uk, Kk.nextSibling)
        } catch (ck) {
          console.warn(ck)
        }
        uk = Sk[++Gk], Jk = Tk[--dk]
      } else if (Ro(Kk, Qk, Ck.mirror, Xk)) {
        try {
          kk.insertBefore(Kk, uk)
        } catch (ck) {
          console.warn(ck)
        }
        Kk = Sk[--Vk], Qk = Tk[++Yk]
      } else {
        if (!wk) {
          wk = {};
          for (let kk = Gk; kk <= Vk; kk++) {
            const ek = Sk[kk];
            ek && Ck.mirror.hasNode(ek) && (wk[Ck.mirror.getId(ek)] = kk)
          }
        }
        ik = wk[Xk.getId(Qk)];
        const ek = Sk[ik];
        if (void 0 !== ik && ek && Ro(ek, Qk, Ck.mirror, Xk)) {
          try {
            kk.insertBefore(ek, uk)
          } catch (ck) {
            console.warn(ck)
          }
          Sk[ik] = void 0
        } else {
          const ek = yo(Qk, Ck.mirror, Xk);
          "#document" === kk.nodeName && uk && (ek.nodeType === ek.DOCUMENT_TYPE_NODE && uk.nodeType === uk.DOCUMENT_TYPE_NODE || ek.nodeType === ek.ELEMENT_NODE && uk.nodeType === uk.ELEMENT_NODE) && (kk.removeChild(uk), Ck.mirror.removeNodeFromMap(uk), uk = Sk[++Gk]);
          try {
            kk.insertBefore(ek, uk || null)
          } catch (ck) {
            console.warn(ck)
          }
        }
        Qk = Tk[++Yk]
      }
      if (Gk > Vk) {
        const ek = Tk[dk + 1];
        let Sk = null;
        for (ek && (Sk = Ck.mirror.getNode(Xk.getId(ek))); Yk <= dk; ++Yk) {
          const ek = yo(Tk[Yk], Ck.mirror, Xk);
          try {
            kk.insertBefore(ek, Sk)
          } catch (ck) {
            console.warn(ck)
          }
        }
      } else if (Yk > dk)
        for (; Gk <= Vk; Gk++) {
          const ek = Sk[Gk];
          if (ek && ek.parentNode === kk) try {
            kk.removeChild(ek), Ck.mirror.removeNodeFromMap(ek)
          } catch (ck) {
            console.warn(ck)
          }
        }
      let Pk = kk.firstChild,
        xk = ek.firstChild;
      for (; null !== Pk && null !== xk;) co(Pk, xk, Ck, Xk), Pk = Pk.nextSibling, xk = xk.nextSibling
    }

    function yo(kk, ek, Ck) {
      const Xk = Ck.getId(kk),
        Sk = Ck.getMeta(kk);
      let Tk = null;
      if (Xk > -1 && (Tk = ek.getNode(Xk)), null !== Tk && Uo(Tk, kk)) return Tk;
      switch (kk.RRNodeType) {
        case mS.Document:
          Tk = new Document;
          break;
        case mS.DocumentType:
          Tk = document.implementation.createDocumentType(kk.name, kk.publicId, kk.systemId);
          break;
        case mS.Element: {
          let ek = kk.tagName.toLowerCase();
          ek = Po[ek] || ek, Tk = Sk && "isSVG" in Sk && (null == Sk ? void 0 : Sk.isSVG) ? document.createElementNS(Jo.svg, ek) : document.createElement(kk.tagName);
          break
        }
        case mS.Text:
          Tk = document.createTextNode(kk.data);
          break;
        case mS.Comment:
          Tk = document.createComment(kk.data);
          break;
        case mS.CDATA:
          Tk = document.createCDATASection(kk.data)
      }
      Sk && ek.add(Tk, {
        ...Sk
      });
      try {
        null == xo || xo.add(Tk)
      } catch (wk) {}
      return Tk
    }

    function Uo(kk, ek) {
      return kk.nodeType === ek.nodeType && (kk.nodeType !== kk.ELEMENT_NODE || kk.tagName.toUpperCase() === ek.tagName)
    }

    function Ro(kk, ek, Ck, Xk) {
      const Sk = Ck.getId(kk),
        Tk = Xk.getId(ek);
      return -1 !== Sk && Sk === Tk && Uo(kk, ek)
    }
    class po extends Co {
      constructor(kk) {
        super(), wX(this, "UNSERIALIZED_STARTING_ID", -2), wX(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), wX(this, "mirror", new Do), wX(this, "scrollData", null), kk && (this.mirror = kk)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(kk, ek, Ck) {
        return new po
      }
      createDocumentType(kk, ek, Ck) {
        const Xk = new no(kk, ek, Ck);
        return Xk.ownerDocument = this, Xk
      }
      createElement(kk) {
        const ek = kk.toUpperCase();
        let Ck;
        switch (ek) {
          case "AUDIO":
          case "VIDEO":
            Ck = new Zo(ek);
            break;
          case "IFRAME":
            Ck = new ro(ek, this.mirror);
            break;
          case "CANVAS":
            Ck = new qo(ek);
            break;
          case "STYLE":
            Ck = new bo(ek);
            break;
          case "DIALOG":
            Ck = new ao(ek);
            break;
          default:
            Ck = new fo(ek)
        }
        return Ck.ownerDocument = this, Ck
      }
      createComment(kk) {
        const ek = new jo(kk);
        return ek.ownerDocument = this, ek
      }
      createCDATASection(kk) {
        const ek = new Lo(kk);
        return ek.ownerDocument = this, ek
      }
      createTextNode(kk) {
        const ek = new Mo(kk);
        return ek.ownerDocument = this, ek
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const no = Xo;
    class fo extends So {
      constructor() {
        super(...arguments), wX(this, "inputData", null), wX(this, "scrollData", null)
      }
    }
    class Zo extends oo {}
    class ao extends To {}
    class qo extends fo {
      constructor() {
        super(...arguments), wX(this, "rr_dataURL", null), wX(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class bo extends fo {
      constructor() {
        super(...arguments), wX(this, "rules", [])
      }
    }
    class ro extends fo {
      constructor(kk, ek) {
        super(kk), wX(this, "contentDocument", new po), this.contentDocument.mirror = ek
      }
    }
    const Mo = wo,
      jo = io,
      Lo = Go;

    function zo(kk, ek, Ck, Xk) {
      let Sk;
      switch (kk.nodeType) {
        case Qo.DOCUMENT_NODE:
          Xk && "IFRAME" === Xk.nodeName ? Sk = Xk.contentDocument : (Sk = ek, Sk.compatMode = kk.compatMode);
          break;
        case Qo.DOCUMENT_TYPE_NODE: {
          const Ck = kk;
          Sk = ek.createDocumentType(Ck.name, Ck.publicId, Ck.systemId);
          break
        }
        case Qo.ELEMENT_NODE: {
          const Ck = kk,
            Xk = (Tk = Ck) instanceof HTMLFormElement ? "FORM" : Tk.tagName.toUpperCase();
          Sk = ek.createElement(Xk);
          const wk = Sk;
          for (const {
              name: kk,
              value: ek
            }
            of Array.from(Ck.attributes)) wk.attributes[kk] = ek;
          Ck.scrollLeft && (wk.scrollLeft = Ck.scrollLeft), Ck.scrollTop && (wk.scrollTop = Ck.scrollTop);
          break
        }
        case Qo.TEXT_NODE:
          Sk = ek.createTextNode(kk.textContent || "");
          break;
        case Qo.CDATA_SECTION_NODE:
          Sk = ek.createCDATASection(kk.data);
          break;
        case Qo.COMMENT_NODE:
          Sk = ek.createComment(kk.textContent || "");
          break;
        case Qo.DOCUMENT_FRAGMENT_NODE:
          Sk = Xk.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Tk;
      let wk = Ck.getMeta(kk);
      return ek instanceof po && (wk || (wk = Eo(Sk, ek.unserializedId), Ck.add(kk, wk)), ek.mirror.add(Sk, {
        ...wk
      })), Sk
    }

    function ho(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new VX,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new po;
      return function kk(Xk, Sk) {
        const Tk = zo(Xk, Ck, ek, Sk);
        if (null !== Tk)
          if ("IFRAME" !== (null == Sk ? void 0 : Sk.nodeName) && Xk.nodeType !== Qo.DOCUMENT_FRAGMENT_NODE && (null == Sk || Sk.appendChild(Tk), Tk.parentNode = Sk, Tk.parentElement = Sk), "IFRAME" === Xk.nodeName) {
            const ek = Xk.contentDocument;
            ek && kk(ek, Tk)
          } else Xk.nodeType !== Qo.DOCUMENT_NODE && Xk.nodeType !== Qo.ELEMENT_NODE && Xk.nodeType !== Qo.DOCUMENT_FRAGMENT_NODE || (Xk.nodeType === Qo.ELEMENT_NODE && Xk.shadowRoot && kk(Xk.shadowRoot, Tk), Xk.childNodes.forEach((ek => kk(ek, Tk))))
      }(kk, null), Ck
    }
    class Do {
      constructor() {
        wX(this, "idNodeMap", new Map), wX(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var ek;
        if (!kk) return -1;
        return (null == (ek = this.getMeta(kk)) ? void 0 : ek.id) ?? -1
      }
      getNode(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const ek = this.getId(kk);
        this.idNodeMap.delete(ek), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, ek) {
        const Ck = ek.id;
        this.idNodeMap.set(Ck, kk), this.nodeMetaMap.set(kk, ek)
      }
      replace(kk, ek) {
        const Ck = this.getNode(kk);
        if (Ck) {
          const kk = this.nodeMetaMap.get(Ck);
          kk && this.nodeMetaMap.set(ek, kk)
        }
        this.idNodeMap.set(kk, ek)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Eo(kk, ek) {
      switch (kk.RRNodeType) {
        case mS.Document:
          return {
            id: ek, type: kk.RRNodeType, childNodes: []
          };
        case mS.DocumentType: {
          const Ck = kk;
          return {
            id: ek,
            type: kk.RRNodeType,
            name: Ck.name,
            publicId: Ck.publicId,
            systemId: Ck.systemId
          }
        }
        case mS.Element:
          return {
            id: ek, type: kk.RRNodeType, tagName: kk.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case mS.Text:
        case mS.Comment:
          return {
            id: ek, type: kk.RRNodeType, textContent: kk.textContent || ""
          };
        case mS.CDATA:
          return {
            id: ek, type: kk.RRNodeType, textContent: ""
          }
      }
    }
    const so = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Io = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      to = {},
      Wo = {};

    function Ho(kk) {
      if (to[kk]) return to[kk];
      const ek = globalThis[kk],
        Ck = ek.prototype,
        Xk = kk in so ? so[kk] : void 0,
        Sk = Boolean(Xk && Xk.every((kk => {
          var ek, Xk;
          return Boolean(null == (Xk = null == (ek = Object.getOwnPropertyDescriptor(Ck, kk)) ? void 0 : ek.get) ? void 0 : Xk.toString().includes("[native code]"))
        }))),
        Tk = kk in Io ? Io[kk] : void 0,
        wk = Boolean(Tk && Tk.every((kk => {
          var ek;
          return "function" === typeof Ck[kk] && (null == (ek = Ck[kk]) ? void 0 : ek.toString().includes("[native code]"))
        })));
      if (Sk && wk && !globalThis.Zone) return to[kk] = ek.prototype, ek.prototype;
      try {
        const Xk = document.createElement("iframe");
        Xk.style.display = "none", document.body.appendChild(Xk);
        const Sk = Xk.contentWindow;
        if (!Sk) return ek.prototype;
        const Tk = Sk[kk].prototype;
        if (!Tk) return Xk.remove(), Ck;
        const wk = navigator.userAgent;
        return wk.includes("Safari") && !wk.includes("Chrome") ? (Xk.classList.add("rr-block"), Xk.setAttribute("__rrwebUntaintedMutationObserver", ""), Wo[kk] = () => Xk.remove()) : Xk.remove(), to[kk] = Tk
      } catch {
        return Ck
      }
    }
    const vo = {};

    function mo(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = null == (Xk = vo[kk]) ? void 0 : Xk[Ck];
      if (Tk) return Tk.call(ek);
      const wk = Ho(kk),
        ik = null == (Sk = Object.getOwnPropertyDescriptor(wk, Ck)) ? void 0 : Sk.get;
      return ik ? ((vo[kk] || (vo[kk] = {}))[Ck] = ik, ik.call(ek)) : ek[Ck]
    }
    const Oo = {};

    function go(kk, ek, Ck) {
      const Xk = `${kk}.${String(Ck)}`;
      if (Oo[Xk]) return Oo[Xk].bind(ek);
      const Sk = Ho(kk)[Ck];
      return "function" !== typeof Sk ? ek[Ck] : (Oo[Xk] = Sk, Sk.bind(ek))
    }

    function No() {
      return [Ho("MutationObserver").constructor, Wo.MutationObserver ?? (() => {})]
    }
    let Bo = Date.now;

    function Fo(kk, ek, Ck) {
      try {
        if (!(ek in kk)) return () => {};
        const Xk = kk[ek],
          Sk = Ck(Xk);
        return "function" === typeof Sk && (Sk.prototype = Sk.prototype || {}, Object.defineProperties(Sk, {
          __rrweb_original__: {
            enumerable: !1,
            value: Xk
          }
        })), kk[ek] = Sk, () => {
          kk[ek] = Xk
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Bo = () => (new Date).getTime());
    const kT = {
      ownerDocument: function(kk) {
        return mo("Node", kk, "ownerDocument")
      },
      childNodes: function(kk) {
        return mo("Node", kk, "childNodes")
      },
      parentNode: function(kk) {
        return mo("Node", kk, "parentNode")
      },
      parentElement: function(kk) {
        return mo("Node", kk, "parentElement")
      },
      textContent: function(kk) {
        return mo("Node", kk, "textContent")
      },
      firstChild: function(kk) {
        return mo("Node", kk, "firstChild")
      },
      lastChild: function(kk) {
        return mo("Node", kk, "lastChild")
      },
      nextSibling: function(kk) {
        return mo("Node", kk, "nextSibling")
      },
      previousSibling: function(kk) {
        return mo("Node", kk, "previousSibling")
      },
      contains: function(kk, ek) {
        return go("Node", kk, "contains")(ek)
      },
      getRootNode: function(kk) {
        return go("Node", kk, "getRootNode")()
      },
      host: function(kk) {
        return kk && "host" in kk ? mo("ShadowRoot", kk, "host") : null
      },
      styleSheets: function(kk) {
        return kk.styleSheets
      },
      shadowRoot: function(kk) {
        return kk && "shadowRoot" in kk ? mo("Element", kk, "shadowRoot") : null
      },
      querySelector: function(kk, ek) {
        return mo("Element", kk, "querySelector")(ek)
      },
      querySelectorAll: function(kk, ek) {
        return mo("Element", kk, "querySelectorAll")(ek)
      },
      nowTimestamp: Bo,
      mutationObserverCtor: No,
      patch: Fo
    };

    function eT(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Xk = {
        capture: !0,
        passive: !0
      };
      return Ck.addEventListener(kk, ek, Xk), () => Ck.removeEventListener(kk, ek, Xk)
    }
    const CT = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let XT = {
      map: {},
      getId: () => (console.error(CT), -1),
      getNode: () => (console.error(CT), null),
      removeNodeFromMap() {
        console.error(CT)
      },
      has: () => (console.error(CT), !1),
      reset() {
        console.error(CT)
      }
    };

    function ST(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Xk = null,
        Sk = 0;
      return function() {
        for (var Tk = arguments.length, wk = new Array(Tk), ik = 0; ik < Tk; ik++) wk[ik] = arguments[ik];
        const Gk = Date.now();
        Sk || !1 !== Ck.leading || (Sk = Gk);
        const Vk = ek - (Gk - Sk),
          Yk = this;
        Vk <= 0 || Vk > ek ? (Xk && (clearTimeout(Xk), Xk = null), Sk = Gk, kk.apply(Yk, wk)) : Xk || !1 === Ck.trailing || (Xk = setTimeout((() => {
          Sk = !1 === Ck.leading ? 0 : Date.now(), Xk = null, kk.apply(Yk, wk)
        }), Vk))
      }
    }

    function oT(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Tk = Sk.Object.getOwnPropertyDescriptor(kk, ek);
      return Sk.Object.defineProperty(kk, ek, Xk ? Ck : {
        set(kk) {
          setTimeout((() => {
            Ck.set.call(this, kk)
          }), 0), Tk && Tk.set && Tk.set.call(this, kk)
        }
      }), () => oT(kk, ek, Tk || {}, !0)
    }

    function TT(kk) {
      var ek, Ck, Xk, Sk;
      const Tk = kk.document;
      return {
        left: Tk.scrollingElement ? Tk.scrollingElement.scrollLeft : void 0 !== kk.pageXOffset ? kk.pageXOffset : Tk.documentElement.scrollLeft || (null == Tk ? void 0 : Tk.body) && (null == (ek = kT.parentElement(Tk.body)) ? void 0 : ek.scrollLeft) || (null == (Ck = null == Tk ? void 0 : Tk.body) ? void 0 : Ck.scrollLeft) || 0,
        top: Tk.scrollingElement ? Tk.scrollingElement.scrollTop : void 0 !== kk.pageYOffset ? kk.pageYOffset : (null == Tk ? void 0 : Tk.documentElement.scrollTop) || (null == Tk ? void 0 : Tk.body) && (null == (Xk = kT.parentElement(Tk.body)) ? void 0 : Xk.scrollTop) || (null == (Sk = null == Tk ? void 0 : Tk.body) ? void 0 : Sk.scrollTop) || 0
      }
    }

    function wT() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function iT() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function GT(kk) {
      if (!kk) return null;
      return kk.nodeType === kk.ELEMENT_NODE ? kk : kT.parentElement(kk)
    }

    function VT(kk, ek, Ck, Xk) {
      if (!kk) return !1;
      const Sk = GT(kk);
      if (!Sk) return !1;
      try {
        if ("string" === typeof ek) {
          if (Sk.classList.contains(ek)) return !0;
          if (Xk && null !== Sk.closest("." + ek)) return !0
        } else if (Se(Sk, ek, Xk)) return !0
      } catch (Tk) {}
      if (Ck) {
        if (Sk.matches(Ck)) return !0;
        if (Xk && null !== Sk.closest(Ck)) return !0
      }
      return !1
    }

    function YT(kk, ek) {
      return -1 !== ek.getId(kk)
    }

    function dT(kk, ek, Ck) {
      return !("TITLE" !== kk.tagName || !Ck.headTitleMutations) || -2 === ek.getId(kk)
    }

    function uT(kk, ek) {
      if (Uk(kk)) return !1;
      const Ck = ek.getId(kk);
      if (!ek.has(Ck)) return !0;
      const Xk = kT.parentNode(kk);
      return (!Xk || Xk.nodeType !== kk.DOCUMENT_NODE) && (!Xk || uT(Xk, ek))
    }

    function KT(kk) {
      return Boolean(kk.changedTouches)
    }

    function QT() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in kk && !kk.NodeList.prototype.forEach && (kk.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in kk && !kk.DOMTokenList.prototype.forEach && (kk.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function JT(kk) {
      const ek = {},
        Ck = (kk, Ck) => {
          const Xk = {
            value: kk,
            parent: Ck,
            children: []
          };
          return ek[kk.node.id] = Xk, Xk
        },
        Xk = [];
      for (const Sk of kk) {
        const {
          nextId: kk,
          parentId: Tk
        } = Sk;
        if (kk && kk in ek) {
          const Tk = ek[kk];
          if (Tk.parent) {
            const kk = Tk.parent.children.indexOf(Tk);
            Tk.parent.children.splice(kk, 0, Ck(Sk, Tk.parent))
          } else {
            const kk = Xk.indexOf(Tk);
            Xk.splice(kk, 0, Ck(Sk, null))
          }
        } else if (Tk in ek) {
          const kk = ek[Tk];
          kk.children.push(Ck(Sk, kk))
        } else Xk.push(Ck(Sk, null))
      }
      return Xk
    }

    function PT(kk, ek) {
      ek(kk.value);
      for (let Ck = kk.children.length - 1; Ck >= 0; Ck--) PT(kk.children[Ck], ek)
    }

    function xT(kk, ek) {
      return Boolean("IFRAME" === kk.nodeName && ek.getMeta(kk))
    }

    function cT(kk, ek) {
      return Boolean("LINK" === kk.nodeName && kk.nodeType === kk.ELEMENT_NODE && kk.getAttribute && "stylesheet" === kk.getAttribute("rel") && ek.getMeta(kk))
    }

    function AT(kk, ek) {
      var Ck, Xk;
      const Sk = null == (Xk = null == (Ck = kk.ownerDocument) ? void 0 : Ck.defaultView) ? void 0 : Xk.frameElement;
      if (!Sk || Sk === ek) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Tk = Sk.getBoundingClientRect(),
        wk = AT(Sk, ek),
        ik = Tk.height / Sk.clientHeight;
      return {
        x: Tk.x * wk.relativeScale + wk.x,
        y: Tk.y * wk.relativeScale + wk.y,
        relativeScale: ik,
        absoluteScale: wk.absoluteScale * ik
      }
    }

    function yT(kk) {
      return !!kk && (kk instanceof eo && "shadowRoot" in kk ? Boolean(kk.shadowRoot) : Boolean(kT.shadowRoot(kk)))
    }

    function UT(kk, ek) {
      const Ck = null == kk ? void 0 : kk[ek[0]];
      return Ck ? 1 === ek.length ? Ck : UT(Ck.cssRules, ek.slice(1)) : null
    }

    function RT(kk) {
      const ek = [...kk],
        Ck = ek.pop();
      return {
        positions: ek,
        index: Ck
      }
    }

    function lT(kk) {
      const ek = new Set,
        Ck = [];
      for (let Xk = kk.length; Xk--;) {
        const Sk = kk[Xk];
        ek.has(Sk.id) || (Ck.push(Sk), ek.add(Sk.id))
      }
      return Ck
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (XT = new Proxy(XT, {
      get: (kk, ek, Ck) => ("map" === ek && console.error(CT), Reflect.get(kk, ek, Ck))
    }));
    class pT {
      constructor() {
        Tk(this, "id", 1), Tk(this, "styleIDMap", new WeakMap), Tk(this, "idStyleMap", new Map)
      }
      getId(kk) {
        return this.styleIDMap.get(kk) ?? -1
      }
      has(kk) {
        return this.styleIDMap.has(kk)
      }
      add(kk, ek) {
        if (this.has(kk)) return this.getId(kk);
        let Ck;
        return Ck = void 0 === ek ? this.id++ : ek, this.styleIDMap.set(kk, Ck), this.idStyleMap.set(Ck, kk), Ck
      }
      getStyle(kk) {
        return this.idStyleMap.get(kk) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function nT(kk) {
      var ek;
      let Ck = null;
      return "getRootNode" in kk && (null == (ek = kT.getRootNode(kk)) ? void 0 : ek.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && kT.host(kT.getRootNode(kk)) && (Ck = kT.host(kT.getRootNode(kk))), Ck
    }

    function fT(kk) {
      let ek, Ck = kk;
      for (; ek = nT(Ck);) Ck = ek;
      return Ck
    }

    function ZT(kk) {
      const ek = kT.ownerDocument(kk);
      if (!ek) return !1;
      const Ck = fT(kk);
      return kT.contains(ek, Ck)
    }

    function aT(kk) {
      const ek = kT.ownerDocument(kk);
      return !!ek && (kT.contains(ek, kk) || ZT(kk))
    }
    Symbol.toStringTag;
    var qT = (kk => (kk[kk.DomContentLoaded = 0] = "DomContentLoaded", kk[kk.Load = 1] = "Load", kk[kk.FullSnapshot = 2] = "FullSnapshot", kk[kk.IncrementalSnapshot = 3] = "IncrementalSnapshot", kk[kk.Meta = 4] = "Meta", kk[kk.Custom = 5] = "Custom", kk[kk.Plugin = 6] = "Plugin", kk[kk.Asset = 7] = "Asset", kk))(qT || {}),
      bT = (kk => (kk[kk.Mutation = 0] = "Mutation", kk[kk.MouseMove = 1] = "MouseMove", kk[kk.MouseInteraction = 2] = "MouseInteraction", kk[kk.Scroll = 3] = "Scroll", kk[kk.ViewportResize = 4] = "ViewportResize", kk[kk.Input = 5] = "Input", kk[kk.TouchMove = 6] = "TouchMove", kk[kk.MediaInteraction = 7] = "MediaInteraction", kk[kk.StyleSheetRule = 8] = "StyleSheetRule", kk[kk.CanvasMutation = 9] = "CanvasMutation", kk[kk.Font = 10] = "Font", kk[kk.Log = 11] = "Log", kk[kk.Drag = 12] = "Drag", kk[kk.StyleDeclaration = 13] = "StyleDeclaration", kk[kk.Selection = 14] = "Selection", kk[kk.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", kk[kk.CustomElement = 16] = "CustomElement", kk))(bT || {}),
      rT = (kk => (kk[kk.MouseUp = 0] = "MouseUp", kk[kk.MouseDown = 1] = "MouseDown", kk[kk.Click = 2] = "Click", kk[kk.ContextMenu = 3] = "ContextMenu", kk[kk.DblClick = 4] = "DblClick", kk[kk.Focus = 5] = "Focus", kk[kk.Blur = 6] = "Blur", kk[kk.TouchStart = 7] = "TouchStart", kk[kk.TouchMove_Departed = 8] = "TouchMove_Departed", kk[kk.TouchEnd = 9] = "TouchEnd", kk[kk.TouchCancel = 10] = "TouchCancel", kk))(rT || {}),
      MT = (kk => (kk[kk.Mouse = 0] = "Mouse", kk[kk.Pen = 1] = "Pen", kk[kk.Touch = 2] = "Touch", kk))(MT || {}),
      jT = (kk => (kk[kk["2D"] = 0] = "2D", kk[kk.WebGL = 1] = "WebGL", kk[kk.WebGL2 = 2] = "WebGL2", kk))(jT || {}),
      LT = (kk => (kk[kk.Play = 0] = "Play", kk[kk.Pause = 1] = "Pause", kk[kk.Seeked = 2] = "Seeked", kk[kk.VolumeChange = 3] = "VolumeChange", kk[kk.RateChange = 4] = "RateChange", kk))(LT || {}),
      zT = (kk => (kk.Start = "start", kk.Pause = "pause", kk.Resume = "resume", kk.Resize = "resize", kk.Finish = "finish", kk.FullsnapshotRebuilded = "fullsnapshot-rebuilded", kk.LoadStylesheetStart = "load-stylesheet-start", kk.LoadStylesheetEnd = "load-stylesheet-end", kk.SkipStart = "skip-start", kk.SkipEnd = "skip-end", kk.MouseInteraction = "mouse-interaction", kk.EventCast = "event-cast", kk.CustomEvent = "custom-event", kk.Flush = "flush", kk.StateChange = "state-change", kk.PlayBack = "play-back", kk.Destroy = "destroy", kk))(zT || {}),
      hT = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(hT || {});
    const DT = (kk, ek) => `${kk}@${ek}`;
    class ET {
      constructor() {
        Tk(this, "frozen", !1), Tk(this, "locked", !1), Tk(this, "texts", []), Tk(this, "attributes", []), Tk(this, "attributeMap", new WeakMap), Tk(this, "removes", []), Tk(this, "mapRemoves", []), Tk(this, "movedMap", {}), Tk(this, "addedSet", new Set), Tk(this, "movedSet", new Set), Tk(this, "droppedSet", new Set), Tk(this, "removesSubTreeCache", new Set), Tk(this, "mutationCb"), Tk(this, "blockClass"), Tk(this, "blockSelector"), Tk(this, "maskTextClass"), Tk(this, "maskTextSelector"), Tk(this, "inlineStylesheet"), Tk(this, "maskInputOptions"), Tk(this, "maskTextFn"), Tk(this, "maskInputFn"), Tk(this, "keepIframeSrcFn"), Tk(this, "recordCanvas"), Tk(this, "inlineImages"), Tk(this, "slimDOMOptions"), Tk(this, "dataURLOptions"), Tk(this, "doc"), Tk(this, "mirror"), Tk(this, "iframeManager"), Tk(this, "stylesheetManager"), Tk(this, "shadowDomManager"), Tk(this, "canvasManager"), Tk(this, "processedNodeManager"), Tk(this, "unattachedDoc"), Tk(this, "processMutations", (kk => {
          kk.forEach(this.processMutation), this.emit()
        })), Tk(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const kk = [],
            ek = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const dk of this.movedSet) {
            const kk = kT.parentNode(dk);
            this.removesSubTreeCache.has(kk) && !this.movedSet.has(kk) || this.addedSet.add(dk)
          }
          let Ck = null,
            Xk = null,
            Sk = -1,
            Tk = null,
            wk = !1;
          const ik = new Set,
            Gk = this.addedSet.values();
          let Vk = Gk.next();
          for (; this.addedSet.size;) {
            if (null !== Ck && this.addedSet.has(kT.previousSibling(Ck))) Tk = Ck, Ck = kT.previousSibling(Ck);
            else {
              for (this.addedSet.has(Vk.value) || (Vk = Gk.next()), Ck = Vk.value; Xk = kT.parentNode(Ck), this.addedSet.has(Xk);) Ck = Xk;
              if (ik.has(Xk)) Xk = null;
              else if (Xk) {
                if (aT(Xk) ? (wk = IT(this.droppedSet, Xk) || this.removesSubTreeCache.has(Xk), wk && IT(this.movedSet, Ck) && (wk = !1)) : wk = !0, this.addedSet.has(kT.lastChild(Xk))) Ck = kT.lastChild(Xk), Tk = null;
                else
                  for (; Tk = kT.nextSibling(Ck), this.addedSet.has(Tk);) Ck = Tk;
                if (Sk = Uk(Xk) ? this.mirror.getId(nT(Ck)) : this.mirror.getId(Xk), -1 === Sk && Xk.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const kk = kT.host(Xk);
                  Sk = this.mirror.getId(kk)
                }
              }
            }
            if (this.addedSet.delete(Ck), !Xk || -1 === Sk) {
              ik.add(Ck);
              continue
            }
            if (wk) {
              this.droppedSet.add(Ck);
              continue
            }
            let Yk = !1;
            if (Ck.nodeType === Node.TEXT_NODE) {
              const kk = Xk.tagName;
              if ("TEXTAREA" === kk) continue;
              "STYLE" === kk && ek.has(Sk) && (Yk = !0)
            }
            let dk = Tk ? this.mirror.getId(Tk) : null;
            for (; - 2 === dk;) Tk = Tk && kT.nextSibling(Tk), dk = Tk && this.mirror.getId(Tk);
            if (-1 === dk) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Tk), Ck = null;
              continue
            }
            const uk = Ge(Ck, {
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
              onSerialize: kk => {
                xT(kk, this.mirror) && this.iframeManager.addIframe(kk), cT(kk, this.mirror) && this.stylesheetManager.trackLinkElement(kk), yT(Ck) && this.shadowDomManager.addShadowRoot(kT.shadowRoot(Ck), this.doc)
              },
              onIframeLoad: (kk, ek) => {
                this.iframeManager.attachIframe(kk, ek), this.shadowDomManager.observeAttachShadow(kk)
              },
              onStylesheetLoad: (kk, ek) => {
                this.stylesheetManager.attachLinkElement(kk, ek)
              },
              cssCaptured: Yk
            });
            uk && (kk.push({
              parentId: Sk,
              nextId: dk,
              node: uk
            }), ek.add(uk.id))
          }
          const Yk = {
            texts: this.texts.map((kk => {
              const ek = kk.node,
                Ck = kT.parentNode(ek);
              return Ck && "TEXTAREA" === Ck.tagName && this.genTextAreaValueMutation(Ck), {
                id: this.mirror.getId(ek),
                value: kk.value
              }
            })).filter((kk => !ek.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
            attributes: this.attributes.map((kk => {
              const {
                attributes: ek
              } = kk;
              if ("string" === typeof ek.style) {
                const Ck = JSON.stringify(kk.styleDiff),
                  Xk = JSON.stringify(kk._unchangedStyles);
                Ck.length < ek.style.length && (Ck + Xk).split("var(").length === ek.style.split("var(").length && (ek.style = kk.styleDiff)
              }
              return {
                id: this.mirror.getId(kk.node),
                attributes: ek
              }
            })).filter((kk => !ek.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
            removes: this.removes,
            adds: kk
          };
          (Yk.texts.length || Yk.attributes.length || Yk.removes.length || Yk.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Yk))
        })), Tk(this, "genTextAreaValueMutation", (kk => {
          let ek = this.attributeMap.get(kk);
          ek || (ek = {
            node: kk,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(ek), this.attributeMap.set(kk, ek));
          const Ck = Array.from(kT.childNodes(kk), (kk => kT.textContent(kk) || "")).join("");
          ek.attributes.value = Zk({
            element: kk,
            maskInputOptions: this.maskInputOptions,
            tagName: kk.tagName,
            type: bk(kk),
            value: Ck,
            maskInputFn: this.maskInputFn
          })
        })), Tk(this, "processMutation", (kk => {
          if (!dT(kk.target, this.mirror, this.slimDOMOptions)) switch (kk.type) {
            case "characterData": {
              const ek = kT.textContent(kk.target);
              VT(kk.target, this.blockClass, this.blockSelector, !1) || ek === kk.oldValue || this.texts.push({
                value: oe(kk.target, this.maskTextClass, this.maskTextSelector, !0) && ek ? this.maskTextFn ? this.maskTextFn(ek, GT(kk.target)) : ek.replace(/[\S]/g, "*") : ek,
                node: kk.target
              });
              break
            }
            case "attributes": {
              const Ck = kk.target,
                Xk = ak(Ck.tagName);
              let Sk = kk.attributeName,
                Tk = kk.target.getAttribute(Sk);
              if ("value" === Sk) {
                const kk = bk(Ck);
                Tk = Zk({
                  element: Ck,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Ck.tagName,
                  type: kk,
                  value: Tk,
                  maskInputFn: this.maskInputFn
                })
              }
              if (VT(kk.target, this.blockClass, this.blockSelector, !1) || Tk === kk.oldValue) return;
              let wk = this.attributeMap.get(kk.target);
              if ("iframe" === Xk && "src" === Sk && !this.keepIframeSrcFn(Tk)) {
                if (Ck.contentDocument) return;
                Sk = "rr_src"
              }
              if (wk || (wk = {
                  node: kk.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(wk), this.attributeMap.set(kk.target, wk)), "type" === Sk && "input" === Xk && "password" === (kk.oldValue || "").toLowerCase() && Ck.setAttribute("data-rr-is-password", "true"), !Xe(Xk, Sk))
                if (wk.attributes[Sk] = Ce(this.doc, Xk, ak(Sk), Tk), "style" === Sk) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (ek) {
                    this.unattachedDoc = this.doc
                  }
                  const Xk = this.unattachedDoc.createElement("span");
                  kk.oldValue && Xk.setAttribute("style", kk.oldValue);
                  for (const kk of Array.from(Ck.style)) {
                    const ek = Ck.style.getPropertyValue(kk),
                      Sk = Ck.style.getPropertyPriority(kk);
                    ek !== Xk.style.getPropertyValue(kk) || Sk !== Xk.style.getPropertyPriority(kk) ? wk.styleDiff[kk] = "" === Sk ? ek : [ek, Sk] : wk._unchangedStyles[kk] = [ek, Sk]
                  }
                  for (const kk of Array.from(Xk.style)) "" === Ck.style.getPropertyValue(kk) && (wk.styleDiff[kk] = !1)
                } else "open" === Sk && "DIALOG" === Ck.tagName && (Ck.matches("dialog:modal") ? wk.attributes.rr_open_mode = "modal" : wk.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (VT(kk.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === kk.target.tagName) return void this.genTextAreaValueMutation(kk.target);
              kk.addedNodes.forEach((ek => this.genAdds(ek, kk.target))), kk.removedNodes.forEach((ek => {
                const Ck = this.mirror.getId(ek),
                  Xk = Uk(kk.target) ? this.mirror.getId(kT.host(kk.target)) : this.mirror.getId(kk.target);
                VT(kk.target, this.blockClass, this.blockSelector, !1) || dT(ek, this.mirror, this.slimDOMOptions) || !YT(ek, this.mirror) || (this.addedSet.has(ek) ? (sT(this.addedSet, ek), this.droppedSet.add(ek)) : this.addedSet.has(kk.target) && -1 === Ck || uT(kk.target, this.mirror) || (this.movedSet.has(ek) && this.movedMap[DT(Ck, Xk)] ? sT(this.movedSet, ek) : (this.removes.push({
                  parentId: Xk,
                  id: Ck,
                  isShadow: !(!Uk(kk.target) || !Rk(kk.target)) || void 0
                }), function(kk, ek) {
                  const Ck = [kk];
                  for (; Ck.length;) {
                    const kk = Ck.pop();
                    ek.has(kk) || (ek.add(kk), kT.childNodes(kk).forEach((kk => Ck.push(kk))))
                  }
                }(ek, this.removesSubTreeCache))), this.mapRemoves.push(ek))
              }))
          }
        })), Tk(this, "genAdds", ((kk, ek) => {
          if (!this.processedNodeManager.inOtherBuffer(kk, this) && !this.addedSet.has(kk) && !this.movedSet.has(kk)) {
            if (this.mirror.hasNode(kk)) {
              if (dT(kk, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(kk);
              let Ck = null;
              ek && this.mirror.hasNode(ek) && (Ck = this.mirror.getId(ek)), Ck && -1 !== Ck && (this.movedMap[DT(this.mirror.getId(kk), Ck)] = !0)
            } else this.addedSet.add(kk), this.droppedSet.delete(kk);
            VT(kk, this.blockClass, this.blockSelector, !1) || (kT.childNodes(kk).forEach((kk => this.genAdds(kk))), yT(kk) && kT.childNodes(kT.shadowRoot(kk)).forEach((ek => {
              this.processedNodeManager.add(ek, this), this.genAdds(ek, kk)
            })))
          }
        }))
      }
      init(kk) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ek => {
          this[ek] = kk[ek]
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

    function sT(kk, ek) {
      kk.delete(ek), kT.childNodes(ek).forEach((ek => sT(kk, ek)))
    }

    function IT(kk, ek) {
      return 0 !== kk.size && tT(kk, ek)
    }

    function tT(kk, ek) {
      if (kk.has(ek)) return !0;
      const Ck = kT.parentNode(ek);
      return !!Ck && tT(kk, Ck)
    }
    let WT;
    const HT = kk => {
        if (!WT) return kk;
        return function() {
          try {
            return kk(...arguments)
          } catch (ek) {
            if (WT && !0 === WT(ek)) return;
            throw ek
          }
        }
      },
      vT = [];

    function mT(kk) {
      try {
        if ("composedPath" in kk) {
          const ek = kk.composedPath();
          if (ek.length) return ek[0]
        } else if ("path" in kk && kk.path.length) return kk.path[0]
      } catch {}
      return kk && kk.target
    }

    function OT(kk, ek) {
      const Ck = new ET;
      vT.push(Ck), Ck.init(kk);
      const [Xk, Sk] = No(), Tk = new Xk(HT(Ck.processMutations.bind(Ck)));
      return Tk.observe(ek, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Tk, Sk]
    }

    function gT(kk) {
      let {
        mouseInteractionCb: ek,
        doc: Ck,
        mirror: Xk,
        blockClass: Sk,
        blockSelector: Tk,
        sampling: wk
      } = kk;
      if (!1 === wk.mouseInteraction) return () => {};
      const ik = !0 === wk.mouseInteraction || void 0 === wk.mouseInteraction ? {} : wk.mouseInteraction,
        Gk = [];
      let Vk = null;
      return Object.keys(rT).filter((kk => Number.isNaN(Number(kk)) && !kk.endsWith("_Departed") && !1 !== ik[kk])).forEach((kk => {
        let wk = ak(kk);
        const ik = (kk => Ck => {
          const wk = mT(Ck);
          if (VT(wk, Sk, Tk, !0)) return;
          let ik = null,
            Gk = kk;
          if ("pointerType" in Ck) {
            switch (Ck.pointerType) {
              case "mouse":
                ik = MT.Mouse;
                break;
              case "touch":
                ik = MT.Touch;
                break;
              case "pen":
                ik = MT.Pen
            }
            ik === MT.Touch ? rT[kk] === rT.MouseDown ? Gk = "TouchStart" : rT[kk] === rT.MouseUp && (Gk = "TouchEnd") : MT.Pen
          } else KT(Ck) && (ik = MT.Touch);
          null !== ik ? (Vk = ik, (Gk.startsWith("Touch") && ik === MT.Touch || Gk.startsWith("Mouse") && ik === MT.Mouse) && (ik = null)) : rT[kk] === rT.Click && (ik = Vk, Vk = null);
          const Yk = KT(Ck) ? Ck.changedTouches[0] : Ck;
          if (!Yk) return;
          const dk = Xk.getId(wk),
            {
              clientX: uk,
              clientY: Kk
            } = Yk;
          HT(ek)({
            type: rT[Gk],
            id: dk,
            x: uk,
            y: Kk,
            ...null !== ik && {
              pointerType: ik
            }
          })
        })(kk);
        if (window.PointerEvent) switch (rT[kk]) {
          case rT.MouseDown:
          case rT.MouseUp:
            wk = wk.replace("mouse", "pointer");
            break;
          case rT.TouchStart:
          case rT.TouchEnd:
            return
        }
        Gk.push(eT(wk, ik, Ck))
      })), HT((() => {
        Gk.forEach((kk => kk()))
      }))
    }

    function NT(kk) {
      let {
        scrollCb: ek,
        doc: Ck,
        mirror: Xk,
        blockClass: Sk,
        blockSelector: Tk,
        sampling: wk
      } = kk;
      const ik = HT(ST(HT((kk => {
        const wk = mT(kk);
        if (!wk || VT(wk, Sk, Tk, !0)) return;
        const ik = Xk.getId(wk);
        if (wk === Ck && Ck.defaultView) {
          const kk = TT(Ck.defaultView);
          ek({
            id: ik,
            x: kk.left,
            y: kk.top
          })
        } else ek({
          id: ik,
          x: wk.scrollLeft,
          y: wk.scrollTop
        })
      })), wk.scroll || 100));
      return eT("scroll", ik, Ck)
    }
    const BT = ["INPUT", "TEXTAREA", "SELECT"],
      FT = new WeakMap;

    function kw(kk) {
      return function kk(ek, Ck) {
        if (Sw("CSSGroupingRule") && ek.parentRule instanceof CSSGroupingRule || Sw("CSSMediaRule") && ek.parentRule instanceof CSSMediaRule || Sw("CSSSupportsRule") && ek.parentRule instanceof CSSSupportsRule || Sw("CSSConditionRule") && ek.parentRule instanceof CSSConditionRule) {
          const Xk = Array.from(ek.parentRule.cssRules).indexOf(ek);
          return Ck.unshift(Xk), kk(ek.parentRule, Ck)
        }
        if (ek.parentStyleSheet) {
          const kk = Array.from(ek.parentStyleSheet.cssRules).indexOf(ek);
          Ck.unshift(kk)
        }
        return Ck
      }(kk, [])
    }

    function ew(kk, ek, Ck) {
      let Xk, Sk;
      return kk ? (kk.ownerNode ? Xk = ek.getId(kk.ownerNode) : Sk = Ck.getId(kk), {
        styleId: Sk,
        id: Xk
      }) : {}
    }

    function Cw(kk, ek) {
      let {
        mirror: Ck,
        stylesheetManager: Xk
      } = kk;
      var Sk, Tk, wk;
      let ik = null;
      ik = "#document" === ek.nodeName ? Ck.getId(ek) : Ck.getId(kT.host(ek));
      const Gk = "#document" === ek.nodeName ? null == (Sk = ek.defaultView) ? void 0 : Sk.Document : null == (wk = null == (Tk = ek.ownerDocument) ? void 0 : Tk.defaultView) ? void 0 : wk.ShadowRoot,
        Vk = (null == Gk ? void 0 : Gk.prototype) ? Object.getOwnPropertyDescriptor(null == Gk ? void 0 : Gk.prototype, "adoptedStyleSheets") : void 0;
      return null !== ik && -1 !== ik && Gk && Vk ? (Object.defineProperty(ek, "adoptedStyleSheets", {
        configurable: Vk.configurable,
        enumerable: Vk.enumerable,
        get() {
          var kk;
          return null == (kk = Vk.get) ? void 0 : kk.call(this)
        },
        set(kk) {
          var ek;
          const Ck = null == (ek = Vk.set) ? void 0 : ek.call(this, kk);
          if (null !== ik && -1 !== ik) try {
            Xk.adoptStyleSheets(kk, ik)
          } catch (Sk) {}
          return Ck
        }
      }), HT((() => {
        Object.defineProperty(ek, "adoptedStyleSheets", {
          configurable: Vk.configurable,
          enumerable: Vk.enumerable,
          get: Vk.get,
          set: Vk.set
        })
      }))) : () => {}
    }

    function Xw(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ck = kk.doc.defaultView;
      if (!Ck) return () => {};
      let Xk;
      ! function(kk, ek) {
        const {
          mutationCb: Ck,
          mousemoveCb: Xk,
          mouseInteractionCb: Sk,
          scrollCb: Tk,
          viewportResizeCb: wk,
          inputCb: ik,
          mediaInteractionCb: Gk,
          styleSheetRuleCb: Vk,
          styleDeclarationCb: Yk,
          canvasMutationCb: dk,
          fontCb: uk,
          selectionCb: Kk,
          customElementCb: Qk
        } = kk;
        kk.mutationCb = function() {
          ek.mutation && ek.mutation(...arguments), Ck(...arguments)
        }, kk.mousemoveCb = function() {
          ek.mousemove && ek.mousemove(...arguments), Xk(...arguments)
        }, kk.mouseInteractionCb = function() {
          ek.mouseInteraction && ek.mouseInteraction(...arguments), Sk(...arguments)
        }, kk.scrollCb = function() {
          ek.scroll && ek.scroll(...arguments), Tk(...arguments)
        }, kk.viewportResizeCb = function() {
          ek.viewportResize && ek.viewportResize(...arguments), wk(...arguments)
        }, kk.inputCb = function() {
          ek.input && ek.input(...arguments), ik(...arguments)
        }, kk.mediaInteractionCb = function() {
          ek.mediaInteaction && ek.mediaInteaction(...arguments), Gk(...arguments)
        }, kk.styleSheetRuleCb = function() {
          ek.styleSheetRule && ek.styleSheetRule(...arguments), Vk(...arguments)
        }, kk.styleDeclarationCb = function() {
          ek.styleDeclaration && ek.styleDeclaration(...arguments), Yk(...arguments)
        }, kk.canvasMutationCb = function() {
          ek.canvasMutation && ek.canvasMutation(...arguments), dk(...arguments)
        }, kk.fontCb = function() {
          ek.font && ek.font(...arguments), uk(...arguments)
        }, kk.selectionCb = function() {
          ek.selection && ek.selection(...arguments), Kk(...arguments)
        }, kk.customElementCb = function() {
          ek.customElement && ek.customElement(...arguments), Qk(...arguments)
        }
      }(kk, ek);
      let Sk = () => {};
      kk.recordDOM && ([Xk, Sk] = OT(kk, kk.doc));
      const Tk = function(kk) {
          let {
            mousemoveCb: ek,
            sampling: Ck,
            doc: Xk,
            mirror: Sk
          } = kk;
          if (!1 === Ck.mousemove) return () => {};
          const Tk = "number" === typeof Ck.mousemove ? Ck.mousemove : 50,
            wk = "number" === typeof Ck.mousemoveCallback ? Ck.mousemoveCallback : 500;
          let ik, Gk = [];
          const Vk = ST(HT((kk => {
              const Ck = Date.now() - ik;
              ek(Gk.map((kk => (kk.timeOffset -= Ck, kk))), kk), Gk = [], ik = null
            })), wk),
            Yk = HT(ST(HT((kk => {
              const ek = mT(kk),
                {
                  clientX: Ck,
                  clientY: Xk
                } = KT(kk) ? kk.changedTouches[0] : kk;
              ik || (ik = Bo()), Gk.push({
                x: Ck,
                y: Xk,
                id: Sk.getId(ek),
                timeOffset: Bo() - ik
              }), Vk("undefined" !== typeof DragEvent && kk instanceof DragEvent ? bT.Drag : kk instanceof MouseEvent ? bT.MouseMove : bT.TouchMove)
            })), Tk, {
              trailing: !1
            })),
            dk = [eT("mousemove", Yk, Xk), eT("touchmove", Yk, Xk), eT("drag", Yk, Xk)];
          return HT((() => {
            dk.forEach((kk => kk()))
          }))
        }(kk),
        wk = gT(kk),
        ik = NT(kk),
        Gk = function(kk, ek) {
          let {
            viewportResizeCb: Ck
          } = kk, {
            win: Xk
          } = ek, Sk = -1, Tk = -1;
          return eT("resize", HT(ST(HT((() => {
            const kk = wT(),
              ek = iT();
            Sk === kk && Tk === ek || (Ck({
              width: Number(ek),
              height: Number(kk)
            }), Sk = kk, Tk = ek)
          })), 200)), Xk)
        }(kk, {
          win: Ck
        }),
        Vk = function(kk) {
          let {
            inputCb: ek,
            doc: Ck,
            mirror: Xk,
            blockClass: Sk,
            blockSelector: Tk,
            ignoreClass: wk,
            ignoreSelector: ik,
            maskInputOptions: Gk,
            maskInputFn: Vk,
            sampling: Yk,
            userTriggeredOnInput: dk
          } = kk;

          function uk(kk) {
            let ek = mT(kk);
            const Xk = kk.isTrusted,
              Yk = ek && ek.tagName;
            if (ek && "OPTION" === Yk && (ek = kT.parentElement(ek)), !ek || !Yk || BT.indexOf(Yk) < 0 || VT(ek, Sk, Tk, !0)) return;
            if (ek.classList.contains(wk) || ik && ek.matches(ik)) return;
            let uk = ek.value,
              Qk = !1;
            const Jk = bk(ek) || "";
            "radio" === Jk || "checkbox" === Jk ? Qk = ek.checked : (Gk[Yk.toLowerCase()] || Gk[Jk]) && (uk = Zk({
              element: ek,
              maskInputOptions: Gk,
              tagName: Yk,
              type: Jk,
              value: uk,
              maskInputFn: Vk
            })), Kk(ek, dk ? {
              text: uk,
              isChecked: Qk,
              userTriggered: Xk
            } : {
              text: uk,
              isChecked: Qk
            });
            const Pk = ek.name;
            "radio" === Jk && Pk && Qk && Ck.querySelectorAll(`input[type="radio"][name="${Pk}"]`).forEach((kk => {
              if (kk !== ek) {
                const ek = kk.value;
                Kk(kk, dk ? {
                  text: ek,
                  isChecked: !Qk,
                  userTriggered: !1
                } : {
                  text: ek,
                  isChecked: !Qk
                })
              }
            }))
          }

          function Kk(kk, Ck) {
            const Sk = FT.get(kk);
            if (!Sk || Sk.text !== Ck.text || Sk.isChecked !== Ck.isChecked) {
              FT.set(kk, Ck);
              const Sk = Xk.getId(kk);
              HT(ek)({
                ...Ck,
                id: Sk
              })
            }
          }
          const Qk = ("last" === Yk.input ? ["change"] : ["input", "change"]).map((kk => eT(kk, HT(uk), Ck))),
            Jk = Ck.defaultView;
          if (!Jk) return () => {
            Qk.forEach((kk => kk()))
          };
          const Pk = Jk.Object.getOwnPropertyDescriptor(Jk.HTMLInputElement.prototype, "value"),
            xk = [
              [Jk.HTMLInputElement.prototype, "value"],
              [Jk.HTMLInputElement.prototype, "checked"],
              [Jk.HTMLSelectElement.prototype, "value"],
              [Jk.HTMLTextAreaElement.prototype, "value"],
              [Jk.HTMLSelectElement.prototype, "selectedIndex"],
              [Jk.HTMLOptionElement.prototype, "selected"]
            ];
          return Pk && Pk.set && Qk.push(...xk.map((kk => oT(kk[0], kk[1], {
            set() {
              HT(uk)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Jk)))), HT((() => {
            Qk.forEach((kk => kk()))
          }))
        }(kk),
        Yk = function(kk) {
          let {
            mediaInteractionCb: ek,
            blockClass: Ck,
            blockSelector: Xk,
            mirror: Sk,
            sampling: Tk,
            doc: wk
          } = kk;
          const ik = HT((kk => ST(HT((Tk => {
              const wk = mT(Tk);
              if (!wk || VT(wk, Ck, Xk, !0)) return;
              const {
                currentTime: ik,
                volume: Gk,
                muted: Vk,
                playbackRate: Yk,
                loop: dk
              } = wk;
              ek({
                type: kk,
                id: Sk.getId(wk),
                currentTime: ik,
                volume: Gk,
                muted: Vk,
                playbackRate: Yk,
                loop: dk
              })
            })), Tk.media || 500))),
            Gk = [eT("play", ik(LT.Play), wk), eT("pause", ik(LT.Pause), wk), eT("seeked", ik(LT.Seeked), wk), eT("volumechange", ik(LT.VolumeChange), wk), eT("ratechange", ik(LT.RateChange), wk)];
          return HT((() => {
            Gk.forEach((kk => kk()))
          }))
        }(kk);
      let dk = () => {},
        uk = () => {},
        Kk = () => {},
        Qk = () => {};
      kk.recordDOM && (dk = function(kk, ek) {
        let {
          styleSheetRuleCb: Ck,
          mirror: Xk,
          stylesheetManager: Sk
        } = kk, {
          win: Tk
        } = ek;
        if (!Tk.CSSStyleSheet || !Tk.CSSStyleSheet.prototype) return () => {};
        const wk = Tk.CSSStyleSheet.prototype.insertRule;
        Tk.CSSStyleSheet.prototype.insertRule = new Proxy(wk, {
          apply: HT(((kk, ek, Tk) => {
            const [wk, ik] = Tk, {
              id: Gk,
              styleId: Vk
            } = ew(ek, Xk, Sk.styleMirror);
            return (Gk && -1 !== Gk || Vk && -1 !== Vk) && Ck({
              id: Gk,
              styleId: Vk,
              adds: [{
                rule: wk,
                index: ik
              }]
            }), kk.apply(ek, Tk)
          }))
        }), Tk.CSSStyleSheet.prototype.addRule = function(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Xk = `${kk} { ${ek} }`;
          return Tk.CSSStyleSheet.prototype.insertRule.apply(this, [Xk, Ck])
        };
        const ik = Tk.CSSStyleSheet.prototype.deleteRule;
        let Gk, Vk;
        Tk.CSSStyleSheet.prototype.deleteRule = new Proxy(ik, {
          apply: HT(((kk, ek, Tk) => {
            const [wk] = Tk, {
              id: ik,
              styleId: Gk
            } = ew(ek, Xk, Sk.styleMirror);
            return (ik && -1 !== ik || Gk && -1 !== Gk) && Ck({
              id: ik,
              styleId: Gk,
              removes: [{
                index: wk
              }]
            }), kk.apply(ek, Tk)
          }))
        }), Tk.CSSStyleSheet.prototype.removeRule = function(kk) {
          return Tk.CSSStyleSheet.prototype.deleteRule.apply(this, [kk])
        }, Tk.CSSStyleSheet.prototype.replace && (Gk = Tk.CSSStyleSheet.prototype.replace, Tk.CSSStyleSheet.prototype.replace = new Proxy(Gk, {
          apply: HT(((kk, ek, Tk) => {
            const [wk] = Tk, {
              id: ik,
              styleId: Gk
            } = ew(ek, Xk, Sk.styleMirror);
            return (ik && -1 !== ik || Gk && -1 !== Gk) && Ck({
              id: ik,
              styleId: Gk,
              replace: wk
            }), kk.apply(ek, Tk)
          }))
        })), Tk.CSSStyleSheet.prototype.replaceSync && (Vk = Tk.CSSStyleSheet.prototype.replaceSync, Tk.CSSStyleSheet.prototype.replaceSync = new Proxy(Vk, {
          apply: HT(((kk, ek, Tk) => {
            const [wk] = Tk, {
              id: ik,
              styleId: Gk
            } = ew(ek, Xk, Sk.styleMirror);
            return (ik && -1 !== ik || Gk && -1 !== Gk) && Ck({
              id: ik,
              styleId: Gk,
              replaceSync: wk
            }), kk.apply(ek, Tk)
          }))
        }));
        const Yk = {};
        ow("CSSGroupingRule") ? Yk.CSSGroupingRule = Tk.CSSGroupingRule : (ow("CSSMediaRule") && (Yk.CSSMediaRule = Tk.CSSMediaRule), ow("CSSConditionRule") && (Yk.CSSConditionRule = Tk.CSSConditionRule), ow("CSSSupportsRule") && (Yk.CSSSupportsRule = Tk.CSSSupportsRule));
        const dk = {};
        return Object.entries(Yk).forEach((kk => {
          let [ek, Tk] = kk;
          dk[ek] = {
            insertRule: Tk.prototype.insertRule,
            deleteRule: Tk.prototype.deleteRule
          }, Tk.prototype.insertRule = new Proxy(dk[ek].insertRule, {
            apply: HT(((kk, ek, Tk) => {
              const [wk, ik] = Tk, {
                id: Gk,
                styleId: Vk
              } = ew(ek.parentStyleSheet, Xk, Sk.styleMirror);
              return (Gk && -1 !== Gk || Vk && -1 !== Vk) && Ck({
                id: Gk,
                styleId: Vk,
                adds: [{
                  rule: wk,
                  index: [...kw(ek), ik || 0]
                }]
              }), kk.apply(ek, Tk)
            }))
          }), Tk.prototype.deleteRule = new Proxy(dk[ek].deleteRule, {
            apply: HT(((kk, ek, Tk) => {
              const [wk] = Tk, {
                id: ik,
                styleId: Gk
              } = ew(ek.parentStyleSheet, Xk, Sk.styleMirror);
              return (ik && -1 !== ik || Gk && -1 !== Gk) && Ck({
                id: ik,
                styleId: Gk,
                removes: [{
                  index: [...kw(ek), wk]
                }]
              }), kk.apply(ek, Tk)
            }))
          })
        })), HT((() => {
          Tk.CSSStyleSheet.prototype.insertRule = wk, Tk.CSSStyleSheet.prototype.deleteRule = ik, Gk && (Tk.CSSStyleSheet.prototype.replace = Gk), Vk && (Tk.CSSStyleSheet.prototype.replaceSync = Vk), Object.entries(Yk).forEach((kk => {
            let [ek, Ck] = kk;
            Ck.prototype.insertRule = dk[ek].insertRule, Ck.prototype.deleteRule = dk[ek].deleteRule
          }))
        }))
      }(kk, {
        win: Ck
      }), uk = Cw(kk, kk.doc), Kk = function(kk, ek) {
        let {
          styleDeclarationCb: Ck,
          mirror: Xk,
          ignoreCSSAttributes: Sk,
          stylesheetManager: Tk
        } = kk, {
          win: wk
        } = ek;
        const ik = wk.CSSStyleDeclaration.prototype.setProperty;
        wk.CSSStyleDeclaration.prototype.setProperty = new Proxy(ik, {
          apply: HT(((kk, ek, wk) => {
            var Gk;
            const [Vk, Yk, dk] = wk;
            if (Sk.has(Vk)) return ik.apply(ek, [Vk, Yk, dk]);
            const {
              id: uk,
              styleId: Kk
            } = ew(null == (Gk = ek.parentRule) ? void 0 : Gk.parentStyleSheet, Xk, Tk.styleMirror);
            return (uk && -1 !== uk || Kk && -1 !== Kk) && Ck({
              id: uk,
              styleId: Kk,
              set: {
                property: Vk,
                value: Yk,
                priority: dk
              },
              index: kw(ek.parentRule)
            }), kk.apply(ek, wk)
          }))
        });
        const Gk = wk.CSSStyleDeclaration.prototype.removeProperty;
        return wk.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Gk, {
          apply: HT(((kk, ek, wk) => {
            var ik;
            const [Vk] = wk;
            if (Sk.has(Vk)) return Gk.apply(ek, [Vk]);
            const {
              id: Yk,
              styleId: dk
            } = ew(null == (ik = ek.parentRule) ? void 0 : ik.parentStyleSheet, Xk, Tk.styleMirror);
            return (Yk && -1 !== Yk || dk && -1 !== dk) && Ck({
              id: Yk,
              styleId: dk,
              remove: {
                property: Vk
              },
              index: kw(ek.parentRule)
            }), kk.apply(ek, wk)
          }))
        }), HT((() => {
          wk.CSSStyleDeclaration.prototype.setProperty = ik, wk.CSSStyleDeclaration.prototype.removeProperty = Gk
        }))
      }(kk, {
        win: Ck
      }), kk.collectFonts && (Qk = function(kk) {
        let {
          fontCb: ek,
          doc: Ck
        } = kk;
        const Xk = Ck.defaultView;
        if (!Xk) return () => {};
        const Sk = [],
          Tk = new WeakMap,
          wk = Xk.FontFace;
        Xk.FontFace = function(kk, ek, Ck) {
          const Xk = new wk(kk, ek, Ck);
          return Tk.set(Xk, {
            family: kk,
            buffer: "string" !== typeof ek,
            descriptors: Ck,
            fontSource: "string" === typeof ek ? ek : JSON.stringify(Array.from(new Uint8Array(ek)))
          }), Xk
        };
        const ik = Fo(Ck.fonts, "add", (function(kk) {
          return function(Ck) {
            return setTimeout(HT((() => {
              const kk = Tk.get(Ck);
              kk && (ek(kk), Tk.delete(Ck))
            })), 0), kk.apply(this, [Ck])
          }
        }));
        return Sk.push((() => {
          Xk.FontFace = wk
        })), Sk.push(ik), HT((() => {
          Sk.forEach((kk => kk()))
        }))
      }(kk)));
      const Jk = function(kk) {
          const {
            doc: ek,
            mirror: Ck,
            blockClass: Xk,
            blockSelector: Sk,
            selectionCb: Tk
          } = kk;
          let wk = !0;
          const ik = HT((() => {
            const kk = ek.getSelection();
            if (!kk || wk && (null == kk ? void 0 : kk.isCollapsed)) return;
            wk = kk.isCollapsed || !1;
            const ik = [],
              Gk = kk.rangeCount || 0;
            for (let ek = 0; ek < Gk; ek++) {
              const Tk = kk.getRangeAt(ek),
                {
                  startContainer: wk,
                  startOffset: Gk,
                  endContainer: Vk,
                  endOffset: Yk
                } = Tk;
              VT(wk, Xk, Sk, !0) || VT(Vk, Xk, Sk, !0) || ik.push({
                start: Ck.getId(wk),
                startOffset: Gk,
                end: Ck.getId(Vk),
                endOffset: Yk
              })
            }
            Tk({
              Ld: ik
            })
          }));
          return ik(), eT("selectionchange", ik)
        }(kk),
        Pk = function(kk) {
          let {
            doc: ek,
            customElementCb: Ck
          } = kk;
          const Xk = ek.defaultView;
          return Xk && Xk.customElements ? Fo(Xk.customElements, "define", (function(kk) {
            return function(ek, Xk, Sk) {
              try {
                Ck({
                  define: {
                    name: ek
                  }
                })
              } catch (Tk) {
                console.warn(`Custom element callback failed for ${ek}`)
              }
              return kk.apply(this, [ek, Xk, Sk])
            }
          })) : () => {}
        }(kk),
        xk = [];
      for (const ck of kk.plugins) xk.push(ck.observer(ck.callback, Ck, ck.options));
      return HT((() => {
        vT.forEach((kk => kk.reset())), null == Xk || Xk.disconnect(), Sk(), Tk(), wk(), ik(), Gk(), Vk(), Yk(), dk(), uk(), Kk(), Qk(), Jk(), Pk(), xk.forEach((kk => kk()))
      }))
    }

    function Sw(kk) {
      return "undefined" !== typeof window[kk]
    }

    function ow(kk) {
      return Boolean("undefined" !== typeof window[kk] && window[kk].prototype && "insertRule" in window[kk].prototype && "deleteRule" in window[kk].prototype)
    }
    class Tw {
      constructor(kk) {
        Tk(this, "iframeIdToRemoteIdMap", new WeakMap), Tk(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = kk
      }
      getId(kk, ek, Ck, Xk) {
        const Sk = Ck || this.getIdToRemoteIdMap(kk),
          Tk = Xk || this.getRemoteIdToIdMap(kk);
        let wk = Sk.get(ek);
        return wk || (wk = this.generateIdFn(), Sk.set(ek, wk), Tk.set(wk, ek)), wk
      }
      getIds(kk, ek) {
        const Ck = this.getIdToRemoteIdMap(kk),
          Xk = this.getRemoteIdToIdMap(kk);
        return ek.map((ek => this.getId(kk, ek, Ck, Xk)))
      }
      getRemoteId(kk, ek, Ck) {
        const Xk = Ck || this.getRemoteIdToIdMap(kk);
        if ("number" !== typeof ek) return ek;
        const Sk = Xk.get(ek);
        return Sk || -1
      }
      getRemoteIds(kk, ek) {
        const Ck = this.getRemoteIdToIdMap(kk);
        return ek.map((ek => this.getRemoteId(kk, ek, Ck)))
      }
      reset(kk) {
        if (!kk) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(kk), this.iframeRemoteIdToIdMap.delete(kk)
      }
      getIdToRemoteIdMap(kk) {
        let ek = this.iframeIdToRemoteIdMap.get(kk);
        return ek || (ek = new Map, this.iframeIdToRemoteIdMap.set(kk, ek)), ek
      }
      getRemoteIdToIdMap(kk) {
        let ek = this.iframeRemoteIdToIdMap.get(kk);
        return ek || (ek = new Map, this.iframeRemoteIdToIdMap.set(kk, ek)), ek
      }
    }
    class ww {
      constructor(kk) {
        Tk(this, "iframes", new WeakMap), Tk(this, "crossOriginIframeMap", new WeakMap), Tk(this, "crossOriginIframeMirror", new Tw(vk)), Tk(this, "crossOriginIframeStyleMirror"), Tk(this, "crossOriginIframeRootIdMap", new WeakMap), Tk(this, "mirror"), Tk(this, "mutationCb"), Tk(this, "wrappedEmit"), Tk(this, "loadListener"), Tk(this, "stylesheetManager"), Tk(this, "recordCrossOriginIframes"), this.mutationCb = kk.mutationCb, this.wrappedEmit = kk.wrappedEmit, this.stylesheetManager = kk.stylesheetManager, this.recordCrossOriginIframes = kk.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Tw(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = kk.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(kk) {
        this.iframes.set(kk, !0), kk.contentWindow && this.crossOriginIframeMap.set(kk.contentWindow, kk)
      }
      addLoadListener(kk) {
        this.loadListener = kk
      }
      attachIframe(kk, ek) {
        var Ck, Xk;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(kk),
            nextId: null,
            node: ek
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Ck = kk.contentWindow) || Ck.addEventListener("message", this.handleMessage.bind(this))), null == (Xk = this.loadListener) || Xk.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(kk.contentDocument.adoptedStyleSheets, this.mirror.getId(kk.contentDocument))
      }
      handleMessage(kk) {
        const ek = kk;
        if ("rrweb" !== ek.data.type || ek.origin !== ek.data.origin) return;
        if (!kk.source) return;
        const Ck = this.crossOriginIframeMap.get(kk.source);
        if (!Ck) return;
        const Xk = this.transformCrossOriginEvent(Ck, ek.data.event);
        Xk && this.wrappedEmit(Xk, ek.data.isCheckout)
      }
      transformCrossOriginEvent(kk, ek) {
        var Ck;
        switch (ek.type) {
          case qT.FullSnapshot: {
            this.crossOriginIframeMirror.reset(kk), this.crossOriginIframeStyleMirror.reset(kk), this.replaceIdOnNode(ek.data.node, kk);
            const Ck = ek.data.node.id;
            return this.crossOriginIframeRootIdMap.set(kk, Ck), this.patchRootIdOnNode(ek.data.node, Ck), {
              timestamp: ek.timestamp,
              type: qT.IncrementalSnapshot,
              data: {
                source: bT.Mutation,
                adds: [{
                  parentId: this.mirror.getId(kk),
                  nextId: null,
                  node: ek.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case qT.Meta:
          case qT.Load:
          case qT.DomContentLoaded:
            return !1;
          case qT.Plugin:
            return ek;
          case qT.Custom:
            return this.replaceIds(ek.data.payload, kk, ["id", "parentId", "previousId", "nextId"]), ek;
          case qT.IncrementalSnapshot:
            switch (ek.data.source) {
              case bT.Mutation:
                return ek.data.adds.forEach((ek => {
                  this.replaceIds(ek, kk, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ek.node, kk);
                  const Ck = this.crossOriginIframeRootIdMap.get(kk);
                  Ck && this.patchRootIdOnNode(ek.node, Ck)
                })), ek.data.removes.forEach((ek => {
                  this.replaceIds(ek, kk, ["parentId", "id"])
                })), ek.data.attributes.forEach((ek => {
                  this.replaceIds(ek, kk, ["id"])
                })), ek.data.texts.forEach((ek => {
                  this.replaceIds(ek, kk, ["id"])
                })), ek;
              case bT.Drag:
              case bT.TouchMove:
              case bT.MouseMove:
                return ek.data.positions.forEach((ek => {
                  this.replaceIds(ek, kk, ["id"])
                })), ek;
              case bT.ViewportResize:
                return !1;
              case bT.MediaInteraction:
              case bT.MouseInteraction:
              case bT.Scroll:
              case bT.CanvasMutation:
              case bT.Input:
                return this.replaceIds(ek.data, kk, ["id"]), ek;
              case bT.StyleSheetRule:
              case bT.StyleDeclaration:
                return this.replaceIds(ek.data, kk, ["id"]), this.replaceStyleIds(ek.data, kk, ["styleId"]), ek;
              case bT.Font:
                return ek;
              case bT.Selection:
                return ek.data.Ld.forEach((ek => {
                  this.replaceIds(ek, kk, ["start", "end"])
                })), ek;
              case bT.AdoptedStyleSheet:
                return this.replaceIds(ek.data, kk, ["id"]), this.replaceStyleIds(ek.data, kk, ["styleIds"]), null == (Ck = ek.data.styles) || Ck.forEach((ek => {
                  this.replaceStyleIds(ek, kk, ["styleId"])
                })), ek
            }
        }
        return !1
      }
      replace(kk, ek, Ck, Xk) {
        for (const Sk of Xk)(Array.isArray(ek[Sk]) || "number" === typeof ek[Sk]) && (Array.isArray(ek[Sk]) ? ek[Sk] = kk.getIds(Ck, ek[Sk]) : ek[Sk] = kk.getId(Ck, ek[Sk]));
        return ek
      }
      replaceIds(kk, ek, Ck) {
        return this.replace(this.crossOriginIframeMirror, kk, ek, Ck)
      }
      replaceStyleIds(kk, ek, Ck) {
        return this.replace(this.crossOriginIframeStyleMirror, kk, ek, Ck)
      }
      replaceIdOnNode(kk, ek) {
        this.replaceIds(kk, ek, ["id", "rootId"]), "childNodes" in kk && kk.childNodes.forEach((kk => {
          this.replaceIdOnNode(kk, ek)
        }))
      }
      patchRootIdOnNode(kk, ek) {
        kk.type === hT.Document || kk.rootId || (kk.rootId = ek), "childNodes" in kk && kk.childNodes.forEach((kk => {
          this.patchRootIdOnNode(kk, ek)
        }))
      }
    }
    class iw {
      constructor(kk) {
        Tk(this, "shadowDoms", new WeakSet), Tk(this, "mutationCb"), Tk(this, "scrollCb"), Tk(this, "bypassOptions"), Tk(this, "mirror"), Tk(this, "restoreHandlers", []), this.mutationCb = kk.mutationCb, this.scrollCb = kk.scrollCb, this.bypassOptions = kk.bypassOptions, this.mirror = kk.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(kk, ek) {
        if (!Rk(kk)) return;
        if (this.shadowDoms.has(kk)) return;
        this.shadowDoms.add(kk);
        const [Ck] = OT({
          ...this.bypassOptions,
          doc: ek,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, kk);
        this.restoreHandlers.push((() => Ck.disconnect())), this.restoreHandlers.push(NT({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: kk,
          mirror: this.mirror
        })), setTimeout((() => {
          kk.adoptedStyleSheets && kk.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(kk.adoptedStyleSheets, this.mirror.getId(kT.host(kk))), this.restoreHandlers.push(Cw({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, kk))
        }), 0)
      }
      observeAttachShadow(kk) {
        kk.contentWindow && kk.contentDocument && this.patchAttachShadow(kk.contentWindow.Element, kk.contentDocument)
      }
      patchAttachShadow(kk, ek) {
        const Ck = this;
        this.restoreHandlers.push(Fo(kk.prototype, "attachShadow", (function(kk) {
          return function(Xk) {
            const Sk = kk.call(this, Xk),
              Tk = kT.shadowRoot(this);
            return Tk && aT(this) && Ck.addShadowRoot(Tk, ek), Sk
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((kk => {
          try {
            kk()
          } catch (ek) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Gw = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Vw = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Yw = 0; Yw < 64; Yw++) Vw[Gw.charCodeAt(Yw)] = Yw;
    const dw = new Map;
    const uw = (kk, ek, Ck) => {
      if (!kk || !Jw(kk, ek) && "object" !== typeof kk) return;
      const Xk = function(kk, ek) {
        let Ck = dw.get(kk);
        return Ck || (Ck = new Map, dw.set(kk, Ck)), Ck.has(ek) || Ck.set(ek, []), Ck.get(ek)
      }(Ck, kk.constructor.name);
      let Sk = Xk.indexOf(kk);
      return -1 === Sk && (Sk = Xk.length, Xk.push(kk)), Sk
    };

    function Kw(kk, ek, Ck) {
      if (kk instanceof Array) return kk.map((kk => Kw(kk, ek, Ck)));
      if (null === kk) return kk;
      if (kk instanceof Float32Array || kk instanceof Float64Array || kk instanceof Int32Array || kk instanceof Uint32Array || kk instanceof Uint8Array || kk instanceof Uint16Array || kk instanceof Int16Array || kk instanceof Int8Array || kk instanceof Uint8ClampedArray) {
        return {
          rr_type: kk.constructor.name,
          args: [Object.values(kk)]
        }
      }
      if (kk instanceof ArrayBuffer) {
        return {
          rr_type: kk.constructor.name,
          base64: function(kk) {
            var ek, Ck = new Uint8Array(kk),
              Xk = Ck.length,
              Sk = "";
            for (ek = 0; ek < Xk; ek += 3) Sk += Gw[Ck[ek] >> 2], Sk += Gw[(3 & Ck[ek]) << 4 | Ck[ek + 1] >> 4], Sk += Gw[(15 & Ck[ek + 1]) << 2 | Ck[ek + 2] >> 6], Sk += Gw[63 & Ck[ek + 2]];
            return Xk % 3 === 2 ? Sk = Sk.substring(0, Sk.length - 1) + "=" : Xk % 3 === 1 && (Sk = Sk.substring(0, Sk.length - 2) + "=="), Sk
          }(kk)
        }
      }
      if (kk instanceof DataView) {
        return {
          rr_type: kk.constructor.name,
          args: [Kw(kk.buffer, ek, Ck), kk.byteOffset, kk.byteLength]
        }
      }
      if (kk instanceof HTMLImageElement) {
        const ek = kk.constructor.name,
          {
            src: Ck
          } = kk;
        return {
          rr_type: ek,
          src: Ck
        }
      }
      if (kk instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: kk.toDataURL()
        }
      }
      if (kk instanceof ImageData) {
        return {
          rr_type: kk.constructor.name,
          args: [Kw(kk.data, ek, Ck), kk.width, kk.height]
        }
      }
      if (Jw(kk, ek) || "object" === typeof kk) {
        return {
          rr_type: kk.constructor.name,
          index: uw(kk, ek, Ck)
        }
      }
      return kk
    }
    const Qw = (kk, ek, Ck) => kk.map((kk => Kw(kk, ek, Ck))),
      Jw = (kk, ek) => {
        const Ck = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((kk => "function" === typeof ek[kk]));
        return Boolean(Ck.find((Ck => kk instanceof ek[Ck])))
      };

    function Pw(kk, ek, Ck, Xk) {
      const Sk = [];
      try {
        const Tk = Fo(kk.HTMLCanvasElement.prototype, "getContext", (function(kk) {
          return function(Sk) {
            for (var Tk = arguments.length, wk = new Array(Tk > 1 ? Tk - 1 : 0), ik = 1; ik < Tk; ik++) wk[ik - 1] = arguments[ik];
            if (!VT(this, ek, Ck, !0)) {
              const kk = function(kk) {
                return "experimental-webgl" === kk ? "webgl" : kk
              }(Sk);
              if ("__context" in this || (this.__context = kk), Xk && ["webgl", "webgl2"].includes(kk))
                if (wk[0] && "object" === typeof wk[0]) {
                  const kk = wk[0];
                  kk.preserveDrawingBuffer || (kk.preserveDrawingBuffer = !0)
                } else wk.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return kk.apply(this, [Sk, ...wk])
          }
        }));
        Sk.push(Tk)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Sk.forEach((kk => kk()))
      }
    }

    function xw(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = [],
        ik = Object.getOwnPropertyNames(kk);
      for (const Gk of ik)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Gk)) try {
          if ("function" !== typeof kk[Gk]) continue;
          const ik = Fo(kk, Gk, (function(kk) {
            return function() {
              for (var wk = arguments.length, ik = new Array(wk), Vk = 0; Vk < wk; Vk++) ik[Vk] = arguments[Vk];
              const Yk = kk.apply(this, ik);
              if (uw(Yk, Tk, this), "tagName" in this.canvas && !VT(this.canvas, Xk, Sk, !0)) {
                const kk = Qw(ik, Tk, this),
                  Xk = {
                    type: ek,
                    property: Gk,
                    args: kk
                  };
                Ck(this.canvas, Xk)
              }
              return Yk
            }
          }));
          wk.push(ik)
        } catch {
          const Xk = oT(kk, Gk, {
            set(kk) {
              Ck(this.canvas, {
                type: ek,
                property: Gk,
                args: [kk],
                setter: !0
              })
            }
          });
          wk.push(Xk)
        }
      return wk
    }
    const Aw = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      yw = "undefined" !== typeof self && self.Blob && new Blob([Aw], {
        type: "text/javascript;charset=utf-8"
      });

    function Uw(kk) {
      let ek;
      try {
        if (ek = yw && (self.URL || self.webkitURL).createObjectURL(yw), !ek) throw "";
        const Ck = new Worker(ek, {
          name: null == kk ? void 0 : kk.name
        });
        return Ck.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(ek)
        })), Ck
      } catch (Ck) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Aw), {
          name: null == kk ? void 0 : kk.name
        })
      } finally {
        ek && (self.URL || self.webkitURL).revokeObjectURL(ek)
      }
    }
    class Rw {
      constructor(kk) {
        Tk(this, "pendingCanvasMutations", new Map), Tk(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Tk(this, "mirror"), Tk(this, "mutationCb"), Tk(this, "resetObservers"), Tk(this, "frozen", !1), Tk(this, "locked", !1), Tk(this, "processMutation", ((kk, ek) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(kk) || this.pendingCanvasMutations.set(kk, []), this.pendingCanvasMutations.get(kk).push(ek)
        }));
        const {
          sampling: ek = "all",
          win: Ck,
          blockClass: Xk,
          blockSelector: Sk,
          recordCanvas: wk,
          dataURLOptions: ik
        } = kk;
        this.mutationCb = kk.mutationCb, this.mirror = kk.mirror, wk && "all" === ek && this.initCanvasMutationObserver(Ck, Xk, Sk), wk && "number" === typeof ek && this.initCanvasFPSObserver(ek, Ck, Xk, Sk, {
          dataURLOptions: ik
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
      initCanvasFPSObserver(kk, ek, Ck, Xk, Sk) {
        const Tk = Pw(ek, Ck, Xk, !0),
          wk = new Map,
          ik = new Uw;
        ik.onmessage = kk => {
          const {
            id: ek
          } = kk.data;
          if (wk.set(ek, !1), !("base64" in kk.data)) return;
          const {
            base64: Ck,
            type: Xk,
            width: Sk,
            height: Tk
          } = kk.data;
          this.mutationCb({
            id: ek,
            type: jT["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Sk, Tk]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Ck
                  }],
                  type: Xk
                }]
              }, 0, 0]
            }]
          })
        };
        const Gk = 1e3 / kk;
        let Vk, Yk = 0;
        const dk = kk => {
          Yk && kk - Yk < Gk || (Yk = kk, (() => {
            const kk = [];
            return ek.document.querySelectorAll("canvas").forEach((ek => {
              VT(ek, Ck, Xk, !0) || kk.push(ek)
            })), kk
          })().forEach((async kk => {
            var ek;
            const Ck = this.mirror.getId(kk);
            if (wk.get(Ck)) return;
            if (0 === kk.width || 0 === kk.height) return;
            if (wk.set(Ck, !0), ["webgl", "webgl2"].includes(kk.__context)) {
              const Ck = kk.getContext(kk.__context);
              !1 === (null == (ek = null == Ck ? void 0 : Ck.getContextAttributes()) ? void 0 : ek.preserveDrawingBuffer) && Ck.clear(Ck.COLOR_BUFFER_BIT)
            }
            const Xk = await createImageBitmap(kk);
            ik.postMessage({
              id: Ck,
              bitmap: Xk,
              width: kk.width,
              height: kk.height,
              dataURLOptions: Sk.dataURLOptions
            }, [Xk])
          }))), Vk = requestAnimationFrame(dk)
        };
        Vk = requestAnimationFrame(dk), this.resetObservers = () => {
          Tk(), cancelAnimationFrame(Vk)
        }
      }
      initCanvasMutationObserver(kk, ek, Ck) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Xk = Pw(kk, ek, Ck, !1),
          Sk = function(kk, ek, Ck, Xk) {
            const Sk = [],
              Tk = Object.getOwnPropertyNames(ek.CanvasRenderingContext2D.prototype);
            for (const wk of Tk) try {
              if ("function" !== typeof ek.CanvasRenderingContext2D.prototype[wk]) continue;
              const Tk = Fo(ek.CanvasRenderingContext2D.prototype, wk, (function(Sk) {
                return function() {
                  for (var Tk = arguments.length, ik = new Array(Tk), Gk = 0; Gk < Tk; Gk++) ik[Gk] = arguments[Gk];
                  return VT(this.canvas, Ck, Xk, !0) || setTimeout((() => {
                    const Ck = Qw(ik, ek, this);
                    kk(this.canvas, {
                      type: jT["2D"],
                      property: wk,
                      args: Ck
                    })
                  }), 0), Sk.apply(this, ik)
                }
              }));
              Sk.push(Tk)
            } catch {
              const Ck = oT(ek.CanvasRenderingContext2D.prototype, wk, {
                set(ek) {
                  kk(this.canvas, {
                    type: jT["2D"],
                    property: wk,
                    args: [ek],
                    setter: !0
                  })
                }
              });
              Sk.push(Ck)
            }
            return () => {
              Sk.forEach((kk => kk()))
            }
          }(this.processMutation.bind(this), kk, ek, Ck),
          Tk = function(kk, ek, Ck, Xk) {
            const Sk = [];
            return "undefined" !== typeof ek.WebGLRenderingContext && Sk.push(...xw(ek.WebGLRenderingContext.prototype, jT.WebGL, kk, Ck, Xk, ek)), "undefined" !== typeof ek.WebGL2RenderingContext && Sk.push(...xw(ek.WebGL2RenderingContext.prototype, jT.WebGL2, kk, Ck, Xk, ek)), () => {
              Sk.forEach((kk => kk()))
            }
          }(this.processMutation.bind(this), kk, ek, Ck);
        this.resetObservers = () => {
          Xk(), Sk(), Tk()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const kk = ek => {
          this.rafStamps.latestId = ek, requestAnimationFrame(kk)
        };
        requestAnimationFrame(kk)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((kk, ek) => {
          const Ck = this.mirror.getId(ek);
          this.flushPendingCanvasMutationFor(ek, Ck)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(kk, ek) {
        if (this.frozen || this.locked) return;
        const Ck = this.pendingCanvasMutations.get(kk);
        if (!Ck || -1 === ek) return;
        const Xk = Ck.map((kk => {
            const {
              type: ek,
              ...Ck
            } = kk;
            return Ck
          })),
          {
            type: Sk
          } = Ck[0];
        this.mutationCb({
          id: ek,
          type: Sk,
          commands: Xk
        }), this.pendingCanvasMutations.delete(kk)
      }
    }
    class lw {
      constructor(kk) {
        Tk(this, "trackedLinkElements", new WeakSet), Tk(this, "mutationCb"), Tk(this, "adoptedStyleSheetCb"), Tk(this, "styleMirror", new pT), this.mutationCb = kk.mutationCb, this.adoptedStyleSheetCb = kk.adoptedStyleSheetCb
      }
      attachLinkElement(kk, ek) {
        "_cssText" in ek.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: ek.id,
            attributes: ek.attributes
          }]
        }), this.trackLinkElement(kk)
      }
      trackLinkElement(kk) {
        this.trackedLinkElements.has(kk) || (this.trackedLinkElements.add(kk), this.trackStylesheetInLinkElement(kk))
      }
      adoptStyleSheets(kk, ek) {
        if (0 === kk.length) return;
        const Ck = {
            id: ek,
            styleIds: []
          },
          Xk = [];
        for (const Sk of kk) {
          let kk;
          this.styleMirror.has(Sk) ? kk = this.styleMirror.getId(Sk) : (kk = this.styleMirror.add(Sk), Xk.push({
            styleId: kk,
            rules: Array.from(Sk.rules || CSSRule, ((kk, ek) => ({
              rule: pk(kk, Sk.href),
              index: ek
            })))
          })), Ck.styleIds.push(kk)
        }
        Xk.length > 0 && (Ck.styles = Xk), this.adoptedStyleSheetCb(Ck)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(kk) {}
    }
    class pw {
      constructor() {
        Tk(this, "nodeMap", new WeakMap), Tk(this, "active", !1)
      }
      inOtherBuffer(kk, ek) {
        const Ck = this.nodeMap.get(kk);
        return Ck && Array.from(Ck).some((kk => kk !== ek))
      }
      add(kk, ek) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(ek))
      }
      destroy() {}
    }
    let nw, fw, Zw, aw = !1;
    try {
      if (2 !== Array.from([1], (kk => 2 * kk))[0]) {
        const kk = document.createElement("iframe");
        document.body.appendChild(kk), Array.from = (null == (Xk = kk.contentWindow) ? void 0 : Xk.Array.from) || Array.from, document.body.removeChild(kk)
      }
    } catch (Qi) {
      console.debug("Unable to override Array.from", Qi)
    }
    const qw = fk();

    function bw() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: ek,
        checkoutEveryNms: Ck,
        checkoutEveryNth: Xk,
        blockClass: Sk = "rr-block",
        blockSelector: Tk = null,
        ignoreClass: wk = "rr-ignore",
        ignoreSelector: ik = null,
        maskTextClass: Gk = "rr-mask",
        maskTextSelector: Vk = null,
        inlineStylesheet: Yk = !0,
        maskAllInputs: dk,
        maskInputOptions: uk,
        slimDOMOptions: Kk,
        maskInputFn: Qk,
        maskTextFn: Jk,
        hooks: Pk,
        packFn: xk,
        sampling: ck = {},
        dataURLOptions: Ak = {},
        mousemoveWait: yk,
        recordDOM: Uk = !0,
        recordCanvas: Rk = !1,
        recordCrossOriginIframes: lk = !1,
        recordAfter: pk = ("DOMContentLoaded" === kk.recordAfter ? kk.recordAfter : "load"),
        userTriggeredOnInput: fk = !1,
        collectFonts: Zk = !1,
        inlineImages: ak = !1,
        plugins: qk,
        keepIframeSrcFn: bk = () => !1,
        ignoreCSSAttributes: rk = new Set([]),
        errorHandler: Mk
      } = kk;
      WT = Mk;
      const jk = !lk || window.parent === window;
      let Lk = !1;
      if (!jk) try {
        window.parent.document && (Lk = !1)
      } catch (gk) {
        Lk = !0
      }
      if (jk && !ek) throw new Error("emit function is required");
      if (!jk && !Lk) return () => {};
      void 0 !== yk && void 0 === ck.mousemove && (ck.mousemove = yk), qw.reset();
      const zk = !0 === dk ? {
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
        } : void 0 !== uk ? uk : {
          password: !0
        },
        hk = ie(Kk);
      let Dk;
      QT();
      let Ek = 0;
      const sk = kk => {
        for (const ek of qk || []) ek.eventProcessor && (kk = ek.eventProcessor(kk));
        return xk && !Lk && (kk = xk(kk)), kk
      };
      nw = (kk, Sk) => {
        var Tk;
        const wk = kk;
        if (wk.timestamp = Bo(), !(null == (Tk = vT[0]) ? void 0 : Tk.isFrozen()) || wk.type === qT.FullSnapshot || wk.type === qT.IncrementalSnapshot && wk.data.source === bT.Mutation || vT.forEach((kk => kk.unfreeze())), jk) null == ek || ek(sk(wk), Sk);
        else if (Lk) {
          const kk = {
            type: "rrweb",
            event: sk(wk),
            origin: window.location.origin,
            isCheckout: Sk
          };
          window.parent.postMessage(kk, "*")
        }
        if (wk.type === qT.FullSnapshot) Dk = wk, Ek = 0;
        else if (wk.type === qT.IncrementalSnapshot) {
          if (wk.data.source === bT.Mutation && wk.data.isAttachIframe) return;
          Ek++;
          const kk = Xk && Ek >= Xk,
            ek = Ck && wk.timestamp - Dk.timestamp > Ck;
          (kk || ek) && fw(!0)
        }
      };
      const Ik = kk => {
          nw({
            type: qT.IncrementalSnapshot,
            data: {
              source: bT.Mutation,
              ...kk
            }
          })
        },
        tk = kk => nw({
          type: qT.IncrementalSnapshot,
          data: {
            source: bT.Scroll,
            ...kk
          }
        }),
        Wk = kk => nw({
          type: qT.IncrementalSnapshot,
          data: {
            source: bT.CanvasMutation,
            ...kk
          }
        }),
        Hk = new lw({
          mutationCb: Ik,
          adoptedStyleSheetCb: kk => nw({
            type: qT.IncrementalSnapshot,
            data: {
              source: bT.AdoptedStyleSheet,
              ...kk
            }
          })
        }),
        vk = new ww({
          mirror: qw,
          mutationCb: Ik,
          stylesheetManager: Hk,
          recordCrossOriginIframes: lk,
          wrappedEmit: nw
        });
      for (const nk of qk || []) nk.getMirror && nk.getMirror({
        nodeMirror: qw,
        crossOriginIframeMirror: vk.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: vk.crossOriginIframeStyleMirror
      });
      const mk = new pw;
      Zw = new Rw({
        recordCanvas: Rk,
        mutationCb: Wk,
        win: window,
        blockClass: Sk,
        blockSelector: Tk,
        mirror: qw,
        sampling: ck.canvas,
        dataURLOptions: Ak
      });
      const Ok = new iw({
        mutationCb: Ik,
        scrollCb: tk,
        bypassOptions: {
          blockClass: Sk,
          blockSelector: Tk,
          maskTextClass: Gk,
          maskTextSelector: Vk,
          inlineStylesheet: Yk,
          maskInputOptions: zk,
          dataURLOptions: Ak,
          maskTextFn: Jk,
          maskInputFn: Qk,
          recordCanvas: Rk,
          inlineImages: ak,
          sampling: ck,
          slimDOMOptions: hk,
          iframeManager: vk,
          stylesheetManager: Hk,
          canvasManager: Zw,
          keepIframeSrcFn: bk,
          processedNodeManager: mk
        },
        mirror: qw
      });
      fw = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Uk) return;
        nw({
          type: qT.Meta,
          data: {
            href: window.location.href,
            width: iT(),
            height: wT()
          }
        }, kk), Hk.reset(), Ok.init(), vT.forEach((kk => kk.lock()));
        const ek = function(kk, ek) {
          const {
            mirror: Ck = new nk,
            blockClass: Xk = "rr-block",
            blockSelector: Sk = null,
            maskTextClass: Tk = "rr-mask",
            maskTextSelector: wk = null,
            inlineStylesheet: ik = !0,
            inlineImages: Gk = !1,
            recordCanvas: Vk = !1,
            maskAllInputs: Yk = !1,
            maskTextFn: dk,
            maskInputFn: uk,
            slimDOM: Kk = !1,
            dataURLOptions: Qk,
            preserveWhiteSpace: Jk,
            onSerialize: Pk,
            onIframeLoad: xk,
            iframeLoadTimeout: ck,
            onStylesheetLoad: Ak,
            stylesheetLoadTimeout: yk,
            keepIframeSrcFn: Uk = () => !1
          } = ek;
          return Ge(kk, {
            doc: kk,
            mirror: Ck,
            blockClass: Xk,
            blockSelector: Sk,
            maskTextClass: Tk,
            maskTextSelector: wk,
            skipChild: !1,
            inlineStylesheet: ik,
            maskInputOptions: !0 === Yk ? {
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
            } : !1 === Yk ? {
              password: !0
            } : Yk,
            maskTextFn: dk,
            maskInputFn: uk,
            slimDOMOptions: ie(Kk),
            dataURLOptions: Qk,
            inlineImages: Gk,
            recordCanvas: Vk,
            preserveWhiteSpace: Jk,
            onSerialize: Pk,
            onIframeLoad: xk,
            iframeLoadTimeout: ck,
            onStylesheetLoad: Ak,
            stylesheetLoadTimeout: yk,
            keepIframeSrcFn: Uk,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: qw,
          blockClass: Sk,
          blockSelector: Tk,
          maskTextClass: Gk,
          maskTextSelector: Vk,
          inlineStylesheet: Yk,
          maskAllInputs: zk,
          maskTextFn: Jk,
          maskInputFn: Qk,
          slimDOM: hk,
          dataURLOptions: Ak,
          recordCanvas: Rk,
          inlineImages: ak,
          onSerialize: kk => {
            xT(kk, qw) && vk.addIframe(kk), cT(kk, qw) && Hk.trackLinkElement(kk), yT(kk) && Ok.addShadowRoot(kT.shadowRoot(kk), document)
          },
          onIframeLoad: (kk, ek) => {
            vk.attachIframe(kk, ek), Ok.observeAttachShadow(kk)
          },
          onStylesheetLoad: (kk, ek) => {
            Hk.attachLinkElement(kk, ek)
          },
          keepIframeSrcFn: bk
        });
        if (!ek) return console.warn("Failed to snapshot the document");
        nw({
          type: qT.FullSnapshot,
          data: {
            node: ek,
            initialOffset: TT(window)
          }
        }, kk), vT.forEach((kk => kk.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Hk.adoptStyleSheets(document.adoptedStyleSheets, qw.getId(document))
      };
      try {
        const kk = [],
          ek = kk => {
            var ek;
            return HT(Xw)({
              mutationCb: Ik,
              mousemoveCb: (kk, ek) => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: ek,
                  positions: kk
                }
              }),
              mouseInteractionCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.MouseInteraction,
                  ...kk
                }
              }),
              scrollCb: tk,
              viewportResizeCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.ViewportResize,
                  ...kk
                }
              }),
              inputCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.Input,
                  ...kk
                }
              }),
              mediaInteractionCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.MediaInteraction,
                  ...kk
                }
              }),
              styleSheetRuleCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.StyleSheetRule,
                  ...kk
                }
              }),
              styleDeclarationCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.StyleDeclaration,
                  ...kk
                }
              }),
              canvasMutationCb: Wk,
              fontCb: kk => nw({
                type: qT.IncrementalSnapshot,
                data: {
                  source: bT.Font,
                  ...kk
                }
              }),
              selectionCb: kk => {
                nw({
                  type: qT.IncrementalSnapshot,
                  data: {
                    source: bT.Selection,
                    ...kk
                  }
                })
              },
              customElementCb: kk => {
                nw({
                  type: qT.IncrementalSnapshot,
                  data: {
                    source: bT.CustomElement,
                    ...kk
                  }
                })
              },
              blockClass: Sk,
              ignoreClass: wk,
              ignoreSelector: ik,
              maskTextClass: Gk,
              maskTextSelector: Vk,
              maskInputOptions: zk,
              inlineStylesheet: Yk,
              sampling: ck,
              recordDOM: Uk,
              recordCanvas: Rk,
              inlineImages: ak,
              userTriggeredOnInput: fk,
              collectFonts: Zk,
              doc: kk,
              maskInputFn: Qk,
              maskTextFn: Jk,
              keepIframeSrcFn: bk,
              blockSelector: Tk,
              slimDOMOptions: hk,
              dataURLOptions: Ak,
              mirror: qw,
              iframeManager: vk,
              stylesheetManager: Hk,
              shadowDomManager: Ok,
              processedNodeManager: mk,
              canvasManager: Zw,
              ignoreCSSAttributes: rk,
              plugins: (null == (ek = null == qk ? void 0 : qk.filter((kk => kk.observer))) ? void 0 : ek.map((kk => ({
                observer: kk.observer,
                options: kk.options,
                callback: ek => nw({
                  type: qT.Plugin,
                  data: {
                    plugin: kk.name,
                    payload: ek
                  }
                })
              })))) || []
            }, Pk)
          };
        vk.addLoadListener((Ck => {
          try {
            kk.push(ek(Ck.contentDocument))
          } catch (Xk) {
            console.warn(Xk)
          }
        }));
        const Ck = () => {
          fw(), kk.push(ek(document)), aw = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Ck() : (kk.push(eT("DOMContentLoaded", (() => {
          nw({
            type: qT.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === pk && Ck()
        }))), kk.push(eT("load", (() => {
          nw({
            type: qT.Load,
            data: {}
          }), "load" === pk && Ck()
        }), window))), () => {
          kk.forEach((kk => {
            try {
              kk()
            } catch (ek) {
              String(ek).toLowerCase().includes("cross-origin") || console.warn(ek)
            }
          })), mk.destroy(), aw = !1, WT = void 0
        }
      } catch (Nk) {
        console.warn(Nk)
      }
    }

    function rw() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in ek.documentElement.style && !0 !== kk.__forceSmoothScrollPolyfill__) return;
      const Ck = kk.HTMLElement || kk.Element,
        Xk = {
          scroll: kk.scroll || kk.scrollTo,
          scrollBy: kk.scrollBy,
          elementScroll: Ck.prototype.scroll || ik,
          scrollIntoView: Ck.prototype.scrollIntoView
        },
        Sk = kk.performance && kk.performance.now ? kk.performance.now.bind(kk.performance) : Date.now;
      const Tk = (wk = kk.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(wk) ? 1 : 0);
      var wk;

      function ik(kk, ek) {
        this.scrollLeft = kk, this.scrollTop = ek
      }

      function Gk(kk) {
        if (null === kk || "object" !== typeof kk || void 0 === kk.behavior || "auto" === kk.behavior || "instant" === kk.behavior) return !0;
        if ("object" === typeof kk && "smooth" === kk.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + kk.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Vk(kk, ek) {
        return "Y" === ek ? kk.clientHeight + Tk < kk.scrollHeight : "X" === ek ? kk.clientWidth + Tk < kk.scrollWidth : void 0
      }

      function Yk(ek, Ck) {
        const Xk = kk.getComputedStyle(ek, null)["overflow" + Ck];
        return "auto" === Xk || "scroll" === Xk
      }

      function dk(kk) {
        const ek = Vk(kk, "Y") && Yk(kk, "Y"),
          Ck = Vk(kk, "X") && Yk(kk, "X");
        return ek || Ck
      }

      function uk(ek) {
        let Ck, Xk, Tk, wk = (Sk() - ek.startTime) / 468;
        var ik;
        wk = wk > 1 ? 1 : wk, ik = wk, Ck = .5 * (1 - Math.cos(Math.PI * ik)), Xk = ek.startX + (ek.x - ek.startX) * Ck, Tk = ek.startY + (ek.y - ek.startY) * Ck, ek.method.call(ek.scrollable, Xk, Tk), Xk === ek.x && Tk === ek.y || kk.requestAnimationFrame(uk.bind(kk, ek))
      }

      function Kk(Ck, Tk, wk) {
        let Gk, Vk, Yk, dk;
        const Kk = Sk();
        Ck === ek.body ? (Gk = kk, Vk = kk.scrollX || kk.pageXOffset, Yk = kk.scrollY || kk.pageYOffset, dk = Xk.scroll) : (Gk = Ck, Vk = Ck.scrollLeft, Yk = Ck.scrollTop, dk = ik), uk({
          scrollable: Gk,
          method: dk,
          startTime: Kk,
          startX: Vk,
          startY: Yk,
          x: Tk,
          y: wk
        })
      }
      kk.scroll = kk.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Gk(arguments[0]) ? Kk.call(kk, ek.body, void 0 !== arguments[0].left ? ~~arguments[0].left : kk.scrollX || kk.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : kk.scrollY || kk.pageYOffset) : Xk.scroll.call(kk, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : kk.scrollX || kk.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : kk.scrollY || kk.pageYOffset))
      }, kk.scrollBy = function() {
        void 0 !== arguments[0] && (Gk(arguments[0]) ? Xk.scrollBy.call(kk, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Kk.call(kk, ek.body, ~~arguments[0].left + (kk.scrollX || kk.pageXOffset), ~~arguments[0].top + (kk.scrollY || kk.pageYOffset)))
      }, Ck.prototype.scroll = Ck.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Gk(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Xk.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const kk = arguments[0].left,
          ek = arguments[0].top;
        Kk.call(this, this, "undefined" === typeof kk ? this.scrollLeft : ~~kk, "undefined" === typeof ek ? this.scrollTop : ~~ek)
      }, Ck.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Gk(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Xk.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Ck.prototype.scrollIntoView = function() {
        if (!0 === Gk(arguments[0])) return void Xk.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Ck = function(kk) {
            for (; kk !== ek.body && !1 === dk(kk);) kk = kk.parentNode || kk.host;
            return kk
          }(this),
          Sk = Ck.getBoundingClientRect(),
          Tk = this.getBoundingClientRect();
        Ck !== ek.body ? (Kk.call(this, Ck, Ck.scrollLeft + Tk.left - Sk.left, Ck.scrollTop + Tk.top - Sk.top), "fixed" !== kk.getComputedStyle(Ck).position && kk.scrollBy({
          left: Sk.left,
          top: Sk.top,
          behavior: "smooth"
        })) : kk.scrollBy({
          left: Tk.left,
          top: Tk.top,
          behavior: "smooth"
        })
      }
    }
    bw.addCustomEvent = (kk, ek) => {
      if (!aw) throw new Error("please add custom event after start recording");
      nw({
        type: qT.Custom,
        data: {
          tag: kk,
          payload: ek
        }
      })
    }, bw.freezePage = () => {
      vT.forEach((kk => kk.freeze()))
    }, bw.takeFullSnapshot = kk => {
      if (!aw) throw new Error("please take full snapshot after start recording");
      fw(kk)
    }, bw.mirror = qw;
    class Mw {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ek = arguments.length > 1 ? arguments[1] : void 0;
        Tk(this, "timeOffset", 0), Tk(this, "speed"), Tk(this, "actions"), Tk(this, "raf", null), Tk(this, "lastTimestamp"), this.actions = kk, this.speed = ek.speed
      }
      addAction(kk) {
        const ek = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= kk.delay) this.actions.push(kk);
        else {
          const ek = this.findActionIndex(kk);
          this.actions.splice(ek, 0, kk)
        }
        ek && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const kk = performance.now();
        for (this.timeOffset += (kk - this.lastTimestamp) * this.speed, this.lastTimestamp = kk; this.actions.length;) {
          const kk = this.actions[0];
          if (!(this.timeOffset >= kk.delay)) break;
          this.actions.shift(), kk.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(kk) {
        this.speed = kk
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(kk) {
        let ek = 0,
          Ck = this.actions.length - 1;
        for (; ek <= Ck;) {
          const Xk = Math.floor((ek + Ck) / 2);
          if (this.actions[Xk].delay < kk.delay) ek = Xk + 1;
          else {
            if (!(this.actions[Xk].delay > kk.delay)) return Xk + 1;
            Ck = Xk - 1
          }
        }
        return ek
      }
    }

    function jw(kk, ek) {
      if (kk.type === qT.IncrementalSnapshot && kk.data.source === bT.MouseMove && kk.data.positions && kk.data.positions.length) {
        const Ck = kk.data.positions[0].timeOffset,
          Xk = kk.timestamp + Ck;
        return kk.delay = Xk - ek, Xk - ek
      }
      return kk.delay = kk.timestamp - ek, kk.delay
    }

    function Lw(kk, ek) {
      var Ck = "function" == typeof Symbol && kk[Symbol.iterator];
      if (!Ck) return kk;
      var Xk, Sk, Tk = Ck.call(kk),
        wk = [];
      try {
        for (;
          (void 0 === ek || ek-- > 0) && !(Xk = Tk.next()).done;) wk.push(Xk.value)
      } catch (ik) {
        Sk = {
          error: ik
        }
      } finally {
        try {
          Xk && !Xk.done && (Ck = Tk.return) && Ck.call(Tk)
        } finally {
          if (Sk) throw Sk.error
        }
      }
      return wk
    }
    var zw, hw;
    (hw = zw || (zw = {}))[hw.NotStarted = 0] = "NotStarted", hw[hw.Running = 1] = "Running", hw[hw.Stopped = 2] = "Stopped";
    var Dw = {
      type: "xstate.init"
    };

    function Ew(kk) {
      return void 0 === kk ? [] : [].concat(kk)
    }

    function sw(kk) {
      return {
        type: "xstate.assign",
        assignment: kk
      }
    }

    function Iw(kk, ek) {
      return "string" == typeof(kk = "string" == typeof kk && ek && ek[kk] ? ek[kk] : kk) ? {
        type: kk
      } : "function" == typeof kk ? {
        type: kk.name,
        exec: kk
      } : kk
    }

    function tw(kk) {
      return function(ek) {
        return kk === ek
      }
    }

    function Ww(kk) {
      return "string" == typeof kk ? {
        type: kk
      } : kk
    }

    function Hw(kk, ek) {
      return {
        value: kk,
        context: ek,
        actions: [],
        changed: !1,
        matches: tw(kk)
      }
    }

    function vw(kk, ek, Ck) {
      var Xk = ek,
        Sk = !1;
      return [kk.filter((function(kk) {
        if ("xstate.assign" === kk.type) {
          Sk = !0;
          var ek = Object.assign({}, Xk);
          return "function" == typeof kk.assignment ? ek = kk.assignment(Xk, Ck) : Object.keys(kk.assignment).forEach((function(Sk) {
            ek[Sk] = "function" == typeof kk.assignment[Sk] ? kk.assignment[Sk](Xk, Ck) : kk.assignment[Sk]
          })), Xk = ek, !1
        }
        return !0
      })), Xk, Sk]
    }

    function mw(kk, ek) {
      void 0 === ek && (ek = {});
      var Ck = Lw(vw(Ew(kk.states[kk.initial].entry).map((function(kk) {
          return Iw(kk, ek.actions)
        })), kk.context, Dw), 2),
        Xk = Ck[0],
        Sk = Ck[1],
        Tk = {
          config: kk,
          _options: ek,
          initialState: {
            value: kk.initial,
            actions: Xk,
            context: Sk,
            matches: tw(kk.initial)
          },
          transition: function(ek, Ck) {
            var Xk, Sk, wk = "string" == typeof ek ? {
                value: ek,
                context: kk.context
              } : ek,
              ik = wk.value,
              Gk = wk.context,
              Vk = Ww(Ck),
              Yk = kk.states[ik];
            if (Yk.on) {
              var dk = Ew(Yk.on[Vk.type]);
              try {
                for (var uk = function(kk) {
                    var ek = "function" == typeof Symbol && Symbol.iterator,
                      Ck = ek && kk[ek],
                      Xk = 0;
                    if (Ck) return Ck.call(kk);
                    if (kk && "number" == typeof kk.length) return {
                      next: function() {
                        return kk && Xk >= kk.length && (kk = void 0), {
                          value: kk && kk[Xk++],
                          done: !kk
                        }
                      }
                    };
                    throw new TypeError(ek ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(dk), Kk = uk.next(); !Kk.done; Kk = uk.next()) {
                  var Qk = Kk.value;
                  if (void 0 === Qk) return Hw(ik, Gk);
                  var Jk = "string" == typeof Qk ? {
                      target: Qk
                    } : Qk,
                    Pk = Jk.target,
                    xk = Jk.actions,
                    ck = void 0 === xk ? [] : xk,
                    Ak = Jk.cond,
                    yk = void 0 === Ak ? function() {
                      return !0
                    } : Ak,
                    Uk = void 0 === Pk,
                    Rk = null != Pk ? Pk : ik,
                    lk = kk.states[Rk];
                  if (yk(Gk, Vk)) {
                    var pk = Lw(vw((Uk ? Ew(ck) : [].concat(Yk.exit, ck, lk.entry).filter((function(kk) {
                        return kk
                      }))).map((function(kk) {
                        return Iw(kk, Tk._options.actions)
                      })), Gk, Vk), 3),
                      nk = pk[0],
                      fk = pk[1],
                      Zk = pk[2],
                      ak = null != Pk ? Pk : ik;
                    return {
                      value: ak,
                      context: fk,
                      actions: nk,
                      changed: Pk !== ik || nk.length > 0 || Zk,
                      matches: tw(ak)
                    }
                  }
                }
              } catch (hw) {
                Xk = {
                  error: hw
                }
              } finally {
                try {
                  Kk && !Kk.done && (Sk = uk.return) && Sk.call(uk)
                } finally {
                  if (Xk) throw Xk.error
                }
              }
            }
            return Hw(ik, Gk)
          }
        };
      return Tk
    }
    var Ow = function(kk, ek) {
      return kk.actions.forEach((function(Ck) {
        var Xk = Ck.exec;
        return Xk && Xk(kk.context, ek)
      }))
    };

    function gw(kk) {
      var ek = kk.initialState,
        Ck = zw.NotStarted,
        Xk = new Set,
        Sk = {
          _machine: kk,
          send: function(Sk) {
            Ck === zw.Running && (ek = kk.transition(ek, Sk), Ow(ek, Ww(Sk)), Xk.forEach((function(kk) {
              return kk(ek)
            })))
          },
          subscribe: function(kk) {
            return Xk.add(kk), kk(ek), {
              unsubscribe: function() {
                return Xk.delete(kk)
              }
            }
          },
          start: function(Xk) {
            if (Xk) {
              var Tk = "object" == typeof Xk ? Xk : {
                context: kk.config.context,
                value: Xk
              };
              ek = {
                value: Tk.value,
                actions: [],
                context: Tk.context,
                matches: tw(Tk.value)
              }
            }
            return Ck = zw.Running, Ow(ek, Dw), Sk
          },
          stop: function() {
            return Ck = zw.Stopped, Xk.clear(), Sk
          },
          get state() {
            return ek
          },
          get status() {
            return Ck
          }
        };
      return Sk
    }

    function Nw(kk, ek) {
      let {
        getCastFn: Ck,
        applyEventsSynchronously: Xk,
        emitter: Sk
      } = ek;
      return gw(mw({
        id: "player",
        context: kk,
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
          castEvent: sw({
            lastPlayedEvent: (kk, ek) => "CAST_EVENT" === ek.type ? ek.payload.event : kk.lastPlayedEvent
          }),
          recordTimeOffset: sw(((kk, ek) => {
            let Ck = kk.timeOffset;
            return "payload" in ek && "timeOffset" in ek.payload && (Ck = ek.payload.timeOffset), {
              ...kk,
              timeOffset: Ck,
              baselineTime: kk.events[0].timestamp + Ck
            }
          })),
          play(kk) {
            var ek;
            const {
              timer: Tk,
              events: wk,
              baselineTime: ik,
              lastPlayedEvent: Gk
            } = kk;
            Tk.clear();
            for (const Ck of wk) jw(Ck, ik);
            const Vk = function(kk, ek) {
              for (let Ck = kk.length - 1; Ck >= 0; Ck--) {
                const Xk = kk[Ck];
                if (Xk.type === qT.Meta && Xk.timestamp <= ek) return kk.slice(Ck)
              }
              return kk
            }(wk, ik);
            let Yk = null == Gk ? void 0 : Gk.timestamp;
            (null == Gk ? void 0 : Gk.type) === qT.IncrementalSnapshot && Gk.data.source === bT.MouseMove && (Yk = Gk.timestamp + (null == (ek = Gk.data.positions[0]) ? void 0 : ek.timeOffset)), ik < (Yk || 0) && Sk.emit(zT.PlayBack);
            const dk = new Array;
            for (const Xk of Vk)
              if (!(Yk && Yk < ik && (Xk.timestamp <= Yk || Xk === Gk)))
                if (Xk.timestamp < ik) dk.push(Xk);
                else {
                  const kk = Ck(Xk, !1);
                  Tk.addAction({
                    doAction: () => {
                      kk()
                    },
                    delay: Xk.delay
                  })
                } Xk(dk), Sk.emit(zT.Flush), Tk.start()
          },
          pause(kk) {
            kk.timer.clear()
          },
          resetLastPlayedEvent: sw((kk => ({
            ...kk,
            lastPlayedEvent: null
          }))),
          startLive: sw({
            baselineTime: (kk, ek) => (kk.timer.start(), "TO_LIVE" === ek.type && ek.payload.baselineTime ? ek.payload.baselineTime : Date.now())
          }),
          addEvent: sw(((kk, ek) => {
            const {
              baselineTime: Xk,
              timer: Sk,
              events: Tk
            } = kk;
            if ("ADD_EVENT" === ek.type) {
              const {
                event: kk
              } = ek.payload;
              jw(kk, Xk);
              let wk = Tk.length - 1;
              if (!Tk[wk] || Tk[wk].timestamp <= kk.timestamp) Tk.push(kk);
              else {
                let ek = -1,
                  Ck = 0;
                for (; Ck <= wk;) {
                  const ek = Math.floor((Ck + wk) / 2);
                  Tk[ek].timestamp <= kk.timestamp ? Ck = ek + 1 : wk = ek - 1
                } - 1 === ek && (ek = Ck), Tk.splice(ek, 0, kk)
              }
              const ik = kk.timestamp < Xk,
                Gk = Ck(kk, ik);
              ik ? Gk() : Sk.isActive() && Sk.addAction({
                doAction: () => {
                  Gk()
                },
                delay: kk.delay
              })
            }
            return {
              ...kk,
              events: Tk
            }
          }))
        }
      }))
    }
    const Bw = new Map;

    function Fw(kk, ek) {
      let Ck = Bw.get(kk);
      return Ck || (Ck = new Map, Bw.set(kk, Ck)), Ck.has(ek) || Ck.set(ek, []), Ck.get(ek)
    }

    function ki(kk, ek, Ck) {
      return async Xk => {
        if (Xk && "object" === typeof Xk && "rr_type" in Xk) {
          if (Ck && (Ck.isUnchanged = !1), "ImageBitmap" === Xk.rr_type && "args" in Xk) {
            const Sk = await ki(kk, ek, Ck)(Xk.args);
            return await createImageBitmap.apply(null, Sk)
          }
          if ("index" in Xk) {
            if (Ck || null === ek) return Xk;
            const {
              rr_type: kk,
              index: Sk
            } = Xk;
            return Fw(ek, kk)[Sk]
          }
          if ("args" in Xk) {
            const {
              rr_type: Sk,
              args: Tk
            } = Xk;
            return new(0, window[Sk])(...await Promise.all(Tk.map(ki(kk, ek, Ck))))
          }
          if ("base64" in Xk) return function(kk) {
            var ek, Ck, Xk, Sk, Tk, wk = .75 * kk.length,
              ik = kk.length,
              Gk = 0;
            "=" === kk[kk.length - 1] && (wk--, "=" === kk[kk.length - 2] && wk--);
            var Vk = new ArrayBuffer(wk),
              Yk = new Uint8Array(Vk);
            for (ek = 0; ek < ik; ek += 4) Ck = Vw[kk.charCodeAt(ek)], Xk = Vw[kk.charCodeAt(ek + 1)], Sk = Vw[kk.charCodeAt(ek + 2)], Tk = Vw[kk.charCodeAt(ek + 3)], Yk[Gk++] = Ck << 2 | Xk >> 4, Yk[Gk++] = (15 & Xk) << 4 | Sk >> 2, Yk[Gk++] = (3 & Sk) << 6 | 63 & Tk;
            return Vk
          }(Xk.base64);
          if ("src" in Xk) {
            const ek = kk.get(Xk.src);
            if (ek) return ek;
            {
              const ek = new Image;
              return ek.src = Xk.src, kk.set(Xk.src, ek), ek
            }
          }
          if ("data" in Xk && "Blob" === Xk.rr_type) {
            const Sk = await Promise.all(Xk.data.map(ki(kk, ek, Ck)));
            return new Blob(Sk, {
              type: Xk.type
            })
          }
        } else if (Array.isArray(Xk)) {
          return await Promise.all(Xk.map(ki(kk, ek, Ck)))
        }
        return Xk
      }
    }
    const ei = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Ci(kk) {
      let {
        mutation: ek,
        target: Ck,
        type: Xk,
        imageMap: Sk,
        errorHandler: Tk
      } = kk;
      try {
        const kk = function(kk, ek) {
          try {
            return ek === jT.WebGL ? kk.getContext("webgl") || kk.getContext("experimental-webgl") : kk.getContext("webgl2")
          } catch (Ck) {
            return null
          }
        }(Ck, Xk);
        if (!kk) return;
        if (ek.setter) return void(kk[ek.property] = ek.args[0]);
        const Tk = kk[ek.property],
          wk = await Promise.all(ek.args.map(ki(Sk, kk)));
        ! function(kk, ek) {
          if (!(null == ek ? void 0 : ek.constructor)) return;
          const {
            name: Ck
          } = ek.constructor;
          if (!ei.includes(Ck)) return;
          const Xk = Fw(kk, Ck);
          Xk.includes(ek) || Xk.push(ek)
        }(kk, Tk.apply(kk, wk))
      } catch (wk) {
        Tk(ek, wk)
      }
    }
    async function Xi(kk) {
      let {
        event: ek,
        mutation: Ck,
        target: Xk,
        imageMap: Sk,
        canvasEventMap: Tk,
        errorHandler: wk
      } = kk;
      try {
        const kk = Tk.get(ek) || Ck,
          ik = "commands" in kk ? kk.commands : [kk];
        if ([jT.WebGL, jT.WebGL2].includes(Ck.type)) {
          for (let kk = 0; kk < ik.length; kk++) {
            const ek = ik[kk];
            await Ci({
              mutation: ek,
              type: Ck.type,
              target: Xk,
              imageMap: Sk,
              errorHandler: wk
            })
          }
          return
        }
        await async function(kk) {
          let {
            event: ek,
            mutations: Ck,
            target: Xk,
            imageMap: Sk,
            errorHandler: Tk
          } = kk;
          const wk = Xk.getContext("2d");
          if (!wk) return void Tk(Ck[0], new Error("Canvas context is null"));
          const ik = Ck.map((async kk => Promise.all(kk.args.map(ki(Sk, wk)))));
          (await Promise.all(ik)).forEach(((kk, Xk) => {
            const ik = Ck[Xk];
            try {
              if (ik.setter) return void(wk[ik.property] = ik.args[0]);
              const Ck = wk[ik.property];
              "drawImage" === ik.property && "string" === typeof ik.args[0] ? (Sk.get(ek), Ck.apply(wk, ik.args)) : Ck.apply(wk, kk)
            } catch (Gk) {
              Tk(ik, Gk)
            }
          }))
        }({
          event: ek,
          mutations: ik,
          target: Xk,
          imageMap: Sk,
          errorHandler: wk
        })
      } catch (ik) {
        wk(Ck, ik)
      }
    }
    class Si {
      constructor(kk) {
        Tk(this, "mediaMap", new Map), Tk(this, "warn"), Tk(this, "service"), Tk(this, "speedService"), Tk(this, "emitter"), Tk(this, "getCurrentTime"), Tk(this, "metadataCallbackMap", new Map), this.warn = kk.warn, this.service = kk.service, this.speedService = kk.speedService, this.emitter = kk.emitter, this.getCurrentTime = kk.getCurrentTime, this.emitter.on(zT.Start, this.start.bind(this)), this.emitter.on(zT.SkipStart, this.start.bind(this)), this.emitter.on(zT.Pause, this.pause.bind(this)), this.emitter.on(zT.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((ek, Ck) => {
          this.syncTargetWithState(Ck), kk.pause && Ck.pause()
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
      seekTo(kk) {
        let {
          time: ek,
          target: Ck,
          mediaState: Xk
        } = kk;
        if (Xk.isPlaying) {
          const kk = (ek - Xk.lastInteractionTimeOffset) / 1e3 * Xk.playbackRate,
            Sk = "duration" in Ck && Ck.duration;
          if (Number.isNaN(Sk)) return void this.waitForMetadata(Ck);
          let Tk = Xk.currentTimeAtLastInteraction + kk;
          Ck.loop && !1 !== Sk && (Tk %= Sk), Ck.currentTime = Tk
        } else Ck.pause(), Ck.currentTime = Xk.currentTimeAtLastInteraction
      }
      waitForMetadata(kk) {
        if (this.metadataCallbackMap.has(kk)) return;
        if (!("addEventListener" in kk)) return;
        const ek = () => {
          this.metadataCallbackMap.delete(kk);
          const ek = this.mediaMap.get(kk);
          ek && this.seekTo({
            time: this.getCurrentTime(),
            target: kk,
            mediaState: ek
          })
        };
        this.metadataCallbackMap.set(kk, ek), kk.addEventListener("loadedmetadata", ek, {
          once: !0
        })
      }
      getMediaStateFromMutation(kk) {
        let {
          target: ek,
          timeOffset: Ck,
          mutation: Xk
        } = kk;
        const Sk = this.mediaMap.get(ek),
          {
            type: Tk,
            playbackRate: wk,
            currentTime: ik,
            muted: Gk,
            volume: Vk,
            loop: Yk
          } = Xk;
        return {
          isPlaying: Tk === LT.Play || Tk !== LT.Pause && ((null == Sk ? void 0 : Sk.isPlaying) || null !== ek.getAttribute("autoplay")),
          currentTimeAtLastInteraction: ik ?? (null == Sk ? void 0 : Sk.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Ck,
          playbackRate: wk ?? (null == Sk ? void 0 : Sk.playbackRate) ?? 1,
          volume: Vk ?? (null == Sk ? void 0 : Sk.volume) ?? 1,
          muted: Gk ?? (null == Sk ? void 0 : Sk.muted) ?? null === ek.getAttribute("muted"),
          loop: Yk ?? (null == Sk ? void 0 : Sk.loop) ?? null === ek.getAttribute("loop")
        }
      }
      syncTargetWithState(kk) {
        const ek = this.mediaMap.get(kk);
        if (!ek) return;
        const {
          muted: Ck,
          loop: Xk,
          volume: Sk,
          isPlaying: Tk
        } = ek, wk = this.service.state.matches("paused"), ik = ek.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: kk,
            mediaState: ek
          }), kk.volume !== Sk && (kk.volume = Sk), kk.muted = Ck, kk.loop = Xk, kk.playbackRate !== ik && (kk.playbackRate = ik), Tk && !wk ? kk.play() : kk.pause()
        } catch (Gk) {
          this.warn(`Failed to replay media interactions: ${Gk.message||Gk}`)
        }
      }
      addMediaElements(kk, ek, Ck) {
        if (!["AUDIO", "VIDEO"].includes(kk.nodeName)) return;
        const Xk = kk,
          Sk = Ck.getMeta(Xk);
        if (!Sk || !("attributes" in Sk)) return;
        const Tk = this.service.state.matches("paused"),
          wk = Sk.attributes;
        let ik = !1;
        ik = wk.rr_mediaState ? "played" === wk.rr_mediaState : null !== Xk.getAttribute("autoplay"), ik && Tk && Xk.pause();
        let Gk = 1;
        "number" === typeof wk.rr_mediaPlaybackRate && (Gk = wk.rr_mediaPlaybackRate);
        let Vk = !1;
        Vk = "boolean" === typeof wk.rr_mediaMuted ? wk.rr_mediaMuted : null !== Xk.getAttribute("muted");
        let Yk = !1;
        Yk = "boolean" === typeof wk.rr_mediaLoop ? wk.rr_mediaLoop : null !== Xk.getAttribute("loop");
        let dk = 1;
        "number" === typeof wk.rr_mediaVolume && (dk = wk.rr_mediaVolume);
        let uk = 0;
        "number" === typeof wk.rr_mediaCurrentTime && (uk = wk.rr_mediaCurrentTime), this.mediaMap.set(Xk, {
          isPlaying: ik,
          currentTimeAtLastInteraction: uk,
          lastInteractionTimeOffset: ek,
          playbackRate: Gk,
          volume: dk,
          muted: Vk,
          loop: Yk
        }), this.syncTargetWithState(Xk)
      }
      mediaMutation(kk) {
        let {
          target: ek,
          timeOffset: Ck,
          mutation: Xk
        } = kk;
        this.mediaMap.set(ek, this.getMediaStateFromMutation({
          target: ek,
          timeOffset: Ck,
          mutation: Xk
        })), this.syncTargetWithState(ek)
      }
      isSupportedMediaElement(kk) {
        return ["AUDIO", "VIDEO"].includes(kk.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function oi(kk, ek) {
      if ("DIALOG" !== kk.nodeName || kk instanceof eo) return;
      const Ck = kk,
        Xk = Ck.open,
        Sk = Xk && Ck.matches("dialog:modal"),
        Tk = Ck.getAttribute("rr_open_mode"),
        wk = "string" === typeof(null == ek ? void 0 : ek.attributes.open) || "string" === typeof Ck.getAttribute("open"),
        ik = "modal" === Tk;
      Xk && !(Sk && "non-modal" === Tk || !Sk && ik) || (Ck.isConnected ? (Xk && Ck.close(), wk && (ik ? Ck.showModal() : Ck.show())) : console.warn("dialog is not attached to the dom", Ck))
    }

    function Ti(kk, ek) {
      if ("DIALOG" !== kk.nodeName || kk instanceof eo) return;
      const Ck = kk;
      Ck.isConnected ? null === ek.attributes.open && (Ck.removeAttribute("open"), Ck.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Ck)
    }
    const wi = function(kk) {
        return {
          all: kk = kk || new Map,
          on: function(ek, Ck) {
            var Xk = kk.get(ek);
            Xk ? Xk.push(Ck) : kk.set(ek, [Ck])
          },
          off: function(ek, Ck) {
            var Xk = kk.get(ek);
            Xk && (Ck ? Xk.splice(Xk.indexOf(Ck) >>> 0, 1) : kk.set(ek, []))
          },
          emit: function(ek, Ck) {
            var Xk = kk.get(ek);
            Xk && Xk.slice().map((function(kk) {
              kk(Ck)
            })), (Xk = kk.get("*")) && Xk.slice().map((function(kk) {
              kk(ek, Ck)
            }))
          }
        }
      },
      ii = "[replayer]",
      Gi = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Vi(kk) {
      return kk.type == qT.IncrementalSnapshot && (kk.data.source == bT.TouchMove || kk.data.source == bT.MouseInteraction && kk.data.type == rT.TouchStart)
    }
    class Yi {
      constructor(kk, ek) {
        var Ck = this;
        if (Tk(this, "wrapper"), Tk(this, "iframe"), Tk(this, "UNSAFE_replayCanvas", !1), Tk(this, "service"), Tk(this, "speedService"), Tk(this, "config"), Tk(this, "usingVirtualDom", !1), Tk(this, "virtualDom", new po), Tk(this, "mouse"), Tk(this, "mouseTail", null), Tk(this, "tailPositions", []), Tk(this, "emitter", wi()), Tk(this, "nextUserInteractionEvent"), Tk(this, "legacy_missingNodeRetryMap", {}), Tk(this, "cache", BC()), Tk(this, "imageMap", new Map), Tk(this, "canvasEventMap", new Map), Tk(this, "mirror", fk()), Tk(this, "styleMirror", new pT), Tk(this, "mediaManager"), Tk(this, "firstFullSnapshot", null), Tk(this, "newDocumentQueue", []), Tk(this, "mousePos", null), Tk(this, "touchActive", null), Tk(this, "lastMouseDownEvent", null), Tk(this, "lastHoveredRootNode"), Tk(this, "lastSelectionData", null), Tk(this, "constructedStyleMutations", []), Tk(this, "adoptedStyleSheets", []), Tk(this, "handleResize", (kk => {
            this.iframe.style.display = "inherit";
            for (const ek of [this.mouseTail, this.iframe]) ek && (ek.setAttribute("width", String(kk.width)), ek.setAttribute("height", String(kk.height)))
          })), Tk(this, "applyEventsSynchronously", (kk => {
            for (const ek of kk) {
              switch (ek.type) {
                case qT.DomContentLoaded:
                case qT.Load:
                  continue;
                case qT.FullSnapshot:
                case qT.Meta:
                case qT.Plugin:
                case qT.IncrementalSnapshot:
              }
              this.getCastFn(ek, !0)()
            }
          })), Tk(this, "getCastFn", (function(kk) {
            let ek, Xk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (kk.type) {
              case qT.DomContentLoaded:
              case qT.Load:
                break;
              case qT.Custom:
                ek = () => {
                  Ck.emitter.emit(zT.CustomEvent, kk)
                };
                break;
              case qT.Meta:
                ek = () => Ck.emitter.emit(zT.Resize, {
                  width: kk.data.width,
                  height: kk.data.height
                });
                break;
              case qT.FullSnapshot:
                ek = () => {
                  var ek;
                  if (Ck.firstFullSnapshot) {
                    if (Ck.firstFullSnapshot === kk) return void(Ck.firstFullSnapshot = !0)
                  } else Ck.firstFullSnapshot = !0;
                  Ck.mediaManager.reset(), Ck.styleMirror.reset(), Ck.rebuildFullSnapshot(kk, Xk), null == (ek = Ck.iframe.contentWindow) || ek.scrollTo(kk.data.initialOffset)
                };
                break;
              case qT.IncrementalSnapshot:
                ek = () => {
                  if (Ck.applyIncremental(kk, Xk), !Xk && (kk === Ck.nextUserInteractionEvent && (Ck.nextUserInteractionEvent = null, Ck.backToNormal()), Ck.config.skipInactive && !Ck.nextUserInteractionEvent)) {
                    for (const ek of Ck.service.state.context.events)
                      if (!(ek.timestamp <= kk.timestamp) && Ck.isUserInteraction(ek)) {
                        ek.delay - kk.delay > Ck.config.inactivePeriodThreshold * Ck.speedService.state.context.timer.speed && (Ck.nextUserInteractionEvent = ek);
                        break
                      } if (Ck.nextUserInteractionEvent) {
                      const ek = Ck.nextUserInteractionEvent.delay - kk.delay,
                        Xk = {
                          speed: Math.min(Math.round(ek / 5e3), Ck.config.maxSpeed)
                        };
                      Ck.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Xk
                      }), Ck.emitter.emit(zT.SkipStart, Xk)
                    }
                  }
                }
            }
            return () => {
              ek && ek();
              for (const ek of Ck.config.plugins || []) ek.handler && ek.handler(kk, Xk, {
                replayer: Ck
              });
              Ck.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: kk
                }
              });
              const Sk = Ck.service.state.context.events.length - 1;
              if (!Ck.config.liveMode && kk === Ck.service.state.context.events[Sk]) {
                const ek = () => {
                  Sk < Ck.service.state.context.events.length - 1 || (Ck.backToNormal(), Ck.service.send("END"), Ck.emitter.emit(zT.Finish))
                };
                let Xk = 50;
                kk.type === qT.IncrementalSnapshot && kk.data.source === bT.MouseMove && kk.data.positions.length && (Xk += Math.max(0, -kk.data.positions[0].timeOffset)), setTimeout(ek, Xk)
              }
              Ck.emitter.emit(zT.EventCast, kk)
            }
          })), !(null == ek ? void 0 : ek.liveMode) && kk.length < 2) throw new Error("Replayer need at least 2 events.");
        const Xk = {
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
          mouseTail: Gi,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Xk, ek), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(zT.Resize, this.handleResize), this.setupDom();
        for (const Tk of this.config.plugins || []) Tk.getMirror && Tk.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(zT.Flush, (() => {
          if (this.usingVirtualDom) {
            const Ck = {
              mirror: this.mirror,
              applyCanvas: (kk, ek, Ck) => {
                Xi({
                  event: kk,
                  mutation: ek,
                  target: Ck,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (kk, ek) => {
                kk.source === bT.StyleSheetRule ? this.applyStyleSheetRule(kk, ek) : kk.source === bT.StyleDeclaration && this.applyStyleDeclaration(kk, ek)
              },
              afterAppend: (kk, ek) => {
                for (const Ck of this.config.plugins || []) Ck.onBuild && Ck.onBuild(kk, {
                  id: ek,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              co(this.iframe.contentDocument, this.virtualDom, Ck, this.virtualDom.mirror)
            } catch (kk) {
              this.warn(kk)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const kk in this.legacy_missingNodeRetryMap) try {
                const ek = this.legacy_missingNodeRetryMap[kk],
                  Xk = yo(ek.node, this.mirror, this.virtualDom.mirror);
                co(Xk, ek.node, Ck, this.virtualDom.mirror), ek.node = Xk
              } catch (ek) {
                this.warn(ek)
              }
            this.constructedStyleMutations.forEach((kk => {
              this.applyStyleSheetMutation(kk)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((kk => {
              this.applyAdoptedStyleSheet(kk)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [kk, ek] = this.lastMouseDownEvent;
            kk.dispatchEvent(ek)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(zT.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Sk = new Mw([], {
          speed: this.config.speed
        });
        this.service = Nw({
          events: kk.map((kk => ek && ek.unpackFn ? ek.unpackFn(kk) : kk)).sort(((kk, ek) => kk.timestamp - ek.timestamp)),
          timer: Sk,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((kk => {
          this.emitter.emit(zT.StateChange, {
            player: kk
          })
        })), this.speedService = gw(mw({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Sk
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
            setSpeed: (kk, ek) => {
              "payload" in ek && kk.timer.setSpeed(ek.payload.speed)
            },
            recordSpeed: sw({
              normalSpeed: kk => kk.timer.speed
            }),
            restoreSpeed: kk => {
              kk.timer.setSpeed(kk.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((kk => {
          this.emitter.emit(zT.StateChange, {
            speed: kk
          })
        })), this.mediaManager = new Si({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const wk = this.service.state.context.events.find((kk => kk.type === qT.Meta)),
          ik = this.service.state.context.events.find((kk => kk.type === qT.FullSnapshot));
        if (wk) {
          const {
            width: kk,
            height: ek
          } = wk.data;
          setTimeout((() => {
            this.emitter.emit(zT.Resize, {
              width: kk,
              height: ek
            })
          }), 0)
        }
        ik && setTimeout((() => {
          var kk;
          this.firstFullSnapshot || (this.firstFullSnapshot = ik, this.rebuildFullSnapshot(ik), null == (kk = this.iframe.contentWindow) || kk.scrollTo(ik.data.initialOffset))
        }), 1), this.service.state.context.events.find(Vi) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(kk, ek) {
        return this.emitter.on(kk, ek), this
      }
      off(kk, ek) {
        return this.emitter.off(kk, ek), this
      }
      setConfig(kk) {
        Object.keys(kk).forEach((ek => {
          kk[ek], this.config[ek] = kk[ek]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof kk.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: kk.speed
          }
        }), "undefined" !== typeof kk.mouseTail && (!1 === kk.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const kk = this.service.state.context.events[0],
          ek = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: kk.timestamp,
          endTime: ek.timestamp,
          totalTime: ek.timestamp - kk.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: kk,
          events: ek
        } = this.service.state.context;
        return kk - ek[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var ek, Ck;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: kk
          }
        }), null == (Ck = null == (ek = this.iframe.contentDocument) ? void 0 : ek.getElementsByTagName("html")[0]) || Ck.classList.remove("rrweb-paused"), this.emitter.emit(zT.Start)
      }
      pause(kk) {
        var ek, Ck;
        void 0 === kk && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof kk && (this.play(kk), this.service.send({
          type: "PAUSE"
        })), null == (Ck = null == (ek = this.iframe.contentDocument) ? void 0 : ek.getElementsByTagName("html")[0]) || Ck.classList.add("rrweb-paused"), this.emitter.emit(zT.Pause)
      }
      resume() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(kk), this.emitter.emit(zT.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(zT.Destroy)
      }
      startLive(kk) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: kk
          }
        })
      }
      addEvent(kk) {
        const ek = this.config.unpackFn ? this.config.unpackFn(kk) : kk;
        Vi(ek) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: ek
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
        this.cache = BC()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(kk) {
          var ek;
          if (!kk.root.isConnected) throw new Error(FC);
          const Ck = kk.root.ownerDocument.createElement("iframe");
          for (const [Sk, Tk] of Object.entries(kk.iframeAttributes || {})) "sandbox" !== Sk && Ck.setAttribute(Sk, Tk);
          Ck.setAttribute("sandbox", "allow-same-origin"), kk.root.appendChild(Ck);
          const Xk = Ck.contentDocument;
          if (!Xk || !Ck.contentWindow) throw null == (ek = Ck.parentNode) || ek.removeChild(Ck), new Error(FC);
          return kX.add(Xk), Ck
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (rw(this.iframe.contentWindow, this.iframe.contentDocument), QT(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Ck = [],
          Xk = new Set,
          Sk = (ek, Sk) => {
            if ("DIALOG" === ek.nodeName && Xk.add(ek), this.collectIframeAndAttachDocument(Ck, ek), this.mediaManager.isSupportedMediaElement(ek)) {
              const {
                events: Ck
              } = this.service.state.context;
              this.mediaManager.addMediaElements(ek, kk.timestamp - Ck[0].timestamp, this.mirror)
            }
            for (const kk of this.config.plugins || []) kk.onBuild && kk.onBuild(ek, {
              id: Sk,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), oX(kk.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Sk,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Sk(this.iframe.contentDocument, kk.data.node.id);
        for (const {
            mutationInQueue: ik,
            builtNode: Gk
          }
          of Ck) this.attachDocumentToIframe(ik, Gk), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== ik));
        const {
          documentElement: Tk,
          head: wk
        } = this.iframe.contentDocument;
        this.insertStyleRules(Tk, wk), Xk.forEach((kk => oi(kk))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(zT.FullsnapshotRebuilded, kk), ek || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(kk, ek) {
        var Ck;
        const Xk = (Sk = this.config.blockClass, [`.${Sk} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Sk;
        if (this.config.pauseAnimation && Xk.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Xk.length)
          if (this.usingVirtualDom) {
            const Ck = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Ck, Eo(Ck, this.virtualDom.unserializedId)), kk.insertBefore(Ck, ek), Ck.rules.push({
              source: bT.StyleSheetRule,
              adds: Xk.map(((kk, ek) => ({
                rule: kk,
                index: ek
              })))
            })
          } else {
            const Sk = document.createElement("style");
            kk.insertBefore(Sk, ek);
            for (let kk = 0; kk < Xk.length; kk++) null == (Ck = Sk.sheet) || Ck.insertRule(Xk[kk], kk)
          }
      }
      attachDocumentToIframe(kk, ek) {
        const Ck = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Xk = [],
          Sk = new Set,
          Tk = (kk, Tk) => {
            "DIALOG" === kk.nodeName && Sk.add(kk), this.collectIframeAndAttachDocument(Xk, kk);
            const wk = Ck.getMeta(kk);
            if ((null == wk ? void 0 : wk.type) === hT.Element && "HTML" === (null == wk ? void 0 : wk.tagName.toUpperCase())) {
              const {
                documentElement: kk,
                head: Ck
              } = ek.contentDocument;
              this.insertStyleRules(kk, Ck)
            }
            if (!this.usingVirtualDom)
              for (const ek of this.config.plugins || []) ek.onBuild && ek.onBuild(kk, {
                id: Tk,
                replayer: this
              })
          };
        SX(kk.node, {
          doc: ek.contentDocument,
          mirror: Ck,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Tk,
          cache: this.cache
        }), Tk(ek.contentDocument, kk.node.id);
        for (const {
            mutationInQueue: wk,
            builtNode: ik
          }
          of Xk) this.attachDocumentToIframe(wk, ik), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== wk));
        Sk.forEach((kk => oi(kk)))
      }
      collectIframeAndAttachDocument(kk, ek) {
        if (xT(ek, this.mirror)) {
          const Ck = this.newDocumentQueue.find((kk => kk.parentId === this.mirror.getId(ek)));
          Ck && kk.push({
            mutationInQueue: Ck,
            builtNode: ek
          })
        }
      }
      waitForStylesheetLoad() {
        var kk;
        const ek = null == (kk = this.iframe.contentDocument) ? void 0 : kk.head;
        if (ek) {
          const kk = new Set;
          let Ck, Xk = this.service.state;
          const Sk = () => {
            Xk = this.service.state
          };
          this.emitter.on(zT.Start, Sk), this.emitter.on(zT.Pause, Sk);
          const Tk = () => {
            this.emitter.off(zT.Start, Sk), this.emitter.off(zT.Pause, Sk)
          };
          ek.querySelectorAll('link[rel="stylesheet"]').forEach((ek => {
            ek.sheet || (kk.add(ek), ek.addEventListener("load", (() => {
              kk.delete(ek), 0 === kk.size && -1 !== Ck && (Xk.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(zT.LoadStylesheetEnd), Ck && clearTimeout(Ck), Tk())
            })))
          })), kk.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(zT.LoadStylesheetStart), Ck = setTimeout((() => {
            Xk.matches("playing") && this.play(this.getCurrentTime()), Ck = -1, Tk()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const kk = [];
        for (const ek of this.service.state.context.events)
          if (ek.type === qT.IncrementalSnapshot && ek.data.source === bT.CanvasMutation) {
            kk.push(this.deserializeAndPreloadCanvasEvents(ek.data, ek));
            ("commands" in ek.data ? ek.data.commands : [ek.data]).forEach((kk => {
              this.preloadImages(kk, ek)
            }))
          } return Promise.all(kk)
      }
      preloadImages(kk, ek) {
        if ("drawImage" === kk.property && "string" === typeof kk.args[0] && !this.imageMap.has(ek)) {
          const kk = document.createElement("canvas"),
            ek = kk.getContext("2d"),
            Ck = null == ek ? void 0 : ek.createImageData(kk.width, kk.height);
          null == ek || ek.putImageData(Ck, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(kk, ek) {
        if (!this.canvasEventMap.has(ek)) {
          const Ck = {
            isUnchanged: !0
          };
          if ("commands" in kk) {
            const Xk = await Promise.all(kk.commands.map((async kk => {
              const ek = await Promise.all(kk.args.map(ki(this.imageMap, null, Ck)));
              return {
                ...kk,
                args: ek
              }
            })));
            !1 === Ck.isUnchanged && this.canvasEventMap.set(ek, {
              ...kk,
              commands: Xk
            })
          } else {
            const Xk = await Promise.all(kk.args.map(ki(this.imageMap, null, Ck)));
            !1 === Ck.isUnchanged && this.canvasEventMap.set(ek, {
              ...kk,
              args: Xk
            })
          }
        }
      }
      applyIncremental(kk, ek) {
        var Ck, Xk, Sk;
        const {
          data: Tk
        } = kk;
        switch (Tk.source) {
          case bT.Mutation:
            try {
              this.applyMutation(Tk, ek)
            } catch (wk) {
              this.warn(`Exception in mutation ${wk.message||wk}`, Tk)
            }
            break;
          case bT.Drag:
          case bT.TouchMove:
          case bT.MouseMove:
            if (ek) {
              const kk = Tk.positions[Tk.positions.length - 1];
              this.mousePos = {
                x: kk.x,
                y: kk.y,
                id: kk.id,
                debugData: Tk
              }
            } else Tk.positions.forEach((Ck => {
              const Xk = {
                doAction: () => {
                  this.moveAndHover(Ck.x, Ck.y, Ck.id, ek, Tk)
                },
                delay: Ck.timeOffset + kk.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Xk)
            })), this.timer.addAction({
              doAction() {},
              delay: kk.delay - (null == (Ck = Tk.positions[0]) ? void 0 : Ck.timeOffset)
            });
            break;
          case bT.MouseInteraction: {
            if (-1 === Tk.id) break;
            const kk = new Event(ak(rT[Tk.type])),
              Ck = this.mirror.getNode(Tk.id);
            if (!Ck) return this.debugNodeNotFound(Tk, Tk.id);
            this.emitter.emit(zT.MouseInteraction, {
              type: Tk.type,
              target: Ck
            });
            const {
              triggerFocus: Xk
            } = this.config;
            switch (Tk.type) {
              case rT.Blur:
                "blur" in Ck && Ck.blur();
                break;
              case rT.Focus:
                Xk && Ck.focus && Ck.focus({
                  preventScroll: !0
                });
                break;
              case rT.Click:
              case rT.TouchStart:
              case rT.TouchEnd:
              case rT.MouseDown:
              case rT.MouseUp:
                ek ? (Tk.type === rT.TouchStart ? this.touchActive = !0 : Tk.type === rT.TouchEnd && (this.touchActive = !1), Tk.type === rT.MouseDown ? this.lastMouseDownEvent = [Ck, kk] : Tk.type === rT.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Tk.x || 0,
                  y: Tk.y || 0,
                  id: Tk.id,
                  debugData: Tk
                }) : (Tk.type === rT.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Tk.x || 0, Tk.y || 0, Tk.id, ek, Tk), Tk.type === rT.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Tk.type === rT.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Tk.type === rT.TouchEnd ? this.mouse.classList.remove("touch-active") : Ck.dispatchEvent(kk));
                break;
              case rT.TouchCancel:
                ek ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Ck.dispatchEvent(kk)
            }
            break
          }
          case bT.Scroll:
            if (-1 === Tk.id) break;
            if (this.usingVirtualDom) {
              const kk = this.virtualDom.mirror.getNode(Tk.id);
              if (!kk) return this.debugNodeNotFound(Tk, Tk.id);
              kk.scrollData = Tk;
              break
            }
            this.applyScroll(Tk, ek);
            break;
          case bT.ViewportResize:
            this.emitter.emit(zT.Resize, {
              width: Tk.width,
              height: Tk.height
            });
            break;
          case bT.Input:
            if (-1 === Tk.id) break;
            if (this.usingVirtualDom) {
              const kk = this.virtualDom.mirror.getNode(Tk.id);
              if (!kk) return this.debugNodeNotFound(Tk, Tk.id);
              kk.inputData = Tk;
              break
            }
            this.applyInput(Tk);
            break;
          case bT.MediaInteraction: {
            const ek = this.usingVirtualDom ? this.virtualDom.mirror.getNode(Tk.id) : this.mirror.getNode(Tk.id);
            if (!ek) return this.debugNodeNotFound(Tk, Tk.id);
            const Ck = ek,
              {
                events: Xk
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Ck,
              timeOffset: kk.timestamp - Xk[0].timestamp,
              mutation: Tk
            });
            break
          }
          case bT.StyleSheetRule:
          case bT.StyleDeclaration:
            this.usingVirtualDom ? Tk.styleId ? this.constructedStyleMutations.push(Tk) : Tk.id && (null == (Xk = this.virtualDom.mirror.getNode(Tk.id)) || Xk.rules.push(Tk)) : this.applyStyleSheetMutation(Tk);
            break;
          case bT.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const ek = this.virtualDom.mirror.getNode(Tk.id);
              if (!ek) return this.debugNodeNotFound(Tk, Tk.id);
              ek.canvasMutations.push({
                event: kk,
                mutation: Tk
              })
            } else {
              const ek = this.mirror.getNode(Tk.id);
              if (!ek) return this.debugNodeNotFound(Tk, Tk.id);
              Xi({
                event: kk,
                mutation: Tk,
                target: ek,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case bT.Font:
            try {
              const kk = new FontFace(Tk.family, Tk.buffer ? new Uint8Array(JSON.parse(Tk.fontSource)) : Tk.fontSource, Tk.descriptors);
              null == (Sk = this.iframe.contentDocument) || Sk.fonts.add(kk)
            } catch (wk) {
              this.warn(wk)
            }
            break;
          case bT.Selection:
            if (ek) {
              this.lastSelectionData = Tk;
              break
            }
            this.applySelection(Tk);
            break;
          case bT.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Tk) : this.applyAdoptedStyleSheet(Tk)
        }
      }
      applyMutation(kk, ek) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && ek && (this.usingVirtualDom = !0, ho(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Gk in this.legacy_missingNodeRetryMap) try {
            const kk = this.legacy_missingNodeRetryMap[Gk],
              ek = zo(kk.node, this.virtualDom, this.mirror);
            ek && (kk.node = ek)
          } catch (ik) {
            this.warn(ik)
          }
        const Ck = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        kk.removes = kk.removes.filter((ek => !!Ck.getNode(ek.id) || (this.warnNodeNotFound(kk, ek.id), !1))), kk.removes.forEach((ek => {
          var Xk;
          const Sk = Ck.getNode(ek.id);
          if (!Sk) return;
          let Tk = Ck.getNode(ek.parentId);
          if (!Tk) return this.warnNodeNotFound(kk, ek.parentId);
          if (ek.isShadow && yT(Tk) && (Tk = Tk.shadowRoot), Ck.removeNodeFromMap(Sk), Tk) try {
            Tk.removeChild(Sk), this.usingVirtualDom && "#text" === Sk.nodeName && "STYLE" === Tk.nodeName && (null == (Xk = Tk.rules) ? void 0 : Xk.length) > 0 && (Tk.rules = [])
          } catch (ik) {
            if (!(ik instanceof DOMException)) throw ik;
            this.warn("parent could not remove child in mutation", Tk, Sk, kk)
          }
        }));
        const Xk = {
            ...this.legacy_missingNodeRetryMap
          },
          Sk = [],
          Tk = kk => {
            var ek, Tk;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let wk = Ck.getNode(kk.parentId);
            if (!wk) return kk.node.type === hT.Document ? this.newDocumentQueue.push(kk) : Sk.push(kk);
            kk.node.isShadow && (yT(wk) || wk.attachShadow({
              mode: "open"
            }), wk = wk.shadowRoot);
            let ik = null,
              Gk = null;
            if (kk.previousId && (ik = Ck.getNode(kk.previousId)), kk.nextId && (Gk = Ck.getNode(kk.nextId)), (kk => {
                let ek = null;
                return kk.nextId && (ek = Ck.getNode(kk.nextId)), null !== kk.nextId && void 0 !== kk.nextId && -1 !== kk.nextId && !ek
              })(kk)) return Sk.push(kk);
            if (kk.node.rootId && !Ck.getNode(kk.node.rootId)) return;
            const Vk = kk.node.rootId ? Ck.getNode(kk.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (xT(wk, Ck)) return void this.attachDocumentToIframe(kk, wk);
            const Yk = (kk, ek) => {
                if (!this.usingVirtualDom) {
                  oi(kk);
                  for (const Ck of this.config.plugins || []) Ck.onBuild && Ck.onBuild(kk, {
                    id: ek,
                    replayer: this
                  })
                }
              },
              dk = SX(kk.node, {
                doc: Vk,
                mirror: Ck,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Yk
              });
            if (-1 === kk.previousId || -1 === kk.nextId) return void(Xk[kk.node.id] = {
              node: dk,
              mutation: kk
            });
            const uk = Ck.getMeta(wk);
            if (uk && uk.type === hT.Element && kk.node.type === hT.Text) {
              const kk = Array.isArray(wk.childNodes) ? wk.childNodes : Array.from(wk.childNodes);
              if ("textarea" === uk.tagName)
                for (const ek of kk) ek.nodeType === wk.TEXT_NODE && wk.removeChild(ek);
              else if ("style" === uk.tagName && 1 === kk.length)
                for (const ek of kk) ek.nodeType !== wk.TEXT_NODE || Ck.hasNode(ek) || (dk.textContent = ek.textContent, wk.removeChild(ek))
            } else if ((null == uk ? void 0 : uk.type) === hT.Document) {
              const Ck = wk;
              kk.node.type === hT.DocumentType && (null == (ek = Ck.childNodes[0]) ? void 0 : ek.nodeType) === Node.DOCUMENT_TYPE_NODE && Ck.removeChild(Ck.childNodes[0]), "HTML" === dk.nodeName && Ck.documentElement && Ck.removeChild(Ck.documentElement)
            }
            if (ik && ik.nextSibling && ik.nextSibling.parentNode ? wk.insertBefore(dk, ik.nextSibling) : Gk && Gk.parentNode ? wk.contains(Gk) ? wk.insertBefore(dk, Gk) : wk.insertBefore(dk, null) : wk.appendChild(dk), Yk(dk, kk.node.id), this.usingVirtualDom && "#text" === dk.nodeName && "STYLE" === wk.nodeName && (null == (Tk = wk.rules) ? void 0 : Tk.length) > 0 && (wk.rules = []), xT(dk, this.mirror)) {
              const kk = this.mirror.getId(dk),
                ek = this.newDocumentQueue.find((ek => ek.parentId === kk));
              ek && (this.attachDocumentToIframe(ek, dk), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== ek)))
            }(kk.previousId || kk.nextId) && this.legacy_resolveMissingNode(Xk, wk, dk, kk)
          };
        kk.adds.forEach((kk => {
          Tk(kk)
        }));
        const wk = Date.now();
        for (; Sk.length;) {
          const kk = JT(Sk);
          if (Sk.length = 0, Date.now() - wk > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", kk);
            break
          }
          for (const ek of kk) {
            Ck.getNode(ek.value.parentId) ? PT(ek, (kk => {
              Tk(kk)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", ek)
          }
        }
        Object.keys(Xk).length && Object.assign(this.legacy_missingNodeRetryMap, Xk), lT(kk.texts).forEach((ek => {
          var Xk;
          const Sk = Ck.getNode(ek.id);
          if (!Sk) {
            if (kk.removes.find((kk => kk.id === ek.id))) return;
            return this.warnNodeNotFound(kk, ek.id)
          }
          const Tk = Sk.parentElement;
          if (ek.value && Tk && "STYLE" === Tk.tagName ? Sk.textContent = NC(ek.value, this.cache) : Sk.textContent = ek.value, this.usingVirtualDom) {
            const kk = Sk.parentNode;
            (null == (Xk = null == kk ? void 0 : kk.rules) ? void 0 : Xk.length) > 0 && (kk.rules = [])
          }
        })), kk.attributes.forEach((ek => {
          var Xk;
          const Sk = Ck.getNode(ek.id);
          if (!Sk) {
            if (kk.removes.find((kk => kk.id === ek.id))) return;
            return this.warnNodeNotFound(kk, ek.id)
          }
          for (const kk in ek.attributes)
            if ("string" === typeof kk) {
              const wk = ek.attributes[kk];
              if (null === wk) Sk.removeAttribute(kk), "open" === kk && Ti(Sk, ek);
              else if ("string" === typeof wk) try {
                if ("_cssText" === kk && ("LINK" === Sk.nodeName || "STYLE" === Sk.nodeName)) try {
                  const kk = Ck.getMeta(Sk),
                    Xk = SX({
                      ...kk,
                      attributes: {
                        ...kk.attributes,
                        ...ek.attributes
                      }
                    }, {
                      doc: Sk.ownerDocument,
                      mirror: Ck,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(kk.attributes, ek.attributes);
                  const Tk = Sk.nextSibling,
                    wk = Sk.parentNode;
                  if (Xk && wk) {
                    wk.removeChild(Sk), wk.insertBefore(Xk, Tk), Ck.replace(ek.id, Xk);
                    break
                  }
                } catch (Tk) {}
                if ("value" === kk && "TEXTAREA" === Sk.nodeName) {
                  const kk = Sk;
                  kk.childNodes.forEach((ek => kk.removeChild(ek)));
                  const ek = null == (Xk = Sk.ownerDocument) ? void 0 : Xk.createTextNode(wk);
                  ek && kk.appendChild(ek)
                } else Sk.setAttribute(kk, wk);
                "rr_open_mode" === kk && "DIALOG" === Sk.nodeName && oi(Sk, ek)
              } catch (ik) {
                this.warn("An error occurred may due to the checkout feature.", ik)
              } else if ("style" === kk) {
                const kk = wk,
                  ek = Sk;
                for (const Ck in kk)
                  if (!1 === kk[Ck]) ek.style.removeProperty(Ck);
                  else if (kk[Ck] instanceof Array) {
                  const Xk = kk[Ck];
                  ek.style.setProperty(Ck, Xk[0], Xk[1])
                } else {
                  const Xk = kk[Ck];
                  ek.style.setProperty(Ck, Xk)
                }
              }
            }
        }))
      }
      applyScroll(kk, ek) {
        var Ck, Xk;
        const Sk = this.mirror.getNode(kk.id);
        if (!Sk) return this.debugNodeNotFound(kk, kk.id);
        const Tk = this.mirror.getMeta(Sk);
        if (Sk === this.iframe.contentDocument) null == (Ck = this.iframe.contentWindow) || Ck.scrollTo({
          top: kk.y,
          left: kk.x,
          behavior: ek ? "auto" : "smooth"
        });
        else if ((null == Tk ? void 0 : Tk.type) === hT.Document) null == (Xk = Sk.defaultView) || Xk.scrollTo({
          top: kk.y,
          left: kk.x,
          behavior: ek ? "auto" : "smooth"
        });
        else try {
          Sk.scrollTo({
            top: kk.y,
            left: kk.x,
            behavior: ek ? "auto" : "smooth"
          })
        } catch (wk) {}
      }
      applyInput(kk) {
        const ek = this.mirror.getNode(kk.id);
        if (!ek) return this.debugNodeNotFound(kk, kk.id);
        try {
          ek.checked = kk.isChecked, ek.value = kk.text
        } catch (Ck) {}
      }
      applySelection(kk) {
        try {
          const ek = new Set,
            Ck = kk.Ld.map((kk => {
              let {
                start: Ck,
                startOffset: Xk,
                end: Sk,
                endOffset: Tk
              } = kk;
              const wk = this.mirror.getNode(Ck),
                ik = this.mirror.getNode(Sk);
              if (!wk || !ik) return;
              const Gk = new Range;
              Gk.setStart(wk, Xk), Gk.setEnd(ik, Tk);
              const Vk = wk.ownerDocument,
                Yk = null == Vk ? void 0 : Vk.getSelection();
              return Yk && ek.add(Yk), {
                range: Gk,
                selection: Yk
              }
            }));
          ek.forEach((kk => kk.removeAllRanges())), Ck.forEach((kk => {
            var ek;
            return kk && (null == (ek = kk.selection) ? void 0 : ek.addRange(kk.range))
          }))
        } catch (ek) {}
      }
      applyStyleSheetMutation(kk) {
        var ek;
        let Ck = null;
        kk.styleId ? Ck = this.styleMirror.getStyle(kk.styleId) : kk.id && (Ck = (null == (ek = this.mirror.getNode(kk.id)) ? void 0 : ek.sheet) || null), Ck && (kk.source === bT.StyleSheetRule ? this.applyStyleSheetRule(kk, Ck) : kk.source === bT.StyleDeclaration && this.applyStyleDeclaration(kk, Ck))
      }
      applyStyleSheetRule(kk, ek) {
        var Ck, Xk, Sk, Tk;
        if (null == (Ck = kk.adds) || Ck.forEach((kk => {
            let {
              rule: Ck,
              index: Xk
            } = kk;
            try {
              if (Array.isArray(Xk)) {
                const {
                  positions: kk,
                  index: Sk
                } = RT(Xk), Tk = UT(ek.cssRules, kk);
                null == Tk || Tk.insertRule(Ck, Sk)
              } else {
                const kk = void 0 === Xk ? void 0 : Math.min(Xk, ek.cssRules.length);
                null == ek || ek.insertRule(Ck, kk)
              }
            } catch (Sk) {}
          })), null == (Xk = kk.removes) || Xk.forEach((kk => {
            let {
              index: Ck
            } = kk;
            try {
              if (Array.isArray(Ck)) {
                const {
                  positions: kk,
                  index: Xk
                } = RT(Ck), Sk = UT(ek.cssRules, kk);
                null == Sk || Sk.deleteRule(Xk || 0)
              } else null == ek || ek.deleteRule(Ck)
            } catch (Xk) {}
          })), "string" === typeof kk.replace) try {
          null == (Sk = ek.replace) || Sk.call(ek, kk.replace)
        } catch (wk) {}
        if ("string" === typeof kk.replaceSync) try {
          null == (Tk = ek.replaceSync) || Tk.call(ek, kk.replaceSync)
        } catch (wk) {}
      }
      applyStyleDeclaration(kk, ek) {
        if (kk.set) {
          const Ck = UT(ek.rules, kk.index);
          (null == Ck ? void 0 : Ck.style) && Ck.style.setProperty(kk.set.property, kk.set.value, kk.set.priority)
        }
        if (kk.remove) {
          const Ck = UT(ek.rules, kk.index);
          (null == Ck ? void 0 : Ck.style) && Ck.style.removeProperty(kk.remove.property)
        }
      }
      applyAdoptedStyleSheet(kk) {
        var ek;
        const Ck = this.mirror.getNode(kk.id);
        if (!Ck) return;
        null == (ek = kk.styles) || ek.forEach((kk => {
          var ek;
          let Xk = null,
            Sk = null;
          if (yT(Ck) ? Sk = (null == (ek = Ck.ownerDocument) ? void 0 : ek.defaultView) || null : "#document" === Ck.nodeName && (Sk = Ck.defaultView), Sk) try {
            Xk = new Sk.CSSStyleSheet, this.styleMirror.add(Xk, kk.styleId), this.applyStyleSheetRule({
              source: bT.StyleSheetRule,
              adds: kk.rules
            }, Xk)
          } catch (Tk) {}
        }));
        let Xk = 0;
        const Sk = (kk, ek) => {
          const Ck = ek.map((kk => this.styleMirror.getStyle(kk))).filter((kk => null !== kk));
          yT(kk) ? kk.shadowRoot.adoptedStyleSheets = Ck : "#document" === kk.nodeName && (kk.adoptedStyleSheets = Ck), Ck.length !== ek.length && Xk < 10 && (setTimeout((() => Sk(kk, ek)), 0 + 100 * Xk), Xk++)
        };
        Sk(Ck, kk.styleIds)
      }
      legacy_resolveMissingNode(kk, ek, Ck, Xk) {
        const {
          previousId: Sk,
          nextId: Tk
        } = Xk, wk = Sk && kk[Sk], ik = Tk && kk[Tk];
        if (wk) {
          const {
            node: Xk,
            mutation: Sk
          } = wk;
          ek.insertBefore(Xk, Ck), delete kk[Sk.node.id], delete this.legacy_missingNodeRetryMap[Sk.node.id], (Sk.previousId || Sk.nextId) && this.legacy_resolveMissingNode(kk, ek, Xk, Sk)
        }
        if (ik) {
          const {
            node: Xk,
            mutation: Sk
          } = ik;
          ek.insertBefore(Xk, Ck.nextSibling), delete kk[Sk.node.id], delete this.legacy_missingNodeRetryMap[Sk.node.id], (Sk.previousId || Sk.nextId) && this.legacy_resolveMissingNode(kk, ek, Xk, Sk)
        }
      }
      moveAndHover(kk, ek, Ck, Xk, Sk) {
        const Tk = this.mirror.getNode(Ck);
        if (!Tk) return this.debugNodeNotFound(Sk, Ck);
        const wk = AT(Tk, this.iframe),
          ik = kk * wk.absoluteScale + wk.x,
          Gk = ek * wk.absoluteScale + wk.y;
        this.mouse.style.left = `${ik}px`, this.mouse.style.top = `${Gk}px`, Xk || this.drawMouseTail({
          x: ik,
          y: Gk
        }), this.hoverElements(Tk)
      }
      drawMouseTail(kk) {
        if (!this.mouseTail) return;
        const {
          lineCap: ek,
          lineWidth: Ck,
          strokeStyle: Xk,
          duration: Sk
        } = !0 === this.config.mouseTail ? Gi : Object.assign({}, Gi, this.config.mouseTail), Tk = () => {
          if (!this.mouseTail) return;
          const kk = this.mouseTail.getContext("2d");
          kk && this.tailPositions.length && (kk.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), kk.beginPath(), kk.lineWidth = Ck, kk.lineCap = ek, kk.strokeStyle = Xk, kk.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ek => kk.lineTo(ek.x, ek.y))), kk.stroke())
        };
        this.tailPositions.push(kk), Tk(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((ek => ek !== kk)), Tk()
        }), Sk / this.speedService.state.context.timer.speed)
      }
      hoverElements(kk) {
        var ek;
        null == (ek = this.lastHoveredRootNode || this.iframe.contentDocument) || ek.querySelectorAll(".\\:hover").forEach((kk => {
          kk.classList.remove(":hover")
        })), this.lastHoveredRootNode = kk.getRootNode();
        let Ck = kk;
        for (; Ck;) Ck.classList && Ck.classList.add(":hover"), Ck = Ck.parentElement
      }
      isUserInteraction(kk) {
        return kk.type === qT.IncrementalSnapshot && (kk.data.source > bT.Mutation && kk.data.source <= bT.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(zT.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(kk, ek) {
        this.warn(`Node with id '${ek}' not found. `, kk)
      }
      warnCanvasMutationFailed(kk, ek) {
        this.warn("Has error on canvas update", ek, "canvas mutation:", kk)
      }
      debugNodeNotFound(kk, ek) {
        this.debug(`Node with id '${ek}' not found. `, kk)
      }
      warn() {
        if (this.config.showWarning) {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          this.config.logger.warn(ii, ...ek)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          this.config.logger.log(ii, ...ek)
        }
      }
    }
    const {
      addCustomEvent: di
    } = bw, {
      freezePage: ui
    } = bw, {
      takeFullSnapshot: Ki
    } = bw
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);