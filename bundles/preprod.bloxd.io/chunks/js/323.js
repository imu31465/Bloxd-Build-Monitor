/*! For license information please see wzxp2c.323.4202e79c.chunk.js.LICENSE.txt */
export const id = 323;
export const ids = [323];
export const modules = {
  42826: (pp, op, gp) => {
    gp.d(op, {
      c: () => kO,
      g: () => MO,
      h: () => nO,
      j: () => Ia
    });
    var Zp, Tp = Object.defineProperty,
      zp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Tp(pp, op, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gp
      }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
      Op = Object.defineProperty,
      Dp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Op(pp, op, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gp
      }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
      ap = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(ap || {});
    const Bp = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Ip = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      lp = {},
      bp = {};

    function jp(pp) {
      if (lp[pp]) return lp[pp];
      const op = globalThis[pp],
        gp = op.prototype,
        Zp = pp in Bp ? Bp[pp] : void 0,
        Tp = Boolean(Zp && Zp.every((pp => {
          var op, Zp;
          return Boolean(null == (Zp = null == (op = Object.getOwnPropertyDescriptor(gp, pp)) ? void 0 : op.get) ? void 0 : Zp.toString().includes("[native code]"))
        }))),
        zp = pp in Ip ? Ip[pp] : void 0,
        Op = Boolean(zp && zp.every((pp => {
          var op;
          return "function" === typeof gp[pp] && (null == (op = gp[pp]) ? void 0 : op.toString().includes("[native code]"))
        })));
      if (Tp && Op && !globalThis.Zone) return lp[pp] = op.prototype, op.prototype;
      try {
        const Zp = document.createElement("iframe");
        Zp.style.display = "none", document.body.appendChild(Zp);
        const Tp = Zp.contentWindow;
        if (!Tp) return op.prototype;
        const zp = Tp[pp].prototype;
        if (!zp) return Zp.remove(), gp;
        const Op = navigator.userAgent;
        return Op.includes("Safari") && !Op.includes("Chrome") ? (Zp.classList.add("rr-block"), Zp.setAttribute("__rrwebUntaintedMutationObserver", ""), bp[pp] = () => Zp.remove()) : Zp.remove(), lp[pp] = zp
      } catch {
        return gp
      }
    }
    const qp = {};

    function Cp(pp, op, gp) {
      var Zp, Tp;
      const zp = null == (Zp = qp[pp]) ? void 0 : Zp[gp];
      if (zp) return zp.call(op);
      const Op = jp(pp),
        Dp = null == (Tp = Object.getOwnPropertyDescriptor(Op, gp)) ? void 0 : Tp.get;
      return Dp ? ((qp[pp] || (qp[pp] = {}))[gp] = Dp, Dp.call(op)) : op[gp]
    }
    const ip = {};

    function Up(pp, op, gp) {
      const Zp = `${pp}.${String(gp)}`;
      if (ip[Zp]) return ip[Zp].bind(op);
      const Tp = jp(pp)[gp];
      return "function" !== typeof Tp ? op[gp] : (ip[Zp] = Tp, Tp.bind(op))
    }
    let rp = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (rp = () => (new Date).getTime());
    const dp = {
      ownerDocument: function(pp) {
        return Cp("Node", pp, "ownerDocument")
      },
      childNodes: function(pp) {
        return Cp("Node", pp, "childNodes")
      },
      parentNode: function(pp) {
        return Cp("Node", pp, "parentNode")
      },
      parentElement: function(pp) {
        return Cp("Node", pp, "parentElement")
      },
      textContent: function(pp) {
        return Cp("Node", pp, "textContent")
      },
      firstChild: function(pp) {
        return Cp("Node", pp, "firstChild")
      },
      lastChild: function(pp) {
        return Cp("Node", pp, "lastChild")
      },
      nextSibling: function(pp) {
        return Cp("Node", pp, "nextSibling")
      },
      previousSibling: function(pp) {
        return Cp("Node", pp, "previousSibling")
      },
      contains: function(pp, op) {
        return Up("Node", pp, "contains")(op)
      },
      getRootNode: function(pp) {
        return Up("Node", pp, "getRootNode")()
      },
      host: function(pp) {
        return pp && "host" in pp ? Cp("ShadowRoot", pp, "host") : null
      },
      styleSheets: function(pp) {
        return pp.styleSheets
      },
      shadowRoot: function(pp) {
        return pp && "shadowRoot" in pp ? Cp("Element", pp, "shadowRoot") : null
      },
      querySelector: function(pp, op) {
        return Cp("Element", pp, "querySelector")(op)
      },
      querySelectorAll: function(pp, op) {
        return Cp("Element", pp, "querySelectorAll")(op)
      },
      nowTimestamp: rp,
      mutationObserverCtor: function() {
        return [jp("MutationObserver").constructor, bp.MutationObserver ?? (() => {})]
      },
      patch: function(pp, op, gp) {
        try {
          if (!(op in pp)) return () => {};
          const Zp = pp[op],
            Tp = gp(Zp);
          return "function" === typeof Tp && (Tp.prototype = Tp.prototype || {}, Object.defineProperties(Tp, {
            __rrweb_original__: {
              enumerable: !1,
              value: Zp
            }
          })), pp[op] = Tp, () => {
            pp[op] = Zp
          }
        } catch {
          return () => {}
        }
      }
    };

    function Vp(pp) {
      return pp.nodeType === pp.ELEMENT_NODE
    }

    function vp(pp) {
      const op = pp && "host" in pp && "mode" in pp && dp.host(pp) || null;
      return Boolean(op && "shadowRoot" in op && dp.shadowRoot(op) === pp)
    }

    function Sp(pp) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(pp)
    }

    function Rp(pp) {
      try {
        const gp = pp.rules || pp.cssRules;
        if (!gp) return null;
        let Zp = pp.href;
        !Zp && pp.ownerNode && (Zp = pp.ownerNode.baseURI);
        const Tp = Array.from(gp, (pp => Fp(pp, Zp))).join("");
        return (op = Tp).includes(" background-clip: text;") && !op.includes(" -webkit-background-clip: text;") && (op = op.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), op
      } catch (gp) {
        return null
      }
      var op
    }

    function Fp(pp, op) {
      if (function(pp) {
          return "styleSheet" in pp
        }(pp)) {
        let op;
        try {
          op = Rp(pp.styleSheet) || function(pp) {
            const {
              cssText: op
            } = pp;
            if (op.split('"').length < 3) return op;
            const gp = ["@import", `url(${JSON.stringify(pp.href)})`];
            return "" === pp.layerName ? gp.push("layer") : pp.layerName && gp.push(`layer(${pp.layerName})`), pp.supportsText && gp.push(`supports(${pp.supportsText})`), pp.media.length && gp.push(pp.media.mediaText), gp.join(" ") + ";"
          }(pp)
        } catch (gp) {
          op = pp.cssText
        }
        return pp.styleSheet.href ? cp(op, pp.styleSheet.href) : op
      } {
        let gp = pp.cssText;
        return function(pp) {
          return "selectorText" in pp
        }(pp) && pp.selectorText.includes(":") && (gp = function(pp) {
          const op = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return pp.replace(op, "$1\\$2")
        }(gp)), op ? cp(gp, op) : gp
      }
    }
    class Ap {
      constructor() {
        Dp(this, "idNodeMap", new Map), Dp(this, "nodeMetaMap", new WeakMap)
      }
      getId(pp) {
        var op;
        if (!pp) return -1;
        return (null == (op = this.getMeta(pp)) ? void 0 : op.id) ?? -1
      }
      iG(pp) {
        return this.idNodeMap.get(pp) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(pp) {
        return this.nodeMetaMap.get(pp) || null
      }
      removeNodeFromMap(pp) {
        const op = this.getId(pp);
        this.idNodeMap.delete(op), pp.childNodes && pp.childNodes.forEach((pp => this.removeNodeFromMap(pp)))
      }
      has(pp) {
        return this.idNodeMap.has(pp)
      }
      hasNode(pp) {
        return this.nodeMetaMap.has(pp)
      }
      add(pp, op) {
        const gp = op.id;
        this.idNodeMap.set(gp, pp), this.nodeMetaMap.set(pp, op)
      }
      replace(pp, op) {
        const gp = this.iG(pp);
        if (gp) {
          const pp = this.nodeMetaMap.get(gp);
          pp && this.nodeMetaMap.set(op, pp)
        }
        this.idNodeMap.set(pp, op)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function yp() {
      return new Ap
    }

    function sp(pp) {
      let {
        element: op,
        maskInputOptions: gp,
        tagName: Zp,
        type: Tp,
        value: zp,
        maskInputFn: Op
      } = pp, Dp = zp || "";
      const ap = Tp && Jp(Tp);
      return (gp[Zp.toLowerCase()] || ap && gp[ap]) && (Dp = Op ? Op(Dp, op) : "*".repeat(Dp.length)), Dp
    }

    function Jp(pp) {
      return pp.toLowerCase()
    }
    const Lp = "__rrweb_original__";

    function kp(pp) {
      const op = pp.type;
      return pp.hasAttribute("data-rr-is-password") ? "password" : op ? Jp(op) : null
    }

    function Mp(pp, op) {
      let gp;
      try {
        gp = new URL(pp, op ?? window.location.href)
      } catch (Tp) {
        return null
      }
      const Zp = gp.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Zp ? void 0 : Zp[1]) ?? null
    }
    const np = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Xp = /^(?:[a-z+]+:)?\/\//i,
      mp = /^www\..*/i,
      Wp = /^(data:)([^,]*),(.*)/i;

    function cp(pp, op) {
      return (pp || "").replace(np, ((pp, gp, Zp, Tp, zp, Op) => {
        const Dp = Zp || zp || Op,
          ap = gp || Tp || "";
        if (!Dp) return pp;
        if (Xp.test(Dp) || mp.test(Dp)) return `url(${ap}${Dp}${ap})`;
        if (Wp.test(Dp)) return `url(${ap}${Dp}${ap})`;
        if ("/" === Dp[0]) return `url(${ap}${function(pp){let op="";return op=pp.indexOf("//")>-1?pp.split("/").slice(0,3).join("/"):pp.split("/")[0],op=op.split("?")[0],op}(op)+Dp}${ap})`;
        const Bp = Dp.split("#")[0],
          Ip = Dp.substring(Bp.length),
          lp = op.split("#")[0].split("/"),
          bp = Bp.split("/");
        lp.pop();
        for (const op of bp) "." !== op && (".." === op ? lp.pop() : lp.push(op));
        return `url(${ap}${lp.join("/")}${Ip}${ap})`
      }))
    }
    const Gp = "(?:/\\*[^*]*\\*/)|[\\s;]",
      wp = new RegExp(`${Gp}|\\b(0)px?`, "g"),
      Pp = new RegExp(Gp, "g");

    function Hp(pp) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? pp.replace(Pp, "") : pp.replace(wp, "$1")
    }

    function Yp(pp, op) {
      return function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = Array.from(op.childNodes),
          Tp = [];
        let zp = 0;
        if (Zp.length > 1 && pp && "string" === typeof pp) {
          let op = Hp(pp, gp);
          const Op = op.length / pp.length;
          for (let Dp = 1; Dp < Zp.length; Dp++)
            if (Zp[Dp].textContent && "string" === typeof Zp[Dp].textContent) {
              const ap = Hp(Zp[Dp].textContent, gp),
                Bp = 100;
              let Ip = 3;
              for (; Ip < ap.length && (ap[Ip].match(/[a-zA-Z0-9]/) || -1 !== ap.indexOf(ap.substring(0, Ip), 1)); Ip++);
              for (; Ip < ap.length; Ip++) {
                let lp = ap.substring(0, Ip),
                  bp = op.split(lp),
                  jp = -1;
                if (2 === bp.length) jp = bp[0].length;
                else if (bp.length > 2 && "" === bp[0] && "" !== Zp[Dp - 1].textContent) jp = op.indexOf(lp, 1);
                else if (1 === bp.length) {
                  if (lp = lp.substring(0, lp.length - 1), bp = op.split(lp), bp.length <= 1) return Tp.push(pp), Tp;
                  Ip = Bp + 1
                } else Ip === ap.length - 1 && (jp = op.indexOf(lp));
                if (bp.length >= 2 && Ip > Bp) {
                  const pp = Zp[Dp - 1].textContent;
                  if (pp && "string" === typeof pp) {
                    const gp = Hp(pp).length;
                    jp = op.indexOf(lp, gp)
                  } - 1 === jp && (jp = bp[0].length)
                }
                if (-1 !== jp) {
                  let Dp = Math.floor(jp / Op);
                  for (; Dp > 0 && Dp < pp.length;) {
                    if (zp += 1, zp > 50 * Zp.length) return Tp.push(pp), Tp;
                    const ap = Hp(pp.substring(0, Dp), gp);
                    if (ap.length === jp) {
                      Tp.push(pp.substring(0, Dp)), pp = pp.substring(Dp), op = op.substring(jp);
                      break
                    }
                    ap.length < jp ? Dp += Math.max(1, Math.floor((jp - ap.length) / Op)) : Dp -= Math.max(1, Math.floor((ap.length - jp) * Op))
                  }
                  break
                }
              }
            }
        }
        return Tp.push(pp), Tp
      }(pp, op).join("/* rr_split */")
    }
    let xp = 1;
    const Qp = new RegExp("[^a-z0-9-_:]");

    function Ep() {
      return xp++
    }
    let hp, tp;
    const ep = /^[^ \t\n\r\u000c]+/,
      fp = /^[, \t\n\r\u000c]+/;
    const Kp = new WeakMap;

    function Np(pp, op) {
      return op && "" !== op.trim() ? oo(pp, op) : op
    }

    function po(pp) {
      return Boolean("svg" === pp.tagName || pp.ownerSVGElement)
    }

    function oo(pp, op) {
      let gp = Kp.get(pp);
      if (gp || (gp = pp.createElement("a"), Kp.set(pp, gp)), op) {
        if (op.startsWith("blob:") || op.startsWith("data:")) return op
      } else op = "";
      return gp.setAttribute("href", op), gp.href
    }

    function go(pp, op, gp, Zp) {
      return Zp ? "src" === gp || "href" === gp && ("use" !== op || "#" !== Zp[0]) || "xlink:href" === gp && "#" !== Zp[0] || "background" === gp && ["table", "td", "th"].includes(op) ? Np(pp, Zp) : "srcset" === gp ? function(pp, op) {
        if ("" === op.trim()) return op;
        let gp = 0;

        function Zp(pp) {
          let Zp;
          const Tp = pp.exec(op.substring(gp));
          return Tp ? (Zp = Tp[0], gp += Zp.length, Zp) : ""
        }
        const Tp = [];
        for (; Zp(fp), !(gp >= op.length);) {
          let zp = Zp(ep);
          if ("," === zp.slice(-1)) zp = Np(pp, zp.substring(0, zp.length - 1)), Tp.push(zp);
          else {
            let Zp = "";
            zp = Np(pp, zp);
            let Op = !1;
            for (;;) {
              const pp = op.charAt(gp);
              if ("" === pp) {
                Tp.push((zp + Zp).trim());
                break
              }
              if (Op) ")" === pp && (Op = !1);
              else {
                if ("," === pp) {
                  gp += 1, Tp.push((zp + Zp).trim());
                  break
                }
                "(" === pp && (Op = !0)
              }
              Zp += pp, gp += 1
            }
          }
        }
        return Tp.join(", ")
      }(pp, Zp) : "style" === gp ? cp(Zp, oo(pp)) : "object" === op && "data" === gp ? Np(pp, Zp) : Zp : Zp
    }

    function Zo(pp, op, gp) {
      return ["video", "audio"].includes(pp) && "autoplay" === Jp(op)
    }

    function To(pp, op, gp) {
      if (!pp) return !1;
      if (pp.nodeType !== pp.ELEMENT_NODE) return !!gp && To(dp.parentNode(pp), op, gp);
      for (let Zp = pp.classList.length; Zp--;) {
        const gp = pp.classList[Zp];
        if (op.test(gp)) return !0
      }
      return !!gp && To(dp.parentNode(pp), op, gp)
    }

    function zo(pp, op, gp, Zp) {
      let Tp;
      if (Vp(pp)) {
        if (Tp = pp, !dp.childNodes(Tp).length) return !1
      } else {
        if (null === dp.parentElement(pp)) return !1;
        Tp = dp.parentElement(pp)
      }
      try {
        if ("string" === typeof op) {
          if (Zp) {
            if (Tp.closest(`.${op}`)) return !0
          } else if (Tp.classList.contains(op)) return !0
        } else if (To(Tp, op, Zp)) return !0;
        if (gp)
          if (Zp) {
            if (Tp.closest(gp)) return !0
          } else if (Tp.matches(gp)) return !0
      } catch (zp) {}
      return !1
    }

    function Oo(pp, op) {
      const {
        doc: gp,
        mirror: Zp,
        blockClass: Tp,
        blockSelector: zp,
        needsMask: Op,
        inlineStylesheet: Dp,
        maskInputOptions: Bp = {},
        maskTextFn: Ip,
        maskInputFn: lp,
        dataURLOptions: bp = {},
        inlineImages: jp,
        recordCanvas: qp,
        keepIframeSrcFn: Cp,
        newlyAddedElement: ip = !1,
        cssCaptured: Up = !1
      } = op, rp = function(pp, op) {
        if (!op.hasNode(pp)) return;
        const gp = op.getId(pp);
        return 1 === gp ? void 0 : gp
      }(gp, Zp);
      switch (pp.nodeType) {
        case pp.DOCUMENT_NODE:
          return "CSS1Compat" !== pp.compatMode ? {
            type: ap.Document,
            childNodes: [],
            compatMode: pp.compatMode
          } : {
            type: ap.Document,
            childNodes: []
          };
        case pp.DOCUMENT_TYPE_NODE:
          return {
            type: ap.DocumentType, name: pp.name, publicId: pp.publicId, systemId: pp.systemId, rootId: rp
          };
        case pp.ELEMENT_NODE:
          return function(pp, op) {
            const {
              doc: gp,
              blockClass: Zp,
              blockSelector: Tp,
              inlineStylesheet: zp,
              maskInputOptions: Op = {},
              maskInputFn: Dp,
              dataURLOptions: Bp = {},
              inlineImages: Ip,
              recordCanvas: lp,
              keepIframeSrcFn: bp,
              newlyAddedElement: jp = !1,
              rootId: qp
            } = op, Cp = function(pp, op, gp) {
              try {
                if ("string" === typeof op) {
                  if (pp.classList.contains(op)) return !0
                } else
                  for (let gp = pp.classList.length; gp--;) {
                    const Zp = pp.classList[gp];
                    if (op.test(Zp)) return !0
                  }
                if (gp) return pp.matches(gp)
              } catch (Zp) {}
              return !1
            }(pp, Zp, Tp), ip = function(pp) {
              if (pp instanceof HTMLFormElement) return "form";
              const op = Jp(pp.tagName);
              return Qp.test(op) ? "div" : op
            }(pp);
            let Up = {};
            const rp = pp.attributes.length;
            for (let ap = 0; ap < rp; ap++) {
              const op = pp.attributes[ap];
              Zo(ip, op.name, op.value) || (Up[op.name] = go(gp, ip, Jp(op.name), op.value))
            }
            if ("link" === ip && zp) {
              const op = Array.from(gp.styleSheets).find((op => op.href === pp.href));
              let Zp = null;
              op && (Zp = Rp(op)), Zp && (delete Up.rel, delete Up.href, Up._cssText = Zp)
            }
            if ("style" === ip && pp.sheet) {
              let op = Rp(pp.sheet);
              op && (pp.childNodes.length > 1 && (op = Yp(op, pp)), Up._cssText = op)
            }
            if (["input", "textarea", "select"].includes(ip)) {
              const op = pp.value,
                gp = pp.checked;
              "radio" !== Up.type && "checkbox" !== Up.type && "submit" !== Up.type && "button" !== Up.type && op ? Up.value = sp({
                element: pp,
                type: kp(pp),
                tagName: ip,
                value: op,
                maskInputOptions: Op,
                maskInputFn: Dp
              }) : gp && (Up.checked = gp)
            }
            "option" === ip && (pp.selected && !Op.select ? Up.selected = !0 : delete Up.selected);
            "dialog" === ip && pp.open && (Up.rr_open_mode = pp.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === ip && lp)
              if ("2d" === pp.__context)(function(pp) {
                const op = pp.getContext("2d");
                if (!op) return !0;
                for (let gp = 0; gp < pp.width; gp += 50)
                  for (let Zp = 0; Zp < pp.height; Zp += 50) {
                    const Tp = op.getImageData,
                      zp = Lp in Tp ? Tp[Lp] : Tp;
                    if (new Uint32Array(zp.call(op, gp, Zp, Math.min(50, pp.width - gp), Math.min(50, pp.height - Zp)).data.buffer).some((pp => 0 !== pp))) return !1
                  }
                return !0
              })(pp) || (Up.rr_dataURL = pp.toDataURL(Bp.type, Bp.quality));
              else if (!("__context" in pp)) {
              const op = pp.toDataURL(Bp.type, Bp.quality),
                Zp = gp.createElement("canvas");
              Zp.width = pp.width, Zp.height = pp.height;
              op !== Zp.toDataURL(Bp.type, Bp.quality) && (Up.rr_dataURL = op)
            }
            if ("img" === ip && Ip) {
              hp || (hp = gp.createElement("canvas"), tp = hp.getContext("2d"));
              const op = pp,
                Zp = op.currentSrc || op.getAttribute("src") || "<unknown-src>",
                Tp = op.crossOrigin,
                zp = () => {
                  op.removeEventListener("load", zp);
                  try {
                    hp.width = op.naturalWidth, hp.height = op.naturalHeight, tp.drawImage(op, 0, 0), Up.rr_dataURL = hp.toDataURL(Bp.type, Bp.quality)
                  } catch (pp) {
                    if ("anonymous" !== op.crossOrigin) return op.crossOrigin = "anonymous", void(op.complete && 0 !== op.naturalWidth ? zp() : op.addEventListener("load", zp));
                    console.warn(`Cannot inline img src=${Zp}! Error: ${pp}`)
                  }
                  "anonymous" === op.crossOrigin && (Tp ? Up.crossOrigin = Tp : op.removeAttribute("crossorigin"))
                };
              op.complete && 0 !== op.naturalWidth ? zp() : op.addEventListener("load", zp)
            }
            if (["audio", "video"].includes(ip)) {
              const op = Up;
              op.rr_mediaState = pp.paused ? "paused" : "played", op.rr_mediaCurrentTime = pp.currentTime, op.rr_mediaPlaybackRate = pp.playbackRate, op.rr_mediaMuted = pp.muted, op.rr_mediaLoop = pp.loop, op.rr_mediaVolume = pp.volume
            }
            jp || (pp.scrollLeft && (Up.rr_scrollLeft = pp.scrollLeft), pp.scrollTop && (Up.rr_scrollTop = pp.scrollTop));
            if (Cp) {
              const {
                width: op,
                height: gp
              } = pp.getBoundingClientRect();
              Up = {
                class: Up.class,
                rr_width: `${op}px`,
                rr_height: `${gp}px`
              }
            }
            "iframe" !== ip || bp(Up.src) || (pp.contentDocument || (Up.rr_src = Up.src), delete Up.src);
            let dp;
            try {
              customElements.get(ip) && (dp = !0)
            } catch (Vp) {}
            return {
              type: ap.Element,
              tagName: ip,
              attributes: Up,
              childNodes: [],
              isSVG: po(pp) || void 0,
              needBlock: Cp,
              rootId: qp,
              isCustom: dp
            }
          }(pp, {
            doc: gp,
            blockClass: Tp,
            blockSelector: zp,
            inlineStylesheet: Dp,
            maskInputOptions: Bp,
            maskInputFn: lp,
            dataURLOptions: bp,
            inlineImages: jp,
            recordCanvas: qp,
            keepIframeSrcFn: Cp,
            newlyAddedElement: ip,
            rootId: rp
          });
        case pp.TEXT_NODE:
          return function(pp, op) {
            const {
              needsMask: gp,
              maskTextFn: Zp,
              rootId: Tp,
              cssCaptured: zp
            } = op, Op = dp.parentNode(pp), Dp = Op && Op.tagName;
            let Bp = "";
            const Ip = "STYLE" === Dp || void 0,
              lp = "SCRIPT" === Dp || void 0;
            lp ? Bp = "SCRIPT_PLACEHOLDER" : zp || (Bp = dp.textContent(pp), Ip && Bp && (Bp = cp(Bp, oo(op.doc))));
            !Ip && !lp && Bp && gp && (Bp = Zp ? Zp(Bp, dp.parentElement(pp)) : Bp.replace(/[\S]/g, "*"));
            return {
              type: ap.Text,
              textContent: Bp || "",
              rootId: Tp
            }
          }(pp, {
            doc: gp,
            needsMask: Op,
            maskTextFn: Ip,
            rootId: rp,
            cssCaptured: Up
          });
        case pp.CDATA_SECTION_NODE:
          return {
            type: ap.CDATA, textContent: "", rootId: rp
          };
        case pp.COMMENT_NODE:
          return {
            type: ap.Comment, textContent: dp.textContent(pp) || "", rootId: rp
          };
        default:
          return !1
      }
    }

    function Do(pp) {
      return void 0 === pp || null === pp ? "" : pp.toLowerCase()
    }

    function ao(pp) {
      return !0 === pp || "all" === pp ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === pp,
        headMetaDescKeywords: "all" === pp,
        headTitleMutations: "all" === pp
      } : pp || {}
    }

    function Bo(pp, op) {
      const {
        doc: gp,
        mirror: Zp,
        blockClass: Tp,
        blockSelector: zp,
        maskTextClass: Op,
        maskTextSelector: Dp,
        skipChild: Bp = !1,
        inlineStylesheet: Ip = !0,
        maskInputOptions: lp = {},
        maskTextFn: bp,
        maskInputFn: jp,
        slimDOMOptions: qp,
        dataURLOptions: Cp = {},
        inlineImages: ip = !1,
        recordCanvas: Up = !1,
        onSerialize: rp,
        onIframeLoad: Rp,
        iframeLoadTimeout: Fp = 5e3,
        onStylesheetLoad: Ap,
        stylesheetLoadTimeout: yp = 5e3,
        keepIframeSrcFn: sp = () => !1,
        newlyAddedElement: Jp = !1,
        cssCaptured: Lp = !1
      } = op;
      let {
        needsMask: kp
      } = op, {
        preserveWhiteSpace: np = !0
      } = op;
      if (!kp) {
        kp = zo(pp, Op, Dp, void 0 === kp)
      }
      const Xp = Oo(pp, {
        doc: gp,
        mirror: Zp,
        blockClass: Tp,
        blockSelector: zp,
        needsMask: kp,
        inlineStylesheet: Ip,
        maskInputOptions: lp,
        maskTextFn: bp,
        maskInputFn: jp,
        dataURLOptions: Cp,
        inlineImages: ip,
        recordCanvas: Up,
        keepIframeSrcFn: sp,
        newlyAddedElement: Jp,
        cssCaptured: Lp
      });
      if (!Xp) return console.warn(pp, "not serialized"), null;
      let mp;
      mp = Zp.hasNode(pp) ? Zp.getId(pp) : function(pp, op) {
        if (op.comment && pp.type === ap.Comment) return !0;
        if (pp.type === ap.Element) {
          if (op.script && ("script" === pp.tagName || "link" === pp.tagName && ("preload" === pp.attributes.rel && "script" === pp.attributes.as || "modulepreload" === pp.attributes.rel) || "link" === pp.tagName && "prefetch" === pp.attributes.rel && "string" === typeof pp.attributes.href && "js" === Mp(pp.attributes.href))) return !0;
          if (op.headFavicon && ("link" === pp.tagName && "shortcut icon" === pp.attributes.rel || "meta" === pp.tagName && (Do(pp.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Do(pp.attributes.name) || "icon" === Do(pp.attributes.rel) || "apple-touch-icon" === Do(pp.attributes.rel) || "shortcut icon" === Do(pp.attributes.rel)))) return !0;
          if ("meta" === pp.tagName) {
            if (op.headMetaDescKeywords && Do(pp.attributes.name).match(/^description|keywords$/)) return !0;
            if (op.headMetaSocial && (Do(pp.attributes.property).match(/^(og|twitter|fb):/) || Do(pp.attributes.name).match(/^(og|twitter):/) || "pinterest" === Do(pp.attributes.name))) return !0;
            if (op.headMetaRobots && ("robots" === Do(pp.attributes.name) || "googlebot" === Do(pp.attributes.name) || "bingbot" === Do(pp.attributes.name))) return !0;
            if (op.headMetaHttpEquiv && void 0 !== pp.attributes["http-equiv"]) return !0;
            if (op.headMetaAuthorship && ("author" === Do(pp.attributes.name) || "generator" === Do(pp.attributes.name) || "framework" === Do(pp.attributes.name) || "publisher" === Do(pp.attributes.name) || "progid" === Do(pp.attributes.name) || Do(pp.attributes.property).match(/^article:/) || Do(pp.attributes.property).match(/^product:/))) return !0;
            if (op.headMetaVerification && ("google-site-verification" === Do(pp.attributes.name) || "yandex-verification" === Do(pp.attributes.name) || "csrf-token" === Do(pp.attributes.name) || "p:domain_verify" === Do(pp.attributes.name) || "verify-v1" === Do(pp.attributes.name) || "verification" === Do(pp.attributes.name) || "shopify-checkout-api-token" === Do(pp.attributes.name))) return !0
          }
        }
        return !1
      }(Xp, qp) || !np && Xp.type === ap.Text && !Xp.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ep();
      const Wp = Object.assign(Xp, {
        id: mp
      });
      if (Zp.add(pp, Wp), -2 === mp) return null;
      rp && rp(pp);
      let cp = !Bp;
      if (Wp.type === ap.Element) {
        cp = cp && !Wp.needBlock, delete Wp.needBlock;
        const op = dp.shadowRoot(pp);
        op && Sp(op) && (Wp.isShadowHost = !0)
      }
      if ((Wp.type === ap.Document || Wp.type === ap.Element) && cp) {
        qp.headWhitespace && Wp.type === ap.Element && "head" === Wp.tagName && (np = !1);
        const op = {
          doc: gp,
          mirror: Zp,
          blockClass: Tp,
          blockSelector: zp,
          needsMask: kp,
          maskTextClass: Op,
          maskTextSelector: Dp,
          skipChild: Bp,
          inlineStylesheet: Ip,
          maskInputOptions: lp,
          maskTextFn: bp,
          maskInputFn: jp,
          slimDOMOptions: qp,
          dataURLOptions: Cp,
          inlineImages: ip,
          recordCanvas: Up,
          preserveWhiteSpace: np,
          onSerialize: rp,
          onIframeLoad: Rp,
          iframeLoadTimeout: Fp,
          onStylesheetLoad: Ap,
          stylesheetLoadTimeout: yp,
          keepIframeSrcFn: sp,
          cssCaptured: !1
        };
        if (Wp.type === ap.Element && "textarea" === Wp.tagName && void 0 !== Wp.attributes.value);
        else {
          Wp.type === ap.Element && void 0 !== Wp.attributes._cssText && "string" === typeof Wp.attributes._cssText && (op.cssCaptured = !0);
          for (const gp of Array.from(dp.childNodes(pp))) {
            const pp = Bo(gp, op);
            pp && Wp.childNodes.push(pp)
          }
        }
        let vp = null;
        if (Vp(pp) && (vp = dp.shadowRoot(pp)))
          for (const pp of Array.from(dp.childNodes(vp))) {
            const gp = Bo(pp, op);
            gp && (Sp(vp) && (gp.isShadow = !0), Wp.childNodes.push(gp))
          }
      }
      const Gp = dp.parentNode(pp);
      return Gp && vp(Gp) && Sp(Gp) && (Wp.isShadow = !0), Wp.type === ap.Element && "iframe" === Wp.tagName && function(pp, op, gp) {
        const Zp = pp.contentWindow;
        if (!Zp) return;
        let Tp, zp = !1;
        try {
          Tp = Zp.document.readyState
        } catch (Dp) {
          return
        }
        if ("complete" !== Tp) {
          const Zp = setTimeout((() => {
            zp || (op(), zp = !0)
          }), gp);
          return void pp.addEventListener("load", (() => {
            clearTimeout(Zp), zp = !0, op()
          }))
        }
        const Op = "about:blank";
        if (Zp.location.href !== Op || pp.src === Op || "" === pp.src) return setTimeout(op, 0), pp.addEventListener("load", op);
        pp.addEventListener("load", op)
      }(pp, (() => {
        const op = pp.contentDocument;
        if (op && Rp) {
          const gp = Bo(op, {
            doc: op,
            mirror: Zp,
            blockClass: Tp,
            blockSelector: zp,
            needsMask: kp,
            maskTextClass: Op,
            maskTextSelector: Dp,
            skipChild: !1,
            inlineStylesheet: Ip,
            maskInputOptions: lp,
            maskTextFn: bp,
            maskInputFn: jp,
            slimDOMOptions: qp,
            dataURLOptions: Cp,
            inlineImages: ip,
            recordCanvas: Up,
            preserveWhiteSpace: np,
            onSerialize: rp,
            onIframeLoad: Rp,
            iframeLoadTimeout: Fp,
            onStylesheetLoad: Ap,
            stylesheetLoadTimeout: yp,
            keepIframeSrcFn: sp
          });
          gp && Rp(pp, gp)
        }
      }), Fp), Wp.type === ap.Element && "link" === Wp.tagName && "string" === typeof Wp.attributes.rel && ("stylesheet" === Wp.attributes.rel || "preload" === Wp.attributes.rel && "string" === typeof Wp.attributes.href && "css" === Mp(Wp.attributes.href)) && function(pp, op, gp) {
        let Zp, Tp = !1;
        try {
          Zp = pp.sheet
        } catch (Op) {
          return
        }
        if (Zp) return;
        const zp = setTimeout((() => {
          Tp || (op(), Tp = !0)
        }), gp);
        pp.addEventListener("load", (() => {
          clearTimeout(zp), Tp = !0, op()
        }))
      }(pp, (() => {
        if (Ap) {
          const op = Bo(pp, {
            doc: gp,
            mirror: Zp,
            blockClass: Tp,
            blockSelector: zp,
            needsMask: kp,
            maskTextClass: Op,
            maskTextSelector: Dp,
            skipChild: !1,
            inlineStylesheet: Ip,
            maskInputOptions: lp,
            maskTextFn: bp,
            maskInputFn: jp,
            slimDOMOptions: qp,
            dataURLOptions: Cp,
            inlineImages: ip,
            recordCanvas: Up,
            preserveWhiteSpace: np,
            onSerialize: rp,
            onIframeLoad: Rp,
            iframeLoadTimeout: Fp,
            onStylesheetLoad: Ap,
            stylesheetLoadTimeout: yp,
            keepIframeSrcFn: sp
          });
          op && Ap(pp, op)
        }
      }), yp), Wp
    }
    const Io = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      bo = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(pp) {
            pp.params.match(Io) && (pp.params = pp.params.replace(Io, "$1-$2"))
          }
        })
      },
      jo = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const pp = [];
          return {
            Rule: function(op) {
              -1 === pp.indexOf(op) && (pp.push(op), op.selectors.forEach((function(pp) {
                pp.includes(":hover") && (op.selector += ",\n" + pp.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function qo(pp) {
      return pp && pp.__esModule && Object.prototype.hasOwnProperty.call(pp, "default") ? pp.default : pp
    }

    function Co(pp) {
      if (pp.__esModule) return pp;
      var op = pp.default;
      if ("function" == typeof op) {
        var gp = function pp() {
          return this instanceof pp ? Reflect.construct(op, arguments, this.constructor) : op.apply(this, arguments)
        };
        gp.prototype = op.prototype
      } else gp = {};
      return Object.defineProperty(gp, "__esModule", {
        value: !0
      }), Object.keys(pp).forEach((function(op) {
        var Zp = Object.getOwnPropertyDescriptor(pp, op);
        Object.defineProperty(gp, op, Zp.get ? Zp : {
          enumerable: !0,
          get: function() {
            return pp[op]
          }
        })
      })), gp
    }
    var io, Uo = {
      exports: {}
    };

    function ro() {
      if (io) return Uo.exports;
      io = 1;
      var pp = String,
        op = function() {
          return {
            isColorSupported: !1,
            reset: pp,
            bold: pp,
            dim: pp,
            italic: pp,
            underline: pp,
            inverse: pp,
            hidden: pp,
            strikethrough: pp,
            black: pp,
            red: pp,
            green: pp,
            yellow: pp,
            blue: pp,
            magenta: pp,
            cyan: pp,
            white: pp,
            gray: pp,
            bgBlack: pp,
            bgRed: pp,
            bgGreen: pp,
            bgYellow: pp,
            bgBlue: pp,
            bgMagenta: pp,
            bgCyan: pp,
            bgWhite: pp
          }
        };
      return Uo.exports = op(), Uo.exports.createColors = op, Uo.exports
    }
    const Vo = Co(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var vo, So;

    function Ro() {
      if (So) return vo;
      So = 1;
      let pp = ro(),
        op = Vo;
      class gp extends Error {
        constructor(pp, op, Zp, Tp, zp, Op) {
          super(pp), this.name = "CssSyntaxError", this.reason = pp, zp && (this.file = zp), Tp && (this.source = Tp), Op && (this.plugin = Op), "undefined" !== typeof op && "undefined" !== typeof Zp && ("number" === typeof op ? (this.line = op, this.column = Zp) : (this.line = op.line, this.column = op.column, this.endLine = Zp.line, this.endColumn = Zp.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, gp)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(gp) {
          if (!this.source) return "";
          let Zp = this.source;
          null == gp && (gp = pp.isColorSupported), op && gp && (Zp = op(Zp));
          let Tp, zp, Op = Zp.split(/\r?\n/),
            Dp = Math.max(this.line - 3, 0),
            ap = Math.min(this.line + 2, Op.length),
            Bp = String(ap).length;
          if (gp) {
            let {
              bold: op,
              gray: gp,
              red: Zp
            } = pp.createColors(!0);
            Tp = pp => op(Zp(pp)), zp = pp => gp(pp)
          } else Tp = zp = pp => pp;
          return Op.slice(Dp, ap).map(((pp, op) => {
            let gp = Dp + 1 + op,
              Zp = " " + (" " + gp).slice(-Bp) + " | ";
            if (gp === this.line) {
              let op = zp(Zp.replace(/\d/g, " ")) + pp.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Tp(">") + zp(Zp) + pp + "\n " + op + Tp("^")
            }
            return " " + zp(Zp) + pp
          })).join("\n")
        }
        toString() {
          let pp = this.showSourceCode();
          return pp && (pp = "\n\n" + pp + "\n"), this.name + ": " + this.message + pp
        }
      }
      return vo = gp, gp.default = gp, vo
    }
    var Fo, Ao, yo, so, Jo, Lo, ko, Mo, no, Xo, mo, Wo, co, Go, wo, Po, Ho, uo, Yo, xo, Qo, Eo, ho, to, eo, fo, Ko, No, pg, og, gg, Zg, Tg, zg, Og, Dg, ag, Bg, Ig, lg, bg, jg, qg, Cg, ig, Ug, rg, dg, Vg, vg, Sg, Rg, Fg, Ag = {};

    function yg() {
      return Fo || (Fo = 1, Ag.isClean = Symbol("isClean"), Ag.my = Symbol("my")), Ag
    }

    function sg() {
      if (yo) return Ao;
      yo = 1;
      const pp = {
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
      class op {
        constructor(pp) {
          this.builder = pp
        }
        atrule(pp, op) {
          let gp = "@" + pp.name,
            Zp = pp.params ? this.rawValue(pp, "params") : "";
          if ("undefined" !== typeof pp.raws.afterName ? gp += pp.raws.afterName : Zp && (gp += " "), pp.nodes) this.block(pp, gp + Zp);
          else {
            let Tp = (pp.raws.between || "") + (op ? ";" : "");
            this.builder(gp + Zp + Tp, pp)
          }
        }
        beforeAfter(pp, op) {
          let gp;
          gp = "decl" === pp.type ? this.raw(pp, null, "beforeDecl") : "comment" === pp.type ? this.raw(pp, null, "beforeComment") : "before" === op ? this.raw(pp, null, "beforeRule") : this.raw(pp, null, "beforeClose");
          let Zp = pp.parent,
            Tp = 0;
          for (; Zp && "root" !== Zp.type;) Tp += 1, Zp = Zp.parent;
          if (gp.includes("\n")) {
            let op = this.raw(pp, null, "indent");
            if (op.length)
              for (let pp = 0; pp < Tp; pp++) gp += op
          }
          return gp
        }
        block(pp, op) {
          let gp, Zp = this.raw(pp, "between", "beforeOpen");
          this.builder(op + Zp + "{", pp, "start"), pp.nodes && pp.nodes.length ? (this.body(pp), gp = this.raw(pp, "after")) : gp = this.raw(pp, "after", "emptyBody"), gp && this.builder(gp), this.builder("}", pp, "end")
        }
        body(pp) {
          let op = pp.nodes.length - 1;
          for (; op > 0 && "comment" === pp.nodes[op].type;) op -= 1;
          let gp = this.raw(pp, "semicolon");
          for (let Zp = 0; Zp < pp.nodes.length; Zp++) {
            let Tp = pp.nodes[Zp],
              zp = this.raw(Tp, "before");
            zp && this.builder(zp), this.stringify(Tp, op !== Zp || gp)
          }
        }
        comment(pp) {
          let op = this.raw(pp, "left", "commentLeft"),
            gp = this.raw(pp, "right", "commentRight");
          this.builder("/*" + op + pp.text + gp + "*/", pp)
        }
        decl(pp, op) {
          let gp = this.raw(pp, "between", "colon"),
            Zp = pp.prop + gp + this.rawValue(pp, "value");
          pp.important && (Zp += pp.raws.important || " !important"), op && (Zp += ";"), this.builder(Zp, pp)
        }
        document(pp) {
          this.body(pp)
        }
        raw(op, gp, Zp) {
          let Tp;
          if (Zp || (Zp = gp), gp && (Tp = op.raws[gp], "undefined" !== typeof Tp)) return Tp;
          let zp = op.parent;
          if ("before" === Zp) {
            if (!zp || "root" === zp.type && zp.first === op) return "";
            if (zp && "document" === zp.type) return ""
          }
          if (!zp) return pp[Zp];
          let Op = op.root();
          if (Op.rawCache || (Op.rawCache = {}), "undefined" !== typeof Op.rawCache[Zp]) return Op.rawCache[Zp];
          if ("before" === Zp || "after" === Zp) return this.beforeAfter(op, Zp);
          {
            let pp = "raw" + ((Dp = Zp)[0].toUpperCase() + Dp.slice(1));
            this[pp] ? Tp = this[pp](Op, op) : Op.walk((pp => {
              if (Tp = pp.raws[gp], "undefined" !== typeof Tp) return !1
            }))
          }
          var Dp;
          return "undefined" === typeof Tp && (Tp = pp[Zp]), Op.rawCache[Zp] = Tp, Tp
        }
        rawBeforeClose(pp) {
          let op;
          return pp.walk((pp => {
            if (pp.nodes && pp.nodes.length > 0 && "undefined" !== typeof pp.raws.after) return op = pp.raws.after, op.includes("\n") && (op = op.replace(/[^\n]+$/, "")), !1
          })), op && (op = op.replace(/\S/g, "")), op
        }
        rawBeforeComment(pp, op) {
          let gp;
          return pp.walkComments((pp => {
            if ("undefined" !== typeof pp.raws.before) return gp = pp.raws.before, gp.includes("\n") && (gp = gp.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gp ? gp = this.raw(op, null, "beforeDecl") : gp && (gp = gp.replace(/\S/g, "")), gp
        }
        rawBeforeDecl(pp, op) {
          let gp;
          return pp.walkDecls((pp => {
            if ("undefined" !== typeof pp.raws.before) return gp = pp.raws.before, gp.includes("\n") && (gp = gp.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gp ? gp = this.raw(op, null, "beforeRule") : gp && (gp = gp.replace(/\S/g, "")), gp
        }
        rawBeforeOpen(pp) {
          let op;
          return pp.walk((pp => {
            if ("decl" !== pp.type && (op = pp.raws.between, "undefined" !== typeof op)) return !1
          })), op
        }
        rawBeforeRule(pp) {
          let op;
          return pp.walk((gp => {
            if (gp.nodes && (gp.parent !== pp || pp.first !== gp) && "undefined" !== typeof gp.raws.before) return op = gp.raws.before, op.includes("\n") && (op = op.replace(/[^\n]+$/, "")), !1
          })), op && (op = op.replace(/\S/g, "")), op
        }
        rawColon(pp) {
          let op;
          return pp.walkDecls((pp => {
            if ("undefined" !== typeof pp.raws.between) return op = pp.raws.between.replace(/[^\s:]/g, ""), !1
          })), op
        }
        rawEmptyBody(pp) {
          let op;
          return pp.walk((pp => {
            if (pp.nodes && 0 === pp.nodes.length && (op = pp.raws.after, "undefined" !== typeof op)) return !1
          })), op
        }
        rawIndent(pp) {
          if (pp.raws.indent) return pp.raws.indent;
          let op;
          return pp.walk((gp => {
            let Zp = gp.parent;
            if (Zp && Zp !== pp && Zp.parent && Zp.parent === pp && "undefined" !== typeof gp.raws.before) {
              let pp = gp.raws.before.split("\n");
              return op = pp[pp.length - 1], op = op.replace(/\S/g, ""), !1
            }
          })), op
        }
        rawSemicolon(pp) {
          let op;
          return pp.walk((pp => {
            if (pp.nodes && pp.nodes.length && "decl" === pp.last.type && (op = pp.raws.semicolon, "undefined" !== typeof op)) return !1
          })), op
        }
        rawValue(pp, op) {
          let gp = pp[op],
            Zp = pp.raws[op];
          return Zp && Zp.value === gp ? Zp.raw : gp
        }
        root(pp) {
          this.body(pp), pp.raws.after && this.builder(pp.raws.after)
        }
        rule(pp) {
          this.block(pp, this.rawValue(pp, "selector")), pp.raws.ownSemicolon && this.builder(pp.raws.ownSemicolon, pp, "end")
        }
        stringify(pp, op) {
          if (!this[pp.type]) throw new Error("Unknown AST node type " + pp.type + ". Maybe you need to change PostCSS stringifier.");
          this[pp.type](pp, op)
        }
      }
      return Ao = op, op.default = op, Ao
    }

    function Jg() {
      if (Jo) return so;
      Jo = 1;
      let pp = sg();

      function op(op, gp) {
        new pp(gp).stringify(op)
      }
      return so = op, op.default = op, so
    }

    function Lg() {
      if (ko) return Lo;
      ko = 1;
      let {
        isClean: pp,
        my: op
      } = yg(), gp = Ro(), Zp = sg(), Tp = Jg();

      function zp(pp, op) {
        let gp = new pp.constructor;
        for (let Zp in pp) {
          if (!Object.prototype.hasOwnProperty.call(pp, Zp)) continue;
          if ("proxyCache" === Zp) continue;
          let Tp = pp[Zp],
            Op = typeof Tp;
          "parent" === Zp && "object" === Op ? op && (gp[Zp] = op) : "source" === Zp ? gp[Zp] = Tp : Array.isArray(Tp) ? gp[Zp] = Tp.map((pp => zp(pp, gp))) : ("object" === Op && null !== Tp && (Tp = zp(Tp)), gp[Zp] = Tp)
        }
        return gp
      }
      class Op {
        constructor() {
          let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[pp] = !1, this[op] = !0;
          for (let pp in gp)
            if ("nodes" === pp) {
              this.nodes = [];
              for (let op of gp[pp]) "function" === typeof op.clone ? this.append(op.clone()) : this.append(op)
            } else this[pp] = gp[pp]
        }
        addToError(pp) {
          if (pp.postcssNode = this, pp.stack && this.source && /\n\s{4}at /.test(pp.stack)) {
            let op = this.source;
            pp.stack = pp.stack.replace(/\n\s{4}at /, `$&${op.input.from}:${op.start.line}:${op.start.column}$&`)
          }
          return pp
        }
        after(pp) {
          return this.parent.insertAfter(this, pp), this
        }
        assign() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let op in pp) this[op] = pp[op];
          return this
        }
        before(pp) {
          return this.parent.insertBefore(this, pp), this
        }
        cleanRaws(pp) {
          delete this.raws.before, delete this.raws.after, pp || delete this.raws.between
        }
        clone() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            op = zp(this);
          for (let gp in pp) op[gp] = pp[gp];
          return op
        }
        cloneAfter() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            op = this.clone(pp);
          return this.parent.insertAfter(this, op), op
        }
        cloneBefore() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            op = this.clone(pp);
          return this.parent.insertBefore(this, op), op
        }
        error(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: gp,
              start: Zp
            } = this.rangeBy(op);
            return this.source.input.error(pp, {
              column: Zp.column,
              line: Zp.line
            }, {
              column: gp.column,
              line: gp.line
            }, op)
          }
          return new gp(pp)
        }
        getProxyProcessor() {
          return {
            get: (pp, op) => "proxyOf" === op ? pp : "root" === op ? () => pp.root().toProxy() : pp[op],
            set: (pp, op, gp) => (pp[op] === gp || (pp[op] = gp, "prop" !== op && "value" !== op && "name" !== op && "params" !== op && "important" !== op && "text" !== op || pp.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[pp]) {
            this[pp] = !1;
            let op = this;
            for (; op = op.parent;) op[pp] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let pp = this.parent.index(this);
          return this.parent.nodes[pp + 1]
        }
        positionBy(pp, op) {
          let gp = this.source.start;
          if (pp.index) gp = this.positionInside(pp.index, op);
          else if (pp.word) {
            let Zp = (op = this.toString()).indexOf(pp.word); - 1 !== Zp && (gp = this.positionInside(Zp, op))
          }
          return gp
        }
        positionInside(pp, op) {
          let gp = op || this.toString(),
            Zp = this.source.start.column,
            Tp = this.source.start.line;
          for (let zp = 0; zp < pp; zp++) "\n" === gp[zp] ? (Zp = 1, Tp += 1) : Zp += 1;
          return {
            column: Zp,
            line: Tp
          }
        }
        prev() {
          if (!this.parent) return;
          let pp = this.parent.index(this);
          return this.parent.nodes[pp - 1]
        }
        rangeBy(pp) {
          let op = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            gp = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: op.column + 1,
              line: op.line
            };
          if (pp.word) {
            let Zp = this.toString(),
              Tp = Zp.indexOf(pp.word); - 1 !== Tp && (op = this.positionInside(Tp, Zp), gp = this.positionInside(Tp + pp.word.length, Zp))
          } else pp.start ? op = {
            column: pp.start.column,
            line: pp.start.line
          } : pp.index && (op = this.positionInside(pp.index)), pp.end ? gp = {
            column: pp.end.column,
            line: pp.end.line
          } : "number" === typeof pp.endIndex ? gp = this.positionInside(pp.endIndex) : pp.index && (gp = this.positionInside(pp.index + 1));
          return (gp.line < op.line || gp.line === op.line && gp.column <= op.column) && (gp = {
            column: op.column + 1,
            line: op.line
          }), {
            end: gp,
            start: op
          }
        }
        raw(pp, op) {
          return (new Zp).raw(this, pp, op)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Zp = this,
              Tp = !1;
            for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
            for (let pp of op) pp === this ? Tp = !0 : Tp ? (this.parent.insertAfter(Zp, pp), Zp = pp) : this.parent.insertBefore(Zp, pp);
            Tp || this.remove()
          }
          return this
        }
        root() {
          let pp = this;
          for (; pp.parent && "document" !== pp.parent.type;) pp = pp.parent;
          return pp
        }
        toJSON(pp, op) {
          let gp = {},
            Zp = null == op;
          op = op || new Map;
          let Tp = 0;
          for (let zp in this) {
            if (!Object.prototype.hasOwnProperty.call(this, zp)) continue;
            if ("parent" === zp || "proxyCache" === zp) continue;
            let pp = this[zp];
            if (Array.isArray(pp)) gp[zp] = pp.map((pp => "object" === typeof pp && pp.toJSON ? pp.toJSON(null, op) : pp));
            else if ("object" === typeof pp && pp.toJSON) gp[zp] = pp.toJSON(null, op);
            else if ("source" === zp) {
              let Zp = op.get(pp.input);
              null == Zp && (Zp = Tp, op.set(pp.input, Tp), Tp++), gp[zp] = {
                end: pp.end,
                inputId: Zp,
                start: pp.start
              }
            } else gp[zp] = pp
          }
          return Zp && (gp.inputs = [...op.keys()].map((pp => pp.toJSON()))), gp
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
          pp.stringify && (pp = pp.stringify);
          let op = "";
          return pp(this, (pp => {
            op += pp
          })), op
        }
        warn(pp, op, gp) {
          let Zp = {
            node: this
          };
          for (let Tp in gp) Zp[Tp] = gp[Tp];
          return pp.warn(op, Zp)
        }
        get proxyOf() {
          return this
        }
      }
      return Lo = Op, Op.default = Op, Lo
    }

    function kg() {
      if (no) return Mo;
      no = 1;
      let pp = Lg();
      class op extends pp {
        constructor(pp) {
          pp && "undefined" !== typeof pp.value && "string" !== typeof pp.value && (pp = {
            ...pp,
            value: String(pp.value)
          }), super(pp), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Mo = op, op.default = op, Mo
    }

    function Mg() {
      if (mo) return Xo;
      mo = 1;
      return Xo = {
        nanoid: function() {
          let pp = "",
            op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; op--;) pp += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return pp
        },
        customAlphabet: function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let gp = "",
              Zp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : op;
            for (; Zp--;) gp += pp[Math.random() * pp.length | 0];
            return gp
          }
        }
      }, Xo
    }

    function ng() {
      if (co) return Wo;
      co = 1;
      let {
        SourceMapConsumer: pp,
        SourceMapGenerator: op
      } = Vo, {
        existsSync: gp,
        readFileSync: Zp
      } = Vo, {
        dirname: Tp,
        join: zp
      } = Vo;
      class Op {
        constructor(pp, op) {
          if (!1 === op.map) return;
          this.loadAnnotation(pp), this.inline = this.startWith(this.annotation, "data:");
          let gp = op.map ? op.map.prev : void 0,
            Zp = this.loadMap(op.from, gp);
          !this.mapFile && op.from && (this.mapFile = op.from), this.mapFile && (this.root = Tp(this.mapFile)), Zp && (this.text = Zp)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new pp(this.text)), this.consumerCache
        }
        decodeInline(pp) {
          if (/^data:application\/json;charset=utf-?8,/.test(pp) || /^data:application\/json,/.test(pp)) return decodeURIComponent(pp.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(pp) || /^data:application\/json;base64,/.test(pp)) return op = pp.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(op, "base64").toString() : window.atob(op);
          var op;
          let gp = pp.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + gp)
        }
        getAnnotationURL(pp) {
          return pp.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(pp) {
          return "object" === typeof pp && ("string" === typeof pp.mappings || "string" === typeof pp._mappings || Array.isArray(pp.sections))
        }
        loadAnnotation(pp) {
          let op = pp.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!op) return;
          let gp = pp.lastIndexOf(op.pop()),
            Zp = pp.indexOf("*/", gp);
          gp > -1 && Zp > -1 && (this.annotation = this.getAnnotationURL(pp.substring(gp, Zp)))
        }
        loadFile(pp) {
          if (this.root = Tp(pp), gp(pp)) return this.mapFile = pp, Zp(pp, "utf-8").toString().trim()
        }
        loadMap(gp, Zp) {
          if (!1 === Zp) return !1;
          if (Zp) {
            if ("string" === typeof Zp) return Zp;
            if ("function" !== typeof Zp) {
              if (Zp instanceof pp) return op.fromSourceMap(Zp).toString();
              if (Zp instanceof op) return Zp.toString();
              if (this.isMap(Zp)) return JSON.stringify(Zp);
              throw new Error("Unsupported previous source map format: " + Zp.toString())
            } {
              let pp = Zp(gp);
              if (pp) {
                let op = this.loadFile(pp);
                if (!op) throw new Error("Unable to load previous source map: " + pp.toString());
                return op
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let pp = this.annotation;
              return gp && (pp = zp(Tp(gp), pp)), this.loadFile(pp)
            }
          }
        }
        startWith(pp, op) {
          return !!pp && pp.substr(0, op.length) === op
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Wo = Op, Op.default = Op, Wo
    }

    function Xg() {
      if (wo) return Go;
      wo = 1;
      let {
        SourceMapConsumer: pp,
        SourceMapGenerator: op
      } = Vo, {
        fileURLToPath: gp,
        pathToFileURL: Zp
      } = Vo, {
        isAbsolute: Tp,
        resolve: zp
      } = Vo, {
        nanoid: Op
      } = Mg(), Dp = Vo, ap = Ro(), Bp = ng(), Ip = Symbol("fromOffsetCache"), lp = Boolean(pp && op), bp = Boolean(zp && Tp);
      class jp {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === pp || "undefined" === typeof pp || "object" === typeof pp && !pp.toString) throw new Error(`PostCSS received ${pp} instead of CSS string`);
          if (this.css = pp.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, op.from && (!bp || /^\w+:\/\//.test(op.from) || Tp(op.from) ? this.file = op.from : this.file = zp(op.from)), bp && lp) {
            let pp = new Bp(this.css, op);
            if (pp.text) {
              this.map = pp;
              let op = pp.consumer().file;
              !this.file && op && (this.file = this.mapResolve(op))
            }
          }
          this.file || (this.id = "<input css " + Op(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(pp, op, gp) {
          let Tp, zp, Op, Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (op && "object" === typeof op) {
            let pp = op,
              Zp = gp;
            if ("number" === typeof pp.offset) {
              let Zp = this.fromOffset(pp.offset);
              op = Zp.line, gp = Zp.col
            } else op = pp.line, gp = pp.column;
            if ("number" === typeof Zp.offset) {
              let pp = this.fromOffset(Zp.offset);
              zp = pp.line, Op = pp.col
            } else zp = Zp.line, Op = Zp.column
          } else if (!gp) {
            let pp = this.fromOffset(op);
            op = pp.line, gp = pp.col
          }
          let Bp = this.origin(op, gp, zp, Op);
          return Tp = Bp ? new ap(pp, void 0 === Bp.endLine ? Bp.line : {
            column: Bp.column,
            line: Bp.line
          }, void 0 === Bp.endLine ? Bp.column : {
            column: Bp.endColumn,
            line: Bp.endLine
          }, Bp.source, Bp.file, Dp.plugin) : new ap(pp, void 0 === zp ? op : {
            column: gp,
            line: op
          }, void 0 === zp ? gp : {
            column: Op,
            line: zp
          }, this.css, this.file, Dp.plugin), Tp.input = {
            column: gp,
            endColumn: Op,
            endLine: zp,
            line: op,
            source: this.css
          }, this.file && (Zp && (Tp.input.url = Zp(this.file).toString()), Tp.input.file = this.file), Tp
        }
        fromOffset(pp) {
          let op, gp;
          if (this[Ip]) gp = this[Ip];
          else {
            let pp = this.css.split("\n");
            gp = new Array(pp.length);
            let op = 0;
            for (let Zp = 0, Tp = pp.length; Zp < Tp; Zp++) gp[Zp] = op, op += pp[Zp].length + 1;
            this[Ip] = gp
          }
          op = gp[gp.length - 1];
          let Zp = 0;
          if (pp >= op) Zp = gp.length - 1;
          else {
            let op, Tp = gp.length - 2;
            for (; Zp < Tp;)
              if (op = Zp + (Tp - Zp >> 1), pp < gp[op]) Tp = op - 1;
              else {
                if (!(pp >= gp[op + 1])) {
                  Zp = op;
                  break
                }
                Zp = op + 1
              }
          }
          return {
            col: pp - gp[Zp] + 1,
            line: Zp + 1
          }
        }
        mapResolve(pp) {
          return /^\w+:\/\//.test(pp) ? pp : zp(this.map.consumer().sourceRoot || this.map.root || ".", pp)
        }
        origin(pp, op, zp, Op) {
          if (!this.map) return !1;
          let Dp, ap, Bp = this.map.consumer(),
            Ip = Bp.originalPositionFor({
              column: op,
              line: pp
            });
          if (!Ip.source) return !1;
          "number" === typeof zp && (Dp = Bp.originalPositionFor({
            column: Op,
            line: zp
          })), ap = Tp(Ip.source) ? Zp(Ip.source) : new URL(Ip.source, this.map.consumer().sourceRoot || Zp(this.map.mapFile));
          let lp = {
            column: Ip.column,
            endColumn: Dp && Dp.column,
            endLine: Dp && Dp.line,
            line: Ip.line,
            url: ap.toString()
          };
          if ("file:" === ap.protocol) {
            if (!gp) throw new Error("file: protocol is not available in this PostCSS build");
            lp.file = gp(ap)
          }
          let bp = Bp.sourceContentFor(Ip.source);
          return bp && (lp.source = bp), lp
        }
        toJSON() {
          let pp = {};
          for (let op of ["hasBOM", "css", "file", "id"]) null != this[op] && (pp[op] = this[op]);
          return this.map && (pp.map = {
            ...this.map
          }, pp.map.consumerCache && (pp.map.consumerCache = void 0)), pp
        }
        get from() {
          return this.file || this.id
        }
      }
      return Go = jp, jp.default = jp, Dp && Dp.registerInput && Dp.registerInput(jp), Go
    }

    function mg() {
      if (Ho) return Po;
      Ho = 1;
      let {
        SourceMapConsumer: pp,
        SourceMapGenerator: op
      } = Vo, {
        dirname: gp,
        relative: Zp,
        resolve: Tp,
        sep: zp
      } = Vo, {
        pathToFileURL: Op
      } = Vo, Dp = Xg(), ap = Boolean(pp && op), Bp = Boolean(gp && Tp && Zp && zp);
      return Po = class {
        constructor(pp, op, gp, Zp) {
          this.stringify = pp, this.mapOpts = gp.map || {}, this.root = op, this.opts = gp, this.css = Zp, this.originalCSS = Zp, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let pp;
          pp = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let op = "\n";
          this.css.includes("\r\n") && (op = "\r\n"), this.css += op + "/*# sourceMappingURL=" + pp + " */"
        }
        applyPrevMaps() {
          for (let op of this.previous()) {
            let Zp, Tp = this.toUrl(this.path(op.file)),
              zp = op.root || gp(op.file);
            !1 === this.mapOpts.sourcesContent ? (Zp = new pp(op.text), Zp.sourcesContent && (Zp.sourcesContent = null)) : Zp = op.consumer(), this.map.applySourceMap(Zp, Tp, this.toUrl(this.path(zp)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let pp;
              for (let op = this.root.nodes.length - 1; op >= 0; op--) pp = this.root.nodes[op], "comment" === pp.type && 0 === pp.text.indexOf("# sourceMappingURL=") && this.root.removeChild(op)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Bp && ap && this.isMap()) return this.generateMap();
          {
            let pp = "";
            return this.stringify(this.root, (op => {
              pp += op
            })), [pp]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let pp = this.previous()[0].consumer();
            pp.file = this.outputFile(), this.map = op.fromSourceMap(pp, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new op({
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
          this.css = "", this.map = new op({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let pp, gp, Zp = 1,
            Tp = 1,
            zp = "<no source>",
            Op = {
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
          this.stringify(this.root, ((op, Dp, ap) => {
            if (this.css += op, Dp && "end" !== ap && (Op.generated.line = Zp, Op.generated.column = Tp - 1, Dp.source && Dp.source.start ? (Op.source = this.sourcePath(Dp), Op.original.line = Dp.source.start.line, Op.original.column = Dp.source.start.column - 1, this.map.addMapping(Op)) : (Op.source = zp, Op.original.line = 1, Op.original.column = 0, this.map.addMapping(Op))), pp = op.match(/\n/g), pp ? (Zp += pp.length, gp = op.lastIndexOf("\n"), Tp = op.length - gp) : Tp += op.length, Dp && "start" !== ap) {
              let pp = Dp.parent || {
                raws: {}
              };
              ("decl" === Dp.type || "atrule" === Dp.type && !Dp.nodes) && Dp === pp.last && !pp.raws.semicolon || (Dp.source && Dp.source.end ? (Op.source = this.sourcePath(Dp), Op.original.line = Dp.source.end.line, Op.original.column = Dp.source.end.column - 1, Op.generated.line = Zp, Op.generated.column = Tp - 2, this.map.addMapping(Op)) : (Op.source = zp, Op.original.line = 1, Op.original.column = 0, Op.generated.line = Zp, Op.generated.column = Tp - 1, this.map.addMapping(Op)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((pp => pp.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let pp = this.mapOpts.annotation;
          return ("undefined" === typeof pp || !0 === pp) && (!this.previous().length || this.previous().some((pp => pp.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((pp => pp.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(pp) {
          if (this.mapOpts.absolute) return pp;
          if (60 === pp.charCodeAt(0)) return pp;
          if (/^\w+:\/\//.test(pp)) return pp;
          let op = this.memoizedPaths.get(pp);
          if (op) return op;
          let zp = this.opts.to ? gp(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (zp = gp(Tp(zp, this.mapOpts.annotation)));
          let Op = Zp(zp, pp);
          return this.memoizedPaths.set(pp, Op), Op
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((pp => {
              if (pp.source && pp.source.input.map) {
                let op = pp.source.input.map;
                this.previousMaps.includes(op) || this.previousMaps.push(op)
              }
            }));
            else {
              let pp = new Dp(this.originalCSS, this.opts);
              pp.map && this.previousMaps.push(pp.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let pp = {};
          if (this.root) this.root.walk((op => {
            if (op.source) {
              let gp = op.source.input.from;
              if (gp && !pp[gp]) {
                pp[gp] = !0;
                let Zp = this.usesFileUrls ? this.toFileUrl(gp) : this.toUrl(this.path(gp));
                this.map.setSourceContent(Zp, op.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let pp = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(pp, this.css)
          }
        }
        sourcePath(pp) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(pp.source.input.from) : this.toUrl(this.path(pp.source.input.from))
        }
        toBase64(pp) {
          return Buffer ? Buffer.from(pp).toString("base64") : window.btoa(unescape(encodeURIComponent(pp)))
        }
        toFileUrl(pp) {
          let op = this.memoizedFileURLs.get(pp);
          if (op) return op;
          if (Op) {
            let op = Op(pp).toString();
            return this.memoizedFileURLs.set(pp, op), op
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(pp) {
          let op = this.memoizedURLs.get(pp);
          if (op) return op;
          "\\" === zp && (pp = pp.replace(/\\/g, "/"));
          let gp = encodeURI(pp).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(pp, gp), gp
        }
      }
    }

    function Wg() {
      if (Yo) return uo;
      Yo = 1;
      let pp = Lg();
      class op extends pp {
        constructor(pp) {
          super(pp), this.type = "comment"
        }
      }
      return uo = op, op.default = op, uo
    }

    function cg() {
      if (Qo) return xo;
      Qo = 1;
      let pp, op, gp, Zp, {
          isClean: Tp,
          my: zp
        } = yg(),
        Op = kg(),
        Dp = Wg(),
        ap = Lg();

      function Bp(pp) {
        return pp.map((pp => (pp.nodes && (pp.nodes = Bp(pp.nodes)), delete pp.source, pp)))
      }

      function Ip(pp) {
        if (pp[Tp] = !1, pp.proxyOf.nodes)
          for (let op of pp.proxyOf.nodes) Ip(op)
      }
      class lp extends ap {
        append() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          for (let Zp of op) {
            let pp = this.normalize(Zp, this.last);
            for (let op of pp) this.proxyOf.nodes.push(op)
          }
          return this.markDirty(), this
        }
        cleanRaws(pp) {
          if (super.cleanRaws(pp), this.nodes)
            for (let op of this.nodes) op.cleanRaws(pp)
        }
        each(pp) {
          if (!this.proxyOf.nodes) return;
          let op, gp, Zp = this.getIterator();
          for (; this.indexes[Zp] < this.proxyOf.nodes.length && (op = this.indexes[Zp], gp = pp(this.proxyOf.nodes[op], op), !1 !== gp);) this.indexes[Zp] += 1;
          return delete this.indexes[Zp], gp
        }
        every(pp) {
          return this.nodes.every(pp)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let pp = this.lastEach;
          return this.indexes[pp] = 0, pp
        }
        getProxyProcessor() {
          return {
            get: (pp, op) => "proxyOf" === op ? pp : pp[op] ? "each" === op || "string" === typeof op && op.startsWith("walk") ? function() {
              for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
              return pp[op](...Zp.map((pp => "function" === typeof pp ? (op, gp) => pp(op.toProxy(), gp) : pp)))
            } : "every" === op || "some" === op ? gp => pp[op]((function(pp) {
              for (var op = arguments.length, Zp = new Array(op > 1 ? op - 1 : 0), Tp = 1; Tp < op; Tp++) Zp[Tp - 1] = arguments[Tp];
              return gp(pp.toProxy(), ...Zp)
            })) : "root" === op ? () => pp.root().toProxy() : "nodes" === op ? pp.nodes.map((pp => pp.toProxy())) : "first" === op || "last" === op ? pp[op].toProxy() : pp[op] : pp[op],
            set: (pp, op, gp) => (pp[op] === gp || (pp[op] = gp, "name" !== op && "params" !== op && "selector" !== op || pp.markDirty()), !0)
          }
        }
        index(pp) {
          return "number" === typeof pp ? pp : (pp.proxyOf && (pp = pp.proxyOf), this.proxyOf.nodes.indexOf(pp))
        }
        insertAfter(pp, op) {
          let gp, Zp = this.index(pp),
            Tp = this.normalize(op, this.proxyOf.nodes[Zp]).reverse();
          Zp = this.index(pp);
          for (let zp of Tp) this.proxyOf.nodes.splice(Zp + 1, 0, zp);
          for (let zp in this.indexes) gp = this.indexes[zp], Zp < gp && (this.indexes[zp] = gp + Tp.length);
          return this.markDirty(), this
        }
        insertBefore(pp, op) {
          let gp, Zp = this.index(pp),
            Tp = 0 === Zp && "prepend",
            zp = this.normalize(op, this.proxyOf.nodes[Zp], Tp).reverse();
          Zp = this.index(pp);
          for (let Op of zp) this.proxyOf.nodes.splice(Zp, 0, Op);
          for (let Op in this.indexes) gp = this.indexes[Op], Zp <= gp && (this.indexes[Op] = gp + zp.length);
          return this.markDirty(), this
        }
        normalize(Zp, ap) {
          if ("string" === typeof Zp) Zp = Bp(pp(Zp).nodes);
          else if ("undefined" === typeof Zp) Zp = [];
          else if (Array.isArray(Zp)) {
            Zp = Zp.slice(0);
            for (let pp of Zp) pp.parent && pp.parent.removeChild(pp, "ignore")
          } else if ("root" === Zp.type && "document" !== this.type) {
            Zp = Zp.nodes.slice(0);
            for (let pp of Zp) pp.parent && pp.parent.removeChild(pp, "ignore")
          } else if (Zp.type) Zp = [Zp];
          else if (Zp.prop) {
            if ("undefined" === typeof Zp.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Zp.value && (Zp.value = String(Zp.value)), Zp = [new Op(Zp)]
          } else if (Zp.selector) Zp = [new op(Zp)];
          else if (Zp.name) Zp = [new gp(Zp)];
          else {
            if (!Zp.text) throw new Error("Unknown node type in node creation");
            Zp = [new Dp(Zp)]
          }
          return Zp.map((pp => (pp[zp] || lp.rebuild(pp), (pp = pp.proxyOf).parent && pp.parent.removeChild(pp), pp[Tp] && Ip(pp), "undefined" === typeof pp.raws.before && ap && "undefined" !== typeof ap.raws.before && (pp.raws.before = ap.raws.before.replace(/\S/g, "")), pp.parent = this.proxyOf, pp)))
        }
        prepend() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          op = op.reverse();
          for (let Zp of op) {
            let pp = this.normalize(Zp, this.first, "prepend").reverse();
            for (let op of pp) this.proxyOf.nodes.unshift(op);
            for (let op in this.indexes) this.indexes[op] = this.indexes[op] + pp.length
          }
          return this.markDirty(), this
        }
        push(pp) {
          return pp.parent = this, this.proxyOf.nodes.push(pp), this
        }
        removeAll() {
          for (let pp of this.proxyOf.nodes) pp.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(pp) {
          let op;
          pp = this.index(pp), this.proxyOf.nodes[pp].parent = void 0, this.proxyOf.nodes.splice(pp, 1);
          for (let gp in this.indexes) op = this.indexes[gp], op >= pp && (this.indexes[gp] = op - 1);
          return this.markDirty(), this
        }
        replaceValues(pp, op, gp) {
          return gp || (gp = op, op = {}), this.walkDecls((Zp => {
            op.props && !op.props.includes(Zp.prop) || op.fast && !Zp.value.includes(op.fast) || (Zp.value = Zp.value.replace(pp, gp))
          })), this.markDirty(), this
        }
        some(pp) {
          return this.nodes.some(pp)
        }
        walk(pp) {
          return this.each(((op, gp) => {
            let Zp;
            try {
              Zp = pp(op, gp)
            } catch (Tp) {
              throw op.addToError(Tp)
            }
            return !1 !== Zp && op.walk && (Zp = op.walk(pp)), Zp
          }))
        }
        walkAtRules(pp, op) {
          return op ? pp instanceof RegExp ? this.walk(((gp, Zp) => {
            if ("atrule" === gp.type && pp.test(gp.name)) return op(gp, Zp)
          })) : this.walk(((gp, Zp) => {
            if ("atrule" === gp.type && gp.name === pp) return op(gp, Zp)
          })) : (op = pp, this.walk(((pp, gp) => {
            if ("atrule" === pp.type) return op(pp, gp)
          })))
        }
        walkComments(pp) {
          return this.walk(((op, gp) => {
            if ("comment" === op.type) return pp(op, gp)
          }))
        }
        walkDecls(pp, op) {
          return op ? pp instanceof RegExp ? this.walk(((gp, Zp) => {
            if ("decl" === gp.type && pp.test(gp.prop)) return op(gp, Zp)
          })) : this.walk(((gp, Zp) => {
            if ("decl" === gp.type && gp.prop === pp) return op(gp, Zp)
          })) : (op = pp, this.walk(((pp, gp) => {
            if ("decl" === pp.type) return op(pp, gp)
          })))
        }
        walkRules(pp, op) {
          return op ? pp instanceof RegExp ? this.walk(((gp, Zp) => {
            if ("rule" === gp.type && pp.test(gp.selector)) return op(gp, Zp)
          })) : this.walk(((gp, Zp) => {
            if ("rule" === gp.type && gp.selector === pp) return op(gp, Zp)
          })) : (op = pp, this.walk(((pp, gp) => {
            if ("rule" === pp.type) return op(pp, gp)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return lp.registerParse = op => {
        pp = op
      }, lp.registerRule = pp => {
        op = pp
      }, lp.registerAtRule = pp => {
        gp = pp
      }, lp.registerRoot = pp => {
        Zp = pp
      }, xo = lp, lp.default = lp, lp.rebuild = pp => {
        "atrule" === pp.type ? Object.setPrototypeOf(pp, gp.prototype) : "rule" === pp.type ? Object.setPrototypeOf(pp, op.prototype) : "decl" === pp.type ? Object.setPrototypeOf(pp, Op.prototype) : "comment" === pp.type ? Object.setPrototypeOf(pp, Dp.prototype) : "root" === pp.type && Object.setPrototypeOf(pp, Zp.prototype), pp[zp] = !0, pp.nodes && pp.nodes.forEach((pp => {
          lp.rebuild(pp)
        }))
      }, xo
    }

    function Gg() {
      if (ho) return Eo;
      ho = 1;
      let pp, op, gp = cg();
      class Zp extends gp {
        constructor(pp) {
          super({
            type: "document",
            ...pp
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new pp(new op, this, gp).stringify()
        }
      }
      return Zp.registerLazyResult = op => {
        pp = op
      }, Zp.registerProcessor = pp => {
        op = pp
      }, Eo = Zp, Zp.default = Zp, Eo
    }

    function wg() {
      if (eo) return to;
      eo = 1;
      let pp = {};
      return to = function(op) {
        pp[op] || (pp[op] = !0, "undefined" !== typeof console && console.warn && console.warn(op))
      }
    }

    function Pg() {
      if (Ko) return fo;
      Ko = 1;
      class pp {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = pp, op.node && op.node.source) {
            let pp = op.node.rangeBy(op);
            this.line = pp.start.line, this.column = pp.start.column, this.endLine = pp.end.line, this.endColumn = pp.end.column
          }
          for (let gp in op) this[gp] = op[gp]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return fo = pp, pp.default = pp, fo
    }

    function Hg() {
      if (pg) return No;
      pg = 1;
      let pp = Pg();
      class op {
        constructor(pp, op, gp) {
          this.processor = pp, this.messages = [], this.root = op, this.opts = gp, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(op) {
          let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          gp.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (gp.plugin = this.lastPlugin.postcssPlugin);
          let Zp = new pp(op, gp);
          return this.messages.push(Zp), Zp
        }
        warnings() {
          return this.messages.filter((pp => "warning" === pp.type))
        }
        get content() {
          return this.css
        }
      }
      return No = op, op.default = op, No
    }

    function ug() {
      if (Tg) return Zg;
      Tg = 1;
      let pp = cg();
      class op extends pp {
        constructor(pp) {
          super(pp), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Zg = op, op.default = op, pp.registerAtRule(op), Zg
    }

    function Yg() {
      if (Og) return zg;
      Og = 1;
      let pp, op, gp = cg();
      class Zp extends gp {
        constructor(pp) {
          super(pp), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(pp, op, gp) {
          let Zp = super.normalize(pp);
          if (op)
            if ("prepend" === gp) this.nodes.length > 1 ? op.raws.before = this.nodes[1].raws.before : delete op.raws.before;
            else if (this.first !== op)
            for (let Tp of Zp) Tp.raws.before = op.raws.before;
          return Zp
        }
        removeChild(pp, op) {
          let gp = this.index(pp);
          return !op && 0 === gp && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[gp].raws.before), super.removeChild(pp)
        }
        toResult() {
          let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new pp(new op, this, gp).stringify()
        }
      }
      return Zp.registerLazyResult = op => {
        pp = op
      }, Zp.registerProcessor = pp => {
        op = pp
      }, zg = Zp, Zp.default = Zp, gp.registerRoot(Zp), zg
    }

    function xg() {
      if (ag) return Dg;
      ag = 1;
      let pp = {
        comma: op => pp.split(op, [","], !0),
        space: op => pp.split(op, [" ", "\n", "\t"]),
        split(pp, op, gp) {
          let Zp = [],
            Tp = "",
            zp = !1,
            Op = 0,
            Dp = !1,
            ap = "",
            Bp = !1;
          for (let Ip of pp) Bp ? Bp = !1 : "\\" === Ip ? Bp = !0 : Dp ? Ip === ap && (Dp = !1) : '"' === Ip || "'" === Ip ? (Dp = !0, ap = Ip) : "(" === Ip ? Op += 1 : ")" === Ip ? Op > 0 && (Op -= 1) : 0 === Op && op.includes(Ip) && (zp = !0), zp ? ("" !== Tp && Zp.push(Tp.trim()), Tp = "", zp = !1) : Tp += Ip;
          return (gp || "" !== Tp) && Zp.push(Tp.trim()), Zp
        }
      };
      return Dg = pp, pp.default = pp, Dg
    }

    function Qg() {
      if (Ig) return Bg;
      Ig = 1;
      let pp = cg(),
        op = xg();
      class gp extends pp {
        constructor(pp) {
          super(pp), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return op.comma(this.selector)
        }
        set selectors(pp) {
          let op = this.selector ? this.selector.match(/,\s*/) : null,
            gp = op ? op[0] : "," + this.raw("between", "beforeOpen");
          this.selector = pp.join(gp)
        }
      }
      return Bg = gp, gp.default = gp, pp.registerRule(gp), Bg
    }

    function Eg() {
      if (bg) return lg;
      bg = 1;
      let pp = kg(),
        op = function() {
          if (gg) return og;
          gg = 1;
          const pp = "'".charCodeAt(0),
            op = '"'.charCodeAt(0),
            gp = "\\".charCodeAt(0),
            Zp = "/".charCodeAt(0),
            Tp = "\n".charCodeAt(0),
            zp = " ".charCodeAt(0),
            Op = "\f".charCodeAt(0),
            Dp = "\t".charCodeAt(0),
            ap = "\r".charCodeAt(0),
            Bp = "[".charCodeAt(0),
            Ip = "]".charCodeAt(0),
            lp = "(".charCodeAt(0),
            bp = ")".charCodeAt(0),
            jp = "{".charCodeAt(0),
            qp = "}".charCodeAt(0),
            Cp = ";".charCodeAt(0),
            ip = "*".charCodeAt(0),
            Up = ":".charCodeAt(0),
            rp = "@".charCodeAt(0),
            dp = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Vp = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            vp = /.[\r\n"'(/\\]/,
            Sp = /[\da-f]/i;
          return og = function(Rp) {
            let Fp, Ap, yp, sp, Jp, Lp, kp, Mp, np, Xp, mp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Wp = Rp.css.valueOf(),
              cp = mp.ignoreErrors,
              Gp = Wp.length,
              wp = 0,
              Pp = [],
              Hp = [];

            function Yp(pp) {
              throw Rp.error("Unclosed " + pp, wp)
            }
            return {
              back: function(pp) {
                Hp.push(pp)
              },
              endOfFile: function() {
                return 0 === Hp.length && wp >= Gp
              },
              nextToken: function(Rp) {
                if (Hp.length) return Hp.pop();
                if (wp >= Gp) return;
                let mp = !!Rp && Rp.ignoreUnclosed;
                switch (Fp = Wp.charCodeAt(wp), Fp) {
                  case Tp:
                  case zp:
                  case Dp:
                  case ap:
                  case Op:
                    Ap = wp;
                    do {
                      Ap += 1, Fp = Wp.charCodeAt(Ap)
                    } while (Fp === zp || Fp === Tp || Fp === Dp || Fp === ap || Fp === Op);
                    Xp = ["space", Wp.slice(wp, Ap)], wp = Ap - 1;
                    break;
                  case Bp:
                  case Ip:
                  case jp:
                  case qp:
                  case Up:
                  case Cp:
                  case bp: {
                    let pp = String.fromCharCode(Fp);
                    Xp = [pp, pp, wp];
                    break
                  }
                  case lp:
                    if (Mp = Pp.length ? Pp.pop()[1] : "", np = Wp.charCodeAt(wp + 1), "url" === Mp && np !== pp && np !== op && np !== zp && np !== Tp && np !== Dp && np !== Op && np !== ap) {
                      Ap = wp;
                      do {
                        if (Lp = !1, Ap = Wp.indexOf(")", Ap + 1), -1 === Ap) {
                          if (cp || mp) {
                            Ap = wp;
                            break
                          }
                          Yp("bracket")
                        }
                        for (kp = Ap; Wp.charCodeAt(kp - 1) === gp;) kp -= 1, Lp = !Lp
                      } while (Lp);
                      Xp = ["brackets", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap
                    } else Ap = Wp.indexOf(")", wp + 1), sp = Wp.slice(wp, Ap + 1), -1 === Ap || vp.test(sp) ? Xp = ["(", "(", wp] : (Xp = ["brackets", sp, wp, Ap], wp = Ap);
                    break;
                  case pp:
                  case op:
                    yp = Fp === pp ? "'" : '"', Ap = wp;
                    do {
                      if (Lp = !1, Ap = Wp.indexOf(yp, Ap + 1), -1 === Ap) {
                        if (cp || mp) {
                          Ap = wp + 1;
                          break
                        }
                        Yp("string")
                      }
                      for (kp = Ap; Wp.charCodeAt(kp - 1) === gp;) kp -= 1, Lp = !Lp
                    } while (Lp);
                    Xp = ["string", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap;
                    break;
                  case rp:
                    dp.lastIndex = wp + 1, dp.test(Wp), Ap = 0 === dp.lastIndex ? Wp.length - 1 : dp.lastIndex - 2, Xp = ["at-word", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap;
                    break;
                  case gp:
                    for (Ap = wp, Jp = !0; Wp.charCodeAt(Ap + 1) === gp;) Ap += 1, Jp = !Jp;
                    if (Fp = Wp.charCodeAt(Ap + 1), Jp && Fp !== Zp && Fp !== zp && Fp !== Tp && Fp !== Dp && Fp !== ap && Fp !== Op && (Ap += 1, Sp.test(Wp.charAt(Ap)))) {
                      for (; Sp.test(Wp.charAt(Ap + 1));) Ap += 1;
                      Wp.charCodeAt(Ap + 1) === zp && (Ap += 1)
                    }
                    Xp = ["word", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap;
                    break;
                  default:
                    Fp === Zp && Wp.charCodeAt(wp + 1) === ip ? (Ap = Wp.indexOf("*/", wp + 2) + 1, 0 === Ap && (cp || mp ? Ap = Wp.length : Yp("comment")), Xp = ["comment", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap) : (Vp.lastIndex = wp + 1, Vp.test(Wp), Ap = 0 === Vp.lastIndex ? Wp.length - 1 : Vp.lastIndex - 2, Xp = ["word", Wp.slice(wp, Ap + 1), wp, Ap], Pp.push(Xp), wp = Ap)
                }
                return wp++, Xp
              },
              position: function() {
                return wp
              }
            }
          }, og
        }(),
        gp = Wg(),
        Zp = ug(),
        Tp = Yg(),
        zp = Qg();
      const Op = {
        empty: !0,
        space: !0
      };
      return lg = class {
        constructor(pp) {
          this.input = pp, this.root = new Tp, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: pp,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(pp) {
          let op, gp, Tp, zp = new Zp;
          zp.name = pp[1].slice(1), "" === zp.name && this.unnamedAtrule(zp, pp), this.init(zp, pp[2]);
          let Op = !1,
            Dp = !1,
            ap = [],
            Bp = [];
          for (; !this.tokenizer.endOfFile();) {
            if (op = (pp = this.tokenizer.nextToken())[0], "(" === op || "[" === op ? Bp.push("(" === op ? ")" : "]") : "{" === op && Bp.length > 0 ? Bp.push("}") : op === Bp[Bp.length - 1] && Bp.pop(), 0 === Bp.length) {
              if (";" === op) {
                zp.source.end = this.kS(pp[2]), zp.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === op) {
                Dp = !0;
                break
              }
              if ("}" === op) {
                if (ap.length > 0) {
                  for (Tp = ap.length - 1, gp = ap[Tp]; gp && "space" === gp[0];) gp = ap[--Tp];
                  gp && (zp.source.end = this.kS(gp[3] || gp[2]), zp.source.end.offset++)
                }
                this.end(pp);
                break
              }
              ap.push(pp)
            } else ap.push(pp);
            if (this.tokenizer.endOfFile()) {
              Op = !0;
              break
            }
          }
          zp.raws.between = this.spacesAndCommentsFromEnd(ap), ap.length ? (zp.raws.afterName = this.spacesAndCommentsFromStart(ap), this.raw(zp, "params", ap), Op && (pp = ap[ap.length - 1], zp.source.end = this.kS(pp[3] || pp[2]), zp.source.end.offset++, this.spaces = zp.raws.between, zp.raws.between = "")) : (zp.raws.afterName = "", zp.params = ""), Dp && (zp.nodes = [], this.current = zp)
        }
        checkMissedSemicolon(pp) {
          let op = this.colon(pp);
          if (!1 === op) return;
          let gp, Zp = 0;
          for (let Tp = op - 1; Tp >= 0 && (gp = pp[Tp], "space" === gp[0] || (Zp += 1, 2 !== Zp)); Tp--);
          throw this.input.error("Missed semicolon", "word" === gp[0] ? gp[3] + 1 : gp[2])
        }
        colon(pp) {
          let op, gp, Zp, Tp = 0;
          for (let [zp, Op] of pp.entries()) {
            if (op = Op, gp = op[0], "(" === gp && (Tp += 1), ")" === gp && (Tp -= 1), 0 === Tp && ":" === gp) {
              if (Zp) {
                if ("word" === Zp[0] && "progid" === Zp[1]) continue;
                return zp
              }
              this.doubleColon(op)
            }
            Zp = op
          }
          return !1
        }
        comment(pp) {
          let op = new gp;
          this.init(op, pp[2]), op.source.end = this.kS(pp[3] || pp[2]), op.source.end.offset++;
          let Zp = pp[1].slice(2, -2);
          if (/^\s*$/.test(Zp)) op.text = "", op.raws.left = Zp, op.raws.right = "";
          else {
            let pp = Zp.match(/^(\s*)([^]*\S)(\s*)$/);
            op.text = pp[2], op.raws.left = pp[1], op.raws.right = pp[3]
          }
        }
        createTokenizer() {
          this.tokenizer = op(this.input)
        }
        decl(op, gp) {
          let Zp = new pp;
          this.init(Zp, op[0][2]);
          let Tp, zp = op[op.length - 1];
          for (";" === zp[0] && (this.semicolon = !0, op.pop()), Zp.source.end = this.kS(zp[3] || zp[2] || function(pp) {
              for (let op = pp.length - 1; op >= 0; op--) {
                let gp = pp[op],
                  Zp = gp[3] || gp[2];
                if (Zp) return Zp
              }
            }(op)), Zp.source.end.offset++;
            "word" !== op[0][0];) 1 === op.length && this.unknownWord(op), Zp.raws.before += op.shift()[1];
          for (Zp.source.start = this.kS(op[0][2]), Zp.prop = ""; op.length;) {
            let pp = op[0][0];
            if (":" === pp || "space" === pp || "comment" === pp) break;
            Zp.prop += op.shift()[1]
          }
          for (Zp.raws.between = ""; op.length;) {
            if (Tp = op.shift(), ":" === Tp[0]) {
              Zp.raws.between += Tp[1];
              break
            }
            "word" === Tp[0] && /\w/.test(Tp[1]) && this.unknownWord([Tp]), Zp.raws.between += Tp[1]
          }
          "_" !== Zp.prop[0] && "*" !== Zp.prop[0] || (Zp.raws.before += Zp.prop[0], Zp.prop = Zp.prop.slice(1));
          let Op, Dp = [];
          for (; op.length && (Op = op[0][0], "space" === Op || "comment" === Op);) Dp.push(op.shift());
          this.precheckMissedSemicolon(op);
          for (let pp = op.length - 1; pp >= 0; pp--) {
            if (Tp = op[pp], "!important" === Tp[1].toLowerCase()) {
              Zp.important = !0;
              let gp = this.stringFrom(op, pp);
              gp = this.spacesFromEnd(op) + gp, " !important" !== gp && (Zp.raws.important = gp);
              break
            }
            if ("important" === Tp[1].toLowerCase()) {
              let gp = op.slice(0),
                Tp = "";
              for (let op = pp; op > 0; op--) {
                let pp = gp[op][0];
                if (0 === Tp.trim().indexOf("!") && "space" !== pp) break;
                Tp = gp.pop()[1] + Tp
              }
              0 === Tp.trim().indexOf("!") && (Zp.important = !0, Zp.raws.important = Tp, op = gp)
            }
            if ("space" !== Tp[0] && "comment" !== Tp[0]) break
          }
          op.some((pp => "space" !== pp[0] && "comment" !== pp[0])) && (Zp.raws.between += Dp.map((pp => pp[1])).join(""), Dp = []), this.raw(Zp, "value", Dp.concat(op), gp), Zp.value.includes(":") && !gp && this.checkMissedSemicolon(op)
        }
        doubleColon(pp) {
          throw this.input.error("Double colon", {
            offset: pp[2]
          }, {
            offset: pp[2] + pp[1].length
          })
        }
        emptyRule(pp) {
          let op = new zp;
          this.init(op, pp[2]), op.selector = "", op.raws.between = "", this.current = op
        }
        end(pp) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.kS(pp[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(pp)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.kS(this.tokenizer.position())
        }
        freeSemicolon(pp) {
          if (this.spaces += pp[1], this.current.nodes) {
            let pp = this.current.nodes[this.current.nodes.length - 1];
            pp && "rule" === pp.type && !pp.raws.ownSemicolon && (pp.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        kS(pp) {
          let op = this.input.fromOffset(pp);
          return {
            column: op.col,
            line: op.line,
            offset: pp
          }
        }
        init(pp, op) {
          this.current.push(pp), pp.source = {
            input: this.input,
            start: this.kS(op)
          }, pp.raws.before = this.spaces, this.spaces = "", "comment" !== pp.type && (this.semicolon = !1)
        }
        other(pp) {
          let op = !1,
            gp = null,
            Zp = !1,
            Tp = null,
            zp = [],
            Op = pp[1].startsWith("--"),
            Dp = [],
            ap = pp;
          for (; ap;) {
            if (gp = ap[0], Dp.push(ap), "(" === gp || "[" === gp) Tp || (Tp = ap), zp.push("(" === gp ? ")" : "]");
            else if (Op && Zp && "{" === gp) Tp || (Tp = ap), zp.push("}");
            else if (0 === zp.length) {
              if (";" === gp) {
                if (Zp) return void this.decl(Dp, Op);
                break
              }
              if ("{" === gp) return void this.rule(Dp);
              if ("}" === gp) {
                this.tokenizer.back(Dp.pop()), op = !0;
                break
              }
              ":" === gp && (Zp = !0)
            } else gp === zp[zp.length - 1] && (zp.pop(), 0 === zp.length && (Tp = null));
            ap = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (op = !0), zp.length > 0 && this.unclosedBracket(Tp), op && Zp) {
            if (!Op)
              for (; Dp.length && (ap = Dp[Dp.length - 1][0], "space" === ap || "comment" === ap);) this.tokenizer.back(Dp.pop());
            this.decl(Dp, Op)
          } else this.unknownWord(Dp)
        }
        parse() {
          let pp;
          for (; !this.tokenizer.endOfFile();) switch (pp = this.tokenizer.nextToken(), pp[0]) {
            case "space":
              this.spaces += pp[1];
              break;
            case ";":
              this.freeSemicolon(pp);
              break;
            case "}":
              this.end(pp);
              break;
            case "comment":
              this.comment(pp);
              break;
            case "at-word":
              this.atrule(pp);
              break;
            case "{":
              this.emptyRule(pp);
              break;
            default:
              this.other(pp)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(pp, op, gp, Zp) {
          let Tp, zp, Dp, ap, Bp = gp.length,
            Ip = "",
            lp = !0;
          for (let bp = 0; bp < Bp; bp += 1) Tp = gp[bp], zp = Tp[0], "space" !== zp || bp !== Bp - 1 || Zp ? "comment" === zp ? (ap = gp[bp - 1] ? gp[bp - 1][0] : "empty", Dp = gp[bp + 1] ? gp[bp + 1][0] : "empty", Op[ap] || Op[Dp] || "," === Ip.slice(-1) ? lp = !1 : Ip += Tp[1]) : Ip += Tp[1] : lp = !1;
          if (!lp) {
            let Zp = gp.reduce(((pp, op) => pp + op[1]), "");
            pp.raws[op] = {
              raw: Zp,
              value: Ip
            }
          }
          pp[op] = Ip
        }
        rule(pp) {
          pp.pop();
          let op = new zp;
          this.init(op, pp[0][2]), op.raws.between = this.spacesAndCommentsFromEnd(pp), this.raw(op, "selector", pp), this.current = op
        }
        spacesAndCommentsFromEnd(pp) {
          let op, gp = "";
          for (; pp.length && (op = pp[pp.length - 1][0], "space" === op || "comment" === op);) gp = pp.pop()[1] + gp;
          return gp
        }
        spacesAndCommentsFromStart(pp) {
          let op, gp = "";
          for (; pp.length && (op = pp[0][0], "space" === op || "comment" === op);) gp += pp.shift()[1];
          return gp
        }
        spacesFromEnd(pp) {
          let op, gp = "";
          for (; pp.length && (op = pp[pp.length - 1][0], "space" === op);) gp = pp.pop()[1] + gp;
          return gp
        }
        stringFrom(pp, op) {
          let gp = "";
          for (let Zp = op; Zp < pp.length; Zp++) gp += pp[Zp][1];
          return pp.splice(op, pp.length - op), gp
        }
        unclosedBlock() {
          let pp = this.current.source.start;
          throw this.input.error("Unclosed block", pp.line, pp.column)
        }
        unclosedBracket(pp) {
          throw this.input.error("Unclosed bracket", {
            offset: pp[2]
          }, {
            offset: pp[2] + 1
          })
        }
        unexpectedClose(pp) {
          throw this.input.error("Unexpected }", {
            offset: pp[2]
          }, {
            offset: pp[2] + 1
          })
        }
        unknownWord(pp) {
          throw this.input.error("Unknown word", {
            offset: pp[0][2]
          }, {
            offset: pp[0][2] + pp[0][1].length
          })
        }
        unnamedAtrule(pp, op) {
          throw this.input.error("At-rule without name", {
            offset: op[2]
          }, {
            offset: op[2] + op[1].length
          })
        }
      }
    }

    function hg() {
      if (qg) return jg;
      qg = 1;
      let pp = cg(),
        op = Eg(),
        gp = Xg();

      function Zp(pp, Zp) {
        let Tp = new gp(pp, Zp),
          zp = new op(Tp);
        try {
          zp.parse()
        } catch (Op) {
          throw Op
        }
        return zp.root
      }
      return jg = Zp, Zp.default = Zp, pp.registerParse(Zp), jg
    }

    function tg() {
      if (ig) return Cg;
      ig = 1;
      let {
        isClean: pp,
        my: op
      } = yg(), gp = mg(), Zp = Jg(), Tp = cg(), zp = Gg(), Op = (wg(), Hg()), Dp = hg(), ap = Yg();
      const Bp = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Ip = {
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
        lp = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bp(pp) {
        return "object" === typeof pp && "function" === typeof pp.then
      }

      function jp(pp) {
        let op = !1,
          gp = Bp[pp.type];
        return "decl" === pp.type ? op = pp.prop.toLowerCase() : "atrule" === pp.type && (op = pp.name.toLowerCase()), op && pp.append ? [gp, gp + "-" + op, 0, gp + "Exit", gp + "Exit-" + op] : op ? [gp, gp + "-" + op, gp + "Exit", gp + "Exit-" + op] : pp.append ? [gp, 0, gp + "Exit"] : [gp, gp + "Exit"]
      }

      function qp(pp) {
        let op;
        return op = "document" === pp.type ? ["Document", 0, "DocumentExit"] : "root" === pp.type ? ["Root", 0, "RootExit"] : jp(pp), {
          eventIndex: 0,
          events: op,
          iterator: 0,
          node: pp,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Cp(op) {
        return op[pp] = !1, op.nodes && op.nodes.forEach((pp => Cp(pp))), op
      }
      let ip = {};
      class Up {
        constructor(pp, gp, Zp) {
          let zp;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof gp || null === gp || "root" !== gp.type && "document" !== gp.type)
            if (gp instanceof Up || gp instanceof Op) zp = Cp(gp.root), gp.map && ("undefined" === typeof Zp.map && (Zp.map = {}), Zp.map.inline || (Zp.map.inline = !1), Zp.map.prev = gp.map);
            else {
              let pp = Dp;
              Zp.syntax && (pp = Zp.syntax.parse), Zp.parser && (pp = Zp.parser), pp.parse && (pp = pp.parse);
              try {
                zp = pp(gp, Zp)
              } catch (ap) {
                this.processed = !0, this.error = ap
              }
              zp && !zp[op] && Tp.rebuild(zp)
            }
          else zp = Cp(gp);
          this.result = new Op(pp, zp, Zp), this.helpers = {
            ...ip,
            postcss: ip,
            result: this.result
          }, this.plugins = this.processor.plugins.map((pp => "object" === typeof pp && pp.prepare ? {
            ...pp,
            ...pp.prepare(this.result)
          } : pp))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (pp) {
          return this.async().catch(pp)
        } finally(pp) {
          return this.async().then(pp, pp)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(pp, op) {
          let gp = this.result.lastPlugin;
          try {
            op && op.addToError(pp), this.error = pp, "CssSyntaxError" !== pp.name || pp.plugin ? gp.postcssVersion : (pp.plugin = gp.postcssPlugin, pp.setMessage())
          } catch (Zp) {
            console && console.error && console.error(Zp)
          }
          return pp
        }
        prepareVisitors() {
          this.listeners = {};
          let pp = (pp, op, gp) => {
            this.listeners[op] || (this.listeners[op] = []), this.listeners[op].push([pp, gp])
          };
          for (let op of this.plugins)
            if ("object" === typeof op)
              for (let gp in op) {
                if (!Ip[gp] && /^[A-Z]/.test(gp)) throw new Error(`Unknown event ${gp} in ${op.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!lp[gp])
                  if ("object" === typeof op[gp])
                    for (let Zp in op[gp]) pp(op, "*" === Zp ? gp : gp + "-" + Zp.toLowerCase(), op[gp][Zp]);
                  else "function" === typeof op[gp] && pp(op, gp, op[gp])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let pp = 0; pp < this.plugins.length; pp++) {
            let gp = this.plugins[pp],
              Zp = this.runOnRoot(gp);
            if (bp(Zp)) try {
              await Zp
            } catch (op) {
              throw this.handleError(op)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let op = this.result.root;
            for (; !op[pp];) {
              op[pp] = !0;
              let Zp = [qp(op)];
              for (; Zp.length > 0;) {
                let pp = this.visitTick(Zp);
                if (bp(pp)) try {
                  await pp
                } catch (gp) {
                  let pp = Zp[Zp.length - 1].node;
                  throw this.handleError(gp, pp)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [pp, Zp] of this.listeners.OnceExit) {
                this.result.lastPlugin = pp;
                try {
                  if ("document" === op.type) {
                    let pp = op.nodes.map((pp => Zp(pp, this.helpers)));
                    await Promise.all(pp)
                  } else await Zp(op, this.helpers)
                } catch (gp) {
                  throw this.handleError(gp)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(pp) {
          this.result.lastPlugin = pp;
          try {
            if ("object" === typeof pp && pp.Once) {
              if ("document" === this.result.root.type) {
                let op = this.result.root.nodes.map((op => pp.Once(op, this.helpers)));
                return bp(op[0]) ? Promise.all(op) : op
              }
              return pp.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof pp) return pp(this.result.root, this.result)
          } catch (op) {
            throw this.handleError(op)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let pp = this.result.opts,
            op = Zp;
          pp.syntax && (op = pp.syntax.stringify), pp.stringifier && (op = pp.stringifier), op.stringify && (op = op.stringify);
          let Tp = new gp(op, this.result.root, this.result.opts).generate();
          return this.result.css = Tp[0], this.result.map = Tp[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let pp of this.plugins) {
            if (bp(this.runOnRoot(pp))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let op = this.result.root;
            for (; !op[pp];) op[pp] = !0, this.walkSync(op);
            if (this.listeners.OnceExit)
              if ("document" === op.type)
                for (let pp of op.nodes) this.visitSync(this.listeners.OnceExit, pp);
              else this.visitSync(this.listeners.OnceExit, op)
          }
          return this.result
        }
        then(pp, op) {
          return this.async().then(pp, op)
        }
        toString() {
          return this.css
        }
        visitSync(pp, op) {
          for (let [Zp, Tp] of pp) {
            let pp;
            this.result.lastPlugin = Zp;
            try {
              pp = Tp(op, this.helpers)
            } catch (gp) {
              throw this.handleError(gp, op.proxyOf)
            }
            if ("root" !== op.type && "document" !== op.type && !op.parent) return !0;
            if (bp(pp)) throw this.getAsyncError()
          }
        }
        visitTick(op) {
          let gp = op[op.length - 1],
            {
              node: Zp,
              visitors: Tp
            } = gp;
          if ("root" !== Zp.type && "document" !== Zp.type && !Zp.parent) return void op.pop();
          if (Tp.length > 0 && gp.visitorIndex < Tp.length) {
            let [pp, op] = Tp[gp.visitorIndex];
            gp.visitorIndex += 1, gp.visitorIndex === Tp.length && (gp.visitors = [], gp.visitorIndex = 0), this.result.lastPlugin = pp;
            try {
              return op(Zp.toProxy(), this.helpers)
            } catch (Op) {
              throw this.handleError(Op, Zp)
            }
          }
          if (0 !== gp.iterator) {
            let Tp, zp = gp.iterator;
            for (; Tp = Zp.nodes[Zp.indexes[zp]];)
              if (Zp.indexes[zp] += 1, !Tp[pp]) return Tp[pp] = !0, void op.push(qp(Tp));
            gp.iterator = 0, delete Zp.indexes[zp]
          }
          let zp = gp.events;
          for (; gp.eventIndex < zp.length;) {
            let op = zp[gp.eventIndex];
            if (gp.eventIndex += 1, 0 === op) return void(Zp.nodes && Zp.nodes.length && (Zp[pp] = !0, gp.iterator = Zp.getIterator()));
            if (this.listeners[op]) return void(gp.visitors = this.listeners[op])
          }
          op.pop()
        }
        walkSync(op) {
          op[pp] = !0;
          let gp = jp(op);
          for (let Zp of gp)
            if (0 === Zp) op.nodes && op.each((op => {
              op[pp] || this.walkSync(op)
            }));
            else {
              let pp = this.listeners[Zp];
              if (pp && this.visitSync(pp, op.toProxy())) return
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
      return Up.registerPostcss = pp => {
        ip = pp
      }, Cg = Up, Up.default = Up, ap.registerLazyResult(Up), zp.registerLazyResult(Up), Cg
    }

    function eg() {
      if (Vg) return dg;
      Vg = 1;
      let pp = function() {
          if (rg) return Ug;
          rg = 1;
          let pp = mg(),
            op = Jg(),
            gp = (wg(), hg());
          const Zp = Hg();
          class Tp {
            constructor(gp, Tp, zp) {
              let Op;
              Tp = Tp.toString(), this.stringified = !1, this._processor = gp, this._css = Tp, this._opts = zp, this._map = void 0;
              let Dp = op;
              this.result = new Zp(this._processor, Op, this._opts), this.result.css = Tp;
              let ap = this;
              Object.defineProperty(this.result, "root", {
                get: () => ap.root
              });
              let Bp = new pp(Dp, Op, this._opts, Tp);
              if (Bp.isMap()) {
                let [pp, op] = Bp.generate();
                pp && (this.result.css = pp), op && (this.result.map = op)
              } else Bp.clearAnnotation(), this.result.css = Bp.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (pp) {
              return this.async().catch(pp)
            } finally(pp) {
              return this.async().then(pp, pp)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(pp, op) {
              return this.async().then(pp, op)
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
              let pp, op = gp;
              try {
                pp = op(this._css, this._opts)
              } catch (Zp) {
                this.error = Zp
              }
              if (this.error) throw this.error;
              return this._root = pp, pp
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ug = Tp, Tp.default = Tp, Ug
        }(),
        op = tg(),
        gp = Gg(),
        Zp = Yg();
      class Tp {
        constructor() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(pp)
        }
        normalize(pp) {
          let op = [];
          for (let gp of pp)
            if (!0 === gp.postcss ? gp = gp() : gp.postcss && (gp = gp.postcss), "object" === typeof gp && Array.isArray(gp.plugins)) op = op.concat(gp.plugins);
            else if ("object" === typeof gp && gp.postcssPlugin) op.push(gp);
          else if ("function" === typeof gp) op.push(gp);
          else {
            if ("object" !== typeof gp || !gp.parse && !gp.stringify) throw new Error(gp + " is not a PostCSS plugin")
          }
          return op
        }
        process(gp) {
          let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Zp.parser || Zp.stringifier || Zp.syntax ? new op(this, gp, Zp) : new pp(this, gp, Zp)
        }
        use(pp) {
          return this.plugins = this.plugins.concat(this.normalize([pp])), this
        }
      }
      return dg = Tp, Tp.default = Tp, Zp.registerProcessor(Tp), gp.registerProcessor(Tp), dg
    }
    const fg = qo(function() {
      if (Fg) return Rg;
      Fg = 1;
      let pp = Ro(),
        op = kg(),
        gp = tg(),
        Zp = cg(),
        Tp = eg(),
        zp = Jg(),
        Op = function() {
          if (Sg) return vg;
          Sg = 1;
          let pp = kg(),
            op = ng(),
            gp = Wg(),
            Zp = ug(),
            Tp = Xg(),
            zp = Yg(),
            Op = Qg();

          function Dp(ap, Bp) {
            if (Array.isArray(ap)) return ap.map((pp => Dp(pp)));
            let {
              inputs: Ip,
              ...lp
            } = ap;
            if (Ip) {
              Bp = [];
              for (let pp of Ip) {
                let gp = {
                  ...pp,
                  __proto__: Tp.prototype
                };
                gp.map && (gp.map = {
                  ...gp.map,
                  __proto__: op.prototype
                }), Bp.push(gp)
              }
            }
            if (lp.nodes && (lp.nodes = ap.nodes.map((pp => Dp(pp, Bp)))), lp.source) {
              let {
                inputId: pp,
                ...op
              } = lp.source;
              lp.source = op, null != pp && (lp.source.input = Bp[pp])
            }
            if ("root" === lp.type) return new zp(lp);
            if ("decl" === lp.type) return new pp(lp);
            if ("rule" === lp.type) return new Op(lp);
            if ("comment" === lp.type) return new gp(lp);
            if ("atrule" === lp.type) return new Zp(lp);
            throw new Error("Unknown node type: " + ap.type)
          }
          return vg = Dp, Dp.default = Dp, vg
        }(),
        Dp = Gg(),
        ap = Pg(),
        Bp = Wg(),
        Ip = ug(),
        lp = Hg(),
        bp = Xg(),
        jp = hg(),
        qp = xg(),
        Cp = Qg(),
        ip = Yg(),
        Up = Lg();

      function rp() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return 1 === op.length && Array.isArray(op[0]) && (op = op[0]), new Tp(op)
      }
      return rp.plugin = function(pp, op) {
        let gp, Zp = !1;

        function zp() {
          console && console.warn && !Zp && (Zp = !0, console.warn(pp + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(pp + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let gp = op(...arguments);
          return gp.postcssPlugin = pp, gp.postcssVersion = (new Tp).version, gp
        }
        return Object.defineProperty(zp, "postcss", {
          get: () => (gp || (gp = zp()), gp)
        }), zp.process = function(pp, op, gp) {
          return rp([zp(gp)]).process(pp, op)
        }, zp
      }, rp.stringify = zp, rp.parse = jp, rp.fromJSON = Op, rp.list = qp, rp.comment = pp => new Bp(pp), rp.atRule = pp => new Ip(pp), rp.decl = pp => new op(pp), rp.rule = pp => new Cp(pp), rp.root = pp => new ip(pp), rp.document = pp => new Dp(pp), rp.CssSyntaxError = pp, rp.Declaration = op, rp.kZp = Zp, rp.Processor = Tp, rp.Document = Dp, rp.Comment = Bp, rp.Warning = ap, rp.AtRule = Ip, rp.Result = lp, rp.Input = bp, rp.Rule = Cp, rp.Root = ip, rp.Node = Up, gp.registerPostcss(rp), Rg = rp, rp.default = rp, Rg
    }());
    fg.stringify, fg.fromJSON, fg.plugin, fg.parse, fg.list, fg.document, fg.comment, fg.atRule, fg.rule, fg.decl, fg.root, fg.CssSyntaxError, fg.Declaration, fg.kZp, fg.Processor, fg.Document, fg.Comment, fg.Warning, fg.AtRule, fg.Result, fg.Input, fg.Rule, fg.Root, fg.Node;
    const Kg = {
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

    function Ng(pp, op) {
      const gp = null == op ? void 0 : op.stylesWithHoverClass.get(pp);
      if (gp) return gp;
      let Zp = pp;
      try {
        Zp = fg([bo, jo]).process(pp).css
      } catch (Tp) {
        console.warn("Failed to adapt css for replay", Tp)
      }
      return null == op || op.stylesWithHoverClass.set(pp, Zp), Zp
    }

    function pZ() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const oZ = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      gZ = new WeakSet;

    function ZZ(pp) {
      if (pp.UNSAFE_allowUnprotectedRebuild) return;
      const op = pp.doc.defaultView;
      if (op && (!gZ.has(pp.doc) || ! function(pp) {
          if (!pp || "IFRAME" !== pp.tagName) return !1;
          if (!("sandbox" in pp)) return !1;
          const op = Array.from(pp.sandbox);
          return 1 === op.length && "allow-same-origin" === op[0]
        }(op.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function TZ(pp, op, gp, Zp) {
      const {
        doc: Tp,
        hackCss: zp,
        cache: Op
      } = Zp;
      pp.childNodes.length ? function(pp, op, gp, Zp) {
        const Tp = [];
        for (const Ip of pp.childNodes) Ip.type === ap.Text && Tp.push(Ip);
        const zp = op.split("/* rr_split */");
        for (; zp.length > 1 && zp.length > Tp.length;) zp.splice(-2, 2, zp.slice(-2).join(""));
        let Op = "";
        gp && (Op = Ng(zp.join(""), Zp));
        let Dp = 0,
          Bp = -1;
        for (let ap = 0; ap < Tp.length && ap !== zp.length; ap++) {
          const pp = Tp[ap];
          let op = zp[ap];
          const Zp = ap < zp.length - 1 ? zp[ap + 1] : null;
          if (gp && Zp) {
            let pp = Dp,
              gp = Zp.length;
            gp = Math.min(gp, 30);
            let Tp = !1;
            for (; gp > 2; gp--) {
              const op = Zp.substring(0, gp),
                zp = Op.substring(Dp).indexOf(op);
              if (Tp = -1 !== zp, Tp) {
                pp += zp;
                break
              }
            }
            Tp || (pp += op.length), op = Op.substring(Dp, pp), Dp = pp
          } else gp && (op = Op.substring(Dp)); - 1 !== Bp && (op = op.substring(Bp)), Zp && (-1 !== Bp || op.endsWith("0p") && Zp.startsWith("x")) && (Bp = Zp.indexOf("}"), -1 !== Bp && (Bp += 1, op += Zp.substring(0, Bp))), pp.textContent = op
        }
      }(pp, gp, zp, Op) : (zp && (gp = Ng(gp, Op)), op.appendChild(Tp.createTextNode(gp)))
    }

    function zZ(pp, op) {
      var gp;
      const {
        doc: Zp,
        hackCss: Tp,
        cache: zp
      } = op;
      switch (pp.type) {
        case ap.Document:
          return Zp.implementation.createDocument(null, "", null);
        case ap.DocumentType:
          return Zp.implementation.createDocumentType(pp.name || "html", pp.publicId, pp.systemId);
        case ap.Element: {
          const Tp = function(pp) {
            let op = Kg[pp.tagName] ? Kg[pp.tagName] : pp.tagName;
            return "link" === op && pp.attributes._cssText && (op = "style"), op
          }(pp);
          let zp;
          pp.isSVG ? zp = Zp.createElementNS("http://www.w3.org/2000/svg", Tp) : (pp.isCustom && (null == (gp = Zp.defaultView) ? void 0 : gp.customElements) && !Zp.defaultView.customElements.get(pp.tagName) && Zp.defaultView.customElements.define(pp.tagName, class extends Zp.defaultView.HTMLElement {}), zp = Zp.createElement(Tp));
          const Dp = {};
          for (const gp in pp.attributes) {
            if (!Object.prototype.hasOwnProperty.call(pp.attributes, gp)) continue;
            let ap = pp.attributes[gp];
            if (("option" !== Tp || "selected" !== gp || !1 !== ap) && null !== ap)
              if (!0 === ap && (ap = ""), gp.startsWith("rr_")) Dp[gp] = ap;
              else {
                if ("string" !== typeof ap);
                else {
                  if ("style" === Tp && "_cssText" === gp) {
                    TZ(pp, zp, ap, op);
                    continue
                  }
                  if ("textarea" === Tp && "value" === gp) {
                    zp.appendChild(Zp.createTextNode(ap)), pp.childNodes = [];
                    continue
                  }
                }
                try {
                  if (pp.isSVG && "xlink:href" === gp) zp.setAttributeNS("http://www.w3.org/1999/xlink", gp, ap.toString());
                  else if ("onload" === gp || "onclick" === gp || "onmouse" === gp.substring(0, 7)) zp.setAttribute("_" + gp, ap.toString());
                  else {
                    if ("meta" === Tp && "Content-Security-Policy" === pp.attributes["http-equiv"] && "content" === gp) {
                      zp.setAttribute("csp-content", ap.toString());
                      continue
                    }
                    "link" === Tp && ("preload" === pp.attributes.rel && "script" === pp.attributes.as || "modulepreload" === pp.attributes.rel) || "link" === Tp && "prefetch" === pp.attributes.rel && "string" === typeof pp.attributes.href && "js" === Mp(pp.attributes.href) || ("img" === Tp && pp.attributes.srcset && pp.attributes.rr_dataURL ? zp.setAttribute("rrweb-original-srcset", pp.attributes.srcset) : zp.setAttribute(gp, ap.toString()))
                  }
                } catch (Op) {}
              }
          }
          for (const op in Dp) {
            const gp = Dp[op];
            if ("canvas" === Tp && "rr_dataURL" === op) {
              const pp = Zp.createElement("img");
              pp.onload = () => {
                const op = zp.getContext("2d");
                op && op.drawImage(pp, 0, 0, pp.width, pp.height)
              }, pp.src = gp.toString(), zp.RRNodeType && (zp.rr_dataURL = gp.toString())
            } else if ("img" === Tp && "rr_dataURL" === op) {
              const op = zp;
              op.currentSrc.startsWith("data:") || (op.setAttribute("rrweb-original-src", pp.attributes.src), op.src = gp.toString())
            }
            if ("rr_width" === op) zp.style.setProperty("width", gp.toString());
            else if ("rr_height" === op) zp.style.setProperty("height", gp.toString());
            else if ("rr_mediaCurrentTime" === op && "number" === typeof gp) zp.currentTime = gp;
            else if ("rr_mediaState" === op) switch (gp) {
              case "played":
                zp.play().catch((pp => console.warn("media playback error", pp)));
                break;
              case "paused":
                zp.pause()
            } else "rr_mediaPlaybackRate" === op && "number" === typeof gp ? zp.playbackRate = gp : "rr_mediaMuted" === op && "boolean" === typeof gp ? zp.muted = gp : "rr_mediaLoop" === op && "boolean" === typeof gp ? zp.loop = gp : "rr_mediaVolume" === op && "number" === typeof gp ? zp.volume = gp : "rr_open_mode" === op && zp.setAttribute("rr_open_mode", gp)
          }
          if (pp.isShadowHost)
            if (zp.shadowRoot)
              for (; zp.shadowRoot.firstChild;) zp.shadowRoot.removeChild(zp.shadowRoot.firstChild);
            else zp.attachShadow({
              mode: "open"
            });
          return "input" !== Tp && "textarea" !== Tp || zp.setAttribute("autocomplete", "off"), zp
        }
        case ap.Text:
          return pp.isStyle && Tp ? Zp.createTextNode(Ng(pp.textContent, zp)) : Zp.createTextNode(pp.textContent);
        case ap.CDATA:
          return Zp.createCDATASection(pp.textContent);
        case ap.Comment:
          return Zp.createComment(pp.textContent);
        default:
          return null
      }
    }

    function OZ(pp, op) {
      const {
        doc: gp,
        mirror: Zp,
        skipChild: Tp = !1,
        hackCss: zp = !0,
        afterAppend: Op,
        cache: Dp
      } = op;
      if (Zp.has(pp.id)) {
        const op = Zp.iG(pp.id),
          gp = Zp.getMeta(op);
        if (Ip = pp, (Bp = gp) && Ip && Bp.type === Ip.type && (Bp.type === ap.Document ? Bp.compatMode === Ip.compatMode : Bp.type === ap.DocumentType ? Bp.name === Ip.name && Bp.publicId === Ip.publicId && Bp.systemId === Ip.systemId : Bp.type === ap.Comment || Bp.type === ap.Text || Bp.type === ap.CDATA ? Bp.textContent === Ip.textContent : Bp.type === ap.Element && Bp.tagName === Ip.tagName && JSON.stringify(Bp.attributes) === JSON.stringify(Ip.attributes) && Bp.isSVG === Ip.isSVG && Bp.needBlock === Ip.needBlock)) return Zp.iG(pp.id)
      }
      var Bp, Ip;
      let lp = zZ(pp, {
        doc: gp,
        hackCss: zp,
        cache: Dp
      });
      if (!lp) return null;
      if (pp.rootId && Zp.iG(pp.rootId) !== gp && Zp.replace(pp.rootId, gp), pp.type === ap.Document && (gp.close(), gp.open(), "BackCompat" === pp.compatMode && pp.childNodes && pp.childNodes[0].type !== ap.DocumentType && (pp.childNodes[0].type === ap.Element && "xmlns" in pp.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === pp.childNodes[0].attributes.xmlns ? gp.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : gp.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), lp = gp), Zp.add(lp, pp), (pp.type === ap.Document || pp.type === ap.Element) && !Tp)
        for (const bp of pp.childNodes) {
          const op = OZ(bp, {
            doc: gp,
            mirror: Zp,
            skipChild: !1,
            hackCss: zp,
            afterAppend: Op,
            cache: Dp
          });
          if (op) {
            if (bp.isShadow && Vp(lp) && lp.shadowRoot) lp.shadowRoot.appendChild(op);
            else if (pp.type === ap.Document && bp.type == ap.Element) {
              const pp = op;
              let gp = null;
              pp.childNodes.forEach((pp => {
                "BODY" === pp.nodeName && (gp = pp)
              })), gp ? (pp.removeChild(gp), lp.appendChild(op), pp.appendChild(gp)) : lp.appendChild(op)
            } else lp.appendChild(op);
            Op && Op(op, bp.id)
          } else console.warn("Failed to rebuild", bp)
        }
      return lp
    }

    function DZ(pp, op) {
      ZZ(op);
      const {
        doc: gp,
        onVisit: Zp,
        hackCss: Tp = !0,
        afterAppend: zp,
        cache: Op,
        mirror: Dp = new Ap
      } = op, Bp = OZ(pp, {
        doc: gp,
        mirror: Dp,
        skipChild: !1,
        hackCss: Tp,
        afterAppend: zp,
        cache: Op
      });
      return function(pp, op) {
        for (const Zp of pp.getIds()) pp.has(Zp) && (gp = pp.iG(Zp), op(gp));
        var gp
      }(Dp, (pp => {
        Zp && Zp(pp),
          function(pp, op) {
            const gp = op.getMeta(pp);
            if ((null == gp ? void 0 : gp.type) !== ap.Element) return;
            const Zp = pp;
            for (const Tp in gp.attributes) {
              if (!Object.prototype.hasOwnProperty.call(gp.attributes, Tp) || !Tp.startsWith("rr_")) continue;
              const pp = gp.attributes[Tp];
              "rr_scrollLeft" === Tp && (Zp.scrollLeft = pp), "rr_scrollTop" === Tp && (Zp.scrollTop = pp)
            }
          }(pp, Dp)
      })), Bp
    }
    var aZ = Object.defineProperty,
      BZ = (pp, op, gp) => ((pp, op, gp) => op in pp ? aZ(pp, op, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gp
      }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
      IZ = Object.defineProperty,
      lZ = (pp, op, gp) => ((pp, op, gp) => op in pp ? IZ(pp, op, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gp
      }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp);
    Date.now().toString();
    let bZ = class {
      constructor() {
        lZ(this, "idNodeMap", new Map), lZ(this, "nodeMetaMap", new WeakMap)
      }
      getId(pp) {
        var op;
        if (!pp) return -1;
        return (null == (op = this.getMeta(pp)) ? void 0 : op.id) ?? -1
      }
      iG(pp) {
        return this.idNodeMap.get(pp) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(pp) {
        return this.nodeMetaMap.get(pp) || null
      }
      removeNodeFromMap(pp) {
        const op = this.getId(pp);
        this.idNodeMap.delete(op), pp.childNodes && pp.childNodes.forEach((pp => this.removeNodeFromMap(pp)))
      }
      has(pp) {
        return this.idNodeMap.has(pp)
      }
      hasNode(pp) {
        return this.nodeMetaMap.has(pp)
      }
      add(pp, op) {
        const gp = op.id;
        this.idNodeMap.set(gp, pp), this.nodeMetaMap.set(pp, op)
      }
      replace(pp, op) {
        const gp = this.iG(pp);
        if (gp) {
          const pp = this.nodeMetaMap.get(gp);
          pp && this.nodeMetaMap.set(op, pp)
        }
        this.idNodeMap.set(pp, op)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function jZ(pp) {
      return pp && pp.__esModule && Object.prototype.hasOwnProperty.call(pp, "default") ? pp.default : pp
    }

    function qZ(pp) {
      if (pp.__esModule) return pp;
      var op = pp.default;
      if ("function" == typeof op) {
        var gp = function pp() {
          return this instanceof pp ? Reflect.construct(op, arguments, this.constructor) : op.apply(this, arguments)
        };
        gp.prototype = op.prototype
      } else gp = {};
      return Object.defineProperty(gp, "__esModule", {
        value: !0
      }), Object.keys(pp).forEach((function(op) {
        var Zp = Object.getOwnPropertyDescriptor(pp, op);
        Object.defineProperty(gp, op, Zp.get ? Zp : {
          enumerable: !0,
          get: function() {
            return pp[op]
          }
        })
      })), gp
    }
    var CZ, iZ = {
      exports: {}
    };

    function UZ() {
      if (CZ) return iZ.exports;
      CZ = 1;
      var pp = String,
        op = function() {
          return {
            isColorSupported: !1,
            reset: pp,
            bold: pp,
            dim: pp,
            italic: pp,
            underline: pp,
            inverse: pp,
            hidden: pp,
            strikethrough: pp,
            black: pp,
            red: pp,
            green: pp,
            yellow: pp,
            blue: pp,
            magenta: pp,
            cyan: pp,
            white: pp,
            gray: pp,
            bgBlack: pp,
            bgRed: pp,
            bgGreen: pp,
            bgYellow: pp,
            bgBlue: pp,
            bgMagenta: pp,
            bgCyan: pp,
            bgWhite: pp
          }
        };
      return iZ.exports = op(), iZ.exports.createColors = op, iZ.exports
    }
    const rZ = qZ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var dZ, VZ;

    function vZ() {
      if (VZ) return dZ;
      VZ = 1;
      let pp = UZ(),
        op = rZ;
      class gp extends Error {
        constructor(pp, op, Zp, Tp, zp, Op) {
          super(pp), this.name = "CssSyntaxError", this.reason = pp, zp && (this.file = zp), Tp && (this.source = Tp), Op && (this.plugin = Op), "undefined" !== typeof op && "undefined" !== typeof Zp && ("number" === typeof op ? (this.line = op, this.column = Zp) : (this.line = op.line, this.column = op.column, this.endLine = Zp.line, this.endColumn = Zp.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, gp)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(gp) {
          if (!this.source) return "";
          let Zp = this.source;
          null == gp && (gp = pp.isColorSupported), op && gp && (Zp = op(Zp));
          let Tp, zp, Op = Zp.split(/\r?\n/),
            Dp = Math.max(this.line - 3, 0),
            ap = Math.min(this.line + 2, Op.length),
            Bp = String(ap).length;
          if (gp) {
            let {
              bold: op,
              gray: gp,
              red: Zp
            } = pp.createColors(!0);
            Tp = pp => op(Zp(pp)), zp = pp => gp(pp)
          } else Tp = zp = pp => pp;
          return Op.slice(Dp, ap).map(((pp, op) => {
            let gp = Dp + 1 + op,
              Zp = " " + (" " + gp).slice(-Bp) + " | ";
            if (gp === this.line) {
              let op = zp(Zp.replace(/\d/g, " ")) + pp.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Tp(">") + zp(Zp) + pp + "\n " + op + Tp("^")
            }
            return " " + zp(Zp) + pp
          })).join("\n")
        }
        toString() {
          let pp = this.showSourceCode();
          return pp && (pp = "\n\n" + pp + "\n"), this.name + ": " + this.message + pp
        }
      }
      return dZ = gp, gp.default = gp, dZ
    }
    var SZ, RZ, FZ, AZ, yZ, sZ, JZ, LZ, kZ, MZ, nZ, XZ, mZ, WZ, cZ, GZ, wZ, PZ, HZ, uZ, YZ, xZ, QZ, EZ, hZ, tZ, eZ, fZ, KZ, NZ, pT, oT, gT, ZT, TT, zT, OT, DT, aT, BT, IT, lT, bT, jT, qT, CT, iT, UT, rT, dT, VT, vT, ST, RT = {};

    function FT() {
      return SZ || (SZ = 1, RT.isClean = Symbol("isClean"), RT.my = Symbol("my")), RT
    }

    function AT() {
      if (FZ) return RZ;
      FZ = 1;
      const pp = {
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
      class op {
        constructor(pp) {
          this.builder = pp
        }
        atrule(pp, op) {
          let gp = "@" + pp.name,
            Zp = pp.params ? this.rawValue(pp, "params") : "";
          if ("undefined" !== typeof pp.raws.afterName ? gp += pp.raws.afterName : Zp && (gp += " "), pp.nodes) this.block(pp, gp + Zp);
          else {
            let Tp = (pp.raws.between || "") + (op ? ";" : "");
            this.builder(gp + Zp + Tp, pp)
          }
        }
        beforeAfter(pp, op) {
          let gp;
          gp = "decl" === pp.type ? this.raw(pp, null, "beforeDecl") : "comment" === pp.type ? this.raw(pp, null, "beforeComment") : "before" === op ? this.raw(pp, null, "beforeRule") : this.raw(pp, null, "beforeClose");
          let Zp = pp.parent,
            Tp = 0;
          for (; Zp && "root" !== Zp.type;) Tp += 1, Zp = Zp.parent;
          if (gp.includes("\n")) {
            let op = this.raw(pp, null, "indent");
            if (op.length)
              for (let pp = 0; pp < Tp; pp++) gp += op
          }
          return gp
        }
        block(pp, op) {
          let gp, Zp = this.raw(pp, "between", "beforeOpen");
          this.builder(op + Zp + "{", pp, "start"), pp.nodes && pp.nodes.length ? (this.body(pp), gp = this.raw(pp, "after")) : gp = this.raw(pp, "after", "emptyBody"), gp && this.builder(gp), this.builder("}", pp, "end")
        }
        body(pp) {
          let op = pp.nodes.length - 1;
          for (; op > 0 && "comment" === pp.nodes[op].type;) op -= 1;
          let gp = this.raw(pp, "semicolon");
          for (let Zp = 0; Zp < pp.nodes.length; Zp++) {
            let Tp = pp.nodes[Zp],
              zp = this.raw(Tp, "before");
            zp && this.builder(zp), this.stringify(Tp, op !== Zp || gp)
          }
        }
        comment(pp) {
          let op = this.raw(pp, "left", "commentLeft"),
            gp = this.raw(pp, "right", "commentRight");
          this.builder("/*" + op + pp.text + gp + "*/", pp)
        }
        decl(pp, op) {
          let gp = this.raw(pp, "between", "colon"),
            Zp = pp.prop + gp + this.rawValue(pp, "value");
          pp.important && (Zp += pp.raws.important || " !important"), op && (Zp += ";"), this.builder(Zp, pp)
        }
        document(pp) {
          this.body(pp)
        }
        raw(op, gp, Zp) {
          let Tp;
          if (Zp || (Zp = gp), gp && (Tp = op.raws[gp], "undefined" !== typeof Tp)) return Tp;
          let zp = op.parent;
          if ("before" === Zp) {
            if (!zp || "root" === zp.type && zp.first === op) return "";
            if (zp && "document" === zp.type) return ""
          }
          if (!zp) return pp[Zp];
          let Op = op.root();
          if (Op.rawCache || (Op.rawCache = {}), "undefined" !== typeof Op.rawCache[Zp]) return Op.rawCache[Zp];
          if ("before" === Zp || "after" === Zp) return this.beforeAfter(op, Zp);
          {
            let pp = "raw" + ((Dp = Zp)[0].toUpperCase() + Dp.slice(1));
            this[pp] ? Tp = this[pp](Op, op) : Op.walk((pp => {
              if (Tp = pp.raws[gp], "undefined" !== typeof Tp) return !1
            }))
          }
          var Dp;
          return "undefined" === typeof Tp && (Tp = pp[Zp]), Op.rawCache[Zp] = Tp, Tp
        }
        rawBeforeClose(pp) {
          let op;
          return pp.walk((pp => {
            if (pp.nodes && pp.nodes.length > 0 && "undefined" !== typeof pp.raws.after) return op = pp.raws.after, op.includes("\n") && (op = op.replace(/[^\n]+$/, "")), !1
          })), op && (op = op.replace(/\S/g, "")), op
        }
        rawBeforeComment(pp, op) {
          let gp;
          return pp.walkComments((pp => {
            if ("undefined" !== typeof pp.raws.before) return gp = pp.raws.before, gp.includes("\n") && (gp = gp.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gp ? gp = this.raw(op, null, "beforeDecl") : gp && (gp = gp.replace(/\S/g, "")), gp
        }
        rawBeforeDecl(pp, op) {
          let gp;
          return pp.walkDecls((pp => {
            if ("undefined" !== typeof pp.raws.before) return gp = pp.raws.before, gp.includes("\n") && (gp = gp.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gp ? gp = this.raw(op, null, "beforeRule") : gp && (gp = gp.replace(/\S/g, "")), gp
        }
        rawBeforeOpen(pp) {
          let op;
          return pp.walk((pp => {
            if ("decl" !== pp.type && (op = pp.raws.between, "undefined" !== typeof op)) return !1
          })), op
        }
        rawBeforeRule(pp) {
          let op;
          return pp.walk((gp => {
            if (gp.nodes && (gp.parent !== pp || pp.first !== gp) && "undefined" !== typeof gp.raws.before) return op = gp.raws.before, op.includes("\n") && (op = op.replace(/[^\n]+$/, "")), !1
          })), op && (op = op.replace(/\S/g, "")), op
        }
        rawColon(pp) {
          let op;
          return pp.walkDecls((pp => {
            if ("undefined" !== typeof pp.raws.between) return op = pp.raws.between.replace(/[^\s:]/g, ""), !1
          })), op
        }
        rawEmptyBody(pp) {
          let op;
          return pp.walk((pp => {
            if (pp.nodes && 0 === pp.nodes.length && (op = pp.raws.after, "undefined" !== typeof op)) return !1
          })), op
        }
        rawIndent(pp) {
          if (pp.raws.indent) return pp.raws.indent;
          let op;
          return pp.walk((gp => {
            let Zp = gp.parent;
            if (Zp && Zp !== pp && Zp.parent && Zp.parent === pp && "undefined" !== typeof gp.raws.before) {
              let pp = gp.raws.before.split("\n");
              return op = pp[pp.length - 1], op = op.replace(/\S/g, ""), !1
            }
          })), op
        }
        rawSemicolon(pp) {
          let op;
          return pp.walk((pp => {
            if (pp.nodes && pp.nodes.length && "decl" === pp.last.type && (op = pp.raws.semicolon, "undefined" !== typeof op)) return !1
          })), op
        }
        rawValue(pp, op) {
          let gp = pp[op],
            Zp = pp.raws[op];
          return Zp && Zp.value === gp ? Zp.raw : gp
        }
        root(pp) {
          this.body(pp), pp.raws.after && this.builder(pp.raws.after)
        }
        rule(pp) {
          this.block(pp, this.rawValue(pp, "selector")), pp.raws.ownSemicolon && this.builder(pp.raws.ownSemicolon, pp, "end")
        }
        stringify(pp, op) {
          if (!this[pp.type]) throw new Error("Unknown AST node type " + pp.type + ". Maybe you need to change PostCSS stringifier.");
          this[pp.type](pp, op)
        }
      }
      return RZ = op, op.default = op, RZ
    }

    function yT() {
      if (yZ) return AZ;
      yZ = 1;
      let pp = AT();

      function op(op, gp) {
        new pp(gp).stringify(op)
      }
      return AZ = op, op.default = op, AZ
    }

    function sT() {
      if (JZ) return sZ;
      JZ = 1;
      let {
        isClean: pp,
        my: op
      } = FT(), gp = vZ(), Zp = AT(), Tp = yT();

      function zp(pp, op) {
        let gp = new pp.constructor;
        for (let Zp in pp) {
          if (!Object.prototype.hasOwnProperty.call(pp, Zp)) continue;
          if ("proxyCache" === Zp) continue;
          let Tp = pp[Zp],
            Op = typeof Tp;
          "parent" === Zp && "object" === Op ? op && (gp[Zp] = op) : "source" === Zp ? gp[Zp] = Tp : Array.isArray(Tp) ? gp[Zp] = Tp.map((pp => zp(pp, gp))) : ("object" === Op && null !== Tp && (Tp = zp(Tp)), gp[Zp] = Tp)
        }
        return gp
      }
      class Op {
        constructor() {
          let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[pp] = !1, this[op] = !0;
          for (let pp in gp)
            if ("nodes" === pp) {
              this.nodes = [];
              for (let op of gp[pp]) "function" === typeof op.clone ? this.append(op.clone()) : this.append(op)
            } else this[pp] = gp[pp]
        }
        addToError(pp) {
          if (pp.postcssNode = this, pp.stack && this.source && /\n\s{4}at /.test(pp.stack)) {
            let op = this.source;
            pp.stack = pp.stack.replace(/\n\s{4}at /, `$&${op.input.from}:${op.start.line}:${op.start.column}$&`)
          }
          return pp
        }
        after(pp) {
          return this.parent.insertAfter(this, pp), this
        }
        assign() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let op in pp) this[op] = pp[op];
          return this
        }
        before(pp) {
          return this.parent.insertBefore(this, pp), this
        }
        cleanRaws(pp) {
          delete this.raws.before, delete this.raws.after, pp || delete this.raws.between
        }
        clone() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            op = zp(this);
          for (let gp in pp) op[gp] = pp[gp];
          return op
        }
        cloneAfter() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            op = this.clone(pp);
          return this.parent.insertAfter(this, op), op
        }
        cloneBefore() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            op = this.clone(pp);
          return this.parent.insertBefore(this, op), op
        }
        error(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: gp,
              start: Zp
            } = this.rangeBy(op);
            return this.source.input.error(pp, {
              column: Zp.column,
              line: Zp.line
            }, {
              column: gp.column,
              line: gp.line
            }, op)
          }
          return new gp(pp)
        }
        getProxyProcessor() {
          return {
            get: (pp, op) => "proxyOf" === op ? pp : "root" === op ? () => pp.root().toProxy() : pp[op],
            set: (pp, op, gp) => (pp[op] === gp || (pp[op] = gp, "prop" !== op && "value" !== op && "name" !== op && "params" !== op && "important" !== op && "text" !== op || pp.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[pp]) {
            this[pp] = !1;
            let op = this;
            for (; op = op.parent;) op[pp] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let pp = this.parent.index(this);
          return this.parent.nodes[pp + 1]
        }
        positionBy(pp, op) {
          let gp = this.source.start;
          if (pp.index) gp = this.positionInside(pp.index, op);
          else if (pp.word) {
            let Zp = (op = this.toString()).indexOf(pp.word); - 1 !== Zp && (gp = this.positionInside(Zp, op))
          }
          return gp
        }
        positionInside(pp, op) {
          let gp = op || this.toString(),
            Zp = this.source.start.column,
            Tp = this.source.start.line;
          for (let zp = 0; zp < pp; zp++) "\n" === gp[zp] ? (Zp = 1, Tp += 1) : Zp += 1;
          return {
            column: Zp,
            line: Tp
          }
        }
        prev() {
          if (!this.parent) return;
          let pp = this.parent.index(this);
          return this.parent.nodes[pp - 1]
        }
        rangeBy(pp) {
          let op = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            gp = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: op.column + 1,
              line: op.line
            };
          if (pp.word) {
            let Zp = this.toString(),
              Tp = Zp.indexOf(pp.word); - 1 !== Tp && (op = this.positionInside(Tp, Zp), gp = this.positionInside(Tp + pp.word.length, Zp))
          } else pp.start ? op = {
            column: pp.start.column,
            line: pp.start.line
          } : pp.index && (op = this.positionInside(pp.index)), pp.end ? gp = {
            column: pp.end.column,
            line: pp.end.line
          } : "number" === typeof pp.endIndex ? gp = this.positionInside(pp.endIndex) : pp.index && (gp = this.positionInside(pp.index + 1));
          return (gp.line < op.line || gp.line === op.line && gp.column <= op.column) && (gp = {
            column: op.column + 1,
            line: op.line
          }), {
            end: gp,
            start: op
          }
        }
        raw(pp, op) {
          return (new Zp).raw(this, pp, op)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Zp = this,
              Tp = !1;
            for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
            for (let pp of op) pp === this ? Tp = !0 : Tp ? (this.parent.insertAfter(Zp, pp), Zp = pp) : this.parent.insertBefore(Zp, pp);
            Tp || this.remove()
          }
          return this
        }
        root() {
          let pp = this;
          for (; pp.parent && "document" !== pp.parent.type;) pp = pp.parent;
          return pp
        }
        toJSON(pp, op) {
          let gp = {},
            Zp = null == op;
          op = op || new Map;
          let Tp = 0;
          for (let zp in this) {
            if (!Object.prototype.hasOwnProperty.call(this, zp)) continue;
            if ("parent" === zp || "proxyCache" === zp) continue;
            let pp = this[zp];
            if (Array.isArray(pp)) gp[zp] = pp.map((pp => "object" === typeof pp && pp.toJSON ? pp.toJSON(null, op) : pp));
            else if ("object" === typeof pp && pp.toJSON) gp[zp] = pp.toJSON(null, op);
            else if ("source" === zp) {
              let Zp = op.get(pp.input);
              null == Zp && (Zp = Tp, op.set(pp.input, Tp), Tp++), gp[zp] = {
                end: pp.end,
                inputId: Zp,
                start: pp.start
              }
            } else gp[zp] = pp
          }
          return Zp && (gp.inputs = [...op.keys()].map((pp => pp.toJSON()))), gp
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
          pp.stringify && (pp = pp.stringify);
          let op = "";
          return pp(this, (pp => {
            op += pp
          })), op
        }
        warn(pp, op, gp) {
          let Zp = {
            node: this
          };
          for (let Tp in gp) Zp[Tp] = gp[Tp];
          return pp.warn(op, Zp)
        }
        get proxyOf() {
          return this
        }
      }
      return sZ = Op, Op.default = Op, sZ
    }

    function JT() {
      if (kZ) return LZ;
      kZ = 1;
      let pp = sT();
      class op extends pp {
        constructor(pp) {
          pp && "undefined" !== typeof pp.value && "string" !== typeof pp.value && (pp = {
            ...pp,
            value: String(pp.value)
          }), super(pp), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return LZ = op, op.default = op, LZ
    }

    function LT() {
      if (nZ) return MZ;
      nZ = 1;
      return MZ = {
        nanoid: function() {
          let pp = "",
            op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; op--;) pp += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return pp
        },
        customAlphabet: function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let gp = "",
              Zp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : op;
            for (; Zp--;) gp += pp[Math.random() * pp.length | 0];
            return gp
          }
        }
      }, MZ
    }

    function kT() {
      if (mZ) return XZ;
      mZ = 1;
      let {
        SourceMapConsumer: pp,
        SourceMapGenerator: op
      } = rZ, {
        existsSync: gp,
        readFileSync: Zp
      } = rZ, {
        dirname: Tp,
        join: zp
      } = rZ;
      class Op {
        constructor(pp, op) {
          if (!1 === op.map) return;
          this.loadAnnotation(pp), this.inline = this.startWith(this.annotation, "data:");
          let gp = op.map ? op.map.prev : void 0,
            Zp = this.loadMap(op.from, gp);
          !this.mapFile && op.from && (this.mapFile = op.from), this.mapFile && (this.root = Tp(this.mapFile)), Zp && (this.text = Zp)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new pp(this.text)), this.consumerCache
        }
        decodeInline(pp) {
          if (/^data:application\/json;charset=utf-?8,/.test(pp) || /^data:application\/json,/.test(pp)) return decodeURIComponent(pp.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(pp) || /^data:application\/json;base64,/.test(pp)) return op = pp.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(op, "base64").toString() : window.atob(op);
          var op;
          let gp = pp.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + gp)
        }
        getAnnotationURL(pp) {
          return pp.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(pp) {
          return "object" === typeof pp && ("string" === typeof pp.mappings || "string" === typeof pp._mappings || Array.isArray(pp.sections))
        }
        loadAnnotation(pp) {
          let op = pp.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!op) return;
          let gp = pp.lastIndexOf(op.pop()),
            Zp = pp.indexOf("*/", gp);
          gp > -1 && Zp > -1 && (this.annotation = this.getAnnotationURL(pp.substring(gp, Zp)))
        }
        loadFile(pp) {
          if (this.root = Tp(pp), gp(pp)) return this.mapFile = pp, Zp(pp, "utf-8").toString().trim()
        }
        loadMap(gp, Zp) {
          if (!1 === Zp) return !1;
          if (Zp) {
            if ("string" === typeof Zp) return Zp;
            if ("function" !== typeof Zp) {
              if (Zp instanceof pp) return op.fromSourceMap(Zp).toString();
              if (Zp instanceof op) return Zp.toString();
              if (this.isMap(Zp)) return JSON.stringify(Zp);
              throw new Error("Unsupported previous source map format: " + Zp.toString())
            } {
              let pp = Zp(gp);
              if (pp) {
                let op = this.loadFile(pp);
                if (!op) throw new Error("Unable to load previous source map: " + pp.toString());
                return op
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let pp = this.annotation;
              return gp && (pp = zp(Tp(gp), pp)), this.loadFile(pp)
            }
          }
        }
        startWith(pp, op) {
          return !!pp && pp.substr(0, op.length) === op
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return XZ = Op, Op.default = Op, XZ
    }

    function MT() {
      if (cZ) return WZ;
      cZ = 1;
      let {
        SourceMapConsumer: pp,
        SourceMapGenerator: op
      } = rZ, {
        fileURLToPath: gp,
        pathToFileURL: Zp
      } = rZ, {
        isAbsolute: Tp,
        resolve: zp
      } = rZ, {
        nanoid: Op
      } = LT(), Dp = rZ, ap = vZ(), Bp = kT(), Ip = Symbol("fromOffsetCache"), lp = Boolean(pp && op), bp = Boolean(zp && Tp);
      class jp {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === pp || "undefined" === typeof pp || "object" === typeof pp && !pp.toString) throw new Error(`PostCSS received ${pp} instead of CSS string`);
          if (this.css = pp.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, op.from && (!bp || /^\w+:\/\//.test(op.from) || Tp(op.from) ? this.file = op.from : this.file = zp(op.from)), bp && lp) {
            let pp = new Bp(this.css, op);
            if (pp.text) {
              this.map = pp;
              let op = pp.consumer().file;
              !this.file && op && (this.file = this.mapResolve(op))
            }
          }
          this.file || (this.id = "<input css " + Op(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(pp, op, gp) {
          let Tp, zp, Op, Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (op && "object" === typeof op) {
            let pp = op,
              Zp = gp;
            if ("number" === typeof pp.offset) {
              let Zp = this.fromOffset(pp.offset);
              op = Zp.line, gp = Zp.col
            } else op = pp.line, gp = pp.column;
            if ("number" === typeof Zp.offset) {
              let pp = this.fromOffset(Zp.offset);
              zp = pp.line, Op = pp.col
            } else zp = Zp.line, Op = Zp.column
          } else if (!gp) {
            let pp = this.fromOffset(op);
            op = pp.line, gp = pp.col
          }
          let Bp = this.origin(op, gp, zp, Op);
          return Tp = Bp ? new ap(pp, void 0 === Bp.endLine ? Bp.line : {
            column: Bp.column,
            line: Bp.line
          }, void 0 === Bp.endLine ? Bp.column : {
            column: Bp.endColumn,
            line: Bp.endLine
          }, Bp.source, Bp.file, Dp.plugin) : new ap(pp, void 0 === zp ? op : {
            column: gp,
            line: op
          }, void 0 === zp ? gp : {
            column: Op,
            line: zp
          }, this.css, this.file, Dp.plugin), Tp.input = {
            column: gp,
            endColumn: Op,
            endLine: zp,
            line: op,
            source: this.css
          }, this.file && (Zp && (Tp.input.url = Zp(this.file).toString()), Tp.input.file = this.file), Tp
        }
        fromOffset(pp) {
          let op, gp;
          if (this[Ip]) gp = this[Ip];
          else {
            let pp = this.css.split("\n");
            gp = new Array(pp.length);
            let op = 0;
            for (let Zp = 0, Tp = pp.length; Zp < Tp; Zp++) gp[Zp] = op, op += pp[Zp].length + 1;
            this[Ip] = gp
          }
          op = gp[gp.length - 1];
          let Zp = 0;
          if (pp >= op) Zp = gp.length - 1;
          else {
            let op, Tp = gp.length - 2;
            for (; Zp < Tp;)
              if (op = Zp + (Tp - Zp >> 1), pp < gp[op]) Tp = op - 1;
              else {
                if (!(pp >= gp[op + 1])) {
                  Zp = op;
                  break
                }
                Zp = op + 1
              }
          }
          return {
            col: pp - gp[Zp] + 1,
            line: Zp + 1
          }
        }
        mapResolve(pp) {
          return /^\w+:\/\//.test(pp) ? pp : zp(this.map.consumer().sourceRoot || this.map.root || ".", pp)
        }
        origin(pp, op, zp, Op) {
          if (!this.map) return !1;
          let Dp, ap, Bp = this.map.consumer(),
            Ip = Bp.originalPositionFor({
              column: op,
              line: pp
            });
          if (!Ip.source) return !1;
          "number" === typeof zp && (Dp = Bp.originalPositionFor({
            column: Op,
            line: zp
          })), ap = Tp(Ip.source) ? Zp(Ip.source) : new URL(Ip.source, this.map.consumer().sourceRoot || Zp(this.map.mapFile));
          let lp = {
            column: Ip.column,
            endColumn: Dp && Dp.column,
            endLine: Dp && Dp.line,
            line: Ip.line,
            url: ap.toString()
          };
          if ("file:" === ap.protocol) {
            if (!gp) throw new Error("file: protocol is not available in this PostCSS build");
            lp.file = gp(ap)
          }
          let bp = Bp.sourceContentFor(Ip.source);
          return bp && (lp.source = bp), lp
        }
        toJSON() {
          let pp = {};
          for (let op of ["hasBOM", "css", "file", "id"]) null != this[op] && (pp[op] = this[op]);
          return this.map && (pp.map = {
            ...this.map
          }, pp.map.consumerCache && (pp.map.consumerCache = void 0)), pp
        }
        get from() {
          return this.file || this.id
        }
      }
      return WZ = jp, jp.default = jp, Dp && Dp.registerInput && Dp.registerInput(jp), WZ
    }

    function nT() {
      if (wZ) return GZ;
      wZ = 1;
      let {
        SourceMapConsumer: pp,
        SourceMapGenerator: op
      } = rZ, {
        dirname: gp,
        relative: Zp,
        resolve: Tp,
        sep: zp
      } = rZ, {
        pathToFileURL: Op
      } = rZ, Dp = MT(), ap = Boolean(pp && op), Bp = Boolean(gp && Tp && Zp && zp);
      return GZ = class {
        constructor(pp, op, gp, Zp) {
          this.stringify = pp, this.mapOpts = gp.map || {}, this.root = op, this.opts = gp, this.css = Zp, this.originalCSS = Zp, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let pp;
          pp = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let op = "\n";
          this.css.includes("\r\n") && (op = "\r\n"), this.css += op + "/*# sourceMappingURL=" + pp + " */"
        }
        applyPrevMaps() {
          for (let op of this.previous()) {
            let Zp, Tp = this.toUrl(this.path(op.file)),
              zp = op.root || gp(op.file);
            !1 === this.mapOpts.sourcesContent ? (Zp = new pp(op.text), Zp.sourcesContent && (Zp.sourcesContent = null)) : Zp = op.consumer(), this.map.applySourceMap(Zp, Tp, this.toUrl(this.path(zp)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let pp;
              for (let op = this.root.nodes.length - 1; op >= 0; op--) pp = this.root.nodes[op], "comment" === pp.type && 0 === pp.text.indexOf("# sourceMappingURL=") && this.root.removeChild(op)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Bp && ap && this.isMap()) return this.generateMap();
          {
            let pp = "";
            return this.stringify(this.root, (op => {
              pp += op
            })), [pp]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let pp = this.previous()[0].consumer();
            pp.file = this.outputFile(), this.map = op.fromSourceMap(pp, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new op({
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
          this.css = "", this.map = new op({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let pp, gp, Zp = 1,
            Tp = 1,
            zp = "<no source>",
            Op = {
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
          this.stringify(this.root, ((op, Dp, ap) => {
            if (this.css += op, Dp && "end" !== ap && (Op.generated.line = Zp, Op.generated.column = Tp - 1, Dp.source && Dp.source.start ? (Op.source = this.sourcePath(Dp), Op.original.line = Dp.source.start.line, Op.original.column = Dp.source.start.column - 1, this.map.addMapping(Op)) : (Op.source = zp, Op.original.line = 1, Op.original.column = 0, this.map.addMapping(Op))), pp = op.match(/\n/g), pp ? (Zp += pp.length, gp = op.lastIndexOf("\n"), Tp = op.length - gp) : Tp += op.length, Dp && "start" !== ap) {
              let pp = Dp.parent || {
                raws: {}
              };
              ("decl" === Dp.type || "atrule" === Dp.type && !Dp.nodes) && Dp === pp.last && !pp.raws.semicolon || (Dp.source && Dp.source.end ? (Op.source = this.sourcePath(Dp), Op.original.line = Dp.source.end.line, Op.original.column = Dp.source.end.column - 1, Op.generated.line = Zp, Op.generated.column = Tp - 2, this.map.addMapping(Op)) : (Op.source = zp, Op.original.line = 1, Op.original.column = 0, Op.generated.line = Zp, Op.generated.column = Tp - 1, this.map.addMapping(Op)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((pp => pp.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let pp = this.mapOpts.annotation;
          return ("undefined" === typeof pp || !0 === pp) && (!this.previous().length || this.previous().some((pp => pp.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((pp => pp.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(pp) {
          if (this.mapOpts.absolute) return pp;
          if (60 === pp.charCodeAt(0)) return pp;
          if (/^\w+:\/\//.test(pp)) return pp;
          let op = this.memoizedPaths.get(pp);
          if (op) return op;
          let zp = this.opts.to ? gp(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (zp = gp(Tp(zp, this.mapOpts.annotation)));
          let Op = Zp(zp, pp);
          return this.memoizedPaths.set(pp, Op), Op
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((pp => {
              if (pp.source && pp.source.input.map) {
                let op = pp.source.input.map;
                this.previousMaps.includes(op) || this.previousMaps.push(op)
              }
            }));
            else {
              let pp = new Dp(this.originalCSS, this.opts);
              pp.map && this.previousMaps.push(pp.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let pp = {};
          if (this.root) this.root.walk((op => {
            if (op.source) {
              let gp = op.source.input.from;
              if (gp && !pp[gp]) {
                pp[gp] = !0;
                let Zp = this.usesFileUrls ? this.toFileUrl(gp) : this.toUrl(this.path(gp));
                this.map.setSourceContent(Zp, op.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let pp = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(pp, this.css)
          }
        }
        sourcePath(pp) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(pp.source.input.from) : this.toUrl(this.path(pp.source.input.from))
        }
        toBase64(pp) {
          return Buffer ? Buffer.from(pp).toString("base64") : window.btoa(unescape(encodeURIComponent(pp)))
        }
        toFileUrl(pp) {
          let op = this.memoizedFileURLs.get(pp);
          if (op) return op;
          if (Op) {
            let op = Op(pp).toString();
            return this.memoizedFileURLs.set(pp, op), op
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(pp) {
          let op = this.memoizedURLs.get(pp);
          if (op) return op;
          "\\" === zp && (pp = pp.replace(/\\/g, "/"));
          let gp = encodeURI(pp).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(pp, gp), gp
        }
      }
    }

    function XT() {
      if (HZ) return PZ;
      HZ = 1;
      let pp = sT();
      class op extends pp {
        constructor(pp) {
          super(pp), this.type = "comment"
        }
      }
      return PZ = op, op.default = op, PZ
    }

    function mT() {
      if (YZ) return uZ;
      YZ = 1;
      let pp, op, gp, Zp, {
          isClean: Tp,
          my: zp
        } = FT(),
        Op = JT(),
        Dp = XT(),
        ap = sT();

      function Bp(pp) {
        return pp.map((pp => (pp.nodes && (pp.nodes = Bp(pp.nodes)), delete pp.source, pp)))
      }

      function Ip(pp) {
        if (pp[Tp] = !1, pp.proxyOf.nodes)
          for (let op of pp.proxyOf.nodes) Ip(op)
      }
      class lp extends ap {
        append() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          for (let Zp of op) {
            let pp = this.normalize(Zp, this.last);
            for (let op of pp) this.proxyOf.nodes.push(op)
          }
          return this.markDirty(), this
        }
        cleanRaws(pp) {
          if (super.cleanRaws(pp), this.nodes)
            for (let op of this.nodes) op.cleanRaws(pp)
        }
        each(pp) {
          if (!this.proxyOf.nodes) return;
          let op, gp, Zp = this.getIterator();
          for (; this.indexes[Zp] < this.proxyOf.nodes.length && (op = this.indexes[Zp], gp = pp(this.proxyOf.nodes[op], op), !1 !== gp);) this.indexes[Zp] += 1;
          return delete this.indexes[Zp], gp
        }
        every(pp) {
          return this.nodes.every(pp)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let pp = this.lastEach;
          return this.indexes[pp] = 0, pp
        }
        getProxyProcessor() {
          return {
            get: (pp, op) => "proxyOf" === op ? pp : pp[op] ? "each" === op || "string" === typeof op && op.startsWith("walk") ? function() {
              for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
              return pp[op](...Zp.map((pp => "function" === typeof pp ? (op, gp) => pp(op.toProxy(), gp) : pp)))
            } : "every" === op || "some" === op ? gp => pp[op]((function(pp) {
              for (var op = arguments.length, Zp = new Array(op > 1 ? op - 1 : 0), Tp = 1; Tp < op; Tp++) Zp[Tp - 1] = arguments[Tp];
              return gp(pp.toProxy(), ...Zp)
            })) : "root" === op ? () => pp.root().toProxy() : "nodes" === op ? pp.nodes.map((pp => pp.toProxy())) : "first" === op || "last" === op ? pp[op].toProxy() : pp[op] : pp[op],
            set: (pp, op, gp) => (pp[op] === gp || (pp[op] = gp, "name" !== op && "params" !== op && "selector" !== op || pp.markDirty()), !0)
          }
        }
        index(pp) {
          return "number" === typeof pp ? pp : (pp.proxyOf && (pp = pp.proxyOf), this.proxyOf.nodes.indexOf(pp))
        }
        insertAfter(pp, op) {
          let gp, Zp = this.index(pp),
            Tp = this.normalize(op, this.proxyOf.nodes[Zp]).reverse();
          Zp = this.index(pp);
          for (let zp of Tp) this.proxyOf.nodes.splice(Zp + 1, 0, zp);
          for (let zp in this.indexes) gp = this.indexes[zp], Zp < gp && (this.indexes[zp] = gp + Tp.length);
          return this.markDirty(), this
        }
        insertBefore(pp, op) {
          let gp, Zp = this.index(pp),
            Tp = 0 === Zp && "prepend",
            zp = this.normalize(op, this.proxyOf.nodes[Zp], Tp).reverse();
          Zp = this.index(pp);
          for (let Op of zp) this.proxyOf.nodes.splice(Zp, 0, Op);
          for (let Op in this.indexes) gp = this.indexes[Op], Zp <= gp && (this.indexes[Op] = gp + zp.length);
          return this.markDirty(), this
        }
        normalize(Zp, ap) {
          if ("string" === typeof Zp) Zp = Bp(pp(Zp).nodes);
          else if ("undefined" === typeof Zp) Zp = [];
          else if (Array.isArray(Zp)) {
            Zp = Zp.slice(0);
            for (let pp of Zp) pp.parent && pp.parent.removeChild(pp, "ignore")
          } else if ("root" === Zp.type && "document" !== this.type) {
            Zp = Zp.nodes.slice(0);
            for (let pp of Zp) pp.parent && pp.parent.removeChild(pp, "ignore")
          } else if (Zp.type) Zp = [Zp];
          else if (Zp.prop) {
            if ("undefined" === typeof Zp.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Zp.value && (Zp.value = String(Zp.value)), Zp = [new Op(Zp)]
          } else if (Zp.selector) Zp = [new op(Zp)];
          else if (Zp.name) Zp = [new gp(Zp)];
          else {
            if (!Zp.text) throw new Error("Unknown node type in node creation");
            Zp = [new Dp(Zp)]
          }
          return Zp.map((pp => (pp[zp] || lp.rebuild(pp), (pp = pp.proxyOf).parent && pp.parent.removeChild(pp), pp[Tp] && Ip(pp), "undefined" === typeof pp.raws.before && ap && "undefined" !== typeof ap.raws.before && (pp.raws.before = ap.raws.before.replace(/\S/g, "")), pp.parent = this.proxyOf, pp)))
        }
        prepend() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          op = op.reverse();
          for (let Zp of op) {
            let pp = this.normalize(Zp, this.first, "prepend").reverse();
            for (let op of pp) this.proxyOf.nodes.unshift(op);
            for (let op in this.indexes) this.indexes[op] = this.indexes[op] + pp.length
          }
          return this.markDirty(), this
        }
        push(pp) {
          return pp.parent = this, this.proxyOf.nodes.push(pp), this
        }
        removeAll() {
          for (let pp of this.proxyOf.nodes) pp.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(pp) {
          let op;
          pp = this.index(pp), this.proxyOf.nodes[pp].parent = void 0, this.proxyOf.nodes.splice(pp, 1);
          for (let gp in this.indexes) op = this.indexes[gp], op >= pp && (this.indexes[gp] = op - 1);
          return this.markDirty(), this
        }
        replaceValues(pp, op, gp) {
          return gp || (gp = op, op = {}), this.walkDecls((Zp => {
            op.props && !op.props.includes(Zp.prop) || op.fast && !Zp.value.includes(op.fast) || (Zp.value = Zp.value.replace(pp, gp))
          })), this.markDirty(), this
        }
        some(pp) {
          return this.nodes.some(pp)
        }
        walk(pp) {
          return this.each(((op, gp) => {
            let Zp;
            try {
              Zp = pp(op, gp)
            } catch (Tp) {
              throw op.addToError(Tp)
            }
            return !1 !== Zp && op.walk && (Zp = op.walk(pp)), Zp
          }))
        }
        walkAtRules(pp, op) {
          return op ? pp instanceof RegExp ? this.walk(((gp, Zp) => {
            if ("atrule" === gp.type && pp.test(gp.name)) return op(gp, Zp)
          })) : this.walk(((gp, Zp) => {
            if ("atrule" === gp.type && gp.name === pp) return op(gp, Zp)
          })) : (op = pp, this.walk(((pp, gp) => {
            if ("atrule" === pp.type) return op(pp, gp)
          })))
        }
        walkComments(pp) {
          return this.walk(((op, gp) => {
            if ("comment" === op.type) return pp(op, gp)
          }))
        }
        walkDecls(pp, op) {
          return op ? pp instanceof RegExp ? this.walk(((gp, Zp) => {
            if ("decl" === gp.type && pp.test(gp.prop)) return op(gp, Zp)
          })) : this.walk(((gp, Zp) => {
            if ("decl" === gp.type && gp.prop === pp) return op(gp, Zp)
          })) : (op = pp, this.walk(((pp, gp) => {
            if ("decl" === pp.type) return op(pp, gp)
          })))
        }
        walkRules(pp, op) {
          return op ? pp instanceof RegExp ? this.walk(((gp, Zp) => {
            if ("rule" === gp.type && pp.test(gp.selector)) return op(gp, Zp)
          })) : this.walk(((gp, Zp) => {
            if ("rule" === gp.type && gp.selector === pp) return op(gp, Zp)
          })) : (op = pp, this.walk(((pp, gp) => {
            if ("rule" === pp.type) return op(pp, gp)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return lp.registerParse = op => {
        pp = op
      }, lp.registerRule = pp => {
        op = pp
      }, lp.registerAtRule = pp => {
        gp = pp
      }, lp.registerRoot = pp => {
        Zp = pp
      }, uZ = lp, lp.default = lp, lp.rebuild = pp => {
        "atrule" === pp.type ? Object.setPrototypeOf(pp, gp.prototype) : "rule" === pp.type ? Object.setPrototypeOf(pp, op.prototype) : "decl" === pp.type ? Object.setPrototypeOf(pp, Op.prototype) : "comment" === pp.type ? Object.setPrototypeOf(pp, Dp.prototype) : "root" === pp.type && Object.setPrototypeOf(pp, Zp.prototype), pp[zp] = !0, pp.nodes && pp.nodes.forEach((pp => {
          lp.rebuild(pp)
        }))
      }, uZ
    }

    function WT() {
      if (QZ) return xZ;
      QZ = 1;
      let pp, op, gp = mT();
      class Zp extends gp {
        constructor(pp) {
          super({
            type: "document",
            ...pp
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new pp(new op, this, gp).stringify()
        }
      }
      return Zp.registerLazyResult = op => {
        pp = op
      }, Zp.registerProcessor = pp => {
        op = pp
      }, xZ = Zp, Zp.default = Zp, xZ
    }

    function cT() {
      if (hZ) return EZ;
      hZ = 1;
      let pp = {};
      return EZ = function(op) {
        pp[op] || (pp[op] = !0, "undefined" !== typeof console && console.warn && console.warn(op))
      }
    }

    function GT() {
      if (eZ) return tZ;
      eZ = 1;
      class pp {
        constructor(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = pp, op.node && op.node.source) {
            let pp = op.node.rangeBy(op);
            this.line = pp.start.line, this.column = pp.start.column, this.endLine = pp.end.line, this.endColumn = pp.end.column
          }
          for (let gp in op) this[gp] = op[gp]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return tZ = pp, pp.default = pp, tZ
    }

    function wT() {
      if (KZ) return fZ;
      KZ = 1;
      let pp = GT();
      class op {
        constructor(pp, op, gp) {
          this.processor = pp, this.messages = [], this.root = op, this.opts = gp, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(op) {
          let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          gp.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (gp.plugin = this.lastPlugin.postcssPlugin);
          let Zp = new pp(op, gp);
          return this.messages.push(Zp), Zp
        }
        warnings() {
          return this.messages.filter((pp => "warning" === pp.type))
        }
        get content() {
          return this.css
        }
      }
      return fZ = op, op.default = op, fZ
    }

    function PT() {
      if (gT) return oT;
      gT = 1;
      let pp = mT();
      class op extends pp {
        constructor(pp) {
          super(pp), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return oT = op, op.default = op, pp.registerAtRule(op), oT
    }

    function HT() {
      if (TT) return ZT;
      TT = 1;
      let pp, op, gp = mT();
      class Zp extends gp {
        constructor(pp) {
          super(pp), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(pp, op, gp) {
          let Zp = super.normalize(pp);
          if (op)
            if ("prepend" === gp) this.nodes.length > 1 ? op.raws.before = this.nodes[1].raws.before : delete op.raws.before;
            else if (this.first !== op)
            for (let Tp of Zp) Tp.raws.before = op.raws.before;
          return Zp
        }
        removeChild(pp, op) {
          let gp = this.index(pp);
          return !op && 0 === gp && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[gp].raws.before), super.removeChild(pp)
        }
        toResult() {
          let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new pp(new op, this, gp).stringify()
        }
      }
      return Zp.registerLazyResult = op => {
        pp = op
      }, Zp.registerProcessor = pp => {
        op = pp
      }, ZT = Zp, Zp.default = Zp, gp.registerRoot(Zp), ZT
    }

    function uT() {
      if (OT) return zT;
      OT = 1;
      let pp = {
        comma: op => pp.split(op, [","], !0),
        space: op => pp.split(op, [" ", "\n", "\t"]),
        split(pp, op, gp) {
          let Zp = [],
            Tp = "",
            zp = !1,
            Op = 0,
            Dp = !1,
            ap = "",
            Bp = !1;
          for (let Ip of pp) Bp ? Bp = !1 : "\\" === Ip ? Bp = !0 : Dp ? Ip === ap && (Dp = !1) : '"' === Ip || "'" === Ip ? (Dp = !0, ap = Ip) : "(" === Ip ? Op += 1 : ")" === Ip ? Op > 0 && (Op -= 1) : 0 === Op && op.includes(Ip) && (zp = !0), zp ? ("" !== Tp && Zp.push(Tp.trim()), Tp = "", zp = !1) : Tp += Ip;
          return (gp || "" !== Tp) && Zp.push(Tp.trim()), Zp
        }
      };
      return zT = pp, pp.default = pp, zT
    }

    function YT() {
      if (aT) return DT;
      aT = 1;
      let pp = mT(),
        op = uT();
      class gp extends pp {
        constructor(pp) {
          super(pp), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return op.comma(this.selector)
        }
        set selectors(pp) {
          let op = this.selector ? this.selector.match(/,\s*/) : null,
            gp = op ? op[0] : "," + this.raw("between", "beforeOpen");
          this.selector = pp.join(gp)
        }
      }
      return DT = gp, gp.default = gp, pp.registerRule(gp), DT
    }

    function xT() {
      if (IT) return BT;
      IT = 1;
      let pp = JT(),
        op = function() {
          if (pT) return NZ;
          pT = 1;
          const pp = "'".charCodeAt(0),
            op = '"'.charCodeAt(0),
            gp = "\\".charCodeAt(0),
            Zp = "/".charCodeAt(0),
            Tp = "\n".charCodeAt(0),
            zp = " ".charCodeAt(0),
            Op = "\f".charCodeAt(0),
            Dp = "\t".charCodeAt(0),
            ap = "\r".charCodeAt(0),
            Bp = "[".charCodeAt(0),
            Ip = "]".charCodeAt(0),
            lp = "(".charCodeAt(0),
            bp = ")".charCodeAt(0),
            jp = "{".charCodeAt(0),
            qp = "}".charCodeAt(0),
            Cp = ";".charCodeAt(0),
            ip = "*".charCodeAt(0),
            Up = ":".charCodeAt(0),
            rp = "@".charCodeAt(0),
            dp = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Vp = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            vp = /.[\r\n"'(/\\]/,
            Sp = /[\da-f]/i;
          return NZ = function(Rp) {
            let Fp, Ap, yp, sp, Jp, Lp, kp, Mp, np, Xp, mp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Wp = Rp.css.valueOf(),
              cp = mp.ignoreErrors,
              Gp = Wp.length,
              wp = 0,
              Pp = [],
              Hp = [];

            function Yp(pp) {
              throw Rp.error("Unclosed " + pp, wp)
            }
            return {
              back: function(pp) {
                Hp.push(pp)
              },
              endOfFile: function() {
                return 0 === Hp.length && wp >= Gp
              },
              nextToken: function(Rp) {
                if (Hp.length) return Hp.pop();
                if (wp >= Gp) return;
                let mp = !!Rp && Rp.ignoreUnclosed;
                switch (Fp = Wp.charCodeAt(wp), Fp) {
                  case Tp:
                  case zp:
                  case Dp:
                  case ap:
                  case Op:
                    Ap = wp;
                    do {
                      Ap += 1, Fp = Wp.charCodeAt(Ap)
                    } while (Fp === zp || Fp === Tp || Fp === Dp || Fp === ap || Fp === Op);
                    Xp = ["space", Wp.slice(wp, Ap)], wp = Ap - 1;
                    break;
                  case Bp:
                  case Ip:
                  case jp:
                  case qp:
                  case Up:
                  case Cp:
                  case bp: {
                    let pp = String.fromCharCode(Fp);
                    Xp = [pp, pp, wp];
                    break
                  }
                  case lp:
                    if (Mp = Pp.length ? Pp.pop()[1] : "", np = Wp.charCodeAt(wp + 1), "url" === Mp && np !== pp && np !== op && np !== zp && np !== Tp && np !== Dp && np !== Op && np !== ap) {
                      Ap = wp;
                      do {
                        if (Lp = !1, Ap = Wp.indexOf(")", Ap + 1), -1 === Ap) {
                          if (cp || mp) {
                            Ap = wp;
                            break
                          }
                          Yp("bracket")
                        }
                        for (kp = Ap; Wp.charCodeAt(kp - 1) === gp;) kp -= 1, Lp = !Lp
                      } while (Lp);
                      Xp = ["brackets", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap
                    } else Ap = Wp.indexOf(")", wp + 1), sp = Wp.slice(wp, Ap + 1), -1 === Ap || vp.test(sp) ? Xp = ["(", "(", wp] : (Xp = ["brackets", sp, wp, Ap], wp = Ap);
                    break;
                  case pp:
                  case op:
                    yp = Fp === pp ? "'" : '"', Ap = wp;
                    do {
                      if (Lp = !1, Ap = Wp.indexOf(yp, Ap + 1), -1 === Ap) {
                        if (cp || mp) {
                          Ap = wp + 1;
                          break
                        }
                        Yp("string")
                      }
                      for (kp = Ap; Wp.charCodeAt(kp - 1) === gp;) kp -= 1, Lp = !Lp
                    } while (Lp);
                    Xp = ["string", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap;
                    break;
                  case rp:
                    dp.lastIndex = wp + 1, dp.test(Wp), Ap = 0 === dp.lastIndex ? Wp.length - 1 : dp.lastIndex - 2, Xp = ["at-word", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap;
                    break;
                  case gp:
                    for (Ap = wp, Jp = !0; Wp.charCodeAt(Ap + 1) === gp;) Ap += 1, Jp = !Jp;
                    if (Fp = Wp.charCodeAt(Ap + 1), Jp && Fp !== Zp && Fp !== zp && Fp !== Tp && Fp !== Dp && Fp !== ap && Fp !== Op && (Ap += 1, Sp.test(Wp.charAt(Ap)))) {
                      for (; Sp.test(Wp.charAt(Ap + 1));) Ap += 1;
                      Wp.charCodeAt(Ap + 1) === zp && (Ap += 1)
                    }
                    Xp = ["word", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap;
                    break;
                  default:
                    Fp === Zp && Wp.charCodeAt(wp + 1) === ip ? (Ap = Wp.indexOf("*/", wp + 2) + 1, 0 === Ap && (cp || mp ? Ap = Wp.length : Yp("comment")), Xp = ["comment", Wp.slice(wp, Ap + 1), wp, Ap], wp = Ap) : (Vp.lastIndex = wp + 1, Vp.test(Wp), Ap = 0 === Vp.lastIndex ? Wp.length - 1 : Vp.lastIndex - 2, Xp = ["word", Wp.slice(wp, Ap + 1), wp, Ap], Pp.push(Xp), wp = Ap)
                }
                return wp++, Xp
              },
              position: function() {
                return wp
              }
            }
          }, NZ
        }(),
        gp = XT(),
        Zp = PT(),
        Tp = HT(),
        zp = YT();
      const Op = {
        empty: !0,
        space: !0
      };
      return BT = class {
        constructor(pp) {
          this.input = pp, this.root = new Tp, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: pp,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(pp) {
          let op, gp, Tp, zp = new Zp;
          zp.name = pp[1].slice(1), "" === zp.name && this.unnamedAtrule(zp, pp), this.init(zp, pp[2]);
          let Op = !1,
            Dp = !1,
            ap = [],
            Bp = [];
          for (; !this.tokenizer.endOfFile();) {
            if (op = (pp = this.tokenizer.nextToken())[0], "(" === op || "[" === op ? Bp.push("(" === op ? ")" : "]") : "{" === op && Bp.length > 0 ? Bp.push("}") : op === Bp[Bp.length - 1] && Bp.pop(), 0 === Bp.length) {
              if (";" === op) {
                zp.source.end = this.kS(pp[2]), zp.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === op) {
                Dp = !0;
                break
              }
              if ("}" === op) {
                if (ap.length > 0) {
                  for (Tp = ap.length - 1, gp = ap[Tp]; gp && "space" === gp[0];) gp = ap[--Tp];
                  gp && (zp.source.end = this.kS(gp[3] || gp[2]), zp.source.end.offset++)
                }
                this.end(pp);
                break
              }
              ap.push(pp)
            } else ap.push(pp);
            if (this.tokenizer.endOfFile()) {
              Op = !0;
              break
            }
          }
          zp.raws.between = this.spacesAndCommentsFromEnd(ap), ap.length ? (zp.raws.afterName = this.spacesAndCommentsFromStart(ap), this.raw(zp, "params", ap), Op && (pp = ap[ap.length - 1], zp.source.end = this.kS(pp[3] || pp[2]), zp.source.end.offset++, this.spaces = zp.raws.between, zp.raws.between = "")) : (zp.raws.afterName = "", zp.params = ""), Dp && (zp.nodes = [], this.current = zp)
        }
        checkMissedSemicolon(pp) {
          let op = this.colon(pp);
          if (!1 === op) return;
          let gp, Zp = 0;
          for (let Tp = op - 1; Tp >= 0 && (gp = pp[Tp], "space" === gp[0] || (Zp += 1, 2 !== Zp)); Tp--);
          throw this.input.error("Missed semicolon", "word" === gp[0] ? gp[3] + 1 : gp[2])
        }
        colon(pp) {
          let op, gp, Zp, Tp = 0;
          for (let [zp, Op] of pp.entries()) {
            if (op = Op, gp = op[0], "(" === gp && (Tp += 1), ")" === gp && (Tp -= 1), 0 === Tp && ":" === gp) {
              if (Zp) {
                if ("word" === Zp[0] && "progid" === Zp[1]) continue;
                return zp
              }
              this.doubleColon(op)
            }
            Zp = op
          }
          return !1
        }
        comment(pp) {
          let op = new gp;
          this.init(op, pp[2]), op.source.end = this.kS(pp[3] || pp[2]), op.source.end.offset++;
          let Zp = pp[1].slice(2, -2);
          if (/^\s*$/.test(Zp)) op.text = "", op.raws.left = Zp, op.raws.right = "";
          else {
            let pp = Zp.match(/^(\s*)([^]*\S)(\s*)$/);
            op.text = pp[2], op.raws.left = pp[1], op.raws.right = pp[3]
          }
        }
        createTokenizer() {
          this.tokenizer = op(this.input)
        }
        decl(op, gp) {
          let Zp = new pp;
          this.init(Zp, op[0][2]);
          let Tp, zp = op[op.length - 1];
          for (";" === zp[0] && (this.semicolon = !0, op.pop()), Zp.source.end = this.kS(zp[3] || zp[2] || function(pp) {
              for (let op = pp.length - 1; op >= 0; op--) {
                let gp = pp[op],
                  Zp = gp[3] || gp[2];
                if (Zp) return Zp
              }
            }(op)), Zp.source.end.offset++;
            "word" !== op[0][0];) 1 === op.length && this.unknownWord(op), Zp.raws.before += op.shift()[1];
          for (Zp.source.start = this.kS(op[0][2]), Zp.prop = ""; op.length;) {
            let pp = op[0][0];
            if (":" === pp || "space" === pp || "comment" === pp) break;
            Zp.prop += op.shift()[1]
          }
          for (Zp.raws.between = ""; op.length;) {
            if (Tp = op.shift(), ":" === Tp[0]) {
              Zp.raws.between += Tp[1];
              break
            }
            "word" === Tp[0] && /\w/.test(Tp[1]) && this.unknownWord([Tp]), Zp.raws.between += Tp[1]
          }
          "_" !== Zp.prop[0] && "*" !== Zp.prop[0] || (Zp.raws.before += Zp.prop[0], Zp.prop = Zp.prop.slice(1));
          let Op, Dp = [];
          for (; op.length && (Op = op[0][0], "space" === Op || "comment" === Op);) Dp.push(op.shift());
          this.precheckMissedSemicolon(op);
          for (let pp = op.length - 1; pp >= 0; pp--) {
            if (Tp = op[pp], "!important" === Tp[1].toLowerCase()) {
              Zp.important = !0;
              let gp = this.stringFrom(op, pp);
              gp = this.spacesFromEnd(op) + gp, " !important" !== gp && (Zp.raws.important = gp);
              break
            }
            if ("important" === Tp[1].toLowerCase()) {
              let gp = op.slice(0),
                Tp = "";
              for (let op = pp; op > 0; op--) {
                let pp = gp[op][0];
                if (0 === Tp.trim().indexOf("!") && "space" !== pp) break;
                Tp = gp.pop()[1] + Tp
              }
              0 === Tp.trim().indexOf("!") && (Zp.important = !0, Zp.raws.important = Tp, op = gp)
            }
            if ("space" !== Tp[0] && "comment" !== Tp[0]) break
          }
          op.some((pp => "space" !== pp[0] && "comment" !== pp[0])) && (Zp.raws.between += Dp.map((pp => pp[1])).join(""), Dp = []), this.raw(Zp, "value", Dp.concat(op), gp), Zp.value.includes(":") && !gp && this.checkMissedSemicolon(op)
        }
        doubleColon(pp) {
          throw this.input.error("Double colon", {
            offset: pp[2]
          }, {
            offset: pp[2] + pp[1].length
          })
        }
        emptyRule(pp) {
          let op = new zp;
          this.init(op, pp[2]), op.selector = "", op.raws.between = "", this.current = op
        }
        end(pp) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.kS(pp[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(pp)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.kS(this.tokenizer.position())
        }
        freeSemicolon(pp) {
          if (this.spaces += pp[1], this.current.nodes) {
            let pp = this.current.nodes[this.current.nodes.length - 1];
            pp && "rule" === pp.type && !pp.raws.ownSemicolon && (pp.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        kS(pp) {
          let op = this.input.fromOffset(pp);
          return {
            column: op.col,
            line: op.line,
            offset: pp
          }
        }
        init(pp, op) {
          this.current.push(pp), pp.source = {
            input: this.input,
            start: this.kS(op)
          }, pp.raws.before = this.spaces, this.spaces = "", "comment" !== pp.type && (this.semicolon = !1)
        }
        other(pp) {
          let op = !1,
            gp = null,
            Zp = !1,
            Tp = null,
            zp = [],
            Op = pp[1].startsWith("--"),
            Dp = [],
            ap = pp;
          for (; ap;) {
            if (gp = ap[0], Dp.push(ap), "(" === gp || "[" === gp) Tp || (Tp = ap), zp.push("(" === gp ? ")" : "]");
            else if (Op && Zp && "{" === gp) Tp || (Tp = ap), zp.push("}");
            else if (0 === zp.length) {
              if (";" === gp) {
                if (Zp) return void this.decl(Dp, Op);
                break
              }
              if ("{" === gp) return void this.rule(Dp);
              if ("}" === gp) {
                this.tokenizer.back(Dp.pop()), op = !0;
                break
              }
              ":" === gp && (Zp = !0)
            } else gp === zp[zp.length - 1] && (zp.pop(), 0 === zp.length && (Tp = null));
            ap = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (op = !0), zp.length > 0 && this.unclosedBracket(Tp), op && Zp) {
            if (!Op)
              for (; Dp.length && (ap = Dp[Dp.length - 1][0], "space" === ap || "comment" === ap);) this.tokenizer.back(Dp.pop());
            this.decl(Dp, Op)
          } else this.unknownWord(Dp)
        }
        parse() {
          let pp;
          for (; !this.tokenizer.endOfFile();) switch (pp = this.tokenizer.nextToken(), pp[0]) {
            case "space":
              this.spaces += pp[1];
              break;
            case ";":
              this.freeSemicolon(pp);
              break;
            case "}":
              this.end(pp);
              break;
            case "comment":
              this.comment(pp);
              break;
            case "at-word":
              this.atrule(pp);
              break;
            case "{":
              this.emptyRule(pp);
              break;
            default:
              this.other(pp)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(pp, op, gp, Zp) {
          let Tp, zp, Dp, ap, Bp = gp.length,
            Ip = "",
            lp = !0;
          for (let bp = 0; bp < Bp; bp += 1) Tp = gp[bp], zp = Tp[0], "space" !== zp || bp !== Bp - 1 || Zp ? "comment" === zp ? (ap = gp[bp - 1] ? gp[bp - 1][0] : "empty", Dp = gp[bp + 1] ? gp[bp + 1][0] : "empty", Op[ap] || Op[Dp] || "," === Ip.slice(-1) ? lp = !1 : Ip += Tp[1]) : Ip += Tp[1] : lp = !1;
          if (!lp) {
            let Zp = gp.reduce(((pp, op) => pp + op[1]), "");
            pp.raws[op] = {
              raw: Zp,
              value: Ip
            }
          }
          pp[op] = Ip
        }
        rule(pp) {
          pp.pop();
          let op = new zp;
          this.init(op, pp[0][2]), op.raws.between = this.spacesAndCommentsFromEnd(pp), this.raw(op, "selector", pp), this.current = op
        }
        spacesAndCommentsFromEnd(pp) {
          let op, gp = "";
          for (; pp.length && (op = pp[pp.length - 1][0], "space" === op || "comment" === op);) gp = pp.pop()[1] + gp;
          return gp
        }
        spacesAndCommentsFromStart(pp) {
          let op, gp = "";
          for (; pp.length && (op = pp[0][0], "space" === op || "comment" === op);) gp += pp.shift()[1];
          return gp
        }
        spacesFromEnd(pp) {
          let op, gp = "";
          for (; pp.length && (op = pp[pp.length - 1][0], "space" === op);) gp = pp.pop()[1] + gp;
          return gp
        }
        stringFrom(pp, op) {
          let gp = "";
          for (let Zp = op; Zp < pp.length; Zp++) gp += pp[Zp][1];
          return pp.splice(op, pp.length - op), gp
        }
        unclosedBlock() {
          let pp = this.current.source.start;
          throw this.input.error("Unclosed block", pp.line, pp.column)
        }
        unclosedBracket(pp) {
          throw this.input.error("Unclosed bracket", {
            offset: pp[2]
          }, {
            offset: pp[2] + 1
          })
        }
        unexpectedClose(pp) {
          throw this.input.error("Unexpected }", {
            offset: pp[2]
          }, {
            offset: pp[2] + 1
          })
        }
        unknownWord(pp) {
          throw this.input.error("Unknown word", {
            offset: pp[0][2]
          }, {
            offset: pp[0][2] + pp[0][1].length
          })
        }
        unnamedAtrule(pp, op) {
          throw this.input.error("At-rule without name", {
            offset: op[2]
          }, {
            offset: op[2] + op[1].length
          })
        }
      }
    }

    function QT() {
      if (bT) return lT;
      bT = 1;
      let pp = mT(),
        op = xT(),
        gp = MT();

      function Zp(pp, Zp) {
        let Tp = new gp(pp, Zp),
          zp = new op(Tp);
        try {
          zp.parse()
        } catch (Op) {
          throw Op
        }
        return zp.root
      }
      return lT = Zp, Zp.default = Zp, pp.registerParse(Zp), lT
    }

    function ET() {
      if (qT) return jT;
      qT = 1;
      let {
        isClean: pp,
        my: op
      } = FT(), gp = nT(), Zp = yT(), Tp = mT(), zp = WT(), Op = (cT(), wT()), Dp = QT(), ap = HT();
      const Bp = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Ip = {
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
        lp = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bp(pp) {
        return "object" === typeof pp && "function" === typeof pp.then
      }

      function jp(pp) {
        let op = !1,
          gp = Bp[pp.type];
        return "decl" === pp.type ? op = pp.prop.toLowerCase() : "atrule" === pp.type && (op = pp.name.toLowerCase()), op && pp.append ? [gp, gp + "-" + op, 0, gp + "Exit", gp + "Exit-" + op] : op ? [gp, gp + "-" + op, gp + "Exit", gp + "Exit-" + op] : pp.append ? [gp, 0, gp + "Exit"] : [gp, gp + "Exit"]
      }

      function qp(pp) {
        let op;
        return op = "document" === pp.type ? ["Document", 0, "DocumentExit"] : "root" === pp.type ? ["Root", 0, "RootExit"] : jp(pp), {
          eventIndex: 0,
          events: op,
          iterator: 0,
          node: pp,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Cp(op) {
        return op[pp] = !1, op.nodes && op.nodes.forEach((pp => Cp(pp))), op
      }
      let ip = {};
      class Up {
        constructor(pp, gp, Zp) {
          let zp;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof gp || null === gp || "root" !== gp.type && "document" !== gp.type)
            if (gp instanceof Up || gp instanceof Op) zp = Cp(gp.root), gp.map && ("undefined" === typeof Zp.map && (Zp.map = {}), Zp.map.inline || (Zp.map.inline = !1), Zp.map.prev = gp.map);
            else {
              let pp = Dp;
              Zp.syntax && (pp = Zp.syntax.parse), Zp.parser && (pp = Zp.parser), pp.parse && (pp = pp.parse);
              try {
                zp = pp(gp, Zp)
              } catch (ap) {
                this.processed = !0, this.error = ap
              }
              zp && !zp[op] && Tp.rebuild(zp)
            }
          else zp = Cp(gp);
          this.result = new Op(pp, zp, Zp), this.helpers = {
            ...ip,
            postcss: ip,
            result: this.result
          }, this.plugins = this.processor.plugins.map((pp => "object" === typeof pp && pp.prepare ? {
            ...pp,
            ...pp.prepare(this.result)
          } : pp))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (pp) {
          return this.async().catch(pp)
        } finally(pp) {
          return this.async().then(pp, pp)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(pp, op) {
          let gp = this.result.lastPlugin;
          try {
            op && op.addToError(pp), this.error = pp, "CssSyntaxError" !== pp.name || pp.plugin ? gp.postcssVersion : (pp.plugin = gp.postcssPlugin, pp.setMessage())
          } catch (Zp) {
            console && console.error && console.error(Zp)
          }
          return pp
        }
        prepareVisitors() {
          this.listeners = {};
          let pp = (pp, op, gp) => {
            this.listeners[op] || (this.listeners[op] = []), this.listeners[op].push([pp, gp])
          };
          for (let op of this.plugins)
            if ("object" === typeof op)
              for (let gp in op) {
                if (!Ip[gp] && /^[A-Z]/.test(gp)) throw new Error(`Unknown event ${gp} in ${op.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!lp[gp])
                  if ("object" === typeof op[gp])
                    for (let Zp in op[gp]) pp(op, "*" === Zp ? gp : gp + "-" + Zp.toLowerCase(), op[gp][Zp]);
                  else "function" === typeof op[gp] && pp(op, gp, op[gp])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let pp = 0; pp < this.plugins.length; pp++) {
            let gp = this.plugins[pp],
              Zp = this.runOnRoot(gp);
            if (bp(Zp)) try {
              await Zp
            } catch (op) {
              throw this.handleError(op)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let op = this.result.root;
            for (; !op[pp];) {
              op[pp] = !0;
              let Zp = [qp(op)];
              for (; Zp.length > 0;) {
                let pp = this.visitTick(Zp);
                if (bp(pp)) try {
                  await pp
                } catch (gp) {
                  let pp = Zp[Zp.length - 1].node;
                  throw this.handleError(gp, pp)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [pp, Zp] of this.listeners.OnceExit) {
                this.result.lastPlugin = pp;
                try {
                  if ("document" === op.type) {
                    let pp = op.nodes.map((pp => Zp(pp, this.helpers)));
                    await Promise.all(pp)
                  } else await Zp(op, this.helpers)
                } catch (gp) {
                  throw this.handleError(gp)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(pp) {
          this.result.lastPlugin = pp;
          try {
            if ("object" === typeof pp && pp.Once) {
              if ("document" === this.result.root.type) {
                let op = this.result.root.nodes.map((op => pp.Once(op, this.helpers)));
                return bp(op[0]) ? Promise.all(op) : op
              }
              return pp.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof pp) return pp(this.result.root, this.result)
          } catch (op) {
            throw this.handleError(op)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let pp = this.result.opts,
            op = Zp;
          pp.syntax && (op = pp.syntax.stringify), pp.stringifier && (op = pp.stringifier), op.stringify && (op = op.stringify);
          let Tp = new gp(op, this.result.root, this.result.opts).generate();
          return this.result.css = Tp[0], this.result.map = Tp[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let pp of this.plugins) {
            if (bp(this.runOnRoot(pp))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let op = this.result.root;
            for (; !op[pp];) op[pp] = !0, this.walkSync(op);
            if (this.listeners.OnceExit)
              if ("document" === op.type)
                for (let pp of op.nodes) this.visitSync(this.listeners.OnceExit, pp);
              else this.visitSync(this.listeners.OnceExit, op)
          }
          return this.result
        }
        then(pp, op) {
          return this.async().then(pp, op)
        }
        toString() {
          return this.css
        }
        visitSync(pp, op) {
          for (let [Zp, Tp] of pp) {
            let pp;
            this.result.lastPlugin = Zp;
            try {
              pp = Tp(op, this.helpers)
            } catch (gp) {
              throw this.handleError(gp, op.proxyOf)
            }
            if ("root" !== op.type && "document" !== op.type && !op.parent) return !0;
            if (bp(pp)) throw this.getAsyncError()
          }
        }
        visitTick(op) {
          let gp = op[op.length - 1],
            {
              node: Zp,
              visitors: Tp
            } = gp;
          if ("root" !== Zp.type && "document" !== Zp.type && !Zp.parent) return void op.pop();
          if (Tp.length > 0 && gp.visitorIndex < Tp.length) {
            let [pp, op] = Tp[gp.visitorIndex];
            gp.visitorIndex += 1, gp.visitorIndex === Tp.length && (gp.visitors = [], gp.visitorIndex = 0), this.result.lastPlugin = pp;
            try {
              return op(Zp.toProxy(), this.helpers)
            } catch (Op) {
              throw this.handleError(Op, Zp)
            }
          }
          if (0 !== gp.iterator) {
            let Tp, zp = gp.iterator;
            for (; Tp = Zp.nodes[Zp.indexes[zp]];)
              if (Zp.indexes[zp] += 1, !Tp[pp]) return Tp[pp] = !0, void op.push(qp(Tp));
            gp.iterator = 0, delete Zp.indexes[zp]
          }
          let zp = gp.events;
          for (; gp.eventIndex < zp.length;) {
            let op = zp[gp.eventIndex];
            if (gp.eventIndex += 1, 0 === op) return void(Zp.nodes && Zp.nodes.length && (Zp[pp] = !0, gp.iterator = Zp.getIterator()));
            if (this.listeners[op]) return void(gp.visitors = this.listeners[op])
          }
          op.pop()
        }
        walkSync(op) {
          op[pp] = !0;
          let gp = jp(op);
          for (let Zp of gp)
            if (0 === Zp) op.nodes && op.each((op => {
              op[pp] || this.walkSync(op)
            }));
            else {
              let pp = this.listeners[Zp];
              if (pp && this.visitSync(pp, op.toProxy())) return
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
      return Up.registerPostcss = pp => {
        ip = pp
      }, jT = Up, Up.default = Up, ap.registerLazyResult(Up), zp.registerLazyResult(Up), jT
    }

    function hT() {
      if (rT) return UT;
      rT = 1;
      let pp = function() {
          if (iT) return CT;
          iT = 1;
          let pp = nT(),
            op = yT(),
            gp = (cT(), QT());
          const Zp = wT();
          class Tp {
            constructor(gp, Tp, zp) {
              let Op;
              Tp = Tp.toString(), this.stringified = !1, this._processor = gp, this._css = Tp, this._opts = zp, this._map = void 0;
              let Dp = op;
              this.result = new Zp(this._processor, Op, this._opts), this.result.css = Tp;
              let ap = this;
              Object.defineProperty(this.result, "root", {
                get: () => ap.root
              });
              let Bp = new pp(Dp, Op, this._opts, Tp);
              if (Bp.isMap()) {
                let [pp, op] = Bp.generate();
                pp && (this.result.css = pp), op && (this.result.map = op)
              } else Bp.clearAnnotation(), this.result.css = Bp.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (pp) {
              return this.async().catch(pp)
            } finally(pp) {
              return this.async().then(pp, pp)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(pp, op) {
              return this.async().then(pp, op)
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
              let pp, op = gp;
              try {
                pp = op(this._css, this._opts)
              } catch (Zp) {
                this.error = Zp
              }
              if (this.error) throw this.error;
              return this._root = pp, pp
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return CT = Tp, Tp.default = Tp, CT
        }(),
        op = ET(),
        gp = WT(),
        Zp = HT();
      class Tp {
        constructor() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(pp)
        }
        normalize(pp) {
          let op = [];
          for (let gp of pp)
            if (!0 === gp.postcss ? gp = gp() : gp.postcss && (gp = gp.postcss), "object" === typeof gp && Array.isArray(gp.plugins)) op = op.concat(gp.plugins);
            else if ("object" === typeof gp && gp.postcssPlugin) op.push(gp);
          else if ("function" === typeof gp) op.push(gp);
          else {
            if ("object" !== typeof gp || !gp.parse && !gp.stringify) throw new Error(gp + " is not a PostCSS plugin")
          }
          return op
        }
        process(gp) {
          let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Zp.parser || Zp.stringifier || Zp.syntax ? new op(this, gp, Zp) : new pp(this, gp, Zp)
        }
        use(pp) {
          return this.plugins = this.plugins.concat(this.normalize([pp])), this
        }
      }
      return UT = Tp, Tp.default = Tp, Zp.registerProcessor(Tp), gp.registerProcessor(Tp), UT
    }
    const tT = jZ(function() {
      if (ST) return vT;
      ST = 1;
      let pp = vZ(),
        op = JT(),
        gp = ET(),
        Zp = mT(),
        Tp = hT(),
        zp = yT(),
        Op = function() {
          if (VT) return dT;
          VT = 1;
          let pp = JT(),
            op = kT(),
            gp = XT(),
            Zp = PT(),
            Tp = MT(),
            zp = HT(),
            Op = YT();

          function Dp(ap, Bp) {
            if (Array.isArray(ap)) return ap.map((pp => Dp(pp)));
            let {
              inputs: Ip,
              ...lp
            } = ap;
            if (Ip) {
              Bp = [];
              for (let pp of Ip) {
                let gp = {
                  ...pp,
                  __proto__: Tp.prototype
                };
                gp.map && (gp.map = {
                  ...gp.map,
                  __proto__: op.prototype
                }), Bp.push(gp)
              }
            }
            if (lp.nodes && (lp.nodes = ap.nodes.map((pp => Dp(pp, Bp)))), lp.source) {
              let {
                inputId: pp,
                ...op
              } = lp.source;
              lp.source = op, null != pp && (lp.source.input = Bp[pp])
            }
            if ("root" === lp.type) return new zp(lp);
            if ("decl" === lp.type) return new pp(lp);
            if ("rule" === lp.type) return new Op(lp);
            if ("comment" === lp.type) return new gp(lp);
            if ("atrule" === lp.type) return new Zp(lp);
            throw new Error("Unknown node type: " + ap.type)
          }
          return dT = Dp, Dp.default = Dp, dT
        }(),
        Dp = WT(),
        ap = GT(),
        Bp = XT(),
        Ip = PT(),
        lp = wT(),
        bp = MT(),
        jp = QT(),
        qp = uT(),
        Cp = YT(),
        ip = HT(),
        Up = sT();

      function rp() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return 1 === op.length && Array.isArray(op[0]) && (op = op[0]), new Tp(op)
      }
      return rp.plugin = function(pp, op) {
        let gp, Zp = !1;

        function zp() {
          console && console.warn && !Zp && (Zp = !0, console.warn(pp + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(pp + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let gp = op(...arguments);
          return gp.postcssPlugin = pp, gp.postcssVersion = (new Tp).version, gp
        }
        return Object.defineProperty(zp, "postcss", {
          get: () => (gp || (gp = zp()), gp)
        }), zp.process = function(pp, op, gp) {
          return rp([zp(gp)]).process(pp, op)
        }, zp
      }, rp.stringify = zp, rp.parse = jp, rp.fromJSON = Op, rp.list = qp, rp.comment = pp => new Bp(pp), rp.atRule = pp => new Ip(pp), rp.decl = pp => new op(pp), rp.rule = pp => new Cp(pp), rp.root = pp => new ip(pp), rp.document = pp => new Dp(pp), rp.CssSyntaxError = pp, rp.Declaration = op, rp.kZp = Zp, rp.Processor = Tp, rp.Document = Dp, rp.Comment = Bp, rp.Warning = ap, rp.AtRule = Ip, rp.Result = lp, rp.Input = bp, rp.Rule = Cp, rp.Root = ip, rp.Node = Up, gp.registerPostcss(rp), vT = rp, rp.default = rp, vT
    }());
    tT.stringify, tT.fromJSON, tT.plugin, tT.parse, tT.list, tT.document, tT.comment, tT.atRule, tT.rule, tT.decl, tT.root, tT.CssSyntaxError, tT.Declaration, tT.kZp, tT.Processor, tT.Document, tT.Comment, tT.Warning, tT.AtRule, tT.Result, tT.Input, tT.Rule, tT.Root, tT.Node;
    var eT = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(eT || {});

    function fT(pp) {
      const op = [];
      for (const gp in pp) {
        const Zp = pp[gp];
        if ("string" !== typeof Zp) continue;
        const Tp = gz(gp);
        op.push(`${Tp}: ${Zp};`)
      }
      return op.join(" ")
    }
    const KT = /-([a-z])/g,
      NT = /^--[a-zA-Z0-9-]+$/,
      pz = pp => NT.test(pp) ? pp : pp.replace(KT, ((pp, op) => op ? op.toUpperCase() : "")),
      oz = /\B([A-Z])/g,
      gz = pp => pp.replace(oz, "-$1").toLowerCase();
    class Zz {
      constructor() {
        BZ(this, "parentElement", null), BZ(this, "parentNode", null), BZ(this, "ownerDocument"), BZ(this, "firstChild", null), BZ(this, "lastChild", null), BZ(this, "previousSibling", null), BZ(this, "nextSibling", null), BZ(this, "ELEMENT_NODE", 1), BZ(this, "TEXT_NODE", 3), BZ(this, "nodeType"), BZ(this, "nodeName"), BZ(this, "RRNodeType")
      }
      get childNodes() {
        const pp = [];
        let op = this.firstChild;
        for (; op;) pp.push(op), op = op.nextSibling;
        return pp
      }
      contains(pp) {
        if (!(pp instanceof Zz)) return !1;
        if (pp.ownerDocument !== this.ownerDocument) return !1;
        if (pp === this) return !0;
        for (; pp.parentNode;) {
          if (pp.parentNode === this) return !0;
          pp = pp.parentNode
        }
        return !1
      }
      appendChild(pp) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(pp, op) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(pp) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Tz extends Zz {
      constructor() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        super(op), BZ(this, "nodeType", 9), BZ(this, "nodeName", "#document"), BZ(this, "compatMode", "CSS1Compat"), BZ(this, "RRNodeType", eT.Document), BZ(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((pp => pp.RRNodeType === eT.Element && "HTML" === pp.tagName)) || null
      }
      get body() {
        var pp;
        return (null == (pp = this.documentElement) ? void 0 : pp.childNodes.find((pp => pp.RRNodeType === eT.Element && "BODY" === pp.tagName))) || null
      }
      get head() {
        var pp;
        return (null == (pp = this.documentElement) ? void 0 : pp.childNodes.find((pp => pp.RRNodeType === eT.Element && "HEAD" === pp.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(pp) {
        const op = pp.RRNodeType;
        if ((op === eT.Element || op === eT.DocumentType) && this.childNodes.some((pp => pp.RRNodeType === op))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${op===eT.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const gp = jz(this, pp);
        return gp.parentElement = null, gp
      }
      insertBefore(pp, op) {
        const gp = pp.RRNodeType;
        if ((gp === eT.Element || gp === eT.DocumentType) && this.childNodes.some((pp => pp.RRNodeType === gp))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${gp===eT.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Zp = qz(this, pp, op);
        return Zp.parentElement = null, Zp
      }
      removeChild(pp) {
        return Cz(this, pp)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(pp) {
        let op;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === pp ? op = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === pp && (op = "-//W3C//DTD HTML 4.0 Transitional//EN"), op) {
          const pp = this.createDocumentType("html", op, "");
          this.open(), this.appendChild(pp)
        }
      }
      createDocument(pp, op, gp) {
        return new Tz
      }
      createDocumentType(pp, op, gp) {
        const Zp = new zz(pp, op, gp);
        return Zp.ownerDocument = this, Zp
      }
      createElement(pp) {
        const op = new Oz(pp);
        return op.ownerDocument = this, op
      }
      createElementNS(pp, op) {
        return this.createElement(op)
      }
      createTextNode(pp) {
        const op = new Bz(pp);
        return op.ownerDocument = this, op
      }
      createComment(pp) {
        const op = new Iz(pp);
        return op.ownerDocument = this, op
      }
      createCDATASection(pp) {
        const op = new lz(pp);
        return op.ownerDocument = this, op
      }
      toString() {
        return "RRDocument"
      }
    }
    class zz extends Zz {
      constructor(pp, op, gp) {
        super(), BZ(this, "nodeType", 10), BZ(this, "RRNodeType", eT.DocumentType), BZ(this, "name"), BZ(this, "publicId"), BZ(this, "systemId"), BZ(this, "textContent", null), this.name = pp, this.publicId = op, this.systemId = gp, this.nodeName = pp
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Oz extends Zz {
      constructor(pp) {
        super(), BZ(this, "nodeType", 1), BZ(this, "RRNodeType", eT.Element), BZ(this, "tagName"), BZ(this, "attributes", {}), BZ(this, "shadowRoot", null), BZ(this, "scrollLeft"), BZ(this, "scrollTop"), this.tagName = pp.toUpperCase(), this.nodeName = pp.toUpperCase()
      }
      get textContent() {
        let pp = "";
        return this.childNodes.forEach((op => pp += op.textContent)), pp
      }
      set textContent(pp) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(pp))
      }
      get classList() {
        return new bz(this.attributes.class, (pp => {
          this.attributes.class = pp
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const pp = this.attributes.style ? function(pp) {
            const op = {},
              gp = /:(.+)/;
            return pp.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(pp) {
              if (pp) {
                const Zp = pp.split(gp);
                Zp.length > 1 && (op[pz(Zp[0].trim())] = Zp[1].trim())
              }
            })), op
          }(this.attributes.style) : {},
          op = /\B([A-Z])/g;
        return pp.setProperty = (gp, Zp, Tp) => {
          if (op.test(gp)) return;
          const zp = pz(gp);
          Zp ? pp[zp] = Zp : delete pp[zp], "important" === Tp && (pp[zp] += " !important"), this.attributes.style = fT(pp)
        }, pp.removeProperty = gp => {
          if (op.test(gp)) return "";
          const Zp = pz(gp),
            Tp = pp[Zp] || "";
          return delete pp[Zp], this.attributes.style = fT(pp), Tp
        }, pp
      }
      getAttribute(pp) {
        return void 0 === this.attributes[pp] ? null : this.attributes[pp]
      }
      setAttribute(pp, op) {
        this.attributes[pp] = op
      }
      setAttributeNS(pp, op, gp) {
        this.setAttribute(op, gp)
      }
      removeAttribute(pp) {
        delete this.attributes[pp]
      }
      appendChild(pp) {
        return jz(this, pp)
      }
      insertBefore(pp, op) {
        return qz(this, pp, op)
      }
      removeChild(pp) {
        return Cz(this, pp)
      }
      attachShadow(pp) {
        const op = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = op, op
      }
      dispatchEvent(pp) {
        return !0
      }
      toString() {
        let pp = "";
        for (const op in this.attributes) pp += `${op}="${this.attributes[op]}" `;
        return `${this.tagName} ${pp}`
      }
    }
    class Dz extends Oz {
      constructor() {
        super(...arguments), BZ(this, "currentTime"), BZ(this, "volume"), BZ(this, "paused"), BZ(this, "muted"), BZ(this, "playbackRate"), BZ(this, "loop")
      }
      attachShadow(pp) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class az extends Oz {
      constructor() {
        super(...arguments), BZ(this, "tagName", "DIALOG"), BZ(this, "nodeName", "DIALOG")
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
    class Bz extends Zz {
      constructor(pp) {
        super(), BZ(this, "nodeType", 3), BZ(this, "nodeName", "#text"), BZ(this, "RRNodeType", eT.Text), BZ(this, "data"), this.data = pp
      }
      get textContent() {
        return this.data
      }
      set textContent(pp) {
        this.data = pp
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Iz extends Zz {
      constructor(pp) {
        super(), BZ(this, "nodeType", 8), BZ(this, "nodeName", "#comment"), BZ(this, "RRNodeType", eT.Comment), BZ(this, "data"), this.data = pp
      }
      get textContent() {
        return this.data
      }
      set textContent(pp) {
        this.data = pp
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class lz extends Zz {
      constructor(pp) {
        super(), BZ(this, "nodeName", "#cdata-section"), BZ(this, "nodeType", 4), BZ(this, "RRNodeType", eT.CDATA), BZ(this, "data"), this.data = pp
      }
      get textContent() {
        return this.data
      }
      set textContent(pp) {
        this.data = pp
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class bz {
      constructor(pp, op) {
        var gp = this;
        if (BZ(this, "onChange"), BZ(this, "classes", []), BZ(this, "add", (function() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            for (const Tp of op) {
              const pp = String(Tp);
              gp.classes.indexOf(pp) >= 0 || gp.classes.push(pp)
            }
            gp.onChange && gp.onChange(gp.classes.join(" "))
          })), BZ(this, "remove", (function() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            gp.classes = gp.classes.filter((pp => -1 === op.indexOf(pp))), gp.onChange && gp.onChange(gp.classes.join(" "))
          })), pp) {
          const op = pp.trim().split(/\s+/);
          this.classes.push(...op)
        }
        this.onChange = op
      }
    }

    function jz(pp, op) {
      return op.parentNode && op.parentNode.removeChild(op), pp.lastChild ? (pp.lastChild.nextSibling = op, op.previousSibling = pp.lastChild) : (pp.firstChild = op, op.previousSibling = null), pp.lastChild = op, op.nextSibling = null, op.parentNode = pp, op.parentElement = pp, op.ownerDocument = pp.ownerDocument, op
    }

    function qz(pp, op, gp) {
      if (!gp) return jz(pp, op);
      if (gp.parentNode !== pp) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return op === gp || (op.parentNode && op.parentNode.removeChild(op), op.previousSibling = gp.previousSibling, gp.previousSibling = op, op.nextSibling = gp, op.previousSibling ? op.previousSibling.nextSibling = op : pp.firstChild = op, op.parentElement = pp, op.parentNode = pp, op.ownerDocument = pp.ownerDocument), op
    }

    function Cz(pp, op) {
      if (op.parentNode !== pp) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return op.previousSibling ? op.previousSibling.nextSibling = op.nextSibling : pp.firstChild = op.nextSibling, op.nextSibling ? op.nextSibling.previousSibling = op.previousSibling : pp.lastChild = op.previousSibling, op.previousSibling = null, op.nextSibling = null, op.parentElement = null, op.parentNode = null, op
    }
    var iz = (pp => (pp[pp.PLACEHOLDER = 0] = "PLACEHOLDER", pp[pp.ELEMENT_NODE = 1] = "ELEMENT_NODE", pp[pp.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", pp[pp.TEXT_NODE = 3] = "TEXT_NODE", pp[pp.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", pp[pp.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", pp[pp.ENTITY_NODE = 6] = "ENTITY_NODE", pp[pp.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", pp[pp.COMMENT_NODE = 8] = "COMMENT_NODE", pp[pp.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", pp[pp.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", pp[pp.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", pp))(iz || {});
    const Uz = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      rz = {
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
    let dz = null;

    function Vz(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : op.mirror || op.ownerDocument.mirror;
      pp = function(pp, op, gp, Zp) {
          var Tp;
          gp.afterAppend && !dz && (dz = new WeakSet, setTimeout((() => {
            dz = null
          }), 0));
          if (!Rz(pp, op)) {
            const zp = Sz(op, gp.mirror, Zp);
            null == (Tp = pp.parentNode) || Tp.replaceChild(zp, pp), pp = zp
          }
          switch (op.RRNodeType) {
            case eT.Document:
              if (!Fz(pp, op, gp.mirror, Zp)) {
                const Tp = Zp.getMeta(op);
                Tp && (gp.mirror.removeNodeFromMap(pp), pp.close(), pp.open(), gp.mirror.add(pp, Tp), null == dz || dz.add(pp))
              }
              break;
            case eT.Element: {
              const Tp = pp,
                zp = op;
              switch (zp.tagName) {
                case "IFRAME": {
                  const Tp = pp.contentDocument;
                  if (!Tp) break;
                  Vz(Tp, op.contentDocument, gp, Zp);
                  break
                }
              }
              zp.shadowRoot && (Tp.shadowRoot || Tp.attachShadow({
                  mode: "open"
                }), vz(Tp.shadowRoot, zp.shadowRoot, gp, Zp)),
                function(pp, op, gp) {
                  const Zp = pp.attributes,
                    Tp = op.attributes;
                  for (const Op in Tp) {
                    const Zp = Tp[Op],
                      Dp = gp.getMeta(op);
                    if ((null == Dp ? void 0 : Dp.isSVG) && Uz[Op]) pp.setAttributeNS(Uz[Op], Op, Zp);
                    else if ("CANVAS" === op.tagName && "rr_dataURL" === Op) {
                      const op = document.createElement("img");
                      op.src = Zp, op.onload = () => {
                        const gp = pp.getContext("2d");
                        gp && gp.drawImage(op, 0, 0, op.width, op.height)
                      }
                    } else {
                      if ("IFRAME" === op.tagName && "srcdoc" === Op) continue;
                      try {
                        pp.setAttribute(Op, Zp)
                      } catch (zp) {
                        console.warn(zp)
                      }
                    }
                  }
                  for (const {
                      name: Op
                    }
                    of Array.from(Zp)) Op in Tp || pp.removeAttribute(Op);
                  op.scrollLeft && (pp.scrollLeft = op.scrollLeft), op.scrollTop && (pp.scrollTop = op.scrollTop)
                }(Tp, zp, Zp);
              break
            }
          }
          return pp
        }(pp, op, gp, Zp), vz(pp, op, gp, Zp),
        function(pp, op, gp) {
          var Zp;
          switch (op.RRNodeType) {
            case eT.Document: {
              const pp = op.scrollData;
              pp && gp.applyScroll(pp, !0);
              break
            }
            case eT.Element: {
              const Zp = pp,
                zp = op;
              switch (zp.scrollData && gp.applyScroll(zp.scrollData, !0), zp.inputData && gp.applyInput(zp.inputData), zp.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const op = pp,
                    gp = zp;
                  void 0 !== gp.paused && (gp.paused ? op.pause() : op.play()), void 0 !== gp.muted && (op.muted = gp.muted), void 0 !== gp.volume && (op.volume = gp.volume), void 0 !== gp.currentTime && (op.currentTime = gp.currentTime), void 0 !== gp.playbackRate && (op.playbackRate = gp.playbackRate), void 0 !== gp.loop && (op.loop = gp.loop);
                  break
                }
                case "CANVAS": {
                  const Tp = op;
                  if (null !== Tp.rr_dataURL) {
                    const pp = document.createElement("img");
                    pp.onload = () => {
                      const op = Zp.getContext("2d");
                      op && op.drawImage(pp, 0, 0, pp.width, pp.height)
                    }, pp.src = Tp.rr_dataURL
                  }
                  Tp.canvasMutations.forEach((op => gp.applyCanvas(op.event, op.mutation, pp)));
                  break
                }
                case "STYLE": {
                  const pp = Zp.sheet;
                  pp && op.rules.forEach((op => gp.applyStyleSheetMutation(op, pp)));
                  break
                }
                case "DIALOG": {
                  const pp = Zp,
                    op = zp,
                    gp = pp.open,
                    Op = pp.matches("dialog:modal"),
                    Dp = op.open,
                    ap = op.isModal,
                    Bp = Op !== ap,
                    Ip = gp !== Dp;
                  if ((Bp || gp && Ip) && pp.close(), Dp && (Ip || Bp)) try {
                    ap ? pp.showModal() : pp.show()
                  } catch (Tp) {
                    console.warn(Tp)
                  }
                  break
                }
              }
              break
            }
            case eT.Text:
            case eT.Comment:
            case eT.CDATA:
              pp.textContent !== op.data && (pp.textContent = op.data)
          }(null == dz ? void 0 : dz.has(pp)) && (dz.delete(pp), null == (Zp = gp.afterAppend) || Zp.call(gp, pp, gp.mirror.getId(pp)))
        }(pp, op, gp)
    }

    function vz(pp, op, gp, Zp) {
      const Tp = Array.from(pp.childNodes),
        zp = op.childNodes;
      if (0 === Tp.length && 0 === zp.length) return;
      let Op, Dp, ap = 0,
        Bp = Tp.length - 1,
        Ip = 0,
        lp = zp.length - 1,
        bp = Tp[ap],
        jp = Tp[Bp],
        qp = zp[Ip],
        Cp = zp[lp];
      for (; ap <= Bp && Ip <= lp;)
        if (void 0 === bp) bp = Tp[++ap];
        else if (void 0 === jp) jp = Tp[--Bp];
      else if (Fz(bp, qp, gp.mirror, Zp)) bp = Tp[++ap], qp = zp[++Ip];
      else if (Fz(jp, Cp, gp.mirror, Zp)) jp = Tp[--Bp], Cp = zp[--lp];
      else if (Fz(bp, Cp, gp.mirror, Zp)) {
        try {
          pp.insertBefore(bp, jp.nextSibling)
        } catch (rp) {
          console.warn(rp)
        }
        bp = Tp[++ap], Cp = zp[--lp]
      } else if (Fz(jp, qp, gp.mirror, Zp)) {
        try {
          pp.insertBefore(jp, bp)
        } catch (rp) {
          console.warn(rp)
        }
        jp = Tp[--Bp], qp = zp[++Ip]
      } else {
        if (!Op) {
          Op = {};
          for (let pp = ap; pp <= Bp; pp++) {
            const op = Tp[pp];
            op && gp.mirror.hasNode(op) && (Op[gp.mirror.getId(op)] = pp)
          }
        }
        Dp = Op[Zp.getId(qp)];
        const op = Tp[Dp];
        if (void 0 !== Dp && op && Fz(op, qp, gp.mirror, Zp)) {
          try {
            pp.insertBefore(op, bp)
          } catch (rp) {
            console.warn(rp)
          }
          Tp[Dp] = void 0
        } else {
          const op = Sz(qp, gp.mirror, Zp);
          "#document" === pp.nodeName && bp && (op.nodeType === op.DOCUMENT_TYPE_NODE && bp.nodeType === bp.DOCUMENT_TYPE_NODE || op.nodeType === op.ELEMENT_NODE && bp.nodeType === bp.ELEMENT_NODE) && (pp.removeChild(bp), gp.mirror.removeNodeFromMap(bp), bp = Tp[++ap]);
          try {
            pp.insertBefore(op, bp || null)
          } catch (rp) {
            console.warn(rp)
          }
        }
        qp = zp[++Ip]
      }
      if (ap > Bp) {
        const op = zp[lp + 1];
        let Tp = null;
        for (op && (Tp = gp.mirror.iG(Zp.getId(op))); Ip <= lp; ++Ip) {
          const op = Sz(zp[Ip], gp.mirror, Zp);
          try {
            pp.insertBefore(op, Tp)
          } catch (rp) {
            console.warn(rp)
          }
        }
      } else if (Ip > lp)
        for (; ap <= Bp; ap++) {
          const op = Tp[ap];
          if (op && op.parentNode === pp) try {
            pp.removeChild(op), gp.mirror.removeNodeFromMap(op)
          } catch (rp) {
            console.warn(rp)
          }
        }
      let ip = pp.firstChild,
        Up = op.firstChild;
      for (; null !== ip && null !== Up;) Vz(ip, Up, gp, Zp), ip = ip.nextSibling, Up = Up.nextSibling
    }

    function Sz(pp, op, gp) {
      const Zp = gp.getId(pp),
        Tp = gp.getMeta(pp);
      let zp = null;
      if (Zp > -1 && (zp = op.iG(Zp)), null !== zp && Rz(zp, pp)) return zp;
      switch (pp.RRNodeType) {
        case eT.Document:
          zp = new Document;
          break;
        case eT.DocumentType:
          zp = document.implementation.createDocumentType(pp.name, pp.publicId, pp.systemId);
          break;
        case eT.Element: {
          let op = pp.tagName.toLowerCase();
          op = rz[op] || op, zp = Tp && "isSVG" in Tp && (null == Tp ? void 0 : Tp.isSVG) ? document.createElementNS(Uz.svg, op) : document.createElement(pp.tagName);
          break
        }
        case eT.Text:
          zp = document.createTextNode(pp.data);
          break;
        case eT.Comment:
          zp = document.createComment(pp.data);
          break;
        case eT.CDATA:
          zp = document.createCDATASection(pp.data)
      }
      Tp && op.add(zp, {
        ...Tp
      });
      try {
        null == dz || dz.add(zp)
      } catch (Op) {}
      return zp
    }

    function Rz(pp, op) {
      return pp.nodeType === op.nodeType && (pp.nodeType !== pp.ELEMENT_NODE || pp.tagName.toUpperCase() === op.tagName)
    }

    function Fz(pp, op, gp, Zp) {
      const Tp = gp.getId(pp),
        zp = Zp.getId(op);
      return -1 !== Tp && Tp === zp && Rz(pp, op)
    }
    class Az extends Tz {
      constructor(pp) {
        super(), BZ(this, "UNSERIALIZED_STARTING_ID", -2), BZ(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), BZ(this, "mirror", new wz), BZ(this, "scrollData", null), pp && (this.mirror = pp)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(pp, op, gp) {
        return new Az
      }
      createDocumentType(pp, op, gp) {
        const Zp = new yz(pp, op, gp);
        return Zp.ownerDocument = this, Zp
      }
      createElement(pp) {
        const op = pp.toUpperCase();
        let gp;
        switch (op) {
          case "AUDIO":
          case "VIDEO":
            gp = new Jz(op);
            break;
          case "IFRAME":
            gp = new nz(op, this.mirror);
            break;
          case "CANVAS":
            gp = new kz(op);
            break;
          case "STYLE":
            gp = new Mz(op);
            break;
          case "DIALOG":
            gp = new Lz(op);
            break;
          default:
            gp = new sz(op)
        }
        return gp.ownerDocument = this, gp
      }
      createComment(pp) {
        const op = new mz(pp);
        return op.ownerDocument = this, op
      }
      createCDATASection(pp) {
        const op = new Wz(pp);
        return op.ownerDocument = this, op
      }
      createTextNode(pp) {
        const op = new Xz(pp);
        return op.ownerDocument = this, op
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const yz = zz;
    class sz extends Oz {
      constructor() {
        super(...arguments), BZ(this, "inputData", null), BZ(this, "scrollData", null)
      }
    }
    class Jz extends Dz {}
    class Lz extends az {}
    class kz extends sz {
      constructor() {
        super(...arguments), BZ(this, "rr_dataURL", null), BZ(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Mz extends sz {
      constructor() {
        super(...arguments), BZ(this, "rules", [])
      }
    }
    class nz extends sz {
      constructor(pp, op) {
        super(pp), BZ(this, "contentDocument", new Az), this.contentDocument.mirror = op
      }
    }
    const Xz = Bz,
      mz = Iz,
      Wz = lz;

    function cz(pp, op, gp, Zp) {
      let Tp;
      switch (pp.nodeType) {
        case iz.DOCUMENT_NODE:
          Zp && "IFRAME" === Zp.nodeName ? Tp = Zp.contentDocument : (Tp = op, Tp.compatMode = pp.compatMode);
          break;
        case iz.DOCUMENT_TYPE_NODE: {
          const gp = pp;
          Tp = op.createDocumentType(gp.name, gp.publicId, gp.systemId);
          break
        }
        case iz.ELEMENT_NODE: {
          const gp = pp,
            Zp = (zp = gp) instanceof HTMLFormElement ? "FORM" : zp.tagName.toUpperCase();
          Tp = op.createElement(Zp);
          const Op = Tp;
          for (const {
              name: pp,
              value: op
            }
            of Array.from(gp.attributes)) Op.attributes[pp] = op;
          gp.scrollLeft && (Op.scrollLeft = gp.scrollLeft), gp.scrollTop && (Op.scrollTop = gp.scrollTop);
          break
        }
        case iz.TEXT_NODE:
          Tp = op.createTextNode(pp.textContent || "");
          break;
        case iz.CDATA_SECTION_NODE:
          Tp = op.createCDATASection(pp.data);
          break;
        case iz.COMMENT_NODE:
          Tp = op.createComment(pp.textContent || "");
          break;
        case iz.DOCUMENT_FRAGMENT_NODE:
          Tp = Zp.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var zp;
      let Op = gp.getMeta(pp);
      return op instanceof Az && (Op || (Op = Pz(Tp, op.unserializedId), gp.add(pp, Op)), op.mirror.add(Tp, {
        ...Op
      })), Tp
    }

    function Gz(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new bZ,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Az;
      return function pp(Zp, Tp) {
        const zp = cz(Zp, gp, op, Tp);
        if (null !== zp)
          if ("IFRAME" !== (null == Tp ? void 0 : Tp.nodeName) && Zp.nodeType !== iz.DOCUMENT_FRAGMENT_NODE && (null == Tp || Tp.appendChild(zp), zp.parentNode = Tp, zp.parentElement = Tp), "IFRAME" === Zp.nodeName) {
            const op = Zp.contentDocument;
            op && pp(op, zp)
          } else Zp.nodeType !== iz.DOCUMENT_NODE && Zp.nodeType !== iz.ELEMENT_NODE && Zp.nodeType !== iz.DOCUMENT_FRAGMENT_NODE || (Zp.nodeType === iz.ELEMENT_NODE && Zp.shadowRoot && pp(Zp.shadowRoot, zp), Zp.childNodes.forEach((op => pp(op, zp))))
      }(pp, null), gp
    }
    class wz {
      constructor() {
        BZ(this, "idNodeMap", new Map), BZ(this, "nodeMetaMap", new WeakMap)
      }
      getId(pp) {
        var op;
        if (!pp) return -1;
        return (null == (op = this.getMeta(pp)) ? void 0 : op.id) ?? -1
      }
      iG(pp) {
        return this.idNodeMap.get(pp) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(pp) {
        return this.nodeMetaMap.get(pp) || null
      }
      removeNodeFromMap(pp) {
        const op = this.getId(pp);
        this.idNodeMap.delete(op), pp.childNodes && pp.childNodes.forEach((pp => this.removeNodeFromMap(pp)))
      }
      has(pp) {
        return this.idNodeMap.has(pp)
      }
      hasNode(pp) {
        return this.nodeMetaMap.has(pp)
      }
      add(pp, op) {
        const gp = op.id;
        this.idNodeMap.set(gp, pp), this.nodeMetaMap.set(pp, op)
      }
      replace(pp, op) {
        const gp = this.iG(pp);
        if (gp) {
          const pp = this.nodeMetaMap.get(gp);
          pp && this.nodeMetaMap.set(op, pp)
        }
        this.idNodeMap.set(pp, op)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Pz(pp, op) {
      switch (pp.RRNodeType) {
        case eT.Document:
          return {
            id: op, type: pp.RRNodeType, childNodes: []
          };
        case eT.DocumentType: {
          const gp = pp;
          return {
            id: op,
            type: pp.RRNodeType,
            name: gp.name,
            publicId: gp.publicId,
            systemId: gp.systemId
          }
        }
        case eT.Element:
          return {
            id: op, type: pp.RRNodeType, tagName: pp.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case eT.Text:
        case eT.Comment:
          return {
            id: op, type: pp.RRNodeType, textContent: pp.textContent || ""
          };
        case eT.CDATA:
          return {
            id: op, type: pp.RRNodeType, textContent: ""
          }
      }
    }
    const Hz = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      uz = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Yz = {},
      xz = {};

    function Qz(pp) {
      if (Yz[pp]) return Yz[pp];
      const op = globalThis[pp],
        gp = op.prototype,
        Zp = pp in Hz ? Hz[pp] : void 0,
        Tp = Boolean(Zp && Zp.every((pp => {
          var op, Zp;
          return Boolean(null == (Zp = null == (op = Object.getOwnPropertyDescriptor(gp, pp)) ? void 0 : op.get) ? void 0 : Zp.toString().includes("[native code]"))
        }))),
        zp = pp in uz ? uz[pp] : void 0,
        Op = Boolean(zp && zp.every((pp => {
          var op;
          return "function" === typeof gp[pp] && (null == (op = gp[pp]) ? void 0 : op.toString().includes("[native code]"))
        })));
      if (Tp && Op && !globalThis.Zone) return Yz[pp] = op.prototype, op.prototype;
      try {
        const Zp = document.createElement("iframe");
        Zp.style.display = "none", document.body.appendChild(Zp);
        const Tp = Zp.contentWindow;
        if (!Tp) return op.prototype;
        const zp = Tp[pp].prototype;
        if (!zp) return Zp.remove(), gp;
        const Op = navigator.userAgent;
        return Op.includes("Safari") && !Op.includes("Chrome") ? (Zp.classList.add("rr-block"), Zp.setAttribute("__rrwebUntaintedMutationObserver", ""), xz[pp] = () => Zp.remove()) : Zp.remove(), Yz[pp] = zp
      } catch {
        return gp
      }
    }
    const Ez = {};

    function hz(pp, op, gp) {
      var Zp, Tp;
      const zp = null == (Zp = Ez[pp]) ? void 0 : Zp[gp];
      if (zp) return zp.call(op);
      const Op = Qz(pp),
        Dp = null == (Tp = Object.getOwnPropertyDescriptor(Op, gp)) ? void 0 : Tp.get;
      return Dp ? ((Ez[pp] || (Ez[pp] = {}))[gp] = Dp, Dp.call(op)) : op[gp]
    }
    const tz = {};

    function ez(pp, op, gp) {
      const Zp = `${pp}.${String(gp)}`;
      if (tz[Zp]) return tz[Zp].bind(op);
      const Tp = Qz(pp)[gp];
      return "function" !== typeof Tp ? op[gp] : (tz[Zp] = Tp, Tp.bind(op))
    }

    function fz() {
      return [Qz("MutationObserver").constructor, xz.MutationObserver ?? (() => {})]
    }
    let Kz = Date.now;

    function Nz(pp, op, gp) {
      try {
        if (!(op in pp)) return () => {};
        const Zp = pp[op],
          Tp = gp(Zp);
        return "function" === typeof Tp && (Tp.prototype = Tp.prototype || {}, Object.defineProperties(Tp, {
          __rrweb_original__: {
            enumerable: !1,
            value: Zp
          }
        })), pp[op] = Tp, () => {
          pp[op] = Zp
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Kz = () => (new Date).getTime());
    const pO = {
      ownerDocument: function(pp) {
        return hz("Node", pp, "ownerDocument")
      },
      childNodes: function(pp) {
        return hz("Node", pp, "childNodes")
      },
      parentNode: function(pp) {
        return hz("Node", pp, "parentNode")
      },
      parentElement: function(pp) {
        return hz("Node", pp, "parentElement")
      },
      textContent: function(pp) {
        return hz("Node", pp, "textContent")
      },
      firstChild: function(pp) {
        return hz("Node", pp, "firstChild")
      },
      lastChild: function(pp) {
        return hz("Node", pp, "lastChild")
      },
      nextSibling: function(pp) {
        return hz("Node", pp, "nextSibling")
      },
      previousSibling: function(pp) {
        return hz("Node", pp, "previousSibling")
      },
      contains: function(pp, op) {
        return ez("Node", pp, "contains")(op)
      },
      getRootNode: function(pp) {
        return ez("Node", pp, "getRootNode")()
      },
      host: function(pp) {
        return pp && "host" in pp ? hz("ShadowRoot", pp, "host") : null
      },
      styleSheets: function(pp) {
        return pp.styleSheets
      },
      shadowRoot: function(pp) {
        return pp && "shadowRoot" in pp ? hz("Element", pp, "shadowRoot") : null
      },
      querySelector: function(pp, op) {
        return hz("Element", pp, "querySelector")(op)
      },
      querySelectorAll: function(pp, op) {
        return hz("Element", pp, "querySelectorAll")(op)
      },
      nowTimestamp: Kz,
      mutationObserverCtor: fz,
      patch: Nz
    };

    function oO(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Zp = {
        capture: !0,
        passive: !0
      };
      return gp.addEventListener(pp, op, Zp), () => gp.removeEventListener(pp, op, Zp)
    }
    const gO = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let ZO = {
      map: {},
      getId: () => (console.error(gO), -1),
      iG: () => (console.error(gO), null),
      removeNodeFromMap() {
        console.error(gO)
      },
      has: () => (console.error(gO), !1),
      reset() {
        console.error(gO)
      }
    };

    function TO(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Zp = null,
        Tp = 0;
      return function() {
        for (var zp = arguments.length, Op = new Array(zp), Dp = 0; Dp < zp; Dp++) Op[Dp] = arguments[Dp];
        const ap = Date.now();
        Tp || !1 !== gp.leading || (Tp = ap);
        const Bp = op - (ap - Tp),
          Ip = this;
        Bp <= 0 || Bp > op ? (Zp && (clearTimeout(Zp), Zp = null), Tp = ap, pp.apply(Ip, Op)) : Zp || !1 === gp.trailing || (Zp = setTimeout((() => {
          Tp = !1 === gp.leading ? 0 : Date.now(), Zp = null, pp.apply(Ip, Op)
        }), Bp))
      }
    }

    function zO(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const zp = Tp.Object.getOwnPropertyDescriptor(pp, op);
      return Tp.Object.defineProperty(pp, op, Zp ? gp : {
        set(pp) {
          setTimeout((() => {
            gp.set.call(this, pp)
          }), 0), zp && zp.set && zp.set.call(this, pp)
        }
      }), () => zO(pp, op, zp || {}, !0)
    }

    function OO(pp) {
      var op, gp, Zp, Tp;
      const zp = pp.document;
      return {
        left: zp.scrollingElement ? zp.scrollingElement.scrollLeft : void 0 !== pp.pageXOffset ? pp.pageXOffset : zp.documentElement.scrollLeft || (null == zp ? void 0 : zp.body) && (null == (op = pO.parentElement(zp.body)) ? void 0 : op.scrollLeft) || (null == (gp = null == zp ? void 0 : zp.body) ? void 0 : gp.scrollLeft) || 0,
        top: zp.scrollingElement ? zp.scrollingElement.scrollTop : void 0 !== pp.pageYOffset ? pp.pageYOffset : (null == zp ? void 0 : zp.documentElement.scrollTop) || (null == zp ? void 0 : zp.body) && (null == (Zp = pO.parentElement(zp.body)) ? void 0 : Zp.scrollTop) || (null == (Tp = null == zp ? void 0 : zp.body) ? void 0 : Tp.scrollTop) || 0
      }
    }

    function DO() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function aO() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function BO(pp) {
      if (!pp) return null;
      return pp.nodeType === pp.ELEMENT_NODE ? pp : pO.parentElement(pp)
    }

    function IO(pp, op, gp, Zp) {
      if (!pp) return !1;
      const Tp = BO(pp);
      if (!Tp) return !1;
      try {
        if ("string" === typeof op) {
          if (Tp.classList.contains(op)) return !0;
          if (Zp && null !== Tp.closest("." + op)) return !0
        } else if (To(Tp, op, Zp)) return !0
      } catch (zp) {}
      if (gp) {
        if (Tp.matches(gp)) return !0;
        if (Zp && null !== Tp.closest(gp)) return !0
      }
      return !1
    }

    function lO(pp, op) {
      return -1 !== op.getId(pp)
    }

    function bO(pp, op, gp) {
      return !("TITLE" !== pp.tagName || !gp.headTitleMutations) || -2 === op.getId(pp)
    }

    function jO(pp, op) {
      if (vp(pp)) return !1;
      const gp = op.getId(pp);
      if (!op.has(gp)) return !0;
      const Zp = pO.parentNode(pp);
      return (!Zp || Zp.nodeType !== pp.DOCUMENT_NODE) && (!Zp || jO(Zp, op))
    }

    function qO(pp) {
      return Boolean(pp.changedTouches)
    }

    function CO() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in pp && !pp.NodeList.prototype.forEach && (pp.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in pp && !pp.DOMTokenList.prototype.forEach && (pp.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function iO(pp) {
      const op = {},
        gp = (pp, gp) => {
          const Zp = {
            value: pp,
            parent: gp,
            children: []
          };
          return op[pp.node.id] = Zp, Zp
        },
        Zp = [];
      for (const Tp of pp) {
        const {
          nextId: pp,
          parentId: zp
        } = Tp;
        if (pp && pp in op) {
          const zp = op[pp];
          if (zp.parent) {
            const pp = zp.parent.children.indexOf(zp);
            zp.parent.children.splice(pp, 0, gp(Tp, zp.parent))
          } else {
            const pp = Zp.indexOf(zp);
            Zp.splice(pp, 0, gp(Tp, null))
          }
        } else if (zp in op) {
          const pp = op[zp];
          pp.children.push(gp(Tp, pp))
        } else Zp.push(gp(Tp, null))
      }
      return Zp
    }

    function UO(pp, op) {
      op(pp.value);
      for (let gp = pp.children.length - 1; gp >= 0; gp--) UO(pp.children[gp], op)
    }

    function rO(pp, op) {
      return Boolean("IFRAME" === pp.nodeName && op.getMeta(pp))
    }

    function dO(pp, op) {
      return Boolean("LINK" === pp.nodeName && pp.nodeType === pp.ELEMENT_NODE && pp.getAttribute && "stylesheet" === pp.getAttribute("rel") && op.getMeta(pp))
    }

    function VO(pp, op) {
      var gp, Zp;
      const Tp = null == (Zp = null == (gp = pp.ownerDocument) ? void 0 : gp.defaultView) ? void 0 : Zp.frameElement;
      if (!Tp || Tp === op) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const zp = Tp.getBoundingClientRect(),
        Op = VO(Tp, op),
        Dp = zp.height / Tp.clientHeight;
      return {
        x: zp.x * Op.relativeScale + Op.x,
        y: zp.y * Op.relativeScale + Op.y,
        relativeScale: Dp,
        absoluteScale: Op.absoluteScale * Dp
      }
    }

    function vO(pp) {
      return !!pp && (pp instanceof Zz && "shadowRoot" in pp ? Boolean(pp.shadowRoot) : Boolean(pO.shadowRoot(pp)))
    }

    function SO(pp, op) {
      const gp = null == pp ? void 0 : pp[op[0]];
      return gp ? 1 === op.length ? gp : SO(gp.cssRules, op.slice(1)) : null
    }

    function RO(pp) {
      const op = [...pp],
        gp = op.pop();
      return {
        positions: op,
        index: gp
      }
    }

    function FO(pp) {
      const op = new Set,
        gp = [];
      for (let Zp = pp.length; Zp--;) {
        const Tp = pp[Zp];
        op.has(Tp.id) || (gp.push(Tp), op.add(Tp.id))
      }
      return gp
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (ZO = new Proxy(ZO, {
      get: (pp, op, gp) => ("map" === op && console.error(gO), Reflect.get(pp, op, gp))
    }));
    class AO {
      constructor() {
        zp(this, "id", 1), zp(this, "styleIDMap", new WeakMap), zp(this, "idStyleMap", new Map)
      }
      getId(pp) {
        return this.styleIDMap.get(pp) ?? -1
      }
      has(pp) {
        return this.styleIDMap.has(pp)
      }
      add(pp, op) {
        if (this.has(pp)) return this.getId(pp);
        let gp;
        return gp = void 0 === op ? this.id++ : op, this.styleIDMap.set(pp, gp), this.idStyleMap.set(gp, pp), gp
      }
      getStyle(pp) {
        return this.idStyleMap.get(pp) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function yO(pp) {
      var op;
      let gp = null;
      return "getRootNode" in pp && (null == (op = pO.getRootNode(pp)) ? void 0 : op.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pO.host(pO.getRootNode(pp)) && (gp = pO.host(pO.getRootNode(pp))), gp
    }

    function sO(pp) {
      let op, gp = pp;
      for (; op = yO(gp);) gp = op;
      return gp
    }

    function JO(pp) {
      const op = pO.ownerDocument(pp);
      if (!op) return !1;
      const gp = sO(pp);
      return pO.contains(op, gp)
    }

    function LO(pp) {
      const op = pO.ownerDocument(pp);
      return !!op && (pO.contains(op, pp) || JO(pp))
    }
    Symbol.toStringTag;
    var kO = (pp => (pp[pp.DomContentLoaded = 0] = "DomContentLoaded", pp[pp.Load = 1] = "Load", pp[pp.FullSnapshot = 2] = "FullSnapshot", pp[pp.IncrementalSnapshot = 3] = "IncrementalSnapshot", pp[pp.Meta = 4] = "Meta", pp[pp.Custom = 5] = "Custom", pp[pp.Plugin = 6] = "Plugin", pp[pp.Asset = 7] = "Asset", pp))(kO || {}),
      MO = (pp => (pp[pp.Mutation = 0] = "Mutation", pp[pp.MouseMove = 1] = "MouseMove", pp[pp.MouseInteraction = 2] = "MouseInteraction", pp[pp.Scroll = 3] = "Scroll", pp[pp.ViewportResize = 4] = "ViewportResize", pp[pp.Input = 5] = "Input", pp[pp.TouchMove = 6] = "TouchMove", pp[pp.MediaInteraction = 7] = "MediaInteraction", pp[pp.StyleSheetRule = 8] = "StyleSheetRule", pp[pp.CanvasMutation = 9] = "CanvasMutation", pp[pp.Font = 10] = "Font", pp[pp.Log = 11] = "Log", pp[pp.Drag = 12] = "Drag", pp[pp.StyleDeclaration = 13] = "StyleDeclaration", pp[pp.Selection = 14] = "Selection", pp[pp.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", pp[pp.CustomElement = 16] = "CustomElement", pp))(MO || {}),
      nO = (pp => (pp[pp.MouseUp = 0] = "MouseUp", pp[pp.MouseDown = 1] = "MouseDown", pp[pp.Click = 2] = "Click", pp[pp.ContextMenu = 3] = "ContextMenu", pp[pp.DblClick = 4] = "DblClick", pp[pp.Focus = 5] = "Focus", pp[pp.Blur = 6] = "Blur", pp[pp.TouchStart = 7] = "TouchStart", pp[pp.TouchMove_Departed = 8] = "TouchMove_Departed", pp[pp.TouchEnd = 9] = "TouchEnd", pp[pp.TouchCancel = 10] = "TouchCancel", pp))(nO || {}),
      XO = (pp => (pp[pp.Mouse = 0] = "Mouse", pp[pp.Pen = 1] = "Pen", pp[pp.Touch = 2] = "Touch", pp))(XO || {}),
      mO = (pp => (pp[pp["2D"] = 0] = "2D", pp[pp.WebGL = 1] = "WebGL", pp[pp.WebGL2 = 2] = "WebGL2", pp))(mO || {}),
      WO = (pp => (pp[pp.Play = 0] = "Play", pp[pp.Pause = 1] = "Pause", pp[pp.Seeked = 2] = "Seeked", pp[pp.VolumeChange = 3] = "VolumeChange", pp[pp.RateChange = 4] = "RateChange", pp))(WO || {}),
      cO = (pp => (pp.Start = "start", pp.Pause = "pause", pp.Resume = "resume", pp.Resize = "resize", pp.Finish = "finish", pp.FullsnapshotRebuilded = "fullsnapshot-rebuilded", pp.LoadStylesheetStart = "load-stylesheet-start", pp.LoadStylesheetEnd = "load-stylesheet-end", pp.SkipStart = "skip-start", pp.SkipEnd = "skip-end", pp.MouseInteraction = "mouse-interaction", pp.EventCast = "event-cast", pp.CustomEvent = "custom-event", pp.Flush = "flush", pp.StateChange = "state-change", pp.PlayBack = "play-back", pp.Destroy = "destroy", pp))(cO || {}),
      GO = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(GO || {});
    const wO = (pp, op) => `${pp}@${op}`;
    class PO {
      constructor() {
        zp(this, "frozen", !1), zp(this, "locked", !1), zp(this, "texts", []), zp(this, "attributes", []), zp(this, "attributeMap", new WeakMap), zp(this, "removes", []), zp(this, "mapRemoves", []), zp(this, "movedMap", {}), zp(this, "addedSet", new Set), zp(this, "movedSet", new Set), zp(this, "droppedSet", new Set), zp(this, "removesSubTreeCache", new Set), zp(this, "mutationCb"), zp(this, "blockClass"), zp(this, "blockSelector"), zp(this, "maskTextClass"), zp(this, "maskTextSelector"), zp(this, "inlineStylesheet"), zp(this, "maskInputOptions"), zp(this, "maskTextFn"), zp(this, "maskInputFn"), zp(this, "keepIframeSrcFn"), zp(this, "recordCanvas"), zp(this, "inlineImages"), zp(this, "slimDOMOptions"), zp(this, "dataURLOptions"), zp(this, "doc"), zp(this, "mirror"), zp(this, "iframeManager"), zp(this, "stylesheetManager"), zp(this, "shadowDomManager"), zp(this, "canvasManager"), zp(this, "processedNodeManager"), zp(this, "unattachedDoc"), zp(this, "processMutations", (pp => {
          pp.forEach(this.processMutation), this.emit()
        })), zp(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const pp = [],
            op = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const lp of this.movedSet) {
            const pp = pO.parentNode(lp);
            this.removesSubTreeCache.has(pp) && !this.movedSet.has(pp) || this.addedSet.add(lp)
          }
          let gp = null,
            Zp = null,
            Tp = -1,
            zp = null,
            Op = !1;
          const Dp = new Set,
            ap = this.addedSet.values();
          let Bp = ap.next();
          for (; this.addedSet.size;) {
            if (null !== gp && this.addedSet.has(pO.previousSibling(gp))) zp = gp, gp = pO.previousSibling(gp);
            else {
              for (this.addedSet.has(Bp.value) || (Bp = ap.next()), gp = Bp.value; Zp = pO.parentNode(gp), this.addedSet.has(Zp);) gp = Zp;
              if (Dp.has(Zp)) Zp = null;
              else if (Zp) {
                if (LO(Zp) ? (Op = uO(this.droppedSet, Zp) || this.removesSubTreeCache.has(Zp), Op && uO(this.movedSet, gp) && (Op = !1)) : Op = !0, this.addedSet.has(pO.lastChild(Zp))) gp = pO.lastChild(Zp), zp = null;
                else
                  for (; zp = pO.nextSibling(gp), this.addedSet.has(zp);) gp = zp;
                if (Tp = vp(Zp) ? this.mirror.getId(yO(gp)) : this.mirror.getId(Zp), -1 === Tp && Zp.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const pp = pO.host(Zp);
                  Tp = this.mirror.getId(pp)
                }
              }
            }
            if (this.addedSet.delete(gp), !Zp || -1 === Tp) {
              Dp.add(gp);
              continue
            }
            if (Op) {
              this.droppedSet.add(gp);
              continue
            }
            let Ip = !1;
            if (gp.nodeType === Node.TEXT_NODE) {
              const pp = Zp.tagName;
              if ("TEXTAREA" === pp) continue;
              "STYLE" === pp && op.has(Tp) && (Ip = !0)
            }
            let lp = zp ? this.mirror.getId(zp) : null;
            for (; - 2 === lp;) zp = zp && pO.nextSibling(zp), lp = zp && this.mirror.getId(zp);
            if (-1 === lp) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", zp), gp = null;
              continue
            }
            const bp = Bo(gp, {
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
              onSerialize: pp => {
                rO(pp, this.mirror) && this.iframeManager.addIframe(pp), dO(pp, this.mirror) && this.stylesheetManager.trackLinkElement(pp), vO(gp) && this.shadowDomManager.addShadowRoot(pO.shadowRoot(gp), this.doc)
              },
              onIframeLoad: (pp, op) => {
                this.iframeManager.attachIframe(pp, op), this.shadowDomManager.observeAttachShadow(pp)
              },
              onStylesheetLoad: (pp, op) => {
                this.stylesheetManager.attachLinkElement(pp, op)
              },
              cssCaptured: Ip
            });
            bp && (pp.push({
              parentId: Tp,
              nextId: lp,
              node: bp
            }), op.add(bp.id))
          }
          const Ip = {
            texts: this.texts.map((pp => {
              const op = pp.node,
                gp = pO.parentNode(op);
              return gp && "TEXTAREA" === gp.tagName && this.genTextAreaValueMutation(gp), {
                id: this.mirror.getId(op),
                value: pp.value
              }
            })).filter((pp => !op.has(pp.id))).filter((pp => this.mirror.has(pp.id))),
            attributes: this.attributes.map((pp => {
              const {
                attributes: op
              } = pp;
              if ("string" === typeof op.style) {
                const gp = JSON.stringify(pp.styleDiff),
                  Zp = JSON.stringify(pp._unchangedStyles);
                gp.length < op.style.length && (gp + Zp).split("var(").length === op.style.split("var(").length && (op.style = pp.styleDiff)
              }
              return {
                id: this.mirror.getId(pp.node),
                attributes: op
              }
            })).filter((pp => !op.has(pp.id))).filter((pp => this.mirror.has(pp.id))),
            removes: this.removes,
            adds: pp
          };
          (Ip.texts.length || Ip.attributes.length || Ip.removes.length || Ip.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Ip))
        })), zp(this, "genTextAreaValueMutation", (pp => {
          let op = this.attributeMap.get(pp);
          op || (op = {
            node: pp,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(op), this.attributeMap.set(pp, op));
          const gp = Array.from(pO.childNodes(pp), (pp => pO.textContent(pp) || "")).join("");
          op.attributes.value = sp({
            element: pp,
            maskInputOptions: this.maskInputOptions,
            tagName: pp.tagName,
            type: kp(pp),
            value: gp,
            maskInputFn: this.maskInputFn
          })
        })), zp(this, "processMutation", (pp => {
          if (!bO(pp.target, this.mirror, this.slimDOMOptions)) switch (pp.type) {
            case "characterData": {
              const op = pO.textContent(pp.target);
              IO(pp.target, this.blockClass, this.blockSelector, !1) || op === pp.oldValue || this.texts.push({
                value: zo(pp.target, this.maskTextClass, this.maskTextSelector, !0) && op ? this.maskTextFn ? this.maskTextFn(op, BO(pp.target)) : op.replace(/[\S]/g, "*") : op,
                node: pp.target
              });
              break
            }
            case "attributes": {
              const gp = pp.target,
                Zp = Jp(gp.tagName);
              let Tp = pp.attributeName,
                zp = pp.target.getAttribute(Tp);
              if ("value" === Tp) {
                const pp = kp(gp);
                zp = sp({
                  element: gp,
                  maskInputOptions: this.maskInputOptions,
                  tagName: gp.tagName,
                  type: pp,
                  value: zp,
                  maskInputFn: this.maskInputFn
                })
              }
              if (IO(pp.target, this.blockClass, this.blockSelector, !1) || zp === pp.oldValue) return;
              let Op = this.attributeMap.get(pp.target);
              if ("iframe" === Zp && "src" === Tp && !this.keepIframeSrcFn(zp)) {
                if (gp.contentDocument) return;
                Tp = "rr_src"
              }
              if (Op || (Op = {
                  node: pp.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Op), this.attributeMap.set(pp.target, Op)), "type" === Tp && "input" === Zp && "password" === (pp.oldValue || "").toLowerCase() && gp.setAttribute("data-rr-is-password", "true"), !Zo(Zp, Tp))
                if (Op.attributes[Tp] = go(this.doc, Zp, Jp(Tp), zp), "style" === Tp) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (op) {
                    this.unattachedDoc = this.doc
                  }
                  const Zp = this.unattachedDoc.createElement("span");
                  pp.oldValue && Zp.setAttribute("style", pp.oldValue);
                  for (const pp of Array.from(gp.style)) {
                    const op = gp.style.getPropertyValue(pp),
                      Tp = gp.style.getPropertyPriority(pp);
                    op !== Zp.style.getPropertyValue(pp) || Tp !== Zp.style.getPropertyPriority(pp) ? Op.styleDiff[pp] = "" === Tp ? op : [op, Tp] : Op._unchangedStyles[pp] = [op, Tp]
                  }
                  for (const pp of Array.from(Zp.style)) "" === gp.style.getPropertyValue(pp) && (Op.styleDiff[pp] = !1)
                } else "open" === Tp && "DIALOG" === gp.tagName && (gp.matches("dialog:modal") ? Op.attributes.rr_open_mode = "modal" : Op.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (IO(pp.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === pp.target.tagName) return void this.genTextAreaValueMutation(pp.target);
              pp.addedNodes.forEach((op => this.genAdds(op, pp.target))), pp.removedNodes.forEach((op => {
                const gp = this.mirror.getId(op),
                  Zp = vp(pp.target) ? this.mirror.getId(pO.host(pp.target)) : this.mirror.getId(pp.target);
                IO(pp.target, this.blockClass, this.blockSelector, !1) || bO(op, this.mirror, this.slimDOMOptions) || !lO(op, this.mirror) || (this.addedSet.has(op) ? (HO(this.addedSet, op), this.droppedSet.add(op)) : this.addedSet.has(pp.target) && -1 === gp || jO(pp.target, this.mirror) || (this.movedSet.has(op) && this.movedMap[wO(gp, Zp)] ? HO(this.movedSet, op) : (this.removes.push({
                  parentId: Zp,
                  id: gp,
                  isShadow: !(!vp(pp.target) || !Sp(pp.target)) || void 0
                }), function(pp, op) {
                  const gp = [pp];
                  for (; gp.length;) {
                    const pp = gp.pop();
                    op.has(pp) || (op.add(pp), pO.childNodes(pp).forEach((pp => gp.push(pp))))
                  }
                }(op, this.removesSubTreeCache))), this.mapRemoves.push(op))
              }))
          }
        })), zp(this, "genAdds", ((pp, op) => {
          if (!this.processedNodeManager.inOtherBuffer(pp, this) && !this.addedSet.has(pp) && !this.movedSet.has(pp)) {
            if (this.mirror.hasNode(pp)) {
              if (bO(pp, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(pp);
              let gp = null;
              op && this.mirror.hasNode(op) && (gp = this.mirror.getId(op)), gp && -1 !== gp && (this.movedMap[wO(this.mirror.getId(pp), gp)] = !0)
            } else this.addedSet.add(pp), this.droppedSet.delete(pp);
            IO(pp, this.blockClass, this.blockSelector, !1) || (pO.childNodes(pp).forEach((pp => this.genAdds(pp))), vO(pp) && pO.childNodes(pO.shadowRoot(pp)).forEach((op => {
              this.processedNodeManager.add(op, this), this.genAdds(op, pp)
            })))
          }
        }))
      }
      init(pp) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((op => {
          this[op] = pp[op]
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

    function HO(pp, op) {
      pp.delete(op), pO.childNodes(op).forEach((op => HO(pp, op)))
    }

    function uO(pp, op) {
      return 0 !== pp.size && YO(pp, op)
    }

    function YO(pp, op) {
      if (pp.has(op)) return !0;
      const gp = pO.parentNode(op);
      return !!gp && YO(pp, gp)
    }
    let xO;
    const QO = pp => {
        if (!xO) return pp;
        return function() {
          try {
            return pp(...arguments)
          } catch (op) {
            if (xO && !0 === xO(op)) return;
            throw op
          }
        }
      },
      EO = [];

    function hO(pp) {
      try {
        if ("composedPath" in pp) {
          const op = pp.composedPath();
          if (op.length) return op[0]
        } else if ("path" in pp && pp.path.length) return pp.path[0]
      } catch {}
      return pp && pp.target
    }

    function tO(pp, op) {
      const gp = new PO;
      EO.push(gp), gp.init(pp);
      const [Zp, Tp] = fz(), zp = new Zp(QO(gp.processMutations.bind(gp)));
      return zp.observe(op, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [zp, Tp]
    }

    function eO(pp) {
      let {
        mouseInteractionCb: op,
        doc: gp,
        mirror: Zp,
        blockClass: Tp,
        blockSelector: zp,
        sampling: Op
      } = pp;
      if (!1 === Op.mouseInteraction) return () => {};
      const Dp = !0 === Op.mouseInteraction || void 0 === Op.mouseInteraction ? {} : Op.mouseInteraction,
        ap = [];
      let Bp = null;
      return Object.keys(nO).filter((pp => Number.isNaN(Number(pp)) && !pp.endsWith("_Departed") && !1 !== Dp[pp])).forEach((pp => {
        let Op = Jp(pp);
        const Dp = (pp => gp => {
          const Op = hO(gp);
          if (IO(Op, Tp, zp, !0)) return;
          let Dp = null,
            ap = pp;
          if ("pointerType" in gp) {
            switch (gp.pointerType) {
              case "mouse":
                Dp = XO.Mouse;
                break;
              case "touch":
                Dp = XO.Touch;
                break;
              case "pen":
                Dp = XO.Pen
            }
            Dp === XO.Touch ? nO[pp] === nO.MouseDown ? ap = "TouchStart" : nO[pp] === nO.MouseUp && (ap = "TouchEnd") : XO.Pen
          } else qO(gp) && (Dp = XO.Touch);
          null !== Dp ? (Bp = Dp, (ap.startsWith("Touch") && Dp === XO.Touch || ap.startsWith("Mouse") && Dp === XO.Mouse) && (Dp = null)) : nO[pp] === nO.Click && (Dp = Bp, Bp = null);
          const Ip = qO(gp) ? gp.changedTouches[0] : gp;
          if (!Ip) return;
          const lp = Zp.getId(Op),
            {
              clientX: bp,
              clientY: jp
            } = Ip;
          QO(op)({
            type: nO[ap],
            id: lp,
            x: bp,
            y: jp,
            ...null !== Dp && {
              pointerType: Dp
            }
          })
        })(pp);
        if (window.PointerEvent) switch (nO[pp]) {
          case nO.MouseDown:
          case nO.MouseUp:
            Op = Op.replace("mouse", "pointer");
            break;
          case nO.TouchStart:
          case nO.TouchEnd:
            return
        }
        ap.push(oO(Op, Dp, gp))
      })), QO((() => {
        ap.forEach((pp => pp()))
      }))
    }

    function fO(pp) {
      let {
        scrollCb: op,
        doc: gp,
        mirror: Zp,
        blockClass: Tp,
        blockSelector: zp,
        sampling: Op
      } = pp;
      const Dp = QO(TO(QO((pp => {
        const Op = hO(pp);
        if (!Op || IO(Op, Tp, zp, !0)) return;
        const Dp = Zp.getId(Op);
        if (Op === gp && gp.defaultView) {
          const pp = OO(gp.defaultView);
          op({
            id: Dp,
            x: pp.left,
            y: pp.top
          })
        } else op({
          id: Dp,
          x: Op.scrollLeft,
          y: Op.scrollTop
        })
      })), Op.scroll || 100));
      return oO("scroll", Dp, gp)
    }
    const KO = ["INPUT", "TEXTAREA", "SELECT"],
      NO = new WeakMap;

    function pD(pp) {
      return function pp(op, gp) {
        if (TD("CSSGroupingRule") && op.parentRule instanceof CSSGroupingRule || TD("CSSMediaRule") && op.parentRule instanceof CSSMediaRule || TD("CSSSupportsRule") && op.parentRule instanceof CSSSupportsRule || TD("CSSConditionRule") && op.parentRule instanceof CSSConditionRule) {
          const Zp = Array.from(op.parentRule.cssRules).indexOf(op);
          return gp.unshift(Zp), pp(op.parentRule, gp)
        }
        if (op.parentStyleSheet) {
          const pp = Array.from(op.parentStyleSheet.cssRules).indexOf(op);
          gp.unshift(pp)
        }
        return gp
      }(pp, [])
    }

    function oD(pp, op, gp) {
      let Zp, Tp;
      return pp ? (pp.ownerNode ? Zp = op.getId(pp.ownerNode) : Tp = gp.getId(pp), {
        styleId: Tp,
        id: Zp
      }) : {}
    }

    function gD(pp, op) {
      let {
        mirror: gp,
        stylesheetManager: Zp
      } = pp;
      var Tp, zp, Op;
      let Dp = null;
      Dp = "#document" === op.nodeName ? gp.getId(op) : gp.getId(pO.host(op));
      const ap = "#document" === op.nodeName ? null == (Tp = op.defaultView) ? void 0 : Tp.Document : null == (Op = null == (zp = op.ownerDocument) ? void 0 : zp.defaultView) ? void 0 : Op.ShadowRoot,
        Bp = (null == ap ? void 0 : ap.prototype) ? Object.getOwnPropertyDescriptor(null == ap ? void 0 : ap.prototype, "adoptedStyleSheets") : void 0;
      return null !== Dp && -1 !== Dp && ap && Bp ? (Object.defineProperty(op, "adoptedStyleSheets", {
        configurable: Bp.configurable,
        enumerable: Bp.enumerable,
        get() {
          var pp;
          return null == (pp = Bp.get) ? void 0 : pp.call(this)
        },
        set(pp) {
          var op;
          const gp = null == (op = Bp.set) ? void 0 : op.call(this, pp);
          if (null !== Dp && -1 !== Dp) try {
            Zp.adoptStyleSheets(pp, Dp)
          } catch (Tp) {}
          return gp
        }
      }), QO((() => {
        Object.defineProperty(op, "adoptedStyleSheets", {
          configurable: Bp.configurable,
          enumerable: Bp.enumerable,
          get: Bp.get,
          set: Bp.set
        })
      }))) : () => {}
    }

    function ZD(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gp = pp.doc.defaultView;
      if (!gp) return () => {};
      let Zp;
      ! function(pp, op) {
        const {
          mutationCb: gp,
          mousemoveCb: Zp,
          mouseInteractionCb: Tp,
          scrollCb: zp,
          viewportResizeCb: Op,
          inputCb: Dp,
          mediaInteractionCb: ap,
          styleSheetRuleCb: Bp,
          styleDeclarationCb: Ip,
          canvasMutationCb: lp,
          fontCb: bp,
          selectionCb: jp,
          customElementCb: qp
        } = pp;
        pp.mutationCb = function() {
          op.mutation && op.mutation(...arguments), gp(...arguments)
        }, pp.mousemoveCb = function() {
          op.mousemove && op.mousemove(...arguments), Zp(...arguments)
        }, pp.mouseInteractionCb = function() {
          op.mouseInteraction && op.mouseInteraction(...arguments), Tp(...arguments)
        }, pp.scrollCb = function() {
          op.scroll && op.scroll(...arguments), zp(...arguments)
        }, pp.viewportResizeCb = function() {
          op.viewportResize && op.viewportResize(...arguments), Op(...arguments)
        }, pp.inputCb = function() {
          op.input && op.input(...arguments), Dp(...arguments)
        }, pp.mediaInteractionCb = function() {
          op.mediaInteaction && op.mediaInteaction(...arguments), ap(...arguments)
        }, pp.styleSheetRuleCb = function() {
          op.styleSheetRule && op.styleSheetRule(...arguments), Bp(...arguments)
        }, pp.styleDeclarationCb = function() {
          op.styleDeclaration && op.styleDeclaration(...arguments), Ip(...arguments)
        }, pp.canvasMutationCb = function() {
          op.canvasMutation && op.canvasMutation(...arguments), lp(...arguments)
        }, pp.fontCb = function() {
          op.font && op.font(...arguments), bp(...arguments)
        }, pp.selectionCb = function() {
          op.selection && op.selection(...arguments), jp(...arguments)
        }, pp.customElementCb = function() {
          op.customElement && op.customElement(...arguments), qp(...arguments)
        }
      }(pp, op);
      let Tp = () => {};
      pp.recordDOM && ([Zp, Tp] = tO(pp, pp.doc));
      const zp = function(pp) {
          let {
            mousemoveCb: op,
            sampling: gp,
            doc: Zp,
            mirror: Tp
          } = pp;
          if (!1 === gp.mousemove) return () => {};
          const zp = "number" === typeof gp.mousemove ? gp.mousemove : 50,
            Op = "number" === typeof gp.mousemoveCallback ? gp.mousemoveCallback : 500;
          let Dp, ap = [];
          const Bp = TO(QO((pp => {
              const gp = Date.now() - Dp;
              op(ap.map((pp => (pp.timeOffset -= gp, pp))), pp), ap = [], Dp = null
            })), Op),
            Ip = QO(TO(QO((pp => {
              const op = hO(pp),
                {
                  clientX: gp,
                  clientY: Zp
                } = qO(pp) ? pp.changedTouches[0] : pp;
              Dp || (Dp = Kz()), ap.push({
                x: gp,
                y: Zp,
                id: Tp.getId(op),
                timeOffset: Kz() - Dp
              }), Bp("undefined" !== typeof DragEvent && pp instanceof DragEvent ? MO.Drag : pp instanceof MouseEvent ? MO.MouseMove : MO.TouchMove)
            })), zp, {
              trailing: !1
            })),
            lp = [oO("mousemove", Ip, Zp), oO("touchmove", Ip, Zp), oO("drag", Ip, Zp)];
          return QO((() => {
            lp.forEach((pp => pp()))
          }))
        }(pp),
        Op = eO(pp),
        Dp = fO(pp),
        ap = function(pp, op) {
          let {
            viewportResizeCb: gp
          } = pp, {
            win: Zp
          } = op, Tp = -1, zp = -1;
          return oO("resize", QO(TO(QO((() => {
            const pp = DO(),
              op = aO();
            Tp === pp && zp === op || (gp({
              width: Number(op),
              height: Number(pp)
            }), Tp = pp, zp = op)
          })), 200)), Zp)
        }(pp, {
          win: gp
        }),
        Bp = function(pp) {
          let {
            inputCb: op,
            doc: gp,
            mirror: Zp,
            blockClass: Tp,
            blockSelector: zp,
            ignoreClass: Op,
            ignoreSelector: Dp,
            maskInputOptions: ap,
            maskInputFn: Bp,
            sampling: Ip,
            userTriggeredOnInput: lp
          } = pp;

          function bp(pp) {
            let op = hO(pp);
            const Zp = pp.isTrusted,
              Ip = op && op.tagName;
            if (op && "OPTION" === Ip && (op = pO.parentElement(op)), !op || !Ip || KO.indexOf(Ip) < 0 || IO(op, Tp, zp, !0)) return;
            if (op.classList.contains(Op) || Dp && op.matches(Dp)) return;
            let bp = op.value,
              qp = !1;
            const Cp = kp(op) || "";
            "radio" === Cp || "checkbox" === Cp ? qp = op.checked : (ap[Ip.toLowerCase()] || ap[Cp]) && (bp = sp({
              element: op,
              maskInputOptions: ap,
              tagName: Ip,
              type: Cp,
              value: bp,
              maskInputFn: Bp
            })), jp(op, lp ? {
              text: bp,
              isChecked: qp,
              userTriggered: Zp
            } : {
              text: bp,
              isChecked: qp
            });
            const ip = op.name;
            "radio" === Cp && ip && qp && gp.querySelectorAll(`input[type="radio"][name="${ip}"]`).forEach((pp => {
              if (pp !== op) {
                const op = pp.value;
                jp(pp, lp ? {
                  text: op,
                  isChecked: !qp,
                  userTriggered: !1
                } : {
                  text: op,
                  isChecked: !qp
                })
              }
            }))
          }

          function jp(pp, gp) {
            const Tp = NO.get(pp);
            if (!Tp || Tp.text !== gp.text || Tp.isChecked !== gp.isChecked) {
              NO.set(pp, gp);
              const Tp = Zp.getId(pp);
              QO(op)({
                ...gp,
                id: Tp
              })
            }
          }
          const qp = ("last" === Ip.input ? ["change"] : ["input", "change"]).map((pp => oO(pp, QO(bp), gp))),
            Cp = gp.defaultView;
          if (!Cp) return () => {
            qp.forEach((pp => pp()))
          };
          const ip = Cp.Object.getOwnPropertyDescriptor(Cp.HTMLInputElement.prototype, "value"),
            Up = [
              [Cp.HTMLInputElement.prototype, "value"],
              [Cp.HTMLInputElement.prototype, "checked"],
              [Cp.HTMLSelectElement.prototype, "value"],
              [Cp.HTMLTextAreaElement.prototype, "value"],
              [Cp.HTMLSelectElement.prototype, "selectedIndex"],
              [Cp.HTMLOptionElement.prototype, "selected"]
            ];
          return ip && ip.set && qp.push(...Up.map((pp => zO(pp[0], pp[1], {
            set() {
              QO(bp)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Cp)))), QO((() => {
            qp.forEach((pp => pp()))
          }))
        }(pp),
        Ip = function(pp) {
          let {
            mediaInteractionCb: op,
            blockClass: gp,
            blockSelector: Zp,
            mirror: Tp,
            sampling: zp,
            doc: Op
          } = pp;
          const Dp = QO((pp => TO(QO((zp => {
              const Op = hO(zp);
              if (!Op || IO(Op, gp, Zp, !0)) return;
              const {
                currentTime: Dp,
                volume: ap,
                muted: Bp,
                playbackRate: Ip,
                loop: lp
              } = Op;
              op({
                type: pp,
                id: Tp.getId(Op),
                currentTime: Dp,
                volume: ap,
                muted: Bp,
                playbackRate: Ip,
                loop: lp
              })
            })), zp.media || 500))),
            ap = [oO("play", Dp(WO.Play), Op), oO("pause", Dp(WO.Pause), Op), oO("seeked", Dp(WO.Seeked), Op), oO("volumechange", Dp(WO.VolumeChange), Op), oO("ratechange", Dp(WO.RateChange), Op)];
          return QO((() => {
            ap.forEach((pp => pp()))
          }))
        }(pp);
      let lp = () => {},
        bp = () => {},
        jp = () => {},
        qp = () => {};
      pp.recordDOM && (lp = function(pp, op) {
        let {
          styleSheetRuleCb: gp,
          mirror: Zp,
          stylesheetManager: Tp
        } = pp, {
          win: zp
        } = op;
        if (!zp.CSSStyleSheet || !zp.CSSStyleSheet.prototype) return () => {};
        const Op = zp.CSSStyleSheet.prototype.insertRule;
        zp.CSSStyleSheet.prototype.insertRule = new Proxy(Op, {
          apply: QO(((pp, op, zp) => {
            const [Op, Dp] = zp, {
              id: ap,
              styleId: Bp
            } = oD(op, Zp, Tp.styleMirror);
            return (ap && -1 !== ap || Bp && -1 !== Bp) && gp({
              id: ap,
              styleId: Bp,
              adds: [{
                rule: Op,
                index: Dp
              }]
            }), pp.apply(op, zp)
          }))
        }), zp.CSSStyleSheet.prototype.addRule = function(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Zp = `${pp} { ${op} }`;
          return zp.CSSStyleSheet.prototype.insertRule.apply(this, [Zp, gp])
        };
        const Dp = zp.CSSStyleSheet.prototype.deleteRule;
        let ap, Bp;
        zp.CSSStyleSheet.prototype.deleteRule = new Proxy(Dp, {
          apply: QO(((pp, op, zp) => {
            const [Op] = zp, {
              id: Dp,
              styleId: ap
            } = oD(op, Zp, Tp.styleMirror);
            return (Dp && -1 !== Dp || ap && -1 !== ap) && gp({
              id: Dp,
              styleId: ap,
              removes: [{
                index: Op
              }]
            }), pp.apply(op, zp)
          }))
        }), zp.CSSStyleSheet.prototype.removeRule = function(pp) {
          return zp.CSSStyleSheet.prototype.deleteRule.apply(this, [pp])
        }, zp.CSSStyleSheet.prototype.replace && (ap = zp.CSSStyleSheet.prototype.replace, zp.CSSStyleSheet.prototype.replace = new Proxy(ap, {
          apply: QO(((pp, op, zp) => {
            const [Op] = zp, {
              id: Dp,
              styleId: ap
            } = oD(op, Zp, Tp.styleMirror);
            return (Dp && -1 !== Dp || ap && -1 !== ap) && gp({
              id: Dp,
              styleId: ap,
              replace: Op
            }), pp.apply(op, zp)
          }))
        })), zp.CSSStyleSheet.prototype.replaceSync && (Bp = zp.CSSStyleSheet.prototype.replaceSync, zp.CSSStyleSheet.prototype.replaceSync = new Proxy(Bp, {
          apply: QO(((pp, op, zp) => {
            const [Op] = zp, {
              id: Dp,
              styleId: ap
            } = oD(op, Zp, Tp.styleMirror);
            return (Dp && -1 !== Dp || ap && -1 !== ap) && gp({
              id: Dp,
              styleId: ap,
              replaceSync: Op
            }), pp.apply(op, zp)
          }))
        }));
        const Ip = {};
        zD("CSSGroupingRule") ? Ip.CSSGroupingRule = zp.CSSGroupingRule : (zD("CSSMediaRule") && (Ip.CSSMediaRule = zp.CSSMediaRule), zD("CSSConditionRule") && (Ip.CSSConditionRule = zp.CSSConditionRule), zD("CSSSupportsRule") && (Ip.CSSSupportsRule = zp.CSSSupportsRule));
        const lp = {};
        return Object.entries(Ip).forEach((pp => {
          let [op, zp] = pp;
          lp[op] = {
            insertRule: zp.prototype.insertRule,
            deleteRule: zp.prototype.deleteRule
          }, zp.prototype.insertRule = new Proxy(lp[op].insertRule, {
            apply: QO(((pp, op, zp) => {
              const [Op, Dp] = zp, {
                id: ap,
                styleId: Bp
              } = oD(op.parentStyleSheet, Zp, Tp.styleMirror);
              return (ap && -1 !== ap || Bp && -1 !== Bp) && gp({
                id: ap,
                styleId: Bp,
                adds: [{
                  rule: Op,
                  index: [...pD(op), Dp || 0]
                }]
              }), pp.apply(op, zp)
            }))
          }), zp.prototype.deleteRule = new Proxy(lp[op].deleteRule, {
            apply: QO(((pp, op, zp) => {
              const [Op] = zp, {
                id: Dp,
                styleId: ap
              } = oD(op.parentStyleSheet, Zp, Tp.styleMirror);
              return (Dp && -1 !== Dp || ap && -1 !== ap) && gp({
                id: Dp,
                styleId: ap,
                removes: [{
                  index: [...pD(op), Op]
                }]
              }), pp.apply(op, zp)
            }))
          })
        })), QO((() => {
          zp.CSSStyleSheet.prototype.insertRule = Op, zp.CSSStyleSheet.prototype.deleteRule = Dp, ap && (zp.CSSStyleSheet.prototype.replace = ap), Bp && (zp.CSSStyleSheet.prototype.replaceSync = Bp), Object.entries(Ip).forEach((pp => {
            let [op, gp] = pp;
            gp.prototype.insertRule = lp[op].insertRule, gp.prototype.deleteRule = lp[op].deleteRule
          }))
        }))
      }(pp, {
        win: gp
      }), bp = gD(pp, pp.doc), jp = function(pp, op) {
        let {
          styleDeclarationCb: gp,
          mirror: Zp,
          ignoreCSSAttributes: Tp,
          stylesheetManager: zp
        } = pp, {
          win: Op
        } = op;
        const Dp = Op.CSSStyleDeclaration.prototype.setProperty;
        Op.CSSStyleDeclaration.prototype.setProperty = new Proxy(Dp, {
          apply: QO(((pp, op, Op) => {
            var ap;
            const [Bp, Ip, lp] = Op;
            if (Tp.has(Bp)) return Dp.apply(op, [Bp, Ip, lp]);
            const {
              id: bp,
              styleId: jp
            } = oD(null == (ap = op.parentRule) ? void 0 : ap.parentStyleSheet, Zp, zp.styleMirror);
            return (bp && -1 !== bp || jp && -1 !== jp) && gp({
              id: bp,
              styleId: jp,
              set: {
                property: Bp,
                value: Ip,
                priority: lp
              },
              index: pD(op.parentRule)
            }), pp.apply(op, Op)
          }))
        });
        const ap = Op.CSSStyleDeclaration.prototype.removeProperty;
        return Op.CSSStyleDeclaration.prototype.removeProperty = new Proxy(ap, {
          apply: QO(((pp, op, Op) => {
            var Dp;
            const [Bp] = Op;
            if (Tp.has(Bp)) return ap.apply(op, [Bp]);
            const {
              id: Ip,
              styleId: lp
            } = oD(null == (Dp = op.parentRule) ? void 0 : Dp.parentStyleSheet, Zp, zp.styleMirror);
            return (Ip && -1 !== Ip || lp && -1 !== lp) && gp({
              id: Ip,
              styleId: lp,
              remove: {
                property: Bp
              },
              index: pD(op.parentRule)
            }), pp.apply(op, Op)
          }))
        }), QO((() => {
          Op.CSSStyleDeclaration.prototype.setProperty = Dp, Op.CSSStyleDeclaration.prototype.removeProperty = ap
        }))
      }(pp, {
        win: gp
      }), pp.collectFonts && (qp = function(pp) {
        let {
          fontCb: op,
          doc: gp
        } = pp;
        const Zp = gp.defaultView;
        if (!Zp) return () => {};
        const Tp = [],
          zp = new WeakMap,
          Op = Zp.FontFace;
        Zp.FontFace = function(pp, op, gp) {
          const Zp = new Op(pp, op, gp);
          return zp.set(Zp, {
            family: pp,
            buffer: "string" !== typeof op,
            descriptors: gp,
            fontSource: "string" === typeof op ? op : JSON.stringify(Array.from(new Uint8Array(op)))
          }), Zp
        };
        const Dp = Nz(gp.fonts, "add", (function(pp) {
          return function(gp) {
            return setTimeout(QO((() => {
              const pp = zp.get(gp);
              pp && (op(pp), zp.delete(gp))
            })), 0), pp.apply(this, [gp])
          }
        }));
        return Tp.push((() => {
          Zp.FontFace = Op
        })), Tp.push(Dp), QO((() => {
          Tp.forEach((pp => pp()))
        }))
      }(pp)));
      const Cp = function(pp) {
          const {
            doc: op,
            mirror: gp,
            blockClass: Zp,
            blockSelector: Tp,
            selectionCb: zp
          } = pp;
          let Op = !0;
          const Dp = QO((() => {
            const pp = op.getSelection();
            if (!pp || Op && (null == pp ? void 0 : pp.isCollapsed)) return;
            Op = pp.isCollapsed || !1;
            const Dp = [],
              ap = pp.rangeCount || 0;
            for (let op = 0; op < ap; op++) {
              const zp = pp.getRangeAt(op),
                {
                  startContainer: Op,
                  startOffset: ap,
                  endContainer: Bp,
                  endOffset: Ip
                } = zp;
              IO(Op, Zp, Tp, !0) || IO(Bp, Zp, Tp, !0) || Dp.push({
                start: gp.getId(Op),
                startOffset: ap,
                end: gp.getId(Bp),
                endOffset: Ip
              })
            }
            zp({
              tl: Dp
            })
          }));
          return Dp(), oO("selectionchange", Dp)
        }(pp),
        ip = function(pp) {
          let {
            doc: op,
            customElementCb: gp
          } = pp;
          const Zp = op.defaultView;
          return Zp && Zp.customElements ? Nz(Zp.customElements, "define", (function(pp) {
            return function(op, Zp, Tp) {
              try {
                gp({
                  define: {
                    name: op
                  }
                })
              } catch (zp) {
                console.warn(`Custom element callback failed for ${op}`)
              }
              return pp.apply(this, [op, Zp, Tp])
            }
          })) : () => {}
        }(pp),
        Up = [];
      for (const rp of pp.plugins) Up.push(rp.observer(rp.callback, gp, rp.options));
      return QO((() => {
        EO.forEach((pp => pp.reset())), null == Zp || Zp.disconnect(), Tp(), zp(), Op(), Dp(), ap(), Bp(), Ip(), lp(), bp(), jp(), qp(), Cp(), ip(), Up.forEach((pp => pp()))
      }))
    }

    function TD(pp) {
      return "undefined" !== typeof window[pp]
    }

    function zD(pp) {
      return Boolean("undefined" !== typeof window[pp] && window[pp].prototype && "insertRule" in window[pp].prototype && "deleteRule" in window[pp].prototype)
    }
    class OD {
      constructor(pp) {
        zp(this, "iframeIdToRemoteIdMap", new WeakMap), zp(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = pp
      }
      getId(pp, op, gp, Zp) {
        const Tp = gp || this.getIdToRemoteIdMap(pp),
          zp = Zp || this.getRemoteIdToIdMap(pp);
        let Op = Tp.get(op);
        return Op || (Op = this.generateIdFn(), Tp.set(op, Op), zp.set(Op, op)), Op
      }
      getIds(pp, op) {
        const gp = this.getIdToRemoteIdMap(pp),
          Zp = this.getRemoteIdToIdMap(pp);
        return op.map((op => this.getId(pp, op, gp, Zp)))
      }
      getRemoteId(pp, op, gp) {
        const Zp = gp || this.getRemoteIdToIdMap(pp);
        if ("number" !== typeof op) return op;
        const Tp = Zp.get(op);
        return Tp || -1
      }
      getRemoteIds(pp, op) {
        const gp = this.getRemoteIdToIdMap(pp);
        return op.map((op => this.getRemoteId(pp, op, gp)))
      }
      reset(pp) {
        if (!pp) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(pp), this.iframeRemoteIdToIdMap.delete(pp)
      }
      getIdToRemoteIdMap(pp) {
        let op = this.iframeIdToRemoteIdMap.get(pp);
        return op || (op = new Map, this.iframeIdToRemoteIdMap.set(pp, op)), op
      }
      getRemoteIdToIdMap(pp) {
        let op = this.iframeRemoteIdToIdMap.get(pp);
        return op || (op = new Map, this.iframeRemoteIdToIdMap.set(pp, op)), op
      }
    }
    class DD {
      constructor(pp) {
        zp(this, "iframes", new WeakMap), zp(this, "crossOriginIframeMap", new WeakMap), zp(this, "crossOriginIframeMirror", new OD(Ep)), zp(this, "crossOriginIframeStyleMirror"), zp(this, "crossOriginIframeRootIdMap", new WeakMap), zp(this, "mirror"), zp(this, "mutationCb"), zp(this, "wrappedEmit"), zp(this, "loadListener"), zp(this, "stylesheetManager"), zp(this, "recordCrossOriginIframes"), this.mutationCb = pp.mutationCb, this.wrappedEmit = pp.wrappedEmit, this.stylesheetManager = pp.stylesheetManager, this.recordCrossOriginIframes = pp.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new OD(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = pp.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(pp) {
        this.iframes.set(pp, !0), pp.contentWindow && this.crossOriginIframeMap.set(pp.contentWindow, pp)
      }
      addLoadListener(pp) {
        this.loadListener = pp
      }
      attachIframe(pp, op) {
        var gp, Zp;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(pp),
            nextId: null,
            node: op
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (gp = pp.contentWindow) || gp.addEventListener("message", this.handleMessage.bind(this))), null == (Zp = this.loadListener) || Zp.call(this, pp), pp.contentDocument && pp.contentDocument.adoptedStyleSheets && pp.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(pp.contentDocument.adoptedStyleSheets, this.mirror.getId(pp.contentDocument))
      }
      handleMessage(pp) {
        const op = pp;
        if ("rrweb" !== op.data.type || op.origin !== op.data.origin) return;
        if (!pp.source) return;
        const gp = this.crossOriginIframeMap.get(pp.source);
        if (!gp) return;
        const Zp = this.transformCrossOriginEvent(gp, op.data.event);
        Zp && this.wrappedEmit(Zp, op.data.isCheckout)
      }
      transformCrossOriginEvent(pp, op) {
        var gp;
        switch (op.type) {
          case kO.FullSnapshot: {
            this.crossOriginIframeMirror.reset(pp), this.crossOriginIframeStyleMirror.reset(pp), this.replaceIdOnNode(op.data.node, pp);
            const gp = op.data.node.id;
            return this.crossOriginIframeRootIdMap.set(pp, gp), this.patchRootIdOnNode(op.data.node, gp), {
              timestamp: op.timestamp,
              type: kO.IncrementalSnapshot,
              data: {
                source: MO.Mutation,
                adds: [{
                  parentId: this.mirror.getId(pp),
                  nextId: null,
                  node: op.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case kO.Meta:
          case kO.Load:
          case kO.DomContentLoaded:
            return !1;
          case kO.Plugin:
            return op;
          case kO.Custom:
            return this.replaceIds(op.data.payload, pp, ["id", "parentId", "previousId", "nextId"]), op;
          case kO.IncrementalSnapshot:
            switch (op.data.source) {
              case MO.Mutation:
                return op.data.adds.forEach((op => {
                  this.replaceIds(op, pp, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(op.node, pp);
                  const gp = this.crossOriginIframeRootIdMap.get(pp);
                  gp && this.patchRootIdOnNode(op.node, gp)
                })), op.data.removes.forEach((op => {
                  this.replaceIds(op, pp, ["parentId", "id"])
                })), op.data.attributes.forEach((op => {
                  this.replaceIds(op, pp, ["id"])
                })), op.data.texts.forEach((op => {
                  this.replaceIds(op, pp, ["id"])
                })), op;
              case MO.Drag:
              case MO.TouchMove:
              case MO.MouseMove:
                return op.data.positions.forEach((op => {
                  this.replaceIds(op, pp, ["id"])
                })), op;
              case MO.ViewportResize:
                return !1;
              case MO.MediaInteraction:
              case MO.MouseInteraction:
              case MO.Scroll:
              case MO.CanvasMutation:
              case MO.Input:
                return this.replaceIds(op.data, pp, ["id"]), op;
              case MO.StyleSheetRule:
              case MO.StyleDeclaration:
                return this.replaceIds(op.data, pp, ["id"]), this.replaceStyleIds(op.data, pp, ["styleId"]), op;
              case MO.Font:
                return op;
              case MO.Selection:
                return op.data.tl.forEach((op => {
                  this.replaceIds(op, pp, ["start", "end"])
                })), op;
              case MO.AdoptedStyleSheet:
                return this.replaceIds(op.data, pp, ["id"]), this.replaceStyleIds(op.data, pp, ["styleIds"]), null == (gp = op.data.styles) || gp.forEach((op => {
                  this.replaceStyleIds(op, pp, ["styleId"])
                })), op
            }
        }
        return !1
      }
      replace(pp, op, gp, Zp) {
        for (const Tp of Zp)(Array.isArray(op[Tp]) || "number" === typeof op[Tp]) && (Array.isArray(op[Tp]) ? op[Tp] = pp.getIds(gp, op[Tp]) : op[Tp] = pp.getId(gp, op[Tp]));
        return op
      }
      replaceIds(pp, op, gp) {
        return this.replace(this.crossOriginIframeMirror, pp, op, gp)
      }
      replaceStyleIds(pp, op, gp) {
        return this.replace(this.crossOriginIframeStyleMirror, pp, op, gp)
      }
      replaceIdOnNode(pp, op) {
        this.replaceIds(pp, op, ["id", "rootId"]), "childNodes" in pp && pp.childNodes.forEach((pp => {
          this.replaceIdOnNode(pp, op)
        }))
      }
      patchRootIdOnNode(pp, op) {
        pp.type === GO.Document || pp.rootId || (pp.rootId = op), "childNodes" in pp && pp.childNodes.forEach((pp => {
          this.patchRootIdOnNode(pp, op)
        }))
      }
    }
    class aD {
      constructor(pp) {
        zp(this, "shadowDoms", new WeakSet), zp(this, "mutationCb"), zp(this, "scrollCb"), zp(this, "bypassOptions"), zp(this, "mirror"), zp(this, "restoreHandlers", []), this.mutationCb = pp.mutationCb, this.scrollCb = pp.scrollCb, this.bypassOptions = pp.bypassOptions, this.mirror = pp.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(pp, op) {
        if (!Sp(pp)) return;
        if (this.shadowDoms.has(pp)) return;
        this.shadowDoms.add(pp);
        const [gp] = tO({
          ...this.bypassOptions,
          doc: op,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, pp);
        this.restoreHandlers.push((() => gp.disconnect())), this.restoreHandlers.push(fO({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: pp,
          mirror: this.mirror
        })), setTimeout((() => {
          pp.adoptedStyleSheets && pp.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(pp.adoptedStyleSheets, this.mirror.getId(pO.host(pp))), this.restoreHandlers.push(gD({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, pp))
        }), 0)
      }
      observeAttachShadow(pp) {
        pp.contentWindow && pp.contentDocument && this.patchAttachShadow(pp.contentWindow.Element, pp.contentDocument)
      }
      patchAttachShadow(pp, op) {
        const gp = this;
        this.restoreHandlers.push(Nz(pp.prototype, "attachShadow", (function(pp) {
          return function(Zp) {
            const Tp = pp.call(this, Zp),
              zp = pO.shadowRoot(this);
            return zp && LO(this) && gp.addShadowRoot(zp, op), Tp
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((pp => {
          try {
            pp()
          } catch (op) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var BD = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ID = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), lD = 0; lD < 64; lD++) ID[BD.charCodeAt(lD)] = lD;
    const bD = new Map;
    const jD = (pp, op, gp) => {
      if (!pp || !iD(pp, op) && "object" !== typeof pp) return;
      const Zp = function(pp, op) {
        let gp = bD.get(pp);
        return gp || (gp = new Map, bD.set(pp, gp)), gp.has(op) || gp.set(op, []), gp.get(op)
      }(gp, pp.constructor.name);
      let Tp = Zp.indexOf(pp);
      return -1 === Tp && (Tp = Zp.length, Zp.push(pp)), Tp
    };

    function qD(pp, op, gp) {
      if (pp instanceof Array) return pp.map((pp => qD(pp, op, gp)));
      if (null === pp) return pp;
      if (pp instanceof Float32Array || pp instanceof Float64Array || pp instanceof Int32Array || pp instanceof Uint32Array || pp instanceof Uint8Array || pp instanceof Uint16Array || pp instanceof Int16Array || pp instanceof Int8Array || pp instanceof Uint8ClampedArray) {
        return {
          rr_type: pp.constructor.name,
          args: [Object.values(pp)]
        }
      }
      if (pp instanceof ArrayBuffer) {
        return {
          rr_type: pp.constructor.name,
          base64: function(pp) {
            var op, gp = new Uint8Array(pp),
              Zp = gp.length,
              Tp = "";
            for (op = 0; op < Zp; op += 3) Tp += BD[gp[op] >> 2], Tp += BD[(3 & gp[op]) << 4 | gp[op + 1] >> 4], Tp += BD[(15 & gp[op + 1]) << 2 | gp[op + 2] >> 6], Tp += BD[63 & gp[op + 2]];
            return Zp % 3 === 2 ? Tp = Tp.substring(0, Tp.length - 1) + "=" : Zp % 3 === 1 && (Tp = Tp.substring(0, Tp.length - 2) + "=="), Tp
          }(pp)
        }
      }
      if (pp instanceof DataView) {
        return {
          rr_type: pp.constructor.name,
          args: [qD(pp.buffer, op, gp), pp.byteOffset, pp.byteLength]
        }
      }
      if (pp instanceof HTMLImageElement) {
        const op = pp.constructor.name,
          {
            src: gp
          } = pp;
        return {
          rr_type: op,
          src: gp
        }
      }
      if (pp instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: pp.toDataURL()
        }
      }
      if (pp instanceof ImageData) {
        return {
          rr_type: pp.constructor.name,
          args: [qD(pp.data, op, gp), pp.width, pp.height]
        }
      }
      if (iD(pp, op) || "object" === typeof pp) {
        return {
          rr_type: pp.constructor.name,
          index: jD(pp, op, gp)
        }
      }
      return pp
    }
    const CD = (pp, op, gp) => pp.map((pp => qD(pp, op, gp))),
      iD = (pp, op) => {
        const gp = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((pp => "function" === typeof op[pp]));
        return Boolean(gp.find((gp => pp instanceof op[gp])))
      };

    function UD(pp, op, gp, Zp) {
      const Tp = [];
      try {
        const zp = Nz(pp.HTMLCanvasElement.prototype, "getContext", (function(pp) {
          return function(Tp) {
            for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
            if (!IO(this, op, gp, !0)) {
              const pp = function(pp) {
                return "experimental-webgl" === pp ? "webgl" : pp
              }(Tp);
              if ("__context" in this || (this.__context = pp), Zp && ["webgl", "webgl2"].includes(pp))
                if (Op[0] && "object" === typeof Op[0]) {
                  const pp = Op[0];
                  pp.preserveDrawingBuffer || (pp.preserveDrawingBuffer = !0)
                } else Op.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return pp.apply(this, [Tp, ...Op])
          }
        }));
        Tp.push(zp)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Tp.forEach((pp => pp()))
      }
    }

    function rD(pp, op, gp, Zp, Tp, zp) {
      const Op = [],
        Dp = Object.getOwnPropertyNames(pp);
      for (const ap of Dp)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(ap)) try {
          if ("function" !== typeof pp[ap]) continue;
          const Dp = Nz(pp, ap, (function(pp) {
            return function() {
              for (var Op = arguments.length, Dp = new Array(Op), Bp = 0; Bp < Op; Bp++) Dp[Bp] = arguments[Bp];
              const Ip = pp.apply(this, Dp);
              if (jD(Ip, zp, this), "tagName" in this.canvas && !IO(this.canvas, Zp, Tp, !0)) {
                const pp = CD(Dp, zp, this),
                  Zp = {
                    type: op,
                    property: ap,
                    args: pp
                  };
                gp(this.canvas, Zp)
              }
              return Ip
            }
          }));
          Op.push(Dp)
        } catch {
          const Zp = zO(pp, ap, {
            set(pp) {
              gp(this.canvas, {
                type: op,
                property: ap,
                args: [pp],
                setter: !0
              })
            }
          });
          Op.push(Zp)
        }
      return Op
    }
    const dD = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      VD = "undefined" !== typeof self && self.Blob && new Blob([dD], {
        type: "text/javascript;charset=utf-8"
      });

    function vD(pp) {
      let op;
      try {
        if (op = VD && (self.URL || self.webkitURL).createObjectURL(VD), !op) throw "";
        const gp = new Worker(op, {
          name: null == pp ? void 0 : pp.name
        });
        return gp.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(op)
        })), gp
      } catch (gp) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(dD), {
          name: null == pp ? void 0 : pp.name
        })
      } finally {
        op && (self.URL || self.webkitURL).revokeObjectURL(op)
      }
    }
    class SD {
      constructor(pp) {
        zp(this, "pendingCanvasMutations", new Map), zp(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), zp(this, "mirror"), zp(this, "mutationCb"), zp(this, "resetObservers"), zp(this, "frozen", !1), zp(this, "locked", !1), zp(this, "processMutation", ((pp, op) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(pp) || this.pendingCanvasMutations.set(pp, []), this.pendingCanvasMutations.get(pp).push(op)
        }));
        const {
          sampling: op = "all",
          win: gp,
          blockClass: Zp,
          blockSelector: Tp,
          recordCanvas: Op,
          dataURLOptions: Dp
        } = pp;
        this.mutationCb = pp.mutationCb, this.mirror = pp.mirror, Op && "all" === op && this.initCanvasMutationObserver(gp, Zp, Tp), Op && "number" === typeof op && this.initCanvasFPSObserver(op, gp, Zp, Tp, {
          dataURLOptions: Dp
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
      initCanvasFPSObserver(pp, op, gp, Zp, Tp) {
        const zp = UD(op, gp, Zp, !0),
          Op = new Map,
          Dp = new vD;
        Dp.onmessage = pp => {
          const {
            id: op
          } = pp.data;
          if (Op.set(op, !1), !("base64" in pp.data)) return;
          const {
            base64: gp,
            type: Zp,
            width: Tp,
            height: zp
          } = pp.data;
          this.mutationCb({
            id: op,
            type: mO["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Tp, zp]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: gp
                  }],
                  type: Zp
                }]
              }, 0, 0]
            }]
          })
        };
        const ap = 1e3 / pp;
        let Bp, Ip = 0;
        const lp = pp => {
          Ip && pp - Ip < ap || (Ip = pp, (() => {
            const pp = [];
            return op.document.querySelectorAll("canvas").forEach((op => {
              IO(op, gp, Zp, !0) || pp.push(op)
            })), pp
          })().forEach((async pp => {
            var op;
            const gp = this.mirror.getId(pp);
            if (Op.get(gp)) return;
            if (0 === pp.width || 0 === pp.height) return;
            if (Op.set(gp, !0), ["webgl", "webgl2"].includes(pp.__context)) {
              const gp = pp.getContext(pp.__context);
              !1 === (null == (op = null == gp ? void 0 : gp.getContextAttributes()) ? void 0 : op.preserveDrawingBuffer) && gp.clear(gp.COLOR_BUFFER_BIT)
            }
            const Zp = await createImageBitmap(pp);
            Dp.postMessage({
              id: gp,
              bitmap: Zp,
              width: pp.width,
              height: pp.height,
              dataURLOptions: Tp.dataURLOptions
            }, [Zp])
          }))), Bp = requestAnimationFrame(lp)
        };
        Bp = requestAnimationFrame(lp), this.resetObservers = () => {
          zp(), cancelAnimationFrame(Bp)
        }
      }
      initCanvasMutationObserver(pp, op, gp) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Zp = UD(pp, op, gp, !1),
          Tp = function(pp, op, gp, Zp) {
            const Tp = [],
              zp = Object.getOwnPropertyNames(op.CanvasRenderingContext2D.prototype);
            for (const Op of zp) try {
              if ("function" !== typeof op.CanvasRenderingContext2D.prototype[Op]) continue;
              const zp = Nz(op.CanvasRenderingContext2D.prototype, Op, (function(Tp) {
                return function() {
                  for (var zp = arguments.length, Dp = new Array(zp), ap = 0; ap < zp; ap++) Dp[ap] = arguments[ap];
                  return IO(this.canvas, gp, Zp, !0) || setTimeout((() => {
                    const gp = CD(Dp, op, this);
                    pp(this.canvas, {
                      type: mO["2D"],
                      property: Op,
                      args: gp
                    })
                  }), 0), Tp.apply(this, Dp)
                }
              }));
              Tp.push(zp)
            } catch {
              const gp = zO(op.CanvasRenderingContext2D.prototype, Op, {
                set(op) {
                  pp(this.canvas, {
                    type: mO["2D"],
                    property: Op,
                    args: [op],
                    setter: !0
                  })
                }
              });
              Tp.push(gp)
            }
            return () => {
              Tp.forEach((pp => pp()))
            }
          }(this.processMutation.bind(this), pp, op, gp),
          zp = function(pp, op, gp, Zp) {
            const Tp = [];
            return "undefined" !== typeof op.WebGLRenderingContext && Tp.push(...rD(op.WebGLRenderingContext.prototype, mO.WebGL, pp, gp, Zp, op)), "undefined" !== typeof op.WebGL2RenderingContext && Tp.push(...rD(op.WebGL2RenderingContext.prototype, mO.WebGL2, pp, gp, Zp, op)), () => {
              Tp.forEach((pp => pp()))
            }
          }(this.processMutation.bind(this), pp, op, gp);
        this.resetObservers = () => {
          Zp(), Tp(), zp()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const pp = op => {
          this.rafStamps.latestId = op, requestAnimationFrame(pp)
        };
        requestAnimationFrame(pp)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((pp, op) => {
          const gp = this.mirror.getId(op);
          this.flushPendingCanvasMutationFor(op, gp)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(pp, op) {
        if (this.frozen || this.locked) return;
        const gp = this.pendingCanvasMutations.get(pp);
        if (!gp || -1 === op) return;
        const Zp = gp.map((pp => {
            const {
              type: op,
              ...gp
            } = pp;
            return gp
          })),
          {
            type: Tp
          } = gp[0];
        this.mutationCb({
          id: op,
          type: Tp,
          commands: Zp
        }), this.pendingCanvasMutations.delete(pp)
      }
    }
    class RD {
      constructor(pp) {
        zp(this, "trackedLinkElements", new WeakSet), zp(this, "mutationCb"), zp(this, "adoptedStyleSheetCb"), zp(this, "styleMirror", new AO), this.mutationCb = pp.mutationCb, this.adoptedStyleSheetCb = pp.adoptedStyleSheetCb
      }
      attachLinkElement(pp, op) {
        "_cssText" in op.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: op.id,
            attributes: op.attributes
          }]
        }), this.trackLinkElement(pp)
      }
      trackLinkElement(pp) {
        this.trackedLinkElements.has(pp) || (this.trackedLinkElements.add(pp), this.trackStylesheetInLinkElement(pp))
      }
      adoptStyleSheets(pp, op) {
        if (0 === pp.length) return;
        const gp = {
            id: op,
            styleIds: []
          },
          Zp = [];
        for (const Tp of pp) {
          let pp;
          this.styleMirror.has(Tp) ? pp = this.styleMirror.getId(Tp) : (pp = this.styleMirror.add(Tp), Zp.push({
            styleId: pp,
            rules: Array.from(Tp.rules || CSSRule, ((pp, op) => ({
              rule: Fp(pp, Tp.href),
              index: op
            })))
          })), gp.styleIds.push(pp)
        }
        Zp.length > 0 && (gp.styles = Zp), this.adoptedStyleSheetCb(gp)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(pp) {}
    }
    class FD {
      constructor() {
        zp(this, "nodeMap", new WeakMap), zp(this, "active", !1)
      }
      inOtherBuffer(pp, op) {
        const gp = this.nodeMap.get(pp);
        return gp && Array.from(gp).some((pp => pp !== op))
      }
      add(pp, op) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(pp, (this.nodeMap.get(pp) || new Set).add(op))
      }
      destroy() {}
    }
    let AD, yD, sD, JD = !1;
    try {
      if (2 !== Array.from([1], (pp => 2 * pp))[0]) {
        const pp = document.createElement("iframe");
        document.body.appendChild(pp), Array.from = (null == (Zp = pp.contentWindow) ? void 0 : Zp.Array.from) || Array.from, document.body.removeChild(pp)
      }
    } catch (qa) {
      console.debug("Unable to override Array.from", qa)
    }
    const LD = yp();

    function kD() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: op,
        checkoutEveryNms: gp,
        checkoutEveryNth: Zp,
        blockClass: Tp = "rr-block",
        blockSelector: zp = null,
        ignoreClass: Op = "rr-ignore",
        ignoreSelector: Dp = null,
        maskTextClass: ap = "rr-mask",
        maskTextSelector: Bp = null,
        inlineStylesheet: Ip = !0,
        maskAllInputs: lp,
        maskInputOptions: bp,
        slimDOMOptions: jp,
        maskInputFn: qp,
        maskTextFn: Cp,
        hooks: ip,
        packFn: Up,
        sampling: rp = {},
        dataURLOptions: dp = {},
        mousemoveWait: Vp,
        recordDOM: vp = !0,
        recordCanvas: Sp = !1,
        recordCrossOriginIframes: Rp = !1,
        recordAfter: Fp = ("DOMContentLoaded" === pp.recordAfter ? pp.recordAfter : "load"),
        userTriggeredOnInput: yp = !1,
        collectFonts: sp = !1,
        inlineImages: Jp = !1,
        plugins: Lp,
        keepIframeSrcFn: kp = () => !1,
        ignoreCSSAttributes: Mp = new Set([]),
        errorHandler: np
      } = pp;
      xO = np;
      const Xp = !Rp || window.parent === window;
      let mp = !1;
      if (!Xp) try {
        window.parent.document && (mp = !1)
      } catch (ep) {
        mp = !0
      }
      if (Xp && !op) throw new Error("emit function is required");
      if (!Xp && !mp) return () => {};
      void 0 !== Vp && void 0 === rp.mousemove && (rp.mousemove = Vp), LD.reset();
      const Wp = !0 === lp ? {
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
        } : void 0 !== bp ? bp : {
          password: !0
        },
        cp = ao(jp);
      let Gp;
      CO();
      let wp = 0;
      const Pp = pp => {
        for (const op of Lp || []) op.eventProcessor && (pp = op.eventProcessor(pp));
        return Up && !mp && (pp = Up(pp)), pp
      };
      AD = (pp, Tp) => {
        var zp;
        const Op = pp;
        if (Op.timestamp = Kz(), !(null == (zp = EO[0]) ? void 0 : zp.isFrozen()) || Op.type === kO.FullSnapshot || Op.type === kO.IncrementalSnapshot && Op.data.source === MO.Mutation || EO.forEach((pp => pp.unfreeze())), Xp) null == op || op(Pp(Op), Tp);
        else if (mp) {
          const pp = {
            type: "rrweb",
            event: Pp(Op),
            origin: window.location.origin,
            isCheckout: Tp
          };
          window.parent.postMessage(pp, "*")
        }
        if (Op.type === kO.FullSnapshot) Gp = Op, wp = 0;
        else if (Op.type === kO.IncrementalSnapshot) {
          if (Op.data.source === MO.Mutation && Op.data.isAttachIframe) return;
          wp++;
          const pp = Zp && wp >= Zp,
            op = gp && Op.timestamp - Gp.timestamp > gp;
          (pp || op) && yD(!0)
        }
      };
      const Hp = pp => {
          AD({
            type: kO.IncrementalSnapshot,
            data: {
              source: MO.Mutation,
              ...pp
            }
          })
        },
        Yp = pp => AD({
          type: kO.IncrementalSnapshot,
          data: {
            source: MO.Scroll,
            ...pp
          }
        }),
        xp = pp => AD({
          type: kO.IncrementalSnapshot,
          data: {
            source: MO.CanvasMutation,
            ...pp
          }
        }),
        Qp = new RD({
          mutationCb: Hp,
          adoptedStyleSheetCb: pp => AD({
            type: kO.IncrementalSnapshot,
            data: {
              source: MO.AdoptedStyleSheet,
              ...pp
            }
          })
        }),
        Ep = new DD({
          mirror: LD,
          mutationCb: Hp,
          stylesheetManager: Qp,
          recordCrossOriginIframes: Rp,
          wrappedEmit: AD
        });
      for (const Ap of Lp || []) Ap.getMirror && Ap.getMirror({
        nodeMirror: LD,
        crossOriginIframeMirror: Ep.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ep.crossOriginIframeStyleMirror
      });
      const hp = new FD;
      sD = new SD({
        recordCanvas: Sp,
        mutationCb: xp,
        win: window,
        blockClass: Tp,
        blockSelector: zp,
        mirror: LD,
        sampling: rp.canvas,
        dataURLOptions: dp
      });
      const tp = new aD({
        mutationCb: Hp,
        scrollCb: Yp,
        bypassOptions: {
          blockClass: Tp,
          blockSelector: zp,
          maskTextClass: ap,
          maskTextSelector: Bp,
          inlineStylesheet: Ip,
          maskInputOptions: Wp,
          dataURLOptions: dp,
          maskTextFn: Cp,
          maskInputFn: qp,
          recordCanvas: Sp,
          inlineImages: Jp,
          sampling: rp,
          slimDOMOptions: cp,
          iframeManager: Ep,
          stylesheetManager: Qp,
          canvasManager: sD,
          keepIframeSrcFn: kp,
          processedNodeManager: hp
        },
        mirror: LD
      });
      yD = function() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!vp) return;
        AD({
          type: kO.Meta,
          data: {
            href: window.location.href,
            width: aO(),
            height: DO()
          }
        }, pp), Qp.reset(), tp.init(), EO.forEach((pp => pp.lock()));
        const op = function(pp, op) {
          const {
            mirror: gp = new Ap,
            blockClass: Zp = "rr-block",
            blockSelector: Tp = null,
            maskTextClass: zp = "rr-mask",
            maskTextSelector: Op = null,
            inlineStylesheet: Dp = !0,
            inlineImages: ap = !1,
            recordCanvas: Bp = !1,
            maskAllInputs: Ip = !1,
            maskTextFn: lp,
            maskInputFn: bp,
            slimDOM: jp = !1,
            dataURLOptions: qp,
            preserveWhiteSpace: Cp,
            onSerialize: ip,
            onIframeLoad: Up,
            iframeLoadTimeout: rp,
            onStylesheetLoad: dp,
            stylesheetLoadTimeout: Vp,
            keepIframeSrcFn: vp = () => !1
          } = op;
          return Bo(pp, {
            doc: pp,
            mirror: gp,
            blockClass: Zp,
            blockSelector: Tp,
            maskTextClass: zp,
            maskTextSelector: Op,
            skipChild: !1,
            inlineStylesheet: Dp,
            maskInputOptions: !0 === Ip ? {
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
            } : !1 === Ip ? {
              password: !0
            } : Ip,
            maskTextFn: lp,
            maskInputFn: bp,
            slimDOMOptions: ao(jp),
            dataURLOptions: qp,
            inlineImages: ap,
            recordCanvas: Bp,
            preserveWhiteSpace: Cp,
            onSerialize: ip,
            onIframeLoad: Up,
            iframeLoadTimeout: rp,
            onStylesheetLoad: dp,
            stylesheetLoadTimeout: Vp,
            keepIframeSrcFn: vp,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: LD,
          blockClass: Tp,
          blockSelector: zp,
          maskTextClass: ap,
          maskTextSelector: Bp,
          inlineStylesheet: Ip,
          maskAllInputs: Wp,
          maskTextFn: Cp,
          maskInputFn: qp,
          slimDOM: cp,
          dataURLOptions: dp,
          recordCanvas: Sp,
          inlineImages: Jp,
          onSerialize: pp => {
            rO(pp, LD) && Ep.addIframe(pp), dO(pp, LD) && Qp.trackLinkElement(pp), vO(pp) && tp.addShadowRoot(pO.shadowRoot(pp), document)
          },
          onIframeLoad: (pp, op) => {
            Ep.attachIframe(pp, op), tp.observeAttachShadow(pp)
          },
          onStylesheetLoad: (pp, op) => {
            Qp.attachLinkElement(pp, op)
          },
          keepIframeSrcFn: kp
        });
        if (!op) return console.warn("Failed to snapshot the document");
        AD({
          type: kO.FullSnapshot,
          data: {
            node: op,
            initialOffset: OO(window)
          }
        }, pp), EO.forEach((pp => pp.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Qp.adoptStyleSheets(document.adoptedStyleSheets, LD.getId(document))
      };
      try {
        const pp = [],
          op = pp => {
            var op;
            return QO(ZD)({
              mutationCb: Hp,
              mousemoveCb: (pp, op) => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: op,
                  positions: pp
                }
              }),
              mouseInteractionCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.MouseInteraction,
                  ...pp
                }
              }),
              scrollCb: Yp,
              viewportResizeCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.ViewportResize,
                  ...pp
                }
              }),
              inputCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.Input,
                  ...pp
                }
              }),
              mediaInteractionCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.MediaInteraction,
                  ...pp
                }
              }),
              styleSheetRuleCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.StyleSheetRule,
                  ...pp
                }
              }),
              styleDeclarationCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.StyleDeclaration,
                  ...pp
                }
              }),
              canvasMutationCb: xp,
              fontCb: pp => AD({
                type: kO.IncrementalSnapshot,
                data: {
                  source: MO.Font,
                  ...pp
                }
              }),
              selectionCb: pp => {
                AD({
                  type: kO.IncrementalSnapshot,
                  data: {
                    source: MO.Selection,
                    ...pp
                  }
                })
              },
              customElementCb: pp => {
                AD({
                  type: kO.IncrementalSnapshot,
                  data: {
                    source: MO.CustomElement,
                    ...pp
                  }
                })
              },
              blockClass: Tp,
              ignoreClass: Op,
              ignoreSelector: Dp,
              maskTextClass: ap,
              maskTextSelector: Bp,
              maskInputOptions: Wp,
              inlineStylesheet: Ip,
              sampling: rp,
              recordDOM: vp,
              recordCanvas: Sp,
              inlineImages: Jp,
              userTriggeredOnInput: yp,
              collectFonts: sp,
              doc: pp,
              maskInputFn: qp,
              maskTextFn: Cp,
              keepIframeSrcFn: kp,
              blockSelector: zp,
              slimDOMOptions: cp,
              dataURLOptions: dp,
              mirror: LD,
              iframeManager: Ep,
              stylesheetManager: Qp,
              shadowDomManager: tp,
              processedNodeManager: hp,
              canvasManager: sD,
              ignoreCSSAttributes: Mp,
              plugins: (null == (op = null == Lp ? void 0 : Lp.filter((pp => pp.observer))) ? void 0 : op.map((pp => ({
                observer: pp.observer,
                options: pp.options,
                callback: op => AD({
                  type: kO.Plugin,
                  data: {
                    plugin: pp.name,
                    payload: op
                  }
                })
              })))) || []
            }, ip)
          };
        Ep.addLoadListener((gp => {
          try {
            pp.push(op(gp.contentDocument))
          } catch (Zp) {
            console.warn(Zp)
          }
        }));
        const gp = () => {
          yD(), pp.push(op(document)), JD = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? gp() : (pp.push(oO("DOMContentLoaded", (() => {
          AD({
            type: kO.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Fp && gp()
        }))), pp.push(oO("load", (() => {
          AD({
            type: kO.Load,
            data: {}
          }), "load" === Fp && gp()
        }), window))), () => {
          pp.forEach((pp => {
            try {
              pp()
            } catch (op) {
              String(op).toLowerCase().includes("cross-origin") || console.warn(op)
            }
          })), hp.destroy(), JD = !1, xO = void 0
        }
      } catch (fp) {
        console.warn(fp)
      }
    }

    function MD() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in op.documentElement.style && !0 !== pp.__forceSmoothScrollPolyfill__) return;
      const gp = pp.HTMLElement || pp.Element,
        Zp = {
          scroll: pp.scroll || pp.scrollTo,
          scrollBy: pp.scrollBy,
          elementScroll: gp.prototype.scroll || Dp,
          scrollIntoView: gp.prototype.scrollIntoView
        },
        Tp = pp.performance && pp.performance.now ? pp.performance.now.bind(pp.performance) : Date.now;
      const zp = (Op = pp.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Op) ? 1 : 0);
      var Op;

      function Dp(pp, op) {
        this.scrollLeft = pp, this.scrollTop = op
      }

      function ap(pp) {
        if (null === pp || "object" !== typeof pp || void 0 === pp.behavior || "auto" === pp.behavior || "instant" === pp.behavior) return !0;
        if ("object" === typeof pp && "smooth" === pp.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + pp.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Bp(pp, op) {
        return "Y" === op ? pp.clientHeight + zp < pp.scrollHeight : "X" === op ? pp.clientWidth + zp < pp.scrollWidth : void 0
      }

      function Ip(op, gp) {
        const Zp = pp.getComputedStyle(op, null)["overflow" + gp];
        return "auto" === Zp || "scroll" === Zp
      }

      function lp(pp) {
        const op = Bp(pp, "Y") && Ip(pp, "Y"),
          gp = Bp(pp, "X") && Ip(pp, "X");
        return op || gp
      }

      function bp(op) {
        let gp, Zp, zp, Op = (Tp() - op.startTime) / 468;
        var Dp;
        Op = Op > 1 ? 1 : Op, Dp = Op, gp = .5 * (1 - Math.cos(Math.PI * Dp)), Zp = op.startX + (op.x - op.startX) * gp, zp = op.startY + (op.y - op.startY) * gp, op.method.call(op.scrollable, Zp, zp), Zp === op.x && zp === op.y || pp.requestAnimationFrame(bp.bind(pp, op))
      }

      function jp(gp, zp, Op) {
        let ap, Bp, Ip, lp;
        const jp = Tp();
        gp === op.body ? (ap = pp, Bp = pp.scrollX || pp.pageXOffset, Ip = pp.scrollY || pp.pageYOffset, lp = Zp.scroll) : (ap = gp, Bp = gp.scrollLeft, Ip = gp.scrollTop, lp = Dp), bp({
          scrollable: ap,
          method: lp,
          startTime: jp,
          startX: Bp,
          startY: Ip,
          x: zp,
          y: Op
        })
      }
      pp.scroll = pp.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== ap(arguments[0]) ? jp.call(pp, op.body, void 0 !== arguments[0].left ? ~~arguments[0].left : pp.scrollX || pp.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : pp.scrollY || pp.pageYOffset) : Zp.scroll.call(pp, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : pp.scrollX || pp.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : pp.scrollY || pp.pageYOffset))
      }, pp.scrollBy = function() {
        void 0 !== arguments[0] && (ap(arguments[0]) ? Zp.scrollBy.call(pp, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : jp.call(pp, op.body, ~~arguments[0].left + (pp.scrollX || pp.pageXOffset), ~~arguments[0].top + (pp.scrollY || pp.pageYOffset)))
      }, gp.prototype.scroll = gp.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === ap(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Zp.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const pp = arguments[0].left,
          op = arguments[0].top;
        jp.call(this, this, "undefined" === typeof pp ? this.scrollLeft : ~~pp, "undefined" === typeof op ? this.scrollTop : ~~op)
      }, gp.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== ap(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Zp.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, gp.prototype.scrollIntoView = function() {
        if (!0 === ap(arguments[0])) return void Zp.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const gp = function(pp) {
            for (; pp !== op.body && !1 === lp(pp);) pp = pp.parentNode || pp.host;
            return pp
          }(this),
          Tp = gp.getBoundingClientRect(),
          zp = this.getBoundingClientRect();
        gp !== op.body ? (jp.call(this, gp, gp.scrollLeft + zp.left - Tp.left, gp.scrollTop + zp.top - Tp.top), "fixed" !== pp.getComputedStyle(gp).position && pp.scrollBy({
          left: Tp.left,
          top: Tp.top,
          behavior: "smooth"
        })) : pp.scrollBy({
          left: zp.left,
          top: zp.top,
          behavior: "smooth"
        })
      }
    }
    kD.addCustomEvent = (pp, op) => {
      if (!JD) throw new Error("please add custom event after start recording");
      AD({
        type: kO.Custom,
        data: {
          tag: pp,
          payload: op
        }
      })
    }, kD.freezePage = () => {
      EO.forEach((pp => pp.freeze()))
    }, kD.takeFullSnapshot = pp => {
      if (!JD) throw new Error("please take full snapshot after start recording");
      yD(pp)
    }, kD.mirror = LD;
    class nD {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          op = arguments.length > 1 ? arguments[1] : void 0;
        zp(this, "timeOffset", 0), zp(this, "speed"), zp(this, "actions"), zp(this, "raf", null), zp(this, "lastTimestamp"), this.actions = pp, this.speed = op.speed
      }
      addAction(pp) {
        const op = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= pp.delay) this.actions.push(pp);
        else {
          const op = this.findActionIndex(pp);
          this.actions.splice(op, 0, pp)
        }
        op && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const pp = performance.now();
        for (this.timeOffset += (pp - this.lastTimestamp) * this.speed, this.lastTimestamp = pp; this.actions.length;) {
          const pp = this.actions[0];
          if (!(this.timeOffset >= pp.delay)) break;
          this.actions.shift(), pp.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(pp) {
        this.speed = pp
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(pp) {
        let op = 0,
          gp = this.actions.length - 1;
        for (; op <= gp;) {
          const Zp = Math.floor((op + gp) / 2);
          if (this.actions[Zp].delay < pp.delay) op = Zp + 1;
          else {
            if (!(this.actions[Zp].delay > pp.delay)) return Zp + 1;
            gp = Zp - 1
          }
        }
        return op
      }
    }

    function XD(pp, op) {
      if (pp.type === kO.IncrementalSnapshot && pp.data.source === MO.MouseMove && pp.data.positions && pp.data.positions.length) {
        const gp = pp.data.positions[0].timeOffset,
          Zp = pp.timestamp + gp;
        return pp.delay = Zp - op, Zp - op
      }
      return pp.delay = pp.timestamp - op, pp.delay
    }

    function mD(pp, op) {
      var gp = "function" == typeof Symbol && pp[Symbol.iterator];
      if (!gp) return pp;
      var Zp, Tp, zp = gp.call(pp),
        Op = [];
      try {
        for (;
          (void 0 === op || op-- > 0) && !(Zp = zp.next()).done;) Op.push(Zp.value)
      } catch (Dp) {
        Tp = {
          error: Dp
        }
      } finally {
        try {
          Zp && !Zp.done && (gp = zp.return) && gp.call(zp)
        } finally {
          if (Tp) throw Tp.error
        }
      }
      return Op
    }
    var WD, cD;
    (cD = WD || (WD = {}))[cD.NotStarted = 0] = "NotStarted", cD[cD.Running = 1] = "Running", cD[cD.Stopped = 2] = "Stopped";
    var GD = {
      type: "xstate.init"
    };

    function wD(pp) {
      return void 0 === pp ? [] : [].concat(pp)
    }

    function PD(pp) {
      return {
        type: "xstate.assign",
        assignment: pp
      }
    }

    function HD(pp, op) {
      return "string" == typeof(pp = "string" == typeof pp && op && op[pp] ? op[pp] : pp) ? {
        type: pp
      } : "function" == typeof pp ? {
        type: pp.name,
        exec: pp
      } : pp
    }

    function uD(pp) {
      return function(op) {
        return pp === op
      }
    }

    function YD(pp) {
      return "string" == typeof pp ? {
        type: pp
      } : pp
    }

    function xD(pp, op) {
      return {
        value: pp,
        context: op,
        actions: [],
        changed: !1,
        matches: uD(pp)
      }
    }

    function QD(pp, op, gp) {
      var Zp = op,
        Tp = !1;
      return [pp.filter((function(pp) {
        if ("xstate.assign" === pp.type) {
          Tp = !0;
          var op = Object.assign({}, Zp);
          return "function" == typeof pp.assignment ? op = pp.assignment(Zp, gp) : Object.keys(pp.assignment).forEach((function(Tp) {
            op[Tp] = "function" == typeof pp.assignment[Tp] ? pp.assignment[Tp](Zp, gp) : pp.assignment[Tp]
          })), Zp = op, !1
        }
        return !0
      })), Zp, Tp]
    }

    function ED(pp, op) {
      void 0 === op && (op = {});
      var gp = mD(QD(wD(pp.states[pp.initial].entry).map((function(pp) {
          return HD(pp, op.actions)
        })), pp.context, GD), 2),
        Zp = gp[0],
        Tp = gp[1],
        zp = {
          config: pp,
          _options: op,
          initialState: {
            value: pp.initial,
            actions: Zp,
            context: Tp,
            matches: uD(pp.initial)
          },
          transition: function(op, gp) {
            var Zp, Tp, Op = "string" == typeof op ? {
                value: op,
                context: pp.context
              } : op,
              Dp = Op.value,
              ap = Op.context,
              Bp = YD(gp),
              Ip = pp.states[Dp];
            if (Ip.on) {
              var lp = wD(Ip.on[Bp.type]);
              try {
                for (var bp = function(pp) {
                    var op = "function" == typeof Symbol && Symbol.iterator,
                      gp = op && pp[op],
                      Zp = 0;
                    if (gp) return gp.call(pp);
                    if (pp && "number" == typeof pp.length) return {
                      next: function() {
                        return pp && Zp >= pp.length && (pp = void 0), {
                          value: pp && pp[Zp++],
                          done: !pp
                        }
                      }
                    };
                    throw new TypeError(op ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(lp), jp = bp.next(); !jp.done; jp = bp.next()) {
                  var qp = jp.value;
                  if (void 0 === qp) return xD(Dp, ap);
                  var Cp = "string" == typeof qp ? {
                      target: qp
                    } : qp,
                    ip = Cp.target,
                    Up = Cp.actions,
                    rp = void 0 === Up ? [] : Up,
                    dp = Cp.cond,
                    Vp = void 0 === dp ? function() {
                      return !0
                    } : dp,
                    vp = void 0 === ip,
                    Sp = null != ip ? ip : Dp,
                    Rp = pp.states[Sp];
                  if (Vp(ap, Bp)) {
                    var Fp = mD(QD((vp ? wD(rp) : [].concat(Ip.exit, rp, Rp.entry).filter((function(pp) {
                        return pp
                      }))).map((function(pp) {
                        return HD(pp, zp._options.actions)
                      })), ap, Bp), 3),
                      Ap = Fp[0],
                      yp = Fp[1],
                      sp = Fp[2],
                      Jp = null != ip ? ip : Dp;
                    return {
                      value: Jp,
                      context: yp,
                      actions: Ap,
                      changed: ip !== Dp || Ap.length > 0 || sp,
                      matches: uD(Jp)
                    }
                  }
                }
              } catch (cD) {
                Zp = {
                  error: cD
                }
              } finally {
                try {
                  jp && !jp.done && (Tp = bp.return) && Tp.call(bp)
                } finally {
                  if (Zp) throw Zp.error
                }
              }
            }
            return xD(Dp, ap)
          }
        };
      return zp
    }
    var hD = function(pp, op) {
      return pp.actions.forEach((function(gp) {
        var Zp = gp.exec;
        return Zp && Zp(pp.context, op)
      }))
    };

    function tD(pp) {
      var op = pp.initialState,
        gp = WD.NotStarted,
        Zp = new Set,
        Tp = {
          _machine: pp,
          send: function(Tp) {
            gp === WD.Running && (op = pp.transition(op, Tp), hD(op, YD(Tp)), Zp.forEach((function(pp) {
              return pp(op)
            })))
          },
          subscribe: function(pp) {
            return Zp.add(pp), pp(op), {
              unsubscribe: function() {
                return Zp.delete(pp)
              }
            }
          },
          start: function(Zp) {
            if (Zp) {
              var zp = "object" == typeof Zp ? Zp : {
                context: pp.config.context,
                value: Zp
              };
              op = {
                value: zp.value,
                actions: [],
                context: zp.context,
                matches: uD(zp.value)
              }
            }
            return gp = WD.Running, hD(op, GD), Tp
          },
          stop: function() {
            return gp = WD.Stopped, Zp.clear(), Tp
          },
          get state() {
            return op
          },
          get status() {
            return gp
          }
        };
      return Tp
    }

    function eD(pp, op) {
      let {
        getCastFn: gp,
        applyEventsSynchronously: Zp,
        emitter: Tp
      } = op;
      return tD(ED({
        id: "player",
        context: pp,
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
          castEvent: PD({
            lastPlayedEvent: (pp, op) => "CAST_EVENT" === op.type ? op.payload.event : pp.lastPlayedEvent
          }),
          recordTimeOffset: PD(((pp, op) => {
            let gp = pp.timeOffset;
            return "payload" in op && "timeOffset" in op.payload && (gp = op.payload.timeOffset), {
              ...pp,
              timeOffset: gp,
              baselineTime: pp.events[0].timestamp + gp
            }
          })),
          play(pp) {
            var op;
            const {
              timer: zp,
              events: Op,
              baselineTime: Dp,
              lastPlayedEvent: ap
            } = pp;
            zp.clear();
            for (const gp of Op) XD(gp, Dp);
            const Bp = function(pp, op) {
              for (let gp = pp.length - 1; gp >= 0; gp--) {
                const Zp = pp[gp];
                if (Zp.type === kO.Meta && Zp.timestamp <= op) return pp.slice(gp)
              }
              return pp
            }(Op, Dp);
            let Ip = null == ap ? void 0 : ap.timestamp;
            (null == ap ? void 0 : ap.type) === kO.IncrementalSnapshot && ap.data.source === MO.MouseMove && (Ip = ap.timestamp + (null == (op = ap.data.positions[0]) ? void 0 : op.timeOffset)), Dp < (Ip || 0) && Tp.emit(cO.PlayBack);
            const lp = new Array;
            for (const Zp of Bp)
              if (!(Ip && Ip < Dp && (Zp.timestamp <= Ip || Zp === ap)))
                if (Zp.timestamp < Dp) lp.push(Zp);
                else {
                  const pp = gp(Zp, !1);
                  zp.addAction({
                    doAction: () => {
                      pp()
                    },
                    delay: Zp.delay
                  })
                } Zp(lp), Tp.emit(cO.Flush), zp.start()
          },
          pause(pp) {
            pp.timer.clear()
          },
          resetLastPlayedEvent: PD((pp => ({
            ...pp,
            lastPlayedEvent: null
          }))),
          startLive: PD({
            baselineTime: (pp, op) => (pp.timer.start(), "TO_LIVE" === op.type && op.payload.baselineTime ? op.payload.baselineTime : Date.now())
          }),
          addEvent: PD(((pp, op) => {
            const {
              baselineTime: Zp,
              timer: Tp,
              events: zp
            } = pp;
            if ("ADD_EVENT" === op.type) {
              const {
                event: pp
              } = op.payload;
              XD(pp, Zp);
              let Op = zp.length - 1;
              if (!zp[Op] || zp[Op].timestamp <= pp.timestamp) zp.push(pp);
              else {
                let op = -1,
                  gp = 0;
                for (; gp <= Op;) {
                  const op = Math.floor((gp + Op) / 2);
                  zp[op].timestamp <= pp.timestamp ? gp = op + 1 : Op = op - 1
                } - 1 === op && (op = gp), zp.splice(op, 0, pp)
              }
              const Dp = pp.timestamp < Zp,
                ap = gp(pp, Dp);
              Dp ? ap() : Tp.isActive() && Tp.addAction({
                doAction: () => {
                  ap()
                },
                delay: pp.delay
              })
            }
            return {
              ...pp,
              events: zp
            }
          }))
        }
      }))
    }
    const fD = new Map;

    function KD(pp, op) {
      let gp = fD.get(pp);
      return gp || (gp = new Map, fD.set(pp, gp)), gp.has(op) || gp.set(op, []), gp.get(op)
    }

    function ND(pp, op, gp) {
      return async Zp => {
        if (Zp && "object" === typeof Zp && "rr_type" in Zp) {
          if (gp && (gp.isUnchanged = !1), "ImageBitmap" === Zp.rr_type && "args" in Zp) {
            const Tp = await ND(pp, op, gp)(Zp.args);
            return await createImageBitmap.apply(null, Tp)
          }
          if ("index" in Zp) {
            if (gp || null === op) return Zp;
            const {
              rr_type: pp,
              index: Tp
            } = Zp;
            return KD(op, pp)[Tp]
          }
          if ("args" in Zp) {
            const {
              rr_type: Tp,
              args: zp
            } = Zp;
            return new(0, window[Tp])(...await Promise.all(zp.map(ND(pp, op, gp))))
          }
          if ("base64" in Zp) return function(pp) {
            var op, gp, Zp, Tp, zp, Op = .75 * pp.length,
              Dp = pp.length,
              ap = 0;
            "=" === pp[pp.length - 1] && (Op--, "=" === pp[pp.length - 2] && Op--);
            var Bp = new ArrayBuffer(Op),
              Ip = new Uint8Array(Bp);
            for (op = 0; op < Dp; op += 4) gp = ID[pp.charCodeAt(op)], Zp = ID[pp.charCodeAt(op + 1)], Tp = ID[pp.charCodeAt(op + 2)], zp = ID[pp.charCodeAt(op + 3)], Ip[ap++] = gp << 2 | Zp >> 4, Ip[ap++] = (15 & Zp) << 4 | Tp >> 2, Ip[ap++] = (3 & Tp) << 6 | 63 & zp;
            return Bp
          }(Zp.base64);
          if ("src" in Zp) {
            const op = pp.get(Zp.src);
            if (op) return op;
            {
              const op = new Image;
              return op.src = Zp.src, pp.set(Zp.src, op), op
            }
          }
          if ("data" in Zp && "Blob" === Zp.rr_type) {
            const Tp = await Promise.all(Zp.data.map(ND(pp, op, gp)));
            return new Blob(Tp, {
              type: Zp.type
            })
          }
        } else if (Array.isArray(Zp)) {
          return await Promise.all(Zp.map(ND(pp, op, gp)))
        }
        return Zp
      }
    }
    const pa = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function oa(pp) {
      let {
        mutation: op,
        target: gp,
        type: Zp,
        imageMap: Tp,
        errorHandler: zp
      } = pp;
      try {
        const pp = function(pp, op) {
          try {
            return op === mO.WebGL ? pp.getContext("webgl") || pp.getContext("experimental-webgl") : pp.getContext("webgl2")
          } catch (gp) {
            return null
          }
        }(gp, Zp);
        if (!pp) return;
        if (op.setter) return void(pp[op.property] = op.args[0]);
        const zp = pp[op.property],
          Op = await Promise.all(op.args.map(ND(Tp, pp)));
        ! function(pp, op) {
          if (!(null == op ? void 0 : op.constructor)) return;
          const {
            name: gp
          } = op.constructor;
          if (!pa.includes(gp)) return;
          const Zp = KD(pp, gp);
          Zp.includes(op) || Zp.push(op)
        }(pp, zp.apply(pp, Op))
      } catch (Op) {
        zp(op, Op)
      }
    }
    async function ga(pp) {
      let {
        event: op,
        mutation: gp,
        target: Zp,
        imageMap: Tp,
        canvasEventMap: zp,
        errorHandler: Op
      } = pp;
      try {
        const pp = zp.get(op) || gp,
          Dp = "commands" in pp ? pp.commands : [pp];
        if ([mO.WebGL, mO.WebGL2].includes(gp.type)) {
          for (let pp = 0; pp < Dp.length; pp++) {
            const op = Dp[pp];
            await oa({
              mutation: op,
              type: gp.type,
              target: Zp,
              imageMap: Tp,
              errorHandler: Op
            })
          }
          return
        }
        await async function(pp) {
          let {
            event: op,
            mutations: gp,
            target: Zp,
            imageMap: Tp,
            errorHandler: zp
          } = pp;
          const Op = Zp.getContext("2d");
          if (!Op) return void zp(gp[0], new Error("Canvas context is null"));
          const Dp = gp.map((async pp => Promise.all(pp.args.map(ND(Tp, Op)))));
          (await Promise.all(Dp)).forEach(((pp, Zp) => {
            const Dp = gp[Zp];
            try {
              if (Dp.setter) return void(Op[Dp.property] = Dp.args[0]);
              const gp = Op[Dp.property];
              "drawImage" === Dp.property && "string" === typeof Dp.args[0] ? (Tp.get(op), gp.apply(Op, Dp.args)) : gp.apply(Op, pp)
            } catch (ap) {
              zp(Dp, ap)
            }
          }))
        }({
          event: op,
          mutations: Dp,
          target: Zp,
          imageMap: Tp,
          errorHandler: Op
        })
      } catch (Dp) {
        Op(gp, Dp)
      }
    }
    class Za {
      constructor(pp) {
        zp(this, "mediaMap", new Map), zp(this, "warn"), zp(this, "service"), zp(this, "speedService"), zp(this, "emitter"), zp(this, "getCurrentTime"), zp(this, "metadataCallbackMap", new Map), this.warn = pp.warn, this.service = pp.service, this.speedService = pp.speedService, this.emitter = pp.emitter, this.getCurrentTime = pp.getCurrentTime, this.emitter.on(cO.Start, this.start.bind(this)), this.emitter.on(cO.SkipStart, this.start.bind(this)), this.emitter.on(cO.Pause, this.pause.bind(this)), this.emitter.on(cO.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((op, gp) => {
          this.syncTargetWithState(gp), pp.pause && gp.pause()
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
      seekTo(pp) {
        let {
          time: op,
          target: gp,
          mediaState: Zp
        } = pp;
        if (Zp.isPlaying) {
          const pp = (op - Zp.lastInteractionTimeOffset) / 1e3 * Zp.playbackRate,
            Tp = "duration" in gp && gp.duration;
          if (Number.isNaN(Tp)) return void this.waitForMetadata(gp);
          let zp = Zp.currentTimeAtLastInteraction + pp;
          gp.loop && !1 !== Tp && (zp %= Tp), gp.currentTime = zp
        } else gp.pause(), gp.currentTime = Zp.currentTimeAtLastInteraction
      }
      waitForMetadata(pp) {
        if (this.metadataCallbackMap.has(pp)) return;
        if (!("addEventListener" in pp)) return;
        const op = () => {
          this.metadataCallbackMap.delete(pp);
          const op = this.mediaMap.get(pp);
          op && this.seekTo({
            time: this.getCurrentTime(),
            target: pp,
            mediaState: op
          })
        };
        this.metadataCallbackMap.set(pp, op), pp.addEventListener("loadedmetadata", op, {
          once: !0
        })
      }
      getMediaStateFromMutation(pp) {
        let {
          target: op,
          timeOffset: gp,
          mutation: Zp
        } = pp;
        const Tp = this.mediaMap.get(op),
          {
            type: zp,
            playbackRate: Op,
            currentTime: Dp,
            muted: ap,
            volume: Bp,
            loop: Ip
          } = Zp;
        return {
          isPlaying: zp === WO.Play || zp !== WO.Pause && ((null == Tp ? void 0 : Tp.isPlaying) || null !== op.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Dp ?? (null == Tp ? void 0 : Tp.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: gp,
          playbackRate: Op ?? (null == Tp ? void 0 : Tp.playbackRate) ?? 1,
          volume: Bp ?? (null == Tp ? void 0 : Tp.volume) ?? 1,
          muted: ap ?? (null == Tp ? void 0 : Tp.muted) ?? null === op.getAttribute("muted"),
          loop: Ip ?? (null == Tp ? void 0 : Tp.loop) ?? null === op.getAttribute("loop")
        }
      }
      syncTargetWithState(pp) {
        const op = this.mediaMap.get(pp);
        if (!op) return;
        const {
          muted: gp,
          loop: Zp,
          volume: Tp,
          isPlaying: zp
        } = op, Op = this.service.state.matches("paused"), Dp = op.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: pp,
            mediaState: op
          }), pp.volume !== Tp && (pp.volume = Tp), pp.muted = gp, pp.loop = Zp, pp.playbackRate !== Dp && (pp.playbackRate = Dp), zp && !Op ? pp.play() : pp.pause()
        } catch (ap) {
          this.warn(`Failed to replay media interactions: ${ap.message||ap}`)
        }
      }
      addMediaElements(pp, op, gp) {
        if (!["AUDIO", "VIDEO"].includes(pp.nodeName)) return;
        const Zp = pp,
          Tp = gp.getMeta(Zp);
        if (!Tp || !("attributes" in Tp)) return;
        const zp = this.service.state.matches("paused"),
          Op = Tp.attributes;
        let Dp = !1;
        Dp = Op.rr_mediaState ? "played" === Op.rr_mediaState : null !== Zp.getAttribute("autoplay"), Dp && zp && Zp.pause();
        let ap = 1;
        "number" === typeof Op.rr_mediaPlaybackRate && (ap = Op.rr_mediaPlaybackRate);
        let Bp = !1;
        Bp = "boolean" === typeof Op.rr_mediaMuted ? Op.rr_mediaMuted : null !== Zp.getAttribute("muted");
        let Ip = !1;
        Ip = "boolean" === typeof Op.rr_mediaLoop ? Op.rr_mediaLoop : null !== Zp.getAttribute("loop");
        let lp = 1;
        "number" === typeof Op.rr_mediaVolume && (lp = Op.rr_mediaVolume);
        let bp = 0;
        "number" === typeof Op.rr_mediaCurrentTime && (bp = Op.rr_mediaCurrentTime), this.mediaMap.set(Zp, {
          isPlaying: Dp,
          currentTimeAtLastInteraction: bp,
          lastInteractionTimeOffset: op,
          playbackRate: ap,
          volume: lp,
          muted: Bp,
          loop: Ip
        }), this.syncTargetWithState(Zp)
      }
      mediaMutation(pp) {
        let {
          target: op,
          timeOffset: gp,
          mutation: Zp
        } = pp;
        this.mediaMap.set(op, this.getMediaStateFromMutation({
          target: op,
          timeOffset: gp,
          mutation: Zp
        })), this.syncTargetWithState(op)
      }
      isSupportedMediaElement(pp) {
        return ["AUDIO", "VIDEO"].includes(pp.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Ta(pp, op) {
      if ("DIALOG" !== pp.nodeName || pp instanceof Zz) return;
      const gp = pp,
        Zp = gp.open,
        Tp = Zp && gp.matches("dialog:modal"),
        zp = gp.getAttribute("rr_open_mode"),
        Op = "string" === typeof(null == op ? void 0 : op.attributes.open) || "string" === typeof gp.getAttribute("open"),
        Dp = "modal" === zp;
      Zp && !(Tp && "non-modal" === zp || !Tp && Dp) || (gp.isConnected ? (Zp && gp.close(), Op && (Dp ? gp.showModal() : gp.show())) : console.warn("dialog is not attached to the dom", gp))
    }

    function za(pp, op) {
      if ("DIALOG" !== pp.nodeName || pp instanceof Zz) return;
      const gp = pp;
      gp.isConnected ? null === op.attributes.open && (gp.removeAttribute("open"), gp.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", gp)
    }
    const Oa = function(pp) {
        return {
          all: pp = pp || new Map,
          on: function(op, gp) {
            var Zp = pp.get(op);
            Zp ? Zp.push(gp) : pp.set(op, [gp])
          },
          off: function(op, gp) {
            var Zp = pp.get(op);
            Zp && (gp ? Zp.splice(Zp.indexOf(gp) >>> 0, 1) : pp.set(op, []))
          },
          emit: function(op, gp) {
            var Zp = pp.get(op);
            Zp && Zp.slice().map((function(pp) {
              pp(gp)
            })), (Zp = pp.get("*")) && Zp.slice().map((function(pp) {
              pp(op, gp)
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

    function Ba(pp) {
      return pp.type == kO.IncrementalSnapshot && (pp.data.source == MO.TouchMove || pp.data.source == MO.MouseInteraction && pp.data.type == nO.TouchStart)
    }
    class Ia {
      constructor(pp, op) {
        var gp = this;
        if (zp(this, "wrapper"), zp(this, "iframe"), zp(this, "UNSAFE_replayCanvas", !1), zp(this, "service"), zp(this, "speedService"), zp(this, "config"), zp(this, "usingVirtualDom", !1), zp(this, "virtualDom", new Az), zp(this, "mouse"), zp(this, "mouseTail", null), zp(this, "tailPositions", []), zp(this, "emitter", Oa()), zp(this, "nextUserInteractionEvent"), zp(this, "legacy_missingNodeRetryMap", {}), zp(this, "cache", pZ()), zp(this, "imageMap", new Map), zp(this, "canvasEventMap", new Map), zp(this, "mirror", yp()), zp(this, "styleMirror", new AO), zp(this, "mediaManager"), zp(this, "firstFullSnapshot", null), zp(this, "newDocumentQueue", []), zp(this, "mousePos", null), zp(this, "touchActive", null), zp(this, "lastMouseDownEvent", null), zp(this, "lastHoveredRootNode"), zp(this, "lastSelectionData", null), zp(this, "constructedStyleMutations", []), zp(this, "adoptedStyleSheets", []), zp(this, "handleResize", (pp => {
            this.iframe.style.display = "inherit";
            for (const op of [this.mouseTail, this.iframe]) op && (op.setAttribute("width", String(pp.width)), op.setAttribute("height", String(pp.height)))
          })), zp(this, "applyEventsSynchronously", (pp => {
            for (const op of pp) {
              switch (op.type) {
                case kO.DomContentLoaded:
                case kO.Load:
                  continue;
                case kO.FullSnapshot:
                case kO.Meta:
                case kO.Plugin:
                case kO.IncrementalSnapshot:
              }
              this.getCastFn(op, !0)()
            }
          })), zp(this, "getCastFn", (function(pp) {
            let op, Zp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (pp.type) {
              case kO.DomContentLoaded:
              case kO.Load:
                break;
              case kO.Custom:
                op = () => {
                  gp.emitter.emit(cO.CustomEvent, pp)
                };
                break;
              case kO.Meta:
                op = () => gp.emitter.emit(cO.Resize, {
                  width: pp.data.width,
                  height: pp.data.height
                });
                break;
              case kO.FullSnapshot:
                op = () => {
                  var op;
                  if (gp.firstFullSnapshot) {
                    if (gp.firstFullSnapshot === pp) return void(gp.firstFullSnapshot = !0)
                  } else gp.firstFullSnapshot = !0;
                  gp.mediaManager.reset(), gp.styleMirror.reset(), gp.rebuildFullSnapshot(pp, Zp), null == (op = gp.iframe.contentWindow) || op.scrollTo(pp.data.initialOffset)
                };
                break;
              case kO.IncrementalSnapshot:
                op = () => {
                  if (gp.applyIncremental(pp, Zp), !Zp && (pp === gp.nextUserInteractionEvent && (gp.nextUserInteractionEvent = null, gp.backToNormal()), gp.config.skipInactive && !gp.nextUserInteractionEvent)) {
                    for (const op of gp.service.state.context.events)
                      if (!(op.timestamp <= pp.timestamp) && gp.isUserInteraction(op)) {
                        op.delay - pp.delay > gp.config.inactivePeriodThreshold * gp.speedService.state.context.timer.speed && (gp.nextUserInteractionEvent = op);
                        break
                      } if (gp.nextUserInteractionEvent) {
                      const op = gp.nextUserInteractionEvent.delay - pp.delay,
                        Zp = {
                          speed: Math.min(Math.round(op / 5e3), gp.config.maxSpeed)
                        };
                      gp.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Zp
                      }), gp.emitter.emit(cO.SkipStart, Zp)
                    }
                  }
                }
            }
            return () => {
              op && op();
              for (const op of gp.config.plugins || []) op.handler && op.handler(pp, Zp, {
                replayer: gp
              });
              gp.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: pp
                }
              });
              const Tp = gp.service.state.context.events.length - 1;
              if (!gp.config.liveMode && pp === gp.service.state.context.events[Tp]) {
                const op = () => {
                  Tp < gp.service.state.context.events.length - 1 || (gp.backToNormal(), gp.service.send("END"), gp.emitter.emit(cO.Finish))
                };
                let Zp = 50;
                pp.type === kO.IncrementalSnapshot && pp.data.source === MO.MouseMove && pp.data.positions.length && (Zp += Math.max(0, -pp.data.positions[0].timeOffset)), setTimeout(op, Zp)
              }
              gp.emitter.emit(cO.EventCast, pp)
            }
          })), !(null == op ? void 0 : op.liveMode) && pp.length < 2) throw new Error("Replayer need at least 2 events.");
        const Zp = {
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
        this.config = Object.assign({}, Zp, op), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(cO.Resize, this.handleResize), this.setupDom();
        for (const zp of this.config.plugins || []) zp.getMirror && zp.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(cO.Flush, (() => {
          if (this.usingVirtualDom) {
            const gp = {
              mirror: this.mirror,
              applyCanvas: (pp, op, gp) => {
                ga({
                  event: pp,
                  mutation: op,
                  target: gp,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (pp, op) => {
                pp.source === MO.StyleSheetRule ? this.applyStyleSheetRule(pp, op) : pp.source === MO.StyleDeclaration && this.applyStyleDeclaration(pp, op)
              },
              afterAppend: (pp, op) => {
                for (const gp of this.config.plugins || []) gp.onBuild && gp.onBuild(pp, {
                  id: op,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Vz(this.iframe.contentDocument, this.virtualDom, gp, this.virtualDom.mirror)
            } catch (pp) {
              this.warn(pp)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const pp in this.legacy_missingNodeRetryMap) try {
                const op = this.legacy_missingNodeRetryMap[pp],
                  Zp = Sz(op.node, this.mirror, this.virtualDom.mirror);
                Vz(Zp, op.node, gp, this.virtualDom.mirror), op.node = Zp
              } catch (op) {
                this.warn(op)
              }
            this.constructedStyleMutations.forEach((pp => {
              this.applyStyleSheetMutation(pp)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((pp => {
              this.applyAdoptedStyleSheet(pp)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [pp, op] = this.lastMouseDownEvent;
            pp.dispatchEvent(op)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(cO.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Tp = new nD([], {
          speed: this.config.speed
        });
        this.service = eD({
          events: pp.map((pp => op && op.unpackFn ? op.unpackFn(pp) : pp)).sort(((pp, op) => pp.timestamp - op.timestamp)),
          timer: Tp,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((pp => {
          this.emitter.emit(cO.StateChange, {
            player: pp
          })
        })), this.speedService = tD(ED({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Tp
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
            setSpeed: (pp, op) => {
              "payload" in op && pp.timer.setSpeed(op.payload.speed)
            },
            recordSpeed: PD({
              normalSpeed: pp => pp.timer.speed
            }),
            restoreSpeed: pp => {
              pp.timer.setSpeed(pp.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((pp => {
          this.emitter.emit(cO.StateChange, {
            speed: pp
          })
        })), this.mediaManager = new Za({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Op = this.service.state.context.events.find((pp => pp.type === kO.Meta)),
          Dp = this.service.state.context.events.find((pp => pp.type === kO.FullSnapshot));
        if (Op) {
          const {
            width: pp,
            height: op
          } = Op.data;
          setTimeout((() => {
            this.emitter.emit(cO.Resize, {
              width: pp,
              height: op
            })
          }), 0)
        }
        Dp && setTimeout((() => {
          var pp;
          this.firstFullSnapshot || (this.firstFullSnapshot = Dp, this.rebuildFullSnapshot(Dp), null == (pp = this.iframe.contentWindow) || pp.scrollTo(Dp.data.initialOffset))
        }), 1), this.service.state.context.events.find(Ba) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(pp, op) {
        return this.emitter.on(pp, op), this
      }
      off(pp, op) {
        return this.emitter.off(pp, op), this
      }
      setConfig(pp) {
        Object.keys(pp).forEach((op => {
          pp[op], this.config[op] = pp[op]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof pp.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: pp.speed
          }
        }), "undefined" !== typeof pp.mouseTail && (!1 === pp.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const pp = this.service.state.context.events[0],
          op = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: pp.timestamp,
          endTime: op.timestamp,
          totalTime: op.timestamp - pp.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: pp,
          events: op
        } = this.service.state.context;
        return pp - op[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var op, gp;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: pp
          }
        }), null == (gp = null == (op = this.iframe.contentDocument) ? void 0 : op.getElementsByTagName("html")[0]) || gp.classList.remove("rrweb-paused"), this.emitter.emit(cO.Start)
      }
      pause(pp) {
        var op, gp;
        void 0 === pp && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof pp && (this.play(pp), this.service.send({
          type: "PAUSE"
        })), null == (gp = null == (op = this.iframe.contentDocument) ? void 0 : op.getElementsByTagName("html")[0]) || gp.classList.add("rrweb-paused"), this.emitter.emit(cO.Pause)
      }
      resume() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(pp), this.emitter.emit(cO.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(cO.Destroy)
      }
      startLive(pp) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: pp
          }
        })
      }
      addEvent(pp) {
        const op = this.config.unpackFn ? this.config.unpackFn(pp) : pp;
        Ba(op) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: op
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
        this.cache = pZ()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(pp) {
          var op;
          if (!pp.root.isConnected) throw new Error(oZ);
          const gp = pp.root.ownerDocument.createElement("iframe");
          for (const [Tp, zp] of Object.entries(pp.iframeAttributes || {})) "sandbox" !== Tp && gp.setAttribute(Tp, zp);
          gp.setAttribute("sandbox", "allow-same-origin"), pp.root.appendChild(gp);
          const Zp = gp.contentDocument;
          if (!Zp || !gp.contentWindow) throw null == (op = gp.parentNode) || op.removeChild(gp), new Error(oZ);
          return gZ.add(Zp), gp
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (MD(this.iframe.contentWindow, this.iframe.contentDocument), CO(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const gp = [],
          Zp = new Set,
          Tp = (op, Tp) => {
            if ("DIALOG" === op.nodeName && Zp.add(op), this.collectIframeAndAttachDocument(gp, op), this.mediaManager.isSupportedMediaElement(op)) {
              const {
                events: gp
              } = this.service.state.context;
              this.mediaManager.addMediaElements(op, pp.timestamp - gp[0].timestamp, this.mirror)
            }
            for (const pp of this.config.plugins || []) pp.onBuild && pp.onBuild(op, {
              id: Tp,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), DZ(pp.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Tp,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Tp(this.iframe.contentDocument, pp.data.node.id);
        for (const {
            mutationInQueue: Dp,
            builtNode: ap
          }
          of gp) this.attachDocumentToIframe(Dp, ap), this.newDocumentQueue = this.newDocumentQueue.filter((pp => pp !== Dp));
        const {
          documentElement: zp,
          head: Op
        } = this.iframe.contentDocument;
        this.insertStyleRules(zp, Op), Zp.forEach((pp => Ta(pp))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(cO.FullsnapshotRebuilded, pp), op || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(pp, op) {
        var gp;
        const Zp = (Tp = this.config.blockClass, [`.${Tp} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Tp;
        if (this.config.pauseAnimation && Zp.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Zp.length)
          if (this.usingVirtualDom) {
            const gp = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(gp, Pz(gp, this.virtualDom.unserializedId)), pp.insertBefore(gp, op), gp.rules.push({
              source: MO.StyleSheetRule,
              adds: Zp.map(((pp, op) => ({
                rule: pp,
                index: op
              })))
            })
          } else {
            const Tp = document.createElement("style");
            pp.insertBefore(Tp, op);
            for (let pp = 0; pp < Zp.length; pp++) null == (gp = Tp.sheet) || gp.insertRule(Zp[pp], pp)
          }
      }
      attachDocumentToIframe(pp, op) {
        const gp = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Zp = [],
          Tp = new Set,
          zp = (pp, zp) => {
            "DIALOG" === pp.nodeName && Tp.add(pp), this.collectIframeAndAttachDocument(Zp, pp);
            const Op = gp.getMeta(pp);
            if ((null == Op ? void 0 : Op.type) === GO.Element && "HTML" === (null == Op ? void 0 : Op.tagName.toUpperCase())) {
              const {
                documentElement: pp,
                head: gp
              } = op.contentDocument;
              this.insertStyleRules(pp, gp)
            }
            if (!this.usingVirtualDom)
              for (const op of this.config.plugins || []) op.onBuild && op.onBuild(pp, {
                id: zp,
                replayer: this
              })
          };
        OZ(pp.node, {
          doc: op.contentDocument,
          mirror: gp,
          hackCss: !0,
          skipChild: !1,
          afterAppend: zp,
          cache: this.cache
        }), zp(op.contentDocument, pp.node.id);
        for (const {
            mutationInQueue: Op,
            builtNode: Dp
          }
          of Zp) this.attachDocumentToIframe(Op, Dp), this.newDocumentQueue = this.newDocumentQueue.filter((pp => pp !== Op));
        Tp.forEach((pp => Ta(pp)))
      }
      collectIframeAndAttachDocument(pp, op) {
        if (rO(op, this.mirror)) {
          const gp = this.newDocumentQueue.find((pp => pp.parentId === this.mirror.getId(op)));
          gp && pp.push({
            mutationInQueue: gp,
            builtNode: op
          })
        }
      }
      waitForStylesheetLoad() {
        var pp;
        const op = null == (pp = this.iframe.contentDocument) ? void 0 : pp.head;
        if (op) {
          const pp = new Set;
          let gp, Zp = this.service.state;
          const Tp = () => {
            Zp = this.service.state
          };
          this.emitter.on(cO.Start, Tp), this.emitter.on(cO.Pause, Tp);
          const zp = () => {
            this.emitter.off(cO.Start, Tp), this.emitter.off(cO.Pause, Tp)
          };
          op.querySelectorAll('link[rel="stylesheet"]').forEach((op => {
            op.sheet || (pp.add(op), op.addEventListener("load", (() => {
              pp.delete(op), 0 === pp.size && -1 !== gp && (Zp.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(cO.LoadStylesheetEnd), gp && clearTimeout(gp), zp())
            })))
          })), pp.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(cO.LoadStylesheetStart), gp = setTimeout((() => {
            Zp.matches("playing") && this.play(this.getCurrentTime()), gp = -1, zp()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const pp = [];
        for (const op of this.service.state.context.events)
          if (op.type === kO.IncrementalSnapshot && op.data.source === MO.CanvasMutation) {
            pp.push(this.deserializeAndPreloadCanvasEvents(op.data, op));
            ("commands" in op.data ? op.data.commands : [op.data]).forEach((pp => {
              this.preloadImages(pp, op)
            }))
          } return Promise.all(pp)
      }
      preloadImages(pp, op) {
        if ("drawImage" === pp.property && "string" === typeof pp.args[0] && !this.imageMap.has(op)) {
          const pp = document.createElement("canvas"),
            op = pp.getContext("2d"),
            gp = null == op ? void 0 : op.createImageData(pp.width, pp.height);
          null == op || op.putImageData(gp, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(pp, op) {
        if (!this.canvasEventMap.has(op)) {
          const gp = {
            isUnchanged: !0
          };
          if ("commands" in pp) {
            const Zp = await Promise.all(pp.commands.map((async pp => {
              const op = await Promise.all(pp.args.map(ND(this.imageMap, null, gp)));
              return {
                ...pp,
                args: op
              }
            })));
            !1 === gp.isUnchanged && this.canvasEventMap.set(op, {
              ...pp,
              commands: Zp
            })
          } else {
            const Zp = await Promise.all(pp.args.map(ND(this.imageMap, null, gp)));
            !1 === gp.isUnchanged && this.canvasEventMap.set(op, {
              ...pp,
              args: Zp
            })
          }
        }
      }
      applyIncremental(pp, op) {
        var gp, Zp, Tp;
        const {
          data: zp
        } = pp;
        switch (zp.source) {
          case MO.Mutation:
            try {
              this.applyMutation(zp, op)
            } catch (Op) {
              this.warn(`Exception in mutation ${Op.message||Op}`, zp)
            }
            break;
          case MO.Drag:
          case MO.TouchMove:
          case MO.MouseMove:
            if (op) {
              const pp = zp.positions[zp.positions.length - 1];
              this.mousePos = {
                x: pp.x,
                y: pp.y,
                id: pp.id,
                debugData: zp
              }
            } else zp.positions.forEach((gp => {
              const Zp = {
                doAction: () => {
                  this.moveAndHover(gp.x, gp.y, gp.id, op, zp)
                },
                delay: gp.timeOffset + pp.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Zp)
            })), this.timer.addAction({
              doAction() {},
              delay: pp.delay - (null == (gp = zp.positions[0]) ? void 0 : gp.timeOffset)
            });
            break;
          case MO.MouseInteraction: {
            if (-1 === zp.id) break;
            const pp = new Event(Jp(nO[zp.type])),
              gp = this.mirror.iG(zp.id);
            if (!gp) return this.debugNodeNotFound(zp, zp.id);
            this.emitter.emit(cO.MouseInteraction, {
              type: zp.type,
              target: gp
            });
            const {
              triggerFocus: Zp
            } = this.config;
            switch (zp.type) {
              case nO.Blur:
                "blur" in gp && gp.blur();
                break;
              case nO.Focus:
                Zp && gp.focus && gp.focus({
                  preventScroll: !0
                });
                break;
              case nO.Click:
              case nO.TouchStart:
              case nO.TouchEnd:
              case nO.MouseDown:
              case nO.MouseUp:
                op ? (zp.type === nO.TouchStart ? this.touchActive = !0 : zp.type === nO.TouchEnd && (this.touchActive = !1), zp.type === nO.MouseDown ? this.lastMouseDownEvent = [gp, pp] : zp.type === nO.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: zp.x || 0,
                  y: zp.y || 0,
                  id: zp.id,
                  debugData: zp
                }) : (zp.type === nO.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(zp.x || 0, zp.y || 0, zp.id, op, zp), zp.type === nO.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : zp.type === nO.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : zp.type === nO.TouchEnd ? this.mouse.classList.remove("touch-active") : gp.dispatchEvent(pp));
                break;
              case nO.TouchCancel:
                op ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                gp.dispatchEvent(pp)
            }
            break
          }
          case MO.Scroll:
            if (-1 === zp.id) break;
            if (this.usingVirtualDom) {
              const pp = this.virtualDom.mirror.iG(zp.id);
              if (!pp) return this.debugNodeNotFound(zp, zp.id);
              pp.scrollData = zp;
              break
            }
            this.applyScroll(zp, op);
            break;
          case MO.ViewportResize:
            this.emitter.emit(cO.Resize, {
              width: zp.width,
              height: zp.height
            });
            break;
          case MO.Input:
            if (-1 === zp.id) break;
            if (this.usingVirtualDom) {
              const pp = this.virtualDom.mirror.iG(zp.id);
              if (!pp) return this.debugNodeNotFound(zp, zp.id);
              pp.inputData = zp;
              break
            }
            this.applyInput(zp);
            break;
          case MO.MediaInteraction: {
            const op = this.usingVirtualDom ? this.virtualDom.mirror.iG(zp.id) : this.mirror.iG(zp.id);
            if (!op) return this.debugNodeNotFound(zp, zp.id);
            const gp = op,
              {
                events: Zp
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: gp,
              timeOffset: pp.timestamp - Zp[0].timestamp,
              mutation: zp
            });
            break
          }
          case MO.StyleSheetRule:
          case MO.StyleDeclaration:
            this.usingVirtualDom ? zp.styleId ? this.constructedStyleMutations.push(zp) : zp.id && (null == (Zp = this.virtualDom.mirror.iG(zp.id)) || Zp.rules.push(zp)) : this.applyStyleSheetMutation(zp);
            break;
          case MO.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const op = this.virtualDom.mirror.iG(zp.id);
              if (!op) return this.debugNodeNotFound(zp, zp.id);
              op.canvasMutations.push({
                event: pp,
                mutation: zp
              })
            } else {
              const op = this.mirror.iG(zp.id);
              if (!op) return this.debugNodeNotFound(zp, zp.id);
              ga({
                event: pp,
                mutation: zp,
                target: op,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case MO.Font:
            try {
              const pp = new FontFace(zp.family, zp.buffer ? new Uint8Array(JSON.parse(zp.fontSource)) : zp.fontSource, zp.descriptors);
              null == (Tp = this.iframe.contentDocument) || Tp.fonts.add(pp)
            } catch (Op) {
              this.warn(Op)
            }
            break;
          case MO.Selection:
            if (op) {
              this.lastSelectionData = zp;
              break
            }
            this.applySelection(zp);
            break;
          case MO.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(zp) : this.applyAdoptedStyleSheet(zp)
        }
      }
      applyMutation(pp, op) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && op && (this.usingVirtualDom = !0, Gz(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const ap in this.legacy_missingNodeRetryMap) try {
            const pp = this.legacy_missingNodeRetryMap[ap],
              op = cz(pp.node, this.virtualDom, this.mirror);
            op && (pp.node = op)
          } catch (Dp) {
            this.warn(Dp)
          }
        const gp = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        pp.removes = pp.removes.filter((op => !!gp.iG(op.id) || (this.warnNodeNotFound(pp, op.id), !1))), pp.removes.forEach((op => {
          var Zp;
          const Tp = gp.iG(op.id);
          if (!Tp) return;
          let zp = gp.iG(op.parentId);
          if (!zp) return this.warnNodeNotFound(pp, op.parentId);
          if (op.isShadow && vO(zp) && (zp = zp.shadowRoot), gp.removeNodeFromMap(Tp), zp) try {
            zp.removeChild(Tp), this.usingVirtualDom && "#text" === Tp.nodeName && "STYLE" === zp.nodeName && (null == (Zp = zp.rules) ? void 0 : Zp.length) > 0 && (zp.rules = [])
          } catch (Dp) {
            if (!(Dp instanceof DOMException)) throw Dp;
            this.warn("parent could not remove child in mutation", zp, Tp, pp)
          }
        }));
        const Zp = {
            ...this.legacy_missingNodeRetryMap
          },
          Tp = [],
          zp = pp => {
            var op, zp;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Op = gp.iG(pp.parentId);
            if (!Op) return pp.node.type === GO.Document ? this.newDocumentQueue.push(pp) : Tp.push(pp);
            pp.node.isShadow && (vO(Op) || Op.attachShadow({
              mode: "open"
            }), Op = Op.shadowRoot);
            let Dp = null,
              ap = null;
            if (pp.previousId && (Dp = gp.iG(pp.previousId)), pp.nextId && (ap = gp.iG(pp.nextId)), (pp => {
                let op = null;
                return pp.nextId && (op = gp.iG(pp.nextId)), null !== pp.nextId && void 0 !== pp.nextId && -1 !== pp.nextId && !op
              })(pp)) return Tp.push(pp);
            if (pp.node.rootId && !gp.iG(pp.node.rootId)) return;
            const Bp = pp.node.rootId ? gp.iG(pp.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (rO(Op, gp)) return void this.attachDocumentToIframe(pp, Op);
            const Ip = (pp, op) => {
                if (!this.usingVirtualDom) {
                  Ta(pp);
                  for (const gp of this.config.plugins || []) gp.onBuild && gp.onBuild(pp, {
                    id: op,
                    replayer: this
                  })
                }
              },
              lp = OZ(pp.node, {
                doc: Bp,
                mirror: gp,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Ip
              });
            if (-1 === pp.previousId || -1 === pp.nextId) return void(Zp[pp.node.id] = {
              node: lp,
              mutation: pp
            });
            const bp = gp.getMeta(Op);
            if (bp && bp.type === GO.Element && pp.node.type === GO.Text) {
              const pp = Array.isArray(Op.childNodes) ? Op.childNodes : Array.from(Op.childNodes);
              if ("textarea" === bp.tagName)
                for (const op of pp) op.nodeType === Op.TEXT_NODE && Op.removeChild(op);
              else if ("style" === bp.tagName && 1 === pp.length)
                for (const op of pp) op.nodeType !== Op.TEXT_NODE || gp.hasNode(op) || (lp.textContent = op.textContent, Op.removeChild(op))
            } else if ((null == bp ? void 0 : bp.type) === GO.Document) {
              const gp = Op;
              pp.node.type === GO.DocumentType && (null == (op = gp.childNodes[0]) ? void 0 : op.nodeType) === Node.DOCUMENT_TYPE_NODE && gp.removeChild(gp.childNodes[0]), "HTML" === lp.nodeName && gp.documentElement && gp.removeChild(gp.documentElement)
            }
            if (Dp && Dp.nextSibling && Dp.nextSibling.parentNode ? Op.insertBefore(lp, Dp.nextSibling) : ap && ap.parentNode ? Op.contains(ap) ? Op.insertBefore(lp, ap) : Op.insertBefore(lp, null) : Op.appendChild(lp), Ip(lp, pp.node.id), this.usingVirtualDom && "#text" === lp.nodeName && "STYLE" === Op.nodeName && (null == (zp = Op.rules) ? void 0 : zp.length) > 0 && (Op.rules = []), rO(lp, this.mirror)) {
              const pp = this.mirror.getId(lp),
                op = this.newDocumentQueue.find((op => op.parentId === pp));
              op && (this.attachDocumentToIframe(op, lp), this.newDocumentQueue = this.newDocumentQueue.filter((pp => pp !== op)))
            }(pp.previousId || pp.nextId) && this.legacy_resolveMissingNode(Zp, Op, lp, pp)
          };
        pp.adds.forEach((pp => {
          zp(pp)
        }));
        const Op = Date.now();
        for (; Tp.length;) {
          const pp = iO(Tp);
          if (Tp.length = 0, Date.now() - Op > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", pp);
            break
          }
          for (const op of pp) {
            gp.iG(op.value.parentId) ? UO(op, (pp => {
              zp(pp)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", op)
          }
        }
        Object.keys(Zp).length && Object.assign(this.legacy_missingNodeRetryMap, Zp), FO(pp.texts).forEach((op => {
          var Zp;
          const Tp = gp.iG(op.id);
          if (!Tp) {
            if (pp.removes.find((pp => pp.id === op.id))) return;
            return this.warnNodeNotFound(pp, op.id)
          }
          const zp = Tp.parentElement;
          if (op.value && zp && "STYLE" === zp.tagName ? Tp.textContent = Ng(op.value, this.cache) : Tp.textContent = op.value, this.usingVirtualDom) {
            const pp = Tp.parentNode;
            (null == (Zp = null == pp ? void 0 : pp.rules) ? void 0 : Zp.length) > 0 && (pp.rules = [])
          }
        })), pp.attributes.forEach((op => {
          var Zp;
          const Tp = gp.iG(op.id);
          if (!Tp) {
            if (pp.removes.find((pp => pp.id === op.id))) return;
            return this.warnNodeNotFound(pp, op.id)
          }
          for (const pp in op.attributes)
            if ("string" === typeof pp) {
              const Op = op.attributes[pp];
              if (null === Op) Tp.removeAttribute(pp), "open" === pp && za(Tp, op);
              else if ("string" === typeof Op) try {
                if ("_cssText" === pp && ("LINK" === Tp.nodeName || "STYLE" === Tp.nodeName)) try {
                  const pp = gp.getMeta(Tp),
                    Zp = OZ({
                      ...pp,
                      attributes: {
                        ...pp.attributes,
                        ...op.attributes
                      }
                    }, {
                      doc: Tp.ownerDocument,
                      mirror: gp,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(pp.attributes, op.attributes);
                  const zp = Tp.nextSibling,
                    Op = Tp.parentNode;
                  if (Zp && Op) {
                    Op.removeChild(Tp), Op.insertBefore(Zp, zp), gp.replace(op.id, Zp);
                    break
                  }
                } catch (zp) {}
                if ("value" === pp && "TEXTAREA" === Tp.nodeName) {
                  const pp = Tp;
                  pp.childNodes.forEach((op => pp.removeChild(op)));
                  const op = null == (Zp = Tp.ownerDocument) ? void 0 : Zp.createTextNode(Op);
                  op && pp.appendChild(op)
                } else Tp.setAttribute(pp, Op);
                "rr_open_mode" === pp && "DIALOG" === Tp.nodeName && Ta(Tp, op)
              } catch (Dp) {
                this.warn("An error occurred may due to the checkout feature.", Dp)
              } else if ("style" === pp) {
                const pp = Op,
                  op = Tp;
                for (const gp in pp)
                  if (!1 === pp[gp]) op.style.removeProperty(gp);
                  else if (pp[gp] instanceof Array) {
                  const Zp = pp[gp];
                  op.style.setProperty(gp, Zp[0], Zp[1])
                } else {
                  const Zp = pp[gp];
                  op.style.setProperty(gp, Zp)
                }
              }
            }
        }))
      }
      applyScroll(pp, op) {
        var gp, Zp;
        const Tp = this.mirror.iG(pp.id);
        if (!Tp) return this.debugNodeNotFound(pp, pp.id);
        const zp = this.mirror.getMeta(Tp);
        if (Tp === this.iframe.contentDocument) null == (gp = this.iframe.contentWindow) || gp.scrollTo({
          top: pp.y,
          left: pp.x,
          behavior: op ? "auto" : "smooth"
        });
        else if ((null == zp ? void 0 : zp.type) === GO.Document) null == (Zp = Tp.defaultView) || Zp.scrollTo({
          top: pp.y,
          left: pp.x,
          behavior: op ? "auto" : "smooth"
        });
        else try {
          Tp.scrollTo({
            top: pp.y,
            left: pp.x,
            behavior: op ? "auto" : "smooth"
          })
        } catch (Op) {}
      }
      applyInput(pp) {
        const op = this.mirror.iG(pp.id);
        if (!op) return this.debugNodeNotFound(pp, pp.id);
        try {
          op.checked = pp.isChecked, op.value = pp.text
        } catch (gp) {}
      }
      applySelection(pp) {
        try {
          const op = new Set,
            gp = pp.tl.map((pp => {
              let {
                start: gp,
                startOffset: Zp,
                end: Tp,
                endOffset: zp
              } = pp;
              const Op = this.mirror.iG(gp),
                Dp = this.mirror.iG(Tp);
              if (!Op || !Dp) return;
              const ap = new Range;
              ap.setStart(Op, Zp), ap.setEnd(Dp, zp);
              const Bp = Op.ownerDocument,
                Ip = null == Bp ? void 0 : Bp.getSelection();
              return Ip && op.add(Ip), {
                range: ap,
                selection: Ip
              }
            }));
          op.forEach((pp => pp.removeAllRanges())), gp.forEach((pp => {
            var op;
            return pp && (null == (op = pp.selection) ? void 0 : op.addRange(pp.range))
          }))
        } catch (op) {}
      }
      applyStyleSheetMutation(pp) {
        var op;
        let gp = null;
        pp.styleId ? gp = this.styleMirror.getStyle(pp.styleId) : pp.id && (gp = (null == (op = this.mirror.iG(pp.id)) ? void 0 : op.sheet) || null), gp && (pp.source === MO.StyleSheetRule ? this.applyStyleSheetRule(pp, gp) : pp.source === MO.StyleDeclaration && this.applyStyleDeclaration(pp, gp))
      }
      applyStyleSheetRule(pp, op) {
        var gp, Zp, Tp, zp;
        if (null == (gp = pp.adds) || gp.forEach((pp => {
            let {
              rule: gp,
              index: Zp
            } = pp;
            try {
              if (Array.isArray(Zp)) {
                const {
                  positions: pp,
                  index: Tp
                } = RO(Zp), zp = SO(op.cssRules, pp);
                null == zp || zp.insertRule(gp, Tp)
              } else {
                const pp = void 0 === Zp ? void 0 : Math.min(Zp, op.cssRules.length);
                null == op || op.insertRule(gp, pp)
              }
            } catch (Tp) {}
          })), null == (Zp = pp.removes) || Zp.forEach((pp => {
            let {
              index: gp
            } = pp;
            try {
              if (Array.isArray(gp)) {
                const {
                  positions: pp,
                  index: Zp
                } = RO(gp), Tp = SO(op.cssRules, pp);
                null == Tp || Tp.deleteRule(Zp || 0)
              } else null == op || op.deleteRule(gp)
            } catch (Zp) {}
          })), "string" === typeof pp.replace) try {
          null == (Tp = op.replace) || Tp.call(op, pp.replace)
        } catch (Op) {}
        if ("string" === typeof pp.replaceSync) try {
          null == (zp = op.replaceSync) || zp.call(op, pp.replaceSync)
        } catch (Op) {}
      }
      applyStyleDeclaration(pp, op) {
        if (pp.set) {
          const gp = SO(op.rules, pp.index);
          (null == gp ? void 0 : gp.style) && gp.style.setProperty(pp.set.property, pp.set.value, pp.set.priority)
        }
        if (pp.remove) {
          const gp = SO(op.rules, pp.index);
          (null == gp ? void 0 : gp.style) && gp.style.removeProperty(pp.remove.property)
        }
      }
      applyAdoptedStyleSheet(pp) {
        var op;
        const gp = this.mirror.iG(pp.id);
        if (!gp) return;
        null == (op = pp.styles) || op.forEach((pp => {
          var op;
          let Zp = null,
            Tp = null;
          if (vO(gp) ? Tp = (null == (op = gp.ownerDocument) ? void 0 : op.defaultView) || null : "#document" === gp.nodeName && (Tp = gp.defaultView), Tp) try {
            Zp = new Tp.CSSStyleSheet, this.styleMirror.add(Zp, pp.styleId), this.applyStyleSheetRule({
              source: MO.StyleSheetRule,
              adds: pp.rules
            }, Zp)
          } catch (zp) {}
        }));
        let Zp = 0;
        const Tp = (pp, op) => {
          const gp = op.map((pp => this.styleMirror.getStyle(pp))).filter((pp => null !== pp));
          vO(pp) ? pp.shadowRoot.adoptedStyleSheets = gp : "#document" === pp.nodeName && (pp.adoptedStyleSheets = gp), gp.length !== op.length && Zp < 10 && (setTimeout((() => Tp(pp, op)), 0 + 100 * Zp), Zp++)
        };
        Tp(gp, pp.styleIds)
      }
      legacy_resolveMissingNode(pp, op, gp, Zp) {
        const {
          previousId: Tp,
          nextId: zp
        } = Zp, Op = Tp && pp[Tp], Dp = zp && pp[zp];
        if (Op) {
          const {
            node: Zp,
            mutation: Tp
          } = Op;
          op.insertBefore(Zp, gp), delete pp[Tp.node.id], delete this.legacy_missingNodeRetryMap[Tp.node.id], (Tp.previousId || Tp.nextId) && this.legacy_resolveMissingNode(pp, op, Zp, Tp)
        }
        if (Dp) {
          const {
            node: Zp,
            mutation: Tp
          } = Dp;
          op.insertBefore(Zp, gp.nextSibling), delete pp[Tp.node.id], delete this.legacy_missingNodeRetryMap[Tp.node.id], (Tp.previousId || Tp.nextId) && this.legacy_resolveMissingNode(pp, op, Zp, Tp)
        }
      }
      moveAndHover(pp, op, gp, Zp, Tp) {
        const zp = this.mirror.iG(gp);
        if (!zp) return this.debugNodeNotFound(Tp, gp);
        const Op = VO(zp, this.iframe),
          Dp = pp * Op.absoluteScale + Op.x,
          ap = op * Op.absoluteScale + Op.y;
        this.mouse.style.left = `${Dp}px`, this.mouse.style.top = `${ap}px`, Zp || this.drawMouseTail({
          x: Dp,
          y: ap
        }), this.hoverElements(zp)
      }
      drawMouseTail(pp) {
        if (!this.mouseTail) return;
        const {
          lineCap: op,
          lineWidth: gp,
          strokeStyle: Zp,
          duration: Tp
        } = !0 === this.config.mouseTail ? aa : Object.assign({}, aa, this.config.mouseTail), zp = () => {
          if (!this.mouseTail) return;
          const pp = this.mouseTail.getContext("2d");
          pp && this.tailPositions.length && (pp.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), pp.beginPath(), pp.lineWidth = gp, pp.lineCap = op, pp.strokeStyle = Zp, pp.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((op => pp.lineTo(op.x, op.y))), pp.stroke())
        };
        this.tailPositions.push(pp), zp(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((op => op !== pp)), zp()
        }), Tp / this.speedService.state.context.timer.speed)
      }
      hoverElements(pp) {
        var op;
        null == (op = this.lastHoveredRootNode || this.iframe.contentDocument) || op.querySelectorAll(".\\:hover").forEach((pp => {
          pp.classList.remove(":hover")
        })), this.lastHoveredRootNode = pp.getRootNode();
        let gp = pp;
        for (; gp;) gp.classList && gp.classList.add(":hover"), gp = gp.parentElement
      }
      isUserInteraction(pp) {
        return pp.type === kO.IncrementalSnapshot && (pp.data.source > MO.Mutation && pp.data.source <= MO.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(cO.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(pp, op) {
        this.warn(`Node with id '${op}' not found. `, pp)
      }
      warnCanvasMutationFailed(pp, op) {
        this.warn("Has error on canvas update", op, "canvas mutation:", pp)
      }
      debugNodeNotFound(pp, op) {
        this.debug(`Node with id '${op}' not found. `, pp)
      }
      warn() {
        if (this.config.showWarning) {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          this.config.logger.warn(Da, ...op)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          this.config.logger.log(Da, ...op)
        }
      }
    }
    const {
      addCustomEvent: la
    } = kD, {
      freezePage: ba
    } = kD, {
      takeFullSnapshot: ja
    } = kD
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);