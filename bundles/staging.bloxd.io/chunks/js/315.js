/*! For license information please see 31brog.315.d8c56a8e.chunk.js.LICENSE.txt */
export const id = 315;
export const ids = [315];
export const modules = {
  43269: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => iC,
      d: () => nC,
      f: () => Nk
    });
    var pr, sr = Object.defineProperty,
      Kr = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? sr(rr, Lr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: tr
      }) : rr[Lr] = tr)(rr, "symbol" !== typeof Lr ? Lr + "" : Lr, tr),
      Cr = Object.defineProperty,
      br = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? Cr(rr, Lr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: tr
      }) : rr[Lr] = tr)(rr, "symbol" !== typeof Lr ? Lr + "" : Lr, tr),
      kr = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(kr || {});
    const Sr = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Rr = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Nr = {},
      yr = {};

    function qr(rr) {
      if (Nr[rr]) return Nr[rr];
      const Lr = globalThis[rr],
        tr = Lr.prototype,
        pr = rr in Sr ? Sr[rr] : void 0,
        sr = Boolean(pr && pr.every((rr => {
          var Lr, pr;
          return Boolean(null == (pr = null == (Lr = Object.getOwnPropertyDescriptor(tr, rr)) ? void 0 : Lr.get) ? void 0 : pr.toString().includes("[native code]"))
        }))),
        Kr = rr in Rr ? Rr[rr] : void 0,
        Cr = Boolean(Kr && Kr.every((rr => {
          var Lr;
          return "function" === typeof tr[rr] && (null == (Lr = tr[rr]) ? void 0 : Lr.toString().includes("[native code]"))
        })));
      if (sr && Cr && !globalThis.Zone) return Nr[rr] = Lr.prototype, Lr.prototype;
      try {
        const pr = document.createElement("iframe");
        pr.style.display = "none", document.body.appendChild(pr);
        const sr = pr.contentWindow;
        if (!sr) return Lr.prototype;
        const Kr = sr[rr].prototype;
        if (!Kr) return pr.remove(), tr;
        const Cr = navigator.userAgent;
        return Cr.includes("Safari") && !Cr.includes("Chrome") ? (pr.classList.add("rr-block"), pr.setAttribute("__rrwebUntaintedMutationObserver", ""), yr[rr] = () => pr.remove()) : pr.remove(), Nr[rr] = Kr
      } catch {
        return tr
      }
    }
    const Br = {};

    function ar(rr, Lr, tr) {
      var pr, sr;
      const Kr = null == (pr = Br[rr]) ? void 0 : pr[tr];
      if (Kr) return Kr.call(Lr);
      const Cr = qr(rr),
        br = null == (sr = Object.getOwnPropertyDescriptor(Cr, tr)) ? void 0 : sr.get;
      return br ? ((Br[rr] || (Br[rr] = {}))[tr] = br, br.call(Lr)) : Lr[tr]
    }
    const er = {};

    function Zr(rr, Lr, tr) {
      const pr = `${rr}.${String(tr)}`;
      if (er[pr]) return er[pr].bind(Lr);
      const sr = qr(rr)[tr];
      return "function" !== typeof sr ? Lr[tr] : (er[pr] = sr, sr.bind(Lr))
    }
    let vr = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (vr = () => (new Date).getTime());
    const wr = {
      ownerDocument: function(rr) {
        return ar("Node", rr, "ownerDocument")
      },
      childNodes: function(rr) {
        return ar("Node", rr, "childNodes")
      },
      parentNode: function(rr) {
        return ar("Node", rr, "parentNode")
      },
      parentElement: function(rr) {
        return ar("Node", rr, "parentElement")
      },
      textContent: function(rr) {
        return ar("Node", rr, "textContent")
      },
      firstChild: function(rr) {
        return ar("Node", rr, "firstChild")
      },
      lastChild: function(rr) {
        return ar("Node", rr, "lastChild")
      },
      nextSibling: function(rr) {
        return ar("Node", rr, "nextSibling")
      },
      previousSibling: function(rr) {
        return ar("Node", rr, "previousSibling")
      },
      contains: function(rr, Lr) {
        return Zr("Node", rr, "contains")(Lr)
      },
      getRootNode: function(rr) {
        return Zr("Node", rr, "getRootNode")()
      },
      host: function(rr) {
        return rr && "host" in rr ? ar("ShadowRoot", rr, "host") : null
      },
      styleSheets: function(rr) {
        return rr.styleSheets
      },
      shadowRoot: function(rr) {
        return rr && "shadowRoot" in rr ? ar("Element", rr, "shadowRoot") : null
      },
      querySelector: function(rr, Lr) {
        return ar("Element", rr, "querySelector")(Lr)
      },
      querySelectorAll: function(rr, Lr) {
        return ar("Element", rr, "querySelectorAll")(Lr)
      },
      nowTimestamp: vr,
      mutationObserverCtor: function() {
        return [qr("MutationObserver").constructor, yr.MutationObserver ?? (() => {})]
      },
      patch: function(rr, Lr, tr) {
        try {
          if (!(Lr in rr)) return () => {};
          const pr = rr[Lr],
            sr = tr(pr);
          return "function" === typeof sr && (sr.prototype = sr.prototype || {}, Object.defineProperties(sr, {
            __rrweb_original__: {
              enumerable: !1,
              value: pr
            }
          })), rr[Lr] = sr, () => {
            rr[Lr] = pr
          }
        } catch {
          return () => {}
        }
      }
    };

    function xr(rr) {
      return rr.nodeType === rr.ELEMENT_NODE
    }

    function jr(rr) {
      const Lr = rr && "host" in rr && "mode" in rr && wr.host(rr) || null;
      return Boolean(Lr && "shadowRoot" in Lr && wr.shadowRoot(Lr) === rr)
    }

    function gr(rr) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(rr)
    }

    function cr(rr) {
      try {
        const tr = rr.rules || rr.cssRules;
        if (!tr) return null;
        let pr = rr.href;
        !pr && rr.ownerNode && (pr = rr.ownerNode.baseURI);
        const sr = Array.from(tr, (rr => lr(rr, pr))).join("");
        return (Lr = sr).includes(" background-clip: text;") && !Lr.includes(" -webkit-background-clip: text;") && (Lr = Lr.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Lr
      } catch (tr) {
        return null
      }
      var Lr
    }

    function lr(rr, Lr) {
      if (function(rr) {
          return "styleSheet" in rr
        }(rr)) {
        let Lr;
        try {
          Lr = cr(rr.styleSheet) || function(rr) {
            const {
              cssText: Lr
            } = rr;
            if (Lr.split('"').length < 3) return Lr;
            const tr = ["@import", `url(${JSON.stringify(rr.href)})`];
            return "" === rr.layerName ? tr.push("layer") : rr.layerName && tr.push(`layer(${rr.layerName})`), rr.supportsText && tr.push(`supports(${rr.supportsText})`), rr.media.length && tr.push(rr.media.mediaText), tr.join(" ") + ";"
          }(rr)
        } catch (tr) {
          Lr = rr.cssText
        }
        return rr.styleSheet.href ? Wr(Lr, rr.styleSheet.href) : Lr
      } {
        let tr = rr.cssText;
        return function(rr) {
          return "selectorText" in rr
        }(rr) && rr.selectorText.includes(":") && (tr = function(rr) {
          const Lr = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return rr.replace(Lr, "$1\\$2")
        }(tr)), Lr ? Wr(tr, Lr) : tr
      }
    }
    class fr {
      constructor() {
        br(this, "idNodeMap", new Map), br(this, "nodeMetaMap", new WeakMap)
      }
      getId(rr) {
        var Lr;
        if (!rr) return -1;
        return (null == (Lr = this.getMeta(rr)) ? void 0 : Lr.id) ?? -1
      }
      cKr(rr) {
        return this.idNodeMap.get(rr) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(rr) {
        return this.nodeMetaMap.get(rr) || null
      }
      removeNodeFromMap(rr) {
        const Lr = this.getId(rr);
        this.idNodeMap.delete(Lr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
      }
      has(rr) {
        return this.idNodeMap.has(rr)
      }
      hasNode(rr) {
        return this.nodeMetaMap.has(rr)
      }
      add(rr, Lr) {
        const tr = Lr.id;
        this.idNodeMap.set(tr, rr), this.nodeMetaMap.set(rr, Lr)
      }
      replace(rr, Lr) {
        const tr = this.cKr(rr);
        if (tr) {
          const rr = this.nodeMetaMap.get(tr);
          rr && this.nodeMetaMap.set(Lr, rr)
        }
        this.idNodeMap.set(rr, Lr)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ur() {
      return new fr
    }

    function Hr(rr) {
      let {
        element: Lr,
        maskInputOptions: tr,
        tagName: pr,
        type: sr,
        value: Kr,
        maskInputFn: Cr
      } = rr, br = Kr || "";
      const kr = sr && Er(sr);
      return (tr[pr.toLowerCase()] || kr && tr[kr]) && (br = Cr ? Cr(br, Lr) : "*".repeat(br.length)), br
    }

    function Er(rr) {
      return rr.toLowerCase()
    }
    const Yr = "__rrweb_original__";

    function Fr(rr) {
      const Lr = rr.type;
      return rr.hasAttribute("data-rr-is-password") ? "password" : Lr ? Er(Lr) : null
    }

    function ir(rr, Lr) {
      let tr;
      try {
        tr = new URL(rr, Lr ?? window.location.href)
      } catch (sr) {
        return null
      }
      const pr = tr.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == pr ? void 0 : pr[1]) ?? null
    }
    const nr = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Dr = /^(?:[a-z+]+:)?\/\//i,
      Tr = /^www\..*/i,
      Jr = /^(data:)([^,]*),(.*)/i;

    function Wr(rr, Lr) {
      return (rr || "").replace(nr, ((rr, tr, pr, sr, Kr, Cr) => {
        const br = pr || Kr || Cr,
          kr = tr || sr || "";
        if (!br) return rr;
        if (Dr.test(br) || Tr.test(br)) return `url(${kr}${br}${kr})`;
        if (Jr.test(br)) return `url(${kr}${br}${kr})`;
        if ("/" === br[0]) return `url(${kr}${function(rr){let Lr="";return Lr=rr.indexOf("//")>-1?rr.split("/").slice(0,3).join("/"):rr.split("/")[0],Lr=Lr.split("?")[0],Lr}(Lr)+br}${kr})`;
        const Sr = br.split("#")[0],
          Rr = br.substring(Sr.length),
          Nr = Lr.split("#")[0].split("/"),
          yr = Sr.split("/");
        Nr.pop();
        for (const Lr of yr) "." !== Lr && (".." === Lr ? Nr.pop() : Nr.push(Lr));
        return `url(${kr}${Nr.join("/")}${Rr}${kr})`
      }))
    }
    const Pr = "(?:/\\*[^*]*\\*/)|[\\s;]",
      or = new RegExp(`${Pr}|\\b(0)px?`, "g"),
      Or = new RegExp(Pr, "g");

    function Ar(rr) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? rr.replace(Or, "") : rr.replace(or, "$1")
    }

    function dr(rr, Lr) {
      return function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pr = Array.from(Lr.childNodes),
          sr = [];
        let Kr = 0;
        if (pr.length > 1 && rr && "string" === typeof rr) {
          let Lr = Ar(rr, tr);
          const Cr = Lr.length / rr.length;
          for (let br = 1; br < pr.length; br++)
            if (pr[br].textContent && "string" === typeof pr[br].textContent) {
              const kr = Ar(pr[br].textContent, tr),
                Sr = 100;
              let Rr = 3;
              for (; Rr < kr.length && (kr[Rr].match(/[a-zA-Z0-9]/) || -1 !== kr.indexOf(kr.substring(0, Rr), 1)); Rr++);
              for (; Rr < kr.length; Rr++) {
                let Nr = kr.substring(0, Rr),
                  yr = Lr.split(Nr),
                  qr = -1;
                if (2 === yr.length) qr = yr[0].length;
                else if (yr.length > 2 && "" === yr[0] && "" !== pr[br - 1].textContent) qr = Lr.indexOf(Nr, 1);
                else if (1 === yr.length) {
                  if (Nr = Nr.substring(0, Nr.length - 1), yr = Lr.split(Nr), yr.length <= 1) return sr.push(rr), sr;
                  Rr = Sr + 1
                } else Rr === kr.length - 1 && (qr = Lr.indexOf(Nr));
                if (yr.length >= 2 && Rr > Sr) {
                  const rr = pr[br - 1].textContent;
                  if (rr && "string" === typeof rr) {
                    const tr = Ar(rr).length;
                    qr = Lr.indexOf(Nr, tr)
                  } - 1 === qr && (qr = yr[0].length)
                }
                if (-1 !== qr) {
                  let br = Math.floor(qr / Cr);
                  for (; br > 0 && br < rr.length;) {
                    if (Kr += 1, Kr > 50 * pr.length) return sr.push(rr), sr;
                    const kr = Ar(rr.substring(0, br), tr);
                    if (kr.length === qr) {
                      sr.push(rr.substring(0, br)), rr = rr.substring(br), Lr = Lr.substring(qr);
                      break
                    }
                    kr.length < qr ? br += Math.max(1, Math.floor((qr - kr.length) / Cr)) : br -= Math.max(1, Math.floor((kr.length - qr) * Cr))
                  }
                  break
                }
              }
            }
        }
        return sr.push(rr), sr
      }(rr, Lr).join("/* rr_split */")
    }
    let Ir = 1;
    const Xr = new RegExp("[^a-z0-9-_:]");

    function Mr() {
      return Ir++
    }
    let hr, mr;
    const Gr = /^[^ \t\n\r\u000c]+/,
      Qr = /^[, \t\n\r\u000c]+/;
    const Vr = new WeakMap;

    function zr(rr, Lr) {
      return Lr && "" !== Lr.trim() ? rL(rr, Lr) : Lr
    }

    function Ur(rr) {
      return Boolean("svg" === rr.tagName || rr.ownerSVGElement)
    }

    function rL(rr, Lr) {
      let tr = Vr.get(rr);
      if (tr || (tr = rr.createElement("a"), Vr.set(rr, tr)), Lr) {
        if (Lr.startsWith("blob:") || Lr.startsWith("data:")) return Lr
      } else Lr = "";
      return tr.setAttribute("href", Lr), tr.href
    }

    function LL(rr, Lr, tr, pr) {
      return pr ? "src" === tr || "href" === tr && ("use" !== Lr || "#" !== pr[0]) || "xlink:href" === tr && "#" !== pr[0] || "background" === tr && ["table", "td", "th"].includes(Lr) ? zr(rr, pr) : "srcset" === tr ? function(rr, Lr) {
        if ("" === Lr.trim()) return Lr;
        let tr = 0;

        function pr(rr) {
          let pr;
          const sr = rr.exec(Lr.substring(tr));
          return sr ? (pr = sr[0], tr += pr.length, pr) : ""
        }
        const sr = [];
        for (; pr(Qr), !(tr >= Lr.length);) {
          let Kr = pr(Gr);
          if ("," === Kr.slice(-1)) Kr = zr(rr, Kr.substring(0, Kr.length - 1)), sr.push(Kr);
          else {
            let pr = "";
            Kr = zr(rr, Kr);
            let Cr = !1;
            for (;;) {
              const rr = Lr.charAt(tr);
              if ("" === rr) {
                sr.push((Kr + pr).trim());
                break
              }
              if (Cr) ")" === rr && (Cr = !1);
              else {
                if ("," === rr) {
                  tr += 1, sr.push((Kr + pr).trim());
                  break
                }
                "(" === rr && (Cr = !0)
              }
              pr += rr, tr += 1
            }
          }
        }
        return sr.join(", ")
      }(rr, pr) : "style" === tr ? Wr(pr, rL(rr)) : "object" === Lr && "data" === tr ? zr(rr, pr) : pr : pr
    }

    function tL(rr, Lr, tr) {
      return ["video", "audio"].includes(rr) && "autoplay" === Er(Lr)
    }

    function pL(rr, Lr, tr) {
      if (!rr) return !1;
      if (rr.nodeType !== rr.ELEMENT_NODE) return !!tr && pL(wr.parentNode(rr), Lr, tr);
      for (let pr = rr.classList.length; pr--;) {
        const tr = rr.classList[pr];
        if (Lr.test(tr)) return !0
      }
      return !!tr && pL(wr.parentNode(rr), Lr, tr)
    }

    function sL(rr, Lr, tr, pr) {
      let sr;
      if (xr(rr)) {
        if (sr = rr, !wr.childNodes(sr).length) return !1
      } else {
        if (null === wr.parentElement(rr)) return !1;
        sr = wr.parentElement(rr)
      }
      try {
        if ("string" === typeof Lr) {
          if (pr) {
            if (sr.closest(`.${Lr}`)) return !0
          } else if (sr.classList.contains(Lr)) return !0
        } else if (pL(sr, Lr, pr)) return !0;
        if (tr)
          if (pr) {
            if (sr.closest(tr)) return !0
          } else if (sr.matches(tr)) return !0
      } catch (Kr) {}
      return !1
    }

    function KL(rr, Lr) {
      const {
        doc: tr,
        mirror: pr,
        blockClass: sr,
        blockSelector: Kr,
        needsMask: Cr,
        inlineStylesheet: br,
        maskInputOptions: Sr = {},
        maskTextFn: Rr,
        maskInputFn: Nr,
        dataURLOptions: yr = {},
        inlineImages: qr,
        recordCanvas: Br,
        keepIframeSrcFn: ar,
        newlyAddedElement: er = !1,
        cssCaptured: Zr = !1
      } = Lr, vr = function(rr, Lr) {
        if (!Lr.hasNode(rr)) return;
        const tr = Lr.getId(rr);
        return 1 === tr ? void 0 : tr
      }(tr, pr);
      switch (rr.nodeType) {
        case rr.DOCUMENT_NODE:
          return "CSS1Compat" !== rr.compatMode ? {
            type: kr.Document,
            childNodes: [],
            compatMode: rr.compatMode
          } : {
            type: kr.Document,
            childNodes: []
          };
        case rr.DOCUMENT_TYPE_NODE:
          return {
            type: kr.DocumentType, name: rr.name, publicId: rr.publicId, systemId: rr.systemId, rootId: vr
          };
        case rr.ELEMENT_NODE:
          return function(rr, Lr) {
            const {
              doc: tr,
              blockClass: pr,
              blockSelector: sr,
              inlineStylesheet: Kr,
              maskInputOptions: Cr = {},
              maskInputFn: br,
              dataURLOptions: Sr = {},
              inlineImages: Rr,
              recordCanvas: Nr,
              keepIframeSrcFn: yr,
              newlyAddedElement: qr = !1,
              rootId: Br
            } = Lr, ar = function(rr, Lr, tr) {
              try {
                if ("string" === typeof Lr) {
                  if (rr.classList.contains(Lr)) return !0
                } else
                  for (let tr = rr.classList.length; tr--;) {
                    const pr = rr.classList[tr];
                    if (Lr.test(pr)) return !0
                  }
                if (tr) return rr.matches(tr)
              } catch (pr) {}
              return !1
            }(rr, pr, sr), er = function(rr) {
              if (rr instanceof HTMLFormElement) return "form";
              const Lr = Er(rr.tagName);
              return Xr.test(Lr) ? "div" : Lr
            }(rr);
            let Zr = {};
            const vr = rr.attributes.length;
            for (let kr = 0; kr < vr; kr++) {
              const Lr = rr.attributes[kr];
              tL(er, Lr.name, Lr.value) || (Zr[Lr.name] = LL(tr, er, Er(Lr.name), Lr.value))
            }
            if ("link" === er && Kr) {
              const Lr = Array.from(tr.styleSheets).find((Lr => Lr.href === rr.href));
              let pr = null;
              Lr && (pr = cr(Lr)), pr && (delete Zr.rel, delete Zr.href, Zr._cssText = pr)
            }
            if ("style" === er && rr.sheet) {
              let Lr = cr(rr.sheet);
              Lr && (rr.childNodes.length > 1 && (Lr = dr(Lr, rr)), Zr._cssText = Lr)
            }
            if (["input", "textarea", "select"].includes(er)) {
              const Lr = rr.value,
                tr = rr.checked;
              "radio" !== Zr.type && "checkbox" !== Zr.type && "submit" !== Zr.type && "button" !== Zr.type && Lr ? Zr.value = Hr({
                element: rr,
                type: Fr(rr),
                tagName: er,
                value: Lr,
                maskInputOptions: Cr,
                maskInputFn: br
              }) : tr && (Zr.checked = tr)
            }
            "option" === er && (rr.selected && !Cr.select ? Zr.selected = !0 : delete Zr.selected);
            "dialog" === er && rr.open && (Zr.rr_open_mode = rr.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === er && Nr)
              if ("2d" === rr.__context)(function(rr) {
                const Lr = rr.getContext("2d");
                if (!Lr) return !0;
                for (let tr = 0; tr < rr.width; tr += 50)
                  for (let pr = 0; pr < rr.height; pr += 50) {
                    const sr = Lr.getImageData,
                      Kr = Yr in sr ? sr[Yr] : sr;
                    if (new Uint32Array(Kr.call(Lr, tr, pr, Math.min(50, rr.width - tr), Math.min(50, rr.height - pr)).data.buffer).some((rr => 0 !== rr))) return !1
                  }
                return !0
              })(rr) || (Zr.rr_dataURL = rr.toDataURL(Sr.type, Sr.quality));
              else if (!("__context" in rr)) {
              const Lr = rr.toDataURL(Sr.type, Sr.quality),
                pr = tr.createElement("canvas");
              pr.width = rr.width, pr.height = rr.height;
              Lr !== pr.toDataURL(Sr.type, Sr.quality) && (Zr.rr_dataURL = Lr)
            }
            if ("img" === er && Rr) {
              hr || (hr = tr.createElement("canvas"), mr = hr.getContext("2d"));
              const Lr = rr,
                pr = Lr.currentSrc || Lr.getAttribute("src") || "<unknown-src>",
                sr = Lr.crossOrigin,
                Kr = () => {
                  Lr.removeEventListener("load", Kr);
                  try {
                    hr.width = Lr.naturalWidth, hr.height = Lr.naturalHeight, mr.drawImage(Lr, 0, 0), Zr.rr_dataURL = hr.toDataURL(Sr.type, Sr.quality)
                  } catch (rr) {
                    if ("anonymous" !== Lr.crossOrigin) return Lr.crossOrigin = "anonymous", void(Lr.complete && 0 !== Lr.naturalWidth ? Kr() : Lr.addEventListener("load", Kr));
                    console.warn(`Cannot inline img src=${pr}! Error: ${rr}`)
                  }
                  "anonymous" === Lr.crossOrigin && (sr ? Zr.crossOrigin = sr : Lr.removeAttribute("crossorigin"))
                };
              Lr.complete && 0 !== Lr.naturalWidth ? Kr() : Lr.addEventListener("load", Kr)
            }
            if (["audio", "video"].includes(er)) {
              const Lr = Zr;
              Lr.rr_mediaState = rr.paused ? "paused" : "played", Lr.rr_mediaCurrentTime = rr.currentTime, Lr.rr_mediaPlaybackRate = rr.playbackRate, Lr.rr_mediaMuted = rr.muted, Lr.rr_mediaLoop = rr.loop, Lr.rr_mediaVolume = rr.volume
            }
            qr || (rr.scrollLeft && (Zr.rr_scrollLeft = rr.scrollLeft), rr.scrollTop && (Zr.rr_scrollTop = rr.scrollTop));
            if (ar) {
              const {
                width: Lr,
                height: tr
              } = rr.getBoundingClientRect();
              Zr = {
                class: Zr.class,
                rr_width: `${Lr}px`,
                rr_height: `${tr}px`
              }
            }
            "iframe" !== er || yr(Zr.src) || (rr.contentDocument || (Zr.rr_src = Zr.src), delete Zr.src);
            let wr;
            try {
              customElements.get(er) && (wr = !0)
            } catch (xr) {}
            return {
              type: kr.Element,
              tagName: er,
              attributes: Zr,
              childNodes: [],
              isSVG: Ur(rr) || void 0,
              needBlock: ar,
              rootId: Br,
              isCustom: wr
            }
          }(rr, {
            doc: tr,
            blockClass: sr,
            blockSelector: Kr,
            inlineStylesheet: br,
            maskInputOptions: Sr,
            maskInputFn: Nr,
            dataURLOptions: yr,
            inlineImages: qr,
            recordCanvas: Br,
            keepIframeSrcFn: ar,
            newlyAddedElement: er,
            rootId: vr
          });
        case rr.TEXT_NODE:
          return function(rr, Lr) {
            const {
              needsMask: tr,
              maskTextFn: pr,
              rootId: sr,
              cssCaptured: Kr
            } = Lr, Cr = wr.parentNode(rr), br = Cr && Cr.tagName;
            let Sr = "";
            const Rr = "STYLE" === br || void 0,
              Nr = "SCRIPT" === br || void 0;
            Nr ? Sr = "SCRIPT_PLACEHOLDER" : Kr || (Sr = wr.textContent(rr), Rr && Sr && (Sr = Wr(Sr, rL(Lr.doc))));
            !Rr && !Nr && Sr && tr && (Sr = pr ? pr(Sr, wr.parentElement(rr)) : Sr.replace(/[\S]/g, "*"));
            return {
              type: kr.Text,
              textContent: Sr || "",
              rootId: sr
            }
          }(rr, {
            doc: tr,
            needsMask: Cr,
            maskTextFn: Rr,
            rootId: vr,
            cssCaptured: Zr
          });
        case rr.CDATA_SECTION_NODE:
          return {
            type: kr.CDATA, textContent: "", rootId: vr
          };
        case rr.COMMENT_NODE:
          return {
            type: kr.Comment, textContent: wr.textContent(rr) || "", rootId: vr
          };
        default:
          return !1
      }
    }

    function CL(rr) {
      return void 0 === rr || null === rr ? "" : rr.toLowerCase()
    }

    function bL(rr) {
      return !0 === rr || "all" === rr ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === rr,
        headMetaDescKeywords: "all" === rr,
        headTitleMutations: "all" === rr
      } : rr || {}
    }

    function kL(rr, Lr) {
      const {
        doc: tr,
        mirror: pr,
        blockClass: sr,
        blockSelector: Kr,
        maskTextClass: Cr,
        maskTextSelector: br,
        skipChild: Sr = !1,
        inlineStylesheet: Rr = !0,
        maskInputOptions: Nr = {},
        maskTextFn: yr,
        maskInputFn: qr,
        slimDOMOptions: Br,
        dataURLOptions: ar = {},
        inlineImages: er = !1,
        recordCanvas: Zr = !1,
        onSerialize: vr,
        onIframeLoad: cr,
        iframeLoadTimeout: lr = 5e3,
        onStylesheetLoad: fr,
        stylesheetLoadTimeout: ur = 5e3,
        keepIframeSrcFn: Hr = () => !1,
        newlyAddedElement: Er = !1,
        cssCaptured: Yr = !1
      } = Lr;
      let {
        needsMask: Fr
      } = Lr, {
        preserveWhiteSpace: nr = !0
      } = Lr;
      if (!Fr) {
        Fr = sL(rr, Cr, br, void 0 === Fr)
      }
      const Dr = KL(rr, {
        doc: tr,
        mirror: pr,
        blockClass: sr,
        blockSelector: Kr,
        needsMask: Fr,
        inlineStylesheet: Rr,
        maskInputOptions: Nr,
        maskTextFn: yr,
        maskInputFn: qr,
        dataURLOptions: ar,
        inlineImages: er,
        recordCanvas: Zr,
        keepIframeSrcFn: Hr,
        newlyAddedElement: Er,
        cssCaptured: Yr
      });
      if (!Dr) return console.warn(rr, "not serialized"), null;
      let Tr;
      Tr = pr.hasNode(rr) ? pr.getId(rr) : function(rr, Lr) {
        if (Lr.comment && rr.type === kr.Comment) return !0;
        if (rr.type === kr.Element) {
          if (Lr.script && ("script" === rr.tagName || "link" === rr.tagName && ("preload" === rr.attributes.rel && "script" === rr.attributes.as || "modulepreload" === rr.attributes.rel) || "link" === rr.tagName && "prefetch" === rr.attributes.rel && "string" === typeof rr.attributes.href && "js" === ir(rr.attributes.href))) return !0;
          if (Lr.headFavicon && ("link" === rr.tagName && "shortcut icon" === rr.attributes.rel || "meta" === rr.tagName && (CL(rr.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === CL(rr.attributes.name) || "icon" === CL(rr.attributes.rel) || "apple-touch-icon" === CL(rr.attributes.rel) || "shortcut icon" === CL(rr.attributes.rel)))) return !0;
          if ("meta" === rr.tagName) {
            if (Lr.headMetaDescKeywords && CL(rr.attributes.name).match(/^description|keywords$/)) return !0;
            if (Lr.headMetaSocial && (CL(rr.attributes.property).match(/^(og|twitter|fb):/) || CL(rr.attributes.name).match(/^(og|twitter):/) || "pinterest" === CL(rr.attributes.name))) return !0;
            if (Lr.headMetaRobots && ("robots" === CL(rr.attributes.name) || "googlebot" === CL(rr.attributes.name) || "bingbot" === CL(rr.attributes.name))) return !0;
            if (Lr.headMetaHttpEquiv && void 0 !== rr.attributes["http-equiv"]) return !0;
            if (Lr.headMetaAuthorship && ("author" === CL(rr.attributes.name) || "generator" === CL(rr.attributes.name) || "framework" === CL(rr.attributes.name) || "publisher" === CL(rr.attributes.name) || "progid" === CL(rr.attributes.name) || CL(rr.attributes.property).match(/^article:/) || CL(rr.attributes.property).match(/^product:/))) return !0;
            if (Lr.headMetaVerification && ("google-site-verification" === CL(rr.attributes.name) || "yandex-verification" === CL(rr.attributes.name) || "csrf-token" === CL(rr.attributes.name) || "p:domain_verify" === CL(rr.attributes.name) || "verify-v1" === CL(rr.attributes.name) || "verification" === CL(rr.attributes.name) || "shopify-checkout-api-token" === CL(rr.attributes.name))) return !0
          }
        }
        return !1
      }(Dr, Br) || !nr && Dr.type === kr.Text && !Dr.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Mr();
      const Jr = Object.assign(Dr, {
        id: Tr
      });
      if (pr.add(rr, Jr), -2 === Tr) return null;
      vr && vr(rr);
      let Wr = !Sr;
      if (Jr.type === kr.Element) {
        Wr = Wr && !Jr.needBlock, delete Jr.needBlock;
        const Lr = wr.shadowRoot(rr);
        Lr && gr(Lr) && (Jr.isShadowHost = !0)
      }
      if ((Jr.type === kr.Document || Jr.type === kr.Element) && Wr) {
        Br.headWhitespace && Jr.type === kr.Element && "head" === Jr.tagName && (nr = !1);
        const Lr = {
          doc: tr,
          mirror: pr,
          blockClass: sr,
          blockSelector: Kr,
          needsMask: Fr,
          maskTextClass: Cr,
          maskTextSelector: br,
          skipChild: Sr,
          inlineStylesheet: Rr,
          maskInputOptions: Nr,
          maskTextFn: yr,
          maskInputFn: qr,
          slimDOMOptions: Br,
          dataURLOptions: ar,
          inlineImages: er,
          recordCanvas: Zr,
          preserveWhiteSpace: nr,
          onSerialize: vr,
          onIframeLoad: cr,
          iframeLoadTimeout: lr,
          onStylesheetLoad: fr,
          stylesheetLoadTimeout: ur,
          keepIframeSrcFn: Hr,
          cssCaptured: !1
        };
        if (Jr.type === kr.Element && "textarea" === Jr.tagName && void 0 !== Jr.attributes.value);
        else {
          Jr.type === kr.Element && void 0 !== Jr.attributes._cssText && "string" === typeof Jr.attributes._cssText && (Lr.cssCaptured = !0);
          for (const tr of Array.from(wr.childNodes(rr))) {
            const rr = kL(tr, Lr);
            rr && Jr.childNodes.push(rr)
          }
        }
        let jr = null;
        if (xr(rr) && (jr = wr.shadowRoot(rr)))
          for (const rr of Array.from(wr.childNodes(jr))) {
            const tr = kL(rr, Lr);
            tr && (gr(jr) && (tr.isShadow = !0), Jr.childNodes.push(tr))
          }
      }
      const Pr = wr.parentNode(rr);
      return Pr && jr(Pr) && gr(Pr) && (Jr.isShadow = !0), Jr.type === kr.Element && "iframe" === Jr.tagName && function(rr, Lr, tr) {
        const pr = rr.contentWindow;
        if (!pr) return;
        let sr, Kr = !1;
        try {
          sr = pr.document.readyState
        } catch (br) {
          return
        }
        if ("complete" !== sr) {
          const pr = setTimeout((() => {
            Kr || (Lr(), Kr = !0)
          }), tr);
          return void rr.addEventListener("load", (() => {
            clearTimeout(pr), Kr = !0, Lr()
          }))
        }
        const Cr = "about:blank";
        if (pr.location.href !== Cr || rr.src === Cr || "" === rr.src) return setTimeout(Lr, 0), rr.addEventListener("load", Lr);
        rr.addEventListener("load", Lr)
      }(rr, (() => {
        const Lr = rr.contentDocument;
        if (Lr && cr) {
          const tr = kL(Lr, {
            doc: Lr,
            mirror: pr,
            blockClass: sr,
            blockSelector: Kr,
            needsMask: Fr,
            maskTextClass: Cr,
            maskTextSelector: br,
            skipChild: !1,
            inlineStylesheet: Rr,
            maskInputOptions: Nr,
            maskTextFn: yr,
            maskInputFn: qr,
            slimDOMOptions: Br,
            dataURLOptions: ar,
            inlineImages: er,
            recordCanvas: Zr,
            preserveWhiteSpace: nr,
            onSerialize: vr,
            onIframeLoad: cr,
            iframeLoadTimeout: lr,
            onStylesheetLoad: fr,
            stylesheetLoadTimeout: ur,
            keepIframeSrcFn: Hr
          });
          tr && cr(rr, tr)
        }
      }), lr), Jr.type === kr.Element && "link" === Jr.tagName && "string" === typeof Jr.attributes.rel && ("stylesheet" === Jr.attributes.rel || "preload" === Jr.attributes.rel && "string" === typeof Jr.attributes.href && "css" === ir(Jr.attributes.href)) && function(rr, Lr, tr) {
        let pr, sr = !1;
        try {
          pr = rr.sheet
        } catch (Cr) {
          return
        }
        if (pr) return;
        const Kr = setTimeout((() => {
          sr || (Lr(), sr = !0)
        }), tr);
        rr.addEventListener("load", (() => {
          clearTimeout(Kr), sr = !0, Lr()
        }))
      }(rr, (() => {
        if (fr) {
          const Lr = kL(rr, {
            doc: tr,
            mirror: pr,
            blockClass: sr,
            blockSelector: Kr,
            needsMask: Fr,
            maskTextClass: Cr,
            maskTextSelector: br,
            skipChild: !1,
            inlineStylesheet: Rr,
            maskInputOptions: Nr,
            maskTextFn: yr,
            maskInputFn: qr,
            slimDOMOptions: Br,
            dataURLOptions: ar,
            inlineImages: er,
            recordCanvas: Zr,
            preserveWhiteSpace: nr,
            onSerialize: vr,
            onIframeLoad: cr,
            iframeLoadTimeout: lr,
            onStylesheetLoad: fr,
            stylesheetLoadTimeout: ur,
            keepIframeSrcFn: Hr
          });
          Lr && fr(rr, Lr)
        }
      }), ur), Jr
    }
    const SL = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      RL = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(rr) {
            rr.params.match(SL) && (rr.params = rr.params.replace(SL, "$1-$2"))
          }
        })
      },
      NL = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const rr = [];
          return {
            Rule: function(Lr) {
              -1 === rr.indexOf(Lr) && (rr.push(Lr), Lr.selectors.forEach((function(rr) {
                rr.includes(":hover") && (Lr.selector += ",\n" + rr.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function yL(rr) {
      return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
    }

    function qL(rr) {
      if (rr.__esModule) return rr;
      var Lr = rr.default;
      if ("function" == typeof Lr) {
        var tr = function rr() {
          return this instanceof rr ? Reflect.construct(Lr, arguments, this.constructor) : Lr.apply(this, arguments)
        };
        tr.prototype = Lr.prototype
      } else tr = {};
      return Object.defineProperty(tr, "__esModule", {
        value: !0
      }), Object.keys(rr).forEach((function(Lr) {
        var pr = Object.getOwnPropertyDescriptor(rr, Lr);
        Object.defineProperty(tr, Lr, pr.get ? pr : {
          enumerable: !0,
          get: function() {
            return rr[Lr]
          }
        })
      })), tr
    }
    var BL, aL = {
      exports: {}
    };

    function eL() {
      if (BL) return aL.exports;
      BL = 1;
      var rr = String,
        Lr = function() {
          return {
            isColorSupported: !1,
            reset: rr,
            bold: rr,
            dim: rr,
            italic: rr,
            underline: rr,
            inverse: rr,
            hidden: rr,
            strikethrough: rr,
            black: rr,
            red: rr,
            green: rr,
            yellow: rr,
            blue: rr,
            magenta: rr,
            cyan: rr,
            white: rr,
            gray: rr,
            bgBlack: rr,
            bgRed: rr,
            bgGreen: rr,
            bgYellow: rr,
            bgBlue: rr,
            bgMagenta: rr,
            bgCyan: rr,
            bgWhite: rr
          }
        };
      return aL.exports = Lr(), aL.exports.createColors = Lr, aL.exports
    }
    const ZL = qL(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var vL, wL;

    function xL() {
      if (wL) return vL;
      wL = 1;
      let rr = eL(),
        Lr = ZL;
      class tr extends Error {
        constructor(rr, Lr, pr, sr, Kr, Cr) {
          super(rr), this.name = "CssSyntaxError", this.reason = rr, Kr && (this.file = Kr), sr && (this.source = sr), Cr && (this.plugin = Cr), "undefined" !== typeof Lr && "undefined" !== typeof pr && ("number" === typeof Lr ? (this.line = Lr, this.column = pr) : (this.line = Lr.line, this.column = Lr.column, this.endLine = pr.line, this.endColumn = pr.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, tr)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(tr) {
          if (!this.source) return "";
          let pr = this.source;
          null == tr && (tr = rr.isColorSupported), Lr && tr && (pr = Lr(pr));
          let sr, Kr, Cr = pr.split(/\r?\n/),
            br = Math.max(this.line - 3, 0),
            kr = Math.min(this.line + 2, Cr.length),
            Sr = String(kr).length;
          if (tr) {
            let {
              bold: Lr,
              gray: tr,
              red: pr
            } = rr.createColors(!0);
            sr = rr => Lr(pr(rr)), Kr = rr => tr(rr)
          } else sr = Kr = rr => rr;
          return Cr.slice(br, kr).map(((rr, Lr) => {
            let tr = br + 1 + Lr,
              pr = " " + (" " + tr).slice(-Sr) + " | ";
            if (tr === this.line) {
              let Lr = Kr(pr.replace(/\d/g, " ")) + rr.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sr(">") + Kr(pr) + rr + "\n " + Lr + sr("^")
            }
            return " " + Kr(pr) + rr
          })).join("\n")
        }
        toString() {
          let rr = this.showSourceCode();
          return rr && (rr = "\n\n" + rr + "\n"), this.name + ": " + this.message + rr
        }
      }
      return vL = tr, tr.default = tr, vL
    }
    var jL, gL, cL, lL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, OL, AL, dL, IL, XL, ML, hL, mL, GL, QL, VL, zL, UL, rt, Lt, tt, pt, st, Kt, Ct, bt, kt, St, Rt, Nt, yt, qt, Bt, et, Zt, vt, wt, xt, jt, gt, ct = {};

    function lt() {
      return jL || (jL = 1, ct.isClean = Symbol("isClean"), ct.my = Symbol("my")), ct
    }

    function ft() {
      if (cL) return gL;
      cL = 1;
      const rr = {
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
      class Lr {
        constructor(rr) {
          this.builder = rr
        }
        atrule(rr, Lr) {
          let tr = "@" + rr.name,
            pr = rr.params ? this.rawValue(rr, "params") : "";
          if ("undefined" !== typeof rr.raws.afterName ? tr += rr.raws.afterName : pr && (tr += " "), rr.nodes) this.block(rr, tr + pr);
          else {
            let sr = (rr.raws.between || "") + (Lr ? ";" : "");
            this.builder(tr + pr + sr, rr)
          }
        }
        beforeAfter(rr, Lr) {
          let tr;
          tr = "decl" === rr.type ? this.raw(rr, null, "beforeDecl") : "comment" === rr.type ? this.raw(rr, null, "beforeComment") : "before" === Lr ? this.raw(rr, null, "beforeRule") : this.raw(rr, null, "beforeClose");
          let pr = rr.parent,
            sr = 0;
          for (; pr && "root" !== pr.type;) sr += 1, pr = pr.parent;
          if (tr.includes("\n")) {
            let Lr = this.raw(rr, null, "indent");
            if (Lr.length)
              for (let rr = 0; rr < sr; rr++) tr += Lr
          }
          return tr
        }
        block(rr, Lr) {
          let tr, pr = this.raw(rr, "between", "beforeOpen");
          this.builder(Lr + pr + "{", rr, "start"), rr.nodes && rr.nodes.length ? (this.body(rr), tr = this.raw(rr, "after")) : tr = this.raw(rr, "after", "emptyBody"), tr && this.builder(tr), this.builder("}", rr, "end")
        }
        body(rr) {
          let Lr = rr.nodes.length - 1;
          for (; Lr > 0 && "comment" === rr.nodes[Lr].type;) Lr -= 1;
          let tr = this.raw(rr, "semicolon");
          for (let pr = 0; pr < rr.nodes.length; pr++) {
            let sr = rr.nodes[pr],
              Kr = this.raw(sr, "before");
            Kr && this.builder(Kr), this.stringify(sr, Lr !== pr || tr)
          }
        }
        comment(rr) {
          let Lr = this.raw(rr, "left", "commentLeft"),
            tr = this.raw(rr, "right", "commentRight");
          this.builder("/*" + Lr + rr.text + tr + "*/", rr)
        }
        decl(rr, Lr) {
          let tr = this.raw(rr, "between", "colon"),
            pr = rr.prop + tr + this.rawValue(rr, "value");
          rr.important && (pr += rr.raws.important || " !important"), Lr && (pr += ";"), this.builder(pr, rr)
        }
        document(rr) {
          this.body(rr)
        }
        raw(Lr, tr, pr) {
          let sr;
          if (pr || (pr = tr), tr && (sr = Lr.raws[tr], "undefined" !== typeof sr)) return sr;
          let Kr = Lr.parent;
          if ("before" === pr) {
            if (!Kr || "root" === Kr.type && Kr.first === Lr) return "";
            if (Kr && "document" === Kr.type) return ""
          }
          if (!Kr) return rr[pr];
          let Cr = Lr.root();
          if (Cr.rawCache || (Cr.rawCache = {}), "undefined" !== typeof Cr.rawCache[pr]) return Cr.rawCache[pr];
          if ("before" === pr || "after" === pr) return this.beforeAfter(Lr, pr);
          {
            let rr = "raw" + ((br = pr)[0].toUpperCase() + br.slice(1));
            this[rr] ? sr = this[rr](Cr, Lr) : Cr.walk((rr => {
              if (sr = rr.raws[tr], "undefined" !== typeof sr) return !1
            }))
          }
          var br;
          return "undefined" === typeof sr && (sr = rr[pr]), Cr.rawCache[pr] = sr, sr
        }
        rawBeforeClose(rr) {
          let Lr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length > 0 && "undefined" !== typeof rr.raws.after) return Lr = rr.raws.after, Lr.includes("\n") && (Lr = Lr.replace(/[^\n]+$/, "")), !1
          })), Lr && (Lr = Lr.replace(/\S/g, "")), Lr
        }
        rawBeforeComment(rr, Lr) {
          let tr;
          return rr.walkComments((rr => {
            if ("undefined" !== typeof rr.raws.before) return tr = rr.raws.before, tr.includes("\n") && (tr = tr.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof tr ? tr = this.raw(Lr, null, "beforeDecl") : tr && (tr = tr.replace(/\S/g, "")), tr
        }
        rawBeforeDecl(rr, Lr) {
          let tr;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.before) return tr = rr.raws.before, tr.includes("\n") && (tr = tr.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof tr ? tr = this.raw(Lr, null, "beforeRule") : tr && (tr = tr.replace(/\S/g, "")), tr
        }
        rawBeforeOpen(rr) {
          let Lr;
          return rr.walk((rr => {
            if ("decl" !== rr.type && (Lr = rr.raws.between, "undefined" !== typeof Lr)) return !1
          })), Lr
        }
        rawBeforeRule(rr) {
          let Lr;
          return rr.walk((tr => {
            if (tr.nodes && (tr.parent !== rr || rr.first !== tr) && "undefined" !== typeof tr.raws.before) return Lr = tr.raws.before, Lr.includes("\n") && (Lr = Lr.replace(/[^\n]+$/, "")), !1
          })), Lr && (Lr = Lr.replace(/\S/g, "")), Lr
        }
        rawColon(rr) {
          let Lr;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.between) return Lr = rr.raws.between.replace(/[^\s:]/g, ""), !1
          })), Lr
        }
        rawEmptyBody(rr) {
          let Lr;
          return rr.walk((rr => {
            if (rr.nodes && 0 === rr.nodes.length && (Lr = rr.raws.after, "undefined" !== typeof Lr)) return !1
          })), Lr
        }
        rawIndent(rr) {
          if (rr.raws.indent) return rr.raws.indent;
          let Lr;
          return rr.walk((tr => {
            let pr = tr.parent;
            if (pr && pr !== rr && pr.parent && pr.parent === rr && "undefined" !== typeof tr.raws.before) {
              let rr = tr.raws.before.split("\n");
              return Lr = rr[rr.length - 1], Lr = Lr.replace(/\S/g, ""), !1
            }
          })), Lr
        }
        rawSemicolon(rr) {
          let Lr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length && "decl" === rr.last.type && (Lr = rr.raws.semicolon, "undefined" !== typeof Lr)) return !1
          })), Lr
        }
        rawValue(rr, Lr) {
          let tr = rr[Lr],
            pr = rr.raws[Lr];
          return pr && pr.value === tr ? pr.raw : tr
        }
        root(rr) {
          this.body(rr), rr.raws.after && this.builder(rr.raws.after)
        }
        rule(rr) {
          this.block(rr, this.rawValue(rr, "selector")), rr.raws.ownSemicolon && this.builder(rr.raws.ownSemicolon, rr, "end")
        }
        stringify(rr, Lr) {
          if (!this[rr.type]) throw new Error("Unknown AST node type " + rr.type + ". Maybe you need to change PostCSS stringifier.");
          this[rr.type](rr, Lr)
        }
      }
      return gL = Lr, Lr.default = Lr, gL
    }

    function ut() {
      if (fL) return lL;
      fL = 1;
      let rr = ft();

      function Lr(Lr, tr) {
        new rr(tr).stringify(Lr)
      }
      return lL = Lr, Lr.default = Lr, lL
    }

    function Ht() {
      if (HL) return uL;
      HL = 1;
      let {
        isClean: rr,
        my: Lr
      } = lt(), tr = xL(), pr = ft(), sr = ut();

      function Kr(rr, Lr) {
        let tr = new rr.constructor;
        for (let pr in rr) {
          if (!Object.prototype.hasOwnProperty.call(rr, pr)) continue;
          if ("proxyCache" === pr) continue;
          let sr = rr[pr],
            Cr = typeof sr;
          "parent" === pr && "object" === Cr ? Lr && (tr[pr] = Lr) : "source" === pr ? tr[pr] = sr : Array.isArray(sr) ? tr[pr] = sr.map((rr => Kr(rr, tr))) : ("object" === Cr && null !== sr && (sr = Kr(sr)), tr[pr] = sr)
        }
        return tr
      }
      class Cr {
        constructor() {
          let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[rr] = !1, this[Lr] = !0;
          for (let rr in tr)
            if ("nodes" === rr) {
              this.nodes = [];
              for (let Lr of tr[rr]) "function" === typeof Lr.clone ? this.append(Lr.clone()) : this.append(Lr)
            } else this[rr] = tr[rr]
        }
        addToError(rr) {
          if (rr.postcssNode = this, rr.stack && this.source && /\n\s{4}at /.test(rr.stack)) {
            let Lr = this.source;
            rr.stack = rr.stack.replace(/\n\s{4}at /, `$&${Lr.input.from}:${Lr.start.line}:${Lr.start.column}$&`)
          }
          return rr
        }
        after(rr) {
          return this.parent.insertAfter(this, rr), this
        }
        assign() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Lr in rr) this[Lr] = rr[Lr];
          return this
        }
        before(rr) {
          return this.parent.insertBefore(this, rr), this
        }
        cleanRaws(rr) {
          delete this.raws.before, delete this.raws.after, rr || delete this.raws.between
        }
        clone() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lr = Kr(this);
          for (let tr in rr) Lr[tr] = rr[tr];
          return Lr
        }
        cloneAfter() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lr = this.clone(rr);
          return this.parent.insertAfter(this, Lr), Lr
        }
        cloneBefore() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lr = this.clone(rr);
          return this.parent.insertBefore(this, Lr), Lr
        }
        error(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: tr,
              start: pr
            } = this.rangeBy(Lr);
            return this.source.input.error(rr, {
              column: pr.column,
              line: pr.line
            }, {
              column: tr.column,
              line: tr.line
            }, Lr)
          }
          return new tr(rr)
        }
        getProxyProcessor() {
          return {
            get: (rr, Lr) => "proxyOf" === Lr ? rr : "root" === Lr ? () => rr.root().toProxy() : rr[Lr],
            set: (rr, Lr, tr) => (rr[Lr] === tr || (rr[Lr] = tr, "prop" !== Lr && "value" !== Lr && "name" !== Lr && "params" !== Lr && "important" !== Lr && "text" !== Lr || rr.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[rr]) {
            this[rr] = !1;
            let Lr = this;
            for (; Lr = Lr.parent;) Lr[rr] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr + 1]
        }
        positionBy(rr, Lr) {
          let tr = this.source.start;
          if (rr.index) tr = this.positionInside(rr.index, Lr);
          else if (rr.word) {
            let pr = (Lr = this.toString()).indexOf(rr.word); - 1 !== pr && (tr = this.positionInside(pr, Lr))
          }
          return tr
        }
        positionInside(rr, Lr) {
          let tr = Lr || this.toString(),
            pr = this.source.start.column,
            sr = this.source.start.line;
          for (let Kr = 0; Kr < rr; Kr++) "\n" === tr[Kr] ? (pr = 1, sr += 1) : pr += 1;
          return {
            column: pr,
            line: sr
          }
        }
        prev() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr - 1]
        }
        rangeBy(rr) {
          let Lr = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            tr = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Lr.column + 1,
              line: Lr.line
            };
          if (rr.word) {
            let pr = this.toString(),
              sr = pr.indexOf(rr.word); - 1 !== sr && (Lr = this.positionInside(sr, pr), tr = this.positionInside(sr + rr.word.length, pr))
          } else rr.start ? Lr = {
            column: rr.start.column,
            line: rr.start.line
          } : rr.index && (Lr = this.positionInside(rr.index)), rr.end ? tr = {
            column: rr.end.column,
            line: rr.end.line
          } : "number" === typeof rr.endIndex ? tr = this.positionInside(rr.endIndex) : rr.index && (tr = this.positionInside(rr.index + 1));
          return (tr.line < Lr.line || tr.line === Lr.line && tr.column <= Lr.column) && (tr = {
            column: Lr.column + 1,
            line: Lr.line
          }), {
            end: tr,
            start: Lr
          }
        }
        raw(rr, Lr) {
          return (new pr).raw(this, rr, Lr)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let pr = this,
              sr = !1;
            for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
            for (let rr of Lr) rr === this ? sr = !0 : sr ? (this.parent.insertAfter(pr, rr), pr = rr) : this.parent.insertBefore(pr, rr);
            sr || this.remove()
          }
          return this
        }
        root() {
          let rr = this;
          for (; rr.parent && "document" !== rr.parent.type;) rr = rr.parent;
          return rr
        }
        toJSON(rr, Lr) {
          let tr = {},
            pr = null == Lr;
          Lr = Lr || new Map;
          let sr = 0;
          for (let Kr in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Kr)) continue;
            if ("parent" === Kr || "proxyCache" === Kr) continue;
            let rr = this[Kr];
            if (Array.isArray(rr)) tr[Kr] = rr.map((rr => "object" === typeof rr && rr.toJSON ? rr.toJSON(null, Lr) : rr));
            else if ("object" === typeof rr && rr.toJSON) tr[Kr] = rr.toJSON(null, Lr);
            else if ("source" === Kr) {
              let pr = Lr.get(rr.input);
              null == pr && (pr = sr, Lr.set(rr.input, sr), sr++), tr[Kr] = {
                end: rr.end,
                inputId: pr,
                start: rr.start
              }
            } else tr[Kr] = rr
          }
          return pr && (tr.inputs = [...Lr.keys()].map((rr => rr.toJSON()))), tr
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sr;
          rr.stringify && (rr = rr.stringify);
          let Lr = "";
          return rr(this, (rr => {
            Lr += rr
          })), Lr
        }
        warn(rr, Lr, tr) {
          let pr = {
            node: this
          };
          for (let sr in tr) pr[sr] = tr[sr];
          return rr.warn(Lr, pr)
        }
        get proxyOf() {
          return this
        }
      }
      return uL = Cr, Cr.default = Cr, uL
    }

    function Et() {
      if (YL) return EL;
      YL = 1;
      let rr = Ht();
      class Lr extends rr {
        constructor(rr) {
          rr && "undefined" !== typeof rr.value && "string" !== typeof rr.value && (rr = {
            ...rr,
            value: String(rr.value)
          }), super(rr), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return EL = Lr, Lr.default = Lr, EL
    }

    function Yt() {
      if (iL) return FL;
      iL = 1;
      return FL = {
        nanoid: function() {
          let rr = "",
            Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Lr--;) rr += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return rr
        },
        customAlphabet: function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let tr = "",
              pr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lr;
            for (; pr--;) tr += rr[Math.random() * rr.length | 0];
            return tr
          }
        }
      }, FL
    }

    function Ft() {
      if (DL) return nL;
      DL = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Lr
      } = ZL, {
        existsSync: tr,
        readFileSync: pr
      } = ZL, {
        dirname: sr,
        join: Kr
      } = ZL;
      class Cr {
        constructor(rr, Lr) {
          if (!1 === Lr.map) return;
          this.loadAnnotation(rr), this.inline = this.startWith(this.annotation, "data:");
          let tr = Lr.map ? Lr.map.prev : void 0,
            pr = this.loadMap(Lr.from, tr);
          !this.mapFile && Lr.from && (this.mapFile = Lr.from), this.mapFile && (this.root = sr(this.mapFile)), pr && (this.text = pr)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new rr(this.text)), this.consumerCache
        }
        decodeInline(rr) {
          if (/^data:application\/json;charset=utf-?8,/.test(rr) || /^data:application\/json,/.test(rr)) return decodeURIComponent(rr.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(rr) || /^data:application\/json;base64,/.test(rr)) return Lr = rr.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Lr, "base64").toString() : window.atob(Lr);
          var Lr;
          let tr = rr.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + tr)
        }
        getAnnotationURL(rr) {
          return rr.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(rr) {
          return "object" === typeof rr && ("string" === typeof rr.mappings || "string" === typeof rr._mappings || Array.isArray(rr.sections))
        }
        loadAnnotation(rr) {
          let Lr = rr.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Lr) return;
          let tr = rr.lastIndexOf(Lr.pop()),
            pr = rr.indexOf("*/", tr);
          tr > -1 && pr > -1 && (this.annotation = this.getAnnotationURL(rr.substring(tr, pr)))
        }
        loadFile(rr) {
          if (this.root = sr(rr), tr(rr)) return this.mapFile = rr, pr(rr, "utf-8").toString().trim()
        }
        loadMap(tr, pr) {
          if (!1 === pr) return !1;
          if (pr) {
            if ("string" === typeof pr) return pr;
            if ("function" !== typeof pr) {
              if (pr instanceof rr) return Lr.fromSourceMap(pr).toString();
              if (pr instanceof Lr) return pr.toString();
              if (this.isMap(pr)) return JSON.stringify(pr);
              throw new Error("Unsupported previous source map format: " + pr.toString())
            } {
              let rr = pr(tr);
              if (rr) {
                let Lr = this.loadFile(rr);
                if (!Lr) throw new Error("Unable to load previous source map: " + rr.toString());
                return Lr
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let rr = this.annotation;
              return tr && (rr = Kr(sr(tr), rr)), this.loadFile(rr)
            }
          }
        }
        startWith(rr, Lr) {
          return !!rr && rr.substr(0, Lr.length) === Lr
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return nL = Cr, Cr.default = Cr, nL
    }

    function it() {
      if (JL) return TL;
      JL = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Lr
      } = ZL, {
        fileURLToPath: tr,
        pathToFileURL: pr
      } = ZL, {
        isAbsolute: sr,
        resolve: Kr
      } = ZL, {
        nanoid: Cr
      } = Yt(), br = ZL, kr = xL(), Sr = Ft(), Rr = Symbol("fromOffsetCache"), Nr = Boolean(rr && Lr), yr = Boolean(Kr && sr);
      class qr {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === rr || "undefined" === typeof rr || "object" === typeof rr && !rr.toString) throw new Error(`PostCSS received ${rr} instead of CSS string`);
          if (this.css = rr.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Lr.from && (!yr || /^\w+:\/\//.test(Lr.from) || sr(Lr.from) ? this.file = Lr.from : this.file = Kr(Lr.from)), yr && Nr) {
            let rr = new Sr(this.css, Lr);
            if (rr.text) {
              this.map = rr;
              let Lr = rr.consumer().file;
              !this.file && Lr && (this.file = this.mapResolve(Lr))
            }
          }
          this.file || (this.id = "<input css " + Cr(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(rr, Lr, tr) {
          let sr, Kr, Cr, br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Lr && "object" === typeof Lr) {
            let rr = Lr,
              pr = tr;
            if ("number" === typeof rr.offset) {
              let pr = this.fromOffset(rr.offset);
              Lr = pr.line, tr = pr.col
            } else Lr = rr.line, tr = rr.column;
            if ("number" === typeof pr.offset) {
              let rr = this.fromOffset(pr.offset);
              Kr = rr.line, Cr = rr.col
            } else Kr = pr.line, Cr = pr.column
          } else if (!tr) {
            let rr = this.fromOffset(Lr);
            Lr = rr.line, tr = rr.col
          }
          let Sr = this.origin(Lr, tr, Kr, Cr);
          return sr = Sr ? new kr(rr, void 0 === Sr.endLine ? Sr.line : {
            column: Sr.column,
            line: Sr.line
          }, void 0 === Sr.endLine ? Sr.column : {
            column: Sr.endColumn,
            line: Sr.endLine
          }, Sr.source, Sr.file, br.plugin) : new kr(rr, void 0 === Kr ? Lr : {
            column: tr,
            line: Lr
          }, void 0 === Kr ? tr : {
            column: Cr,
            line: Kr
          }, this.css, this.file, br.plugin), sr.input = {
            column: tr,
            endColumn: Cr,
            endLine: Kr,
            line: Lr,
            source: this.css
          }, this.file && (pr && (sr.input.url = pr(this.file).toString()), sr.input.file = this.file), sr
        }
        fromOffset(rr) {
          let Lr, tr;
          if (this[Rr]) tr = this[Rr];
          else {
            let rr = this.css.split("\n");
            tr = new Array(rr.length);
            let Lr = 0;
            for (let pr = 0, sr = rr.length; pr < sr; pr++) tr[pr] = Lr, Lr += rr[pr].length + 1;
            this[Rr] = tr
          }
          Lr = tr[tr.length - 1];
          let pr = 0;
          if (rr >= Lr) pr = tr.length - 1;
          else {
            let Lr, sr = tr.length - 2;
            for (; pr < sr;)
              if (Lr = pr + (sr - pr >> 1), rr < tr[Lr]) sr = Lr - 1;
              else {
                if (!(rr >= tr[Lr + 1])) {
                  pr = Lr;
                  break
                }
                pr = Lr + 1
              }
          }
          return {
            col: rr - tr[pr] + 1,
            line: pr + 1
          }
        }
        mapResolve(rr) {
          return /^\w+:\/\//.test(rr) ? rr : Kr(this.map.consumer().sourceRoot || this.map.root || ".", rr)
        }
        origin(rr, Lr, Kr, Cr) {
          if (!this.map) return !1;
          let br, kr, Sr = this.map.consumer(),
            Rr = Sr.originalPositionFor({
              column: Lr,
              line: rr
            });
          if (!Rr.source) return !1;
          "number" === typeof Kr && (br = Sr.originalPositionFor({
            column: Cr,
            line: Kr
          })), kr = sr(Rr.source) ? pr(Rr.source) : new URL(Rr.source, this.map.consumer().sourceRoot || pr(this.map.mapFile));
          let Nr = {
            column: Rr.column,
            endColumn: br && br.column,
            endLine: br && br.line,
            line: Rr.line,
            url: kr.toString()
          };
          if ("file:" === kr.protocol) {
            if (!tr) throw new Error("file: protocol is not available in this PostCSS build");
            Nr.file = tr(kr)
          }
          let yr = Sr.sourceContentFor(Rr.source);
          return yr && (Nr.source = yr), Nr
        }
        toJSON() {
          let rr = {};
          for (let Lr of ["hasBOM", "css", "file", "id"]) null != this[Lr] && (rr[Lr] = this[Lr]);
          return this.map && (rr.map = {
            ...this.map
          }, rr.map.consumerCache && (rr.map.consumerCache = void 0)), rr
        }
        get from() {
          return this.file || this.id
        }
      }
      return TL = qr, qr.default = qr, br && br.registerInput && br.registerInput(qr), TL
    }

    function nt() {
      if (PL) return WL;
      PL = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Lr
      } = ZL, {
        dirname: tr,
        relative: pr,
        resolve: sr,
        sep: Kr
      } = ZL, {
        pathToFileURL: Cr
      } = ZL, br = it(), kr = Boolean(rr && Lr), Sr = Boolean(tr && sr && pr && Kr);
      return WL = class {
        constructor(rr, Lr, tr, pr) {
          this.stringify = rr, this.mapOpts = tr.map || {}, this.root = Lr, this.opts = tr, this.css = pr, this.originalCSS = pr, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let rr;
          rr = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Lr = "\n";
          this.css.includes("\r\n") && (Lr = "\r\n"), this.css += Lr + "/*# sourceMappingURL=" + rr + " */"
        }
        applyPrevMaps() {
          for (let Lr of this.previous()) {
            let pr, sr = this.toUrl(this.path(Lr.file)),
              Kr = Lr.root || tr(Lr.file);
            !1 === this.mapOpts.sourcesContent ? (pr = new rr(Lr.text), pr.sourcesContent && (pr.sourcesContent = null)) : pr = Lr.consumer(), this.map.applySourceMap(pr, sr, this.toUrl(this.path(Kr)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let rr;
              for (let Lr = this.root.nodes.length - 1; Lr >= 0; Lr--) rr = this.root.nodes[Lr], "comment" === rr.type && 0 === rr.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Lr)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Sr && kr && this.isMap()) return this.generateMap();
          {
            let rr = "";
            return this.stringify(this.root, (Lr => {
              rr += Lr
            })), [rr]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let rr = this.previous()[0].consumer();
            rr.file = this.outputFile(), this.map = Lr.fromSourceMap(rr, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Lr({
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
          this.css = "", this.map = new Lr({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let rr, tr, pr = 1,
            sr = 1,
            Kr = "<no source>",
            Cr = {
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
          this.stringify(this.root, ((Lr, br, kr) => {
            if (this.css += Lr, br && "end" !== kr && (Cr.generated.line = pr, Cr.generated.column = sr - 1, br.source && br.source.start ? (Cr.source = this.sourcePath(br), Cr.original.line = br.source.start.line, Cr.original.column = br.source.start.column - 1, this.map.addMapping(Cr)) : (Cr.source = Kr, Cr.original.line = 1, Cr.original.column = 0, this.map.addMapping(Cr))), rr = Lr.match(/\n/g), rr ? (pr += rr.length, tr = Lr.lastIndexOf("\n"), sr = Lr.length - tr) : sr += Lr.length, br && "start" !== kr) {
              let rr = br.parent || {
                raws: {}
              };
              ("decl" === br.type || "atrule" === br.type && !br.nodes) && br === rr.last && !rr.raws.semicolon || (br.source && br.source.end ? (Cr.source = this.sourcePath(br), Cr.original.line = br.source.end.line, Cr.original.column = br.source.end.column - 1, Cr.generated.line = pr, Cr.generated.column = sr - 2, this.map.addMapping(Cr)) : (Cr.source = Kr, Cr.original.line = 1, Cr.original.column = 0, Cr.generated.line = pr, Cr.generated.column = sr - 1, this.map.addMapping(Cr)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((rr => rr.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let rr = this.mapOpts.annotation;
          return ("undefined" === typeof rr || !0 === rr) && (!this.previous().length || this.previous().some((rr => rr.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((rr => rr.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(rr) {
          if (this.mapOpts.absolute) return rr;
          if (60 === rr.charCodeAt(0)) return rr;
          if (/^\w+:\/\//.test(rr)) return rr;
          let Lr = this.memoizedPaths.get(rr);
          if (Lr) return Lr;
          let Kr = this.opts.to ? tr(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Kr = tr(sr(Kr, this.mapOpts.annotation)));
          let Cr = pr(Kr, rr);
          return this.memoizedPaths.set(rr, Cr), Cr
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((rr => {
              if (rr.source && rr.source.input.map) {
                let Lr = rr.source.input.map;
                this.previousMaps.includes(Lr) || this.previousMaps.push(Lr)
              }
            }));
            else {
              let rr = new br(this.originalCSS, this.opts);
              rr.map && this.previousMaps.push(rr.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let rr = {};
          if (this.root) this.root.walk((Lr => {
            if (Lr.source) {
              let tr = Lr.source.input.from;
              if (tr && !rr[tr]) {
                rr[tr] = !0;
                let pr = this.usesFileUrls ? this.toFileUrl(tr) : this.toUrl(this.path(tr));
                this.map.setSourceContent(pr, Lr.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let rr = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(rr, this.css)
          }
        }
        sourcePath(rr) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(rr.source.input.from) : this.toUrl(this.path(rr.source.input.from))
        }
        toBase64(rr) {
          return Buffer ? Buffer.from(rr).toString("base64") : window.btoa(unescape(encodeURIComponent(rr)))
        }
        toFileUrl(rr) {
          let Lr = this.memoizedFileURLs.get(rr);
          if (Lr) return Lr;
          if (Cr) {
            let Lr = Cr(rr).toString();
            return this.memoizedFileURLs.set(rr, Lr), Lr
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(rr) {
          let Lr = this.memoizedURLs.get(rr);
          if (Lr) return Lr;
          "\\" === Kr && (rr = rr.replace(/\\/g, "/"));
          let tr = encodeURI(rr).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(rr, tr), tr
        }
      }
    }

    function Dt() {
      if (OL) return oL;
      OL = 1;
      let rr = Ht();
      class Lr extends rr {
        constructor(rr) {
          super(rr), this.type = "comment"
        }
      }
      return oL = Lr, Lr.default = Lr, oL
    }

    function Tt() {
      if (dL) return AL;
      dL = 1;
      let rr, Lr, tr, pr, {
          isClean: sr,
          my: Kr
        } = lt(),
        Cr = Et(),
        br = Dt(),
        kr = Ht();

      function Sr(rr) {
        return rr.map((rr => (rr.nodes && (rr.nodes = Sr(rr.nodes)), delete rr.source, rr)))
      }

      function Rr(rr) {
        if (rr[sr] = !1, rr.proxyOf.nodes)
          for (let Lr of rr.proxyOf.nodes) Rr(Lr)
      }
      class Nr extends kr {
        append() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          for (let pr of Lr) {
            let rr = this.normalize(pr, this.last);
            for (let Lr of rr) this.proxyOf.nodes.push(Lr)
          }
          return this.markDirty(), this
        }
        cleanRaws(rr) {
          if (super.cleanRaws(rr), this.nodes)
            for (let Lr of this.nodes) Lr.cleanRaws(rr)
        }
        each(rr) {
          if (!this.proxyOf.nodes) return;
          let Lr, tr, pr = this.getIterator();
          for (; this.indexes[pr] < this.proxyOf.nodes.length && (Lr = this.indexes[pr], tr = rr(this.proxyOf.nodes[Lr], Lr), !1 !== tr);) this.indexes[pr] += 1;
          return delete this.indexes[pr], tr
        }
        every(rr) {
          return this.nodes.every(rr)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let rr = this.lastEach;
          return this.indexes[rr] = 0, rr
        }
        getProxyProcessor() {
          return {
            get: (rr, Lr) => "proxyOf" === Lr ? rr : rr[Lr] ? "each" === Lr || "string" === typeof Lr && Lr.startsWith("walk") ? function() {
              for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
              return rr[Lr](...pr.map((rr => "function" === typeof rr ? (Lr, tr) => rr(Lr.toProxy(), tr) : rr)))
            } : "every" === Lr || "some" === Lr ? tr => rr[Lr]((function(rr) {
              for (var Lr = arguments.length, pr = new Array(Lr > 1 ? Lr - 1 : 0), sr = 1; sr < Lr; sr++) pr[sr - 1] = arguments[sr];
              return tr(rr.toProxy(), ...pr)
            })) : "root" === Lr ? () => rr.root().toProxy() : "nodes" === Lr ? rr.nodes.map((rr => rr.toProxy())) : "first" === Lr || "last" === Lr ? rr[Lr].toProxy() : rr[Lr] : rr[Lr],
            set: (rr, Lr, tr) => (rr[Lr] === tr || (rr[Lr] = tr, "name" !== Lr && "params" !== Lr && "selector" !== Lr || rr.markDirty()), !0)
          }
        }
        index(rr) {
          return "number" === typeof rr ? rr : (rr.proxyOf && (rr = rr.proxyOf), this.proxyOf.nodes.indexOf(rr))
        }
        insertAfter(rr, Lr) {
          let tr, pr = this.index(rr),
            sr = this.normalize(Lr, this.proxyOf.nodes[pr]).reverse();
          pr = this.index(rr);
          for (let Kr of sr) this.proxyOf.nodes.splice(pr + 1, 0, Kr);
          for (let Kr in this.indexes) tr = this.indexes[Kr], pr < tr && (this.indexes[Kr] = tr + sr.length);
          return this.markDirty(), this
        }
        insertBefore(rr, Lr) {
          let tr, pr = this.index(rr),
            sr = 0 === pr && "prepend",
            Kr = this.normalize(Lr, this.proxyOf.nodes[pr], sr).reverse();
          pr = this.index(rr);
          for (let Cr of Kr) this.proxyOf.nodes.splice(pr, 0, Cr);
          for (let Cr in this.indexes) tr = this.indexes[Cr], pr <= tr && (this.indexes[Cr] = tr + Kr.length);
          return this.markDirty(), this
        }
        normalize(pr, kr) {
          if ("string" === typeof pr) pr = Sr(rr(pr).nodes);
          else if ("undefined" === typeof pr) pr = [];
          else if (Array.isArray(pr)) {
            pr = pr.slice(0);
            for (let rr of pr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if ("root" === pr.type && "document" !== this.type) {
            pr = pr.nodes.slice(0);
            for (let rr of pr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if (pr.type) pr = [pr];
          else if (pr.prop) {
            if ("undefined" === typeof pr.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof pr.value && (pr.value = String(pr.value)), pr = [new Cr(pr)]
          } else if (pr.selector) pr = [new Lr(pr)];
          else if (pr.name) pr = [new tr(pr)];
          else {
            if (!pr.text) throw new Error("Unknown node type in node creation");
            pr = [new br(pr)]
          }
          return pr.map((rr => (rr[Kr] || Nr.rebuild(rr), (rr = rr.proxyOf).parent && rr.parent.removeChild(rr), rr[sr] && Rr(rr), "undefined" === typeof rr.raws.before && kr && "undefined" !== typeof kr.raws.before && (rr.raws.before = kr.raws.before.replace(/\S/g, "")), rr.parent = this.proxyOf, rr)))
        }
        prepend() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          Lr = Lr.reverse();
          for (let pr of Lr) {
            let rr = this.normalize(pr, this.first, "prepend").reverse();
            for (let Lr of rr) this.proxyOf.nodes.unshift(Lr);
            for (let Lr in this.indexes) this.indexes[Lr] = this.indexes[Lr] + rr.length
          }
          return this.markDirty(), this
        }
        push(rr) {
          return rr.parent = this, this.proxyOf.nodes.push(rr), this
        }
        removeAll() {
          for (let rr of this.proxyOf.nodes) rr.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(rr) {
          let Lr;
          rr = this.index(rr), this.proxyOf.nodes[rr].parent = void 0, this.proxyOf.nodes.splice(rr, 1);
          for (let tr in this.indexes) Lr = this.indexes[tr], Lr >= rr && (this.indexes[tr] = Lr - 1);
          return this.markDirty(), this
        }
        replaceValues(rr, Lr, tr) {
          return tr || (tr = Lr, Lr = {}), this.walkDecls((pr => {
            Lr.props && !Lr.props.includes(pr.prop) || Lr.fast && !pr.value.includes(Lr.fast) || (pr.value = pr.value.replace(rr, tr))
          })), this.markDirty(), this
        }
        some(rr) {
          return this.nodes.some(rr)
        }
        walk(rr) {
          return this.each(((Lr, tr) => {
            let pr;
            try {
              pr = rr(Lr, tr)
            } catch (sr) {
              throw Lr.addToError(sr)
            }
            return !1 !== pr && Lr.walk && (pr = Lr.walk(rr)), pr
          }))
        }
        walkAtRules(rr, Lr) {
          return Lr ? rr instanceof RegExp ? this.walk(((tr, pr) => {
            if ("atrule" === tr.type && rr.test(tr.name)) return Lr(tr, pr)
          })) : this.walk(((tr, pr) => {
            if ("atrule" === tr.type && tr.name === rr) return Lr(tr, pr)
          })) : (Lr = rr, this.walk(((rr, tr) => {
            if ("atrule" === rr.type) return Lr(rr, tr)
          })))
        }
        walkComments(rr) {
          return this.walk(((Lr, tr) => {
            if ("comment" === Lr.type) return rr(Lr, tr)
          }))
        }
        walkDecls(rr, Lr) {
          return Lr ? rr instanceof RegExp ? this.walk(((tr, pr) => {
            if ("decl" === tr.type && rr.test(tr.prop)) return Lr(tr, pr)
          })) : this.walk(((tr, pr) => {
            if ("decl" === tr.type && tr.prop === rr) return Lr(tr, pr)
          })) : (Lr = rr, this.walk(((rr, tr) => {
            if ("decl" === rr.type) return Lr(rr, tr)
          })))
        }
        walkRules(rr, Lr) {
          return Lr ? rr instanceof RegExp ? this.walk(((tr, pr) => {
            if ("rule" === tr.type && rr.test(tr.selector)) return Lr(tr, pr)
          })) : this.walk(((tr, pr) => {
            if ("rule" === tr.type && tr.selector === rr) return Lr(tr, pr)
          })) : (Lr = rr, this.walk(((rr, tr) => {
            if ("rule" === rr.type) return Lr(rr, tr)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Nr.registerParse = Lr => {
        rr = Lr
      }, Nr.registerRule = rr => {
        Lr = rr
      }, Nr.registerAtRule = rr => {
        tr = rr
      }, Nr.registerRoot = rr => {
        pr = rr
      }, AL = Nr, Nr.default = Nr, Nr.rebuild = rr => {
        "atrule" === rr.type ? Object.setPrototypeOf(rr, tr.prototype) : "rule" === rr.type ? Object.setPrototypeOf(rr, Lr.prototype) : "decl" === rr.type ? Object.setPrototypeOf(rr, Cr.prototype) : "comment" === rr.type ? Object.setPrototypeOf(rr, br.prototype) : "root" === rr.type && Object.setPrototypeOf(rr, pr.prototype), rr[Kr] = !0, rr.nodes && rr.nodes.forEach((rr => {
          Nr.rebuild(rr)
        }))
      }, AL
    }

    function Jt() {
      if (XL) return IL;
      XL = 1;
      let rr, Lr, tr = Tt();
      class pr extends tr {
        constructor(rr) {
          super({
            type: "document",
            ...rr
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Lr, this, tr).stringify()
        }
      }
      return pr.registerLazyResult = Lr => {
        rr = Lr
      }, pr.registerProcessor = rr => {
        Lr = rr
      }, IL = pr, pr.default = pr, IL
    }

    function Wt() {
      if (hL) return ML;
      hL = 1;
      let rr = {};
      return ML = function(Lr) {
        rr[Lr] || (rr[Lr] = !0, "undefined" !== typeof console && console.warn && console.warn(Lr))
      }
    }

    function Pt() {
      if (GL) return mL;
      GL = 1;
      class rr {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = rr, Lr.node && Lr.node.source) {
            let rr = Lr.node.rangeBy(Lr);
            this.line = rr.start.line, this.column = rr.start.column, this.endLine = rr.end.line, this.endColumn = rr.end.column
          }
          for (let tr in Lr) this[tr] = Lr[tr]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return mL = rr, rr.default = rr, mL
    }

    function ot() {
      if (VL) return QL;
      VL = 1;
      let rr = Pt();
      class Lr {
        constructor(rr, Lr, tr) {
          this.processor = rr, this.messages = [], this.root = Lr, this.opts = tr, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          tr.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (tr.plugin = this.lastPlugin.postcssPlugin);
          let pr = new rr(Lr, tr);
          return this.messages.push(pr), pr
        }
        warnings() {
          return this.messages.filter((rr => "warning" === rr.type))
        }
        get content() {
          return this.css
        }
      }
      return QL = Lr, Lr.default = Lr, QL
    }

    function Ot() {
      if (Lt) return rt;
      Lt = 1;
      let rr = Tt();
      class Lr extends rr {
        constructor(rr) {
          super(rr), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return rt = Lr, Lr.default = Lr, rr.registerAtRule(Lr), rt
    }

    function At() {
      if (pt) return tt;
      pt = 1;
      let rr, Lr, tr = Tt();
      class pr extends tr {
        constructor(rr) {
          super(rr), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(rr, Lr, tr) {
          let pr = super.normalize(rr);
          if (Lr)
            if ("prepend" === tr) this.nodes.length > 1 ? Lr.raws.before = this.nodes[1].raws.before : delete Lr.raws.before;
            else if (this.first !== Lr)
            for (let sr of pr) sr.raws.before = Lr.raws.before;
          return pr
        }
        removeChild(rr, Lr) {
          let tr = this.index(rr);
          return !Lr && 0 === tr && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[tr].raws.before), super.removeChild(rr)
        }
        toResult() {
          let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Lr, this, tr).stringify()
        }
      }
      return pr.registerLazyResult = Lr => {
        rr = Lr
      }, pr.registerProcessor = rr => {
        Lr = rr
      }, tt = pr, pr.default = pr, tr.registerRoot(pr), tt
    }

    function dt() {
      if (Kt) return st;
      Kt = 1;
      let rr = {
        comma: Lr => rr.split(Lr, [","], !0),
        space: Lr => rr.split(Lr, [" ", "\n", "\t"]),
        split(rr, Lr, tr) {
          let pr = [],
            sr = "",
            Kr = !1,
            Cr = 0,
            br = !1,
            kr = "",
            Sr = !1;
          for (let Rr of rr) Sr ? Sr = !1 : "\\" === Rr ? Sr = !0 : br ? Rr === kr && (br = !1) : '"' === Rr || "'" === Rr ? (br = !0, kr = Rr) : "(" === Rr ? Cr += 1 : ")" === Rr ? Cr > 0 && (Cr -= 1) : 0 === Cr && Lr.includes(Rr) && (Kr = !0), Kr ? ("" !== sr && pr.push(sr.trim()), sr = "", Kr = !1) : sr += Rr;
          return (tr || "" !== sr) && pr.push(sr.trim()), pr
        }
      };
      return st = rr, rr.default = rr, st
    }

    function It() {
      if (bt) return Ct;
      bt = 1;
      let rr = Tt(),
        Lr = dt();
      class tr extends rr {
        constructor(rr) {
          super(rr), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Lr.comma(this.selector)
        }
        set selectors(rr) {
          let Lr = this.selector ? this.selector.match(/,\s*/) : null,
            tr = Lr ? Lr[0] : "," + this.raw("between", "beforeOpen");
          this.selector = rr.join(tr)
        }
      }
      return Ct = tr, tr.default = tr, rr.registerRule(tr), Ct
    }

    function Xt() {
      if (St) return kt;
      St = 1;
      let rr = Et(),
        Lr = function() {
          if (UL) return zL;
          UL = 1;
          const rr = "'".charCodeAt(0),
            Lr = '"'.charCodeAt(0),
            tr = "\\".charCodeAt(0),
            pr = "/".charCodeAt(0),
            sr = "\n".charCodeAt(0),
            Kr = " ".charCodeAt(0),
            Cr = "\f".charCodeAt(0),
            br = "\t".charCodeAt(0),
            kr = "\r".charCodeAt(0),
            Sr = "[".charCodeAt(0),
            Rr = "]".charCodeAt(0),
            Nr = "(".charCodeAt(0),
            yr = ")".charCodeAt(0),
            qr = "{".charCodeAt(0),
            Br = "}".charCodeAt(0),
            ar = ";".charCodeAt(0),
            er = "*".charCodeAt(0),
            Zr = ":".charCodeAt(0),
            vr = "@".charCodeAt(0),
            wr = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            xr = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            jr = /.[\r\n"'(/\\]/,
            gr = /[\da-f]/i;
          return zL = function(cr) {
            let lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Jr = cr.css.valueOf(),
              Wr = Tr.ignoreErrors,
              Pr = Jr.length,
              or = 0,
              Or = [],
              Ar = [];

            function dr(rr) {
              throw cr.error("Unclosed " + rr, or)
            }
            return {
              back: function(rr) {
                Ar.push(rr)
              },
              endOfFile: function() {
                return 0 === Ar.length && or >= Pr
              },
              nextToken: function(cr) {
                if (Ar.length) return Ar.pop();
                if (or >= Pr) return;
                let Tr = !!cr && cr.ignoreUnclosed;
                switch (lr = Jr.charCodeAt(or), lr) {
                  case sr:
                  case Kr:
                  case br:
                  case kr:
                  case Cr:
                    fr = or;
                    do {
                      fr += 1, lr = Jr.charCodeAt(fr)
                    } while (lr === Kr || lr === sr || lr === br || lr === kr || lr === Cr);
                    Dr = ["space", Jr.slice(or, fr)], or = fr - 1;
                    break;
                  case Sr:
                  case Rr:
                  case qr:
                  case Br:
                  case Zr:
                  case ar:
                  case yr: {
                    let rr = String.fromCharCode(lr);
                    Dr = [rr, rr, or];
                    break
                  }
                  case Nr:
                    if (ir = Or.length ? Or.pop()[1] : "", nr = Jr.charCodeAt(or + 1), "url" === ir && nr !== rr && nr !== Lr && nr !== Kr && nr !== sr && nr !== br && nr !== Cr && nr !== kr) {
                      fr = or;
                      do {
                        if (Yr = !1, fr = Jr.indexOf(")", fr + 1), -1 === fr) {
                          if (Wr || Tr) {
                            fr = or;
                            break
                          }
                          dr("bracket")
                        }
                        for (Fr = fr; Jr.charCodeAt(Fr - 1) === tr;) Fr -= 1, Yr = !Yr
                      } while (Yr);
                      Dr = ["brackets", Jr.slice(or, fr + 1), or, fr], or = fr
                    } else fr = Jr.indexOf(")", or + 1), Hr = Jr.slice(or, fr + 1), -1 === fr || jr.test(Hr) ? Dr = ["(", "(", or] : (Dr = ["brackets", Hr, or, fr], or = fr);
                    break;
                  case rr:
                  case Lr:
                    ur = lr === rr ? "'" : '"', fr = or;
                    do {
                      if (Yr = !1, fr = Jr.indexOf(ur, fr + 1), -1 === fr) {
                        if (Wr || Tr) {
                          fr = or + 1;
                          break
                        }
                        dr("string")
                      }
                      for (Fr = fr; Jr.charCodeAt(Fr - 1) === tr;) Fr -= 1, Yr = !Yr
                    } while (Yr);
                    Dr = ["string", Jr.slice(or, fr + 1), or, fr], or = fr;
                    break;
                  case vr:
                    wr.lastIndex = or + 1, wr.test(Jr), fr = 0 === wr.lastIndex ? Jr.length - 1 : wr.lastIndex - 2, Dr = ["at-word", Jr.slice(or, fr + 1), or, fr], or = fr;
                    break;
                  case tr:
                    for (fr = or, Er = !0; Jr.charCodeAt(fr + 1) === tr;) fr += 1, Er = !Er;
                    if (lr = Jr.charCodeAt(fr + 1), Er && lr !== pr && lr !== Kr && lr !== sr && lr !== br && lr !== kr && lr !== Cr && (fr += 1, gr.test(Jr.charAt(fr)))) {
                      for (; gr.test(Jr.charAt(fr + 1));) fr += 1;
                      Jr.charCodeAt(fr + 1) === Kr && (fr += 1)
                    }
                    Dr = ["word", Jr.slice(or, fr + 1), or, fr], or = fr;
                    break;
                  default:
                    lr === pr && Jr.charCodeAt(or + 1) === er ? (fr = Jr.indexOf("*/", or + 2) + 1, 0 === fr && (Wr || Tr ? fr = Jr.length : dr("comment")), Dr = ["comment", Jr.slice(or, fr + 1), or, fr], or = fr) : (xr.lastIndex = or + 1, xr.test(Jr), fr = 0 === xr.lastIndex ? Jr.length - 1 : xr.lastIndex - 2, Dr = ["word", Jr.slice(or, fr + 1), or, fr], Or.push(Dr), or = fr)
                }
                return or++, Dr
              },
              position: function() {
                return or
              }
            }
          }, zL
        }(),
        tr = Dt(),
        pr = Ot(),
        sr = At(),
        Kr = It();
      const Cr = {
        empty: !0,
        space: !0
      };
      return kt = class {
        constructor(rr) {
          this.input = rr, this.root = new sr, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: rr,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(rr) {
          let Lr, tr, sr, Kr = new pr;
          Kr.name = rr[1].slice(1), "" === Kr.name && this.unnamedAtrule(Kr, rr), this.init(Kr, rr[2]);
          let Cr = !1,
            br = !1,
            kr = [],
            Sr = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Lr = (rr = this.tokenizer.nextToken())[0], "(" === Lr || "[" === Lr ? Sr.push("(" === Lr ? ")" : "]") : "{" === Lr && Sr.length > 0 ? Sr.push("}") : Lr === Sr[Sr.length - 1] && Sr.pop(), 0 === Sr.length) {
              if (";" === Lr) {
                Kr.source.end = this.ZH(rr[2]), Kr.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Lr) {
                br = !0;
                break
              }
              if ("}" === Lr) {
                if (kr.length > 0) {
                  for (sr = kr.length - 1, tr = kr[sr]; tr && "space" === tr[0];) tr = kr[--sr];
                  tr && (Kr.source.end = this.ZH(tr[3] || tr[2]), Kr.source.end.offset++)
                }
                this.end(rr);
                break
              }
              kr.push(rr)
            } else kr.push(rr);
            if (this.tokenizer.endOfFile()) {
              Cr = !0;
              break
            }
          }
          Kr.raws.between = this.spacesAndCommentsFromEnd(kr), kr.length ? (Kr.raws.afterName = this.spacesAndCommentsFromStart(kr), this.raw(Kr, "params", kr), Cr && (rr = kr[kr.length - 1], Kr.source.end = this.ZH(rr[3] || rr[2]), Kr.source.end.offset++, this.spaces = Kr.raws.between, Kr.raws.between = "")) : (Kr.raws.afterName = "", Kr.params = ""), br && (Kr.nodes = [], this.current = Kr)
        }
        checkMissedSemicolon(rr) {
          let Lr = this.colon(rr);
          if (!1 === Lr) return;
          let tr, pr = 0;
          for (let sr = Lr - 1; sr >= 0 && (tr = rr[sr], "space" === tr[0] || (pr += 1, 2 !== pr)); sr--);
          throw this.input.error("Missed semicolon", "word" === tr[0] ? tr[3] + 1 : tr[2])
        }
        colon(rr) {
          let Lr, tr, pr, sr = 0;
          for (let [Kr, Cr] of rr.entries()) {
            if (Lr = Cr, tr = Lr[0], "(" === tr && (sr += 1), ")" === tr && (sr -= 1), 0 === sr && ":" === tr) {
              if (pr) {
                if ("word" === pr[0] && "progid" === pr[1]) continue;
                return Kr
              }
              this.doubleColon(Lr)
            }
            pr = Lr
          }
          return !1
        }
        comment(rr) {
          let Lr = new tr;
          this.init(Lr, rr[2]), Lr.source.end = this.ZH(rr[3] || rr[2]), Lr.source.end.offset++;
          let pr = rr[1].slice(2, -2);
          if (/^\s*$/.test(pr)) Lr.text = "", Lr.raws.left = pr, Lr.raws.right = "";
          else {
            let rr = pr.match(/^(\s*)([^]*\S)(\s*)$/);
            Lr.text = rr[2], Lr.raws.left = rr[1], Lr.raws.right = rr[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Lr(this.input)
        }
        decl(Lr, tr) {
          let pr = new rr;
          this.init(pr, Lr[0][2]);
          let sr, Kr = Lr[Lr.length - 1];
          for (";" === Kr[0] && (this.semicolon = !0, Lr.pop()), pr.source.end = this.ZH(Kr[3] || Kr[2] || function(rr) {
              for (let Lr = rr.length - 1; Lr >= 0; Lr--) {
                let tr = rr[Lr],
                  pr = tr[3] || tr[2];
                if (pr) return pr
              }
            }(Lr)), pr.source.end.offset++;
            "word" !== Lr[0][0];) 1 === Lr.length && this.unknownWord(Lr), pr.raws.before += Lr.shift()[1];
          for (pr.source.start = this.ZH(Lr[0][2]), pr.prop = ""; Lr.length;) {
            let rr = Lr[0][0];
            if (":" === rr || "space" === rr || "comment" === rr) break;
            pr.prop += Lr.shift()[1]
          }
          for (pr.raws.between = ""; Lr.length;) {
            if (sr = Lr.shift(), ":" === sr[0]) {
              pr.raws.between += sr[1];
              break
            }
            "word" === sr[0] && /\w/.test(sr[1]) && this.unknownWord([sr]), pr.raws.between += sr[1]
          }
          "_" !== pr.prop[0] && "*" !== pr.prop[0] || (pr.raws.before += pr.prop[0], pr.prop = pr.prop.slice(1));
          let Cr, br = [];
          for (; Lr.length && (Cr = Lr[0][0], "space" === Cr || "comment" === Cr);) br.push(Lr.shift());
          this.precheckMissedSemicolon(Lr);
          for (let rr = Lr.length - 1; rr >= 0; rr--) {
            if (sr = Lr[rr], "!important" === sr[1].toLowerCase()) {
              pr.important = !0;
              let tr = this.stringFrom(Lr, rr);
              tr = this.spacesFromEnd(Lr) + tr, " !important" !== tr && (pr.raws.important = tr);
              break
            }
            if ("important" === sr[1].toLowerCase()) {
              let tr = Lr.slice(0),
                sr = "";
              for (let Lr = rr; Lr > 0; Lr--) {
                let rr = tr[Lr][0];
                if (0 === sr.trim().indexOf("!") && "space" !== rr) break;
                sr = tr.pop()[1] + sr
              }
              0 === sr.trim().indexOf("!") && (pr.important = !0, pr.raws.important = sr, Lr = tr)
            }
            if ("space" !== sr[0] && "comment" !== sr[0]) break
          }
          Lr.some((rr => "space" !== rr[0] && "comment" !== rr[0])) && (pr.raws.between += br.map((rr => rr[1])).join(""), br = []), this.raw(pr, "value", br.concat(Lr), tr), pr.value.includes(":") && !tr && this.checkMissedSemicolon(Lr)
        }
        doubleColon(rr) {
          throw this.input.error("Double colon", {
            offset: rr[2]
          }, {
            offset: rr[2] + rr[1].length
          })
        }
        emptyRule(rr) {
          let Lr = new Kr;
          this.init(Lr, rr[2]), Lr.selector = "", Lr.raws.between = "", this.current = Lr
        }
        end(rr) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.ZH(rr[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(rr)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.ZH(this.tokenizer.position())
        }
        freeSemicolon(rr) {
          if (this.spaces += rr[1], this.current.nodes) {
            let rr = this.current.nodes[this.current.nodes.length - 1];
            rr && "rule" === rr.type && !rr.raws.ownSemicolon && (rr.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        ZH(rr) {
          let Lr = this.input.fromOffset(rr);
          return {
            column: Lr.col,
            line: Lr.line,
            offset: rr
          }
        }
        init(rr, Lr) {
          this.current.push(rr), rr.source = {
            input: this.input,
            start: this.ZH(Lr)
          }, rr.raws.before = this.spaces, this.spaces = "", "comment" !== rr.type && (this.semicolon = !1)
        }
        other(rr) {
          let Lr = !1,
            tr = null,
            pr = !1,
            sr = null,
            Kr = [],
            Cr = rr[1].startsWith("--"),
            br = [],
            kr = rr;
          for (; kr;) {
            if (tr = kr[0], br.push(kr), "(" === tr || "[" === tr) sr || (sr = kr), Kr.push("(" === tr ? ")" : "]");
            else if (Cr && pr && "{" === tr) sr || (sr = kr), Kr.push("}");
            else if (0 === Kr.length) {
              if (";" === tr) {
                if (pr) return void this.decl(br, Cr);
                break
              }
              if ("{" === tr) return void this.rule(br);
              if ("}" === tr) {
                this.tokenizer.back(br.pop()), Lr = !0;
                break
              }
              ":" === tr && (pr = !0)
            } else tr === Kr[Kr.length - 1] && (Kr.pop(), 0 === Kr.length && (sr = null));
            kr = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Lr = !0), Kr.length > 0 && this.unclosedBracket(sr), Lr && pr) {
            if (!Cr)
              for (; br.length && (kr = br[br.length - 1][0], "space" === kr || "comment" === kr);) this.tokenizer.back(br.pop());
            this.decl(br, Cr)
          } else this.unknownWord(br)
        }
        parse() {
          let rr;
          for (; !this.tokenizer.endOfFile();) switch (rr = this.tokenizer.nextToken(), rr[0]) {
            case "space":
              this.spaces += rr[1];
              break;
            case ";":
              this.freeSemicolon(rr);
              break;
            case "}":
              this.end(rr);
              break;
            case "comment":
              this.comment(rr);
              break;
            case "at-word":
              this.atrule(rr);
              break;
            case "{":
              this.emptyRule(rr);
              break;
            default:
              this.other(rr)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(rr, Lr, tr, pr) {
          let sr, Kr, br, kr, Sr = tr.length,
            Rr = "",
            Nr = !0;
          for (let yr = 0; yr < Sr; yr += 1) sr = tr[yr], Kr = sr[0], "space" !== Kr || yr !== Sr - 1 || pr ? "comment" === Kr ? (kr = tr[yr - 1] ? tr[yr - 1][0] : "empty", br = tr[yr + 1] ? tr[yr + 1][0] : "empty", Cr[kr] || Cr[br] || "," === Rr.slice(-1) ? Nr = !1 : Rr += sr[1]) : Rr += sr[1] : Nr = !1;
          if (!Nr) {
            let pr = tr.reduce(((rr, Lr) => rr + Lr[1]), "");
            rr.raws[Lr] = {
              raw: pr,
              value: Rr
            }
          }
          rr[Lr] = Rr
        }
        rule(rr) {
          rr.pop();
          let Lr = new Kr;
          this.init(Lr, rr[0][2]), Lr.raws.between = this.spacesAndCommentsFromEnd(rr), this.raw(Lr, "selector", rr), this.current = Lr
        }
        spacesAndCommentsFromEnd(rr) {
          let Lr, tr = "";
          for (; rr.length && (Lr = rr[rr.length - 1][0], "space" === Lr || "comment" === Lr);) tr = rr.pop()[1] + tr;
          return tr
        }
        spacesAndCommentsFromStart(rr) {
          let Lr, tr = "";
          for (; rr.length && (Lr = rr[0][0], "space" === Lr || "comment" === Lr);) tr += rr.shift()[1];
          return tr
        }
        spacesFromEnd(rr) {
          let Lr, tr = "";
          for (; rr.length && (Lr = rr[rr.length - 1][0], "space" === Lr);) tr = rr.pop()[1] + tr;
          return tr
        }
        stringFrom(rr, Lr) {
          let tr = "";
          for (let pr = Lr; pr < rr.length; pr++) tr += rr[pr][1];
          return rr.splice(Lr, rr.length - Lr), tr
        }
        unclosedBlock() {
          let rr = this.current.source.start;
          throw this.input.error("Unclosed block", rr.line, rr.column)
        }
        unclosedBracket(rr) {
          throw this.input.error("Unclosed bracket", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unexpectedClose(rr) {
          throw this.input.error("Unexpected }", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unknownWord(rr) {
          throw this.input.error("Unknown word", {
            offset: rr[0][2]
          }, {
            offset: rr[0][2] + rr[0][1].length
          })
        }
        unnamedAtrule(rr, Lr) {
          throw this.input.error("At-rule without name", {
            offset: Lr[2]
          }, {
            offset: Lr[2] + Lr[1].length
          })
        }
      }
    }

    function Mt() {
      if (Nt) return Rt;
      Nt = 1;
      let rr = Tt(),
        Lr = Xt(),
        tr = it();

      function pr(rr, pr) {
        let sr = new tr(rr, pr),
          Kr = new Lr(sr);
        try {
          Kr.parse()
        } catch (Cr) {
          throw Cr
        }
        return Kr.root
      }
      return Rt = pr, pr.default = pr, rr.registerParse(pr), Rt
    }

    function ht() {
      if (qt) return yt;
      qt = 1;
      let {
        isClean: rr,
        my: Lr
      } = lt(), tr = nt(), pr = ut(), sr = Tt(), Kr = Jt(), Cr = (Wt(), ot()), br = Mt(), kr = At();
      const Sr = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Rr = {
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
        Nr = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function yr(rr) {
        return "object" === typeof rr && "function" === typeof rr.then
      }

      function qr(rr) {
        let Lr = !1,
          tr = Sr[rr.type];
        return "decl" === rr.type ? Lr = rr.prop.toLowerCase() : "atrule" === rr.type && (Lr = rr.name.toLowerCase()), Lr && rr.append ? [tr, tr + "-" + Lr, 0, tr + "Exit", tr + "Exit-" + Lr] : Lr ? [tr, tr + "-" + Lr, tr + "Exit", tr + "Exit-" + Lr] : rr.append ? [tr, 0, tr + "Exit"] : [tr, tr + "Exit"]
      }

      function Br(rr) {
        let Lr;
        return Lr = "document" === rr.type ? ["Document", 0, "DocumentExit"] : "root" === rr.type ? ["Root", 0, "RootExit"] : qr(rr), {
          eventIndex: 0,
          events: Lr,
          iterator: 0,
          node: rr,
          visitorIndex: 0,
          visitors: []
        }
      }

      function ar(Lr) {
        return Lr[rr] = !1, Lr.nodes && Lr.nodes.forEach((rr => ar(rr))), Lr
      }
      let er = {};
      class Zr {
        constructor(rr, tr, pr) {
          let Kr;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof tr || null === tr || "root" !== tr.type && "document" !== tr.type)
            if (tr instanceof Zr || tr instanceof Cr) Kr = ar(tr.root), tr.map && ("undefined" === typeof pr.map && (pr.map = {}), pr.map.inline || (pr.map.inline = !1), pr.map.prev = tr.map);
            else {
              let rr = br;
              pr.syntax && (rr = pr.syntax.parse), pr.parser && (rr = pr.parser), rr.parse && (rr = rr.parse);
              try {
                Kr = rr(tr, pr)
              } catch (kr) {
                this.processed = !0, this.error = kr
              }
              Kr && !Kr[Lr] && sr.rebuild(Kr)
            }
          else Kr = ar(tr);
          this.result = new Cr(rr, Kr, pr), this.helpers = {
            ...er,
            postcss: er,
            result: this.result
          }, this.plugins = this.processor.plugins.map((rr => "object" === typeof rr && rr.prepare ? {
            ...rr,
            ...rr.prepare(this.result)
          } : rr))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (rr) {
          return this.async().catch(rr)
        } finally(rr) {
          return this.async().then(rr, rr)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(rr, Lr) {
          let tr = this.result.lastPlugin;
          try {
            Lr && Lr.addToError(rr), this.error = rr, "CssSyntaxError" !== rr.name || rr.plugin ? tr.postcssVersion : (rr.plugin = tr.postcssPlugin, rr.setMessage())
          } catch (pr) {
            console && console.error && console.error(pr)
          }
          return rr
        }
        prepareVisitors() {
          this.listeners = {};
          let rr = (rr, Lr, tr) => {
            this.listeners[Lr] || (this.listeners[Lr] = []), this.listeners[Lr].push([rr, tr])
          };
          for (let Lr of this.plugins)
            if ("object" === typeof Lr)
              for (let tr in Lr) {
                if (!Rr[tr] && /^[A-Z]/.test(tr)) throw new Error(`Unknown event ${tr} in ${Lr.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Nr[tr])
                  if ("object" === typeof Lr[tr])
                    for (let pr in Lr[tr]) rr(Lr, "*" === pr ? tr : tr + "-" + pr.toLowerCase(), Lr[tr][pr]);
                  else "function" === typeof Lr[tr] && rr(Lr, tr, Lr[tr])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let rr = 0; rr < this.plugins.length; rr++) {
            let tr = this.plugins[rr],
              pr = this.runOnRoot(tr);
            if (yr(pr)) try {
              await pr
            } catch (Lr) {
              throw this.handleError(Lr)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lr = this.result.root;
            for (; !Lr[rr];) {
              Lr[rr] = !0;
              let pr = [Br(Lr)];
              for (; pr.length > 0;) {
                let rr = this.visitTick(pr);
                if (yr(rr)) try {
                  await rr
                } catch (tr) {
                  let rr = pr[pr.length - 1].node;
                  throw this.handleError(tr, rr)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [rr, pr] of this.listeners.OnceExit) {
                this.result.lastPlugin = rr;
                try {
                  if ("document" === Lr.type) {
                    let rr = Lr.nodes.map((rr => pr(rr, this.helpers)));
                    await Promise.all(rr)
                  } else await pr(Lr, this.helpers)
                } catch (tr) {
                  throw this.handleError(tr)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(rr) {
          this.result.lastPlugin = rr;
          try {
            if ("object" === typeof rr && rr.Once) {
              if ("document" === this.result.root.type) {
                let Lr = this.result.root.nodes.map((Lr => rr.Once(Lr, this.helpers)));
                return yr(Lr[0]) ? Promise.all(Lr) : Lr
              }
              return rr.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof rr) return rr(this.result.root, this.result)
          } catch (Lr) {
            throw this.handleError(Lr)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let rr = this.result.opts,
            Lr = pr;
          rr.syntax && (Lr = rr.syntax.stringify), rr.stringifier && (Lr = rr.stringifier), Lr.stringify && (Lr = Lr.stringify);
          let sr = new tr(Lr, this.result.root, this.result.opts).generate();
          return this.result.css = sr[0], this.result.map = sr[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let rr of this.plugins) {
            if (yr(this.runOnRoot(rr))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lr = this.result.root;
            for (; !Lr[rr];) Lr[rr] = !0, this.walkSync(Lr);
            if (this.listeners.OnceExit)
              if ("document" === Lr.type)
                for (let rr of Lr.nodes) this.visitSync(this.listeners.OnceExit, rr);
              else this.visitSync(this.listeners.OnceExit, Lr)
          }
          return this.result
        }
        then(rr, Lr) {
          return this.async().then(rr, Lr)
        }
        toString() {
          return this.css
        }
        visitSync(rr, Lr) {
          for (let [pr, sr] of rr) {
            let rr;
            this.result.lastPlugin = pr;
            try {
              rr = sr(Lr, this.helpers)
            } catch (tr) {
              throw this.handleError(tr, Lr.proxyOf)
            }
            if ("root" !== Lr.type && "document" !== Lr.type && !Lr.parent) return !0;
            if (yr(rr)) throw this.getAsyncError()
          }
        }
        visitTick(Lr) {
          let tr = Lr[Lr.length - 1],
            {
              node: pr,
              visitors: sr
            } = tr;
          if ("root" !== pr.type && "document" !== pr.type && !pr.parent) return void Lr.pop();
          if (sr.length > 0 && tr.visitorIndex < sr.length) {
            let [rr, Lr] = sr[tr.visitorIndex];
            tr.visitorIndex += 1, tr.visitorIndex === sr.length && (tr.visitors = [], tr.visitorIndex = 0), this.result.lastPlugin = rr;
            try {
              return Lr(pr.toProxy(), this.helpers)
            } catch (Cr) {
              throw this.handleError(Cr, pr)
            }
          }
          if (0 !== tr.iterator) {
            let sr, Kr = tr.iterator;
            for (; sr = pr.nodes[pr.indexes[Kr]];)
              if (pr.indexes[Kr] += 1, !sr[rr]) return sr[rr] = !0, void Lr.push(Br(sr));
            tr.iterator = 0, delete pr.indexes[Kr]
          }
          let Kr = tr.events;
          for (; tr.eventIndex < Kr.length;) {
            let Lr = Kr[tr.eventIndex];
            if (tr.eventIndex += 1, 0 === Lr) return void(pr.nodes && pr.nodes.length && (pr[rr] = !0, tr.iterator = pr.getIterator()));
            if (this.listeners[Lr]) return void(tr.visitors = this.listeners[Lr])
          }
          Lr.pop()
        }
        walkSync(Lr) {
          Lr[rr] = !0;
          let tr = qr(Lr);
          for (let pr of tr)
            if (0 === pr) Lr.nodes && Lr.each((Lr => {
              Lr[rr] || this.walkSync(Lr)
            }));
            else {
              let rr = this.listeners[pr];
              if (rr && this.visitSync(rr, Lr.toProxy())) return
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
      return Zr.registerPostcss = rr => {
        er = rr
      }, yt = Zr, Zr.default = Zr, kr.registerLazyResult(Zr), Kr.registerLazyResult(Zr), yt
    }

    function mt() {
      if (vt) return Zt;
      vt = 1;
      let rr = function() {
          if (et) return Bt;
          et = 1;
          let rr = nt(),
            Lr = ut(),
            tr = (Wt(), Mt());
          const pr = ot();
          class sr {
            constructor(tr, sr, Kr) {
              let Cr;
              sr = sr.toString(), this.stringified = !1, this._processor = tr, this._css = sr, this._opts = Kr, this._map = void 0;
              let br = Lr;
              this.result = new pr(this._processor, Cr, this._opts), this.result.css = sr;
              let kr = this;
              Object.defineProperty(this.result, "root", {
                get: () => kr.root
              });
              let Sr = new rr(br, Cr, this._opts, sr);
              if (Sr.isMap()) {
                let [rr, Lr] = Sr.generate();
                rr && (this.result.css = rr), Lr && (this.result.map = Lr)
              } else Sr.clearAnnotation(), this.result.css = Sr.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (rr) {
              return this.async().catch(rr)
            } finally(rr) {
              return this.async().then(rr, rr)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(rr, Lr) {
              return this.async().then(rr, Lr)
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
              let rr, Lr = tr;
              try {
                rr = Lr(this._css, this._opts)
              } catch (pr) {
                this.error = pr
              }
              if (this.error) throw this.error;
              return this._root = rr, rr
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Bt = sr, sr.default = sr, Bt
        }(),
        Lr = ht(),
        tr = Jt(),
        pr = At();
      class sr {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(rr)
        }
        normalize(rr) {
          let Lr = [];
          for (let tr of rr)
            if (!0 === tr.postcss ? tr = tr() : tr.postcss && (tr = tr.postcss), "object" === typeof tr && Array.isArray(tr.plugins)) Lr = Lr.concat(tr.plugins);
            else if ("object" === typeof tr && tr.postcssPlugin) Lr.push(tr);
          else if ("function" === typeof tr) Lr.push(tr);
          else {
            if ("object" !== typeof tr || !tr.parse && !tr.stringify) throw new Error(tr + " is not a PostCSS plugin")
          }
          return Lr
        }
        process(tr) {
          let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || pr.parser || pr.stringifier || pr.syntax ? new Lr(this, tr, pr) : new rr(this, tr, pr)
        }
        use(rr) {
          return this.plugins = this.plugins.concat(this.normalize([rr])), this
        }
      }
      return Zt = sr, sr.default = sr, pr.registerProcessor(sr), tr.registerProcessor(sr), Zt
    }
    const Gt = yL(function() {
      if (gt) return jt;
      gt = 1;
      let rr = xL(),
        Lr = Et(),
        tr = ht(),
        pr = Tt(),
        sr = mt(),
        Kr = ut(),
        Cr = function() {
          if (xt) return wt;
          xt = 1;
          let rr = Et(),
            Lr = Ft(),
            tr = Dt(),
            pr = Ot(),
            sr = it(),
            Kr = At(),
            Cr = It();

          function br(kr, Sr) {
            if (Array.isArray(kr)) return kr.map((rr => br(rr)));
            let {
              inputs: Rr,
              ...Nr
            } = kr;
            if (Rr) {
              Sr = [];
              for (let rr of Rr) {
                let tr = {
                  ...rr,
                  __proto__: sr.prototype
                };
                tr.map && (tr.map = {
                  ...tr.map,
                  __proto__: Lr.prototype
                }), Sr.push(tr)
              }
            }
            if (Nr.nodes && (Nr.nodes = kr.nodes.map((rr => br(rr, Sr)))), Nr.source) {
              let {
                inputId: rr,
                ...Lr
              } = Nr.source;
              Nr.source = Lr, null != rr && (Nr.source.input = Sr[rr])
            }
            if ("root" === Nr.type) return new Kr(Nr);
            if ("decl" === Nr.type) return new rr(Nr);
            if ("rule" === Nr.type) return new Cr(Nr);
            if ("comment" === Nr.type) return new tr(Nr);
            if ("atrule" === Nr.type) return new pr(Nr);
            throw new Error("Unknown node type: " + kr.type)
          }
          return wt = br, br.default = br, wt
        }(),
        br = Jt(),
        kr = Pt(),
        Sr = Dt(),
        Rr = Ot(),
        Nr = ot(),
        yr = it(),
        qr = Mt(),
        Br = dt(),
        ar = It(),
        er = At(),
        Zr = Ht();

      function vr() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return 1 === Lr.length && Array.isArray(Lr[0]) && (Lr = Lr[0]), new sr(Lr)
      }
      return vr.plugin = function(rr, Lr) {
        let tr, pr = !1;

        function Kr() {
          console && console.warn && !pr && (pr = !0, console.warn(rr + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(rr + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let tr = Lr(...arguments);
          return tr.postcssPlugin = rr, tr.postcssVersion = (new sr).version, tr
        }
        return Object.defineProperty(Kr, "postcss", {
          get: () => (tr || (tr = Kr()), tr)
        }), Kr.process = function(rr, Lr, tr) {
          return vr([Kr(tr)]).process(rr, Lr)
        }, Kr
      }, vr.stringify = Kr, vr.parse = qr, vr.fromJSON = Cr, vr.list = Br, vr.comment = rr => new Sr(rr), vr.atRule = rr => new Rr(rr), vr.decl = rr => new Lr(rr), vr.rule = rr => new ar(rr), vr.root = rr => new er(rr), vr.document = rr => new br(rr), vr.CssSyntaxError = rr, vr.Declaration = Lr, vr.JG = pr, vr.Processor = sr, vr.Document = br, vr.Comment = Sr, vr.Warning = kr, vr.AtRule = Rr, vr.Result = Nr, vr.Input = yr, vr.Rule = ar, vr.Root = er, vr.Node = Zr, tr.registerPostcss(vr), jt = vr, vr.default = vr, jt
    }());
    Gt.stringify, Gt.fromJSON, Gt.plugin, Gt.parse, Gt.list, Gt.document, Gt.comment, Gt.atRule, Gt.rule, Gt.decl, Gt.root, Gt.CssSyntaxError, Gt.Declaration, Gt.JG, Gt.Processor, Gt.Document, Gt.Comment, Gt.Warning, Gt.AtRule, Gt.Result, Gt.Input, Gt.Rule, Gt.Root, Gt.Node;
    const Qt = {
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

    function Vt(rr, Lr) {
      const tr = null == Lr ? void 0 : Lr.stylesWithHoverClass.get(rr);
      if (tr) return tr;
      let pr = rr;
      try {
        pr = Gt([RL, NL]).process(rr).css
      } catch (sr) {
        console.warn("Failed to adapt css for replay", sr)
      }
      return null == Lr || Lr.stylesWithHoverClass.set(rr, pr), pr
    }

    function zt() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Ut = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      rp = new WeakSet;

    function Lp(rr) {
      if (rr.UNSAFE_allowUnprotectedRebuild) return;
      const Lr = rr.doc.defaultView;
      if (Lr && (!rp.has(rr.doc) || ! function(rr) {
          if (!rr || "IFRAME" !== rr.tagName) return !1;
          if (!("sandbox" in rr)) return !1;
          const Lr = Array.from(rr.sandbox);
          return 1 === Lr.length && "allow-same-origin" === Lr[0]
        }(Lr.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function tp(rr, Lr, tr, pr) {
      const {
        doc: sr,
        hackCss: Kr,
        cache: Cr
      } = pr;
      rr.childNodes.length ? function(rr, Lr, tr, pr) {
        const sr = [];
        for (const Rr of rr.childNodes) Rr.type === kr.Text && sr.push(Rr);
        const Kr = Lr.split("/* rr_split */");
        for (; Kr.length > 1 && Kr.length > sr.length;) Kr.splice(-2, 2, Kr.slice(-2).join(""));
        let Cr = "";
        tr && (Cr = Vt(Kr.join(""), pr));
        let br = 0,
          Sr = -1;
        for (let kr = 0; kr < sr.length && kr !== Kr.length; kr++) {
          const rr = sr[kr];
          let Lr = Kr[kr];
          const pr = kr < Kr.length - 1 ? Kr[kr + 1] : null;
          if (tr && pr) {
            let rr = br,
              tr = pr.length;
            tr = Math.min(tr, 30);
            let sr = !1;
            for (; tr > 2; tr--) {
              const Lr = pr.substring(0, tr),
                Kr = Cr.substring(br).indexOf(Lr);
              if (sr = -1 !== Kr, sr) {
                rr += Kr;
                break
              }
            }
            sr || (rr += Lr.length), Lr = Cr.substring(br, rr), br = rr
          } else tr && (Lr = Cr.substring(br)); - 1 !== Sr && (Lr = Lr.substring(Sr)), pr && (-1 !== Sr || Lr.endsWith("0p") && pr.startsWith("x")) && (Sr = pr.indexOf("}"), -1 !== Sr && (Sr += 1, Lr += pr.substring(0, Sr))), rr.textContent = Lr
        }
      }(rr, tr, Kr, Cr) : (Kr && (tr = Vt(tr, Cr)), Lr.appendChild(sr.createTextNode(tr)))
    }

    function pp(rr, Lr) {
      var tr;
      const {
        doc: pr,
        hackCss: sr,
        cache: Kr
      } = Lr;
      switch (rr.type) {
        case kr.Document:
          return pr.implementation.createDocument(null, "", null);
        case kr.DocumentType:
          return pr.implementation.createDocumentType(rr.name || "html", rr.publicId, rr.systemId);
        case kr.Element: {
          const sr = function(rr) {
            let Lr = Qt[rr.tagName] ? Qt[rr.tagName] : rr.tagName;
            return "link" === Lr && rr.attributes._cssText && (Lr = "style"), Lr
          }(rr);
          let Kr;
          rr.isSVG ? Kr = pr.createElementNS("http://www.w3.org/2000/svg", sr) : (rr.isCustom && (null == (tr = pr.defaultView) ? void 0 : tr.customElements) && !pr.defaultView.customElements.get(rr.tagName) && pr.defaultView.customElements.define(rr.tagName, class extends pr.defaultView.HTMLElement {}), Kr = pr.createElement(sr));
          const br = {};
          for (const tr in rr.attributes) {
            if (!Object.prototype.hasOwnProperty.call(rr.attributes, tr)) continue;
            let kr = rr.attributes[tr];
            if (("option" !== sr || "selected" !== tr || !1 !== kr) && null !== kr)
              if (!0 === kr && (kr = ""), tr.startsWith("rr_")) br[tr] = kr;
              else {
                if ("string" !== typeof kr);
                else {
                  if ("style" === sr && "_cssText" === tr) {
                    tp(rr, Kr, kr, Lr);
                    continue
                  }
                  if ("textarea" === sr && "value" === tr) {
                    Kr.appendChild(pr.createTextNode(kr)), rr.childNodes = [];
                    continue
                  }
                }
                try {
                  if (rr.isSVG && "xlink:href" === tr) Kr.setAttributeNS("http://www.w3.org/1999/xlink", tr, kr.toString());
                  else if ("onload" === tr || "onclick" === tr || "onmouse" === tr.substring(0, 7)) Kr.setAttribute("_" + tr, kr.toString());
                  else {
                    if ("meta" === sr && "Content-Security-Policy" === rr.attributes["http-equiv"] && "content" === tr) {
                      Kr.setAttribute("csp-content", kr.toString());
                      continue
                    }
                    "link" === sr && ("preload" === rr.attributes.rel && "script" === rr.attributes.as || "modulepreload" === rr.attributes.rel) || "link" === sr && "prefetch" === rr.attributes.rel && "string" === typeof rr.attributes.href && "js" === ir(rr.attributes.href) || ("img" === sr && rr.attributes.srcset && rr.attributes.rr_dataURL ? Kr.setAttribute("rrweb-original-srcset", rr.attributes.srcset) : Kr.setAttribute(tr, kr.toString()))
                  }
                } catch (Cr) {}
              }
          }
          for (const Lr in br) {
            const tr = br[Lr];
            if ("canvas" === sr && "rr_dataURL" === Lr) {
              const rr = pr.createElement("img");
              rr.onload = () => {
                const Lr = Kr.getContext("2d");
                Lr && Lr.drawImage(rr, 0, 0, rr.width, rr.height)
              }, rr.src = tr.toString(), Kr.RRNodeType && (Kr.rr_dataURL = tr.toString())
            } else if ("img" === sr && "rr_dataURL" === Lr) {
              const Lr = Kr;
              Lr.currentSrc.startsWith("data:") || (Lr.setAttribute("rrweb-original-src", rr.attributes.src), Lr.src = tr.toString())
            }
            if ("rr_width" === Lr) Kr.style.setProperty("width", tr.toString());
            else if ("rr_height" === Lr) Kr.style.setProperty("height", tr.toString());
            else if ("rr_mediaCurrentTime" === Lr && "number" === typeof tr) Kr.currentTime = tr;
            else if ("rr_mediaState" === Lr) switch (tr) {
              case "played":
                Kr.play().catch((rr => console.warn("media playback error", rr)));
                break;
              case "paused":
                Kr.pause()
            } else "rr_mediaPlaybackRate" === Lr && "number" === typeof tr ? Kr.playbackRate = tr : "rr_mediaMuted" === Lr && "boolean" === typeof tr ? Kr.muted = tr : "rr_mediaLoop" === Lr && "boolean" === typeof tr ? Kr.loop = tr : "rr_mediaVolume" === Lr && "number" === typeof tr ? Kr.volume = tr : "rr_open_mode" === Lr && Kr.setAttribute("rr_open_mode", tr)
          }
          if (rr.isShadowHost)
            if (Kr.shadowRoot)
              for (; Kr.shadowRoot.firstChild;) Kr.shadowRoot.removeChild(Kr.shadowRoot.firstChild);
            else Kr.attachShadow({
              mode: "open"
            });
          return "input" !== sr && "textarea" !== sr || Kr.setAttribute("autocomplete", "off"), Kr
        }
        case kr.Text:
          return rr.isStyle && sr ? pr.createTextNode(Vt(rr.textContent, Kr)) : pr.createTextNode(rr.textContent);
        case kr.CDATA:
          return pr.createCDATASection(rr.textContent);
        case kr.Comment:
          return pr.createComment(rr.textContent);
        default:
          return null
      }
    }

    function sp(rr, Lr) {
      const {
        doc: tr,
        mirror: pr,
        skipChild: sr = !1,
        hackCss: Kr = !0,
        afterAppend: Cr,
        cache: br
      } = Lr;
      if (pr.has(rr.id)) {
        const Lr = pr.cKr(rr.id),
          tr = pr.getMeta(Lr);
        if (Rr = rr, (Sr = tr) && Rr && Sr.type === Rr.type && (Sr.type === kr.Document ? Sr.compatMode === Rr.compatMode : Sr.type === kr.DocumentType ? Sr.name === Rr.name && Sr.publicId === Rr.publicId && Sr.systemId === Rr.systemId : Sr.type === kr.Comment || Sr.type === kr.Text || Sr.type === kr.CDATA ? Sr.textContent === Rr.textContent : Sr.type === kr.Element && Sr.tagName === Rr.tagName && JSON.stringify(Sr.attributes) === JSON.stringify(Rr.attributes) && Sr.isSVG === Rr.isSVG && Sr.needBlock === Rr.needBlock)) return pr.cKr(rr.id)
      }
      var Sr, Rr;
      let Nr = pp(rr, {
        doc: tr,
        hackCss: Kr,
        cache: br
      });
      if (!Nr) return null;
      if (rr.rootId && pr.cKr(rr.rootId) !== tr && pr.replace(rr.rootId, tr), rr.type === kr.Document && (tr.close(), tr.open(), "BackCompat" === rr.compatMode && rr.childNodes && rr.childNodes[0].type !== kr.DocumentType && (rr.childNodes[0].type === kr.Element && "xmlns" in rr.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === rr.childNodes[0].attributes.xmlns ? tr.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : tr.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Nr = tr), pr.add(Nr, rr), (rr.type === kr.Document || rr.type === kr.Element) && !sr)
        for (const yr of rr.childNodes) {
          const Lr = sp(yr, {
            doc: tr,
            mirror: pr,
            skipChild: !1,
            hackCss: Kr,
            afterAppend: Cr,
            cache: br
          });
          if (Lr) {
            if (yr.isShadow && xr(Nr) && Nr.shadowRoot) Nr.shadowRoot.appendChild(Lr);
            else if (rr.type === kr.Document && yr.type == kr.Element) {
              const rr = Lr;
              let tr = null;
              rr.childNodes.forEach((rr => {
                "BODY" === rr.nodeName && (tr = rr)
              })), tr ? (rr.removeChild(tr), Nr.appendChild(Lr), rr.appendChild(tr)) : Nr.appendChild(Lr)
            } else Nr.appendChild(Lr);
            Cr && Cr(Lr, yr.id)
          } else console.warn("Failed to rebuild", yr)
        }
      return Nr
    }

    function Kp(rr, Lr) {
      Lp(Lr);
      const {
        doc: tr,
        onVisit: pr,
        hackCss: sr = !0,
        afterAppend: Kr,
        cache: Cr,
        mirror: br = new fr
      } = Lr, Sr = sp(rr, {
        doc: tr,
        mirror: br,
        skipChild: !1,
        hackCss: sr,
        afterAppend: Kr,
        cache: Cr
      });
      return function(rr, Lr) {
        for (const pr of rr.getIds()) rr.has(pr) && (tr = rr.cKr(pr), Lr(tr));
        var tr
      }(br, (rr => {
        pr && pr(rr),
          function(rr, Lr) {
            const tr = Lr.getMeta(rr);
            if ((null == tr ? void 0 : tr.type) !== kr.Element) return;
            const pr = rr;
            for (const sr in tr.attributes) {
              if (!Object.prototype.hasOwnProperty.call(tr.attributes, sr) || !sr.startsWith("rr_")) continue;
              const rr = tr.attributes[sr];
              "rr_scrollLeft" === sr && (pr.scrollLeft = rr), "rr_scrollTop" === sr && (pr.scrollTop = rr)
            }
          }(rr, br)
      })), Sr
    }
    var Cp = Object.defineProperty,
      bp = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? Cp(rr, Lr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: tr
      }) : rr[Lr] = tr)(rr, "symbol" !== typeof Lr ? Lr + "" : Lr, tr),
      kp = Object.defineProperty,
      Sp = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? kp(rr, Lr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: tr
      }) : rr[Lr] = tr)(rr, "symbol" !== typeof Lr ? Lr + "" : Lr, tr);
    Date.now().toString();
    let Rp = class {
      constructor() {
        Sp(this, "idNodeMap", new Map), Sp(this, "nodeMetaMap", new WeakMap)
      }
      getId(rr) {
        var Lr;
        if (!rr) return -1;
        return (null == (Lr = this.getMeta(rr)) ? void 0 : Lr.id) ?? -1
      }
      cKr(rr) {
        return this.idNodeMap.get(rr) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(rr) {
        return this.nodeMetaMap.get(rr) || null
      }
      removeNodeFromMap(rr) {
        const Lr = this.getId(rr);
        this.idNodeMap.delete(Lr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
      }
      has(rr) {
        return this.idNodeMap.has(rr)
      }
      hasNode(rr) {
        return this.nodeMetaMap.has(rr)
      }
      add(rr, Lr) {
        const tr = Lr.id;
        this.idNodeMap.set(tr, rr), this.nodeMetaMap.set(rr, Lr)
      }
      replace(rr, Lr) {
        const tr = this.cKr(rr);
        if (tr) {
          const rr = this.nodeMetaMap.get(tr);
          rr && this.nodeMetaMap.set(Lr, rr)
        }
        this.idNodeMap.set(rr, Lr)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Np(rr) {
      return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
    }

    function yp(rr) {
      if (rr.__esModule) return rr;
      var Lr = rr.default;
      if ("function" == typeof Lr) {
        var tr = function rr() {
          return this instanceof rr ? Reflect.construct(Lr, arguments, this.constructor) : Lr.apply(this, arguments)
        };
        tr.prototype = Lr.prototype
      } else tr = {};
      return Object.defineProperty(tr, "__esModule", {
        value: !0
      }), Object.keys(rr).forEach((function(Lr) {
        var pr = Object.getOwnPropertyDescriptor(rr, Lr);
        Object.defineProperty(tr, Lr, pr.get ? pr : {
          enumerable: !0,
          get: function() {
            return rr[Lr]
          }
        })
      })), tr
    }
    var qp, Bp = {
      exports: {}
    };

    function ap() {
      if (qp) return Bp.exports;
      qp = 1;
      var rr = String,
        Lr = function() {
          return {
            isColorSupported: !1,
            reset: rr,
            bold: rr,
            dim: rr,
            italic: rr,
            underline: rr,
            inverse: rr,
            hidden: rr,
            strikethrough: rr,
            black: rr,
            red: rr,
            green: rr,
            yellow: rr,
            blue: rr,
            magenta: rr,
            cyan: rr,
            white: rr,
            gray: rr,
            bgBlack: rr,
            bgRed: rr,
            bgGreen: rr,
            bgYellow: rr,
            bgBlue: rr,
            bgMagenta: rr,
            bgCyan: rr,
            bgWhite: rr
          }
        };
      return Bp.exports = Lr(), Bp.exports.createColors = Lr, Bp.exports
    }
    const ep = yp(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Zp, vp;

    function wp() {
      if (vp) return Zp;
      vp = 1;
      let rr = ap(),
        Lr = ep;
      class tr extends Error {
        constructor(rr, Lr, pr, sr, Kr, Cr) {
          super(rr), this.name = "CssSyntaxError", this.reason = rr, Kr && (this.file = Kr), sr && (this.source = sr), Cr && (this.plugin = Cr), "undefined" !== typeof Lr && "undefined" !== typeof pr && ("number" === typeof Lr ? (this.line = Lr, this.column = pr) : (this.line = Lr.line, this.column = Lr.column, this.endLine = pr.line, this.endColumn = pr.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, tr)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(tr) {
          if (!this.source) return "";
          let pr = this.source;
          null == tr && (tr = rr.isColorSupported), Lr && tr && (pr = Lr(pr));
          let sr, Kr, Cr = pr.split(/\r?\n/),
            br = Math.max(this.line - 3, 0),
            kr = Math.min(this.line + 2, Cr.length),
            Sr = String(kr).length;
          if (tr) {
            let {
              bold: Lr,
              gray: tr,
              red: pr
            } = rr.createColors(!0);
            sr = rr => Lr(pr(rr)), Kr = rr => tr(rr)
          } else sr = Kr = rr => rr;
          return Cr.slice(br, kr).map(((rr, Lr) => {
            let tr = br + 1 + Lr,
              pr = " " + (" " + tr).slice(-Sr) + " | ";
            if (tr === this.line) {
              let Lr = Kr(pr.replace(/\d/g, " ")) + rr.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sr(">") + Kr(pr) + rr + "\n " + Lr + sr("^")
            }
            return " " + Kr(pr) + rr
          })).join("\n")
        }
        toString() {
          let rr = this.showSourceCode();
          return rr && (rr = "\n\n" + rr + "\n"), this.name + ": " + this.message + rr
        }
      }
      return Zp = tr, tr.default = tr, Zp
    }
    var xp, jp, gp, cp, lp, fp, Hp, Ep, Yp, Fp, ip, np, Dp, Tp, Jp, Wp, Pp, op, Op, Ap, dp, Ip, Xp, Mp, hp, mp, Gp, Qp, Vp, zp, Up, rs, Ls, ts, ps, ss, Ks, Cs, bs, ks, Ss, Rs, Ns, ys, qs, Bs, as, es, Zs, vs, ws, xs, gs, cs = {};

    function ls() {
      return xp || (xp = 1, cs.isClean = Symbol("isClean"), cs.my = Symbol("my")), cs
    }

    function fs() {
      if (gp) return jp;
      gp = 1;
      const rr = {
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
      class Lr {
        constructor(rr) {
          this.builder = rr
        }
        atrule(rr, Lr) {
          let tr = "@" + rr.name,
            pr = rr.params ? this.rawValue(rr, "params") : "";
          if ("undefined" !== typeof rr.raws.afterName ? tr += rr.raws.afterName : pr && (tr += " "), rr.nodes) this.block(rr, tr + pr);
          else {
            let sr = (rr.raws.between || "") + (Lr ? ";" : "");
            this.builder(tr + pr + sr, rr)
          }
        }
        beforeAfter(rr, Lr) {
          let tr;
          tr = "decl" === rr.type ? this.raw(rr, null, "beforeDecl") : "comment" === rr.type ? this.raw(rr, null, "beforeComment") : "before" === Lr ? this.raw(rr, null, "beforeRule") : this.raw(rr, null, "beforeClose");
          let pr = rr.parent,
            sr = 0;
          for (; pr && "root" !== pr.type;) sr += 1, pr = pr.parent;
          if (tr.includes("\n")) {
            let Lr = this.raw(rr, null, "indent");
            if (Lr.length)
              for (let rr = 0; rr < sr; rr++) tr += Lr
          }
          return tr
        }
        block(rr, Lr) {
          let tr, pr = this.raw(rr, "between", "beforeOpen");
          this.builder(Lr + pr + "{", rr, "start"), rr.nodes && rr.nodes.length ? (this.body(rr), tr = this.raw(rr, "after")) : tr = this.raw(rr, "after", "emptyBody"), tr && this.builder(tr), this.builder("}", rr, "end")
        }
        body(rr) {
          let Lr = rr.nodes.length - 1;
          for (; Lr > 0 && "comment" === rr.nodes[Lr].type;) Lr -= 1;
          let tr = this.raw(rr, "semicolon");
          for (let pr = 0; pr < rr.nodes.length; pr++) {
            let sr = rr.nodes[pr],
              Kr = this.raw(sr, "before");
            Kr && this.builder(Kr), this.stringify(sr, Lr !== pr || tr)
          }
        }
        comment(rr) {
          let Lr = this.raw(rr, "left", "commentLeft"),
            tr = this.raw(rr, "right", "commentRight");
          this.builder("/*" + Lr + rr.text + tr + "*/", rr)
        }
        decl(rr, Lr) {
          let tr = this.raw(rr, "between", "colon"),
            pr = rr.prop + tr + this.rawValue(rr, "value");
          rr.important && (pr += rr.raws.important || " !important"), Lr && (pr += ";"), this.builder(pr, rr)
        }
        document(rr) {
          this.body(rr)
        }
        raw(Lr, tr, pr) {
          let sr;
          if (pr || (pr = tr), tr && (sr = Lr.raws[tr], "undefined" !== typeof sr)) return sr;
          let Kr = Lr.parent;
          if ("before" === pr) {
            if (!Kr || "root" === Kr.type && Kr.first === Lr) return "";
            if (Kr && "document" === Kr.type) return ""
          }
          if (!Kr) return rr[pr];
          let Cr = Lr.root();
          if (Cr.rawCache || (Cr.rawCache = {}), "undefined" !== typeof Cr.rawCache[pr]) return Cr.rawCache[pr];
          if ("before" === pr || "after" === pr) return this.beforeAfter(Lr, pr);
          {
            let rr = "raw" + ((br = pr)[0].toUpperCase() + br.slice(1));
            this[rr] ? sr = this[rr](Cr, Lr) : Cr.walk((rr => {
              if (sr = rr.raws[tr], "undefined" !== typeof sr) return !1
            }))
          }
          var br;
          return "undefined" === typeof sr && (sr = rr[pr]), Cr.rawCache[pr] = sr, sr
        }
        rawBeforeClose(rr) {
          let Lr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length > 0 && "undefined" !== typeof rr.raws.after) return Lr = rr.raws.after, Lr.includes("\n") && (Lr = Lr.replace(/[^\n]+$/, "")), !1
          })), Lr && (Lr = Lr.replace(/\S/g, "")), Lr
        }
        rawBeforeComment(rr, Lr) {
          let tr;
          return rr.walkComments((rr => {
            if ("undefined" !== typeof rr.raws.before) return tr = rr.raws.before, tr.includes("\n") && (tr = tr.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof tr ? tr = this.raw(Lr, null, "beforeDecl") : tr && (tr = tr.replace(/\S/g, "")), tr
        }
        rawBeforeDecl(rr, Lr) {
          let tr;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.before) return tr = rr.raws.before, tr.includes("\n") && (tr = tr.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof tr ? tr = this.raw(Lr, null, "beforeRule") : tr && (tr = tr.replace(/\S/g, "")), tr
        }
        rawBeforeOpen(rr) {
          let Lr;
          return rr.walk((rr => {
            if ("decl" !== rr.type && (Lr = rr.raws.between, "undefined" !== typeof Lr)) return !1
          })), Lr
        }
        rawBeforeRule(rr) {
          let Lr;
          return rr.walk((tr => {
            if (tr.nodes && (tr.parent !== rr || rr.first !== tr) && "undefined" !== typeof tr.raws.before) return Lr = tr.raws.before, Lr.includes("\n") && (Lr = Lr.replace(/[^\n]+$/, "")), !1
          })), Lr && (Lr = Lr.replace(/\S/g, "")), Lr
        }
        rawColon(rr) {
          let Lr;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.between) return Lr = rr.raws.between.replace(/[^\s:]/g, ""), !1
          })), Lr
        }
        rawEmptyBody(rr) {
          let Lr;
          return rr.walk((rr => {
            if (rr.nodes && 0 === rr.nodes.length && (Lr = rr.raws.after, "undefined" !== typeof Lr)) return !1
          })), Lr
        }
        rawIndent(rr) {
          if (rr.raws.indent) return rr.raws.indent;
          let Lr;
          return rr.walk((tr => {
            let pr = tr.parent;
            if (pr && pr !== rr && pr.parent && pr.parent === rr && "undefined" !== typeof tr.raws.before) {
              let rr = tr.raws.before.split("\n");
              return Lr = rr[rr.length - 1], Lr = Lr.replace(/\S/g, ""), !1
            }
          })), Lr
        }
        rawSemicolon(rr) {
          let Lr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length && "decl" === rr.last.type && (Lr = rr.raws.semicolon, "undefined" !== typeof Lr)) return !1
          })), Lr
        }
        rawValue(rr, Lr) {
          let tr = rr[Lr],
            pr = rr.raws[Lr];
          return pr && pr.value === tr ? pr.raw : tr
        }
        root(rr) {
          this.body(rr), rr.raws.after && this.builder(rr.raws.after)
        }
        rule(rr) {
          this.block(rr, this.rawValue(rr, "selector")), rr.raws.ownSemicolon && this.builder(rr.raws.ownSemicolon, rr, "end")
        }
        stringify(rr, Lr) {
          if (!this[rr.type]) throw new Error("Unknown AST node type " + rr.type + ". Maybe you need to change PostCSS stringifier.");
          this[rr.type](rr, Lr)
        }
      }
      return jp = Lr, Lr.default = Lr, jp
    }

    function us() {
      if (lp) return cp;
      lp = 1;
      let rr = fs();

      function Lr(Lr, tr) {
        new rr(tr).stringify(Lr)
      }
      return cp = Lr, Lr.default = Lr, cp
    }

    function Hs() {
      if (Hp) return fp;
      Hp = 1;
      let {
        isClean: rr,
        my: Lr
      } = ls(), tr = wp(), pr = fs(), sr = us();

      function Kr(rr, Lr) {
        let tr = new rr.constructor;
        for (let pr in rr) {
          if (!Object.prototype.hasOwnProperty.call(rr, pr)) continue;
          if ("proxyCache" === pr) continue;
          let sr = rr[pr],
            Cr = typeof sr;
          "parent" === pr && "object" === Cr ? Lr && (tr[pr] = Lr) : "source" === pr ? tr[pr] = sr : Array.isArray(sr) ? tr[pr] = sr.map((rr => Kr(rr, tr))) : ("object" === Cr && null !== sr && (sr = Kr(sr)), tr[pr] = sr)
        }
        return tr
      }
      class Cr {
        constructor() {
          let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[rr] = !1, this[Lr] = !0;
          for (let rr in tr)
            if ("nodes" === rr) {
              this.nodes = [];
              for (let Lr of tr[rr]) "function" === typeof Lr.clone ? this.append(Lr.clone()) : this.append(Lr)
            } else this[rr] = tr[rr]
        }
        addToError(rr) {
          if (rr.postcssNode = this, rr.stack && this.source && /\n\s{4}at /.test(rr.stack)) {
            let Lr = this.source;
            rr.stack = rr.stack.replace(/\n\s{4}at /, `$&${Lr.input.from}:${Lr.start.line}:${Lr.start.column}$&`)
          }
          return rr
        }
        after(rr) {
          return this.parent.insertAfter(this, rr), this
        }
        assign() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Lr in rr) this[Lr] = rr[Lr];
          return this
        }
        before(rr) {
          return this.parent.insertBefore(this, rr), this
        }
        cleanRaws(rr) {
          delete this.raws.before, delete this.raws.after, rr || delete this.raws.between
        }
        clone() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lr = Kr(this);
          for (let tr in rr) Lr[tr] = rr[tr];
          return Lr
        }
        cloneAfter() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lr = this.clone(rr);
          return this.parent.insertAfter(this, Lr), Lr
        }
        cloneBefore() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lr = this.clone(rr);
          return this.parent.insertBefore(this, Lr), Lr
        }
        error(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: tr,
              start: pr
            } = this.rangeBy(Lr);
            return this.source.input.error(rr, {
              column: pr.column,
              line: pr.line
            }, {
              column: tr.column,
              line: tr.line
            }, Lr)
          }
          return new tr(rr)
        }
        getProxyProcessor() {
          return {
            get: (rr, Lr) => "proxyOf" === Lr ? rr : "root" === Lr ? () => rr.root().toProxy() : rr[Lr],
            set: (rr, Lr, tr) => (rr[Lr] === tr || (rr[Lr] = tr, "prop" !== Lr && "value" !== Lr && "name" !== Lr && "params" !== Lr && "important" !== Lr && "text" !== Lr || rr.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[rr]) {
            this[rr] = !1;
            let Lr = this;
            for (; Lr = Lr.parent;) Lr[rr] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr + 1]
        }
        positionBy(rr, Lr) {
          let tr = this.source.start;
          if (rr.index) tr = this.positionInside(rr.index, Lr);
          else if (rr.word) {
            let pr = (Lr = this.toString()).indexOf(rr.word); - 1 !== pr && (tr = this.positionInside(pr, Lr))
          }
          return tr
        }
        positionInside(rr, Lr) {
          let tr = Lr || this.toString(),
            pr = this.source.start.column,
            sr = this.source.start.line;
          for (let Kr = 0; Kr < rr; Kr++) "\n" === tr[Kr] ? (pr = 1, sr += 1) : pr += 1;
          return {
            column: pr,
            line: sr
          }
        }
        prev() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr - 1]
        }
        rangeBy(rr) {
          let Lr = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            tr = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Lr.column + 1,
              line: Lr.line
            };
          if (rr.word) {
            let pr = this.toString(),
              sr = pr.indexOf(rr.word); - 1 !== sr && (Lr = this.positionInside(sr, pr), tr = this.positionInside(sr + rr.word.length, pr))
          } else rr.start ? Lr = {
            column: rr.start.column,
            line: rr.start.line
          } : rr.index && (Lr = this.positionInside(rr.index)), rr.end ? tr = {
            column: rr.end.column,
            line: rr.end.line
          } : "number" === typeof rr.endIndex ? tr = this.positionInside(rr.endIndex) : rr.index && (tr = this.positionInside(rr.index + 1));
          return (tr.line < Lr.line || tr.line === Lr.line && tr.column <= Lr.column) && (tr = {
            column: Lr.column + 1,
            line: Lr.line
          }), {
            end: tr,
            start: Lr
          }
        }
        raw(rr, Lr) {
          return (new pr).raw(this, rr, Lr)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let pr = this,
              sr = !1;
            for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
            for (let rr of Lr) rr === this ? sr = !0 : sr ? (this.parent.insertAfter(pr, rr), pr = rr) : this.parent.insertBefore(pr, rr);
            sr || this.remove()
          }
          return this
        }
        root() {
          let rr = this;
          for (; rr.parent && "document" !== rr.parent.type;) rr = rr.parent;
          return rr
        }
        toJSON(rr, Lr) {
          let tr = {},
            pr = null == Lr;
          Lr = Lr || new Map;
          let sr = 0;
          for (let Kr in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Kr)) continue;
            if ("parent" === Kr || "proxyCache" === Kr) continue;
            let rr = this[Kr];
            if (Array.isArray(rr)) tr[Kr] = rr.map((rr => "object" === typeof rr && rr.toJSON ? rr.toJSON(null, Lr) : rr));
            else if ("object" === typeof rr && rr.toJSON) tr[Kr] = rr.toJSON(null, Lr);
            else if ("source" === Kr) {
              let pr = Lr.get(rr.input);
              null == pr && (pr = sr, Lr.set(rr.input, sr), sr++), tr[Kr] = {
                end: rr.end,
                inputId: pr,
                start: rr.start
              }
            } else tr[Kr] = rr
          }
          return pr && (tr.inputs = [...Lr.keys()].map((rr => rr.toJSON()))), tr
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sr;
          rr.stringify && (rr = rr.stringify);
          let Lr = "";
          return rr(this, (rr => {
            Lr += rr
          })), Lr
        }
        warn(rr, Lr, tr) {
          let pr = {
            node: this
          };
          for (let sr in tr) pr[sr] = tr[sr];
          return rr.warn(Lr, pr)
        }
        get proxyOf() {
          return this
        }
      }
      return fp = Cr, Cr.default = Cr, fp
    }

    function Es() {
      if (Yp) return Ep;
      Yp = 1;
      let rr = Hs();
      class Lr extends rr {
        constructor(rr) {
          rr && "undefined" !== typeof rr.value && "string" !== typeof rr.value && (rr = {
            ...rr,
            value: String(rr.value)
          }), super(rr), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Ep = Lr, Lr.default = Lr, Ep
    }

    function Ys() {
      if (ip) return Fp;
      ip = 1;
      return Fp = {
        nanoid: function() {
          let rr = "",
            Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Lr--;) rr += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return rr
        },
        customAlphabet: function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let tr = "",
              pr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lr;
            for (; pr--;) tr += rr[Math.random() * rr.length | 0];
            return tr
          }
        }
      }, Fp
    }

    function Fs() {
      if (Dp) return np;
      Dp = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Lr
      } = ep, {
        existsSync: tr,
        readFileSync: pr
      } = ep, {
        dirname: sr,
        join: Kr
      } = ep;
      class Cr {
        constructor(rr, Lr) {
          if (!1 === Lr.map) return;
          this.loadAnnotation(rr), this.inline = this.startWith(this.annotation, "data:");
          let tr = Lr.map ? Lr.map.prev : void 0,
            pr = this.loadMap(Lr.from, tr);
          !this.mapFile && Lr.from && (this.mapFile = Lr.from), this.mapFile && (this.root = sr(this.mapFile)), pr && (this.text = pr)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new rr(this.text)), this.consumerCache
        }
        decodeInline(rr) {
          if (/^data:application\/json;charset=utf-?8,/.test(rr) || /^data:application\/json,/.test(rr)) return decodeURIComponent(rr.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(rr) || /^data:application\/json;base64,/.test(rr)) return Lr = rr.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Lr, "base64").toString() : window.atob(Lr);
          var Lr;
          let tr = rr.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + tr)
        }
        getAnnotationURL(rr) {
          return rr.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(rr) {
          return "object" === typeof rr && ("string" === typeof rr.mappings || "string" === typeof rr._mappings || Array.isArray(rr.sections))
        }
        loadAnnotation(rr) {
          let Lr = rr.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Lr) return;
          let tr = rr.lastIndexOf(Lr.pop()),
            pr = rr.indexOf("*/", tr);
          tr > -1 && pr > -1 && (this.annotation = this.getAnnotationURL(rr.substring(tr, pr)))
        }
        loadFile(rr) {
          if (this.root = sr(rr), tr(rr)) return this.mapFile = rr, pr(rr, "utf-8").toString().trim()
        }
        loadMap(tr, pr) {
          if (!1 === pr) return !1;
          if (pr) {
            if ("string" === typeof pr) return pr;
            if ("function" !== typeof pr) {
              if (pr instanceof rr) return Lr.fromSourceMap(pr).toString();
              if (pr instanceof Lr) return pr.toString();
              if (this.isMap(pr)) return JSON.stringify(pr);
              throw new Error("Unsupported previous source map format: " + pr.toString())
            } {
              let rr = pr(tr);
              if (rr) {
                let Lr = this.loadFile(rr);
                if (!Lr) throw new Error("Unable to load previous source map: " + rr.toString());
                return Lr
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let rr = this.annotation;
              return tr && (rr = Kr(sr(tr), rr)), this.loadFile(rr)
            }
          }
        }
        startWith(rr, Lr) {
          return !!rr && rr.substr(0, Lr.length) === Lr
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return np = Cr, Cr.default = Cr, np
    }

    function is() {
      if (Jp) return Tp;
      Jp = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Lr
      } = ep, {
        fileURLToPath: tr,
        pathToFileURL: pr
      } = ep, {
        isAbsolute: sr,
        resolve: Kr
      } = ep, {
        nanoid: Cr
      } = Ys(), br = ep, kr = wp(), Sr = Fs(), Rr = Symbol("fromOffsetCache"), Nr = Boolean(rr && Lr), yr = Boolean(Kr && sr);
      class qr {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === rr || "undefined" === typeof rr || "object" === typeof rr && !rr.toString) throw new Error(`PostCSS received ${rr} instead of CSS string`);
          if (this.css = rr.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Lr.from && (!yr || /^\w+:\/\//.test(Lr.from) || sr(Lr.from) ? this.file = Lr.from : this.file = Kr(Lr.from)), yr && Nr) {
            let rr = new Sr(this.css, Lr);
            if (rr.text) {
              this.map = rr;
              let Lr = rr.consumer().file;
              !this.file && Lr && (this.file = this.mapResolve(Lr))
            }
          }
          this.file || (this.id = "<input css " + Cr(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(rr, Lr, tr) {
          let sr, Kr, Cr, br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Lr && "object" === typeof Lr) {
            let rr = Lr,
              pr = tr;
            if ("number" === typeof rr.offset) {
              let pr = this.fromOffset(rr.offset);
              Lr = pr.line, tr = pr.col
            } else Lr = rr.line, tr = rr.column;
            if ("number" === typeof pr.offset) {
              let rr = this.fromOffset(pr.offset);
              Kr = rr.line, Cr = rr.col
            } else Kr = pr.line, Cr = pr.column
          } else if (!tr) {
            let rr = this.fromOffset(Lr);
            Lr = rr.line, tr = rr.col
          }
          let Sr = this.origin(Lr, tr, Kr, Cr);
          return sr = Sr ? new kr(rr, void 0 === Sr.endLine ? Sr.line : {
            column: Sr.column,
            line: Sr.line
          }, void 0 === Sr.endLine ? Sr.column : {
            column: Sr.endColumn,
            line: Sr.endLine
          }, Sr.source, Sr.file, br.plugin) : new kr(rr, void 0 === Kr ? Lr : {
            column: tr,
            line: Lr
          }, void 0 === Kr ? tr : {
            column: Cr,
            line: Kr
          }, this.css, this.file, br.plugin), sr.input = {
            column: tr,
            endColumn: Cr,
            endLine: Kr,
            line: Lr,
            source: this.css
          }, this.file && (pr && (sr.input.url = pr(this.file).toString()), sr.input.file = this.file), sr
        }
        fromOffset(rr) {
          let Lr, tr;
          if (this[Rr]) tr = this[Rr];
          else {
            let rr = this.css.split("\n");
            tr = new Array(rr.length);
            let Lr = 0;
            for (let pr = 0, sr = rr.length; pr < sr; pr++) tr[pr] = Lr, Lr += rr[pr].length + 1;
            this[Rr] = tr
          }
          Lr = tr[tr.length - 1];
          let pr = 0;
          if (rr >= Lr) pr = tr.length - 1;
          else {
            let Lr, sr = tr.length - 2;
            for (; pr < sr;)
              if (Lr = pr + (sr - pr >> 1), rr < tr[Lr]) sr = Lr - 1;
              else {
                if (!(rr >= tr[Lr + 1])) {
                  pr = Lr;
                  break
                }
                pr = Lr + 1
              }
          }
          return {
            col: rr - tr[pr] + 1,
            line: pr + 1
          }
        }
        mapResolve(rr) {
          return /^\w+:\/\//.test(rr) ? rr : Kr(this.map.consumer().sourceRoot || this.map.root || ".", rr)
        }
        origin(rr, Lr, Kr, Cr) {
          if (!this.map) return !1;
          let br, kr, Sr = this.map.consumer(),
            Rr = Sr.originalPositionFor({
              column: Lr,
              line: rr
            });
          if (!Rr.source) return !1;
          "number" === typeof Kr && (br = Sr.originalPositionFor({
            column: Cr,
            line: Kr
          })), kr = sr(Rr.source) ? pr(Rr.source) : new URL(Rr.source, this.map.consumer().sourceRoot || pr(this.map.mapFile));
          let Nr = {
            column: Rr.column,
            endColumn: br && br.column,
            endLine: br && br.line,
            line: Rr.line,
            url: kr.toString()
          };
          if ("file:" === kr.protocol) {
            if (!tr) throw new Error("file: protocol is not available in this PostCSS build");
            Nr.file = tr(kr)
          }
          let yr = Sr.sourceContentFor(Rr.source);
          return yr && (Nr.source = yr), Nr
        }
        toJSON() {
          let rr = {};
          for (let Lr of ["hasBOM", "css", "file", "id"]) null != this[Lr] && (rr[Lr] = this[Lr]);
          return this.map && (rr.map = {
            ...this.map
          }, rr.map.consumerCache && (rr.map.consumerCache = void 0)), rr
        }
        get from() {
          return this.file || this.id
        }
      }
      return Tp = qr, qr.default = qr, br && br.registerInput && br.registerInput(qr), Tp
    }

    function ns() {
      if (Pp) return Wp;
      Pp = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Lr
      } = ep, {
        dirname: tr,
        relative: pr,
        resolve: sr,
        sep: Kr
      } = ep, {
        pathToFileURL: Cr
      } = ep, br = is(), kr = Boolean(rr && Lr), Sr = Boolean(tr && sr && pr && Kr);
      return Wp = class {
        constructor(rr, Lr, tr, pr) {
          this.stringify = rr, this.mapOpts = tr.map || {}, this.root = Lr, this.opts = tr, this.css = pr, this.originalCSS = pr, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let rr;
          rr = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Lr = "\n";
          this.css.includes("\r\n") && (Lr = "\r\n"), this.css += Lr + "/*# sourceMappingURL=" + rr + " */"
        }
        applyPrevMaps() {
          for (let Lr of this.previous()) {
            let pr, sr = this.toUrl(this.path(Lr.file)),
              Kr = Lr.root || tr(Lr.file);
            !1 === this.mapOpts.sourcesContent ? (pr = new rr(Lr.text), pr.sourcesContent && (pr.sourcesContent = null)) : pr = Lr.consumer(), this.map.applySourceMap(pr, sr, this.toUrl(this.path(Kr)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let rr;
              for (let Lr = this.root.nodes.length - 1; Lr >= 0; Lr--) rr = this.root.nodes[Lr], "comment" === rr.type && 0 === rr.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Lr)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Sr && kr && this.isMap()) return this.generateMap();
          {
            let rr = "";
            return this.stringify(this.root, (Lr => {
              rr += Lr
            })), [rr]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let rr = this.previous()[0].consumer();
            rr.file = this.outputFile(), this.map = Lr.fromSourceMap(rr, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Lr({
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
          this.css = "", this.map = new Lr({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let rr, tr, pr = 1,
            sr = 1,
            Kr = "<no source>",
            Cr = {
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
          this.stringify(this.root, ((Lr, br, kr) => {
            if (this.css += Lr, br && "end" !== kr && (Cr.generated.line = pr, Cr.generated.column = sr - 1, br.source && br.source.start ? (Cr.source = this.sourcePath(br), Cr.original.line = br.source.start.line, Cr.original.column = br.source.start.column - 1, this.map.addMapping(Cr)) : (Cr.source = Kr, Cr.original.line = 1, Cr.original.column = 0, this.map.addMapping(Cr))), rr = Lr.match(/\n/g), rr ? (pr += rr.length, tr = Lr.lastIndexOf("\n"), sr = Lr.length - tr) : sr += Lr.length, br && "start" !== kr) {
              let rr = br.parent || {
                raws: {}
              };
              ("decl" === br.type || "atrule" === br.type && !br.nodes) && br === rr.last && !rr.raws.semicolon || (br.source && br.source.end ? (Cr.source = this.sourcePath(br), Cr.original.line = br.source.end.line, Cr.original.column = br.source.end.column - 1, Cr.generated.line = pr, Cr.generated.column = sr - 2, this.map.addMapping(Cr)) : (Cr.source = Kr, Cr.original.line = 1, Cr.original.column = 0, Cr.generated.line = pr, Cr.generated.column = sr - 1, this.map.addMapping(Cr)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((rr => rr.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let rr = this.mapOpts.annotation;
          return ("undefined" === typeof rr || !0 === rr) && (!this.previous().length || this.previous().some((rr => rr.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((rr => rr.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(rr) {
          if (this.mapOpts.absolute) return rr;
          if (60 === rr.charCodeAt(0)) return rr;
          if (/^\w+:\/\//.test(rr)) return rr;
          let Lr = this.memoizedPaths.get(rr);
          if (Lr) return Lr;
          let Kr = this.opts.to ? tr(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Kr = tr(sr(Kr, this.mapOpts.annotation)));
          let Cr = pr(Kr, rr);
          return this.memoizedPaths.set(rr, Cr), Cr
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((rr => {
              if (rr.source && rr.source.input.map) {
                let Lr = rr.source.input.map;
                this.previousMaps.includes(Lr) || this.previousMaps.push(Lr)
              }
            }));
            else {
              let rr = new br(this.originalCSS, this.opts);
              rr.map && this.previousMaps.push(rr.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let rr = {};
          if (this.root) this.root.walk((Lr => {
            if (Lr.source) {
              let tr = Lr.source.input.from;
              if (tr && !rr[tr]) {
                rr[tr] = !0;
                let pr = this.usesFileUrls ? this.toFileUrl(tr) : this.toUrl(this.path(tr));
                this.map.setSourceContent(pr, Lr.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let rr = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(rr, this.css)
          }
        }
        sourcePath(rr) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(rr.source.input.from) : this.toUrl(this.path(rr.source.input.from))
        }
        toBase64(rr) {
          return Buffer ? Buffer.from(rr).toString("base64") : window.btoa(unescape(encodeURIComponent(rr)))
        }
        toFileUrl(rr) {
          let Lr = this.memoizedFileURLs.get(rr);
          if (Lr) return Lr;
          if (Cr) {
            let Lr = Cr(rr).toString();
            return this.memoizedFileURLs.set(rr, Lr), Lr
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(rr) {
          let Lr = this.memoizedURLs.get(rr);
          if (Lr) return Lr;
          "\\" === Kr && (rr = rr.replace(/\\/g, "/"));
          let tr = encodeURI(rr).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(rr, tr), tr
        }
      }
    }

    function Ds() {
      if (Op) return op;
      Op = 1;
      let rr = Hs();
      class Lr extends rr {
        constructor(rr) {
          super(rr), this.type = "comment"
        }
      }
      return op = Lr, Lr.default = Lr, op
    }

    function Ts() {
      if (dp) return Ap;
      dp = 1;
      let rr, Lr, tr, pr, {
          isClean: sr,
          my: Kr
        } = ls(),
        Cr = Es(),
        br = Ds(),
        kr = Hs();

      function Sr(rr) {
        return rr.map((rr => (rr.nodes && (rr.nodes = Sr(rr.nodes)), delete rr.source, rr)))
      }

      function Rr(rr) {
        if (rr[sr] = !1, rr.proxyOf.nodes)
          for (let Lr of rr.proxyOf.nodes) Rr(Lr)
      }
      class Nr extends kr {
        append() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          for (let pr of Lr) {
            let rr = this.normalize(pr, this.last);
            for (let Lr of rr) this.proxyOf.nodes.push(Lr)
          }
          return this.markDirty(), this
        }
        cleanRaws(rr) {
          if (super.cleanRaws(rr), this.nodes)
            for (let Lr of this.nodes) Lr.cleanRaws(rr)
        }
        each(rr) {
          if (!this.proxyOf.nodes) return;
          let Lr, tr, pr = this.getIterator();
          for (; this.indexes[pr] < this.proxyOf.nodes.length && (Lr = this.indexes[pr], tr = rr(this.proxyOf.nodes[Lr], Lr), !1 !== tr);) this.indexes[pr] += 1;
          return delete this.indexes[pr], tr
        }
        every(rr) {
          return this.nodes.every(rr)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let rr = this.lastEach;
          return this.indexes[rr] = 0, rr
        }
        getProxyProcessor() {
          return {
            get: (rr, Lr) => "proxyOf" === Lr ? rr : rr[Lr] ? "each" === Lr || "string" === typeof Lr && Lr.startsWith("walk") ? function() {
              for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
              return rr[Lr](...pr.map((rr => "function" === typeof rr ? (Lr, tr) => rr(Lr.toProxy(), tr) : rr)))
            } : "every" === Lr || "some" === Lr ? tr => rr[Lr]((function(rr) {
              for (var Lr = arguments.length, pr = new Array(Lr > 1 ? Lr - 1 : 0), sr = 1; sr < Lr; sr++) pr[sr - 1] = arguments[sr];
              return tr(rr.toProxy(), ...pr)
            })) : "root" === Lr ? () => rr.root().toProxy() : "nodes" === Lr ? rr.nodes.map((rr => rr.toProxy())) : "first" === Lr || "last" === Lr ? rr[Lr].toProxy() : rr[Lr] : rr[Lr],
            set: (rr, Lr, tr) => (rr[Lr] === tr || (rr[Lr] = tr, "name" !== Lr && "params" !== Lr && "selector" !== Lr || rr.markDirty()), !0)
          }
        }
        index(rr) {
          return "number" === typeof rr ? rr : (rr.proxyOf && (rr = rr.proxyOf), this.proxyOf.nodes.indexOf(rr))
        }
        insertAfter(rr, Lr) {
          let tr, pr = this.index(rr),
            sr = this.normalize(Lr, this.proxyOf.nodes[pr]).reverse();
          pr = this.index(rr);
          for (let Kr of sr) this.proxyOf.nodes.splice(pr + 1, 0, Kr);
          for (let Kr in this.indexes) tr = this.indexes[Kr], pr < tr && (this.indexes[Kr] = tr + sr.length);
          return this.markDirty(), this
        }
        insertBefore(rr, Lr) {
          let tr, pr = this.index(rr),
            sr = 0 === pr && "prepend",
            Kr = this.normalize(Lr, this.proxyOf.nodes[pr], sr).reverse();
          pr = this.index(rr);
          for (let Cr of Kr) this.proxyOf.nodes.splice(pr, 0, Cr);
          for (let Cr in this.indexes) tr = this.indexes[Cr], pr <= tr && (this.indexes[Cr] = tr + Kr.length);
          return this.markDirty(), this
        }
        normalize(pr, kr) {
          if ("string" === typeof pr) pr = Sr(rr(pr).nodes);
          else if ("undefined" === typeof pr) pr = [];
          else if (Array.isArray(pr)) {
            pr = pr.slice(0);
            for (let rr of pr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if ("root" === pr.type && "document" !== this.type) {
            pr = pr.nodes.slice(0);
            for (let rr of pr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if (pr.type) pr = [pr];
          else if (pr.prop) {
            if ("undefined" === typeof pr.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof pr.value && (pr.value = String(pr.value)), pr = [new Cr(pr)]
          } else if (pr.selector) pr = [new Lr(pr)];
          else if (pr.name) pr = [new tr(pr)];
          else {
            if (!pr.text) throw new Error("Unknown node type in node creation");
            pr = [new br(pr)]
          }
          return pr.map((rr => (rr[Kr] || Nr.rebuild(rr), (rr = rr.proxyOf).parent && rr.parent.removeChild(rr), rr[sr] && Rr(rr), "undefined" === typeof rr.raws.before && kr && "undefined" !== typeof kr.raws.before && (rr.raws.before = kr.raws.before.replace(/\S/g, "")), rr.parent = this.proxyOf, rr)))
        }
        prepend() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          Lr = Lr.reverse();
          for (let pr of Lr) {
            let rr = this.normalize(pr, this.first, "prepend").reverse();
            for (let Lr of rr) this.proxyOf.nodes.unshift(Lr);
            for (let Lr in this.indexes) this.indexes[Lr] = this.indexes[Lr] + rr.length
          }
          return this.markDirty(), this
        }
        push(rr) {
          return rr.parent = this, this.proxyOf.nodes.push(rr), this
        }
        removeAll() {
          for (let rr of this.proxyOf.nodes) rr.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(rr) {
          let Lr;
          rr = this.index(rr), this.proxyOf.nodes[rr].parent = void 0, this.proxyOf.nodes.splice(rr, 1);
          for (let tr in this.indexes) Lr = this.indexes[tr], Lr >= rr && (this.indexes[tr] = Lr - 1);
          return this.markDirty(), this
        }
        replaceValues(rr, Lr, tr) {
          return tr || (tr = Lr, Lr = {}), this.walkDecls((pr => {
            Lr.props && !Lr.props.includes(pr.prop) || Lr.fast && !pr.value.includes(Lr.fast) || (pr.value = pr.value.replace(rr, tr))
          })), this.markDirty(), this
        }
        some(rr) {
          return this.nodes.some(rr)
        }
        walk(rr) {
          return this.each(((Lr, tr) => {
            let pr;
            try {
              pr = rr(Lr, tr)
            } catch (sr) {
              throw Lr.addToError(sr)
            }
            return !1 !== pr && Lr.walk && (pr = Lr.walk(rr)), pr
          }))
        }
        walkAtRules(rr, Lr) {
          return Lr ? rr instanceof RegExp ? this.walk(((tr, pr) => {
            if ("atrule" === tr.type && rr.test(tr.name)) return Lr(tr, pr)
          })) : this.walk(((tr, pr) => {
            if ("atrule" === tr.type && tr.name === rr) return Lr(tr, pr)
          })) : (Lr = rr, this.walk(((rr, tr) => {
            if ("atrule" === rr.type) return Lr(rr, tr)
          })))
        }
        walkComments(rr) {
          return this.walk(((Lr, tr) => {
            if ("comment" === Lr.type) return rr(Lr, tr)
          }))
        }
        walkDecls(rr, Lr) {
          return Lr ? rr instanceof RegExp ? this.walk(((tr, pr) => {
            if ("decl" === tr.type && rr.test(tr.prop)) return Lr(tr, pr)
          })) : this.walk(((tr, pr) => {
            if ("decl" === tr.type && tr.prop === rr) return Lr(tr, pr)
          })) : (Lr = rr, this.walk(((rr, tr) => {
            if ("decl" === rr.type) return Lr(rr, tr)
          })))
        }
        walkRules(rr, Lr) {
          return Lr ? rr instanceof RegExp ? this.walk(((tr, pr) => {
            if ("rule" === tr.type && rr.test(tr.selector)) return Lr(tr, pr)
          })) : this.walk(((tr, pr) => {
            if ("rule" === tr.type && tr.selector === rr) return Lr(tr, pr)
          })) : (Lr = rr, this.walk(((rr, tr) => {
            if ("rule" === rr.type) return Lr(rr, tr)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Nr.registerParse = Lr => {
        rr = Lr
      }, Nr.registerRule = rr => {
        Lr = rr
      }, Nr.registerAtRule = rr => {
        tr = rr
      }, Nr.registerRoot = rr => {
        pr = rr
      }, Ap = Nr, Nr.default = Nr, Nr.rebuild = rr => {
        "atrule" === rr.type ? Object.setPrototypeOf(rr, tr.prototype) : "rule" === rr.type ? Object.setPrototypeOf(rr, Lr.prototype) : "decl" === rr.type ? Object.setPrototypeOf(rr, Cr.prototype) : "comment" === rr.type ? Object.setPrototypeOf(rr, br.prototype) : "root" === rr.type && Object.setPrototypeOf(rr, pr.prototype), rr[Kr] = !0, rr.nodes && rr.nodes.forEach((rr => {
          Nr.rebuild(rr)
        }))
      }, Ap
    }

    function Ws() {
      if (Xp) return Ip;
      Xp = 1;
      let rr, Lr, tr = Ts();
      class pr extends tr {
        constructor(rr) {
          super({
            type: "document",
            ...rr
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Lr, this, tr).stringify()
        }
      }
      return pr.registerLazyResult = Lr => {
        rr = Lr
      }, pr.registerProcessor = rr => {
        Lr = rr
      }, Ip = pr, pr.default = pr, Ip
    }

    function Ps() {
      if (hp) return Mp;
      hp = 1;
      let rr = {};
      return Mp = function(Lr) {
        rr[Lr] || (rr[Lr] = !0, "undefined" !== typeof console && console.warn && console.warn(Lr))
      }
    }

    function os() {
      if (Gp) return mp;
      Gp = 1;
      class rr {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = rr, Lr.node && Lr.node.source) {
            let rr = Lr.node.rangeBy(Lr);
            this.line = rr.start.line, this.column = rr.start.column, this.endLine = rr.end.line, this.endColumn = rr.end.column
          }
          for (let tr in Lr) this[tr] = Lr[tr]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return mp = rr, rr.default = rr, mp
    }

    function Os() {
      if (Vp) return Qp;
      Vp = 1;
      let rr = os();
      class Lr {
        constructor(rr, Lr, tr) {
          this.processor = rr, this.messages = [], this.root = Lr, this.opts = tr, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Lr) {
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          tr.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (tr.plugin = this.lastPlugin.postcssPlugin);
          let pr = new rr(Lr, tr);
          return this.messages.push(pr), pr
        }
        warnings() {
          return this.messages.filter((rr => "warning" === rr.type))
        }
        get content() {
          return this.css
        }
      }
      return Qp = Lr, Lr.default = Lr, Qp
    }

    function As() {
      if (Ls) return rs;
      Ls = 1;
      let rr = Ts();
      class Lr extends rr {
        constructor(rr) {
          super(rr), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return rs = Lr, Lr.default = Lr, rr.registerAtRule(Lr), rs
    }

    function ds() {
      if (ps) return ts;
      ps = 1;
      let rr, Lr, tr = Ts();
      class pr extends tr {
        constructor(rr) {
          super(rr), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(rr, Lr, tr) {
          let pr = super.normalize(rr);
          if (Lr)
            if ("prepend" === tr) this.nodes.length > 1 ? Lr.raws.before = this.nodes[1].raws.before : delete Lr.raws.before;
            else if (this.first !== Lr)
            for (let sr of pr) sr.raws.before = Lr.raws.before;
          return pr
        }
        removeChild(rr, Lr) {
          let tr = this.index(rr);
          return !Lr && 0 === tr && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[tr].raws.before), super.removeChild(rr)
        }
        toResult() {
          let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Lr, this, tr).stringify()
        }
      }
      return pr.registerLazyResult = Lr => {
        rr = Lr
      }, pr.registerProcessor = rr => {
        Lr = rr
      }, ts = pr, pr.default = pr, tr.registerRoot(pr), ts
    }

    function Is() {
      if (Ks) return ss;
      Ks = 1;
      let rr = {
        comma: Lr => rr.split(Lr, [","], !0),
        space: Lr => rr.split(Lr, [" ", "\n", "\t"]),
        split(rr, Lr, tr) {
          let pr = [],
            sr = "",
            Kr = !1,
            Cr = 0,
            br = !1,
            kr = "",
            Sr = !1;
          for (let Rr of rr) Sr ? Sr = !1 : "\\" === Rr ? Sr = !0 : br ? Rr === kr && (br = !1) : '"' === Rr || "'" === Rr ? (br = !0, kr = Rr) : "(" === Rr ? Cr += 1 : ")" === Rr ? Cr > 0 && (Cr -= 1) : 0 === Cr && Lr.includes(Rr) && (Kr = !0), Kr ? ("" !== sr && pr.push(sr.trim()), sr = "", Kr = !1) : sr += Rr;
          return (tr || "" !== sr) && pr.push(sr.trim()), pr
        }
      };
      return ss = rr, rr.default = rr, ss
    }

    function Xs() {
      if (bs) return Cs;
      bs = 1;
      let rr = Ts(),
        Lr = Is();
      class tr extends rr {
        constructor(rr) {
          super(rr), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Lr.comma(this.selector)
        }
        set selectors(rr) {
          let Lr = this.selector ? this.selector.match(/,\s*/) : null,
            tr = Lr ? Lr[0] : "," + this.raw("between", "beforeOpen");
          this.selector = rr.join(tr)
        }
      }
      return Cs = tr, tr.default = tr, rr.registerRule(tr), Cs
    }

    function Ms() {
      if (Ss) return ks;
      Ss = 1;
      let rr = Es(),
        Lr = function() {
          if (Up) return zp;
          Up = 1;
          const rr = "'".charCodeAt(0),
            Lr = '"'.charCodeAt(0),
            tr = "\\".charCodeAt(0),
            pr = "/".charCodeAt(0),
            sr = "\n".charCodeAt(0),
            Kr = " ".charCodeAt(0),
            Cr = "\f".charCodeAt(0),
            br = "\t".charCodeAt(0),
            kr = "\r".charCodeAt(0),
            Sr = "[".charCodeAt(0),
            Rr = "]".charCodeAt(0),
            Nr = "(".charCodeAt(0),
            yr = ")".charCodeAt(0),
            qr = "{".charCodeAt(0),
            Br = "}".charCodeAt(0),
            ar = ";".charCodeAt(0),
            er = "*".charCodeAt(0),
            Zr = ":".charCodeAt(0),
            vr = "@".charCodeAt(0),
            wr = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            xr = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            jr = /.[\r\n"'(/\\]/,
            gr = /[\da-f]/i;
          return zp = function(cr) {
            let lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Jr = cr.css.valueOf(),
              Wr = Tr.ignoreErrors,
              Pr = Jr.length,
              or = 0,
              Or = [],
              Ar = [];

            function dr(rr) {
              throw cr.error("Unclosed " + rr, or)
            }
            return {
              back: function(rr) {
                Ar.push(rr)
              },
              endOfFile: function() {
                return 0 === Ar.length && or >= Pr
              },
              nextToken: function(cr) {
                if (Ar.length) return Ar.pop();
                if (or >= Pr) return;
                let Tr = !!cr && cr.ignoreUnclosed;
                switch (lr = Jr.charCodeAt(or), lr) {
                  case sr:
                  case Kr:
                  case br:
                  case kr:
                  case Cr:
                    fr = or;
                    do {
                      fr += 1, lr = Jr.charCodeAt(fr)
                    } while (lr === Kr || lr === sr || lr === br || lr === kr || lr === Cr);
                    Dr = ["space", Jr.slice(or, fr)], or = fr - 1;
                    break;
                  case Sr:
                  case Rr:
                  case qr:
                  case Br:
                  case Zr:
                  case ar:
                  case yr: {
                    let rr = String.fromCharCode(lr);
                    Dr = [rr, rr, or];
                    break
                  }
                  case Nr:
                    if (ir = Or.length ? Or.pop()[1] : "", nr = Jr.charCodeAt(or + 1), "url" === ir && nr !== rr && nr !== Lr && nr !== Kr && nr !== sr && nr !== br && nr !== Cr && nr !== kr) {
                      fr = or;
                      do {
                        if (Yr = !1, fr = Jr.indexOf(")", fr + 1), -1 === fr) {
                          if (Wr || Tr) {
                            fr = or;
                            break
                          }
                          dr("bracket")
                        }
                        for (Fr = fr; Jr.charCodeAt(Fr - 1) === tr;) Fr -= 1, Yr = !Yr
                      } while (Yr);
                      Dr = ["brackets", Jr.slice(or, fr + 1), or, fr], or = fr
                    } else fr = Jr.indexOf(")", or + 1), Hr = Jr.slice(or, fr + 1), -1 === fr || jr.test(Hr) ? Dr = ["(", "(", or] : (Dr = ["brackets", Hr, or, fr], or = fr);
                    break;
                  case rr:
                  case Lr:
                    ur = lr === rr ? "'" : '"', fr = or;
                    do {
                      if (Yr = !1, fr = Jr.indexOf(ur, fr + 1), -1 === fr) {
                        if (Wr || Tr) {
                          fr = or + 1;
                          break
                        }
                        dr("string")
                      }
                      for (Fr = fr; Jr.charCodeAt(Fr - 1) === tr;) Fr -= 1, Yr = !Yr
                    } while (Yr);
                    Dr = ["string", Jr.slice(or, fr + 1), or, fr], or = fr;
                    break;
                  case vr:
                    wr.lastIndex = or + 1, wr.test(Jr), fr = 0 === wr.lastIndex ? Jr.length - 1 : wr.lastIndex - 2, Dr = ["at-word", Jr.slice(or, fr + 1), or, fr], or = fr;
                    break;
                  case tr:
                    for (fr = or, Er = !0; Jr.charCodeAt(fr + 1) === tr;) fr += 1, Er = !Er;
                    if (lr = Jr.charCodeAt(fr + 1), Er && lr !== pr && lr !== Kr && lr !== sr && lr !== br && lr !== kr && lr !== Cr && (fr += 1, gr.test(Jr.charAt(fr)))) {
                      for (; gr.test(Jr.charAt(fr + 1));) fr += 1;
                      Jr.charCodeAt(fr + 1) === Kr && (fr += 1)
                    }
                    Dr = ["word", Jr.slice(or, fr + 1), or, fr], or = fr;
                    break;
                  default:
                    lr === pr && Jr.charCodeAt(or + 1) === er ? (fr = Jr.indexOf("*/", or + 2) + 1, 0 === fr && (Wr || Tr ? fr = Jr.length : dr("comment")), Dr = ["comment", Jr.slice(or, fr + 1), or, fr], or = fr) : (xr.lastIndex = or + 1, xr.test(Jr), fr = 0 === xr.lastIndex ? Jr.length - 1 : xr.lastIndex - 2, Dr = ["word", Jr.slice(or, fr + 1), or, fr], Or.push(Dr), or = fr)
                }
                return or++, Dr
              },
              position: function() {
                return or
              }
            }
          }, zp
        }(),
        tr = Ds(),
        pr = As(),
        sr = ds(),
        Kr = Xs();
      const Cr = {
        empty: !0,
        space: !0
      };
      return ks = class {
        constructor(rr) {
          this.input = rr, this.root = new sr, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: rr,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(rr) {
          let Lr, tr, sr, Kr = new pr;
          Kr.name = rr[1].slice(1), "" === Kr.name && this.unnamedAtrule(Kr, rr), this.init(Kr, rr[2]);
          let Cr = !1,
            br = !1,
            kr = [],
            Sr = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Lr = (rr = this.tokenizer.nextToken())[0], "(" === Lr || "[" === Lr ? Sr.push("(" === Lr ? ")" : "]") : "{" === Lr && Sr.length > 0 ? Sr.push("}") : Lr === Sr[Sr.length - 1] && Sr.pop(), 0 === Sr.length) {
              if (";" === Lr) {
                Kr.source.end = this.ZH(rr[2]), Kr.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Lr) {
                br = !0;
                break
              }
              if ("}" === Lr) {
                if (kr.length > 0) {
                  for (sr = kr.length - 1, tr = kr[sr]; tr && "space" === tr[0];) tr = kr[--sr];
                  tr && (Kr.source.end = this.ZH(tr[3] || tr[2]), Kr.source.end.offset++)
                }
                this.end(rr);
                break
              }
              kr.push(rr)
            } else kr.push(rr);
            if (this.tokenizer.endOfFile()) {
              Cr = !0;
              break
            }
          }
          Kr.raws.between = this.spacesAndCommentsFromEnd(kr), kr.length ? (Kr.raws.afterName = this.spacesAndCommentsFromStart(kr), this.raw(Kr, "params", kr), Cr && (rr = kr[kr.length - 1], Kr.source.end = this.ZH(rr[3] || rr[2]), Kr.source.end.offset++, this.spaces = Kr.raws.between, Kr.raws.between = "")) : (Kr.raws.afterName = "", Kr.params = ""), br && (Kr.nodes = [], this.current = Kr)
        }
        checkMissedSemicolon(rr) {
          let Lr = this.colon(rr);
          if (!1 === Lr) return;
          let tr, pr = 0;
          for (let sr = Lr - 1; sr >= 0 && (tr = rr[sr], "space" === tr[0] || (pr += 1, 2 !== pr)); sr--);
          throw this.input.error("Missed semicolon", "word" === tr[0] ? tr[3] + 1 : tr[2])
        }
        colon(rr) {
          let Lr, tr, pr, sr = 0;
          for (let [Kr, Cr] of rr.entries()) {
            if (Lr = Cr, tr = Lr[0], "(" === tr && (sr += 1), ")" === tr && (sr -= 1), 0 === sr && ":" === tr) {
              if (pr) {
                if ("word" === pr[0] && "progid" === pr[1]) continue;
                return Kr
              }
              this.doubleColon(Lr)
            }
            pr = Lr
          }
          return !1
        }
        comment(rr) {
          let Lr = new tr;
          this.init(Lr, rr[2]), Lr.source.end = this.ZH(rr[3] || rr[2]), Lr.source.end.offset++;
          let pr = rr[1].slice(2, -2);
          if (/^\s*$/.test(pr)) Lr.text = "", Lr.raws.left = pr, Lr.raws.right = "";
          else {
            let rr = pr.match(/^(\s*)([^]*\S)(\s*)$/);
            Lr.text = rr[2], Lr.raws.left = rr[1], Lr.raws.right = rr[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Lr(this.input)
        }
        decl(Lr, tr) {
          let pr = new rr;
          this.init(pr, Lr[0][2]);
          let sr, Kr = Lr[Lr.length - 1];
          for (";" === Kr[0] && (this.semicolon = !0, Lr.pop()), pr.source.end = this.ZH(Kr[3] || Kr[2] || function(rr) {
              for (let Lr = rr.length - 1; Lr >= 0; Lr--) {
                let tr = rr[Lr],
                  pr = tr[3] || tr[2];
                if (pr) return pr
              }
            }(Lr)), pr.source.end.offset++;
            "word" !== Lr[0][0];) 1 === Lr.length && this.unknownWord(Lr), pr.raws.before += Lr.shift()[1];
          for (pr.source.start = this.ZH(Lr[0][2]), pr.prop = ""; Lr.length;) {
            let rr = Lr[0][0];
            if (":" === rr || "space" === rr || "comment" === rr) break;
            pr.prop += Lr.shift()[1]
          }
          for (pr.raws.between = ""; Lr.length;) {
            if (sr = Lr.shift(), ":" === sr[0]) {
              pr.raws.between += sr[1];
              break
            }
            "word" === sr[0] && /\w/.test(sr[1]) && this.unknownWord([sr]), pr.raws.between += sr[1]
          }
          "_" !== pr.prop[0] && "*" !== pr.prop[0] || (pr.raws.before += pr.prop[0], pr.prop = pr.prop.slice(1));
          let Cr, br = [];
          for (; Lr.length && (Cr = Lr[0][0], "space" === Cr || "comment" === Cr);) br.push(Lr.shift());
          this.precheckMissedSemicolon(Lr);
          for (let rr = Lr.length - 1; rr >= 0; rr--) {
            if (sr = Lr[rr], "!important" === sr[1].toLowerCase()) {
              pr.important = !0;
              let tr = this.stringFrom(Lr, rr);
              tr = this.spacesFromEnd(Lr) + tr, " !important" !== tr && (pr.raws.important = tr);
              break
            }
            if ("important" === sr[1].toLowerCase()) {
              let tr = Lr.slice(0),
                sr = "";
              for (let Lr = rr; Lr > 0; Lr--) {
                let rr = tr[Lr][0];
                if (0 === sr.trim().indexOf("!") && "space" !== rr) break;
                sr = tr.pop()[1] + sr
              }
              0 === sr.trim().indexOf("!") && (pr.important = !0, pr.raws.important = sr, Lr = tr)
            }
            if ("space" !== sr[0] && "comment" !== sr[0]) break
          }
          Lr.some((rr => "space" !== rr[0] && "comment" !== rr[0])) && (pr.raws.between += br.map((rr => rr[1])).join(""), br = []), this.raw(pr, "value", br.concat(Lr), tr), pr.value.includes(":") && !tr && this.checkMissedSemicolon(Lr)
        }
        doubleColon(rr) {
          throw this.input.error("Double colon", {
            offset: rr[2]
          }, {
            offset: rr[2] + rr[1].length
          })
        }
        emptyRule(rr) {
          let Lr = new Kr;
          this.init(Lr, rr[2]), Lr.selector = "", Lr.raws.between = "", this.current = Lr
        }
        end(rr) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.ZH(rr[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(rr)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.ZH(this.tokenizer.position())
        }
        freeSemicolon(rr) {
          if (this.spaces += rr[1], this.current.nodes) {
            let rr = this.current.nodes[this.current.nodes.length - 1];
            rr && "rule" === rr.type && !rr.raws.ownSemicolon && (rr.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        ZH(rr) {
          let Lr = this.input.fromOffset(rr);
          return {
            column: Lr.col,
            line: Lr.line,
            offset: rr
          }
        }
        init(rr, Lr) {
          this.current.push(rr), rr.source = {
            input: this.input,
            start: this.ZH(Lr)
          }, rr.raws.before = this.spaces, this.spaces = "", "comment" !== rr.type && (this.semicolon = !1)
        }
        other(rr) {
          let Lr = !1,
            tr = null,
            pr = !1,
            sr = null,
            Kr = [],
            Cr = rr[1].startsWith("--"),
            br = [],
            kr = rr;
          for (; kr;) {
            if (tr = kr[0], br.push(kr), "(" === tr || "[" === tr) sr || (sr = kr), Kr.push("(" === tr ? ")" : "]");
            else if (Cr && pr && "{" === tr) sr || (sr = kr), Kr.push("}");
            else if (0 === Kr.length) {
              if (";" === tr) {
                if (pr) return void this.decl(br, Cr);
                break
              }
              if ("{" === tr) return void this.rule(br);
              if ("}" === tr) {
                this.tokenizer.back(br.pop()), Lr = !0;
                break
              }
              ":" === tr && (pr = !0)
            } else tr === Kr[Kr.length - 1] && (Kr.pop(), 0 === Kr.length && (sr = null));
            kr = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Lr = !0), Kr.length > 0 && this.unclosedBracket(sr), Lr && pr) {
            if (!Cr)
              for (; br.length && (kr = br[br.length - 1][0], "space" === kr || "comment" === kr);) this.tokenizer.back(br.pop());
            this.decl(br, Cr)
          } else this.unknownWord(br)
        }
        parse() {
          let rr;
          for (; !this.tokenizer.endOfFile();) switch (rr = this.tokenizer.nextToken(), rr[0]) {
            case "space":
              this.spaces += rr[1];
              break;
            case ";":
              this.freeSemicolon(rr);
              break;
            case "}":
              this.end(rr);
              break;
            case "comment":
              this.comment(rr);
              break;
            case "at-word":
              this.atrule(rr);
              break;
            case "{":
              this.emptyRule(rr);
              break;
            default:
              this.other(rr)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(rr, Lr, tr, pr) {
          let sr, Kr, br, kr, Sr = tr.length,
            Rr = "",
            Nr = !0;
          for (let yr = 0; yr < Sr; yr += 1) sr = tr[yr], Kr = sr[0], "space" !== Kr || yr !== Sr - 1 || pr ? "comment" === Kr ? (kr = tr[yr - 1] ? tr[yr - 1][0] : "empty", br = tr[yr + 1] ? tr[yr + 1][0] : "empty", Cr[kr] || Cr[br] || "," === Rr.slice(-1) ? Nr = !1 : Rr += sr[1]) : Rr += sr[1] : Nr = !1;
          if (!Nr) {
            let pr = tr.reduce(((rr, Lr) => rr + Lr[1]), "");
            rr.raws[Lr] = {
              raw: pr,
              value: Rr
            }
          }
          rr[Lr] = Rr
        }
        rule(rr) {
          rr.pop();
          let Lr = new Kr;
          this.init(Lr, rr[0][2]), Lr.raws.between = this.spacesAndCommentsFromEnd(rr), this.raw(Lr, "selector", rr), this.current = Lr
        }
        spacesAndCommentsFromEnd(rr) {
          let Lr, tr = "";
          for (; rr.length && (Lr = rr[rr.length - 1][0], "space" === Lr || "comment" === Lr);) tr = rr.pop()[1] + tr;
          return tr
        }
        spacesAndCommentsFromStart(rr) {
          let Lr, tr = "";
          for (; rr.length && (Lr = rr[0][0], "space" === Lr || "comment" === Lr);) tr += rr.shift()[1];
          return tr
        }
        spacesFromEnd(rr) {
          let Lr, tr = "";
          for (; rr.length && (Lr = rr[rr.length - 1][0], "space" === Lr);) tr = rr.pop()[1] + tr;
          return tr
        }
        stringFrom(rr, Lr) {
          let tr = "";
          for (let pr = Lr; pr < rr.length; pr++) tr += rr[pr][1];
          return rr.splice(Lr, rr.length - Lr), tr
        }
        unclosedBlock() {
          let rr = this.current.source.start;
          throw this.input.error("Unclosed block", rr.line, rr.column)
        }
        unclosedBracket(rr) {
          throw this.input.error("Unclosed bracket", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unexpectedClose(rr) {
          throw this.input.error("Unexpected }", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unknownWord(rr) {
          throw this.input.error("Unknown word", {
            offset: rr[0][2]
          }, {
            offset: rr[0][2] + rr[0][1].length
          })
        }
        unnamedAtrule(rr, Lr) {
          throw this.input.error("At-rule without name", {
            offset: Lr[2]
          }, {
            offset: Lr[2] + Lr[1].length
          })
        }
      }
    }

    function hs() {
      if (Ns) return Rs;
      Ns = 1;
      let rr = Ts(),
        Lr = Ms(),
        tr = is();

      function pr(rr, pr) {
        let sr = new tr(rr, pr),
          Kr = new Lr(sr);
        try {
          Kr.parse()
        } catch (Cr) {
          throw Cr
        }
        return Kr.root
      }
      return Rs = pr, pr.default = pr, rr.registerParse(pr), Rs
    }

    function ms() {
      if (qs) return ys;
      qs = 1;
      let {
        isClean: rr,
        my: Lr
      } = ls(), tr = ns(), pr = us(), sr = Ts(), Kr = Ws(), Cr = (Ps(), Os()), br = hs(), kr = ds();
      const Sr = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Rr = {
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
        Nr = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function yr(rr) {
        return "object" === typeof rr && "function" === typeof rr.then
      }

      function qr(rr) {
        let Lr = !1,
          tr = Sr[rr.type];
        return "decl" === rr.type ? Lr = rr.prop.toLowerCase() : "atrule" === rr.type && (Lr = rr.name.toLowerCase()), Lr && rr.append ? [tr, tr + "-" + Lr, 0, tr + "Exit", tr + "Exit-" + Lr] : Lr ? [tr, tr + "-" + Lr, tr + "Exit", tr + "Exit-" + Lr] : rr.append ? [tr, 0, tr + "Exit"] : [tr, tr + "Exit"]
      }

      function Br(rr) {
        let Lr;
        return Lr = "document" === rr.type ? ["Document", 0, "DocumentExit"] : "root" === rr.type ? ["Root", 0, "RootExit"] : qr(rr), {
          eventIndex: 0,
          events: Lr,
          iterator: 0,
          node: rr,
          visitorIndex: 0,
          visitors: []
        }
      }

      function ar(Lr) {
        return Lr[rr] = !1, Lr.nodes && Lr.nodes.forEach((rr => ar(rr))), Lr
      }
      let er = {};
      class Zr {
        constructor(rr, tr, pr) {
          let Kr;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof tr || null === tr || "root" !== tr.type && "document" !== tr.type)
            if (tr instanceof Zr || tr instanceof Cr) Kr = ar(tr.root), tr.map && ("undefined" === typeof pr.map && (pr.map = {}), pr.map.inline || (pr.map.inline = !1), pr.map.prev = tr.map);
            else {
              let rr = br;
              pr.syntax && (rr = pr.syntax.parse), pr.parser && (rr = pr.parser), rr.parse && (rr = rr.parse);
              try {
                Kr = rr(tr, pr)
              } catch (kr) {
                this.processed = !0, this.error = kr
              }
              Kr && !Kr[Lr] && sr.rebuild(Kr)
            }
          else Kr = ar(tr);
          this.result = new Cr(rr, Kr, pr), this.helpers = {
            ...er,
            postcss: er,
            result: this.result
          }, this.plugins = this.processor.plugins.map((rr => "object" === typeof rr && rr.prepare ? {
            ...rr,
            ...rr.prepare(this.result)
          } : rr))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (rr) {
          return this.async().catch(rr)
        } finally(rr) {
          return this.async().then(rr, rr)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(rr, Lr) {
          let tr = this.result.lastPlugin;
          try {
            Lr && Lr.addToError(rr), this.error = rr, "CssSyntaxError" !== rr.name || rr.plugin ? tr.postcssVersion : (rr.plugin = tr.postcssPlugin, rr.setMessage())
          } catch (pr) {
            console && console.error && console.error(pr)
          }
          return rr
        }
        prepareVisitors() {
          this.listeners = {};
          let rr = (rr, Lr, tr) => {
            this.listeners[Lr] || (this.listeners[Lr] = []), this.listeners[Lr].push([rr, tr])
          };
          for (let Lr of this.plugins)
            if ("object" === typeof Lr)
              for (let tr in Lr) {
                if (!Rr[tr] && /^[A-Z]/.test(tr)) throw new Error(`Unknown event ${tr} in ${Lr.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Nr[tr])
                  if ("object" === typeof Lr[tr])
                    for (let pr in Lr[tr]) rr(Lr, "*" === pr ? tr : tr + "-" + pr.toLowerCase(), Lr[tr][pr]);
                  else "function" === typeof Lr[tr] && rr(Lr, tr, Lr[tr])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let rr = 0; rr < this.plugins.length; rr++) {
            let tr = this.plugins[rr],
              pr = this.runOnRoot(tr);
            if (yr(pr)) try {
              await pr
            } catch (Lr) {
              throw this.handleError(Lr)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lr = this.result.root;
            for (; !Lr[rr];) {
              Lr[rr] = !0;
              let pr = [Br(Lr)];
              for (; pr.length > 0;) {
                let rr = this.visitTick(pr);
                if (yr(rr)) try {
                  await rr
                } catch (tr) {
                  let rr = pr[pr.length - 1].node;
                  throw this.handleError(tr, rr)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [rr, pr] of this.listeners.OnceExit) {
                this.result.lastPlugin = rr;
                try {
                  if ("document" === Lr.type) {
                    let rr = Lr.nodes.map((rr => pr(rr, this.helpers)));
                    await Promise.all(rr)
                  } else await pr(Lr, this.helpers)
                } catch (tr) {
                  throw this.handleError(tr)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(rr) {
          this.result.lastPlugin = rr;
          try {
            if ("object" === typeof rr && rr.Once) {
              if ("document" === this.result.root.type) {
                let Lr = this.result.root.nodes.map((Lr => rr.Once(Lr, this.helpers)));
                return yr(Lr[0]) ? Promise.all(Lr) : Lr
              }
              return rr.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof rr) return rr(this.result.root, this.result)
          } catch (Lr) {
            throw this.handleError(Lr)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let rr = this.result.opts,
            Lr = pr;
          rr.syntax && (Lr = rr.syntax.stringify), rr.stringifier && (Lr = rr.stringifier), Lr.stringify && (Lr = Lr.stringify);
          let sr = new tr(Lr, this.result.root, this.result.opts).generate();
          return this.result.css = sr[0], this.result.map = sr[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let rr of this.plugins) {
            if (yr(this.runOnRoot(rr))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lr = this.result.root;
            for (; !Lr[rr];) Lr[rr] = !0, this.walkSync(Lr);
            if (this.listeners.OnceExit)
              if ("document" === Lr.type)
                for (let rr of Lr.nodes) this.visitSync(this.listeners.OnceExit, rr);
              else this.visitSync(this.listeners.OnceExit, Lr)
          }
          return this.result
        }
        then(rr, Lr) {
          return this.async().then(rr, Lr)
        }
        toString() {
          return this.css
        }
        visitSync(rr, Lr) {
          for (let [pr, sr] of rr) {
            let rr;
            this.result.lastPlugin = pr;
            try {
              rr = sr(Lr, this.helpers)
            } catch (tr) {
              throw this.handleError(tr, Lr.proxyOf)
            }
            if ("root" !== Lr.type && "document" !== Lr.type && !Lr.parent) return !0;
            if (yr(rr)) throw this.getAsyncError()
          }
        }
        visitTick(Lr) {
          let tr = Lr[Lr.length - 1],
            {
              node: pr,
              visitors: sr
            } = tr;
          if ("root" !== pr.type && "document" !== pr.type && !pr.parent) return void Lr.pop();
          if (sr.length > 0 && tr.visitorIndex < sr.length) {
            let [rr, Lr] = sr[tr.visitorIndex];
            tr.visitorIndex += 1, tr.visitorIndex === sr.length && (tr.visitors = [], tr.visitorIndex = 0), this.result.lastPlugin = rr;
            try {
              return Lr(pr.toProxy(), this.helpers)
            } catch (Cr) {
              throw this.handleError(Cr, pr)
            }
          }
          if (0 !== tr.iterator) {
            let sr, Kr = tr.iterator;
            for (; sr = pr.nodes[pr.indexes[Kr]];)
              if (pr.indexes[Kr] += 1, !sr[rr]) return sr[rr] = !0, void Lr.push(Br(sr));
            tr.iterator = 0, delete pr.indexes[Kr]
          }
          let Kr = tr.events;
          for (; tr.eventIndex < Kr.length;) {
            let Lr = Kr[tr.eventIndex];
            if (tr.eventIndex += 1, 0 === Lr) return void(pr.nodes && pr.nodes.length && (pr[rr] = !0, tr.iterator = pr.getIterator()));
            if (this.listeners[Lr]) return void(tr.visitors = this.listeners[Lr])
          }
          Lr.pop()
        }
        walkSync(Lr) {
          Lr[rr] = !0;
          let tr = qr(Lr);
          for (let pr of tr)
            if (0 === pr) Lr.nodes && Lr.each((Lr => {
              Lr[rr] || this.walkSync(Lr)
            }));
            else {
              let rr = this.listeners[pr];
              if (rr && this.visitSync(rr, Lr.toProxy())) return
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
      return Zr.registerPostcss = rr => {
        er = rr
      }, ys = Zr, Zr.default = Zr, kr.registerLazyResult(Zr), Kr.registerLazyResult(Zr), ys
    }

    function Gs() {
      if (Zs) return es;
      Zs = 1;
      let rr = function() {
          if (as) return Bs;
          as = 1;
          let rr = ns(),
            Lr = us(),
            tr = (Ps(), hs());
          const pr = Os();
          class sr {
            constructor(tr, sr, Kr) {
              let Cr;
              sr = sr.toString(), this.stringified = !1, this._processor = tr, this._css = sr, this._opts = Kr, this._map = void 0;
              let br = Lr;
              this.result = new pr(this._processor, Cr, this._opts), this.result.css = sr;
              let kr = this;
              Object.defineProperty(this.result, "root", {
                get: () => kr.root
              });
              let Sr = new rr(br, Cr, this._opts, sr);
              if (Sr.isMap()) {
                let [rr, Lr] = Sr.generate();
                rr && (this.result.css = rr), Lr && (this.result.map = Lr)
              } else Sr.clearAnnotation(), this.result.css = Sr.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (rr) {
              return this.async().catch(rr)
            } finally(rr) {
              return this.async().then(rr, rr)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(rr, Lr) {
              return this.async().then(rr, Lr)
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
              let rr, Lr = tr;
              try {
                rr = Lr(this._css, this._opts)
              } catch (pr) {
                this.error = pr
              }
              if (this.error) throw this.error;
              return this._root = rr, rr
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Bs = sr, sr.default = sr, Bs
        }(),
        Lr = ms(),
        tr = Ws(),
        pr = ds();
      class sr {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(rr)
        }
        normalize(rr) {
          let Lr = [];
          for (let tr of rr)
            if (!0 === tr.postcss ? tr = tr() : tr.postcss && (tr = tr.postcss), "object" === typeof tr && Array.isArray(tr.plugins)) Lr = Lr.concat(tr.plugins);
            else if ("object" === typeof tr && tr.postcssPlugin) Lr.push(tr);
          else if ("function" === typeof tr) Lr.push(tr);
          else {
            if ("object" !== typeof tr || !tr.parse && !tr.stringify) throw new Error(tr + " is not a PostCSS plugin")
          }
          return Lr
        }
        process(tr) {
          let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || pr.parser || pr.stringifier || pr.syntax ? new Lr(this, tr, pr) : new rr(this, tr, pr)
        }
        use(rr) {
          return this.plugins = this.plugins.concat(this.normalize([rr])), this
        }
      }
      return es = sr, sr.default = sr, pr.registerProcessor(sr), tr.registerProcessor(sr), es
    }
    const Qs = Np(function() {
      if (gs) return xs;
      gs = 1;
      let rr = wp(),
        Lr = Es(),
        tr = ms(),
        pr = Ts(),
        sr = Gs(),
        Kr = us(),
        Cr = function() {
          if (ws) return vs;
          ws = 1;
          let rr = Es(),
            Lr = Fs(),
            tr = Ds(),
            pr = As(),
            sr = is(),
            Kr = ds(),
            Cr = Xs();

          function br(kr, Sr) {
            if (Array.isArray(kr)) return kr.map((rr => br(rr)));
            let {
              inputs: Rr,
              ...Nr
            } = kr;
            if (Rr) {
              Sr = [];
              for (let rr of Rr) {
                let tr = {
                  ...rr,
                  __proto__: sr.prototype
                };
                tr.map && (tr.map = {
                  ...tr.map,
                  __proto__: Lr.prototype
                }), Sr.push(tr)
              }
            }
            if (Nr.nodes && (Nr.nodes = kr.nodes.map((rr => br(rr, Sr)))), Nr.source) {
              let {
                inputId: rr,
                ...Lr
              } = Nr.source;
              Nr.source = Lr, null != rr && (Nr.source.input = Sr[rr])
            }
            if ("root" === Nr.type) return new Kr(Nr);
            if ("decl" === Nr.type) return new rr(Nr);
            if ("rule" === Nr.type) return new Cr(Nr);
            if ("comment" === Nr.type) return new tr(Nr);
            if ("atrule" === Nr.type) return new pr(Nr);
            throw new Error("Unknown node type: " + kr.type)
          }
          return vs = br, br.default = br, vs
        }(),
        br = Ws(),
        kr = os(),
        Sr = Ds(),
        Rr = As(),
        Nr = Os(),
        yr = is(),
        qr = hs(),
        Br = Is(),
        ar = Xs(),
        er = ds(),
        Zr = Hs();

      function vr() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return 1 === Lr.length && Array.isArray(Lr[0]) && (Lr = Lr[0]), new sr(Lr)
      }
      return vr.plugin = function(rr, Lr) {
        let tr, pr = !1;

        function Kr() {
          console && console.warn && !pr && (pr = !0, console.warn(rr + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(rr + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let tr = Lr(...arguments);
          return tr.postcssPlugin = rr, tr.postcssVersion = (new sr).version, tr
        }
        return Object.defineProperty(Kr, "postcss", {
          get: () => (tr || (tr = Kr()), tr)
        }), Kr.process = function(rr, Lr, tr) {
          return vr([Kr(tr)]).process(rr, Lr)
        }, Kr
      }, vr.stringify = Kr, vr.parse = qr, vr.fromJSON = Cr, vr.list = Br, vr.comment = rr => new Sr(rr), vr.atRule = rr => new Rr(rr), vr.decl = rr => new Lr(rr), vr.rule = rr => new ar(rr), vr.root = rr => new er(rr), vr.document = rr => new br(rr), vr.CssSyntaxError = rr, vr.Declaration = Lr, vr.JG = pr, vr.Processor = sr, vr.Document = br, vr.Comment = Sr, vr.Warning = kr, vr.AtRule = Rr, vr.Result = Nr, vr.Input = yr, vr.Rule = ar, vr.Root = er, vr.Node = Zr, tr.registerPostcss(vr), xs = vr, vr.default = vr, xs
    }());
    Qs.stringify, Qs.fromJSON, Qs.plugin, Qs.parse, Qs.list, Qs.document, Qs.comment, Qs.atRule, Qs.rule, Qs.decl, Qs.root, Qs.CssSyntaxError, Qs.Declaration, Qs.JG, Qs.Processor, Qs.Document, Qs.Comment, Qs.Warning, Qs.AtRule, Qs.Result, Qs.Input, Qs.Rule, Qs.Root, Qs.Node;
    var Vs = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(Vs || {});

    function zs(rr) {
      const Lr = [];
      for (const tr in rr) {
        const pr = rr[tr];
        if ("string" !== typeof pr) continue;
        const sr = pK(tr);
        Lr.push(`${sr}: ${pr};`)
      }
      return Lr.join(" ")
    }
    const Us = /-([a-z])/g,
      rK = /^--[a-zA-Z0-9-]+$/,
      LK = rr => rK.test(rr) ? rr : rr.replace(Us, ((rr, Lr) => Lr ? Lr.toUpperCase() : "")),
      tK = /\B([A-Z])/g,
      pK = rr => rr.replace(tK, "-$1").toLowerCase();
    class sK {
      constructor() {
        bp(this, "parentElement", null), bp(this, "parentNode", null), bp(this, "ownerDocument"), bp(this, "firstChild", null), bp(this, "lastChild", null), bp(this, "previousSibling", null), bp(this, "nextSibling", null), bp(this, "ELEMENT_NODE", 1), bp(this, "TEXT_NODE", 3), bp(this, "nodeType"), bp(this, "nodeName"), bp(this, "RRNodeType")
      }
      get childNodes() {
        const rr = [];
        let Lr = this.firstChild;
        for (; Lr;) rr.push(Lr), Lr = Lr.nextSibling;
        return rr
      }
      contains(rr) {
        if (!(rr instanceof sK)) return !1;
        if (rr.ownerDocument !== this.ownerDocument) return !1;
        if (rr === this) return !0;
        for (; rr.parentNode;) {
          if (rr.parentNode === this) return !0;
          rr = rr.parentNode
        }
        return !1
      }
      appendChild(rr) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(rr, Lr) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(rr) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class KK extends sK {
      constructor() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        super(Lr), bp(this, "nodeType", 9), bp(this, "nodeName", "#document"), bp(this, "compatMode", "CSS1Compat"), bp(this, "RRNodeType", Vs.Document), bp(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((rr => rr.RRNodeType === Vs.Element && "HTML" === rr.tagName)) || null
      }
      get body() {
        var rr;
        return (null == (rr = this.documentElement) ? void 0 : rr.childNodes.find((rr => rr.RRNodeType === Vs.Element && "BODY" === rr.tagName))) || null
      }
      get head() {
        var rr;
        return (null == (rr = this.documentElement) ? void 0 : rr.childNodes.find((rr => rr.RRNodeType === Vs.Element && "HEAD" === rr.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(rr) {
        const Lr = rr.RRNodeType;
        if ((Lr === Vs.Element || Lr === Vs.DocumentType) && this.childNodes.some((rr => rr.RRNodeType === Lr))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Lr===Vs.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const tr = BK(this, rr);
        return tr.parentElement = null, tr
      }
      insertBefore(rr, Lr) {
        const tr = rr.RRNodeType;
        if ((tr === Vs.Element || tr === Vs.DocumentType) && this.childNodes.some((rr => rr.RRNodeType === tr))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${tr===Vs.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const pr = aK(this, rr, Lr);
        return pr.parentElement = null, pr
      }
      removeChild(rr) {
        return eK(this, rr)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(rr) {
        let Lr;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === rr ? Lr = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === rr && (Lr = "-//W3C//DTD HTML 4.0 Transitional//EN"), Lr) {
          const rr = this.createDocumentType("html", Lr, "");
          this.open(), this.appendChild(rr)
        }
      }
      createDocument(rr, Lr, tr) {
        return new KK
      }
      createDocumentType(rr, Lr, tr) {
        const pr = new CK(rr, Lr, tr);
        return pr.ownerDocument = this, pr
      }
      createElement(rr) {
        const Lr = new bK(rr);
        return Lr.ownerDocument = this, Lr
      }
      createElementNS(rr, Lr) {
        return this.createElement(Lr)
      }
      createTextNode(rr) {
        const Lr = new RK(rr);
        return Lr.ownerDocument = this, Lr
      }
      createComment(rr) {
        const Lr = new NK(rr);
        return Lr.ownerDocument = this, Lr
      }
      createCDATASection(rr) {
        const Lr = new yK(rr);
        return Lr.ownerDocument = this, Lr
      }
      toString() {
        return "RRDocument"
      }
    }
    class CK extends sK {
      constructor(rr, Lr, tr) {
        super(), bp(this, "nodeType", 10), bp(this, "RRNodeType", Vs.DocumentType), bp(this, "name"), bp(this, "publicId"), bp(this, "systemId"), bp(this, "textContent", null), this.name = rr, this.publicId = Lr, this.systemId = tr, this.nodeName = rr
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class bK extends sK {
      constructor(rr) {
        super(), bp(this, "nodeType", 1), bp(this, "RRNodeType", Vs.Element), bp(this, "tagName"), bp(this, "attributes", {}), bp(this, "shadowRoot", null), bp(this, "scrollLeft"), bp(this, "scrollTop"), this.tagName = rr.toUpperCase(), this.nodeName = rr.toUpperCase()
      }
      get textContent() {
        let rr = "";
        return this.childNodes.forEach((Lr => rr += Lr.textContent)), rr
      }
      set textContent(rr) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(rr))
      }
      get classList() {
        return new qK(this.attributes.class, (rr => {
          this.attributes.class = rr
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const rr = this.attributes.style ? function(rr) {
            const Lr = {},
              tr = /:(.+)/;
            return rr.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(rr) {
              if (rr) {
                const pr = rr.split(tr);
                pr.length > 1 && (Lr[LK(pr[0].trim())] = pr[1].trim())
              }
            })), Lr
          }(this.attributes.style) : {},
          Lr = /\B([A-Z])/g;
        return rr.setProperty = (tr, pr, sr) => {
          if (Lr.test(tr)) return;
          const Kr = LK(tr);
          pr ? rr[Kr] = pr : delete rr[Kr], "important" === sr && (rr[Kr] += " !important"), this.attributes.style = zs(rr)
        }, rr.removeProperty = tr => {
          if (Lr.test(tr)) return "";
          const pr = LK(tr),
            sr = rr[pr] || "";
          return delete rr[pr], this.attributes.style = zs(rr), sr
        }, rr
      }
      getAttribute(rr) {
        return void 0 === this.attributes[rr] ? null : this.attributes[rr]
      }
      setAttribute(rr, Lr) {
        this.attributes[rr] = Lr
      }
      setAttributeNS(rr, Lr, tr) {
        this.setAttribute(Lr, tr)
      }
      removeAttribute(rr) {
        delete this.attributes[rr]
      }
      appendChild(rr) {
        return BK(this, rr)
      }
      insertBefore(rr, Lr) {
        return aK(this, rr, Lr)
      }
      removeChild(rr) {
        return eK(this, rr)
      }
      attachShadow(rr) {
        const Lr = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Lr, Lr
      }
      dispatchEvent(rr) {
        return !0
      }
      toString() {
        let rr = "";
        for (const Lr in this.attributes) rr += `${Lr}="${this.attributes[Lr]}" `;
        return `${this.tagName} ${rr}`
      }
    }
    class kK extends bK {
      constructor() {
        super(...arguments), bp(this, "currentTime"), bp(this, "volume"), bp(this, "paused"), bp(this, "muted"), bp(this, "playbackRate"), bp(this, "loop")
      }
      attachShadow(rr) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class SK extends bK {
      constructor() {
        super(...arguments), bp(this, "tagName", "DIALOG"), bp(this, "nodeName", "DIALOG")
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
    class RK extends sK {
      constructor(rr) {
        super(), bp(this, "nodeType", 3), bp(this, "nodeName", "#text"), bp(this, "RRNodeType", Vs.Text), bp(this, "data"), this.data = rr
      }
      get textContent() {
        return this.data
      }
      set textContent(rr) {
        this.data = rr
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class NK extends sK {
      constructor(rr) {
        super(), bp(this, "nodeType", 8), bp(this, "nodeName", "#comment"), bp(this, "RRNodeType", Vs.Comment), bp(this, "data"), this.data = rr
      }
      get textContent() {
        return this.data
      }
      set textContent(rr) {
        this.data = rr
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class yK extends sK {
      constructor(rr) {
        super(), bp(this, "nodeName", "#cdata-section"), bp(this, "nodeType", 4), bp(this, "RRNodeType", Vs.CDATA), bp(this, "data"), this.data = rr
      }
      get textContent() {
        return this.data
      }
      set textContent(rr) {
        this.data = rr
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class qK {
      constructor(rr, Lr) {
        var tr = this;
        if (bp(this, "onChange"), bp(this, "classes", []), bp(this, "add", (function() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            for (const sr of Lr) {
              const rr = String(sr);
              tr.classes.indexOf(rr) >= 0 || tr.classes.push(rr)
            }
            tr.onChange && tr.onChange(tr.classes.join(" "))
          })), bp(this, "remove", (function() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            tr.classes = tr.classes.filter((rr => -1 === Lr.indexOf(rr))), tr.onChange && tr.onChange(tr.classes.join(" "))
          })), rr) {
          const Lr = rr.trim().split(/\s+/);
          this.classes.push(...Lr)
        }
        this.onChange = Lr
      }
    }

    function BK(rr, Lr) {
      return Lr.parentNode && Lr.parentNode.removeChild(Lr), rr.lastChild ? (rr.lastChild.nextSibling = Lr, Lr.previousSibling = rr.lastChild) : (rr.firstChild = Lr, Lr.previousSibling = null), rr.lastChild = Lr, Lr.nextSibling = null, Lr.parentNode = rr, Lr.parentElement = rr, Lr.ownerDocument = rr.ownerDocument, Lr
    }

    function aK(rr, Lr, tr) {
      if (!tr) return BK(rr, Lr);
      if (tr.parentNode !== rr) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Lr === tr || (Lr.parentNode && Lr.parentNode.removeChild(Lr), Lr.previousSibling = tr.previousSibling, tr.previousSibling = Lr, Lr.nextSibling = tr, Lr.previousSibling ? Lr.previousSibling.nextSibling = Lr : rr.firstChild = Lr, Lr.parentElement = rr, Lr.parentNode = rr, Lr.ownerDocument = rr.ownerDocument), Lr
    }

    function eK(rr, Lr) {
      if (Lr.parentNode !== rr) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Lr.previousSibling ? Lr.previousSibling.nextSibling = Lr.nextSibling : rr.firstChild = Lr.nextSibling, Lr.nextSibling ? Lr.nextSibling.previousSibling = Lr.previousSibling : rr.lastChild = Lr.previousSibling, Lr.previousSibling = null, Lr.nextSibling = null, Lr.parentElement = null, Lr.parentNode = null, Lr
    }
    var ZK = (rr => (rr[rr.PLACEHOLDER = 0] = "PLACEHOLDER", rr[rr.ELEMENT_NODE = 1] = "ELEMENT_NODE", rr[rr.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", rr[rr.TEXT_NODE = 3] = "TEXT_NODE", rr[rr.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", rr[rr.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", rr[rr.ENTITY_NODE = 6] = "ENTITY_NODE", rr[rr.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", rr[rr.COMMENT_NODE = 8] = "COMMENT_NODE", rr[rr.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", rr[rr.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", rr[rr.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", rr))(ZK || {});
    const vK = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      wK = {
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
    let xK = null;

    function jK(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lr.mirror || Lr.ownerDocument.mirror;
      rr = function(rr, Lr, tr, pr) {
          var sr;
          tr.afterAppend && !xK && (xK = new WeakSet, setTimeout((() => {
            xK = null
          }), 0));
          if (!lK(rr, Lr)) {
            const Kr = cK(Lr, tr.mirror, pr);
            null == (sr = rr.parentNode) || sr.replaceChild(Kr, rr), rr = Kr
          }
          switch (Lr.RRNodeType) {
            case Vs.Document:
              if (!fK(rr, Lr, tr.mirror, pr)) {
                const sr = pr.getMeta(Lr);
                sr && (tr.mirror.removeNodeFromMap(rr), rr.close(), rr.open(), tr.mirror.add(rr, sr), null == xK || xK.add(rr))
              }
              break;
            case Vs.Element: {
              const sr = rr,
                Kr = Lr;
              switch (Kr.tagName) {
                case "IFRAME": {
                  const sr = rr.contentDocument;
                  if (!sr) break;
                  jK(sr, Lr.contentDocument, tr, pr);
                  break
                }
              }
              Kr.shadowRoot && (sr.shadowRoot || sr.attachShadow({
                  mode: "open"
                }), gK(sr.shadowRoot, Kr.shadowRoot, tr, pr)),
                function(rr, Lr, tr) {
                  const pr = rr.attributes,
                    sr = Lr.attributes;
                  for (const Cr in sr) {
                    const pr = sr[Cr],
                      br = tr.getMeta(Lr);
                    if ((null == br ? void 0 : br.isSVG) && vK[Cr]) rr.setAttributeNS(vK[Cr], Cr, pr);
                    else if ("CANVAS" === Lr.tagName && "rr_dataURL" === Cr) {
                      const Lr = document.createElement("img");
                      Lr.src = pr, Lr.onload = () => {
                        const tr = rr.getContext("2d");
                        tr && tr.drawImage(Lr, 0, 0, Lr.width, Lr.height)
                      }
                    } else {
                      if ("IFRAME" === Lr.tagName && "srcdoc" === Cr) continue;
                      try {
                        rr.setAttribute(Cr, pr)
                      } catch (Kr) {
                        console.warn(Kr)
                      }
                    }
                  }
                  for (const {
                      name: Cr
                    }
                    of Array.from(pr)) Cr in sr || rr.removeAttribute(Cr);
                  Lr.scrollLeft && (rr.scrollLeft = Lr.scrollLeft), Lr.scrollTop && (rr.scrollTop = Lr.scrollTop)
                }(sr, Kr, pr);
              break
            }
          }
          return rr
        }(rr, Lr, tr, pr), gK(rr, Lr, tr, pr),
        function(rr, Lr, tr) {
          var pr;
          switch (Lr.RRNodeType) {
            case Vs.Document: {
              const rr = Lr.scrollData;
              rr && tr.applyScroll(rr, !0);
              break
            }
            case Vs.Element: {
              const pr = rr,
                Kr = Lr;
              switch (Kr.scrollData && tr.applyScroll(Kr.scrollData, !0), Kr.inputData && tr.applyInput(Kr.inputData), Kr.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Lr = rr,
                    tr = Kr;
                  void 0 !== tr.paused && (tr.paused ? Lr.pause() : Lr.play()), void 0 !== tr.muted && (Lr.muted = tr.muted), void 0 !== tr.volume && (Lr.volume = tr.volume), void 0 !== tr.currentTime && (Lr.currentTime = tr.currentTime), void 0 !== tr.playbackRate && (Lr.playbackRate = tr.playbackRate), void 0 !== tr.loop && (Lr.loop = tr.loop);
                  break
                }
                case "CANVAS": {
                  const sr = Lr;
                  if (null !== sr.rr_dataURL) {
                    const rr = document.createElement("img");
                    rr.onload = () => {
                      const Lr = pr.getContext("2d");
                      Lr && Lr.drawImage(rr, 0, 0, rr.width, rr.height)
                    }, rr.src = sr.rr_dataURL
                  }
                  sr.canvasMutations.forEach((Lr => tr.applyCanvas(Lr.event, Lr.mutation, rr)));
                  break
                }
                case "STYLE": {
                  const rr = pr.sheet;
                  rr && Lr.rules.forEach((Lr => tr.applyStyleSheetMutation(Lr, rr)));
                  break
                }
                case "DIALOG": {
                  const rr = pr,
                    Lr = Kr,
                    tr = rr.open,
                    Cr = rr.matches("dialog:modal"),
                    br = Lr.open,
                    kr = Lr.isModal,
                    Sr = Cr !== kr,
                    Rr = tr !== br;
                  if ((Sr || tr && Rr) && rr.close(), br && (Rr || Sr)) try {
                    kr ? rr.showModal() : rr.show()
                  } catch (sr) {
                    console.warn(sr)
                  }
                  break
                }
              }
              break
            }
            case Vs.Text:
            case Vs.Comment:
            case Vs.CDATA:
              rr.textContent !== Lr.data && (rr.textContent = Lr.data)
          }(null == xK ? void 0 : xK.has(rr)) && (xK.delete(rr), null == (pr = tr.afterAppend) || pr.call(tr, rr, tr.mirror.getId(rr)))
        }(rr, Lr, tr)
    }

    function gK(rr, Lr, tr, pr) {
      const sr = Array.from(rr.childNodes),
        Kr = Lr.childNodes;
      if (0 === sr.length && 0 === Kr.length) return;
      let Cr, br, kr = 0,
        Sr = sr.length - 1,
        Rr = 0,
        Nr = Kr.length - 1,
        yr = sr[kr],
        qr = sr[Sr],
        Br = Kr[Rr],
        ar = Kr[Nr];
      for (; kr <= Sr && Rr <= Nr;)
        if (void 0 === yr) yr = sr[++kr];
        else if (void 0 === qr) qr = sr[--Sr];
      else if (fK(yr, Br, tr.mirror, pr)) yr = sr[++kr], Br = Kr[++Rr];
      else if (fK(qr, ar, tr.mirror, pr)) qr = sr[--Sr], ar = Kr[--Nr];
      else if (fK(yr, ar, tr.mirror, pr)) {
        try {
          rr.insertBefore(yr, qr.nextSibling)
        } catch (vr) {
          console.warn(vr)
        }
        yr = sr[++kr], ar = Kr[--Nr]
      } else if (fK(qr, Br, tr.mirror, pr)) {
        try {
          rr.insertBefore(qr, yr)
        } catch (vr) {
          console.warn(vr)
        }
        qr = sr[--Sr], Br = Kr[++Rr]
      } else {
        if (!Cr) {
          Cr = {};
          for (let rr = kr; rr <= Sr; rr++) {
            const Lr = sr[rr];
            Lr && tr.mirror.hasNode(Lr) && (Cr[tr.mirror.getId(Lr)] = rr)
          }
        }
        br = Cr[pr.getId(Br)];
        const Lr = sr[br];
        if (void 0 !== br && Lr && fK(Lr, Br, tr.mirror, pr)) {
          try {
            rr.insertBefore(Lr, yr)
          } catch (vr) {
            console.warn(vr)
          }
          sr[br] = void 0
        } else {
          const Lr = cK(Br, tr.mirror, pr);
          "#document" === rr.nodeName && yr && (Lr.nodeType === Lr.DOCUMENT_TYPE_NODE && yr.nodeType === yr.DOCUMENT_TYPE_NODE || Lr.nodeType === Lr.ELEMENT_NODE && yr.nodeType === yr.ELEMENT_NODE) && (rr.removeChild(yr), tr.mirror.removeNodeFromMap(yr), yr = sr[++kr]);
          try {
            rr.insertBefore(Lr, yr || null)
          } catch (vr) {
            console.warn(vr)
          }
        }
        Br = Kr[++Rr]
      }
      if (kr > Sr) {
        const Lr = Kr[Nr + 1];
        let sr = null;
        for (Lr && (sr = tr.mirror.cKr(pr.getId(Lr))); Rr <= Nr; ++Rr) {
          const Lr = cK(Kr[Rr], tr.mirror, pr);
          try {
            rr.insertBefore(Lr, sr)
          } catch (vr) {
            console.warn(vr)
          }
        }
      } else if (Rr > Nr)
        for (; kr <= Sr; kr++) {
          const Lr = sr[kr];
          if (Lr && Lr.parentNode === rr) try {
            rr.removeChild(Lr), tr.mirror.removeNodeFromMap(Lr)
          } catch (vr) {
            console.warn(vr)
          }
        }
      let er = rr.firstChild,
        Zr = Lr.firstChild;
      for (; null !== er && null !== Zr;) jK(er, Zr, tr, pr), er = er.nextSibling, Zr = Zr.nextSibling
    }

    function cK(rr, Lr, tr) {
      const pr = tr.getId(rr),
        sr = tr.getMeta(rr);
      let Kr = null;
      if (pr > -1 && (Kr = Lr.cKr(pr)), null !== Kr && lK(Kr, rr)) return Kr;
      switch (rr.RRNodeType) {
        case Vs.Document:
          Kr = new Document;
          break;
        case Vs.DocumentType:
          Kr = document.implementation.createDocumentType(rr.name, rr.publicId, rr.systemId);
          break;
        case Vs.Element: {
          let Lr = rr.tagName.toLowerCase();
          Lr = wK[Lr] || Lr, Kr = sr && "isSVG" in sr && (null == sr ? void 0 : sr.isSVG) ? document.createElementNS(vK.svg, Lr) : document.createElement(rr.tagName);
          break
        }
        case Vs.Text:
          Kr = document.createTextNode(rr.data);
          break;
        case Vs.Comment:
          Kr = document.createComment(rr.data);
          break;
        case Vs.CDATA:
          Kr = document.createCDATASection(rr.data)
      }
      sr && Lr.add(Kr, {
        ...sr
      });
      try {
        null == xK || xK.add(Kr)
      } catch (Cr) {}
      return Kr
    }

    function lK(rr, Lr) {
      return rr.nodeType === Lr.nodeType && (rr.nodeType !== rr.ELEMENT_NODE || rr.tagName.toUpperCase() === Lr.tagName)
    }

    function fK(rr, Lr, tr, pr) {
      const sr = tr.getId(rr),
        Kr = pr.getId(Lr);
      return -1 !== sr && sr === Kr && lK(rr, Lr)
    }
    class uK extends KK {
      constructor(rr) {
        super(), bp(this, "UNSERIALIZED_STARTING_ID", -2), bp(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), bp(this, "mirror", new OK), bp(this, "scrollData", null), rr && (this.mirror = rr)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(rr, Lr, tr) {
        return new uK
      }
      createDocumentType(rr, Lr, tr) {
        const pr = new HK(rr, Lr, tr);
        return pr.ownerDocument = this, pr
      }
      createElement(rr) {
        const Lr = rr.toUpperCase();
        let tr;
        switch (Lr) {
          case "AUDIO":
          case "VIDEO":
            tr = new YK(Lr);
            break;
          case "IFRAME":
            tr = new DK(Lr, this.mirror);
            break;
          case "CANVAS":
            tr = new iK(Lr);
            break;
          case "STYLE":
            tr = new nK(Lr);
            break;
          case "DIALOG":
            tr = new FK(Lr);
            break;
          default:
            tr = new EK(Lr)
        }
        return tr.ownerDocument = this, tr
      }
      createComment(rr) {
        const Lr = new JK(rr);
        return Lr.ownerDocument = this, Lr
      }
      createCDATASection(rr) {
        const Lr = new WK(rr);
        return Lr.ownerDocument = this, Lr
      }
      createTextNode(rr) {
        const Lr = new TK(rr);
        return Lr.ownerDocument = this, Lr
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const HK = CK;
    class EK extends bK {
      constructor() {
        super(...arguments), bp(this, "inputData", null), bp(this, "scrollData", null)
      }
    }
    class YK extends kK {}
    class FK extends SK {}
    class iK extends EK {
      constructor() {
        super(...arguments), bp(this, "rr_dataURL", null), bp(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class nK extends EK {
      constructor() {
        super(...arguments), bp(this, "rules", [])
      }
    }
    class DK extends EK {
      constructor(rr, Lr) {
        super(rr), bp(this, "contentDocument", new uK), this.contentDocument.mirror = Lr
      }
    }
    const TK = RK,
      JK = NK,
      WK = yK;

    function PK(rr, Lr, tr, pr) {
      let sr;
      switch (rr.nodeType) {
        case ZK.DOCUMENT_NODE:
          pr && "IFRAME" === pr.nodeName ? sr = pr.contentDocument : (sr = Lr, sr.compatMode = rr.compatMode);
          break;
        case ZK.DOCUMENT_TYPE_NODE: {
          const tr = rr;
          sr = Lr.createDocumentType(tr.name, tr.publicId, tr.systemId);
          break
        }
        case ZK.ELEMENT_NODE: {
          const tr = rr,
            pr = (Kr = tr) instanceof HTMLFormElement ? "FORM" : Kr.tagName.toUpperCase();
          sr = Lr.createElement(pr);
          const Cr = sr;
          for (const {
              name: rr,
              value: Lr
            }
            of Array.from(tr.attributes)) Cr.attributes[rr] = Lr;
          tr.scrollLeft && (Cr.scrollLeft = tr.scrollLeft), tr.scrollTop && (Cr.scrollTop = tr.scrollTop);
          break
        }
        case ZK.TEXT_NODE:
          sr = Lr.createTextNode(rr.textContent || "");
          break;
        case ZK.CDATA_SECTION_NODE:
          sr = Lr.createCDATASection(rr.data);
          break;
        case ZK.COMMENT_NODE:
          sr = Lr.createComment(rr.textContent || "");
          break;
        case ZK.DOCUMENT_FRAGMENT_NODE:
          sr = pr.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Kr;
      let Cr = tr.getMeta(rr);
      return Lr instanceof uK && (Cr || (Cr = AK(sr, Lr.unserializedId), tr.add(rr, Cr)), Lr.mirror.add(sr, {
        ...Cr
      })), sr
    }

    function oK(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Rp,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uK;
      return function rr(pr, sr) {
        const Kr = PK(pr, tr, Lr, sr);
        if (null !== Kr)
          if ("IFRAME" !== (null == sr ? void 0 : sr.nodeName) && pr.nodeType !== ZK.DOCUMENT_FRAGMENT_NODE && (null == sr || sr.appendChild(Kr), Kr.parentNode = sr, Kr.parentElement = sr), "IFRAME" === pr.nodeName) {
            const Lr = pr.contentDocument;
            Lr && rr(Lr, Kr)
          } else pr.nodeType !== ZK.DOCUMENT_NODE && pr.nodeType !== ZK.ELEMENT_NODE && pr.nodeType !== ZK.DOCUMENT_FRAGMENT_NODE || (pr.nodeType === ZK.ELEMENT_NODE && pr.shadowRoot && rr(pr.shadowRoot, Kr), pr.childNodes.forEach((Lr => rr(Lr, Kr))))
      }(rr, null), tr
    }
    class OK {
      constructor() {
        bp(this, "idNodeMap", new Map), bp(this, "nodeMetaMap", new WeakMap)
      }
      getId(rr) {
        var Lr;
        if (!rr) return -1;
        return (null == (Lr = this.getMeta(rr)) ? void 0 : Lr.id) ?? -1
      }
      cKr(rr) {
        return this.idNodeMap.get(rr) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(rr) {
        return this.nodeMetaMap.get(rr) || null
      }
      removeNodeFromMap(rr) {
        const Lr = this.getId(rr);
        this.idNodeMap.delete(Lr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
      }
      has(rr) {
        return this.idNodeMap.has(rr)
      }
      hasNode(rr) {
        return this.nodeMetaMap.has(rr)
      }
      add(rr, Lr) {
        const tr = Lr.id;
        this.idNodeMap.set(tr, rr), this.nodeMetaMap.set(rr, Lr)
      }
      replace(rr, Lr) {
        const tr = this.cKr(rr);
        if (tr) {
          const rr = this.nodeMetaMap.get(tr);
          rr && this.nodeMetaMap.set(Lr, rr)
        }
        this.idNodeMap.set(rr, Lr)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function AK(rr, Lr) {
      switch (rr.RRNodeType) {
        case Vs.Document:
          return {
            id: Lr, type: rr.RRNodeType, childNodes: []
          };
        case Vs.DocumentType: {
          const tr = rr;
          return {
            id: Lr,
            type: rr.RRNodeType,
            name: tr.name,
            publicId: tr.publicId,
            systemId: tr.systemId
          }
        }
        case Vs.Element:
          return {
            id: Lr, type: rr.RRNodeType, tagName: rr.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Vs.Text:
        case Vs.Comment:
          return {
            id: Lr, type: rr.RRNodeType, textContent: rr.textContent || ""
          };
        case Vs.CDATA:
          return {
            id: Lr, type: rr.RRNodeType, textContent: ""
          }
      }
    }
    const dK = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      IK = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      XK = {},
      MK = {};

    function hK(rr) {
      if (XK[rr]) return XK[rr];
      const Lr = globalThis[rr],
        tr = Lr.prototype,
        pr = rr in dK ? dK[rr] : void 0,
        sr = Boolean(pr && pr.every((rr => {
          var Lr, pr;
          return Boolean(null == (pr = null == (Lr = Object.getOwnPropertyDescriptor(tr, rr)) ? void 0 : Lr.get) ? void 0 : pr.toString().includes("[native code]"))
        }))),
        Kr = rr in IK ? IK[rr] : void 0,
        Cr = Boolean(Kr && Kr.every((rr => {
          var Lr;
          return "function" === typeof tr[rr] && (null == (Lr = tr[rr]) ? void 0 : Lr.toString().includes("[native code]"))
        })));
      if (sr && Cr && !globalThis.Zone) return XK[rr] = Lr.prototype, Lr.prototype;
      try {
        const pr = document.createElement("iframe");
        pr.style.display = "none", document.body.appendChild(pr);
        const sr = pr.contentWindow;
        if (!sr) return Lr.prototype;
        const Kr = sr[rr].prototype;
        if (!Kr) return pr.remove(), tr;
        const Cr = navigator.userAgent;
        return Cr.includes("Safari") && !Cr.includes("Chrome") ? (pr.classList.add("rr-block"), pr.setAttribute("__rrwebUntaintedMutationObserver", ""), MK[rr] = () => pr.remove()) : pr.remove(), XK[rr] = Kr
      } catch {
        return tr
      }
    }
    const mK = {};

    function GK(rr, Lr, tr) {
      var pr, sr;
      const Kr = null == (pr = mK[rr]) ? void 0 : pr[tr];
      if (Kr) return Kr.call(Lr);
      const Cr = hK(rr),
        br = null == (sr = Object.getOwnPropertyDescriptor(Cr, tr)) ? void 0 : sr.get;
      return br ? ((mK[rr] || (mK[rr] = {}))[tr] = br, br.call(Lr)) : Lr[tr]
    }
    const QK = {};

    function VK(rr, Lr, tr) {
      const pr = `${rr}.${String(tr)}`;
      if (QK[pr]) return QK[pr].bind(Lr);
      const sr = hK(rr)[tr];
      return "function" !== typeof sr ? Lr[tr] : (QK[pr] = sr, sr.bind(Lr))
    }

    function zK() {
      return [hK("MutationObserver").constructor, MK.MutationObserver ?? (() => {})]
    }
    let UK = Date.now;

    function rC(rr, Lr, tr) {
      try {
        if (!(Lr in rr)) return () => {};
        const pr = rr[Lr],
          sr = tr(pr);
        return "function" === typeof sr && (sr.prototype = sr.prototype || {}, Object.defineProperties(sr, {
          __rrweb_original__: {
            enumerable: !1,
            value: pr
          }
        })), rr[Lr] = sr, () => {
          rr[Lr] = pr
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (UK = () => (new Date).getTime());
    const LC = {
      ownerDocument: function(rr) {
        return GK("Node", rr, "ownerDocument")
      },
      childNodes: function(rr) {
        return GK("Node", rr, "childNodes")
      },
      parentNode: function(rr) {
        return GK("Node", rr, "parentNode")
      },
      parentElement: function(rr) {
        return GK("Node", rr, "parentElement")
      },
      textContent: function(rr) {
        return GK("Node", rr, "textContent")
      },
      firstChild: function(rr) {
        return GK("Node", rr, "firstChild")
      },
      lastChild: function(rr) {
        return GK("Node", rr, "lastChild")
      },
      nextSibling: function(rr) {
        return GK("Node", rr, "nextSibling")
      },
      previousSibling: function(rr) {
        return GK("Node", rr, "previousSibling")
      },
      contains: function(rr, Lr) {
        return VK("Node", rr, "contains")(Lr)
      },
      getRootNode: function(rr) {
        return VK("Node", rr, "getRootNode")()
      },
      host: function(rr) {
        return rr && "host" in rr ? GK("ShadowRoot", rr, "host") : null
      },
      styleSheets: function(rr) {
        return rr.styleSheets
      },
      shadowRoot: function(rr) {
        return rr && "shadowRoot" in rr ? GK("Element", rr, "shadowRoot") : null
      },
      querySelector: function(rr, Lr) {
        return GK("Element", rr, "querySelector")(Lr)
      },
      querySelectorAll: function(rr, Lr) {
        return GK("Element", rr, "querySelectorAll")(Lr)
      },
      nowTimestamp: UK,
      mutationObserverCtor: zK,
      patch: rC
    };

    function tC(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const pr = {
        capture: !0,
        passive: !0
      };
      return tr.addEventListener(rr, Lr, pr), () => tr.removeEventListener(rr, Lr, pr)
    }
    const pC = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let sC = {
      map: {},
      getId: () => (console.error(pC), -1),
      cKr: () => (console.error(pC), null),
      removeNodeFromMap() {
        console.error(pC)
      },
      has: () => (console.error(pC), !1),
      reset() {
        console.error(pC)
      }
    };

    function KC(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pr = null,
        sr = 0;
      return function() {
        for (var Kr = arguments.length, Cr = new Array(Kr), br = 0; br < Kr; br++) Cr[br] = arguments[br];
        const kr = Date.now();
        sr || !1 !== tr.leading || (sr = kr);
        const Sr = Lr - (kr - sr),
          Rr = this;
        Sr <= 0 || Sr > Lr ? (pr && (clearTimeout(pr), pr = null), sr = kr, rr.apply(Rr, Cr)) : pr || !1 === tr.trailing || (pr = setTimeout((() => {
          sr = !1 === tr.leading ? 0 : Date.now(), pr = null, rr.apply(Rr, Cr)
        }), Sr))
      }
    }

    function CC(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Kr = sr.Object.getOwnPropertyDescriptor(rr, Lr);
      return sr.Object.defineProperty(rr, Lr, pr ? tr : {
        set(rr) {
          setTimeout((() => {
            tr.set.call(this, rr)
          }), 0), Kr && Kr.set && Kr.set.call(this, rr)
        }
      }), () => CC(rr, Lr, Kr || {}, !0)
    }

    function bC(rr) {
      var Lr, tr, pr, sr;
      const Kr = rr.document;
      return {
        left: Kr.scrollingElement ? Kr.scrollingElement.scrollLeft : void 0 !== rr.pageXOffset ? rr.pageXOffset : Kr.documentElement.scrollLeft || (null == Kr ? void 0 : Kr.body) && (null == (Lr = LC.parentElement(Kr.body)) ? void 0 : Lr.scrollLeft) || (null == (tr = null == Kr ? void 0 : Kr.body) ? void 0 : tr.scrollLeft) || 0,
        top: Kr.scrollingElement ? Kr.scrollingElement.scrollTop : void 0 !== rr.pageYOffset ? rr.pageYOffset : (null == Kr ? void 0 : Kr.documentElement.scrollTop) || (null == Kr ? void 0 : Kr.body) && (null == (pr = LC.parentElement(Kr.body)) ? void 0 : pr.scrollTop) || (null == (sr = null == Kr ? void 0 : Kr.body) ? void 0 : sr.scrollTop) || 0
      }
    }

    function kC() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function SC() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function RC(rr) {
      if (!rr) return null;
      return rr.nodeType === rr.ELEMENT_NODE ? rr : LC.parentElement(rr)
    }

    function NC(rr, Lr, tr, pr) {
      if (!rr) return !1;
      const sr = RC(rr);
      if (!sr) return !1;
      try {
        if ("string" === typeof Lr) {
          if (sr.classList.contains(Lr)) return !0;
          if (pr && null !== sr.closest("." + Lr)) return !0
        } else if (pL(sr, Lr, pr)) return !0
      } catch (Kr) {}
      if (tr) {
        if (sr.matches(tr)) return !0;
        if (pr && null !== sr.closest(tr)) return !0
      }
      return !1
    }

    function yC(rr, Lr) {
      return -1 !== Lr.getId(rr)
    }

    function qC(rr, Lr, tr) {
      return !("TITLE" !== rr.tagName || !tr.headTitleMutations) || -2 === Lr.getId(rr)
    }

    function BC(rr, Lr) {
      if (jr(rr)) return !1;
      const tr = Lr.getId(rr);
      if (!Lr.has(tr)) return !0;
      const pr = LC.parentNode(rr);
      return (!pr || pr.nodeType !== rr.DOCUMENT_NODE) && (!pr || BC(pr, Lr))
    }

    function aC(rr) {
      return Boolean(rr.changedTouches)
    }

    function eC() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in rr && !rr.NodeList.prototype.forEach && (rr.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in rr && !rr.DOMTokenList.prototype.forEach && (rr.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function ZC(rr) {
      const Lr = {},
        tr = (rr, tr) => {
          const pr = {
            value: rr,
            parent: tr,
            children: []
          };
          return Lr[rr.node.id] = pr, pr
        },
        pr = [];
      for (const sr of rr) {
        const {
          nextId: rr,
          parentId: Kr
        } = sr;
        if (rr && rr in Lr) {
          const Kr = Lr[rr];
          if (Kr.parent) {
            const rr = Kr.parent.children.indexOf(Kr);
            Kr.parent.children.splice(rr, 0, tr(sr, Kr.parent))
          } else {
            const rr = pr.indexOf(Kr);
            pr.splice(rr, 0, tr(sr, null))
          }
        } else if (Kr in Lr) {
          const rr = Lr[Kr];
          rr.children.push(tr(sr, rr))
        } else pr.push(tr(sr, null))
      }
      return pr
    }

    function vC(rr, Lr) {
      Lr(rr.value);
      for (let tr = rr.children.length - 1; tr >= 0; tr--) vC(rr.children[tr], Lr)
    }

    function wC(rr, Lr) {
      return Boolean("IFRAME" === rr.nodeName && Lr.getMeta(rr))
    }

    function xC(rr, Lr) {
      return Boolean("LINK" === rr.nodeName && rr.nodeType === rr.ELEMENT_NODE && rr.getAttribute && "stylesheet" === rr.getAttribute("rel") && Lr.getMeta(rr))
    }

    function jC(rr, Lr) {
      var tr, pr;
      const sr = null == (pr = null == (tr = rr.ownerDocument) ? void 0 : tr.defaultView) ? void 0 : pr.frameElement;
      if (!sr || sr === Lr) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Kr = sr.getBoundingClientRect(),
        Cr = jC(sr, Lr),
        br = Kr.height / sr.clientHeight;
      return {
        x: Kr.x * Cr.relativeScale + Cr.x,
        y: Kr.y * Cr.relativeScale + Cr.y,
        relativeScale: br,
        absoluteScale: Cr.absoluteScale * br
      }
    }

    function gC(rr) {
      return !!rr && (rr instanceof sK && "shadowRoot" in rr ? Boolean(rr.shadowRoot) : Boolean(LC.shadowRoot(rr)))
    }

    function cC(rr, Lr) {
      const tr = null == rr ? void 0 : rr[Lr[0]];
      return tr ? 1 === Lr.length ? tr : cC(tr.cssRules, Lr.slice(1)) : null
    }

    function lC(rr) {
      const Lr = [...rr],
        tr = Lr.pop();
      return {
        positions: Lr,
        index: tr
      }
    }

    function fC(rr) {
      const Lr = new Set,
        tr = [];
      for (let pr = rr.length; pr--;) {
        const sr = rr[pr];
        Lr.has(sr.id) || (tr.push(sr), Lr.add(sr.id))
      }
      return tr
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (sC = new Proxy(sC, {
      get: (rr, Lr, tr) => ("map" === Lr && console.error(pC), Reflect.get(rr, Lr, tr))
    }));
    class uC {
      constructor() {
        Kr(this, "id", 1), Kr(this, "styleIDMap", new WeakMap), Kr(this, "idStyleMap", new Map)
      }
      getId(rr) {
        return this.styleIDMap.get(rr) ?? -1
      }
      has(rr) {
        return this.styleIDMap.has(rr)
      }
      add(rr, Lr) {
        if (this.has(rr)) return this.getId(rr);
        let tr;
        return tr = void 0 === Lr ? this.id++ : Lr, this.styleIDMap.set(rr, tr), this.idStyleMap.set(tr, rr), tr
      }
      getStyle(rr) {
        return this.idStyleMap.get(rr) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function HC(rr) {
      var Lr;
      let tr = null;
      return "getRootNode" in rr && (null == (Lr = LC.getRootNode(rr)) ? void 0 : Lr.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && LC.host(LC.getRootNode(rr)) && (tr = LC.host(LC.getRootNode(rr))), tr
    }

    function EC(rr) {
      let Lr, tr = rr;
      for (; Lr = HC(tr);) tr = Lr;
      return tr
    }

    function YC(rr) {
      const Lr = LC.ownerDocument(rr);
      if (!Lr) return !1;
      const tr = EC(rr);
      return LC.contains(Lr, tr)
    }

    function FC(rr) {
      const Lr = LC.ownerDocument(rr);
      return !!Lr && (LC.contains(Lr, rr) || YC(rr))
    }
    Symbol.toStringTag;
    var iC = (rr => (rr[rr.DomContentLoaded = 0] = "DomContentLoaded", rr[rr.Load = 1] = "Load", rr[rr.FullSnapshot = 2] = "FullSnapshot", rr[rr.IncrementalSnapshot = 3] = "IncrementalSnapshot", rr[rr.Meta = 4] = "Meta", rr[rr.Custom = 5] = "Custom", rr[rr.Plugin = 6] = "Plugin", rr[rr.Asset = 7] = "Asset", rr))(iC || {}),
      nC = (rr => (rr[rr.Mutation = 0] = "Mutation", rr[rr.MouseMove = 1] = "MouseMove", rr[rr.MouseInteraction = 2] = "MouseInteraction", rr[rr.Scroll = 3] = "Scroll", rr[rr.ViewportResize = 4] = "ViewportResize", rr[rr.Input = 5] = "Input", rr[rr.TouchMove = 6] = "TouchMove", rr[rr.MediaInteraction = 7] = "MediaInteraction", rr[rr.StyleSheetRule = 8] = "StyleSheetRule", rr[rr.CanvasMutation = 9] = "CanvasMutation", rr[rr.Font = 10] = "Font", rr[rr.Log = 11] = "Log", rr[rr.Drag = 12] = "Drag", rr[rr.StyleDeclaration = 13] = "StyleDeclaration", rr[rr.Selection = 14] = "Selection", rr[rr.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", rr[rr.CustomElement = 16] = "CustomElement", rr))(nC || {}),
      DC = (rr => (rr[rr.MouseUp = 0] = "MouseUp", rr[rr.MouseDown = 1] = "MouseDown", rr[rr.Click = 2] = "Click", rr[rr.ContextMenu = 3] = "ContextMenu", rr[rr.DblClick = 4] = "DblClick", rr[rr.Focus = 5] = "Focus", rr[rr.Blur = 6] = "Blur", rr[rr.TouchStart = 7] = "TouchStart", rr[rr.TouchMove_Departed = 8] = "TouchMove_Departed", rr[rr.TouchEnd = 9] = "TouchEnd", rr[rr.TouchCancel = 10] = "TouchCancel", rr))(DC || {}),
      TC = (rr => (rr[rr.Mouse = 0] = "Mouse", rr[rr.Pen = 1] = "Pen", rr[rr.Touch = 2] = "Touch", rr))(TC || {}),
      JC = (rr => (rr[rr["2D"] = 0] = "2D", rr[rr.WebGL = 1] = "WebGL", rr[rr.WebGL2 = 2] = "WebGL2", rr))(JC || {}),
      WC = (rr => (rr[rr.Play = 0] = "Play", rr[rr.Pause = 1] = "Pause", rr[rr.Seeked = 2] = "Seeked", rr[rr.VolumeChange = 3] = "VolumeChange", rr[rr.RateChange = 4] = "RateChange", rr))(WC || {}),
      PC = (rr => (rr.Start = "start", rr.Pause = "pause", rr.Resume = "resume", rr.Resize = "resize", rr.Finish = "finish", rr.FullsnapshotRebuilded = "fullsnapshot-rebuilded", rr.LoadStylesheetStart = "load-stylesheet-start", rr.LoadStylesheetEnd = "load-stylesheet-end", rr.SkipStart = "skip-start", rr.SkipEnd = "skip-end", rr.MouseInteraction = "mouse-interaction", rr.EventCast = "event-cast", rr.CustomEvent = "custom-event", rr.Flush = "flush", rr.StateChange = "state-change", rr.PlayBack = "play-back", rr.Destroy = "destroy", rr))(PC || {}),
      oC = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(oC || {});
    const OC = (rr, Lr) => `${rr}@${Lr}`;
    class AC {
      constructor() {
        Kr(this, "frozen", !1), Kr(this, "locked", !1), Kr(this, "texts", []), Kr(this, "attributes", []), Kr(this, "attributeMap", new WeakMap), Kr(this, "removes", []), Kr(this, "mapRemoves", []), Kr(this, "movedMap", {}), Kr(this, "addedSet", new Set), Kr(this, "movedSet", new Set), Kr(this, "droppedSet", new Set), Kr(this, "removesSubTreeCache", new Set), Kr(this, "mutationCb"), Kr(this, "blockClass"), Kr(this, "blockSelector"), Kr(this, "maskTextClass"), Kr(this, "maskTextSelector"), Kr(this, "inlineStylesheet"), Kr(this, "maskInputOptions"), Kr(this, "maskTextFn"), Kr(this, "maskInputFn"), Kr(this, "keepIframeSrcFn"), Kr(this, "recordCanvas"), Kr(this, "inlineImages"), Kr(this, "slimDOMOptions"), Kr(this, "dataURLOptions"), Kr(this, "doc"), Kr(this, "mirror"), Kr(this, "iframeManager"), Kr(this, "stylesheetManager"), Kr(this, "shadowDomManager"), Kr(this, "canvasManager"), Kr(this, "processedNodeManager"), Kr(this, "unattachedDoc"), Kr(this, "processMutations", (rr => {
          rr.forEach(this.processMutation), this.emit()
        })), Kr(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const rr = [],
            Lr = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Nr of this.movedSet) {
            const rr = LC.parentNode(Nr);
            this.removesSubTreeCache.has(rr) && !this.movedSet.has(rr) || this.addedSet.add(Nr)
          }
          let tr = null,
            pr = null,
            sr = -1,
            Kr = null,
            Cr = !1;
          const br = new Set,
            kr = this.addedSet.values();
          let Sr = kr.next();
          for (; this.addedSet.size;) {
            if (null !== tr && this.addedSet.has(LC.previousSibling(tr))) Kr = tr, tr = LC.previousSibling(tr);
            else {
              for (this.addedSet.has(Sr.value) || (Sr = kr.next()), tr = Sr.value; pr = LC.parentNode(tr), this.addedSet.has(pr);) tr = pr;
              if (br.has(pr)) pr = null;
              else if (pr) {
                if (FC(pr) ? (Cr = IC(this.droppedSet, pr) || this.removesSubTreeCache.has(pr), Cr && IC(this.movedSet, tr) && (Cr = !1)) : Cr = !0, this.addedSet.has(LC.lastChild(pr))) tr = LC.lastChild(pr), Kr = null;
                else
                  for (; Kr = LC.nextSibling(tr), this.addedSet.has(Kr);) tr = Kr;
                if (sr = jr(pr) ? this.mirror.getId(HC(tr)) : this.mirror.getId(pr), -1 === sr && pr.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const rr = LC.host(pr);
                  sr = this.mirror.getId(rr)
                }
              }
            }
            if (this.addedSet.delete(tr), !pr || -1 === sr) {
              br.add(tr);
              continue
            }
            if (Cr) {
              this.droppedSet.add(tr);
              continue
            }
            let Rr = !1;
            if (tr.nodeType === Node.TEXT_NODE) {
              const rr = pr.tagName;
              if ("TEXTAREA" === rr) continue;
              "STYLE" === rr && Lr.has(sr) && (Rr = !0)
            }
            let Nr = Kr ? this.mirror.getId(Kr) : null;
            for (; - 2 === Nr;) Kr = Kr && LC.nextSibling(Kr), Nr = Kr && this.mirror.getId(Kr);
            if (-1 === Nr) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Kr), tr = null;
              continue
            }
            const yr = kL(tr, {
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
              onSerialize: rr => {
                wC(rr, this.mirror) && this.iframeManager.addIframe(rr), xC(rr, this.mirror) && this.stylesheetManager.trackLinkElement(rr), gC(tr) && this.shadowDomManager.addShadowRoot(LC.shadowRoot(tr), this.doc)
              },
              onIframeLoad: (rr, Lr) => {
                this.iframeManager.attachIframe(rr, Lr), this.shadowDomManager.observeAttachShadow(rr)
              },
              onStylesheetLoad: (rr, Lr) => {
                this.stylesheetManager.attachLinkElement(rr, Lr)
              },
              cssCaptured: Rr
            });
            yr && (rr.push({
              parentId: sr,
              nextId: Nr,
              node: yr
            }), Lr.add(yr.id))
          }
          const Rr = {
            texts: this.texts.map((rr => {
              const Lr = rr.node,
                tr = LC.parentNode(Lr);
              return tr && "TEXTAREA" === tr.tagName && this.genTextAreaValueMutation(tr), {
                id: this.mirror.getId(Lr),
                value: rr.value
              }
            })).filter((rr => !Lr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
            attributes: this.attributes.map((rr => {
              const {
                attributes: Lr
              } = rr;
              if ("string" === typeof Lr.style) {
                const tr = JSON.stringify(rr.styleDiff),
                  pr = JSON.stringify(rr._unchangedStyles);
                tr.length < Lr.style.length && (tr + pr).split("var(").length === Lr.style.split("var(").length && (Lr.style = rr.styleDiff)
              }
              return {
                id: this.mirror.getId(rr.node),
                attributes: Lr
              }
            })).filter((rr => !Lr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
            removes: this.removes,
            adds: rr
          };
          (Rr.texts.length || Rr.attributes.length || Rr.removes.length || Rr.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Rr))
        })), Kr(this, "genTextAreaValueMutation", (rr => {
          let Lr = this.attributeMap.get(rr);
          Lr || (Lr = {
            node: rr,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Lr), this.attributeMap.set(rr, Lr));
          const tr = Array.from(LC.childNodes(rr), (rr => LC.textContent(rr) || "")).join("");
          Lr.attributes.value = Hr({
            element: rr,
            maskInputOptions: this.maskInputOptions,
            tagName: rr.tagName,
            type: Fr(rr),
            value: tr,
            maskInputFn: this.maskInputFn
          })
        })), Kr(this, "processMutation", (rr => {
          if (!qC(rr.target, this.mirror, this.slimDOMOptions)) switch (rr.type) {
            case "characterData": {
              const Lr = LC.textContent(rr.target);
              NC(rr.target, this.blockClass, this.blockSelector, !1) || Lr === rr.oldValue || this.texts.push({
                value: sL(rr.target, this.maskTextClass, this.maskTextSelector, !0) && Lr ? this.maskTextFn ? this.maskTextFn(Lr, RC(rr.target)) : Lr.replace(/[\S]/g, "*") : Lr,
                node: rr.target
              });
              break
            }
            case "attributes": {
              const tr = rr.target,
                pr = Er(tr.tagName);
              let sr = rr.attributeName,
                Kr = rr.target.getAttribute(sr);
              if ("value" === sr) {
                const rr = Fr(tr);
                Kr = Hr({
                  element: tr,
                  maskInputOptions: this.maskInputOptions,
                  tagName: tr.tagName,
                  type: rr,
                  value: Kr,
                  maskInputFn: this.maskInputFn
                })
              }
              if (NC(rr.target, this.blockClass, this.blockSelector, !1) || Kr === rr.oldValue) return;
              let Cr = this.attributeMap.get(rr.target);
              if ("iframe" === pr && "src" === sr && !this.keepIframeSrcFn(Kr)) {
                if (tr.contentDocument) return;
                sr = "rr_src"
              }
              if (Cr || (Cr = {
                  node: rr.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Cr), this.attributeMap.set(rr.target, Cr)), "type" === sr && "input" === pr && "password" === (rr.oldValue || "").toLowerCase() && tr.setAttribute("data-rr-is-password", "true"), !tL(pr, sr))
                if (Cr.attributes[sr] = LL(this.doc, pr, Er(sr), Kr), "style" === sr) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Lr) {
                    this.unattachedDoc = this.doc
                  }
                  const pr = this.unattachedDoc.createElement("span");
                  rr.oldValue && pr.setAttribute("style", rr.oldValue);
                  for (const rr of Array.from(tr.style)) {
                    const Lr = tr.style.getPropertyValue(rr),
                      sr = tr.style.getPropertyPriority(rr);
                    Lr !== pr.style.getPropertyValue(rr) || sr !== pr.style.getPropertyPriority(rr) ? Cr.styleDiff[rr] = "" === sr ? Lr : [Lr, sr] : Cr._unchangedStyles[rr] = [Lr, sr]
                  }
                  for (const rr of Array.from(pr.style)) "" === tr.style.getPropertyValue(rr) && (Cr.styleDiff[rr] = !1)
                } else "open" === sr && "DIALOG" === tr.tagName && (tr.matches("dialog:modal") ? Cr.attributes.rr_open_mode = "modal" : Cr.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (NC(rr.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === rr.target.tagName) return void this.genTextAreaValueMutation(rr.target);
              rr.addedNodes.forEach((Lr => this.genAdds(Lr, rr.target))), rr.removedNodes.forEach((Lr => {
                const tr = this.mirror.getId(Lr),
                  pr = jr(rr.target) ? this.mirror.getId(LC.host(rr.target)) : this.mirror.getId(rr.target);
                NC(rr.target, this.blockClass, this.blockSelector, !1) || qC(Lr, this.mirror, this.slimDOMOptions) || !yC(Lr, this.mirror) || (this.addedSet.has(Lr) ? (dC(this.addedSet, Lr), this.droppedSet.add(Lr)) : this.addedSet.has(rr.target) && -1 === tr || BC(rr.target, this.mirror) || (this.movedSet.has(Lr) && this.movedMap[OC(tr, pr)] ? dC(this.movedSet, Lr) : (this.removes.push({
                  parentId: pr,
                  id: tr,
                  isShadow: !(!jr(rr.target) || !gr(rr.target)) || void 0
                }), function(rr, Lr) {
                  const tr = [rr];
                  for (; tr.length;) {
                    const rr = tr.pop();
                    Lr.has(rr) || (Lr.add(rr), LC.childNodes(rr).forEach((rr => tr.push(rr))))
                  }
                }(Lr, this.removesSubTreeCache))), this.mapRemoves.push(Lr))
              }))
          }
        })), Kr(this, "genAdds", ((rr, Lr) => {
          if (!this.processedNodeManager.inOtherBuffer(rr, this) && !this.addedSet.has(rr) && !this.movedSet.has(rr)) {
            if (this.mirror.hasNode(rr)) {
              if (qC(rr, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(rr);
              let tr = null;
              Lr && this.mirror.hasNode(Lr) && (tr = this.mirror.getId(Lr)), tr && -1 !== tr && (this.movedMap[OC(this.mirror.getId(rr), tr)] = !0)
            } else this.addedSet.add(rr), this.droppedSet.delete(rr);
            NC(rr, this.blockClass, this.blockSelector, !1) || (LC.childNodes(rr).forEach((rr => this.genAdds(rr))), gC(rr) && LC.childNodes(LC.shadowRoot(rr)).forEach((Lr => {
              this.processedNodeManager.add(Lr, this), this.genAdds(Lr, rr)
            })))
          }
        }))
      }
      init(rr) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Lr => {
          this[Lr] = rr[Lr]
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

    function dC(rr, Lr) {
      rr.delete(Lr), LC.childNodes(Lr).forEach((Lr => dC(rr, Lr)))
    }

    function IC(rr, Lr) {
      return 0 !== rr.size && XC(rr, Lr)
    }

    function XC(rr, Lr) {
      if (rr.has(Lr)) return !0;
      const tr = LC.parentNode(Lr);
      return !!tr && XC(rr, tr)
    }
    let MC;
    const hC = rr => {
        if (!MC) return rr;
        return function() {
          try {
            return rr(...arguments)
          } catch (Lr) {
            if (MC && !0 === MC(Lr)) return;
            throw Lr
          }
        }
      },
      mC = [];

    function GC(rr) {
      try {
        if ("composedPath" in rr) {
          const Lr = rr.composedPath();
          if (Lr.length) return Lr[0]
        } else if ("path" in rr && rr.path.length) return rr.path[0]
      } catch {}
      return rr && rr.target
    }

    function QC(rr, Lr) {
      const tr = new AC;
      mC.push(tr), tr.init(rr);
      const [pr, sr] = zK(), Kr = new pr(hC(tr.processMutations.bind(tr)));
      return Kr.observe(Lr, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Kr, sr]
    }

    function VC(rr) {
      let {
        mouseInteractionCb: Lr,
        doc: tr,
        mirror: pr,
        blockClass: sr,
        blockSelector: Kr,
        sampling: Cr
      } = rr;
      if (!1 === Cr.mouseInteraction) return () => {};
      const br = !0 === Cr.mouseInteraction || void 0 === Cr.mouseInteraction ? {} : Cr.mouseInteraction,
        kr = [];
      let Sr = null;
      return Object.keys(DC).filter((rr => Number.isNaN(Number(rr)) && !rr.endsWith("_Departed") && !1 !== br[rr])).forEach((rr => {
        let Cr = Er(rr);
        const br = (rr => tr => {
          const Cr = GC(tr);
          if (NC(Cr, sr, Kr, !0)) return;
          let br = null,
            kr = rr;
          if ("pointerType" in tr) {
            switch (tr.pointerType) {
              case "mouse":
                br = TC.Mouse;
                break;
              case "touch":
                br = TC.Touch;
                break;
              case "pen":
                br = TC.Pen
            }
            br === TC.Touch ? DC[rr] === DC.MouseDown ? kr = "TouchStart" : DC[rr] === DC.MouseUp && (kr = "TouchEnd") : TC.Pen
          } else aC(tr) && (br = TC.Touch);
          null !== br ? (Sr = br, (kr.startsWith("Touch") && br === TC.Touch || kr.startsWith("Mouse") && br === TC.Mouse) && (br = null)) : DC[rr] === DC.Click && (br = Sr, Sr = null);
          const Rr = aC(tr) ? tr.changedTouches[0] : tr;
          if (!Rr) return;
          const Nr = pr.getId(Cr),
            {
              clientX: yr,
              clientY: qr
            } = Rr;
          hC(Lr)({
            type: DC[kr],
            id: Nr,
            x: yr,
            y: qr,
            ...null !== br && {
              pointerType: br
            }
          })
        })(rr);
        if (window.PointerEvent) switch (DC[rr]) {
          case DC.MouseDown:
          case DC.MouseUp:
            Cr = Cr.replace("mouse", "pointer");
            break;
          case DC.TouchStart:
          case DC.TouchEnd:
            return
        }
        kr.push(tC(Cr, br, tr))
      })), hC((() => {
        kr.forEach((rr => rr()))
      }))
    }

    function zC(rr) {
      let {
        scrollCb: Lr,
        doc: tr,
        mirror: pr,
        blockClass: sr,
        blockSelector: Kr,
        sampling: Cr
      } = rr;
      const br = hC(KC(hC((rr => {
        const Cr = GC(rr);
        if (!Cr || NC(Cr, sr, Kr, !0)) return;
        const br = pr.getId(Cr);
        if (Cr === tr && tr.defaultView) {
          const rr = bC(tr.defaultView);
          Lr({
            id: br,
            x: rr.left,
            y: rr.top
          })
        } else Lr({
          id: br,
          x: Cr.scrollLeft,
          y: Cr.scrollTop
        })
      })), Cr.scroll || 100));
      return tC("scroll", br, tr)
    }
    const UC = ["INPUT", "TEXTAREA", "SELECT"],
      rb = new WeakMap;

    function Lb(rr) {
      return function rr(Lr, tr) {
        if (Kb("CSSGroupingRule") && Lr.parentRule instanceof CSSGroupingRule || Kb("CSSMediaRule") && Lr.parentRule instanceof CSSMediaRule || Kb("CSSSupportsRule") && Lr.parentRule instanceof CSSSupportsRule || Kb("CSSConditionRule") && Lr.parentRule instanceof CSSConditionRule) {
          const pr = Array.from(Lr.parentRule.cssRules).indexOf(Lr);
          return tr.unshift(pr), rr(Lr.parentRule, tr)
        }
        if (Lr.parentStyleSheet) {
          const rr = Array.from(Lr.parentStyleSheet.cssRules).indexOf(Lr);
          tr.unshift(rr)
        }
        return tr
      }(rr, [])
    }

    function tb(rr, Lr, tr) {
      let pr, sr;
      return rr ? (rr.ownerNode ? pr = Lr.getId(rr.ownerNode) : sr = tr.getId(rr), {
        styleId: sr,
        id: pr
      }) : {}
    }

    function pb(rr, Lr) {
      let {
        mirror: tr,
        stylesheetManager: pr
      } = rr;
      var sr, Kr, Cr;
      let br = null;
      br = "#document" === Lr.nodeName ? tr.getId(Lr) : tr.getId(LC.host(Lr));
      const kr = "#document" === Lr.nodeName ? null == (sr = Lr.defaultView) ? void 0 : sr.Document : null == (Cr = null == (Kr = Lr.ownerDocument) ? void 0 : Kr.defaultView) ? void 0 : Cr.ShadowRoot,
        Sr = (null == kr ? void 0 : kr.prototype) ? Object.getOwnPropertyDescriptor(null == kr ? void 0 : kr.prototype, "adoptedStyleSheets") : void 0;
      return null !== br && -1 !== br && kr && Sr ? (Object.defineProperty(Lr, "adoptedStyleSheets", {
        configurable: Sr.configurable,
        enumerable: Sr.enumerable,
        get() {
          var rr;
          return null == (rr = Sr.get) ? void 0 : rr.call(this)
        },
        set(rr) {
          var Lr;
          const tr = null == (Lr = Sr.set) ? void 0 : Lr.call(this, rr);
          if (null !== br && -1 !== br) try {
            pr.adoptStyleSheets(rr, br)
          } catch (sr) {}
          return tr
        }
      }), hC((() => {
        Object.defineProperty(Lr, "adoptedStyleSheets", {
          configurable: Sr.configurable,
          enumerable: Sr.enumerable,
          get: Sr.get,
          set: Sr.set
        })
      }))) : () => {}
    }

    function sb(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const tr = rr.doc.defaultView;
      if (!tr) return () => {};
      let pr;
      ! function(rr, Lr) {
        const {
          mutationCb: tr,
          mousemoveCb: pr,
          mouseInteractionCb: sr,
          scrollCb: Kr,
          viewportResizeCb: Cr,
          inputCb: br,
          mediaInteractionCb: kr,
          styleSheetRuleCb: Sr,
          styleDeclarationCb: Rr,
          canvasMutationCb: Nr,
          fontCb: yr,
          selectionCb: qr,
          customElementCb: Br
        } = rr;
        rr.mutationCb = function() {
          Lr.mutation && Lr.mutation(...arguments), tr(...arguments)
        }, rr.mousemoveCb = function() {
          Lr.mousemove && Lr.mousemove(...arguments), pr(...arguments)
        }, rr.mouseInteractionCb = function() {
          Lr.mouseInteraction && Lr.mouseInteraction(...arguments), sr(...arguments)
        }, rr.scrollCb = function() {
          Lr.scroll && Lr.scroll(...arguments), Kr(...arguments)
        }, rr.viewportResizeCb = function() {
          Lr.viewportResize && Lr.viewportResize(...arguments), Cr(...arguments)
        }, rr.inputCb = function() {
          Lr.input && Lr.input(...arguments), br(...arguments)
        }, rr.mediaInteractionCb = function() {
          Lr.mediaInteaction && Lr.mediaInteaction(...arguments), kr(...arguments)
        }, rr.styleSheetRuleCb = function() {
          Lr.styleSheetRule && Lr.styleSheetRule(...arguments), Sr(...arguments)
        }, rr.styleDeclarationCb = function() {
          Lr.styleDeclaration && Lr.styleDeclaration(...arguments), Rr(...arguments)
        }, rr.canvasMutationCb = function() {
          Lr.canvasMutation && Lr.canvasMutation(...arguments), Nr(...arguments)
        }, rr.fontCb = function() {
          Lr.font && Lr.font(...arguments), yr(...arguments)
        }, rr.selectionCb = function() {
          Lr.selection && Lr.selection(...arguments), qr(...arguments)
        }, rr.customElementCb = function() {
          Lr.customElement && Lr.customElement(...arguments), Br(...arguments)
        }
      }(rr, Lr);
      let sr = () => {};
      rr.recordDOM && ([pr, sr] = QC(rr, rr.doc));
      const Kr = function(rr) {
          let {
            mousemoveCb: Lr,
            sampling: tr,
            doc: pr,
            mirror: sr
          } = rr;
          if (!1 === tr.mousemove) return () => {};
          const Kr = "number" === typeof tr.mousemove ? tr.mousemove : 50,
            Cr = "number" === typeof tr.mousemoveCallback ? tr.mousemoveCallback : 500;
          let br, kr = [];
          const Sr = KC(hC((rr => {
              const tr = Date.now() - br;
              Lr(kr.map((rr => (rr.timeOffset -= tr, rr))), rr), kr = [], br = null
            })), Cr),
            Rr = hC(KC(hC((rr => {
              const Lr = GC(rr),
                {
                  clientX: tr,
                  clientY: pr
                } = aC(rr) ? rr.changedTouches[0] : rr;
              br || (br = UK()), kr.push({
                x: tr,
                y: pr,
                id: sr.getId(Lr),
                timeOffset: UK() - br
              }), Sr("undefined" !== typeof DragEvent && rr instanceof DragEvent ? nC.Drag : rr instanceof MouseEvent ? nC.MouseMove : nC.TouchMove)
            })), Kr, {
              trailing: !1
            })),
            Nr = [tC("mousemove", Rr, pr), tC("touchmove", Rr, pr), tC("drag", Rr, pr)];
          return hC((() => {
            Nr.forEach((rr => rr()))
          }))
        }(rr),
        Cr = VC(rr),
        br = zC(rr),
        kr = function(rr, Lr) {
          let {
            viewportResizeCb: tr
          } = rr, {
            win: pr
          } = Lr, sr = -1, Kr = -1;
          return tC("resize", hC(KC(hC((() => {
            const rr = kC(),
              Lr = SC();
            sr === rr && Kr === Lr || (tr({
              width: Number(Lr),
              height: Number(rr)
            }), sr = rr, Kr = Lr)
          })), 200)), pr)
        }(rr, {
          win: tr
        }),
        Sr = function(rr) {
          let {
            inputCb: Lr,
            doc: tr,
            mirror: pr,
            blockClass: sr,
            blockSelector: Kr,
            ignoreClass: Cr,
            ignoreSelector: br,
            maskInputOptions: kr,
            maskInputFn: Sr,
            sampling: Rr,
            userTriggeredOnInput: Nr
          } = rr;

          function yr(rr) {
            let Lr = GC(rr);
            const pr = rr.isTrusted,
              Rr = Lr && Lr.tagName;
            if (Lr && "OPTION" === Rr && (Lr = LC.parentElement(Lr)), !Lr || !Rr || UC.indexOf(Rr) < 0 || NC(Lr, sr, Kr, !0)) return;
            if (Lr.classList.contains(Cr) || br && Lr.matches(br)) return;
            let yr = Lr.value,
              Br = !1;
            const ar = Fr(Lr) || "";
            "radio" === ar || "checkbox" === ar ? Br = Lr.checked : (kr[Rr.toLowerCase()] || kr[ar]) && (yr = Hr({
              element: Lr,
              maskInputOptions: kr,
              tagName: Rr,
              type: ar,
              value: yr,
              maskInputFn: Sr
            })), qr(Lr, Nr ? {
              text: yr,
              isChecked: Br,
              userTriggered: pr
            } : {
              text: yr,
              isChecked: Br
            });
            const er = Lr.name;
            "radio" === ar && er && Br && tr.querySelectorAll(`input[type="radio"][name="${er}"]`).forEach((rr => {
              if (rr !== Lr) {
                const Lr = rr.value;
                qr(rr, Nr ? {
                  text: Lr,
                  isChecked: !Br,
                  userTriggered: !1
                } : {
                  text: Lr,
                  isChecked: !Br
                })
              }
            }))
          }

          function qr(rr, tr) {
            const sr = rb.get(rr);
            if (!sr || sr.text !== tr.text || sr.isChecked !== tr.isChecked) {
              rb.set(rr, tr);
              const sr = pr.getId(rr);
              hC(Lr)({
                ...tr,
                id: sr
              })
            }
          }
          const Br = ("last" === Rr.input ? ["change"] : ["input", "change"]).map((rr => tC(rr, hC(yr), tr))),
            ar = tr.defaultView;
          if (!ar) return () => {
            Br.forEach((rr => rr()))
          };
          const er = ar.Object.getOwnPropertyDescriptor(ar.HTMLInputElement.prototype, "value"),
            Zr = [
              [ar.HTMLInputElement.prototype, "value"],
              [ar.HTMLInputElement.prototype, "checked"],
              [ar.HTMLSelectElement.prototype, "value"],
              [ar.HTMLTextAreaElement.prototype, "value"],
              [ar.HTMLSelectElement.prototype, "selectedIndex"],
              [ar.HTMLOptionElement.prototype, "selected"]
            ];
          return er && er.set && Br.push(...Zr.map((rr => CC(rr[0], rr[1], {
            set() {
              hC(yr)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, ar)))), hC((() => {
            Br.forEach((rr => rr()))
          }))
        }(rr),
        Rr = function(rr) {
          let {
            mediaInteractionCb: Lr,
            blockClass: tr,
            blockSelector: pr,
            mirror: sr,
            sampling: Kr,
            doc: Cr
          } = rr;
          const br = hC((rr => KC(hC((Kr => {
              const Cr = GC(Kr);
              if (!Cr || NC(Cr, tr, pr, !0)) return;
              const {
                currentTime: br,
                volume: kr,
                muted: Sr,
                playbackRate: Rr,
                loop: Nr
              } = Cr;
              Lr({
                type: rr,
                id: sr.getId(Cr),
                currentTime: br,
                volume: kr,
                muted: Sr,
                playbackRate: Rr,
                loop: Nr
              })
            })), Kr.media || 500))),
            kr = [tC("play", br(WC.Play), Cr), tC("pause", br(WC.Pause), Cr), tC("seeked", br(WC.Seeked), Cr), tC("volumechange", br(WC.VolumeChange), Cr), tC("ratechange", br(WC.RateChange), Cr)];
          return hC((() => {
            kr.forEach((rr => rr()))
          }))
        }(rr);
      let Nr = () => {},
        yr = () => {},
        qr = () => {},
        Br = () => {};
      rr.recordDOM && (Nr = function(rr, Lr) {
        let {
          styleSheetRuleCb: tr,
          mirror: pr,
          stylesheetManager: sr
        } = rr, {
          win: Kr
        } = Lr;
        if (!Kr.CSSStyleSheet || !Kr.CSSStyleSheet.prototype) return () => {};
        const Cr = Kr.CSSStyleSheet.prototype.insertRule;
        Kr.CSSStyleSheet.prototype.insertRule = new Proxy(Cr, {
          apply: hC(((rr, Lr, Kr) => {
            const [Cr, br] = Kr, {
              id: kr,
              styleId: Sr
            } = tb(Lr, pr, sr.styleMirror);
            return (kr && -1 !== kr || Sr && -1 !== Sr) && tr({
              id: kr,
              styleId: Sr,
              adds: [{
                rule: Cr,
                index: br
              }]
            }), rr.apply(Lr, Kr)
          }))
        }), Kr.CSSStyleSheet.prototype.addRule = function(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const pr = `${rr} { ${Lr} }`;
          return Kr.CSSStyleSheet.prototype.insertRule.apply(this, [pr, tr])
        };
        const br = Kr.CSSStyleSheet.prototype.deleteRule;
        let kr, Sr;
        Kr.CSSStyleSheet.prototype.deleteRule = new Proxy(br, {
          apply: hC(((rr, Lr, Kr) => {
            const [Cr] = Kr, {
              id: br,
              styleId: kr
            } = tb(Lr, pr, sr.styleMirror);
            return (br && -1 !== br || kr && -1 !== kr) && tr({
              id: br,
              styleId: kr,
              removes: [{
                index: Cr
              }]
            }), rr.apply(Lr, Kr)
          }))
        }), Kr.CSSStyleSheet.prototype.removeRule = function(rr) {
          return Kr.CSSStyleSheet.prototype.deleteRule.apply(this, [rr])
        }, Kr.CSSStyleSheet.prototype.replace && (kr = Kr.CSSStyleSheet.prototype.replace, Kr.CSSStyleSheet.prototype.replace = new Proxy(kr, {
          apply: hC(((rr, Lr, Kr) => {
            const [Cr] = Kr, {
              id: br,
              styleId: kr
            } = tb(Lr, pr, sr.styleMirror);
            return (br && -1 !== br || kr && -1 !== kr) && tr({
              id: br,
              styleId: kr,
              replace: Cr
            }), rr.apply(Lr, Kr)
          }))
        })), Kr.CSSStyleSheet.prototype.replaceSync && (Sr = Kr.CSSStyleSheet.prototype.replaceSync, Kr.CSSStyleSheet.prototype.replaceSync = new Proxy(Sr, {
          apply: hC(((rr, Lr, Kr) => {
            const [Cr] = Kr, {
              id: br,
              styleId: kr
            } = tb(Lr, pr, sr.styleMirror);
            return (br && -1 !== br || kr && -1 !== kr) && tr({
              id: br,
              styleId: kr,
              replaceSync: Cr
            }), rr.apply(Lr, Kr)
          }))
        }));
        const Rr = {};
        Cb("CSSGroupingRule") ? Rr.CSSGroupingRule = Kr.CSSGroupingRule : (Cb("CSSMediaRule") && (Rr.CSSMediaRule = Kr.CSSMediaRule), Cb("CSSConditionRule") && (Rr.CSSConditionRule = Kr.CSSConditionRule), Cb("CSSSupportsRule") && (Rr.CSSSupportsRule = Kr.CSSSupportsRule));
        const Nr = {};
        return Object.entries(Rr).forEach((rr => {
          let [Lr, Kr] = rr;
          Nr[Lr] = {
            insertRule: Kr.prototype.insertRule,
            deleteRule: Kr.prototype.deleteRule
          }, Kr.prototype.insertRule = new Proxy(Nr[Lr].insertRule, {
            apply: hC(((rr, Lr, Kr) => {
              const [Cr, br] = Kr, {
                id: kr,
                styleId: Sr
              } = tb(Lr.parentStyleSheet, pr, sr.styleMirror);
              return (kr && -1 !== kr || Sr && -1 !== Sr) && tr({
                id: kr,
                styleId: Sr,
                adds: [{
                  rule: Cr,
                  index: [...Lb(Lr), br || 0]
                }]
              }), rr.apply(Lr, Kr)
            }))
          }), Kr.prototype.deleteRule = new Proxy(Nr[Lr].deleteRule, {
            apply: hC(((rr, Lr, Kr) => {
              const [Cr] = Kr, {
                id: br,
                styleId: kr
              } = tb(Lr.parentStyleSheet, pr, sr.styleMirror);
              return (br && -1 !== br || kr && -1 !== kr) && tr({
                id: br,
                styleId: kr,
                removes: [{
                  index: [...Lb(Lr), Cr]
                }]
              }), rr.apply(Lr, Kr)
            }))
          })
        })), hC((() => {
          Kr.CSSStyleSheet.prototype.insertRule = Cr, Kr.CSSStyleSheet.prototype.deleteRule = br, kr && (Kr.CSSStyleSheet.prototype.replace = kr), Sr && (Kr.CSSStyleSheet.prototype.replaceSync = Sr), Object.entries(Rr).forEach((rr => {
            let [Lr, tr] = rr;
            tr.prototype.insertRule = Nr[Lr].insertRule, tr.prototype.deleteRule = Nr[Lr].deleteRule
          }))
        }))
      }(rr, {
        win: tr
      }), yr = pb(rr, rr.doc), qr = function(rr, Lr) {
        let {
          styleDeclarationCb: tr,
          mirror: pr,
          ignoreCSSAttributes: sr,
          stylesheetManager: Kr
        } = rr, {
          win: Cr
        } = Lr;
        const br = Cr.CSSStyleDeclaration.prototype.setProperty;
        Cr.CSSStyleDeclaration.prototype.setProperty = new Proxy(br, {
          apply: hC(((rr, Lr, Cr) => {
            var kr;
            const [Sr, Rr, Nr] = Cr;
            if (sr.has(Sr)) return br.apply(Lr, [Sr, Rr, Nr]);
            const {
              id: yr,
              styleId: qr
            } = tb(null == (kr = Lr.parentRule) ? void 0 : kr.parentStyleSheet, pr, Kr.styleMirror);
            return (yr && -1 !== yr || qr && -1 !== qr) && tr({
              id: yr,
              styleId: qr,
              set: {
                property: Sr,
                value: Rr,
                priority: Nr
              },
              index: Lb(Lr.parentRule)
            }), rr.apply(Lr, Cr)
          }))
        });
        const kr = Cr.CSSStyleDeclaration.prototype.removeProperty;
        return Cr.CSSStyleDeclaration.prototype.removeProperty = new Proxy(kr, {
          apply: hC(((rr, Lr, Cr) => {
            var br;
            const [Sr] = Cr;
            if (sr.has(Sr)) return kr.apply(Lr, [Sr]);
            const {
              id: Rr,
              styleId: Nr
            } = tb(null == (br = Lr.parentRule) ? void 0 : br.parentStyleSheet, pr, Kr.styleMirror);
            return (Rr && -1 !== Rr || Nr && -1 !== Nr) && tr({
              id: Rr,
              styleId: Nr,
              remove: {
                property: Sr
              },
              index: Lb(Lr.parentRule)
            }), rr.apply(Lr, Cr)
          }))
        }), hC((() => {
          Cr.CSSStyleDeclaration.prototype.setProperty = br, Cr.CSSStyleDeclaration.prototype.removeProperty = kr
        }))
      }(rr, {
        win: tr
      }), rr.collectFonts && (Br = function(rr) {
        let {
          fontCb: Lr,
          doc: tr
        } = rr;
        const pr = tr.defaultView;
        if (!pr) return () => {};
        const sr = [],
          Kr = new WeakMap,
          Cr = pr.FontFace;
        pr.FontFace = function(rr, Lr, tr) {
          const pr = new Cr(rr, Lr, tr);
          return Kr.set(pr, {
            family: rr,
            buffer: "string" !== typeof Lr,
            descriptors: tr,
            fontSource: "string" === typeof Lr ? Lr : JSON.stringify(Array.from(new Uint8Array(Lr)))
          }), pr
        };
        const br = rC(tr.fonts, "add", (function(rr) {
          return function(tr) {
            return setTimeout(hC((() => {
              const rr = Kr.get(tr);
              rr && (Lr(rr), Kr.delete(tr))
            })), 0), rr.apply(this, [tr])
          }
        }));
        return sr.push((() => {
          pr.FontFace = Cr
        })), sr.push(br), hC((() => {
          sr.forEach((rr => rr()))
        }))
      }(rr)));
      const ar = function(rr) {
          const {
            doc: Lr,
            mirror: tr,
            blockClass: pr,
            blockSelector: sr,
            selectionCb: Kr
          } = rr;
          let Cr = !0;
          const br = hC((() => {
            const rr = Lr.getSelection();
            if (!rr || Cr && (null == rr ? void 0 : rr.isCollapsed)) return;
            Cr = rr.isCollapsed || !1;
            const br = [],
              kr = rr.rangeCount || 0;
            for (let Lr = 0; Lr < kr; Lr++) {
              const Kr = rr.getRangeAt(Lr),
                {
                  startContainer: Cr,
                  startOffset: kr,
                  endContainer: Sr,
                  endOffset: Rr
                } = Kr;
              NC(Cr, pr, sr, !0) || NC(Sr, pr, sr, !0) || br.push({
                start: tr.getId(Cr),
                startOffset: kr,
                end: tr.getId(Sr),
                endOffset: Rr
              })
            }
            Kr({
              Ye: br
            })
          }));
          return br(), tC("selectionchange", br)
        }(rr),
        er = function(rr) {
          let {
            doc: Lr,
            customElementCb: tr
          } = rr;
          const pr = Lr.defaultView;
          return pr && pr.customElements ? rC(pr.customElements, "define", (function(rr) {
            return function(Lr, pr, sr) {
              try {
                tr({
                  define: {
                    name: Lr
                  }
                })
              } catch (Kr) {
                console.warn(`Custom element callback failed for ${Lr}`)
              }
              return rr.apply(this, [Lr, pr, sr])
            }
          })) : () => {}
        }(rr),
        Zr = [];
      for (const vr of rr.plugins) Zr.push(vr.observer(vr.callback, tr, vr.options));
      return hC((() => {
        mC.forEach((rr => rr.reset())), null == pr || pr.disconnect(), sr(), Kr(), Cr(), br(), kr(), Sr(), Rr(), Nr(), yr(), qr(), Br(), ar(), er(), Zr.forEach((rr => rr()))
      }))
    }

    function Kb(rr) {
      return "undefined" !== typeof window[rr]
    }

    function Cb(rr) {
      return Boolean("undefined" !== typeof window[rr] && window[rr].prototype && "insertRule" in window[rr].prototype && "deleteRule" in window[rr].prototype)
    }
    class bb {
      constructor(rr) {
        Kr(this, "iframeIdToRemoteIdMap", new WeakMap), Kr(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = rr
      }
      getId(rr, Lr, tr, pr) {
        const sr = tr || this.getIdToRemoteIdMap(rr),
          Kr = pr || this.getRemoteIdToIdMap(rr);
        let Cr = sr.get(Lr);
        return Cr || (Cr = this.generateIdFn(), sr.set(Lr, Cr), Kr.set(Cr, Lr)), Cr
      }
      getIds(rr, Lr) {
        const tr = this.getIdToRemoteIdMap(rr),
          pr = this.getRemoteIdToIdMap(rr);
        return Lr.map((Lr => this.getId(rr, Lr, tr, pr)))
      }
      getRemoteId(rr, Lr, tr) {
        const pr = tr || this.getRemoteIdToIdMap(rr);
        if ("number" !== typeof Lr) return Lr;
        const sr = pr.get(Lr);
        return sr || -1
      }
      getRemoteIds(rr, Lr) {
        const tr = this.getRemoteIdToIdMap(rr);
        return Lr.map((Lr => this.getRemoteId(rr, Lr, tr)))
      }
      reset(rr) {
        if (!rr) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(rr), this.iframeRemoteIdToIdMap.delete(rr)
      }
      getIdToRemoteIdMap(rr) {
        let Lr = this.iframeIdToRemoteIdMap.get(rr);
        return Lr || (Lr = new Map, this.iframeIdToRemoteIdMap.set(rr, Lr)), Lr
      }
      getRemoteIdToIdMap(rr) {
        let Lr = this.iframeRemoteIdToIdMap.get(rr);
        return Lr || (Lr = new Map, this.iframeRemoteIdToIdMap.set(rr, Lr)), Lr
      }
    }
    class kb {
      constructor(rr) {
        Kr(this, "iframes", new WeakMap), Kr(this, "crossOriginIframeMap", new WeakMap), Kr(this, "crossOriginIframeMirror", new bb(Mr)), Kr(this, "crossOriginIframeStyleMirror"), Kr(this, "crossOriginIframeRootIdMap", new WeakMap), Kr(this, "mirror"), Kr(this, "mutationCb"), Kr(this, "wrappedEmit"), Kr(this, "loadListener"), Kr(this, "stylesheetManager"), Kr(this, "recordCrossOriginIframes"), this.mutationCb = rr.mutationCb, this.wrappedEmit = rr.wrappedEmit, this.stylesheetManager = rr.stylesheetManager, this.recordCrossOriginIframes = rr.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new bb(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = rr.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(rr) {
        this.iframes.set(rr, !0), rr.contentWindow && this.crossOriginIframeMap.set(rr.contentWindow, rr)
      }
      addLoadListener(rr) {
        this.loadListener = rr
      }
      attachIframe(rr, Lr) {
        var tr, pr;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(rr),
            nextId: null,
            node: Lr
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (tr = rr.contentWindow) || tr.addEventListener("message", this.handleMessage.bind(this))), null == (pr = this.loadListener) || pr.call(this, rr), rr.contentDocument && rr.contentDocument.adoptedStyleSheets && rr.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(rr.contentDocument.adoptedStyleSheets, this.mirror.getId(rr.contentDocument))
      }
      handleMessage(rr) {
        const Lr = rr;
        if ("rrweb" !== Lr.data.type || Lr.origin !== Lr.data.origin) return;
        if (!rr.source) return;
        const tr = this.crossOriginIframeMap.get(rr.source);
        if (!tr) return;
        const pr = this.transformCrossOriginEvent(tr, Lr.data.event);
        pr && this.wrappedEmit(pr, Lr.data.isCheckout)
      }
      transformCrossOriginEvent(rr, Lr) {
        var tr;
        switch (Lr.type) {
          case iC.FullSnapshot: {
            this.crossOriginIframeMirror.reset(rr), this.crossOriginIframeStyleMirror.reset(rr), this.replaceIdOnNode(Lr.data.node, rr);
            const tr = Lr.data.node.id;
            return this.crossOriginIframeRootIdMap.set(rr, tr), this.patchRootIdOnNode(Lr.data.node, tr), {
              timestamp: Lr.timestamp,
              type: iC.IncrementalSnapshot,
              data: {
                source: nC.Mutation,
                adds: [{
                  parentId: this.mirror.getId(rr),
                  nextId: null,
                  node: Lr.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case iC.Meta:
          case iC.Load:
          case iC.DomContentLoaded:
            return !1;
          case iC.Plugin:
            return Lr;
          case iC.Custom:
            return this.replaceIds(Lr.data.payload, rr, ["id", "parentId", "previousId", "nextId"]), Lr;
          case iC.IncrementalSnapshot:
            switch (Lr.data.source) {
              case nC.Mutation:
                return Lr.data.adds.forEach((Lr => {
                  this.replaceIds(Lr, rr, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Lr.node, rr);
                  const tr = this.crossOriginIframeRootIdMap.get(rr);
                  tr && this.patchRootIdOnNode(Lr.node, tr)
                })), Lr.data.removes.forEach((Lr => {
                  this.replaceIds(Lr, rr, ["parentId", "id"])
                })), Lr.data.attributes.forEach((Lr => {
                  this.replaceIds(Lr, rr, ["id"])
                })), Lr.data.texts.forEach((Lr => {
                  this.replaceIds(Lr, rr, ["id"])
                })), Lr;
              case nC.Drag:
              case nC.TouchMove:
              case nC.MouseMove:
                return Lr.data.positions.forEach((Lr => {
                  this.replaceIds(Lr, rr, ["id"])
                })), Lr;
              case nC.ViewportResize:
                return !1;
              case nC.MediaInteraction:
              case nC.MouseInteraction:
              case nC.Scroll:
              case nC.CanvasMutation:
              case nC.Input:
                return this.replaceIds(Lr.data, rr, ["id"]), Lr;
              case nC.StyleSheetRule:
              case nC.StyleDeclaration:
                return this.replaceIds(Lr.data, rr, ["id"]), this.replaceStyleIds(Lr.data, rr, ["styleId"]), Lr;
              case nC.Font:
                return Lr;
              case nC.Selection:
                return Lr.data.Ye.forEach((Lr => {
                  this.replaceIds(Lr, rr, ["start", "end"])
                })), Lr;
              case nC.AdoptedStyleSheet:
                return this.replaceIds(Lr.data, rr, ["id"]), this.replaceStyleIds(Lr.data, rr, ["styleIds"]), null == (tr = Lr.data.styles) || tr.forEach((Lr => {
                  this.replaceStyleIds(Lr, rr, ["styleId"])
                })), Lr
            }
        }
        return !1
      }
      replace(rr, Lr, tr, pr) {
        for (const sr of pr)(Array.isArray(Lr[sr]) || "number" === typeof Lr[sr]) && (Array.isArray(Lr[sr]) ? Lr[sr] = rr.getIds(tr, Lr[sr]) : Lr[sr] = rr.getId(tr, Lr[sr]));
        return Lr
      }
      replaceIds(rr, Lr, tr) {
        return this.replace(this.crossOriginIframeMirror, rr, Lr, tr)
      }
      replaceStyleIds(rr, Lr, tr) {
        return this.replace(this.crossOriginIframeStyleMirror, rr, Lr, tr)
      }
      replaceIdOnNode(rr, Lr) {
        this.replaceIds(rr, Lr, ["id", "rootId"]), "childNodes" in rr && rr.childNodes.forEach((rr => {
          this.replaceIdOnNode(rr, Lr)
        }))
      }
      patchRootIdOnNode(rr, Lr) {
        rr.type === oC.Document || rr.rootId || (rr.rootId = Lr), "childNodes" in rr && rr.childNodes.forEach((rr => {
          this.patchRootIdOnNode(rr, Lr)
        }))
      }
    }
    class Sb {
      constructor(rr) {
        Kr(this, "shadowDoms", new WeakSet), Kr(this, "mutationCb"), Kr(this, "scrollCb"), Kr(this, "bypassOptions"), Kr(this, "mirror"), Kr(this, "restoreHandlers", []), this.mutationCb = rr.mutationCb, this.scrollCb = rr.scrollCb, this.bypassOptions = rr.bypassOptions, this.mirror = rr.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(rr, Lr) {
        if (!gr(rr)) return;
        if (this.shadowDoms.has(rr)) return;
        this.shadowDoms.add(rr);
        const [tr] = QC({
          ...this.bypassOptions,
          doc: Lr,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, rr);
        this.restoreHandlers.push((() => tr.disconnect())), this.restoreHandlers.push(zC({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: rr,
          mirror: this.mirror
        })), setTimeout((() => {
          rr.adoptedStyleSheets && rr.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(rr.adoptedStyleSheets, this.mirror.getId(LC.host(rr))), this.restoreHandlers.push(pb({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, rr))
        }), 0)
      }
      observeAttachShadow(rr) {
        rr.contentWindow && rr.contentDocument && this.patchAttachShadow(rr.contentWindow.Element, rr.contentDocument)
      }
      patchAttachShadow(rr, Lr) {
        const tr = this;
        this.restoreHandlers.push(rC(rr.prototype, "attachShadow", (function(rr) {
          return function(pr) {
            const sr = rr.call(this, pr),
              Kr = LC.shadowRoot(this);
            return Kr && FC(this) && tr.addShadowRoot(Kr, Lr), sr
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((rr => {
          try {
            rr()
          } catch (Lr) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Rb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Nb = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), yb = 0; yb < 64; yb++) Nb[Rb.charCodeAt(yb)] = yb;
    const qb = new Map;
    const Bb = (rr, Lr, tr) => {
      if (!rr || !Zb(rr, Lr) && "object" !== typeof rr) return;
      const pr = function(rr, Lr) {
        let tr = qb.get(rr);
        return tr || (tr = new Map, qb.set(rr, tr)), tr.has(Lr) || tr.set(Lr, []), tr.get(Lr)
      }(tr, rr.constructor.name);
      let sr = pr.indexOf(rr);
      return -1 === sr && (sr = pr.length, pr.push(rr)), sr
    };

    function ab(rr, Lr, tr) {
      if (rr instanceof Array) return rr.map((rr => ab(rr, Lr, tr)));
      if (null === rr) return rr;
      if (rr instanceof Float32Array || rr instanceof Float64Array || rr instanceof Int32Array || rr instanceof Uint32Array || rr instanceof Uint8Array || rr instanceof Uint16Array || rr instanceof Int16Array || rr instanceof Int8Array || rr instanceof Uint8ClampedArray) {
        return {
          rr_type: rr.constructor.name,
          args: [Object.values(rr)]
        }
      }
      if (rr instanceof ArrayBuffer) {
        return {
          rr_type: rr.constructor.name,
          base64: function(rr) {
            var Lr, tr = new Uint8Array(rr),
              pr = tr.length,
              sr = "";
            for (Lr = 0; Lr < pr; Lr += 3) sr += Rb[tr[Lr] >> 2], sr += Rb[(3 & tr[Lr]) << 4 | tr[Lr + 1] >> 4], sr += Rb[(15 & tr[Lr + 1]) << 2 | tr[Lr + 2] >> 6], sr += Rb[63 & tr[Lr + 2]];
            return pr % 3 === 2 ? sr = sr.substring(0, sr.length - 1) + "=" : pr % 3 === 1 && (sr = sr.substring(0, sr.length - 2) + "=="), sr
          }(rr)
        }
      }
      if (rr instanceof DataView) {
        return {
          rr_type: rr.constructor.name,
          args: [ab(rr.buffer, Lr, tr), rr.byteOffset, rr.byteLength]
        }
      }
      if (rr instanceof HTMLImageElement) {
        const Lr = rr.constructor.name,
          {
            src: tr
          } = rr;
        return {
          rr_type: Lr,
          src: tr
        }
      }
      if (rr instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: rr.toDataURL()
        }
      }
      if (rr instanceof ImageData) {
        return {
          rr_type: rr.constructor.name,
          args: [ab(rr.data, Lr, tr), rr.width, rr.height]
        }
      }
      if (Zb(rr, Lr) || "object" === typeof rr) {
        return {
          rr_type: rr.constructor.name,
          index: Bb(rr, Lr, tr)
        }
      }
      return rr
    }
    const eb = (rr, Lr, tr) => rr.map((rr => ab(rr, Lr, tr))),
      Zb = (rr, Lr) => {
        const tr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((rr => "function" === typeof Lr[rr]));
        return Boolean(tr.find((tr => rr instanceof Lr[tr])))
      };

    function vb(rr, Lr, tr, pr) {
      const sr = [];
      try {
        const Kr = rC(rr.HTMLCanvasElement.prototype, "getContext", (function(rr) {
          return function(sr) {
            for (var Kr = arguments.length, Cr = new Array(Kr > 1 ? Kr - 1 : 0), br = 1; br < Kr; br++) Cr[br - 1] = arguments[br];
            if (!NC(this, Lr, tr, !0)) {
              const rr = function(rr) {
                return "experimental-webgl" === rr ? "webgl" : rr
              }(sr);
              if ("__context" in this || (this.__context = rr), pr && ["webgl", "webgl2"].includes(rr))
                if (Cr[0] && "object" === typeof Cr[0]) {
                  const rr = Cr[0];
                  rr.preserveDrawingBuffer || (rr.preserveDrawingBuffer = !0)
                } else Cr.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return rr.apply(this, [sr, ...Cr])
          }
        }));
        sr.push(Kr)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        sr.forEach((rr => rr()))
      }
    }

    function wb(rr, Lr, tr, pr, sr, Kr) {
      const Cr = [],
        br = Object.getOwnPropertyNames(rr);
      for (const kr of br)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(kr)) try {
          if ("function" !== typeof rr[kr]) continue;
          const br = rC(rr, kr, (function(rr) {
            return function() {
              for (var Cr = arguments.length, br = new Array(Cr), Sr = 0; Sr < Cr; Sr++) br[Sr] = arguments[Sr];
              const Rr = rr.apply(this, br);
              if (Bb(Rr, Kr, this), "tagName" in this.canvas && !NC(this.canvas, pr, sr, !0)) {
                const rr = eb(br, Kr, this),
                  pr = {
                    type: Lr,
                    property: kr,
                    args: rr
                  };
                tr(this.canvas, pr)
              }
              return Rr
            }
          }));
          Cr.push(br)
        } catch {
          const pr = CC(rr, kr, {
            set(rr) {
              tr(this.canvas, {
                type: Lr,
                property: kr,
                args: [rr],
                setter: !0
              })
            }
          });
          Cr.push(pr)
        }
      return Cr
    }
    const xb = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      jb = "undefined" !== typeof self && self.Blob && new Blob([xb], {
        type: "text/javascript;charset=utf-8"
      });

    function gb(rr) {
      let Lr;
      try {
        if (Lr = jb && (self.URL || self.webkitURL).createObjectURL(jb), !Lr) throw "";
        const tr = new Worker(Lr, {
          name: null == rr ? void 0 : rr.name
        });
        return tr.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Lr)
        })), tr
      } catch (tr) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(xb), {
          name: null == rr ? void 0 : rr.name
        })
      } finally {
        Lr && (self.URL || self.webkitURL).revokeObjectURL(Lr)
      }
    }
    class cb {
      constructor(rr) {
        Kr(this, "pendingCanvasMutations", new Map), Kr(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Kr(this, "mirror"), Kr(this, "mutationCb"), Kr(this, "resetObservers"), Kr(this, "frozen", !1), Kr(this, "locked", !1), Kr(this, "processMutation", ((rr, Lr) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(rr) || this.pendingCanvasMutations.set(rr, []), this.pendingCanvasMutations.get(rr).push(Lr)
        }));
        const {
          sampling: Lr = "all",
          win: tr,
          blockClass: pr,
          blockSelector: sr,
          recordCanvas: Cr,
          dataURLOptions: br
        } = rr;
        this.mutationCb = rr.mutationCb, this.mirror = rr.mirror, Cr && "all" === Lr && this.initCanvasMutationObserver(tr, pr, sr), Cr && "number" === typeof Lr && this.initCanvasFPSObserver(Lr, tr, pr, sr, {
          dataURLOptions: br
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
      initCanvasFPSObserver(rr, Lr, tr, pr, sr) {
        const Kr = vb(Lr, tr, pr, !0),
          Cr = new Map,
          br = new gb;
        br.onmessage = rr => {
          const {
            id: Lr
          } = rr.data;
          if (Cr.set(Lr, !1), !("base64" in rr.data)) return;
          const {
            base64: tr,
            type: pr,
            width: sr,
            height: Kr
          } = rr.data;
          this.mutationCb({
            id: Lr,
            type: JC["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, sr, Kr]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: tr
                  }],
                  type: pr
                }]
              }, 0, 0]
            }]
          })
        };
        const kr = 1e3 / rr;
        let Sr, Rr = 0;
        const Nr = rr => {
          Rr && rr - Rr < kr || (Rr = rr, (() => {
            const rr = [];
            return Lr.document.querySelectorAll("canvas").forEach((Lr => {
              NC(Lr, tr, pr, !0) || rr.push(Lr)
            })), rr
          })().forEach((async rr => {
            var Lr;
            const tr = this.mirror.getId(rr);
            if (Cr.get(tr)) return;
            if (0 === rr.width || 0 === rr.height) return;
            if (Cr.set(tr, !0), ["webgl", "webgl2"].includes(rr.__context)) {
              const tr = rr.getContext(rr.__context);
              !1 === (null == (Lr = null == tr ? void 0 : tr.getContextAttributes()) ? void 0 : Lr.preserveDrawingBuffer) && tr.clear(tr.COLOR_BUFFER_BIT)
            }
            const pr = await createImageBitmap(rr);
            br.postMessage({
              id: tr,
              bitmap: pr,
              width: rr.width,
              height: rr.height,
              dataURLOptions: sr.dataURLOptions
            }, [pr])
          }))), Sr = requestAnimationFrame(Nr)
        };
        Sr = requestAnimationFrame(Nr), this.resetObservers = () => {
          Kr(), cancelAnimationFrame(Sr)
        }
      }
      initCanvasMutationObserver(rr, Lr, tr) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const pr = vb(rr, Lr, tr, !1),
          sr = function(rr, Lr, tr, pr) {
            const sr = [],
              Kr = Object.getOwnPropertyNames(Lr.CanvasRenderingContext2D.prototype);
            for (const Cr of Kr) try {
              if ("function" !== typeof Lr.CanvasRenderingContext2D.prototype[Cr]) continue;
              const Kr = rC(Lr.CanvasRenderingContext2D.prototype, Cr, (function(sr) {
                return function() {
                  for (var Kr = arguments.length, br = new Array(Kr), kr = 0; kr < Kr; kr++) br[kr] = arguments[kr];
                  return NC(this.canvas, tr, pr, !0) || setTimeout((() => {
                    const tr = eb(br, Lr, this);
                    rr(this.canvas, {
                      type: JC["2D"],
                      property: Cr,
                      args: tr
                    })
                  }), 0), sr.apply(this, br)
                }
              }));
              sr.push(Kr)
            } catch {
              const tr = CC(Lr.CanvasRenderingContext2D.prototype, Cr, {
                set(Lr) {
                  rr(this.canvas, {
                    type: JC["2D"],
                    property: Cr,
                    args: [Lr],
                    setter: !0
                  })
                }
              });
              sr.push(tr)
            }
            return () => {
              sr.forEach((rr => rr()))
            }
          }(this.processMutation.bind(this), rr, Lr, tr),
          Kr = function(rr, Lr, tr, pr) {
            const sr = [];
            return "undefined" !== typeof Lr.WebGLRenderingContext && sr.push(...wb(Lr.WebGLRenderingContext.prototype, JC.WebGL, rr, tr, pr, Lr)), "undefined" !== typeof Lr.WebGL2RenderingContext && sr.push(...wb(Lr.WebGL2RenderingContext.prototype, JC.WebGL2, rr, tr, pr, Lr)), () => {
              sr.forEach((rr => rr()))
            }
          }(this.processMutation.bind(this), rr, Lr, tr);
        this.resetObservers = () => {
          pr(), sr(), Kr()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const rr = Lr => {
          this.rafStamps.latestId = Lr, requestAnimationFrame(rr)
        };
        requestAnimationFrame(rr)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((rr, Lr) => {
          const tr = this.mirror.getId(Lr);
          this.flushPendingCanvasMutationFor(Lr, tr)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(rr, Lr) {
        if (this.frozen || this.locked) return;
        const tr = this.pendingCanvasMutations.get(rr);
        if (!tr || -1 === Lr) return;
        const pr = tr.map((rr => {
            const {
              type: Lr,
              ...tr
            } = rr;
            return tr
          })),
          {
            type: sr
          } = tr[0];
        this.mutationCb({
          id: Lr,
          type: sr,
          commands: pr
        }), this.pendingCanvasMutations.delete(rr)
      }
    }
    class lb {
      constructor(rr) {
        Kr(this, "trackedLinkElements", new WeakSet), Kr(this, "mutationCb"), Kr(this, "adoptedStyleSheetCb"), Kr(this, "styleMirror", new uC), this.mutationCb = rr.mutationCb, this.adoptedStyleSheetCb = rr.adoptedStyleSheetCb
      }
      attachLinkElement(rr, Lr) {
        "_cssText" in Lr.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Lr.id,
            attributes: Lr.attributes
          }]
        }), this.trackLinkElement(rr)
      }
      trackLinkElement(rr) {
        this.trackedLinkElements.has(rr) || (this.trackedLinkElements.add(rr), this.trackStylesheetInLinkElement(rr))
      }
      adoptStyleSheets(rr, Lr) {
        if (0 === rr.length) return;
        const tr = {
            id: Lr,
            styleIds: []
          },
          pr = [];
        for (const sr of rr) {
          let rr;
          this.styleMirror.has(sr) ? rr = this.styleMirror.getId(sr) : (rr = this.styleMirror.add(sr), pr.push({
            styleId: rr,
            rules: Array.from(sr.rules || CSSRule, ((rr, Lr) => ({
              rule: lr(rr, sr.href),
              index: Lr
            })))
          })), tr.styleIds.push(rr)
        }
        pr.length > 0 && (tr.styles = pr), this.adoptedStyleSheetCb(tr)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(rr) {}
    }
    class fb {
      constructor() {
        Kr(this, "nodeMap", new WeakMap), Kr(this, "active", !1)
      }
      inOtherBuffer(rr, Lr) {
        const tr = this.nodeMap.get(rr);
        return tr && Array.from(tr).some((rr => rr !== Lr))
      }
      add(rr, Lr) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(rr, (this.nodeMap.get(rr) || new Set).add(Lr))
      }
      destroy() {}
    }
    let ub, Hb, Eb, Yb = !1;
    try {
      if (2 !== Array.from([1], (rr => 2 * rr))[0]) {
        const rr = document.createElement("iframe");
        document.body.appendChild(rr), Array.from = (null == (pr = rr.contentWindow) ? void 0 : pr.Array.from) || Array.from, document.body.removeChild(rr)
      }
    } catch (ak) {
      console.debug("Unable to override Array.from", ak)
    }
    const Fb = ur();

    function ib() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Lr,
        checkoutEveryNms: tr,
        checkoutEveryNth: pr,
        blockClass: sr = "rr-block",
        blockSelector: Kr = null,
        ignoreClass: Cr = "rr-ignore",
        ignoreSelector: br = null,
        maskTextClass: kr = "rr-mask",
        maskTextSelector: Sr = null,
        inlineStylesheet: Rr = !0,
        maskAllInputs: Nr,
        maskInputOptions: yr,
        slimDOMOptions: qr,
        maskInputFn: Br,
        maskTextFn: ar,
        hooks: er,
        packFn: Zr,
        sampling: vr = {},
        dataURLOptions: wr = {},
        mousemoveWait: xr,
        recordDOM: jr = !0,
        recordCanvas: gr = !1,
        recordCrossOriginIframes: cr = !1,
        recordAfter: lr = ("DOMContentLoaded" === rr.recordAfter ? rr.recordAfter : "load"),
        userTriggeredOnInput: ur = !1,
        collectFonts: Hr = !1,
        inlineImages: Er = !1,
        plugins: Yr,
        keepIframeSrcFn: Fr = () => !1,
        ignoreCSSAttributes: ir = new Set([]),
        errorHandler: nr
      } = rr;
      MC = nr;
      const Dr = !cr || window.parent === window;
      let Tr = !1;
      if (!Dr) try {
        window.parent.document && (Tr = !1)
      } catch (Gr) {
        Tr = !0
      }
      if (Dr && !Lr) throw new Error("emit function is required");
      if (!Dr && !Tr) return () => {};
      void 0 !== xr && void 0 === vr.mousemove && (vr.mousemove = xr), Fb.reset();
      const Jr = !0 === Nr ? {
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
        } : void 0 !== yr ? yr : {
          password: !0
        },
        Wr = bL(qr);
      let Pr;
      eC();
      let or = 0;
      const Or = rr => {
        for (const Lr of Yr || []) Lr.eventProcessor && (rr = Lr.eventProcessor(rr));
        return Zr && !Tr && (rr = Zr(rr)), rr
      };
      ub = (rr, sr) => {
        var Kr;
        const Cr = rr;
        if (Cr.timestamp = UK(), !(null == (Kr = mC[0]) ? void 0 : Kr.isFrozen()) || Cr.type === iC.FullSnapshot || Cr.type === iC.IncrementalSnapshot && Cr.data.source === nC.Mutation || mC.forEach((rr => rr.unfreeze())), Dr) null == Lr || Lr(Or(Cr), sr);
        else if (Tr) {
          const rr = {
            type: "rrweb",
            event: Or(Cr),
            origin: window.location.origin,
            isCheckout: sr
          };
          window.parent.postMessage(rr, "*")
        }
        if (Cr.type === iC.FullSnapshot) Pr = Cr, or = 0;
        else if (Cr.type === iC.IncrementalSnapshot) {
          if (Cr.data.source === nC.Mutation && Cr.data.isAttachIframe) return;
          or++;
          const rr = pr && or >= pr,
            Lr = tr && Cr.timestamp - Pr.timestamp > tr;
          (rr || Lr) && Hb(!0)
        }
      };
      const Ar = rr => {
          ub({
            type: iC.IncrementalSnapshot,
            data: {
              source: nC.Mutation,
              ...rr
            }
          })
        },
        dr = rr => ub({
          type: iC.IncrementalSnapshot,
          data: {
            source: nC.Scroll,
            ...rr
          }
        }),
        Ir = rr => ub({
          type: iC.IncrementalSnapshot,
          data: {
            source: nC.CanvasMutation,
            ...rr
          }
        }),
        Xr = new lb({
          mutationCb: Ar,
          adoptedStyleSheetCb: rr => ub({
            type: iC.IncrementalSnapshot,
            data: {
              source: nC.AdoptedStyleSheet,
              ...rr
            }
          })
        }),
        Mr = new kb({
          mirror: Fb,
          mutationCb: Ar,
          stylesheetManager: Xr,
          recordCrossOriginIframes: cr,
          wrappedEmit: ub
        });
      for (const fr of Yr || []) fr.getMirror && fr.getMirror({
        nodeMirror: Fb,
        crossOriginIframeMirror: Mr.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Mr.crossOriginIframeStyleMirror
      });
      const hr = new fb;
      Eb = new cb({
        recordCanvas: gr,
        mutationCb: Ir,
        win: window,
        blockClass: sr,
        blockSelector: Kr,
        mirror: Fb,
        sampling: vr.canvas,
        dataURLOptions: wr
      });
      const mr = new Sb({
        mutationCb: Ar,
        scrollCb: dr,
        bypassOptions: {
          blockClass: sr,
          blockSelector: Kr,
          maskTextClass: kr,
          maskTextSelector: Sr,
          inlineStylesheet: Rr,
          maskInputOptions: Jr,
          dataURLOptions: wr,
          maskTextFn: ar,
          maskInputFn: Br,
          recordCanvas: gr,
          inlineImages: Er,
          sampling: vr,
          slimDOMOptions: Wr,
          iframeManager: Mr,
          stylesheetManager: Xr,
          canvasManager: Eb,
          keepIframeSrcFn: Fr,
          processedNodeManager: hr
        },
        mirror: Fb
      });
      Hb = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!jr) return;
        ub({
          type: iC.Meta,
          data: {
            href: window.location.href,
            width: SC(),
            height: kC()
          }
        }, rr), Xr.reset(), mr.init(), mC.forEach((rr => rr.lock()));
        const Lr = function(rr, Lr) {
          const {
            mirror: tr = new fr,
            blockClass: pr = "rr-block",
            blockSelector: sr = null,
            maskTextClass: Kr = "rr-mask",
            maskTextSelector: Cr = null,
            inlineStylesheet: br = !0,
            inlineImages: kr = !1,
            recordCanvas: Sr = !1,
            maskAllInputs: Rr = !1,
            maskTextFn: Nr,
            maskInputFn: yr,
            slimDOM: qr = !1,
            dataURLOptions: Br,
            preserveWhiteSpace: ar,
            onSerialize: er,
            onIframeLoad: Zr,
            iframeLoadTimeout: vr,
            onStylesheetLoad: wr,
            stylesheetLoadTimeout: xr,
            keepIframeSrcFn: jr = () => !1
          } = Lr;
          return kL(rr, {
            doc: rr,
            mirror: tr,
            blockClass: pr,
            blockSelector: sr,
            maskTextClass: Kr,
            maskTextSelector: Cr,
            skipChild: !1,
            inlineStylesheet: br,
            maskInputOptions: !0 === Rr ? {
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
            } : !1 === Rr ? {
              password: !0
            } : Rr,
            maskTextFn: Nr,
            maskInputFn: yr,
            slimDOMOptions: bL(qr),
            dataURLOptions: Br,
            inlineImages: kr,
            recordCanvas: Sr,
            preserveWhiteSpace: ar,
            onSerialize: er,
            onIframeLoad: Zr,
            iframeLoadTimeout: vr,
            onStylesheetLoad: wr,
            stylesheetLoadTimeout: xr,
            keepIframeSrcFn: jr,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Fb,
          blockClass: sr,
          blockSelector: Kr,
          maskTextClass: kr,
          maskTextSelector: Sr,
          inlineStylesheet: Rr,
          maskAllInputs: Jr,
          maskTextFn: ar,
          maskInputFn: Br,
          slimDOM: Wr,
          dataURLOptions: wr,
          recordCanvas: gr,
          inlineImages: Er,
          onSerialize: rr => {
            wC(rr, Fb) && Mr.addIframe(rr), xC(rr, Fb) && Xr.trackLinkElement(rr), gC(rr) && mr.addShadowRoot(LC.shadowRoot(rr), document)
          },
          onIframeLoad: (rr, Lr) => {
            Mr.attachIframe(rr, Lr), mr.observeAttachShadow(rr)
          },
          onStylesheetLoad: (rr, Lr) => {
            Xr.attachLinkElement(rr, Lr)
          },
          keepIframeSrcFn: Fr
        });
        if (!Lr) return console.warn("Failed to snapshot the document");
        ub({
          type: iC.FullSnapshot,
          data: {
            node: Lr,
            initialOffset: bC(window)
          }
        }, rr), mC.forEach((rr => rr.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Xr.adoptStyleSheets(document.adoptedStyleSheets, Fb.getId(document))
      };
      try {
        const rr = [],
          Lr = rr => {
            var Lr;
            return hC(sb)({
              mutationCb: Ar,
              mousemoveCb: (rr, Lr) => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: Lr,
                  positions: rr
                }
              }),
              mouseInteractionCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.MouseInteraction,
                  ...rr
                }
              }),
              scrollCb: dr,
              viewportResizeCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.ViewportResize,
                  ...rr
                }
              }),
              inputCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.Input,
                  ...rr
                }
              }),
              mediaInteractionCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.MediaInteraction,
                  ...rr
                }
              }),
              styleSheetRuleCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.StyleSheetRule,
                  ...rr
                }
              }),
              styleDeclarationCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.StyleDeclaration,
                  ...rr
                }
              }),
              canvasMutationCb: Ir,
              fontCb: rr => ub({
                type: iC.IncrementalSnapshot,
                data: {
                  source: nC.Font,
                  ...rr
                }
              }),
              selectionCb: rr => {
                ub({
                  type: iC.IncrementalSnapshot,
                  data: {
                    source: nC.Selection,
                    ...rr
                  }
                })
              },
              customElementCb: rr => {
                ub({
                  type: iC.IncrementalSnapshot,
                  data: {
                    source: nC.CustomElement,
                    ...rr
                  }
                })
              },
              blockClass: sr,
              ignoreClass: Cr,
              ignoreSelector: br,
              maskTextClass: kr,
              maskTextSelector: Sr,
              maskInputOptions: Jr,
              inlineStylesheet: Rr,
              sampling: vr,
              recordDOM: jr,
              recordCanvas: gr,
              inlineImages: Er,
              userTriggeredOnInput: ur,
              collectFonts: Hr,
              doc: rr,
              maskInputFn: Br,
              maskTextFn: ar,
              keepIframeSrcFn: Fr,
              blockSelector: Kr,
              slimDOMOptions: Wr,
              dataURLOptions: wr,
              mirror: Fb,
              iframeManager: Mr,
              stylesheetManager: Xr,
              shadowDomManager: mr,
              processedNodeManager: hr,
              canvasManager: Eb,
              ignoreCSSAttributes: ir,
              plugins: (null == (Lr = null == Yr ? void 0 : Yr.filter((rr => rr.observer))) ? void 0 : Lr.map((rr => ({
                observer: rr.observer,
                options: rr.options,
                callback: Lr => ub({
                  type: iC.Plugin,
                  data: {
                    plugin: rr.name,
                    payload: Lr
                  }
                })
              })))) || []
            }, er)
          };
        Mr.addLoadListener((tr => {
          try {
            rr.push(Lr(tr.contentDocument))
          } catch (pr) {
            console.warn(pr)
          }
        }));
        const tr = () => {
          Hb(), rr.push(Lr(document)), Yb = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? tr() : (rr.push(tC("DOMContentLoaded", (() => {
          ub({
            type: iC.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === lr && tr()
        }))), rr.push(tC("load", (() => {
          ub({
            type: iC.Load,
            data: {}
          }), "load" === lr && tr()
        }), window))), () => {
          rr.forEach((rr => {
            try {
              rr()
            } catch (Lr) {
              String(Lr).toLowerCase().includes("cross-origin") || console.warn(Lr)
            }
          })), hr.destroy(), Yb = !1, MC = void 0
        }
      } catch (Qr) {
        console.warn(Qr)
      }
    }

    function nb() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Lr.documentElement.style && !0 !== rr.__forceSmoothScrollPolyfill__) return;
      const tr = rr.HTMLElement || rr.Element,
        pr = {
          scroll: rr.scroll || rr.scrollTo,
          scrollBy: rr.scrollBy,
          elementScroll: tr.prototype.scroll || br,
          scrollIntoView: tr.prototype.scrollIntoView
        },
        sr = rr.performance && rr.performance.now ? rr.performance.now.bind(rr.performance) : Date.now;
      const Kr = (Cr = rr.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Cr) ? 1 : 0);
      var Cr;

      function br(rr, Lr) {
        this.scrollLeft = rr, this.scrollTop = Lr
      }

      function kr(rr) {
        if (null === rr || "object" !== typeof rr || void 0 === rr.behavior || "auto" === rr.behavior || "instant" === rr.behavior) return !0;
        if ("object" === typeof rr && "smooth" === rr.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + rr.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Sr(rr, Lr) {
        return "Y" === Lr ? rr.clientHeight + Kr < rr.scrollHeight : "X" === Lr ? rr.clientWidth + Kr < rr.scrollWidth : void 0
      }

      function Rr(Lr, tr) {
        const pr = rr.getComputedStyle(Lr, null)["overflow" + tr];
        return "auto" === pr || "scroll" === pr
      }

      function Nr(rr) {
        const Lr = Sr(rr, "Y") && Rr(rr, "Y"),
          tr = Sr(rr, "X") && Rr(rr, "X");
        return Lr || tr
      }

      function yr(Lr) {
        let tr, pr, Kr, Cr = (sr() - Lr.startTime) / 468;
        var br;
        Cr = Cr > 1 ? 1 : Cr, br = Cr, tr = .5 * (1 - Math.cos(Math.PI * br)), pr = Lr.startX + (Lr.x - Lr.startX) * tr, Kr = Lr.startY + (Lr.y - Lr.startY) * tr, Lr.method.call(Lr.scrollable, pr, Kr), pr === Lr.x && Kr === Lr.y || rr.requestAnimationFrame(yr.bind(rr, Lr))
      }

      function qr(tr, Kr, Cr) {
        let kr, Sr, Rr, Nr;
        const qr = sr();
        tr === Lr.body ? (kr = rr, Sr = rr.scrollX || rr.pageXOffset, Rr = rr.scrollY || rr.pageYOffset, Nr = pr.scroll) : (kr = tr, Sr = tr.scrollLeft, Rr = tr.scrollTop, Nr = br), yr({
          scrollable: kr,
          method: Nr,
          startTime: qr,
          startX: Sr,
          startY: Rr,
          x: Kr,
          y: Cr
        })
      }
      rr.scroll = rr.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== kr(arguments[0]) ? qr.call(rr, Lr.body, void 0 !== arguments[0].left ? ~~arguments[0].left : rr.scrollX || rr.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : rr.scrollY || rr.pageYOffset) : pr.scroll.call(rr, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : rr.scrollX || rr.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : rr.scrollY || rr.pageYOffset))
      }, rr.scrollBy = function() {
        void 0 !== arguments[0] && (kr(arguments[0]) ? pr.scrollBy.call(rr, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : qr.call(rr, Lr.body, ~~arguments[0].left + (rr.scrollX || rr.pageXOffset), ~~arguments[0].top + (rr.scrollY || rr.pageYOffset)))
      }, tr.prototype.scroll = tr.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === kr(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void pr.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const rr = arguments[0].left,
          Lr = arguments[0].top;
        qr.call(this, this, "undefined" === typeof rr ? this.scrollLeft : ~~rr, "undefined" === typeof Lr ? this.scrollTop : ~~Lr)
      }, tr.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== kr(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : pr.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, tr.prototype.scrollIntoView = function() {
        if (!0 === kr(arguments[0])) return void pr.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const tr = function(rr) {
            for (; rr !== Lr.body && !1 === Nr(rr);) rr = rr.parentNode || rr.host;
            return rr
          }(this),
          sr = tr.getBoundingClientRect(),
          Kr = this.getBoundingClientRect();
        tr !== Lr.body ? (qr.call(this, tr, tr.scrollLeft + Kr.left - sr.left, tr.scrollTop + Kr.top - sr.top), "fixed" !== rr.getComputedStyle(tr).position && rr.scrollBy({
          left: sr.left,
          top: sr.top,
          behavior: "smooth"
        })) : rr.scrollBy({
          left: Kr.left,
          top: Kr.top,
          behavior: "smooth"
        })
      }
    }
    ib.addCustomEvent = (rr, Lr) => {
      if (!Yb) throw new Error("please add custom event after start recording");
      ub({
        type: iC.Custom,
        data: {
          tag: rr,
          payload: Lr
        }
      })
    }, ib.freezePage = () => {
      mC.forEach((rr => rr.freeze()))
    }, ib.takeFullSnapshot = rr => {
      if (!Yb) throw new Error("please take full snapshot after start recording");
      Hb(rr)
    }, ib.mirror = Fb;
    class Db {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Lr = arguments.length > 1 ? arguments[1] : void 0;
        Kr(this, "timeOffset", 0), Kr(this, "speed"), Kr(this, "actions"), Kr(this, "raf", null), Kr(this, "lastTimestamp"), this.actions = rr, this.speed = Lr.speed
      }
      addAction(rr) {
        const Lr = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= rr.delay) this.actions.push(rr);
        else {
          const Lr = this.findActionIndex(rr);
          this.actions.splice(Lr, 0, rr)
        }
        Lr && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const rr = performance.now();
        for (this.timeOffset += (rr - this.lastTimestamp) * this.speed, this.lastTimestamp = rr; this.actions.length;) {
          const rr = this.actions[0];
          if (!(this.timeOffset >= rr.delay)) break;
          this.actions.shift(), rr.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(rr) {
        this.speed = rr
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(rr) {
        let Lr = 0,
          tr = this.actions.length - 1;
        for (; Lr <= tr;) {
          const pr = Math.floor((Lr + tr) / 2);
          if (this.actions[pr].delay < rr.delay) Lr = pr + 1;
          else {
            if (!(this.actions[pr].delay > rr.delay)) return pr + 1;
            tr = pr - 1
          }
        }
        return Lr
      }
    }

    function Tb(rr, Lr) {
      if (rr.type === iC.IncrementalSnapshot && rr.data.source === nC.MouseMove && rr.data.positions && rr.data.positions.length) {
        const tr = rr.data.positions[0].timeOffset,
          pr = rr.timestamp + tr;
        return rr.delay = pr - Lr, pr - Lr
      }
      return rr.delay = rr.timestamp - Lr, rr.delay
    }

    function Jb(rr, Lr) {
      var tr = "function" == typeof Symbol && rr[Symbol.iterator];
      if (!tr) return rr;
      var pr, sr, Kr = tr.call(rr),
        Cr = [];
      try {
        for (;
          (void 0 === Lr || Lr-- > 0) && !(pr = Kr.next()).done;) Cr.push(pr.value)
      } catch (br) {
        sr = {
          error: br
        }
      } finally {
        try {
          pr && !pr.done && (tr = Kr.return) && tr.call(Kr)
        } finally {
          if (sr) throw sr.error
        }
      }
      return Cr
    }
    var Wb, Pb;
    (Pb = Wb || (Wb = {}))[Pb.NotStarted = 0] = "NotStarted", Pb[Pb.Running = 1] = "Running", Pb[Pb.Stopped = 2] = "Stopped";
    var ob = {
      type: "xstate.init"
    };

    function Ob(rr) {
      return void 0 === rr ? [] : [].concat(rr)
    }

    function Ab(rr) {
      return {
        type: "xstate.assign",
        assignment: rr
      }
    }

    function db(rr, Lr) {
      return "string" == typeof(rr = "string" == typeof rr && Lr && Lr[rr] ? Lr[rr] : rr) ? {
        type: rr
      } : "function" == typeof rr ? {
        type: rr.name,
        exec: rr
      } : rr
    }

    function Ib(rr) {
      return function(Lr) {
        return rr === Lr
      }
    }

    function Xb(rr) {
      return "string" == typeof rr ? {
        type: rr
      } : rr
    }

    function Mb(rr, Lr) {
      return {
        value: rr,
        context: Lr,
        actions: [],
        changed: !1,
        matches: Ib(rr)
      }
    }

    function hb(rr, Lr, tr) {
      var pr = Lr,
        sr = !1;
      return [rr.filter((function(rr) {
        if ("xstate.assign" === rr.type) {
          sr = !0;
          var Lr = Object.assign({}, pr);
          return "function" == typeof rr.assignment ? Lr = rr.assignment(pr, tr) : Object.keys(rr.assignment).forEach((function(sr) {
            Lr[sr] = "function" == typeof rr.assignment[sr] ? rr.assignment[sr](pr, tr) : rr.assignment[sr]
          })), pr = Lr, !1
        }
        return !0
      })), pr, sr]
    }

    function mb(rr, Lr) {
      void 0 === Lr && (Lr = {});
      var tr = Jb(hb(Ob(rr.states[rr.initial].entry).map((function(rr) {
          return db(rr, Lr.actions)
        })), rr.context, ob), 2),
        pr = tr[0],
        sr = tr[1],
        Kr = {
          config: rr,
          _options: Lr,
          initialState: {
            value: rr.initial,
            actions: pr,
            context: sr,
            matches: Ib(rr.initial)
          },
          transition: function(Lr, tr) {
            var pr, sr, Cr = "string" == typeof Lr ? {
                value: Lr,
                context: rr.context
              } : Lr,
              br = Cr.value,
              kr = Cr.context,
              Sr = Xb(tr),
              Rr = rr.states[br];
            if (Rr.on) {
              var Nr = Ob(Rr.on[Sr.type]);
              try {
                for (var yr = function(rr) {
                    var Lr = "function" == typeof Symbol && Symbol.iterator,
                      tr = Lr && rr[Lr],
                      pr = 0;
                    if (tr) return tr.call(rr);
                    if (rr && "number" == typeof rr.length) return {
                      next: function() {
                        return rr && pr >= rr.length && (rr = void 0), {
                          value: rr && rr[pr++],
                          done: !rr
                        }
                      }
                    };
                    throw new TypeError(Lr ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Nr), qr = yr.next(); !qr.done; qr = yr.next()) {
                  var Br = qr.value;
                  if (void 0 === Br) return Mb(br, kr);
                  var ar = "string" == typeof Br ? {
                      target: Br
                    } : Br,
                    er = ar.target,
                    Zr = ar.actions,
                    vr = void 0 === Zr ? [] : Zr,
                    wr = ar.cond,
                    xr = void 0 === wr ? function() {
                      return !0
                    } : wr,
                    jr = void 0 === er,
                    gr = null != er ? er : br,
                    cr = rr.states[gr];
                  if (xr(kr, Sr)) {
                    var lr = Jb(hb((jr ? Ob(vr) : [].concat(Rr.exit, vr, cr.entry).filter((function(rr) {
                        return rr
                      }))).map((function(rr) {
                        return db(rr, Kr._options.actions)
                      })), kr, Sr), 3),
                      fr = lr[0],
                      ur = lr[1],
                      Hr = lr[2],
                      Er = null != er ? er : br;
                    return {
                      value: Er,
                      context: ur,
                      actions: fr,
                      changed: er !== br || fr.length > 0 || Hr,
                      matches: Ib(Er)
                    }
                  }
                }
              } catch (Pb) {
                pr = {
                  error: Pb
                }
              } finally {
                try {
                  qr && !qr.done && (sr = yr.return) && sr.call(yr)
                } finally {
                  if (pr) throw pr.error
                }
              }
            }
            return Mb(br, kr)
          }
        };
      return Kr
    }
    var Gb = function(rr, Lr) {
      return rr.actions.forEach((function(tr) {
        var pr = tr.exec;
        return pr && pr(rr.context, Lr)
      }))
    };

    function Qb(rr) {
      var Lr = rr.initialState,
        tr = Wb.NotStarted,
        pr = new Set,
        sr = {
          _machine: rr,
          send: function(sr) {
            tr === Wb.Running && (Lr = rr.transition(Lr, sr), Gb(Lr, Xb(sr)), pr.forEach((function(rr) {
              return rr(Lr)
            })))
          },
          subscribe: function(rr) {
            return pr.add(rr), rr(Lr), {
              unsubscribe: function() {
                return pr.delete(rr)
              }
            }
          },
          start: function(pr) {
            if (pr) {
              var Kr = "object" == typeof pr ? pr : {
                context: rr.config.context,
                value: pr
              };
              Lr = {
                value: Kr.value,
                actions: [],
                context: Kr.context,
                matches: Ib(Kr.value)
              }
            }
            return tr = Wb.Running, Gb(Lr, ob), sr
          },
          stop: function() {
            return tr = Wb.Stopped, pr.clear(), sr
          },
          get state() {
            return Lr
          },
          get status() {
            return tr
          }
        };
      return sr
    }

    function Vb(rr, Lr) {
      let {
        getCastFn: tr,
        applyEventsSynchronously: pr,
        emitter: sr
      } = Lr;
      return Qb(mb({
        id: "player",
        context: rr,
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
          castEvent: Ab({
            lastPlayedEvent: (rr, Lr) => "CAST_EVENT" === Lr.type ? Lr.payload.event : rr.lastPlayedEvent
          }),
          recordTimeOffset: Ab(((rr, Lr) => {
            let tr = rr.timeOffset;
            return "payload" in Lr && "timeOffset" in Lr.payload && (tr = Lr.payload.timeOffset), {
              ...rr,
              timeOffset: tr,
              baselineTime: rr.events[0].timestamp + tr
            }
          })),
          play(rr) {
            var Lr;
            const {
              timer: Kr,
              events: Cr,
              baselineTime: br,
              lastPlayedEvent: kr
            } = rr;
            Kr.clear();
            for (const tr of Cr) Tb(tr, br);
            const Sr = function(rr, Lr) {
              for (let tr = rr.length - 1; tr >= 0; tr--) {
                const pr = rr[tr];
                if (pr.type === iC.Meta && pr.timestamp <= Lr) return rr.slice(tr)
              }
              return rr
            }(Cr, br);
            let Rr = null == kr ? void 0 : kr.timestamp;
            (null == kr ? void 0 : kr.type) === iC.IncrementalSnapshot && kr.data.source === nC.MouseMove && (Rr = kr.timestamp + (null == (Lr = kr.data.positions[0]) ? void 0 : Lr.timeOffset)), br < (Rr || 0) && sr.emit(PC.PlayBack);
            const Nr = new Array;
            for (const pr of Sr)
              if (!(Rr && Rr < br && (pr.timestamp <= Rr || pr === kr)))
                if (pr.timestamp < br) Nr.push(pr);
                else {
                  const rr = tr(pr, !1);
                  Kr.addAction({
                    doAction: () => {
                      rr()
                    },
                    delay: pr.delay
                  })
                } pr(Nr), sr.emit(PC.Flush), Kr.start()
          },
          pause(rr) {
            rr.timer.clear()
          },
          resetLastPlayedEvent: Ab((rr => ({
            ...rr,
            lastPlayedEvent: null
          }))),
          startLive: Ab({
            baselineTime: (rr, Lr) => (rr.timer.start(), "TO_LIVE" === Lr.type && Lr.payload.baselineTime ? Lr.payload.baselineTime : Date.now())
          }),
          addEvent: Ab(((rr, Lr) => {
            const {
              baselineTime: pr,
              timer: sr,
              events: Kr
            } = rr;
            if ("ADD_EVENT" === Lr.type) {
              const {
                event: rr
              } = Lr.payload;
              Tb(rr, pr);
              let Cr = Kr.length - 1;
              if (!Kr[Cr] || Kr[Cr].timestamp <= rr.timestamp) Kr.push(rr);
              else {
                let Lr = -1,
                  tr = 0;
                for (; tr <= Cr;) {
                  const Lr = Math.floor((tr + Cr) / 2);
                  Kr[Lr].timestamp <= rr.timestamp ? tr = Lr + 1 : Cr = Lr - 1
                } - 1 === Lr && (Lr = tr), Kr.splice(Lr, 0, rr)
              }
              const br = rr.timestamp < pr,
                kr = tr(rr, br);
              br ? kr() : sr.isActive() && sr.addAction({
                doAction: () => {
                  kr()
                },
                delay: rr.delay
              })
            }
            return {
              ...rr,
              events: Kr
            }
          }))
        }
      }))
    }
    const zb = new Map;

    function Ub(rr, Lr) {
      let tr = zb.get(rr);
      return tr || (tr = new Map, zb.set(rr, tr)), tr.has(Lr) || tr.set(Lr, []), tr.get(Lr)
    }

    function rk(rr, Lr, tr) {
      return async pr => {
        if (pr && "object" === typeof pr && "rr_type" in pr) {
          if (tr && (tr.isUnchanged = !1), "ImageBitmap" === pr.rr_type && "args" in pr) {
            const sr = await rk(rr, Lr, tr)(pr.args);
            return await createImageBitmap.apply(null, sr)
          }
          if ("index" in pr) {
            if (tr || null === Lr) return pr;
            const {
              rr_type: rr,
              index: sr
            } = pr;
            return Ub(Lr, rr)[sr]
          }
          if ("args" in pr) {
            const {
              rr_type: sr,
              args: Kr
            } = pr;
            return new(0, window[sr])(...await Promise.all(Kr.map(rk(rr, Lr, tr))))
          }
          if ("base64" in pr) return function(rr) {
            var Lr, tr, pr, sr, Kr, Cr = .75 * rr.length,
              br = rr.length,
              kr = 0;
            "=" === rr[rr.length - 1] && (Cr--, "=" === rr[rr.length - 2] && Cr--);
            var Sr = new ArrayBuffer(Cr),
              Rr = new Uint8Array(Sr);
            for (Lr = 0; Lr < br; Lr += 4) tr = Nb[rr.charCodeAt(Lr)], pr = Nb[rr.charCodeAt(Lr + 1)], sr = Nb[rr.charCodeAt(Lr + 2)], Kr = Nb[rr.charCodeAt(Lr + 3)], Rr[kr++] = tr << 2 | pr >> 4, Rr[kr++] = (15 & pr) << 4 | sr >> 2, Rr[kr++] = (3 & sr) << 6 | 63 & Kr;
            return Sr
          }(pr.base64);
          if ("src" in pr) {
            const Lr = rr.get(pr.src);
            if (Lr) return Lr;
            {
              const Lr = new Image;
              return Lr.src = pr.src, rr.set(pr.src, Lr), Lr
            }
          }
          if ("data" in pr && "Blob" === pr.rr_type) {
            const sr = await Promise.all(pr.data.map(rk(rr, Lr, tr)));
            return new Blob(sr, {
              type: pr.type
            })
          }
        } else if (Array.isArray(pr)) {
          return await Promise.all(pr.map(rk(rr, Lr, tr)))
        }
        return pr
      }
    }
    const Lk = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function tk(rr) {
      let {
        mutation: Lr,
        target: tr,
        type: pr,
        imageMap: sr,
        errorHandler: Kr
      } = rr;
      try {
        const rr = function(rr, Lr) {
          try {
            return Lr === JC.WebGL ? rr.getContext("webgl") || rr.getContext("experimental-webgl") : rr.getContext("webgl2")
          } catch (tr) {
            return null
          }
        }(tr, pr);
        if (!rr) return;
        if (Lr.setter) return void(rr[Lr.property] = Lr.args[0]);
        const Kr = rr[Lr.property],
          Cr = await Promise.all(Lr.args.map(rk(sr, rr)));
        ! function(rr, Lr) {
          if (!(null == Lr ? void 0 : Lr.constructor)) return;
          const {
            name: tr
          } = Lr.constructor;
          if (!Lk.includes(tr)) return;
          const pr = Ub(rr, tr);
          pr.includes(Lr) || pr.push(Lr)
        }(rr, Kr.apply(rr, Cr))
      } catch (Cr) {
        Kr(Lr, Cr)
      }
    }
    async function pk(rr) {
      let {
        event: Lr,
        mutation: tr,
        target: pr,
        imageMap: sr,
        canvasEventMap: Kr,
        errorHandler: Cr
      } = rr;
      try {
        const rr = Kr.get(Lr) || tr,
          br = "commands" in rr ? rr.commands : [rr];
        if ([JC.WebGL, JC.WebGL2].includes(tr.type)) {
          for (let rr = 0; rr < br.length; rr++) {
            const Lr = br[rr];
            await tk({
              mutation: Lr,
              type: tr.type,
              target: pr,
              imageMap: sr,
              errorHandler: Cr
            })
          }
          return
        }
        await async function(rr) {
          let {
            event: Lr,
            mutations: tr,
            target: pr,
            imageMap: sr,
            errorHandler: Kr
          } = rr;
          const Cr = pr.getContext("2d");
          if (!Cr) return void Kr(tr[0], new Error("Canvas context is null"));
          const br = tr.map((async rr => Promise.all(rr.args.map(rk(sr, Cr)))));
          (await Promise.all(br)).forEach(((rr, pr) => {
            const br = tr[pr];
            try {
              if (br.setter) return void(Cr[br.property] = br.args[0]);
              const tr = Cr[br.property];
              "drawImage" === br.property && "string" === typeof br.args[0] ? (sr.get(Lr), tr.apply(Cr, br.args)) : tr.apply(Cr, rr)
            } catch (kr) {
              Kr(br, kr)
            }
          }))
        }({
          event: Lr,
          mutations: br,
          target: pr,
          imageMap: sr,
          errorHandler: Cr
        })
      } catch (br) {
        Cr(tr, br)
      }
    }
    class sk {
      constructor(rr) {
        Kr(this, "mediaMap", new Map), Kr(this, "warn"), Kr(this, "service"), Kr(this, "speedService"), Kr(this, "emitter"), Kr(this, "getCurrentTime"), Kr(this, "metadataCallbackMap", new Map), this.warn = rr.warn, this.service = rr.service, this.speedService = rr.speedService, this.emitter = rr.emitter, this.getCurrentTime = rr.getCurrentTime, this.emitter.on(PC.Start, this.start.bind(this)), this.emitter.on(PC.SkipStart, this.start.bind(this)), this.emitter.on(PC.Pause, this.pause.bind(this)), this.emitter.on(PC.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Lr, tr) => {
          this.syncTargetWithState(tr), rr.pause && tr.pause()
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
      seekTo(rr) {
        let {
          time: Lr,
          target: tr,
          mediaState: pr
        } = rr;
        if (pr.isPlaying) {
          const rr = (Lr - pr.lastInteractionTimeOffset) / 1e3 * pr.playbackRate,
            sr = "duration" in tr && tr.duration;
          if (Number.isNaN(sr)) return void this.waitForMetadata(tr);
          let Kr = pr.currentTimeAtLastInteraction + rr;
          tr.loop && !1 !== sr && (Kr %= sr), tr.currentTime = Kr
        } else tr.pause(), tr.currentTime = pr.currentTimeAtLastInteraction
      }
      waitForMetadata(rr) {
        if (this.metadataCallbackMap.has(rr)) return;
        if (!("addEventListener" in rr)) return;
        const Lr = () => {
          this.metadataCallbackMap.delete(rr);
          const Lr = this.mediaMap.get(rr);
          Lr && this.seekTo({
            time: this.getCurrentTime(),
            target: rr,
            mediaState: Lr
          })
        };
        this.metadataCallbackMap.set(rr, Lr), rr.addEventListener("loadedmetadata", Lr, {
          once: !0
        })
      }
      getMediaStateFromMutation(rr) {
        let {
          target: Lr,
          timeOffset: tr,
          mutation: pr
        } = rr;
        const sr = this.mediaMap.get(Lr),
          {
            type: Kr,
            playbackRate: Cr,
            currentTime: br,
            muted: kr,
            volume: Sr,
            loop: Rr
          } = pr;
        return {
          isPlaying: Kr === WC.Play || Kr !== WC.Pause && ((null == sr ? void 0 : sr.isPlaying) || null !== Lr.getAttribute("autoplay")),
          currentTimeAtLastInteraction: br ?? (null == sr ? void 0 : sr.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: tr,
          playbackRate: Cr ?? (null == sr ? void 0 : sr.playbackRate) ?? 1,
          volume: Sr ?? (null == sr ? void 0 : sr.volume) ?? 1,
          muted: kr ?? (null == sr ? void 0 : sr.muted) ?? null === Lr.getAttribute("muted"),
          loop: Rr ?? (null == sr ? void 0 : sr.loop) ?? null === Lr.getAttribute("loop")
        }
      }
      syncTargetWithState(rr) {
        const Lr = this.mediaMap.get(rr);
        if (!Lr) return;
        const {
          muted: tr,
          loop: pr,
          volume: sr,
          isPlaying: Kr
        } = Lr, Cr = this.service.state.matches("paused"), br = Lr.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: rr,
            mediaState: Lr
          }), rr.volume !== sr && (rr.volume = sr), rr.muted = tr, rr.loop = pr, rr.playbackRate !== br && (rr.playbackRate = br), Kr && !Cr ? rr.play() : rr.pause()
        } catch (kr) {
          this.warn(`Failed to replay media interactions: ${kr.message||kr}`)
        }
      }
      addMediaElements(rr, Lr, tr) {
        if (!["AUDIO", "VIDEO"].includes(rr.nodeName)) return;
        const pr = rr,
          sr = tr.getMeta(pr);
        if (!sr || !("attributes" in sr)) return;
        const Kr = this.service.state.matches("paused"),
          Cr = sr.attributes;
        let br = !1;
        br = Cr.rr_mediaState ? "played" === Cr.rr_mediaState : null !== pr.getAttribute("autoplay"), br && Kr && pr.pause();
        let kr = 1;
        "number" === typeof Cr.rr_mediaPlaybackRate && (kr = Cr.rr_mediaPlaybackRate);
        let Sr = !1;
        Sr = "boolean" === typeof Cr.rr_mediaMuted ? Cr.rr_mediaMuted : null !== pr.getAttribute("muted");
        let Rr = !1;
        Rr = "boolean" === typeof Cr.rr_mediaLoop ? Cr.rr_mediaLoop : null !== pr.getAttribute("loop");
        let Nr = 1;
        "number" === typeof Cr.rr_mediaVolume && (Nr = Cr.rr_mediaVolume);
        let yr = 0;
        "number" === typeof Cr.rr_mediaCurrentTime && (yr = Cr.rr_mediaCurrentTime), this.mediaMap.set(pr, {
          isPlaying: br,
          currentTimeAtLastInteraction: yr,
          lastInteractionTimeOffset: Lr,
          playbackRate: kr,
          volume: Nr,
          muted: Sr,
          loop: Rr
        }), this.syncTargetWithState(pr)
      }
      mediaMutation(rr) {
        let {
          target: Lr,
          timeOffset: tr,
          mutation: pr
        } = rr;
        this.mediaMap.set(Lr, this.getMediaStateFromMutation({
          target: Lr,
          timeOffset: tr,
          mutation: pr
        })), this.syncTargetWithState(Lr)
      }
      isSupportedMediaElement(rr) {
        return ["AUDIO", "VIDEO"].includes(rr.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Kk(rr, Lr) {
      if ("DIALOG" !== rr.nodeName || rr instanceof sK) return;
      const tr = rr,
        pr = tr.open,
        sr = pr && tr.matches("dialog:modal"),
        Kr = tr.getAttribute("rr_open_mode"),
        Cr = "string" === typeof(null == Lr ? void 0 : Lr.attributes.open) || "string" === typeof tr.getAttribute("open"),
        br = "modal" === Kr;
      pr && !(sr && "non-modal" === Kr || !sr && br) || (tr.isConnected ? (pr && tr.close(), Cr && (br ? tr.showModal() : tr.show())) : console.warn("dialog is not attached to the dom", tr))
    }

    function Ck(rr, Lr) {
      if ("DIALOG" !== rr.nodeName || rr instanceof sK) return;
      const tr = rr;
      tr.isConnected ? null === Lr.attributes.open && (tr.removeAttribute("open"), tr.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", tr)
    }
    const bk = function(rr) {
        return {
          all: rr = rr || new Map,
          on: function(Lr, tr) {
            var pr = rr.get(Lr);
            pr ? pr.push(tr) : rr.set(Lr, [tr])
          },
          off: function(Lr, tr) {
            var pr = rr.get(Lr);
            pr && (tr ? pr.splice(pr.indexOf(tr) >>> 0, 1) : rr.set(Lr, []))
          },
          emit: function(Lr, tr) {
            var pr = rr.get(Lr);
            pr && pr.slice().map((function(rr) {
              rr(tr)
            })), (pr = rr.get("*")) && pr.slice().map((function(rr) {
              rr(Lr, tr)
            }))
          }
        }
      },
      kk = "[replayer]",
      Sk = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Rk(rr) {
      return rr.type == iC.IncrementalSnapshot && (rr.data.source == nC.TouchMove || rr.data.source == nC.MouseInteraction && rr.data.type == DC.TouchStart)
    }
    class Nk {
      constructor(rr, Lr) {
        var tr = this;
        if (Kr(this, "wrapper"), Kr(this, "iframe"), Kr(this, "UNSAFE_replayCanvas", !1), Kr(this, "service"), Kr(this, "speedService"), Kr(this, "config"), Kr(this, "usingVirtualDom", !1), Kr(this, "virtualDom", new uK), Kr(this, "mouse"), Kr(this, "mouseTail", null), Kr(this, "tailPositions", []), Kr(this, "emitter", bk()), Kr(this, "nextUserInteractionEvent"), Kr(this, "legacy_missingNodeRetryMap", {}), Kr(this, "cache", zt()), Kr(this, "imageMap", new Map), Kr(this, "canvasEventMap", new Map), Kr(this, "mirror", ur()), Kr(this, "styleMirror", new uC), Kr(this, "mediaManager"), Kr(this, "firstFullSnapshot", null), Kr(this, "newDocumentQueue", []), Kr(this, "mousePos", null), Kr(this, "touchActive", null), Kr(this, "lastMouseDownEvent", null), Kr(this, "lastHoveredRootNode"), Kr(this, "lastSelectionData", null), Kr(this, "constructedStyleMutations", []), Kr(this, "adoptedStyleSheets", []), Kr(this, "handleResize", (rr => {
            this.iframe.style.display = "inherit";
            for (const Lr of [this.mouseTail, this.iframe]) Lr && (Lr.setAttribute("width", String(rr.width)), Lr.setAttribute("height", String(rr.height)))
          })), Kr(this, "applyEventsSynchronously", (rr => {
            for (const Lr of rr) {
              switch (Lr.type) {
                case iC.DomContentLoaded:
                case iC.Load:
                  continue;
                case iC.FullSnapshot:
                case iC.Meta:
                case iC.Plugin:
                case iC.IncrementalSnapshot:
              }
              this.getCastFn(Lr, !0)()
            }
          })), Kr(this, "getCastFn", (function(rr) {
            let Lr, pr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (rr.type) {
              case iC.DomContentLoaded:
              case iC.Load:
                break;
              case iC.Custom:
                Lr = () => {
                  tr.emitter.emit(PC.CustomEvent, rr)
                };
                break;
              case iC.Meta:
                Lr = () => tr.emitter.emit(PC.Resize, {
                  width: rr.data.width,
                  height: rr.data.height
                });
                break;
              case iC.FullSnapshot:
                Lr = () => {
                  var Lr;
                  if (tr.firstFullSnapshot) {
                    if (tr.firstFullSnapshot === rr) return void(tr.firstFullSnapshot = !0)
                  } else tr.firstFullSnapshot = !0;
                  tr.mediaManager.reset(), tr.styleMirror.reset(), tr.rebuildFullSnapshot(rr, pr), null == (Lr = tr.iframe.contentWindow) || Lr.scrollTo(rr.data.initialOffset)
                };
                break;
              case iC.IncrementalSnapshot:
                Lr = () => {
                  if (tr.applyIncremental(rr, pr), !pr && (rr === tr.nextUserInteractionEvent && (tr.nextUserInteractionEvent = null, tr.backToNormal()), tr.config.skipInactive && !tr.nextUserInteractionEvent)) {
                    for (const Lr of tr.service.state.context.events)
                      if (!(Lr.timestamp <= rr.timestamp) && tr.isUserInteraction(Lr)) {
                        Lr.delay - rr.delay > tr.config.inactivePeriodThreshold * tr.speedService.state.context.timer.speed && (tr.nextUserInteractionEvent = Lr);
                        break
                      } if (tr.nextUserInteractionEvent) {
                      const Lr = tr.nextUserInteractionEvent.delay - rr.delay,
                        pr = {
                          speed: Math.min(Math.round(Lr / 5e3), tr.config.maxSpeed)
                        };
                      tr.speedService.send({
                        type: "FAST_FORWARD",
                        payload: pr
                      }), tr.emitter.emit(PC.SkipStart, pr)
                    }
                  }
                }
            }
            return () => {
              Lr && Lr();
              for (const Lr of tr.config.plugins || []) Lr.handler && Lr.handler(rr, pr, {
                replayer: tr
              });
              tr.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: rr
                }
              });
              const sr = tr.service.state.context.events.length - 1;
              if (!tr.config.liveMode && rr === tr.service.state.context.events[sr]) {
                const Lr = () => {
                  sr < tr.service.state.context.events.length - 1 || (tr.backToNormal(), tr.service.send("END"), tr.emitter.emit(PC.Finish))
                };
                let pr = 50;
                rr.type === iC.IncrementalSnapshot && rr.data.source === nC.MouseMove && rr.data.positions.length && (pr += Math.max(0, -rr.data.positions[0].timeOffset)), setTimeout(Lr, pr)
              }
              tr.emitter.emit(PC.EventCast, rr)
            }
          })), !(null == Lr ? void 0 : Lr.liveMode) && rr.length < 2) throw new Error("Replayer need at least 2 events.");
        const pr = {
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
          mouseTail: Sk,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, pr, Lr), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(PC.Resize, this.handleResize), this.setupDom();
        for (const Kr of this.config.plugins || []) Kr.getMirror && Kr.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(PC.Flush, (() => {
          if (this.usingVirtualDom) {
            const tr = {
              mirror: this.mirror,
              applyCanvas: (rr, Lr, tr) => {
                pk({
                  event: rr,
                  mutation: Lr,
                  target: tr,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (rr, Lr) => {
                rr.source === nC.StyleSheetRule ? this.applyStyleSheetRule(rr, Lr) : rr.source === nC.StyleDeclaration && this.applyStyleDeclaration(rr, Lr)
              },
              afterAppend: (rr, Lr) => {
                for (const tr of this.config.plugins || []) tr.onBuild && tr.onBuild(rr, {
                  id: Lr,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              jK(this.iframe.contentDocument, this.virtualDom, tr, this.virtualDom.mirror)
            } catch (rr) {
              this.warn(rr)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const rr in this.legacy_missingNodeRetryMap) try {
                const Lr = this.legacy_missingNodeRetryMap[rr],
                  pr = cK(Lr.node, this.mirror, this.virtualDom.mirror);
                jK(pr, Lr.node, tr, this.virtualDom.mirror), Lr.node = pr
              } catch (Lr) {
                this.warn(Lr)
              }
            this.constructedStyleMutations.forEach((rr => {
              this.applyStyleSheetMutation(rr)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((rr => {
              this.applyAdoptedStyleSheet(rr)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [rr, Lr] = this.lastMouseDownEvent;
            rr.dispatchEvent(Lr)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(PC.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const sr = new Db([], {
          speed: this.config.speed
        });
        this.service = Vb({
          events: rr.map((rr => Lr && Lr.unpackFn ? Lr.unpackFn(rr) : rr)).sort(((rr, Lr) => rr.timestamp - Lr.timestamp)),
          timer: sr,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((rr => {
          this.emitter.emit(PC.StateChange, {
            player: rr
          })
        })), this.speedService = Qb(mb({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: sr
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
            setSpeed: (rr, Lr) => {
              "payload" in Lr && rr.timer.setSpeed(Lr.payload.speed)
            },
            recordSpeed: Ab({
              normalSpeed: rr => rr.timer.speed
            }),
            restoreSpeed: rr => {
              rr.timer.setSpeed(rr.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((rr => {
          this.emitter.emit(PC.StateChange, {
            speed: rr
          })
        })), this.mediaManager = new sk({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Cr = this.service.state.context.events.find((rr => rr.type === iC.Meta)),
          br = this.service.state.context.events.find((rr => rr.type === iC.FullSnapshot));
        if (Cr) {
          const {
            width: rr,
            height: Lr
          } = Cr.data;
          setTimeout((() => {
            this.emitter.emit(PC.Resize, {
              width: rr,
              height: Lr
            })
          }), 0)
        }
        br && setTimeout((() => {
          var rr;
          this.firstFullSnapshot || (this.firstFullSnapshot = br, this.rebuildFullSnapshot(br), null == (rr = this.iframe.contentWindow) || rr.scrollTo(br.data.initialOffset))
        }), 1), this.service.state.context.events.find(Rk) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(rr, Lr) {
        return this.emitter.on(rr, Lr), this
      }
      off(rr, Lr) {
        return this.emitter.off(rr, Lr), this
      }
      setConfig(rr) {
        Object.keys(rr).forEach((Lr => {
          rr[Lr], this.config[Lr] = rr[Lr]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof rr.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: rr.speed
          }
        }), "undefined" !== typeof rr.mouseTail && (!1 === rr.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const rr = this.service.state.context.events[0],
          Lr = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: rr.timestamp,
          endTime: Lr.timestamp,
          totalTime: Lr.timestamp - rr.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: rr,
          events: Lr
        } = this.service.state.context;
        return rr - Lr[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Lr, tr;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: rr
          }
        }), null == (tr = null == (Lr = this.iframe.contentDocument) ? void 0 : Lr.getElementsByTagName("html")[0]) || tr.classList.remove("rrweb-paused"), this.emitter.emit(PC.Start)
      }
      pause(rr) {
        var Lr, tr;
        void 0 === rr && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof rr && (this.play(rr), this.service.send({
          type: "PAUSE"
        })), null == (tr = null == (Lr = this.iframe.contentDocument) ? void 0 : Lr.getElementsByTagName("html")[0]) || tr.classList.add("rrweb-paused"), this.emitter.emit(PC.Pause)
      }
      resume() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(rr), this.emitter.emit(PC.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(PC.Destroy)
      }
      startLive(rr) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: rr
          }
        })
      }
      addEvent(rr) {
        const Lr = this.config.unpackFn ? this.config.unpackFn(rr) : rr;
        Rk(Lr) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Lr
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
        this.cache = zt()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(rr) {
          var Lr;
          if (!rr.root.isConnected) throw new Error(Ut);
          const tr = rr.root.ownerDocument.createElement("iframe");
          for (const [sr, Kr] of Object.entries(rr.iframeAttributes || {})) "sandbox" !== sr && tr.setAttribute(sr, Kr);
          tr.setAttribute("sandbox", "allow-same-origin"), rr.root.appendChild(tr);
          const pr = tr.contentDocument;
          if (!pr || !tr.contentWindow) throw null == (Lr = tr.parentNode) || Lr.removeChild(tr), new Error(Ut);
          return rp.add(pr), tr
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (nb(this.iframe.contentWindow, this.iframe.contentDocument), eC(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const tr = [],
          pr = new Set,
          sr = (Lr, sr) => {
            if ("DIALOG" === Lr.nodeName && pr.add(Lr), this.collectIframeAndAttachDocument(tr, Lr), this.mediaManager.isSupportedMediaElement(Lr)) {
              const {
                events: tr
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Lr, rr.timestamp - tr[0].timestamp, this.mirror)
            }
            for (const rr of this.config.plugins || []) rr.onBuild && rr.onBuild(Lr, {
              id: sr,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Kp(rr.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: sr,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), sr(this.iframe.contentDocument, rr.data.node.id);
        for (const {
            mutationInQueue: br,
            builtNode: kr
          }
          of tr) this.attachDocumentToIframe(br, kr), this.newDocumentQueue = this.newDocumentQueue.filter((rr => rr !== br));
        const {
          documentElement: Kr,
          head: Cr
        } = this.iframe.contentDocument;
        this.insertStyleRules(Kr, Cr), pr.forEach((rr => Kk(rr))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(PC.FullsnapshotRebuilded, rr), Lr || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(rr, Lr) {
        var tr;
        const pr = (sr = this.config.blockClass, [`.${sr} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var sr;
        if (this.config.pauseAnimation && pr.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), pr.length)
          if (this.usingVirtualDom) {
            const tr = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(tr, AK(tr, this.virtualDom.unserializedId)), rr.insertBefore(tr, Lr), tr.rules.push({
              source: nC.StyleSheetRule,
              adds: pr.map(((rr, Lr) => ({
                rule: rr,
                index: Lr
              })))
            })
          } else {
            const sr = document.createElement("style");
            rr.insertBefore(sr, Lr);
            for (let rr = 0; rr < pr.length; rr++) null == (tr = sr.sheet) || tr.insertRule(pr[rr], rr)
          }
      }
      attachDocumentToIframe(rr, Lr) {
        const tr = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          pr = [],
          sr = new Set,
          Kr = (rr, Kr) => {
            "DIALOG" === rr.nodeName && sr.add(rr), this.collectIframeAndAttachDocument(pr, rr);
            const Cr = tr.getMeta(rr);
            if ((null == Cr ? void 0 : Cr.type) === oC.Element && "HTML" === (null == Cr ? void 0 : Cr.tagName.toUpperCase())) {
              const {
                documentElement: rr,
                head: tr
              } = Lr.contentDocument;
              this.insertStyleRules(rr, tr)
            }
            if (!this.usingVirtualDom)
              for (const Lr of this.config.plugins || []) Lr.onBuild && Lr.onBuild(rr, {
                id: Kr,
                replayer: this
              })
          };
        sp(rr.node, {
          doc: Lr.contentDocument,
          mirror: tr,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Kr,
          cache: this.cache
        }), Kr(Lr.contentDocument, rr.node.id);
        for (const {
            mutationInQueue: Cr,
            builtNode: br
          }
          of pr) this.attachDocumentToIframe(Cr, br), this.newDocumentQueue = this.newDocumentQueue.filter((rr => rr !== Cr));
        sr.forEach((rr => Kk(rr)))
      }
      collectIframeAndAttachDocument(rr, Lr) {
        if (wC(Lr, this.mirror)) {
          const tr = this.newDocumentQueue.find((rr => rr.parentId === this.mirror.getId(Lr)));
          tr && rr.push({
            mutationInQueue: tr,
            builtNode: Lr
          })
        }
      }
      waitForStylesheetLoad() {
        var rr;
        const Lr = null == (rr = this.iframe.contentDocument) ? void 0 : rr.head;
        if (Lr) {
          const rr = new Set;
          let tr, pr = this.service.state;
          const sr = () => {
            pr = this.service.state
          };
          this.emitter.on(PC.Start, sr), this.emitter.on(PC.Pause, sr);
          const Kr = () => {
            this.emitter.off(PC.Start, sr), this.emitter.off(PC.Pause, sr)
          };
          Lr.querySelectorAll('link[rel="stylesheet"]').forEach((Lr => {
            Lr.sheet || (rr.add(Lr), Lr.addEventListener("load", (() => {
              rr.delete(Lr), 0 === rr.size && -1 !== tr && (pr.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(PC.LoadStylesheetEnd), tr && clearTimeout(tr), Kr())
            })))
          })), rr.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(PC.LoadStylesheetStart), tr = setTimeout((() => {
            pr.matches("playing") && this.play(this.getCurrentTime()), tr = -1, Kr()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const rr = [];
        for (const Lr of this.service.state.context.events)
          if (Lr.type === iC.IncrementalSnapshot && Lr.data.source === nC.CanvasMutation) {
            rr.push(this.deserializeAndPreloadCanvasEvents(Lr.data, Lr));
            ("commands" in Lr.data ? Lr.data.commands : [Lr.data]).forEach((rr => {
              this.preloadImages(rr, Lr)
            }))
          } return Promise.all(rr)
      }
      preloadImages(rr, Lr) {
        if ("drawImage" === rr.property && "string" === typeof rr.args[0] && !this.imageMap.has(Lr)) {
          const rr = document.createElement("canvas"),
            Lr = rr.getContext("2d"),
            tr = null == Lr ? void 0 : Lr.createImageData(rr.width, rr.height);
          null == Lr || Lr.putImageData(tr, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(rr, Lr) {
        if (!this.canvasEventMap.has(Lr)) {
          const tr = {
            isUnchanged: !0
          };
          if ("commands" in rr) {
            const pr = await Promise.all(rr.commands.map((async rr => {
              const Lr = await Promise.all(rr.args.map(rk(this.imageMap, null, tr)));
              return {
                ...rr,
                args: Lr
              }
            })));
            !1 === tr.isUnchanged && this.canvasEventMap.set(Lr, {
              ...rr,
              commands: pr
            })
          } else {
            const pr = await Promise.all(rr.args.map(rk(this.imageMap, null, tr)));
            !1 === tr.isUnchanged && this.canvasEventMap.set(Lr, {
              ...rr,
              args: pr
            })
          }
        }
      }
      applyIncremental(rr, Lr) {
        var tr, pr, sr;
        const {
          data: Kr
        } = rr;
        switch (Kr.source) {
          case nC.Mutation:
            try {
              this.applyMutation(Kr, Lr)
            } catch (Cr) {
              this.warn(`Exception in mutation ${Cr.message||Cr}`, Kr)
            }
            break;
          case nC.Drag:
          case nC.TouchMove:
          case nC.MouseMove:
            if (Lr) {
              const rr = Kr.positions[Kr.positions.length - 1];
              this.mousePos = {
                x: rr.x,
                y: rr.y,
                id: rr.id,
                debugData: Kr
              }
            } else Kr.positions.forEach((tr => {
              const pr = {
                doAction: () => {
                  this.moveAndHover(tr.x, tr.y, tr.id, Lr, Kr)
                },
                delay: tr.timeOffset + rr.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(pr)
            })), this.timer.addAction({
              doAction() {},
              delay: rr.delay - (null == (tr = Kr.positions[0]) ? void 0 : tr.timeOffset)
            });
            break;
          case nC.MouseInteraction: {
            if (-1 === Kr.id) break;
            const rr = new Event(Er(DC[Kr.type])),
              tr = this.mirror.cKr(Kr.id);
            if (!tr) return this.debugNodeNotFound(Kr, Kr.id);
            this.emitter.emit(PC.MouseInteraction, {
              type: Kr.type,
              target: tr
            });
            const {
              triggerFocus: pr
            } = this.config;
            switch (Kr.type) {
              case DC.Blur:
                "blur" in tr && tr.blur();
                break;
              case DC.Focus:
                pr && tr.focus && tr.focus({
                  preventScroll: !0
                });
                break;
              case DC.Click:
              case DC.TouchStart:
              case DC.TouchEnd:
              case DC.MouseDown:
              case DC.MouseUp:
                Lr ? (Kr.type === DC.TouchStart ? this.touchActive = !0 : Kr.type === DC.TouchEnd && (this.touchActive = !1), Kr.type === DC.MouseDown ? this.lastMouseDownEvent = [tr, rr] : Kr.type === DC.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Kr.x || 0,
                  y: Kr.y || 0,
                  id: Kr.id,
                  debugData: Kr
                }) : (Kr.type === DC.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Kr.x || 0, Kr.y || 0, Kr.id, Lr, Kr), Kr.type === DC.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Kr.type === DC.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Kr.type === DC.TouchEnd ? this.mouse.classList.remove("touch-active") : tr.dispatchEvent(rr));
                break;
              case DC.TouchCancel:
                Lr ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                tr.dispatchEvent(rr)
            }
            break
          }
          case nC.Scroll:
            if (-1 === Kr.id) break;
            if (this.usingVirtualDom) {
              const rr = this.virtualDom.mirror.cKr(Kr.id);
              if (!rr) return this.debugNodeNotFound(Kr, Kr.id);
              rr.scrollData = Kr;
              break
            }
            this.applyScroll(Kr, Lr);
            break;
          case nC.ViewportResize:
            this.emitter.emit(PC.Resize, {
              width: Kr.width,
              height: Kr.height
            });
            break;
          case nC.Input:
            if (-1 === Kr.id) break;
            if (this.usingVirtualDom) {
              const rr = this.virtualDom.mirror.cKr(Kr.id);
              if (!rr) return this.debugNodeNotFound(Kr, Kr.id);
              rr.inputData = Kr;
              break
            }
            this.applyInput(Kr);
            break;
          case nC.MediaInteraction: {
            const Lr = this.usingVirtualDom ? this.virtualDom.mirror.cKr(Kr.id) : this.mirror.cKr(Kr.id);
            if (!Lr) return this.debugNodeNotFound(Kr, Kr.id);
            const tr = Lr,
              {
                events: pr
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: tr,
              timeOffset: rr.timestamp - pr[0].timestamp,
              mutation: Kr
            });
            break
          }
          case nC.StyleSheetRule:
          case nC.StyleDeclaration:
            this.usingVirtualDom ? Kr.styleId ? this.constructedStyleMutations.push(Kr) : Kr.id && (null == (pr = this.virtualDom.mirror.cKr(Kr.id)) || pr.rules.push(Kr)) : this.applyStyleSheetMutation(Kr);
            break;
          case nC.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Lr = this.virtualDom.mirror.cKr(Kr.id);
              if (!Lr) return this.debugNodeNotFound(Kr, Kr.id);
              Lr.canvasMutations.push({
                event: rr,
                mutation: Kr
              })
            } else {
              const Lr = this.mirror.cKr(Kr.id);
              if (!Lr) return this.debugNodeNotFound(Kr, Kr.id);
              pk({
                event: rr,
                mutation: Kr,
                target: Lr,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case nC.Font:
            try {
              const rr = new FontFace(Kr.family, Kr.buffer ? new Uint8Array(JSON.parse(Kr.fontSource)) : Kr.fontSource, Kr.descriptors);
              null == (sr = this.iframe.contentDocument) || sr.fonts.add(rr)
            } catch (Cr) {
              this.warn(Cr)
            }
            break;
          case nC.Selection:
            if (Lr) {
              this.lastSelectionData = Kr;
              break
            }
            this.applySelection(Kr);
            break;
          case nC.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Kr) : this.applyAdoptedStyleSheet(Kr)
        }
      }
      applyMutation(rr, Lr) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Lr && (this.usingVirtualDom = !0, oK(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const kr in this.legacy_missingNodeRetryMap) try {
            const rr = this.legacy_missingNodeRetryMap[kr],
              Lr = PK(rr.node, this.virtualDom, this.mirror);
            Lr && (rr.node = Lr)
          } catch (br) {
            this.warn(br)
          }
        const tr = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        rr.removes = rr.removes.filter((Lr => !!tr.cKr(Lr.id) || (this.warnNodeNotFound(rr, Lr.id), !1))), rr.removes.forEach((Lr => {
          var pr;
          const sr = tr.cKr(Lr.id);
          if (!sr) return;
          let Kr = tr.cKr(Lr.parentId);
          if (!Kr) return this.warnNodeNotFound(rr, Lr.parentId);
          if (Lr.isShadow && gC(Kr) && (Kr = Kr.shadowRoot), tr.removeNodeFromMap(sr), Kr) try {
            Kr.removeChild(sr), this.usingVirtualDom && "#text" === sr.nodeName && "STYLE" === Kr.nodeName && (null == (pr = Kr.rules) ? void 0 : pr.length) > 0 && (Kr.rules = [])
          } catch (br) {
            if (!(br instanceof DOMException)) throw br;
            this.warn("parent could not remove child in mutation", Kr, sr, rr)
          }
        }));
        const pr = {
            ...this.legacy_missingNodeRetryMap
          },
          sr = [],
          Kr = rr => {
            var Lr, Kr;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Cr = tr.cKr(rr.parentId);
            if (!Cr) return rr.node.type === oC.Document ? this.newDocumentQueue.push(rr) : sr.push(rr);
            rr.node.isShadow && (gC(Cr) || Cr.attachShadow({
              mode: "open"
            }), Cr = Cr.shadowRoot);
            let br = null,
              kr = null;
            if (rr.previousId && (br = tr.cKr(rr.previousId)), rr.nextId && (kr = tr.cKr(rr.nextId)), (rr => {
                let Lr = null;
                return rr.nextId && (Lr = tr.cKr(rr.nextId)), null !== rr.nextId && void 0 !== rr.nextId && -1 !== rr.nextId && !Lr
              })(rr)) return sr.push(rr);
            if (rr.node.rootId && !tr.cKr(rr.node.rootId)) return;
            const Sr = rr.node.rootId ? tr.cKr(rr.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (wC(Cr, tr)) return void this.attachDocumentToIframe(rr, Cr);
            const Rr = (rr, Lr) => {
                if (!this.usingVirtualDom) {
                  Kk(rr);
                  for (const tr of this.config.plugins || []) tr.onBuild && tr.onBuild(rr, {
                    id: Lr,
                    replayer: this
                  })
                }
              },
              Nr = sp(rr.node, {
                doc: Sr,
                mirror: tr,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Rr
              });
            if (-1 === rr.previousId || -1 === rr.nextId) return void(pr[rr.node.id] = {
              node: Nr,
              mutation: rr
            });
            const yr = tr.getMeta(Cr);
            if (yr && yr.type === oC.Element && rr.node.type === oC.Text) {
              const rr = Array.isArray(Cr.childNodes) ? Cr.childNodes : Array.from(Cr.childNodes);
              if ("textarea" === yr.tagName)
                for (const Lr of rr) Lr.nodeType === Cr.TEXT_NODE && Cr.removeChild(Lr);
              else if ("style" === yr.tagName && 1 === rr.length)
                for (const Lr of rr) Lr.nodeType !== Cr.TEXT_NODE || tr.hasNode(Lr) || (Nr.textContent = Lr.textContent, Cr.removeChild(Lr))
            } else if ((null == yr ? void 0 : yr.type) === oC.Document) {
              const tr = Cr;
              rr.node.type === oC.DocumentType && (null == (Lr = tr.childNodes[0]) ? void 0 : Lr.nodeType) === Node.DOCUMENT_TYPE_NODE && tr.removeChild(tr.childNodes[0]), "HTML" === Nr.nodeName && tr.documentElement && tr.removeChild(tr.documentElement)
            }
            if (br && br.nextSibling && br.nextSibling.parentNode ? Cr.insertBefore(Nr, br.nextSibling) : kr && kr.parentNode ? Cr.contains(kr) ? Cr.insertBefore(Nr, kr) : Cr.insertBefore(Nr, null) : Cr.appendChild(Nr), Rr(Nr, rr.node.id), this.usingVirtualDom && "#text" === Nr.nodeName && "STYLE" === Cr.nodeName && (null == (Kr = Cr.rules) ? void 0 : Kr.length) > 0 && (Cr.rules = []), wC(Nr, this.mirror)) {
              const rr = this.mirror.getId(Nr),
                Lr = this.newDocumentQueue.find((Lr => Lr.parentId === rr));
              Lr && (this.attachDocumentToIframe(Lr, Nr), this.newDocumentQueue = this.newDocumentQueue.filter((rr => rr !== Lr)))
            }(rr.previousId || rr.nextId) && this.legacy_resolveMissingNode(pr, Cr, Nr, rr)
          };
        rr.adds.forEach((rr => {
          Kr(rr)
        }));
        const Cr = Date.now();
        for (; sr.length;) {
          const rr = ZC(sr);
          if (sr.length = 0, Date.now() - Cr > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", rr);
            break
          }
          for (const Lr of rr) {
            tr.cKr(Lr.value.parentId) ? vC(Lr, (rr => {
              Kr(rr)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Lr)
          }
        }
        Object.keys(pr).length && Object.assign(this.legacy_missingNodeRetryMap, pr), fC(rr.texts).forEach((Lr => {
          var pr;
          const sr = tr.cKr(Lr.id);
          if (!sr) {
            if (rr.removes.find((rr => rr.id === Lr.id))) return;
            return this.warnNodeNotFound(rr, Lr.id)
          }
          const Kr = sr.parentElement;
          if (Lr.value && Kr && "STYLE" === Kr.tagName ? sr.textContent = Vt(Lr.value, this.cache) : sr.textContent = Lr.value, this.usingVirtualDom) {
            const rr = sr.parentNode;
            (null == (pr = null == rr ? void 0 : rr.rules) ? void 0 : pr.length) > 0 && (rr.rules = [])
          }
        })), rr.attributes.forEach((Lr => {
          var pr;
          const sr = tr.cKr(Lr.id);
          if (!sr) {
            if (rr.removes.find((rr => rr.id === Lr.id))) return;
            return this.warnNodeNotFound(rr, Lr.id)
          }
          for (const rr in Lr.attributes)
            if ("string" === typeof rr) {
              const Cr = Lr.attributes[rr];
              if (null === Cr) sr.removeAttribute(rr), "open" === rr && Ck(sr, Lr);
              else if ("string" === typeof Cr) try {
                if ("_cssText" === rr && ("LINK" === sr.nodeName || "STYLE" === sr.nodeName)) try {
                  const rr = tr.getMeta(sr),
                    pr = sp({
                      ...rr,
                      attributes: {
                        ...rr.attributes,
                        ...Lr.attributes
                      }
                    }, {
                      doc: sr.ownerDocument,
                      mirror: tr,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(rr.attributes, Lr.attributes);
                  const Kr = sr.nextSibling,
                    Cr = sr.parentNode;
                  if (pr && Cr) {
                    Cr.removeChild(sr), Cr.insertBefore(pr, Kr), tr.replace(Lr.id, pr);
                    break
                  }
                } catch (Kr) {}
                if ("value" === rr && "TEXTAREA" === sr.nodeName) {
                  const rr = sr;
                  rr.childNodes.forEach((Lr => rr.removeChild(Lr)));
                  const Lr = null == (pr = sr.ownerDocument) ? void 0 : pr.createTextNode(Cr);
                  Lr && rr.appendChild(Lr)
                } else sr.setAttribute(rr, Cr);
                "rr_open_mode" === rr && "DIALOG" === sr.nodeName && Kk(sr, Lr)
              } catch (br) {
                this.warn("An error occurred may due to the checkout feature.", br)
              } else if ("style" === rr) {
                const rr = Cr,
                  Lr = sr;
                for (const tr in rr)
                  if (!1 === rr[tr]) Lr.style.removeProperty(tr);
                  else if (rr[tr] instanceof Array) {
                  const pr = rr[tr];
                  Lr.style.setProperty(tr, pr[0], pr[1])
                } else {
                  const pr = rr[tr];
                  Lr.style.setProperty(tr, pr)
                }
              }
            }
        }))
      }
      applyScroll(rr, Lr) {
        var tr, pr;
        const sr = this.mirror.cKr(rr.id);
        if (!sr) return this.debugNodeNotFound(rr, rr.id);
        const Kr = this.mirror.getMeta(sr);
        if (sr === this.iframe.contentDocument) null == (tr = this.iframe.contentWindow) || tr.scrollTo({
          top: rr.y,
          left: rr.x,
          behavior: Lr ? "auto" : "smooth"
        });
        else if ((null == Kr ? void 0 : Kr.type) === oC.Document) null == (pr = sr.defaultView) || pr.scrollTo({
          top: rr.y,
          left: rr.x,
          behavior: Lr ? "auto" : "smooth"
        });
        else try {
          sr.scrollTo({
            top: rr.y,
            left: rr.x,
            behavior: Lr ? "auto" : "smooth"
          })
        } catch (Cr) {}
      }
      applyInput(rr) {
        const Lr = this.mirror.cKr(rr.id);
        if (!Lr) return this.debugNodeNotFound(rr, rr.id);
        try {
          Lr.checked = rr.isChecked, Lr.value = rr.text
        } catch (tr) {}
      }
      applySelection(rr) {
        try {
          const Lr = new Set,
            tr = rr.Ye.map((rr => {
              let {
                start: tr,
                startOffset: pr,
                end: sr,
                endOffset: Kr
              } = rr;
              const Cr = this.mirror.cKr(tr),
                br = this.mirror.cKr(sr);
              if (!Cr || !br) return;
              const kr = new Range;
              kr.setStart(Cr, pr), kr.setEnd(br, Kr);
              const Sr = Cr.ownerDocument,
                Rr = null == Sr ? void 0 : Sr.getSelection();
              return Rr && Lr.add(Rr), {
                range: kr,
                selection: Rr
              }
            }));
          Lr.forEach((rr => rr.removeAllRanges())), tr.forEach((rr => {
            var Lr;
            return rr && (null == (Lr = rr.selection) ? void 0 : Lr.addRange(rr.range))
          }))
        } catch (Lr) {}
      }
      applyStyleSheetMutation(rr) {
        var Lr;
        let tr = null;
        rr.styleId ? tr = this.styleMirror.getStyle(rr.styleId) : rr.id && (tr = (null == (Lr = this.mirror.cKr(rr.id)) ? void 0 : Lr.sheet) || null), tr && (rr.source === nC.StyleSheetRule ? this.applyStyleSheetRule(rr, tr) : rr.source === nC.StyleDeclaration && this.applyStyleDeclaration(rr, tr))
      }
      applyStyleSheetRule(rr, Lr) {
        var tr, pr, sr, Kr;
        if (null == (tr = rr.adds) || tr.forEach((rr => {
            let {
              rule: tr,
              index: pr
            } = rr;
            try {
              if (Array.isArray(pr)) {
                const {
                  positions: rr,
                  index: sr
                } = lC(pr), Kr = cC(Lr.cssRules, rr);
                null == Kr || Kr.insertRule(tr, sr)
              } else {
                const rr = void 0 === pr ? void 0 : Math.min(pr, Lr.cssRules.length);
                null == Lr || Lr.insertRule(tr, rr)
              }
            } catch (sr) {}
          })), null == (pr = rr.removes) || pr.forEach((rr => {
            let {
              index: tr
            } = rr;
            try {
              if (Array.isArray(tr)) {
                const {
                  positions: rr,
                  index: pr
                } = lC(tr), sr = cC(Lr.cssRules, rr);
                null == sr || sr.deleteRule(pr || 0)
              } else null == Lr || Lr.deleteRule(tr)
            } catch (pr) {}
          })), "string" === typeof rr.replace) try {
          null == (sr = Lr.replace) || sr.call(Lr, rr.replace)
        } catch (Cr) {}
        if ("string" === typeof rr.replaceSync) try {
          null == (Kr = Lr.replaceSync) || Kr.call(Lr, rr.replaceSync)
        } catch (Cr) {}
      }
      applyStyleDeclaration(rr, Lr) {
        if (rr.set) {
          const tr = cC(Lr.rules, rr.index);
          (null == tr ? void 0 : tr.style) && tr.style.setProperty(rr.set.property, rr.set.value, rr.set.priority)
        }
        if (rr.remove) {
          const tr = cC(Lr.rules, rr.index);
          (null == tr ? void 0 : tr.style) && tr.style.removeProperty(rr.remove.property)
        }
      }
      applyAdoptedStyleSheet(rr) {
        var Lr;
        const tr = this.mirror.cKr(rr.id);
        if (!tr) return;
        null == (Lr = rr.styles) || Lr.forEach((rr => {
          var Lr;
          let pr = null,
            sr = null;
          if (gC(tr) ? sr = (null == (Lr = tr.ownerDocument) ? void 0 : Lr.defaultView) || null : "#document" === tr.nodeName && (sr = tr.defaultView), sr) try {
            pr = new sr.CSSStyleSheet, this.styleMirror.add(pr, rr.styleId), this.applyStyleSheetRule({
              source: nC.StyleSheetRule,
              adds: rr.rules
            }, pr)
          } catch (Kr) {}
        }));
        let pr = 0;
        const sr = (rr, Lr) => {
          const tr = Lr.map((rr => this.styleMirror.getStyle(rr))).filter((rr => null !== rr));
          gC(rr) ? rr.shadowRoot.adoptedStyleSheets = tr : "#document" === rr.nodeName && (rr.adoptedStyleSheets = tr), tr.length !== Lr.length && pr < 10 && (setTimeout((() => sr(rr, Lr)), 0 + 100 * pr), pr++)
        };
        sr(tr, rr.styleIds)
      }
      legacy_resolveMissingNode(rr, Lr, tr, pr) {
        const {
          previousId: sr,
          nextId: Kr
        } = pr, Cr = sr && rr[sr], br = Kr && rr[Kr];
        if (Cr) {
          const {
            node: pr,
            mutation: sr
          } = Cr;
          Lr.insertBefore(pr, tr), delete rr[sr.node.id], delete this.legacy_missingNodeRetryMap[sr.node.id], (sr.previousId || sr.nextId) && this.legacy_resolveMissingNode(rr, Lr, pr, sr)
        }
        if (br) {
          const {
            node: pr,
            mutation: sr
          } = br;
          Lr.insertBefore(pr, tr.nextSibling), delete rr[sr.node.id], delete this.legacy_missingNodeRetryMap[sr.node.id], (sr.previousId || sr.nextId) && this.legacy_resolveMissingNode(rr, Lr, pr, sr)
        }
      }
      moveAndHover(rr, Lr, tr, pr, sr) {
        const Kr = this.mirror.cKr(tr);
        if (!Kr) return this.debugNodeNotFound(sr, tr);
        const Cr = jC(Kr, this.iframe),
          br = rr * Cr.absoluteScale + Cr.x,
          kr = Lr * Cr.absoluteScale + Cr.y;
        this.mouse.style.left = `${br}px`, this.mouse.style.top = `${kr}px`, pr || this.drawMouseTail({
          x: br,
          y: kr
        }), this.hoverElements(Kr)
      }
      drawMouseTail(rr) {
        if (!this.mouseTail) return;
        const {
          lineCap: Lr,
          lineWidth: tr,
          strokeStyle: pr,
          duration: sr
        } = !0 === this.config.mouseTail ? Sk : Object.assign({}, Sk, this.config.mouseTail), Kr = () => {
          if (!this.mouseTail) return;
          const rr = this.mouseTail.getContext("2d");
          rr && this.tailPositions.length && (rr.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), rr.beginPath(), rr.lineWidth = tr, rr.lineCap = Lr, rr.strokeStyle = pr, rr.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Lr => rr.lineTo(Lr.x, Lr.y))), rr.stroke())
        };
        this.tailPositions.push(rr), Kr(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Lr => Lr !== rr)), Kr()
        }), sr / this.speedService.state.context.timer.speed)
      }
      hoverElements(rr) {
        var Lr;
        null == (Lr = this.lastHoveredRootNode || this.iframe.contentDocument) || Lr.querySelectorAll(".\\:hover").forEach((rr => {
          rr.classList.remove(":hover")
        })), this.lastHoveredRootNode = rr.getRootNode();
        let tr = rr;
        for (; tr;) tr.classList && tr.classList.add(":hover"), tr = tr.parentElement
      }
      isUserInteraction(rr) {
        return rr.type === iC.IncrementalSnapshot && (rr.data.source > nC.Mutation && rr.data.source <= nC.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(PC.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(rr, Lr) {
        this.warn(`Node with id '${Lr}' not found. `, rr)
      }
      warnCanvasMutationFailed(rr, Lr) {
        this.warn("Has error on canvas update", Lr, "canvas mutation:", rr)
      }
      debugNodeNotFound(rr, Lr) {
        this.debug(`Node with id '${Lr}' not found. `, rr)
      }
      warn() {
        if (this.config.showWarning) {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          this.config.logger.warn(kk, ...Lr)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          this.config.logger.log(kk, ...Lr)
        }
      }
    }
    const {
      addCustomEvent: yk
    } = ib, {
      freezePage: qk
    } = ib, {
      takeFullSnapshot: Bk
    } = ib
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);