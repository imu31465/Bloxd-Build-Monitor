/*! For license information please see dgk76.344.b8f37566.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  43785: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Fw,
      f: () => Hw,
      j: () => Zw,
      k: () => yc
    });
    var rk, Yk = Object.defineProperty,
      Qk = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? Yk(kk, Rk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: jk
      }) : kk[Rk] = jk)(kk, "symbol" !== typeof Rk ? Rk + "" : Rk, jk),
      wk = Object.defineProperty,
      Tk = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? wk(kk, Rk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: jk
      }) : kk[Rk] = jk)(kk, "symbol" !== typeof Rk ? Rk + "" : Rk, jk),
      ck = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(ck || {});
    const yk = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Uk = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Ak = {},
      Ck = {};

    function Ek(kk) {
      if (Ak[kk]) return Ak[kk];
      const Rk = globalThis[kk],
        jk = Rk.prototype,
        rk = kk in yk ? yk[kk] : void 0,
        Yk = Boolean(rk && rk.every((kk => {
          var Rk, rk;
          return Boolean(null == (rk = null == (Rk = Object.getOwnPropertyDescriptor(jk, kk)) ? void 0 : Rk.get) ? void 0 : rk.toString().includes("[native code]"))
        }))),
        Qk = kk in Uk ? Uk[kk] : void 0,
        wk = Boolean(Qk && Qk.every((kk => {
          var Rk;
          return "function" === typeof jk[kk] && (null == (Rk = jk[kk]) ? void 0 : Rk.toString().includes("[native code]"))
        })));
      if (Yk && wk && !globalThis.Zone) return Ak[kk] = Rk.prototype, Rk.prototype;
      try {
        const rk = document.createElement("iframe");
        rk.style.display = "none", document.body.appendChild(rk);
        const Yk = rk.contentWindow;
        if (!Yk) return Rk.prototype;
        const Qk = Yk[kk].prototype;
        if (!Qk) return rk.remove(), jk;
        const wk = navigator.userAgent;
        return wk.includes("Safari") && !wk.includes("Chrome") ? (rk.classList.add("rr-block"), rk.setAttribute("__rrwebUntaintedMutationObserver", ""), Ck[kk] = () => rk.remove()) : rk.remove(), Ak[kk] = Qk
      } catch {
        return jk
      }
    }
    const Gk = {};

    function Lk(kk, Rk, jk) {
      var rk, Yk;
      const Qk = null == (rk = Gk[kk]) ? void 0 : rk[jk];
      if (Qk) return Qk.call(Rk);
      const wk = Ek(kk),
        Tk = null == (Yk = Object.getOwnPropertyDescriptor(wk, jk)) ? void 0 : Yk.get;
      return Tk ? ((Gk[kk] || (Gk[kk] = {}))[jk] = Tk, Tk.call(Rk)) : Rk[jk]
    }
    const Dk = {};

    function bk(kk, Rk, jk) {
      const rk = `${kk}.${String(jk)}`;
      if (Dk[rk]) return Dk[rk].bind(Rk);
      const Yk = Ek(kk)[jk];
      return "function" !== typeof Yk ? Rk[jk] : (Dk[rk] = Yk, Yk.bind(Rk))
    }
    let Bk = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Bk = () => (new Date).getTime());
    const Ik = {
      ownerDocument: function(kk) {
        return Lk("Node", kk, "ownerDocument")
      },
      childNodes: function(kk) {
        return Lk("Node", kk, "childNodes")
      },
      parentNode: function(kk) {
        return Lk("Node", kk, "parentNode")
      },
      parentElement: function(kk) {
        return Lk("Node", kk, "parentElement")
      },
      textContent: function(kk) {
        return Lk("Node", kk, "textContent")
      },
      firstChild: function(kk) {
        return Lk("Node", kk, "firstChild")
      },
      lastChild: function(kk) {
        return Lk("Node", kk, "lastChild")
      },
      nextSibling: function(kk) {
        return Lk("Node", kk, "nextSibling")
      },
      previousSibling: function(kk) {
        return Lk("Node", kk, "previousSibling")
      },
      contains: function(kk, Rk) {
        return bk("Node", kk, "contains")(Rk)
      },
      getRootNode: function(kk) {
        return bk("Node", kk, "getRootNode")()
      },
      host: function(kk) {
        return kk && "host" in kk ? Lk("ShadowRoot", kk, "host") : null
      },
      styleSheets: function(kk) {
        return kk.styleSheets
      },
      shadowRoot: function(kk) {
        return kk && "shadowRoot" in kk ? Lk("Element", kk, "shadowRoot") : null
      },
      querySelector: function(kk, Rk) {
        return Lk("Element", kk, "querySelector")(Rk)
      },
      querySelectorAll: function(kk, Rk) {
        return Lk("Element", kk, "querySelectorAll")(Rk)
      },
      nowTimestamp: Bk,
      mutationObserverCtor: function() {
        return [Ek("MutationObserver").constructor, Ck.MutationObserver ?? (() => {})]
      },
      patch: function(kk, Rk, jk) {
        try {
          if (!(Rk in kk)) return () => {};
          const rk = kk[Rk],
            Yk = jk(rk);
          return "function" === typeof Yk && (Yk.prototype = Yk.prototype || {}, Object.defineProperties(Yk, {
            __rrweb_original__: {
              enumerable: !1,
              value: rk
            }
          })), kk[Rk] = Yk, () => {
            kk[Rk] = rk
          }
        } catch {
          return () => {}
        }
      }
    };

    function dk(kk) {
      return kk.nodeType === kk.ELEMENT_NODE
    }

    function lk(kk) {
      const Rk = kk && "host" in kk && "mode" in kk && Ik.host(kk) || null;
      return Boolean(Rk && "shadowRoot" in Rk && Ik.shadowRoot(Rk) === kk)
    }

    function Sk(kk) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(kk)
    }

    function qk(kk) {
      try {
        const jk = kk.rules || kk.cssRules;
        if (!jk) return null;
        let rk = kk.href;
        !rk && kk.ownerNode && (rk = kk.ownerNode.baseURI);
        const Yk = Array.from(jk, (kk => nk(kk, rk))).join("");
        return (Rk = Yk).includes(" background-clip: text;") && !Rk.includes(" -webkit-background-clip: text;") && (Rk = Rk.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Rk
      } catch (jk) {
        return null
      }
      var Rk
    }

    function nk(kk, Rk) {
      if (function(kk) {
          return "styleSheet" in kk
        }(kk)) {
        let Rk;
        try {
          Rk = qk(kk.styleSheet) || function(kk) {
            const {
              cssText: Rk
            } = kk;
            if (Rk.split('"').length < 3) return Rk;
            const jk = ["@import", `url(${JSON.stringify(kk.href)})`];
            return "" === kk.layerName ? jk.push("layer") : kk.layerName && jk.push(`layer(${kk.layerName})`), kk.supportsText && jk.push(`supports(${kk.supportsText})`), kk.media.length && jk.push(kk.media.mediaText), jk.join(" ") + ";"
          }(kk)
        } catch (jk) {
          Rk = kk.cssText
        }
        return kk.styleSheet.href ? Nk(Rk, kk.styleSheet.href) : Rk
      } {
        let jk = kk.cssText;
        return function(kk) {
          return "selectorText" in kk
        }(kk) && kk.selectorText.includes(":") && (jk = function(kk) {
          const Rk = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return kk.replace(Rk, "$1\\$2")
        }(jk)), Rk ? Nk(jk, Rk) : jk
      }
    }
    class Kk {
      constructor() {
        Tk(this, "idNodeMap", new Map), Tk(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var Rk;
        if (!kk) return -1;
        return (null == (Rk = this.getMeta(kk)) ? void 0 : Rk.id) ?? -1
      }
      JN(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const Rk = this.getId(kk);
        this.idNodeMap.delete(Rk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, Rk) {
        const jk = Rk.id;
        this.idNodeMap.set(jk, kk), this.nodeMetaMap.set(kk, Rk)
      }
      replace(kk, Rk) {
        const jk = this.JN(kk);
        if (jk) {
          const kk = this.nodeMetaMap.get(jk);
          kk && this.nodeMetaMap.set(Rk, kk)
        }
        this.idNodeMap.set(kk, Rk)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ak() {
      return new Kk
    }

    function pk(kk) {
      let {
        element: Rk,
        maskInputOptions: jk,
        tagName: rk,
        type: Yk,
        value: Qk,
        maskInputFn: wk
      } = kk, Tk = Qk || "";
      const ck = Yk && zk(Yk);
      return (jk[rk.toLowerCase()] || ck && jk[ck]) && (Tk = wk ? wk(Tk, Rk) : "*".repeat(Tk.length)), Tk
    }

    function zk(kk) {
      return kk.toLowerCase()
    }
    const Fk = "__rrweb_original__";

    function Hk(kk) {
      const Rk = kk.type;
      return kk.hasAttribute("data-rr-is-password") ? "password" : Rk ? zk(Rk) : null
    }

    function Zk(kk, Rk) {
      let jk;
      try {
        jk = new URL(kk, Rk ?? window.location.href)
      } catch (Yk) {
        return null
      }
      const rk = jk.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == rk ? void 0 : rk[1]) ?? null
    }
    const tk = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Xk = /^(?:[a-z+]+:)?\/\//i,
      xk = /^www\..*/i,
      Jk = /^(data:)([^,]*),(.*)/i;

    function Nk(kk, Rk) {
      return (kk || "").replace(tk, ((kk, jk, rk, Yk, Qk, wk) => {
        const Tk = rk || Qk || wk,
          ck = jk || Yk || "";
        if (!Tk) return kk;
        if (Xk.test(Tk) || xk.test(Tk)) return `url(${ck}${Tk}${ck})`;
        if (Jk.test(Tk)) return `url(${ck}${Tk}${ck})`;
        if ("/" === Tk[0]) return `url(${ck}${function(kk){let Rk="";return Rk=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],Rk=Rk.split("?")[0],Rk}(Rk)+Tk}${ck})`;
        const yk = Tk.split("#")[0],
          Uk = Tk.substring(yk.length),
          Ak = Rk.split("#")[0].split("/"),
          Ck = yk.split("/");
        Ak.pop();
        for (const Rk of Ck) "." !== Rk && (".." === Rk ? Ak.pop() : Ak.push(Rk));
        return `url(${ck}${Ak.join("/")}${Uk}${ck})`
      }))
    }
    const vk = "(?:/\\*[^*]*\\*/)|[\\s;]",
      fk = new RegExp(`${vk}|\\b(0)px?`, "g"),
      ik = new RegExp(vk, "g");

    function Vk(kk) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.replace(ik, "") : kk.replace(fk, "$1")
    }

    function sk(kk, Rk) {
      return function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = Array.from(Rk.childNodes),
          Yk = [];
        let Qk = 0;
        if (rk.length > 1 && kk && "string" === typeof kk) {
          let Rk = Vk(kk, jk);
          const wk = Rk.length / kk.length;
          for (let Tk = 1; Tk < rk.length; Tk++)
            if (rk[Tk].textContent && "string" === typeof rk[Tk].textContent) {
              const ck = Vk(rk[Tk].textContent, jk),
                yk = 100;
              let Uk = 3;
              for (; Uk < ck.length && (ck[Uk].match(/[a-zA-Z0-9]/) || -1 !== ck.indexOf(ck.substring(0, Uk), 1)); Uk++);
              for (; Uk < ck.length; Uk++) {
                let Ak = ck.substring(0, Uk),
                  Ck = Rk.split(Ak),
                  Ek = -1;
                if (2 === Ck.length) Ek = Ck[0].length;
                else if (Ck.length > 2 && "" === Ck[0] && "" !== rk[Tk - 1].textContent) Ek = Rk.indexOf(Ak, 1);
                else if (1 === Ck.length) {
                  if (Ak = Ak.substring(0, Ak.length - 1), Ck = Rk.split(Ak), Ck.length <= 1) return Yk.push(kk), Yk;
                  Uk = yk + 1
                } else Uk === ck.length - 1 && (Ek = Rk.indexOf(Ak));
                if (Ck.length >= 2 && Uk > yk) {
                  const kk = rk[Tk - 1].textContent;
                  if (kk && "string" === typeof kk) {
                    const jk = Vk(kk).length;
                    Ek = Rk.indexOf(Ak, jk)
                  } - 1 === Ek && (Ek = Ck[0].length)
                }
                if (-1 !== Ek) {
                  let Tk = Math.floor(Ek / wk);
                  for (; Tk > 0 && Tk < kk.length;) {
                    if (Qk += 1, Qk > 50 * rk.length) return Yk.push(kk), Yk;
                    const ck = Vk(kk.substring(0, Tk), jk);
                    if (ck.length === Ek) {
                      Yk.push(kk.substring(0, Tk)), kk = kk.substring(Tk), Rk = Rk.substring(Ek);
                      break
                    }
                    ck.length < Ek ? Tk += Math.max(1, Math.floor((Ek - ck.length) / wk)) : Tk -= Math.max(1, Math.floor((ck.length - Ek) * wk))
                  }
                  break
                }
              }
            }
        }
        return Yk.push(kk), Yk
      }(kk, Rk).join("/* rr_split */")
    }
    let uk = 1;
    const Pk = new RegExp("[^a-z0-9-_:]");

    function mk() {
      return uk++
    }
    let hk, gk;
    const ek = /^[^ \t\n\r\u000c]+/,
      Wk = /^[, \t\n\r\u000c]+/;
    const Ok = new WeakMap;

    function Mk(kk, Rk) {
      return Rk && "" !== Rk.trim() ? RR(kk, Rk) : Rk
    }

    function kR(kk) {
      return Boolean("svg" === kk.tagName || kk.ownerSVGElement)
    }

    function RR(kk, Rk) {
      let jk = Ok.get(kk);
      if (jk || (jk = kk.createElement("a"), Ok.set(kk, jk)), Rk) {
        if (Rk.startsWith("blob:") || Rk.startsWith("data:")) return Rk
      } else Rk = "";
      return jk.setAttribute("href", Rk), jk.href
    }

    function jR(kk, Rk, jk, rk) {
      return rk ? "src" === jk || "href" === jk && ("use" !== Rk || "#" !== rk[0]) || "xlink:href" === jk && "#" !== rk[0] || "background" === jk && ["table", "td", "th"].includes(Rk) ? Mk(kk, rk) : "srcset" === jk ? function(kk, Rk) {
        if ("" === Rk.trim()) return Rk;
        let jk = 0;

        function rk(kk) {
          let rk;
          const Yk = kk.exec(Rk.substring(jk));
          return Yk ? (rk = Yk[0], jk += rk.length, rk) : ""
        }
        const Yk = [];
        for (; rk(Wk), !(jk >= Rk.length);) {
          let Qk = rk(ek);
          if ("," === Qk.slice(-1)) Qk = Mk(kk, Qk.substring(0, Qk.length - 1)), Yk.push(Qk);
          else {
            let rk = "";
            Qk = Mk(kk, Qk);
            let wk = !1;
            for (;;) {
              const kk = Rk.charAt(jk);
              if ("" === kk) {
                Yk.push((Qk + rk).trim());
                break
              }
              if (wk) ")" === kk && (wk = !1);
              else {
                if ("," === kk) {
                  jk += 1, Yk.push((Qk + rk).trim());
                  break
                }
                "(" === kk && (wk = !0)
              }
              rk += kk, jk += 1
            }
          }
        }
        return Yk.join(", ")
      }(kk, rk) : "style" === jk ? Nk(rk, RR(kk)) : "object" === Rk && "data" === jk ? Mk(kk, rk) : rk : rk
    }

    function rR(kk, Rk, jk) {
      return ["video", "audio"].includes(kk) && "autoplay" === zk(Rk)
    }

    function YR(kk, Rk, jk) {
      if (!kk) return !1;
      if (kk.nodeType !== kk.ELEMENT_NODE) return !!jk && YR(Ik.parentNode(kk), Rk, jk);
      for (let rk = kk.classList.length; rk--;) {
        const jk = kk.classList[rk];
        if (Rk.test(jk)) return !0
      }
      return !!jk && YR(Ik.parentNode(kk), Rk, jk)
    }

    function QR(kk, Rk, jk, rk) {
      let Yk;
      if (dk(kk)) {
        if (Yk = kk, !Ik.childNodes(Yk).length) return !1
      } else {
        if (null === Ik.parentElement(kk)) return !1;
        Yk = Ik.parentElement(kk)
      }
      try {
        if ("string" === typeof Rk) {
          if (rk) {
            if (Yk.closest(`.${Rk}`)) return !0
          } else if (Yk.classList.contains(Rk)) return !0
        } else if (YR(Yk, Rk, rk)) return !0;
        if (jk)
          if (rk) {
            if (Yk.closest(jk)) return !0
          } else if (Yk.matches(jk)) return !0
      } catch (Qk) {}
      return !1
    }

    function wR(kk, Rk) {
      const {
        doc: jk,
        mirror: rk,
        blockClass: Yk,
        blockSelector: Qk,
        needsMask: wk,
        inlineStylesheet: Tk,
        maskInputOptions: yk = {},
        maskTextFn: Uk,
        maskInputFn: Ak,
        dataURLOptions: Ck = {},
        inlineImages: Ek,
        recordCanvas: Gk,
        keepIframeSrcFn: Lk,
        newlyAddedElement: Dk = !1,
        cssCaptured: bk = !1
      } = Rk, Bk = function(kk, Rk) {
        if (!Rk.hasNode(kk)) return;
        const jk = Rk.getId(kk);
        return 1 === jk ? void 0 : jk
      }(jk, rk);
      switch (kk.nodeType) {
        case kk.DOCUMENT_NODE:
          return "CSS1Compat" !== kk.compatMode ? {
            type: ck.Document,
            childNodes: [],
            compatMode: kk.compatMode
          } : {
            type: ck.Document,
            childNodes: []
          };
        case kk.DOCUMENT_TYPE_NODE:
          return {
            type: ck.DocumentType, name: kk.name, publicId: kk.publicId, systemId: kk.systemId, rootId: Bk
          };
        case kk.ELEMENT_NODE:
          return function(kk, Rk) {
            const {
              doc: jk,
              blockClass: rk,
              blockSelector: Yk,
              inlineStylesheet: Qk,
              maskInputOptions: wk = {},
              maskInputFn: Tk,
              dataURLOptions: yk = {},
              inlineImages: Uk,
              recordCanvas: Ak,
              keepIframeSrcFn: Ck,
              newlyAddedElement: Ek = !1,
              rootId: Gk
            } = Rk, Lk = function(kk, Rk, jk) {
              try {
                if ("string" === typeof Rk) {
                  if (kk.classList.contains(Rk)) return !0
                } else
                  for (let jk = kk.classList.length; jk--;) {
                    const rk = kk.classList[jk];
                    if (Rk.test(rk)) return !0
                  }
                if (jk) return kk.matches(jk)
              } catch (rk) {}
              return !1
            }(kk, rk, Yk), Dk = function(kk) {
              if (kk instanceof HTMLFormElement) return "form";
              const Rk = zk(kk.tagName);
              return Pk.test(Rk) ? "div" : Rk
            }(kk);
            let bk = {};
            const Bk = kk.attributes.length;
            for (let ck = 0; ck < Bk; ck++) {
              const Rk = kk.attributes[ck];
              rR(Dk, Rk.name, Rk.value) || (bk[Rk.name] = jR(jk, Dk, zk(Rk.name), Rk.value))
            }
            if ("link" === Dk && Qk) {
              const Rk = Array.from(jk.styleSheets).find((Rk => Rk.href === kk.href));
              let rk = null;
              Rk && (rk = qk(Rk)), rk && (delete bk.rel, delete bk.href, bk._cssText = rk)
            }
            if ("style" === Dk && kk.sheet) {
              let Rk = qk(kk.sheet);
              Rk && (kk.childNodes.length > 1 && (Rk = sk(Rk, kk)), bk._cssText = Rk)
            }
            if (["input", "textarea", "select"].includes(Dk)) {
              const Rk = kk.value,
                jk = kk.checked;
              "radio" !== bk.type && "checkbox" !== bk.type && "submit" !== bk.type && "button" !== bk.type && Rk ? bk.value = pk({
                element: kk,
                type: Hk(kk),
                tagName: Dk,
                value: Rk,
                maskInputOptions: wk,
                maskInputFn: Tk
              }) : jk && (bk.checked = jk)
            }
            "option" === Dk && (kk.selected && !wk.select ? bk.selected = !0 : delete bk.selected);
            "dialog" === Dk && kk.open && (bk.rr_open_mode = kk.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Dk && Ak)
              if ("2d" === kk.__context)(function(kk) {
                const Rk = kk.getContext("2d");
                if (!Rk) return !0;
                for (let jk = 0; jk < kk.width; jk += 50)
                  for (let rk = 0; rk < kk.height; rk += 50) {
                    const Yk = Rk.getImageData,
                      Qk = Fk in Yk ? Yk[Fk] : Yk;
                    if (new Uint32Array(Qk.call(Rk, jk, rk, Math.min(50, kk.width - jk), Math.min(50, kk.height - rk)).data.buffer).some((kk => 0 !== kk))) return !1
                  }
                return !0
              })(kk) || (bk.rr_dataURL = kk.toDataURL(yk.type, yk.quality));
              else if (!("__context" in kk)) {
              const Rk = kk.toDataURL(yk.type, yk.quality),
                rk = jk.createElement("canvas");
              rk.width = kk.width, rk.height = kk.height;
              Rk !== rk.toDataURL(yk.type, yk.quality) && (bk.rr_dataURL = Rk)
            }
            if ("img" === Dk && Uk) {
              hk || (hk = jk.createElement("canvas"), gk = hk.getContext("2d"));
              const Rk = kk,
                rk = Rk.currentSrc || Rk.getAttribute("src") || "<unknown-src>",
                Yk = Rk.crossOrigin,
                Qk = () => {
                  Rk.removeEventListener("load", Qk);
                  try {
                    hk.width = Rk.naturalWidth, hk.height = Rk.naturalHeight, gk.drawImage(Rk, 0, 0), bk.rr_dataURL = hk.toDataURL(yk.type, yk.quality)
                  } catch (kk) {
                    if ("anonymous" !== Rk.crossOrigin) return Rk.crossOrigin = "anonymous", void(Rk.complete && 0 !== Rk.naturalWidth ? Qk() : Rk.addEventListener("load", Qk));
                    console.warn(`Cannot inline img src=${rk}! Error: ${kk}`)
                  }
                  "anonymous" === Rk.crossOrigin && (Yk ? bk.crossOrigin = Yk : Rk.removeAttribute("crossorigin"))
                };
              Rk.complete && 0 !== Rk.naturalWidth ? Qk() : Rk.addEventListener("load", Qk)
            }
            if (["audio", "video"].includes(Dk)) {
              const Rk = bk;
              Rk.rr_mediaState = kk.paused ? "paused" : "played", Rk.rr_mediaCurrentTime = kk.currentTime, Rk.rr_mediaPlaybackRate = kk.playbackRate, Rk.rr_mediaMuted = kk.muted, Rk.rr_mediaLoop = kk.loop, Rk.rr_mediaVolume = kk.volume
            }
            Ek || (kk.scrollLeft && (bk.rr_scrollLeft = kk.scrollLeft), kk.scrollTop && (bk.rr_scrollTop = kk.scrollTop));
            if (Lk) {
              const {
                width: Rk,
                height: jk
              } = kk.getBoundingClientRect();
              bk = {
                class: bk.class,
                rr_width: `${Rk}px`,
                rr_height: `${jk}px`
              }
            }
            "iframe" !== Dk || Ck(bk.src) || (kk.contentDocument || (bk.rr_src = bk.src), delete bk.src);
            let Ik;
            try {
              customElements.get(Dk) && (Ik = !0)
            } catch (dk) {}
            return {
              type: ck.Element,
              tagName: Dk,
              attributes: bk,
              childNodes: [],
              isSVG: kR(kk) || void 0,
              needBlock: Lk,
              rootId: Gk,
              isCustom: Ik
            }
          }(kk, {
            doc: jk,
            blockClass: Yk,
            blockSelector: Qk,
            inlineStylesheet: Tk,
            maskInputOptions: yk,
            maskInputFn: Ak,
            dataURLOptions: Ck,
            inlineImages: Ek,
            recordCanvas: Gk,
            keepIframeSrcFn: Lk,
            newlyAddedElement: Dk,
            rootId: Bk
          });
        case kk.TEXT_NODE:
          return function(kk, Rk) {
            const {
              needsMask: jk,
              maskTextFn: rk,
              rootId: Yk,
              cssCaptured: Qk
            } = Rk, wk = Ik.parentNode(kk), Tk = wk && wk.tagName;
            let yk = "";
            const Uk = "STYLE" === Tk || void 0,
              Ak = "SCRIPT" === Tk || void 0;
            Ak ? yk = "SCRIPT_PLACEHOLDER" : Qk || (yk = Ik.textContent(kk), Uk && yk && (yk = Nk(yk, RR(Rk.doc))));
            !Uk && !Ak && yk && jk && (yk = rk ? rk(yk, Ik.parentElement(kk)) : yk.replace(/[\S]/g, "*"));
            return {
              type: ck.Text,
              textContent: yk || "",
              rootId: Yk
            }
          }(kk, {
            doc: jk,
            needsMask: wk,
            maskTextFn: Uk,
            rootId: Bk,
            cssCaptured: bk
          });
        case kk.CDATA_SECTION_NODE:
          return {
            type: ck.CDATA, textContent: "", rootId: Bk
          };
        case kk.COMMENT_NODE:
          return {
            type: ck.Comment, textContent: Ik.textContent(kk) || "", rootId: Bk
          };
        default:
          return !1
      }
    }

    function TR(kk) {
      return void 0 === kk || null === kk ? "" : kk.toLowerCase()
    }

    function cR(kk) {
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

    function yR(kk, Rk) {
      const {
        doc: jk,
        mirror: rk,
        blockClass: Yk,
        blockSelector: Qk,
        maskTextClass: wk,
        maskTextSelector: Tk,
        skipChild: yk = !1,
        inlineStylesheet: Uk = !0,
        maskInputOptions: Ak = {},
        maskTextFn: Ck,
        maskInputFn: Ek,
        slimDOMOptions: Gk,
        dataURLOptions: Lk = {},
        inlineImages: Dk = !1,
        recordCanvas: bk = !1,
        onSerialize: Bk,
        onIframeLoad: qk,
        iframeLoadTimeout: nk = 5e3,
        onStylesheetLoad: Kk,
        stylesheetLoadTimeout: ak = 5e3,
        keepIframeSrcFn: pk = () => !1,
        newlyAddedElement: zk = !1,
        cssCaptured: Fk = !1
      } = Rk;
      let {
        needsMask: Hk
      } = Rk, {
        preserveWhiteSpace: tk = !0
      } = Rk;
      if (!Hk) {
        Hk = QR(kk, wk, Tk, void 0 === Hk)
      }
      const Xk = wR(kk, {
        doc: jk,
        mirror: rk,
        blockClass: Yk,
        blockSelector: Qk,
        needsMask: Hk,
        inlineStylesheet: Uk,
        maskInputOptions: Ak,
        maskTextFn: Ck,
        maskInputFn: Ek,
        dataURLOptions: Lk,
        inlineImages: Dk,
        recordCanvas: bk,
        keepIframeSrcFn: pk,
        newlyAddedElement: zk,
        cssCaptured: Fk
      });
      if (!Xk) return console.warn(kk, "not serialized"), null;
      let xk;
      xk = rk.hasNode(kk) ? rk.getId(kk) : function(kk, Rk) {
        if (Rk.comment && kk.type === ck.Comment) return !0;
        if (kk.type === ck.Element) {
          if (Rk.script && ("script" === kk.tagName || "link" === kk.tagName && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === kk.tagName && "prefetch" === kk.attributes.rel && "string" === typeof kk.attributes.href && "js" === Zk(kk.attributes.href))) return !0;
          if (Rk.headFavicon && ("link" === kk.tagName && "shortcut icon" === kk.attributes.rel || "meta" === kk.tagName && (TR(kk.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === TR(kk.attributes.name) || "icon" === TR(kk.attributes.rel) || "apple-touch-icon" === TR(kk.attributes.rel) || "shortcut icon" === TR(kk.attributes.rel)))) return !0;
          if ("meta" === kk.tagName) {
            if (Rk.headMetaDescKeywords && TR(kk.attributes.name).match(/^description|keywords$/)) return !0;
            if (Rk.headMetaSocial && (TR(kk.attributes.property).match(/^(og|twitter|fb):/) || TR(kk.attributes.name).match(/^(og|twitter):/) || "pinterest" === TR(kk.attributes.name))) return !0;
            if (Rk.headMetaRobots && ("robots" === TR(kk.attributes.name) || "googlebot" === TR(kk.attributes.name) || "bingbot" === TR(kk.attributes.name))) return !0;
            if (Rk.headMetaHttpEquiv && void 0 !== kk.attributes["http-equiv"]) return !0;
            if (Rk.headMetaAuthorship && ("author" === TR(kk.attributes.name) || "generator" === TR(kk.attributes.name) || "framework" === TR(kk.attributes.name) || "publisher" === TR(kk.attributes.name) || "progid" === TR(kk.attributes.name) || TR(kk.attributes.property).match(/^article:/) || TR(kk.attributes.property).match(/^product:/))) return !0;
            if (Rk.headMetaVerification && ("google-site-verification" === TR(kk.attributes.name) || "yandex-verification" === TR(kk.attributes.name) || "csrf-token" === TR(kk.attributes.name) || "p:domain_verify" === TR(kk.attributes.name) || "verify-v1" === TR(kk.attributes.name) || "verification" === TR(kk.attributes.name) || "shopify-checkout-api-token" === TR(kk.attributes.name))) return !0
          }
        }
        return !1
      }(Xk, Gk) || !tk && Xk.type === ck.Text && !Xk.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : mk();
      const Jk = Object.assign(Xk, {
        id: xk
      });
      if (rk.add(kk, Jk), -2 === xk) return null;
      Bk && Bk(kk);
      let Nk = !yk;
      if (Jk.type === ck.Element) {
        Nk = Nk && !Jk.needBlock, delete Jk.needBlock;
        const Rk = Ik.shadowRoot(kk);
        Rk && Sk(Rk) && (Jk.isShadowHost = !0)
      }
      if ((Jk.type === ck.Document || Jk.type === ck.Element) && Nk) {
        Gk.headWhitespace && Jk.type === ck.Element && "head" === Jk.tagName && (tk = !1);
        const Rk = {
          doc: jk,
          mirror: rk,
          blockClass: Yk,
          blockSelector: Qk,
          needsMask: Hk,
          maskTextClass: wk,
          maskTextSelector: Tk,
          skipChild: yk,
          inlineStylesheet: Uk,
          maskInputOptions: Ak,
          maskTextFn: Ck,
          maskInputFn: Ek,
          slimDOMOptions: Gk,
          dataURLOptions: Lk,
          inlineImages: Dk,
          recordCanvas: bk,
          preserveWhiteSpace: tk,
          onSerialize: Bk,
          onIframeLoad: qk,
          iframeLoadTimeout: nk,
          onStylesheetLoad: Kk,
          stylesheetLoadTimeout: ak,
          keepIframeSrcFn: pk,
          cssCaptured: !1
        };
        if (Jk.type === ck.Element && "textarea" === Jk.tagName && void 0 !== Jk.attributes.value);
        else {
          Jk.type === ck.Element && void 0 !== Jk.attributes._cssText && "string" === typeof Jk.attributes._cssText && (Rk.cssCaptured = !0);
          for (const jk of Array.from(Ik.childNodes(kk))) {
            const kk = yR(jk, Rk);
            kk && Jk.childNodes.push(kk)
          }
        }
        let lk = null;
        if (dk(kk) && (lk = Ik.shadowRoot(kk)))
          for (const kk of Array.from(Ik.childNodes(lk))) {
            const jk = yR(kk, Rk);
            jk && (Sk(lk) && (jk.isShadow = !0), Jk.childNodes.push(jk))
          }
      }
      const vk = Ik.parentNode(kk);
      return vk && lk(vk) && Sk(vk) && (Jk.isShadow = !0), Jk.type === ck.Element && "iframe" === Jk.tagName && function(kk, Rk, jk) {
        const rk = kk.contentWindow;
        if (!rk) return;
        let Yk, Qk = !1;
        try {
          Yk = rk.document.readyState
        } catch (Tk) {
          return
        }
        if ("complete" !== Yk) {
          const rk = setTimeout((() => {
            Qk || (Rk(), Qk = !0)
          }), jk);
          return void kk.addEventListener("load", (() => {
            clearTimeout(rk), Qk = !0, Rk()
          }))
        }
        const wk = "about:blank";
        if (rk.location.href !== wk || kk.src === wk || "" === kk.src) return setTimeout(Rk, 0), kk.addEventListener("load", Rk);
        kk.addEventListener("load", Rk)
      }(kk, (() => {
        const Rk = kk.contentDocument;
        if (Rk && qk) {
          const jk = yR(Rk, {
            doc: Rk,
            mirror: rk,
            blockClass: Yk,
            blockSelector: Qk,
            needsMask: Hk,
            maskTextClass: wk,
            maskTextSelector: Tk,
            skipChild: !1,
            inlineStylesheet: Uk,
            maskInputOptions: Ak,
            maskTextFn: Ck,
            maskInputFn: Ek,
            slimDOMOptions: Gk,
            dataURLOptions: Lk,
            inlineImages: Dk,
            recordCanvas: bk,
            preserveWhiteSpace: tk,
            onSerialize: Bk,
            onIframeLoad: qk,
            iframeLoadTimeout: nk,
            onStylesheetLoad: Kk,
            stylesheetLoadTimeout: ak,
            keepIframeSrcFn: pk
          });
          jk && qk(kk, jk)
        }
      }), nk), Jk.type === ck.Element && "link" === Jk.tagName && "string" === typeof Jk.attributes.rel && ("stylesheet" === Jk.attributes.rel || "preload" === Jk.attributes.rel && "string" === typeof Jk.attributes.href && "css" === Zk(Jk.attributes.href)) && function(kk, Rk, jk) {
        let rk, Yk = !1;
        try {
          rk = kk.sheet
        } catch (wk) {
          return
        }
        if (rk) return;
        const Qk = setTimeout((() => {
          Yk || (Rk(), Yk = !0)
        }), jk);
        kk.addEventListener("load", (() => {
          clearTimeout(Qk), Yk = !0, Rk()
        }))
      }(kk, (() => {
        if (Kk) {
          const Rk = yR(kk, {
            doc: jk,
            mirror: rk,
            blockClass: Yk,
            blockSelector: Qk,
            needsMask: Hk,
            maskTextClass: wk,
            maskTextSelector: Tk,
            skipChild: !1,
            inlineStylesheet: Uk,
            maskInputOptions: Ak,
            maskTextFn: Ck,
            maskInputFn: Ek,
            slimDOMOptions: Gk,
            dataURLOptions: Lk,
            inlineImages: Dk,
            recordCanvas: bk,
            preserveWhiteSpace: tk,
            onSerialize: Bk,
            onIframeLoad: qk,
            iframeLoadTimeout: nk,
            onStylesheetLoad: Kk,
            stylesheetLoadTimeout: ak,
            keepIframeSrcFn: pk
          });
          Rk && Kk(kk, Rk)
        }
      }), ak), Jk
    }
    const UR = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      AR = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(kk) {
            kk.params.match(UR) && (kk.params = kk.params.replace(UR, "$1-$2"))
          }
        })
      },
      CR = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const kk = [];
          return {
            Rule: function(Rk) {
              -1 === kk.indexOf(Rk) && (kk.push(Rk), Rk.selectors.forEach((function(kk) {
                kk.includes(":hover") && (Rk.selector += ",\n" + kk.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function ER(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }

    function GR(kk) {
      if (kk.__esModule) return kk;
      var Rk = kk.default;
      if ("function" == typeof Rk) {
        var jk = function kk() {
          return this instanceof kk ? Reflect.construct(Rk, arguments, this.constructor) : Rk.apply(this, arguments)
        };
        jk.prototype = Rk.prototype
      } else jk = {};
      return Object.defineProperty(jk, "__esModule", {
        value: !0
      }), Object.keys(kk).forEach((function(Rk) {
        var rk = Object.getOwnPropertyDescriptor(kk, Rk);
        Object.defineProperty(jk, Rk, rk.get ? rk : {
          enumerable: !0,
          get: function() {
            return kk[Rk]
          }
        })
      })), jk
    }
    var LR, DR = {
      exports: {}
    };

    function bR() {
      if (LR) return DR.exports;
      LR = 1;
      var kk = String,
        Rk = function() {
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
      return DR.exports = Rk(), DR.exports.createColors = Rk, DR.exports
    }
    const BR = GR(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var IR, dR;

    function lR() {
      if (dR) return IR;
      dR = 1;
      let kk = bR(),
        Rk = BR;
      class jk extends Error {
        constructor(kk, Rk, rk, Yk, Qk, wk) {
          super(kk), this.name = "CssSyntaxError", this.reason = kk, Qk && (this.file = Qk), Yk && (this.source = Yk), wk && (this.plugin = wk), "undefined" !== typeof Rk && "undefined" !== typeof rk && ("number" === typeof Rk ? (this.line = Rk, this.column = rk) : (this.line = Rk.line, this.column = Rk.column, this.endLine = rk.line, this.endColumn = rk.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, jk)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(jk) {
          if (!this.source) return "";
          let rk = this.source;
          null == jk && (jk = kk.isColorSupported), Rk && jk && (rk = Rk(rk));
          let Yk, Qk, wk = rk.split(/\r?\n/),
            Tk = Math.max(this.line - 3, 0),
            ck = Math.min(this.line + 2, wk.length),
            yk = String(ck).length;
          if (jk) {
            let {
              bold: Rk,
              gray: jk,
              red: rk
            } = kk.createColors(!0);
            Yk = kk => Rk(rk(kk)), Qk = kk => jk(kk)
          } else Yk = Qk = kk => kk;
          return wk.slice(Tk, ck).map(((kk, Rk) => {
            let jk = Tk + 1 + Rk,
              rk = " " + (" " + jk).slice(-yk) + " | ";
            if (jk === this.line) {
              let Rk = Qk(rk.replace(/\d/g, " ")) + kk.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Yk(">") + Qk(rk) + kk + "\n " + Rk + Yk("^")
            }
            return " " + Qk(rk) + kk
          })).join("\n")
        }
        toString() {
          let kk = this.showSourceCode();
          return kk && (kk = "\n\n" + kk + "\n"), this.name + ": " + this.message + kk
        }
      }
      return IR = jk, jk.default = jk, IR
    }
    var SR, qR, nR, KR, aR, pR, zR, FR, HR, ZR, oR, tR, XR, xR, JR, NR, vR, fR, iR, VR, sR, uR, PR, mR, hR, gR, eR, WR, OR, MR, kj, Rj, jj, rj, Yj, Qj, wj, Tj, cj, yj, Uj, Aj, Cj, Ej, Gj, Lj, Dj, bj, Bj, Ij, dj, lj, Sj, qj = {};

    function nj() {
      return SR || (SR = 1, qj.isClean = Symbol("isClean"), qj.my = Symbol("my")), qj
    }

    function Kj() {
      if (nR) return qR;
      nR = 1;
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
      class Rk {
        constructor(kk) {
          this.builder = kk
        }
        atrule(kk, Rk) {
          let jk = "@" + kk.name,
            rk = kk.params ? this.rawValue(kk, "params") : "";
          if ("undefined" !== typeof kk.raws.afterName ? jk += kk.raws.afterName : rk && (jk += " "), kk.nodes) this.block(kk, jk + rk);
          else {
            let Yk = (kk.raws.between || "") + (Rk ? ";" : "");
            this.builder(jk + rk + Yk, kk)
          }
        }
        beforeAfter(kk, Rk) {
          let jk;
          jk = "decl" === kk.type ? this.raw(kk, null, "beforeDecl") : "comment" === kk.type ? this.raw(kk, null, "beforeComment") : "before" === Rk ? this.raw(kk, null, "beforeRule") : this.raw(kk, null, "beforeClose");
          let rk = kk.parent,
            Yk = 0;
          for (; rk && "root" !== rk.type;) Yk += 1, rk = rk.parent;
          if (jk.includes("\n")) {
            let Rk = this.raw(kk, null, "indent");
            if (Rk.length)
              for (let kk = 0; kk < Yk; kk++) jk += Rk
          }
          return jk
        }
        block(kk, Rk) {
          let jk, rk = this.raw(kk, "between", "beforeOpen");
          this.builder(Rk + rk + "{", kk, "start"), kk.nodes && kk.nodes.length ? (this.body(kk), jk = this.raw(kk, "after")) : jk = this.raw(kk, "after", "emptyBody"), jk && this.builder(jk), this.builder("}", kk, "end")
        }
        body(kk) {
          let Rk = kk.nodes.length - 1;
          for (; Rk > 0 && "comment" === kk.nodes[Rk].type;) Rk -= 1;
          let jk = this.raw(kk, "semicolon");
          for (let rk = 0; rk < kk.nodes.length; rk++) {
            let Yk = kk.nodes[rk],
              Qk = this.raw(Yk, "before");
            Qk && this.builder(Qk), this.stringify(Yk, Rk !== rk || jk)
          }
        }
        comment(kk) {
          let Rk = this.raw(kk, "left", "commentLeft"),
            jk = this.raw(kk, "right", "commentRight");
          this.builder("/*" + Rk + kk.text + jk + "*/", kk)
        }
        decl(kk, Rk) {
          let jk = this.raw(kk, "between", "colon"),
            rk = kk.prop + jk + this.rawValue(kk, "value");
          kk.important && (rk += kk.raws.important || " !important"), Rk && (rk += ";"), this.builder(rk, kk)
        }
        document(kk) {
          this.body(kk)
        }
        raw(Rk, jk, rk) {
          let Yk;
          if (rk || (rk = jk), jk && (Yk = Rk.raws[jk], "undefined" !== typeof Yk)) return Yk;
          let Qk = Rk.parent;
          if ("before" === rk) {
            if (!Qk || "root" === Qk.type && Qk.first === Rk) return "";
            if (Qk && "document" === Qk.type) return ""
          }
          if (!Qk) return kk[rk];
          let wk = Rk.root();
          if (wk.rawCache || (wk.rawCache = {}), "undefined" !== typeof wk.rawCache[rk]) return wk.rawCache[rk];
          if ("before" === rk || "after" === rk) return this.beforeAfter(Rk, rk);
          {
            let kk = "raw" + ((Tk = rk)[0].toUpperCase() + Tk.slice(1));
            this[kk] ? Yk = this[kk](wk, Rk) : wk.walk((kk => {
              if (Yk = kk.raws[jk], "undefined" !== typeof Yk) return !1
            }))
          }
          var Tk;
          return "undefined" === typeof Yk && (Yk = kk[rk]), wk.rawCache[rk] = Yk, Yk
        }
        rawBeforeClose(kk) {
          let Rk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return Rk = kk.raws.after, Rk.includes("\n") && (Rk = Rk.replace(/[^\n]+$/, "")), !1
          })), Rk && (Rk = Rk.replace(/\S/g, "")), Rk
        }
        rawBeforeComment(kk, Rk) {
          let jk;
          return kk.walkComments((kk => {
            if ("undefined" !== typeof kk.raws.before) return jk = kk.raws.before, jk.includes("\n") && (jk = jk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof jk ? jk = this.raw(Rk, null, "beforeDecl") : jk && (jk = jk.replace(/\S/g, "")), jk
        }
        rawBeforeDecl(kk, Rk) {
          let jk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.before) return jk = kk.raws.before, jk.includes("\n") && (jk = jk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof jk ? jk = this.raw(Rk, null, "beforeRule") : jk && (jk = jk.replace(/\S/g, "")), jk
        }
        rawBeforeOpen(kk) {
          let Rk;
          return kk.walk((kk => {
            if ("decl" !== kk.type && (Rk = kk.raws.between, "undefined" !== typeof Rk)) return !1
          })), Rk
        }
        rawBeforeRule(kk) {
          let Rk;
          return kk.walk((jk => {
            if (jk.nodes && (jk.parent !== kk || kk.first !== jk) && "undefined" !== typeof jk.raws.before) return Rk = jk.raws.before, Rk.includes("\n") && (Rk = Rk.replace(/[^\n]+$/, "")), !1
          })), Rk && (Rk = Rk.replace(/\S/g, "")), Rk
        }
        rawColon(kk) {
          let Rk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.between) return Rk = kk.raws.between.replace(/[^\s:]/g, ""), !1
          })), Rk
        }
        rawEmptyBody(kk) {
          let Rk;
          return kk.walk((kk => {
            if (kk.nodes && 0 === kk.nodes.length && (Rk = kk.raws.after, "undefined" !== typeof Rk)) return !1
          })), Rk
        }
        rawIndent(kk) {
          if (kk.raws.indent) return kk.raws.indent;
          let Rk;
          return kk.walk((jk => {
            let rk = jk.parent;
            if (rk && rk !== kk && rk.parent && rk.parent === kk && "undefined" !== typeof jk.raws.before) {
              let kk = jk.raws.before.split("\n");
              return Rk = kk[kk.length - 1], Rk = Rk.replace(/\S/g, ""), !1
            }
          })), Rk
        }
        rawSemicolon(kk) {
          let Rk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length && "decl" === kk.last.type && (Rk = kk.raws.semicolon, "undefined" !== typeof Rk)) return !1
          })), Rk
        }
        rawValue(kk, Rk) {
          let jk = kk[Rk],
            rk = kk.raws[Rk];
          return rk && rk.value === jk ? rk.raw : jk
        }
        root(kk) {
          this.body(kk), kk.raws.after && this.builder(kk.raws.after)
        }
        rule(kk) {
          this.block(kk, this.rawValue(kk, "selector")), kk.raws.ownSemicolon && this.builder(kk.raws.ownSemicolon, kk, "end")
        }
        stringify(kk, Rk) {
          if (!this[kk.type]) throw new Error("Unknown AST node type " + kk.type + ". Maybe you need to change PostCSS stringifier.");
          this[kk.type](kk, Rk)
        }
      }
      return qR = Rk, Rk.default = Rk, qR
    }

    function aj() {
      if (aR) return KR;
      aR = 1;
      let kk = Kj();

      function Rk(Rk, jk) {
        new kk(jk).stringify(Rk)
      }
      return KR = Rk, Rk.default = Rk, KR
    }

    function pj() {
      if (zR) return pR;
      zR = 1;
      let {
        isClean: kk,
        my: Rk
      } = nj(), jk = lR(), rk = Kj(), Yk = aj();

      function Qk(kk, Rk) {
        let jk = new kk.constructor;
        for (let rk in kk) {
          if (!Object.prototype.hasOwnProperty.call(kk, rk)) continue;
          if ("proxyCache" === rk) continue;
          let Yk = kk[rk],
            wk = typeof Yk;
          "parent" === rk && "object" === wk ? Rk && (jk[rk] = Rk) : "source" === rk ? jk[rk] = Yk : Array.isArray(Yk) ? jk[rk] = Yk.map((kk => Qk(kk, jk))) : ("object" === wk && null !== Yk && (Yk = Qk(Yk)), jk[rk] = Yk)
        }
        return jk
      }
      class wk {
        constructor() {
          let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[kk] = !1, this[Rk] = !0;
          for (let kk in jk)
            if ("nodes" === kk) {
              this.nodes = [];
              for (let Rk of jk[kk]) "function" === typeof Rk.clone ? this.append(Rk.clone()) : this.append(Rk)
            } else this[kk] = jk[kk]
        }
        addToError(kk) {
          if (kk.postcssNode = this, kk.stack && this.source && /\n\s{4}at /.test(kk.stack)) {
            let Rk = this.source;
            kk.stack = kk.stack.replace(/\n\s{4}at /, `$&${Rk.input.from}:${Rk.start.line}:${Rk.start.column}$&`)
          }
          return kk
        }
        after(kk) {
          return this.parent.insertAfter(this, kk), this
        }
        assign() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Rk in kk) this[Rk] = kk[Rk];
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
            Rk = Qk(this);
          for (let jk in kk) Rk[jk] = kk[jk];
          return Rk
        }
        cloneAfter() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Rk = this.clone(kk);
          return this.parent.insertAfter(this, Rk), Rk
        }
        cloneBefore() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Rk = this.clone(kk);
          return this.parent.insertBefore(this, Rk), Rk
        }
        error(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: jk,
              start: rk
            } = this.rangeBy(Rk);
            return this.source.input.error(kk, {
              column: rk.column,
              line: rk.line
            }, {
              column: jk.column,
              line: jk.line
            }, Rk)
          }
          return new jk(kk)
        }
        getProxyProcessor() {
          return {
            get: (kk, Rk) => "proxyOf" === Rk ? kk : "root" === Rk ? () => kk.root().toProxy() : kk[Rk],
            set: (kk, Rk, jk) => (kk[Rk] === jk || (kk[Rk] = jk, "prop" !== Rk && "value" !== Rk && "name" !== Rk && "params" !== Rk && "important" !== Rk && "text" !== Rk || kk.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[kk]) {
            this[kk] = !1;
            let Rk = this;
            for (; Rk = Rk.parent;) Rk[kk] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk + 1]
        }
        positionBy(kk, Rk) {
          let jk = this.source.start;
          if (kk.index) jk = this.positionInside(kk.index, Rk);
          else if (kk.word) {
            let rk = (Rk = this.toString()).indexOf(kk.word); - 1 !== rk && (jk = this.positionInside(rk, Rk))
          }
          return jk
        }
        positionInside(kk, Rk) {
          let jk = Rk || this.toString(),
            rk = this.source.start.column,
            Yk = this.source.start.line;
          for (let Qk = 0; Qk < kk; Qk++) "\n" === jk[Qk] ? (rk = 1, Yk += 1) : rk += 1;
          return {
            column: rk,
            line: Yk
          }
        }
        prev() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk - 1]
        }
        rangeBy(kk) {
          let Rk = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            jk = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Rk.column + 1,
              line: Rk.line
            };
          if (kk.word) {
            let rk = this.toString(),
              Yk = rk.indexOf(kk.word); - 1 !== Yk && (Rk = this.positionInside(Yk, rk), jk = this.positionInside(Yk + kk.word.length, rk))
          } else kk.start ? Rk = {
            column: kk.start.column,
            line: kk.start.line
          } : kk.index && (Rk = this.positionInside(kk.index)), kk.end ? jk = {
            column: kk.end.column,
            line: kk.end.line
          } : "number" === typeof kk.endIndex ? jk = this.positionInside(kk.endIndex) : kk.index && (jk = this.positionInside(kk.index + 1));
          return (jk.line < Rk.line || jk.line === Rk.line && jk.column <= Rk.column) && (jk = {
            column: Rk.column + 1,
            line: Rk.line
          }), {
            end: jk,
            start: Rk
          }
        }
        raw(kk, Rk) {
          return (new rk).raw(this, kk, Rk)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let rk = this,
              Yk = !1;
            for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
            for (let kk of Rk) kk === this ? Yk = !0 : Yk ? (this.parent.insertAfter(rk, kk), rk = kk) : this.parent.insertBefore(rk, kk);
            Yk || this.remove()
          }
          return this
        }
        root() {
          let kk = this;
          for (; kk.parent && "document" !== kk.parent.type;) kk = kk.parent;
          return kk
        }
        toJSON(kk, Rk) {
          let jk = {},
            rk = null == Rk;
          Rk = Rk || new Map;
          let Yk = 0;
          for (let Qk in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Qk)) continue;
            if ("parent" === Qk || "proxyCache" === Qk) continue;
            let kk = this[Qk];
            if (Array.isArray(kk)) jk[Qk] = kk.map((kk => "object" === typeof kk && kk.toJSON ? kk.toJSON(null, Rk) : kk));
            else if ("object" === typeof kk && kk.toJSON) jk[Qk] = kk.toJSON(null, Rk);
            else if ("source" === Qk) {
              let rk = Rk.get(kk.input);
              null == rk && (rk = Yk, Rk.set(kk.input, Yk), Yk++), jk[Qk] = {
                end: kk.end,
                inputId: rk,
                start: kk.start
              }
            } else jk[Qk] = kk
          }
          return rk && (jk.inputs = [...Rk.keys()].map((kk => kk.toJSON()))), jk
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk;
          kk.stringify && (kk = kk.stringify);
          let Rk = "";
          return kk(this, (kk => {
            Rk += kk
          })), Rk
        }
        warn(kk, Rk, jk) {
          let rk = {
            node: this
          };
          for (let Yk in jk) rk[Yk] = jk[Yk];
          return kk.warn(Rk, rk)
        }
        get proxyOf() {
          return this
        }
      }
      return pR = wk, wk.default = wk, pR
    }

    function zj() {
      if (HR) return FR;
      HR = 1;
      let kk = pj();
      class Rk extends kk {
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
      return FR = Rk, Rk.default = Rk, FR
    }

    function Fj() {
      if (oR) return ZR;
      oR = 1;
      return ZR = {
        nanoid: function() {
          let kk = "",
            Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Rk--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return kk
        },
        customAlphabet: function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let jk = "",
              rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rk;
            for (; rk--;) jk += kk[Math.random() * kk.length | 0];
            return jk
          }
        }
      }, ZR
    }

    function Hj() {
      if (XR) return tR;
      XR = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: Rk
      } = BR, {
        existsSync: jk,
        readFileSync: rk
      } = BR, {
        dirname: Yk,
        join: Qk
      } = BR;
      class wk {
        constructor(kk, Rk) {
          if (!1 === Rk.map) return;
          this.loadAnnotation(kk), this.inline = this.startWith(this.annotation, "data:");
          let jk = Rk.map ? Rk.map.prev : void 0,
            rk = this.loadMap(Rk.from, jk);
          !this.mapFile && Rk.from && (this.mapFile = Rk.from), this.mapFile && (this.root = Yk(this.mapFile)), rk && (this.text = rk)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new kk(this.text)), this.consumerCache
        }
        decodeInline(kk) {
          if (/^data:application\/json;charset=utf-?8,/.test(kk) || /^data:application\/json,/.test(kk)) return decodeURIComponent(kk.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(kk) || /^data:application\/json;base64,/.test(kk)) return Rk = kk.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Rk, "base64").toString() : window.atob(Rk);
          var Rk;
          let jk = kk.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + jk)
        }
        getAnnotationURL(kk) {
          return kk.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(kk) {
          return "object" === typeof kk && ("string" === typeof kk.mappings || "string" === typeof kk._mappings || Array.isArray(kk.sections))
        }
        loadAnnotation(kk) {
          let Rk = kk.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Rk) return;
          let jk = kk.lastIndexOf(Rk.pop()),
            rk = kk.indexOf("*/", jk);
          jk > -1 && rk > -1 && (this.annotation = this.getAnnotationURL(kk.substring(jk, rk)))
        }
        loadFile(kk) {
          if (this.root = Yk(kk), jk(kk)) return this.mapFile = kk, rk(kk, "utf-8").toString().trim()
        }
        loadMap(jk, rk) {
          if (!1 === rk) return !1;
          if (rk) {
            if ("string" === typeof rk) return rk;
            if ("function" !== typeof rk) {
              if (rk instanceof kk) return Rk.fromSourceMap(rk).toString();
              if (rk instanceof Rk) return rk.toString();
              if (this.isMap(rk)) return JSON.stringify(rk);
              throw new Error("Unsupported previous source map format: " + rk.toString())
            } {
              let kk = rk(jk);
              if (kk) {
                let Rk = this.loadFile(kk);
                if (!Rk) throw new Error("Unable to load previous source map: " + kk.toString());
                return Rk
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let kk = this.annotation;
              return jk && (kk = Qk(Yk(jk), kk)), this.loadFile(kk)
            }
          }
        }
        startWith(kk, Rk) {
          return !!kk && kk.substr(0, Rk.length) === Rk
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return tR = wk, wk.default = wk, tR
    }

    function Zj() {
      if (JR) return xR;
      JR = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: Rk
      } = BR, {
        fileURLToPath: jk,
        pathToFileURL: rk
      } = BR, {
        isAbsolute: Yk,
        resolve: Qk
      } = BR, {
        nanoid: wk
      } = Fj(), Tk = BR, ck = lR(), yk = Hj(), Uk = Symbol("fromOffsetCache"), Ak = Boolean(kk && Rk), Ck = Boolean(Qk && Yk);
      class Ek {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === kk || "undefined" === typeof kk || "object" === typeof kk && !kk.toString) throw new Error(`PostCSS received ${kk} instead of CSS string`);
          if (this.css = kk.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Rk.from && (!Ck || /^\w+:\/\//.test(Rk.from) || Yk(Rk.from) ? this.file = Rk.from : this.file = Qk(Rk.from)), Ck && Ak) {
            let kk = new yk(this.css, Rk);
            if (kk.text) {
              this.map = kk;
              let Rk = kk.consumer().file;
              !this.file && Rk && (this.file = this.mapResolve(Rk))
            }
          }
          this.file || (this.id = "<input css " + wk(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(kk, Rk, jk) {
          let Yk, Qk, wk, Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Rk && "object" === typeof Rk) {
            let kk = Rk,
              rk = jk;
            if ("number" === typeof kk.offset) {
              let rk = this.fromOffset(kk.offset);
              Rk = rk.line, jk = rk.col
            } else Rk = kk.line, jk = kk.column;
            if ("number" === typeof rk.offset) {
              let kk = this.fromOffset(rk.offset);
              Qk = kk.line, wk = kk.col
            } else Qk = rk.line, wk = rk.column
          } else if (!jk) {
            let kk = this.fromOffset(Rk);
            Rk = kk.line, jk = kk.col
          }
          let yk = this.origin(Rk, jk, Qk, wk);
          return Yk = yk ? new ck(kk, void 0 === yk.endLine ? yk.line : {
            column: yk.column,
            line: yk.line
          }, void 0 === yk.endLine ? yk.column : {
            column: yk.endColumn,
            line: yk.endLine
          }, yk.source, yk.file, Tk.plugin) : new ck(kk, void 0 === Qk ? Rk : {
            column: jk,
            line: Rk
          }, void 0 === Qk ? jk : {
            column: wk,
            line: Qk
          }, this.css, this.file, Tk.plugin), Yk.input = {
            column: jk,
            endColumn: wk,
            endLine: Qk,
            line: Rk,
            source: this.css
          }, this.file && (rk && (Yk.input.url = rk(this.file).toString()), Yk.input.file = this.file), Yk
        }
        fromOffset(kk) {
          let Rk, jk;
          if (this[Uk]) jk = this[Uk];
          else {
            let kk = this.css.split("\n");
            jk = new Array(kk.length);
            let Rk = 0;
            for (let rk = 0, Yk = kk.length; rk < Yk; rk++) jk[rk] = Rk, Rk += kk[rk].length + 1;
            this[Uk] = jk
          }
          Rk = jk[jk.length - 1];
          let rk = 0;
          if (kk >= Rk) rk = jk.length - 1;
          else {
            let Rk, Yk = jk.length - 2;
            for (; rk < Yk;)
              if (Rk = rk + (Yk - rk >> 1), kk < jk[Rk]) Yk = Rk - 1;
              else {
                if (!(kk >= jk[Rk + 1])) {
                  rk = Rk;
                  break
                }
                rk = Rk + 1
              }
          }
          return {
            col: kk - jk[rk] + 1,
            line: rk + 1
          }
        }
        mapResolve(kk) {
          return /^\w+:\/\//.test(kk) ? kk : Qk(this.map.consumer().sourceRoot || this.map.root || ".", kk)
        }
        origin(kk, Rk, Qk, wk) {
          if (!this.map) return !1;
          let Tk, ck, yk = this.map.consumer(),
            Uk = yk.originalPositionFor({
              column: Rk,
              line: kk
            });
          if (!Uk.source) return !1;
          "number" === typeof Qk && (Tk = yk.originalPositionFor({
            column: wk,
            line: Qk
          })), ck = Yk(Uk.source) ? rk(Uk.source) : new URL(Uk.source, this.map.consumer().sourceRoot || rk(this.map.mapFile));
          let Ak = {
            column: Uk.column,
            endColumn: Tk && Tk.column,
            endLine: Tk && Tk.line,
            line: Uk.line,
            url: ck.toString()
          };
          if ("file:" === ck.protocol) {
            if (!jk) throw new Error("file: protocol is not available in this PostCSS build");
            Ak.file = jk(ck)
          }
          let Ck = yk.sourceContentFor(Uk.source);
          return Ck && (Ak.source = Ck), Ak
        }
        toJSON() {
          let kk = {};
          for (let Rk of ["hasBOM", "css", "file", "id"]) null != this[Rk] && (kk[Rk] = this[Rk]);
          return this.map && (kk.map = {
            ...this.map
          }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
        }
        get from() {
          return this.file || this.id
        }
      }
      return xR = Ek, Ek.default = Ek, Tk && Tk.registerInput && Tk.registerInput(Ek), xR
    }

    function oj() {
      if (vR) return NR;
      vR = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: Rk
      } = BR, {
        dirname: jk,
        relative: rk,
        resolve: Yk,
        sep: Qk
      } = BR, {
        pathToFileURL: wk
      } = BR, Tk = Zj(), ck = Boolean(kk && Rk), yk = Boolean(jk && Yk && rk && Qk);
      return NR = class {
        constructor(kk, Rk, jk, rk) {
          this.stringify = kk, this.mapOpts = jk.map || {}, this.root = Rk, this.opts = jk, this.css = rk, this.originalCSS = rk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let kk;
          kk = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Rk = "\n";
          this.css.includes("\r\n") && (Rk = "\r\n"), this.css += Rk + "/*# sourceMappingURL=" + kk + " */"
        }
        applyPrevMaps() {
          for (let Rk of this.previous()) {
            let rk, Yk = this.toUrl(this.path(Rk.file)),
              Qk = Rk.root || jk(Rk.file);
            !1 === this.mapOpts.sourcesContent ? (rk = new kk(Rk.text), rk.sourcesContent && (rk.sourcesContent = null)) : rk = Rk.consumer(), this.map.applySourceMap(rk, Yk, this.toUrl(this.path(Qk)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let kk;
              for (let Rk = this.root.nodes.length - 1; Rk >= 0; Rk--) kk = this.root.nodes[Rk], "comment" === kk.type && 0 === kk.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Rk)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), yk && ck && this.isMap()) return this.generateMap();
          {
            let kk = "";
            return this.stringify(this.root, (Rk => {
              kk += Rk
            })), [kk]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let kk = this.previous()[0].consumer();
            kk.file = this.outputFile(), this.map = Rk.fromSourceMap(kk, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Rk({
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
          this.css = "", this.map = new Rk({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let kk, jk, rk = 1,
            Yk = 1,
            Qk = "<no source>",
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
          this.stringify(this.root, ((Rk, Tk, ck) => {
            if (this.css += Rk, Tk && "end" !== ck && (wk.generated.line = rk, wk.generated.column = Yk - 1, Tk.source && Tk.source.start ? (wk.source = this.sourcePath(Tk), wk.original.line = Tk.source.start.line, wk.original.column = Tk.source.start.column - 1, this.map.addMapping(wk)) : (wk.source = Qk, wk.original.line = 1, wk.original.column = 0, this.map.addMapping(wk))), kk = Rk.match(/\n/g), kk ? (rk += kk.length, jk = Rk.lastIndexOf("\n"), Yk = Rk.length - jk) : Yk += Rk.length, Tk && "start" !== ck) {
              let kk = Tk.parent || {
                raws: {}
              };
              ("decl" === Tk.type || "atrule" === Tk.type && !Tk.nodes) && Tk === kk.last && !kk.raws.semicolon || (Tk.source && Tk.source.end ? (wk.source = this.sourcePath(Tk), wk.original.line = Tk.source.end.line, wk.original.column = Tk.source.end.column - 1, wk.generated.line = rk, wk.generated.column = Yk - 2, this.map.addMapping(wk)) : (wk.source = Qk, wk.original.line = 1, wk.original.column = 0, wk.generated.line = rk, wk.generated.column = Yk - 1, this.map.addMapping(wk)))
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
          let Rk = this.memoizedPaths.get(kk);
          if (Rk) return Rk;
          let Qk = this.opts.to ? jk(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Qk = jk(Yk(Qk, this.mapOpts.annotation)));
          let wk = rk(Qk, kk);
          return this.memoizedPaths.set(kk, wk), wk
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((kk => {
              if (kk.source && kk.source.input.map) {
                let Rk = kk.source.input.map;
                this.previousMaps.includes(Rk) || this.previousMaps.push(Rk)
              }
            }));
            else {
              let kk = new Tk(this.originalCSS, this.opts);
              kk.map && this.previousMaps.push(kk.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let kk = {};
          if (this.root) this.root.walk((Rk => {
            if (Rk.source) {
              let jk = Rk.source.input.from;
              if (jk && !kk[jk]) {
                kk[jk] = !0;
                let rk = this.usesFileUrls ? this.toFileUrl(jk) : this.toUrl(this.path(jk));
                this.map.setSourceContent(rk, Rk.source.input.css)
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
          let Rk = this.memoizedFileURLs.get(kk);
          if (Rk) return Rk;
          if (wk) {
            let Rk = wk(kk).toString();
            return this.memoizedFileURLs.set(kk, Rk), Rk
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(kk) {
          let Rk = this.memoizedURLs.get(kk);
          if (Rk) return Rk;
          "\\" === Qk && (kk = kk.replace(/\\/g, "/"));
          let jk = encodeURI(kk).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(kk, jk), jk
        }
      }
    }

    function tj() {
      if (iR) return fR;
      iR = 1;
      let kk = pj();
      class Rk extends kk {
        constructor(kk) {
          super(kk), this.type = "comment"
        }
      }
      return fR = Rk, Rk.default = Rk, fR
    }

    function Xj() {
      if (sR) return VR;
      sR = 1;
      let kk, Rk, jk, rk, {
          isClean: Yk,
          my: Qk
        } = nj(),
        wk = zj(),
        Tk = tj(),
        ck = pj();

      function yk(kk) {
        return kk.map((kk => (kk.nodes && (kk.nodes = yk(kk.nodes)), delete kk.source, kk)))
      }

      function Uk(kk) {
        if (kk[Yk] = !1, kk.proxyOf.nodes)
          for (let Rk of kk.proxyOf.nodes) Uk(Rk)
      }
      class Ak extends ck {
        append() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          for (let rk of Rk) {
            let kk = this.normalize(rk, this.last);
            for (let Rk of kk) this.proxyOf.nodes.push(Rk)
          }
          return this.markDirty(), this
        }
        cleanRaws(kk) {
          if (super.cleanRaws(kk), this.nodes)
            for (let Rk of this.nodes) Rk.cleanRaws(kk)
        }
        each(kk) {
          if (!this.proxyOf.nodes) return;
          let Rk, jk, rk = this.getIterator();
          for (; this.indexes[rk] < this.proxyOf.nodes.length && (Rk = this.indexes[rk], jk = kk(this.proxyOf.nodes[Rk], Rk), !1 !== jk);) this.indexes[rk] += 1;
          return delete this.indexes[rk], jk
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
            get: (kk, Rk) => "proxyOf" === Rk ? kk : kk[Rk] ? "each" === Rk || "string" === typeof Rk && Rk.startsWith("walk") ? function() {
              for (var jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
              return kk[Rk](...rk.map((kk => "function" === typeof kk ? (Rk, jk) => kk(Rk.toProxy(), jk) : kk)))
            } : "every" === Rk || "some" === Rk ? jk => kk[Rk]((function(kk) {
              for (var Rk = arguments.length, rk = new Array(Rk > 1 ? Rk - 1 : 0), Yk = 1; Yk < Rk; Yk++) rk[Yk - 1] = arguments[Yk];
              return jk(kk.toProxy(), ...rk)
            })) : "root" === Rk ? () => kk.root().toProxy() : "nodes" === Rk ? kk.nodes.map((kk => kk.toProxy())) : "first" === Rk || "last" === Rk ? kk[Rk].toProxy() : kk[Rk] : kk[Rk],
            set: (kk, Rk, jk) => (kk[Rk] === jk || (kk[Rk] = jk, "name" !== Rk && "params" !== Rk && "selector" !== Rk || kk.markDirty()), !0)
          }
        }
        index(kk) {
          return "number" === typeof kk ? kk : (kk.proxyOf && (kk = kk.proxyOf), this.proxyOf.nodes.indexOf(kk))
        }
        insertAfter(kk, Rk) {
          let jk, rk = this.index(kk),
            Yk = this.normalize(Rk, this.proxyOf.nodes[rk]).reverse();
          rk = this.index(kk);
          for (let Qk of Yk) this.proxyOf.nodes.splice(rk + 1, 0, Qk);
          for (let Qk in this.indexes) jk = this.indexes[Qk], rk < jk && (this.indexes[Qk] = jk + Yk.length);
          return this.markDirty(), this
        }
        insertBefore(kk, Rk) {
          let jk, rk = this.index(kk),
            Yk = 0 === rk && "prepend",
            Qk = this.normalize(Rk, this.proxyOf.nodes[rk], Yk).reverse();
          rk = this.index(kk);
          for (let wk of Qk) this.proxyOf.nodes.splice(rk, 0, wk);
          for (let wk in this.indexes) jk = this.indexes[wk], rk <= jk && (this.indexes[wk] = jk + Qk.length);
          return this.markDirty(), this
        }
        normalize(rk, ck) {
          if ("string" === typeof rk) rk = yk(kk(rk).nodes);
          else if ("undefined" === typeof rk) rk = [];
          else if (Array.isArray(rk)) {
            rk = rk.slice(0);
            for (let kk of rk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if ("root" === rk.type && "document" !== this.type) {
            rk = rk.nodes.slice(0);
            for (let kk of rk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if (rk.type) rk = [rk];
          else if (rk.prop) {
            if ("undefined" === typeof rk.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof rk.value && (rk.value = String(rk.value)), rk = [new wk(rk)]
          } else if (rk.selector) rk = [new Rk(rk)];
          else if (rk.name) rk = [new jk(rk)];
          else {
            if (!rk.text) throw new Error("Unknown node type in node creation");
            rk = [new Tk(rk)]
          }
          return rk.map((kk => (kk[Qk] || Ak.rebuild(kk), (kk = kk.proxyOf).parent && kk.parent.removeChild(kk), kk[Yk] && Uk(kk), "undefined" === typeof kk.raws.before && ck && "undefined" !== typeof ck.raws.before && (kk.raws.before = ck.raws.before.replace(/\S/g, "")), kk.parent = this.proxyOf, kk)))
        }
        prepend() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          Rk = Rk.reverse();
          for (let rk of Rk) {
            let kk = this.normalize(rk, this.first, "prepend").reverse();
            for (let Rk of kk) this.proxyOf.nodes.unshift(Rk);
            for (let Rk in this.indexes) this.indexes[Rk] = this.indexes[Rk] + kk.length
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
          let Rk;
          kk = this.index(kk), this.proxyOf.nodes[kk].parent = void 0, this.proxyOf.nodes.splice(kk, 1);
          for (let jk in this.indexes) Rk = this.indexes[jk], Rk >= kk && (this.indexes[jk] = Rk - 1);
          return this.markDirty(), this
        }
        replaceValues(kk, Rk, jk) {
          return jk || (jk = Rk, Rk = {}), this.walkDecls((rk => {
            Rk.props && !Rk.props.includes(rk.prop) || Rk.fast && !rk.value.includes(Rk.fast) || (rk.value = rk.value.replace(kk, jk))
          })), this.markDirty(), this
        }
        some(kk) {
          return this.nodes.some(kk)
        }
        walk(kk) {
          return this.each(((Rk, jk) => {
            let rk;
            try {
              rk = kk(Rk, jk)
            } catch (Yk) {
              throw Rk.addToError(Yk)
            }
            return !1 !== rk && Rk.walk && (rk = Rk.walk(kk)), rk
          }))
        }
        walkAtRules(kk, Rk) {
          return Rk ? kk instanceof RegExp ? this.walk(((jk, rk) => {
            if ("atrule" === jk.type && kk.test(jk.name)) return Rk(jk, rk)
          })) : this.walk(((jk, rk) => {
            if ("atrule" === jk.type && jk.name === kk) return Rk(jk, rk)
          })) : (Rk = kk, this.walk(((kk, jk) => {
            if ("atrule" === kk.type) return Rk(kk, jk)
          })))
        }
        walkComments(kk) {
          return this.walk(((Rk, jk) => {
            if ("comment" === Rk.type) return kk(Rk, jk)
          }))
        }
        walkDecls(kk, Rk) {
          return Rk ? kk instanceof RegExp ? this.walk(((jk, rk) => {
            if ("decl" === jk.type && kk.test(jk.prop)) return Rk(jk, rk)
          })) : this.walk(((jk, rk) => {
            if ("decl" === jk.type && jk.prop === kk) return Rk(jk, rk)
          })) : (Rk = kk, this.walk(((kk, jk) => {
            if ("decl" === kk.type) return Rk(kk, jk)
          })))
        }
        walkRules(kk, Rk) {
          return Rk ? kk instanceof RegExp ? this.walk(((jk, rk) => {
            if ("rule" === jk.type && kk.test(jk.selector)) return Rk(jk, rk)
          })) : this.walk(((jk, rk) => {
            if ("rule" === jk.type && jk.selector === kk) return Rk(jk, rk)
          })) : (Rk = kk, this.walk(((kk, jk) => {
            if ("rule" === kk.type) return Rk(kk, jk)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ak.registerParse = Rk => {
        kk = Rk
      }, Ak.registerRule = kk => {
        Rk = kk
      }, Ak.registerAtRule = kk => {
        jk = kk
      }, Ak.registerRoot = kk => {
        rk = kk
      }, VR = Ak, Ak.default = Ak, Ak.rebuild = kk => {
        "atrule" === kk.type ? Object.setPrototypeOf(kk, jk.prototype) : "rule" === kk.type ? Object.setPrototypeOf(kk, Rk.prototype) : "decl" === kk.type ? Object.setPrototypeOf(kk, wk.prototype) : "comment" === kk.type ? Object.setPrototypeOf(kk, Tk.prototype) : "root" === kk.type && Object.setPrototypeOf(kk, rk.prototype), kk[Qk] = !0, kk.nodes && kk.nodes.forEach((kk => {
          Ak.rebuild(kk)
        }))
      }, VR
    }

    function xj() {
      if (PR) return uR;
      PR = 1;
      let kk, Rk, jk = Xj();
      class rk extends jk {
        constructor(kk) {
          super({
            type: "document",
            ...kk
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new Rk, this, jk).stringify()
        }
      }
      return rk.registerLazyResult = Rk => {
        kk = Rk
      }, rk.registerProcessor = kk => {
        Rk = kk
      }, uR = rk, rk.default = rk, uR
    }

    function Jj() {
      if (hR) return mR;
      hR = 1;
      let kk = {};
      return mR = function(Rk) {
        kk[Rk] || (kk[Rk] = !0, "undefined" !== typeof console && console.warn && console.warn(Rk))
      }
    }

    function Nj() {
      if (eR) return gR;
      eR = 1;
      class kk {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = kk, Rk.node && Rk.node.source) {
            let kk = Rk.node.rangeBy(Rk);
            this.line = kk.start.line, this.column = kk.start.column, this.endLine = kk.end.line, this.endColumn = kk.end.column
          }
          for (let jk in Rk) this[jk] = Rk[jk]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return gR = kk, kk.default = kk, gR
    }

    function vj() {
      if (OR) return WR;
      OR = 1;
      let kk = Nj();
      class Rk {
        constructor(kk, Rk, jk) {
          this.processor = kk, this.messages = [], this.root = Rk, this.opts = jk, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Rk) {
          let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          jk.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (jk.plugin = this.lastPlugin.postcssPlugin);
          let rk = new kk(Rk, jk);
          return this.messages.push(rk), rk
        }
        warnings() {
          return this.messages.filter((kk => "warning" === kk.type))
        }
        get content() {
          return this.css
        }
      }
      return WR = Rk, Rk.default = Rk, WR
    }

    function fj() {
      if (jj) return Rj;
      jj = 1;
      let kk = Xj();
      class Rk extends kk {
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
      return Rj = Rk, Rk.default = Rk, kk.registerAtRule(Rk), Rj
    }

    function ij() {
      if (Yj) return rj;
      Yj = 1;
      let kk, Rk, jk = Xj();
      class rk extends jk {
        constructor(kk) {
          super(kk), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(kk, Rk, jk) {
          let rk = super.normalize(kk);
          if (Rk)
            if ("prepend" === jk) this.nodes.length > 1 ? Rk.raws.before = this.nodes[1].raws.before : delete Rk.raws.before;
            else if (this.first !== Rk)
            for (let Yk of rk) Yk.raws.before = Rk.raws.before;
          return rk
        }
        removeChild(kk, Rk) {
          let jk = this.index(kk);
          return !Rk && 0 === jk && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[jk].raws.before), super.removeChild(kk)
        }
        toResult() {
          let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new Rk, this, jk).stringify()
        }
      }
      return rk.registerLazyResult = Rk => {
        kk = Rk
      }, rk.registerProcessor = kk => {
        Rk = kk
      }, rj = rk, rk.default = rk, jk.registerRoot(rk), rj
    }

    function Vj() {
      if (wj) return Qj;
      wj = 1;
      let kk = {
        comma: Rk => kk.split(Rk, [","], !0),
        space: Rk => kk.split(Rk, [" ", "\n", "\t"]),
        split(kk, Rk, jk) {
          let rk = [],
            Yk = "",
            Qk = !1,
            wk = 0,
            Tk = !1,
            ck = "",
            yk = !1;
          for (let Uk of kk) yk ? yk = !1 : "\\" === Uk ? yk = !0 : Tk ? Uk === ck && (Tk = !1) : '"' === Uk || "'" === Uk ? (Tk = !0, ck = Uk) : "(" === Uk ? wk += 1 : ")" === Uk ? wk > 0 && (wk -= 1) : 0 === wk && Rk.includes(Uk) && (Qk = !0), Qk ? ("" !== Yk && rk.push(Yk.trim()), Yk = "", Qk = !1) : Yk += Uk;
          return (jk || "" !== Yk) && rk.push(Yk.trim()), rk
        }
      };
      return Qj = kk, kk.default = kk, Qj
    }

    function sj() {
      if (cj) return Tj;
      cj = 1;
      let kk = Xj(),
        Rk = Vj();
      class jk extends kk {
        constructor(kk) {
          super(kk), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Rk.comma(this.selector)
        }
        set selectors(kk) {
          let Rk = this.selector ? this.selector.match(/,\s*/) : null,
            jk = Rk ? Rk[0] : "," + this.raw("between", "beforeOpen");
          this.selector = kk.join(jk)
        }
      }
      return Tj = jk, jk.default = jk, kk.registerRule(jk), Tj
    }

    function uj() {
      if (Uj) return yj;
      Uj = 1;
      let kk = zj(),
        Rk = function() {
          if (kj) return MR;
          kj = 1;
          const kk = "'".charCodeAt(0),
            Rk = '"'.charCodeAt(0),
            jk = "\\".charCodeAt(0),
            rk = "/".charCodeAt(0),
            Yk = "\n".charCodeAt(0),
            Qk = " ".charCodeAt(0),
            wk = "\f".charCodeAt(0),
            Tk = "\t".charCodeAt(0),
            ck = "\r".charCodeAt(0),
            yk = "[".charCodeAt(0),
            Uk = "]".charCodeAt(0),
            Ak = "(".charCodeAt(0),
            Ck = ")".charCodeAt(0),
            Ek = "{".charCodeAt(0),
            Gk = "}".charCodeAt(0),
            Lk = ";".charCodeAt(0),
            Dk = "*".charCodeAt(0),
            bk = ":".charCodeAt(0),
            Bk = "@".charCodeAt(0),
            Ik = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            dk = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            lk = /.[\r\n"'(/\\]/,
            Sk = /[\da-f]/i;
          return MR = function(qk) {
            let nk, Kk, ak, pk, zk, Fk, Hk, Zk, tk, Xk, xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Jk = qk.css.valueOf(),
              Nk = xk.ignoreErrors,
              vk = Jk.length,
              fk = 0,
              ik = [],
              Vk = [];

            function sk(kk) {
              throw qk.error("Unclosed " + kk, fk)
            }
            return {
              back: function(kk) {
                Vk.push(kk)
              },
              endOfFile: function() {
                return 0 === Vk.length && fk >= vk
              },
              nextToken: function(qk) {
                if (Vk.length) return Vk.pop();
                if (fk >= vk) return;
                let xk = !!qk && qk.ignoreUnclosed;
                switch (nk = Jk.charCodeAt(fk), nk) {
                  case Yk:
                  case Qk:
                  case Tk:
                  case ck:
                  case wk:
                    Kk = fk;
                    do {
                      Kk += 1, nk = Jk.charCodeAt(Kk)
                    } while (nk === Qk || nk === Yk || nk === Tk || nk === ck || nk === wk);
                    Xk = ["space", Jk.slice(fk, Kk)], fk = Kk - 1;
                    break;
                  case yk:
                  case Uk:
                  case Ek:
                  case Gk:
                  case bk:
                  case Lk:
                  case Ck: {
                    let kk = String.fromCharCode(nk);
                    Xk = [kk, kk, fk];
                    break
                  }
                  case Ak:
                    if (Zk = ik.length ? ik.pop()[1] : "", tk = Jk.charCodeAt(fk + 1), "url" === Zk && tk !== kk && tk !== Rk && tk !== Qk && tk !== Yk && tk !== Tk && tk !== wk && tk !== ck) {
                      Kk = fk;
                      do {
                        if (Fk = !1, Kk = Jk.indexOf(")", Kk + 1), -1 === Kk) {
                          if (Nk || xk) {
                            Kk = fk;
                            break
                          }
                          sk("bracket")
                        }
                        for (Hk = Kk; Jk.charCodeAt(Hk - 1) === jk;) Hk -= 1, Fk = !Fk
                      } while (Fk);
                      Xk = ["brackets", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk
                    } else Kk = Jk.indexOf(")", fk + 1), pk = Jk.slice(fk, Kk + 1), -1 === Kk || lk.test(pk) ? Xk = ["(", "(", fk] : (Xk = ["brackets", pk, fk, Kk], fk = Kk);
                    break;
                  case kk:
                  case Rk:
                    ak = nk === kk ? "'" : '"', Kk = fk;
                    do {
                      if (Fk = !1, Kk = Jk.indexOf(ak, Kk + 1), -1 === Kk) {
                        if (Nk || xk) {
                          Kk = fk + 1;
                          break
                        }
                        sk("string")
                      }
                      for (Hk = Kk; Jk.charCodeAt(Hk - 1) === jk;) Hk -= 1, Fk = !Fk
                    } while (Fk);
                    Xk = ["string", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk;
                    break;
                  case Bk:
                    Ik.lastIndex = fk + 1, Ik.test(Jk), Kk = 0 === Ik.lastIndex ? Jk.length - 1 : Ik.lastIndex - 2, Xk = ["at-word", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk;
                    break;
                  case jk:
                    for (Kk = fk, zk = !0; Jk.charCodeAt(Kk + 1) === jk;) Kk += 1, zk = !zk;
                    if (nk = Jk.charCodeAt(Kk + 1), zk && nk !== rk && nk !== Qk && nk !== Yk && nk !== Tk && nk !== ck && nk !== wk && (Kk += 1, Sk.test(Jk.charAt(Kk)))) {
                      for (; Sk.test(Jk.charAt(Kk + 1));) Kk += 1;
                      Jk.charCodeAt(Kk + 1) === Qk && (Kk += 1)
                    }
                    Xk = ["word", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk;
                    break;
                  default:
                    nk === rk && Jk.charCodeAt(fk + 1) === Dk ? (Kk = Jk.indexOf("*/", fk + 2) + 1, 0 === Kk && (Nk || xk ? Kk = Jk.length : sk("comment")), Xk = ["comment", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk) : (dk.lastIndex = fk + 1, dk.test(Jk), Kk = 0 === dk.lastIndex ? Jk.length - 1 : dk.lastIndex - 2, Xk = ["word", Jk.slice(fk, Kk + 1), fk, Kk], ik.push(Xk), fk = Kk)
                }
                return fk++, Xk
              },
              position: function() {
                return fk
              }
            }
          }, MR
        }(),
        jk = tj(),
        rk = fj(),
        Yk = ij(),
        Qk = sj();
      const wk = {
        empty: !0,
        space: !0
      };
      return yj = class {
        constructor(kk) {
          this.input = kk, this.root = new Yk, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: kk,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(kk) {
          let Rk, jk, Yk, Qk = new rk;
          Qk.name = kk[1].slice(1), "" === Qk.name && this.unnamedAtrule(Qk, kk), this.init(Qk, kk[2]);
          let wk = !1,
            Tk = !1,
            ck = [],
            yk = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Rk = (kk = this.tokenizer.nextToken())[0], "(" === Rk || "[" === Rk ? yk.push("(" === Rk ? ")" : "]") : "{" === Rk && yk.length > 0 ? yk.push("}") : Rk === yk[yk.length - 1] && yk.pop(), 0 === yk.length) {
              if (";" === Rk) {
                Qk.source.end = this.kS(kk[2]), Qk.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Rk) {
                Tk = !0;
                break
              }
              if ("}" === Rk) {
                if (ck.length > 0) {
                  for (Yk = ck.length - 1, jk = ck[Yk]; jk && "space" === jk[0];) jk = ck[--Yk];
                  jk && (Qk.source.end = this.kS(jk[3] || jk[2]), Qk.source.end.offset++)
                }
                this.end(kk);
                break
              }
              ck.push(kk)
            } else ck.push(kk);
            if (this.tokenizer.endOfFile()) {
              wk = !0;
              break
            }
          }
          Qk.raws.between = this.spacesAndCommentsFromEnd(ck), ck.length ? (Qk.raws.afterName = this.spacesAndCommentsFromStart(ck), this.raw(Qk, "params", ck), wk && (kk = ck[ck.length - 1], Qk.source.end = this.kS(kk[3] || kk[2]), Qk.source.end.offset++, this.spaces = Qk.raws.between, Qk.raws.between = "")) : (Qk.raws.afterName = "", Qk.params = ""), Tk && (Qk.nodes = [], this.current = Qk)
        }
        checkMissedSemicolon(kk) {
          let Rk = this.colon(kk);
          if (!1 === Rk) return;
          let jk, rk = 0;
          for (let Yk = Rk - 1; Yk >= 0 && (jk = kk[Yk], "space" === jk[0] || (rk += 1, 2 !== rk)); Yk--);
          throw this.input.error("Missed semicolon", "word" === jk[0] ? jk[3] + 1 : jk[2])
        }
        colon(kk) {
          let Rk, jk, rk, Yk = 0;
          for (let [Qk, wk] of kk.entries()) {
            if (Rk = wk, jk = Rk[0], "(" === jk && (Yk += 1), ")" === jk && (Yk -= 1), 0 === Yk && ":" === jk) {
              if (rk) {
                if ("word" === rk[0] && "progid" === rk[1]) continue;
                return Qk
              }
              this.doubleColon(Rk)
            }
            rk = Rk
          }
          return !1
        }
        comment(kk) {
          let Rk = new jk;
          this.init(Rk, kk[2]), Rk.source.end = this.kS(kk[3] || kk[2]), Rk.source.end.offset++;
          let rk = kk[1].slice(2, -2);
          if (/^\s*$/.test(rk)) Rk.text = "", Rk.raws.left = rk, Rk.raws.right = "";
          else {
            let kk = rk.match(/^(\s*)([^]*\S)(\s*)$/);
            Rk.text = kk[2], Rk.raws.left = kk[1], Rk.raws.right = kk[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Rk(this.input)
        }
        decl(Rk, jk) {
          let rk = new kk;
          this.init(rk, Rk[0][2]);
          let Yk, Qk = Rk[Rk.length - 1];
          for (";" === Qk[0] && (this.semicolon = !0, Rk.pop()), rk.source.end = this.kS(Qk[3] || Qk[2] || function(kk) {
              for (let Rk = kk.length - 1; Rk >= 0; Rk--) {
                let jk = kk[Rk],
                  rk = jk[3] || jk[2];
                if (rk) return rk
              }
            }(Rk)), rk.source.end.offset++;
            "word" !== Rk[0][0];) 1 === Rk.length && this.unknownWord(Rk), rk.raws.before += Rk.shift()[1];
          for (rk.source.start = this.kS(Rk[0][2]), rk.prop = ""; Rk.length;) {
            let kk = Rk[0][0];
            if (":" === kk || "space" === kk || "comment" === kk) break;
            rk.prop += Rk.shift()[1]
          }
          for (rk.raws.between = ""; Rk.length;) {
            if (Yk = Rk.shift(), ":" === Yk[0]) {
              rk.raws.between += Yk[1];
              break
            }
            "word" === Yk[0] && /\w/.test(Yk[1]) && this.unknownWord([Yk]), rk.raws.between += Yk[1]
          }
          "_" !== rk.prop[0] && "*" !== rk.prop[0] || (rk.raws.before += rk.prop[0], rk.prop = rk.prop.slice(1));
          let wk, Tk = [];
          for (; Rk.length && (wk = Rk[0][0], "space" === wk || "comment" === wk);) Tk.push(Rk.shift());
          this.precheckMissedSemicolon(Rk);
          for (let kk = Rk.length - 1; kk >= 0; kk--) {
            if (Yk = Rk[kk], "!important" === Yk[1].toLowerCase()) {
              rk.important = !0;
              let jk = this.stringFrom(Rk, kk);
              jk = this.spacesFromEnd(Rk) + jk, " !important" !== jk && (rk.raws.important = jk);
              break
            }
            if ("important" === Yk[1].toLowerCase()) {
              let jk = Rk.slice(0),
                Yk = "";
              for (let Rk = kk; Rk > 0; Rk--) {
                let kk = jk[Rk][0];
                if (0 === Yk.trim().indexOf("!") && "space" !== kk) break;
                Yk = jk.pop()[1] + Yk
              }
              0 === Yk.trim().indexOf("!") && (rk.important = !0, rk.raws.important = Yk, Rk = jk)
            }
            if ("space" !== Yk[0] && "comment" !== Yk[0]) break
          }
          Rk.some((kk => "space" !== kk[0] && "comment" !== kk[0])) && (rk.raws.between += Tk.map((kk => kk[1])).join(""), Tk = []), this.raw(rk, "value", Tk.concat(Rk), jk), rk.value.includes(":") && !jk && this.checkMissedSemicolon(Rk)
        }
        doubleColon(kk) {
          throw this.input.error("Double colon", {
            offset: kk[2]
          }, {
            offset: kk[2] + kk[1].length
          })
        }
        emptyRule(kk) {
          let Rk = new Qk;
          this.init(Rk, kk[2]), Rk.selector = "", Rk.raws.between = "", this.current = Rk
        }
        end(kk) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.kS(kk[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(kk)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.kS(this.tokenizer.position())
        }
        freeSemicolon(kk) {
          if (this.spaces += kk[1], this.current.nodes) {
            let kk = this.current.nodes[this.current.nodes.length - 1];
            kk && "rule" === kk.type && !kk.raws.ownSemicolon && (kk.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        kS(kk) {
          let Rk = this.input.fromOffset(kk);
          return {
            column: Rk.col,
            line: Rk.line,
            offset: kk
          }
        }
        init(kk, Rk) {
          this.current.push(kk), kk.source = {
            input: this.input,
            start: this.kS(Rk)
          }, kk.raws.before = this.spaces, this.spaces = "", "comment" !== kk.type && (this.semicolon = !1)
        }
        other(kk) {
          let Rk = !1,
            jk = null,
            rk = !1,
            Yk = null,
            Qk = [],
            wk = kk[1].startsWith("--"),
            Tk = [],
            ck = kk;
          for (; ck;) {
            if (jk = ck[0], Tk.push(ck), "(" === jk || "[" === jk) Yk || (Yk = ck), Qk.push("(" === jk ? ")" : "]");
            else if (wk && rk && "{" === jk) Yk || (Yk = ck), Qk.push("}");
            else if (0 === Qk.length) {
              if (";" === jk) {
                if (rk) return void this.decl(Tk, wk);
                break
              }
              if ("{" === jk) return void this.rule(Tk);
              if ("}" === jk) {
                this.tokenizer.back(Tk.pop()), Rk = !0;
                break
              }
              ":" === jk && (rk = !0)
            } else jk === Qk[Qk.length - 1] && (Qk.pop(), 0 === Qk.length && (Yk = null));
            ck = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Rk = !0), Qk.length > 0 && this.unclosedBracket(Yk), Rk && rk) {
            if (!wk)
              for (; Tk.length && (ck = Tk[Tk.length - 1][0], "space" === ck || "comment" === ck);) this.tokenizer.back(Tk.pop());
            this.decl(Tk, wk)
          } else this.unknownWord(Tk)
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
        raw(kk, Rk, jk, rk) {
          let Yk, Qk, Tk, ck, yk = jk.length,
            Uk = "",
            Ak = !0;
          for (let Ck = 0; Ck < yk; Ck += 1) Yk = jk[Ck], Qk = Yk[0], "space" !== Qk || Ck !== yk - 1 || rk ? "comment" === Qk ? (ck = jk[Ck - 1] ? jk[Ck - 1][0] : "empty", Tk = jk[Ck + 1] ? jk[Ck + 1][0] : "empty", wk[ck] || wk[Tk] || "," === Uk.slice(-1) ? Ak = !1 : Uk += Yk[1]) : Uk += Yk[1] : Ak = !1;
          if (!Ak) {
            let rk = jk.reduce(((kk, Rk) => kk + Rk[1]), "");
            kk.raws[Rk] = {
              raw: rk,
              value: Uk
            }
          }
          kk[Rk] = Uk
        }
        rule(kk) {
          kk.pop();
          let Rk = new Qk;
          this.init(Rk, kk[0][2]), Rk.raws.between = this.spacesAndCommentsFromEnd(kk), this.raw(Rk, "selector", kk), this.current = Rk
        }
        spacesAndCommentsFromEnd(kk) {
          let Rk, jk = "";
          for (; kk.length && (Rk = kk[kk.length - 1][0], "space" === Rk || "comment" === Rk);) jk = kk.pop()[1] + jk;
          return jk
        }
        spacesAndCommentsFromStart(kk) {
          let Rk, jk = "";
          for (; kk.length && (Rk = kk[0][0], "space" === Rk || "comment" === Rk);) jk += kk.shift()[1];
          return jk
        }
        spacesFromEnd(kk) {
          let Rk, jk = "";
          for (; kk.length && (Rk = kk[kk.length - 1][0], "space" === Rk);) jk = kk.pop()[1] + jk;
          return jk
        }
        stringFrom(kk, Rk) {
          let jk = "";
          for (let rk = Rk; rk < kk.length; rk++) jk += kk[rk][1];
          return kk.splice(Rk, kk.length - Rk), jk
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
        unnamedAtrule(kk, Rk) {
          throw this.input.error("At-rule without name", {
            offset: Rk[2]
          }, {
            offset: Rk[2] + Rk[1].length
          })
        }
      }
    }

    function Pj() {
      if (Cj) return Aj;
      Cj = 1;
      let kk = Xj(),
        Rk = uj(),
        jk = Zj();

      function rk(kk, rk) {
        let Yk = new jk(kk, rk),
          Qk = new Rk(Yk);
        try {
          Qk.parse()
        } catch (wk) {
          throw wk
        }
        return Qk.root
      }
      return Aj = rk, rk.default = rk, kk.registerParse(rk), Aj
    }

    function mj() {
      if (Gj) return Ej;
      Gj = 1;
      let {
        isClean: kk,
        my: Rk
      } = nj(), jk = oj(), rk = aj(), Yk = Xj(), Qk = xj(), wk = (Jj(), vj()), Tk = Pj(), ck = ij();
      const yk = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Uk = {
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
        Ak = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ck(kk) {
        return "object" === typeof kk && "function" === typeof kk.then
      }

      function Ek(kk) {
        let Rk = !1,
          jk = yk[kk.type];
        return "decl" === kk.type ? Rk = kk.prop.toLowerCase() : "atrule" === kk.type && (Rk = kk.name.toLowerCase()), Rk && kk.append ? [jk, jk + "-" + Rk, 0, jk + "Exit", jk + "Exit-" + Rk] : Rk ? [jk, jk + "-" + Rk, jk + "Exit", jk + "Exit-" + Rk] : kk.append ? [jk, 0, jk + "Exit"] : [jk, jk + "Exit"]
      }

      function Gk(kk) {
        let Rk;
        return Rk = "document" === kk.type ? ["Document", 0, "DocumentExit"] : "root" === kk.type ? ["Root", 0, "RootExit"] : Ek(kk), {
          eventIndex: 0,
          events: Rk,
          iterator: 0,
          node: kk,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Lk(Rk) {
        return Rk[kk] = !1, Rk.nodes && Rk.nodes.forEach((kk => Lk(kk))), Rk
      }
      let Dk = {};
      class bk {
        constructor(kk, jk, rk) {
          let Qk;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof jk || null === jk || "root" !== jk.type && "document" !== jk.type)
            if (jk instanceof bk || jk instanceof wk) Qk = Lk(jk.root), jk.map && ("undefined" === typeof rk.map && (rk.map = {}), rk.map.inline || (rk.map.inline = !1), rk.map.prev = jk.map);
            else {
              let kk = Tk;
              rk.syntax && (kk = rk.syntax.parse), rk.parser && (kk = rk.parser), kk.parse && (kk = kk.parse);
              try {
                Qk = kk(jk, rk)
              } catch (ck) {
                this.processed = !0, this.error = ck
              }
              Qk && !Qk[Rk] && Yk.rebuild(Qk)
            }
          else Qk = Lk(jk);
          this.result = new wk(kk, Qk, rk), this.helpers = {
            ...Dk,
            postcss: Dk,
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
        handleError(kk, Rk) {
          let jk = this.result.lastPlugin;
          try {
            Rk && Rk.addToError(kk), this.error = kk, "CssSyntaxError" !== kk.name || kk.plugin ? jk.postcssVersion : (kk.plugin = jk.postcssPlugin, kk.setMessage())
          } catch (rk) {
            console && console.error && console.error(rk)
          }
          return kk
        }
        prepareVisitors() {
          this.listeners = {};
          let kk = (kk, Rk, jk) => {
            this.listeners[Rk] || (this.listeners[Rk] = []), this.listeners[Rk].push([kk, jk])
          };
          for (let Rk of this.plugins)
            if ("object" === typeof Rk)
              for (let jk in Rk) {
                if (!Uk[jk] && /^[A-Z]/.test(jk)) throw new Error(`Unknown event ${jk} in ${Rk.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ak[jk])
                  if ("object" === typeof Rk[jk])
                    for (let rk in Rk[jk]) kk(Rk, "*" === rk ? jk : jk + "-" + rk.toLowerCase(), Rk[jk][rk]);
                  else "function" === typeof Rk[jk] && kk(Rk, jk, Rk[jk])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let kk = 0; kk < this.plugins.length; kk++) {
            let jk = this.plugins[kk],
              rk = this.runOnRoot(jk);
            if (Ck(rk)) try {
              await rk
            } catch (Rk) {
              throw this.handleError(Rk)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Rk = this.result.root;
            for (; !Rk[kk];) {
              Rk[kk] = !0;
              let rk = [Gk(Rk)];
              for (; rk.length > 0;) {
                let kk = this.visitTick(rk);
                if (Ck(kk)) try {
                  await kk
                } catch (jk) {
                  let kk = rk[rk.length - 1].node;
                  throw this.handleError(jk, kk)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [kk, rk] of this.listeners.OnceExit) {
                this.result.lastPlugin = kk;
                try {
                  if ("document" === Rk.type) {
                    let kk = Rk.nodes.map((kk => rk(kk, this.helpers)));
                    await Promise.all(kk)
                  } else await rk(Rk, this.helpers)
                } catch (jk) {
                  throw this.handleError(jk)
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
                let Rk = this.result.root.nodes.map((Rk => kk.Once(Rk, this.helpers)));
                return Ck(Rk[0]) ? Promise.all(Rk) : Rk
              }
              return kk.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof kk) return kk(this.result.root, this.result)
          } catch (Rk) {
            throw this.handleError(Rk)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let kk = this.result.opts,
            Rk = rk;
          kk.syntax && (Rk = kk.syntax.stringify), kk.stringifier && (Rk = kk.stringifier), Rk.stringify && (Rk = Rk.stringify);
          let Yk = new jk(Rk, this.result.root, this.result.opts).generate();
          return this.result.css = Yk[0], this.result.map = Yk[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let kk of this.plugins) {
            if (Ck(this.runOnRoot(kk))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Rk = this.result.root;
            for (; !Rk[kk];) Rk[kk] = !0, this.walkSync(Rk);
            if (this.listeners.OnceExit)
              if ("document" === Rk.type)
                for (let kk of Rk.nodes) this.visitSync(this.listeners.OnceExit, kk);
              else this.visitSync(this.listeners.OnceExit, Rk)
          }
          return this.result
        }
        then(kk, Rk) {
          return this.async().then(kk, Rk)
        }
        toString() {
          return this.css
        }
        visitSync(kk, Rk) {
          for (let [rk, Yk] of kk) {
            let kk;
            this.result.lastPlugin = rk;
            try {
              kk = Yk(Rk, this.helpers)
            } catch (jk) {
              throw this.handleError(jk, Rk.proxyOf)
            }
            if ("root" !== Rk.type && "document" !== Rk.type && !Rk.parent) return !0;
            if (Ck(kk)) throw this.getAsyncError()
          }
        }
        visitTick(Rk) {
          let jk = Rk[Rk.length - 1],
            {
              node: rk,
              visitors: Yk
            } = jk;
          if ("root" !== rk.type && "document" !== rk.type && !rk.parent) return void Rk.pop();
          if (Yk.length > 0 && jk.visitorIndex < Yk.length) {
            let [kk, Rk] = Yk[jk.visitorIndex];
            jk.visitorIndex += 1, jk.visitorIndex === Yk.length && (jk.visitors = [], jk.visitorIndex = 0), this.result.lastPlugin = kk;
            try {
              return Rk(rk.toProxy(), this.helpers)
            } catch (wk) {
              throw this.handleError(wk, rk)
            }
          }
          if (0 !== jk.iterator) {
            let Yk, Qk = jk.iterator;
            for (; Yk = rk.nodes[rk.indexes[Qk]];)
              if (rk.indexes[Qk] += 1, !Yk[kk]) return Yk[kk] = !0, void Rk.push(Gk(Yk));
            jk.iterator = 0, delete rk.indexes[Qk]
          }
          let Qk = jk.events;
          for (; jk.eventIndex < Qk.length;) {
            let Rk = Qk[jk.eventIndex];
            if (jk.eventIndex += 1, 0 === Rk) return void(rk.nodes && rk.nodes.length && (rk[kk] = !0, jk.iterator = rk.getIterator()));
            if (this.listeners[Rk]) return void(jk.visitors = this.listeners[Rk])
          }
          Rk.pop()
        }
        walkSync(Rk) {
          Rk[kk] = !0;
          let jk = Ek(Rk);
          for (let rk of jk)
            if (0 === rk) Rk.nodes && Rk.each((Rk => {
              Rk[kk] || this.walkSync(Rk)
            }));
            else {
              let kk = this.listeners[rk];
              if (kk && this.visitSync(kk, Rk.toProxy())) return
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
      return bk.registerPostcss = kk => {
        Dk = kk
      }, Ej = bk, bk.default = bk, ck.registerLazyResult(bk), Qk.registerLazyResult(bk), Ej
    }

    function hj() {
      if (Bj) return bj;
      Bj = 1;
      let kk = function() {
          if (Dj) return Lj;
          Dj = 1;
          let kk = oj(),
            Rk = aj(),
            jk = (Jj(), Pj());
          const rk = vj();
          class Yk {
            constructor(jk, Yk, Qk) {
              let wk;
              Yk = Yk.toString(), this.stringified = !1, this._processor = jk, this._css = Yk, this._opts = Qk, this._map = void 0;
              let Tk = Rk;
              this.result = new rk(this._processor, wk, this._opts), this.result.css = Yk;
              let ck = this;
              Object.defineProperty(this.result, "root", {
                get: () => ck.root
              });
              let yk = new kk(Tk, wk, this._opts, Yk);
              if (yk.isMap()) {
                let [kk, Rk] = yk.generate();
                kk && (this.result.css = kk), Rk && (this.result.map = Rk)
              } else yk.clearAnnotation(), this.result.css = yk.css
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
            then(kk, Rk) {
              return this.async().then(kk, Rk)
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
              let kk, Rk = jk;
              try {
                kk = Rk(this._css, this._opts)
              } catch (rk) {
                this.error = rk
              }
              if (this.error) throw this.error;
              return this._root = kk, kk
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Lj = Yk, Yk.default = Yk, Lj
        }(),
        Rk = mj(),
        jk = xj(),
        rk = ij();
      class Yk {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(kk)
        }
        normalize(kk) {
          let Rk = [];
          for (let jk of kk)
            if (!0 === jk.postcss ? jk = jk() : jk.postcss && (jk = jk.postcss), "object" === typeof jk && Array.isArray(jk.plugins)) Rk = Rk.concat(jk.plugins);
            else if ("object" === typeof jk && jk.postcssPlugin) Rk.push(jk);
          else if ("function" === typeof jk) Rk.push(jk);
          else {
            if ("object" !== typeof jk || !jk.parse && !jk.stringify) throw new Error(jk + " is not a PostCSS plugin")
          }
          return Rk
        }
        process(jk) {
          let rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || rk.parser || rk.stringifier || rk.syntax ? new Rk(this, jk, rk) : new kk(this, jk, rk)
        }
        use(kk) {
          return this.plugins = this.plugins.concat(this.normalize([kk])), this
        }
      }
      return bj = Yk, Yk.default = Yk, rk.registerProcessor(Yk), jk.registerProcessor(Yk), bj
    }
    const gj = ER(function() {
      if (Sj) return lj;
      Sj = 1;
      let kk = lR(),
        Rk = zj(),
        jk = mj(),
        rk = Xj(),
        Yk = hj(),
        Qk = aj(),
        wk = function() {
          if (dj) return Ij;
          dj = 1;
          let kk = zj(),
            Rk = Hj(),
            jk = tj(),
            rk = fj(),
            Yk = Zj(),
            Qk = ij(),
            wk = sj();

          function Tk(ck, yk) {
            if (Array.isArray(ck)) return ck.map((kk => Tk(kk)));
            let {
              inputs: Uk,
              ...Ak
            } = ck;
            if (Uk) {
              yk = [];
              for (let kk of Uk) {
                let jk = {
                  ...kk,
                  __proto__: Yk.prototype
                };
                jk.map && (jk.map = {
                  ...jk.map,
                  __proto__: Rk.prototype
                }), yk.push(jk)
              }
            }
            if (Ak.nodes && (Ak.nodes = ck.nodes.map((kk => Tk(kk, yk)))), Ak.source) {
              let {
                inputId: kk,
                ...Rk
              } = Ak.source;
              Ak.source = Rk, null != kk && (Ak.source.input = yk[kk])
            }
            if ("root" === Ak.type) return new Qk(Ak);
            if ("decl" === Ak.type) return new kk(Ak);
            if ("rule" === Ak.type) return new wk(Ak);
            if ("comment" === Ak.type) return new jk(Ak);
            if ("atrule" === Ak.type) return new rk(Ak);
            throw new Error("Unknown node type: " + ck.type)
          }
          return Ij = Tk, Tk.default = Tk, Ij
        }(),
        Tk = xj(),
        ck = Nj(),
        yk = tj(),
        Uk = fj(),
        Ak = vj(),
        Ck = Zj(),
        Ek = Pj(),
        Gk = Vj(),
        Lk = sj(),
        Dk = ij(),
        bk = pj();

      function Bk() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return 1 === Rk.length && Array.isArray(Rk[0]) && (Rk = Rk[0]), new Yk(Rk)
      }
      return Bk.plugin = function(kk, Rk) {
        let jk, rk = !1;

        function Qk() {
          console && console.warn && !rk && (rk = !0, console.warn(kk + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let jk = Rk(...arguments);
          return jk.postcssPlugin = kk, jk.postcssVersion = (new Yk).version, jk
        }
        return Object.defineProperty(Qk, "postcss", {
          get: () => (jk || (jk = Qk()), jk)
        }), Qk.process = function(kk, Rk, jk) {
          return Bk([Qk(jk)]).process(kk, Rk)
        }, Qk
      }, Bk.stringify = Qk, Bk.parse = Ek, Bk.fromJSON = wk, Bk.list = Gk, Bk.comment = kk => new yk(kk), Bk.atRule = kk => new Uk(kk), Bk.decl = kk => new Rk(kk), Bk.rule = kk => new Lk(kk), Bk.root = kk => new Dk(kk), Bk.document = kk => new Tk(kk), Bk.CssSyntaxError = kk, Bk.Declaration = Rk, Bk.bYk = rk, Bk.Processor = Yk, Bk.Document = Tk, Bk.Comment = yk, Bk.Warning = ck, Bk.AtRule = Uk, Bk.Result = Ak, Bk.Input = Ck, Bk.Rule = Lk, Bk.Root = Dk, Bk.Node = bk, jk.registerPostcss(Bk), lj = Bk, Bk.default = Bk, lj
    }());
    gj.stringify, gj.fromJSON, gj.plugin, gj.parse, gj.list, gj.document, gj.comment, gj.atRule, gj.rule, gj.decl, gj.root, gj.CssSyntaxError, gj.Declaration, gj.bYk, gj.Processor, gj.Document, gj.Comment, gj.Warning, gj.AtRule, gj.Result, gj.Input, gj.Rule, gj.Root, gj.Node;
    const ej = {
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

    function Wj(kk, Rk) {
      const jk = null == Rk ? void 0 : Rk.stylesWithHoverClass.get(kk);
      if (jk) return jk;
      let rk = kk;
      try {
        rk = gj([AR, CR]).process(kk).css
      } catch (Yk) {
        console.warn("Failed to adapt css for replay", Yk)
      }
      return null == Rk || Rk.stylesWithHoverClass.set(kk, rk), rk
    }

    function Oj() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Mj = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      kr = new WeakSet;

    function Rr(kk) {
      if (kk.UNSAFE_allowUnprotectedRebuild) return;
      const Rk = kk.doc.defaultView;
      if (Rk && (!kr.has(kk.doc) || ! function(kk) {
          if (!kk || "IFRAME" !== kk.tagName) return !1;
          if (!("sandbox" in kk)) return !1;
          const Rk = Array.from(kk.sandbox);
          return 1 === Rk.length && "allow-same-origin" === Rk[0]
        }(Rk.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function jr(kk, Rk, jk, rk) {
      const {
        doc: Yk,
        hackCss: Qk,
        cache: wk
      } = rk;
      kk.childNodes.length ? function(kk, Rk, jk, rk) {
        const Yk = [];
        for (const Uk of kk.childNodes) Uk.type === ck.Text && Yk.push(Uk);
        const Qk = Rk.split("/* rr_split */");
        for (; Qk.length > 1 && Qk.length > Yk.length;) Qk.splice(-2, 2, Qk.slice(-2).join(""));
        let wk = "";
        jk && (wk = Wj(Qk.join(""), rk));
        let Tk = 0,
          yk = -1;
        for (let ck = 0; ck < Yk.length && ck !== Qk.length; ck++) {
          const kk = Yk[ck];
          let Rk = Qk[ck];
          const rk = ck < Qk.length - 1 ? Qk[ck + 1] : null;
          if (jk && rk) {
            let kk = Tk,
              jk = rk.length;
            jk = Math.min(jk, 30);
            let Yk = !1;
            for (; jk > 2; jk--) {
              const Rk = rk.substring(0, jk),
                Qk = wk.substring(Tk).indexOf(Rk);
              if (Yk = -1 !== Qk, Yk) {
                kk += Qk;
                break
              }
            }
            Yk || (kk += Rk.length), Rk = wk.substring(Tk, kk), Tk = kk
          } else jk && (Rk = wk.substring(Tk)); - 1 !== yk && (Rk = Rk.substring(yk)), rk && (-1 !== yk || Rk.endsWith("0p") && rk.startsWith("x")) && (yk = rk.indexOf("}"), -1 !== yk && (yk += 1, Rk += rk.substring(0, yk))), kk.textContent = Rk
        }
      }(kk, jk, Qk, wk) : (Qk && (jk = Wj(jk, wk)), Rk.appendChild(Yk.createTextNode(jk)))
    }

    function rr(kk, Rk) {
      var jk;
      const {
        doc: rk,
        hackCss: Yk,
        cache: Qk
      } = Rk;
      switch (kk.type) {
        case ck.Document:
          return rk.implementation.createDocument(null, "", null);
        case ck.DocumentType:
          return rk.implementation.createDocumentType(kk.name || "html", kk.publicId, kk.systemId);
        case ck.Element: {
          const Yk = function(kk) {
            let Rk = ej[kk.tagName] ? ej[kk.tagName] : kk.tagName;
            return "link" === Rk && kk.attributes._cssText && (Rk = "style"), Rk
          }(kk);
          let Qk;
          kk.isSVG ? Qk = rk.createElementNS("http://www.w3.org/2000/svg", Yk) : (kk.isCustom && (null == (jk = rk.defaultView) ? void 0 : jk.customElements) && !rk.defaultView.customElements.get(kk.tagName) && rk.defaultView.customElements.define(kk.tagName, class extends rk.defaultView.HTMLElement {}), Qk = rk.createElement(Yk));
          const Tk = {};
          for (const jk in kk.attributes) {
            if (!Object.prototype.hasOwnProperty.call(kk.attributes, jk)) continue;
            let ck = kk.attributes[jk];
            if (("option" !== Yk || "selected" !== jk || !1 !== ck) && null !== ck)
              if (!0 === ck && (ck = ""), jk.startsWith("rr_")) Tk[jk] = ck;
              else {
                if ("string" !== typeof ck);
                else {
                  if ("style" === Yk && "_cssText" === jk) {
                    jr(kk, Qk, ck, Rk);
                    continue
                  }
                  if ("textarea" === Yk && "value" === jk) {
                    Qk.appendChild(rk.createTextNode(ck)), kk.childNodes = [];
                    continue
                  }
                }
                try {
                  if (kk.isSVG && "xlink:href" === jk) Qk.setAttributeNS("http://www.w3.org/1999/xlink", jk, ck.toString());
                  else if ("onload" === jk || "onclick" === jk || "onmouse" === jk.substring(0, 7)) Qk.setAttribute("_" + jk, ck.toString());
                  else {
                    if ("meta" === Yk && "Content-Security-Policy" === kk.attributes["http-equiv"] && "content" === jk) {
                      Qk.setAttribute("csp-content", ck.toString());
                      continue
                    }
                    "link" === Yk && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === Yk && "prefetch" === kk.attributes.rel && "string" === typeof kk.attributes.href && "js" === Zk(kk.attributes.href) || ("img" === Yk && kk.attributes.srcset && kk.attributes.rr_dataURL ? Qk.setAttribute("rrweb-original-srcset", kk.attributes.srcset) : Qk.setAttribute(jk, ck.toString()))
                  }
                } catch (wk) {}
              }
          }
          for (const Rk in Tk) {
            const jk = Tk[Rk];
            if ("canvas" === Yk && "rr_dataURL" === Rk) {
              const kk = rk.createElement("img");
              kk.onload = () => {
                const Rk = Qk.getContext("2d");
                Rk && Rk.drawImage(kk, 0, 0, kk.width, kk.height)
              }, kk.src = jk.toString(), Qk.RRNodeType && (Qk.rr_dataURL = jk.toString())
            } else if ("img" === Yk && "rr_dataURL" === Rk) {
              const Rk = Qk;
              Rk.currentSrc.startsWith("data:") || (Rk.setAttribute("rrweb-original-src", kk.attributes.src), Rk.src = jk.toString())
            }
            if ("rr_width" === Rk) Qk.style.setProperty("width", jk.toString());
            else if ("rr_height" === Rk) Qk.style.setProperty("height", jk.toString());
            else if ("rr_mediaCurrentTime" === Rk && "number" === typeof jk) Qk.currentTime = jk;
            else if ("rr_mediaState" === Rk) switch (jk) {
              case "played":
                Qk.play().catch((kk => console.warn("media playback error", kk)));
                break;
              case "paused":
                Qk.pause()
            } else "rr_mediaPlaybackRate" === Rk && "number" === typeof jk ? Qk.playbackRate = jk : "rr_mediaMuted" === Rk && "boolean" === typeof jk ? Qk.muted = jk : "rr_mediaLoop" === Rk && "boolean" === typeof jk ? Qk.loop = jk : "rr_mediaVolume" === Rk && "number" === typeof jk ? Qk.volume = jk : "rr_open_mode" === Rk && Qk.setAttribute("rr_open_mode", jk)
          }
          if (kk.isShadowHost)
            if (Qk.shadowRoot)
              for (; Qk.shadowRoot.firstChild;) Qk.shadowRoot.removeChild(Qk.shadowRoot.firstChild);
            else Qk.attachShadow({
              mode: "open"
            });
          return "input" !== Yk && "textarea" !== Yk || Qk.setAttribute("autocomplete", "off"), Qk
        }
        case ck.Text:
          return kk.isStyle && Yk ? rk.createTextNode(Wj(kk.textContent, Qk)) : rk.createTextNode(kk.textContent);
        case ck.CDATA:
          return rk.createCDATASection(kk.textContent);
        case ck.Comment:
          return rk.createComment(kk.textContent);
        default:
          return null
      }
    }

    function Yr(kk, Rk) {
      const {
        doc: jk,
        mirror: rk,
        skipChild: Yk = !1,
        hackCss: Qk = !0,
        afterAppend: wk,
        cache: Tk
      } = Rk;
      if (rk.has(kk.id)) {
        const Rk = rk.JN(kk.id),
          jk = rk.getMeta(Rk);
        if (Uk = kk, (yk = jk) && Uk && yk.type === Uk.type && (yk.type === ck.Document ? yk.compatMode === Uk.compatMode : yk.type === ck.DocumentType ? yk.name === Uk.name && yk.publicId === Uk.publicId && yk.systemId === Uk.systemId : yk.type === ck.Comment || yk.type === ck.Text || yk.type === ck.CDATA ? yk.textContent === Uk.textContent : yk.type === ck.Element && yk.tagName === Uk.tagName && JSON.stringify(yk.attributes) === JSON.stringify(Uk.attributes) && yk.isSVG === Uk.isSVG && yk.needBlock === Uk.needBlock)) return rk.JN(kk.id)
      }
      var yk, Uk;
      let Ak = rr(kk, {
        doc: jk,
        hackCss: Qk,
        cache: Tk
      });
      if (!Ak) return null;
      if (kk.rootId && rk.JN(kk.rootId) !== jk && rk.replace(kk.rootId, jk), kk.type === ck.Document && (jk.close(), jk.open(), "BackCompat" === kk.compatMode && kk.childNodes && kk.childNodes[0].type !== ck.DocumentType && (kk.childNodes[0].type === ck.Element && "xmlns" in kk.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === kk.childNodes[0].attributes.xmlns ? jk.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : jk.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Ak = jk), rk.add(Ak, kk), (kk.type === ck.Document || kk.type === ck.Element) && !Yk)
        for (const Ck of kk.childNodes) {
          const Rk = Yr(Ck, {
            doc: jk,
            mirror: rk,
            skipChild: !1,
            hackCss: Qk,
            afterAppend: wk,
            cache: Tk
          });
          if (Rk) {
            if (Ck.isShadow && dk(Ak) && Ak.shadowRoot) Ak.shadowRoot.appendChild(Rk);
            else if (kk.type === ck.Document && Ck.type == ck.Element) {
              const kk = Rk;
              let jk = null;
              kk.childNodes.forEach((kk => {
                "BODY" === kk.nodeName && (jk = kk)
              })), jk ? (kk.removeChild(jk), Ak.appendChild(Rk), kk.appendChild(jk)) : Ak.appendChild(Rk)
            } else Ak.appendChild(Rk);
            wk && wk(Rk, Ck.id)
          } else console.warn("Failed to rebuild", Ck)
        }
      return Ak
    }

    function Qr(kk, Rk) {
      Rr(Rk);
      const {
        doc: jk,
        onVisit: rk,
        hackCss: Yk = !0,
        afterAppend: Qk,
        cache: wk,
        mirror: Tk = new Kk
      } = Rk, yk = Yr(kk, {
        doc: jk,
        mirror: Tk,
        skipChild: !1,
        hackCss: Yk,
        afterAppend: Qk,
        cache: wk
      });
      return function(kk, Rk) {
        for (const rk of kk.getIds()) kk.has(rk) && (jk = kk.JN(rk), Rk(jk));
        var jk
      }(Tk, (kk => {
        rk && rk(kk),
          function(kk, Rk) {
            const jk = Rk.getMeta(kk);
            if ((null == jk ? void 0 : jk.type) !== ck.Element) return;
            const rk = kk;
            for (const Yk in jk.attributes) {
              if (!Object.prototype.hasOwnProperty.call(jk.attributes, Yk) || !Yk.startsWith("rr_")) continue;
              const kk = jk.attributes[Yk];
              "rr_scrollLeft" === Yk && (rk.scrollLeft = kk), "rr_scrollTop" === Yk && (rk.scrollTop = kk)
            }
          }(kk, Tk)
      })), yk
    }
    var wr = Object.defineProperty,
      Tr = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? wr(kk, Rk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: jk
      }) : kk[Rk] = jk)(kk, "symbol" !== typeof Rk ? Rk + "" : Rk, jk),
      cr = Object.defineProperty,
      yr = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? cr(kk, Rk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: jk
      }) : kk[Rk] = jk)(kk, "symbol" !== typeof Rk ? Rk + "" : Rk, jk);
    Date.now().toString();
    let Ur = class {
      constructor() {
        yr(this, "idNodeMap", new Map), yr(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var Rk;
        if (!kk) return -1;
        return (null == (Rk = this.getMeta(kk)) ? void 0 : Rk.id) ?? -1
      }
      JN(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const Rk = this.getId(kk);
        this.idNodeMap.delete(Rk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, Rk) {
        const jk = Rk.id;
        this.idNodeMap.set(jk, kk), this.nodeMetaMap.set(kk, Rk)
      }
      replace(kk, Rk) {
        const jk = this.JN(kk);
        if (jk) {
          const kk = this.nodeMetaMap.get(jk);
          kk && this.nodeMetaMap.set(Rk, kk)
        }
        this.idNodeMap.set(kk, Rk)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Ar(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }

    function Cr(kk) {
      if (kk.__esModule) return kk;
      var Rk = kk.default;
      if ("function" == typeof Rk) {
        var jk = function kk() {
          return this instanceof kk ? Reflect.construct(Rk, arguments, this.constructor) : Rk.apply(this, arguments)
        };
        jk.prototype = Rk.prototype
      } else jk = {};
      return Object.defineProperty(jk, "__esModule", {
        value: !0
      }), Object.keys(kk).forEach((function(Rk) {
        var rk = Object.getOwnPropertyDescriptor(kk, Rk);
        Object.defineProperty(jk, Rk, rk.get ? rk : {
          enumerable: !0,
          get: function() {
            return kk[Rk]
          }
        })
      })), jk
    }
    var Er, Gr = {
      exports: {}
    };

    function Lr() {
      if (Er) return Gr.exports;
      Er = 1;
      var kk = String,
        Rk = function() {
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
      return Gr.exports = Rk(), Gr.exports.createColors = Rk, Gr.exports
    }
    const Dr = Cr(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var br, Br;

    function Ir() {
      if (Br) return br;
      Br = 1;
      let kk = Lr(),
        Rk = Dr;
      class jk extends Error {
        constructor(kk, Rk, rk, Yk, Qk, wk) {
          super(kk), this.name = "CssSyntaxError", this.reason = kk, Qk && (this.file = Qk), Yk && (this.source = Yk), wk && (this.plugin = wk), "undefined" !== typeof Rk && "undefined" !== typeof rk && ("number" === typeof Rk ? (this.line = Rk, this.column = rk) : (this.line = Rk.line, this.column = Rk.column, this.endLine = rk.line, this.endColumn = rk.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, jk)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(jk) {
          if (!this.source) return "";
          let rk = this.source;
          null == jk && (jk = kk.isColorSupported), Rk && jk && (rk = Rk(rk));
          let Yk, Qk, wk = rk.split(/\r?\n/),
            Tk = Math.max(this.line - 3, 0),
            ck = Math.min(this.line + 2, wk.length),
            yk = String(ck).length;
          if (jk) {
            let {
              bold: Rk,
              gray: jk,
              red: rk
            } = kk.createColors(!0);
            Yk = kk => Rk(rk(kk)), Qk = kk => jk(kk)
          } else Yk = Qk = kk => kk;
          return wk.slice(Tk, ck).map(((kk, Rk) => {
            let jk = Tk + 1 + Rk,
              rk = " " + (" " + jk).slice(-yk) + " | ";
            if (jk === this.line) {
              let Rk = Qk(rk.replace(/\d/g, " ")) + kk.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Yk(">") + Qk(rk) + kk + "\n " + Rk + Yk("^")
            }
            return " " + Qk(rk) + kk
          })).join("\n")
        }
        toString() {
          let kk = this.showSourceCode();
          return kk && (kk = "\n\n" + kk + "\n"), this.name + ": " + this.message + kk
        }
      }
      return br = jk, jk.default = jk, br
    }
    var dr, lr, Sr, qr, nr, Kr, ar, pr, zr, Fr, Hr, Zr, or, tr, Xr, xr, Jr, Nr, vr, fr, ir, Vr, sr, ur, Pr, mr, hr, gr, er, Wr, Or, Mr, kY, RY, jY, rY, YY, QY, wY, TY, cY, yY, UY, AY, CY, EY, GY, LY, DY, bY, BY, IY, dY, lY = {};

    function SY() {
      return dr || (dr = 1, lY.isClean = Symbol("isClean"), lY.my = Symbol("my")), lY
    }

    function qY() {
      if (Sr) return lr;
      Sr = 1;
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
      class Rk {
        constructor(kk) {
          this.builder = kk
        }
        atrule(kk, Rk) {
          let jk = "@" + kk.name,
            rk = kk.params ? this.rawValue(kk, "params") : "";
          if ("undefined" !== typeof kk.raws.afterName ? jk += kk.raws.afterName : rk && (jk += " "), kk.nodes) this.block(kk, jk + rk);
          else {
            let Yk = (kk.raws.between || "") + (Rk ? ";" : "");
            this.builder(jk + rk + Yk, kk)
          }
        }
        beforeAfter(kk, Rk) {
          let jk;
          jk = "decl" === kk.type ? this.raw(kk, null, "beforeDecl") : "comment" === kk.type ? this.raw(kk, null, "beforeComment") : "before" === Rk ? this.raw(kk, null, "beforeRule") : this.raw(kk, null, "beforeClose");
          let rk = kk.parent,
            Yk = 0;
          for (; rk && "root" !== rk.type;) Yk += 1, rk = rk.parent;
          if (jk.includes("\n")) {
            let Rk = this.raw(kk, null, "indent");
            if (Rk.length)
              for (let kk = 0; kk < Yk; kk++) jk += Rk
          }
          return jk
        }
        block(kk, Rk) {
          let jk, rk = this.raw(kk, "between", "beforeOpen");
          this.builder(Rk + rk + "{", kk, "start"), kk.nodes && kk.nodes.length ? (this.body(kk), jk = this.raw(kk, "after")) : jk = this.raw(kk, "after", "emptyBody"), jk && this.builder(jk), this.builder("}", kk, "end")
        }
        body(kk) {
          let Rk = kk.nodes.length - 1;
          for (; Rk > 0 && "comment" === kk.nodes[Rk].type;) Rk -= 1;
          let jk = this.raw(kk, "semicolon");
          for (let rk = 0; rk < kk.nodes.length; rk++) {
            let Yk = kk.nodes[rk],
              Qk = this.raw(Yk, "before");
            Qk && this.builder(Qk), this.stringify(Yk, Rk !== rk || jk)
          }
        }
        comment(kk) {
          let Rk = this.raw(kk, "left", "commentLeft"),
            jk = this.raw(kk, "right", "commentRight");
          this.builder("/*" + Rk + kk.text + jk + "*/", kk)
        }
        decl(kk, Rk) {
          let jk = this.raw(kk, "between", "colon"),
            rk = kk.prop + jk + this.rawValue(kk, "value");
          kk.important && (rk += kk.raws.important || " !important"), Rk && (rk += ";"), this.builder(rk, kk)
        }
        document(kk) {
          this.body(kk)
        }
        raw(Rk, jk, rk) {
          let Yk;
          if (rk || (rk = jk), jk && (Yk = Rk.raws[jk], "undefined" !== typeof Yk)) return Yk;
          let Qk = Rk.parent;
          if ("before" === rk) {
            if (!Qk || "root" === Qk.type && Qk.first === Rk) return "";
            if (Qk && "document" === Qk.type) return ""
          }
          if (!Qk) return kk[rk];
          let wk = Rk.root();
          if (wk.rawCache || (wk.rawCache = {}), "undefined" !== typeof wk.rawCache[rk]) return wk.rawCache[rk];
          if ("before" === rk || "after" === rk) return this.beforeAfter(Rk, rk);
          {
            let kk = "raw" + ((Tk = rk)[0].toUpperCase() + Tk.slice(1));
            this[kk] ? Yk = this[kk](wk, Rk) : wk.walk((kk => {
              if (Yk = kk.raws[jk], "undefined" !== typeof Yk) return !1
            }))
          }
          var Tk;
          return "undefined" === typeof Yk && (Yk = kk[rk]), wk.rawCache[rk] = Yk, Yk
        }
        rawBeforeClose(kk) {
          let Rk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return Rk = kk.raws.after, Rk.includes("\n") && (Rk = Rk.replace(/[^\n]+$/, "")), !1
          })), Rk && (Rk = Rk.replace(/\S/g, "")), Rk
        }
        rawBeforeComment(kk, Rk) {
          let jk;
          return kk.walkComments((kk => {
            if ("undefined" !== typeof kk.raws.before) return jk = kk.raws.before, jk.includes("\n") && (jk = jk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof jk ? jk = this.raw(Rk, null, "beforeDecl") : jk && (jk = jk.replace(/\S/g, "")), jk
        }
        rawBeforeDecl(kk, Rk) {
          let jk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.before) return jk = kk.raws.before, jk.includes("\n") && (jk = jk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof jk ? jk = this.raw(Rk, null, "beforeRule") : jk && (jk = jk.replace(/\S/g, "")), jk
        }
        rawBeforeOpen(kk) {
          let Rk;
          return kk.walk((kk => {
            if ("decl" !== kk.type && (Rk = kk.raws.between, "undefined" !== typeof Rk)) return !1
          })), Rk
        }
        rawBeforeRule(kk) {
          let Rk;
          return kk.walk((jk => {
            if (jk.nodes && (jk.parent !== kk || kk.first !== jk) && "undefined" !== typeof jk.raws.before) return Rk = jk.raws.before, Rk.includes("\n") && (Rk = Rk.replace(/[^\n]+$/, "")), !1
          })), Rk && (Rk = Rk.replace(/\S/g, "")), Rk
        }
        rawColon(kk) {
          let Rk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.between) return Rk = kk.raws.between.replace(/[^\s:]/g, ""), !1
          })), Rk
        }
        rawEmptyBody(kk) {
          let Rk;
          return kk.walk((kk => {
            if (kk.nodes && 0 === kk.nodes.length && (Rk = kk.raws.after, "undefined" !== typeof Rk)) return !1
          })), Rk
        }
        rawIndent(kk) {
          if (kk.raws.indent) return kk.raws.indent;
          let Rk;
          return kk.walk((jk => {
            let rk = jk.parent;
            if (rk && rk !== kk && rk.parent && rk.parent === kk && "undefined" !== typeof jk.raws.before) {
              let kk = jk.raws.before.split("\n");
              return Rk = kk[kk.length - 1], Rk = Rk.replace(/\S/g, ""), !1
            }
          })), Rk
        }
        rawSemicolon(kk) {
          let Rk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length && "decl" === kk.last.type && (Rk = kk.raws.semicolon, "undefined" !== typeof Rk)) return !1
          })), Rk
        }
        rawValue(kk, Rk) {
          let jk = kk[Rk],
            rk = kk.raws[Rk];
          return rk && rk.value === jk ? rk.raw : jk
        }
        root(kk) {
          this.body(kk), kk.raws.after && this.builder(kk.raws.after)
        }
        rule(kk) {
          this.block(kk, this.rawValue(kk, "selector")), kk.raws.ownSemicolon && this.builder(kk.raws.ownSemicolon, kk, "end")
        }
        stringify(kk, Rk) {
          if (!this[kk.type]) throw new Error("Unknown AST node type " + kk.type + ". Maybe you need to change PostCSS stringifier.");
          this[kk.type](kk, Rk)
        }
      }
      return lr = Rk, Rk.default = Rk, lr
    }

    function nY() {
      if (nr) return qr;
      nr = 1;
      let kk = qY();

      function Rk(Rk, jk) {
        new kk(jk).stringify(Rk)
      }
      return qr = Rk, Rk.default = Rk, qr
    }

    function KY() {
      if (ar) return Kr;
      ar = 1;
      let {
        isClean: kk,
        my: Rk
      } = SY(), jk = Ir(), rk = qY(), Yk = nY();

      function Qk(kk, Rk) {
        let jk = new kk.constructor;
        for (let rk in kk) {
          if (!Object.prototype.hasOwnProperty.call(kk, rk)) continue;
          if ("proxyCache" === rk) continue;
          let Yk = kk[rk],
            wk = typeof Yk;
          "parent" === rk && "object" === wk ? Rk && (jk[rk] = Rk) : "source" === rk ? jk[rk] = Yk : Array.isArray(Yk) ? jk[rk] = Yk.map((kk => Qk(kk, jk))) : ("object" === wk && null !== Yk && (Yk = Qk(Yk)), jk[rk] = Yk)
        }
        return jk
      }
      class wk {
        constructor() {
          let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[kk] = !1, this[Rk] = !0;
          for (let kk in jk)
            if ("nodes" === kk) {
              this.nodes = [];
              for (let Rk of jk[kk]) "function" === typeof Rk.clone ? this.append(Rk.clone()) : this.append(Rk)
            } else this[kk] = jk[kk]
        }
        addToError(kk) {
          if (kk.postcssNode = this, kk.stack && this.source && /\n\s{4}at /.test(kk.stack)) {
            let Rk = this.source;
            kk.stack = kk.stack.replace(/\n\s{4}at /, `$&${Rk.input.from}:${Rk.start.line}:${Rk.start.column}$&`)
          }
          return kk
        }
        after(kk) {
          return this.parent.insertAfter(this, kk), this
        }
        assign() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Rk in kk) this[Rk] = kk[Rk];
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
            Rk = Qk(this);
          for (let jk in kk) Rk[jk] = kk[jk];
          return Rk
        }
        cloneAfter() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Rk = this.clone(kk);
          return this.parent.insertAfter(this, Rk), Rk
        }
        cloneBefore() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Rk = this.clone(kk);
          return this.parent.insertBefore(this, Rk), Rk
        }
        error(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: jk,
              start: rk
            } = this.rangeBy(Rk);
            return this.source.input.error(kk, {
              column: rk.column,
              line: rk.line
            }, {
              column: jk.column,
              line: jk.line
            }, Rk)
          }
          return new jk(kk)
        }
        getProxyProcessor() {
          return {
            get: (kk, Rk) => "proxyOf" === Rk ? kk : "root" === Rk ? () => kk.root().toProxy() : kk[Rk],
            set: (kk, Rk, jk) => (kk[Rk] === jk || (kk[Rk] = jk, "prop" !== Rk && "value" !== Rk && "name" !== Rk && "params" !== Rk && "important" !== Rk && "text" !== Rk || kk.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[kk]) {
            this[kk] = !1;
            let Rk = this;
            for (; Rk = Rk.parent;) Rk[kk] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk + 1]
        }
        positionBy(kk, Rk) {
          let jk = this.source.start;
          if (kk.index) jk = this.positionInside(kk.index, Rk);
          else if (kk.word) {
            let rk = (Rk = this.toString()).indexOf(kk.word); - 1 !== rk && (jk = this.positionInside(rk, Rk))
          }
          return jk
        }
        positionInside(kk, Rk) {
          let jk = Rk || this.toString(),
            rk = this.source.start.column,
            Yk = this.source.start.line;
          for (let Qk = 0; Qk < kk; Qk++) "\n" === jk[Qk] ? (rk = 1, Yk += 1) : rk += 1;
          return {
            column: rk,
            line: Yk
          }
        }
        prev() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk - 1]
        }
        rangeBy(kk) {
          let Rk = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            jk = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Rk.column + 1,
              line: Rk.line
            };
          if (kk.word) {
            let rk = this.toString(),
              Yk = rk.indexOf(kk.word); - 1 !== Yk && (Rk = this.positionInside(Yk, rk), jk = this.positionInside(Yk + kk.word.length, rk))
          } else kk.start ? Rk = {
            column: kk.start.column,
            line: kk.start.line
          } : kk.index && (Rk = this.positionInside(kk.index)), kk.end ? jk = {
            column: kk.end.column,
            line: kk.end.line
          } : "number" === typeof kk.endIndex ? jk = this.positionInside(kk.endIndex) : kk.index && (jk = this.positionInside(kk.index + 1));
          return (jk.line < Rk.line || jk.line === Rk.line && jk.column <= Rk.column) && (jk = {
            column: Rk.column + 1,
            line: Rk.line
          }), {
            end: jk,
            start: Rk
          }
        }
        raw(kk, Rk) {
          return (new rk).raw(this, kk, Rk)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let rk = this,
              Yk = !1;
            for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
            for (let kk of Rk) kk === this ? Yk = !0 : Yk ? (this.parent.insertAfter(rk, kk), rk = kk) : this.parent.insertBefore(rk, kk);
            Yk || this.remove()
          }
          return this
        }
        root() {
          let kk = this;
          for (; kk.parent && "document" !== kk.parent.type;) kk = kk.parent;
          return kk
        }
        toJSON(kk, Rk) {
          let jk = {},
            rk = null == Rk;
          Rk = Rk || new Map;
          let Yk = 0;
          for (let Qk in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Qk)) continue;
            if ("parent" === Qk || "proxyCache" === Qk) continue;
            let kk = this[Qk];
            if (Array.isArray(kk)) jk[Qk] = kk.map((kk => "object" === typeof kk && kk.toJSON ? kk.toJSON(null, Rk) : kk));
            else if ("object" === typeof kk && kk.toJSON) jk[Qk] = kk.toJSON(null, Rk);
            else if ("source" === Qk) {
              let rk = Rk.get(kk.input);
              null == rk && (rk = Yk, Rk.set(kk.input, Yk), Yk++), jk[Qk] = {
                end: kk.end,
                inputId: rk,
                start: kk.start
              }
            } else jk[Qk] = kk
          }
          return rk && (jk.inputs = [...Rk.keys()].map((kk => kk.toJSON()))), jk
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk;
          kk.stringify && (kk = kk.stringify);
          let Rk = "";
          return kk(this, (kk => {
            Rk += kk
          })), Rk
        }
        warn(kk, Rk, jk) {
          let rk = {
            node: this
          };
          for (let Yk in jk) rk[Yk] = jk[Yk];
          return kk.warn(Rk, rk)
        }
        get proxyOf() {
          return this
        }
      }
      return Kr = wk, wk.default = wk, Kr
    }

    function aY() {
      if (zr) return pr;
      zr = 1;
      let kk = KY();
      class Rk extends kk {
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
      return pr = Rk, Rk.default = Rk, pr
    }

    function pY() {
      if (Hr) return Fr;
      Hr = 1;
      return Fr = {
        nanoid: function() {
          let kk = "",
            Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Rk--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return kk
        },
        customAlphabet: function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let jk = "",
              rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rk;
            for (; rk--;) jk += kk[Math.random() * kk.length | 0];
            return jk
          }
        }
      }, Fr
    }

    function zY() {
      if (or) return Zr;
      or = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: Rk
      } = Dr, {
        existsSync: jk,
        readFileSync: rk
      } = Dr, {
        dirname: Yk,
        join: Qk
      } = Dr;
      class wk {
        constructor(kk, Rk) {
          if (!1 === Rk.map) return;
          this.loadAnnotation(kk), this.inline = this.startWith(this.annotation, "data:");
          let jk = Rk.map ? Rk.map.prev : void 0,
            rk = this.loadMap(Rk.from, jk);
          !this.mapFile && Rk.from && (this.mapFile = Rk.from), this.mapFile && (this.root = Yk(this.mapFile)), rk && (this.text = rk)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new kk(this.text)), this.consumerCache
        }
        decodeInline(kk) {
          if (/^data:application\/json;charset=utf-?8,/.test(kk) || /^data:application\/json,/.test(kk)) return decodeURIComponent(kk.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(kk) || /^data:application\/json;base64,/.test(kk)) return Rk = kk.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Rk, "base64").toString() : window.atob(Rk);
          var Rk;
          let jk = kk.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + jk)
        }
        getAnnotationURL(kk) {
          return kk.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(kk) {
          return "object" === typeof kk && ("string" === typeof kk.mappings || "string" === typeof kk._mappings || Array.isArray(kk.sections))
        }
        loadAnnotation(kk) {
          let Rk = kk.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Rk) return;
          let jk = kk.lastIndexOf(Rk.pop()),
            rk = kk.indexOf("*/", jk);
          jk > -1 && rk > -1 && (this.annotation = this.getAnnotationURL(kk.substring(jk, rk)))
        }
        loadFile(kk) {
          if (this.root = Yk(kk), jk(kk)) return this.mapFile = kk, rk(kk, "utf-8").toString().trim()
        }
        loadMap(jk, rk) {
          if (!1 === rk) return !1;
          if (rk) {
            if ("string" === typeof rk) return rk;
            if ("function" !== typeof rk) {
              if (rk instanceof kk) return Rk.fromSourceMap(rk).toString();
              if (rk instanceof Rk) return rk.toString();
              if (this.isMap(rk)) return JSON.stringify(rk);
              throw new Error("Unsupported previous source map format: " + rk.toString())
            } {
              let kk = rk(jk);
              if (kk) {
                let Rk = this.loadFile(kk);
                if (!Rk) throw new Error("Unable to load previous source map: " + kk.toString());
                return Rk
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let kk = this.annotation;
              return jk && (kk = Qk(Yk(jk), kk)), this.loadFile(kk)
            }
          }
        }
        startWith(kk, Rk) {
          return !!kk && kk.substr(0, Rk.length) === Rk
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Zr = wk, wk.default = wk, Zr
    }

    function FY() {
      if (Xr) return tr;
      Xr = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: Rk
      } = Dr, {
        fileURLToPath: jk,
        pathToFileURL: rk
      } = Dr, {
        isAbsolute: Yk,
        resolve: Qk
      } = Dr, {
        nanoid: wk
      } = pY(), Tk = Dr, ck = Ir(), yk = zY(), Uk = Symbol("fromOffsetCache"), Ak = Boolean(kk && Rk), Ck = Boolean(Qk && Yk);
      class Ek {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === kk || "undefined" === typeof kk || "object" === typeof kk && !kk.toString) throw new Error(`PostCSS received ${kk} instead of CSS string`);
          if (this.css = kk.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Rk.from && (!Ck || /^\w+:\/\//.test(Rk.from) || Yk(Rk.from) ? this.file = Rk.from : this.file = Qk(Rk.from)), Ck && Ak) {
            let kk = new yk(this.css, Rk);
            if (kk.text) {
              this.map = kk;
              let Rk = kk.consumer().file;
              !this.file && Rk && (this.file = this.mapResolve(Rk))
            }
          }
          this.file || (this.id = "<input css " + wk(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(kk, Rk, jk) {
          let Yk, Qk, wk, Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Rk && "object" === typeof Rk) {
            let kk = Rk,
              rk = jk;
            if ("number" === typeof kk.offset) {
              let rk = this.fromOffset(kk.offset);
              Rk = rk.line, jk = rk.col
            } else Rk = kk.line, jk = kk.column;
            if ("number" === typeof rk.offset) {
              let kk = this.fromOffset(rk.offset);
              Qk = kk.line, wk = kk.col
            } else Qk = rk.line, wk = rk.column
          } else if (!jk) {
            let kk = this.fromOffset(Rk);
            Rk = kk.line, jk = kk.col
          }
          let yk = this.origin(Rk, jk, Qk, wk);
          return Yk = yk ? new ck(kk, void 0 === yk.endLine ? yk.line : {
            column: yk.column,
            line: yk.line
          }, void 0 === yk.endLine ? yk.column : {
            column: yk.endColumn,
            line: yk.endLine
          }, yk.source, yk.file, Tk.plugin) : new ck(kk, void 0 === Qk ? Rk : {
            column: jk,
            line: Rk
          }, void 0 === Qk ? jk : {
            column: wk,
            line: Qk
          }, this.css, this.file, Tk.plugin), Yk.input = {
            column: jk,
            endColumn: wk,
            endLine: Qk,
            line: Rk,
            source: this.css
          }, this.file && (rk && (Yk.input.url = rk(this.file).toString()), Yk.input.file = this.file), Yk
        }
        fromOffset(kk) {
          let Rk, jk;
          if (this[Uk]) jk = this[Uk];
          else {
            let kk = this.css.split("\n");
            jk = new Array(kk.length);
            let Rk = 0;
            for (let rk = 0, Yk = kk.length; rk < Yk; rk++) jk[rk] = Rk, Rk += kk[rk].length + 1;
            this[Uk] = jk
          }
          Rk = jk[jk.length - 1];
          let rk = 0;
          if (kk >= Rk) rk = jk.length - 1;
          else {
            let Rk, Yk = jk.length - 2;
            for (; rk < Yk;)
              if (Rk = rk + (Yk - rk >> 1), kk < jk[Rk]) Yk = Rk - 1;
              else {
                if (!(kk >= jk[Rk + 1])) {
                  rk = Rk;
                  break
                }
                rk = Rk + 1
              }
          }
          return {
            col: kk - jk[rk] + 1,
            line: rk + 1
          }
        }
        mapResolve(kk) {
          return /^\w+:\/\//.test(kk) ? kk : Qk(this.map.consumer().sourceRoot || this.map.root || ".", kk)
        }
        origin(kk, Rk, Qk, wk) {
          if (!this.map) return !1;
          let Tk, ck, yk = this.map.consumer(),
            Uk = yk.originalPositionFor({
              column: Rk,
              line: kk
            });
          if (!Uk.source) return !1;
          "number" === typeof Qk && (Tk = yk.originalPositionFor({
            column: wk,
            line: Qk
          })), ck = Yk(Uk.source) ? rk(Uk.source) : new URL(Uk.source, this.map.consumer().sourceRoot || rk(this.map.mapFile));
          let Ak = {
            column: Uk.column,
            endColumn: Tk && Tk.column,
            endLine: Tk && Tk.line,
            line: Uk.line,
            url: ck.toString()
          };
          if ("file:" === ck.protocol) {
            if (!jk) throw new Error("file: protocol is not available in this PostCSS build");
            Ak.file = jk(ck)
          }
          let Ck = yk.sourceContentFor(Uk.source);
          return Ck && (Ak.source = Ck), Ak
        }
        toJSON() {
          let kk = {};
          for (let Rk of ["hasBOM", "css", "file", "id"]) null != this[Rk] && (kk[Rk] = this[Rk]);
          return this.map && (kk.map = {
            ...this.map
          }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
        }
        get from() {
          return this.file || this.id
        }
      }
      return tr = Ek, Ek.default = Ek, Tk && Tk.registerInput && Tk.registerInput(Ek), tr
    }

    function HY() {
      if (Jr) return xr;
      Jr = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: Rk
      } = Dr, {
        dirname: jk,
        relative: rk,
        resolve: Yk,
        sep: Qk
      } = Dr, {
        pathToFileURL: wk
      } = Dr, Tk = FY(), ck = Boolean(kk && Rk), yk = Boolean(jk && Yk && rk && Qk);
      return xr = class {
        constructor(kk, Rk, jk, rk) {
          this.stringify = kk, this.mapOpts = jk.map || {}, this.root = Rk, this.opts = jk, this.css = rk, this.originalCSS = rk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let kk;
          kk = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Rk = "\n";
          this.css.includes("\r\n") && (Rk = "\r\n"), this.css += Rk + "/*# sourceMappingURL=" + kk + " */"
        }
        applyPrevMaps() {
          for (let Rk of this.previous()) {
            let rk, Yk = this.toUrl(this.path(Rk.file)),
              Qk = Rk.root || jk(Rk.file);
            !1 === this.mapOpts.sourcesContent ? (rk = new kk(Rk.text), rk.sourcesContent && (rk.sourcesContent = null)) : rk = Rk.consumer(), this.map.applySourceMap(rk, Yk, this.toUrl(this.path(Qk)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let kk;
              for (let Rk = this.root.nodes.length - 1; Rk >= 0; Rk--) kk = this.root.nodes[Rk], "comment" === kk.type && 0 === kk.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Rk)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), yk && ck && this.isMap()) return this.generateMap();
          {
            let kk = "";
            return this.stringify(this.root, (Rk => {
              kk += Rk
            })), [kk]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let kk = this.previous()[0].consumer();
            kk.file = this.outputFile(), this.map = Rk.fromSourceMap(kk, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Rk({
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
          this.css = "", this.map = new Rk({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let kk, jk, rk = 1,
            Yk = 1,
            Qk = "<no source>",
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
          this.stringify(this.root, ((Rk, Tk, ck) => {
            if (this.css += Rk, Tk && "end" !== ck && (wk.generated.line = rk, wk.generated.column = Yk - 1, Tk.source && Tk.source.start ? (wk.source = this.sourcePath(Tk), wk.original.line = Tk.source.start.line, wk.original.column = Tk.source.start.column - 1, this.map.addMapping(wk)) : (wk.source = Qk, wk.original.line = 1, wk.original.column = 0, this.map.addMapping(wk))), kk = Rk.match(/\n/g), kk ? (rk += kk.length, jk = Rk.lastIndexOf("\n"), Yk = Rk.length - jk) : Yk += Rk.length, Tk && "start" !== ck) {
              let kk = Tk.parent || {
                raws: {}
              };
              ("decl" === Tk.type || "atrule" === Tk.type && !Tk.nodes) && Tk === kk.last && !kk.raws.semicolon || (Tk.source && Tk.source.end ? (wk.source = this.sourcePath(Tk), wk.original.line = Tk.source.end.line, wk.original.column = Tk.source.end.column - 1, wk.generated.line = rk, wk.generated.column = Yk - 2, this.map.addMapping(wk)) : (wk.source = Qk, wk.original.line = 1, wk.original.column = 0, wk.generated.line = rk, wk.generated.column = Yk - 1, this.map.addMapping(wk)))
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
          let Rk = this.memoizedPaths.get(kk);
          if (Rk) return Rk;
          let Qk = this.opts.to ? jk(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Qk = jk(Yk(Qk, this.mapOpts.annotation)));
          let wk = rk(Qk, kk);
          return this.memoizedPaths.set(kk, wk), wk
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((kk => {
              if (kk.source && kk.source.input.map) {
                let Rk = kk.source.input.map;
                this.previousMaps.includes(Rk) || this.previousMaps.push(Rk)
              }
            }));
            else {
              let kk = new Tk(this.originalCSS, this.opts);
              kk.map && this.previousMaps.push(kk.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let kk = {};
          if (this.root) this.root.walk((Rk => {
            if (Rk.source) {
              let jk = Rk.source.input.from;
              if (jk && !kk[jk]) {
                kk[jk] = !0;
                let rk = this.usesFileUrls ? this.toFileUrl(jk) : this.toUrl(this.path(jk));
                this.map.setSourceContent(rk, Rk.source.input.css)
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
          let Rk = this.memoizedFileURLs.get(kk);
          if (Rk) return Rk;
          if (wk) {
            let Rk = wk(kk).toString();
            return this.memoizedFileURLs.set(kk, Rk), Rk
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(kk) {
          let Rk = this.memoizedURLs.get(kk);
          if (Rk) return Rk;
          "\\" === Qk && (kk = kk.replace(/\\/g, "/"));
          let jk = encodeURI(kk).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(kk, jk), jk
        }
      }
    }

    function ZY() {
      if (vr) return Nr;
      vr = 1;
      let kk = KY();
      class Rk extends kk {
        constructor(kk) {
          super(kk), this.type = "comment"
        }
      }
      return Nr = Rk, Rk.default = Rk, Nr
    }

    function oY() {
      if (ir) return fr;
      ir = 1;
      let kk, Rk, jk, rk, {
          isClean: Yk,
          my: Qk
        } = SY(),
        wk = aY(),
        Tk = ZY(),
        ck = KY();

      function yk(kk) {
        return kk.map((kk => (kk.nodes && (kk.nodes = yk(kk.nodes)), delete kk.source, kk)))
      }

      function Uk(kk) {
        if (kk[Yk] = !1, kk.proxyOf.nodes)
          for (let Rk of kk.proxyOf.nodes) Uk(Rk)
      }
      class Ak extends ck {
        append() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          for (let rk of Rk) {
            let kk = this.normalize(rk, this.last);
            for (let Rk of kk) this.proxyOf.nodes.push(Rk)
          }
          return this.markDirty(), this
        }
        cleanRaws(kk) {
          if (super.cleanRaws(kk), this.nodes)
            for (let Rk of this.nodes) Rk.cleanRaws(kk)
        }
        each(kk) {
          if (!this.proxyOf.nodes) return;
          let Rk, jk, rk = this.getIterator();
          for (; this.indexes[rk] < this.proxyOf.nodes.length && (Rk = this.indexes[rk], jk = kk(this.proxyOf.nodes[Rk], Rk), !1 !== jk);) this.indexes[rk] += 1;
          return delete this.indexes[rk], jk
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
            get: (kk, Rk) => "proxyOf" === Rk ? kk : kk[Rk] ? "each" === Rk || "string" === typeof Rk && Rk.startsWith("walk") ? function() {
              for (var jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
              return kk[Rk](...rk.map((kk => "function" === typeof kk ? (Rk, jk) => kk(Rk.toProxy(), jk) : kk)))
            } : "every" === Rk || "some" === Rk ? jk => kk[Rk]((function(kk) {
              for (var Rk = arguments.length, rk = new Array(Rk > 1 ? Rk - 1 : 0), Yk = 1; Yk < Rk; Yk++) rk[Yk - 1] = arguments[Yk];
              return jk(kk.toProxy(), ...rk)
            })) : "root" === Rk ? () => kk.root().toProxy() : "nodes" === Rk ? kk.nodes.map((kk => kk.toProxy())) : "first" === Rk || "last" === Rk ? kk[Rk].toProxy() : kk[Rk] : kk[Rk],
            set: (kk, Rk, jk) => (kk[Rk] === jk || (kk[Rk] = jk, "name" !== Rk && "params" !== Rk && "selector" !== Rk || kk.markDirty()), !0)
          }
        }
        index(kk) {
          return "number" === typeof kk ? kk : (kk.proxyOf && (kk = kk.proxyOf), this.proxyOf.nodes.indexOf(kk))
        }
        insertAfter(kk, Rk) {
          let jk, rk = this.index(kk),
            Yk = this.normalize(Rk, this.proxyOf.nodes[rk]).reverse();
          rk = this.index(kk);
          for (let Qk of Yk) this.proxyOf.nodes.splice(rk + 1, 0, Qk);
          for (let Qk in this.indexes) jk = this.indexes[Qk], rk < jk && (this.indexes[Qk] = jk + Yk.length);
          return this.markDirty(), this
        }
        insertBefore(kk, Rk) {
          let jk, rk = this.index(kk),
            Yk = 0 === rk && "prepend",
            Qk = this.normalize(Rk, this.proxyOf.nodes[rk], Yk).reverse();
          rk = this.index(kk);
          for (let wk of Qk) this.proxyOf.nodes.splice(rk, 0, wk);
          for (let wk in this.indexes) jk = this.indexes[wk], rk <= jk && (this.indexes[wk] = jk + Qk.length);
          return this.markDirty(), this
        }
        normalize(rk, ck) {
          if ("string" === typeof rk) rk = yk(kk(rk).nodes);
          else if ("undefined" === typeof rk) rk = [];
          else if (Array.isArray(rk)) {
            rk = rk.slice(0);
            for (let kk of rk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if ("root" === rk.type && "document" !== this.type) {
            rk = rk.nodes.slice(0);
            for (let kk of rk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if (rk.type) rk = [rk];
          else if (rk.prop) {
            if ("undefined" === typeof rk.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof rk.value && (rk.value = String(rk.value)), rk = [new wk(rk)]
          } else if (rk.selector) rk = [new Rk(rk)];
          else if (rk.name) rk = [new jk(rk)];
          else {
            if (!rk.text) throw new Error("Unknown node type in node creation");
            rk = [new Tk(rk)]
          }
          return rk.map((kk => (kk[Qk] || Ak.rebuild(kk), (kk = kk.proxyOf).parent && kk.parent.removeChild(kk), kk[Yk] && Uk(kk), "undefined" === typeof kk.raws.before && ck && "undefined" !== typeof ck.raws.before && (kk.raws.before = ck.raws.before.replace(/\S/g, "")), kk.parent = this.proxyOf, kk)))
        }
        prepend() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          Rk = Rk.reverse();
          for (let rk of Rk) {
            let kk = this.normalize(rk, this.first, "prepend").reverse();
            for (let Rk of kk) this.proxyOf.nodes.unshift(Rk);
            for (let Rk in this.indexes) this.indexes[Rk] = this.indexes[Rk] + kk.length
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
          let Rk;
          kk = this.index(kk), this.proxyOf.nodes[kk].parent = void 0, this.proxyOf.nodes.splice(kk, 1);
          for (let jk in this.indexes) Rk = this.indexes[jk], Rk >= kk && (this.indexes[jk] = Rk - 1);
          return this.markDirty(), this
        }
        replaceValues(kk, Rk, jk) {
          return jk || (jk = Rk, Rk = {}), this.walkDecls((rk => {
            Rk.props && !Rk.props.includes(rk.prop) || Rk.fast && !rk.value.includes(Rk.fast) || (rk.value = rk.value.replace(kk, jk))
          })), this.markDirty(), this
        }
        some(kk) {
          return this.nodes.some(kk)
        }
        walk(kk) {
          return this.each(((Rk, jk) => {
            let rk;
            try {
              rk = kk(Rk, jk)
            } catch (Yk) {
              throw Rk.addToError(Yk)
            }
            return !1 !== rk && Rk.walk && (rk = Rk.walk(kk)), rk
          }))
        }
        walkAtRules(kk, Rk) {
          return Rk ? kk instanceof RegExp ? this.walk(((jk, rk) => {
            if ("atrule" === jk.type && kk.test(jk.name)) return Rk(jk, rk)
          })) : this.walk(((jk, rk) => {
            if ("atrule" === jk.type && jk.name === kk) return Rk(jk, rk)
          })) : (Rk = kk, this.walk(((kk, jk) => {
            if ("atrule" === kk.type) return Rk(kk, jk)
          })))
        }
        walkComments(kk) {
          return this.walk(((Rk, jk) => {
            if ("comment" === Rk.type) return kk(Rk, jk)
          }))
        }
        walkDecls(kk, Rk) {
          return Rk ? kk instanceof RegExp ? this.walk(((jk, rk) => {
            if ("decl" === jk.type && kk.test(jk.prop)) return Rk(jk, rk)
          })) : this.walk(((jk, rk) => {
            if ("decl" === jk.type && jk.prop === kk) return Rk(jk, rk)
          })) : (Rk = kk, this.walk(((kk, jk) => {
            if ("decl" === kk.type) return Rk(kk, jk)
          })))
        }
        walkRules(kk, Rk) {
          return Rk ? kk instanceof RegExp ? this.walk(((jk, rk) => {
            if ("rule" === jk.type && kk.test(jk.selector)) return Rk(jk, rk)
          })) : this.walk(((jk, rk) => {
            if ("rule" === jk.type && jk.selector === kk) return Rk(jk, rk)
          })) : (Rk = kk, this.walk(((kk, jk) => {
            if ("rule" === kk.type) return Rk(kk, jk)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ak.registerParse = Rk => {
        kk = Rk
      }, Ak.registerRule = kk => {
        Rk = kk
      }, Ak.registerAtRule = kk => {
        jk = kk
      }, Ak.registerRoot = kk => {
        rk = kk
      }, fr = Ak, Ak.default = Ak, Ak.rebuild = kk => {
        "atrule" === kk.type ? Object.setPrototypeOf(kk, jk.prototype) : "rule" === kk.type ? Object.setPrototypeOf(kk, Rk.prototype) : "decl" === kk.type ? Object.setPrototypeOf(kk, wk.prototype) : "comment" === kk.type ? Object.setPrototypeOf(kk, Tk.prototype) : "root" === kk.type && Object.setPrototypeOf(kk, rk.prototype), kk[Qk] = !0, kk.nodes && kk.nodes.forEach((kk => {
          Ak.rebuild(kk)
        }))
      }, fr
    }

    function tY() {
      if (sr) return Vr;
      sr = 1;
      let kk, Rk, jk = oY();
      class rk extends jk {
        constructor(kk) {
          super({
            type: "document",
            ...kk
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new Rk, this, jk).stringify()
        }
      }
      return rk.registerLazyResult = Rk => {
        kk = Rk
      }, rk.registerProcessor = kk => {
        Rk = kk
      }, Vr = rk, rk.default = rk, Vr
    }

    function XY() {
      if (Pr) return ur;
      Pr = 1;
      let kk = {};
      return ur = function(Rk) {
        kk[Rk] || (kk[Rk] = !0, "undefined" !== typeof console && console.warn && console.warn(Rk))
      }
    }

    function xY() {
      if (hr) return mr;
      hr = 1;
      class kk {
        constructor(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = kk, Rk.node && Rk.node.source) {
            let kk = Rk.node.rangeBy(Rk);
            this.line = kk.start.line, this.column = kk.start.column, this.endLine = kk.end.line, this.endColumn = kk.end.column
          }
          for (let jk in Rk) this[jk] = Rk[jk]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return mr = kk, kk.default = kk, mr
    }

    function JY() {
      if (er) return gr;
      er = 1;
      let kk = xY();
      class Rk {
        constructor(kk, Rk, jk) {
          this.processor = kk, this.messages = [], this.root = Rk, this.opts = jk, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Rk) {
          let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          jk.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (jk.plugin = this.lastPlugin.postcssPlugin);
          let rk = new kk(Rk, jk);
          return this.messages.push(rk), rk
        }
        warnings() {
          return this.messages.filter((kk => "warning" === kk.type))
        }
        get content() {
          return this.css
        }
      }
      return gr = Rk, Rk.default = Rk, gr
    }

    function NY() {
      if (kY) return Mr;
      kY = 1;
      let kk = oY();
      class Rk extends kk {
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
      return Mr = Rk, Rk.default = Rk, kk.registerAtRule(Rk), Mr
    }

    function vY() {
      if (jY) return RY;
      jY = 1;
      let kk, Rk, jk = oY();
      class rk extends jk {
        constructor(kk) {
          super(kk), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(kk, Rk, jk) {
          let rk = super.normalize(kk);
          if (Rk)
            if ("prepend" === jk) this.nodes.length > 1 ? Rk.raws.before = this.nodes[1].raws.before : delete Rk.raws.before;
            else if (this.first !== Rk)
            for (let Yk of rk) Yk.raws.before = Rk.raws.before;
          return rk
        }
        removeChild(kk, Rk) {
          let jk = this.index(kk);
          return !Rk && 0 === jk && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[jk].raws.before), super.removeChild(kk)
        }
        toResult() {
          let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new Rk, this, jk).stringify()
        }
      }
      return rk.registerLazyResult = Rk => {
        kk = Rk
      }, rk.registerProcessor = kk => {
        Rk = kk
      }, RY = rk, rk.default = rk, jk.registerRoot(rk), RY
    }

    function fY() {
      if (YY) return rY;
      YY = 1;
      let kk = {
        comma: Rk => kk.split(Rk, [","], !0),
        space: Rk => kk.split(Rk, [" ", "\n", "\t"]),
        split(kk, Rk, jk) {
          let rk = [],
            Yk = "",
            Qk = !1,
            wk = 0,
            Tk = !1,
            ck = "",
            yk = !1;
          for (let Uk of kk) yk ? yk = !1 : "\\" === Uk ? yk = !0 : Tk ? Uk === ck && (Tk = !1) : '"' === Uk || "'" === Uk ? (Tk = !0, ck = Uk) : "(" === Uk ? wk += 1 : ")" === Uk ? wk > 0 && (wk -= 1) : 0 === wk && Rk.includes(Uk) && (Qk = !0), Qk ? ("" !== Yk && rk.push(Yk.trim()), Yk = "", Qk = !1) : Yk += Uk;
          return (jk || "" !== Yk) && rk.push(Yk.trim()), rk
        }
      };
      return rY = kk, kk.default = kk, rY
    }

    function iY() {
      if (wY) return QY;
      wY = 1;
      let kk = oY(),
        Rk = fY();
      class jk extends kk {
        constructor(kk) {
          super(kk), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Rk.comma(this.selector)
        }
        set selectors(kk) {
          let Rk = this.selector ? this.selector.match(/,\s*/) : null,
            jk = Rk ? Rk[0] : "," + this.raw("between", "beforeOpen");
          this.selector = kk.join(jk)
        }
      }
      return QY = jk, jk.default = jk, kk.registerRule(jk), QY
    }

    function VY() {
      if (cY) return TY;
      cY = 1;
      let kk = aY(),
        Rk = function() {
          if (Or) return Wr;
          Or = 1;
          const kk = "'".charCodeAt(0),
            Rk = '"'.charCodeAt(0),
            jk = "\\".charCodeAt(0),
            rk = "/".charCodeAt(0),
            Yk = "\n".charCodeAt(0),
            Qk = " ".charCodeAt(0),
            wk = "\f".charCodeAt(0),
            Tk = "\t".charCodeAt(0),
            ck = "\r".charCodeAt(0),
            yk = "[".charCodeAt(0),
            Uk = "]".charCodeAt(0),
            Ak = "(".charCodeAt(0),
            Ck = ")".charCodeAt(0),
            Ek = "{".charCodeAt(0),
            Gk = "}".charCodeAt(0),
            Lk = ";".charCodeAt(0),
            Dk = "*".charCodeAt(0),
            bk = ":".charCodeAt(0),
            Bk = "@".charCodeAt(0),
            Ik = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            dk = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            lk = /.[\r\n"'(/\\]/,
            Sk = /[\da-f]/i;
          return Wr = function(qk) {
            let nk, Kk, ak, pk, zk, Fk, Hk, Zk, tk, Xk, xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Jk = qk.css.valueOf(),
              Nk = xk.ignoreErrors,
              vk = Jk.length,
              fk = 0,
              ik = [],
              Vk = [];

            function sk(kk) {
              throw qk.error("Unclosed " + kk, fk)
            }
            return {
              back: function(kk) {
                Vk.push(kk)
              },
              endOfFile: function() {
                return 0 === Vk.length && fk >= vk
              },
              nextToken: function(qk) {
                if (Vk.length) return Vk.pop();
                if (fk >= vk) return;
                let xk = !!qk && qk.ignoreUnclosed;
                switch (nk = Jk.charCodeAt(fk), nk) {
                  case Yk:
                  case Qk:
                  case Tk:
                  case ck:
                  case wk:
                    Kk = fk;
                    do {
                      Kk += 1, nk = Jk.charCodeAt(Kk)
                    } while (nk === Qk || nk === Yk || nk === Tk || nk === ck || nk === wk);
                    Xk = ["space", Jk.slice(fk, Kk)], fk = Kk - 1;
                    break;
                  case yk:
                  case Uk:
                  case Ek:
                  case Gk:
                  case bk:
                  case Lk:
                  case Ck: {
                    let kk = String.fromCharCode(nk);
                    Xk = [kk, kk, fk];
                    break
                  }
                  case Ak:
                    if (Zk = ik.length ? ik.pop()[1] : "", tk = Jk.charCodeAt(fk + 1), "url" === Zk && tk !== kk && tk !== Rk && tk !== Qk && tk !== Yk && tk !== Tk && tk !== wk && tk !== ck) {
                      Kk = fk;
                      do {
                        if (Fk = !1, Kk = Jk.indexOf(")", Kk + 1), -1 === Kk) {
                          if (Nk || xk) {
                            Kk = fk;
                            break
                          }
                          sk("bracket")
                        }
                        for (Hk = Kk; Jk.charCodeAt(Hk - 1) === jk;) Hk -= 1, Fk = !Fk
                      } while (Fk);
                      Xk = ["brackets", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk
                    } else Kk = Jk.indexOf(")", fk + 1), pk = Jk.slice(fk, Kk + 1), -1 === Kk || lk.test(pk) ? Xk = ["(", "(", fk] : (Xk = ["brackets", pk, fk, Kk], fk = Kk);
                    break;
                  case kk:
                  case Rk:
                    ak = nk === kk ? "'" : '"', Kk = fk;
                    do {
                      if (Fk = !1, Kk = Jk.indexOf(ak, Kk + 1), -1 === Kk) {
                        if (Nk || xk) {
                          Kk = fk + 1;
                          break
                        }
                        sk("string")
                      }
                      for (Hk = Kk; Jk.charCodeAt(Hk - 1) === jk;) Hk -= 1, Fk = !Fk
                    } while (Fk);
                    Xk = ["string", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk;
                    break;
                  case Bk:
                    Ik.lastIndex = fk + 1, Ik.test(Jk), Kk = 0 === Ik.lastIndex ? Jk.length - 1 : Ik.lastIndex - 2, Xk = ["at-word", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk;
                    break;
                  case jk:
                    for (Kk = fk, zk = !0; Jk.charCodeAt(Kk + 1) === jk;) Kk += 1, zk = !zk;
                    if (nk = Jk.charCodeAt(Kk + 1), zk && nk !== rk && nk !== Qk && nk !== Yk && nk !== Tk && nk !== ck && nk !== wk && (Kk += 1, Sk.test(Jk.charAt(Kk)))) {
                      for (; Sk.test(Jk.charAt(Kk + 1));) Kk += 1;
                      Jk.charCodeAt(Kk + 1) === Qk && (Kk += 1)
                    }
                    Xk = ["word", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk;
                    break;
                  default:
                    nk === rk && Jk.charCodeAt(fk + 1) === Dk ? (Kk = Jk.indexOf("*/", fk + 2) + 1, 0 === Kk && (Nk || xk ? Kk = Jk.length : sk("comment")), Xk = ["comment", Jk.slice(fk, Kk + 1), fk, Kk], fk = Kk) : (dk.lastIndex = fk + 1, dk.test(Jk), Kk = 0 === dk.lastIndex ? Jk.length - 1 : dk.lastIndex - 2, Xk = ["word", Jk.slice(fk, Kk + 1), fk, Kk], ik.push(Xk), fk = Kk)
                }
                return fk++, Xk
              },
              position: function() {
                return fk
              }
            }
          }, Wr
        }(),
        jk = ZY(),
        rk = NY(),
        Yk = vY(),
        Qk = iY();
      const wk = {
        empty: !0,
        space: !0
      };
      return TY = class {
        constructor(kk) {
          this.input = kk, this.root = new Yk, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: kk,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(kk) {
          let Rk, jk, Yk, Qk = new rk;
          Qk.name = kk[1].slice(1), "" === Qk.name && this.unnamedAtrule(Qk, kk), this.init(Qk, kk[2]);
          let wk = !1,
            Tk = !1,
            ck = [],
            yk = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Rk = (kk = this.tokenizer.nextToken())[0], "(" === Rk || "[" === Rk ? yk.push("(" === Rk ? ")" : "]") : "{" === Rk && yk.length > 0 ? yk.push("}") : Rk === yk[yk.length - 1] && yk.pop(), 0 === yk.length) {
              if (";" === Rk) {
                Qk.source.end = this.kS(kk[2]), Qk.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Rk) {
                Tk = !0;
                break
              }
              if ("}" === Rk) {
                if (ck.length > 0) {
                  for (Yk = ck.length - 1, jk = ck[Yk]; jk && "space" === jk[0];) jk = ck[--Yk];
                  jk && (Qk.source.end = this.kS(jk[3] || jk[2]), Qk.source.end.offset++)
                }
                this.end(kk);
                break
              }
              ck.push(kk)
            } else ck.push(kk);
            if (this.tokenizer.endOfFile()) {
              wk = !0;
              break
            }
          }
          Qk.raws.between = this.spacesAndCommentsFromEnd(ck), ck.length ? (Qk.raws.afterName = this.spacesAndCommentsFromStart(ck), this.raw(Qk, "params", ck), wk && (kk = ck[ck.length - 1], Qk.source.end = this.kS(kk[3] || kk[2]), Qk.source.end.offset++, this.spaces = Qk.raws.between, Qk.raws.between = "")) : (Qk.raws.afterName = "", Qk.params = ""), Tk && (Qk.nodes = [], this.current = Qk)
        }
        checkMissedSemicolon(kk) {
          let Rk = this.colon(kk);
          if (!1 === Rk) return;
          let jk, rk = 0;
          for (let Yk = Rk - 1; Yk >= 0 && (jk = kk[Yk], "space" === jk[0] || (rk += 1, 2 !== rk)); Yk--);
          throw this.input.error("Missed semicolon", "word" === jk[0] ? jk[3] + 1 : jk[2])
        }
        colon(kk) {
          let Rk, jk, rk, Yk = 0;
          for (let [Qk, wk] of kk.entries()) {
            if (Rk = wk, jk = Rk[0], "(" === jk && (Yk += 1), ")" === jk && (Yk -= 1), 0 === Yk && ":" === jk) {
              if (rk) {
                if ("word" === rk[0] && "progid" === rk[1]) continue;
                return Qk
              }
              this.doubleColon(Rk)
            }
            rk = Rk
          }
          return !1
        }
        comment(kk) {
          let Rk = new jk;
          this.init(Rk, kk[2]), Rk.source.end = this.kS(kk[3] || kk[2]), Rk.source.end.offset++;
          let rk = kk[1].slice(2, -2);
          if (/^\s*$/.test(rk)) Rk.text = "", Rk.raws.left = rk, Rk.raws.right = "";
          else {
            let kk = rk.match(/^(\s*)([^]*\S)(\s*)$/);
            Rk.text = kk[2], Rk.raws.left = kk[1], Rk.raws.right = kk[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Rk(this.input)
        }
        decl(Rk, jk) {
          let rk = new kk;
          this.init(rk, Rk[0][2]);
          let Yk, Qk = Rk[Rk.length - 1];
          for (";" === Qk[0] && (this.semicolon = !0, Rk.pop()), rk.source.end = this.kS(Qk[3] || Qk[2] || function(kk) {
              for (let Rk = kk.length - 1; Rk >= 0; Rk--) {
                let jk = kk[Rk],
                  rk = jk[3] || jk[2];
                if (rk) return rk
              }
            }(Rk)), rk.source.end.offset++;
            "word" !== Rk[0][0];) 1 === Rk.length && this.unknownWord(Rk), rk.raws.before += Rk.shift()[1];
          for (rk.source.start = this.kS(Rk[0][2]), rk.prop = ""; Rk.length;) {
            let kk = Rk[0][0];
            if (":" === kk || "space" === kk || "comment" === kk) break;
            rk.prop += Rk.shift()[1]
          }
          for (rk.raws.between = ""; Rk.length;) {
            if (Yk = Rk.shift(), ":" === Yk[0]) {
              rk.raws.between += Yk[1];
              break
            }
            "word" === Yk[0] && /\w/.test(Yk[1]) && this.unknownWord([Yk]), rk.raws.between += Yk[1]
          }
          "_" !== rk.prop[0] && "*" !== rk.prop[0] || (rk.raws.before += rk.prop[0], rk.prop = rk.prop.slice(1));
          let wk, Tk = [];
          for (; Rk.length && (wk = Rk[0][0], "space" === wk || "comment" === wk);) Tk.push(Rk.shift());
          this.precheckMissedSemicolon(Rk);
          for (let kk = Rk.length - 1; kk >= 0; kk--) {
            if (Yk = Rk[kk], "!important" === Yk[1].toLowerCase()) {
              rk.important = !0;
              let jk = this.stringFrom(Rk, kk);
              jk = this.spacesFromEnd(Rk) + jk, " !important" !== jk && (rk.raws.important = jk);
              break
            }
            if ("important" === Yk[1].toLowerCase()) {
              let jk = Rk.slice(0),
                Yk = "";
              for (let Rk = kk; Rk > 0; Rk--) {
                let kk = jk[Rk][0];
                if (0 === Yk.trim().indexOf("!") && "space" !== kk) break;
                Yk = jk.pop()[1] + Yk
              }
              0 === Yk.trim().indexOf("!") && (rk.important = !0, rk.raws.important = Yk, Rk = jk)
            }
            if ("space" !== Yk[0] && "comment" !== Yk[0]) break
          }
          Rk.some((kk => "space" !== kk[0] && "comment" !== kk[0])) && (rk.raws.between += Tk.map((kk => kk[1])).join(""), Tk = []), this.raw(rk, "value", Tk.concat(Rk), jk), rk.value.includes(":") && !jk && this.checkMissedSemicolon(Rk)
        }
        doubleColon(kk) {
          throw this.input.error("Double colon", {
            offset: kk[2]
          }, {
            offset: kk[2] + kk[1].length
          })
        }
        emptyRule(kk) {
          let Rk = new Qk;
          this.init(Rk, kk[2]), Rk.selector = "", Rk.raws.between = "", this.current = Rk
        }
        end(kk) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.kS(kk[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(kk)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.kS(this.tokenizer.position())
        }
        freeSemicolon(kk) {
          if (this.spaces += kk[1], this.current.nodes) {
            let kk = this.current.nodes[this.current.nodes.length - 1];
            kk && "rule" === kk.type && !kk.raws.ownSemicolon && (kk.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        kS(kk) {
          let Rk = this.input.fromOffset(kk);
          return {
            column: Rk.col,
            line: Rk.line,
            offset: kk
          }
        }
        init(kk, Rk) {
          this.current.push(kk), kk.source = {
            input: this.input,
            start: this.kS(Rk)
          }, kk.raws.before = this.spaces, this.spaces = "", "comment" !== kk.type && (this.semicolon = !1)
        }
        other(kk) {
          let Rk = !1,
            jk = null,
            rk = !1,
            Yk = null,
            Qk = [],
            wk = kk[1].startsWith("--"),
            Tk = [],
            ck = kk;
          for (; ck;) {
            if (jk = ck[0], Tk.push(ck), "(" === jk || "[" === jk) Yk || (Yk = ck), Qk.push("(" === jk ? ")" : "]");
            else if (wk && rk && "{" === jk) Yk || (Yk = ck), Qk.push("}");
            else if (0 === Qk.length) {
              if (";" === jk) {
                if (rk) return void this.decl(Tk, wk);
                break
              }
              if ("{" === jk) return void this.rule(Tk);
              if ("}" === jk) {
                this.tokenizer.back(Tk.pop()), Rk = !0;
                break
              }
              ":" === jk && (rk = !0)
            } else jk === Qk[Qk.length - 1] && (Qk.pop(), 0 === Qk.length && (Yk = null));
            ck = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Rk = !0), Qk.length > 0 && this.unclosedBracket(Yk), Rk && rk) {
            if (!wk)
              for (; Tk.length && (ck = Tk[Tk.length - 1][0], "space" === ck || "comment" === ck);) this.tokenizer.back(Tk.pop());
            this.decl(Tk, wk)
          } else this.unknownWord(Tk)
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
        raw(kk, Rk, jk, rk) {
          let Yk, Qk, Tk, ck, yk = jk.length,
            Uk = "",
            Ak = !0;
          for (let Ck = 0; Ck < yk; Ck += 1) Yk = jk[Ck], Qk = Yk[0], "space" !== Qk || Ck !== yk - 1 || rk ? "comment" === Qk ? (ck = jk[Ck - 1] ? jk[Ck - 1][0] : "empty", Tk = jk[Ck + 1] ? jk[Ck + 1][0] : "empty", wk[ck] || wk[Tk] || "," === Uk.slice(-1) ? Ak = !1 : Uk += Yk[1]) : Uk += Yk[1] : Ak = !1;
          if (!Ak) {
            let rk = jk.reduce(((kk, Rk) => kk + Rk[1]), "");
            kk.raws[Rk] = {
              raw: rk,
              value: Uk
            }
          }
          kk[Rk] = Uk
        }
        rule(kk) {
          kk.pop();
          let Rk = new Qk;
          this.init(Rk, kk[0][2]), Rk.raws.between = this.spacesAndCommentsFromEnd(kk), this.raw(Rk, "selector", kk), this.current = Rk
        }
        spacesAndCommentsFromEnd(kk) {
          let Rk, jk = "";
          for (; kk.length && (Rk = kk[kk.length - 1][0], "space" === Rk || "comment" === Rk);) jk = kk.pop()[1] + jk;
          return jk
        }
        spacesAndCommentsFromStart(kk) {
          let Rk, jk = "";
          for (; kk.length && (Rk = kk[0][0], "space" === Rk || "comment" === Rk);) jk += kk.shift()[1];
          return jk
        }
        spacesFromEnd(kk) {
          let Rk, jk = "";
          for (; kk.length && (Rk = kk[kk.length - 1][0], "space" === Rk);) jk = kk.pop()[1] + jk;
          return jk
        }
        stringFrom(kk, Rk) {
          let jk = "";
          for (let rk = Rk; rk < kk.length; rk++) jk += kk[rk][1];
          return kk.splice(Rk, kk.length - Rk), jk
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
        unnamedAtrule(kk, Rk) {
          throw this.input.error("At-rule without name", {
            offset: Rk[2]
          }, {
            offset: Rk[2] + Rk[1].length
          })
        }
      }
    }

    function sY() {
      if (UY) return yY;
      UY = 1;
      let kk = oY(),
        Rk = VY(),
        jk = FY();

      function rk(kk, rk) {
        let Yk = new jk(kk, rk),
          Qk = new Rk(Yk);
        try {
          Qk.parse()
        } catch (wk) {
          throw wk
        }
        return Qk.root
      }
      return yY = rk, rk.default = rk, kk.registerParse(rk), yY
    }

    function uY() {
      if (CY) return AY;
      CY = 1;
      let {
        isClean: kk,
        my: Rk
      } = SY(), jk = HY(), rk = nY(), Yk = oY(), Qk = tY(), wk = (XY(), JY()), Tk = sY(), ck = vY();
      const yk = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Uk = {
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
        Ak = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Ck(kk) {
        return "object" === typeof kk && "function" === typeof kk.then
      }

      function Ek(kk) {
        let Rk = !1,
          jk = yk[kk.type];
        return "decl" === kk.type ? Rk = kk.prop.toLowerCase() : "atrule" === kk.type && (Rk = kk.name.toLowerCase()), Rk && kk.append ? [jk, jk + "-" + Rk, 0, jk + "Exit", jk + "Exit-" + Rk] : Rk ? [jk, jk + "-" + Rk, jk + "Exit", jk + "Exit-" + Rk] : kk.append ? [jk, 0, jk + "Exit"] : [jk, jk + "Exit"]
      }

      function Gk(kk) {
        let Rk;
        return Rk = "document" === kk.type ? ["Document", 0, "DocumentExit"] : "root" === kk.type ? ["Root", 0, "RootExit"] : Ek(kk), {
          eventIndex: 0,
          events: Rk,
          iterator: 0,
          node: kk,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Lk(Rk) {
        return Rk[kk] = !1, Rk.nodes && Rk.nodes.forEach((kk => Lk(kk))), Rk
      }
      let Dk = {};
      class bk {
        constructor(kk, jk, rk) {
          let Qk;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof jk || null === jk || "root" !== jk.type && "document" !== jk.type)
            if (jk instanceof bk || jk instanceof wk) Qk = Lk(jk.root), jk.map && ("undefined" === typeof rk.map && (rk.map = {}), rk.map.inline || (rk.map.inline = !1), rk.map.prev = jk.map);
            else {
              let kk = Tk;
              rk.syntax && (kk = rk.syntax.parse), rk.parser && (kk = rk.parser), kk.parse && (kk = kk.parse);
              try {
                Qk = kk(jk, rk)
              } catch (ck) {
                this.processed = !0, this.error = ck
              }
              Qk && !Qk[Rk] && Yk.rebuild(Qk)
            }
          else Qk = Lk(jk);
          this.result = new wk(kk, Qk, rk), this.helpers = {
            ...Dk,
            postcss: Dk,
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
        handleError(kk, Rk) {
          let jk = this.result.lastPlugin;
          try {
            Rk && Rk.addToError(kk), this.error = kk, "CssSyntaxError" !== kk.name || kk.plugin ? jk.postcssVersion : (kk.plugin = jk.postcssPlugin, kk.setMessage())
          } catch (rk) {
            console && console.error && console.error(rk)
          }
          return kk
        }
        prepareVisitors() {
          this.listeners = {};
          let kk = (kk, Rk, jk) => {
            this.listeners[Rk] || (this.listeners[Rk] = []), this.listeners[Rk].push([kk, jk])
          };
          for (let Rk of this.plugins)
            if ("object" === typeof Rk)
              for (let jk in Rk) {
                if (!Uk[jk] && /^[A-Z]/.test(jk)) throw new Error(`Unknown event ${jk} in ${Rk.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ak[jk])
                  if ("object" === typeof Rk[jk])
                    for (let rk in Rk[jk]) kk(Rk, "*" === rk ? jk : jk + "-" + rk.toLowerCase(), Rk[jk][rk]);
                  else "function" === typeof Rk[jk] && kk(Rk, jk, Rk[jk])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let kk = 0; kk < this.plugins.length; kk++) {
            let jk = this.plugins[kk],
              rk = this.runOnRoot(jk);
            if (Ck(rk)) try {
              await rk
            } catch (Rk) {
              throw this.handleError(Rk)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Rk = this.result.root;
            for (; !Rk[kk];) {
              Rk[kk] = !0;
              let rk = [Gk(Rk)];
              for (; rk.length > 0;) {
                let kk = this.visitTick(rk);
                if (Ck(kk)) try {
                  await kk
                } catch (jk) {
                  let kk = rk[rk.length - 1].node;
                  throw this.handleError(jk, kk)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [kk, rk] of this.listeners.OnceExit) {
                this.result.lastPlugin = kk;
                try {
                  if ("document" === Rk.type) {
                    let kk = Rk.nodes.map((kk => rk(kk, this.helpers)));
                    await Promise.all(kk)
                  } else await rk(Rk, this.helpers)
                } catch (jk) {
                  throw this.handleError(jk)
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
                let Rk = this.result.root.nodes.map((Rk => kk.Once(Rk, this.helpers)));
                return Ck(Rk[0]) ? Promise.all(Rk) : Rk
              }
              return kk.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof kk) return kk(this.result.root, this.result)
          } catch (Rk) {
            throw this.handleError(Rk)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let kk = this.result.opts,
            Rk = rk;
          kk.syntax && (Rk = kk.syntax.stringify), kk.stringifier && (Rk = kk.stringifier), Rk.stringify && (Rk = Rk.stringify);
          let Yk = new jk(Rk, this.result.root, this.result.opts).generate();
          return this.result.css = Yk[0], this.result.map = Yk[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let kk of this.plugins) {
            if (Ck(this.runOnRoot(kk))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Rk = this.result.root;
            for (; !Rk[kk];) Rk[kk] = !0, this.walkSync(Rk);
            if (this.listeners.OnceExit)
              if ("document" === Rk.type)
                for (let kk of Rk.nodes) this.visitSync(this.listeners.OnceExit, kk);
              else this.visitSync(this.listeners.OnceExit, Rk)
          }
          return this.result
        }
        then(kk, Rk) {
          return this.async().then(kk, Rk)
        }
        toString() {
          return this.css
        }
        visitSync(kk, Rk) {
          for (let [rk, Yk] of kk) {
            let kk;
            this.result.lastPlugin = rk;
            try {
              kk = Yk(Rk, this.helpers)
            } catch (jk) {
              throw this.handleError(jk, Rk.proxyOf)
            }
            if ("root" !== Rk.type && "document" !== Rk.type && !Rk.parent) return !0;
            if (Ck(kk)) throw this.getAsyncError()
          }
        }
        visitTick(Rk) {
          let jk = Rk[Rk.length - 1],
            {
              node: rk,
              visitors: Yk
            } = jk;
          if ("root" !== rk.type && "document" !== rk.type && !rk.parent) return void Rk.pop();
          if (Yk.length > 0 && jk.visitorIndex < Yk.length) {
            let [kk, Rk] = Yk[jk.visitorIndex];
            jk.visitorIndex += 1, jk.visitorIndex === Yk.length && (jk.visitors = [], jk.visitorIndex = 0), this.result.lastPlugin = kk;
            try {
              return Rk(rk.toProxy(), this.helpers)
            } catch (wk) {
              throw this.handleError(wk, rk)
            }
          }
          if (0 !== jk.iterator) {
            let Yk, Qk = jk.iterator;
            for (; Yk = rk.nodes[rk.indexes[Qk]];)
              if (rk.indexes[Qk] += 1, !Yk[kk]) return Yk[kk] = !0, void Rk.push(Gk(Yk));
            jk.iterator = 0, delete rk.indexes[Qk]
          }
          let Qk = jk.events;
          for (; jk.eventIndex < Qk.length;) {
            let Rk = Qk[jk.eventIndex];
            if (jk.eventIndex += 1, 0 === Rk) return void(rk.nodes && rk.nodes.length && (rk[kk] = !0, jk.iterator = rk.getIterator()));
            if (this.listeners[Rk]) return void(jk.visitors = this.listeners[Rk])
          }
          Rk.pop()
        }
        walkSync(Rk) {
          Rk[kk] = !0;
          let jk = Ek(Rk);
          for (let rk of jk)
            if (0 === rk) Rk.nodes && Rk.each((Rk => {
              Rk[kk] || this.walkSync(Rk)
            }));
            else {
              let kk = this.listeners[rk];
              if (kk && this.visitSync(kk, Rk.toProxy())) return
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
      return bk.registerPostcss = kk => {
        Dk = kk
      }, AY = bk, bk.default = bk, ck.registerLazyResult(bk), Qk.registerLazyResult(bk), AY
    }

    function PY() {
      if (DY) return LY;
      DY = 1;
      let kk = function() {
          if (GY) return EY;
          GY = 1;
          let kk = HY(),
            Rk = nY(),
            jk = (XY(), sY());
          const rk = JY();
          class Yk {
            constructor(jk, Yk, Qk) {
              let wk;
              Yk = Yk.toString(), this.stringified = !1, this._processor = jk, this._css = Yk, this._opts = Qk, this._map = void 0;
              let Tk = Rk;
              this.result = new rk(this._processor, wk, this._opts), this.result.css = Yk;
              let ck = this;
              Object.defineProperty(this.result, "root", {
                get: () => ck.root
              });
              let yk = new kk(Tk, wk, this._opts, Yk);
              if (yk.isMap()) {
                let [kk, Rk] = yk.generate();
                kk && (this.result.css = kk), Rk && (this.result.map = Rk)
              } else yk.clearAnnotation(), this.result.css = yk.css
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
            then(kk, Rk) {
              return this.async().then(kk, Rk)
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
              let kk, Rk = jk;
              try {
                kk = Rk(this._css, this._opts)
              } catch (rk) {
                this.error = rk
              }
              if (this.error) throw this.error;
              return this._root = kk, kk
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return EY = Yk, Yk.default = Yk, EY
        }(),
        Rk = uY(),
        jk = tY(),
        rk = vY();
      class Yk {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(kk)
        }
        normalize(kk) {
          let Rk = [];
          for (let jk of kk)
            if (!0 === jk.postcss ? jk = jk() : jk.postcss && (jk = jk.postcss), "object" === typeof jk && Array.isArray(jk.plugins)) Rk = Rk.concat(jk.plugins);
            else if ("object" === typeof jk && jk.postcssPlugin) Rk.push(jk);
          else if ("function" === typeof jk) Rk.push(jk);
          else {
            if ("object" !== typeof jk || !jk.parse && !jk.stringify) throw new Error(jk + " is not a PostCSS plugin")
          }
          return Rk
        }
        process(jk) {
          let rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || rk.parser || rk.stringifier || rk.syntax ? new Rk(this, jk, rk) : new kk(this, jk, rk)
        }
        use(kk) {
          return this.plugins = this.plugins.concat(this.normalize([kk])), this
        }
      }
      return LY = Yk, Yk.default = Yk, rk.registerProcessor(Yk), jk.registerProcessor(Yk), LY
    }
    const mY = Ar(function() {
      if (dY) return IY;
      dY = 1;
      let kk = Ir(),
        Rk = aY(),
        jk = uY(),
        rk = oY(),
        Yk = PY(),
        Qk = nY(),
        wk = function() {
          if (BY) return bY;
          BY = 1;
          let kk = aY(),
            Rk = zY(),
            jk = ZY(),
            rk = NY(),
            Yk = FY(),
            Qk = vY(),
            wk = iY();

          function Tk(ck, yk) {
            if (Array.isArray(ck)) return ck.map((kk => Tk(kk)));
            let {
              inputs: Uk,
              ...Ak
            } = ck;
            if (Uk) {
              yk = [];
              for (let kk of Uk) {
                let jk = {
                  ...kk,
                  __proto__: Yk.prototype
                };
                jk.map && (jk.map = {
                  ...jk.map,
                  __proto__: Rk.prototype
                }), yk.push(jk)
              }
            }
            if (Ak.nodes && (Ak.nodes = ck.nodes.map((kk => Tk(kk, yk)))), Ak.source) {
              let {
                inputId: kk,
                ...Rk
              } = Ak.source;
              Ak.source = Rk, null != kk && (Ak.source.input = yk[kk])
            }
            if ("root" === Ak.type) return new Qk(Ak);
            if ("decl" === Ak.type) return new kk(Ak);
            if ("rule" === Ak.type) return new wk(Ak);
            if ("comment" === Ak.type) return new jk(Ak);
            if ("atrule" === Ak.type) return new rk(Ak);
            throw new Error("Unknown node type: " + ck.type)
          }
          return bY = Tk, Tk.default = Tk, bY
        }(),
        Tk = tY(),
        ck = xY(),
        yk = ZY(),
        Uk = NY(),
        Ak = JY(),
        Ck = FY(),
        Ek = sY(),
        Gk = fY(),
        Lk = iY(),
        Dk = vY(),
        bk = KY();

      function Bk() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return 1 === Rk.length && Array.isArray(Rk[0]) && (Rk = Rk[0]), new Yk(Rk)
      }
      return Bk.plugin = function(kk, Rk) {
        let jk, rk = !1;

        function Qk() {
          console && console.warn && !rk && (rk = !0, console.warn(kk + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let jk = Rk(...arguments);
          return jk.postcssPlugin = kk, jk.postcssVersion = (new Yk).version, jk
        }
        return Object.defineProperty(Qk, "postcss", {
          get: () => (jk || (jk = Qk()), jk)
        }), Qk.process = function(kk, Rk, jk) {
          return Bk([Qk(jk)]).process(kk, Rk)
        }, Qk
      }, Bk.stringify = Qk, Bk.parse = Ek, Bk.fromJSON = wk, Bk.list = Gk, Bk.comment = kk => new yk(kk), Bk.atRule = kk => new Uk(kk), Bk.decl = kk => new Rk(kk), Bk.rule = kk => new Lk(kk), Bk.root = kk => new Dk(kk), Bk.document = kk => new Tk(kk), Bk.CssSyntaxError = kk, Bk.Declaration = Rk, Bk.bYk = rk, Bk.Processor = Yk, Bk.Document = Tk, Bk.Comment = yk, Bk.Warning = ck, Bk.AtRule = Uk, Bk.Result = Ak, Bk.Input = Ck, Bk.Rule = Lk, Bk.Root = Dk, Bk.Node = bk, jk.registerPostcss(Bk), IY = Bk, Bk.default = Bk, IY
    }());
    mY.stringify, mY.fromJSON, mY.plugin, mY.parse, mY.list, mY.document, mY.comment, mY.atRule, mY.rule, mY.decl, mY.root, mY.CssSyntaxError, mY.Declaration, mY.bYk, mY.Processor, mY.Document, mY.Comment, mY.Warning, mY.AtRule, mY.Result, mY.Input, mY.Rule, mY.Root, mY.Node;
    var hY = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(hY || {});

    function gY(kk) {
      const Rk = [];
      for (const jk in kk) {
        const rk = kk[jk];
        if ("string" !== typeof rk) continue;
        const Yk = kQ(jk);
        Rk.push(`${Yk}: ${rk};`)
      }
      return Rk.join(" ")
    }
    const eY = /-([a-z])/g,
      WY = /^--[a-zA-Z0-9-]+$/,
      OY = kk => WY.test(kk) ? kk : kk.replace(eY, ((kk, Rk) => Rk ? Rk.toUpperCase() : "")),
      MY = /\B([A-Z])/g,
      kQ = kk => kk.replace(MY, "-$1").toLowerCase();
    class RQ {
      constructor() {
        Tr(this, "parentElement", null), Tr(this, "parentNode", null), Tr(this, "ownerDocument"), Tr(this, "firstChild", null), Tr(this, "lastChild", null), Tr(this, "previousSibling", null), Tr(this, "nextSibling", null), Tr(this, "ELEMENT_NODE", 1), Tr(this, "TEXT_NODE", 3), Tr(this, "nodeType"), Tr(this, "nodeName"), Tr(this, "RRNodeType")
      }
      get childNodes() {
        const kk = [];
        let Rk = this.firstChild;
        for (; Rk;) kk.push(Rk), Rk = Rk.nextSibling;
        return kk
      }
      contains(kk) {
        if (!(kk instanceof RQ)) return !1;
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
      insertBefore(kk, Rk) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(kk) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class jQ extends RQ {
      constructor() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        super(Rk), Tr(this, "nodeType", 9), Tr(this, "nodeName", "#document"), Tr(this, "compatMode", "CSS1Compat"), Tr(this, "RRNodeType", hY.Document), Tr(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((kk => kk.RRNodeType === hY.Element && "HTML" === kk.tagName)) || null
      }
      get body() {
        var kk;
        return (null == (kk = this.documentElement) ? void 0 : kk.childNodes.find((kk => kk.RRNodeType === hY.Element && "BODY" === kk.tagName))) || null
      }
      get head() {
        var kk;
        return (null == (kk = this.documentElement) ? void 0 : kk.childNodes.find((kk => kk.RRNodeType === hY.Element && "HEAD" === kk.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(kk) {
        const Rk = kk.RRNodeType;
        if ((Rk === hY.Element || Rk === hY.DocumentType) && this.childNodes.some((kk => kk.RRNodeType === Rk))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Rk===hY.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const jk = AQ(this, kk);
        return jk.parentElement = null, jk
      }
      insertBefore(kk, Rk) {
        const jk = kk.RRNodeType;
        if ((jk === hY.Element || jk === hY.DocumentType) && this.childNodes.some((kk => kk.RRNodeType === jk))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${jk===hY.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const rk = CQ(this, kk, Rk);
        return rk.parentElement = null, rk
      }
      removeChild(kk) {
        return EQ(this, kk)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(kk) {
        let Rk;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === kk ? Rk = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === kk && (Rk = "-//W3C//DTD HTML 4.0 Transitional//EN"), Rk) {
          const kk = this.createDocumentType("html", Rk, "");
          this.open(), this.appendChild(kk)
        }
      }
      createDocument(kk, Rk, jk) {
        return new jQ
      }
      createDocumentType(kk, Rk, jk) {
        const rk = new rQ(kk, Rk, jk);
        return rk.ownerDocument = this, rk
      }
      createElement(kk) {
        const Rk = new YQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      createElementNS(kk, Rk) {
        return this.createElement(Rk)
      }
      createTextNode(kk) {
        const Rk = new TQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      createComment(kk) {
        const Rk = new cQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      createCDATASection(kk) {
        const Rk = new yQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      toString() {
        return "RRDocument"
      }
    }
    class rQ extends RQ {
      constructor(kk, Rk, jk) {
        super(), Tr(this, "nodeType", 10), Tr(this, "RRNodeType", hY.DocumentType), Tr(this, "name"), Tr(this, "publicId"), Tr(this, "systemId"), Tr(this, "textContent", null), this.name = kk, this.publicId = Rk, this.systemId = jk, this.nodeName = kk
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class YQ extends RQ {
      constructor(kk) {
        super(), Tr(this, "nodeType", 1), Tr(this, "RRNodeType", hY.Element), Tr(this, "tagName"), Tr(this, "attributes", {}), Tr(this, "shadowRoot", null), Tr(this, "scrollLeft"), Tr(this, "scrollTop"), this.tagName = kk.toUpperCase(), this.nodeName = kk.toUpperCase()
      }
      get textContent() {
        let kk = "";
        return this.childNodes.forEach((Rk => kk += Rk.textContent)), kk
      }
      set textContent(kk) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(kk))
      }
      get classList() {
        return new UQ(this.attributes.class, (kk => {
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
            const Rk = {},
              jk = /:(.+)/;
            return kk.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(kk) {
              if (kk) {
                const rk = kk.split(jk);
                rk.length > 1 && (Rk[OY(rk[0].trim())] = rk[1].trim())
              }
            })), Rk
          }(this.attributes.style) : {},
          Rk = /\B([A-Z])/g;
        return kk.setProperty = (jk, rk, Yk) => {
          if (Rk.test(jk)) return;
          const Qk = OY(jk);
          rk ? kk[Qk] = rk : delete kk[Qk], "important" === Yk && (kk[Qk] += " !important"), this.attributes.style = gY(kk)
        }, kk.removeProperty = jk => {
          if (Rk.test(jk)) return "";
          const rk = OY(jk),
            Yk = kk[rk] || "";
          return delete kk[rk], this.attributes.style = gY(kk), Yk
        }, kk
      }
      getAttribute(kk) {
        return void 0 === this.attributes[kk] ? null : this.attributes[kk]
      }
      setAttribute(kk, Rk) {
        this.attributes[kk] = Rk
      }
      setAttributeNS(kk, Rk, jk) {
        this.setAttribute(Rk, jk)
      }
      removeAttribute(kk) {
        delete this.attributes[kk]
      }
      appendChild(kk) {
        return AQ(this, kk)
      }
      insertBefore(kk, Rk) {
        return CQ(this, kk, Rk)
      }
      removeChild(kk) {
        return EQ(this, kk)
      }
      attachShadow(kk) {
        const Rk = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Rk, Rk
      }
      dispatchEvent(kk) {
        return !0
      }
      toString() {
        let kk = "";
        for (const Rk in this.attributes) kk += `${Rk}="${this.attributes[Rk]}" `;
        return `${this.tagName} ${kk}`
      }
    }
    class QQ extends YQ {
      constructor() {
        super(...arguments), Tr(this, "currentTime"), Tr(this, "volume"), Tr(this, "paused"), Tr(this, "muted"), Tr(this, "playbackRate"), Tr(this, "loop")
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
    class wQ extends YQ {
      constructor() {
        super(...arguments), Tr(this, "tagName", "DIALOG"), Tr(this, "nodeName", "DIALOG")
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
    class TQ extends RQ {
      constructor(kk) {
        super(), Tr(this, "nodeType", 3), Tr(this, "nodeName", "#text"), Tr(this, "RRNodeType", hY.Text), Tr(this, "data"), this.data = kk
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
    class cQ extends RQ {
      constructor(kk) {
        super(), Tr(this, "nodeType", 8), Tr(this, "nodeName", "#comment"), Tr(this, "RRNodeType", hY.Comment), Tr(this, "data"), this.data = kk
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
    class yQ extends RQ {
      constructor(kk) {
        super(), Tr(this, "nodeName", "#cdata-section"), Tr(this, "nodeType", 4), Tr(this, "RRNodeType", hY.CDATA), Tr(this, "data"), this.data = kk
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
    class UQ {
      constructor(kk, Rk) {
        var jk = this;
        if (Tr(this, "onChange"), Tr(this, "classes", []), Tr(this, "add", (function() {
            for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
            for (const Yk of Rk) {
              const kk = String(Yk);
              jk.classes.indexOf(kk) >= 0 || jk.classes.push(kk)
            }
            jk.onChange && jk.onChange(jk.classes.join(" "))
          })), Tr(this, "remove", (function() {
            for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
            jk.classes = jk.classes.filter((kk => -1 === Rk.indexOf(kk))), jk.onChange && jk.onChange(jk.classes.join(" "))
          })), kk) {
          const Rk = kk.trim().split(/\s+/);
          this.classes.push(...Rk)
        }
        this.onChange = Rk
      }
    }

    function AQ(kk, Rk) {
      return Rk.parentNode && Rk.parentNode.removeChild(Rk), kk.lastChild ? (kk.lastChild.nextSibling = Rk, Rk.previousSibling = kk.lastChild) : (kk.firstChild = Rk, Rk.previousSibling = null), kk.lastChild = Rk, Rk.nextSibling = null, Rk.parentNode = kk, Rk.parentElement = kk, Rk.ownerDocument = kk.ownerDocument, Rk
    }

    function CQ(kk, Rk, jk) {
      if (!jk) return AQ(kk, Rk);
      if (jk.parentNode !== kk) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Rk === jk || (Rk.parentNode && Rk.parentNode.removeChild(Rk), Rk.previousSibling = jk.previousSibling, jk.previousSibling = Rk, Rk.nextSibling = jk, Rk.previousSibling ? Rk.previousSibling.nextSibling = Rk : kk.firstChild = Rk, Rk.parentElement = kk, Rk.parentNode = kk, Rk.ownerDocument = kk.ownerDocument), Rk
    }

    function EQ(kk, Rk) {
      if (Rk.parentNode !== kk) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Rk.previousSibling ? Rk.previousSibling.nextSibling = Rk.nextSibling : kk.firstChild = Rk.nextSibling, Rk.nextSibling ? Rk.nextSibling.previousSibling = Rk.previousSibling : kk.lastChild = Rk.previousSibling, Rk.previousSibling = null, Rk.nextSibling = null, Rk.parentElement = null, Rk.parentNode = null, Rk
    }
    var GQ = (kk => (kk[kk.PLACEHOLDER = 0] = "PLACEHOLDER", kk[kk.ELEMENT_NODE = 1] = "ELEMENT_NODE", kk[kk.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", kk[kk.TEXT_NODE = 3] = "TEXT_NODE", kk[kk.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", kk[kk.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", kk[kk.ENTITY_NODE = 6] = "ENTITY_NODE", kk[kk.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", kk[kk.COMMENT_NODE = 8] = "COMMENT_NODE", kk[kk.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", kk[kk.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", kk[kk.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", kk))(GQ || {});
    const LQ = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      DQ = {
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
    let bQ = null;

    function BQ(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rk.mirror || Rk.ownerDocument.mirror;
      kk = function(kk, Rk, jk, rk) {
          var Yk;
          jk.afterAppend && !bQ && (bQ = new WeakSet, setTimeout((() => {
            bQ = null
          }), 0));
          if (!lQ(kk, Rk)) {
            const Qk = dQ(Rk, jk.mirror, rk);
            null == (Yk = kk.parentNode) || Yk.replaceChild(Qk, kk), kk = Qk
          }
          switch (Rk.RRNodeType) {
            case hY.Document:
              if (!SQ(kk, Rk, jk.mirror, rk)) {
                const Yk = rk.getMeta(Rk);
                Yk && (jk.mirror.removeNodeFromMap(kk), kk.close(), kk.open(), jk.mirror.add(kk, Yk), null == bQ || bQ.add(kk))
              }
              break;
            case hY.Element: {
              const Yk = kk,
                Qk = Rk;
              switch (Qk.tagName) {
                case "IFRAME": {
                  const Yk = kk.contentDocument;
                  if (!Yk) break;
                  BQ(Yk, Rk.contentDocument, jk, rk);
                  break
                }
              }
              Qk.shadowRoot && (Yk.shadowRoot || Yk.attachShadow({
                  mode: "open"
                }), IQ(Yk.shadowRoot, Qk.shadowRoot, jk, rk)),
                function(kk, Rk, jk) {
                  const rk = kk.attributes,
                    Yk = Rk.attributes;
                  for (const wk in Yk) {
                    const rk = Yk[wk],
                      Tk = jk.getMeta(Rk);
                    if ((null == Tk ? void 0 : Tk.isSVG) && LQ[wk]) kk.setAttributeNS(LQ[wk], wk, rk);
                    else if ("CANVAS" === Rk.tagName && "rr_dataURL" === wk) {
                      const Rk = document.createElement("img");
                      Rk.src = rk, Rk.onload = () => {
                        const jk = kk.getContext("2d");
                        jk && jk.drawImage(Rk, 0, 0, Rk.width, Rk.height)
                      }
                    } else {
                      if ("IFRAME" === Rk.tagName && "srcdoc" === wk) continue;
                      try {
                        kk.setAttribute(wk, rk)
                      } catch (Qk) {
                        console.warn(Qk)
                      }
                    }
                  }
                  for (const {
                      name: wk
                    }
                    of Array.from(rk)) wk in Yk || kk.removeAttribute(wk);
                  Rk.scrollLeft && (kk.scrollLeft = Rk.scrollLeft), Rk.scrollTop && (kk.scrollTop = Rk.scrollTop)
                }(Yk, Qk, rk);
              break
            }
          }
          return kk
        }(kk, Rk, jk, rk), IQ(kk, Rk, jk, rk),
        function(kk, Rk, jk) {
          var rk;
          switch (Rk.RRNodeType) {
            case hY.Document: {
              const kk = Rk.scrollData;
              kk && jk.applyScroll(kk, !0);
              break
            }
            case hY.Element: {
              const rk = kk,
                Qk = Rk;
              switch (Qk.scrollData && jk.applyScroll(Qk.scrollData, !0), Qk.inputData && jk.applyInput(Qk.inputData), Qk.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Rk = kk,
                    jk = Qk;
                  void 0 !== jk.paused && (jk.paused ? Rk.pause() : Rk.play()), void 0 !== jk.muted && (Rk.muted = jk.muted), void 0 !== jk.volume && (Rk.volume = jk.volume), void 0 !== jk.currentTime && (Rk.currentTime = jk.currentTime), void 0 !== jk.playbackRate && (Rk.playbackRate = jk.playbackRate), void 0 !== jk.loop && (Rk.loop = jk.loop);
                  break
                }
                case "CANVAS": {
                  const Yk = Rk;
                  if (null !== Yk.rr_dataURL) {
                    const kk = document.createElement("img");
                    kk.onload = () => {
                      const Rk = rk.getContext("2d");
                      Rk && Rk.drawImage(kk, 0, 0, kk.width, kk.height)
                    }, kk.src = Yk.rr_dataURL
                  }
                  Yk.canvasMutations.forEach((Rk => jk.applyCanvas(Rk.event, Rk.mutation, kk)));
                  break
                }
                case "STYLE": {
                  const kk = rk.sheet;
                  kk && Rk.rules.forEach((Rk => jk.applyStyleSheetMutation(Rk, kk)));
                  break
                }
                case "DIALOG": {
                  const kk = rk,
                    Rk = Qk,
                    jk = kk.open,
                    wk = kk.matches("dialog:modal"),
                    Tk = Rk.open,
                    ck = Rk.isModal,
                    yk = wk !== ck,
                    Uk = jk !== Tk;
                  if ((yk || jk && Uk) && kk.close(), Tk && (Uk || yk)) try {
                    ck ? kk.showModal() : kk.show()
                  } catch (Yk) {
                    console.warn(Yk)
                  }
                  break
                }
              }
              break
            }
            case hY.Text:
            case hY.Comment:
            case hY.CDATA:
              kk.textContent !== Rk.data && (kk.textContent = Rk.data)
          }(null == bQ ? void 0 : bQ.has(kk)) && (bQ.delete(kk), null == (rk = jk.afterAppend) || rk.call(jk, kk, jk.mirror.getId(kk)))
        }(kk, Rk, jk)
    }

    function IQ(kk, Rk, jk, rk) {
      const Yk = Array.from(kk.childNodes),
        Qk = Rk.childNodes;
      if (0 === Yk.length && 0 === Qk.length) return;
      let wk, Tk, ck = 0,
        yk = Yk.length - 1,
        Uk = 0,
        Ak = Qk.length - 1,
        Ck = Yk[ck],
        Ek = Yk[yk],
        Gk = Qk[Uk],
        Lk = Qk[Ak];
      for (; ck <= yk && Uk <= Ak;)
        if (void 0 === Ck) Ck = Yk[++ck];
        else if (void 0 === Ek) Ek = Yk[--yk];
      else if (SQ(Ck, Gk, jk.mirror, rk)) Ck = Yk[++ck], Gk = Qk[++Uk];
      else if (SQ(Ek, Lk, jk.mirror, rk)) Ek = Yk[--yk], Lk = Qk[--Ak];
      else if (SQ(Ck, Lk, jk.mirror, rk)) {
        try {
          kk.insertBefore(Ck, Ek.nextSibling)
        } catch (Bk) {
          console.warn(Bk)
        }
        Ck = Yk[++ck], Lk = Qk[--Ak]
      } else if (SQ(Ek, Gk, jk.mirror, rk)) {
        try {
          kk.insertBefore(Ek, Ck)
        } catch (Bk) {
          console.warn(Bk)
        }
        Ek = Yk[--yk], Gk = Qk[++Uk]
      } else {
        if (!wk) {
          wk = {};
          for (let kk = ck; kk <= yk; kk++) {
            const Rk = Yk[kk];
            Rk && jk.mirror.hasNode(Rk) && (wk[jk.mirror.getId(Rk)] = kk)
          }
        }
        Tk = wk[rk.getId(Gk)];
        const Rk = Yk[Tk];
        if (void 0 !== Tk && Rk && SQ(Rk, Gk, jk.mirror, rk)) {
          try {
            kk.insertBefore(Rk, Ck)
          } catch (Bk) {
            console.warn(Bk)
          }
          Yk[Tk] = void 0
        } else {
          const Rk = dQ(Gk, jk.mirror, rk);
          "#document" === kk.nodeName && Ck && (Rk.nodeType === Rk.DOCUMENT_TYPE_NODE && Ck.nodeType === Ck.DOCUMENT_TYPE_NODE || Rk.nodeType === Rk.ELEMENT_NODE && Ck.nodeType === Ck.ELEMENT_NODE) && (kk.removeChild(Ck), jk.mirror.removeNodeFromMap(Ck), Ck = Yk[++ck]);
          try {
            kk.insertBefore(Rk, Ck || null)
          } catch (Bk) {
            console.warn(Bk)
          }
        }
        Gk = Qk[++Uk]
      }
      if (ck > yk) {
        const Rk = Qk[Ak + 1];
        let Yk = null;
        for (Rk && (Yk = jk.mirror.JN(rk.getId(Rk))); Uk <= Ak; ++Uk) {
          const Rk = dQ(Qk[Uk], jk.mirror, rk);
          try {
            kk.insertBefore(Rk, Yk)
          } catch (Bk) {
            console.warn(Bk)
          }
        }
      } else if (Uk > Ak)
        for (; ck <= yk; ck++) {
          const Rk = Yk[ck];
          if (Rk && Rk.parentNode === kk) try {
            kk.removeChild(Rk), jk.mirror.removeNodeFromMap(Rk)
          } catch (Bk) {
            console.warn(Bk)
          }
        }
      let Dk = kk.firstChild,
        bk = Rk.firstChild;
      for (; null !== Dk && null !== bk;) BQ(Dk, bk, jk, rk), Dk = Dk.nextSibling, bk = bk.nextSibling
    }

    function dQ(kk, Rk, jk) {
      const rk = jk.getId(kk),
        Yk = jk.getMeta(kk);
      let Qk = null;
      if (rk > -1 && (Qk = Rk.JN(rk)), null !== Qk && lQ(Qk, kk)) return Qk;
      switch (kk.RRNodeType) {
        case hY.Document:
          Qk = new Document;
          break;
        case hY.DocumentType:
          Qk = document.implementation.createDocumentType(kk.name, kk.publicId, kk.systemId);
          break;
        case hY.Element: {
          let Rk = kk.tagName.toLowerCase();
          Rk = DQ[Rk] || Rk, Qk = Yk && "isSVG" in Yk && (null == Yk ? void 0 : Yk.isSVG) ? document.createElementNS(LQ.svg, Rk) : document.createElement(kk.tagName);
          break
        }
        case hY.Text:
          Qk = document.createTextNode(kk.data);
          break;
        case hY.Comment:
          Qk = document.createComment(kk.data);
          break;
        case hY.CDATA:
          Qk = document.createCDATASection(kk.data)
      }
      Yk && Rk.add(Qk, {
        ...Yk
      });
      try {
        null == bQ || bQ.add(Qk)
      } catch (wk) {}
      return Qk
    }

    function lQ(kk, Rk) {
      return kk.nodeType === Rk.nodeType && (kk.nodeType !== kk.ELEMENT_NODE || kk.tagName.toUpperCase() === Rk.tagName)
    }

    function SQ(kk, Rk, jk, rk) {
      const Yk = jk.getId(kk),
        Qk = rk.getId(Rk);
      return -1 !== Yk && Yk === Qk && lQ(kk, Rk)
    }
    class qQ extends jQ {
      constructor(kk) {
        super(), Tr(this, "UNSERIALIZED_STARTING_ID", -2), Tr(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Tr(this, "mirror", new JQ), Tr(this, "scrollData", null), kk && (this.mirror = kk)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(kk, Rk, jk) {
        return new qQ
      }
      createDocumentType(kk, Rk, jk) {
        const rk = new nQ(kk, Rk, jk);
        return rk.ownerDocument = this, rk
      }
      createElement(kk) {
        const Rk = kk.toUpperCase();
        let jk;
        switch (Rk) {
          case "AUDIO":
          case "VIDEO":
            jk = new aQ(Rk);
            break;
          case "IFRAME":
            jk = new HQ(Rk, this.mirror);
            break;
          case "CANVAS":
            jk = new zQ(Rk);
            break;
          case "STYLE":
            jk = new FQ(Rk);
            break;
          case "DIALOG":
            jk = new pQ(Rk);
            break;
          default:
            jk = new KQ(Rk)
        }
        return jk.ownerDocument = this, jk
      }
      createComment(kk) {
        const Rk = new oQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      createCDATASection(kk) {
        const Rk = new tQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      createTextNode(kk) {
        const Rk = new ZQ(kk);
        return Rk.ownerDocument = this, Rk
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const nQ = rQ;
    class KQ extends YQ {
      constructor() {
        super(...arguments), Tr(this, "inputData", null), Tr(this, "scrollData", null)
      }
    }
    class aQ extends QQ {}
    class pQ extends wQ {}
    class zQ extends KQ {
      constructor() {
        super(...arguments), Tr(this, "rr_dataURL", null), Tr(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class FQ extends KQ {
      constructor() {
        super(...arguments), Tr(this, "rules", [])
      }
    }
    class HQ extends KQ {
      constructor(kk, Rk) {
        super(kk), Tr(this, "contentDocument", new qQ), this.contentDocument.mirror = Rk
      }
    }
    const ZQ = TQ,
      oQ = cQ,
      tQ = yQ;

    function XQ(kk, Rk, jk, rk) {
      let Yk;
      switch (kk.nodeType) {
        case GQ.DOCUMENT_NODE:
          rk && "IFRAME" === rk.nodeName ? Yk = rk.contentDocument : (Yk = Rk, Yk.compatMode = kk.compatMode);
          break;
        case GQ.DOCUMENT_TYPE_NODE: {
          const jk = kk;
          Yk = Rk.createDocumentType(jk.name, jk.publicId, jk.systemId);
          break
        }
        case GQ.ELEMENT_NODE: {
          const jk = kk,
            rk = (Qk = jk) instanceof HTMLFormElement ? "FORM" : Qk.tagName.toUpperCase();
          Yk = Rk.createElement(rk);
          const wk = Yk;
          for (const {
              name: kk,
              value: Rk
            }
            of Array.from(jk.attributes)) wk.attributes[kk] = Rk;
          jk.scrollLeft && (wk.scrollLeft = jk.scrollLeft), jk.scrollTop && (wk.scrollTop = jk.scrollTop);
          break
        }
        case GQ.TEXT_NODE:
          Yk = Rk.createTextNode(kk.textContent || "");
          break;
        case GQ.CDATA_SECTION_NODE:
          Yk = Rk.createCDATASection(kk.data);
          break;
        case GQ.COMMENT_NODE:
          Yk = Rk.createComment(kk.textContent || "");
          break;
        case GQ.DOCUMENT_FRAGMENT_NODE:
          Yk = rk.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Qk;
      let wk = jk.getMeta(kk);
      return Rk instanceof qQ && (wk || (wk = NQ(Yk, Rk.unserializedId), jk.add(kk, wk)), Rk.mirror.add(Yk, {
        ...wk
      })), Yk
    }

    function xQ(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ur,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new qQ;
      return function kk(rk, Yk) {
        const Qk = XQ(rk, jk, Rk, Yk);
        if (null !== Qk)
          if ("IFRAME" !== (null == Yk ? void 0 : Yk.nodeName) && rk.nodeType !== GQ.DOCUMENT_FRAGMENT_NODE && (null == Yk || Yk.appendChild(Qk), Qk.parentNode = Yk, Qk.parentElement = Yk), "IFRAME" === rk.nodeName) {
            const Rk = rk.contentDocument;
            Rk && kk(Rk, Qk)
          } else rk.nodeType !== GQ.DOCUMENT_NODE && rk.nodeType !== GQ.ELEMENT_NODE && rk.nodeType !== GQ.DOCUMENT_FRAGMENT_NODE || (rk.nodeType === GQ.ELEMENT_NODE && rk.shadowRoot && kk(rk.shadowRoot, Qk), rk.childNodes.forEach((Rk => kk(Rk, Qk))))
      }(kk, null), jk
    }
    class JQ {
      constructor() {
        Tr(this, "idNodeMap", new Map), Tr(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var Rk;
        if (!kk) return -1;
        return (null == (Rk = this.getMeta(kk)) ? void 0 : Rk.id) ?? -1
      }
      JN(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const Rk = this.getId(kk);
        this.idNodeMap.delete(Rk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, Rk) {
        const jk = Rk.id;
        this.idNodeMap.set(jk, kk), this.nodeMetaMap.set(kk, Rk)
      }
      replace(kk, Rk) {
        const jk = this.JN(kk);
        if (jk) {
          const kk = this.nodeMetaMap.get(jk);
          kk && this.nodeMetaMap.set(Rk, kk)
        }
        this.idNodeMap.set(kk, Rk)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function NQ(kk, Rk) {
      switch (kk.RRNodeType) {
        case hY.Document:
          return {
            id: Rk, type: kk.RRNodeType, childNodes: []
          };
        case hY.DocumentType: {
          const jk = kk;
          return {
            id: Rk,
            type: kk.RRNodeType,
            name: jk.name,
            publicId: jk.publicId,
            systemId: jk.systemId
          }
        }
        case hY.Element:
          return {
            id: Rk, type: kk.RRNodeType, tagName: kk.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case hY.Text:
        case hY.Comment:
          return {
            id: Rk, type: kk.RRNodeType, textContent: kk.textContent || ""
          };
        case hY.CDATA:
          return {
            id: Rk, type: kk.RRNodeType, textContent: ""
          }
      }
    }
    const vQ = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      fQ = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      iQ = {},
      VQ = {};

    function sQ(kk) {
      if (iQ[kk]) return iQ[kk];
      const Rk = globalThis[kk],
        jk = Rk.prototype,
        rk = kk in vQ ? vQ[kk] : void 0,
        Yk = Boolean(rk && rk.every((kk => {
          var Rk, rk;
          return Boolean(null == (rk = null == (Rk = Object.getOwnPropertyDescriptor(jk, kk)) ? void 0 : Rk.get) ? void 0 : rk.toString().includes("[native code]"))
        }))),
        Qk = kk in fQ ? fQ[kk] : void 0,
        wk = Boolean(Qk && Qk.every((kk => {
          var Rk;
          return "function" === typeof jk[kk] && (null == (Rk = jk[kk]) ? void 0 : Rk.toString().includes("[native code]"))
        })));
      if (Yk && wk && !globalThis.Zone) return iQ[kk] = Rk.prototype, Rk.prototype;
      try {
        const rk = document.createElement("iframe");
        rk.style.display = "none", document.body.appendChild(rk);
        const Yk = rk.contentWindow;
        if (!Yk) return Rk.prototype;
        const Qk = Yk[kk].prototype;
        if (!Qk) return rk.remove(), jk;
        const wk = navigator.userAgent;
        return wk.includes("Safari") && !wk.includes("Chrome") ? (rk.classList.add("rr-block"), rk.setAttribute("__rrwebUntaintedMutationObserver", ""), VQ[kk] = () => rk.remove()) : rk.remove(), iQ[kk] = Qk
      } catch {
        return jk
      }
    }
    const uQ = {};

    function PQ(kk, Rk, jk) {
      var rk, Yk;
      const Qk = null == (rk = uQ[kk]) ? void 0 : rk[jk];
      if (Qk) return Qk.call(Rk);
      const wk = sQ(kk),
        Tk = null == (Yk = Object.getOwnPropertyDescriptor(wk, jk)) ? void 0 : Yk.get;
      return Tk ? ((uQ[kk] || (uQ[kk] = {}))[jk] = Tk, Tk.call(Rk)) : Rk[jk]
    }
    const mQ = {};

    function hQ(kk, Rk, jk) {
      const rk = `${kk}.${String(jk)}`;
      if (mQ[rk]) return mQ[rk].bind(Rk);
      const Yk = sQ(kk)[jk];
      return "function" !== typeof Yk ? Rk[jk] : (mQ[rk] = Yk, Yk.bind(Rk))
    }

    function gQ() {
      return [sQ("MutationObserver").constructor, VQ.MutationObserver ?? (() => {})]
    }
    let eQ = Date.now;

    function WQ(kk, Rk, jk) {
      try {
        if (!(Rk in kk)) return () => {};
        const rk = kk[Rk],
          Yk = jk(rk);
        return "function" === typeof Yk && (Yk.prototype = Yk.prototype || {}, Object.defineProperties(Yk, {
          __rrweb_original__: {
            enumerable: !1,
            value: rk
          }
        })), kk[Rk] = Yk, () => {
          kk[Rk] = rk
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (eQ = () => (new Date).getTime());
    const OQ = {
      ownerDocument: function(kk) {
        return PQ("Node", kk, "ownerDocument")
      },
      childNodes: function(kk) {
        return PQ("Node", kk, "childNodes")
      },
      parentNode: function(kk) {
        return PQ("Node", kk, "parentNode")
      },
      parentElement: function(kk) {
        return PQ("Node", kk, "parentElement")
      },
      textContent: function(kk) {
        return PQ("Node", kk, "textContent")
      },
      firstChild: function(kk) {
        return PQ("Node", kk, "firstChild")
      },
      lastChild: function(kk) {
        return PQ("Node", kk, "lastChild")
      },
      nextSibling: function(kk) {
        return PQ("Node", kk, "nextSibling")
      },
      previousSibling: function(kk) {
        return PQ("Node", kk, "previousSibling")
      },
      contains: function(kk, Rk) {
        return hQ("Node", kk, "contains")(Rk)
      },
      getRootNode: function(kk) {
        return hQ("Node", kk, "getRootNode")()
      },
      host: function(kk) {
        return kk && "host" in kk ? PQ("ShadowRoot", kk, "host") : null
      },
      styleSheets: function(kk) {
        return kk.styleSheets
      },
      shadowRoot: function(kk) {
        return kk && "shadowRoot" in kk ? PQ("Element", kk, "shadowRoot") : null
      },
      querySelector: function(kk, Rk) {
        return PQ("Element", kk, "querySelector")(Rk)
      },
      querySelectorAll: function(kk, Rk) {
        return PQ("Element", kk, "querySelectorAll")(Rk)
      },
      nowTimestamp: eQ,
      mutationObserverCtor: gQ,
      patch: WQ
    };

    function MQ(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const rk = {
        capture: !0,
        passive: !0
      };
      return jk.addEventListener(kk, Rk, rk), () => jk.removeEventListener(kk, Rk, rk)
    }
    const kw = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Rw = {
      map: {},
      getId: () => (console.error(kw), -1),
      JN: () => (console.error(kw), null),
      removeNodeFromMap() {
        console.error(kw)
      },
      has: () => (console.error(kw), !1),
      reset() {
        console.error(kw)
      }
    };

    function jw(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        rk = null,
        Yk = 0;
      return function() {
        for (var Qk = arguments.length, wk = new Array(Qk), Tk = 0; Tk < Qk; Tk++) wk[Tk] = arguments[Tk];
        const ck = Date.now();
        Yk || !1 !== jk.leading || (Yk = ck);
        const yk = Rk - (ck - Yk),
          Uk = this;
        yk <= 0 || yk > Rk ? (rk && (clearTimeout(rk), rk = null), Yk = ck, kk.apply(Uk, wk)) : rk || !1 === jk.trailing || (rk = setTimeout((() => {
          Yk = !1 === jk.leading ? 0 : Date.now(), rk = null, kk.apply(Uk, wk)
        }), yk))
      }
    }

    function rw(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Qk = Yk.Object.getOwnPropertyDescriptor(kk, Rk);
      return Yk.Object.defineProperty(kk, Rk, rk ? jk : {
        set(kk) {
          setTimeout((() => {
            jk.set.call(this, kk)
          }), 0), Qk && Qk.set && Qk.set.call(this, kk)
        }
      }), () => rw(kk, Rk, Qk || {}, !0)
    }

    function Yw(kk) {
      var Rk, jk, rk, Yk;
      const Qk = kk.document;
      return {
        left: Qk.scrollingElement ? Qk.scrollingElement.scrollLeft : void 0 !== kk.pageXOffset ? kk.pageXOffset : Qk.documentElement.scrollLeft || (null == Qk ? void 0 : Qk.body) && (null == (Rk = OQ.parentElement(Qk.body)) ? void 0 : Rk.scrollLeft) || (null == (jk = null == Qk ? void 0 : Qk.body) ? void 0 : jk.scrollLeft) || 0,
        top: Qk.scrollingElement ? Qk.scrollingElement.scrollTop : void 0 !== kk.pageYOffset ? kk.pageYOffset : (null == Qk ? void 0 : Qk.documentElement.scrollTop) || (null == Qk ? void 0 : Qk.body) && (null == (rk = OQ.parentElement(Qk.body)) ? void 0 : rk.scrollTop) || (null == (Yk = null == Qk ? void 0 : Qk.body) ? void 0 : Yk.scrollTop) || 0
      }
    }

    function Qw() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function ww() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Tw(kk) {
      if (!kk) return null;
      return kk.nodeType === kk.ELEMENT_NODE ? kk : OQ.parentElement(kk)
    }

    function yw(kk, Rk, jk, rk) {
      if (!kk) return !1;
      const Yk = Tw(kk);
      if (!Yk) return !1;
      try {
        if ("string" === typeof Rk) {
          if (Yk.classList.contains(Rk)) return !0;
          if (rk && null !== Yk.closest("." + Rk)) return !0
        } else if (YR(Yk, Rk, rk)) return !0
      } catch (Qk) {}
      if (jk) {
        if (Yk.matches(jk)) return !0;
        if (rk && null !== Yk.closest(jk)) return !0
      }
      return !1
    }

    function Uw(kk, Rk) {
      return -1 !== Rk.getId(kk)
    }

    function Aw(kk, Rk, jk) {
      return !("TITLE" !== kk.tagName || !jk.headTitleMutations) || -2 === Rk.getId(kk)
    }

    function Cw(kk, Rk) {
      if (lk(kk)) return !1;
      const jk = Rk.getId(kk);
      if (!Rk.has(jk)) return !0;
      const rk = OQ.parentNode(kk);
      return (!rk || rk.nodeType !== kk.DOCUMENT_NODE) && (!rk || Cw(rk, Rk))
    }

    function Ew(kk) {
      return Boolean(kk.changedTouches)
    }

    function Gw() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in kk && !kk.NodeList.prototype.forEach && (kk.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in kk && !kk.DOMTokenList.prototype.forEach && (kk.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Lw(kk) {
      const Rk = {},
        jk = (kk, jk) => {
          const rk = {
            value: kk,
            parent: jk,
            children: []
          };
          return Rk[kk.node.id] = rk, rk
        },
        rk = [];
      for (const Yk of kk) {
        const {
          nextId: kk,
          parentId: Qk
        } = Yk;
        if (kk && kk in Rk) {
          const Qk = Rk[kk];
          if (Qk.parent) {
            const kk = Qk.parent.children.indexOf(Qk);
            Qk.parent.children.splice(kk, 0, jk(Yk, Qk.parent))
          } else {
            const kk = rk.indexOf(Qk);
            rk.splice(kk, 0, jk(Yk, null))
          }
        } else if (Qk in Rk) {
          const kk = Rk[Qk];
          kk.children.push(jk(Yk, kk))
        } else rk.push(jk(Yk, null))
      }
      return rk
    }

    function Dw(kk, Rk) {
      Rk(kk.value);
      for (let jk = kk.children.length - 1; jk >= 0; jk--) Dw(kk.children[jk], Rk)
    }

    function bw(kk, Rk) {
      return Boolean("IFRAME" === kk.nodeName && Rk.getMeta(kk))
    }

    function Bw(kk, Rk) {
      return Boolean("LINK" === kk.nodeName && kk.nodeType === kk.ELEMENT_NODE && kk.getAttribute && "stylesheet" === kk.getAttribute("rel") && Rk.getMeta(kk))
    }

    function Iw(kk, Rk) {
      var jk, rk;
      const Yk = null == (rk = null == (jk = kk.ownerDocument) ? void 0 : jk.defaultView) ? void 0 : rk.frameElement;
      if (!Yk || Yk === Rk) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Qk = Yk.getBoundingClientRect(),
        wk = Iw(Yk, Rk),
        Tk = Qk.height / Yk.clientHeight;
      return {
        x: Qk.x * wk.relativeScale + wk.x,
        y: Qk.y * wk.relativeScale + wk.y,
        relativeScale: Tk,
        absoluteScale: wk.absoluteScale * Tk
      }
    }

    function dw(kk) {
      return !!kk && (kk instanceof RQ && "shadowRoot" in kk ? Boolean(kk.shadowRoot) : Boolean(OQ.shadowRoot(kk)))
    }

    function lw(kk, Rk) {
      const jk = null == kk ? void 0 : kk[Rk[0]];
      return jk ? 1 === Rk.length ? jk : lw(jk.cssRules, Rk.slice(1)) : null
    }

    function Sw(kk) {
      const Rk = [...kk],
        jk = Rk.pop();
      return {
        positions: Rk,
        index: jk
      }
    }

    function qw(kk) {
      const Rk = new Set,
        jk = [];
      for (let rk = kk.length; rk--;) {
        const Yk = kk[rk];
        Rk.has(Yk.id) || (jk.push(Yk), Rk.add(Yk.id))
      }
      return jk
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Rw = new Proxy(Rw, {
      get: (kk, Rk, jk) => ("map" === Rk && console.error(kw), Reflect.get(kk, Rk, jk))
    }));
    class nw {
      constructor() {
        Qk(this, "id", 1), Qk(this, "styleIDMap", new WeakMap), Qk(this, "idStyleMap", new Map)
      }
      getId(kk) {
        return this.styleIDMap.get(kk) ?? -1
      }
      has(kk) {
        return this.styleIDMap.has(kk)
      }
      add(kk, Rk) {
        if (this.has(kk)) return this.getId(kk);
        let jk;
        return jk = void 0 === Rk ? this.id++ : Rk, this.styleIDMap.set(kk, jk), this.idStyleMap.set(jk, kk), jk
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

    function Kw(kk) {
      var Rk;
      let jk = null;
      return "getRootNode" in kk && (null == (Rk = OQ.getRootNode(kk)) ? void 0 : Rk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && OQ.host(OQ.getRootNode(kk)) && (jk = OQ.host(OQ.getRootNode(kk))), jk
    }

    function aw(kk) {
      let Rk, jk = kk;
      for (; Rk = Kw(jk);) jk = Rk;
      return jk
    }

    function pw(kk) {
      const Rk = OQ.ownerDocument(kk);
      if (!Rk) return !1;
      const jk = aw(kk);
      return OQ.contains(Rk, jk)
    }

    function zw(kk) {
      const Rk = OQ.ownerDocument(kk);
      return !!Rk && (OQ.contains(Rk, kk) || pw(kk))
    }
    Symbol.toStringTag;
    var Fw = (kk => (kk[kk.DomContentLoaded = 0] = "DomContentLoaded", kk[kk.Load = 1] = "Load", kk[kk.FullSnapshot = 2] = "FullSnapshot", kk[kk.IncrementalSnapshot = 3] = "IncrementalSnapshot", kk[kk.Meta = 4] = "Meta", kk[kk.Custom = 5] = "Custom", kk[kk.Plugin = 6] = "Plugin", kk[kk.Asset = 7] = "Asset", kk))(Fw || {}),
      Hw = (kk => (kk[kk.Mutation = 0] = "Mutation", kk[kk.MouseMove = 1] = "MouseMove", kk[kk.MouseInteraction = 2] = "MouseInteraction", kk[kk.Scroll = 3] = "Scroll", kk[kk.ViewportResize = 4] = "ViewportResize", kk[kk.Input = 5] = "Input", kk[kk.TouchMove = 6] = "TouchMove", kk[kk.MediaInteraction = 7] = "MediaInteraction", kk[kk.StyleSheetRule = 8] = "StyleSheetRule", kk[kk.CanvasMutation = 9] = "CanvasMutation", kk[kk.Font = 10] = "Font", kk[kk.Log = 11] = "Log", kk[kk.Drag = 12] = "Drag", kk[kk.StyleDeclaration = 13] = "StyleDeclaration", kk[kk.Selection = 14] = "Selection", kk[kk.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", kk[kk.CustomElement = 16] = "CustomElement", kk))(Hw || {}),
      Zw = (kk => (kk[kk.MouseUp = 0] = "MouseUp", kk[kk.MouseDown = 1] = "MouseDown", kk[kk.Click = 2] = "Click", kk[kk.ContextMenu = 3] = "ContextMenu", kk[kk.DblClick = 4] = "DblClick", kk[kk.Focus = 5] = "Focus", kk[kk.Blur = 6] = "Blur", kk[kk.TouchStart = 7] = "TouchStart", kk[kk.TouchMove_Departed = 8] = "TouchMove_Departed", kk[kk.TouchEnd = 9] = "TouchEnd", kk[kk.TouchCancel = 10] = "TouchCancel", kk))(Zw || {}),
      ow = (kk => (kk[kk.Mouse = 0] = "Mouse", kk[kk.Pen = 1] = "Pen", kk[kk.Touch = 2] = "Touch", kk))(ow || {}),
      tw = (kk => (kk[kk["2D"] = 0] = "2D", kk[kk.WebGL = 1] = "WebGL", kk[kk.WebGL2 = 2] = "WebGL2", kk))(tw || {}),
      Xw = (kk => (kk[kk.Play = 0] = "Play", kk[kk.Pause = 1] = "Pause", kk[kk.Seeked = 2] = "Seeked", kk[kk.VolumeChange = 3] = "VolumeChange", kk[kk.RateChange = 4] = "RateChange", kk))(Xw || {}),
      xw = (kk => (kk.Start = "start", kk.Pause = "pause", kk.Resume = "resume", kk.Resize = "resize", kk.Finish = "finish", kk.FullsnapshotRebuilded = "fullsnapshot-rebuilded", kk.LoadStylesheetStart = "load-stylesheet-start", kk.LoadStylesheetEnd = "load-stylesheet-end", kk.SkipStart = "skip-start", kk.SkipEnd = "skip-end", kk.MouseInteraction = "mouse-interaction", kk.EventCast = "event-cast", kk.CustomEvent = "custom-event", kk.Flush = "flush", kk.StateChange = "state-change", kk.PlayBack = "play-back", kk.Destroy = "destroy", kk))(xw || {}),
      Jw = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(Jw || {});
    const Nw = (kk, Rk) => `${kk}@${Rk}`;
    class vw {
      constructor() {
        Qk(this, "frozen", !1), Qk(this, "locked", !1), Qk(this, "texts", []), Qk(this, "attributes", []), Qk(this, "attributeMap", new WeakMap), Qk(this, "removes", []), Qk(this, "mapRemoves", []), Qk(this, "movedMap", {}), Qk(this, "addedSet", new Set), Qk(this, "movedSet", new Set), Qk(this, "droppedSet", new Set), Qk(this, "removesSubTreeCache", new Set), Qk(this, "mutationCb"), Qk(this, "blockClass"), Qk(this, "blockSelector"), Qk(this, "maskTextClass"), Qk(this, "maskTextSelector"), Qk(this, "inlineStylesheet"), Qk(this, "maskInputOptions"), Qk(this, "maskTextFn"), Qk(this, "maskInputFn"), Qk(this, "keepIframeSrcFn"), Qk(this, "recordCanvas"), Qk(this, "inlineImages"), Qk(this, "slimDOMOptions"), Qk(this, "dataURLOptions"), Qk(this, "doc"), Qk(this, "mirror"), Qk(this, "iframeManager"), Qk(this, "stylesheetManager"), Qk(this, "shadowDomManager"), Qk(this, "canvasManager"), Qk(this, "processedNodeManager"), Qk(this, "unattachedDoc"), Qk(this, "processMutations", (kk => {
          kk.forEach(this.processMutation), this.emit()
        })), Qk(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const kk = [],
            Rk = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Ak of this.movedSet) {
            const kk = OQ.parentNode(Ak);
            this.removesSubTreeCache.has(kk) && !this.movedSet.has(kk) || this.addedSet.add(Ak)
          }
          let jk = null,
            rk = null,
            Yk = -1,
            Qk = null,
            wk = !1;
          const Tk = new Set,
            ck = this.addedSet.values();
          let yk = ck.next();
          for (; this.addedSet.size;) {
            if (null !== jk && this.addedSet.has(OQ.previousSibling(jk))) Qk = jk, jk = OQ.previousSibling(jk);
            else {
              for (this.addedSet.has(yk.value) || (yk = ck.next()), jk = yk.value; rk = OQ.parentNode(jk), this.addedSet.has(rk);) jk = rk;
              if (Tk.has(rk)) rk = null;
              else if (rk) {
                if (zw(rk) ? (wk = iw(this.droppedSet, rk) || this.removesSubTreeCache.has(rk), wk && iw(this.movedSet, jk) && (wk = !1)) : wk = !0, this.addedSet.has(OQ.lastChild(rk))) jk = OQ.lastChild(rk), Qk = null;
                else
                  for (; Qk = OQ.nextSibling(jk), this.addedSet.has(Qk);) jk = Qk;
                if (Yk = lk(rk) ? this.mirror.getId(Kw(jk)) : this.mirror.getId(rk), -1 === Yk && rk.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const kk = OQ.host(rk);
                  Yk = this.mirror.getId(kk)
                }
              }
            }
            if (this.addedSet.delete(jk), !rk || -1 === Yk) {
              Tk.add(jk);
              continue
            }
            if (wk) {
              this.droppedSet.add(jk);
              continue
            }
            let Uk = !1;
            if (jk.nodeType === Node.TEXT_NODE) {
              const kk = rk.tagName;
              if ("TEXTAREA" === kk) continue;
              "STYLE" === kk && Rk.has(Yk) && (Uk = !0)
            }
            let Ak = Qk ? this.mirror.getId(Qk) : null;
            for (; - 2 === Ak;) Qk = Qk && OQ.nextSibling(Qk), Ak = Qk && this.mirror.getId(Qk);
            if (-1 === Ak) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Qk), jk = null;
              continue
            }
            const Ck = yR(jk, {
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
                bw(kk, this.mirror) && this.iframeManager.addIframe(kk), Bw(kk, this.mirror) && this.stylesheetManager.trackLinkElement(kk), dw(jk) && this.shadowDomManager.addShadowRoot(OQ.shadowRoot(jk), this.doc)
              },
              onIframeLoad: (kk, Rk) => {
                this.iframeManager.attachIframe(kk, Rk), this.shadowDomManager.observeAttachShadow(kk)
              },
              onStylesheetLoad: (kk, Rk) => {
                this.stylesheetManager.attachLinkElement(kk, Rk)
              },
              cssCaptured: Uk
            });
            Ck && (kk.push({
              parentId: Yk,
              nextId: Ak,
              node: Ck
            }), Rk.add(Ck.id))
          }
          const Uk = {
            texts: this.texts.map((kk => {
              const Rk = kk.node,
                jk = OQ.parentNode(Rk);
              return jk && "TEXTAREA" === jk.tagName && this.genTextAreaValueMutation(jk), {
                id: this.mirror.getId(Rk),
                value: kk.value
              }
            })).filter((kk => !Rk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
            attributes: this.attributes.map((kk => {
              const {
                attributes: Rk
              } = kk;
              if ("string" === typeof Rk.style) {
                const jk = JSON.stringify(kk.styleDiff),
                  rk = JSON.stringify(kk._unchangedStyles);
                jk.length < Rk.style.length && (jk + rk).split("var(").length === Rk.style.split("var(").length && (Rk.style = kk.styleDiff)
              }
              return {
                id: this.mirror.getId(kk.node),
                attributes: Rk
              }
            })).filter((kk => !Rk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
            removes: this.removes,
            adds: kk
          };
          (Uk.texts.length || Uk.attributes.length || Uk.removes.length || Uk.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Uk))
        })), Qk(this, "genTextAreaValueMutation", (kk => {
          let Rk = this.attributeMap.get(kk);
          Rk || (Rk = {
            node: kk,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Rk), this.attributeMap.set(kk, Rk));
          const jk = Array.from(OQ.childNodes(kk), (kk => OQ.textContent(kk) || "")).join("");
          Rk.attributes.value = pk({
            element: kk,
            maskInputOptions: this.maskInputOptions,
            tagName: kk.tagName,
            type: Hk(kk),
            value: jk,
            maskInputFn: this.maskInputFn
          })
        })), Qk(this, "processMutation", (kk => {
          if (!Aw(kk.target, this.mirror, this.slimDOMOptions)) switch (kk.type) {
            case "characterData": {
              const Rk = OQ.textContent(kk.target);
              yw(kk.target, this.blockClass, this.blockSelector, !1) || Rk === kk.oldValue || this.texts.push({
                value: QR(kk.target, this.maskTextClass, this.maskTextSelector, !0) && Rk ? this.maskTextFn ? this.maskTextFn(Rk, Tw(kk.target)) : Rk.replace(/[\S]/g, "*") : Rk,
                node: kk.target
              });
              break
            }
            case "attributes": {
              const jk = kk.target,
                rk = zk(jk.tagName);
              let Yk = kk.attributeName,
                Qk = kk.target.getAttribute(Yk);
              if ("value" === Yk) {
                const kk = Hk(jk);
                Qk = pk({
                  element: jk,
                  maskInputOptions: this.maskInputOptions,
                  tagName: jk.tagName,
                  type: kk,
                  value: Qk,
                  maskInputFn: this.maskInputFn
                })
              }
              if (yw(kk.target, this.blockClass, this.blockSelector, !1) || Qk === kk.oldValue) return;
              let wk = this.attributeMap.get(kk.target);
              if ("iframe" === rk && "src" === Yk && !this.keepIframeSrcFn(Qk)) {
                if (jk.contentDocument) return;
                Yk = "rr_src"
              }
              if (wk || (wk = {
                  node: kk.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(wk), this.attributeMap.set(kk.target, wk)), "type" === Yk && "input" === rk && "password" === (kk.oldValue || "").toLowerCase() && jk.setAttribute("data-rr-is-password", "true"), !rR(rk, Yk))
                if (wk.attributes[Yk] = jR(this.doc, rk, zk(Yk), Qk), "style" === Yk) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Rk) {
                    this.unattachedDoc = this.doc
                  }
                  const rk = this.unattachedDoc.createElement("span");
                  kk.oldValue && rk.setAttribute("style", kk.oldValue);
                  for (const kk of Array.from(jk.style)) {
                    const Rk = jk.style.getPropertyValue(kk),
                      Yk = jk.style.getPropertyPriority(kk);
                    Rk !== rk.style.getPropertyValue(kk) || Yk !== rk.style.getPropertyPriority(kk) ? wk.styleDiff[kk] = "" === Yk ? Rk : [Rk, Yk] : wk._unchangedStyles[kk] = [Rk, Yk]
                  }
                  for (const kk of Array.from(rk.style)) "" === jk.style.getPropertyValue(kk) && (wk.styleDiff[kk] = !1)
                } else "open" === Yk && "DIALOG" === jk.tagName && (jk.matches("dialog:modal") ? wk.attributes.rr_open_mode = "modal" : wk.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (yw(kk.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === kk.target.tagName) return void this.genTextAreaValueMutation(kk.target);
              kk.addedNodes.forEach((Rk => this.genAdds(Rk, kk.target))), kk.removedNodes.forEach((Rk => {
                const jk = this.mirror.getId(Rk),
                  rk = lk(kk.target) ? this.mirror.getId(OQ.host(kk.target)) : this.mirror.getId(kk.target);
                yw(kk.target, this.blockClass, this.blockSelector, !1) || Aw(Rk, this.mirror, this.slimDOMOptions) || !Uw(Rk, this.mirror) || (this.addedSet.has(Rk) ? (fw(this.addedSet, Rk), this.droppedSet.add(Rk)) : this.addedSet.has(kk.target) && -1 === jk || Cw(kk.target, this.mirror) || (this.movedSet.has(Rk) && this.movedMap[Nw(jk, rk)] ? fw(this.movedSet, Rk) : (this.removes.push({
                  parentId: rk,
                  id: jk,
                  isShadow: !(!lk(kk.target) || !Sk(kk.target)) || void 0
                }), function(kk, Rk) {
                  const jk = [kk];
                  for (; jk.length;) {
                    const kk = jk.pop();
                    Rk.has(kk) || (Rk.add(kk), OQ.childNodes(kk).forEach((kk => jk.push(kk))))
                  }
                }(Rk, this.removesSubTreeCache))), this.mapRemoves.push(Rk))
              }))
          }
        })), Qk(this, "genAdds", ((kk, Rk) => {
          if (!this.processedNodeManager.inOtherBuffer(kk, this) && !this.addedSet.has(kk) && !this.movedSet.has(kk)) {
            if (this.mirror.hasNode(kk)) {
              if (Aw(kk, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(kk);
              let jk = null;
              Rk && this.mirror.hasNode(Rk) && (jk = this.mirror.getId(Rk)), jk && -1 !== jk && (this.movedMap[Nw(this.mirror.getId(kk), jk)] = !0)
            } else this.addedSet.add(kk), this.droppedSet.delete(kk);
            yw(kk, this.blockClass, this.blockSelector, !1) || (OQ.childNodes(kk).forEach((kk => this.genAdds(kk))), dw(kk) && OQ.childNodes(OQ.shadowRoot(kk)).forEach((Rk => {
              this.processedNodeManager.add(Rk, this), this.genAdds(Rk, kk)
            })))
          }
        }))
      }
      init(kk) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Rk => {
          this[Rk] = kk[Rk]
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

    function fw(kk, Rk) {
      kk.delete(Rk), OQ.childNodes(Rk).forEach((Rk => fw(kk, Rk)))
    }

    function iw(kk, Rk) {
      return 0 !== kk.size && Vw(kk, Rk)
    }

    function Vw(kk, Rk) {
      if (kk.has(Rk)) return !0;
      const jk = OQ.parentNode(Rk);
      return !!jk && Vw(kk, jk)
    }
    let sw;
    const uw = kk => {
        if (!sw) return kk;
        return function() {
          try {
            return kk(...arguments)
          } catch (Rk) {
            if (sw && !0 === sw(Rk)) return;
            throw Rk
          }
        }
      },
      Pw = [];

    function mw(kk) {
      try {
        if ("composedPath" in kk) {
          const Rk = kk.composedPath();
          if (Rk.length) return Rk[0]
        } else if ("path" in kk && kk.path.length) return kk.path[0]
      } catch {}
      return kk && kk.target
    }

    function hw(kk, Rk) {
      const jk = new vw;
      Pw.push(jk), jk.init(kk);
      const [rk, Yk] = gQ(), Qk = new rk(uw(jk.processMutations.bind(jk)));
      return Qk.observe(Rk, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Qk, Yk]
    }

    function gw(kk) {
      let {
        mouseInteractionCb: Rk,
        doc: jk,
        mirror: rk,
        blockClass: Yk,
        blockSelector: Qk,
        sampling: wk
      } = kk;
      if (!1 === wk.mouseInteraction) return () => {};
      const Tk = !0 === wk.mouseInteraction || void 0 === wk.mouseInteraction ? {} : wk.mouseInteraction,
        ck = [];
      let yk = null;
      return Object.keys(Zw).filter((kk => Number.isNaN(Number(kk)) && !kk.endsWith("_Departed") && !1 !== Tk[kk])).forEach((kk => {
        let wk = zk(kk);
        const Tk = (kk => jk => {
          const wk = mw(jk);
          if (yw(wk, Yk, Qk, !0)) return;
          let Tk = null,
            ck = kk;
          if ("pointerType" in jk) {
            switch (jk.pointerType) {
              case "mouse":
                Tk = ow.Mouse;
                break;
              case "touch":
                Tk = ow.Touch;
                break;
              case "pen":
                Tk = ow.Pen
            }
            Tk === ow.Touch ? Zw[kk] === Zw.MouseDown ? ck = "TouchStart" : Zw[kk] === Zw.MouseUp && (ck = "TouchEnd") : ow.Pen
          } else Ew(jk) && (Tk = ow.Touch);
          null !== Tk ? (yk = Tk, (ck.startsWith("Touch") && Tk === ow.Touch || ck.startsWith("Mouse") && Tk === ow.Mouse) && (Tk = null)) : Zw[kk] === Zw.Click && (Tk = yk, yk = null);
          const Uk = Ew(jk) ? jk.changedTouches[0] : jk;
          if (!Uk) return;
          const Ak = rk.getId(wk),
            {
              clientX: Ck,
              clientY: Ek
            } = Uk;
          uw(Rk)({
            type: Zw[ck],
            id: Ak,
            x: Ck,
            y: Ek,
            ...null !== Tk && {
              pointerType: Tk
            }
          })
        })(kk);
        if (window.PointerEvent) switch (Zw[kk]) {
          case Zw.MouseDown:
          case Zw.MouseUp:
            wk = wk.replace("mouse", "pointer");
            break;
          case Zw.TouchStart:
          case Zw.TouchEnd:
            return
        }
        ck.push(MQ(wk, Tk, jk))
      })), uw((() => {
        ck.forEach((kk => kk()))
      }))
    }

    function ew(kk) {
      let {
        scrollCb: Rk,
        doc: jk,
        mirror: rk,
        blockClass: Yk,
        blockSelector: Qk,
        sampling: wk
      } = kk;
      const Tk = uw(jw(uw((kk => {
        const wk = mw(kk);
        if (!wk || yw(wk, Yk, Qk, !0)) return;
        const Tk = rk.getId(wk);
        if (wk === jk && jk.defaultView) {
          const kk = Yw(jk.defaultView);
          Rk({
            id: Tk,
            x: kk.left,
            y: kk.top
          })
        } else Rk({
          id: Tk,
          x: wk.scrollLeft,
          y: wk.scrollTop
        })
      })), wk.scroll || 100));
      return MQ("scroll", Tk, jk)
    }
    const Ww = ["INPUT", "TEXTAREA", "SELECT"],
      Ow = new WeakMap;

    function Mw(kk) {
      return function kk(Rk, jk) {
        if (rT("CSSGroupingRule") && Rk.parentRule instanceof CSSGroupingRule || rT("CSSMediaRule") && Rk.parentRule instanceof CSSMediaRule || rT("CSSSupportsRule") && Rk.parentRule instanceof CSSSupportsRule || rT("CSSConditionRule") && Rk.parentRule instanceof CSSConditionRule) {
          const rk = Array.from(Rk.parentRule.cssRules).indexOf(Rk);
          return jk.unshift(rk), kk(Rk.parentRule, jk)
        }
        if (Rk.parentStyleSheet) {
          const kk = Array.from(Rk.parentStyleSheet.cssRules).indexOf(Rk);
          jk.unshift(kk)
        }
        return jk
      }(kk, [])
    }

    function kT(kk, Rk, jk) {
      let rk, Yk;
      return kk ? (kk.ownerNode ? rk = Rk.getId(kk.ownerNode) : Yk = jk.getId(kk), {
        styleId: Yk,
        id: rk
      }) : {}
    }

    function RT(kk, Rk) {
      let {
        mirror: jk,
        stylesheetManager: rk
      } = kk;
      var Yk, Qk, wk;
      let Tk = null;
      Tk = "#document" === Rk.nodeName ? jk.getId(Rk) : jk.getId(OQ.host(Rk));
      const ck = "#document" === Rk.nodeName ? null == (Yk = Rk.defaultView) ? void 0 : Yk.Document : null == (wk = null == (Qk = Rk.ownerDocument) ? void 0 : Qk.defaultView) ? void 0 : wk.ShadowRoot,
        yk = (null == ck ? void 0 : ck.prototype) ? Object.getOwnPropertyDescriptor(null == ck ? void 0 : ck.prototype, "adoptedStyleSheets") : void 0;
      return null !== Tk && -1 !== Tk && ck && yk ? (Object.defineProperty(Rk, "adoptedStyleSheets", {
        configurable: yk.configurable,
        enumerable: yk.enumerable,
        get() {
          var kk;
          return null == (kk = yk.get) ? void 0 : kk.call(this)
        },
        set(kk) {
          var Rk;
          const jk = null == (Rk = yk.set) ? void 0 : Rk.call(this, kk);
          if (null !== Tk && -1 !== Tk) try {
            rk.adoptStyleSheets(kk, Tk)
          } catch (Yk) {}
          return jk
        }
      }), uw((() => {
        Object.defineProperty(Rk, "adoptedStyleSheets", {
          configurable: yk.configurable,
          enumerable: yk.enumerable,
          get: yk.get,
          set: yk.set
        })
      }))) : () => {}
    }

    function jT(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const jk = kk.doc.defaultView;
      if (!jk) return () => {};
      let rk;
      ! function(kk, Rk) {
        const {
          mutationCb: jk,
          mousemoveCb: rk,
          mouseInteractionCb: Yk,
          scrollCb: Qk,
          viewportResizeCb: wk,
          inputCb: Tk,
          mediaInteractionCb: ck,
          styleSheetRuleCb: yk,
          styleDeclarationCb: Uk,
          canvasMutationCb: Ak,
          fontCb: Ck,
          selectionCb: Ek,
          customElementCb: Gk
        } = kk;
        kk.mutationCb = function() {
          Rk.mutation && Rk.mutation(...arguments), jk(...arguments)
        }, kk.mousemoveCb = function() {
          Rk.mousemove && Rk.mousemove(...arguments), rk(...arguments)
        }, kk.mouseInteractionCb = function() {
          Rk.mouseInteraction && Rk.mouseInteraction(...arguments), Yk(...arguments)
        }, kk.scrollCb = function() {
          Rk.scroll && Rk.scroll(...arguments), Qk(...arguments)
        }, kk.viewportResizeCb = function() {
          Rk.viewportResize && Rk.viewportResize(...arguments), wk(...arguments)
        }, kk.inputCb = function() {
          Rk.input && Rk.input(...arguments), Tk(...arguments)
        }, kk.mediaInteractionCb = function() {
          Rk.mediaInteaction && Rk.mediaInteaction(...arguments), ck(...arguments)
        }, kk.styleSheetRuleCb = function() {
          Rk.styleSheetRule && Rk.styleSheetRule(...arguments), yk(...arguments)
        }, kk.styleDeclarationCb = function() {
          Rk.styleDeclaration && Rk.styleDeclaration(...arguments), Uk(...arguments)
        }, kk.canvasMutationCb = function() {
          Rk.canvasMutation && Rk.canvasMutation(...arguments), Ak(...arguments)
        }, kk.fontCb = function() {
          Rk.font && Rk.font(...arguments), Ck(...arguments)
        }, kk.selectionCb = function() {
          Rk.selection && Rk.selection(...arguments), Ek(...arguments)
        }, kk.customElementCb = function() {
          Rk.customElement && Rk.customElement(...arguments), Gk(...arguments)
        }
      }(kk, Rk);
      let Yk = () => {};
      kk.recordDOM && ([rk, Yk] = hw(kk, kk.doc));
      const Qk = function(kk) {
          let {
            mousemoveCb: Rk,
            sampling: jk,
            doc: rk,
            mirror: Yk
          } = kk;
          if (!1 === jk.mousemove) return () => {};
          const Qk = "number" === typeof jk.mousemove ? jk.mousemove : 50,
            wk = "number" === typeof jk.mousemoveCallback ? jk.mousemoveCallback : 500;
          let Tk, ck = [];
          const yk = jw(uw((kk => {
              const jk = Date.now() - Tk;
              Rk(ck.map((kk => (kk.timeOffset -= jk, kk))), kk), ck = [], Tk = null
            })), wk),
            Uk = uw(jw(uw((kk => {
              const Rk = mw(kk),
                {
                  clientX: jk,
                  clientY: rk
                } = Ew(kk) ? kk.changedTouches[0] : kk;
              Tk || (Tk = eQ()), ck.push({
                x: jk,
                y: rk,
                id: Yk.getId(Rk),
                timeOffset: eQ() - Tk
              }), yk("undefined" !== typeof DragEvent && kk instanceof DragEvent ? Hw.Drag : kk instanceof MouseEvent ? Hw.MouseMove : Hw.TouchMove)
            })), Qk, {
              trailing: !1
            })),
            Ak = [MQ("mousemove", Uk, rk), MQ("touchmove", Uk, rk), MQ("drag", Uk, rk)];
          return uw((() => {
            Ak.forEach((kk => kk()))
          }))
        }(kk),
        wk = gw(kk),
        Tk = ew(kk),
        ck = function(kk, Rk) {
          let {
            viewportResizeCb: jk
          } = kk, {
            win: rk
          } = Rk, Yk = -1, Qk = -1;
          return MQ("resize", uw(jw(uw((() => {
            const kk = Qw(),
              Rk = ww();
            Yk === kk && Qk === Rk || (jk({
              width: Number(Rk),
              height: Number(kk)
            }), Yk = kk, Qk = Rk)
          })), 200)), rk)
        }(kk, {
          win: jk
        }),
        yk = function(kk) {
          let {
            inputCb: Rk,
            doc: jk,
            mirror: rk,
            blockClass: Yk,
            blockSelector: Qk,
            ignoreClass: wk,
            ignoreSelector: Tk,
            maskInputOptions: ck,
            maskInputFn: yk,
            sampling: Uk,
            userTriggeredOnInput: Ak
          } = kk;

          function Ck(kk) {
            let Rk = mw(kk);
            const rk = kk.isTrusted,
              Uk = Rk && Rk.tagName;
            if (Rk && "OPTION" === Uk && (Rk = OQ.parentElement(Rk)), !Rk || !Uk || Ww.indexOf(Uk) < 0 || yw(Rk, Yk, Qk, !0)) return;
            if (Rk.classList.contains(wk) || Tk && Rk.matches(Tk)) return;
            let Ck = Rk.value,
              Gk = !1;
            const Lk = Hk(Rk) || "";
            "radio" === Lk || "checkbox" === Lk ? Gk = Rk.checked : (ck[Uk.toLowerCase()] || ck[Lk]) && (Ck = pk({
              element: Rk,
              maskInputOptions: ck,
              tagName: Uk,
              type: Lk,
              value: Ck,
              maskInputFn: yk
            })), Ek(Rk, Ak ? {
              text: Ck,
              isChecked: Gk,
              userTriggered: rk
            } : {
              text: Ck,
              isChecked: Gk
            });
            const Dk = Rk.name;
            "radio" === Lk && Dk && Gk && jk.querySelectorAll(`input[type="radio"][name="${Dk}"]`).forEach((kk => {
              if (kk !== Rk) {
                const Rk = kk.value;
                Ek(kk, Ak ? {
                  text: Rk,
                  isChecked: !Gk,
                  userTriggered: !1
                } : {
                  text: Rk,
                  isChecked: !Gk
                })
              }
            }))
          }

          function Ek(kk, jk) {
            const Yk = Ow.get(kk);
            if (!Yk || Yk.text !== jk.text || Yk.isChecked !== jk.isChecked) {
              Ow.set(kk, jk);
              const Yk = rk.getId(kk);
              uw(Rk)({
                ...jk,
                id: Yk
              })
            }
          }
          const Gk = ("last" === Uk.input ? ["change"] : ["input", "change"]).map((kk => MQ(kk, uw(Ck), jk))),
            Lk = jk.defaultView;
          if (!Lk) return () => {
            Gk.forEach((kk => kk()))
          };
          const Dk = Lk.Object.getOwnPropertyDescriptor(Lk.HTMLInputElement.prototype, "value"),
            bk = [
              [Lk.HTMLInputElement.prototype, "value"],
              [Lk.HTMLInputElement.prototype, "checked"],
              [Lk.HTMLSelectElement.prototype, "value"],
              [Lk.HTMLTextAreaElement.prototype, "value"],
              [Lk.HTMLSelectElement.prototype, "selectedIndex"],
              [Lk.HTMLOptionElement.prototype, "selected"]
            ];
          return Dk && Dk.set && Gk.push(...bk.map((kk => rw(kk[0], kk[1], {
            set() {
              uw(Ck)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Lk)))), uw((() => {
            Gk.forEach((kk => kk()))
          }))
        }(kk),
        Uk = function(kk) {
          let {
            mediaInteractionCb: Rk,
            blockClass: jk,
            blockSelector: rk,
            mirror: Yk,
            sampling: Qk,
            doc: wk
          } = kk;
          const Tk = uw((kk => jw(uw((Qk => {
              const wk = mw(Qk);
              if (!wk || yw(wk, jk, rk, !0)) return;
              const {
                currentTime: Tk,
                volume: ck,
                muted: yk,
                playbackRate: Uk,
                loop: Ak
              } = wk;
              Rk({
                type: kk,
                id: Yk.getId(wk),
                currentTime: Tk,
                volume: ck,
                muted: yk,
                playbackRate: Uk,
                loop: Ak
              })
            })), Qk.media || 500))),
            ck = [MQ("play", Tk(Xw.Play), wk), MQ("pause", Tk(Xw.Pause), wk), MQ("seeked", Tk(Xw.Seeked), wk), MQ("volumechange", Tk(Xw.VolumeChange), wk), MQ("ratechange", Tk(Xw.RateChange), wk)];
          return uw((() => {
            ck.forEach((kk => kk()))
          }))
        }(kk);
      let Ak = () => {},
        Ck = () => {},
        Ek = () => {},
        Gk = () => {};
      kk.recordDOM && (Ak = function(kk, Rk) {
        let {
          styleSheetRuleCb: jk,
          mirror: rk,
          stylesheetManager: Yk
        } = kk, {
          win: Qk
        } = Rk;
        if (!Qk.CSSStyleSheet || !Qk.CSSStyleSheet.prototype) return () => {};
        const wk = Qk.CSSStyleSheet.prototype.insertRule;
        Qk.CSSStyleSheet.prototype.insertRule = new Proxy(wk, {
          apply: uw(((kk, Rk, Qk) => {
            const [wk, Tk] = Qk, {
              id: ck,
              styleId: yk
            } = kT(Rk, rk, Yk.styleMirror);
            return (ck && -1 !== ck || yk && -1 !== yk) && jk({
              id: ck,
              styleId: yk,
              adds: [{
                rule: wk,
                index: Tk
              }]
            }), kk.apply(Rk, Qk)
          }))
        }), Qk.CSSStyleSheet.prototype.addRule = function(kk, Rk) {
          let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const rk = `${kk} { ${Rk} }`;
          return Qk.CSSStyleSheet.prototype.insertRule.apply(this, [rk, jk])
        };
        const Tk = Qk.CSSStyleSheet.prototype.deleteRule;
        let ck, yk;
        Qk.CSSStyleSheet.prototype.deleteRule = new Proxy(Tk, {
          apply: uw(((kk, Rk, Qk) => {
            const [wk] = Qk, {
              id: Tk,
              styleId: ck
            } = kT(Rk, rk, Yk.styleMirror);
            return (Tk && -1 !== Tk || ck && -1 !== ck) && jk({
              id: Tk,
              styleId: ck,
              removes: [{
                index: wk
              }]
            }), kk.apply(Rk, Qk)
          }))
        }), Qk.CSSStyleSheet.prototype.removeRule = function(kk) {
          return Qk.CSSStyleSheet.prototype.deleteRule.apply(this, [kk])
        }, Qk.CSSStyleSheet.prototype.replace && (ck = Qk.CSSStyleSheet.prototype.replace, Qk.CSSStyleSheet.prototype.replace = new Proxy(ck, {
          apply: uw(((kk, Rk, Qk) => {
            const [wk] = Qk, {
              id: Tk,
              styleId: ck
            } = kT(Rk, rk, Yk.styleMirror);
            return (Tk && -1 !== Tk || ck && -1 !== ck) && jk({
              id: Tk,
              styleId: ck,
              replace: wk
            }), kk.apply(Rk, Qk)
          }))
        })), Qk.CSSStyleSheet.prototype.replaceSync && (yk = Qk.CSSStyleSheet.prototype.replaceSync, Qk.CSSStyleSheet.prototype.replaceSync = new Proxy(yk, {
          apply: uw(((kk, Rk, Qk) => {
            const [wk] = Qk, {
              id: Tk,
              styleId: ck
            } = kT(Rk, rk, Yk.styleMirror);
            return (Tk && -1 !== Tk || ck && -1 !== ck) && jk({
              id: Tk,
              styleId: ck,
              replaceSync: wk
            }), kk.apply(Rk, Qk)
          }))
        }));
        const Uk = {};
        YT("CSSGroupingRule") ? Uk.CSSGroupingRule = Qk.CSSGroupingRule : (YT("CSSMediaRule") && (Uk.CSSMediaRule = Qk.CSSMediaRule), YT("CSSConditionRule") && (Uk.CSSConditionRule = Qk.CSSConditionRule), YT("CSSSupportsRule") && (Uk.CSSSupportsRule = Qk.CSSSupportsRule));
        const Ak = {};
        return Object.entries(Uk).forEach((kk => {
          let [Rk, Qk] = kk;
          Ak[Rk] = {
            insertRule: Qk.prototype.insertRule,
            deleteRule: Qk.prototype.deleteRule
          }, Qk.prototype.insertRule = new Proxy(Ak[Rk].insertRule, {
            apply: uw(((kk, Rk, Qk) => {
              const [wk, Tk] = Qk, {
                id: ck,
                styleId: yk
              } = kT(Rk.parentStyleSheet, rk, Yk.styleMirror);
              return (ck && -1 !== ck || yk && -1 !== yk) && jk({
                id: ck,
                styleId: yk,
                adds: [{
                  rule: wk,
                  index: [...Mw(Rk), Tk || 0]
                }]
              }), kk.apply(Rk, Qk)
            }))
          }), Qk.prototype.deleteRule = new Proxy(Ak[Rk].deleteRule, {
            apply: uw(((kk, Rk, Qk) => {
              const [wk] = Qk, {
                id: Tk,
                styleId: ck
              } = kT(Rk.parentStyleSheet, rk, Yk.styleMirror);
              return (Tk && -1 !== Tk || ck && -1 !== ck) && jk({
                id: Tk,
                styleId: ck,
                removes: [{
                  index: [...Mw(Rk), wk]
                }]
              }), kk.apply(Rk, Qk)
            }))
          })
        })), uw((() => {
          Qk.CSSStyleSheet.prototype.insertRule = wk, Qk.CSSStyleSheet.prototype.deleteRule = Tk, ck && (Qk.CSSStyleSheet.prototype.replace = ck), yk && (Qk.CSSStyleSheet.prototype.replaceSync = yk), Object.entries(Uk).forEach((kk => {
            let [Rk, jk] = kk;
            jk.prototype.insertRule = Ak[Rk].insertRule, jk.prototype.deleteRule = Ak[Rk].deleteRule
          }))
        }))
      }(kk, {
        win: jk
      }), Ck = RT(kk, kk.doc), Ek = function(kk, Rk) {
        let {
          styleDeclarationCb: jk,
          mirror: rk,
          ignoreCSSAttributes: Yk,
          stylesheetManager: Qk
        } = kk, {
          win: wk
        } = Rk;
        const Tk = wk.CSSStyleDeclaration.prototype.setProperty;
        wk.CSSStyleDeclaration.prototype.setProperty = new Proxy(Tk, {
          apply: uw(((kk, Rk, wk) => {
            var ck;
            const [yk, Uk, Ak] = wk;
            if (Yk.has(yk)) return Tk.apply(Rk, [yk, Uk, Ak]);
            const {
              id: Ck,
              styleId: Ek
            } = kT(null == (ck = Rk.parentRule) ? void 0 : ck.parentStyleSheet, rk, Qk.styleMirror);
            return (Ck && -1 !== Ck || Ek && -1 !== Ek) && jk({
              id: Ck,
              styleId: Ek,
              set: {
                property: yk,
                value: Uk,
                priority: Ak
              },
              index: Mw(Rk.parentRule)
            }), kk.apply(Rk, wk)
          }))
        });
        const ck = wk.CSSStyleDeclaration.prototype.removeProperty;
        return wk.CSSStyleDeclaration.prototype.removeProperty = new Proxy(ck, {
          apply: uw(((kk, Rk, wk) => {
            var Tk;
            const [yk] = wk;
            if (Yk.has(yk)) return ck.apply(Rk, [yk]);
            const {
              id: Uk,
              styleId: Ak
            } = kT(null == (Tk = Rk.parentRule) ? void 0 : Tk.parentStyleSheet, rk, Qk.styleMirror);
            return (Uk && -1 !== Uk || Ak && -1 !== Ak) && jk({
              id: Uk,
              styleId: Ak,
              remove: {
                property: yk
              },
              index: Mw(Rk.parentRule)
            }), kk.apply(Rk, wk)
          }))
        }), uw((() => {
          wk.CSSStyleDeclaration.prototype.setProperty = Tk, wk.CSSStyleDeclaration.prototype.removeProperty = ck
        }))
      }(kk, {
        win: jk
      }), kk.collectFonts && (Gk = function(kk) {
        let {
          fontCb: Rk,
          doc: jk
        } = kk;
        const rk = jk.defaultView;
        if (!rk) return () => {};
        const Yk = [],
          Qk = new WeakMap,
          wk = rk.FontFace;
        rk.FontFace = function(kk, Rk, jk) {
          const rk = new wk(kk, Rk, jk);
          return Qk.set(rk, {
            family: kk,
            buffer: "string" !== typeof Rk,
            descriptors: jk,
            fontSource: "string" === typeof Rk ? Rk : JSON.stringify(Array.from(new Uint8Array(Rk)))
          }), rk
        };
        const Tk = WQ(jk.fonts, "add", (function(kk) {
          return function(jk) {
            return setTimeout(uw((() => {
              const kk = Qk.get(jk);
              kk && (Rk(kk), Qk.delete(jk))
            })), 0), kk.apply(this, [jk])
          }
        }));
        return Yk.push((() => {
          rk.FontFace = wk
        })), Yk.push(Tk), uw((() => {
          Yk.forEach((kk => kk()))
        }))
      }(kk)));
      const Lk = function(kk) {
          const {
            doc: Rk,
            mirror: jk,
            blockClass: rk,
            blockSelector: Yk,
            selectionCb: Qk
          } = kk;
          let wk = !0;
          const Tk = uw((() => {
            const kk = Rk.getSelection();
            if (!kk || wk && (null == kk ? void 0 : kk.isCollapsed)) return;
            wk = kk.isCollapsed || !1;
            const Tk = [],
              ck = kk.rangeCount || 0;
            for (let Rk = 0; Rk < ck; Rk++) {
              const Qk = kk.getRangeAt(Rk),
                {
                  startContainer: wk,
                  startOffset: ck,
                  endContainer: yk,
                  endOffset: Uk
                } = Qk;
              yw(wk, rk, Yk, !0) || yw(yk, rk, Yk, !0) || Tk.push({
                start: jk.getId(wk),
                startOffset: ck,
                end: jk.getId(yk),
                endOffset: Uk
              })
            }
            Qk({
              AC: Tk
            })
          }));
          return Tk(), MQ("selectionchange", Tk)
        }(kk),
        Dk = function(kk) {
          let {
            doc: Rk,
            customElementCb: jk
          } = kk;
          const rk = Rk.defaultView;
          return rk && rk.customElements ? WQ(rk.customElements, "define", (function(kk) {
            return function(Rk, rk, Yk) {
              try {
                jk({
                  define: {
                    name: Rk
                  }
                })
              } catch (Qk) {
                console.warn(`Custom element callback failed for ${Rk}`)
              }
              return kk.apply(this, [Rk, rk, Yk])
            }
          })) : () => {}
        }(kk),
        bk = [];
      for (const Bk of kk.plugins) bk.push(Bk.observer(Bk.callback, jk, Bk.options));
      return uw((() => {
        Pw.forEach((kk => kk.reset())), null == rk || rk.disconnect(), Yk(), Qk(), wk(), Tk(), ck(), yk(), Uk(), Ak(), Ck(), Ek(), Gk(), Lk(), Dk(), bk.forEach((kk => kk()))
      }))
    }

    function rT(kk) {
      return "undefined" !== typeof window[kk]
    }

    function YT(kk) {
      return Boolean("undefined" !== typeof window[kk] && window[kk].prototype && "insertRule" in window[kk].prototype && "deleteRule" in window[kk].prototype)
    }
    class QT {
      constructor(kk) {
        Qk(this, "iframeIdToRemoteIdMap", new WeakMap), Qk(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = kk
      }
      getId(kk, Rk, jk, rk) {
        const Yk = jk || this.getIdToRemoteIdMap(kk),
          Qk = rk || this.getRemoteIdToIdMap(kk);
        let wk = Yk.get(Rk);
        return wk || (wk = this.generateIdFn(), Yk.set(Rk, wk), Qk.set(wk, Rk)), wk
      }
      getIds(kk, Rk) {
        const jk = this.getIdToRemoteIdMap(kk),
          rk = this.getRemoteIdToIdMap(kk);
        return Rk.map((Rk => this.getId(kk, Rk, jk, rk)))
      }
      getRemoteId(kk, Rk, jk) {
        const rk = jk || this.getRemoteIdToIdMap(kk);
        if ("number" !== typeof Rk) return Rk;
        const Yk = rk.get(Rk);
        return Yk || -1
      }
      getRemoteIds(kk, Rk) {
        const jk = this.getRemoteIdToIdMap(kk);
        return Rk.map((Rk => this.getRemoteId(kk, Rk, jk)))
      }
      reset(kk) {
        if (!kk) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(kk), this.iframeRemoteIdToIdMap.delete(kk)
      }
      getIdToRemoteIdMap(kk) {
        let Rk = this.iframeIdToRemoteIdMap.get(kk);
        return Rk || (Rk = new Map, this.iframeIdToRemoteIdMap.set(kk, Rk)), Rk
      }
      getRemoteIdToIdMap(kk) {
        let Rk = this.iframeRemoteIdToIdMap.get(kk);
        return Rk || (Rk = new Map, this.iframeRemoteIdToIdMap.set(kk, Rk)), Rk
      }
    }
    class wT {
      constructor(kk) {
        Qk(this, "iframes", new WeakMap), Qk(this, "crossOriginIframeMap", new WeakMap), Qk(this, "crossOriginIframeMirror", new QT(mk)), Qk(this, "crossOriginIframeStyleMirror"), Qk(this, "crossOriginIframeRootIdMap", new WeakMap), Qk(this, "mirror"), Qk(this, "mutationCb"), Qk(this, "wrappedEmit"), Qk(this, "loadListener"), Qk(this, "stylesheetManager"), Qk(this, "recordCrossOriginIframes"), this.mutationCb = kk.mutationCb, this.wrappedEmit = kk.wrappedEmit, this.stylesheetManager = kk.stylesheetManager, this.recordCrossOriginIframes = kk.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new QT(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = kk.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(kk) {
        this.iframes.set(kk, !0), kk.contentWindow && this.crossOriginIframeMap.set(kk.contentWindow, kk)
      }
      addLoadListener(kk) {
        this.loadListener = kk
      }
      attachIframe(kk, Rk) {
        var jk, rk;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(kk),
            nextId: null,
            node: Rk
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (jk = kk.contentWindow) || jk.addEventListener("message", this.handleMessage.bind(this))), null == (rk = this.loadListener) || rk.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(kk.contentDocument.adoptedStyleSheets, this.mirror.getId(kk.contentDocument))
      }
      handleMessage(kk) {
        const Rk = kk;
        if ("rrweb" !== Rk.data.type || Rk.origin !== Rk.data.origin) return;
        if (!kk.source) return;
        const jk = this.crossOriginIframeMap.get(kk.source);
        if (!jk) return;
        const rk = this.transformCrossOriginEvent(jk, Rk.data.event);
        rk && this.wrappedEmit(rk, Rk.data.isCheckout)
      }
      transformCrossOriginEvent(kk, Rk) {
        var jk;
        switch (Rk.type) {
          case Fw.FullSnapshot: {
            this.crossOriginIframeMirror.reset(kk), this.crossOriginIframeStyleMirror.reset(kk), this.replaceIdOnNode(Rk.data.node, kk);
            const jk = Rk.data.node.id;
            return this.crossOriginIframeRootIdMap.set(kk, jk), this.patchRootIdOnNode(Rk.data.node, jk), {
              timestamp: Rk.timestamp,
              type: Fw.IncrementalSnapshot,
              data: {
                source: Hw.Mutation,
                adds: [{
                  parentId: this.mirror.getId(kk),
                  nextId: null,
                  node: Rk.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Fw.Meta:
          case Fw.Load:
          case Fw.DomContentLoaded:
            return !1;
          case Fw.Plugin:
            return Rk;
          case Fw.Custom:
            return this.replaceIds(Rk.data.payload, kk, ["id", "parentId", "previousId", "nextId"]), Rk;
          case Fw.IncrementalSnapshot:
            switch (Rk.data.source) {
              case Hw.Mutation:
                return Rk.data.adds.forEach((Rk => {
                  this.replaceIds(Rk, kk, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Rk.node, kk);
                  const jk = this.crossOriginIframeRootIdMap.get(kk);
                  jk && this.patchRootIdOnNode(Rk.node, jk)
                })), Rk.data.removes.forEach((Rk => {
                  this.replaceIds(Rk, kk, ["parentId", "id"])
                })), Rk.data.attributes.forEach((Rk => {
                  this.replaceIds(Rk, kk, ["id"])
                })), Rk.data.texts.forEach((Rk => {
                  this.replaceIds(Rk, kk, ["id"])
                })), Rk;
              case Hw.Drag:
              case Hw.TouchMove:
              case Hw.MouseMove:
                return Rk.data.positions.forEach((Rk => {
                  this.replaceIds(Rk, kk, ["id"])
                })), Rk;
              case Hw.ViewportResize:
                return !1;
              case Hw.MediaInteraction:
              case Hw.MouseInteraction:
              case Hw.Scroll:
              case Hw.CanvasMutation:
              case Hw.Input:
                return this.replaceIds(Rk.data, kk, ["id"]), Rk;
              case Hw.StyleSheetRule:
              case Hw.StyleDeclaration:
                return this.replaceIds(Rk.data, kk, ["id"]), this.replaceStyleIds(Rk.data, kk, ["styleId"]), Rk;
              case Hw.Font:
                return Rk;
              case Hw.Selection:
                return Rk.data.AC.forEach((Rk => {
                  this.replaceIds(Rk, kk, ["start", "end"])
                })), Rk;
              case Hw.AdoptedStyleSheet:
                return this.replaceIds(Rk.data, kk, ["id"]), this.replaceStyleIds(Rk.data, kk, ["styleIds"]), null == (jk = Rk.data.styles) || jk.forEach((Rk => {
                  this.replaceStyleIds(Rk, kk, ["styleId"])
                })), Rk
            }
        }
        return !1
      }
      replace(kk, Rk, jk, rk) {
        for (const Yk of rk)(Array.isArray(Rk[Yk]) || "number" === typeof Rk[Yk]) && (Array.isArray(Rk[Yk]) ? Rk[Yk] = kk.getIds(jk, Rk[Yk]) : Rk[Yk] = kk.getId(jk, Rk[Yk]));
        return Rk
      }
      replaceIds(kk, Rk, jk) {
        return this.replace(this.crossOriginIframeMirror, kk, Rk, jk)
      }
      replaceStyleIds(kk, Rk, jk) {
        return this.replace(this.crossOriginIframeStyleMirror, kk, Rk, jk)
      }
      replaceIdOnNode(kk, Rk) {
        this.replaceIds(kk, Rk, ["id", "rootId"]), "childNodes" in kk && kk.childNodes.forEach((kk => {
          this.replaceIdOnNode(kk, Rk)
        }))
      }
      patchRootIdOnNode(kk, Rk) {
        kk.type === Jw.Document || kk.rootId || (kk.rootId = Rk), "childNodes" in kk && kk.childNodes.forEach((kk => {
          this.patchRootIdOnNode(kk, Rk)
        }))
      }
    }
    class TT {
      constructor(kk) {
        Qk(this, "shadowDoms", new WeakSet), Qk(this, "mutationCb"), Qk(this, "scrollCb"), Qk(this, "bypassOptions"), Qk(this, "mirror"), Qk(this, "restoreHandlers", []), this.mutationCb = kk.mutationCb, this.scrollCb = kk.scrollCb, this.bypassOptions = kk.bypassOptions, this.mirror = kk.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(kk, Rk) {
        if (!Sk(kk)) return;
        if (this.shadowDoms.has(kk)) return;
        this.shadowDoms.add(kk);
        const [jk] = hw({
          ...this.bypassOptions,
          doc: Rk,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, kk);
        this.restoreHandlers.push((() => jk.disconnect())), this.restoreHandlers.push(ew({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: kk,
          mirror: this.mirror
        })), setTimeout((() => {
          kk.adoptedStyleSheets && kk.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(kk.adoptedStyleSheets, this.mirror.getId(OQ.host(kk))), this.restoreHandlers.push(RT({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, kk))
        }), 0)
      }
      observeAttachShadow(kk) {
        kk.contentWindow && kk.contentDocument && this.patchAttachShadow(kk.contentWindow.Element, kk.contentDocument)
      }
      patchAttachShadow(kk, Rk) {
        const jk = this;
        this.restoreHandlers.push(WQ(kk.prototype, "attachShadow", (function(kk) {
          return function(rk) {
            const Yk = kk.call(this, rk),
              Qk = OQ.shadowRoot(this);
            return Qk && zw(this) && jk.addShadowRoot(Qk, Rk), Yk
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((kk => {
          try {
            kk()
          } catch (Rk) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var cT = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", yT = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), UT = 0; UT < 64; UT++) yT[cT.charCodeAt(UT)] = UT;
    const AT = new Map;
    const CT = (kk, Rk, jk) => {
      if (!kk || !LT(kk, Rk) && "object" !== typeof kk) return;
      const rk = function(kk, Rk) {
        let jk = AT.get(kk);
        return jk || (jk = new Map, AT.set(kk, jk)), jk.has(Rk) || jk.set(Rk, []), jk.get(Rk)
      }(jk, kk.constructor.name);
      let Yk = rk.indexOf(kk);
      return -1 === Yk && (Yk = rk.length, rk.push(kk)), Yk
    };

    function ET(kk, Rk, jk) {
      if (kk instanceof Array) return kk.map((kk => ET(kk, Rk, jk)));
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
            var Rk, jk = new Uint8Array(kk),
              rk = jk.length,
              Yk = "";
            for (Rk = 0; Rk < rk; Rk += 3) Yk += cT[jk[Rk] >> 2], Yk += cT[(3 & jk[Rk]) << 4 | jk[Rk + 1] >> 4], Yk += cT[(15 & jk[Rk + 1]) << 2 | jk[Rk + 2] >> 6], Yk += cT[63 & jk[Rk + 2]];
            return rk % 3 === 2 ? Yk = Yk.substring(0, Yk.length - 1) + "=" : rk % 3 === 1 && (Yk = Yk.substring(0, Yk.length - 2) + "=="), Yk
          }(kk)
        }
      }
      if (kk instanceof DataView) {
        return {
          rr_type: kk.constructor.name,
          args: [ET(kk.buffer, Rk, jk), kk.byteOffset, kk.byteLength]
        }
      }
      if (kk instanceof HTMLImageElement) {
        const Rk = kk.constructor.name,
          {
            src: jk
          } = kk;
        return {
          rr_type: Rk,
          src: jk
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
          args: [ET(kk.data, Rk, jk), kk.width, kk.height]
        }
      }
      if (LT(kk, Rk) || "object" === typeof kk) {
        return {
          rr_type: kk.constructor.name,
          index: CT(kk, Rk, jk)
        }
      }
      return kk
    }
    const GT = (kk, Rk, jk) => kk.map((kk => ET(kk, Rk, jk))),
      LT = (kk, Rk) => {
        const jk = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((kk => "function" === typeof Rk[kk]));
        return Boolean(jk.find((jk => kk instanceof Rk[jk])))
      };

    function DT(kk, Rk, jk, rk) {
      const Yk = [];
      try {
        const Qk = WQ(kk.HTMLCanvasElement.prototype, "getContext", (function(kk) {
          return function(Yk) {
            for (var Qk = arguments.length, wk = new Array(Qk > 1 ? Qk - 1 : 0), Tk = 1; Tk < Qk; Tk++) wk[Tk - 1] = arguments[Tk];
            if (!yw(this, Rk, jk, !0)) {
              const kk = function(kk) {
                return "experimental-webgl" === kk ? "webgl" : kk
              }(Yk);
              if ("__context" in this || (this.__context = kk), rk && ["webgl", "webgl2"].includes(kk))
                if (wk[0] && "object" === typeof wk[0]) {
                  const kk = wk[0];
                  kk.preserveDrawingBuffer || (kk.preserveDrawingBuffer = !0)
                } else wk.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return kk.apply(this, [Yk, ...wk])
          }
        }));
        Yk.push(Qk)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Yk.forEach((kk => kk()))
      }
    }

    function bT(kk, Rk, jk, rk, Yk, Qk) {
      const wk = [],
        Tk = Object.getOwnPropertyNames(kk);
      for (const ck of Tk)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(ck)) try {
          if ("function" !== typeof kk[ck]) continue;
          const Tk = WQ(kk, ck, (function(kk) {
            return function() {
              for (var wk = arguments.length, Tk = new Array(wk), yk = 0; yk < wk; yk++) Tk[yk] = arguments[yk];
              const Uk = kk.apply(this, Tk);
              if (CT(Uk, Qk, this), "tagName" in this.canvas && !yw(this.canvas, rk, Yk, !0)) {
                const kk = GT(Tk, Qk, this),
                  rk = {
                    type: Rk,
                    property: ck,
                    args: kk
                  };
                jk(this.canvas, rk)
              }
              return Uk
            }
          }));
          wk.push(Tk)
        } catch {
          const rk = rw(kk, ck, {
            set(kk) {
              jk(this.canvas, {
                type: Rk,
                property: ck,
                args: [kk],
                setter: !0
              })
            }
          });
          wk.push(rk)
        }
      return wk
    }
    const BT = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      IT = "undefined" !== typeof self && self.Blob && new Blob([BT], {
        type: "text/javascript;charset=utf-8"
      });

    function dT(kk) {
      let Rk;
      try {
        if (Rk = IT && (self.URL || self.webkitURL).createObjectURL(IT), !Rk) throw "";
        const jk = new Worker(Rk, {
          name: null == kk ? void 0 : kk.name
        });
        return jk.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Rk)
        })), jk
      } catch (jk) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(BT), {
          name: null == kk ? void 0 : kk.name
        })
      } finally {
        Rk && (self.URL || self.webkitURL).revokeObjectURL(Rk)
      }
    }
    class lT {
      constructor(kk) {
        Qk(this, "pendingCanvasMutations", new Map), Qk(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Qk(this, "mirror"), Qk(this, "mutationCb"), Qk(this, "resetObservers"), Qk(this, "frozen", !1), Qk(this, "locked", !1), Qk(this, "processMutation", ((kk, Rk) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(kk) || this.pendingCanvasMutations.set(kk, []), this.pendingCanvasMutations.get(kk).push(Rk)
        }));
        const {
          sampling: Rk = "all",
          win: jk,
          blockClass: rk,
          blockSelector: Yk,
          recordCanvas: wk,
          dataURLOptions: Tk
        } = kk;
        this.mutationCb = kk.mutationCb, this.mirror = kk.mirror, wk && "all" === Rk && this.initCanvasMutationObserver(jk, rk, Yk), wk && "number" === typeof Rk && this.initCanvasFPSObserver(Rk, jk, rk, Yk, {
          dataURLOptions: Tk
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
      initCanvasFPSObserver(kk, Rk, jk, rk, Yk) {
        const Qk = DT(Rk, jk, rk, !0),
          wk = new Map,
          Tk = new dT;
        Tk.onmessage = kk => {
          const {
            id: Rk
          } = kk.data;
          if (wk.set(Rk, !1), !("base64" in kk.data)) return;
          const {
            base64: jk,
            type: rk,
            width: Yk,
            height: Qk
          } = kk.data;
          this.mutationCb({
            id: Rk,
            type: tw["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Yk, Qk]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: jk
                  }],
                  type: rk
                }]
              }, 0, 0]
            }]
          })
        };
        const ck = 1e3 / kk;
        let yk, Uk = 0;
        const Ak = kk => {
          Uk && kk - Uk < ck || (Uk = kk, (() => {
            const kk = [];
            return Rk.document.querySelectorAll("canvas").forEach((Rk => {
              yw(Rk, jk, rk, !0) || kk.push(Rk)
            })), kk
          })().forEach((async kk => {
            var Rk;
            const jk = this.mirror.getId(kk);
            if (wk.get(jk)) return;
            if (0 === kk.width || 0 === kk.height) return;
            if (wk.set(jk, !0), ["webgl", "webgl2"].includes(kk.__context)) {
              const jk = kk.getContext(kk.__context);
              !1 === (null == (Rk = null == jk ? void 0 : jk.getContextAttributes()) ? void 0 : Rk.preserveDrawingBuffer) && jk.clear(jk.COLOR_BUFFER_BIT)
            }
            const rk = await createImageBitmap(kk);
            Tk.postMessage({
              id: jk,
              bitmap: rk,
              width: kk.width,
              height: kk.height,
              dataURLOptions: Yk.dataURLOptions
            }, [rk])
          }))), yk = requestAnimationFrame(Ak)
        };
        yk = requestAnimationFrame(Ak), this.resetObservers = () => {
          Qk(), cancelAnimationFrame(yk)
        }
      }
      initCanvasMutationObserver(kk, Rk, jk) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const rk = DT(kk, Rk, jk, !1),
          Yk = function(kk, Rk, jk, rk) {
            const Yk = [],
              Qk = Object.getOwnPropertyNames(Rk.CanvasRenderingContext2D.prototype);
            for (const wk of Qk) try {
              if ("function" !== typeof Rk.CanvasRenderingContext2D.prototype[wk]) continue;
              const Qk = WQ(Rk.CanvasRenderingContext2D.prototype, wk, (function(Yk) {
                return function() {
                  for (var Qk = arguments.length, Tk = new Array(Qk), ck = 0; ck < Qk; ck++) Tk[ck] = arguments[ck];
                  return yw(this.canvas, jk, rk, !0) || setTimeout((() => {
                    const jk = GT(Tk, Rk, this);
                    kk(this.canvas, {
                      type: tw["2D"],
                      property: wk,
                      args: jk
                    })
                  }), 0), Yk.apply(this, Tk)
                }
              }));
              Yk.push(Qk)
            } catch {
              const jk = rw(Rk.CanvasRenderingContext2D.prototype, wk, {
                set(Rk) {
                  kk(this.canvas, {
                    type: tw["2D"],
                    property: wk,
                    args: [Rk],
                    setter: !0
                  })
                }
              });
              Yk.push(jk)
            }
            return () => {
              Yk.forEach((kk => kk()))
            }
          }(this.processMutation.bind(this), kk, Rk, jk),
          Qk = function(kk, Rk, jk, rk) {
            const Yk = [];
            return "undefined" !== typeof Rk.WebGLRenderingContext && Yk.push(...bT(Rk.WebGLRenderingContext.prototype, tw.WebGL, kk, jk, rk, Rk)), "undefined" !== typeof Rk.WebGL2RenderingContext && Yk.push(...bT(Rk.WebGL2RenderingContext.prototype, tw.WebGL2, kk, jk, rk, Rk)), () => {
              Yk.forEach((kk => kk()))
            }
          }(this.processMutation.bind(this), kk, Rk, jk);
        this.resetObservers = () => {
          rk(), Yk(), Qk()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const kk = Rk => {
          this.rafStamps.latestId = Rk, requestAnimationFrame(kk)
        };
        requestAnimationFrame(kk)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((kk, Rk) => {
          const jk = this.mirror.getId(Rk);
          this.flushPendingCanvasMutationFor(Rk, jk)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(kk, Rk) {
        if (this.frozen || this.locked) return;
        const jk = this.pendingCanvasMutations.get(kk);
        if (!jk || -1 === Rk) return;
        const rk = jk.map((kk => {
            const {
              type: Rk,
              ...jk
            } = kk;
            return jk
          })),
          {
            type: Yk
          } = jk[0];
        this.mutationCb({
          id: Rk,
          type: Yk,
          commands: rk
        }), this.pendingCanvasMutations.delete(kk)
      }
    }
    class ST {
      constructor(kk) {
        Qk(this, "trackedLinkElements", new WeakSet), Qk(this, "mutationCb"), Qk(this, "adoptedStyleSheetCb"), Qk(this, "styleMirror", new nw), this.mutationCb = kk.mutationCb, this.adoptedStyleSheetCb = kk.adoptedStyleSheetCb
      }
      attachLinkElement(kk, Rk) {
        "_cssText" in Rk.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Rk.id,
            attributes: Rk.attributes
          }]
        }), this.trackLinkElement(kk)
      }
      trackLinkElement(kk) {
        this.trackedLinkElements.has(kk) || (this.trackedLinkElements.add(kk), this.trackStylesheetInLinkElement(kk))
      }
      adoptStyleSheets(kk, Rk) {
        if (0 === kk.length) return;
        const jk = {
            id: Rk,
            styleIds: []
          },
          rk = [];
        for (const Yk of kk) {
          let kk;
          this.styleMirror.has(Yk) ? kk = this.styleMirror.getId(Yk) : (kk = this.styleMirror.add(Yk), rk.push({
            styleId: kk,
            rules: Array.from(Yk.rules || CSSRule, ((kk, Rk) => ({
              rule: nk(kk, Yk.href),
              index: Rk
            })))
          })), jk.styleIds.push(kk)
        }
        rk.length > 0 && (jk.styles = rk), this.adoptedStyleSheetCb(jk)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(kk) {}
    }
    class qT {
      constructor() {
        Qk(this, "nodeMap", new WeakMap), Qk(this, "active", !1)
      }
      inOtherBuffer(kk, Rk) {
        const jk = this.nodeMap.get(kk);
        return jk && Array.from(jk).some((kk => kk !== Rk))
      }
      add(kk, Rk) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(Rk))
      }
      destroy() {}
    }
    let nT, KT, aT, pT = !1;
    try {
      if (2 !== Array.from([1], (kk => 2 * kk))[0]) {
        const kk = document.createElement("iframe");
        document.body.appendChild(kk), Array.from = (null == (rk = kk.contentWindow) ? void 0 : rk.Array.from) || Array.from, document.body.removeChild(kk)
      }
    } catch (Ec) {
      console.debug("Unable to override Array.from", Ec)
    }
    const zT = ak();

    function FT() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Rk,
        checkoutEveryNms: jk,
        checkoutEveryNth: rk,
        blockClass: Yk = "rr-block",
        blockSelector: Qk = null,
        ignoreClass: wk = "rr-ignore",
        ignoreSelector: Tk = null,
        maskTextClass: ck = "rr-mask",
        maskTextSelector: yk = null,
        inlineStylesheet: Uk = !0,
        maskAllInputs: Ak,
        maskInputOptions: Ck,
        slimDOMOptions: Ek,
        maskInputFn: Gk,
        maskTextFn: Lk,
        hooks: Dk,
        packFn: bk,
        sampling: Bk = {},
        dataURLOptions: Ik = {},
        mousemoveWait: dk,
        recordDOM: lk = !0,
        recordCanvas: Sk = !1,
        recordCrossOriginIframes: qk = !1,
        recordAfter: nk = ("DOMContentLoaded" === kk.recordAfter ? kk.recordAfter : "load"),
        userTriggeredOnInput: ak = !1,
        collectFonts: pk = !1,
        inlineImages: zk = !1,
        plugins: Fk,
        keepIframeSrcFn: Hk = () => !1,
        ignoreCSSAttributes: Zk = new Set([]),
        errorHandler: tk
      } = kk;
      sw = tk;
      const Xk = !qk || window.parent === window;
      let xk = !1;
      if (!Xk) try {
        window.parent.document && (xk = !1)
      } catch (ek) {
        xk = !0
      }
      if (Xk && !Rk) throw new Error("emit function is required");
      if (!Xk && !xk) return () => {};
      void 0 !== dk && void 0 === Bk.mousemove && (Bk.mousemove = dk), zT.reset();
      const Jk = !0 === Ak ? {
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
        } : void 0 !== Ck ? Ck : {
          password: !0
        },
        Nk = cR(Ek);
      let vk;
      Gw();
      let fk = 0;
      const ik = kk => {
        for (const Rk of Fk || []) Rk.eventProcessor && (kk = Rk.eventProcessor(kk));
        return bk && !xk && (kk = bk(kk)), kk
      };
      nT = (kk, Yk) => {
        var Qk;
        const wk = kk;
        if (wk.timestamp = eQ(), !(null == (Qk = Pw[0]) ? void 0 : Qk.isFrozen()) || wk.type === Fw.FullSnapshot || wk.type === Fw.IncrementalSnapshot && wk.data.source === Hw.Mutation || Pw.forEach((kk => kk.unfreeze())), Xk) null == Rk || Rk(ik(wk), Yk);
        else if (xk) {
          const kk = {
            type: "rrweb",
            event: ik(wk),
            origin: window.location.origin,
            isCheckout: Yk
          };
          window.parent.postMessage(kk, "*")
        }
        if (wk.type === Fw.FullSnapshot) vk = wk, fk = 0;
        else if (wk.type === Fw.IncrementalSnapshot) {
          if (wk.data.source === Hw.Mutation && wk.data.isAttachIframe) return;
          fk++;
          const kk = rk && fk >= rk,
            Rk = jk && wk.timestamp - vk.timestamp > jk;
          (kk || Rk) && KT(!0)
        }
      };
      const Vk = kk => {
          nT({
            type: Fw.IncrementalSnapshot,
            data: {
              source: Hw.Mutation,
              ...kk
            }
          })
        },
        sk = kk => nT({
          type: Fw.IncrementalSnapshot,
          data: {
            source: Hw.Scroll,
            ...kk
          }
        }),
        uk = kk => nT({
          type: Fw.IncrementalSnapshot,
          data: {
            source: Hw.CanvasMutation,
            ...kk
          }
        }),
        Pk = new ST({
          mutationCb: Vk,
          adoptedStyleSheetCb: kk => nT({
            type: Fw.IncrementalSnapshot,
            data: {
              source: Hw.AdoptedStyleSheet,
              ...kk
            }
          })
        }),
        mk = new wT({
          mirror: zT,
          mutationCb: Vk,
          stylesheetManager: Pk,
          recordCrossOriginIframes: qk,
          wrappedEmit: nT
        });
      for (const Kk of Fk || []) Kk.getMirror && Kk.getMirror({
        nodeMirror: zT,
        crossOriginIframeMirror: mk.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: mk.crossOriginIframeStyleMirror
      });
      const hk = new qT;
      aT = new lT({
        recordCanvas: Sk,
        mutationCb: uk,
        win: window,
        blockClass: Yk,
        blockSelector: Qk,
        mirror: zT,
        sampling: Bk.canvas,
        dataURLOptions: Ik
      });
      const gk = new TT({
        mutationCb: Vk,
        scrollCb: sk,
        bypassOptions: {
          blockClass: Yk,
          blockSelector: Qk,
          maskTextClass: ck,
          maskTextSelector: yk,
          inlineStylesheet: Uk,
          maskInputOptions: Jk,
          dataURLOptions: Ik,
          maskTextFn: Lk,
          maskInputFn: Gk,
          recordCanvas: Sk,
          inlineImages: zk,
          sampling: Bk,
          slimDOMOptions: Nk,
          iframeManager: mk,
          stylesheetManager: Pk,
          canvasManager: aT,
          keepIframeSrcFn: Hk,
          processedNodeManager: hk
        },
        mirror: zT
      });
      KT = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!lk) return;
        nT({
          type: Fw.Meta,
          data: {
            href: window.location.href,
            width: ww(),
            height: Qw()
          }
        }, kk), Pk.reset(), gk.init(), Pw.forEach((kk => kk.lock()));
        const Rk = function(kk, Rk) {
          const {
            mirror: jk = new Kk,
            blockClass: rk = "rr-block",
            blockSelector: Yk = null,
            maskTextClass: Qk = "rr-mask",
            maskTextSelector: wk = null,
            inlineStylesheet: Tk = !0,
            inlineImages: ck = !1,
            recordCanvas: yk = !1,
            maskAllInputs: Uk = !1,
            maskTextFn: Ak,
            maskInputFn: Ck,
            slimDOM: Ek = !1,
            dataURLOptions: Gk,
            preserveWhiteSpace: Lk,
            onSerialize: Dk,
            onIframeLoad: bk,
            iframeLoadTimeout: Bk,
            onStylesheetLoad: Ik,
            stylesheetLoadTimeout: dk,
            keepIframeSrcFn: lk = () => !1
          } = Rk;
          return yR(kk, {
            doc: kk,
            mirror: jk,
            blockClass: rk,
            blockSelector: Yk,
            maskTextClass: Qk,
            maskTextSelector: wk,
            skipChild: !1,
            inlineStylesheet: Tk,
            maskInputOptions: !0 === Uk ? {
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
            } : !1 === Uk ? {
              password: !0
            } : Uk,
            maskTextFn: Ak,
            maskInputFn: Ck,
            slimDOMOptions: cR(Ek),
            dataURLOptions: Gk,
            inlineImages: ck,
            recordCanvas: yk,
            preserveWhiteSpace: Lk,
            onSerialize: Dk,
            onIframeLoad: bk,
            iframeLoadTimeout: Bk,
            onStylesheetLoad: Ik,
            stylesheetLoadTimeout: dk,
            keepIframeSrcFn: lk,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: zT,
          blockClass: Yk,
          blockSelector: Qk,
          maskTextClass: ck,
          maskTextSelector: yk,
          inlineStylesheet: Uk,
          maskAllInputs: Jk,
          maskTextFn: Lk,
          maskInputFn: Gk,
          slimDOM: Nk,
          dataURLOptions: Ik,
          recordCanvas: Sk,
          inlineImages: zk,
          onSerialize: kk => {
            bw(kk, zT) && mk.addIframe(kk), Bw(kk, zT) && Pk.trackLinkElement(kk), dw(kk) && gk.addShadowRoot(OQ.shadowRoot(kk), document)
          },
          onIframeLoad: (kk, Rk) => {
            mk.attachIframe(kk, Rk), gk.observeAttachShadow(kk)
          },
          onStylesheetLoad: (kk, Rk) => {
            Pk.attachLinkElement(kk, Rk)
          },
          keepIframeSrcFn: Hk
        });
        if (!Rk) return console.warn("Failed to snapshot the document");
        nT({
          type: Fw.FullSnapshot,
          data: {
            node: Rk,
            initialOffset: Yw(window)
          }
        }, kk), Pw.forEach((kk => kk.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Pk.adoptStyleSheets(document.adoptedStyleSheets, zT.getId(document))
      };
      try {
        const kk = [],
          Rk = kk => {
            var Rk;
            return uw(jT)({
              mutationCb: Vk,
              mousemoveCb: (kk, Rk) => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Rk,
                  positions: kk
                }
              }),
              mouseInteractionCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.MouseInteraction,
                  ...kk
                }
              }),
              scrollCb: sk,
              viewportResizeCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.ViewportResize,
                  ...kk
                }
              }),
              inputCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.Input,
                  ...kk
                }
              }),
              mediaInteractionCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.MediaInteraction,
                  ...kk
                }
              }),
              styleSheetRuleCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.StyleSheetRule,
                  ...kk
                }
              }),
              styleDeclarationCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.StyleDeclaration,
                  ...kk
                }
              }),
              canvasMutationCb: uk,
              fontCb: kk => nT({
                type: Fw.IncrementalSnapshot,
                data: {
                  source: Hw.Font,
                  ...kk
                }
              }),
              selectionCb: kk => {
                nT({
                  type: Fw.IncrementalSnapshot,
                  data: {
                    source: Hw.Selection,
                    ...kk
                  }
                })
              },
              customElementCb: kk => {
                nT({
                  type: Fw.IncrementalSnapshot,
                  data: {
                    source: Hw.CustomElement,
                    ...kk
                  }
                })
              },
              blockClass: Yk,
              ignoreClass: wk,
              ignoreSelector: Tk,
              maskTextClass: ck,
              maskTextSelector: yk,
              maskInputOptions: Jk,
              inlineStylesheet: Uk,
              sampling: Bk,
              recordDOM: lk,
              recordCanvas: Sk,
              inlineImages: zk,
              userTriggeredOnInput: ak,
              collectFonts: pk,
              doc: kk,
              maskInputFn: Gk,
              maskTextFn: Lk,
              keepIframeSrcFn: Hk,
              blockSelector: Qk,
              slimDOMOptions: Nk,
              dataURLOptions: Ik,
              mirror: zT,
              iframeManager: mk,
              stylesheetManager: Pk,
              shadowDomManager: gk,
              processedNodeManager: hk,
              canvasManager: aT,
              ignoreCSSAttributes: Zk,
              plugins: (null == (Rk = null == Fk ? void 0 : Fk.filter((kk => kk.observer))) ? void 0 : Rk.map((kk => ({
                observer: kk.observer,
                options: kk.options,
                callback: Rk => nT({
                  type: Fw.Plugin,
                  data: {
                    plugin: kk.name,
                    payload: Rk
                  }
                })
              })))) || []
            }, Dk)
          };
        mk.addLoadListener((jk => {
          try {
            kk.push(Rk(jk.contentDocument))
          } catch (rk) {
            console.warn(rk)
          }
        }));
        const jk = () => {
          KT(), kk.push(Rk(document)), pT = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? jk() : (kk.push(MQ("DOMContentLoaded", (() => {
          nT({
            type: Fw.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === nk && jk()
        }))), kk.push(MQ("load", (() => {
          nT({
            type: Fw.Load,
            data: {}
          }), "load" === nk && jk()
        }), window))), () => {
          kk.forEach((kk => {
            try {
              kk()
            } catch (Rk) {
              String(Rk).toLowerCase().includes("cross-origin") || console.warn(Rk)
            }
          })), hk.destroy(), pT = !1, sw = void 0
        }
      } catch (Wk) {
        console.warn(Wk)
      }
    }

    function HT() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Rk.documentElement.style && !0 !== kk.__forceSmoothScrollPolyfill__) return;
      const jk = kk.HTMLElement || kk.Element,
        rk = {
          scroll: kk.scroll || kk.scrollTo,
          scrollBy: kk.scrollBy,
          elementScroll: jk.prototype.scroll || Tk,
          scrollIntoView: jk.prototype.scrollIntoView
        },
        Yk = kk.performance && kk.performance.now ? kk.performance.now.bind(kk.performance) : Date.now;
      const Qk = (wk = kk.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(wk) ? 1 : 0);
      var wk;

      function Tk(kk, Rk) {
        this.scrollLeft = kk, this.scrollTop = Rk
      }

      function ck(kk) {
        if (null === kk || "object" !== typeof kk || void 0 === kk.behavior || "auto" === kk.behavior || "instant" === kk.behavior) return !0;
        if ("object" === typeof kk && "smooth" === kk.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + kk.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function yk(kk, Rk) {
        return "Y" === Rk ? kk.clientHeight + Qk < kk.scrollHeight : "X" === Rk ? kk.clientWidth + Qk < kk.scrollWidth : void 0
      }

      function Uk(Rk, jk) {
        const rk = kk.getComputedStyle(Rk, null)["overflow" + jk];
        return "auto" === rk || "scroll" === rk
      }

      function Ak(kk) {
        const Rk = yk(kk, "Y") && Uk(kk, "Y"),
          jk = yk(kk, "X") && Uk(kk, "X");
        return Rk || jk
      }

      function Ck(Rk) {
        let jk, rk, Qk, wk = (Yk() - Rk.startTime) / 468;
        var Tk;
        wk = wk > 1 ? 1 : wk, Tk = wk, jk = .5 * (1 - Math.cos(Math.PI * Tk)), rk = Rk.startX + (Rk.x - Rk.startX) * jk, Qk = Rk.startY + (Rk.y - Rk.startY) * jk, Rk.method.call(Rk.scrollable, rk, Qk), rk === Rk.x && Qk === Rk.y || kk.requestAnimationFrame(Ck.bind(kk, Rk))
      }

      function Ek(jk, Qk, wk) {
        let ck, yk, Uk, Ak;
        const Ek = Yk();
        jk === Rk.body ? (ck = kk, yk = kk.scrollX || kk.pageXOffset, Uk = kk.scrollY || kk.pageYOffset, Ak = rk.scroll) : (ck = jk, yk = jk.scrollLeft, Uk = jk.scrollTop, Ak = Tk), Ck({
          scrollable: ck,
          method: Ak,
          startTime: Ek,
          startX: yk,
          startY: Uk,
          x: Qk,
          y: wk
        })
      }
      kk.scroll = kk.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== ck(arguments[0]) ? Ek.call(kk, Rk.body, void 0 !== arguments[0].left ? ~~arguments[0].left : kk.scrollX || kk.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : kk.scrollY || kk.pageYOffset) : rk.scroll.call(kk, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : kk.scrollX || kk.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : kk.scrollY || kk.pageYOffset))
      }, kk.scrollBy = function() {
        void 0 !== arguments[0] && (ck(arguments[0]) ? rk.scrollBy.call(kk, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Ek.call(kk, Rk.body, ~~arguments[0].left + (kk.scrollX || kk.pageXOffset), ~~arguments[0].top + (kk.scrollY || kk.pageYOffset)))
      }, jk.prototype.scroll = jk.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === ck(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void rk.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const kk = arguments[0].left,
          Rk = arguments[0].top;
        Ek.call(this, this, "undefined" === typeof kk ? this.scrollLeft : ~~kk, "undefined" === typeof Rk ? this.scrollTop : ~~Rk)
      }, jk.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== ck(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : rk.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, jk.prototype.scrollIntoView = function() {
        if (!0 === ck(arguments[0])) return void rk.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const jk = function(kk) {
            for (; kk !== Rk.body && !1 === Ak(kk);) kk = kk.parentNode || kk.host;
            return kk
          }(this),
          Yk = jk.getBoundingClientRect(),
          Qk = this.getBoundingClientRect();
        jk !== Rk.body ? (Ek.call(this, jk, jk.scrollLeft + Qk.left - Yk.left, jk.scrollTop + Qk.top - Yk.top), "fixed" !== kk.getComputedStyle(jk).position && kk.scrollBy({
          left: Yk.left,
          top: Yk.top,
          behavior: "smooth"
        })) : kk.scrollBy({
          left: Qk.left,
          top: Qk.top,
          behavior: "smooth"
        })
      }
    }
    FT.addCustomEvent = (kk, Rk) => {
      if (!pT) throw new Error("please add custom event after start recording");
      nT({
        type: Fw.Custom,
        data: {
          tag: kk,
          payload: Rk
        }
      })
    }, FT.freezePage = () => {
      Pw.forEach((kk => kk.freeze()))
    }, FT.takeFullSnapshot = kk => {
      if (!pT) throw new Error("please take full snapshot after start recording");
      KT(kk)
    }, FT.mirror = zT;
    class ZT {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Rk = arguments.length > 1 ? arguments[1] : void 0;
        Qk(this, "timeOffset", 0), Qk(this, "speed"), Qk(this, "actions"), Qk(this, "raf", null), Qk(this, "lastTimestamp"), this.actions = kk, this.speed = Rk.speed
      }
      addAction(kk) {
        const Rk = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= kk.delay) this.actions.push(kk);
        else {
          const Rk = this.findActionIndex(kk);
          this.actions.splice(Rk, 0, kk)
        }
        Rk && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Rk = 0,
          jk = this.actions.length - 1;
        for (; Rk <= jk;) {
          const rk = Math.floor((Rk + jk) / 2);
          if (this.actions[rk].delay < kk.delay) Rk = rk + 1;
          else {
            if (!(this.actions[rk].delay > kk.delay)) return rk + 1;
            jk = rk - 1
          }
        }
        return Rk
      }
    }

    function oT(kk, Rk) {
      if (kk.type === Fw.IncrementalSnapshot && kk.data.source === Hw.MouseMove && kk.data.positions && kk.data.positions.length) {
        const jk = kk.data.positions[0].timeOffset,
          rk = kk.timestamp + jk;
        return kk.delay = rk - Rk, rk - Rk
      }
      return kk.delay = kk.timestamp - Rk, kk.delay
    }

    function tT(kk, Rk) {
      var jk = "function" == typeof Symbol && kk[Symbol.iterator];
      if (!jk) return kk;
      var rk, Yk, Qk = jk.call(kk),
        wk = [];
      try {
        for (;
          (void 0 === Rk || Rk-- > 0) && !(rk = Qk.next()).done;) wk.push(rk.value)
      } catch (Tk) {
        Yk = {
          error: Tk
        }
      } finally {
        try {
          rk && !rk.done && (jk = Qk.return) && jk.call(Qk)
        } finally {
          if (Yk) throw Yk.error
        }
      }
      return wk
    }
    var XT, xT;
    (xT = XT || (XT = {}))[xT.NotStarted = 0] = "NotStarted", xT[xT.Running = 1] = "Running", xT[xT.Stopped = 2] = "Stopped";
    var JT = {
      type: "xstate.init"
    };

    function NT(kk) {
      return void 0 === kk ? [] : [].concat(kk)
    }

    function vT(kk) {
      return {
        type: "xstate.assign",
        assignment: kk
      }
    }

    function fT(kk, Rk) {
      return "string" == typeof(kk = "string" == typeof kk && Rk && Rk[kk] ? Rk[kk] : kk) ? {
        type: kk
      } : "function" == typeof kk ? {
        type: kk.name,
        exec: kk
      } : kk
    }

    function iT(kk) {
      return function(Rk) {
        return kk === Rk
      }
    }

    function VT(kk) {
      return "string" == typeof kk ? {
        type: kk
      } : kk
    }

    function sT(kk, Rk) {
      return {
        value: kk,
        context: Rk,
        actions: [],
        changed: !1,
        matches: iT(kk)
      }
    }

    function uT(kk, Rk, jk) {
      var rk = Rk,
        Yk = !1;
      return [kk.filter((function(kk) {
        if ("xstate.assign" === kk.type) {
          Yk = !0;
          var Rk = Object.assign({}, rk);
          return "function" == typeof kk.assignment ? Rk = kk.assignment(rk, jk) : Object.keys(kk.assignment).forEach((function(Yk) {
            Rk[Yk] = "function" == typeof kk.assignment[Yk] ? kk.assignment[Yk](rk, jk) : kk.assignment[Yk]
          })), rk = Rk, !1
        }
        return !0
      })), rk, Yk]
    }

    function PT(kk, Rk) {
      void 0 === Rk && (Rk = {});
      var jk = tT(uT(NT(kk.states[kk.initial].entry).map((function(kk) {
          return fT(kk, Rk.actions)
        })), kk.context, JT), 2),
        rk = jk[0],
        Yk = jk[1],
        Qk = {
          config: kk,
          _options: Rk,
          initialState: {
            value: kk.initial,
            actions: rk,
            context: Yk,
            matches: iT(kk.initial)
          },
          transition: function(Rk, jk) {
            var rk, Yk, wk = "string" == typeof Rk ? {
                value: Rk,
                context: kk.context
              } : Rk,
              Tk = wk.value,
              ck = wk.context,
              yk = VT(jk),
              Uk = kk.states[Tk];
            if (Uk.on) {
              var Ak = NT(Uk.on[yk.type]);
              try {
                for (var Ck = function(kk) {
                    var Rk = "function" == typeof Symbol && Symbol.iterator,
                      jk = Rk && kk[Rk],
                      rk = 0;
                    if (jk) return jk.call(kk);
                    if (kk && "number" == typeof kk.length) return {
                      next: function() {
                        return kk && rk >= kk.length && (kk = void 0), {
                          value: kk && kk[rk++],
                          done: !kk
                        }
                      }
                    };
                    throw new TypeError(Rk ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Ak), Ek = Ck.next(); !Ek.done; Ek = Ck.next()) {
                  var Gk = Ek.value;
                  if (void 0 === Gk) return sT(Tk, ck);
                  var Lk = "string" == typeof Gk ? {
                      target: Gk
                    } : Gk,
                    Dk = Lk.target,
                    bk = Lk.actions,
                    Bk = void 0 === bk ? [] : bk,
                    Ik = Lk.cond,
                    dk = void 0 === Ik ? function() {
                      return !0
                    } : Ik,
                    lk = void 0 === Dk,
                    Sk = null != Dk ? Dk : Tk,
                    qk = kk.states[Sk];
                  if (dk(ck, yk)) {
                    var nk = tT(uT((lk ? NT(Bk) : [].concat(Uk.exit, Bk, qk.entry).filter((function(kk) {
                        return kk
                      }))).map((function(kk) {
                        return fT(kk, Qk._options.actions)
                      })), ck, yk), 3),
                      Kk = nk[0],
                      ak = nk[1],
                      pk = nk[2],
                      zk = null != Dk ? Dk : Tk;
                    return {
                      value: zk,
                      context: ak,
                      actions: Kk,
                      changed: Dk !== Tk || Kk.length > 0 || pk,
                      matches: iT(zk)
                    }
                  }
                }
              } catch (xT) {
                rk = {
                  error: xT
                }
              } finally {
                try {
                  Ek && !Ek.done && (Yk = Ck.return) && Yk.call(Ck)
                } finally {
                  if (rk) throw rk.error
                }
              }
            }
            return sT(Tk, ck)
          }
        };
      return Qk
    }
    var mT = function(kk, Rk) {
      return kk.actions.forEach((function(jk) {
        var rk = jk.exec;
        return rk && rk(kk.context, Rk)
      }))
    };

    function hT(kk) {
      var Rk = kk.initialState,
        jk = XT.NotStarted,
        rk = new Set,
        Yk = {
          _machine: kk,
          send: function(Yk) {
            jk === XT.Running && (Rk = kk.transition(Rk, Yk), mT(Rk, VT(Yk)), rk.forEach((function(kk) {
              return kk(Rk)
            })))
          },
          subscribe: function(kk) {
            return rk.add(kk), kk(Rk), {
              unsubscribe: function() {
                return rk.delete(kk)
              }
            }
          },
          start: function(rk) {
            if (rk) {
              var Qk = "object" == typeof rk ? rk : {
                context: kk.config.context,
                value: rk
              };
              Rk = {
                value: Qk.value,
                actions: [],
                context: Qk.context,
                matches: iT(Qk.value)
              }
            }
            return jk = XT.Running, mT(Rk, JT), Yk
          },
          stop: function() {
            return jk = XT.Stopped, rk.clear(), Yk
          },
          get state() {
            return Rk
          },
          get status() {
            return jk
          }
        };
      return Yk
    }

    function gT(kk, Rk) {
      let {
        getCastFn: jk,
        applyEventsSynchronously: rk,
        emitter: Yk
      } = Rk;
      return hT(PT({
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
          castEvent: vT({
            lastPlayedEvent: (kk, Rk) => "CAST_EVENT" === Rk.type ? Rk.payload.event : kk.lastPlayedEvent
          }),
          recordTimeOffset: vT(((kk, Rk) => {
            let jk = kk.timeOffset;
            return "payload" in Rk && "timeOffset" in Rk.payload && (jk = Rk.payload.timeOffset), {
              ...kk,
              timeOffset: jk,
              baselineTime: kk.events[0].timestamp + jk
            }
          })),
          play(kk) {
            var Rk;
            const {
              timer: Qk,
              events: wk,
              baselineTime: Tk,
              lastPlayedEvent: ck
            } = kk;
            Qk.clear();
            for (const jk of wk) oT(jk, Tk);
            const yk = function(kk, Rk) {
              for (let jk = kk.length - 1; jk >= 0; jk--) {
                const rk = kk[jk];
                if (rk.type === Fw.Meta && rk.timestamp <= Rk) return kk.slice(jk)
              }
              return kk
            }(wk, Tk);
            let Uk = null == ck ? void 0 : ck.timestamp;
            (null == ck ? void 0 : ck.type) === Fw.IncrementalSnapshot && ck.data.source === Hw.MouseMove && (Uk = ck.timestamp + (null == (Rk = ck.data.positions[0]) ? void 0 : Rk.timeOffset)), Tk < (Uk || 0) && Yk.emit(xw.PlayBack);
            const Ak = new Array;
            for (const rk of yk)
              if (!(Uk && Uk < Tk && (rk.timestamp <= Uk || rk === ck)))
                if (rk.timestamp < Tk) Ak.push(rk);
                else {
                  const kk = jk(rk, !1);
                  Qk.addAction({
                    doAction: () => {
                      kk()
                    },
                    delay: rk.delay
                  })
                } rk(Ak), Yk.emit(xw.Flush), Qk.start()
          },
          pause(kk) {
            kk.timer.clear()
          },
          resetLastPlayedEvent: vT((kk => ({
            ...kk,
            lastPlayedEvent: null
          }))),
          startLive: vT({
            baselineTime: (kk, Rk) => (kk.timer.start(), "TO_LIVE" === Rk.type && Rk.payload.baselineTime ? Rk.payload.baselineTime : Date.now())
          }),
          addEvent: vT(((kk, Rk) => {
            const {
              baselineTime: rk,
              timer: Yk,
              events: Qk
            } = kk;
            if ("ADD_EVENT" === Rk.type) {
              const {
                event: kk
              } = Rk.payload;
              oT(kk, rk);
              let wk = Qk.length - 1;
              if (!Qk[wk] || Qk[wk].timestamp <= kk.timestamp) Qk.push(kk);
              else {
                let Rk = -1,
                  jk = 0;
                for (; jk <= wk;) {
                  const Rk = Math.floor((jk + wk) / 2);
                  Qk[Rk].timestamp <= kk.timestamp ? jk = Rk + 1 : wk = Rk - 1
                } - 1 === Rk && (Rk = jk), Qk.splice(Rk, 0, kk)
              }
              const Tk = kk.timestamp < rk,
                ck = jk(kk, Tk);
              Tk ? ck() : Yk.isActive() && Yk.addAction({
                doAction: () => {
                  ck()
                },
                delay: kk.delay
              })
            }
            return {
              ...kk,
              events: Qk
            }
          }))
        }
      }))
    }
    const eT = new Map;

    function WT(kk, Rk) {
      let jk = eT.get(kk);
      return jk || (jk = new Map, eT.set(kk, jk)), jk.has(Rk) || jk.set(Rk, []), jk.get(Rk)
    }

    function OT(kk, Rk, jk) {
      return async rk => {
        if (rk && "object" === typeof rk && "rr_type" in rk) {
          if (jk && (jk.isUnchanged = !1), "ImageBitmap" === rk.rr_type && "args" in rk) {
            const Yk = await OT(kk, Rk, jk)(rk.args);
            return await createImageBitmap.apply(null, Yk)
          }
          if ("index" in rk) {
            if (jk || null === Rk) return rk;
            const {
              rr_type: kk,
              index: Yk
            } = rk;
            return WT(Rk, kk)[Yk]
          }
          if ("args" in rk) {
            const {
              rr_type: Yk,
              args: Qk
            } = rk;
            return new(0, window[Yk])(...await Promise.all(Qk.map(OT(kk, Rk, jk))))
          }
          if ("base64" in rk) return function(kk) {
            var Rk, jk, rk, Yk, Qk, wk = .75 * kk.length,
              Tk = kk.length,
              ck = 0;
            "=" === kk[kk.length - 1] && (wk--, "=" === kk[kk.length - 2] && wk--);
            var yk = new ArrayBuffer(wk),
              Uk = new Uint8Array(yk);
            for (Rk = 0; Rk < Tk; Rk += 4) jk = yT[kk.charCodeAt(Rk)], rk = yT[kk.charCodeAt(Rk + 1)], Yk = yT[kk.charCodeAt(Rk + 2)], Qk = yT[kk.charCodeAt(Rk + 3)], Uk[ck++] = jk << 2 | rk >> 4, Uk[ck++] = (15 & rk) << 4 | Yk >> 2, Uk[ck++] = (3 & Yk) << 6 | 63 & Qk;
            return yk
          }(rk.base64);
          if ("src" in rk) {
            const Rk = kk.get(rk.src);
            if (Rk) return Rk;
            {
              const Rk = new Image;
              return Rk.src = rk.src, kk.set(rk.src, Rk), Rk
            }
          }
          if ("data" in rk && "Blob" === rk.rr_type) {
            const Yk = await Promise.all(rk.data.map(OT(kk, Rk, jk)));
            return new Blob(Yk, {
              type: rk.type
            })
          }
        } else if (Array.isArray(rk)) {
          return await Promise.all(rk.map(OT(kk, Rk, jk)))
        }
        return rk
      }
    }
    const MT = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function kc(kk) {
      let {
        mutation: Rk,
        target: jk,
        type: rk,
        imageMap: Yk,
        errorHandler: Qk
      } = kk;
      try {
        const kk = function(kk, Rk) {
          try {
            return Rk === tw.WebGL ? kk.getContext("webgl") || kk.getContext("experimental-webgl") : kk.getContext("webgl2")
          } catch (jk) {
            return null
          }
        }(jk, rk);
        if (!kk) return;
        if (Rk.setter) return void(kk[Rk.property] = Rk.args[0]);
        const Qk = kk[Rk.property],
          wk = await Promise.all(Rk.args.map(OT(Yk, kk)));
        ! function(kk, Rk) {
          if (!(null == Rk ? void 0 : Rk.constructor)) return;
          const {
            name: jk
          } = Rk.constructor;
          if (!MT.includes(jk)) return;
          const rk = WT(kk, jk);
          rk.includes(Rk) || rk.push(Rk)
        }(kk, Qk.apply(kk, wk))
      } catch (wk) {
        Qk(Rk, wk)
      }
    }
    async function Rc(kk) {
      let {
        event: Rk,
        mutation: jk,
        target: rk,
        imageMap: Yk,
        canvasEventMap: Qk,
        errorHandler: wk
      } = kk;
      try {
        const kk = Qk.get(Rk) || jk,
          Tk = "commands" in kk ? kk.commands : [kk];
        if ([tw.WebGL, tw.WebGL2].includes(jk.type)) {
          for (let kk = 0; kk < Tk.length; kk++) {
            const Rk = Tk[kk];
            await kc({
              mutation: Rk,
              type: jk.type,
              target: rk,
              imageMap: Yk,
              errorHandler: wk
            })
          }
          return
        }
        await async function(kk) {
          let {
            event: Rk,
            mutations: jk,
            target: rk,
            imageMap: Yk,
            errorHandler: Qk
          } = kk;
          const wk = rk.getContext("2d");
          if (!wk) return void Qk(jk[0], new Error("Canvas context is null"));
          const Tk = jk.map((async kk => Promise.all(kk.args.map(OT(Yk, wk)))));
          (await Promise.all(Tk)).forEach(((kk, rk) => {
            const Tk = jk[rk];
            try {
              if (Tk.setter) return void(wk[Tk.property] = Tk.args[0]);
              const jk = wk[Tk.property];
              "drawImage" === Tk.property && "string" === typeof Tk.args[0] ? (Yk.get(Rk), jk.apply(wk, Tk.args)) : jk.apply(wk, kk)
            } catch (ck) {
              Qk(Tk, ck)
            }
          }))
        }({
          event: Rk,
          mutations: Tk,
          target: rk,
          imageMap: Yk,
          errorHandler: wk
        })
      } catch (Tk) {
        wk(jk, Tk)
      }
    }
    class jc {
      constructor(kk) {
        Qk(this, "mediaMap", new Map), Qk(this, "warn"), Qk(this, "service"), Qk(this, "speedService"), Qk(this, "emitter"), Qk(this, "getCurrentTime"), Qk(this, "metadataCallbackMap", new Map), this.warn = kk.warn, this.service = kk.service, this.speedService = kk.speedService, this.emitter = kk.emitter, this.getCurrentTime = kk.getCurrentTime, this.emitter.on(xw.Start, this.start.bind(this)), this.emitter.on(xw.SkipStart, this.start.bind(this)), this.emitter.on(xw.Pause, this.pause.bind(this)), this.emitter.on(xw.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Rk, jk) => {
          this.syncTargetWithState(jk), kk.pause && jk.pause()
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
          time: Rk,
          target: jk,
          mediaState: rk
        } = kk;
        if (rk.isPlaying) {
          const kk = (Rk - rk.lastInteractionTimeOffset) / 1e3 * rk.playbackRate,
            Yk = "duration" in jk && jk.duration;
          if (Number.isNaN(Yk)) return void this.waitForMetadata(jk);
          let Qk = rk.currentTimeAtLastInteraction + kk;
          jk.loop && !1 !== Yk && (Qk %= Yk), jk.currentTime = Qk
        } else jk.pause(), jk.currentTime = rk.currentTimeAtLastInteraction
      }
      waitForMetadata(kk) {
        if (this.metadataCallbackMap.has(kk)) return;
        if (!("addEventListener" in kk)) return;
        const Rk = () => {
          this.metadataCallbackMap.delete(kk);
          const Rk = this.mediaMap.get(kk);
          Rk && this.seekTo({
            time: this.getCurrentTime(),
            target: kk,
            mediaState: Rk
          })
        };
        this.metadataCallbackMap.set(kk, Rk), kk.addEventListener("loadedmetadata", Rk, {
          once: !0
        })
      }
      getMediaStateFromMutation(kk) {
        let {
          target: Rk,
          timeOffset: jk,
          mutation: rk
        } = kk;
        const Yk = this.mediaMap.get(Rk),
          {
            type: Qk,
            playbackRate: wk,
            currentTime: Tk,
            muted: ck,
            volume: yk,
            loop: Uk
          } = rk;
        return {
          isPlaying: Qk === Xw.Play || Qk !== Xw.Pause && ((null == Yk ? void 0 : Yk.isPlaying) || null !== Rk.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Tk ?? (null == Yk ? void 0 : Yk.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: jk,
          playbackRate: wk ?? (null == Yk ? void 0 : Yk.playbackRate) ?? 1,
          volume: yk ?? (null == Yk ? void 0 : Yk.volume) ?? 1,
          muted: ck ?? (null == Yk ? void 0 : Yk.muted) ?? null === Rk.getAttribute("muted"),
          loop: Uk ?? (null == Yk ? void 0 : Yk.loop) ?? null === Rk.getAttribute("loop")
        }
      }
      syncTargetWithState(kk) {
        const Rk = this.mediaMap.get(kk);
        if (!Rk) return;
        const {
          muted: jk,
          loop: rk,
          volume: Yk,
          isPlaying: Qk
        } = Rk, wk = this.service.state.matches("paused"), Tk = Rk.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: kk,
            mediaState: Rk
          }), kk.volume !== Yk && (kk.volume = Yk), kk.muted = jk, kk.loop = rk, kk.playbackRate !== Tk && (kk.playbackRate = Tk), Qk && !wk ? kk.play() : kk.pause()
        } catch (ck) {
          this.warn(`Failed to replay media interactions: ${ck.message||ck}`)
        }
      }
      addMediaElements(kk, Rk, jk) {
        if (!["AUDIO", "VIDEO"].includes(kk.nodeName)) return;
        const rk = kk,
          Yk = jk.getMeta(rk);
        if (!Yk || !("attributes" in Yk)) return;
        const Qk = this.service.state.matches("paused"),
          wk = Yk.attributes;
        let Tk = !1;
        Tk = wk.rr_mediaState ? "played" === wk.rr_mediaState : null !== rk.getAttribute("autoplay"), Tk && Qk && rk.pause();
        let ck = 1;
        "number" === typeof wk.rr_mediaPlaybackRate && (ck = wk.rr_mediaPlaybackRate);
        let yk = !1;
        yk = "boolean" === typeof wk.rr_mediaMuted ? wk.rr_mediaMuted : null !== rk.getAttribute("muted");
        let Uk = !1;
        Uk = "boolean" === typeof wk.rr_mediaLoop ? wk.rr_mediaLoop : null !== rk.getAttribute("loop");
        let Ak = 1;
        "number" === typeof wk.rr_mediaVolume && (Ak = wk.rr_mediaVolume);
        let Ck = 0;
        "number" === typeof wk.rr_mediaCurrentTime && (Ck = wk.rr_mediaCurrentTime), this.mediaMap.set(rk, {
          isPlaying: Tk,
          currentTimeAtLastInteraction: Ck,
          lastInteractionTimeOffset: Rk,
          playbackRate: ck,
          volume: Ak,
          muted: yk,
          loop: Uk
        }), this.syncTargetWithState(rk)
      }
      mediaMutation(kk) {
        let {
          target: Rk,
          timeOffset: jk,
          mutation: rk
        } = kk;
        this.mediaMap.set(Rk, this.getMediaStateFromMutation({
          target: Rk,
          timeOffset: jk,
          mutation: rk
        })), this.syncTargetWithState(Rk)
      }
      isSupportedMediaElement(kk) {
        return ["AUDIO", "VIDEO"].includes(kk.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function rc(kk, Rk) {
      if ("DIALOG" !== kk.nodeName || kk instanceof RQ) return;
      const jk = kk,
        rk = jk.open,
        Yk = rk && jk.matches("dialog:modal"),
        Qk = jk.getAttribute("rr_open_mode"),
        wk = "string" === typeof(null == Rk ? void 0 : Rk.attributes.open) || "string" === typeof jk.getAttribute("open"),
        Tk = "modal" === Qk;
      rk && !(Yk && "non-modal" === Qk || !Yk && Tk) || (jk.isConnected ? (rk && jk.close(), wk && (Tk ? jk.showModal() : jk.show())) : console.warn("dialog is not attached to the dom", jk))
    }

    function Yc(kk, Rk) {
      if ("DIALOG" !== kk.nodeName || kk instanceof RQ) return;
      const jk = kk;
      jk.isConnected ? null === Rk.attributes.open && (jk.removeAttribute("open"), jk.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", jk)
    }
    const Qc = function(kk) {
        return {
          all: kk = kk || new Map,
          on: function(Rk, jk) {
            var rk = kk.get(Rk);
            rk ? rk.push(jk) : kk.set(Rk, [jk])
          },
          off: function(Rk, jk) {
            var rk = kk.get(Rk);
            rk && (jk ? rk.splice(rk.indexOf(jk) >>> 0, 1) : kk.set(Rk, []))
          },
          emit: function(Rk, jk) {
            var rk = kk.get(Rk);
            rk && rk.slice().map((function(kk) {
              kk(jk)
            })), (rk = kk.get("*")) && rk.slice().map((function(kk) {
              kk(Rk, jk)
            }))
          }
        }
      },
      wc = "[replayer]",
      Tc = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function cc(kk) {
      return kk.type == Fw.IncrementalSnapshot && (kk.data.source == Hw.TouchMove || kk.data.source == Hw.MouseInteraction && kk.data.type == Zw.TouchStart)
    }
    class yc {
      constructor(kk, Rk) {
        var jk = this;
        if (Qk(this, "wrapper"), Qk(this, "iframe"), Qk(this, "UNSAFE_replayCanvas", !1), Qk(this, "service"), Qk(this, "speedService"), Qk(this, "config"), Qk(this, "usingVirtualDom", !1), Qk(this, "virtualDom", new qQ), Qk(this, "mouse"), Qk(this, "mouseTail", null), Qk(this, "tailPositions", []), Qk(this, "emitter", Qc()), Qk(this, "nextUserInteractionEvent"), Qk(this, "legacy_missingNodeRetryMap", {}), Qk(this, "cache", Oj()), Qk(this, "imageMap", new Map), Qk(this, "canvasEventMap", new Map), Qk(this, "mirror", ak()), Qk(this, "styleMirror", new nw), Qk(this, "mediaManager"), Qk(this, "firstFullSnapshot", null), Qk(this, "newDocumentQueue", []), Qk(this, "mousePos", null), Qk(this, "touchActive", null), Qk(this, "lastMouseDownEvent", null), Qk(this, "lastHoveredRootNode"), Qk(this, "lastSelectionData", null), Qk(this, "constructedStyleMutations", []), Qk(this, "adoptedStyleSheets", []), Qk(this, "handleResize", (kk => {
            this.iframe.style.display = "inherit";
            for (const Rk of [this.mouseTail, this.iframe]) Rk && (Rk.setAttribute("width", String(kk.width)), Rk.setAttribute("height", String(kk.height)))
          })), Qk(this, "applyEventsSynchronously", (kk => {
            for (const Rk of kk) {
              switch (Rk.type) {
                case Fw.DomContentLoaded:
                case Fw.Load:
                  continue;
                case Fw.FullSnapshot:
                case Fw.Meta:
                case Fw.Plugin:
                case Fw.IncrementalSnapshot:
              }
              this.getCastFn(Rk, !0)()
            }
          })), Qk(this, "getCastFn", (function(kk) {
            let Rk, rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (kk.type) {
              case Fw.DomContentLoaded:
              case Fw.Load:
                break;
              case Fw.Custom:
                Rk = () => {
                  jk.emitter.emit(xw.CustomEvent, kk)
                };
                break;
              case Fw.Meta:
                Rk = () => jk.emitter.emit(xw.Resize, {
                  width: kk.data.width,
                  height: kk.data.height
                });
                break;
              case Fw.FullSnapshot:
                Rk = () => {
                  var Rk;
                  if (jk.firstFullSnapshot) {
                    if (jk.firstFullSnapshot === kk) return void(jk.firstFullSnapshot = !0)
                  } else jk.firstFullSnapshot = !0;
                  jk.mediaManager.reset(), jk.styleMirror.reset(), jk.rebuildFullSnapshot(kk, rk), null == (Rk = jk.iframe.contentWindow) || Rk.scrollTo(kk.data.initialOffset)
                };
                break;
              case Fw.IncrementalSnapshot:
                Rk = () => {
                  if (jk.applyIncremental(kk, rk), !rk && (kk === jk.nextUserInteractionEvent && (jk.nextUserInteractionEvent = null, jk.backToNormal()), jk.config.skipInactive && !jk.nextUserInteractionEvent)) {
                    for (const Rk of jk.service.state.context.events)
                      if (!(Rk.timestamp <= kk.timestamp) && jk.isUserInteraction(Rk)) {
                        Rk.delay - kk.delay > jk.config.inactivePeriodThreshold * jk.speedService.state.context.timer.speed && (jk.nextUserInteractionEvent = Rk);
                        break
                      } if (jk.nextUserInteractionEvent) {
                      const Rk = jk.nextUserInteractionEvent.delay - kk.delay,
                        rk = {
                          speed: Math.min(Math.round(Rk / 5e3), jk.config.maxSpeed)
                        };
                      jk.speedService.send({
                        type: "FAST_FORWARD",
                        payload: rk
                      }), jk.emitter.emit(xw.SkipStart, rk)
                    }
                  }
                }
            }
            return () => {
              Rk && Rk();
              for (const Rk of jk.config.plugins || []) Rk.handler && Rk.handler(kk, rk, {
                replayer: jk
              });
              jk.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: kk
                }
              });
              const Yk = jk.service.state.context.events.length - 1;
              if (!jk.config.liveMode && kk === jk.service.state.context.events[Yk]) {
                const Rk = () => {
                  Yk < jk.service.state.context.events.length - 1 || (jk.backToNormal(), jk.service.send("END"), jk.emitter.emit(xw.Finish))
                };
                let rk = 50;
                kk.type === Fw.IncrementalSnapshot && kk.data.source === Hw.MouseMove && kk.data.positions.length && (rk += Math.max(0, -kk.data.positions[0].timeOffset)), setTimeout(Rk, rk)
              }
              jk.emitter.emit(xw.EventCast, kk)
            }
          })), !(null == Rk ? void 0 : Rk.liveMode) && kk.length < 2) throw new Error("Replayer need at least 2 events.");
        const rk = {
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
          mouseTail: Tc,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, rk, Rk), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(xw.Resize, this.handleResize), this.setupDom();
        for (const Qk of this.config.plugins || []) Qk.getMirror && Qk.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(xw.Flush, (() => {
          if (this.usingVirtualDom) {
            const jk = {
              mirror: this.mirror,
              applyCanvas: (kk, Rk, jk) => {
                Rc({
                  event: kk,
                  mutation: Rk,
                  target: jk,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (kk, Rk) => {
                kk.source === Hw.StyleSheetRule ? this.applyStyleSheetRule(kk, Rk) : kk.source === Hw.StyleDeclaration && this.applyStyleDeclaration(kk, Rk)
              },
              afterAppend: (kk, Rk) => {
                for (const jk of this.config.plugins || []) jk.onBuild && jk.onBuild(kk, {
                  id: Rk,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              BQ(this.iframe.contentDocument, this.virtualDom, jk, this.virtualDom.mirror)
            } catch (kk) {
              this.warn(kk)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const kk in this.legacy_missingNodeRetryMap) try {
                const Rk = this.legacy_missingNodeRetryMap[kk],
                  rk = dQ(Rk.node, this.mirror, this.virtualDom.mirror);
                BQ(rk, Rk.node, jk, this.virtualDom.mirror), Rk.node = rk
              } catch (Rk) {
                this.warn(Rk)
              }
            this.constructedStyleMutations.forEach((kk => {
              this.applyStyleSheetMutation(kk)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((kk => {
              this.applyAdoptedStyleSheet(kk)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [kk, Rk] = this.lastMouseDownEvent;
            kk.dispatchEvent(Rk)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(xw.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Yk = new ZT([], {
          speed: this.config.speed
        });
        this.service = gT({
          events: kk.map((kk => Rk && Rk.unpackFn ? Rk.unpackFn(kk) : kk)).sort(((kk, Rk) => kk.timestamp - Rk.timestamp)),
          timer: Yk,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((kk => {
          this.emitter.emit(xw.StateChange, {
            player: kk
          })
        })), this.speedService = hT(PT({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Yk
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
            setSpeed: (kk, Rk) => {
              "payload" in Rk && kk.timer.setSpeed(Rk.payload.speed)
            },
            recordSpeed: vT({
              normalSpeed: kk => kk.timer.speed
            }),
            restoreSpeed: kk => {
              kk.timer.setSpeed(kk.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((kk => {
          this.emitter.emit(xw.StateChange, {
            speed: kk
          })
        })), this.mediaManager = new jc({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const wk = this.service.state.context.events.find((kk => kk.type === Fw.Meta)),
          Tk = this.service.state.context.events.find((kk => kk.type === Fw.FullSnapshot));
        if (wk) {
          const {
            width: kk,
            height: Rk
          } = wk.data;
          setTimeout((() => {
            this.emitter.emit(xw.Resize, {
              width: kk,
              height: Rk
            })
          }), 0)
        }
        Tk && setTimeout((() => {
          var kk;
          this.firstFullSnapshot || (this.firstFullSnapshot = Tk, this.rebuildFullSnapshot(Tk), null == (kk = this.iframe.contentWindow) || kk.scrollTo(Tk.data.initialOffset))
        }), 1), this.service.state.context.events.find(cc) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(kk, Rk) {
        return this.emitter.on(kk, Rk), this
      }
      off(kk, Rk) {
        return this.emitter.off(kk, Rk), this
      }
      setConfig(kk) {
        Object.keys(kk).forEach((Rk => {
          kk[Rk], this.config[Rk] = kk[Rk]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof kk.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: kk.speed
          }
        }), "undefined" !== typeof kk.mouseTail && (!1 === kk.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const kk = this.service.state.context.events[0],
          Rk = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: kk.timestamp,
          endTime: Rk.timestamp,
          totalTime: Rk.timestamp - kk.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: kk,
          events: Rk
        } = this.service.state.context;
        return kk - Rk[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Rk, jk;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: kk
          }
        }), null == (jk = null == (Rk = this.iframe.contentDocument) ? void 0 : Rk.getElementsByTagName("html")[0]) || jk.classList.remove("rrweb-paused"), this.emitter.emit(xw.Start)
      }
      pause(kk) {
        var Rk, jk;
        void 0 === kk && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof kk && (this.play(kk), this.service.send({
          type: "PAUSE"
        })), null == (jk = null == (Rk = this.iframe.contentDocument) ? void 0 : Rk.getElementsByTagName("html")[0]) || jk.classList.add("rrweb-paused"), this.emitter.emit(xw.Pause)
      }
      resume() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(kk), this.emitter.emit(xw.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(xw.Destroy)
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
        const Rk = this.config.unpackFn ? this.config.unpackFn(kk) : kk;
        cc(Rk) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Rk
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
        this.cache = Oj()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(kk) {
          var Rk;
          if (!kk.root.isConnected) throw new Error(Mj);
          const jk = kk.root.ownerDocument.createElement("iframe");
          for (const [Yk, Qk] of Object.entries(kk.iframeAttributes || {})) "sandbox" !== Yk && jk.setAttribute(Yk, Qk);
          jk.setAttribute("sandbox", "allow-same-origin"), kk.root.appendChild(jk);
          const rk = jk.contentDocument;
          if (!rk || !jk.contentWindow) throw null == (Rk = jk.parentNode) || Rk.removeChild(jk), new Error(Mj);
          return kr.add(rk), jk
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (HT(this.iframe.contentWindow, this.iframe.contentDocument), Gw(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const jk = [],
          rk = new Set,
          Yk = (Rk, Yk) => {
            if ("DIALOG" === Rk.nodeName && rk.add(Rk), this.collectIframeAndAttachDocument(jk, Rk), this.mediaManager.isSupportedMediaElement(Rk)) {
              const {
                events: jk
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Rk, kk.timestamp - jk[0].timestamp, this.mirror)
            }
            for (const kk of this.config.plugins || []) kk.onBuild && kk.onBuild(Rk, {
              id: Yk,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Qr(kk.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Yk,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Yk(this.iframe.contentDocument, kk.data.node.id);
        for (const {
            mutationInQueue: Tk,
            builtNode: ck
          }
          of jk) this.attachDocumentToIframe(Tk, ck), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== Tk));
        const {
          documentElement: Qk,
          head: wk
        } = this.iframe.contentDocument;
        this.insertStyleRules(Qk, wk), rk.forEach((kk => rc(kk))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(xw.FullsnapshotRebuilded, kk), Rk || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(kk, Rk) {
        var jk;
        const rk = (Yk = this.config.blockClass, [`.${Yk} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Yk;
        if (this.config.pauseAnimation && rk.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), rk.length)
          if (this.usingVirtualDom) {
            const jk = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(jk, NQ(jk, this.virtualDom.unserializedId)), kk.insertBefore(jk, Rk), jk.rules.push({
              source: Hw.StyleSheetRule,
              adds: rk.map(((kk, Rk) => ({
                rule: kk,
                index: Rk
              })))
            })
          } else {
            const Yk = document.createElement("style");
            kk.insertBefore(Yk, Rk);
            for (let kk = 0; kk < rk.length; kk++) null == (jk = Yk.sheet) || jk.insertRule(rk[kk], kk)
          }
      }
      attachDocumentToIframe(kk, Rk) {
        const jk = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          rk = [],
          Yk = new Set,
          Qk = (kk, Qk) => {
            "DIALOG" === kk.nodeName && Yk.add(kk), this.collectIframeAndAttachDocument(rk, kk);
            const wk = jk.getMeta(kk);
            if ((null == wk ? void 0 : wk.type) === Jw.Element && "HTML" === (null == wk ? void 0 : wk.tagName.toUpperCase())) {
              const {
                documentElement: kk,
                head: jk
              } = Rk.contentDocument;
              this.insertStyleRules(kk, jk)
            }
            if (!this.usingVirtualDom)
              for (const Rk of this.config.plugins || []) Rk.onBuild && Rk.onBuild(kk, {
                id: Qk,
                replayer: this
              })
          };
        Yr(kk.node, {
          doc: Rk.contentDocument,
          mirror: jk,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Qk,
          cache: this.cache
        }), Qk(Rk.contentDocument, kk.node.id);
        for (const {
            mutationInQueue: wk,
            builtNode: Tk
          }
          of rk) this.attachDocumentToIframe(wk, Tk), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== wk));
        Yk.forEach((kk => rc(kk)))
      }
      collectIframeAndAttachDocument(kk, Rk) {
        if (bw(Rk, this.mirror)) {
          const jk = this.newDocumentQueue.find((kk => kk.parentId === this.mirror.getId(Rk)));
          jk && kk.push({
            mutationInQueue: jk,
            builtNode: Rk
          })
        }
      }
      waitForStylesheetLoad() {
        var kk;
        const Rk = null == (kk = this.iframe.contentDocument) ? void 0 : kk.head;
        if (Rk) {
          const kk = new Set;
          let jk, rk = this.service.state;
          const Yk = () => {
            rk = this.service.state
          };
          this.emitter.on(xw.Start, Yk), this.emitter.on(xw.Pause, Yk);
          const Qk = () => {
            this.emitter.off(xw.Start, Yk), this.emitter.off(xw.Pause, Yk)
          };
          Rk.querySelectorAll('link[rel="stylesheet"]').forEach((Rk => {
            Rk.sheet || (kk.add(Rk), Rk.addEventListener("load", (() => {
              kk.delete(Rk), 0 === kk.size && -1 !== jk && (rk.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(xw.LoadStylesheetEnd), jk && clearTimeout(jk), Qk())
            })))
          })), kk.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(xw.LoadStylesheetStart), jk = setTimeout((() => {
            rk.matches("playing") && this.play(this.getCurrentTime()), jk = -1, Qk()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const kk = [];
        for (const Rk of this.service.state.context.events)
          if (Rk.type === Fw.IncrementalSnapshot && Rk.data.source === Hw.CanvasMutation) {
            kk.push(this.deserializeAndPreloadCanvasEvents(Rk.data, Rk));
            ("commands" in Rk.data ? Rk.data.commands : [Rk.data]).forEach((kk => {
              this.preloadImages(kk, Rk)
            }))
          } return Promise.all(kk)
      }
      preloadImages(kk, Rk) {
        if ("drawImage" === kk.property && "string" === typeof kk.args[0] && !this.imageMap.has(Rk)) {
          const kk = document.createElement("canvas"),
            Rk = kk.getContext("2d"),
            jk = null == Rk ? void 0 : Rk.createImageData(kk.width, kk.height);
          null == Rk || Rk.putImageData(jk, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(kk, Rk) {
        if (!this.canvasEventMap.has(Rk)) {
          const jk = {
            isUnchanged: !0
          };
          if ("commands" in kk) {
            const rk = await Promise.all(kk.commands.map((async kk => {
              const Rk = await Promise.all(kk.args.map(OT(this.imageMap, null, jk)));
              return {
                ...kk,
                args: Rk
              }
            })));
            !1 === jk.isUnchanged && this.canvasEventMap.set(Rk, {
              ...kk,
              commands: rk
            })
          } else {
            const rk = await Promise.all(kk.args.map(OT(this.imageMap, null, jk)));
            !1 === jk.isUnchanged && this.canvasEventMap.set(Rk, {
              ...kk,
              args: rk
            })
          }
        }
      }
      applyIncremental(kk, Rk) {
        var jk, rk, Yk;
        const {
          data: Qk
        } = kk;
        switch (Qk.source) {
          case Hw.Mutation:
            try {
              this.applyMutation(Qk, Rk)
            } catch (wk) {
              this.warn(`Exception in mutation ${wk.message||wk}`, Qk)
            }
            break;
          case Hw.Drag:
          case Hw.TouchMove:
          case Hw.MouseMove:
            if (Rk) {
              const kk = Qk.positions[Qk.positions.length - 1];
              this.mousePos = {
                x: kk.x,
                y: kk.y,
                id: kk.id,
                debugData: Qk
              }
            } else Qk.positions.forEach((jk => {
              const rk = {
                doAction: () => {
                  this.moveAndHover(jk.x, jk.y, jk.id, Rk, Qk)
                },
                delay: jk.timeOffset + kk.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(rk)
            })), this.timer.addAction({
              doAction() {},
              delay: kk.delay - (null == (jk = Qk.positions[0]) ? void 0 : jk.timeOffset)
            });
            break;
          case Hw.MouseInteraction: {
            if (-1 === Qk.id) break;
            const kk = new Event(zk(Zw[Qk.type])),
              jk = this.mirror.JN(Qk.id);
            if (!jk) return this.debugNodeNotFound(Qk, Qk.id);
            this.emitter.emit(xw.MouseInteraction, {
              type: Qk.type,
              target: jk
            });
            const {
              triggerFocus: rk
            } = this.config;
            switch (Qk.type) {
              case Zw.Blur:
                "blur" in jk && jk.blur();
                break;
              case Zw.Focus:
                rk && jk.focus && jk.focus({
                  preventScroll: !0
                });
                break;
              case Zw.Click:
              case Zw.TouchStart:
              case Zw.TouchEnd:
              case Zw.MouseDown:
              case Zw.MouseUp:
                Rk ? (Qk.type === Zw.TouchStart ? this.touchActive = !0 : Qk.type === Zw.TouchEnd && (this.touchActive = !1), Qk.type === Zw.MouseDown ? this.lastMouseDownEvent = [jk, kk] : Qk.type === Zw.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Qk.x || 0,
                  y: Qk.y || 0,
                  id: Qk.id,
                  debugData: Qk
                }) : (Qk.type === Zw.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Qk.x || 0, Qk.y || 0, Qk.id, Rk, Qk), Qk.type === Zw.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Qk.type === Zw.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Qk.type === Zw.TouchEnd ? this.mouse.classList.remove("touch-active") : jk.dispatchEvent(kk));
                break;
              case Zw.TouchCancel:
                Rk ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                jk.dispatchEvent(kk)
            }
            break
          }
          case Hw.Scroll:
            if (-1 === Qk.id) break;
            if (this.usingVirtualDom) {
              const kk = this.virtualDom.mirror.JN(Qk.id);
              if (!kk) return this.debugNodeNotFound(Qk, Qk.id);
              kk.scrollData = Qk;
              break
            }
            this.applyScroll(Qk, Rk);
            break;
          case Hw.ViewportResize:
            this.emitter.emit(xw.Resize, {
              width: Qk.width,
              height: Qk.height
            });
            break;
          case Hw.Input:
            if (-1 === Qk.id) break;
            if (this.usingVirtualDom) {
              const kk = this.virtualDom.mirror.JN(Qk.id);
              if (!kk) return this.debugNodeNotFound(Qk, Qk.id);
              kk.inputData = Qk;
              break
            }
            this.applyInput(Qk);
            break;
          case Hw.MediaInteraction: {
            const Rk = this.usingVirtualDom ? this.virtualDom.mirror.JN(Qk.id) : this.mirror.JN(Qk.id);
            if (!Rk) return this.debugNodeNotFound(Qk, Qk.id);
            const jk = Rk,
              {
                events: rk
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: jk,
              timeOffset: kk.timestamp - rk[0].timestamp,
              mutation: Qk
            });
            break
          }
          case Hw.StyleSheetRule:
          case Hw.StyleDeclaration:
            this.usingVirtualDom ? Qk.styleId ? this.constructedStyleMutations.push(Qk) : Qk.id && (null == (rk = this.virtualDom.mirror.JN(Qk.id)) || rk.rules.push(Qk)) : this.applyStyleSheetMutation(Qk);
            break;
          case Hw.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Rk = this.virtualDom.mirror.JN(Qk.id);
              if (!Rk) return this.debugNodeNotFound(Qk, Qk.id);
              Rk.canvasMutations.push({
                event: kk,
                mutation: Qk
              })
            } else {
              const Rk = this.mirror.JN(Qk.id);
              if (!Rk) return this.debugNodeNotFound(Qk, Qk.id);
              Rc({
                event: kk,
                mutation: Qk,
                target: Rk,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Hw.Font:
            try {
              const kk = new FontFace(Qk.family, Qk.buffer ? new Uint8Array(JSON.parse(Qk.fontSource)) : Qk.fontSource, Qk.descriptors);
              null == (Yk = this.iframe.contentDocument) || Yk.fonts.add(kk)
            } catch (wk) {
              this.warn(wk)
            }
            break;
          case Hw.Selection:
            if (Rk) {
              this.lastSelectionData = Qk;
              break
            }
            this.applySelection(Qk);
            break;
          case Hw.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Qk) : this.applyAdoptedStyleSheet(Qk)
        }
      }
      applyMutation(kk, Rk) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Rk && (this.usingVirtualDom = !0, xQ(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const ck in this.legacy_missingNodeRetryMap) try {
            const kk = this.legacy_missingNodeRetryMap[ck],
              Rk = XQ(kk.node, this.virtualDom, this.mirror);
            Rk && (kk.node = Rk)
          } catch (Tk) {
            this.warn(Tk)
          }
        const jk = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        kk.removes = kk.removes.filter((Rk => !!jk.JN(Rk.id) || (this.warnNodeNotFound(kk, Rk.id), !1))), kk.removes.forEach((Rk => {
          var rk;
          const Yk = jk.JN(Rk.id);
          if (!Yk) return;
          let Qk = jk.JN(Rk.parentId);
          if (!Qk) return this.warnNodeNotFound(kk, Rk.parentId);
          if (Rk.isShadow && dw(Qk) && (Qk = Qk.shadowRoot), jk.removeNodeFromMap(Yk), Qk) try {
            Qk.removeChild(Yk), this.usingVirtualDom && "#text" === Yk.nodeName && "STYLE" === Qk.nodeName && (null == (rk = Qk.rules) ? void 0 : rk.length) > 0 && (Qk.rules = [])
          } catch (Tk) {
            if (!(Tk instanceof DOMException)) throw Tk;
            this.warn("parent could not remove child in mutation", Qk, Yk, kk)
          }
        }));
        const rk = {
            ...this.legacy_missingNodeRetryMap
          },
          Yk = [],
          Qk = kk => {
            var Rk, Qk;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let wk = jk.JN(kk.parentId);
            if (!wk) return kk.node.type === Jw.Document ? this.newDocumentQueue.push(kk) : Yk.push(kk);
            kk.node.isShadow && (dw(wk) || wk.attachShadow({
              mode: "open"
            }), wk = wk.shadowRoot);
            let Tk = null,
              ck = null;
            if (kk.previousId && (Tk = jk.JN(kk.previousId)), kk.nextId && (ck = jk.JN(kk.nextId)), (kk => {
                let Rk = null;
                return kk.nextId && (Rk = jk.JN(kk.nextId)), null !== kk.nextId && void 0 !== kk.nextId && -1 !== kk.nextId && !Rk
              })(kk)) return Yk.push(kk);
            if (kk.node.rootId && !jk.JN(kk.node.rootId)) return;
            const yk = kk.node.rootId ? jk.JN(kk.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (bw(wk, jk)) return void this.attachDocumentToIframe(kk, wk);
            const Uk = (kk, Rk) => {
                if (!this.usingVirtualDom) {
                  rc(kk);
                  for (const jk of this.config.plugins || []) jk.onBuild && jk.onBuild(kk, {
                    id: Rk,
                    replayer: this
                  })
                }
              },
              Ak = Yr(kk.node, {
                doc: yk,
                mirror: jk,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Uk
              });
            if (-1 === kk.previousId || -1 === kk.nextId) return void(rk[kk.node.id] = {
              node: Ak,
              mutation: kk
            });
            const Ck = jk.getMeta(wk);
            if (Ck && Ck.type === Jw.Element && kk.node.type === Jw.Text) {
              const kk = Array.isArray(wk.childNodes) ? wk.childNodes : Array.from(wk.childNodes);
              if ("textarea" === Ck.tagName)
                for (const Rk of kk) Rk.nodeType === wk.TEXT_NODE && wk.removeChild(Rk);
              else if ("style" === Ck.tagName && 1 === kk.length)
                for (const Rk of kk) Rk.nodeType !== wk.TEXT_NODE || jk.hasNode(Rk) || (Ak.textContent = Rk.textContent, wk.removeChild(Rk))
            } else if ((null == Ck ? void 0 : Ck.type) === Jw.Document) {
              const jk = wk;
              kk.node.type === Jw.DocumentType && (null == (Rk = jk.childNodes[0]) ? void 0 : Rk.nodeType) === Node.DOCUMENT_TYPE_NODE && jk.removeChild(jk.childNodes[0]), "HTML" === Ak.nodeName && jk.documentElement && jk.removeChild(jk.documentElement)
            }
            if (Tk && Tk.nextSibling && Tk.nextSibling.parentNode ? wk.insertBefore(Ak, Tk.nextSibling) : ck && ck.parentNode ? wk.contains(ck) ? wk.insertBefore(Ak, ck) : wk.insertBefore(Ak, null) : wk.appendChild(Ak), Uk(Ak, kk.node.id), this.usingVirtualDom && "#text" === Ak.nodeName && "STYLE" === wk.nodeName && (null == (Qk = wk.rules) ? void 0 : Qk.length) > 0 && (wk.rules = []), bw(Ak, this.mirror)) {
              const kk = this.mirror.getId(Ak),
                Rk = this.newDocumentQueue.find((Rk => Rk.parentId === kk));
              Rk && (this.attachDocumentToIframe(Rk, Ak), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== Rk)))
            }(kk.previousId || kk.nextId) && this.legacy_resolveMissingNode(rk, wk, Ak, kk)
          };
        kk.adds.forEach((kk => {
          Qk(kk)
        }));
        const wk = Date.now();
        for (; Yk.length;) {
          const kk = Lw(Yk);
          if (Yk.length = 0, Date.now() - wk > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", kk);
            break
          }
          for (const Rk of kk) {
            jk.JN(Rk.value.parentId) ? Dw(Rk, (kk => {
              Qk(kk)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Rk)
          }
        }
        Object.keys(rk).length && Object.assign(this.legacy_missingNodeRetryMap, rk), qw(kk.texts).forEach((Rk => {
          var rk;
          const Yk = jk.JN(Rk.id);
          if (!Yk) {
            if (kk.removes.find((kk => kk.id === Rk.id))) return;
            return this.warnNodeNotFound(kk, Rk.id)
          }
          const Qk = Yk.parentElement;
          if (Rk.value && Qk && "STYLE" === Qk.tagName ? Yk.textContent = Wj(Rk.value, this.cache) : Yk.textContent = Rk.value, this.usingVirtualDom) {
            const kk = Yk.parentNode;
            (null == (rk = null == kk ? void 0 : kk.rules) ? void 0 : rk.length) > 0 && (kk.rules = [])
          }
        })), kk.attributes.forEach((Rk => {
          var rk;
          const Yk = jk.JN(Rk.id);
          if (!Yk) {
            if (kk.removes.find((kk => kk.id === Rk.id))) return;
            return this.warnNodeNotFound(kk, Rk.id)
          }
          for (const kk in Rk.attributes)
            if ("string" === typeof kk) {
              const wk = Rk.attributes[kk];
              if (null === wk) Yk.removeAttribute(kk), "open" === kk && Yc(Yk, Rk);
              else if ("string" === typeof wk) try {
                if ("_cssText" === kk && ("LINK" === Yk.nodeName || "STYLE" === Yk.nodeName)) try {
                  const kk = jk.getMeta(Yk),
                    rk = Yr({
                      ...kk,
                      attributes: {
                        ...kk.attributes,
                        ...Rk.attributes
                      }
                    }, {
                      doc: Yk.ownerDocument,
                      mirror: jk,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(kk.attributes, Rk.attributes);
                  const Qk = Yk.nextSibling,
                    wk = Yk.parentNode;
                  if (rk && wk) {
                    wk.removeChild(Yk), wk.insertBefore(rk, Qk), jk.replace(Rk.id, rk);
                    break
                  }
                } catch (Qk) {}
                if ("value" === kk && "TEXTAREA" === Yk.nodeName) {
                  const kk = Yk;
                  kk.childNodes.forEach((Rk => kk.removeChild(Rk)));
                  const Rk = null == (rk = Yk.ownerDocument) ? void 0 : rk.createTextNode(wk);
                  Rk && kk.appendChild(Rk)
                } else Yk.setAttribute(kk, wk);
                "rr_open_mode" === kk && "DIALOG" === Yk.nodeName && rc(Yk, Rk)
              } catch (Tk) {
                this.warn("An error occurred may due to the checkout feature.", Tk)
              } else if ("style" === kk) {
                const kk = wk,
                  Rk = Yk;
                for (const jk in kk)
                  if (!1 === kk[jk]) Rk.style.removeProperty(jk);
                  else if (kk[jk] instanceof Array) {
                  const rk = kk[jk];
                  Rk.style.setProperty(jk, rk[0], rk[1])
                } else {
                  const rk = kk[jk];
                  Rk.style.setProperty(jk, rk)
                }
              }
            }
        }))
      }
      applyScroll(kk, Rk) {
        var jk, rk;
        const Yk = this.mirror.JN(kk.id);
        if (!Yk) return this.debugNodeNotFound(kk, kk.id);
        const Qk = this.mirror.getMeta(Yk);
        if (Yk === this.iframe.contentDocument) null == (jk = this.iframe.contentWindow) || jk.scrollTo({
          top: kk.y,
          left: kk.x,
          behavior: Rk ? "auto" : "smooth"
        });
        else if ((null == Qk ? void 0 : Qk.type) === Jw.Document) null == (rk = Yk.defaultView) || rk.scrollTo({
          top: kk.y,
          left: kk.x,
          behavior: Rk ? "auto" : "smooth"
        });
        else try {
          Yk.scrollTo({
            top: kk.y,
            left: kk.x,
            behavior: Rk ? "auto" : "smooth"
          })
        } catch (wk) {}
      }
      applyInput(kk) {
        const Rk = this.mirror.JN(kk.id);
        if (!Rk) return this.debugNodeNotFound(kk, kk.id);
        try {
          Rk.checked = kk.isChecked, Rk.value = kk.text
        } catch (jk) {}
      }
      applySelection(kk) {
        try {
          const Rk = new Set,
            jk = kk.AC.map((kk => {
              let {
                start: jk,
                startOffset: rk,
                end: Yk,
                endOffset: Qk
              } = kk;
              const wk = this.mirror.JN(jk),
                Tk = this.mirror.JN(Yk);
              if (!wk || !Tk) return;
              const ck = new Range;
              ck.setStart(wk, rk), ck.setEnd(Tk, Qk);
              const yk = wk.ownerDocument,
                Uk = null == yk ? void 0 : yk.getSelection();
              return Uk && Rk.add(Uk), {
                range: ck,
                selection: Uk
              }
            }));
          Rk.forEach((kk => kk.removeAllRanges())), jk.forEach((kk => {
            var Rk;
            return kk && (null == (Rk = kk.selection) ? void 0 : Rk.addRange(kk.range))
          }))
        } catch (Rk) {}
      }
      applyStyleSheetMutation(kk) {
        var Rk;
        let jk = null;
        kk.styleId ? jk = this.styleMirror.getStyle(kk.styleId) : kk.id && (jk = (null == (Rk = this.mirror.JN(kk.id)) ? void 0 : Rk.sheet) || null), jk && (kk.source === Hw.StyleSheetRule ? this.applyStyleSheetRule(kk, jk) : kk.source === Hw.StyleDeclaration && this.applyStyleDeclaration(kk, jk))
      }
      applyStyleSheetRule(kk, Rk) {
        var jk, rk, Yk, Qk;
        if (null == (jk = kk.adds) || jk.forEach((kk => {
            let {
              rule: jk,
              index: rk
            } = kk;
            try {
              if (Array.isArray(rk)) {
                const {
                  positions: kk,
                  index: Yk
                } = Sw(rk), Qk = lw(Rk.cssRules, kk);
                null == Qk || Qk.insertRule(jk, Yk)
              } else {
                const kk = void 0 === rk ? void 0 : Math.min(rk, Rk.cssRules.length);
                null == Rk || Rk.insertRule(jk, kk)
              }
            } catch (Yk) {}
          })), null == (rk = kk.removes) || rk.forEach((kk => {
            let {
              index: jk
            } = kk;
            try {
              if (Array.isArray(jk)) {
                const {
                  positions: kk,
                  index: rk
                } = Sw(jk), Yk = lw(Rk.cssRules, kk);
                null == Yk || Yk.deleteRule(rk || 0)
              } else null == Rk || Rk.deleteRule(jk)
            } catch (rk) {}
          })), "string" === typeof kk.replace) try {
          null == (Yk = Rk.replace) || Yk.call(Rk, kk.replace)
        } catch (wk) {}
        if ("string" === typeof kk.replaceSync) try {
          null == (Qk = Rk.replaceSync) || Qk.call(Rk, kk.replaceSync)
        } catch (wk) {}
      }
      applyStyleDeclaration(kk, Rk) {
        if (kk.set) {
          const jk = lw(Rk.rules, kk.index);
          (null == jk ? void 0 : jk.style) && jk.style.setProperty(kk.set.property, kk.set.value, kk.set.priority)
        }
        if (kk.remove) {
          const jk = lw(Rk.rules, kk.index);
          (null == jk ? void 0 : jk.style) && jk.style.removeProperty(kk.remove.property)
        }
      }
      applyAdoptedStyleSheet(kk) {
        var Rk;
        const jk = this.mirror.JN(kk.id);
        if (!jk) return;
        null == (Rk = kk.styles) || Rk.forEach((kk => {
          var Rk;
          let rk = null,
            Yk = null;
          if (dw(jk) ? Yk = (null == (Rk = jk.ownerDocument) ? void 0 : Rk.defaultView) || null : "#document" === jk.nodeName && (Yk = jk.defaultView), Yk) try {
            rk = new Yk.CSSStyleSheet, this.styleMirror.add(rk, kk.styleId), this.applyStyleSheetRule({
              source: Hw.StyleSheetRule,
              adds: kk.rules
            }, rk)
          } catch (Qk) {}
        }));
        let rk = 0;
        const Yk = (kk, Rk) => {
          const jk = Rk.map((kk => this.styleMirror.getStyle(kk))).filter((kk => null !== kk));
          dw(kk) ? kk.shadowRoot.adoptedStyleSheets = jk : "#document" === kk.nodeName && (kk.adoptedStyleSheets = jk), jk.length !== Rk.length && rk < 10 && (setTimeout((() => Yk(kk, Rk)), 0 + 100 * rk), rk++)
        };
        Yk(jk, kk.styleIds)
      }
      legacy_resolveMissingNode(kk, Rk, jk, rk) {
        const {
          previousId: Yk,
          nextId: Qk
        } = rk, wk = Yk && kk[Yk], Tk = Qk && kk[Qk];
        if (wk) {
          const {
            node: rk,
            mutation: Yk
          } = wk;
          Rk.insertBefore(rk, jk), delete kk[Yk.node.id], delete this.legacy_missingNodeRetryMap[Yk.node.id], (Yk.previousId || Yk.nextId) && this.legacy_resolveMissingNode(kk, Rk, rk, Yk)
        }
        if (Tk) {
          const {
            node: rk,
            mutation: Yk
          } = Tk;
          Rk.insertBefore(rk, jk.nextSibling), delete kk[Yk.node.id], delete this.legacy_missingNodeRetryMap[Yk.node.id], (Yk.previousId || Yk.nextId) && this.legacy_resolveMissingNode(kk, Rk, rk, Yk)
        }
      }
      moveAndHover(kk, Rk, jk, rk, Yk) {
        const Qk = this.mirror.JN(jk);
        if (!Qk) return this.debugNodeNotFound(Yk, jk);
        const wk = Iw(Qk, this.iframe),
          Tk = kk * wk.absoluteScale + wk.x,
          ck = Rk * wk.absoluteScale + wk.y;
        this.mouse.style.left = `${Tk}px`, this.mouse.style.top = `${ck}px`, rk || this.drawMouseTail({
          x: Tk,
          y: ck
        }), this.hoverElements(Qk)
      }
      drawMouseTail(kk) {
        if (!this.mouseTail) return;
        const {
          lineCap: Rk,
          lineWidth: jk,
          strokeStyle: rk,
          duration: Yk
        } = !0 === this.config.mouseTail ? Tc : Object.assign({}, Tc, this.config.mouseTail), Qk = () => {
          if (!this.mouseTail) return;
          const kk = this.mouseTail.getContext("2d");
          kk && this.tailPositions.length && (kk.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), kk.beginPath(), kk.lineWidth = jk, kk.lineCap = Rk, kk.strokeStyle = rk, kk.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Rk => kk.lineTo(Rk.x, Rk.y))), kk.stroke())
        };
        this.tailPositions.push(kk), Qk(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Rk => Rk !== kk)), Qk()
        }), Yk / this.speedService.state.context.timer.speed)
      }
      hoverElements(kk) {
        var Rk;
        null == (Rk = this.lastHoveredRootNode || this.iframe.contentDocument) || Rk.querySelectorAll(".\\:hover").forEach((kk => {
          kk.classList.remove(":hover")
        })), this.lastHoveredRootNode = kk.getRootNode();
        let jk = kk;
        for (; jk;) jk.classList && jk.classList.add(":hover"), jk = jk.parentElement
      }
      isUserInteraction(kk) {
        return kk.type === Fw.IncrementalSnapshot && (kk.data.source > Hw.Mutation && kk.data.source <= Hw.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(xw.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(kk, Rk) {
        this.warn(`Node with id '${Rk}' not found. `, kk)
      }
      warnCanvasMutationFailed(kk, Rk) {
        this.warn("Has error on canvas update", Rk, "canvas mutation:", kk)
      }
      debugNodeNotFound(kk, Rk) {
        this.debug(`Node with id '${Rk}' not found. `, kk)
      }
      warn() {
        if (this.config.showWarning) {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          this.config.logger.warn(wc, ...Rk)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          this.config.logger.log(wc, ...Rk)
        }
      }
    }
    const {
      addCustomEvent: Uc
    } = FT, {
      freezePage: Ac
    } = FT, {
      takeFullSnapshot: Cc
    } = FT
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);