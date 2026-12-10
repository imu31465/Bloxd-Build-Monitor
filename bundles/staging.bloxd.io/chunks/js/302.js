/*! For license information please see b4ruis.302.07f52057.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  41802: (ff, tf, If) => {
    If.d(tf, {
      b: () => Vn,
      e: () => jn,
      h: () => Rn,
      l: () => za
    });
    var bf, ef = Object.defineProperty,
      Lf = (ff, tf, If) => ((ff, tf, If) => tf in ff ? ef(ff, tf, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: If
      }) : ff[tf] = If)(ff, "symbol" !== typeof tf ? tf + "" : tf, If),
      nf = Object.defineProperty,
      Ef = (ff, tf, If) => ((ff, tf, If) => tf in ff ? nf(ff, tf, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: If
      }) : ff[tf] = If)(ff, "symbol" !== typeof tf ? tf + "" : tf, If),
      af = (ff => (ff[ff.Document = 0] = "Document", ff[ff.DocumentType = 1] = "DocumentType", ff[ff.Element = 2] = "Element", ff[ff.Text = 3] = "Text", ff[ff.CDATA = 4] = "CDATA", ff[ff.Comment = 5] = "Comment", ff))(af || {});
    const df = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      sf = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Df = {},
      zf = {};

    function uf(ff) {
      if (Df[ff]) return Df[ff];
      const tf = globalThis[ff],
        If = tf.prototype,
        bf = ff in df ? df[ff] : void 0,
        ef = Boolean(bf && bf.every((ff => {
          var tf, bf;
          return Boolean(null == (bf = null == (tf = Object.getOwnPropertyDescriptor(If, ff)) ? void 0 : tf.get) ? void 0 : bf.toString().includes("[native code]"))
        }))),
        Lf = ff in sf ? sf[ff] : void 0,
        nf = Boolean(Lf && Lf.every((ff => {
          var tf;
          return "function" === typeof If[ff] && (null == (tf = If[ff]) ? void 0 : tf.toString().includes("[native code]"))
        })));
      if (ef && nf && !globalThis.Zone) return Df[ff] = tf.prototype, tf.prototype;
      try {
        const bf = document.createElement("iframe");
        bf.style.display = "none", document.body.appendChild(bf);
        const ef = bf.contentWindow;
        if (!ef) return tf.prototype;
        const Lf = ef[ff].prototype;
        if (!Lf) return bf.remove(), If;
        const nf = navigator.userAgent;
        return nf.includes("Safari") && !nf.includes("Chrome") ? (bf.classList.add("rr-block"), bf.setAttribute("__rrwebUntaintedMutationObserver", ""), zf[ff] = () => bf.remove()) : bf.remove(), Df[ff] = Lf
      } catch {
        return If
      }
    }
    const Xf = {};

    function of(ff, tf, If) {
      var bf, ef;
      const Lf = null == (bf = Xf[ff]) ? void 0 : bf[If];
      if (Lf) return Lf.call(tf);
      const nf = uf(ff),
        Ef = null == (ef = Object.getOwnPropertyDescriptor(nf, If)) ? void 0 : ef.get;
      return Ef ? ((Xf[ff] || (Xf[ff] = {}))[If] = Ef, Ef.call(tf)) : tf[If]
    }
    const Cf = {};

    function wf(ff, tf, If) {
      const bf = `${ff}.${String(If)}`;
      if (Cf[bf]) return Cf[bf].bind(tf);
      const ef = uf(ff)[If];
      return "function" !== typeof ef ? tf[If] : (Cf[bf] = ef, ef.bind(tf))
    }
    let Uf = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Uf = () => (new Date).getTime());
    const Jf = {
      ownerDocument: function(ff) {
        return of("Node", ff, "ownerDocument")
      },
      childNodes: function(ff) {
        return of("Node", ff, "childNodes")
      },
      parentNode: function(ff) {
        return of("Node", ff, "parentNode")
      },
      parentElement: function(ff) {
        return of("Node", ff, "parentElement")
      },
      textContent: function(ff) {
        return of("Node", ff, "textContent")
      },
      firstChild: function(ff) {
        return of("Node", ff, "firstChild")
      },
      lastChild: function(ff) {
        return of("Node", ff, "lastChild")
      },
      nextSibling: function(ff) {
        return of("Node", ff, "nextSibling")
      },
      previousSibling: function(ff) {
        return of("Node", ff, "previousSibling")
      },
      contains: function(ff, tf) {
        return wf("Node", ff, "contains")(tf)
      },
      getRootNode: function(ff) {
        return wf("Node", ff, "getRootNode")()
      },
      host: function(ff) {
        return ff && "host" in ff ? of("ShadowRoot", ff, "host") : null
      },
      styleSheets: function(ff) {
        return ff.styleSheets
      },
      shadowRoot: function(ff) {
        return ff && "shadowRoot" in ff ? of("Element", ff, "shadowRoot") : null
      },
      querySelector: function(ff, tf) {
        return of("Element", ff, "querySelector")(tf)
      },
      querySelectorAll: function(ff, tf) {
        return of("Element", ff, "querySelectorAll")(tf)
      },
      nowTimestamp: Uf,
      mutationObserverCtor: function() {
        return [uf("MutationObserver").constructor, zf.MutationObserver ?? (() => {})]
      },
      patch: function(ff, tf, If) {
        try {
          if (!(tf in ff)) return () => {};
          const bf = ff[tf],
            ef = If(bf);
          return "function" === typeof ef && (ef.prototype = ef.prototype || {}, Object.defineProperties(ef, {
            __rrweb_original__: {
              enumerable: !1,
              value: bf
            }
          })), ff[tf] = ef, () => {
            ff[tf] = bf
          }
        } catch {
          return () => {}
        }
      }
    };

    function rf(ff) {
      return ff.nodeType === ff.ELEMENT_NODE
    }

    function Tf(ff) {
      const tf = ff && "host" in ff && "mode" in ff && Jf.host(ff) || null;
      return Boolean(tf && "shadowRoot" in tf && Jf.shadowRoot(tf) === ff)
    }

    function Of(ff) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ff)
    }

    function kf(ff) {
      try {
        const If = ff.rules || ff.cssRules;
        if (!If) return null;
        let bf = ff.href;
        !bf && ff.ownerNode && (bf = ff.ownerNode.baseURI);
        const ef = Array.from(If, (ff => Kf(ff, bf))).join("");
        return (tf = ef).includes(" background-clip: text;") && !tf.includes(" -webkit-background-clip: text;") && (tf = tf.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), tf
      } catch (If) {
        return null
      }
      var tf
    }

    function Kf(ff, tf) {
      if (function(ff) {
          return "styleSheet" in ff
        }(ff)) {
        let tf;
        try {
          tf = kf(ff.styleSheet) || function(ff) {
            const {
              cssText: tf
            } = ff;
            if (tf.split('"').length < 3) return tf;
            const If = ["@import", `url(${JSON.stringify(ff.href)})`];
            return "" === ff.layerName ? If.push("layer") : ff.layerName && If.push(`layer(${ff.layerName})`), ff.supportsText && If.push(`supports(${ff.supportsText})`), ff.media.length && If.push(ff.media.mediaText), If.join(" ") + ";"
          }(ff)
        } catch (If) {
          tf = ff.cssText
        }
        return ff.styleSheet.href ? mf(tf, ff.styleSheet.href) : tf
      } {
        let If = ff.cssText;
        return function(ff) {
          return "selectorText" in ff
        }(ff) && ff.selectorText.includes(":") && (If = function(ff) {
          const tf = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ff.replace(tf, "$1\\$2")
        }(If)), tf ? mf(If, tf) : If
      }
    }
    class lf {
      constructor() {
        Ef(this, "idNodeMap", new Map), Ef(this, "nodeMetaMap", new WeakMap)
      }
      getId(ff) {
        var tf;
        if (!ff) return -1;
        return (null == (tf = this.getMeta(ff)) ? void 0 : tf.id) ?? -1
      }
      Ey(ff) {
        return this.idNodeMap.get(ff) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ff) {
        return this.nodeMetaMap.get(ff) || null
      }
      removeNodeFromMap(ff) {
        const tf = this.getId(ff);
        this.idNodeMap.delete(tf), ff.childNodes && ff.childNodes.forEach((ff => this.removeNodeFromMap(ff)))
      }
      has(ff) {
        return this.idNodeMap.has(ff)
      }
      hasNode(ff) {
        return this.nodeMetaMap.has(ff)
      }
      add(ff, tf) {
        const If = tf.id;
        this.idNodeMap.set(If, ff), this.nodeMetaMap.set(ff, tf)
      }
      replace(ff, tf) {
        const If = this.Ey(ff);
        if (If) {
          const ff = this.nodeMetaMap.get(If);
          ff && this.nodeMetaMap.set(tf, ff)
        }
        this.idNodeMap.set(ff, tf)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Bf() {
      return new lf
    }

    function Qf(ff) {
      let {
        element: tf,
        maskInputOptions: If,
        tagName: bf,
        type: ef,
        value: Lf,
        maskInputFn: nf
      } = ff, Ef = Lf || "";
      const af = ef && Yf(ef);
      return (If[bf.toLowerCase()] || af && If[af]) && (Ef = nf ? nf(Ef, tf) : "*".repeat(Ef.length)), Ef
    }

    function Yf(ff) {
      return ff.toLowerCase()
    }
    const Af = "__rrweb_original__";

    function Sf(ff) {
      const tf = ff.type;
      return ff.hasAttribute("data-rr-is-password") ? "password" : tf ? Yf(tf) : null
    }

    function Vf(ff, tf) {
      let If;
      try {
        If = new URL(ff, tf ?? window.location.href)
      } catch (ef) {
        return null
      }
      const bf = If.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == bf ? void 0 : bf[1]) ?? null
    }
    const jf = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Rf = /^(?:[a-z+]+:)?\/\//i,
      Pf = /^www\..*/i,
      yf = /^(data:)([^,]*),(.*)/i;

    function mf(ff, tf) {
      return (ff || "").replace(jf, ((ff, If, bf, ef, Lf, nf) => {
        const Ef = bf || Lf || nf,
          af = If || ef || "";
        if (!Ef) return ff;
        if (Rf.test(Ef) || Pf.test(Ef)) return `url(${af}${Ef}${af})`;
        if (yf.test(Ef)) return `url(${af}${Ef}${af})`;
        if ("/" === Ef[0]) return `url(${af}${function(ff){let tf="";return tf=ff.indexOf("//")>-1?ff.split("/").slice(0,3).join("/"):ff.split("/")[0],tf=tf.split("?")[0],tf}(tf)+Ef}${af})`;
        const df = Ef.split("#")[0],
          sf = Ef.substring(df.length),
          Df = tf.split("#")[0].split("/"),
          zf = df.split("/");
        Df.pop();
        for (const tf of zf) "." !== tf && (".." === tf ? Df.pop() : Df.push(tf));
        return `url(${af}${Df.join("/")}${sf}${af})`
      }))
    }
    const hf = "(?:/\\*[^*]*\\*/)|[\\s;]",
      vf = new RegExp(`${hf}|\\b(0)px?`, "g"),
      Nf = new RegExp(hf, "g");

    function Gf(ff) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ff.replace(Nf, "") : ff.replace(vf, "$1")
    }

    function Zf(ff, tf) {
      return function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = Array.from(tf.childNodes),
          ef = [];
        let Lf = 0;
        if (bf.length > 1 && ff && "string" === typeof ff) {
          let tf = Gf(ff, If);
          const nf = tf.length / ff.length;
          for (let Ef = 1; Ef < bf.length; Ef++)
            if (bf[Ef].textContent && "string" === typeof bf[Ef].textContent) {
              const af = Gf(bf[Ef].textContent, If),
                df = 100;
              let sf = 3;
              for (; sf < af.length && (af[sf].match(/[a-zA-Z0-9]/) || -1 !== af.indexOf(af.substring(0, sf), 1)); sf++);
              for (; sf < af.length; sf++) {
                let Df = af.substring(0, sf),
                  zf = tf.split(Df),
                  uf = -1;
                if (2 === zf.length) uf = zf[0].length;
                else if (zf.length > 2 && "" === zf[0] && "" !== bf[Ef - 1].textContent) uf = tf.indexOf(Df, 1);
                else if (1 === zf.length) {
                  if (Df = Df.substring(0, Df.length - 1), zf = tf.split(Df), zf.length <= 1) return ef.push(ff), ef;
                  sf = df + 1
                } else sf === af.length - 1 && (uf = tf.indexOf(Df));
                if (zf.length >= 2 && sf > df) {
                  const ff = bf[Ef - 1].textContent;
                  if (ff && "string" === typeof ff) {
                    const If = Gf(ff).length;
                    uf = tf.indexOf(Df, If)
                  } - 1 === uf && (uf = zf[0].length)
                }
                if (-1 !== uf) {
                  let Ef = Math.floor(uf / nf);
                  for (; Ef > 0 && Ef < ff.length;) {
                    if (Lf += 1, Lf > 50 * bf.length) return ef.push(ff), ef;
                    const af = Gf(ff.substring(0, Ef), If);
                    if (af.length === uf) {
                      ef.push(ff.substring(0, Ef)), ff = ff.substring(Ef), tf = tf.substring(uf);
                      break
                    }
                    af.length < uf ? Ef += Math.max(1, Math.floor((uf - af.length) / nf)) : Ef -= Math.max(1, Math.floor((af.length - uf) * nf))
                  }
                  break
                }
              }
            }
        }
        return ef.push(ff), ef
      }(ff, tf).join("/* rr_split */")
    }
    let xf = 1;
    const Mf = new RegExp("[^a-z0-9-_:]");

    function Wf() {
      return xf++
    }
    let qf, gf;
    const pf = /^[^ \t\n\r\u000c]+/,
      Ff = /^[, \t\n\r\u000c]+/;
    const Hf = new WeakMap;

    function ft(ff, tf) {
      return tf && "" !== tf.trim() ? It(ff, tf) : tf
    }

    function tt(ff) {
      return Boolean("svg" === ff.tagName || ff.ownerSVGElement)
    }

    function It(ff, tf) {
      let If = Hf.get(ff);
      if (If || (If = ff.createElement("a"), Hf.set(ff, If)), tf) {
        if (tf.startsWith("blob:") || tf.startsWith("data:")) return tf
      } else tf = "";
      return If.setAttribute("href", tf), If.href
    }

    function bt(ff, tf, If, bf) {
      return bf ? "src" === If || "href" === If && ("use" !== tf || "#" !== bf[0]) || "xlink:href" === If && "#" !== bf[0] || "background" === If && ["table", "td", "th"].includes(tf) ? ft(ff, bf) : "srcset" === If ? function(ff, tf) {
        if ("" === tf.trim()) return tf;
        let If = 0;

        function bf(ff) {
          let bf;
          const ef = ff.exec(tf.substring(If));
          return ef ? (bf = ef[0], If += bf.length, bf) : ""
        }
        const ef = [];
        for (; bf(Ff), !(If >= tf.length);) {
          let Lf = bf(pf);
          if ("," === Lf.slice(-1)) Lf = ft(ff, Lf.substring(0, Lf.length - 1)), ef.push(Lf);
          else {
            let bf = "";
            Lf = ft(ff, Lf);
            let nf = !1;
            for (;;) {
              const ff = tf.charAt(If);
              if ("" === ff) {
                ef.push((Lf + bf).trim());
                break
              }
              if (nf) ")" === ff && (nf = !1);
              else {
                if ("," === ff) {
                  If += 1, ef.push((Lf + bf).trim());
                  break
                }
                "(" === ff && (nf = !0)
              }
              bf += ff, If += 1
            }
          }
        }
        return ef.join(", ")
      }(ff, bf) : "style" === If ? mf(bf, It(ff)) : "object" === tf && "data" === If ? ft(ff, bf) : bf : bf
    }

    function et(ff, tf, If) {
      return ["video", "audio"].includes(ff) && "autoplay" === Yf(tf)
    }

    function Lt(ff, tf, If) {
      if (!ff) return !1;
      if (ff.nodeType !== ff.ELEMENT_NODE) return !!If && Lt(Jf.parentNode(ff), tf, If);
      for (let bf = ff.classList.length; bf--;) {
        const If = ff.classList[bf];
        if (tf.test(If)) return !0
      }
      return !!If && Lt(Jf.parentNode(ff), tf, If)
    }

    function nt(ff, tf, If, bf) {
      let ef;
      if (rf(ff)) {
        if (ef = ff, !Jf.childNodes(ef).length) return !1
      } else {
        if (null === Jf.parentElement(ff)) return !1;
        ef = Jf.parentElement(ff)
      }
      try {
        if ("string" === typeof tf) {
          if (bf) {
            if (ef.closest(`.${tf}`)) return !0
          } else if (ef.classList.contains(tf)) return !0
        } else if (Lt(ef, tf, bf)) return !0;
        if (If)
          if (bf) {
            if (ef.closest(If)) return !0
          } else if (ef.matches(If)) return !0
      } catch (Lf) {}
      return !1
    }

    function Et(ff, tf) {
      const {
        doc: If,
        mirror: bf,
        blockClass: ef,
        blockSelector: Lf,
        needsMask: nf,
        inlineStylesheet: Ef,
        maskInputOptions: df = {},
        maskTextFn: sf,
        maskInputFn: Df,
        dataURLOptions: zf = {},
        inlineImages: uf,
        recordCanvas: Xf,
        keepIframeSrcFn: of,
        newlyAddedElement: Cf = !1,
        cssCaptured: wf = !1
      } = tf, Uf = function(ff, tf) {
        if (!tf.hasNode(ff)) return;
        const If = tf.getId(ff);
        return 1 === If ? void 0 : If
      }(If, bf);
      switch (ff.nodeType) {
        case ff.DOCUMENT_NODE:
          return "CSS1Compat" !== ff.compatMode ? {
            type: af.Document,
            childNodes: [],
            compatMode: ff.compatMode
          } : {
            type: af.Document,
            childNodes: []
          };
        case ff.DOCUMENT_TYPE_NODE:
          return {
            type: af.DocumentType, name: ff.name, publicId: ff.publicId, systemId: ff.systemId, rootId: Uf
          };
        case ff.ELEMENT_NODE:
          return function(ff, tf) {
            const {
              doc: If,
              blockClass: bf,
              blockSelector: ef,
              inlineStylesheet: Lf,
              maskInputOptions: nf = {},
              maskInputFn: Ef,
              dataURLOptions: df = {},
              inlineImages: sf,
              recordCanvas: Df,
              keepIframeSrcFn: zf,
              newlyAddedElement: uf = !1,
              rootId: Xf
            } = tf, of = function(ff, tf, If) {
              try {
                if ("string" === typeof tf) {
                  if (ff.classList.contains(tf)) return !0
                } else
                  for (let If = ff.classList.length; If--;) {
                    const bf = ff.classList[If];
                    if (tf.test(bf)) return !0
                  }
                if (If) return ff.matches(If)
              } catch (bf) {}
              return !1
            }(ff, bf, ef), Cf = function(ff) {
              if (ff instanceof HTMLFormElement) return "form";
              const tf = Yf(ff.tagName);
              return Mf.test(tf) ? "div" : tf
            }(ff);
            let wf = {};
            const Uf = ff.attributes.length;
            for (let af = 0; af < Uf; af++) {
              const tf = ff.attributes[af];
              et(Cf, tf.name, tf.value) || (wf[tf.name] = bt(If, Cf, Yf(tf.name), tf.value))
            }
            if ("link" === Cf && Lf) {
              const tf = Array.from(If.styleSheets).find((tf => tf.href === ff.href));
              let bf = null;
              tf && (bf = kf(tf)), bf && (delete wf.rel, delete wf.href, wf._cssText = bf)
            }
            if ("style" === Cf && ff.sheet) {
              let tf = kf(ff.sheet);
              tf && (ff.childNodes.length > 1 && (tf = Zf(tf, ff)), wf._cssText = tf)
            }
            if (["input", "textarea", "select"].includes(Cf)) {
              const tf = ff.value,
                If = ff.checked;
              "radio" !== wf.type && "checkbox" !== wf.type && "submit" !== wf.type && "button" !== wf.type && tf ? wf.value = Qf({
                element: ff,
                type: Sf(ff),
                tagName: Cf,
                value: tf,
                maskInputOptions: nf,
                maskInputFn: Ef
              }) : If && (wf.checked = If)
            }
            "option" === Cf && (ff.selected && !nf.select ? wf.selected = !0 : delete wf.selected);
            "dialog" === Cf && ff.open && (wf.rr_open_mode = ff.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Cf && Df)
              if ("2d" === ff.__context)(function(ff) {
                const tf = ff.getContext("2d");
                if (!tf) return !0;
                for (let If = 0; If < ff.width; If += 50)
                  for (let bf = 0; bf < ff.height; bf += 50) {
                    const ef = tf.getImageData,
                      Lf = Af in ef ? ef[Af] : ef;
                    if (new Uint32Array(Lf.call(tf, If, bf, Math.min(50, ff.width - If), Math.min(50, ff.height - bf)).data.buffer).some((ff => 0 !== ff))) return !1
                  }
                return !0
              })(ff) || (wf.rr_dataURL = ff.toDataURL(df.type, df.quality));
              else if (!("__context" in ff)) {
              const tf = ff.toDataURL(df.type, df.quality),
                bf = If.createElement("canvas");
              bf.width = ff.width, bf.height = ff.height;
              tf !== bf.toDataURL(df.type, df.quality) && (wf.rr_dataURL = tf)
            }
            if ("img" === Cf && sf) {
              qf || (qf = If.createElement("canvas"), gf = qf.getContext("2d"));
              const tf = ff,
                bf = tf.currentSrc || tf.getAttribute("src") || "<unknown-src>",
                ef = tf.crossOrigin,
                Lf = () => {
                  tf.removeEventListener("load", Lf);
                  try {
                    qf.width = tf.naturalWidth, qf.height = tf.naturalHeight, gf.drawImage(tf, 0, 0), wf.rr_dataURL = qf.toDataURL(df.type, df.quality)
                  } catch (ff) {
                    if ("anonymous" !== tf.crossOrigin) return tf.crossOrigin = "anonymous", void(tf.complete && 0 !== tf.naturalWidth ? Lf() : tf.addEventListener("load", Lf));
                    console.warn(`Cannot inline img src=${bf}! Error: ${ff}`)
                  }
                  "anonymous" === tf.crossOrigin && (ef ? wf.crossOrigin = ef : tf.removeAttribute("crossorigin"))
                };
              tf.complete && 0 !== tf.naturalWidth ? Lf() : tf.addEventListener("load", Lf)
            }
            if (["audio", "video"].includes(Cf)) {
              const tf = wf;
              tf.rr_mediaState = ff.paused ? "paused" : "played", tf.rr_mediaCurrentTime = ff.currentTime, tf.rr_mediaPlaybackRate = ff.playbackRate, tf.rr_mediaMuted = ff.muted, tf.rr_mediaLoop = ff.loop, tf.rr_mediaVolume = ff.volume
            }
            uf || (ff.scrollLeft && (wf.rr_scrollLeft = ff.scrollLeft), ff.scrollTop && (wf.rr_scrollTop = ff.scrollTop));
            if (of) {
              const {
                width: tf,
                height: If
              } = ff.getBoundingClientRect();
              wf = {
                class: wf.class,
                rr_width: `${tf}px`,
                rr_height: `${If}px`
              }
            }
            "iframe" !== Cf || zf(wf.src) || (ff.contentDocument || (wf.rr_src = wf.src), delete wf.src);
            let Jf;
            try {
              customElements.get(Cf) && (Jf = !0)
            } catch (rf) {}
            return {
              type: af.Element,
              tagName: Cf,
              attributes: wf,
              childNodes: [],
              isSVG: tt(ff) || void 0,
              needBlock: of,
              rootId: Xf,
              isCustom: Jf
            }
          }(ff, {
            doc: If,
            blockClass: ef,
            blockSelector: Lf,
            inlineStylesheet: Ef,
            maskInputOptions: df,
            maskInputFn: Df,
            dataURLOptions: zf,
            inlineImages: uf,
            recordCanvas: Xf,
            keepIframeSrcFn: of,
            newlyAddedElement: Cf,
            rootId: Uf
          });
        case ff.TEXT_NODE:
          return function(ff, tf) {
            const {
              needsMask: If,
              maskTextFn: bf,
              rootId: ef,
              cssCaptured: Lf
            } = tf, nf = Jf.parentNode(ff), Ef = nf && nf.tagName;
            let df = "";
            const sf = "STYLE" === Ef || void 0,
              Df = "SCRIPT" === Ef || void 0;
            Df ? df = "SCRIPT_PLACEHOLDER" : Lf || (df = Jf.textContent(ff), sf && df && (df = mf(df, It(tf.doc))));
            !sf && !Df && df && If && (df = bf ? bf(df, Jf.parentElement(ff)) : df.replace(/[\S]/g, "*"));
            return {
              type: af.Text,
              textContent: df || "",
              rootId: ef
            }
          }(ff, {
            doc: If,
            needsMask: nf,
            maskTextFn: sf,
            rootId: Uf,
            cssCaptured: wf
          });
        case ff.CDATA_SECTION_NODE:
          return {
            type: af.CDATA, textContent: "", rootId: Uf
          };
        case ff.COMMENT_NODE:
          return {
            type: af.Comment, textContent: Jf.textContent(ff) || "", rootId: Uf
          };
        default:
          return !1
      }
    }

    function dt(ff) {
      return void 0 === ff || null === ff ? "" : ff.toLowerCase()
    }

    function ct(ff) {
      return !0 === ff || "all" === ff ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === ff,
        headMetaDescKeywords: "all" === ff,
        headTitleMutations: "all" === ff
      } : ff || {}
    }

    function st(ff, tf) {
      const {
        doc: If,
        mirror: bf,
        blockClass: ef,
        blockSelector: Lf,
        maskTextClass: nf,
        maskTextSelector: Ef,
        skipChild: df = !1,
        inlineStylesheet: sf = !0,
        maskInputOptions: Df = {},
        maskTextFn: zf,
        maskInputFn: uf,
        slimDOMOptions: Xf,
        dataURLOptions: of = {},
        inlineImages: Cf = !1,
        recordCanvas: wf = !1,
        onSerialize: Uf,
        onIframeLoad: kf,
        iframeLoadTimeout: Kf = 5e3,
        onStylesheetLoad: lf,
        stylesheetLoadTimeout: Bf = 5e3,
        keepIframeSrcFn: Qf = () => !1,
        newlyAddedElement: Yf = !1,
        cssCaptured: Af = !1
      } = tf;
      let {
        needsMask: Sf
      } = tf, {
        preserveWhiteSpace: jf = !0
      } = tf;
      if (!Sf) {
        Sf = nt(ff, nf, Ef, void 0 === Sf)
      }
      const Rf = Et(ff, {
        doc: If,
        mirror: bf,
        blockClass: ef,
        blockSelector: Lf,
        needsMask: Sf,
        inlineStylesheet: sf,
        maskInputOptions: Df,
        maskTextFn: zf,
        maskInputFn: uf,
        dataURLOptions: of,
        inlineImages: Cf,
        recordCanvas: wf,
        keepIframeSrcFn: Qf,
        newlyAddedElement: Yf,
        cssCaptured: Af
      });
      if (!Rf) return console.warn(ff, "not serialized"), null;
      let Pf;
      Pf = bf.hasNode(ff) ? bf.getId(ff) : function(ff, tf) {
        if (tf.comment && ff.type === af.Comment) return !0;
        if (ff.type === af.Element) {
          if (tf.script && ("script" === ff.tagName || "link" === ff.tagName && ("preload" === ff.attributes.rel && "script" === ff.attributes.as || "modulepreload" === ff.attributes.rel) || "link" === ff.tagName && "prefetch" === ff.attributes.rel && "string" === typeof ff.attributes.href && "js" === Vf(ff.attributes.href))) return !0;
          if (tf.headFavicon && ("link" === ff.tagName && "shortcut icon" === ff.attributes.rel || "meta" === ff.tagName && (dt(ff.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === dt(ff.attributes.name) || "icon" === dt(ff.attributes.rel) || "apple-touch-icon" === dt(ff.attributes.rel) || "shortcut icon" === dt(ff.attributes.rel)))) return !0;
          if ("meta" === ff.tagName) {
            if (tf.headMetaDescKeywords && dt(ff.attributes.name).match(/^description|keywords$/)) return !0;
            if (tf.headMetaSocial && (dt(ff.attributes.property).match(/^(og|twitter|fb):/) || dt(ff.attributes.name).match(/^(og|twitter):/) || "pinterest" === dt(ff.attributes.name))) return !0;
            if (tf.headMetaRobots && ("robots" === dt(ff.attributes.name) || "googlebot" === dt(ff.attributes.name) || "bingbot" === dt(ff.attributes.name))) return !0;
            if (tf.headMetaHttpEquiv && void 0 !== ff.attributes["http-equiv"]) return !0;
            if (tf.headMetaAuthorship && ("author" === dt(ff.attributes.name) || "generator" === dt(ff.attributes.name) || "framework" === dt(ff.attributes.name) || "publisher" === dt(ff.attributes.name) || "progid" === dt(ff.attributes.name) || dt(ff.attributes.property).match(/^article:/) || dt(ff.attributes.property).match(/^product:/))) return !0;
            if (tf.headMetaVerification && ("google-site-verification" === dt(ff.attributes.name) || "yandex-verification" === dt(ff.attributes.name) || "csrf-token" === dt(ff.attributes.name) || "p:domain_verify" === dt(ff.attributes.name) || "verify-v1" === dt(ff.attributes.name) || "verification" === dt(ff.attributes.name) || "shopify-checkout-api-token" === dt(ff.attributes.name))) return !0
          }
        }
        return !1
      }(Rf, Xf) || !jf && Rf.type === af.Text && !Rf.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Wf();
      const yf = Object.assign(Rf, {
        id: Pf
      });
      if (bf.add(ff, yf), -2 === Pf) return null;
      Uf && Uf(ff);
      let mf = !df;
      if (yf.type === af.Element) {
        mf = mf && !yf.needBlock, delete yf.needBlock;
        const tf = Jf.shadowRoot(ff);
        tf && Of(tf) && (yf.isShadowHost = !0)
      }
      if ((yf.type === af.Document || yf.type === af.Element) && mf) {
        Xf.headWhitespace && yf.type === af.Element && "head" === yf.tagName && (jf = !1);
        const tf = {
          doc: If,
          mirror: bf,
          blockClass: ef,
          blockSelector: Lf,
          needsMask: Sf,
          maskTextClass: nf,
          maskTextSelector: Ef,
          skipChild: df,
          inlineStylesheet: sf,
          maskInputOptions: Df,
          maskTextFn: zf,
          maskInputFn: uf,
          slimDOMOptions: Xf,
          dataURLOptions: of,
          inlineImages: Cf,
          recordCanvas: wf,
          preserveWhiteSpace: jf,
          onSerialize: Uf,
          onIframeLoad: kf,
          iframeLoadTimeout: Kf,
          onStylesheetLoad: lf,
          stylesheetLoadTimeout: Bf,
          keepIframeSrcFn: Qf,
          cssCaptured: !1
        };
        if (yf.type === af.Element && "textarea" === yf.tagName && void 0 !== yf.attributes.value);
        else {
          yf.type === af.Element && void 0 !== yf.attributes._cssText && "string" === typeof yf.attributes._cssText && (tf.cssCaptured = !0);
          for (const If of Array.from(Jf.childNodes(ff))) {
            const ff = st(If, tf);
            ff && yf.childNodes.push(ff)
          }
        }
        let Tf = null;
        if (rf(ff) && (Tf = Jf.shadowRoot(ff)))
          for (const ff of Array.from(Jf.childNodes(Tf))) {
            const If = st(ff, tf);
            If && (Of(Tf) && (If.isShadow = !0), yf.childNodes.push(If))
          }
      }
      const hf = Jf.parentNode(ff);
      return hf && Tf(hf) && Of(hf) && (yf.isShadow = !0), yf.type === af.Element && "iframe" === yf.tagName && function(ff, tf, If) {
        const bf = ff.contentWindow;
        if (!bf) return;
        let ef, Lf = !1;
        try {
          ef = bf.document.readyState
        } catch (Ef) {
          return
        }
        if ("complete" !== ef) {
          const bf = setTimeout((() => {
            Lf || (tf(), Lf = !0)
          }), If);
          return void ff.addEventListener("load", (() => {
            clearTimeout(bf), Lf = !0, tf()
          }))
        }
        const nf = "about:blank";
        if (bf.location.href !== nf || ff.src === nf || "" === ff.src) return setTimeout(tf, 0), ff.addEventListener("load", tf);
        ff.addEventListener("load", tf)
      }(ff, (() => {
        const tf = ff.contentDocument;
        if (tf && kf) {
          const If = st(tf, {
            doc: tf,
            mirror: bf,
            blockClass: ef,
            blockSelector: Lf,
            needsMask: Sf,
            maskTextClass: nf,
            maskTextSelector: Ef,
            skipChild: !1,
            inlineStylesheet: sf,
            maskInputOptions: Df,
            maskTextFn: zf,
            maskInputFn: uf,
            slimDOMOptions: Xf,
            dataURLOptions: of,
            inlineImages: Cf,
            recordCanvas: wf,
            preserveWhiteSpace: jf,
            onSerialize: Uf,
            onIframeLoad: kf,
            iframeLoadTimeout: Kf,
            onStylesheetLoad: lf,
            stylesheetLoadTimeout: Bf,
            keepIframeSrcFn: Qf
          });
          If && kf(ff, If)
        }
      }), Kf), yf.type === af.Element && "link" === yf.tagName && "string" === typeof yf.attributes.rel && ("stylesheet" === yf.attributes.rel || "preload" === yf.attributes.rel && "string" === typeof yf.attributes.href && "css" === Vf(yf.attributes.href)) && function(ff, tf, If) {
        let bf, ef = !1;
        try {
          bf = ff.sheet
        } catch (nf) {
          return
        }
        if (bf) return;
        const Lf = setTimeout((() => {
          ef || (tf(), ef = !0)
        }), If);
        ff.addEventListener("load", (() => {
          clearTimeout(Lf), ef = !0, tf()
        }))
      }(ff, (() => {
        if (lf) {
          const tf = st(ff, {
            doc: If,
            mirror: bf,
            blockClass: ef,
            blockSelector: Lf,
            needsMask: Sf,
            maskTextClass: nf,
            maskTextSelector: Ef,
            skipChild: !1,
            inlineStylesheet: sf,
            maskInputOptions: Df,
            maskTextFn: zf,
            maskInputFn: uf,
            slimDOMOptions: Xf,
            dataURLOptions: of,
            inlineImages: Cf,
            recordCanvas: wf,
            preserveWhiteSpace: jf,
            onSerialize: Uf,
            onIframeLoad: kf,
            iframeLoadTimeout: Kf,
            onStylesheetLoad: lf,
            stylesheetLoadTimeout: Bf,
            keepIframeSrcFn: Qf
          });
          tf && lf(ff, tf)
        }
      }), Bf), yf
    }
    const Dt = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      zt = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ff) {
            ff.params.match(Dt) && (ff.params = ff.params.replace(Dt, "$1-$2"))
          }
        })
      },
      ut = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ff = [];
          return {
            Rule: function(tf) {
              -1 === ff.indexOf(tf) && (ff.push(tf), tf.selectors.forEach((function(ff) {
                ff.includes(":hover") && (tf.selector += ",\n" + ff.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Xt(ff) {
      return ff && ff.__esModule && Object.prototype.hasOwnProperty.call(ff, "default") ? ff.default : ff
    }

    function ot(ff) {
      if (ff.__esModule) return ff;
      var tf = ff.default;
      if ("function" == typeof tf) {
        var If = function ff() {
          return this instanceof ff ? Reflect.construct(tf, arguments, this.constructor) : tf.apply(this, arguments)
        };
        If.prototype = tf.prototype
      } else If = {};
      return Object.defineProperty(If, "__esModule", {
        value: !0
      }), Object.keys(ff).forEach((function(tf) {
        var bf = Object.getOwnPropertyDescriptor(ff, tf);
        Object.defineProperty(If, tf, bf.get ? bf : {
          enumerable: !0,
          get: function() {
            return ff[tf]
          }
        })
      })), If
    }
    var Ct, wt = {
      exports: {}
    };

    function Ut() {
      if (Ct) return wt.exports;
      Ct = 1;
      var ff = String,
        tf = function() {
          return {
            isColorSupported: !1,
            reset: ff,
            bold: ff,
            dim: ff,
            italic: ff,
            underline: ff,
            inverse: ff,
            hidden: ff,
            strikethrough: ff,
            black: ff,
            red: ff,
            green: ff,
            yellow: ff,
            blue: ff,
            magenta: ff,
            cyan: ff,
            white: ff,
            gray: ff,
            bgBlack: ff,
            bgRed: ff,
            bgGreen: ff,
            bgYellow: ff,
            bgBlue: ff,
            bgMagenta: ff,
            bgCyan: ff,
            bgWhite: ff
          }
        };
      return wt.exports = tf(), wt.exports.createColors = tf, wt.exports
    }
    const Jt = ot(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var rt, Tt;

    function Ot() {
      if (Tt) return rt;
      Tt = 1;
      let ff = Ut(),
        tf = Jt;
      class If extends Error {
        constructor(ff, tf, bf, ef, Lf, nf) {
          super(ff), this.name = "CssSyntaxError", this.reason = ff, Lf && (this.file = Lf), ef && (this.source = ef), nf && (this.plugin = nf), "undefined" !== typeof tf && "undefined" !== typeof bf && ("number" === typeof tf ? (this.line = tf, this.column = bf) : (this.line = tf.line, this.column = tf.column, this.endLine = bf.line, this.endColumn = bf.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, If)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(If) {
          if (!this.source) return "";
          let bf = this.source;
          null == If && (If = ff.isColorSupported), tf && If && (bf = tf(bf));
          let ef, Lf, nf = bf.split(/\r?\n/),
            Ef = Math.max(this.line - 3, 0),
            af = Math.min(this.line + 2, nf.length),
            df = String(af).length;
          if (If) {
            let {
              bold: tf,
              gray: If,
              red: bf
            } = ff.createColors(!0);
            ef = ff => tf(bf(ff)), Lf = ff => If(ff)
          } else ef = Lf = ff => ff;
          return nf.slice(Ef, af).map(((ff, tf) => {
            let If = Ef + 1 + tf,
              bf = " " + (" " + If).slice(-df) + " | ";
            if (If === this.line) {
              let tf = Lf(bf.replace(/\d/g, " ")) + ff.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ef(">") + Lf(bf) + ff + "\n " + tf + ef("^")
            }
            return " " + Lf(bf) + ff
          })).join("\n")
        }
        toString() {
          let ff = this.showSourceCode();
          return ff && (ff = "\n\n" + ff + "\n"), this.name + ": " + this.message + ff
        }
      }
      return rt = If, If.default = If, rt
    }
    var kt, Kt, lt, Bt, Qt, Yt, At, St, Vt, jt, Rt, Pt, yt, mt, ht, vt, Nt, Gt, Zt, xt, it, Mt, Wt, qt, gt, pt, Ft, Ht, fI, tI, II, bI, eI, LI, nI, EI, aI, dI, cI, sI, DI, zI, uI, XI, oI, CI, wI, UI, JI, rI, TI, OI, kI, KI = {};

    function lI() {
      return kt || (kt = 1, KI.isClean = Symbol("isClean"), KI.my = Symbol("my")), KI
    }

    function BI() {
      if (lt) return Kt;
      lt = 1;
      const ff = {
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
      class tf {
        constructor(ff) {
          this.builder = ff
        }
        atrule(ff, tf) {
          let If = "@" + ff.name,
            bf = ff.params ? this.rawValue(ff, "params") : "";
          if ("undefined" !== typeof ff.raws.afterName ? If += ff.raws.afterName : bf && (If += " "), ff.nodes) this.block(ff, If + bf);
          else {
            let ef = (ff.raws.between || "") + (tf ? ";" : "");
            this.builder(If + bf + ef, ff)
          }
        }
        beforeAfter(ff, tf) {
          let If;
          If = "decl" === ff.type ? this.raw(ff, null, "beforeDecl") : "comment" === ff.type ? this.raw(ff, null, "beforeComment") : "before" === tf ? this.raw(ff, null, "beforeRule") : this.raw(ff, null, "beforeClose");
          let bf = ff.parent,
            ef = 0;
          for (; bf && "root" !== bf.type;) ef += 1, bf = bf.parent;
          if (If.includes("\n")) {
            let tf = this.raw(ff, null, "indent");
            if (tf.length)
              for (let ff = 0; ff < ef; ff++) If += tf
          }
          return If
        }
        block(ff, tf) {
          let If, bf = this.raw(ff, "between", "beforeOpen");
          this.builder(tf + bf + "{", ff, "start"), ff.nodes && ff.nodes.length ? (this.body(ff), If = this.raw(ff, "after")) : If = this.raw(ff, "after", "emptyBody"), If && this.builder(If), this.builder("}", ff, "end")
        }
        body(ff) {
          let tf = ff.nodes.length - 1;
          for (; tf > 0 && "comment" === ff.nodes[tf].type;) tf -= 1;
          let If = this.raw(ff, "semicolon");
          for (let bf = 0; bf < ff.nodes.length; bf++) {
            let ef = ff.nodes[bf],
              Lf = this.raw(ef, "before");
            Lf && this.builder(Lf), this.stringify(ef, tf !== bf || If)
          }
        }
        comment(ff) {
          let tf = this.raw(ff, "left", "commentLeft"),
            If = this.raw(ff, "right", "commentRight");
          this.builder("/*" + tf + ff.text + If + "*/", ff)
        }
        decl(ff, tf) {
          let If = this.raw(ff, "between", "colon"),
            bf = ff.prop + If + this.rawValue(ff, "value");
          ff.important && (bf += ff.raws.important || " !important"), tf && (bf += ";"), this.builder(bf, ff)
        }
        document(ff) {
          this.body(ff)
        }
        raw(tf, If, bf) {
          let ef;
          if (bf || (bf = If), If && (ef = tf.raws[If], "undefined" !== typeof ef)) return ef;
          let Lf = tf.parent;
          if ("before" === bf) {
            if (!Lf || "root" === Lf.type && Lf.first === tf) return "";
            if (Lf && "document" === Lf.type) return ""
          }
          if (!Lf) return ff[bf];
          let nf = tf.root();
          if (nf.rawCache || (nf.rawCache = {}), "undefined" !== typeof nf.rawCache[bf]) return nf.rawCache[bf];
          if ("before" === bf || "after" === bf) return this.beforeAfter(tf, bf);
          {
            let ff = "raw" + ((Ef = bf)[0].toUpperCase() + Ef.slice(1));
            this[ff] ? ef = this[ff](nf, tf) : nf.walk((ff => {
              if (ef = ff.raws[If], "undefined" !== typeof ef) return !1
            }))
          }
          var Ef;
          return "undefined" === typeof ef && (ef = ff[bf]), nf.rawCache[bf] = ef, ef
        }
        rawBeforeClose(ff) {
          let tf;
          return ff.walk((ff => {
            if (ff.nodes && ff.nodes.length > 0 && "undefined" !== typeof ff.raws.after) return tf = ff.raws.after, tf.includes("\n") && (tf = tf.replace(/[^\n]+$/, "")), !1
          })), tf && (tf = tf.replace(/\S/g, "")), tf
        }
        rawBeforeComment(ff, tf) {
          let If;
          return ff.walkComments((ff => {
            if ("undefined" !== typeof ff.raws.before) return If = ff.raws.before, If.includes("\n") && (If = If.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof If ? If = this.raw(tf, null, "beforeDecl") : If && (If = If.replace(/\S/g, "")), If
        }
        rawBeforeDecl(ff, tf) {
          let If;
          return ff.walkDecls((ff => {
            if ("undefined" !== typeof ff.raws.before) return If = ff.raws.before, If.includes("\n") && (If = If.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof If ? If = this.raw(tf, null, "beforeRule") : If && (If = If.replace(/\S/g, "")), If
        }
        rawBeforeOpen(ff) {
          let tf;
          return ff.walk((ff => {
            if ("decl" !== ff.type && (tf = ff.raws.between, "undefined" !== typeof tf)) return !1
          })), tf
        }
        rawBeforeRule(ff) {
          let tf;
          return ff.walk((If => {
            if (If.nodes && (If.parent !== ff || ff.first !== If) && "undefined" !== typeof If.raws.before) return tf = If.raws.before, tf.includes("\n") && (tf = tf.replace(/[^\n]+$/, "")), !1
          })), tf && (tf = tf.replace(/\S/g, "")), tf
        }
        rawColon(ff) {
          let tf;
          return ff.walkDecls((ff => {
            if ("undefined" !== typeof ff.raws.between) return tf = ff.raws.between.replace(/[^\s:]/g, ""), !1
          })), tf
        }
        rawEmptyBody(ff) {
          let tf;
          return ff.walk((ff => {
            if (ff.nodes && 0 === ff.nodes.length && (tf = ff.raws.after, "undefined" !== typeof tf)) return !1
          })), tf
        }
        rawIndent(ff) {
          if (ff.raws.indent) return ff.raws.indent;
          let tf;
          return ff.walk((If => {
            let bf = If.parent;
            if (bf && bf !== ff && bf.parent && bf.parent === ff && "undefined" !== typeof If.raws.before) {
              let ff = If.raws.before.split("\n");
              return tf = ff[ff.length - 1], tf = tf.replace(/\S/g, ""), !1
            }
          })), tf
        }
        rawSemicolon(ff) {
          let tf;
          return ff.walk((ff => {
            if (ff.nodes && ff.nodes.length && "decl" === ff.last.type && (tf = ff.raws.semicolon, "undefined" !== typeof tf)) return !1
          })), tf
        }
        rawValue(ff, tf) {
          let If = ff[tf],
            bf = ff.raws[tf];
          return bf && bf.value === If ? bf.raw : If
        }
        root(ff) {
          this.body(ff), ff.raws.after && this.builder(ff.raws.after)
        }
        rule(ff) {
          this.block(ff, this.rawValue(ff, "selector")), ff.raws.ownSemicolon && this.builder(ff.raws.ownSemicolon, ff, "end")
        }
        stringify(ff, tf) {
          if (!this[ff.type]) throw new Error("Unknown AST node type " + ff.type + ". Maybe you need to change PostCSS stringifier.");
          this[ff.type](ff, tf)
        }
      }
      return Kt = tf, tf.default = tf, Kt
    }

    function QI() {
      if (Qt) return Bt;
      Qt = 1;
      let ff = BI();

      function tf(tf, If) {
        new ff(If).stringify(tf)
      }
      return Bt = tf, tf.default = tf, Bt
    }

    function YI() {
      if (At) return Yt;
      At = 1;
      let {
        isClean: ff,
        my: tf
      } = lI(), If = Ot(), bf = BI(), ef = QI();

      function Lf(ff, tf) {
        let If = new ff.constructor;
        for (let bf in ff) {
          if (!Object.prototype.hasOwnProperty.call(ff, bf)) continue;
          if ("proxyCache" === bf) continue;
          let ef = ff[bf],
            nf = typeof ef;
          "parent" === bf && "object" === nf ? tf && (If[bf] = tf) : "source" === bf ? If[bf] = ef : Array.isArray(ef) ? If[bf] = ef.map((ff => Lf(ff, If))) : ("object" === nf && null !== ef && (ef = Lf(ef)), If[bf] = ef)
        }
        return If
      }
      class nf {
        constructor() {
          let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ff] = !1, this[tf] = !0;
          for (let ff in If)
            if ("nodes" === ff) {
              this.nodes = [];
              for (let tf of If[ff]) "function" === typeof tf.clone ? this.append(tf.clone()) : this.append(tf)
            } else this[ff] = If[ff]
        }
        addToError(ff) {
          if (ff.postcssNode = this, ff.stack && this.source && /\n\s{4}at /.test(ff.stack)) {
            let tf = this.source;
            ff.stack = ff.stack.replace(/\n\s{4}at /, `$&${tf.input.from}:${tf.start.line}:${tf.start.column}$&`)
          }
          return ff
        }
        after(ff) {
          return this.parent.insertAfter(this, ff), this
        }
        assign() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let tf in ff) this[tf] = ff[tf];
          return this
        }
        before(ff) {
          return this.parent.insertBefore(this, ff), this
        }
        cleanRaws(ff) {
          delete this.raws.before, delete this.raws.after, ff || delete this.raws.between
        }
        clone() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tf = Lf(this);
          for (let If in ff) tf[If] = ff[If];
          return tf
        }
        cloneAfter() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tf = this.clone(ff);
          return this.parent.insertAfter(this, tf), tf
        }
        cloneBefore() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tf = this.clone(ff);
          return this.parent.insertBefore(this, tf), tf
        }
        error(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: If,
              start: bf
            } = this.rangeBy(tf);
            return this.source.input.error(ff, {
              column: bf.column,
              line: bf.line
            }, {
              column: If.column,
              line: If.line
            }, tf)
          }
          return new If(ff)
        }
        getProxyProcessor() {
          return {
            get: (ff, tf) => "proxyOf" === tf ? ff : "root" === tf ? () => ff.root().toProxy() : ff[tf],
            set: (ff, tf, If) => (ff[tf] === If || (ff[tf] = If, "prop" !== tf && "value" !== tf && "name" !== tf && "params" !== tf && "important" !== tf && "text" !== tf || ff.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ff]) {
            this[ff] = !1;
            let tf = this;
            for (; tf = tf.parent;) tf[ff] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ff = this.parent.index(this);
          return this.parent.nodes[ff + 1]
        }
        positionBy(ff, tf) {
          let If = this.source.start;
          if (ff.index) If = this.positionInside(ff.index, tf);
          else if (ff.word) {
            let bf = (tf = this.toString()).indexOf(ff.word); - 1 !== bf && (If = this.positionInside(bf, tf))
          }
          return If
        }
        positionInside(ff, tf) {
          let If = tf || this.toString(),
            bf = this.source.start.column,
            ef = this.source.start.line;
          for (let Lf = 0; Lf < ff; Lf++) "\n" === If[Lf] ? (bf = 1, ef += 1) : bf += 1;
          return {
            column: bf,
            line: ef
          }
        }
        prev() {
          if (!this.parent) return;
          let ff = this.parent.index(this);
          return this.parent.nodes[ff - 1]
        }
        rangeBy(ff) {
          let tf = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            If = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: tf.column + 1,
              line: tf.line
            };
          if (ff.word) {
            let bf = this.toString(),
              ef = bf.indexOf(ff.word); - 1 !== ef && (tf = this.positionInside(ef, bf), If = this.positionInside(ef + ff.word.length, bf))
          } else ff.start ? tf = {
            column: ff.start.column,
            line: ff.start.line
          } : ff.index && (tf = this.positionInside(ff.index)), ff.end ? If = {
            column: ff.end.column,
            line: ff.end.line
          } : "number" === typeof ff.endIndex ? If = this.positionInside(ff.endIndex) : ff.index && (If = this.positionInside(ff.index + 1));
          return (If.line < tf.line || If.line === tf.line && If.column <= tf.column) && (If = {
            column: tf.column + 1,
            line: tf.line
          }), {
            end: If,
            start: tf
          }
        }
        raw(ff, tf) {
          return (new bf).raw(this, ff, tf)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let bf = this,
              ef = !1;
            for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
            for (let ff of tf) ff === this ? ef = !0 : ef ? (this.parent.insertAfter(bf, ff), bf = ff) : this.parent.insertBefore(bf, ff);
            ef || this.remove()
          }
          return this
        }
        root() {
          let ff = this;
          for (; ff.parent && "document" !== ff.parent.type;) ff = ff.parent;
          return ff
        }
        toJSON(ff, tf) {
          let If = {},
            bf = null == tf;
          tf = tf || new Map;
          let ef = 0;
          for (let Lf in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Lf)) continue;
            if ("parent" === Lf || "proxyCache" === Lf) continue;
            let ff = this[Lf];
            if (Array.isArray(ff)) If[Lf] = ff.map((ff => "object" === typeof ff && ff.toJSON ? ff.toJSON(null, tf) : ff));
            else if ("object" === typeof ff && ff.toJSON) If[Lf] = ff.toJSON(null, tf);
            else if ("source" === Lf) {
              let bf = tf.get(ff.input);
              null == bf && (bf = ef, tf.set(ff.input, ef), ef++), If[Lf] = {
                end: ff.end,
                inputId: bf,
                start: ff.start
              }
            } else If[Lf] = ff
          }
          return bf && (If.inputs = [...tf.keys()].map((ff => ff.toJSON()))), If
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ef;
          ff.stringify && (ff = ff.stringify);
          let tf = "";
          return ff(this, (ff => {
            tf += ff
          })), tf
        }
        warn(ff, tf, If) {
          let bf = {
            node: this
          };
          for (let ef in If) bf[ef] = If[ef];
          return ff.warn(tf, bf)
        }
        get proxyOf() {
          return this
        }
      }
      return Yt = nf, nf.default = nf, Yt
    }

    function AI() {
      if (Vt) return St;
      Vt = 1;
      let ff = YI();
      class tf extends ff {
        constructor(ff) {
          ff && "undefined" !== typeof ff.value && "string" !== typeof ff.value && (ff = {
            ...ff,
            value: String(ff.value)
          }), super(ff), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return St = tf, tf.default = tf, St
    }

    function SI() {
      if (Rt) return jt;
      Rt = 1;
      return jt = {
        nanoid: function() {
          let ff = "",
            tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; tf--;) ff += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ff
        },
        customAlphabet: function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let If = "",
              bf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tf;
            for (; bf--;) If += ff[Math.random() * ff.length | 0];
            return If
          }
        }
      }, jt
    }

    function VI() {
      if (yt) return Pt;
      yt = 1;
      let {
        SourceMapConsumer: ff,
        SourceMapGenerator: tf
      } = Jt, {
        existsSync: If,
        readFileSync: bf
      } = Jt, {
        dirname: ef,
        join: Lf
      } = Jt;
      class nf {
        constructor(ff, tf) {
          if (!1 === tf.map) return;
          this.loadAnnotation(ff), this.inline = this.startWith(this.annotation, "data:");
          let If = tf.map ? tf.map.prev : void 0,
            bf = this.loadMap(tf.from, If);
          !this.mapFile && tf.from && (this.mapFile = tf.from), this.mapFile && (this.root = ef(this.mapFile)), bf && (this.text = bf)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ff(this.text)), this.consumerCache
        }
        decodeInline(ff) {
          if (/^data:application\/json;charset=utf-?8,/.test(ff) || /^data:application\/json,/.test(ff)) return decodeURIComponent(ff.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ff) || /^data:application\/json;base64,/.test(ff)) return tf = ff.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(tf, "base64").toString() : window.atob(tf);
          var tf;
          let If = ff.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + If)
        }
        getAnnotationURL(ff) {
          return ff.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ff) {
          return "object" === typeof ff && ("string" === typeof ff.mappings || "string" === typeof ff._mappings || Array.isArray(ff.sections))
        }
        loadAnnotation(ff) {
          let tf = ff.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!tf) return;
          let If = ff.lastIndexOf(tf.pop()),
            bf = ff.indexOf("*/", If);
          If > -1 && bf > -1 && (this.annotation = this.getAnnotationURL(ff.substring(If, bf)))
        }
        loadFile(ff) {
          if (this.root = ef(ff), If(ff)) return this.mapFile = ff, bf(ff, "utf-8").toString().trim()
        }
        loadMap(If, bf) {
          if (!1 === bf) return !1;
          if (bf) {
            if ("string" === typeof bf) return bf;
            if ("function" !== typeof bf) {
              if (bf instanceof ff) return tf.fromSourceMap(bf).toString();
              if (bf instanceof tf) return bf.toString();
              if (this.isMap(bf)) return JSON.stringify(bf);
              throw new Error("Unsupported previous source map format: " + bf.toString())
            } {
              let ff = bf(If);
              if (ff) {
                let tf = this.loadFile(ff);
                if (!tf) throw new Error("Unable to load previous source map: " + ff.toString());
                return tf
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ff = this.annotation;
              return If && (ff = Lf(ef(If), ff)), this.loadFile(ff)
            }
          }
        }
        startWith(ff, tf) {
          return !!ff && ff.substr(0, tf.length) === tf
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Pt = nf, nf.default = nf, Pt
    }

    function jI() {
      if (ht) return mt;
      ht = 1;
      let {
        SourceMapConsumer: ff,
        SourceMapGenerator: tf
      } = Jt, {
        fileURLToPath: If,
        pathToFileURL: bf
      } = Jt, {
        isAbsolute: ef,
        resolve: Lf
      } = Jt, {
        nanoid: nf
      } = SI(), Ef = Jt, af = Ot(), df = VI(), sf = Symbol("fromOffsetCache"), Df = Boolean(ff && tf), zf = Boolean(Lf && ef);
      class uf {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ff || "undefined" === typeof ff || "object" === typeof ff && !ff.toString) throw new Error(`PostCSS received ${ff} instead of CSS string`);
          if (this.css = ff.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, tf.from && (!zf || /^\w+:\/\//.test(tf.from) || ef(tf.from) ? this.file = tf.from : this.file = Lf(tf.from)), zf && Df) {
            let ff = new df(this.css, tf);
            if (ff.text) {
              this.map = ff;
              let tf = ff.consumer().file;
              !this.file && tf && (this.file = this.mapResolve(tf))
            }
          }
          this.file || (this.id = "<input css " + nf(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ff, tf, If) {
          let ef, Lf, nf, Ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (tf && "object" === typeof tf) {
            let ff = tf,
              bf = If;
            if ("number" === typeof ff.offset) {
              let bf = this.fromOffset(ff.offset);
              tf = bf.line, If = bf.col
            } else tf = ff.line, If = ff.column;
            if ("number" === typeof bf.offset) {
              let ff = this.fromOffset(bf.offset);
              Lf = ff.line, nf = ff.col
            } else Lf = bf.line, nf = bf.column
          } else if (!If) {
            let ff = this.fromOffset(tf);
            tf = ff.line, If = ff.col
          }
          let df = this.origin(tf, If, Lf, nf);
          return ef = df ? new af(ff, void 0 === df.endLine ? df.line : {
            column: df.column,
            line: df.line
          }, void 0 === df.endLine ? df.column : {
            column: df.endColumn,
            line: df.endLine
          }, df.source, df.file, Ef.plugin) : new af(ff, void 0 === Lf ? tf : {
            column: If,
            line: tf
          }, void 0 === Lf ? If : {
            column: nf,
            line: Lf
          }, this.css, this.file, Ef.plugin), ef.input = {
            column: If,
            endColumn: nf,
            endLine: Lf,
            line: tf,
            source: this.css
          }, this.file && (bf && (ef.input.url = bf(this.file).toString()), ef.input.file = this.file), ef
        }
        fromOffset(ff) {
          let tf, If;
          if (this[sf]) If = this[sf];
          else {
            let ff = this.css.split("\n");
            If = new Array(ff.length);
            let tf = 0;
            for (let bf = 0, ef = ff.length; bf < ef; bf++) If[bf] = tf, tf += ff[bf].length + 1;
            this[sf] = If
          }
          tf = If[If.length - 1];
          let bf = 0;
          if (ff >= tf) bf = If.length - 1;
          else {
            let tf, ef = If.length - 2;
            for (; bf < ef;)
              if (tf = bf + (ef - bf >> 1), ff < If[tf]) ef = tf - 1;
              else {
                if (!(ff >= If[tf + 1])) {
                  bf = tf;
                  break
                }
                bf = tf + 1
              }
          }
          return {
            col: ff - If[bf] + 1,
            line: bf + 1
          }
        }
        mapResolve(ff) {
          return /^\w+:\/\//.test(ff) ? ff : Lf(this.map.consumer().sourceRoot || this.map.root || ".", ff)
        }
        origin(ff, tf, Lf, nf) {
          if (!this.map) return !1;
          let Ef, af, df = this.map.consumer(),
            sf = df.originalPositionFor({
              column: tf,
              line: ff
            });
          if (!sf.source) return !1;
          "number" === typeof Lf && (Ef = df.originalPositionFor({
            column: nf,
            line: Lf
          })), af = ef(sf.source) ? bf(sf.source) : new URL(sf.source, this.map.consumer().sourceRoot || bf(this.map.mapFile));
          let Df = {
            column: sf.column,
            endColumn: Ef && Ef.column,
            endLine: Ef && Ef.line,
            line: sf.line,
            url: af.toString()
          };
          if ("file:" === af.protocol) {
            if (!If) throw new Error("file: protocol is not available in this PostCSS build");
            Df.file = If(af)
          }
          let zf = df.sourceContentFor(sf.source);
          return zf && (Df.source = zf), Df
        }
        toJSON() {
          let ff = {};
          for (let tf of ["hasBOM", "css", "file", "id"]) null != this[tf] && (ff[tf] = this[tf]);
          return this.map && (ff.map = {
            ...this.map
          }, ff.map.consumerCache && (ff.map.consumerCache = void 0)), ff
        }
        get from() {
          return this.file || this.id
        }
      }
      return mt = uf, uf.default = uf, Ef && Ef.registerInput && Ef.registerInput(uf), mt
    }

    function RI() {
      if (Nt) return vt;
      Nt = 1;
      let {
        SourceMapConsumer: ff,
        SourceMapGenerator: tf
      } = Jt, {
        dirname: If,
        relative: bf,
        resolve: ef,
        sep: Lf
      } = Jt, {
        pathToFileURL: nf
      } = Jt, Ef = jI(), af = Boolean(ff && tf), df = Boolean(If && ef && bf && Lf);
      return vt = class {
        constructor(ff, tf, If, bf) {
          this.stringify = ff, this.mapOpts = If.map || {}, this.root = tf, this.opts = If, this.css = bf, this.originalCSS = bf, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ff;
          ff = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let tf = "\n";
          this.css.includes("\r\n") && (tf = "\r\n"), this.css += tf + "/*# sourceMappingURL=" + ff + " */"
        }
        applyPrevMaps() {
          for (let tf of this.previous()) {
            let bf, ef = this.toUrl(this.path(tf.file)),
              Lf = tf.root || If(tf.file);
            !1 === this.mapOpts.sourcesContent ? (bf = new ff(tf.text), bf.sourcesContent && (bf.sourcesContent = null)) : bf = tf.consumer(), this.map.applySourceMap(bf, ef, this.toUrl(this.path(Lf)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ff;
              for (let tf = this.root.nodes.length - 1; tf >= 0; tf--) ff = this.root.nodes[tf], "comment" === ff.type && 0 === ff.text.indexOf("# sourceMappingURL=") && this.root.removeChild(tf)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), df && af && this.isMap()) return this.generateMap();
          {
            let ff = "";
            return this.stringify(this.root, (tf => {
              ff += tf
            })), [ff]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ff = this.previous()[0].consumer();
            ff.file = this.outputFile(), this.map = tf.fromSourceMap(ff, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new tf({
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
          this.css = "", this.map = new tf({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ff, If, bf = 1,
            ef = 1,
            Lf = "<no source>",
            nf = {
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
          this.stringify(this.root, ((tf, Ef, af) => {
            if (this.css += tf, Ef && "end" !== af && (nf.generated.line = bf, nf.generated.column = ef - 1, Ef.source && Ef.source.start ? (nf.source = this.sourcePath(Ef), nf.original.line = Ef.source.start.line, nf.original.column = Ef.source.start.column - 1, this.map.addMapping(nf)) : (nf.source = Lf, nf.original.line = 1, nf.original.column = 0, this.map.addMapping(nf))), ff = tf.match(/\n/g), ff ? (bf += ff.length, If = tf.lastIndexOf("\n"), ef = tf.length - If) : ef += tf.length, Ef && "start" !== af) {
              let ff = Ef.parent || {
                raws: {}
              };
              ("decl" === Ef.type || "atrule" === Ef.type && !Ef.nodes) && Ef === ff.last && !ff.raws.semicolon || (Ef.source && Ef.source.end ? (nf.source = this.sourcePath(Ef), nf.original.line = Ef.source.end.line, nf.original.column = Ef.source.end.column - 1, nf.generated.line = bf, nf.generated.column = ef - 2, this.map.addMapping(nf)) : (nf.source = Lf, nf.original.line = 1, nf.original.column = 0, nf.generated.line = bf, nf.generated.column = ef - 1, this.map.addMapping(nf)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ff => ff.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ff = this.mapOpts.annotation;
          return ("undefined" === typeof ff || !0 === ff) && (!this.previous().length || this.previous().some((ff => ff.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ff => ff.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ff) {
          if (this.mapOpts.absolute) return ff;
          if (60 === ff.charCodeAt(0)) return ff;
          if (/^\w+:\/\//.test(ff)) return ff;
          let tf = this.memoizedPaths.get(ff);
          if (tf) return tf;
          let Lf = this.opts.to ? If(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Lf = If(ef(Lf, this.mapOpts.annotation)));
          let nf = bf(Lf, ff);
          return this.memoizedPaths.set(ff, nf), nf
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ff => {
              if (ff.source && ff.source.input.map) {
                let tf = ff.source.input.map;
                this.previousMaps.includes(tf) || this.previousMaps.push(tf)
              }
            }));
            else {
              let ff = new Ef(this.originalCSS, this.opts);
              ff.map && this.previousMaps.push(ff.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ff = {};
          if (this.root) this.root.walk((tf => {
            if (tf.source) {
              let If = tf.source.input.from;
              if (If && !ff[If]) {
                ff[If] = !0;
                let bf = this.usesFileUrls ? this.toFileUrl(If) : this.toUrl(this.path(If));
                this.map.setSourceContent(bf, tf.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ff = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ff, this.css)
          }
        }
        sourcePath(ff) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ff.source.input.from) : this.toUrl(this.path(ff.source.input.from))
        }
        toBase64(ff) {
          return Buffer ? Buffer.from(ff).toString("base64") : window.btoa(unescape(encodeURIComponent(ff)))
        }
        toFileUrl(ff) {
          let tf = this.memoizedFileURLs.get(ff);
          if (tf) return tf;
          if (nf) {
            let tf = nf(ff).toString();
            return this.memoizedFileURLs.set(ff, tf), tf
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ff) {
          let tf = this.memoizedURLs.get(ff);
          if (tf) return tf;
          "\\" === Lf && (ff = ff.replace(/\\/g, "/"));
          let If = encodeURI(ff).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ff, If), If
        }
      }
    }

    function PI() {
      if (Zt) return Gt;
      Zt = 1;
      let ff = YI();
      class tf extends ff {
        constructor(ff) {
          super(ff), this.type = "comment"
        }
      }
      return Gt = tf, tf.default = tf, Gt
    }

    function yI() {
      if (it) return xt;
      it = 1;
      let ff, tf, If, bf, {
          isClean: ef,
          my: Lf
        } = lI(),
        nf = AI(),
        Ef = PI(),
        af = YI();

      function df(ff) {
        return ff.map((ff => (ff.nodes && (ff.nodes = df(ff.nodes)), delete ff.source, ff)))
      }

      function sf(ff) {
        if (ff[ef] = !1, ff.proxyOf.nodes)
          for (let tf of ff.proxyOf.nodes) sf(tf)
      }
      class Df extends af {
        append() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          for (let bf of tf) {
            let ff = this.normalize(bf, this.last);
            for (let tf of ff) this.proxyOf.nodes.push(tf)
          }
          return this.markDirty(), this
        }
        cleanRaws(ff) {
          if (super.cleanRaws(ff), this.nodes)
            for (let tf of this.nodes) tf.cleanRaws(ff)
        }
        each(ff) {
          if (!this.proxyOf.nodes) return;
          let tf, If, bf = this.getIterator();
          for (; this.indexes[bf] < this.proxyOf.nodes.length && (tf = this.indexes[bf], If = ff(this.proxyOf.nodes[tf], tf), !1 !== If);) this.indexes[bf] += 1;
          return delete this.indexes[bf], If
        }
        every(ff) {
          return this.nodes.every(ff)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ff = this.lastEach;
          return this.indexes[ff] = 0, ff
        }
        getProxyProcessor() {
          return {
            get: (ff, tf) => "proxyOf" === tf ? ff : ff[tf] ? "each" === tf || "string" === typeof tf && tf.startsWith("walk") ? function() {
              for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
              return ff[tf](...bf.map((ff => "function" === typeof ff ? (tf, If) => ff(tf.toProxy(), If) : ff)))
            } : "every" === tf || "some" === tf ? If => ff[tf]((function(ff) {
              for (var tf = arguments.length, bf = new Array(tf > 1 ? tf - 1 : 0), ef = 1; ef < tf; ef++) bf[ef - 1] = arguments[ef];
              return If(ff.toProxy(), ...bf)
            })) : "root" === tf ? () => ff.root().toProxy() : "nodes" === tf ? ff.nodes.map((ff => ff.toProxy())) : "first" === tf || "last" === tf ? ff[tf].toProxy() : ff[tf] : ff[tf],
            set: (ff, tf, If) => (ff[tf] === If || (ff[tf] = If, "name" !== tf && "params" !== tf && "selector" !== tf || ff.markDirty()), !0)
          }
        }
        index(ff) {
          return "number" === typeof ff ? ff : (ff.proxyOf && (ff = ff.proxyOf), this.proxyOf.nodes.indexOf(ff))
        }
        insertAfter(ff, tf) {
          let If, bf = this.index(ff),
            ef = this.normalize(tf, this.proxyOf.nodes[bf]).reverse();
          bf = this.index(ff);
          for (let Lf of ef) this.proxyOf.nodes.splice(bf + 1, 0, Lf);
          for (let Lf in this.indexes) If = this.indexes[Lf], bf < If && (this.indexes[Lf] = If + ef.length);
          return this.markDirty(), this
        }
        insertBefore(ff, tf) {
          let If, bf = this.index(ff),
            ef = 0 === bf && "prepend",
            Lf = this.normalize(tf, this.proxyOf.nodes[bf], ef).reverse();
          bf = this.index(ff);
          for (let nf of Lf) this.proxyOf.nodes.splice(bf, 0, nf);
          for (let nf in this.indexes) If = this.indexes[nf], bf <= If && (this.indexes[nf] = If + Lf.length);
          return this.markDirty(), this
        }
        normalize(bf, af) {
          if ("string" === typeof bf) bf = df(ff(bf).nodes);
          else if ("undefined" === typeof bf) bf = [];
          else if (Array.isArray(bf)) {
            bf = bf.slice(0);
            for (let ff of bf) ff.parent && ff.parent.removeChild(ff, "ignore")
          } else if ("root" === bf.type && "document" !== this.type) {
            bf = bf.nodes.slice(0);
            for (let ff of bf) ff.parent && ff.parent.removeChild(ff, "ignore")
          } else if (bf.type) bf = [bf];
          else if (bf.prop) {
            if ("undefined" === typeof bf.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof bf.value && (bf.value = String(bf.value)), bf = [new nf(bf)]
          } else if (bf.selector) bf = [new tf(bf)];
          else if (bf.name) bf = [new If(bf)];
          else {
            if (!bf.text) throw new Error("Unknown node type in node creation");
            bf = [new Ef(bf)]
          }
          return bf.map((ff => (ff[Lf] || Df.rebuild(ff), (ff = ff.proxyOf).parent && ff.parent.removeChild(ff), ff[ef] && sf(ff), "undefined" === typeof ff.raws.before && af && "undefined" !== typeof af.raws.before && (ff.raws.before = af.raws.before.replace(/\S/g, "")), ff.parent = this.proxyOf, ff)))
        }
        prepend() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          tf = tf.reverse();
          for (let bf of tf) {
            let ff = this.normalize(bf, this.first, "prepend").reverse();
            for (let tf of ff) this.proxyOf.nodes.unshift(tf);
            for (let tf in this.indexes) this.indexes[tf] = this.indexes[tf] + ff.length
          }
          return this.markDirty(), this
        }
        push(ff) {
          return ff.parent = this, this.proxyOf.nodes.push(ff), this
        }
        removeAll() {
          for (let ff of this.proxyOf.nodes) ff.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ff) {
          let tf;
          ff = this.index(ff), this.proxyOf.nodes[ff].parent = void 0, this.proxyOf.nodes.splice(ff, 1);
          for (let If in this.indexes) tf = this.indexes[If], tf >= ff && (this.indexes[If] = tf - 1);
          return this.markDirty(), this
        }
        replaceValues(ff, tf, If) {
          return If || (If = tf, tf = {}), this.walkDecls((bf => {
            tf.props && !tf.props.includes(bf.prop) || tf.fast && !bf.value.includes(tf.fast) || (bf.value = bf.value.replace(ff, If))
          })), this.markDirty(), this
        }
        some(ff) {
          return this.nodes.some(ff)
        }
        walk(ff) {
          return this.each(((tf, If) => {
            let bf;
            try {
              bf = ff(tf, If)
            } catch (ef) {
              throw tf.addToError(ef)
            }
            return !1 !== bf && tf.walk && (bf = tf.walk(ff)), bf
          }))
        }
        walkAtRules(ff, tf) {
          return tf ? ff instanceof RegExp ? this.walk(((If, bf) => {
            if ("atrule" === If.type && ff.test(If.name)) return tf(If, bf)
          })) : this.walk(((If, bf) => {
            if ("atrule" === If.type && If.name === ff) return tf(If, bf)
          })) : (tf = ff, this.walk(((ff, If) => {
            if ("atrule" === ff.type) return tf(ff, If)
          })))
        }
        walkComments(ff) {
          return this.walk(((tf, If) => {
            if ("comment" === tf.type) return ff(tf, If)
          }))
        }
        walkDecls(ff, tf) {
          return tf ? ff instanceof RegExp ? this.walk(((If, bf) => {
            if ("decl" === If.type && ff.test(If.prop)) return tf(If, bf)
          })) : this.walk(((If, bf) => {
            if ("decl" === If.type && If.prop === ff) return tf(If, bf)
          })) : (tf = ff, this.walk(((ff, If) => {
            if ("decl" === ff.type) return tf(ff, If)
          })))
        }
        walkRules(ff, tf) {
          return tf ? ff instanceof RegExp ? this.walk(((If, bf) => {
            if ("rule" === If.type && ff.test(If.selector)) return tf(If, bf)
          })) : this.walk(((If, bf) => {
            if ("rule" === If.type && If.selector === ff) return tf(If, bf)
          })) : (tf = ff, this.walk(((ff, If) => {
            if ("rule" === ff.type) return tf(ff, If)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Df.registerParse = tf => {
        ff = tf
      }, Df.registerRule = ff => {
        tf = ff
      }, Df.registerAtRule = ff => {
        If = ff
      }, Df.registerRoot = ff => {
        bf = ff
      }, xt = Df, Df.default = Df, Df.rebuild = ff => {
        "atrule" === ff.type ? Object.setPrototypeOf(ff, If.prototype) : "rule" === ff.type ? Object.setPrototypeOf(ff, tf.prototype) : "decl" === ff.type ? Object.setPrototypeOf(ff, nf.prototype) : "comment" === ff.type ? Object.setPrototypeOf(ff, Ef.prototype) : "root" === ff.type && Object.setPrototypeOf(ff, bf.prototype), ff[Lf] = !0, ff.nodes && ff.nodes.forEach((ff => {
          Df.rebuild(ff)
        }))
      }, xt
    }

    function mI() {
      if (Wt) return Mt;
      Wt = 1;
      let ff, tf, If = yI();
      class bf extends If {
        constructor(ff) {
          super({
            type: "document",
            ...ff
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ff(new tf, this, If).stringify()
        }
      }
      return bf.registerLazyResult = tf => {
        ff = tf
      }, bf.registerProcessor = ff => {
        tf = ff
      }, Mt = bf, bf.default = bf, Mt
    }

    function hI() {
      if (gt) return qt;
      gt = 1;
      let ff = {};
      return qt = function(tf) {
        ff[tf] || (ff[tf] = !0, "undefined" !== typeof console && console.warn && console.warn(tf))
      }
    }

    function vI() {
      if (Ft) return pt;
      Ft = 1;
      class ff {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ff, tf.node && tf.node.source) {
            let ff = tf.node.rangeBy(tf);
            this.line = ff.start.line, this.column = ff.start.column, this.endLine = ff.end.line, this.endColumn = ff.end.column
          }
          for (let If in tf) this[If] = tf[If]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return pt = ff, ff.default = ff, pt
    }

    function NI() {
      if (fI) return Ht;
      fI = 1;
      let ff = vI();
      class tf {
        constructor(ff, tf, If) {
          this.processor = ff, this.messages = [], this.root = tf, this.opts = If, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(tf) {
          let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          If.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (If.plugin = this.lastPlugin.postcssPlugin);
          let bf = new ff(tf, If);
          return this.messages.push(bf), bf
        }
        warnings() {
          return this.messages.filter((ff => "warning" === ff.type))
        }
        get content() {
          return this.css
        }
      }
      return Ht = tf, tf.default = tf, Ht
    }

    function GI() {
      if (eI) return bI;
      eI = 1;
      let ff = yI();
      class tf extends ff {
        constructor(ff) {
          super(ff), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return bI = tf, tf.default = tf, ff.registerAtRule(tf), bI
    }

    function ZI() {
      if (nI) return LI;
      nI = 1;
      let ff, tf, If = yI();
      class bf extends If {
        constructor(ff) {
          super(ff), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ff, tf, If) {
          let bf = super.normalize(ff);
          if (tf)
            if ("prepend" === If) this.nodes.length > 1 ? tf.raws.before = this.nodes[1].raws.before : delete tf.raws.before;
            else if (this.first !== tf)
            for (let ef of bf) ef.raws.before = tf.raws.before;
          return bf
        }
        removeChild(ff, tf) {
          let If = this.index(ff);
          return !tf && 0 === If && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[If].raws.before), super.removeChild(ff)
        }
        toResult() {
          let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ff(new tf, this, If).stringify()
        }
      }
      return bf.registerLazyResult = tf => {
        ff = tf
      }, bf.registerProcessor = ff => {
        tf = ff
      }, LI = bf, bf.default = bf, If.registerRoot(bf), LI
    }

    function xI() {
      if (aI) return EI;
      aI = 1;
      let ff = {
        comma: tf => ff.split(tf, [","], !0),
        space: tf => ff.split(tf, [" ", "\n", "\t"]),
        split(ff, tf, If) {
          let bf = [],
            ef = "",
            Lf = !1,
            nf = 0,
            Ef = !1,
            af = "",
            df = !1;
          for (let sf of ff) df ? df = !1 : "\\" === sf ? df = !0 : Ef ? sf === af && (Ef = !1) : '"' === sf || "'" === sf ? (Ef = !0, af = sf) : "(" === sf ? nf += 1 : ")" === sf ? nf > 0 && (nf -= 1) : 0 === nf && tf.includes(sf) && (Lf = !0), Lf ? ("" !== ef && bf.push(ef.trim()), ef = "", Lf = !1) : ef += sf;
          return (If || "" !== ef) && bf.push(ef.trim()), bf
        }
      };
      return EI = ff, ff.default = ff, EI
    }

    function iI() {
      if (cI) return dI;
      cI = 1;
      let ff = yI(),
        tf = xI();
      class If extends ff {
        constructor(ff) {
          super(ff), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return tf.comma(this.selector)
        }
        set selectors(ff) {
          let tf = this.selector ? this.selector.match(/,\s*/) : null,
            If = tf ? tf[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ff.join(If)
        }
      }
      return dI = If, If.default = If, ff.registerRule(If), dI
    }

    function MI() {
      if (DI) return sI;
      DI = 1;
      let ff = AI(),
        tf = function() {
          if (II) return tI;
          II = 1;
          const ff = "'".charCodeAt(0),
            tf = '"'.charCodeAt(0),
            If = "\\".charCodeAt(0),
            bf = "/".charCodeAt(0),
            ef = "\n".charCodeAt(0),
            Lf = " ".charCodeAt(0),
            nf = "\f".charCodeAt(0),
            Ef = "\t".charCodeAt(0),
            af = "\r".charCodeAt(0),
            df = "[".charCodeAt(0),
            sf = "]".charCodeAt(0),
            Df = "(".charCodeAt(0),
            zf = ")".charCodeAt(0),
            uf = "{".charCodeAt(0),
            Xf = "}".charCodeAt(0),
            of = ";".charCodeAt(0),
            Cf = "*".charCodeAt(0),
            wf = ":".charCodeAt(0),
            Uf = "@".charCodeAt(0),
            Jf = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            rf = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Tf = /.[\r\n"'(/\\]/,
            Of = /[\da-f]/i;
          return tI = function(kf) {
            let Kf, lf, Bf, Qf, Yf, Af, Sf, Vf, jf, Rf, Pf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              yf = kf.css.valueOf(),
              mf = Pf.ignoreErrors,
              hf = yf.length,
              vf = 0,
              Nf = [],
              Gf = [];

            function Zf(ff) {
              throw kf.error("Unclosed " + ff, vf)
            }
            return {
              back: function(ff) {
                Gf.push(ff)
              },
              endOfFile: function() {
                return 0 === Gf.length && vf >= hf
              },
              nextToken: function(kf) {
                if (Gf.length) return Gf.pop();
                if (vf >= hf) return;
                let Pf = !!kf && kf.ignoreUnclosed;
                switch (Kf = yf.charCodeAt(vf), Kf) {
                  case ef:
                  case Lf:
                  case Ef:
                  case af:
                  case nf:
                    lf = vf;
                    do {
                      lf += 1, Kf = yf.charCodeAt(lf)
                    } while (Kf === Lf || Kf === ef || Kf === Ef || Kf === af || Kf === nf);
                    Rf = ["space", yf.slice(vf, lf)], vf = lf - 1;
                    break;
                  case df:
                  case sf:
                  case uf:
                  case Xf:
                  case wf:
                  case of:
                  case zf: {
                    let ff = String.fromCharCode(Kf);
                    Rf = [ff, ff, vf];
                    break
                  }
                  case Df:
                    if (Vf = Nf.length ? Nf.pop()[1] : "", jf = yf.charCodeAt(vf + 1), "url" === Vf && jf !== ff && jf !== tf && jf !== Lf && jf !== ef && jf !== Ef && jf !== nf && jf !== af) {
                      lf = vf;
                      do {
                        if (Af = !1, lf = yf.indexOf(")", lf + 1), -1 === lf) {
                          if (mf || Pf) {
                            lf = vf;
                            break
                          }
                          Zf("bracket")
                        }
                        for (Sf = lf; yf.charCodeAt(Sf - 1) === If;) Sf -= 1, Af = !Af
                      } while (Af);
                      Rf = ["brackets", yf.slice(vf, lf + 1), vf, lf], vf = lf
                    } else lf = yf.indexOf(")", vf + 1), Qf = yf.slice(vf, lf + 1), -1 === lf || Tf.test(Qf) ? Rf = ["(", "(", vf] : (Rf = ["brackets", Qf, vf, lf], vf = lf);
                    break;
                  case ff:
                  case tf:
                    Bf = Kf === ff ? "'" : '"', lf = vf;
                    do {
                      if (Af = !1, lf = yf.indexOf(Bf, lf + 1), -1 === lf) {
                        if (mf || Pf) {
                          lf = vf + 1;
                          break
                        }
                        Zf("string")
                      }
                      for (Sf = lf; yf.charCodeAt(Sf - 1) === If;) Sf -= 1, Af = !Af
                    } while (Af);
                    Rf = ["string", yf.slice(vf, lf + 1), vf, lf], vf = lf;
                    break;
                  case Uf:
                    Jf.lastIndex = vf + 1, Jf.test(yf), lf = 0 === Jf.lastIndex ? yf.length - 1 : Jf.lastIndex - 2, Rf = ["at-word", yf.slice(vf, lf + 1), vf, lf], vf = lf;
                    break;
                  case If:
                    for (lf = vf, Yf = !0; yf.charCodeAt(lf + 1) === If;) lf += 1, Yf = !Yf;
                    if (Kf = yf.charCodeAt(lf + 1), Yf && Kf !== bf && Kf !== Lf && Kf !== ef && Kf !== Ef && Kf !== af && Kf !== nf && (lf += 1, Of.test(yf.charAt(lf)))) {
                      for (; Of.test(yf.charAt(lf + 1));) lf += 1;
                      yf.charCodeAt(lf + 1) === Lf && (lf += 1)
                    }
                    Rf = ["word", yf.slice(vf, lf + 1), vf, lf], vf = lf;
                    break;
                  default:
                    Kf === bf && yf.charCodeAt(vf + 1) === Cf ? (lf = yf.indexOf("*/", vf + 2) + 1, 0 === lf && (mf || Pf ? lf = yf.length : Zf("comment")), Rf = ["comment", yf.slice(vf, lf + 1), vf, lf], vf = lf) : (rf.lastIndex = vf + 1, rf.test(yf), lf = 0 === rf.lastIndex ? yf.length - 1 : rf.lastIndex - 2, Rf = ["word", yf.slice(vf, lf + 1), vf, lf], Nf.push(Rf), vf = lf)
                }
                return vf++, Rf
              },
              position: function() {
                return vf
              }
            }
          }, tI
        }(),
        If = PI(),
        bf = GI(),
        ef = ZI(),
        Lf = iI();
      const nf = {
        empty: !0,
        space: !0
      };
      return sI = class {
        constructor(ff) {
          this.input = ff, this.root = new ef, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ff,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ff) {
          let tf, If, ef, Lf = new bf;
          Lf.name = ff[1].slice(1), "" === Lf.name && this.unnamedAtrule(Lf, ff), this.init(Lf, ff[2]);
          let nf = !1,
            Ef = !1,
            af = [],
            df = [];
          for (; !this.tokenizer.endOfFile();) {
            if (tf = (ff = this.tokenizer.nextToken())[0], "(" === tf || "[" === tf ? df.push("(" === tf ? ")" : "]") : "{" === tf && df.length > 0 ? df.push("}") : tf === df[df.length - 1] && df.pop(), 0 === df.length) {
              if (";" === tf) {
                Lf.source.end = this.PU(ff[2]), Lf.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === tf) {
                Ef = !0;
                break
              }
              if ("}" === tf) {
                if (af.length > 0) {
                  for (ef = af.length - 1, If = af[ef]; If && "space" === If[0];) If = af[--ef];
                  If && (Lf.source.end = this.PU(If[3] || If[2]), Lf.source.end.offset++)
                }
                this.end(ff);
                break
              }
              af.push(ff)
            } else af.push(ff);
            if (this.tokenizer.endOfFile()) {
              nf = !0;
              break
            }
          }
          Lf.raws.between = this.spacesAndCommentsFromEnd(af), af.length ? (Lf.raws.afterName = this.spacesAndCommentsFromStart(af), this.raw(Lf, "params", af), nf && (ff = af[af.length - 1], Lf.source.end = this.PU(ff[3] || ff[2]), Lf.source.end.offset++, this.spaces = Lf.raws.between, Lf.raws.between = "")) : (Lf.raws.afterName = "", Lf.params = ""), Ef && (Lf.nodes = [], this.current = Lf)
        }
        checkMissedSemicolon(ff) {
          let tf = this.colon(ff);
          if (!1 === tf) return;
          let If, bf = 0;
          for (let ef = tf - 1; ef >= 0 && (If = ff[ef], "space" === If[0] || (bf += 1, 2 !== bf)); ef--);
          throw this.input.error("Missed semicolon", "word" === If[0] ? If[3] + 1 : If[2])
        }
        colon(ff) {
          let tf, If, bf, ef = 0;
          for (let [Lf, nf] of ff.entries()) {
            if (tf = nf, If = tf[0], "(" === If && (ef += 1), ")" === If && (ef -= 1), 0 === ef && ":" === If) {
              if (bf) {
                if ("word" === bf[0] && "progid" === bf[1]) continue;
                return Lf
              }
              this.doubleColon(tf)
            }
            bf = tf
          }
          return !1
        }
        comment(ff) {
          let tf = new If;
          this.init(tf, ff[2]), tf.source.end = this.PU(ff[3] || ff[2]), tf.source.end.offset++;
          let bf = ff[1].slice(2, -2);
          if (/^\s*$/.test(bf)) tf.text = "", tf.raws.left = bf, tf.raws.right = "";
          else {
            let ff = bf.match(/^(\s*)([^]*\S)(\s*)$/);
            tf.text = ff[2], tf.raws.left = ff[1], tf.raws.right = ff[3]
          }
        }
        createTokenizer() {
          this.tokenizer = tf(this.input)
        }
        decl(tf, If) {
          let bf = new ff;
          this.init(bf, tf[0][2]);
          let ef, Lf = tf[tf.length - 1];
          for (";" === Lf[0] && (this.semicolon = !0, tf.pop()), bf.source.end = this.PU(Lf[3] || Lf[2] || function(ff) {
              for (let tf = ff.length - 1; tf >= 0; tf--) {
                let If = ff[tf],
                  bf = If[3] || If[2];
                if (bf) return bf
              }
            }(tf)), bf.source.end.offset++;
            "word" !== tf[0][0];) 1 === tf.length && this.unknownWord(tf), bf.raws.before += tf.shift()[1];
          for (bf.source.start = this.PU(tf[0][2]), bf.prop = ""; tf.length;) {
            let ff = tf[0][0];
            if (":" === ff || "space" === ff || "comment" === ff) break;
            bf.prop += tf.shift()[1]
          }
          for (bf.raws.between = ""; tf.length;) {
            if (ef = tf.shift(), ":" === ef[0]) {
              bf.raws.between += ef[1];
              break
            }
            "word" === ef[0] && /\w/.test(ef[1]) && this.unknownWord([ef]), bf.raws.between += ef[1]
          }
          "_" !== bf.prop[0] && "*" !== bf.prop[0] || (bf.raws.before += bf.prop[0], bf.prop = bf.prop.slice(1));
          let nf, Ef = [];
          for (; tf.length && (nf = tf[0][0], "space" === nf || "comment" === nf);) Ef.push(tf.shift());
          this.precheckMissedSemicolon(tf);
          for (let ff = tf.length - 1; ff >= 0; ff--) {
            if (ef = tf[ff], "!important" === ef[1].toLowerCase()) {
              bf.important = !0;
              let If = this.stringFrom(tf, ff);
              If = this.spacesFromEnd(tf) + If, " !important" !== If && (bf.raws.important = If);
              break
            }
            if ("important" === ef[1].toLowerCase()) {
              let If = tf.slice(0),
                ef = "";
              for (let tf = ff; tf > 0; tf--) {
                let ff = If[tf][0];
                if (0 === ef.trim().indexOf("!") && "space" !== ff) break;
                ef = If.pop()[1] + ef
              }
              0 === ef.trim().indexOf("!") && (bf.important = !0, bf.raws.important = ef, tf = If)
            }
            if ("space" !== ef[0] && "comment" !== ef[0]) break
          }
          tf.some((ff => "space" !== ff[0] && "comment" !== ff[0])) && (bf.raws.between += Ef.map((ff => ff[1])).join(""), Ef = []), this.raw(bf, "value", Ef.concat(tf), If), bf.value.includes(":") && !If && this.checkMissedSemicolon(tf)
        }
        doubleColon(ff) {
          throw this.input.error("Double colon", {
            offset: ff[2]
          }, {
            offset: ff[2] + ff[1].length
          })
        }
        emptyRule(ff) {
          let tf = new Lf;
          this.init(tf, ff[2]), tf.selector = "", tf.raws.between = "", this.current = tf
        }
        end(ff) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.PU(ff[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ff)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.PU(this.tokenizer.position())
        }
        freeSemicolon(ff) {
          if (this.spaces += ff[1], this.current.nodes) {
            let ff = this.current.nodes[this.current.nodes.length - 1];
            ff && "rule" === ff.type && !ff.raws.ownSemicolon && (ff.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        PU(ff) {
          let tf = this.input.fromOffset(ff);
          return {
            column: tf.col,
            line: tf.line,
            offset: ff
          }
        }
        init(ff, tf) {
          this.current.push(ff), ff.source = {
            input: this.input,
            start: this.PU(tf)
          }, ff.raws.before = this.spaces, this.spaces = "", "comment" !== ff.type && (this.semicolon = !1)
        }
        other(ff) {
          let tf = !1,
            If = null,
            bf = !1,
            ef = null,
            Lf = [],
            nf = ff[1].startsWith("--"),
            Ef = [],
            af = ff;
          for (; af;) {
            if (If = af[0], Ef.push(af), "(" === If || "[" === If) ef || (ef = af), Lf.push("(" === If ? ")" : "]");
            else if (nf && bf && "{" === If) ef || (ef = af), Lf.push("}");
            else if (0 === Lf.length) {
              if (";" === If) {
                if (bf) return void this.decl(Ef, nf);
                break
              }
              if ("{" === If) return void this.rule(Ef);
              if ("}" === If) {
                this.tokenizer.back(Ef.pop()), tf = !0;
                break
              }
              ":" === If && (bf = !0)
            } else If === Lf[Lf.length - 1] && (Lf.pop(), 0 === Lf.length && (ef = null));
            af = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (tf = !0), Lf.length > 0 && this.unclosedBracket(ef), tf && bf) {
            if (!nf)
              for (; Ef.length && (af = Ef[Ef.length - 1][0], "space" === af || "comment" === af);) this.tokenizer.back(Ef.pop());
            this.decl(Ef, nf)
          } else this.unknownWord(Ef)
        }
        parse() {
          let ff;
          for (; !this.tokenizer.endOfFile();) switch (ff = this.tokenizer.nextToken(), ff[0]) {
            case "space":
              this.spaces += ff[1];
              break;
            case ";":
              this.freeSemicolon(ff);
              break;
            case "}":
              this.end(ff);
              break;
            case "comment":
              this.comment(ff);
              break;
            case "at-word":
              this.atrule(ff);
              break;
            case "{":
              this.emptyRule(ff);
              break;
            default:
              this.other(ff)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ff, tf, If, bf) {
          let ef, Lf, Ef, af, df = If.length,
            sf = "",
            Df = !0;
          for (let zf = 0; zf < df; zf += 1) ef = If[zf], Lf = ef[0], "space" !== Lf || zf !== df - 1 || bf ? "comment" === Lf ? (af = If[zf - 1] ? If[zf - 1][0] : "empty", Ef = If[zf + 1] ? If[zf + 1][0] : "empty", nf[af] || nf[Ef] || "," === sf.slice(-1) ? Df = !1 : sf += ef[1]) : sf += ef[1] : Df = !1;
          if (!Df) {
            let bf = If.reduce(((ff, tf) => ff + tf[1]), "");
            ff.raws[tf] = {
              raw: bf,
              value: sf
            }
          }
          ff[tf] = sf
        }
        rule(ff) {
          ff.pop();
          let tf = new Lf;
          this.init(tf, ff[0][2]), tf.raws.between = this.spacesAndCommentsFromEnd(ff), this.raw(tf, "selector", ff), this.current = tf
        }
        spacesAndCommentsFromEnd(ff) {
          let tf, If = "";
          for (; ff.length && (tf = ff[ff.length - 1][0], "space" === tf || "comment" === tf);) If = ff.pop()[1] + If;
          return If
        }
        spacesAndCommentsFromStart(ff) {
          let tf, If = "";
          for (; ff.length && (tf = ff[0][0], "space" === tf || "comment" === tf);) If += ff.shift()[1];
          return If
        }
        spacesFromEnd(ff) {
          let tf, If = "";
          for (; ff.length && (tf = ff[ff.length - 1][0], "space" === tf);) If = ff.pop()[1] + If;
          return If
        }
        stringFrom(ff, tf) {
          let If = "";
          for (let bf = tf; bf < ff.length; bf++) If += ff[bf][1];
          return ff.splice(tf, ff.length - tf), If
        }
        unclosedBlock() {
          let ff = this.current.source.start;
          throw this.input.error("Unclosed block", ff.line, ff.column)
        }
        unclosedBracket(ff) {
          throw this.input.error("Unclosed bracket", {
            offset: ff[2]
          }, {
            offset: ff[2] + 1
          })
        }
        unexpectedClose(ff) {
          throw this.input.error("Unexpected }", {
            offset: ff[2]
          }, {
            offset: ff[2] + 1
          })
        }
        unknownWord(ff) {
          throw this.input.error("Unknown word", {
            offset: ff[0][2]
          }, {
            offset: ff[0][2] + ff[0][1].length
          })
        }
        unnamedAtrule(ff, tf) {
          throw this.input.error("At-rule without name", {
            offset: tf[2]
          }, {
            offset: tf[2] + tf[1].length
          })
        }
      }
    }

    function WI() {
      if (uI) return zI;
      uI = 1;
      let ff = yI(),
        tf = MI(),
        If = jI();

      function bf(ff, bf) {
        let ef = new If(ff, bf),
          Lf = new tf(ef);
        try {
          Lf.parse()
        } catch (nf) {
          throw nf
        }
        return Lf.root
      }
      return zI = bf, bf.default = bf, ff.registerParse(bf), zI
    }

    function qI() {
      if (oI) return XI;
      oI = 1;
      let {
        isClean: ff,
        my: tf
      } = lI(), If = RI(), bf = QI(), ef = yI(), Lf = mI(), nf = (hI(), NI()), Ef = WI(), af = ZI();
      const df = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        sf = {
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
        Df = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function zf(ff) {
        return "object" === typeof ff && "function" === typeof ff.then
      }

      function uf(ff) {
        let tf = !1,
          If = df[ff.type];
        return "decl" === ff.type ? tf = ff.prop.toLowerCase() : "atrule" === ff.type && (tf = ff.name.toLowerCase()), tf && ff.append ? [If, If + "-" + tf, 0, If + "Exit", If + "Exit-" + tf] : tf ? [If, If + "-" + tf, If + "Exit", If + "Exit-" + tf] : ff.append ? [If, 0, If + "Exit"] : [If, If + "Exit"]
      }

      function Xf(ff) {
        let tf;
        return tf = "document" === ff.type ? ["Document", 0, "DocumentExit"] : "root" === ff.type ? ["Root", 0, "RootExit"] : uf(ff), {
          eventIndex: 0,
          events: tf,
          iterator: 0,
          node: ff,
          visitorIndex: 0,
          visitors: []
        }
      }

      function of(tf) {
        return tf[ff] = !1, tf.nodes && tf.nodes.forEach((ff => of(ff))), tf
      }
      let Cf = {};
      class wf {
        constructor(ff, If, bf) {
          let Lf;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof If || null === If || "root" !== If.type && "document" !== If.type)
            if (If instanceof wf || If instanceof nf) Lf = of(If.root), If.map && ("undefined" === typeof bf.map && (bf.map = {}), bf.map.inline || (bf.map.inline = !1), bf.map.prev = If.map);
            else {
              let ff = Ef;
              bf.syntax && (ff = bf.syntax.parse), bf.parser && (ff = bf.parser), ff.parse && (ff = ff.parse);
              try {
                Lf = ff(If, bf)
              } catch (af) {
                this.processed = !0, this.error = af
              }
              Lf && !Lf[tf] && ef.rebuild(Lf)
            }
          else Lf = of(If);
          this.result = new nf(ff, Lf, bf), this.helpers = {
            ...Cf,
            postcss: Cf,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ff => "object" === typeof ff && ff.prepare ? {
            ...ff,
            ...ff.prepare(this.result)
          } : ff))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ff) {
          return this.async().catch(ff)
        } finally(ff) {
          return this.async().then(ff, ff)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ff, tf) {
          let If = this.result.lastPlugin;
          try {
            tf && tf.addToError(ff), this.error = ff, "CssSyntaxError" !== ff.name || ff.plugin ? If.postcssVersion : (ff.plugin = If.postcssPlugin, ff.setMessage())
          } catch (bf) {
            console && console.error && console.error(bf)
          }
          return ff
        }
        prepareVisitors() {
          this.listeners = {};
          let ff = (ff, tf, If) => {
            this.listeners[tf] || (this.listeners[tf] = []), this.listeners[tf].push([ff, If])
          };
          for (let tf of this.plugins)
            if ("object" === typeof tf)
              for (let If in tf) {
                if (!sf[If] && /^[A-Z]/.test(If)) throw new Error(`Unknown event ${If} in ${tf.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Df[If])
                  if ("object" === typeof tf[If])
                    for (let bf in tf[If]) ff(tf, "*" === bf ? If : If + "-" + bf.toLowerCase(), tf[If][bf]);
                  else "function" === typeof tf[If] && ff(tf, If, tf[If])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ff = 0; ff < this.plugins.length; ff++) {
            let If = this.plugins[ff],
              bf = this.runOnRoot(If);
            if (zf(bf)) try {
              await bf
            } catch (tf) {
              throw this.handleError(tf)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let tf = this.result.root;
            for (; !tf[ff];) {
              tf[ff] = !0;
              let bf = [Xf(tf)];
              for (; bf.length > 0;) {
                let ff = this.visitTick(bf);
                if (zf(ff)) try {
                  await ff
                } catch (If) {
                  let ff = bf[bf.length - 1].node;
                  throw this.handleError(If, ff)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ff, bf] of this.listeners.OnceExit) {
                this.result.lastPlugin = ff;
                try {
                  if ("document" === tf.type) {
                    let ff = tf.nodes.map((ff => bf(ff, this.helpers)));
                    await Promise.all(ff)
                  } else await bf(tf, this.helpers)
                } catch (If) {
                  throw this.handleError(If)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ff) {
          this.result.lastPlugin = ff;
          try {
            if ("object" === typeof ff && ff.Once) {
              if ("document" === this.result.root.type) {
                let tf = this.result.root.nodes.map((tf => ff.Once(tf, this.helpers)));
                return zf(tf[0]) ? Promise.all(tf) : tf
              }
              return ff.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ff) return ff(this.result.root, this.result)
          } catch (tf) {
            throw this.handleError(tf)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ff = this.result.opts,
            tf = bf;
          ff.syntax && (tf = ff.syntax.stringify), ff.stringifier && (tf = ff.stringifier), tf.stringify && (tf = tf.stringify);
          let ef = new If(tf, this.result.root, this.result.opts).generate();
          return this.result.css = ef[0], this.result.map = ef[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ff of this.plugins) {
            if (zf(this.runOnRoot(ff))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let tf = this.result.root;
            for (; !tf[ff];) tf[ff] = !0, this.walkSync(tf);
            if (this.listeners.OnceExit)
              if ("document" === tf.type)
                for (let ff of tf.nodes) this.visitSync(this.listeners.OnceExit, ff);
              else this.visitSync(this.listeners.OnceExit, tf)
          }
          return this.result
        }
        then(ff, tf) {
          return this.async().then(ff, tf)
        }
        toString() {
          return this.css
        }
        visitSync(ff, tf) {
          for (let [bf, ef] of ff) {
            let ff;
            this.result.lastPlugin = bf;
            try {
              ff = ef(tf, this.helpers)
            } catch (If) {
              throw this.handleError(If, tf.proxyOf)
            }
            if ("root" !== tf.type && "document" !== tf.type && !tf.parent) return !0;
            if (zf(ff)) throw this.getAsyncError()
          }
        }
        visitTick(tf) {
          let If = tf[tf.length - 1],
            {
              node: bf,
              visitors: ef
            } = If;
          if ("root" !== bf.type && "document" !== bf.type && !bf.parent) return void tf.pop();
          if (ef.length > 0 && If.visitorIndex < ef.length) {
            let [ff, tf] = ef[If.visitorIndex];
            If.visitorIndex += 1, If.visitorIndex === ef.length && (If.visitors = [], If.visitorIndex = 0), this.result.lastPlugin = ff;
            try {
              return tf(bf.toProxy(), this.helpers)
            } catch (nf) {
              throw this.handleError(nf, bf)
            }
          }
          if (0 !== If.iterator) {
            let ef, Lf = If.iterator;
            for (; ef = bf.nodes[bf.indexes[Lf]];)
              if (bf.indexes[Lf] += 1, !ef[ff]) return ef[ff] = !0, void tf.push(Xf(ef));
            If.iterator = 0, delete bf.indexes[Lf]
          }
          let Lf = If.events;
          for (; If.eventIndex < Lf.length;) {
            let tf = Lf[If.eventIndex];
            if (If.eventIndex += 1, 0 === tf) return void(bf.nodes && bf.nodes.length && (bf[ff] = !0, If.iterator = bf.getIterator()));
            if (this.listeners[tf]) return void(If.visitors = this.listeners[tf])
          }
          tf.pop()
        }
        walkSync(tf) {
          tf[ff] = !0;
          let If = uf(tf);
          for (let bf of If)
            if (0 === bf) tf.nodes && tf.each((tf => {
              tf[ff] || this.walkSync(tf)
            }));
            else {
              let ff = this.listeners[bf];
              if (ff && this.visitSync(ff, tf.toProxy())) return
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
      return wf.registerPostcss = ff => {
        Cf = ff
      }, XI = wf, wf.default = wf, af.registerLazyResult(wf), Lf.registerLazyResult(wf), XI
    }

    function gI() {
      if (JI) return UI;
      JI = 1;
      let ff = function() {
          if (wI) return CI;
          wI = 1;
          let ff = RI(),
            tf = QI(),
            If = (hI(), WI());
          const bf = NI();
          class ef {
            constructor(If, ef, Lf) {
              let nf;
              ef = ef.toString(), this.stringified = !1, this._processor = If, this._css = ef, this._opts = Lf, this._map = void 0;
              let Ef = tf;
              this.result = new bf(this._processor, nf, this._opts), this.result.css = ef;
              let af = this;
              Object.defineProperty(this.result, "root", {
                get: () => af.root
              });
              let df = new ff(Ef, nf, this._opts, ef);
              if (df.isMap()) {
                let [ff, tf] = df.generate();
                ff && (this.result.css = ff), tf && (this.result.map = tf)
              } else df.clearAnnotation(), this.result.css = df.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ff) {
              return this.async().catch(ff)
            } finally(ff) {
              return this.async().then(ff, ff)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ff, tf) {
              return this.async().then(ff, tf)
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
              let ff, tf = If;
              try {
                ff = tf(this._css, this._opts)
              } catch (bf) {
                this.error = bf
              }
              if (this.error) throw this.error;
              return this._root = ff, ff
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return CI = ef, ef.default = ef, CI
        }(),
        tf = qI(),
        If = mI(),
        bf = ZI();
      class ef {
        constructor() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ff)
        }
        normalize(ff) {
          let tf = [];
          for (let If of ff)
            if (!0 === If.postcss ? If = If() : If.postcss && (If = If.postcss), "object" === typeof If && Array.isArray(If.plugins)) tf = tf.concat(If.plugins);
            else if ("object" === typeof If && If.postcssPlugin) tf.push(If);
          else if ("function" === typeof If) tf.push(If);
          else {
            if ("object" !== typeof If || !If.parse && !If.stringify) throw new Error(If + " is not a PostCSS plugin")
          }
          return tf
        }
        process(If) {
          let bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || bf.parser || bf.stringifier || bf.syntax ? new tf(this, If, bf) : new ff(this, If, bf)
        }
        use(ff) {
          return this.plugins = this.plugins.concat(this.normalize([ff])), this
        }
      }
      return UI = ef, ef.default = ef, bf.registerProcessor(ef), If.registerProcessor(ef), UI
    }
    const pI = Xt(function() {
      if (kI) return OI;
      kI = 1;
      let ff = Ot(),
        tf = AI(),
        If = qI(),
        bf = yI(),
        ef = gI(),
        Lf = QI(),
        nf = function() {
          if (TI) return rI;
          TI = 1;
          let ff = AI(),
            tf = VI(),
            If = PI(),
            bf = GI(),
            ef = jI(),
            Lf = ZI(),
            nf = iI();

          function Ef(af, df) {
            if (Array.isArray(af)) return af.map((ff => Ef(ff)));
            let {
              inputs: sf,
              ...Df
            } = af;
            if (sf) {
              df = [];
              for (let ff of sf) {
                let If = {
                  ...ff,
                  __proto__: ef.prototype
                };
                If.map && (If.map = {
                  ...If.map,
                  __proto__: tf.prototype
                }), df.push(If)
              }
            }
            if (Df.nodes && (Df.nodes = af.nodes.map((ff => Ef(ff, df)))), Df.source) {
              let {
                inputId: ff,
                ...tf
              } = Df.source;
              Df.source = tf, null != ff && (Df.source.input = df[ff])
            }
            if ("root" === Df.type) return new Lf(Df);
            if ("decl" === Df.type) return new ff(Df);
            if ("rule" === Df.type) return new nf(Df);
            if ("comment" === Df.type) return new If(Df);
            if ("atrule" === Df.type) return new bf(Df);
            throw new Error("Unknown node type: " + af.type)
          }
          return rI = Ef, Ef.default = Ef, rI
        }(),
        Ef = mI(),
        af = vI(),
        df = PI(),
        sf = GI(),
        Df = NI(),
        zf = jI(),
        uf = WI(),
        Xf = xI(),
        of = iI(),
        Cf = ZI(),
        wf = YI();

      function Uf() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return 1 === tf.length && Array.isArray(tf[0]) && (tf = tf[0]), new ef(tf)
      }
      return Uf.plugin = function(ff, tf) {
        let If, bf = !1;

        function Lf() {
          console && console.warn && !bf && (bf = !0, console.warn(ff + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ff + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let If = tf(...arguments);
          return If.postcssPlugin = ff, If.postcssVersion = (new ef).version, If
        }
        return Object.defineProperty(Lf, "postcss", {
          get: () => (If || (If = Lf()), If)
        }), Lf.process = function(ff, tf, If) {
          return Uf([Lf(If)]).process(ff, tf)
        }, Lf
      }, Uf.stringify = Lf, Uf.parse = uf, Uf.fromJSON = nf, Uf.list = Xf, Uf.comment = ff => new df(ff), Uf.atRule = ff => new sf(ff), Uf.decl = ff => new tf(ff), Uf.rule = ff => new of(ff), Uf.root = ff => new Cf(ff), Uf.document = ff => new Ef(ff), Uf.CssSyntaxError = ff, Uf.Declaration = tf, Uf.bbf = bf, Uf.Processor = ef, Uf.Document = Ef, Uf.Comment = df, Uf.Warning = af, Uf.AtRule = sf, Uf.Result = Df, Uf.Input = zf, Uf.Rule = of, Uf.Root = Cf, Uf.Node = wf, If.registerPostcss(Uf), OI = Uf, Uf.default = Uf, OI
    }());
    pI.stringify, pI.fromJSON, pI.plugin, pI.parse, pI.list, pI.document, pI.comment, pI.atRule, pI.rule, pI.decl, pI.root, pI.CssSyntaxError, pI.Declaration, pI.bbf, pI.Processor, pI.Document, pI.Comment, pI.Warning, pI.AtRule, pI.Result, pI.Input, pI.Rule, pI.Root, pI.Node;
    const FI = {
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

    function HI(ff, tf) {
      const If = null == tf ? void 0 : tf.stylesWithHoverClass.get(ff);
      if (If) return If;
      let bf = ff;
      try {
        bf = pI([zt, ut]).process(ff).css
      } catch (ef) {
        console.warn("Failed to adapt css for replay", ef)
      }
      return null == tf || tf.stylesWithHoverClass.set(ff, bf), bf
    }

    function fb() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const tb = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Ib = new WeakSet;

    function bb(ff) {
      if (ff.UNSAFE_allowUnprotectedRebuild) return;
      const tf = ff.doc.defaultView;
      if (tf && (!Ib.has(ff.doc) || ! function(ff) {
          if (!ff || "IFRAME" !== ff.tagName) return !1;
          if (!("sandbox" in ff)) return !1;
          const tf = Array.from(ff.sandbox);
          return 1 === tf.length && "allow-same-origin" === tf[0]
        }(tf.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function eb(ff, tf, If, bf) {
      const {
        doc: ef,
        hackCss: Lf,
        cache: nf
      } = bf;
      ff.childNodes.length ? function(ff, tf, If, bf) {
        const ef = [];
        for (const sf of ff.childNodes) sf.type === af.Text && ef.push(sf);
        const Lf = tf.split("/* rr_split */");
        for (; Lf.length > 1 && Lf.length > ef.length;) Lf.splice(-2, 2, Lf.slice(-2).join(""));
        let nf = "";
        If && (nf = HI(Lf.join(""), bf));
        let Ef = 0,
          df = -1;
        for (let af = 0; af < ef.length && af !== Lf.length; af++) {
          const ff = ef[af];
          let tf = Lf[af];
          const bf = af < Lf.length - 1 ? Lf[af + 1] : null;
          if (If && bf) {
            let ff = Ef,
              If = bf.length;
            If = Math.min(If, 30);
            let ef = !1;
            for (; If > 2; If--) {
              const tf = bf.substring(0, If),
                Lf = nf.substring(Ef).indexOf(tf);
              if (ef = -1 !== Lf, ef) {
                ff += Lf;
                break
              }
            }
            ef || (ff += tf.length), tf = nf.substring(Ef, ff), Ef = ff
          } else If && (tf = nf.substring(Ef)); - 1 !== df && (tf = tf.substring(df)), bf && (-1 !== df || tf.endsWith("0p") && bf.startsWith("x")) && (df = bf.indexOf("}"), -1 !== df && (df += 1, tf += bf.substring(0, df))), ff.textContent = tf
        }
      }(ff, If, Lf, nf) : (Lf && (If = HI(If, nf)), tf.appendChild(ef.createTextNode(If)))
    }

    function Lb(ff, tf) {
      var If;
      const {
        doc: bf,
        hackCss: ef,
        cache: Lf
      } = tf;
      switch (ff.type) {
        case af.Document:
          return bf.implementation.createDocument(null, "", null);
        case af.DocumentType:
          return bf.implementation.createDocumentType(ff.name || "html", ff.publicId, ff.systemId);
        case af.Element: {
          const ef = function(ff) {
            let tf = FI[ff.tagName] ? FI[ff.tagName] : ff.tagName;
            return "link" === tf && ff.attributes._cssText && (tf = "style"), tf
          }(ff);
          let Lf;
          ff.isSVG ? Lf = bf.createElementNS("http://www.w3.org/2000/svg", ef) : (ff.isCustom && (null == (If = bf.defaultView) ? void 0 : If.customElements) && !bf.defaultView.customElements.get(ff.tagName) && bf.defaultView.customElements.define(ff.tagName, class extends bf.defaultView.HTMLElement {}), Lf = bf.createElement(ef));
          const Ef = {};
          for (const If in ff.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ff.attributes, If)) continue;
            let af = ff.attributes[If];
            if (("option" !== ef || "selected" !== If || !1 !== af) && null !== af)
              if (!0 === af && (af = ""), If.startsWith("rr_")) Ef[If] = af;
              else {
                if ("string" !== typeof af);
                else {
                  if ("style" === ef && "_cssText" === If) {
                    eb(ff, Lf, af, tf);
                    continue
                  }
                  if ("textarea" === ef && "value" === If) {
                    Lf.appendChild(bf.createTextNode(af)), ff.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ff.isSVG && "xlink:href" === If) Lf.setAttributeNS("http://www.w3.org/1999/xlink", If, af.toString());
                  else if ("onload" === If || "onclick" === If || "onmouse" === If.substring(0, 7)) Lf.setAttribute("_" + If, af.toString());
                  else {
                    if ("meta" === ef && "Content-Security-Policy" === ff.attributes["http-equiv"] && "content" === If) {
                      Lf.setAttribute("csp-content", af.toString());
                      continue
                    }
                    "link" === ef && ("preload" === ff.attributes.rel && "script" === ff.attributes.as || "modulepreload" === ff.attributes.rel) || "link" === ef && "prefetch" === ff.attributes.rel && "string" === typeof ff.attributes.href && "js" === Vf(ff.attributes.href) || ("img" === ef && ff.attributes.srcset && ff.attributes.rr_dataURL ? Lf.setAttribute("rrweb-original-srcset", ff.attributes.srcset) : Lf.setAttribute(If, af.toString()))
                  }
                } catch (nf) {}
              }
          }
          for (const tf in Ef) {
            const If = Ef[tf];
            if ("canvas" === ef && "rr_dataURL" === tf) {
              const ff = bf.createElement("img");
              ff.onload = () => {
                const tf = Lf.getContext("2d");
                tf && tf.drawImage(ff, 0, 0, ff.width, ff.height)
              }, ff.src = If.toString(), Lf.RRNodeType && (Lf.rr_dataURL = If.toString())
            } else if ("img" === ef && "rr_dataURL" === tf) {
              const tf = Lf;
              tf.currentSrc.startsWith("data:") || (tf.setAttribute("rrweb-original-src", ff.attributes.src), tf.src = If.toString())
            }
            if ("rr_width" === tf) Lf.style.setProperty("width", If.toString());
            else if ("rr_height" === tf) Lf.style.setProperty("height", If.toString());
            else if ("rr_mediaCurrentTime" === tf && "number" === typeof If) Lf.currentTime = If;
            else if ("rr_mediaState" === tf) switch (If) {
              case "played":
                Lf.play().catch((ff => console.warn("media playback error", ff)));
                break;
              case "paused":
                Lf.pause()
            } else "rr_mediaPlaybackRate" === tf && "number" === typeof If ? Lf.playbackRate = If : "rr_mediaMuted" === tf && "boolean" === typeof If ? Lf.muted = If : "rr_mediaLoop" === tf && "boolean" === typeof If ? Lf.loop = If : "rr_mediaVolume" === tf && "number" === typeof If ? Lf.volume = If : "rr_open_mode" === tf && Lf.setAttribute("rr_open_mode", If)
          }
          if (ff.isShadowHost)
            if (Lf.shadowRoot)
              for (; Lf.shadowRoot.firstChild;) Lf.shadowRoot.removeChild(Lf.shadowRoot.firstChild);
            else Lf.attachShadow({
              mode: "open"
            });
          return "input" !== ef && "textarea" !== ef || Lf.setAttribute("autocomplete", "off"), Lf
        }
        case af.Text:
          return ff.isStyle && ef ? bf.createTextNode(HI(ff.textContent, Lf)) : bf.createTextNode(ff.textContent);
        case af.CDATA:
          return bf.createCDATASection(ff.textContent);
        case af.Comment:
          return bf.createComment(ff.textContent);
        default:
          return null
      }
    }

    function nb(ff, tf) {
      const {
        doc: If,
        mirror: bf,
        skipChild: ef = !1,
        hackCss: Lf = !0,
        afterAppend: nf,
        cache: Ef
      } = tf;
      if (bf.has(ff.id)) {
        const tf = bf.Ey(ff.id),
          If = bf.getMeta(tf);
        if (sf = ff, (df = If) && sf && df.type === sf.type && (df.type === af.Document ? df.compatMode === sf.compatMode : df.type === af.DocumentType ? df.name === sf.name && df.publicId === sf.publicId && df.systemId === sf.systemId : df.type === af.Comment || df.type === af.Text || df.type === af.CDATA ? df.textContent === sf.textContent : df.type === af.Element && df.tagName === sf.tagName && JSON.stringify(df.attributes) === JSON.stringify(sf.attributes) && df.isSVG === sf.isSVG && df.needBlock === sf.needBlock)) return bf.Ey(ff.id)
      }
      var df, sf;
      let Df = Lb(ff, {
        doc: If,
        hackCss: Lf,
        cache: Ef
      });
      if (!Df) return null;
      if (ff.rootId && bf.Ey(ff.rootId) !== If && bf.replace(ff.rootId, If), ff.type === af.Document && (If.close(), If.open(), "BackCompat" === ff.compatMode && ff.childNodes && ff.childNodes[0].type !== af.DocumentType && (ff.childNodes[0].type === af.Element && "xmlns" in ff.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ff.childNodes[0].attributes.xmlns ? If.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : If.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Df = If), bf.add(Df, ff), (ff.type === af.Document || ff.type === af.Element) && !ef)
        for (const zf of ff.childNodes) {
          const tf = nb(zf, {
            doc: If,
            mirror: bf,
            skipChild: !1,
            hackCss: Lf,
            afterAppend: nf,
            cache: Ef
          });
          if (tf) {
            if (zf.isShadow && rf(Df) && Df.shadowRoot) Df.shadowRoot.appendChild(tf);
            else if (ff.type === af.Document && zf.type == af.Element) {
              const ff = tf;
              let If = null;
              ff.childNodes.forEach((ff => {
                "BODY" === ff.nodeName && (If = ff)
              })), If ? (ff.removeChild(If), Df.appendChild(tf), ff.appendChild(If)) : Df.appendChild(tf)
            } else Df.appendChild(tf);
            nf && nf(tf, zf.id)
          } else console.warn("Failed to rebuild", zf)
        }
      return Df
    }

    function Eb(ff, tf) {
      bb(tf);
      const {
        doc: If,
        onVisit: bf,
        hackCss: ef = !0,
        afterAppend: Lf,
        cache: nf,
        mirror: Ef = new lf
      } = tf, df = nb(ff, {
        doc: If,
        mirror: Ef,
        skipChild: !1,
        hackCss: ef,
        afterAppend: Lf,
        cache: nf
      });
      return function(ff, tf) {
        for (const bf of ff.getIds()) ff.has(bf) && (If = ff.Ey(bf), tf(If));
        var If
      }(Ef, (ff => {
        bf && bf(ff),
          function(ff, tf) {
            const If = tf.getMeta(ff);
            if ((null == If ? void 0 : If.type) !== af.Element) return;
            const bf = ff;
            for (const ef in If.attributes) {
              if (!Object.prototype.hasOwnProperty.call(If.attributes, ef) || !ef.startsWith("rr_")) continue;
              const ff = If.attributes[ef];
              "rr_scrollLeft" === ef && (bf.scrollLeft = ff), "rr_scrollTop" === ef && (bf.scrollTop = ff)
            }
          }(ff, Ef)
      })), df
    }
    var ab = Object.defineProperty,
      db = (ff, tf, If) => ((ff, tf, If) => tf in ff ? ab(ff, tf, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: If
      }) : ff[tf] = If)(ff, "symbol" !== typeof tf ? tf + "" : tf, If),
      cb = Object.defineProperty,
      sb = (ff, tf, If) => ((ff, tf, If) => tf in ff ? cb(ff, tf, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: If
      }) : ff[tf] = If)(ff, "symbol" !== typeof tf ? tf + "" : tf, If);
    Date.now().toString();
    let Db = class {
      constructor() {
        sb(this, "idNodeMap", new Map), sb(this, "nodeMetaMap", new WeakMap)
      }
      getId(ff) {
        var tf;
        if (!ff) return -1;
        return (null == (tf = this.getMeta(ff)) ? void 0 : tf.id) ?? -1
      }
      Ey(ff) {
        return this.idNodeMap.get(ff) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ff) {
        return this.nodeMetaMap.get(ff) || null
      }
      removeNodeFromMap(ff) {
        const tf = this.getId(ff);
        this.idNodeMap.delete(tf), ff.childNodes && ff.childNodes.forEach((ff => this.removeNodeFromMap(ff)))
      }
      has(ff) {
        return this.idNodeMap.has(ff)
      }
      hasNode(ff) {
        return this.nodeMetaMap.has(ff)
      }
      add(ff, tf) {
        const If = tf.id;
        this.idNodeMap.set(If, ff), this.nodeMetaMap.set(ff, tf)
      }
      replace(ff, tf) {
        const If = this.Ey(ff);
        if (If) {
          const ff = this.nodeMetaMap.get(If);
          ff && this.nodeMetaMap.set(tf, ff)
        }
        this.idNodeMap.set(ff, tf)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function zb(ff) {
      return ff && ff.__esModule && Object.prototype.hasOwnProperty.call(ff, "default") ? ff.default : ff
    }

    function ub(ff) {
      if (ff.__esModule) return ff;
      var tf = ff.default;
      if ("function" == typeof tf) {
        var If = function ff() {
          return this instanceof ff ? Reflect.construct(tf, arguments, this.constructor) : tf.apply(this, arguments)
        };
        If.prototype = tf.prototype
      } else If = {};
      return Object.defineProperty(If, "__esModule", {
        value: !0
      }), Object.keys(ff).forEach((function(tf) {
        var bf = Object.getOwnPropertyDescriptor(ff, tf);
        Object.defineProperty(If, tf, bf.get ? bf : {
          enumerable: !0,
          get: function() {
            return ff[tf]
          }
        })
      })), If
    }
    var Xb, ob = {
      exports: {}
    };

    function Cb() {
      if (Xb) return ob.exports;
      Xb = 1;
      var ff = String,
        tf = function() {
          return {
            isColorSupported: !1,
            reset: ff,
            bold: ff,
            dim: ff,
            italic: ff,
            underline: ff,
            inverse: ff,
            hidden: ff,
            strikethrough: ff,
            black: ff,
            red: ff,
            green: ff,
            yellow: ff,
            blue: ff,
            magenta: ff,
            cyan: ff,
            white: ff,
            gray: ff,
            bgBlack: ff,
            bgRed: ff,
            bgGreen: ff,
            bgYellow: ff,
            bgBlue: ff,
            bgMagenta: ff,
            bgCyan: ff,
            bgWhite: ff
          }
        };
      return ob.exports = tf(), ob.exports.createColors = tf, ob.exports
    }
    const wb = ub(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Ub, Jb;

    function rb() {
      if (Jb) return Ub;
      Jb = 1;
      let ff = Cb(),
        tf = wb;
      class If extends Error {
        constructor(ff, tf, bf, ef, Lf, nf) {
          super(ff), this.name = "CssSyntaxError", this.reason = ff, Lf && (this.file = Lf), ef && (this.source = ef), nf && (this.plugin = nf), "undefined" !== typeof tf && "undefined" !== typeof bf && ("number" === typeof tf ? (this.line = tf, this.column = bf) : (this.line = tf.line, this.column = tf.column, this.endLine = bf.line, this.endColumn = bf.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, If)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(If) {
          if (!this.source) return "";
          let bf = this.source;
          null == If && (If = ff.isColorSupported), tf && If && (bf = tf(bf));
          let ef, Lf, nf = bf.split(/\r?\n/),
            Ef = Math.max(this.line - 3, 0),
            af = Math.min(this.line + 2, nf.length),
            df = String(af).length;
          if (If) {
            let {
              bold: tf,
              gray: If,
              red: bf
            } = ff.createColors(!0);
            ef = ff => tf(bf(ff)), Lf = ff => If(ff)
          } else ef = Lf = ff => ff;
          return nf.slice(Ef, af).map(((ff, tf) => {
            let If = Ef + 1 + tf,
              bf = " " + (" " + If).slice(-df) + " | ";
            if (If === this.line) {
              let tf = Lf(bf.replace(/\d/g, " ")) + ff.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ef(">") + Lf(bf) + ff + "\n " + tf + ef("^")
            }
            return " " + Lf(bf) + ff
          })).join("\n")
        }
        toString() {
          let ff = this.showSourceCode();
          return ff && (ff = "\n\n" + ff + "\n"), this.name + ": " + this.message + ff
        }
      }
      return Ub = If, If.default = If, Ub
    }
    var Tb, Ob, kb, Kb, lb, Bb, Qb, Yb, Ab, Sb, Vb, jb, Rb, Pb, yb, mb, hb, vb, Nb, Gb, Zb, xb, ib, Mb, Wb, qb, gb, pb, Fb, Hb, fe, te, Ie, be, ee, Le, ne, Ee, ae, de, ce, se, De, ze, ue, Xe, oe, Ce, we, Ue, Je, re, Te, Oe = {};

    function ke() {
      return Tb || (Tb = 1, Oe.isClean = Symbol("isClean"), Oe.my = Symbol("my")), Oe
    }

    function Ke() {
      if (kb) return Ob;
      kb = 1;
      const ff = {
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
      class tf {
        constructor(ff) {
          this.builder = ff
        }
        atrule(ff, tf) {
          let If = "@" + ff.name,
            bf = ff.params ? this.rawValue(ff, "params") : "";
          if ("undefined" !== typeof ff.raws.afterName ? If += ff.raws.afterName : bf && (If += " "), ff.nodes) this.block(ff, If + bf);
          else {
            let ef = (ff.raws.between || "") + (tf ? ";" : "");
            this.builder(If + bf + ef, ff)
          }
        }
        beforeAfter(ff, tf) {
          let If;
          If = "decl" === ff.type ? this.raw(ff, null, "beforeDecl") : "comment" === ff.type ? this.raw(ff, null, "beforeComment") : "before" === tf ? this.raw(ff, null, "beforeRule") : this.raw(ff, null, "beforeClose");
          let bf = ff.parent,
            ef = 0;
          for (; bf && "root" !== bf.type;) ef += 1, bf = bf.parent;
          if (If.includes("\n")) {
            let tf = this.raw(ff, null, "indent");
            if (tf.length)
              for (let ff = 0; ff < ef; ff++) If += tf
          }
          return If
        }
        block(ff, tf) {
          let If, bf = this.raw(ff, "between", "beforeOpen");
          this.builder(tf + bf + "{", ff, "start"), ff.nodes && ff.nodes.length ? (this.body(ff), If = this.raw(ff, "after")) : If = this.raw(ff, "after", "emptyBody"), If && this.builder(If), this.builder("}", ff, "end")
        }
        body(ff) {
          let tf = ff.nodes.length - 1;
          for (; tf > 0 && "comment" === ff.nodes[tf].type;) tf -= 1;
          let If = this.raw(ff, "semicolon");
          for (let bf = 0; bf < ff.nodes.length; bf++) {
            let ef = ff.nodes[bf],
              Lf = this.raw(ef, "before");
            Lf && this.builder(Lf), this.stringify(ef, tf !== bf || If)
          }
        }
        comment(ff) {
          let tf = this.raw(ff, "left", "commentLeft"),
            If = this.raw(ff, "right", "commentRight");
          this.builder("/*" + tf + ff.text + If + "*/", ff)
        }
        decl(ff, tf) {
          let If = this.raw(ff, "between", "colon"),
            bf = ff.prop + If + this.rawValue(ff, "value");
          ff.important && (bf += ff.raws.important || " !important"), tf && (bf += ";"), this.builder(bf, ff)
        }
        document(ff) {
          this.body(ff)
        }
        raw(tf, If, bf) {
          let ef;
          if (bf || (bf = If), If && (ef = tf.raws[If], "undefined" !== typeof ef)) return ef;
          let Lf = tf.parent;
          if ("before" === bf) {
            if (!Lf || "root" === Lf.type && Lf.first === tf) return "";
            if (Lf && "document" === Lf.type) return ""
          }
          if (!Lf) return ff[bf];
          let nf = tf.root();
          if (nf.rawCache || (nf.rawCache = {}), "undefined" !== typeof nf.rawCache[bf]) return nf.rawCache[bf];
          if ("before" === bf || "after" === bf) return this.beforeAfter(tf, bf);
          {
            let ff = "raw" + ((Ef = bf)[0].toUpperCase() + Ef.slice(1));
            this[ff] ? ef = this[ff](nf, tf) : nf.walk((ff => {
              if (ef = ff.raws[If], "undefined" !== typeof ef) return !1
            }))
          }
          var Ef;
          return "undefined" === typeof ef && (ef = ff[bf]), nf.rawCache[bf] = ef, ef
        }
        rawBeforeClose(ff) {
          let tf;
          return ff.walk((ff => {
            if (ff.nodes && ff.nodes.length > 0 && "undefined" !== typeof ff.raws.after) return tf = ff.raws.after, tf.includes("\n") && (tf = tf.replace(/[^\n]+$/, "")), !1
          })), tf && (tf = tf.replace(/\S/g, "")), tf
        }
        rawBeforeComment(ff, tf) {
          let If;
          return ff.walkComments((ff => {
            if ("undefined" !== typeof ff.raws.before) return If = ff.raws.before, If.includes("\n") && (If = If.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof If ? If = this.raw(tf, null, "beforeDecl") : If && (If = If.replace(/\S/g, "")), If
        }
        rawBeforeDecl(ff, tf) {
          let If;
          return ff.walkDecls((ff => {
            if ("undefined" !== typeof ff.raws.before) return If = ff.raws.before, If.includes("\n") && (If = If.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof If ? If = this.raw(tf, null, "beforeRule") : If && (If = If.replace(/\S/g, "")), If
        }
        rawBeforeOpen(ff) {
          let tf;
          return ff.walk((ff => {
            if ("decl" !== ff.type && (tf = ff.raws.between, "undefined" !== typeof tf)) return !1
          })), tf
        }
        rawBeforeRule(ff) {
          let tf;
          return ff.walk((If => {
            if (If.nodes && (If.parent !== ff || ff.first !== If) && "undefined" !== typeof If.raws.before) return tf = If.raws.before, tf.includes("\n") && (tf = tf.replace(/[^\n]+$/, "")), !1
          })), tf && (tf = tf.replace(/\S/g, "")), tf
        }
        rawColon(ff) {
          let tf;
          return ff.walkDecls((ff => {
            if ("undefined" !== typeof ff.raws.between) return tf = ff.raws.between.replace(/[^\s:]/g, ""), !1
          })), tf
        }
        rawEmptyBody(ff) {
          let tf;
          return ff.walk((ff => {
            if (ff.nodes && 0 === ff.nodes.length && (tf = ff.raws.after, "undefined" !== typeof tf)) return !1
          })), tf
        }
        rawIndent(ff) {
          if (ff.raws.indent) return ff.raws.indent;
          let tf;
          return ff.walk((If => {
            let bf = If.parent;
            if (bf && bf !== ff && bf.parent && bf.parent === ff && "undefined" !== typeof If.raws.before) {
              let ff = If.raws.before.split("\n");
              return tf = ff[ff.length - 1], tf = tf.replace(/\S/g, ""), !1
            }
          })), tf
        }
        rawSemicolon(ff) {
          let tf;
          return ff.walk((ff => {
            if (ff.nodes && ff.nodes.length && "decl" === ff.last.type && (tf = ff.raws.semicolon, "undefined" !== typeof tf)) return !1
          })), tf
        }
        rawValue(ff, tf) {
          let If = ff[tf],
            bf = ff.raws[tf];
          return bf && bf.value === If ? bf.raw : If
        }
        root(ff) {
          this.body(ff), ff.raws.after && this.builder(ff.raws.after)
        }
        rule(ff) {
          this.block(ff, this.rawValue(ff, "selector")), ff.raws.ownSemicolon && this.builder(ff.raws.ownSemicolon, ff, "end")
        }
        stringify(ff, tf) {
          if (!this[ff.type]) throw new Error("Unknown AST node type " + ff.type + ". Maybe you need to change PostCSS stringifier.");
          this[ff.type](ff, tf)
        }
      }
      return Ob = tf, tf.default = tf, Ob
    }

    function le() {
      if (lb) return Kb;
      lb = 1;
      let ff = Ke();

      function tf(tf, If) {
        new ff(If).stringify(tf)
      }
      return Kb = tf, tf.default = tf, Kb
    }

    function Be() {
      if (Qb) return Bb;
      Qb = 1;
      let {
        isClean: ff,
        my: tf
      } = ke(), If = rb(), bf = Ke(), ef = le();

      function Lf(ff, tf) {
        let If = new ff.constructor;
        for (let bf in ff) {
          if (!Object.prototype.hasOwnProperty.call(ff, bf)) continue;
          if ("proxyCache" === bf) continue;
          let ef = ff[bf],
            nf = typeof ef;
          "parent" === bf && "object" === nf ? tf && (If[bf] = tf) : "source" === bf ? If[bf] = ef : Array.isArray(ef) ? If[bf] = ef.map((ff => Lf(ff, If))) : ("object" === nf && null !== ef && (ef = Lf(ef)), If[bf] = ef)
        }
        return If
      }
      class nf {
        constructor() {
          let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ff] = !1, this[tf] = !0;
          for (let ff in If)
            if ("nodes" === ff) {
              this.nodes = [];
              for (let tf of If[ff]) "function" === typeof tf.clone ? this.append(tf.clone()) : this.append(tf)
            } else this[ff] = If[ff]
        }
        addToError(ff) {
          if (ff.postcssNode = this, ff.stack && this.source && /\n\s{4}at /.test(ff.stack)) {
            let tf = this.source;
            ff.stack = ff.stack.replace(/\n\s{4}at /, `$&${tf.input.from}:${tf.start.line}:${tf.start.column}$&`)
          }
          return ff
        }
        after(ff) {
          return this.parent.insertAfter(this, ff), this
        }
        assign() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let tf in ff) this[tf] = ff[tf];
          return this
        }
        before(ff) {
          return this.parent.insertBefore(this, ff), this
        }
        cleanRaws(ff) {
          delete this.raws.before, delete this.raws.after, ff || delete this.raws.between
        }
        clone() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tf = Lf(this);
          for (let If in ff) tf[If] = ff[If];
          return tf
        }
        cloneAfter() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tf = this.clone(ff);
          return this.parent.insertAfter(this, tf), tf
        }
        cloneBefore() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            tf = this.clone(ff);
          return this.parent.insertBefore(this, tf), tf
        }
        error(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: If,
              start: bf
            } = this.rangeBy(tf);
            return this.source.input.error(ff, {
              column: bf.column,
              line: bf.line
            }, {
              column: If.column,
              line: If.line
            }, tf)
          }
          return new If(ff)
        }
        getProxyProcessor() {
          return {
            get: (ff, tf) => "proxyOf" === tf ? ff : "root" === tf ? () => ff.root().toProxy() : ff[tf],
            set: (ff, tf, If) => (ff[tf] === If || (ff[tf] = If, "prop" !== tf && "value" !== tf && "name" !== tf && "params" !== tf && "important" !== tf && "text" !== tf || ff.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ff]) {
            this[ff] = !1;
            let tf = this;
            for (; tf = tf.parent;) tf[ff] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ff = this.parent.index(this);
          return this.parent.nodes[ff + 1]
        }
        positionBy(ff, tf) {
          let If = this.source.start;
          if (ff.index) If = this.positionInside(ff.index, tf);
          else if (ff.word) {
            let bf = (tf = this.toString()).indexOf(ff.word); - 1 !== bf && (If = this.positionInside(bf, tf))
          }
          return If
        }
        positionInside(ff, tf) {
          let If = tf || this.toString(),
            bf = this.source.start.column,
            ef = this.source.start.line;
          for (let Lf = 0; Lf < ff; Lf++) "\n" === If[Lf] ? (bf = 1, ef += 1) : bf += 1;
          return {
            column: bf,
            line: ef
          }
        }
        prev() {
          if (!this.parent) return;
          let ff = this.parent.index(this);
          return this.parent.nodes[ff - 1]
        }
        rangeBy(ff) {
          let tf = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            If = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: tf.column + 1,
              line: tf.line
            };
          if (ff.word) {
            let bf = this.toString(),
              ef = bf.indexOf(ff.word); - 1 !== ef && (tf = this.positionInside(ef, bf), If = this.positionInside(ef + ff.word.length, bf))
          } else ff.start ? tf = {
            column: ff.start.column,
            line: ff.start.line
          } : ff.index && (tf = this.positionInside(ff.index)), ff.end ? If = {
            column: ff.end.column,
            line: ff.end.line
          } : "number" === typeof ff.endIndex ? If = this.positionInside(ff.endIndex) : ff.index && (If = this.positionInside(ff.index + 1));
          return (If.line < tf.line || If.line === tf.line && If.column <= tf.column) && (If = {
            column: tf.column + 1,
            line: tf.line
          }), {
            end: If,
            start: tf
          }
        }
        raw(ff, tf) {
          return (new bf).raw(this, ff, tf)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let bf = this,
              ef = !1;
            for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
            for (let ff of tf) ff === this ? ef = !0 : ef ? (this.parent.insertAfter(bf, ff), bf = ff) : this.parent.insertBefore(bf, ff);
            ef || this.remove()
          }
          return this
        }
        root() {
          let ff = this;
          for (; ff.parent && "document" !== ff.parent.type;) ff = ff.parent;
          return ff
        }
        toJSON(ff, tf) {
          let If = {},
            bf = null == tf;
          tf = tf || new Map;
          let ef = 0;
          for (let Lf in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Lf)) continue;
            if ("parent" === Lf || "proxyCache" === Lf) continue;
            let ff = this[Lf];
            if (Array.isArray(ff)) If[Lf] = ff.map((ff => "object" === typeof ff && ff.toJSON ? ff.toJSON(null, tf) : ff));
            else if ("object" === typeof ff && ff.toJSON) If[Lf] = ff.toJSON(null, tf);
            else if ("source" === Lf) {
              let bf = tf.get(ff.input);
              null == bf && (bf = ef, tf.set(ff.input, ef), ef++), If[Lf] = {
                end: ff.end,
                inputId: bf,
                start: ff.start
              }
            } else If[Lf] = ff
          }
          return bf && (If.inputs = [...tf.keys()].map((ff => ff.toJSON()))), If
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ef;
          ff.stringify && (ff = ff.stringify);
          let tf = "";
          return ff(this, (ff => {
            tf += ff
          })), tf
        }
        warn(ff, tf, If) {
          let bf = {
            node: this
          };
          for (let ef in If) bf[ef] = If[ef];
          return ff.warn(tf, bf)
        }
        get proxyOf() {
          return this
        }
      }
      return Bb = nf, nf.default = nf, Bb
    }

    function Qe() {
      if (Ab) return Yb;
      Ab = 1;
      let ff = Be();
      class tf extends ff {
        constructor(ff) {
          ff && "undefined" !== typeof ff.value && "string" !== typeof ff.value && (ff = {
            ...ff,
            value: String(ff.value)
          }), super(ff), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Yb = tf, tf.default = tf, Yb
    }

    function Ye() {
      if (Vb) return Sb;
      Vb = 1;
      return Sb = {
        nanoid: function() {
          let ff = "",
            tf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; tf--;) ff += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ff
        },
        customAlphabet: function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let If = "",
              bf = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tf;
            for (; bf--;) If += ff[Math.random() * ff.length | 0];
            return If
          }
        }
      }, Sb
    }

    function Ae() {
      if (Rb) return jb;
      Rb = 1;
      let {
        SourceMapConsumer: ff,
        SourceMapGenerator: tf
      } = wb, {
        existsSync: If,
        readFileSync: bf
      } = wb, {
        dirname: ef,
        join: Lf
      } = wb;
      class nf {
        constructor(ff, tf) {
          if (!1 === tf.map) return;
          this.loadAnnotation(ff), this.inline = this.startWith(this.annotation, "data:");
          let If = tf.map ? tf.map.prev : void 0,
            bf = this.loadMap(tf.from, If);
          !this.mapFile && tf.from && (this.mapFile = tf.from), this.mapFile && (this.root = ef(this.mapFile)), bf && (this.text = bf)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ff(this.text)), this.consumerCache
        }
        decodeInline(ff) {
          if (/^data:application\/json;charset=utf-?8,/.test(ff) || /^data:application\/json,/.test(ff)) return decodeURIComponent(ff.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ff) || /^data:application\/json;base64,/.test(ff)) return tf = ff.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(tf, "base64").toString() : window.atob(tf);
          var tf;
          let If = ff.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + If)
        }
        getAnnotationURL(ff) {
          return ff.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ff) {
          return "object" === typeof ff && ("string" === typeof ff.mappings || "string" === typeof ff._mappings || Array.isArray(ff.sections))
        }
        loadAnnotation(ff) {
          let tf = ff.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!tf) return;
          let If = ff.lastIndexOf(tf.pop()),
            bf = ff.indexOf("*/", If);
          If > -1 && bf > -1 && (this.annotation = this.getAnnotationURL(ff.substring(If, bf)))
        }
        loadFile(ff) {
          if (this.root = ef(ff), If(ff)) return this.mapFile = ff, bf(ff, "utf-8").toString().trim()
        }
        loadMap(If, bf) {
          if (!1 === bf) return !1;
          if (bf) {
            if ("string" === typeof bf) return bf;
            if ("function" !== typeof bf) {
              if (bf instanceof ff) return tf.fromSourceMap(bf).toString();
              if (bf instanceof tf) return bf.toString();
              if (this.isMap(bf)) return JSON.stringify(bf);
              throw new Error("Unsupported previous source map format: " + bf.toString())
            } {
              let ff = bf(If);
              if (ff) {
                let tf = this.loadFile(ff);
                if (!tf) throw new Error("Unable to load previous source map: " + ff.toString());
                return tf
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ff = this.annotation;
              return If && (ff = Lf(ef(If), ff)), this.loadFile(ff)
            }
          }
        }
        startWith(ff, tf) {
          return !!ff && ff.substr(0, tf.length) === tf
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return jb = nf, nf.default = nf, jb
    }

    function Se() {
      if (yb) return Pb;
      yb = 1;
      let {
        SourceMapConsumer: ff,
        SourceMapGenerator: tf
      } = wb, {
        fileURLToPath: If,
        pathToFileURL: bf
      } = wb, {
        isAbsolute: ef,
        resolve: Lf
      } = wb, {
        nanoid: nf
      } = Ye(), Ef = wb, af = rb(), df = Ae(), sf = Symbol("fromOffsetCache"), Df = Boolean(ff && tf), zf = Boolean(Lf && ef);
      class uf {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ff || "undefined" === typeof ff || "object" === typeof ff && !ff.toString) throw new Error(`PostCSS received ${ff} instead of CSS string`);
          if (this.css = ff.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, tf.from && (!zf || /^\w+:\/\//.test(tf.from) || ef(tf.from) ? this.file = tf.from : this.file = Lf(tf.from)), zf && Df) {
            let ff = new df(this.css, tf);
            if (ff.text) {
              this.map = ff;
              let tf = ff.consumer().file;
              !this.file && tf && (this.file = this.mapResolve(tf))
            }
          }
          this.file || (this.id = "<input css " + nf(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ff, tf, If) {
          let ef, Lf, nf, Ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (tf && "object" === typeof tf) {
            let ff = tf,
              bf = If;
            if ("number" === typeof ff.offset) {
              let bf = this.fromOffset(ff.offset);
              tf = bf.line, If = bf.col
            } else tf = ff.line, If = ff.column;
            if ("number" === typeof bf.offset) {
              let ff = this.fromOffset(bf.offset);
              Lf = ff.line, nf = ff.col
            } else Lf = bf.line, nf = bf.column
          } else if (!If) {
            let ff = this.fromOffset(tf);
            tf = ff.line, If = ff.col
          }
          let df = this.origin(tf, If, Lf, nf);
          return ef = df ? new af(ff, void 0 === df.endLine ? df.line : {
            column: df.column,
            line: df.line
          }, void 0 === df.endLine ? df.column : {
            column: df.endColumn,
            line: df.endLine
          }, df.source, df.file, Ef.plugin) : new af(ff, void 0 === Lf ? tf : {
            column: If,
            line: tf
          }, void 0 === Lf ? If : {
            column: nf,
            line: Lf
          }, this.css, this.file, Ef.plugin), ef.input = {
            column: If,
            endColumn: nf,
            endLine: Lf,
            line: tf,
            source: this.css
          }, this.file && (bf && (ef.input.url = bf(this.file).toString()), ef.input.file = this.file), ef
        }
        fromOffset(ff) {
          let tf, If;
          if (this[sf]) If = this[sf];
          else {
            let ff = this.css.split("\n");
            If = new Array(ff.length);
            let tf = 0;
            for (let bf = 0, ef = ff.length; bf < ef; bf++) If[bf] = tf, tf += ff[bf].length + 1;
            this[sf] = If
          }
          tf = If[If.length - 1];
          let bf = 0;
          if (ff >= tf) bf = If.length - 1;
          else {
            let tf, ef = If.length - 2;
            for (; bf < ef;)
              if (tf = bf + (ef - bf >> 1), ff < If[tf]) ef = tf - 1;
              else {
                if (!(ff >= If[tf + 1])) {
                  bf = tf;
                  break
                }
                bf = tf + 1
              }
          }
          return {
            col: ff - If[bf] + 1,
            line: bf + 1
          }
        }
        mapResolve(ff) {
          return /^\w+:\/\//.test(ff) ? ff : Lf(this.map.consumer().sourceRoot || this.map.root || ".", ff)
        }
        origin(ff, tf, Lf, nf) {
          if (!this.map) return !1;
          let Ef, af, df = this.map.consumer(),
            sf = df.originalPositionFor({
              column: tf,
              line: ff
            });
          if (!sf.source) return !1;
          "number" === typeof Lf && (Ef = df.originalPositionFor({
            column: nf,
            line: Lf
          })), af = ef(sf.source) ? bf(sf.source) : new URL(sf.source, this.map.consumer().sourceRoot || bf(this.map.mapFile));
          let Df = {
            column: sf.column,
            endColumn: Ef && Ef.column,
            endLine: Ef && Ef.line,
            line: sf.line,
            url: af.toString()
          };
          if ("file:" === af.protocol) {
            if (!If) throw new Error("file: protocol is not available in this PostCSS build");
            Df.file = If(af)
          }
          let zf = df.sourceContentFor(sf.source);
          return zf && (Df.source = zf), Df
        }
        toJSON() {
          let ff = {};
          for (let tf of ["hasBOM", "css", "file", "id"]) null != this[tf] && (ff[tf] = this[tf]);
          return this.map && (ff.map = {
            ...this.map
          }, ff.map.consumerCache && (ff.map.consumerCache = void 0)), ff
        }
        get from() {
          return this.file || this.id
        }
      }
      return Pb = uf, uf.default = uf, Ef && Ef.registerInput && Ef.registerInput(uf), Pb
    }

    function Ve() {
      if (hb) return mb;
      hb = 1;
      let {
        SourceMapConsumer: ff,
        SourceMapGenerator: tf
      } = wb, {
        dirname: If,
        relative: bf,
        resolve: ef,
        sep: Lf
      } = wb, {
        pathToFileURL: nf
      } = wb, Ef = Se(), af = Boolean(ff && tf), df = Boolean(If && ef && bf && Lf);
      return mb = class {
        constructor(ff, tf, If, bf) {
          this.stringify = ff, this.mapOpts = If.map || {}, this.root = tf, this.opts = If, this.css = bf, this.originalCSS = bf, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ff;
          ff = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let tf = "\n";
          this.css.includes("\r\n") && (tf = "\r\n"), this.css += tf + "/*# sourceMappingURL=" + ff + " */"
        }
        applyPrevMaps() {
          for (let tf of this.previous()) {
            let bf, ef = this.toUrl(this.path(tf.file)),
              Lf = tf.root || If(tf.file);
            !1 === this.mapOpts.sourcesContent ? (bf = new ff(tf.text), bf.sourcesContent && (bf.sourcesContent = null)) : bf = tf.consumer(), this.map.applySourceMap(bf, ef, this.toUrl(this.path(Lf)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ff;
              for (let tf = this.root.nodes.length - 1; tf >= 0; tf--) ff = this.root.nodes[tf], "comment" === ff.type && 0 === ff.text.indexOf("# sourceMappingURL=") && this.root.removeChild(tf)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), df && af && this.isMap()) return this.generateMap();
          {
            let ff = "";
            return this.stringify(this.root, (tf => {
              ff += tf
            })), [ff]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ff = this.previous()[0].consumer();
            ff.file = this.outputFile(), this.map = tf.fromSourceMap(ff, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new tf({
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
          this.css = "", this.map = new tf({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ff, If, bf = 1,
            ef = 1,
            Lf = "<no source>",
            nf = {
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
          this.stringify(this.root, ((tf, Ef, af) => {
            if (this.css += tf, Ef && "end" !== af && (nf.generated.line = bf, nf.generated.column = ef - 1, Ef.source && Ef.source.start ? (nf.source = this.sourcePath(Ef), nf.original.line = Ef.source.start.line, nf.original.column = Ef.source.start.column - 1, this.map.addMapping(nf)) : (nf.source = Lf, nf.original.line = 1, nf.original.column = 0, this.map.addMapping(nf))), ff = tf.match(/\n/g), ff ? (bf += ff.length, If = tf.lastIndexOf("\n"), ef = tf.length - If) : ef += tf.length, Ef && "start" !== af) {
              let ff = Ef.parent || {
                raws: {}
              };
              ("decl" === Ef.type || "atrule" === Ef.type && !Ef.nodes) && Ef === ff.last && !ff.raws.semicolon || (Ef.source && Ef.source.end ? (nf.source = this.sourcePath(Ef), nf.original.line = Ef.source.end.line, nf.original.column = Ef.source.end.column - 1, nf.generated.line = bf, nf.generated.column = ef - 2, this.map.addMapping(nf)) : (nf.source = Lf, nf.original.line = 1, nf.original.column = 0, nf.generated.line = bf, nf.generated.column = ef - 1, this.map.addMapping(nf)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ff => ff.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ff = this.mapOpts.annotation;
          return ("undefined" === typeof ff || !0 === ff) && (!this.previous().length || this.previous().some((ff => ff.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ff => ff.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ff) {
          if (this.mapOpts.absolute) return ff;
          if (60 === ff.charCodeAt(0)) return ff;
          if (/^\w+:\/\//.test(ff)) return ff;
          let tf = this.memoizedPaths.get(ff);
          if (tf) return tf;
          let Lf = this.opts.to ? If(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Lf = If(ef(Lf, this.mapOpts.annotation)));
          let nf = bf(Lf, ff);
          return this.memoizedPaths.set(ff, nf), nf
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ff => {
              if (ff.source && ff.source.input.map) {
                let tf = ff.source.input.map;
                this.previousMaps.includes(tf) || this.previousMaps.push(tf)
              }
            }));
            else {
              let ff = new Ef(this.originalCSS, this.opts);
              ff.map && this.previousMaps.push(ff.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ff = {};
          if (this.root) this.root.walk((tf => {
            if (tf.source) {
              let If = tf.source.input.from;
              if (If && !ff[If]) {
                ff[If] = !0;
                let bf = this.usesFileUrls ? this.toFileUrl(If) : this.toUrl(this.path(If));
                this.map.setSourceContent(bf, tf.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ff = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ff, this.css)
          }
        }
        sourcePath(ff) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ff.source.input.from) : this.toUrl(this.path(ff.source.input.from))
        }
        toBase64(ff) {
          return Buffer ? Buffer.from(ff).toString("base64") : window.btoa(unescape(encodeURIComponent(ff)))
        }
        toFileUrl(ff) {
          let tf = this.memoizedFileURLs.get(ff);
          if (tf) return tf;
          if (nf) {
            let tf = nf(ff).toString();
            return this.memoizedFileURLs.set(ff, tf), tf
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ff) {
          let tf = this.memoizedURLs.get(ff);
          if (tf) return tf;
          "\\" === Lf && (ff = ff.replace(/\\/g, "/"));
          let If = encodeURI(ff).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ff, If), If
        }
      }
    }

    function je() {
      if (Nb) return vb;
      Nb = 1;
      let ff = Be();
      class tf extends ff {
        constructor(ff) {
          super(ff), this.type = "comment"
        }
      }
      return vb = tf, tf.default = tf, vb
    }

    function Re() {
      if (Zb) return Gb;
      Zb = 1;
      let ff, tf, If, bf, {
          isClean: ef,
          my: Lf
        } = ke(),
        nf = Qe(),
        Ef = je(),
        af = Be();

      function df(ff) {
        return ff.map((ff => (ff.nodes && (ff.nodes = df(ff.nodes)), delete ff.source, ff)))
      }

      function sf(ff) {
        if (ff[ef] = !1, ff.proxyOf.nodes)
          for (let tf of ff.proxyOf.nodes) sf(tf)
      }
      class Df extends af {
        append() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          for (let bf of tf) {
            let ff = this.normalize(bf, this.last);
            for (let tf of ff) this.proxyOf.nodes.push(tf)
          }
          return this.markDirty(), this
        }
        cleanRaws(ff) {
          if (super.cleanRaws(ff), this.nodes)
            for (let tf of this.nodes) tf.cleanRaws(ff)
        }
        each(ff) {
          if (!this.proxyOf.nodes) return;
          let tf, If, bf = this.getIterator();
          for (; this.indexes[bf] < this.proxyOf.nodes.length && (tf = this.indexes[bf], If = ff(this.proxyOf.nodes[tf], tf), !1 !== If);) this.indexes[bf] += 1;
          return delete this.indexes[bf], If
        }
        every(ff) {
          return this.nodes.every(ff)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ff = this.lastEach;
          return this.indexes[ff] = 0, ff
        }
        getProxyProcessor() {
          return {
            get: (ff, tf) => "proxyOf" === tf ? ff : ff[tf] ? "each" === tf || "string" === typeof tf && tf.startsWith("walk") ? function() {
              for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
              return ff[tf](...bf.map((ff => "function" === typeof ff ? (tf, If) => ff(tf.toProxy(), If) : ff)))
            } : "every" === tf || "some" === tf ? If => ff[tf]((function(ff) {
              for (var tf = arguments.length, bf = new Array(tf > 1 ? tf - 1 : 0), ef = 1; ef < tf; ef++) bf[ef - 1] = arguments[ef];
              return If(ff.toProxy(), ...bf)
            })) : "root" === tf ? () => ff.root().toProxy() : "nodes" === tf ? ff.nodes.map((ff => ff.toProxy())) : "first" === tf || "last" === tf ? ff[tf].toProxy() : ff[tf] : ff[tf],
            set: (ff, tf, If) => (ff[tf] === If || (ff[tf] = If, "name" !== tf && "params" !== tf && "selector" !== tf || ff.markDirty()), !0)
          }
        }
        index(ff) {
          return "number" === typeof ff ? ff : (ff.proxyOf && (ff = ff.proxyOf), this.proxyOf.nodes.indexOf(ff))
        }
        insertAfter(ff, tf) {
          let If, bf = this.index(ff),
            ef = this.normalize(tf, this.proxyOf.nodes[bf]).reverse();
          bf = this.index(ff);
          for (let Lf of ef) this.proxyOf.nodes.splice(bf + 1, 0, Lf);
          for (let Lf in this.indexes) If = this.indexes[Lf], bf < If && (this.indexes[Lf] = If + ef.length);
          return this.markDirty(), this
        }
        insertBefore(ff, tf) {
          let If, bf = this.index(ff),
            ef = 0 === bf && "prepend",
            Lf = this.normalize(tf, this.proxyOf.nodes[bf], ef).reverse();
          bf = this.index(ff);
          for (let nf of Lf) this.proxyOf.nodes.splice(bf, 0, nf);
          for (let nf in this.indexes) If = this.indexes[nf], bf <= If && (this.indexes[nf] = If + Lf.length);
          return this.markDirty(), this
        }
        normalize(bf, af) {
          if ("string" === typeof bf) bf = df(ff(bf).nodes);
          else if ("undefined" === typeof bf) bf = [];
          else if (Array.isArray(bf)) {
            bf = bf.slice(0);
            for (let ff of bf) ff.parent && ff.parent.removeChild(ff, "ignore")
          } else if ("root" === bf.type && "document" !== this.type) {
            bf = bf.nodes.slice(0);
            for (let ff of bf) ff.parent && ff.parent.removeChild(ff, "ignore")
          } else if (bf.type) bf = [bf];
          else if (bf.prop) {
            if ("undefined" === typeof bf.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof bf.value && (bf.value = String(bf.value)), bf = [new nf(bf)]
          } else if (bf.selector) bf = [new tf(bf)];
          else if (bf.name) bf = [new If(bf)];
          else {
            if (!bf.text) throw new Error("Unknown node type in node creation");
            bf = [new Ef(bf)]
          }
          return bf.map((ff => (ff[Lf] || Df.rebuild(ff), (ff = ff.proxyOf).parent && ff.parent.removeChild(ff), ff[ef] && sf(ff), "undefined" === typeof ff.raws.before && af && "undefined" !== typeof af.raws.before && (ff.raws.before = af.raws.before.replace(/\S/g, "")), ff.parent = this.proxyOf, ff)))
        }
        prepend() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          tf = tf.reverse();
          for (let bf of tf) {
            let ff = this.normalize(bf, this.first, "prepend").reverse();
            for (let tf of ff) this.proxyOf.nodes.unshift(tf);
            for (let tf in this.indexes) this.indexes[tf] = this.indexes[tf] + ff.length
          }
          return this.markDirty(), this
        }
        push(ff) {
          return ff.parent = this, this.proxyOf.nodes.push(ff), this
        }
        removeAll() {
          for (let ff of this.proxyOf.nodes) ff.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ff) {
          let tf;
          ff = this.index(ff), this.proxyOf.nodes[ff].parent = void 0, this.proxyOf.nodes.splice(ff, 1);
          for (let If in this.indexes) tf = this.indexes[If], tf >= ff && (this.indexes[If] = tf - 1);
          return this.markDirty(), this
        }
        replaceValues(ff, tf, If) {
          return If || (If = tf, tf = {}), this.walkDecls((bf => {
            tf.props && !tf.props.includes(bf.prop) || tf.fast && !bf.value.includes(tf.fast) || (bf.value = bf.value.replace(ff, If))
          })), this.markDirty(), this
        }
        some(ff) {
          return this.nodes.some(ff)
        }
        walk(ff) {
          return this.each(((tf, If) => {
            let bf;
            try {
              bf = ff(tf, If)
            } catch (ef) {
              throw tf.addToError(ef)
            }
            return !1 !== bf && tf.walk && (bf = tf.walk(ff)), bf
          }))
        }
        walkAtRules(ff, tf) {
          return tf ? ff instanceof RegExp ? this.walk(((If, bf) => {
            if ("atrule" === If.type && ff.test(If.name)) return tf(If, bf)
          })) : this.walk(((If, bf) => {
            if ("atrule" === If.type && If.name === ff) return tf(If, bf)
          })) : (tf = ff, this.walk(((ff, If) => {
            if ("atrule" === ff.type) return tf(ff, If)
          })))
        }
        walkComments(ff) {
          return this.walk(((tf, If) => {
            if ("comment" === tf.type) return ff(tf, If)
          }))
        }
        walkDecls(ff, tf) {
          return tf ? ff instanceof RegExp ? this.walk(((If, bf) => {
            if ("decl" === If.type && ff.test(If.prop)) return tf(If, bf)
          })) : this.walk(((If, bf) => {
            if ("decl" === If.type && If.prop === ff) return tf(If, bf)
          })) : (tf = ff, this.walk(((ff, If) => {
            if ("decl" === ff.type) return tf(ff, If)
          })))
        }
        walkRules(ff, tf) {
          return tf ? ff instanceof RegExp ? this.walk(((If, bf) => {
            if ("rule" === If.type && ff.test(If.selector)) return tf(If, bf)
          })) : this.walk(((If, bf) => {
            if ("rule" === If.type && If.selector === ff) return tf(If, bf)
          })) : (tf = ff, this.walk(((ff, If) => {
            if ("rule" === ff.type) return tf(ff, If)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Df.registerParse = tf => {
        ff = tf
      }, Df.registerRule = ff => {
        tf = ff
      }, Df.registerAtRule = ff => {
        If = ff
      }, Df.registerRoot = ff => {
        bf = ff
      }, Gb = Df, Df.default = Df, Df.rebuild = ff => {
        "atrule" === ff.type ? Object.setPrototypeOf(ff, If.prototype) : "rule" === ff.type ? Object.setPrototypeOf(ff, tf.prototype) : "decl" === ff.type ? Object.setPrototypeOf(ff, nf.prototype) : "comment" === ff.type ? Object.setPrototypeOf(ff, Ef.prototype) : "root" === ff.type && Object.setPrototypeOf(ff, bf.prototype), ff[Lf] = !0, ff.nodes && ff.nodes.forEach((ff => {
          Df.rebuild(ff)
        }))
      }, Gb
    }

    function Pe() {
      if (ib) return xb;
      ib = 1;
      let ff, tf, If = Re();
      class bf extends If {
        constructor(ff) {
          super({
            type: "document",
            ...ff
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ff(new tf, this, If).stringify()
        }
      }
      return bf.registerLazyResult = tf => {
        ff = tf
      }, bf.registerProcessor = ff => {
        tf = ff
      }, xb = bf, bf.default = bf, xb
    }

    function ye() {
      if (Wb) return Mb;
      Wb = 1;
      let ff = {};
      return Mb = function(tf) {
        ff[tf] || (ff[tf] = !0, "undefined" !== typeof console && console.warn && console.warn(tf))
      }
    }

    function me() {
      if (gb) return qb;
      gb = 1;
      class ff {
        constructor(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ff, tf.node && tf.node.source) {
            let ff = tf.node.rangeBy(tf);
            this.line = ff.start.line, this.column = ff.start.column, this.endLine = ff.end.line, this.endColumn = ff.end.column
          }
          for (let If in tf) this[If] = tf[If]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return qb = ff, ff.default = ff, qb
    }

    function he() {
      if (Fb) return pb;
      Fb = 1;
      let ff = me();
      class tf {
        constructor(ff, tf, If) {
          this.processor = ff, this.messages = [], this.root = tf, this.opts = If, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(tf) {
          let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          If.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (If.plugin = this.lastPlugin.postcssPlugin);
          let bf = new ff(tf, If);
          return this.messages.push(bf), bf
        }
        warnings() {
          return this.messages.filter((ff => "warning" === ff.type))
        }
        get content() {
          return this.css
        }
      }
      return pb = tf, tf.default = tf, pb
    }

    function ve() {
      if (Ie) return te;
      Ie = 1;
      let ff = Re();
      class tf extends ff {
        constructor(ff) {
          super(ff), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return te = tf, tf.default = tf, ff.registerAtRule(tf), te
    }

    function Ne() {
      if (ee) return be;
      ee = 1;
      let ff, tf, If = Re();
      class bf extends If {
        constructor(ff) {
          super(ff), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ff, tf, If) {
          let bf = super.normalize(ff);
          if (tf)
            if ("prepend" === If) this.nodes.length > 1 ? tf.raws.before = this.nodes[1].raws.before : delete tf.raws.before;
            else if (this.first !== tf)
            for (let ef of bf) ef.raws.before = tf.raws.before;
          return bf
        }
        removeChild(ff, tf) {
          let If = this.index(ff);
          return !tf && 0 === If && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[If].raws.before), super.removeChild(ff)
        }
        toResult() {
          let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ff(new tf, this, If).stringify()
        }
      }
      return bf.registerLazyResult = tf => {
        ff = tf
      }, bf.registerProcessor = ff => {
        tf = ff
      }, be = bf, bf.default = bf, If.registerRoot(bf), be
    }

    function Ge() {
      if (ne) return Le;
      ne = 1;
      let ff = {
        comma: tf => ff.split(tf, [","], !0),
        space: tf => ff.split(tf, [" ", "\n", "\t"]),
        split(ff, tf, If) {
          let bf = [],
            ef = "",
            Lf = !1,
            nf = 0,
            Ef = !1,
            af = "",
            df = !1;
          for (let sf of ff) df ? df = !1 : "\\" === sf ? df = !0 : Ef ? sf === af && (Ef = !1) : '"' === sf || "'" === sf ? (Ef = !0, af = sf) : "(" === sf ? nf += 1 : ")" === sf ? nf > 0 && (nf -= 1) : 0 === nf && tf.includes(sf) && (Lf = !0), Lf ? ("" !== ef && bf.push(ef.trim()), ef = "", Lf = !1) : ef += sf;
          return (If || "" !== ef) && bf.push(ef.trim()), bf
        }
      };
      return Le = ff, ff.default = ff, Le
    }

    function Ze() {
      if (ae) return Ee;
      ae = 1;
      let ff = Re(),
        tf = Ge();
      class If extends ff {
        constructor(ff) {
          super(ff), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return tf.comma(this.selector)
        }
        set selectors(ff) {
          let tf = this.selector ? this.selector.match(/,\s*/) : null,
            If = tf ? tf[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ff.join(If)
        }
      }
      return Ee = If, If.default = If, ff.registerRule(If), Ee
    }

    function xe() {
      if (ce) return de;
      ce = 1;
      let ff = Qe(),
        tf = function() {
          if (fe) return Hb;
          fe = 1;
          const ff = "'".charCodeAt(0),
            tf = '"'.charCodeAt(0),
            If = "\\".charCodeAt(0),
            bf = "/".charCodeAt(0),
            ef = "\n".charCodeAt(0),
            Lf = " ".charCodeAt(0),
            nf = "\f".charCodeAt(0),
            Ef = "\t".charCodeAt(0),
            af = "\r".charCodeAt(0),
            df = "[".charCodeAt(0),
            sf = "]".charCodeAt(0),
            Df = "(".charCodeAt(0),
            zf = ")".charCodeAt(0),
            uf = "{".charCodeAt(0),
            Xf = "}".charCodeAt(0),
            of = ";".charCodeAt(0),
            Cf = "*".charCodeAt(0),
            wf = ":".charCodeAt(0),
            Uf = "@".charCodeAt(0),
            Jf = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            rf = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Tf = /.[\r\n"'(/\\]/,
            Of = /[\da-f]/i;
          return Hb = function(kf) {
            let Kf, lf, Bf, Qf, Yf, Af, Sf, Vf, jf, Rf, Pf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              yf = kf.css.valueOf(),
              mf = Pf.ignoreErrors,
              hf = yf.length,
              vf = 0,
              Nf = [],
              Gf = [];

            function Zf(ff) {
              throw kf.error("Unclosed " + ff, vf)
            }
            return {
              back: function(ff) {
                Gf.push(ff)
              },
              endOfFile: function() {
                return 0 === Gf.length && vf >= hf
              },
              nextToken: function(kf) {
                if (Gf.length) return Gf.pop();
                if (vf >= hf) return;
                let Pf = !!kf && kf.ignoreUnclosed;
                switch (Kf = yf.charCodeAt(vf), Kf) {
                  case ef:
                  case Lf:
                  case Ef:
                  case af:
                  case nf:
                    lf = vf;
                    do {
                      lf += 1, Kf = yf.charCodeAt(lf)
                    } while (Kf === Lf || Kf === ef || Kf === Ef || Kf === af || Kf === nf);
                    Rf = ["space", yf.slice(vf, lf)], vf = lf - 1;
                    break;
                  case df:
                  case sf:
                  case uf:
                  case Xf:
                  case wf:
                  case of:
                  case zf: {
                    let ff = String.fromCharCode(Kf);
                    Rf = [ff, ff, vf];
                    break
                  }
                  case Df:
                    if (Vf = Nf.length ? Nf.pop()[1] : "", jf = yf.charCodeAt(vf + 1), "url" === Vf && jf !== ff && jf !== tf && jf !== Lf && jf !== ef && jf !== Ef && jf !== nf && jf !== af) {
                      lf = vf;
                      do {
                        if (Af = !1, lf = yf.indexOf(")", lf + 1), -1 === lf) {
                          if (mf || Pf) {
                            lf = vf;
                            break
                          }
                          Zf("bracket")
                        }
                        for (Sf = lf; yf.charCodeAt(Sf - 1) === If;) Sf -= 1, Af = !Af
                      } while (Af);
                      Rf = ["brackets", yf.slice(vf, lf + 1), vf, lf], vf = lf
                    } else lf = yf.indexOf(")", vf + 1), Qf = yf.slice(vf, lf + 1), -1 === lf || Tf.test(Qf) ? Rf = ["(", "(", vf] : (Rf = ["brackets", Qf, vf, lf], vf = lf);
                    break;
                  case ff:
                  case tf:
                    Bf = Kf === ff ? "'" : '"', lf = vf;
                    do {
                      if (Af = !1, lf = yf.indexOf(Bf, lf + 1), -1 === lf) {
                        if (mf || Pf) {
                          lf = vf + 1;
                          break
                        }
                        Zf("string")
                      }
                      for (Sf = lf; yf.charCodeAt(Sf - 1) === If;) Sf -= 1, Af = !Af
                    } while (Af);
                    Rf = ["string", yf.slice(vf, lf + 1), vf, lf], vf = lf;
                    break;
                  case Uf:
                    Jf.lastIndex = vf + 1, Jf.test(yf), lf = 0 === Jf.lastIndex ? yf.length - 1 : Jf.lastIndex - 2, Rf = ["at-word", yf.slice(vf, lf + 1), vf, lf], vf = lf;
                    break;
                  case If:
                    for (lf = vf, Yf = !0; yf.charCodeAt(lf + 1) === If;) lf += 1, Yf = !Yf;
                    if (Kf = yf.charCodeAt(lf + 1), Yf && Kf !== bf && Kf !== Lf && Kf !== ef && Kf !== Ef && Kf !== af && Kf !== nf && (lf += 1, Of.test(yf.charAt(lf)))) {
                      for (; Of.test(yf.charAt(lf + 1));) lf += 1;
                      yf.charCodeAt(lf + 1) === Lf && (lf += 1)
                    }
                    Rf = ["word", yf.slice(vf, lf + 1), vf, lf], vf = lf;
                    break;
                  default:
                    Kf === bf && yf.charCodeAt(vf + 1) === Cf ? (lf = yf.indexOf("*/", vf + 2) + 1, 0 === lf && (mf || Pf ? lf = yf.length : Zf("comment")), Rf = ["comment", yf.slice(vf, lf + 1), vf, lf], vf = lf) : (rf.lastIndex = vf + 1, rf.test(yf), lf = 0 === rf.lastIndex ? yf.length - 1 : rf.lastIndex - 2, Rf = ["word", yf.slice(vf, lf + 1), vf, lf], Nf.push(Rf), vf = lf)
                }
                return vf++, Rf
              },
              position: function() {
                return vf
              }
            }
          }, Hb
        }(),
        If = je(),
        bf = ve(),
        ef = Ne(),
        Lf = Ze();
      const nf = {
        empty: !0,
        space: !0
      };
      return de = class {
        constructor(ff) {
          this.input = ff, this.root = new ef, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ff,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ff) {
          let tf, If, ef, Lf = new bf;
          Lf.name = ff[1].slice(1), "" === Lf.name && this.unnamedAtrule(Lf, ff), this.init(Lf, ff[2]);
          let nf = !1,
            Ef = !1,
            af = [],
            df = [];
          for (; !this.tokenizer.endOfFile();) {
            if (tf = (ff = this.tokenizer.nextToken())[0], "(" === tf || "[" === tf ? df.push("(" === tf ? ")" : "]") : "{" === tf && df.length > 0 ? df.push("}") : tf === df[df.length - 1] && df.pop(), 0 === df.length) {
              if (";" === tf) {
                Lf.source.end = this.PU(ff[2]), Lf.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === tf) {
                Ef = !0;
                break
              }
              if ("}" === tf) {
                if (af.length > 0) {
                  for (ef = af.length - 1, If = af[ef]; If && "space" === If[0];) If = af[--ef];
                  If && (Lf.source.end = this.PU(If[3] || If[2]), Lf.source.end.offset++)
                }
                this.end(ff);
                break
              }
              af.push(ff)
            } else af.push(ff);
            if (this.tokenizer.endOfFile()) {
              nf = !0;
              break
            }
          }
          Lf.raws.between = this.spacesAndCommentsFromEnd(af), af.length ? (Lf.raws.afterName = this.spacesAndCommentsFromStart(af), this.raw(Lf, "params", af), nf && (ff = af[af.length - 1], Lf.source.end = this.PU(ff[3] || ff[2]), Lf.source.end.offset++, this.spaces = Lf.raws.between, Lf.raws.between = "")) : (Lf.raws.afterName = "", Lf.params = ""), Ef && (Lf.nodes = [], this.current = Lf)
        }
        checkMissedSemicolon(ff) {
          let tf = this.colon(ff);
          if (!1 === tf) return;
          let If, bf = 0;
          for (let ef = tf - 1; ef >= 0 && (If = ff[ef], "space" === If[0] || (bf += 1, 2 !== bf)); ef--);
          throw this.input.error("Missed semicolon", "word" === If[0] ? If[3] + 1 : If[2])
        }
        colon(ff) {
          let tf, If, bf, ef = 0;
          for (let [Lf, nf] of ff.entries()) {
            if (tf = nf, If = tf[0], "(" === If && (ef += 1), ")" === If && (ef -= 1), 0 === ef && ":" === If) {
              if (bf) {
                if ("word" === bf[0] && "progid" === bf[1]) continue;
                return Lf
              }
              this.doubleColon(tf)
            }
            bf = tf
          }
          return !1
        }
        comment(ff) {
          let tf = new If;
          this.init(tf, ff[2]), tf.source.end = this.PU(ff[3] || ff[2]), tf.source.end.offset++;
          let bf = ff[1].slice(2, -2);
          if (/^\s*$/.test(bf)) tf.text = "", tf.raws.left = bf, tf.raws.right = "";
          else {
            let ff = bf.match(/^(\s*)([^]*\S)(\s*)$/);
            tf.text = ff[2], tf.raws.left = ff[1], tf.raws.right = ff[3]
          }
        }
        createTokenizer() {
          this.tokenizer = tf(this.input)
        }
        decl(tf, If) {
          let bf = new ff;
          this.init(bf, tf[0][2]);
          let ef, Lf = tf[tf.length - 1];
          for (";" === Lf[0] && (this.semicolon = !0, tf.pop()), bf.source.end = this.PU(Lf[3] || Lf[2] || function(ff) {
              for (let tf = ff.length - 1; tf >= 0; tf--) {
                let If = ff[tf],
                  bf = If[3] || If[2];
                if (bf) return bf
              }
            }(tf)), bf.source.end.offset++;
            "word" !== tf[0][0];) 1 === tf.length && this.unknownWord(tf), bf.raws.before += tf.shift()[1];
          for (bf.source.start = this.PU(tf[0][2]), bf.prop = ""; tf.length;) {
            let ff = tf[0][0];
            if (":" === ff || "space" === ff || "comment" === ff) break;
            bf.prop += tf.shift()[1]
          }
          for (bf.raws.between = ""; tf.length;) {
            if (ef = tf.shift(), ":" === ef[0]) {
              bf.raws.between += ef[1];
              break
            }
            "word" === ef[0] && /\w/.test(ef[1]) && this.unknownWord([ef]), bf.raws.between += ef[1]
          }
          "_" !== bf.prop[0] && "*" !== bf.prop[0] || (bf.raws.before += bf.prop[0], bf.prop = bf.prop.slice(1));
          let nf, Ef = [];
          for (; tf.length && (nf = tf[0][0], "space" === nf || "comment" === nf);) Ef.push(tf.shift());
          this.precheckMissedSemicolon(tf);
          for (let ff = tf.length - 1; ff >= 0; ff--) {
            if (ef = tf[ff], "!important" === ef[1].toLowerCase()) {
              bf.important = !0;
              let If = this.stringFrom(tf, ff);
              If = this.spacesFromEnd(tf) + If, " !important" !== If && (bf.raws.important = If);
              break
            }
            if ("important" === ef[1].toLowerCase()) {
              let If = tf.slice(0),
                ef = "";
              for (let tf = ff; tf > 0; tf--) {
                let ff = If[tf][0];
                if (0 === ef.trim().indexOf("!") && "space" !== ff) break;
                ef = If.pop()[1] + ef
              }
              0 === ef.trim().indexOf("!") && (bf.important = !0, bf.raws.important = ef, tf = If)
            }
            if ("space" !== ef[0] && "comment" !== ef[0]) break
          }
          tf.some((ff => "space" !== ff[0] && "comment" !== ff[0])) && (bf.raws.between += Ef.map((ff => ff[1])).join(""), Ef = []), this.raw(bf, "value", Ef.concat(tf), If), bf.value.includes(":") && !If && this.checkMissedSemicolon(tf)
        }
        doubleColon(ff) {
          throw this.input.error("Double colon", {
            offset: ff[2]
          }, {
            offset: ff[2] + ff[1].length
          })
        }
        emptyRule(ff) {
          let tf = new Lf;
          this.init(tf, ff[2]), tf.selector = "", tf.raws.between = "", this.current = tf
        }
        end(ff) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.PU(ff[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ff)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.PU(this.tokenizer.position())
        }
        freeSemicolon(ff) {
          if (this.spaces += ff[1], this.current.nodes) {
            let ff = this.current.nodes[this.current.nodes.length - 1];
            ff && "rule" === ff.type && !ff.raws.ownSemicolon && (ff.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        PU(ff) {
          let tf = this.input.fromOffset(ff);
          return {
            column: tf.col,
            line: tf.line,
            offset: ff
          }
        }
        init(ff, tf) {
          this.current.push(ff), ff.source = {
            input: this.input,
            start: this.PU(tf)
          }, ff.raws.before = this.spaces, this.spaces = "", "comment" !== ff.type && (this.semicolon = !1)
        }
        other(ff) {
          let tf = !1,
            If = null,
            bf = !1,
            ef = null,
            Lf = [],
            nf = ff[1].startsWith("--"),
            Ef = [],
            af = ff;
          for (; af;) {
            if (If = af[0], Ef.push(af), "(" === If || "[" === If) ef || (ef = af), Lf.push("(" === If ? ")" : "]");
            else if (nf && bf && "{" === If) ef || (ef = af), Lf.push("}");
            else if (0 === Lf.length) {
              if (";" === If) {
                if (bf) return void this.decl(Ef, nf);
                break
              }
              if ("{" === If) return void this.rule(Ef);
              if ("}" === If) {
                this.tokenizer.back(Ef.pop()), tf = !0;
                break
              }
              ":" === If && (bf = !0)
            } else If === Lf[Lf.length - 1] && (Lf.pop(), 0 === Lf.length && (ef = null));
            af = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (tf = !0), Lf.length > 0 && this.unclosedBracket(ef), tf && bf) {
            if (!nf)
              for (; Ef.length && (af = Ef[Ef.length - 1][0], "space" === af || "comment" === af);) this.tokenizer.back(Ef.pop());
            this.decl(Ef, nf)
          } else this.unknownWord(Ef)
        }
        parse() {
          let ff;
          for (; !this.tokenizer.endOfFile();) switch (ff = this.tokenizer.nextToken(), ff[0]) {
            case "space":
              this.spaces += ff[1];
              break;
            case ";":
              this.freeSemicolon(ff);
              break;
            case "}":
              this.end(ff);
              break;
            case "comment":
              this.comment(ff);
              break;
            case "at-word":
              this.atrule(ff);
              break;
            case "{":
              this.emptyRule(ff);
              break;
            default:
              this.other(ff)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ff, tf, If, bf) {
          let ef, Lf, Ef, af, df = If.length,
            sf = "",
            Df = !0;
          for (let zf = 0; zf < df; zf += 1) ef = If[zf], Lf = ef[0], "space" !== Lf || zf !== df - 1 || bf ? "comment" === Lf ? (af = If[zf - 1] ? If[zf - 1][0] : "empty", Ef = If[zf + 1] ? If[zf + 1][0] : "empty", nf[af] || nf[Ef] || "," === sf.slice(-1) ? Df = !1 : sf += ef[1]) : sf += ef[1] : Df = !1;
          if (!Df) {
            let bf = If.reduce(((ff, tf) => ff + tf[1]), "");
            ff.raws[tf] = {
              raw: bf,
              value: sf
            }
          }
          ff[tf] = sf
        }
        rule(ff) {
          ff.pop();
          let tf = new Lf;
          this.init(tf, ff[0][2]), tf.raws.between = this.spacesAndCommentsFromEnd(ff), this.raw(tf, "selector", ff), this.current = tf
        }
        spacesAndCommentsFromEnd(ff) {
          let tf, If = "";
          for (; ff.length && (tf = ff[ff.length - 1][0], "space" === tf || "comment" === tf);) If = ff.pop()[1] + If;
          return If
        }
        spacesAndCommentsFromStart(ff) {
          let tf, If = "";
          for (; ff.length && (tf = ff[0][0], "space" === tf || "comment" === tf);) If += ff.shift()[1];
          return If
        }
        spacesFromEnd(ff) {
          let tf, If = "";
          for (; ff.length && (tf = ff[ff.length - 1][0], "space" === tf);) If = ff.pop()[1] + If;
          return If
        }
        stringFrom(ff, tf) {
          let If = "";
          for (let bf = tf; bf < ff.length; bf++) If += ff[bf][1];
          return ff.splice(tf, ff.length - tf), If
        }
        unclosedBlock() {
          let ff = this.current.source.start;
          throw this.input.error("Unclosed block", ff.line, ff.column)
        }
        unclosedBracket(ff) {
          throw this.input.error("Unclosed bracket", {
            offset: ff[2]
          }, {
            offset: ff[2] + 1
          })
        }
        unexpectedClose(ff) {
          throw this.input.error("Unexpected }", {
            offset: ff[2]
          }, {
            offset: ff[2] + 1
          })
        }
        unknownWord(ff) {
          throw this.input.error("Unknown word", {
            offset: ff[0][2]
          }, {
            offset: ff[0][2] + ff[0][1].length
          })
        }
        unnamedAtrule(ff, tf) {
          throw this.input.error("At-rule without name", {
            offset: tf[2]
          }, {
            offset: tf[2] + tf[1].length
          })
        }
      }
    }

    function ie() {
      if (De) return se;
      De = 1;
      let ff = Re(),
        tf = xe(),
        If = Se();

      function bf(ff, bf) {
        let ef = new If(ff, bf),
          Lf = new tf(ef);
        try {
          Lf.parse()
        } catch (nf) {
          throw nf
        }
        return Lf.root
      }
      return se = bf, bf.default = bf, ff.registerParse(bf), se
    }

    function Me() {
      if (ue) return ze;
      ue = 1;
      let {
        isClean: ff,
        my: tf
      } = ke(), If = Ve(), bf = le(), ef = Re(), Lf = Pe(), nf = (ye(), he()), Ef = ie(), af = Ne();
      const df = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        sf = {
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
        Df = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function zf(ff) {
        return "object" === typeof ff && "function" === typeof ff.then
      }

      function uf(ff) {
        let tf = !1,
          If = df[ff.type];
        return "decl" === ff.type ? tf = ff.prop.toLowerCase() : "atrule" === ff.type && (tf = ff.name.toLowerCase()), tf && ff.append ? [If, If + "-" + tf, 0, If + "Exit", If + "Exit-" + tf] : tf ? [If, If + "-" + tf, If + "Exit", If + "Exit-" + tf] : ff.append ? [If, 0, If + "Exit"] : [If, If + "Exit"]
      }

      function Xf(ff) {
        let tf;
        return tf = "document" === ff.type ? ["Document", 0, "DocumentExit"] : "root" === ff.type ? ["Root", 0, "RootExit"] : uf(ff), {
          eventIndex: 0,
          events: tf,
          iterator: 0,
          node: ff,
          visitorIndex: 0,
          visitors: []
        }
      }

      function of(tf) {
        return tf[ff] = !1, tf.nodes && tf.nodes.forEach((ff => of(ff))), tf
      }
      let Cf = {};
      class wf {
        constructor(ff, If, bf) {
          let Lf;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof If || null === If || "root" !== If.type && "document" !== If.type)
            if (If instanceof wf || If instanceof nf) Lf = of(If.root), If.map && ("undefined" === typeof bf.map && (bf.map = {}), bf.map.inline || (bf.map.inline = !1), bf.map.prev = If.map);
            else {
              let ff = Ef;
              bf.syntax && (ff = bf.syntax.parse), bf.parser && (ff = bf.parser), ff.parse && (ff = ff.parse);
              try {
                Lf = ff(If, bf)
              } catch (af) {
                this.processed = !0, this.error = af
              }
              Lf && !Lf[tf] && ef.rebuild(Lf)
            }
          else Lf = of(If);
          this.result = new nf(ff, Lf, bf), this.helpers = {
            ...Cf,
            postcss: Cf,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ff => "object" === typeof ff && ff.prepare ? {
            ...ff,
            ...ff.prepare(this.result)
          } : ff))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ff) {
          return this.async().catch(ff)
        } finally(ff) {
          return this.async().then(ff, ff)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ff, tf) {
          let If = this.result.lastPlugin;
          try {
            tf && tf.addToError(ff), this.error = ff, "CssSyntaxError" !== ff.name || ff.plugin ? If.postcssVersion : (ff.plugin = If.postcssPlugin, ff.setMessage())
          } catch (bf) {
            console && console.error && console.error(bf)
          }
          return ff
        }
        prepareVisitors() {
          this.listeners = {};
          let ff = (ff, tf, If) => {
            this.listeners[tf] || (this.listeners[tf] = []), this.listeners[tf].push([ff, If])
          };
          for (let tf of this.plugins)
            if ("object" === typeof tf)
              for (let If in tf) {
                if (!sf[If] && /^[A-Z]/.test(If)) throw new Error(`Unknown event ${If} in ${tf.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Df[If])
                  if ("object" === typeof tf[If])
                    for (let bf in tf[If]) ff(tf, "*" === bf ? If : If + "-" + bf.toLowerCase(), tf[If][bf]);
                  else "function" === typeof tf[If] && ff(tf, If, tf[If])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ff = 0; ff < this.plugins.length; ff++) {
            let If = this.plugins[ff],
              bf = this.runOnRoot(If);
            if (zf(bf)) try {
              await bf
            } catch (tf) {
              throw this.handleError(tf)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let tf = this.result.root;
            for (; !tf[ff];) {
              tf[ff] = !0;
              let bf = [Xf(tf)];
              for (; bf.length > 0;) {
                let ff = this.visitTick(bf);
                if (zf(ff)) try {
                  await ff
                } catch (If) {
                  let ff = bf[bf.length - 1].node;
                  throw this.handleError(If, ff)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ff, bf] of this.listeners.OnceExit) {
                this.result.lastPlugin = ff;
                try {
                  if ("document" === tf.type) {
                    let ff = tf.nodes.map((ff => bf(ff, this.helpers)));
                    await Promise.all(ff)
                  } else await bf(tf, this.helpers)
                } catch (If) {
                  throw this.handleError(If)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ff) {
          this.result.lastPlugin = ff;
          try {
            if ("object" === typeof ff && ff.Once) {
              if ("document" === this.result.root.type) {
                let tf = this.result.root.nodes.map((tf => ff.Once(tf, this.helpers)));
                return zf(tf[0]) ? Promise.all(tf) : tf
              }
              return ff.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ff) return ff(this.result.root, this.result)
          } catch (tf) {
            throw this.handleError(tf)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ff = this.result.opts,
            tf = bf;
          ff.syntax && (tf = ff.syntax.stringify), ff.stringifier && (tf = ff.stringifier), tf.stringify && (tf = tf.stringify);
          let ef = new If(tf, this.result.root, this.result.opts).generate();
          return this.result.css = ef[0], this.result.map = ef[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ff of this.plugins) {
            if (zf(this.runOnRoot(ff))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let tf = this.result.root;
            for (; !tf[ff];) tf[ff] = !0, this.walkSync(tf);
            if (this.listeners.OnceExit)
              if ("document" === tf.type)
                for (let ff of tf.nodes) this.visitSync(this.listeners.OnceExit, ff);
              else this.visitSync(this.listeners.OnceExit, tf)
          }
          return this.result
        }
        then(ff, tf) {
          return this.async().then(ff, tf)
        }
        toString() {
          return this.css
        }
        visitSync(ff, tf) {
          for (let [bf, ef] of ff) {
            let ff;
            this.result.lastPlugin = bf;
            try {
              ff = ef(tf, this.helpers)
            } catch (If) {
              throw this.handleError(If, tf.proxyOf)
            }
            if ("root" !== tf.type && "document" !== tf.type && !tf.parent) return !0;
            if (zf(ff)) throw this.getAsyncError()
          }
        }
        visitTick(tf) {
          let If = tf[tf.length - 1],
            {
              node: bf,
              visitors: ef
            } = If;
          if ("root" !== bf.type && "document" !== bf.type && !bf.parent) return void tf.pop();
          if (ef.length > 0 && If.visitorIndex < ef.length) {
            let [ff, tf] = ef[If.visitorIndex];
            If.visitorIndex += 1, If.visitorIndex === ef.length && (If.visitors = [], If.visitorIndex = 0), this.result.lastPlugin = ff;
            try {
              return tf(bf.toProxy(), this.helpers)
            } catch (nf) {
              throw this.handleError(nf, bf)
            }
          }
          if (0 !== If.iterator) {
            let ef, Lf = If.iterator;
            for (; ef = bf.nodes[bf.indexes[Lf]];)
              if (bf.indexes[Lf] += 1, !ef[ff]) return ef[ff] = !0, void tf.push(Xf(ef));
            If.iterator = 0, delete bf.indexes[Lf]
          }
          let Lf = If.events;
          for (; If.eventIndex < Lf.length;) {
            let tf = Lf[If.eventIndex];
            if (If.eventIndex += 1, 0 === tf) return void(bf.nodes && bf.nodes.length && (bf[ff] = !0, If.iterator = bf.getIterator()));
            if (this.listeners[tf]) return void(If.visitors = this.listeners[tf])
          }
          tf.pop()
        }
        walkSync(tf) {
          tf[ff] = !0;
          let If = uf(tf);
          for (let bf of If)
            if (0 === bf) tf.nodes && tf.each((tf => {
              tf[ff] || this.walkSync(tf)
            }));
            else {
              let ff = this.listeners[bf];
              if (ff && this.visitSync(ff, tf.toProxy())) return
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
      return wf.registerPostcss = ff => {
        Cf = ff
      }, ze = wf, wf.default = wf, af.registerLazyResult(wf), Lf.registerLazyResult(wf), ze
    }

    function We() {
      if (we) return Ce;
      we = 1;
      let ff = function() {
          if (oe) return Xe;
          oe = 1;
          let ff = Ve(),
            tf = le(),
            If = (ye(), ie());
          const bf = he();
          class ef {
            constructor(If, ef, Lf) {
              let nf;
              ef = ef.toString(), this.stringified = !1, this._processor = If, this._css = ef, this._opts = Lf, this._map = void 0;
              let Ef = tf;
              this.result = new bf(this._processor, nf, this._opts), this.result.css = ef;
              let af = this;
              Object.defineProperty(this.result, "root", {
                get: () => af.root
              });
              let df = new ff(Ef, nf, this._opts, ef);
              if (df.isMap()) {
                let [ff, tf] = df.generate();
                ff && (this.result.css = ff), tf && (this.result.map = tf)
              } else df.clearAnnotation(), this.result.css = df.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ff) {
              return this.async().catch(ff)
            } finally(ff) {
              return this.async().then(ff, ff)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ff, tf) {
              return this.async().then(ff, tf)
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
              let ff, tf = If;
              try {
                ff = tf(this._css, this._opts)
              } catch (bf) {
                this.error = bf
              }
              if (this.error) throw this.error;
              return this._root = ff, ff
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Xe = ef, ef.default = ef, Xe
        }(),
        tf = Me(),
        If = Pe(),
        bf = Ne();
      class ef {
        constructor() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ff)
        }
        normalize(ff) {
          let tf = [];
          for (let If of ff)
            if (!0 === If.postcss ? If = If() : If.postcss && (If = If.postcss), "object" === typeof If && Array.isArray(If.plugins)) tf = tf.concat(If.plugins);
            else if ("object" === typeof If && If.postcssPlugin) tf.push(If);
          else if ("function" === typeof If) tf.push(If);
          else {
            if ("object" !== typeof If || !If.parse && !If.stringify) throw new Error(If + " is not a PostCSS plugin")
          }
          return tf
        }
        process(If) {
          let bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || bf.parser || bf.stringifier || bf.syntax ? new tf(this, If, bf) : new ff(this, If, bf)
        }
        use(ff) {
          return this.plugins = this.plugins.concat(this.normalize([ff])), this
        }
      }
      return Ce = ef, ef.default = ef, bf.registerProcessor(ef), If.registerProcessor(ef), Ce
    }
    const qe = zb(function() {
      if (Te) return re;
      Te = 1;
      let ff = rb(),
        tf = Qe(),
        If = Me(),
        bf = Re(),
        ef = We(),
        Lf = le(),
        nf = function() {
          if (Je) return Ue;
          Je = 1;
          let ff = Qe(),
            tf = Ae(),
            If = je(),
            bf = ve(),
            ef = Se(),
            Lf = Ne(),
            nf = Ze();

          function Ef(af, df) {
            if (Array.isArray(af)) return af.map((ff => Ef(ff)));
            let {
              inputs: sf,
              ...Df
            } = af;
            if (sf) {
              df = [];
              for (let ff of sf) {
                let If = {
                  ...ff,
                  __proto__: ef.prototype
                };
                If.map && (If.map = {
                  ...If.map,
                  __proto__: tf.prototype
                }), df.push(If)
              }
            }
            if (Df.nodes && (Df.nodes = af.nodes.map((ff => Ef(ff, df)))), Df.source) {
              let {
                inputId: ff,
                ...tf
              } = Df.source;
              Df.source = tf, null != ff && (Df.source.input = df[ff])
            }
            if ("root" === Df.type) return new Lf(Df);
            if ("decl" === Df.type) return new ff(Df);
            if ("rule" === Df.type) return new nf(Df);
            if ("comment" === Df.type) return new If(Df);
            if ("atrule" === Df.type) return new bf(Df);
            throw new Error("Unknown node type: " + af.type)
          }
          return Ue = Ef, Ef.default = Ef, Ue
        }(),
        Ef = Pe(),
        af = me(),
        df = je(),
        sf = ve(),
        Df = he(),
        zf = Se(),
        uf = ie(),
        Xf = Ge(),
        of = Ze(),
        Cf = Ne(),
        wf = Be();

      function Uf() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return 1 === tf.length && Array.isArray(tf[0]) && (tf = tf[0]), new ef(tf)
      }
      return Uf.plugin = function(ff, tf) {
        let If, bf = !1;

        function Lf() {
          console && console.warn && !bf && (bf = !0, console.warn(ff + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ff + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let If = tf(...arguments);
          return If.postcssPlugin = ff, If.postcssVersion = (new ef).version, If
        }
        return Object.defineProperty(Lf, "postcss", {
          get: () => (If || (If = Lf()), If)
        }), Lf.process = function(ff, tf, If) {
          return Uf([Lf(If)]).process(ff, tf)
        }, Lf
      }, Uf.stringify = Lf, Uf.parse = uf, Uf.fromJSON = nf, Uf.list = Xf, Uf.comment = ff => new df(ff), Uf.atRule = ff => new sf(ff), Uf.decl = ff => new tf(ff), Uf.rule = ff => new of(ff), Uf.root = ff => new Cf(ff), Uf.document = ff => new Ef(ff), Uf.CssSyntaxError = ff, Uf.Declaration = tf, Uf.bbf = bf, Uf.Processor = ef, Uf.Document = Ef, Uf.Comment = df, Uf.Warning = af, Uf.AtRule = sf, Uf.Result = Df, Uf.Input = zf, Uf.Rule = of, Uf.Root = Cf, Uf.Node = wf, If.registerPostcss(Uf), re = Uf, Uf.default = Uf, re
    }());
    qe.stringify, qe.fromJSON, qe.plugin, qe.parse, qe.list, qe.document, qe.comment, qe.atRule, qe.rule, qe.decl, qe.root, qe.CssSyntaxError, qe.Declaration, qe.bbf, qe.Processor, qe.Document, qe.Comment, qe.Warning, qe.AtRule, qe.Result, qe.Input, qe.Rule, qe.Root, qe.Node;
    var ge = (ff => (ff[ff.Document = 0] = "Document", ff[ff.DocumentType = 1] = "DocumentType", ff[ff.Element = 2] = "Element", ff[ff.Text = 3] = "Text", ff[ff.CDATA = 4] = "CDATA", ff[ff.Comment = 5] = "Comment", ff))(ge || {});

    function pe(ff) {
      const tf = [];
      for (const If in ff) {
        const bf = ff[If];
        if ("string" !== typeof bf) continue;
        const ef = IL(If);
        tf.push(`${ef}: ${bf};`)
      }
      return tf.join(" ")
    }
    const Fe = /-([a-z])/g,
      He = /^--[a-zA-Z0-9-]+$/,
      fL = ff => He.test(ff) ? ff : ff.replace(Fe, ((ff, tf) => tf ? tf.toUpperCase() : "")),
      tL = /\B([A-Z])/g,
      IL = ff => ff.replace(tL, "-$1").toLowerCase();
    class bL {
      constructor() {
        db(this, "parentElement", null), db(this, "parentNode", null), db(this, "ownerDocument"), db(this, "firstChild", null), db(this, "lastChild", null), db(this, "previousSibling", null), db(this, "nextSibling", null), db(this, "ELEMENT_NODE", 1), db(this, "TEXT_NODE", 3), db(this, "nodeType"), db(this, "nodeName"), db(this, "RRNodeType")
      }
      get childNodes() {
        const ff = [];
        let tf = this.firstChild;
        for (; tf;) ff.push(tf), tf = tf.nextSibling;
        return ff
      }
      contains(ff) {
        if (!(ff instanceof bL)) return !1;
        if (ff.ownerDocument !== this.ownerDocument) return !1;
        if (ff === this) return !0;
        for (; ff.parentNode;) {
          if (ff.parentNode === this) return !0;
          ff = ff.parentNode
        }
        return !1
      }
      appendChild(ff) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(ff, tf) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ff) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class eL extends bL {
      constructor() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        super(tf), db(this, "nodeType", 9), db(this, "nodeName", "#document"), db(this, "compatMode", "CSS1Compat"), db(this, "RRNodeType", ge.Document), db(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ff => ff.RRNodeType === ge.Element && "HTML" === ff.tagName)) || null
      }
      get body() {
        var ff;
        return (null == (ff = this.documentElement) ? void 0 : ff.childNodes.find((ff => ff.RRNodeType === ge.Element && "BODY" === ff.tagName))) || null
      }
      get head() {
        var ff;
        return (null == (ff = this.documentElement) ? void 0 : ff.childNodes.find((ff => ff.RRNodeType === ge.Element && "HEAD" === ff.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ff) {
        const tf = ff.RRNodeType;
        if ((tf === ge.Element || tf === ge.DocumentType) && this.childNodes.some((ff => ff.RRNodeType === tf))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${tf===ge.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const If = zL(this, ff);
        return If.parentElement = null, If
      }
      insertBefore(ff, tf) {
        const If = ff.RRNodeType;
        if ((If === ge.Element || If === ge.DocumentType) && this.childNodes.some((ff => ff.RRNodeType === If))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${If===ge.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const bf = uL(this, ff, tf);
        return bf.parentElement = null, bf
      }
      removeChild(ff) {
        return XL(this, ff)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ff) {
        let tf;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ff ? tf = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ff && (tf = "-//W3C//DTD HTML 4.0 Transitional//EN"), tf) {
          const ff = this.createDocumentType("html", tf, "");
          this.open(), this.appendChild(ff)
        }
      }
      createDocument(ff, tf, If) {
        return new eL
      }
      createDocumentType(ff, tf, If) {
        const bf = new LL(ff, tf, If);
        return bf.ownerDocument = this, bf
      }
      createElement(ff) {
        const tf = new nL(ff);
        return tf.ownerDocument = this, tf
      }
      createElementNS(ff, tf) {
        return this.createElement(tf)
      }
      createTextNode(ff) {
        const tf = new dL(ff);
        return tf.ownerDocument = this, tf
      }
      createComment(ff) {
        const tf = new cL(ff);
        return tf.ownerDocument = this, tf
      }
      createCDATASection(ff) {
        const tf = new sL(ff);
        return tf.ownerDocument = this, tf
      }
      toString() {
        return "RRDocument"
      }
    }
    class LL extends bL {
      constructor(ff, tf, If) {
        super(), db(this, "nodeType", 10), db(this, "RRNodeType", ge.DocumentType), db(this, "name"), db(this, "publicId"), db(this, "systemId"), db(this, "textContent", null), this.name = ff, this.publicId = tf, this.systemId = If, this.nodeName = ff
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class nL extends bL {
      constructor(ff) {
        super(), db(this, "nodeType", 1), db(this, "RRNodeType", ge.Element), db(this, "tagName"), db(this, "attributes", {}), db(this, "shadowRoot", null), db(this, "scrollLeft"), db(this, "scrollTop"), this.tagName = ff.toUpperCase(), this.nodeName = ff.toUpperCase()
      }
      get textContent() {
        let ff = "";
        return this.childNodes.forEach((tf => ff += tf.textContent)), ff
      }
      set textContent(ff) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ff))
      }
      get classList() {
        return new DL(this.attributes.class, (ff => {
          this.attributes.class = ff
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ff = this.attributes.style ? function(ff) {
            const tf = {},
              If = /:(.+)/;
            return ff.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ff) {
              if (ff) {
                const bf = ff.split(If);
                bf.length > 1 && (tf[fL(bf[0].trim())] = bf[1].trim())
              }
            })), tf
          }(this.attributes.style) : {},
          tf = /\B([A-Z])/g;
        return ff.setProperty = (If, bf, ef) => {
          if (tf.test(If)) return;
          const Lf = fL(If);
          bf ? ff[Lf] = bf : delete ff[Lf], "important" === ef && (ff[Lf] += " !important"), this.attributes.style = pe(ff)
        }, ff.removeProperty = If => {
          if (tf.test(If)) return "";
          const bf = fL(If),
            ef = ff[bf] || "";
          return delete ff[bf], this.attributes.style = pe(ff), ef
        }, ff
      }
      getAttribute(ff) {
        return void 0 === this.attributes[ff] ? null : this.attributes[ff]
      }
      setAttribute(ff, tf) {
        this.attributes[ff] = tf
      }
      setAttributeNS(ff, tf, If) {
        this.setAttribute(tf, If)
      }
      removeAttribute(ff) {
        delete this.attributes[ff]
      }
      appendChild(ff) {
        return zL(this, ff)
      }
      insertBefore(ff, tf) {
        return uL(this, ff, tf)
      }
      removeChild(ff) {
        return XL(this, ff)
      }
      attachShadow(ff) {
        const tf = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = tf, tf
      }
      dispatchEvent(ff) {
        return !0
      }
      toString() {
        let ff = "";
        for (const tf in this.attributes) ff += `${tf}="${this.attributes[tf]}" `;
        return `${this.tagName} ${ff}`
      }
    }
    class EL extends nL {
      constructor() {
        super(...arguments), db(this, "currentTime"), db(this, "volume"), db(this, "paused"), db(this, "muted"), db(this, "playbackRate"), db(this, "loop")
      }
      attachShadow(ff) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class aL extends nL {
      constructor() {
        super(...arguments), db(this, "tagName", "DIALOG"), db(this, "nodeName", "DIALOG")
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
    class dL extends bL {
      constructor(ff) {
        super(), db(this, "nodeType", 3), db(this, "nodeName", "#text"), db(this, "RRNodeType", ge.Text), db(this, "data"), this.data = ff
      }
      get textContent() {
        return this.data
      }
      set textContent(ff) {
        this.data = ff
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class cL extends bL {
      constructor(ff) {
        super(), db(this, "nodeType", 8), db(this, "nodeName", "#comment"), db(this, "RRNodeType", ge.Comment), db(this, "data"), this.data = ff
      }
      get textContent() {
        return this.data
      }
      set textContent(ff) {
        this.data = ff
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class sL extends bL {
      constructor(ff) {
        super(), db(this, "nodeName", "#cdata-section"), db(this, "nodeType", 4), db(this, "RRNodeType", ge.CDATA), db(this, "data"), this.data = ff
      }
      get textContent() {
        return this.data
      }
      set textContent(ff) {
        this.data = ff
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class DL {
      constructor(ff, tf) {
        var If = this;
        if (db(this, "onChange"), db(this, "classes", []), db(this, "add", (function() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            for (const ef of tf) {
              const ff = String(ef);
              If.classes.indexOf(ff) >= 0 || If.classes.push(ff)
            }
            If.onChange && If.onChange(If.classes.join(" "))
          })), db(this, "remove", (function() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            If.classes = If.classes.filter((ff => -1 === tf.indexOf(ff))), If.onChange && If.onChange(If.classes.join(" "))
          })), ff) {
          const tf = ff.trim().split(/\s+/);
          this.classes.push(...tf)
        }
        this.onChange = tf
      }
    }

    function zL(ff, tf) {
      return tf.parentNode && tf.parentNode.removeChild(tf), ff.lastChild ? (ff.lastChild.nextSibling = tf, tf.previousSibling = ff.lastChild) : (ff.firstChild = tf, tf.previousSibling = null), ff.lastChild = tf, tf.nextSibling = null, tf.parentNode = ff, tf.parentElement = ff, tf.ownerDocument = ff.ownerDocument, tf
    }

    function uL(ff, tf, If) {
      if (!If) return zL(ff, tf);
      if (If.parentNode !== ff) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return tf === If || (tf.parentNode && tf.parentNode.removeChild(tf), tf.previousSibling = If.previousSibling, If.previousSibling = tf, tf.nextSibling = If, tf.previousSibling ? tf.previousSibling.nextSibling = tf : ff.firstChild = tf, tf.parentElement = ff, tf.parentNode = ff, tf.ownerDocument = ff.ownerDocument), tf
    }

    function XL(ff, tf) {
      if (tf.parentNode !== ff) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return tf.previousSibling ? tf.previousSibling.nextSibling = tf.nextSibling : ff.firstChild = tf.nextSibling, tf.nextSibling ? tf.nextSibling.previousSibling = tf.previousSibling : ff.lastChild = tf.previousSibling, tf.previousSibling = null, tf.nextSibling = null, tf.parentElement = null, tf.parentNode = null, tf
    }
    var oL = (ff => (ff[ff.PLACEHOLDER = 0] = "PLACEHOLDER", ff[ff.ELEMENT_NODE = 1] = "ELEMENT_NODE", ff[ff.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ff[ff.TEXT_NODE = 3] = "TEXT_NODE", ff[ff.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ff[ff.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ff[ff.ENTITY_NODE = 6] = "ENTITY_NODE", ff[ff.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ff[ff.COMMENT_NODE = 8] = "COMMENT_NODE", ff[ff.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ff[ff.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ff[ff.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ff))(oL || {});
    const CL = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      wL = {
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
    let UL = null;

    function JL(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tf.mirror || tf.ownerDocument.mirror;
      ff = function(ff, tf, If, bf) {
          var ef;
          If.afterAppend && !UL && (UL = new WeakSet, setTimeout((() => {
            UL = null
          }), 0));
          if (!OL(ff, tf)) {
            const Lf = TL(tf, If.mirror, bf);
            null == (ef = ff.parentNode) || ef.replaceChild(Lf, ff), ff = Lf
          }
          switch (tf.RRNodeType) {
            case ge.Document:
              if (!kL(ff, tf, If.mirror, bf)) {
                const ef = bf.getMeta(tf);
                ef && (If.mirror.removeNodeFromMap(ff), ff.close(), ff.open(), If.mirror.add(ff, ef), null == UL || UL.add(ff))
              }
              break;
            case ge.Element: {
              const ef = ff,
                Lf = tf;
              switch (Lf.tagName) {
                case "IFRAME": {
                  const ef = ff.contentDocument;
                  if (!ef) break;
                  JL(ef, tf.contentDocument, If, bf);
                  break
                }
              }
              Lf.shadowRoot && (ef.shadowRoot || ef.attachShadow({
                  mode: "open"
                }), rL(ef.shadowRoot, Lf.shadowRoot, If, bf)),
                function(ff, tf, If) {
                  const bf = ff.attributes,
                    ef = tf.attributes;
                  for (const nf in ef) {
                    const bf = ef[nf],
                      Ef = If.getMeta(tf);
                    if ((null == Ef ? void 0 : Ef.isSVG) && CL[nf]) ff.setAttributeNS(CL[nf], nf, bf);
                    else if ("CANVAS" === tf.tagName && "rr_dataURL" === nf) {
                      const tf = document.createElement("img");
                      tf.src = bf, tf.onload = () => {
                        const If = ff.getContext("2d");
                        If && If.drawImage(tf, 0, 0, tf.width, tf.height)
                      }
                    } else {
                      if ("IFRAME" === tf.tagName && "srcdoc" === nf) continue;
                      try {
                        ff.setAttribute(nf, bf)
                      } catch (Lf) {
                        console.warn(Lf)
                      }
                    }
                  }
                  for (const {
                      name: nf
                    }
                    of Array.from(bf)) nf in ef || ff.removeAttribute(nf);
                  tf.scrollLeft && (ff.scrollLeft = tf.scrollLeft), tf.scrollTop && (ff.scrollTop = tf.scrollTop)
                }(ef, Lf, bf);
              break
            }
          }
          return ff
        }(ff, tf, If, bf), rL(ff, tf, If, bf),
        function(ff, tf, If) {
          var bf;
          switch (tf.RRNodeType) {
            case ge.Document: {
              const ff = tf.scrollData;
              ff && If.applyScroll(ff, !0);
              break
            }
            case ge.Element: {
              const bf = ff,
                Lf = tf;
              switch (Lf.scrollData && If.applyScroll(Lf.scrollData, !0), Lf.inputData && If.applyInput(Lf.inputData), Lf.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const tf = ff,
                    If = Lf;
                  void 0 !== If.paused && (If.paused ? tf.pause() : tf.play()), void 0 !== If.muted && (tf.muted = If.muted), void 0 !== If.volume && (tf.volume = If.volume), void 0 !== If.currentTime && (tf.currentTime = If.currentTime), void 0 !== If.playbackRate && (tf.playbackRate = If.playbackRate), void 0 !== If.loop && (tf.loop = If.loop);
                  break
                }
                case "CANVAS": {
                  const ef = tf;
                  if (null !== ef.rr_dataURL) {
                    const ff = document.createElement("img");
                    ff.onload = () => {
                      const tf = bf.getContext("2d");
                      tf && tf.drawImage(ff, 0, 0, ff.width, ff.height)
                    }, ff.src = ef.rr_dataURL
                  }
                  ef.canvasMutations.forEach((tf => If.applyCanvas(tf.event, tf.mutation, ff)));
                  break
                }
                case "STYLE": {
                  const ff = bf.sheet;
                  ff && tf.rules.forEach((tf => If.applyStyleSheetMutation(tf, ff)));
                  break
                }
                case "DIALOG": {
                  const ff = bf,
                    tf = Lf,
                    If = ff.open,
                    nf = ff.matches("dialog:modal"),
                    Ef = tf.open,
                    af = tf.isModal,
                    df = nf !== af,
                    sf = If !== Ef;
                  if ((df || If && sf) && ff.close(), Ef && (sf || df)) try {
                    af ? ff.showModal() : ff.show()
                  } catch (ef) {
                    console.warn(ef)
                  }
                  break
                }
              }
              break
            }
            case ge.Text:
            case ge.Comment:
            case ge.CDATA:
              ff.textContent !== tf.data && (ff.textContent = tf.data)
          }(null == UL ? void 0 : UL.has(ff)) && (UL.delete(ff), null == (bf = If.afterAppend) || bf.call(If, ff, If.mirror.getId(ff)))
        }(ff, tf, If)
    }

    function rL(ff, tf, If, bf) {
      const ef = Array.from(ff.childNodes),
        Lf = tf.childNodes;
      if (0 === ef.length && 0 === Lf.length) return;
      let nf, Ef, af = 0,
        df = ef.length - 1,
        sf = 0,
        Df = Lf.length - 1,
        zf = ef[af],
        uf = ef[df],
        Xf = Lf[sf],
        of = Lf[Df];
      for (; af <= df && sf <= Df;)
        if (void 0 === zf) zf = ef[++af];
        else if (void 0 === uf) uf = ef[--df];
      else if (kL(zf, Xf, If.mirror, bf)) zf = ef[++af], Xf = Lf[++sf];
      else if (kL(uf, of, If.mirror, bf)) uf = ef[--df], of = Lf[--Df];
      else if (kL(zf, of, If.mirror, bf)) {
        try {
          ff.insertBefore(zf, uf.nextSibling)
        } catch (Uf) {
          console.warn(Uf)
        }
        zf = ef[++af], of = Lf[--Df]
      } else if (kL(uf, Xf, If.mirror, bf)) {
        try {
          ff.insertBefore(uf, zf)
        } catch (Uf) {
          console.warn(Uf)
        }
        uf = ef[--df], Xf = Lf[++sf]
      } else {
        if (!nf) {
          nf = {};
          for (let ff = af; ff <= df; ff++) {
            const tf = ef[ff];
            tf && If.mirror.hasNode(tf) && (nf[If.mirror.getId(tf)] = ff)
          }
        }
        Ef = nf[bf.getId(Xf)];
        const tf = ef[Ef];
        if (void 0 !== Ef && tf && kL(tf, Xf, If.mirror, bf)) {
          try {
            ff.insertBefore(tf, zf)
          } catch (Uf) {
            console.warn(Uf)
          }
          ef[Ef] = void 0
        } else {
          const tf = TL(Xf, If.mirror, bf);
          "#document" === ff.nodeName && zf && (tf.nodeType === tf.DOCUMENT_TYPE_NODE && zf.nodeType === zf.DOCUMENT_TYPE_NODE || tf.nodeType === tf.ELEMENT_NODE && zf.nodeType === zf.ELEMENT_NODE) && (ff.removeChild(zf), If.mirror.removeNodeFromMap(zf), zf = ef[++af]);
          try {
            ff.insertBefore(tf, zf || null)
          } catch (Uf) {
            console.warn(Uf)
          }
        }
        Xf = Lf[++sf]
      }
      if (af > df) {
        const tf = Lf[Df + 1];
        let ef = null;
        for (tf && (ef = If.mirror.Ey(bf.getId(tf))); sf <= Df; ++sf) {
          const tf = TL(Lf[sf], If.mirror, bf);
          try {
            ff.insertBefore(tf, ef)
          } catch (Uf) {
            console.warn(Uf)
          }
        }
      } else if (sf > Df)
        for (; af <= df; af++) {
          const tf = ef[af];
          if (tf && tf.parentNode === ff) try {
            ff.removeChild(tf), If.mirror.removeNodeFromMap(tf)
          } catch (Uf) {
            console.warn(Uf)
          }
        }
      let Cf = ff.firstChild,
        wf = tf.firstChild;
      for (; null !== Cf && null !== wf;) JL(Cf, wf, If, bf), Cf = Cf.nextSibling, wf = wf.nextSibling
    }

    function TL(ff, tf, If) {
      const bf = If.getId(ff),
        ef = If.getMeta(ff);
      let Lf = null;
      if (bf > -1 && (Lf = tf.Ey(bf)), null !== Lf && OL(Lf, ff)) return Lf;
      switch (ff.RRNodeType) {
        case ge.Document:
          Lf = new Document;
          break;
        case ge.DocumentType:
          Lf = document.implementation.createDocumentType(ff.name, ff.publicId, ff.systemId);
          break;
        case ge.Element: {
          let tf = ff.tagName.toLowerCase();
          tf = wL[tf] || tf, Lf = ef && "isSVG" in ef && (null == ef ? void 0 : ef.isSVG) ? document.createElementNS(CL.svg, tf) : document.createElement(ff.tagName);
          break
        }
        case ge.Text:
          Lf = document.createTextNode(ff.data);
          break;
        case ge.Comment:
          Lf = document.createComment(ff.data);
          break;
        case ge.CDATA:
          Lf = document.createCDATASection(ff.data)
      }
      ef && tf.add(Lf, {
        ...ef
      });
      try {
        null == UL || UL.add(Lf)
      } catch (nf) {}
      return Lf
    }

    function OL(ff, tf) {
      return ff.nodeType === tf.nodeType && (ff.nodeType !== ff.ELEMENT_NODE || ff.tagName.toUpperCase() === tf.tagName)
    }

    function kL(ff, tf, If, bf) {
      const ef = If.getId(ff),
        Lf = bf.getId(tf);
      return -1 !== ef && ef === Lf && OL(ff, tf)
    }
    class KL extends eL {
      constructor(ff) {
        super(), db(this, "UNSERIALIZED_STARTING_ID", -2), db(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), db(this, "mirror", new hL), db(this, "scrollData", null), ff && (this.mirror = ff)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ff, tf, If) {
        return new KL
      }
      createDocumentType(ff, tf, If) {
        const bf = new lL(ff, tf, If);
        return bf.ownerDocument = this, bf
      }
      createElement(ff) {
        const tf = ff.toUpperCase();
        let If;
        switch (tf) {
          case "AUDIO":
          case "VIDEO":
            If = new QL(tf);
            break;
          case "IFRAME":
            If = new VL(tf, this.mirror);
            break;
          case "CANVAS":
            If = new AL(tf);
            break;
          case "STYLE":
            If = new SL(tf);
            break;
          case "DIALOG":
            If = new YL(tf);
            break;
          default:
            If = new BL(tf)
        }
        return If.ownerDocument = this, If
      }
      createComment(ff) {
        const tf = new RL(ff);
        return tf.ownerDocument = this, tf
      }
      createCDATASection(ff) {
        const tf = new PL(ff);
        return tf.ownerDocument = this, tf
      }
      createTextNode(ff) {
        const tf = new jL(ff);
        return tf.ownerDocument = this, tf
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const lL = LL;
    class BL extends nL {
      constructor() {
        super(...arguments), db(this, "inputData", null), db(this, "scrollData", null)
      }
    }
    class QL extends EL {}
    class YL extends aL {}
    class AL extends BL {
      constructor() {
        super(...arguments), db(this, "rr_dataURL", null), db(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class SL extends BL {
      constructor() {
        super(...arguments), db(this, "rules", [])
      }
    }
    class VL extends BL {
      constructor(ff, tf) {
        super(ff), db(this, "contentDocument", new KL), this.contentDocument.mirror = tf
      }
    }
    const jL = dL,
      RL = cL,
      PL = sL;

    function yL(ff, tf, If, bf) {
      let ef;
      switch (ff.nodeType) {
        case oL.DOCUMENT_NODE:
          bf && "IFRAME" === bf.nodeName ? ef = bf.contentDocument : (ef = tf, ef.compatMode = ff.compatMode);
          break;
        case oL.DOCUMENT_TYPE_NODE: {
          const If = ff;
          ef = tf.createDocumentType(If.name, If.publicId, If.systemId);
          break
        }
        case oL.ELEMENT_NODE: {
          const If = ff,
            bf = (Lf = If) instanceof HTMLFormElement ? "FORM" : Lf.tagName.toUpperCase();
          ef = tf.createElement(bf);
          const nf = ef;
          for (const {
              name: ff,
              value: tf
            }
            of Array.from(If.attributes)) nf.attributes[ff] = tf;
          If.scrollLeft && (nf.scrollLeft = If.scrollLeft), If.scrollTop && (nf.scrollTop = If.scrollTop);
          break
        }
        case oL.TEXT_NODE:
          ef = tf.createTextNode(ff.textContent || "");
          break;
        case oL.CDATA_SECTION_NODE:
          ef = tf.createCDATASection(ff.data);
          break;
        case oL.COMMENT_NODE:
          ef = tf.createComment(ff.textContent || "");
          break;
        case oL.DOCUMENT_FRAGMENT_NODE:
          ef = bf.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Lf;
      let nf = If.getMeta(ff);
      return tf instanceof KL && (nf || (nf = vL(ef, tf.unserializedId), If.add(ff, nf)), tf.mirror.add(ef, {
        ...nf
      })), ef
    }

    function mL(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Db,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new KL;
      return function ff(bf, ef) {
        const Lf = yL(bf, If, tf, ef);
        if (null !== Lf)
          if ("IFRAME" !== (null == ef ? void 0 : ef.nodeName) && bf.nodeType !== oL.DOCUMENT_FRAGMENT_NODE && (null == ef || ef.appendChild(Lf), Lf.parentNode = ef, Lf.parentElement = ef), "IFRAME" === bf.nodeName) {
            const tf = bf.contentDocument;
            tf && ff(tf, Lf)
          } else bf.nodeType !== oL.DOCUMENT_NODE && bf.nodeType !== oL.ELEMENT_NODE && bf.nodeType !== oL.DOCUMENT_FRAGMENT_NODE || (bf.nodeType === oL.ELEMENT_NODE && bf.shadowRoot && ff(bf.shadowRoot, Lf), bf.childNodes.forEach((tf => ff(tf, Lf))))
      }(ff, null), If
    }
    class hL {
      constructor() {
        db(this, "idNodeMap", new Map), db(this, "nodeMetaMap", new WeakMap)
      }
      getId(ff) {
        var tf;
        if (!ff) return -1;
        return (null == (tf = this.getMeta(ff)) ? void 0 : tf.id) ?? -1
      }
      Ey(ff) {
        return this.idNodeMap.get(ff) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ff) {
        return this.nodeMetaMap.get(ff) || null
      }
      removeNodeFromMap(ff) {
        const tf = this.getId(ff);
        this.idNodeMap.delete(tf), ff.childNodes && ff.childNodes.forEach((ff => this.removeNodeFromMap(ff)))
      }
      has(ff) {
        return this.idNodeMap.has(ff)
      }
      hasNode(ff) {
        return this.nodeMetaMap.has(ff)
      }
      add(ff, tf) {
        const If = tf.id;
        this.idNodeMap.set(If, ff), this.nodeMetaMap.set(ff, tf)
      }
      replace(ff, tf) {
        const If = this.Ey(ff);
        if (If) {
          const ff = this.nodeMetaMap.get(If);
          ff && this.nodeMetaMap.set(tf, ff)
        }
        this.idNodeMap.set(ff, tf)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function vL(ff, tf) {
      switch (ff.RRNodeType) {
        case ge.Document:
          return {
            id: tf, type: ff.RRNodeType, childNodes: []
          };
        case ge.DocumentType: {
          const If = ff;
          return {
            id: tf,
            type: ff.RRNodeType,
            name: If.name,
            publicId: If.publicId,
            systemId: If.systemId
          }
        }
        case ge.Element:
          return {
            id: tf, type: ff.RRNodeType, tagName: ff.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case ge.Text:
        case ge.Comment:
          return {
            id: tf, type: ff.RRNodeType, textContent: ff.textContent || ""
          };
        case ge.CDATA:
          return {
            id: tf, type: ff.RRNodeType, textContent: ""
          }
      }
    }
    const NL = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      GL = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ZL = {},
      xL = {};

    function iL(ff) {
      if (ZL[ff]) return ZL[ff];
      const tf = globalThis[ff],
        If = tf.prototype,
        bf = ff in NL ? NL[ff] : void 0,
        ef = Boolean(bf && bf.every((ff => {
          var tf, bf;
          return Boolean(null == (bf = null == (tf = Object.getOwnPropertyDescriptor(If, ff)) ? void 0 : tf.get) ? void 0 : bf.toString().includes("[native code]"))
        }))),
        Lf = ff in GL ? GL[ff] : void 0,
        nf = Boolean(Lf && Lf.every((ff => {
          var tf;
          return "function" === typeof If[ff] && (null == (tf = If[ff]) ? void 0 : tf.toString().includes("[native code]"))
        })));
      if (ef && nf && !globalThis.Zone) return ZL[ff] = tf.prototype, tf.prototype;
      try {
        const bf = document.createElement("iframe");
        bf.style.display = "none", document.body.appendChild(bf);
        const ef = bf.contentWindow;
        if (!ef) return tf.prototype;
        const Lf = ef[ff].prototype;
        if (!Lf) return bf.remove(), If;
        const nf = navigator.userAgent;
        return nf.includes("Safari") && !nf.includes("Chrome") ? (bf.classList.add("rr-block"), bf.setAttribute("__rrwebUntaintedMutationObserver", ""), xL[ff] = () => bf.remove()) : bf.remove(), ZL[ff] = Lf
      } catch {
        return If
      }
    }
    const ML = {};

    function WL(ff, tf, If) {
      var bf, ef;
      const Lf = null == (bf = ML[ff]) ? void 0 : bf[If];
      if (Lf) return Lf.call(tf);
      const nf = iL(ff),
        Ef = null == (ef = Object.getOwnPropertyDescriptor(nf, If)) ? void 0 : ef.get;
      return Ef ? ((ML[ff] || (ML[ff] = {}))[If] = Ef, Ef.call(tf)) : tf[If]
    }
    const qL = {};

    function gL(ff, tf, If) {
      const bf = `${ff}.${String(If)}`;
      if (qL[bf]) return qL[bf].bind(tf);
      const ef = iL(ff)[If];
      return "function" !== typeof ef ? tf[If] : (qL[bf] = ef, ef.bind(tf))
    }

    function pL() {
      return [iL("MutationObserver").constructor, xL.MutationObserver ?? (() => {})]
    }
    let FL = Date.now;

    function HL(ff, tf, If) {
      try {
        if (!(tf in ff)) return () => {};
        const bf = ff[tf],
          ef = If(bf);
        return "function" === typeof ef && (ef.prototype = ef.prototype || {}, Object.defineProperties(ef, {
          __rrweb_original__: {
            enumerable: !1,
            value: bf
          }
        })), ff[tf] = ef, () => {
          ff[tf] = bf
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (FL = () => (new Date).getTime());
    const fn = {
      ownerDocument: function(ff) {
        return WL("Node", ff, "ownerDocument")
      },
      childNodes: function(ff) {
        return WL("Node", ff, "childNodes")
      },
      parentNode: function(ff) {
        return WL("Node", ff, "parentNode")
      },
      parentElement: function(ff) {
        return WL("Node", ff, "parentElement")
      },
      textContent: function(ff) {
        return WL("Node", ff, "textContent")
      },
      firstChild: function(ff) {
        return WL("Node", ff, "firstChild")
      },
      lastChild: function(ff) {
        return WL("Node", ff, "lastChild")
      },
      nextSibling: function(ff) {
        return WL("Node", ff, "nextSibling")
      },
      previousSibling: function(ff) {
        return WL("Node", ff, "previousSibling")
      },
      contains: function(ff, tf) {
        return gL("Node", ff, "contains")(tf)
      },
      getRootNode: function(ff) {
        return gL("Node", ff, "getRootNode")()
      },
      host: function(ff) {
        return ff && "host" in ff ? WL("ShadowRoot", ff, "host") : null
      },
      styleSheets: function(ff) {
        return ff.styleSheets
      },
      shadowRoot: function(ff) {
        return ff && "shadowRoot" in ff ? WL("Element", ff, "shadowRoot") : null
      },
      querySelector: function(ff, tf) {
        return WL("Element", ff, "querySelector")(tf)
      },
      querySelectorAll: function(ff, tf) {
        return WL("Element", ff, "querySelectorAll")(tf)
      },
      nowTimestamp: FL,
      mutationObserverCtor: pL,
      patch: HL
    };

    function tn(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const bf = {
        capture: !0,
        passive: !0
      };
      return If.addEventListener(ff, tf, bf), () => If.removeEventListener(ff, tf, bf)
    }
    const In = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let bn = {
      map: {},
      getId: () => (console.error(In), -1),
      Ey: () => (console.error(In), null),
      removeNodeFromMap() {
        console.error(In)
      },
      has: () => (console.error(In), !1),
      reset() {
        console.error(In)
      }
    };

    function en(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        bf = null,
        ef = 0;
      return function() {
        for (var Lf = arguments.length, nf = new Array(Lf), Ef = 0; Ef < Lf; Ef++) nf[Ef] = arguments[Ef];
        const af = Date.now();
        ef || !1 !== If.leading || (ef = af);
        const df = tf - (af - ef),
          sf = this;
        df <= 0 || df > tf ? (bf && (clearTimeout(bf), bf = null), ef = af, ff.apply(sf, nf)) : bf || !1 === If.trailing || (bf = setTimeout((() => {
          ef = !1 === If.leading ? 0 : Date.now(), bf = null, ff.apply(sf, nf)
        }), df))
      }
    }

    function Ln(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Lf = ef.Object.getOwnPropertyDescriptor(ff, tf);
      return ef.Object.defineProperty(ff, tf, bf ? If : {
        set(ff) {
          setTimeout((() => {
            If.set.call(this, ff)
          }), 0), Lf && Lf.set && Lf.set.call(this, ff)
        }
      }), () => Ln(ff, tf, Lf || {}, !0)
    }

    function nn(ff) {
      var tf, If, bf, ef;
      const Lf = ff.document;
      return {
        left: Lf.scrollingElement ? Lf.scrollingElement.scrollLeft : void 0 !== ff.pageXOffset ? ff.pageXOffset : Lf.documentElement.scrollLeft || (null == Lf ? void 0 : Lf.body) && (null == (tf = fn.parentElement(Lf.body)) ? void 0 : tf.scrollLeft) || (null == (If = null == Lf ? void 0 : Lf.body) ? void 0 : If.scrollLeft) || 0,
        top: Lf.scrollingElement ? Lf.scrollingElement.scrollTop : void 0 !== ff.pageYOffset ? ff.pageYOffset : (null == Lf ? void 0 : Lf.documentElement.scrollTop) || (null == Lf ? void 0 : Lf.body) && (null == (bf = fn.parentElement(Lf.body)) ? void 0 : bf.scrollTop) || (null == (ef = null == Lf ? void 0 : Lf.body) ? void 0 : ef.scrollTop) || 0
      }
    }

    function En() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function an() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function dn(ff) {
      if (!ff) return null;
      return ff.nodeType === ff.ELEMENT_NODE ? ff : fn.parentElement(ff)
    }

    function cn(ff, tf, If, bf) {
      if (!ff) return !1;
      const ef = dn(ff);
      if (!ef) return !1;
      try {
        if ("string" === typeof tf) {
          if (ef.classList.contains(tf)) return !0;
          if (bf && null !== ef.closest("." + tf)) return !0
        } else if (Lt(ef, tf, bf)) return !0
      } catch (Lf) {}
      if (If) {
        if (ef.matches(If)) return !0;
        if (bf && null !== ef.closest(If)) return !0
      }
      return !1
    }

    function sn(ff, tf) {
      return -1 !== tf.getId(ff)
    }

    function Dn(ff, tf, If) {
      return !("TITLE" !== ff.tagName || !If.headTitleMutations) || -2 === tf.getId(ff)
    }

    function zn(ff, tf) {
      if (Tf(ff)) return !1;
      const If = tf.getId(ff);
      if (!tf.has(If)) return !0;
      const bf = fn.parentNode(ff);
      return (!bf || bf.nodeType !== ff.DOCUMENT_NODE) && (!bf || zn(bf, tf))
    }

    function un(ff) {
      return Boolean(ff.changedTouches)
    }

    function Xn() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ff && !ff.NodeList.prototype.forEach && (ff.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ff && !ff.DOMTokenList.prototype.forEach && (ff.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Cn(ff) {
      const tf = {},
        If = (ff, If) => {
          const bf = {
            value: ff,
            parent: If,
            children: []
          };
          return tf[ff.node.id] = bf, bf
        },
        bf = [];
      for (const ef of ff) {
        const {
          nextId: ff,
          parentId: Lf
        } = ef;
        if (ff && ff in tf) {
          const Lf = tf[ff];
          if (Lf.parent) {
            const ff = Lf.parent.children.indexOf(Lf);
            Lf.parent.children.splice(ff, 0, If(ef, Lf.parent))
          } else {
            const ff = bf.indexOf(Lf);
            bf.splice(ff, 0, If(ef, null))
          }
        } else if (Lf in tf) {
          const ff = tf[Lf];
          ff.children.push(If(ef, ff))
        } else bf.push(If(ef, null))
      }
      return bf
    }

    function wn(ff, tf) {
      tf(ff.value);
      for (let If = ff.children.length - 1; If >= 0; If--) wn(ff.children[If], tf)
    }

    function Un(ff, tf) {
      return Boolean("IFRAME" === ff.nodeName && tf.getMeta(ff))
    }

    function Jn(ff, tf) {
      return Boolean("LINK" === ff.nodeName && ff.nodeType === ff.ELEMENT_NODE && ff.getAttribute && "stylesheet" === ff.getAttribute("rel") && tf.getMeta(ff))
    }

    function rn(ff, tf) {
      var If, bf;
      const ef = null == (bf = null == (If = ff.ownerDocument) ? void 0 : If.defaultView) ? void 0 : bf.frameElement;
      if (!ef || ef === tf) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Lf = ef.getBoundingClientRect(),
        nf = rn(ef, tf),
        Ef = Lf.height / ef.clientHeight;
      return {
        x: Lf.x * nf.relativeScale + nf.x,
        y: Lf.y * nf.relativeScale + nf.y,
        relativeScale: Ef,
        absoluteScale: nf.absoluteScale * Ef
      }
    }

    function Tn(ff) {
      return !!ff && (ff instanceof bL && "shadowRoot" in ff ? Boolean(ff.shadowRoot) : Boolean(fn.shadowRoot(ff)))
    }

    function On(ff, tf) {
      const If = null == ff ? void 0 : ff[tf[0]];
      return If ? 1 === tf.length ? If : On(If.cssRules, tf.slice(1)) : null
    }

    function kn(ff) {
      const tf = [...ff],
        If = tf.pop();
      return {
        positions: tf,
        index: If
      }
    }

    function Kn(ff) {
      const tf = new Set,
        If = [];
      for (let bf = ff.length; bf--;) {
        const ef = ff[bf];
        tf.has(ef.id) || (If.push(ef), tf.add(ef.id))
      }
      return If
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (bn = new Proxy(bn, {
      get: (ff, tf, If) => ("map" === tf && console.error(In), Reflect.get(ff, tf, If))
    }));
    class Bn {
      constructor() {
        Lf(this, "id", 1), Lf(this, "styleIDMap", new WeakMap), Lf(this, "idStyleMap", new Map)
      }
      getId(ff) {
        return this.styleIDMap.get(ff) ?? -1
      }
      has(ff) {
        return this.styleIDMap.has(ff)
      }
      add(ff, tf) {
        if (this.has(ff)) return this.getId(ff);
        let If;
        return If = void 0 === tf ? this.id++ : tf, this.styleIDMap.set(ff, If), this.idStyleMap.set(If, ff), If
      }
      getStyle(ff) {
        return this.idStyleMap.get(ff) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function Qn(ff) {
      var tf;
      let If = null;
      return "getRootNode" in ff && (null == (tf = fn.getRootNode(ff)) ? void 0 : tf.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && fn.host(fn.getRootNode(ff)) && (If = fn.host(fn.getRootNode(ff))), If
    }

    function Yn(ff) {
      let tf, If = ff;
      for (; tf = Qn(If);) If = tf;
      return If
    }

    function An(ff) {
      const tf = fn.ownerDocument(ff);
      if (!tf) return !1;
      const If = Yn(ff);
      return fn.contains(tf, If)
    }

    function Sn(ff) {
      const tf = fn.ownerDocument(ff);
      return !!tf && (fn.contains(tf, ff) || An(ff))
    }
    Symbol.toStringTag;
    var Vn = (ff => (ff[ff.DomContentLoaded = 0] = "DomContentLoaded", ff[ff.Load = 1] = "Load", ff[ff.FullSnapshot = 2] = "FullSnapshot", ff[ff.IncrementalSnapshot = 3] = "IncrementalSnapshot", ff[ff.Meta = 4] = "Meta", ff[ff.Custom = 5] = "Custom", ff[ff.Plugin = 6] = "Plugin", ff[ff.Asset = 7] = "Asset", ff))(Vn || {}),
      jn = (ff => (ff[ff.Mutation = 0] = "Mutation", ff[ff.MouseMove = 1] = "MouseMove", ff[ff.MouseInteraction = 2] = "MouseInteraction", ff[ff.Scroll = 3] = "Scroll", ff[ff.ViewportResize = 4] = "ViewportResize", ff[ff.Input = 5] = "Input", ff[ff.TouchMove = 6] = "TouchMove", ff[ff.MediaInteraction = 7] = "MediaInteraction", ff[ff.StyleSheetRule = 8] = "StyleSheetRule", ff[ff.CanvasMutation = 9] = "CanvasMutation", ff[ff.Font = 10] = "Font", ff[ff.Log = 11] = "Log", ff[ff.Drag = 12] = "Drag", ff[ff.StyleDeclaration = 13] = "StyleDeclaration", ff[ff.Selection = 14] = "Selection", ff[ff.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ff[ff.CustomElement = 16] = "CustomElement", ff))(jn || {}),
      Rn = (ff => (ff[ff.MouseUp = 0] = "MouseUp", ff[ff.MouseDown = 1] = "MouseDown", ff[ff.Click = 2] = "Click", ff[ff.ContextMenu = 3] = "ContextMenu", ff[ff.DblClick = 4] = "DblClick", ff[ff.Focus = 5] = "Focus", ff[ff.Blur = 6] = "Blur", ff[ff.TouchStart = 7] = "TouchStart", ff[ff.TouchMove_Departed = 8] = "TouchMove_Departed", ff[ff.TouchEnd = 9] = "TouchEnd", ff[ff.TouchCancel = 10] = "TouchCancel", ff))(Rn || {}),
      Pn = (ff => (ff[ff.Mouse = 0] = "Mouse", ff[ff.Pen = 1] = "Pen", ff[ff.Touch = 2] = "Touch", ff))(Pn || {}),
      yn = (ff => (ff[ff["2D"] = 0] = "2D", ff[ff.WebGL = 1] = "WebGL", ff[ff.WebGL2 = 2] = "WebGL2", ff))(yn || {}),
      mn = (ff => (ff[ff.Play = 0] = "Play", ff[ff.Pause = 1] = "Pause", ff[ff.Seeked = 2] = "Seeked", ff[ff.VolumeChange = 3] = "VolumeChange", ff[ff.RateChange = 4] = "RateChange", ff))(mn || {}),
      hn = (ff => (ff.Start = "start", ff.Pause = "pause", ff.Resume = "resume", ff.Resize = "resize", ff.Finish = "finish", ff.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ff.LoadStylesheetStart = "load-stylesheet-start", ff.LoadStylesheetEnd = "load-stylesheet-end", ff.SkipStart = "skip-start", ff.SkipEnd = "skip-end", ff.MouseInteraction = "mouse-interaction", ff.EventCast = "event-cast", ff.CustomEvent = "custom-event", ff.Flush = "flush", ff.StateChange = "state-change", ff.PlayBack = "play-back", ff.Destroy = "destroy", ff))(hn || {}),
      vn = (ff => (ff[ff.Document = 0] = "Document", ff[ff.DocumentType = 1] = "DocumentType", ff[ff.Element = 2] = "Element", ff[ff.Text = 3] = "Text", ff[ff.CDATA = 4] = "CDATA", ff[ff.Comment = 5] = "Comment", ff))(vn || {});
    const Nn = (ff, tf) => `${ff}@${tf}`;
    class Gn {
      constructor() {
        Lf(this, "frozen", !1), Lf(this, "locked", !1), Lf(this, "texts", []), Lf(this, "attributes", []), Lf(this, "attributeMap", new WeakMap), Lf(this, "removes", []), Lf(this, "mapRemoves", []), Lf(this, "movedMap", {}), Lf(this, "addedSet", new Set), Lf(this, "movedSet", new Set), Lf(this, "droppedSet", new Set), Lf(this, "removesSubTreeCache", new Set), Lf(this, "mutationCb"), Lf(this, "blockClass"), Lf(this, "blockSelector"), Lf(this, "maskTextClass"), Lf(this, "maskTextSelector"), Lf(this, "inlineStylesheet"), Lf(this, "maskInputOptions"), Lf(this, "maskTextFn"), Lf(this, "maskInputFn"), Lf(this, "keepIframeSrcFn"), Lf(this, "recordCanvas"), Lf(this, "inlineImages"), Lf(this, "slimDOMOptions"), Lf(this, "dataURLOptions"), Lf(this, "doc"), Lf(this, "mirror"), Lf(this, "iframeManager"), Lf(this, "stylesheetManager"), Lf(this, "shadowDomManager"), Lf(this, "canvasManager"), Lf(this, "processedNodeManager"), Lf(this, "unattachedDoc"), Lf(this, "processMutations", (ff => {
          ff.forEach(this.processMutation), this.emit()
        })), Lf(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ff = [],
            tf = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Df of this.movedSet) {
            const ff = fn.parentNode(Df);
            this.removesSubTreeCache.has(ff) && !this.movedSet.has(ff) || this.addedSet.add(Df)
          }
          let If = null,
            bf = null,
            ef = -1,
            Lf = null,
            nf = !1;
          const Ef = new Set,
            af = this.addedSet.values();
          let df = af.next();
          for (; this.addedSet.size;) {
            if (null !== If && this.addedSet.has(fn.previousSibling(If))) Lf = If, If = fn.previousSibling(If);
            else {
              for (this.addedSet.has(df.value) || (df = af.next()), If = df.value; bf = fn.parentNode(If), this.addedSet.has(bf);) If = bf;
              if (Ef.has(bf)) bf = null;
              else if (bf) {
                if (Sn(bf) ? (nf = xn(this.droppedSet, bf) || this.removesSubTreeCache.has(bf), nf && xn(this.movedSet, If) && (nf = !1)) : nf = !0, this.addedSet.has(fn.lastChild(bf))) If = fn.lastChild(bf), Lf = null;
                else
                  for (; Lf = fn.nextSibling(If), this.addedSet.has(Lf);) If = Lf;
                if (ef = Tf(bf) ? this.mirror.getId(Qn(If)) : this.mirror.getId(bf), -1 === ef && bf.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ff = fn.host(bf);
                  ef = this.mirror.getId(ff)
                }
              }
            }
            if (this.addedSet.delete(If), !bf || -1 === ef) {
              Ef.add(If);
              continue
            }
            if (nf) {
              this.droppedSet.add(If);
              continue
            }
            let sf = !1;
            if (If.nodeType === Node.TEXT_NODE) {
              const ff = bf.tagName;
              if ("TEXTAREA" === ff) continue;
              "STYLE" === ff && tf.has(ef) && (sf = !0)
            }
            let Df = Lf ? this.mirror.getId(Lf) : null;
            for (; - 2 === Df;) Lf = Lf && fn.nextSibling(Lf), Df = Lf && this.mirror.getId(Lf);
            if (-1 === Df) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Lf), If = null;
              continue
            }
            const zf = st(If, {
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
              onSerialize: ff => {
                Un(ff, this.mirror) && this.iframeManager.addIframe(ff), Jn(ff, this.mirror) && this.stylesheetManager.trackLinkElement(ff), Tn(If) && this.shadowDomManager.addShadowRoot(fn.shadowRoot(If), this.doc)
              },
              onIframeLoad: (ff, tf) => {
                this.iframeManager.attachIframe(ff, tf), this.shadowDomManager.observeAttachShadow(ff)
              },
              onStylesheetLoad: (ff, tf) => {
                this.stylesheetManager.attachLinkElement(ff, tf)
              },
              cssCaptured: sf
            });
            zf && (ff.push({
              parentId: ef,
              nextId: Df,
              node: zf
            }), tf.add(zf.id))
          }
          const sf = {
            texts: this.texts.map((ff => {
              const tf = ff.node,
                If = fn.parentNode(tf);
              return If && "TEXTAREA" === If.tagName && this.genTextAreaValueMutation(If), {
                id: this.mirror.getId(tf),
                value: ff.value
              }
            })).filter((ff => !tf.has(ff.id))).filter((ff => this.mirror.has(ff.id))),
            attributes: this.attributes.map((ff => {
              const {
                attributes: tf
              } = ff;
              if ("string" === typeof tf.style) {
                const If = JSON.stringify(ff.styleDiff),
                  bf = JSON.stringify(ff._unchangedStyles);
                If.length < tf.style.length && (If + bf).split("var(").length === tf.style.split("var(").length && (tf.style = ff.styleDiff)
              }
              return {
                id: this.mirror.getId(ff.node),
                attributes: tf
              }
            })).filter((ff => !tf.has(ff.id))).filter((ff => this.mirror.has(ff.id))),
            removes: this.removes,
            adds: ff
          };
          (sf.texts.length || sf.attributes.length || sf.removes.length || sf.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(sf))
        })), Lf(this, "genTextAreaValueMutation", (ff => {
          let tf = this.attributeMap.get(ff);
          tf || (tf = {
            node: ff,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(tf), this.attributeMap.set(ff, tf));
          const If = Array.from(fn.childNodes(ff), (ff => fn.textContent(ff) || "")).join("");
          tf.attributes.value = Qf({
            element: ff,
            maskInputOptions: this.maskInputOptions,
            tagName: ff.tagName,
            type: Sf(ff),
            value: If,
            maskInputFn: this.maskInputFn
          })
        })), Lf(this, "processMutation", (ff => {
          if (!Dn(ff.target, this.mirror, this.slimDOMOptions)) switch (ff.type) {
            case "characterData": {
              const tf = fn.textContent(ff.target);
              cn(ff.target, this.blockClass, this.blockSelector, !1) || tf === ff.oldValue || this.texts.push({
                value: nt(ff.target, this.maskTextClass, this.maskTextSelector, !0) && tf ? this.maskTextFn ? this.maskTextFn(tf, dn(ff.target)) : tf.replace(/[\S]/g, "*") : tf,
                node: ff.target
              });
              break
            }
            case "attributes": {
              const If = ff.target,
                bf = Yf(If.tagName);
              let ef = ff.attributeName,
                Lf = ff.target.getAttribute(ef);
              if ("value" === ef) {
                const ff = Sf(If);
                Lf = Qf({
                  element: If,
                  maskInputOptions: this.maskInputOptions,
                  tagName: If.tagName,
                  type: ff,
                  value: Lf,
                  maskInputFn: this.maskInputFn
                })
              }
              if (cn(ff.target, this.blockClass, this.blockSelector, !1) || Lf === ff.oldValue) return;
              let nf = this.attributeMap.get(ff.target);
              if ("iframe" === bf && "src" === ef && !this.keepIframeSrcFn(Lf)) {
                if (If.contentDocument) return;
                ef = "rr_src"
              }
              if (nf || (nf = {
                  node: ff.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(nf), this.attributeMap.set(ff.target, nf)), "type" === ef && "input" === bf && "password" === (ff.oldValue || "").toLowerCase() && If.setAttribute("data-rr-is-password", "true"), !et(bf, ef))
                if (nf.attributes[ef] = bt(this.doc, bf, Yf(ef), Lf), "style" === ef) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (tf) {
                    this.unattachedDoc = this.doc
                  }
                  const bf = this.unattachedDoc.createElement("span");
                  ff.oldValue && bf.setAttribute("style", ff.oldValue);
                  for (const ff of Array.from(If.style)) {
                    const tf = If.style.getPropertyValue(ff),
                      ef = If.style.getPropertyPriority(ff);
                    tf !== bf.style.getPropertyValue(ff) || ef !== bf.style.getPropertyPriority(ff) ? nf.styleDiff[ff] = "" === ef ? tf : [tf, ef] : nf._unchangedStyles[ff] = [tf, ef]
                  }
                  for (const ff of Array.from(bf.style)) "" === If.style.getPropertyValue(ff) && (nf.styleDiff[ff] = !1)
                } else "open" === ef && "DIALOG" === If.tagName && (If.matches("dialog:modal") ? nf.attributes.rr_open_mode = "modal" : nf.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (cn(ff.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ff.target.tagName) return void this.genTextAreaValueMutation(ff.target);
              ff.addedNodes.forEach((tf => this.genAdds(tf, ff.target))), ff.removedNodes.forEach((tf => {
                const If = this.mirror.getId(tf),
                  bf = Tf(ff.target) ? this.mirror.getId(fn.host(ff.target)) : this.mirror.getId(ff.target);
                cn(ff.target, this.blockClass, this.blockSelector, !1) || Dn(tf, this.mirror, this.slimDOMOptions) || !sn(tf, this.mirror) || (this.addedSet.has(tf) ? (Zn(this.addedSet, tf), this.droppedSet.add(tf)) : this.addedSet.has(ff.target) && -1 === If || zn(ff.target, this.mirror) || (this.movedSet.has(tf) && this.movedMap[Nn(If, bf)] ? Zn(this.movedSet, tf) : (this.removes.push({
                  parentId: bf,
                  id: If,
                  isShadow: !(!Tf(ff.target) || !Of(ff.target)) || void 0
                }), function(ff, tf) {
                  const If = [ff];
                  for (; If.length;) {
                    const ff = If.pop();
                    tf.has(ff) || (tf.add(ff), fn.childNodes(ff).forEach((ff => If.push(ff))))
                  }
                }(tf, this.removesSubTreeCache))), this.mapRemoves.push(tf))
              }))
          }
        })), Lf(this, "genAdds", ((ff, tf) => {
          if (!this.processedNodeManager.inOtherBuffer(ff, this) && !this.addedSet.has(ff) && !this.movedSet.has(ff)) {
            if (this.mirror.hasNode(ff)) {
              if (Dn(ff, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ff);
              let If = null;
              tf && this.mirror.hasNode(tf) && (If = this.mirror.getId(tf)), If && -1 !== If && (this.movedMap[Nn(this.mirror.getId(ff), If)] = !0)
            } else this.addedSet.add(ff), this.droppedSet.delete(ff);
            cn(ff, this.blockClass, this.blockSelector, !1) || (fn.childNodes(ff).forEach((ff => this.genAdds(ff))), Tn(ff) && fn.childNodes(fn.shadowRoot(ff)).forEach((tf => {
              this.processedNodeManager.add(tf, this), this.genAdds(tf, ff)
            })))
          }
        }))
      }
      init(ff) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((tf => {
          this[tf] = ff[tf]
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

    function Zn(ff, tf) {
      ff.delete(tf), fn.childNodes(tf).forEach((tf => Zn(ff, tf)))
    }

    function xn(ff, tf) {
      return 0 !== ff.size && Mn(ff, tf)
    }

    function Mn(ff, tf) {
      if (ff.has(tf)) return !0;
      const If = fn.parentNode(tf);
      return !!If && Mn(ff, If)
    }
    let Wn;
    const qn = ff => {
        if (!Wn) return ff;
        return function() {
          try {
            return ff(...arguments)
          } catch (tf) {
            if (Wn && !0 === Wn(tf)) return;
            throw tf
          }
        }
      },
      gn = [];

    function pn(ff) {
      try {
        if ("composedPath" in ff) {
          const tf = ff.composedPath();
          if (tf.length) return tf[0]
        } else if ("path" in ff && ff.path.length) return ff.path[0]
      } catch {}
      return ff && ff.target
    }

    function Fn(ff, tf) {
      const If = new Gn;
      gn.push(If), If.init(ff);
      const [bf, ef] = pL(), Lf = new bf(qn(If.processMutations.bind(If)));
      return Lf.observe(tf, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Lf, ef]
    }

    function Hn(ff) {
      let {
        mouseInteractionCb: tf,
        doc: If,
        mirror: bf,
        blockClass: ef,
        blockSelector: Lf,
        sampling: nf
      } = ff;
      if (!1 === nf.mouseInteraction) return () => {};
      const Ef = !0 === nf.mouseInteraction || void 0 === nf.mouseInteraction ? {} : nf.mouseInteraction,
        af = [];
      let df = null;
      return Object.keys(Rn).filter((ff => Number.isNaN(Number(ff)) && !ff.endsWith("_Departed") && !1 !== Ef[ff])).forEach((ff => {
        let nf = Yf(ff);
        const Ef = (ff => If => {
          const nf = pn(If);
          if (cn(nf, ef, Lf, !0)) return;
          let Ef = null,
            af = ff;
          if ("pointerType" in If) {
            switch (If.pointerType) {
              case "mouse":
                Ef = Pn.Mouse;
                break;
              case "touch":
                Ef = Pn.Touch;
                break;
              case "pen":
                Ef = Pn.Pen
            }
            Ef === Pn.Touch ? Rn[ff] === Rn.MouseDown ? af = "TouchStart" : Rn[ff] === Rn.MouseUp && (af = "TouchEnd") : Pn.Pen
          } else un(If) && (Ef = Pn.Touch);
          null !== Ef ? (df = Ef, (af.startsWith("Touch") && Ef === Pn.Touch || af.startsWith("Mouse") && Ef === Pn.Mouse) && (Ef = null)) : Rn[ff] === Rn.Click && (Ef = df, df = null);
          const sf = un(If) ? If.changedTouches[0] : If;
          if (!sf) return;
          const Df = bf.getId(nf),
            {
              clientX: zf,
              clientY: uf
            } = sf;
          qn(tf)({
            type: Rn[af],
            id: Df,
            x: zf,
            y: uf,
            ...null !== Ef && {
              pointerType: Ef
            }
          })
        })(ff);
        if (window.PointerEvent) switch (Rn[ff]) {
          case Rn.MouseDown:
          case Rn.MouseUp:
            nf = nf.replace("mouse", "pointer");
            break;
          case Rn.TouchStart:
          case Rn.TouchEnd:
            return
        }
        af.push(tn(nf, Ef, If))
      })), qn((() => {
        af.forEach((ff => ff()))
      }))
    }

    function fE(ff) {
      let {
        scrollCb: tf,
        doc: If,
        mirror: bf,
        blockClass: ef,
        blockSelector: Lf,
        sampling: nf
      } = ff;
      const Ef = qn(en(qn((ff => {
        const nf = pn(ff);
        if (!nf || cn(nf, ef, Lf, !0)) return;
        const Ef = bf.getId(nf);
        if (nf === If && If.defaultView) {
          const ff = nn(If.defaultView);
          tf({
            id: Ef,
            x: ff.left,
            y: ff.top
          })
        } else tf({
          id: Ef,
          x: nf.scrollLeft,
          y: nf.scrollTop
        })
      })), nf.scroll || 100));
      return tn("scroll", Ef, If)
    }
    const tE = ["INPUT", "TEXTAREA", "SELECT"],
      IE = new WeakMap;

    function bE(ff) {
      return function ff(tf, If) {
        if (EE("CSSGroupingRule") && tf.parentRule instanceof CSSGroupingRule || EE("CSSMediaRule") && tf.parentRule instanceof CSSMediaRule || EE("CSSSupportsRule") && tf.parentRule instanceof CSSSupportsRule || EE("CSSConditionRule") && tf.parentRule instanceof CSSConditionRule) {
          const bf = Array.from(tf.parentRule.cssRules).indexOf(tf);
          return If.unshift(bf), ff(tf.parentRule, If)
        }
        if (tf.parentStyleSheet) {
          const ff = Array.from(tf.parentStyleSheet.cssRules).indexOf(tf);
          If.unshift(ff)
        }
        return If
      }(ff, [])
    }

    function eE(ff, tf, If) {
      let bf, ef;
      return ff ? (ff.ownerNode ? bf = tf.getId(ff.ownerNode) : ef = If.getId(ff), {
        styleId: ef,
        id: bf
      }) : {}
    }

    function LE(ff, tf) {
      let {
        mirror: If,
        stylesheetManager: bf
      } = ff;
      var ef, Lf, nf;
      let Ef = null;
      Ef = "#document" === tf.nodeName ? If.getId(tf) : If.getId(fn.host(tf));
      const af = "#document" === tf.nodeName ? null == (ef = tf.defaultView) ? void 0 : ef.Document : null == (nf = null == (Lf = tf.ownerDocument) ? void 0 : Lf.defaultView) ? void 0 : nf.ShadowRoot,
        df = (null == af ? void 0 : af.prototype) ? Object.getOwnPropertyDescriptor(null == af ? void 0 : af.prototype, "adoptedStyleSheets") : void 0;
      return null !== Ef && -1 !== Ef && af && df ? (Object.defineProperty(tf, "adoptedStyleSheets", {
        configurable: df.configurable,
        enumerable: df.enumerable,
        get() {
          var ff;
          return null == (ff = df.get) ? void 0 : ff.call(this)
        },
        set(ff) {
          var tf;
          const If = null == (tf = df.set) ? void 0 : tf.call(this, ff);
          if (null !== Ef && -1 !== Ef) try {
            bf.adoptStyleSheets(ff, Ef)
          } catch (ef) {}
          return If
        }
      }), qn((() => {
        Object.defineProperty(tf, "adoptedStyleSheets", {
          configurable: df.configurable,
          enumerable: df.enumerable,
          get: df.get,
          set: df.set
        })
      }))) : () => {}
    }

    function nE(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const If = ff.doc.defaultView;
      if (!If) return () => {};
      let bf;
      ! function(ff, tf) {
        const {
          mutationCb: If,
          mousemoveCb: bf,
          mouseInteractionCb: ef,
          scrollCb: Lf,
          viewportResizeCb: nf,
          inputCb: Ef,
          mediaInteractionCb: af,
          styleSheetRuleCb: df,
          styleDeclarationCb: sf,
          canvasMutationCb: Df,
          fontCb: zf,
          selectionCb: uf,
          customElementCb: Xf
        } = ff;
        ff.mutationCb = function() {
          tf.mutation && tf.mutation(...arguments), If(...arguments)
        }, ff.mousemoveCb = function() {
          tf.mousemove && tf.mousemove(...arguments), bf(...arguments)
        }, ff.mouseInteractionCb = function() {
          tf.mouseInteraction && tf.mouseInteraction(...arguments), ef(...arguments)
        }, ff.scrollCb = function() {
          tf.scroll && tf.scroll(...arguments), Lf(...arguments)
        }, ff.viewportResizeCb = function() {
          tf.viewportResize && tf.viewportResize(...arguments), nf(...arguments)
        }, ff.inputCb = function() {
          tf.input && tf.input(...arguments), Ef(...arguments)
        }, ff.mediaInteractionCb = function() {
          tf.mediaInteaction && tf.mediaInteaction(...arguments), af(...arguments)
        }, ff.styleSheetRuleCb = function() {
          tf.styleSheetRule && tf.styleSheetRule(...arguments), df(...arguments)
        }, ff.styleDeclarationCb = function() {
          tf.styleDeclaration && tf.styleDeclaration(...arguments), sf(...arguments)
        }, ff.canvasMutationCb = function() {
          tf.canvasMutation && tf.canvasMutation(...arguments), Df(...arguments)
        }, ff.fontCb = function() {
          tf.font && tf.font(...arguments), zf(...arguments)
        }, ff.selectionCb = function() {
          tf.selection && tf.selection(...arguments), uf(...arguments)
        }, ff.customElementCb = function() {
          tf.customElement && tf.customElement(...arguments), Xf(...arguments)
        }
      }(ff, tf);
      let ef = () => {};
      ff.recordDOM && ([bf, ef] = Fn(ff, ff.doc));
      const Lf = function(ff) {
          let {
            mousemoveCb: tf,
            sampling: If,
            doc: bf,
            mirror: ef
          } = ff;
          if (!1 === If.mousemove) return () => {};
          const Lf = "number" === typeof If.mousemove ? If.mousemove : 50,
            nf = "number" === typeof If.mousemoveCallback ? If.mousemoveCallback : 500;
          let Ef, af = [];
          const df = en(qn((ff => {
              const If = Date.now() - Ef;
              tf(af.map((ff => (ff.timeOffset -= If, ff))), ff), af = [], Ef = null
            })), nf),
            sf = qn(en(qn((ff => {
              const tf = pn(ff),
                {
                  clientX: If,
                  clientY: bf
                } = un(ff) ? ff.changedTouches[0] : ff;
              Ef || (Ef = FL()), af.push({
                x: If,
                y: bf,
                id: ef.getId(tf),
                timeOffset: FL() - Ef
              }), df("undefined" !== typeof DragEvent && ff instanceof DragEvent ? jn.Drag : ff instanceof MouseEvent ? jn.MouseMove : jn.TouchMove)
            })), Lf, {
              trailing: !1
            })),
            Df = [tn("mousemove", sf, bf), tn("touchmove", sf, bf), tn("drag", sf, bf)];
          return qn((() => {
            Df.forEach((ff => ff()))
          }))
        }(ff),
        nf = Hn(ff),
        Ef = fE(ff),
        af = function(ff, tf) {
          let {
            viewportResizeCb: If
          } = ff, {
            win: bf
          } = tf, ef = -1, Lf = -1;
          return tn("resize", qn(en(qn((() => {
            const ff = En(),
              tf = an();
            ef === ff && Lf === tf || (If({
              width: Number(tf),
              height: Number(ff)
            }), ef = ff, Lf = tf)
          })), 200)), bf)
        }(ff, {
          win: If
        }),
        df = function(ff) {
          let {
            inputCb: tf,
            doc: If,
            mirror: bf,
            blockClass: ef,
            blockSelector: Lf,
            ignoreClass: nf,
            ignoreSelector: Ef,
            maskInputOptions: af,
            maskInputFn: df,
            sampling: sf,
            userTriggeredOnInput: Df
          } = ff;

          function zf(ff) {
            let tf = pn(ff);
            const bf = ff.isTrusted,
              sf = tf && tf.tagName;
            if (tf && "OPTION" === sf && (tf = fn.parentElement(tf)), !tf || !sf || tE.indexOf(sf) < 0 || cn(tf, ef, Lf, !0)) return;
            if (tf.classList.contains(nf) || Ef && tf.matches(Ef)) return;
            let zf = tf.value,
              Xf = !1;
            const of = Sf(tf) || "";
            "radio" === of || "checkbox" === of ? Xf = tf.checked: (af[sf.toLowerCase()] || af[of]) && (zf = Qf({
              element: tf,
              maskInputOptions: af,
              tagName: sf,
              type: of,
              value: zf,
              maskInputFn: df
            })), uf(tf, Df ? {
              text: zf,
              isChecked: Xf,
              userTriggered: bf
            } : {
              text: zf,
              isChecked: Xf
            });
            const Cf = tf.name;
            "radio" === of && Cf && Xf && If.querySelectorAll(`input[type="radio"][name="${Cf}"]`).forEach((ff => {
              if (ff !== tf) {
                const tf = ff.value;
                uf(ff, Df ? {
                  text: tf,
                  isChecked: !Xf,
                  userTriggered: !1
                } : {
                  text: tf,
                  isChecked: !Xf
                })
              }
            }))
          }

          function uf(ff, If) {
            const ef = IE.get(ff);
            if (!ef || ef.text !== If.text || ef.isChecked !== If.isChecked) {
              IE.set(ff, If);
              const ef = bf.getId(ff);
              qn(tf)({
                ...If,
                id: ef
              })
            }
          }
          const Xf = ("last" === sf.input ? ["change"] : ["input", "change"]).map((ff => tn(ff, qn(zf), If))),
            of = If.defaultView;
          if (!of) return () => {
            Xf.forEach((ff => ff()))
          };
          const Cf = of.Object.getOwnPropertyDescriptor(of.HTMLInputElement.prototype, "value"),
            wf = [
              [of.HTMLInputElement.prototype, "value"],
              [of.HTMLInputElement.prototype, "checked"],
              [of.HTMLSelectElement.prototype, "value"],
              [of.HTMLTextAreaElement.prototype, "value"],
              [of.HTMLSelectElement.prototype, "selectedIndex"],
              [of.HTMLOptionElement.prototype, "selected"]
            ];
          return Cf && Cf.set && Xf.push(...wf.map((ff => Ln(ff[0], ff[1], {
            set() {
              qn(zf)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, of)))), qn((() => {
            Xf.forEach((ff => ff()))
          }))
        }(ff),
        sf = function(ff) {
          let {
            mediaInteractionCb: tf,
            blockClass: If,
            blockSelector: bf,
            mirror: ef,
            sampling: Lf,
            doc: nf
          } = ff;
          const Ef = qn((ff => en(qn((Lf => {
              const nf = pn(Lf);
              if (!nf || cn(nf, If, bf, !0)) return;
              const {
                currentTime: Ef,
                volume: af,
                muted: df,
                playbackRate: sf,
                loop: Df
              } = nf;
              tf({
                type: ff,
                id: ef.getId(nf),
                currentTime: Ef,
                volume: af,
                muted: df,
                playbackRate: sf,
                loop: Df
              })
            })), Lf.media || 500))),
            af = [tn("play", Ef(mn.Play), nf), tn("pause", Ef(mn.Pause), nf), tn("seeked", Ef(mn.Seeked), nf), tn("volumechange", Ef(mn.VolumeChange), nf), tn("ratechange", Ef(mn.RateChange), nf)];
          return qn((() => {
            af.forEach((ff => ff()))
          }))
        }(ff);
      let Df = () => {},
        zf = () => {},
        uf = () => {},
        Xf = () => {};
      ff.recordDOM && (Df = function(ff, tf) {
        let {
          styleSheetRuleCb: If,
          mirror: bf,
          stylesheetManager: ef
        } = ff, {
          win: Lf
        } = tf;
        if (!Lf.CSSStyleSheet || !Lf.CSSStyleSheet.prototype) return () => {};
        const nf = Lf.CSSStyleSheet.prototype.insertRule;
        Lf.CSSStyleSheet.prototype.insertRule = new Proxy(nf, {
          apply: qn(((ff, tf, Lf) => {
            const [nf, Ef] = Lf, {
              id: af,
              styleId: df
            } = eE(tf, bf, ef.styleMirror);
            return (af && -1 !== af || df && -1 !== df) && If({
              id: af,
              styleId: df,
              adds: [{
                rule: nf,
                index: Ef
              }]
            }), ff.apply(tf, Lf)
          }))
        }), Lf.CSSStyleSheet.prototype.addRule = function(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const bf = `${ff} { ${tf} }`;
          return Lf.CSSStyleSheet.prototype.insertRule.apply(this, [bf, If])
        };
        const Ef = Lf.CSSStyleSheet.prototype.deleteRule;
        let af, df;
        Lf.CSSStyleSheet.prototype.deleteRule = new Proxy(Ef, {
          apply: qn(((ff, tf, Lf) => {
            const [nf] = Lf, {
              id: Ef,
              styleId: af
            } = eE(tf, bf, ef.styleMirror);
            return (Ef && -1 !== Ef || af && -1 !== af) && If({
              id: Ef,
              styleId: af,
              removes: [{
                index: nf
              }]
            }), ff.apply(tf, Lf)
          }))
        }), Lf.CSSStyleSheet.prototype.removeRule = function(ff) {
          return Lf.CSSStyleSheet.prototype.deleteRule.apply(this, [ff])
        }, Lf.CSSStyleSheet.prototype.replace && (af = Lf.CSSStyleSheet.prototype.replace, Lf.CSSStyleSheet.prototype.replace = new Proxy(af, {
          apply: qn(((ff, tf, Lf) => {
            const [nf] = Lf, {
              id: Ef,
              styleId: af
            } = eE(tf, bf, ef.styleMirror);
            return (Ef && -1 !== Ef || af && -1 !== af) && If({
              id: Ef,
              styleId: af,
              replace: nf
            }), ff.apply(tf, Lf)
          }))
        })), Lf.CSSStyleSheet.prototype.replaceSync && (df = Lf.CSSStyleSheet.prototype.replaceSync, Lf.CSSStyleSheet.prototype.replaceSync = new Proxy(df, {
          apply: qn(((ff, tf, Lf) => {
            const [nf] = Lf, {
              id: Ef,
              styleId: af
            } = eE(tf, bf, ef.styleMirror);
            return (Ef && -1 !== Ef || af && -1 !== af) && If({
              id: Ef,
              styleId: af,
              replaceSync: nf
            }), ff.apply(tf, Lf)
          }))
        }));
        const sf = {};
        aE("CSSGroupingRule") ? sf.CSSGroupingRule = Lf.CSSGroupingRule : (aE("CSSMediaRule") && (sf.CSSMediaRule = Lf.CSSMediaRule), aE("CSSConditionRule") && (sf.CSSConditionRule = Lf.CSSConditionRule), aE("CSSSupportsRule") && (sf.CSSSupportsRule = Lf.CSSSupportsRule));
        const Df = {};
        return Object.entries(sf).forEach((ff => {
          let [tf, Lf] = ff;
          Df[tf] = {
            insertRule: Lf.prototype.insertRule,
            deleteRule: Lf.prototype.deleteRule
          }, Lf.prototype.insertRule = new Proxy(Df[tf].insertRule, {
            apply: qn(((ff, tf, Lf) => {
              const [nf, Ef] = Lf, {
                id: af,
                styleId: df
              } = eE(tf.parentStyleSheet, bf, ef.styleMirror);
              return (af && -1 !== af || df && -1 !== df) && If({
                id: af,
                styleId: df,
                adds: [{
                  rule: nf,
                  index: [...bE(tf), Ef || 0]
                }]
              }), ff.apply(tf, Lf)
            }))
          }), Lf.prototype.deleteRule = new Proxy(Df[tf].deleteRule, {
            apply: qn(((ff, tf, Lf) => {
              const [nf] = Lf, {
                id: Ef,
                styleId: af
              } = eE(tf.parentStyleSheet, bf, ef.styleMirror);
              return (Ef && -1 !== Ef || af && -1 !== af) && If({
                id: Ef,
                styleId: af,
                removes: [{
                  index: [...bE(tf), nf]
                }]
              }), ff.apply(tf, Lf)
            }))
          })
        })), qn((() => {
          Lf.CSSStyleSheet.prototype.insertRule = nf, Lf.CSSStyleSheet.prototype.deleteRule = Ef, af && (Lf.CSSStyleSheet.prototype.replace = af), df && (Lf.CSSStyleSheet.prototype.replaceSync = df), Object.entries(sf).forEach((ff => {
            let [tf, If] = ff;
            If.prototype.insertRule = Df[tf].insertRule, If.prototype.deleteRule = Df[tf].deleteRule
          }))
        }))
      }(ff, {
        win: If
      }), zf = LE(ff, ff.doc), uf = function(ff, tf) {
        let {
          styleDeclarationCb: If,
          mirror: bf,
          ignoreCSSAttributes: ef,
          stylesheetManager: Lf
        } = ff, {
          win: nf
        } = tf;
        const Ef = nf.CSSStyleDeclaration.prototype.setProperty;
        nf.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ef, {
          apply: qn(((ff, tf, nf) => {
            var af;
            const [df, sf, Df] = nf;
            if (ef.has(df)) return Ef.apply(tf, [df, sf, Df]);
            const {
              id: zf,
              styleId: uf
            } = eE(null == (af = tf.parentRule) ? void 0 : af.parentStyleSheet, bf, Lf.styleMirror);
            return (zf && -1 !== zf || uf && -1 !== uf) && If({
              id: zf,
              styleId: uf,
              set: {
                property: df,
                value: sf,
                priority: Df
              },
              index: bE(tf.parentRule)
            }), ff.apply(tf, nf)
          }))
        });
        const af = nf.CSSStyleDeclaration.prototype.removeProperty;
        return nf.CSSStyleDeclaration.prototype.removeProperty = new Proxy(af, {
          apply: qn(((ff, tf, nf) => {
            var Ef;
            const [df] = nf;
            if (ef.has(df)) return af.apply(tf, [df]);
            const {
              id: sf,
              styleId: Df
            } = eE(null == (Ef = tf.parentRule) ? void 0 : Ef.parentStyleSheet, bf, Lf.styleMirror);
            return (sf && -1 !== sf || Df && -1 !== Df) && If({
              id: sf,
              styleId: Df,
              remove: {
                property: df
              },
              index: bE(tf.parentRule)
            }), ff.apply(tf, nf)
          }))
        }), qn((() => {
          nf.CSSStyleDeclaration.prototype.setProperty = Ef, nf.CSSStyleDeclaration.prototype.removeProperty = af
        }))
      }(ff, {
        win: If
      }), ff.collectFonts && (Xf = function(ff) {
        let {
          fontCb: tf,
          doc: If
        } = ff;
        const bf = If.defaultView;
        if (!bf) return () => {};
        const ef = [],
          Lf = new WeakMap,
          nf = bf.FontFace;
        bf.FontFace = function(ff, tf, If) {
          const bf = new nf(ff, tf, If);
          return Lf.set(bf, {
            family: ff,
            buffer: "string" !== typeof tf,
            descriptors: If,
            fontSource: "string" === typeof tf ? tf : JSON.stringify(Array.from(new Uint8Array(tf)))
          }), bf
        };
        const Ef = HL(If.fonts, "add", (function(ff) {
          return function(If) {
            return setTimeout(qn((() => {
              const ff = Lf.get(If);
              ff && (tf(ff), Lf.delete(If))
            })), 0), ff.apply(this, [If])
          }
        }));
        return ef.push((() => {
          bf.FontFace = nf
        })), ef.push(Ef), qn((() => {
          ef.forEach((ff => ff()))
        }))
      }(ff)));
      const of = function(ff) {
        const {
          doc: tf,
          mirror: If,
          blockClass: bf,
          blockSelector: ef,
          selectionCb: Lf
        } = ff;
        let nf = !0;
        const Ef = qn((() => {
          const ff = tf.getSelection();
          if (!ff || nf && (null == ff ? void 0 : ff.isCollapsed)) return;
          nf = ff.isCollapsed || !1;
          const Ef = [],
            af = ff.rangeCount || 0;
          for (let tf = 0; tf < af; tf++) {
            const Lf = ff.getRangeAt(tf),
              {
                startContainer: nf,
                startOffset: af,
                endContainer: df,
                endOffset: sf
              } = Lf;
            cn(nf, bf, ef, !0) || cn(df, bf, ef, !0) || Ef.push({
              start: If.getId(nf),
              startOffset: af,
              end: If.getId(df),
              endOffset: sf
            })
          }
          Lf({
            zD: Ef
          })
        }));
        return Ef(), tn("selectionchange", Ef)
      }(ff), Cf = function(ff) {
        let {
          doc: tf,
          customElementCb: If
        } = ff;
        const bf = tf.defaultView;
        return bf && bf.customElements ? HL(bf.customElements, "define", (function(ff) {
          return function(tf, bf, ef) {
            try {
              If({
                define: {
                  name: tf
                }
              })
            } catch (Lf) {
              console.warn(`Custom element callback failed for ${tf}`)
            }
            return ff.apply(this, [tf, bf, ef])
          }
        })) : () => {}
      }(ff), wf = [];
      for (const Uf of ff.plugins) wf.push(Uf.observer(Uf.callback, If, Uf.options));
      return qn((() => {
        gn.forEach((ff => ff.reset())), null == bf || bf.disconnect(), ef(), Lf(), nf(), Ef(), af(), df(), sf(), Df(), zf(), uf(), Xf(), of(), Cf(), wf.forEach((ff => ff()))
      }))
    }

    function EE(ff) {
      return "undefined" !== typeof window[ff]
    }

    function aE(ff) {
      return Boolean("undefined" !== typeof window[ff] && window[ff].prototype && "insertRule" in window[ff].prototype && "deleteRule" in window[ff].prototype)
    }
    class dE {
      constructor(ff) {
        Lf(this, "iframeIdToRemoteIdMap", new WeakMap), Lf(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ff
      }
      getId(ff, tf, If, bf) {
        const ef = If || this.getIdToRemoteIdMap(ff),
          Lf = bf || this.getRemoteIdToIdMap(ff);
        let nf = ef.get(tf);
        return nf || (nf = this.generateIdFn(), ef.set(tf, nf), Lf.set(nf, tf)), nf
      }
      getIds(ff, tf) {
        const If = this.getIdToRemoteIdMap(ff),
          bf = this.getRemoteIdToIdMap(ff);
        return tf.map((tf => this.getId(ff, tf, If, bf)))
      }
      getRemoteId(ff, tf, If) {
        const bf = If || this.getRemoteIdToIdMap(ff);
        if ("number" !== typeof tf) return tf;
        const ef = bf.get(tf);
        return ef || -1
      }
      getRemoteIds(ff, tf) {
        const If = this.getRemoteIdToIdMap(ff);
        return tf.map((tf => this.getRemoteId(ff, tf, If)))
      }
      reset(ff) {
        if (!ff) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ff), this.iframeRemoteIdToIdMap.delete(ff)
      }
      getIdToRemoteIdMap(ff) {
        let tf = this.iframeIdToRemoteIdMap.get(ff);
        return tf || (tf = new Map, this.iframeIdToRemoteIdMap.set(ff, tf)), tf
      }
      getRemoteIdToIdMap(ff) {
        let tf = this.iframeRemoteIdToIdMap.get(ff);
        return tf || (tf = new Map, this.iframeRemoteIdToIdMap.set(ff, tf)), tf
      }
    }
    class cE {
      constructor(ff) {
        Lf(this, "iframes", new WeakMap), Lf(this, "crossOriginIframeMap", new WeakMap), Lf(this, "crossOriginIframeMirror", new dE(Wf)), Lf(this, "crossOriginIframeStyleMirror"), Lf(this, "crossOriginIframeRootIdMap", new WeakMap), Lf(this, "mirror"), Lf(this, "mutationCb"), Lf(this, "wrappedEmit"), Lf(this, "loadListener"), Lf(this, "stylesheetManager"), Lf(this, "recordCrossOriginIframes"), this.mutationCb = ff.mutationCb, this.wrappedEmit = ff.wrappedEmit, this.stylesheetManager = ff.stylesheetManager, this.recordCrossOriginIframes = ff.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new dE(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ff.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ff) {
        this.iframes.set(ff, !0), ff.contentWindow && this.crossOriginIframeMap.set(ff.contentWindow, ff)
      }
      addLoadListener(ff) {
        this.loadListener = ff
      }
      attachIframe(ff, tf) {
        var If, bf;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ff),
            nextId: null,
            node: tf
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (If = ff.contentWindow) || If.addEventListener("message", this.handleMessage.bind(this))), null == (bf = this.loadListener) || bf.call(this, ff), ff.contentDocument && ff.contentDocument.adoptedStyleSheets && ff.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ff.contentDocument.adoptedStyleSheets, this.mirror.getId(ff.contentDocument))
      }
      handleMessage(ff) {
        const tf = ff;
        if ("rrweb" !== tf.data.type || tf.origin !== tf.data.origin) return;
        if (!ff.source) return;
        const If = this.crossOriginIframeMap.get(ff.source);
        if (!If) return;
        const bf = this.transformCrossOriginEvent(If, tf.data.event);
        bf && this.wrappedEmit(bf, tf.data.isCheckout)
      }
      transformCrossOriginEvent(ff, tf) {
        var If;
        switch (tf.type) {
          case Vn.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ff), this.crossOriginIframeStyleMirror.reset(ff), this.replaceIdOnNode(tf.data.node, ff);
            const If = tf.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ff, If), this.patchRootIdOnNode(tf.data.node, If), {
              timestamp: tf.timestamp,
              type: Vn.IncrementalSnapshot,
              data: {
                source: jn.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ff),
                  nextId: null,
                  node: tf.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Vn.Meta:
          case Vn.Load:
          case Vn.DomContentLoaded:
            return !1;
          case Vn.Plugin:
            return tf;
          case Vn.Custom:
            return this.replaceIds(tf.data.payload, ff, ["id", "parentId", "previousId", "nextId"]), tf;
          case Vn.IncrementalSnapshot:
            switch (tf.data.source) {
              case jn.Mutation:
                return tf.data.adds.forEach((tf => {
                  this.replaceIds(tf, ff, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(tf.node, ff);
                  const If = this.crossOriginIframeRootIdMap.get(ff);
                  If && this.patchRootIdOnNode(tf.node, If)
                })), tf.data.removes.forEach((tf => {
                  this.replaceIds(tf, ff, ["parentId", "id"])
                })), tf.data.attributes.forEach((tf => {
                  this.replaceIds(tf, ff, ["id"])
                })), tf.data.texts.forEach((tf => {
                  this.replaceIds(tf, ff, ["id"])
                })), tf;
              case jn.Drag:
              case jn.TouchMove:
              case jn.MouseMove:
                return tf.data.positions.forEach((tf => {
                  this.replaceIds(tf, ff, ["id"])
                })), tf;
              case jn.ViewportResize:
                return !1;
              case jn.MediaInteraction:
              case jn.MouseInteraction:
              case jn.Scroll:
              case jn.CanvasMutation:
              case jn.Input:
                return this.replaceIds(tf.data, ff, ["id"]), tf;
              case jn.StyleSheetRule:
              case jn.StyleDeclaration:
                return this.replaceIds(tf.data, ff, ["id"]), this.replaceStyleIds(tf.data, ff, ["styleId"]), tf;
              case jn.Font:
                return tf;
              case jn.Selection:
                return tf.data.zD.forEach((tf => {
                  this.replaceIds(tf, ff, ["start", "end"])
                })), tf;
              case jn.AdoptedStyleSheet:
                return this.replaceIds(tf.data, ff, ["id"]), this.replaceStyleIds(tf.data, ff, ["styleIds"]), null == (If = tf.data.styles) || If.forEach((tf => {
                  this.replaceStyleIds(tf, ff, ["styleId"])
                })), tf
            }
        }
        return !1
      }
      replace(ff, tf, If, bf) {
        for (const ef of bf)(Array.isArray(tf[ef]) || "number" === typeof tf[ef]) && (Array.isArray(tf[ef]) ? tf[ef] = ff.getIds(If, tf[ef]) : tf[ef] = ff.getId(If, tf[ef]));
        return tf
      }
      replaceIds(ff, tf, If) {
        return this.replace(this.crossOriginIframeMirror, ff, tf, If)
      }
      replaceStyleIds(ff, tf, If) {
        return this.replace(this.crossOriginIframeStyleMirror, ff, tf, If)
      }
      replaceIdOnNode(ff, tf) {
        this.replaceIds(ff, tf, ["id", "rootId"]), "childNodes" in ff && ff.childNodes.forEach((ff => {
          this.replaceIdOnNode(ff, tf)
        }))
      }
      patchRootIdOnNode(ff, tf) {
        ff.type === vn.Document || ff.rootId || (ff.rootId = tf), "childNodes" in ff && ff.childNodes.forEach((ff => {
          this.patchRootIdOnNode(ff, tf)
        }))
      }
    }
    class sE {
      constructor(ff) {
        Lf(this, "shadowDoms", new WeakSet), Lf(this, "mutationCb"), Lf(this, "scrollCb"), Lf(this, "bypassOptions"), Lf(this, "mirror"), Lf(this, "restoreHandlers", []), this.mutationCb = ff.mutationCb, this.scrollCb = ff.scrollCb, this.bypassOptions = ff.bypassOptions, this.mirror = ff.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ff, tf) {
        if (!Of(ff)) return;
        if (this.shadowDoms.has(ff)) return;
        this.shadowDoms.add(ff);
        const [If] = Fn({
          ...this.bypassOptions,
          doc: tf,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ff);
        this.restoreHandlers.push((() => If.disconnect())), this.restoreHandlers.push(fE({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ff,
          mirror: this.mirror
        })), setTimeout((() => {
          ff.adoptedStyleSheets && ff.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ff.adoptedStyleSheets, this.mirror.getId(fn.host(ff))), this.restoreHandlers.push(LE({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ff))
        }), 0)
      }
      observeAttachShadow(ff) {
        ff.contentWindow && ff.contentDocument && this.patchAttachShadow(ff.contentWindow.Element, ff.contentDocument)
      }
      patchAttachShadow(ff, tf) {
        const If = this;
        this.restoreHandlers.push(HL(ff.prototype, "attachShadow", (function(ff) {
          return function(bf) {
            const ef = ff.call(this, bf),
              Lf = fn.shadowRoot(this);
            return Lf && Sn(this) && If.addShadowRoot(Lf, tf), ef
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ff => {
          try {
            ff()
          } catch (tf) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var DE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", zE = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), uE = 0; uE < 64; uE++) zE[DE.charCodeAt(uE)] = uE;
    const XE = new Map;
    const oE = (ff, tf, If) => {
      if (!ff || !UE(ff, tf) && "object" !== typeof ff) return;
      const bf = function(ff, tf) {
        let If = XE.get(ff);
        return If || (If = new Map, XE.set(ff, If)), If.has(tf) || If.set(tf, []), If.get(tf)
      }(If, ff.constructor.name);
      let ef = bf.indexOf(ff);
      return -1 === ef && (ef = bf.length, bf.push(ff)), ef
    };

    function CE(ff, tf, If) {
      if (ff instanceof Array) return ff.map((ff => CE(ff, tf, If)));
      if (null === ff) return ff;
      if (ff instanceof Float32Array || ff instanceof Float64Array || ff instanceof Int32Array || ff instanceof Uint32Array || ff instanceof Uint8Array || ff instanceof Uint16Array || ff instanceof Int16Array || ff instanceof Int8Array || ff instanceof Uint8ClampedArray) {
        return {
          rr_type: ff.constructor.name,
          args: [Object.values(ff)]
        }
      }
      if (ff instanceof ArrayBuffer) {
        return {
          rr_type: ff.constructor.name,
          base64: function(ff) {
            var tf, If = new Uint8Array(ff),
              bf = If.length,
              ef = "";
            for (tf = 0; tf < bf; tf += 3) ef += DE[If[tf] >> 2], ef += DE[(3 & If[tf]) << 4 | If[tf + 1] >> 4], ef += DE[(15 & If[tf + 1]) << 2 | If[tf + 2] >> 6], ef += DE[63 & If[tf + 2]];
            return bf % 3 === 2 ? ef = ef.substring(0, ef.length - 1) + "=" : bf % 3 === 1 && (ef = ef.substring(0, ef.length - 2) + "=="), ef
          }(ff)
        }
      }
      if (ff instanceof DataView) {
        return {
          rr_type: ff.constructor.name,
          args: [CE(ff.buffer, tf, If), ff.byteOffset, ff.byteLength]
        }
      }
      if (ff instanceof HTMLImageElement) {
        const tf = ff.constructor.name,
          {
            src: If
          } = ff;
        return {
          rr_type: tf,
          src: If
        }
      }
      if (ff instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: ff.toDataURL()
        }
      }
      if (ff instanceof ImageData) {
        return {
          rr_type: ff.constructor.name,
          args: [CE(ff.data, tf, If), ff.width, ff.height]
        }
      }
      if (UE(ff, tf) || "object" === typeof ff) {
        return {
          rr_type: ff.constructor.name,
          index: oE(ff, tf, If)
        }
      }
      return ff
    }
    const wE = (ff, tf, If) => ff.map((ff => CE(ff, tf, If))),
      UE = (ff, tf) => {
        const If = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ff => "function" === typeof tf[ff]));
        return Boolean(If.find((If => ff instanceof tf[If])))
      };

    function JE(ff, tf, If, bf) {
      const ef = [];
      try {
        const Lf = HL(ff.HTMLCanvasElement.prototype, "getContext", (function(ff) {
          return function(ef) {
            for (var Lf = arguments.length, nf = new Array(Lf > 1 ? Lf - 1 : 0), Ef = 1; Ef < Lf; Ef++) nf[Ef - 1] = arguments[Ef];
            if (!cn(this, tf, If, !0)) {
              const ff = function(ff) {
                return "experimental-webgl" === ff ? "webgl" : ff
              }(ef);
              if ("__context" in this || (this.__context = ff), bf && ["webgl", "webgl2"].includes(ff))
                if (nf[0] && "object" === typeof nf[0]) {
                  const ff = nf[0];
                  ff.preserveDrawingBuffer || (ff.preserveDrawingBuffer = !0)
                } else nf.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ff.apply(this, [ef, ...nf])
          }
        }));
        ef.push(Lf)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        ef.forEach((ff => ff()))
      }
    }

    function rE(ff, tf, If, bf, ef, Lf) {
      const nf = [],
        Ef = Object.getOwnPropertyNames(ff);
      for (const af of Ef)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(af)) try {
          if ("function" !== typeof ff[af]) continue;
          const Ef = HL(ff, af, (function(ff) {
            return function() {
              for (var nf = arguments.length, Ef = new Array(nf), df = 0; df < nf; df++) Ef[df] = arguments[df];
              const sf = ff.apply(this, Ef);
              if (oE(sf, Lf, this), "tagName" in this.canvas && !cn(this.canvas, bf, ef, !0)) {
                const ff = wE(Ef, Lf, this),
                  bf = {
                    type: tf,
                    property: af,
                    args: ff
                  };
                If(this.canvas, bf)
              }
              return sf
            }
          }));
          nf.push(Ef)
        } catch {
          const bf = Ln(ff, af, {
            set(ff) {
              If(this.canvas, {
                type: tf,
                property: af,
                args: [ff],
                setter: !0
              })
            }
          });
          nf.push(bf)
        }
      return nf
    }
    const TE = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      OE = "undefined" !== typeof self && self.Blob && new Blob([TE], {
        type: "text/javascript;charset=utf-8"
      });

    function kE(ff) {
      let tf;
      try {
        if (tf = OE && (self.URL || self.webkitURL).createObjectURL(OE), !tf) throw "";
        const If = new Worker(tf, {
          name: null == ff ? void 0 : ff.name
        });
        return If.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(tf)
        })), If
      } catch (If) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(TE), {
          name: null == ff ? void 0 : ff.name
        })
      } finally {
        tf && (self.URL || self.webkitURL).revokeObjectURL(tf)
      }
    }
    class KE {
      constructor(ff) {
        Lf(this, "pendingCanvasMutations", new Map), Lf(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Lf(this, "mirror"), Lf(this, "mutationCb"), Lf(this, "resetObservers"), Lf(this, "frozen", !1), Lf(this, "locked", !1), Lf(this, "processMutation", ((ff, tf) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ff) || this.pendingCanvasMutations.set(ff, []), this.pendingCanvasMutations.get(ff).push(tf)
        }));
        const {
          sampling: tf = "all",
          win: If,
          blockClass: bf,
          blockSelector: ef,
          recordCanvas: nf,
          dataURLOptions: Ef
        } = ff;
        this.mutationCb = ff.mutationCb, this.mirror = ff.mirror, nf && "all" === tf && this.initCanvasMutationObserver(If, bf, ef), nf && "number" === typeof tf && this.initCanvasFPSObserver(tf, If, bf, ef, {
          dataURLOptions: Ef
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
      initCanvasFPSObserver(ff, tf, If, bf, ef) {
        const Lf = JE(tf, If, bf, !0),
          nf = new Map,
          Ef = new kE;
        Ef.onmessage = ff => {
          const {
            id: tf
          } = ff.data;
          if (nf.set(tf, !1), !("base64" in ff.data)) return;
          const {
            base64: If,
            type: bf,
            width: ef,
            height: Lf
          } = ff.data;
          this.mutationCb({
            id: tf,
            type: yn["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, ef, Lf]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: If
                  }],
                  type: bf
                }]
              }, 0, 0]
            }]
          })
        };
        const af = 1e3 / ff;
        let df, sf = 0;
        const Df = ff => {
          sf && ff - sf < af || (sf = ff, (() => {
            const ff = [];
            return tf.document.querySelectorAll("canvas").forEach((tf => {
              cn(tf, If, bf, !0) || ff.push(tf)
            })), ff
          })().forEach((async ff => {
            var tf;
            const If = this.mirror.getId(ff);
            if (nf.get(If)) return;
            if (0 === ff.width || 0 === ff.height) return;
            if (nf.set(If, !0), ["webgl", "webgl2"].includes(ff.__context)) {
              const If = ff.getContext(ff.__context);
              !1 === (null == (tf = null == If ? void 0 : If.getContextAttributes()) ? void 0 : tf.preserveDrawingBuffer) && If.clear(If.COLOR_BUFFER_BIT)
            }
            const bf = await createImageBitmap(ff);
            Ef.postMessage({
              id: If,
              bitmap: bf,
              width: ff.width,
              height: ff.height,
              dataURLOptions: ef.dataURLOptions
            }, [bf])
          }))), df = requestAnimationFrame(Df)
        };
        df = requestAnimationFrame(Df), this.resetObservers = () => {
          Lf(), cancelAnimationFrame(df)
        }
      }
      initCanvasMutationObserver(ff, tf, If) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const bf = JE(ff, tf, If, !1),
          ef = function(ff, tf, If, bf) {
            const ef = [],
              Lf = Object.getOwnPropertyNames(tf.CanvasRenderingContext2D.prototype);
            for (const nf of Lf) try {
              if ("function" !== typeof tf.CanvasRenderingContext2D.prototype[nf]) continue;
              const Lf = HL(tf.CanvasRenderingContext2D.prototype, nf, (function(ef) {
                return function() {
                  for (var Lf = arguments.length, Ef = new Array(Lf), af = 0; af < Lf; af++) Ef[af] = arguments[af];
                  return cn(this.canvas, If, bf, !0) || setTimeout((() => {
                    const If = wE(Ef, tf, this);
                    ff(this.canvas, {
                      type: yn["2D"],
                      property: nf,
                      args: If
                    })
                  }), 0), ef.apply(this, Ef)
                }
              }));
              ef.push(Lf)
            } catch {
              const If = Ln(tf.CanvasRenderingContext2D.prototype, nf, {
                set(tf) {
                  ff(this.canvas, {
                    type: yn["2D"],
                    property: nf,
                    args: [tf],
                    setter: !0
                  })
                }
              });
              ef.push(If)
            }
            return () => {
              ef.forEach((ff => ff()))
            }
          }(this.processMutation.bind(this), ff, tf, If),
          Lf = function(ff, tf, If, bf) {
            const ef = [];
            return "undefined" !== typeof tf.WebGLRenderingContext && ef.push(...rE(tf.WebGLRenderingContext.prototype, yn.WebGL, ff, If, bf, tf)), "undefined" !== typeof tf.WebGL2RenderingContext && ef.push(...rE(tf.WebGL2RenderingContext.prototype, yn.WebGL2, ff, If, bf, tf)), () => {
              ef.forEach((ff => ff()))
            }
          }(this.processMutation.bind(this), ff, tf, If);
        this.resetObservers = () => {
          bf(), ef(), Lf()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ff = tf => {
          this.rafStamps.latestId = tf, requestAnimationFrame(ff)
        };
        requestAnimationFrame(ff)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ff, tf) => {
          const If = this.mirror.getId(tf);
          this.flushPendingCanvasMutationFor(tf, If)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ff, tf) {
        if (this.frozen || this.locked) return;
        const If = this.pendingCanvasMutations.get(ff);
        if (!If || -1 === tf) return;
        const bf = If.map((ff => {
            const {
              type: tf,
              ...If
            } = ff;
            return If
          })),
          {
            type: ef
          } = If[0];
        this.mutationCb({
          id: tf,
          type: ef,
          commands: bf
        }), this.pendingCanvasMutations.delete(ff)
      }
    }
    class lE {
      constructor(ff) {
        Lf(this, "trackedLinkElements", new WeakSet), Lf(this, "mutationCb"), Lf(this, "adoptedStyleSheetCb"), Lf(this, "styleMirror", new Bn), this.mutationCb = ff.mutationCb, this.adoptedStyleSheetCb = ff.adoptedStyleSheetCb
      }
      attachLinkElement(ff, tf) {
        "_cssText" in tf.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: tf.id,
            attributes: tf.attributes
          }]
        }), this.trackLinkElement(ff)
      }
      trackLinkElement(ff) {
        this.trackedLinkElements.has(ff) || (this.trackedLinkElements.add(ff), this.trackStylesheetInLinkElement(ff))
      }
      adoptStyleSheets(ff, tf) {
        if (0 === ff.length) return;
        const If = {
            id: tf,
            styleIds: []
          },
          bf = [];
        for (const ef of ff) {
          let ff;
          this.styleMirror.has(ef) ? ff = this.styleMirror.getId(ef) : (ff = this.styleMirror.add(ef), bf.push({
            styleId: ff,
            rules: Array.from(ef.rules || CSSRule, ((ff, tf) => ({
              rule: Kf(ff, ef.href),
              index: tf
            })))
          })), If.styleIds.push(ff)
        }
        bf.length > 0 && (If.styles = bf), this.adoptedStyleSheetCb(If)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ff) {}
    }
    class BE {
      constructor() {
        Lf(this, "nodeMap", new WeakMap), Lf(this, "active", !1)
      }
      inOtherBuffer(ff, tf) {
        const If = this.nodeMap.get(ff);
        return If && Array.from(If).some((ff => ff !== tf))
      }
      add(ff, tf) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ff, (this.nodeMap.get(ff) || new Set).add(tf))
      }
      destroy() {}
    }
    let QE, YE, AE, SE = !1;
    try {
      if (2 !== Array.from([1], (ff => 2 * ff))[0]) {
        const ff = document.createElement("iframe");
        document.body.appendChild(ff), Array.from = (null == (bf = ff.contentWindow) ? void 0 : bf.Array.from) || Array.from, document.body.removeChild(ff)
      }
    } catch (Ca) {
      console.debug("Unable to override Array.from", Ca)
    }
    const VE = Bf();

    function jE() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: tf,
        checkoutEveryNms: If,
        checkoutEveryNth: bf,
        blockClass: ef = "rr-block",
        blockSelector: Lf = null,
        ignoreClass: nf = "rr-ignore",
        ignoreSelector: Ef = null,
        maskTextClass: af = "rr-mask",
        maskTextSelector: df = null,
        inlineStylesheet: sf = !0,
        maskAllInputs: Df,
        maskInputOptions: zf,
        slimDOMOptions: uf,
        maskInputFn: Xf,
        maskTextFn: of,
        hooks: Cf,
        packFn: wf,
        sampling: Uf = {},
        dataURLOptions: Jf = {},
        mousemoveWait: rf,
        recordDOM: Tf = !0,
        recordCanvas: Of = !1,
        recordCrossOriginIframes: kf = !1,
        recordAfter: Kf = ("DOMContentLoaded" === ff.recordAfter ? ff.recordAfter : "load"),
        userTriggeredOnInput: Bf = !1,
        collectFonts: Qf = !1,
        inlineImages: Yf = !1,
        plugins: Af,
        keepIframeSrcFn: Sf = () => !1,
        ignoreCSSAttributes: Vf = new Set([]),
        errorHandler: jf
      } = ff;
      Wn = jf;
      const Rf = !kf || window.parent === window;
      let Pf = !1;
      if (!Rf) try {
        window.parent.document && (Pf = !1)
      } catch (pf) {
        Pf = !0
      }
      if (Rf && !tf) throw new Error("emit function is required");
      if (!Rf && !Pf) return () => {};
      void 0 !== rf && void 0 === Uf.mousemove && (Uf.mousemove = rf), VE.reset();
      const yf = !0 === Df ? {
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
        } : void 0 !== zf ? zf : {
          password: !0
        },
        mf = ct(uf);
      let hf;
      Xn();
      let vf = 0;
      const Nf = ff => {
        for (const tf of Af || []) tf.eventProcessor && (ff = tf.eventProcessor(ff));
        return wf && !Pf && (ff = wf(ff)), ff
      };
      QE = (ff, ef) => {
        var Lf;
        const nf = ff;
        if (nf.timestamp = FL(), !(null == (Lf = gn[0]) ? void 0 : Lf.isFrozen()) || nf.type === Vn.FullSnapshot || nf.type === Vn.IncrementalSnapshot && nf.data.source === jn.Mutation || gn.forEach((ff => ff.unfreeze())), Rf) null == tf || tf(Nf(nf), ef);
        else if (Pf) {
          const ff = {
            type: "rrweb",
            event: Nf(nf),
            origin: window.location.origin,
            isCheckout: ef
          };
          window.parent.postMessage(ff, "*")
        }
        if (nf.type === Vn.FullSnapshot) hf = nf, vf = 0;
        else if (nf.type === Vn.IncrementalSnapshot) {
          if (nf.data.source === jn.Mutation && nf.data.isAttachIframe) return;
          vf++;
          const ff = bf && vf >= bf,
            tf = If && nf.timestamp - hf.timestamp > If;
          (ff || tf) && YE(!0)
        }
      };
      const Gf = ff => {
          QE({
            type: Vn.IncrementalSnapshot,
            data: {
              source: jn.Mutation,
              ...ff
            }
          })
        },
        Zf = ff => QE({
          type: Vn.IncrementalSnapshot,
          data: {
            source: jn.Scroll,
            ...ff
          }
        }),
        xf = ff => QE({
          type: Vn.IncrementalSnapshot,
          data: {
            source: jn.CanvasMutation,
            ...ff
          }
        }),
        Mf = new lE({
          mutationCb: Gf,
          adoptedStyleSheetCb: ff => QE({
            type: Vn.IncrementalSnapshot,
            data: {
              source: jn.AdoptedStyleSheet,
              ...ff
            }
          })
        }),
        Wf = new cE({
          mirror: VE,
          mutationCb: Gf,
          stylesheetManager: Mf,
          recordCrossOriginIframes: kf,
          wrappedEmit: QE
        });
      for (const lf of Af || []) lf.getMirror && lf.getMirror({
        nodeMirror: VE,
        crossOriginIframeMirror: Wf.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Wf.crossOriginIframeStyleMirror
      });
      const qf = new BE;
      AE = new KE({
        recordCanvas: Of,
        mutationCb: xf,
        win: window,
        blockClass: ef,
        blockSelector: Lf,
        mirror: VE,
        sampling: Uf.canvas,
        dataURLOptions: Jf
      });
      const gf = new sE({
        mutationCb: Gf,
        scrollCb: Zf,
        bypassOptions: {
          blockClass: ef,
          blockSelector: Lf,
          maskTextClass: af,
          maskTextSelector: df,
          inlineStylesheet: sf,
          maskInputOptions: yf,
          dataURLOptions: Jf,
          maskTextFn: of,
          maskInputFn: Xf,
          recordCanvas: Of,
          inlineImages: Yf,
          sampling: Uf,
          slimDOMOptions: mf,
          iframeManager: Wf,
          stylesheetManager: Mf,
          canvasManager: AE,
          keepIframeSrcFn: Sf,
          processedNodeManager: qf
        },
        mirror: VE
      });
      YE = function() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Tf) return;
        QE({
          type: Vn.Meta,
          data: {
            href: window.location.href,
            width: an(),
            height: En()
          }
        }, ff), Mf.reset(), gf.init(), gn.forEach((ff => ff.lock()));
        const tf = function(ff, tf) {
          const {
            mirror: If = new lf,
            blockClass: bf = "rr-block",
            blockSelector: ef = null,
            maskTextClass: Lf = "rr-mask",
            maskTextSelector: nf = null,
            inlineStylesheet: Ef = !0,
            inlineImages: af = !1,
            recordCanvas: df = !1,
            maskAllInputs: sf = !1,
            maskTextFn: Df,
            maskInputFn: zf,
            slimDOM: uf = !1,
            dataURLOptions: Xf,
            preserveWhiteSpace: of,
            onSerialize: Cf,
            onIframeLoad: wf,
            iframeLoadTimeout: Uf,
            onStylesheetLoad: Jf,
            stylesheetLoadTimeout: rf,
            keepIframeSrcFn: Tf = () => !1
          } = tf;
          return st(ff, {
            doc: ff,
            mirror: If,
            blockClass: bf,
            blockSelector: ef,
            maskTextClass: Lf,
            maskTextSelector: nf,
            skipChild: !1,
            inlineStylesheet: Ef,
            maskInputOptions: !0 === sf ? {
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
            } : !1 === sf ? {
              password: !0
            } : sf,
            maskTextFn: Df,
            maskInputFn: zf,
            slimDOMOptions: ct(uf),
            dataURLOptions: Xf,
            inlineImages: af,
            recordCanvas: df,
            preserveWhiteSpace: of,
            onSerialize: Cf,
            onIframeLoad: wf,
            iframeLoadTimeout: Uf,
            onStylesheetLoad: Jf,
            stylesheetLoadTimeout: rf,
            keepIframeSrcFn: Tf,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: VE,
          blockClass: ef,
          blockSelector: Lf,
          maskTextClass: af,
          maskTextSelector: df,
          inlineStylesheet: sf,
          maskAllInputs: yf,
          maskTextFn: of,
          maskInputFn: Xf,
          slimDOM: mf,
          dataURLOptions: Jf,
          recordCanvas: Of,
          inlineImages: Yf,
          onSerialize: ff => {
            Un(ff, VE) && Wf.addIframe(ff), Jn(ff, VE) && Mf.trackLinkElement(ff), Tn(ff) && gf.addShadowRoot(fn.shadowRoot(ff), document)
          },
          onIframeLoad: (ff, tf) => {
            Wf.attachIframe(ff, tf), gf.observeAttachShadow(ff)
          },
          onStylesheetLoad: (ff, tf) => {
            Mf.attachLinkElement(ff, tf)
          },
          keepIframeSrcFn: Sf
        });
        if (!tf) return console.warn("Failed to snapshot the document");
        QE({
          type: Vn.FullSnapshot,
          data: {
            node: tf,
            initialOffset: nn(window)
          }
        }, ff), gn.forEach((ff => ff.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Mf.adoptStyleSheets(document.adoptedStyleSheets, VE.getId(document))
      };
      try {
        const ff = [],
          tf = ff => {
            var tf;
            return qn(nE)({
              mutationCb: Gf,
              mousemoveCb: (ff, tf) => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: tf,
                  positions: ff
                }
              }),
              mouseInteractionCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.MouseInteraction,
                  ...ff
                }
              }),
              scrollCb: Zf,
              viewportResizeCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.ViewportResize,
                  ...ff
                }
              }),
              inputCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.Input,
                  ...ff
                }
              }),
              mediaInteractionCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.MediaInteraction,
                  ...ff
                }
              }),
              styleSheetRuleCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.StyleSheetRule,
                  ...ff
                }
              }),
              styleDeclarationCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.StyleDeclaration,
                  ...ff
                }
              }),
              canvasMutationCb: xf,
              fontCb: ff => QE({
                type: Vn.IncrementalSnapshot,
                data: {
                  source: jn.Font,
                  ...ff
                }
              }),
              selectionCb: ff => {
                QE({
                  type: Vn.IncrementalSnapshot,
                  data: {
                    source: jn.Selection,
                    ...ff
                  }
                })
              },
              customElementCb: ff => {
                QE({
                  type: Vn.IncrementalSnapshot,
                  data: {
                    source: jn.CustomElement,
                    ...ff
                  }
                })
              },
              blockClass: ef,
              ignoreClass: nf,
              ignoreSelector: Ef,
              maskTextClass: af,
              maskTextSelector: df,
              maskInputOptions: yf,
              inlineStylesheet: sf,
              sampling: Uf,
              recordDOM: Tf,
              recordCanvas: Of,
              inlineImages: Yf,
              userTriggeredOnInput: Bf,
              collectFonts: Qf,
              doc: ff,
              maskInputFn: Xf,
              maskTextFn: of,
              keepIframeSrcFn: Sf,
              blockSelector: Lf,
              slimDOMOptions: mf,
              dataURLOptions: Jf,
              mirror: VE,
              iframeManager: Wf,
              stylesheetManager: Mf,
              shadowDomManager: gf,
              processedNodeManager: qf,
              canvasManager: AE,
              ignoreCSSAttributes: Vf,
              plugins: (null == (tf = null == Af ? void 0 : Af.filter((ff => ff.observer))) ? void 0 : tf.map((ff => ({
                observer: ff.observer,
                options: ff.options,
                callback: tf => QE({
                  type: Vn.Plugin,
                  data: {
                    plugin: ff.name,
                    payload: tf
                  }
                })
              })))) || []
            }, Cf)
          };
        Wf.addLoadListener((If => {
          try {
            ff.push(tf(If.contentDocument))
          } catch (bf) {
            console.warn(bf)
          }
        }));
        const If = () => {
          YE(), ff.push(tf(document)), SE = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? If() : (ff.push(tn("DOMContentLoaded", (() => {
          QE({
            type: Vn.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Kf && If()
        }))), ff.push(tn("load", (() => {
          QE({
            type: Vn.Load,
            data: {}
          }), "load" === Kf && If()
        }), window))), () => {
          ff.forEach((ff => {
            try {
              ff()
            } catch (tf) {
              String(tf).toLowerCase().includes("cross-origin") || console.warn(tf)
            }
          })), qf.destroy(), SE = !1, Wn = void 0
        }
      } catch (Ff) {
        console.warn(Ff)
      }
    }

    function RE() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in tf.documentElement.style && !0 !== ff.__forceSmoothScrollPolyfill__) return;
      const If = ff.HTMLElement || ff.Element,
        bf = {
          scroll: ff.scroll || ff.scrollTo,
          scrollBy: ff.scrollBy,
          elementScroll: If.prototype.scroll || Ef,
          scrollIntoView: If.prototype.scrollIntoView
        },
        ef = ff.performance && ff.performance.now ? ff.performance.now.bind(ff.performance) : Date.now;
      const Lf = (nf = ff.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(nf) ? 1 : 0);
      var nf;

      function Ef(ff, tf) {
        this.scrollLeft = ff, this.scrollTop = tf
      }

      function af(ff) {
        if (null === ff || "object" !== typeof ff || void 0 === ff.behavior || "auto" === ff.behavior || "instant" === ff.behavior) return !0;
        if ("object" === typeof ff && "smooth" === ff.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ff.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function df(ff, tf) {
        return "Y" === tf ? ff.clientHeight + Lf < ff.scrollHeight : "X" === tf ? ff.clientWidth + Lf < ff.scrollWidth : void 0
      }

      function sf(tf, If) {
        const bf = ff.getComputedStyle(tf, null)["overflow" + If];
        return "auto" === bf || "scroll" === bf
      }

      function Df(ff) {
        const tf = df(ff, "Y") && sf(ff, "Y"),
          If = df(ff, "X") && sf(ff, "X");
        return tf || If
      }

      function zf(tf) {
        let If, bf, Lf, nf = (ef() - tf.startTime) / 468;
        var Ef;
        nf = nf > 1 ? 1 : nf, Ef = nf, If = .5 * (1 - Math.cos(Math.PI * Ef)), bf = tf.startX + (tf.x - tf.startX) * If, Lf = tf.startY + (tf.y - tf.startY) * If, tf.method.call(tf.scrollable, bf, Lf), bf === tf.x && Lf === tf.y || ff.requestAnimationFrame(zf.bind(ff, tf))
      }

      function uf(If, Lf, nf) {
        let af, df, sf, Df;
        const uf = ef();
        If === tf.body ? (af = ff, df = ff.scrollX || ff.pageXOffset, sf = ff.scrollY || ff.pageYOffset, Df = bf.scroll) : (af = If, df = If.scrollLeft, sf = If.scrollTop, Df = Ef), zf({
          scrollable: af,
          method: Df,
          startTime: uf,
          startX: df,
          startY: sf,
          x: Lf,
          y: nf
        })
      }
      ff.scroll = ff.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== af(arguments[0]) ? uf.call(ff, tf.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ff.scrollX || ff.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ff.scrollY || ff.pageYOffset) : bf.scroll.call(ff, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ff.scrollX || ff.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ff.scrollY || ff.pageYOffset))
      }, ff.scrollBy = function() {
        void 0 !== arguments[0] && (af(arguments[0]) ? bf.scrollBy.call(ff, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : uf.call(ff, tf.body, ~~arguments[0].left + (ff.scrollX || ff.pageXOffset), ~~arguments[0].top + (ff.scrollY || ff.pageYOffset)))
      }, If.prototype.scroll = If.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === af(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void bf.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ff = arguments[0].left,
          tf = arguments[0].top;
        uf.call(this, this, "undefined" === typeof ff ? this.scrollLeft : ~~ff, "undefined" === typeof tf ? this.scrollTop : ~~tf)
      }, If.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== af(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : bf.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, If.prototype.scrollIntoView = function() {
        if (!0 === af(arguments[0])) return void bf.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const If = function(ff) {
            for (; ff !== tf.body && !1 === Df(ff);) ff = ff.parentNode || ff.host;
            return ff
          }(this),
          ef = If.getBoundingClientRect(),
          Lf = this.getBoundingClientRect();
        If !== tf.body ? (uf.call(this, If, If.scrollLeft + Lf.left - ef.left, If.scrollTop + Lf.top - ef.top), "fixed" !== ff.getComputedStyle(If).position && ff.scrollBy({
          left: ef.left,
          top: ef.top,
          behavior: "smooth"
        })) : ff.scrollBy({
          left: Lf.left,
          top: Lf.top,
          behavior: "smooth"
        })
      }
    }
    jE.addCustomEvent = (ff, tf) => {
      if (!SE) throw new Error("please add custom event after start recording");
      QE({
        type: Vn.Custom,
        data: {
          tag: ff,
          payload: tf
        }
      })
    }, jE.freezePage = () => {
      gn.forEach((ff => ff.freeze()))
    }, jE.takeFullSnapshot = ff => {
      if (!SE) throw new Error("please take full snapshot after start recording");
      YE(ff)
    }, jE.mirror = VE;
    class PE {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          tf = arguments.length > 1 ? arguments[1] : void 0;
        Lf(this, "timeOffset", 0), Lf(this, "speed"), Lf(this, "actions"), Lf(this, "raf", null), Lf(this, "lastTimestamp"), this.actions = ff, this.speed = tf.speed
      }
      addAction(ff) {
        const tf = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ff.delay) this.actions.push(ff);
        else {
          const tf = this.findActionIndex(ff);
          this.actions.splice(tf, 0, ff)
        }
        tf && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ff = performance.now();
        for (this.timeOffset += (ff - this.lastTimestamp) * this.speed, this.lastTimestamp = ff; this.actions.length;) {
          const ff = this.actions[0];
          if (!(this.timeOffset >= ff.delay)) break;
          this.actions.shift(), ff.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ff) {
        this.speed = ff
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ff) {
        let tf = 0,
          If = this.actions.length - 1;
        for (; tf <= If;) {
          const bf = Math.floor((tf + If) / 2);
          if (this.actions[bf].delay < ff.delay) tf = bf + 1;
          else {
            if (!(this.actions[bf].delay > ff.delay)) return bf + 1;
            If = bf - 1
          }
        }
        return tf
      }
    }

    function yE(ff, tf) {
      if (ff.type === Vn.IncrementalSnapshot && ff.data.source === jn.MouseMove && ff.data.positions && ff.data.positions.length) {
        const If = ff.data.positions[0].timeOffset,
          bf = ff.timestamp + If;
        return ff.delay = bf - tf, bf - tf
      }
      return ff.delay = ff.timestamp - tf, ff.delay
    }

    function mE(ff, tf) {
      var If = "function" == typeof Symbol && ff[Symbol.iterator];
      if (!If) return ff;
      var bf, ef, Lf = If.call(ff),
        nf = [];
      try {
        for (;
          (void 0 === tf || tf-- > 0) && !(bf = Lf.next()).done;) nf.push(bf.value)
      } catch (Ef) {
        ef = {
          error: Ef
        }
      } finally {
        try {
          bf && !bf.done && (If = Lf.return) && If.call(Lf)
        } finally {
          if (ef) throw ef.error
        }
      }
      return nf
    }
    var hE, vE;
    (vE = hE || (hE = {}))[vE.NotStarted = 0] = "NotStarted", vE[vE.Running = 1] = "Running", vE[vE.Stopped = 2] = "Stopped";
    var NE = {
      type: "xstate.init"
    };

    function GE(ff) {
      return void 0 === ff ? [] : [].concat(ff)
    }

    function ZE(ff) {
      return {
        type: "xstate.assign",
        assignment: ff
      }
    }

    function xE(ff, tf) {
      return "string" == typeof(ff = "string" == typeof ff && tf && tf[ff] ? tf[ff] : ff) ? {
        type: ff
      } : "function" == typeof ff ? {
        type: ff.name,
        exec: ff
      } : ff
    }

    function iE(ff) {
      return function(tf) {
        return ff === tf
      }
    }

    function ME(ff) {
      return "string" == typeof ff ? {
        type: ff
      } : ff
    }

    function WE(ff, tf) {
      return {
        value: ff,
        context: tf,
        actions: [],
        changed: !1,
        matches: iE(ff)
      }
    }

    function qE(ff, tf, If) {
      var bf = tf,
        ef = !1;
      return [ff.filter((function(ff) {
        if ("xstate.assign" === ff.type) {
          ef = !0;
          var tf = Object.assign({}, bf);
          return "function" == typeof ff.assignment ? tf = ff.assignment(bf, If) : Object.keys(ff.assignment).forEach((function(ef) {
            tf[ef] = "function" == typeof ff.assignment[ef] ? ff.assignment[ef](bf, If) : ff.assignment[ef]
          })), bf = tf, !1
        }
        return !0
      })), bf, ef]
    }

    function gE(ff, tf) {
      void 0 === tf && (tf = {});
      var If = mE(qE(GE(ff.states[ff.initial].entry).map((function(ff) {
          return xE(ff, tf.actions)
        })), ff.context, NE), 2),
        bf = If[0],
        ef = If[1],
        Lf = {
          config: ff,
          _options: tf,
          initialState: {
            value: ff.initial,
            actions: bf,
            context: ef,
            matches: iE(ff.initial)
          },
          transition: function(tf, If) {
            var bf, ef, nf = "string" == typeof tf ? {
                value: tf,
                context: ff.context
              } : tf,
              Ef = nf.value,
              af = nf.context,
              df = ME(If),
              sf = ff.states[Ef];
            if (sf.on) {
              var Df = GE(sf.on[df.type]);
              try {
                for (var zf = function(ff) {
                    var tf = "function" == typeof Symbol && Symbol.iterator,
                      If = tf && ff[tf],
                      bf = 0;
                    if (If) return If.call(ff);
                    if (ff && "number" == typeof ff.length) return {
                      next: function() {
                        return ff && bf >= ff.length && (ff = void 0), {
                          value: ff && ff[bf++],
                          done: !ff
                        }
                      }
                    };
                    throw new TypeError(tf ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Df), uf = zf.next(); !uf.done; uf = zf.next()) {
                  var Xf = uf.value;
                  if (void 0 === Xf) return WE(Ef, af);
                  var of = "string" == typeof Xf ? {
                    target: Xf
                  } : Xf, Cf = of.target, wf = of.actions, Uf = void 0 === wf ? [] : wf, Jf = of.cond, rf = void 0 === Jf ? function() {
                    return !0
                  } : Jf, Tf = void 0 === Cf, Of = null != Cf ? Cf : Ef, kf = ff.states[Of];
                  if (rf(af, df)) {
                    var Kf = mE(qE((Tf ? GE(Uf) : [].concat(sf.exit, Uf, kf.entry).filter((function(ff) {
                        return ff
                      }))).map((function(ff) {
                        return xE(ff, Lf._options.actions)
                      })), af, df), 3),
                      lf = Kf[0],
                      Bf = Kf[1],
                      Qf = Kf[2],
                      Yf = null != Cf ? Cf : Ef;
                    return {
                      value: Yf,
                      context: Bf,
                      actions: lf,
                      changed: Cf !== Ef || lf.length > 0 || Qf,
                      matches: iE(Yf)
                    }
                  }
                }
              } catch (vE) {
                bf = {
                  error: vE
                }
              } finally {
                try {
                  uf && !uf.done && (ef = zf.return) && ef.call(zf)
                } finally {
                  if (bf) throw bf.error
                }
              }
            }
            return WE(Ef, af)
          }
        };
      return Lf
    }
    var pE = function(ff, tf) {
      return ff.actions.forEach((function(If) {
        var bf = If.exec;
        return bf && bf(ff.context, tf)
      }))
    };

    function FE(ff) {
      var tf = ff.initialState,
        If = hE.NotStarted,
        bf = new Set,
        ef = {
          _machine: ff,
          send: function(ef) {
            If === hE.Running && (tf = ff.transition(tf, ef), pE(tf, ME(ef)), bf.forEach((function(ff) {
              return ff(tf)
            })))
          },
          subscribe: function(ff) {
            return bf.add(ff), ff(tf), {
              unsubscribe: function() {
                return bf.delete(ff)
              }
            }
          },
          start: function(bf) {
            if (bf) {
              var Lf = "object" == typeof bf ? bf : {
                context: ff.config.context,
                value: bf
              };
              tf = {
                value: Lf.value,
                actions: [],
                context: Lf.context,
                matches: iE(Lf.value)
              }
            }
            return If = hE.Running, pE(tf, NE), ef
          },
          stop: function() {
            return If = hE.Stopped, bf.clear(), ef
          },
          get state() {
            return tf
          },
          get status() {
            return If
          }
        };
      return ef
    }

    function HE(ff, tf) {
      let {
        getCastFn: If,
        applyEventsSynchronously: bf,
        emitter: ef
      } = tf;
      return FE(gE({
        id: "player",
        context: ff,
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
          castEvent: ZE({
            lastPlayedEvent: (ff, tf) => "CAST_EVENT" === tf.type ? tf.payload.event : ff.lastPlayedEvent
          }),
          recordTimeOffset: ZE(((ff, tf) => {
            let If = ff.timeOffset;
            return "payload" in tf && "timeOffset" in tf.payload && (If = tf.payload.timeOffset), {
              ...ff,
              timeOffset: If,
              baselineTime: ff.events[0].timestamp + If
            }
          })),
          play(ff) {
            var tf;
            const {
              timer: Lf,
              events: nf,
              baselineTime: Ef,
              lastPlayedEvent: af
            } = ff;
            Lf.clear();
            for (const If of nf) yE(If, Ef);
            const df = function(ff, tf) {
              for (let If = ff.length - 1; If >= 0; If--) {
                const bf = ff[If];
                if (bf.type === Vn.Meta && bf.timestamp <= tf) return ff.slice(If)
              }
              return ff
            }(nf, Ef);
            let sf = null == af ? void 0 : af.timestamp;
            (null == af ? void 0 : af.type) === Vn.IncrementalSnapshot && af.data.source === jn.MouseMove && (sf = af.timestamp + (null == (tf = af.data.positions[0]) ? void 0 : tf.timeOffset)), Ef < (sf || 0) && ef.emit(hn.PlayBack);
            const Df = new Array;
            for (const bf of df)
              if (!(sf && sf < Ef && (bf.timestamp <= sf || bf === af)))
                if (bf.timestamp < Ef) Df.push(bf);
                else {
                  const ff = If(bf, !1);
                  Lf.addAction({
                    doAction: () => {
                      ff()
                    },
                    delay: bf.delay
                  })
                } bf(Df), ef.emit(hn.Flush), Lf.start()
          },
          pause(ff) {
            ff.timer.clear()
          },
          resetLastPlayedEvent: ZE((ff => ({
            ...ff,
            lastPlayedEvent: null
          }))),
          startLive: ZE({
            baselineTime: (ff, tf) => (ff.timer.start(), "TO_LIVE" === tf.type && tf.payload.baselineTime ? tf.payload.baselineTime : Date.now())
          }),
          addEvent: ZE(((ff, tf) => {
            const {
              baselineTime: bf,
              timer: ef,
              events: Lf
            } = ff;
            if ("ADD_EVENT" === tf.type) {
              const {
                event: ff
              } = tf.payload;
              yE(ff, bf);
              let nf = Lf.length - 1;
              if (!Lf[nf] || Lf[nf].timestamp <= ff.timestamp) Lf.push(ff);
              else {
                let tf = -1,
                  If = 0;
                for (; If <= nf;) {
                  const tf = Math.floor((If + nf) / 2);
                  Lf[tf].timestamp <= ff.timestamp ? If = tf + 1 : nf = tf - 1
                } - 1 === tf && (tf = If), Lf.splice(tf, 0, ff)
              }
              const Ef = ff.timestamp < bf,
                af = If(ff, Ef);
              Ef ? af() : ef.isActive() && ef.addAction({
                doAction: () => {
                  af()
                },
                delay: ff.delay
              })
            }
            return {
              ...ff,
              events: Lf
            }
          }))
        }
      }))
    }
    const fa = new Map;

    function ta(ff, tf) {
      let If = fa.get(ff);
      return If || (If = new Map, fa.set(ff, If)), If.has(tf) || If.set(tf, []), If.get(tf)
    }

    function Ia(ff, tf, If) {
      return async bf => {
        if (bf && "object" === typeof bf && "rr_type" in bf) {
          if (If && (If.isUnchanged = !1), "ImageBitmap" === bf.rr_type && "args" in bf) {
            const ef = await Ia(ff, tf, If)(bf.args);
            return await createImageBitmap.apply(null, ef)
          }
          if ("index" in bf) {
            if (If || null === tf) return bf;
            const {
              rr_type: ff,
              index: ef
            } = bf;
            return ta(tf, ff)[ef]
          }
          if ("args" in bf) {
            const {
              rr_type: ef,
              args: Lf
            } = bf;
            return new(0, window[ef])(...await Promise.all(Lf.map(Ia(ff, tf, If))))
          }
          if ("base64" in bf) return function(ff) {
            var tf, If, bf, ef, Lf, nf = .75 * ff.length,
              Ef = ff.length,
              af = 0;
            "=" === ff[ff.length - 1] && (nf--, "=" === ff[ff.length - 2] && nf--);
            var df = new ArrayBuffer(nf),
              sf = new Uint8Array(df);
            for (tf = 0; tf < Ef; tf += 4) If = zE[ff.charCodeAt(tf)], bf = zE[ff.charCodeAt(tf + 1)], ef = zE[ff.charCodeAt(tf + 2)], Lf = zE[ff.charCodeAt(tf + 3)], sf[af++] = If << 2 | bf >> 4, sf[af++] = (15 & bf) << 4 | ef >> 2, sf[af++] = (3 & ef) << 6 | 63 & Lf;
            return df
          }(bf.base64);
          if ("src" in bf) {
            const tf = ff.get(bf.src);
            if (tf) return tf;
            {
              const tf = new Image;
              return tf.src = bf.src, ff.set(bf.src, tf), tf
            }
          }
          if ("data" in bf && "Blob" === bf.rr_type) {
            const ef = await Promise.all(bf.data.map(Ia(ff, tf, If)));
            return new Blob(ef, {
              type: bf.type
            })
          }
        } else if (Array.isArray(bf)) {
          return await Promise.all(bf.map(Ia(ff, tf, If)))
        }
        return bf
      }
    }
    const ba = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ea(ff) {
      let {
        mutation: tf,
        target: If,
        type: bf,
        imageMap: ef,
        errorHandler: Lf
      } = ff;
      try {
        const ff = function(ff, tf) {
          try {
            return tf === yn.WebGL ? ff.getContext("webgl") || ff.getContext("experimental-webgl") : ff.getContext("webgl2")
          } catch (If) {
            return null
          }
        }(If, bf);
        if (!ff) return;
        if (tf.setter) return void(ff[tf.property] = tf.args[0]);
        const Lf = ff[tf.property],
          nf = await Promise.all(tf.args.map(Ia(ef, ff)));
        ! function(ff, tf) {
          if (!(null == tf ? void 0 : tf.constructor)) return;
          const {
            name: If
          } = tf.constructor;
          if (!ba.includes(If)) return;
          const bf = ta(ff, If);
          bf.includes(tf) || bf.push(tf)
        }(ff, Lf.apply(ff, nf))
      } catch (nf) {
        Lf(tf, nf)
      }
    }
    async function La(ff) {
      let {
        event: tf,
        mutation: If,
        target: bf,
        imageMap: ef,
        canvasEventMap: Lf,
        errorHandler: nf
      } = ff;
      try {
        const ff = Lf.get(tf) || If,
          Ef = "commands" in ff ? ff.commands : [ff];
        if ([yn.WebGL, yn.WebGL2].includes(If.type)) {
          for (let ff = 0; ff < Ef.length; ff++) {
            const tf = Ef[ff];
            await ea({
              mutation: tf,
              type: If.type,
              target: bf,
              imageMap: ef,
              errorHandler: nf
            })
          }
          return
        }
        await async function(ff) {
          let {
            event: tf,
            mutations: If,
            target: bf,
            imageMap: ef,
            errorHandler: Lf
          } = ff;
          const nf = bf.getContext("2d");
          if (!nf) return void Lf(If[0], new Error("Canvas context is null"));
          const Ef = If.map((async ff => Promise.all(ff.args.map(Ia(ef, nf)))));
          (await Promise.all(Ef)).forEach(((ff, bf) => {
            const Ef = If[bf];
            try {
              if (Ef.setter) return void(nf[Ef.property] = Ef.args[0]);
              const If = nf[Ef.property];
              "drawImage" === Ef.property && "string" === typeof Ef.args[0] ? (ef.get(tf), If.apply(nf, Ef.args)) : If.apply(nf, ff)
            } catch (af) {
              Lf(Ef, af)
            }
          }))
        }({
          event: tf,
          mutations: Ef,
          target: bf,
          imageMap: ef,
          errorHandler: nf
        })
      } catch (Ef) {
        nf(If, Ef)
      }
    }
    class na {
      constructor(ff) {
        Lf(this, "mediaMap", new Map), Lf(this, "warn"), Lf(this, "service"), Lf(this, "speedService"), Lf(this, "emitter"), Lf(this, "getCurrentTime"), Lf(this, "metadataCallbackMap", new Map), this.warn = ff.warn, this.service = ff.service, this.speedService = ff.speedService, this.emitter = ff.emitter, this.getCurrentTime = ff.getCurrentTime, this.emitter.on(hn.Start, this.start.bind(this)), this.emitter.on(hn.SkipStart, this.start.bind(this)), this.emitter.on(hn.Pause, this.pause.bind(this)), this.emitter.on(hn.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((tf, If) => {
          this.syncTargetWithState(If), ff.pause && If.pause()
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
      seekTo(ff) {
        let {
          time: tf,
          target: If,
          mediaState: bf
        } = ff;
        if (bf.isPlaying) {
          const ff = (tf - bf.lastInteractionTimeOffset) / 1e3 * bf.playbackRate,
            ef = "duration" in If && If.duration;
          if (Number.isNaN(ef)) return void this.waitForMetadata(If);
          let Lf = bf.currentTimeAtLastInteraction + ff;
          If.loop && !1 !== ef && (Lf %= ef), If.currentTime = Lf
        } else If.pause(), If.currentTime = bf.currentTimeAtLastInteraction
      }
      waitForMetadata(ff) {
        if (this.metadataCallbackMap.has(ff)) return;
        if (!("addEventListener" in ff)) return;
        const tf = () => {
          this.metadataCallbackMap.delete(ff);
          const tf = this.mediaMap.get(ff);
          tf && this.seekTo({
            time: this.getCurrentTime(),
            target: ff,
            mediaState: tf
          })
        };
        this.metadataCallbackMap.set(ff, tf), ff.addEventListener("loadedmetadata", tf, {
          once: !0
        })
      }
      getMediaStateFromMutation(ff) {
        let {
          target: tf,
          timeOffset: If,
          mutation: bf
        } = ff;
        const ef = this.mediaMap.get(tf),
          {
            type: Lf,
            playbackRate: nf,
            currentTime: Ef,
            muted: af,
            volume: df,
            loop: sf
          } = bf;
        return {
          isPlaying: Lf === mn.Play || Lf !== mn.Pause && ((null == ef ? void 0 : ef.isPlaying) || null !== tf.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Ef ?? (null == ef ? void 0 : ef.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: If,
          playbackRate: nf ?? (null == ef ? void 0 : ef.playbackRate) ?? 1,
          volume: df ?? (null == ef ? void 0 : ef.volume) ?? 1,
          muted: af ?? (null == ef ? void 0 : ef.muted) ?? null === tf.getAttribute("muted"),
          loop: sf ?? (null == ef ? void 0 : ef.loop) ?? null === tf.getAttribute("loop")
        }
      }
      syncTargetWithState(ff) {
        const tf = this.mediaMap.get(ff);
        if (!tf) return;
        const {
          muted: If,
          loop: bf,
          volume: ef,
          isPlaying: Lf
        } = tf, nf = this.service.state.matches("paused"), Ef = tf.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ff,
            mediaState: tf
          }), ff.volume !== ef && (ff.volume = ef), ff.muted = If, ff.loop = bf, ff.playbackRate !== Ef && (ff.playbackRate = Ef), Lf && !nf ? ff.play() : ff.pause()
        } catch (af) {
          this.warn(`Failed to replay media interactions: ${af.message||af}`)
        }
      }
      addMediaElements(ff, tf, If) {
        if (!["AUDIO", "VIDEO"].includes(ff.nodeName)) return;
        const bf = ff,
          ef = If.getMeta(bf);
        if (!ef || !("attributes" in ef)) return;
        const Lf = this.service.state.matches("paused"),
          nf = ef.attributes;
        let Ef = !1;
        Ef = nf.rr_mediaState ? "played" === nf.rr_mediaState : null !== bf.getAttribute("autoplay"), Ef && Lf && bf.pause();
        let af = 1;
        "number" === typeof nf.rr_mediaPlaybackRate && (af = nf.rr_mediaPlaybackRate);
        let df = !1;
        df = "boolean" === typeof nf.rr_mediaMuted ? nf.rr_mediaMuted : null !== bf.getAttribute("muted");
        let sf = !1;
        sf = "boolean" === typeof nf.rr_mediaLoop ? nf.rr_mediaLoop : null !== bf.getAttribute("loop");
        let Df = 1;
        "number" === typeof nf.rr_mediaVolume && (Df = nf.rr_mediaVolume);
        let zf = 0;
        "number" === typeof nf.rr_mediaCurrentTime && (zf = nf.rr_mediaCurrentTime), this.mediaMap.set(bf, {
          isPlaying: Ef,
          currentTimeAtLastInteraction: zf,
          lastInteractionTimeOffset: tf,
          playbackRate: af,
          volume: Df,
          muted: df,
          loop: sf
        }), this.syncTargetWithState(bf)
      }
      mediaMutation(ff) {
        let {
          target: tf,
          timeOffset: If,
          mutation: bf
        } = ff;
        this.mediaMap.set(tf, this.getMediaStateFromMutation({
          target: tf,
          timeOffset: If,
          mutation: bf
        })), this.syncTargetWithState(tf)
      }
      isSupportedMediaElement(ff) {
        return ["AUDIO", "VIDEO"].includes(ff.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Ea(ff, tf) {
      if ("DIALOG" !== ff.nodeName || ff instanceof bL) return;
      const If = ff,
        bf = If.open,
        ef = bf && If.matches("dialog:modal"),
        Lf = If.getAttribute("rr_open_mode"),
        nf = "string" === typeof(null == tf ? void 0 : tf.attributes.open) || "string" === typeof If.getAttribute("open"),
        Ef = "modal" === Lf;
      bf && !(ef && "non-modal" === Lf || !ef && Ef) || (If.isConnected ? (bf && If.close(), nf && (Ef ? If.showModal() : If.show())) : console.warn("dialog is not attached to the dom", If))
    }

    function aa(ff, tf) {
      if ("DIALOG" !== ff.nodeName || ff instanceof bL) return;
      const If = ff;
      If.isConnected ? null === tf.attributes.open && (If.removeAttribute("open"), If.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", If)
    }
    const da = function(ff) {
        return {
          all: ff = ff || new Map,
          on: function(tf, If) {
            var bf = ff.get(tf);
            bf ? bf.push(If) : ff.set(tf, [If])
          },
          off: function(tf, If) {
            var bf = ff.get(tf);
            bf && (If ? bf.splice(bf.indexOf(If) >>> 0, 1) : ff.set(tf, []))
          },
          emit: function(tf, If) {
            var bf = ff.get(tf);
            bf && bf.slice().map((function(ff) {
              ff(If)
            })), (bf = ff.get("*")) && bf.slice().map((function(ff) {
              ff(tf, If)
            }))
          }
        }
      },
      ca = "[replayer]",
      sa = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Da(ff) {
      return ff.type == Vn.IncrementalSnapshot && (ff.data.source == jn.TouchMove || ff.data.source == jn.MouseInteraction && ff.data.type == Rn.TouchStart)
    }
    class za {
      constructor(ff, tf) {
        var If = this;
        if (Lf(this, "wrapper"), Lf(this, "iframe"), Lf(this, "UNSAFE_replayCanvas", !1), Lf(this, "service"), Lf(this, "speedService"), Lf(this, "config"), Lf(this, "usingVirtualDom", !1), Lf(this, "virtualDom", new KL), Lf(this, "mouse"), Lf(this, "mouseTail", null), Lf(this, "tailPositions", []), Lf(this, "emitter", da()), Lf(this, "nextUserInteractionEvent"), Lf(this, "legacy_missingNodeRetryMap", {}), Lf(this, "cache", fb()), Lf(this, "imageMap", new Map), Lf(this, "canvasEventMap", new Map), Lf(this, "mirror", Bf()), Lf(this, "styleMirror", new Bn), Lf(this, "mediaManager"), Lf(this, "firstFullSnapshot", null), Lf(this, "newDocumentQueue", []), Lf(this, "mousePos", null), Lf(this, "touchActive", null), Lf(this, "lastMouseDownEvent", null), Lf(this, "lastHoveredRootNode"), Lf(this, "lastSelectionData", null), Lf(this, "constructedStyleMutations", []), Lf(this, "adoptedStyleSheets", []), Lf(this, "handleResize", (ff => {
            this.iframe.style.display = "inherit";
            for (const tf of [this.mouseTail, this.iframe]) tf && (tf.setAttribute("width", String(ff.width)), tf.setAttribute("height", String(ff.height)))
          })), Lf(this, "applyEventsSynchronously", (ff => {
            for (const tf of ff) {
              switch (tf.type) {
                case Vn.DomContentLoaded:
                case Vn.Load:
                  continue;
                case Vn.FullSnapshot:
                case Vn.Meta:
                case Vn.Plugin:
                case Vn.IncrementalSnapshot:
              }
              this.getCastFn(tf, !0)()
            }
          })), Lf(this, "getCastFn", (function(ff) {
            let tf, bf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ff.type) {
              case Vn.DomContentLoaded:
              case Vn.Load:
                break;
              case Vn.Custom:
                tf = () => {
                  If.emitter.emit(hn.CustomEvent, ff)
                };
                break;
              case Vn.Meta:
                tf = () => If.emitter.emit(hn.Resize, {
                  width: ff.data.width,
                  height: ff.data.height
                });
                break;
              case Vn.FullSnapshot:
                tf = () => {
                  var tf;
                  if (If.firstFullSnapshot) {
                    if (If.firstFullSnapshot === ff) return void(If.firstFullSnapshot = !0)
                  } else If.firstFullSnapshot = !0;
                  If.mediaManager.reset(), If.styleMirror.reset(), If.rebuildFullSnapshot(ff, bf), null == (tf = If.iframe.contentWindow) || tf.scrollTo(ff.data.initialOffset)
                };
                break;
              case Vn.IncrementalSnapshot:
                tf = () => {
                  if (If.applyIncremental(ff, bf), !bf && (ff === If.nextUserInteractionEvent && (If.nextUserInteractionEvent = null, If.backToNormal()), If.config.skipInactive && !If.nextUserInteractionEvent)) {
                    for (const tf of If.service.state.context.events)
                      if (!(tf.timestamp <= ff.timestamp) && If.isUserInteraction(tf)) {
                        tf.delay - ff.delay > If.config.inactivePeriodThreshold * If.speedService.state.context.timer.speed && (If.nextUserInteractionEvent = tf);
                        break
                      } if (If.nextUserInteractionEvent) {
                      const tf = If.nextUserInteractionEvent.delay - ff.delay,
                        bf = {
                          speed: Math.min(Math.round(tf / 5e3), If.config.maxSpeed)
                        };
                      If.speedService.send({
                        type: "FAST_FORWARD",
                        payload: bf
                      }), If.emitter.emit(hn.SkipStart, bf)
                    }
                  }
                }
            }
            return () => {
              tf && tf();
              for (const tf of If.config.plugins || []) tf.handler && tf.handler(ff, bf, {
                replayer: If
              });
              If.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ff
                }
              });
              const ef = If.service.state.context.events.length - 1;
              if (!If.config.liveMode && ff === If.service.state.context.events[ef]) {
                const tf = () => {
                  ef < If.service.state.context.events.length - 1 || (If.backToNormal(), If.service.send("END"), If.emitter.emit(hn.Finish))
                };
                let bf = 50;
                ff.type === Vn.IncrementalSnapshot && ff.data.source === jn.MouseMove && ff.data.positions.length && (bf += Math.max(0, -ff.data.positions[0].timeOffset)), setTimeout(tf, bf)
              }
              If.emitter.emit(hn.EventCast, ff)
            }
          })), !(null == tf ? void 0 : tf.liveMode) && ff.length < 2) throw new Error("Replayer need at least 2 events.");
        const bf = {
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
          mouseTail: sa,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, bf, tf), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(hn.Resize, this.handleResize), this.setupDom();
        for (const Lf of this.config.plugins || []) Lf.getMirror && Lf.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(hn.Flush, (() => {
          if (this.usingVirtualDom) {
            const If = {
              mirror: this.mirror,
              applyCanvas: (ff, tf, If) => {
                La({
                  event: ff,
                  mutation: tf,
                  target: If,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ff, tf) => {
                ff.source === jn.StyleSheetRule ? this.applyStyleSheetRule(ff, tf) : ff.source === jn.StyleDeclaration && this.applyStyleDeclaration(ff, tf)
              },
              afterAppend: (ff, tf) => {
                for (const If of this.config.plugins || []) If.onBuild && If.onBuild(ff, {
                  id: tf,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              JL(this.iframe.contentDocument, this.virtualDom, If, this.virtualDom.mirror)
            } catch (ff) {
              this.warn(ff)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ff in this.legacy_missingNodeRetryMap) try {
                const tf = this.legacy_missingNodeRetryMap[ff],
                  bf = TL(tf.node, this.mirror, this.virtualDom.mirror);
                JL(bf, tf.node, If, this.virtualDom.mirror), tf.node = bf
              } catch (tf) {
                this.warn(tf)
              }
            this.constructedStyleMutations.forEach((ff => {
              this.applyStyleSheetMutation(ff)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ff => {
              this.applyAdoptedStyleSheet(ff)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ff, tf] = this.lastMouseDownEvent;
            ff.dispatchEvent(tf)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(hn.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const ef = new PE([], {
          speed: this.config.speed
        });
        this.service = HE({
          events: ff.map((ff => tf && tf.unpackFn ? tf.unpackFn(ff) : ff)).sort(((ff, tf) => ff.timestamp - tf.timestamp)),
          timer: ef,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ff => {
          this.emitter.emit(hn.StateChange, {
            player: ff
          })
        })), this.speedService = FE(gE({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: ef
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
            setSpeed: (ff, tf) => {
              "payload" in tf && ff.timer.setSpeed(tf.payload.speed)
            },
            recordSpeed: ZE({
              normalSpeed: ff => ff.timer.speed
            }),
            restoreSpeed: ff => {
              ff.timer.setSpeed(ff.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ff => {
          this.emitter.emit(hn.StateChange, {
            speed: ff
          })
        })), this.mediaManager = new na({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const nf = this.service.state.context.events.find((ff => ff.type === Vn.Meta)),
          Ef = this.service.state.context.events.find((ff => ff.type === Vn.FullSnapshot));
        if (nf) {
          const {
            width: ff,
            height: tf
          } = nf.data;
          setTimeout((() => {
            this.emitter.emit(hn.Resize, {
              width: ff,
              height: tf
            })
          }), 0)
        }
        Ef && setTimeout((() => {
          var ff;
          this.firstFullSnapshot || (this.firstFullSnapshot = Ef, this.rebuildFullSnapshot(Ef), null == (ff = this.iframe.contentWindow) || ff.scrollTo(Ef.data.initialOffset))
        }), 1), this.service.state.context.events.find(Da) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ff, tf) {
        return this.emitter.on(ff, tf), this
      }
      off(ff, tf) {
        return this.emitter.off(ff, tf), this
      }
      setConfig(ff) {
        Object.keys(ff).forEach((tf => {
          ff[tf], this.config[tf] = ff[tf]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ff.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ff.speed
          }
        }), "undefined" !== typeof ff.mouseTail && (!1 === ff.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ff = this.service.state.context.events[0],
          tf = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ff.timestamp,
          endTime: tf.timestamp,
          totalTime: tf.timestamp - ff.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ff,
          events: tf
        } = this.service.state.context;
        return ff - tf[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var tf, If;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ff
          }
        }), null == (If = null == (tf = this.iframe.contentDocument) ? void 0 : tf.getElementsByTagName("html")[0]) || If.classList.remove("rrweb-paused"), this.emitter.emit(hn.Start)
      }
      pause(ff) {
        var tf, If;
        void 0 === ff && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ff && (this.play(ff), this.service.send({
          type: "PAUSE"
        })), null == (If = null == (tf = this.iframe.contentDocument) ? void 0 : tf.getElementsByTagName("html")[0]) || If.classList.add("rrweb-paused"), this.emitter.emit(hn.Pause)
      }
      resume() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ff), this.emitter.emit(hn.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(hn.Destroy)
      }
      startLive(ff) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ff
          }
        })
      }
      addEvent(ff) {
        const tf = this.config.unpackFn ? this.config.unpackFn(ff) : ff;
        Da(tf) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: tf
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
        this.cache = fb()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ff) {
          var tf;
          if (!ff.root.isConnected) throw new Error(tb);
          const If = ff.root.ownerDocument.createElement("iframe");
          for (const [ef, Lf] of Object.entries(ff.iframeAttributes || {})) "sandbox" !== ef && If.setAttribute(ef, Lf);
          If.setAttribute("sandbox", "allow-same-origin"), ff.root.appendChild(If);
          const bf = If.contentDocument;
          if (!bf || !If.contentWindow) throw null == (tf = If.parentNode) || tf.removeChild(If), new Error(tb);
          return Ib.add(bf), If
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (RE(this.iframe.contentWindow, this.iframe.contentDocument), Xn(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const If = [],
          bf = new Set,
          ef = (tf, ef) => {
            if ("DIALOG" === tf.nodeName && bf.add(tf), this.collectIframeAndAttachDocument(If, tf), this.mediaManager.isSupportedMediaElement(tf)) {
              const {
                events: If
              } = this.service.state.context;
              this.mediaManager.addMediaElements(tf, ff.timestamp - If[0].timestamp, this.mirror)
            }
            for (const ff of this.config.plugins || []) ff.onBuild && ff.onBuild(tf, {
              id: ef,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Eb(ff.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: ef,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), ef(this.iframe.contentDocument, ff.data.node.id);
        for (const {
            mutationInQueue: Ef,
            builtNode: af
          }
          of If) this.attachDocumentToIframe(Ef, af), this.newDocumentQueue = this.newDocumentQueue.filter((ff => ff !== Ef));
        const {
          documentElement: Lf,
          head: nf
        } = this.iframe.contentDocument;
        this.insertStyleRules(Lf, nf), bf.forEach((ff => Ea(ff))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(hn.FullsnapshotRebuilded, ff), tf || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ff, tf) {
        var If;
        const bf = (ef = this.config.blockClass, [`.${ef} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var ef;
        if (this.config.pauseAnimation && bf.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), bf.length)
          if (this.usingVirtualDom) {
            const If = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(If, vL(If, this.virtualDom.unserializedId)), ff.insertBefore(If, tf), If.rules.push({
              source: jn.StyleSheetRule,
              adds: bf.map(((ff, tf) => ({
                rule: ff,
                index: tf
              })))
            })
          } else {
            const ef = document.createElement("style");
            ff.insertBefore(ef, tf);
            for (let ff = 0; ff < bf.length; ff++) null == (If = ef.sheet) || If.insertRule(bf[ff], ff)
          }
      }
      attachDocumentToIframe(ff, tf) {
        const If = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          bf = [],
          ef = new Set,
          Lf = (ff, Lf) => {
            "DIALOG" === ff.nodeName && ef.add(ff), this.collectIframeAndAttachDocument(bf, ff);
            const nf = If.getMeta(ff);
            if ((null == nf ? void 0 : nf.type) === vn.Element && "HTML" === (null == nf ? void 0 : nf.tagName.toUpperCase())) {
              const {
                documentElement: ff,
                head: If
              } = tf.contentDocument;
              this.insertStyleRules(ff, If)
            }
            if (!this.usingVirtualDom)
              for (const tf of this.config.plugins || []) tf.onBuild && tf.onBuild(ff, {
                id: Lf,
                replayer: this
              })
          };
        nb(ff.node, {
          doc: tf.contentDocument,
          mirror: If,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Lf,
          cache: this.cache
        }), Lf(tf.contentDocument, ff.node.id);
        for (const {
            mutationInQueue: nf,
            builtNode: Ef
          }
          of bf) this.attachDocumentToIframe(nf, Ef), this.newDocumentQueue = this.newDocumentQueue.filter((ff => ff !== nf));
        ef.forEach((ff => Ea(ff)))
      }
      collectIframeAndAttachDocument(ff, tf) {
        if (Un(tf, this.mirror)) {
          const If = this.newDocumentQueue.find((ff => ff.parentId === this.mirror.getId(tf)));
          If && ff.push({
            mutationInQueue: If,
            builtNode: tf
          })
        }
      }
      waitForStylesheetLoad() {
        var ff;
        const tf = null == (ff = this.iframe.contentDocument) ? void 0 : ff.head;
        if (tf) {
          const ff = new Set;
          let If, bf = this.service.state;
          const ef = () => {
            bf = this.service.state
          };
          this.emitter.on(hn.Start, ef), this.emitter.on(hn.Pause, ef);
          const Lf = () => {
            this.emitter.off(hn.Start, ef), this.emitter.off(hn.Pause, ef)
          };
          tf.querySelectorAll('link[rel="stylesheet"]').forEach((tf => {
            tf.sheet || (ff.add(tf), tf.addEventListener("load", (() => {
              ff.delete(tf), 0 === ff.size && -1 !== If && (bf.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(hn.LoadStylesheetEnd), If && clearTimeout(If), Lf())
            })))
          })), ff.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(hn.LoadStylesheetStart), If = setTimeout((() => {
            bf.matches("playing") && this.play(this.getCurrentTime()), If = -1, Lf()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ff = [];
        for (const tf of this.service.state.context.events)
          if (tf.type === Vn.IncrementalSnapshot && tf.data.source === jn.CanvasMutation) {
            ff.push(this.deserializeAndPreloadCanvasEvents(tf.data, tf));
            ("commands" in tf.data ? tf.data.commands : [tf.data]).forEach((ff => {
              this.preloadImages(ff, tf)
            }))
          } return Promise.all(ff)
      }
      preloadImages(ff, tf) {
        if ("drawImage" === ff.property && "string" === typeof ff.args[0] && !this.imageMap.has(tf)) {
          const ff = document.createElement("canvas"),
            tf = ff.getContext("2d"),
            If = null == tf ? void 0 : tf.createImageData(ff.width, ff.height);
          null == tf || tf.putImageData(If, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ff, tf) {
        if (!this.canvasEventMap.has(tf)) {
          const If = {
            isUnchanged: !0
          };
          if ("commands" in ff) {
            const bf = await Promise.all(ff.commands.map((async ff => {
              const tf = await Promise.all(ff.args.map(Ia(this.imageMap, null, If)));
              return {
                ...ff,
                args: tf
              }
            })));
            !1 === If.isUnchanged && this.canvasEventMap.set(tf, {
              ...ff,
              commands: bf
            })
          } else {
            const bf = await Promise.all(ff.args.map(Ia(this.imageMap, null, If)));
            !1 === If.isUnchanged && this.canvasEventMap.set(tf, {
              ...ff,
              args: bf
            })
          }
        }
      }
      applyIncremental(ff, tf) {
        var If, bf, ef;
        const {
          data: Lf
        } = ff;
        switch (Lf.source) {
          case jn.Mutation:
            try {
              this.applyMutation(Lf, tf)
            } catch (nf) {
              this.warn(`Exception in mutation ${nf.message||nf}`, Lf)
            }
            break;
          case jn.Drag:
          case jn.TouchMove:
          case jn.MouseMove:
            if (tf) {
              const ff = Lf.positions[Lf.positions.length - 1];
              this.mousePos = {
                x: ff.x,
                y: ff.y,
                id: ff.id,
                debugData: Lf
              }
            } else Lf.positions.forEach((If => {
              const bf = {
                doAction: () => {
                  this.moveAndHover(If.x, If.y, If.id, tf, Lf)
                },
                delay: If.timeOffset + ff.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(bf)
            })), this.timer.addAction({
              doAction() {},
              delay: ff.delay - (null == (If = Lf.positions[0]) ? void 0 : If.timeOffset)
            });
            break;
          case jn.MouseInteraction: {
            if (-1 === Lf.id) break;
            const ff = new Event(Yf(Rn[Lf.type])),
              If = this.mirror.Ey(Lf.id);
            if (!If) return this.debugNodeNotFound(Lf, Lf.id);
            this.emitter.emit(hn.MouseInteraction, {
              type: Lf.type,
              target: If
            });
            const {
              triggerFocus: bf
            } = this.config;
            switch (Lf.type) {
              case Rn.Blur:
                "blur" in If && If.blur();
                break;
              case Rn.Focus:
                bf && If.focus && If.focus({
                  preventScroll: !0
                });
                break;
              case Rn.Click:
              case Rn.TouchStart:
              case Rn.TouchEnd:
              case Rn.MouseDown:
              case Rn.MouseUp:
                tf ? (Lf.type === Rn.TouchStart ? this.touchActive = !0 : Lf.type === Rn.TouchEnd && (this.touchActive = !1), Lf.type === Rn.MouseDown ? this.lastMouseDownEvent = [If, ff] : Lf.type === Rn.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Lf.x || 0,
                  y: Lf.y || 0,
                  id: Lf.id,
                  debugData: Lf
                }) : (Lf.type === Rn.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Lf.x || 0, Lf.y || 0, Lf.id, tf, Lf), Lf.type === Rn.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Lf.type === Rn.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Lf.type === Rn.TouchEnd ? this.mouse.classList.remove("touch-active") : If.dispatchEvent(ff));
                break;
              case Rn.TouchCancel:
                tf ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                If.dispatchEvent(ff)
            }
            break
          }
          case jn.Scroll:
            if (-1 === Lf.id) break;
            if (this.usingVirtualDom) {
              const ff = this.virtualDom.mirror.Ey(Lf.id);
              if (!ff) return this.debugNodeNotFound(Lf, Lf.id);
              ff.scrollData = Lf;
              break
            }
            this.applyScroll(Lf, tf);
            break;
          case jn.ViewportResize:
            this.emitter.emit(hn.Resize, {
              width: Lf.width,
              height: Lf.height
            });
            break;
          case jn.Input:
            if (-1 === Lf.id) break;
            if (this.usingVirtualDom) {
              const ff = this.virtualDom.mirror.Ey(Lf.id);
              if (!ff) return this.debugNodeNotFound(Lf, Lf.id);
              ff.inputData = Lf;
              break
            }
            this.applyInput(Lf);
            break;
          case jn.MediaInteraction: {
            const tf = this.usingVirtualDom ? this.virtualDom.mirror.Ey(Lf.id) : this.mirror.Ey(Lf.id);
            if (!tf) return this.debugNodeNotFound(Lf, Lf.id);
            const If = tf,
              {
                events: bf
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: If,
              timeOffset: ff.timestamp - bf[0].timestamp,
              mutation: Lf
            });
            break
          }
          case jn.StyleSheetRule:
          case jn.StyleDeclaration:
            this.usingVirtualDom ? Lf.styleId ? this.constructedStyleMutations.push(Lf) : Lf.id && (null == (bf = this.virtualDom.mirror.Ey(Lf.id)) || bf.rules.push(Lf)) : this.applyStyleSheetMutation(Lf);
            break;
          case jn.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const tf = this.virtualDom.mirror.Ey(Lf.id);
              if (!tf) return this.debugNodeNotFound(Lf, Lf.id);
              tf.canvasMutations.push({
                event: ff,
                mutation: Lf
              })
            } else {
              const tf = this.mirror.Ey(Lf.id);
              if (!tf) return this.debugNodeNotFound(Lf, Lf.id);
              La({
                event: ff,
                mutation: Lf,
                target: tf,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case jn.Font:
            try {
              const ff = new FontFace(Lf.family, Lf.buffer ? new Uint8Array(JSON.parse(Lf.fontSource)) : Lf.fontSource, Lf.descriptors);
              null == (ef = this.iframe.contentDocument) || ef.fonts.add(ff)
            } catch (nf) {
              this.warn(nf)
            }
            break;
          case jn.Selection:
            if (tf) {
              this.lastSelectionData = Lf;
              break
            }
            this.applySelection(Lf);
            break;
          case jn.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Lf) : this.applyAdoptedStyleSheet(Lf)
        }
      }
      applyMutation(ff, tf) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && tf && (this.usingVirtualDom = !0, mL(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const af in this.legacy_missingNodeRetryMap) try {
            const ff = this.legacy_missingNodeRetryMap[af],
              tf = yL(ff.node, this.virtualDom, this.mirror);
            tf && (ff.node = tf)
          } catch (Ef) {
            this.warn(Ef)
          }
        const If = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ff.removes = ff.removes.filter((tf => !!If.Ey(tf.id) || (this.warnNodeNotFound(ff, tf.id), !1))), ff.removes.forEach((tf => {
          var bf;
          const ef = If.Ey(tf.id);
          if (!ef) return;
          let Lf = If.Ey(tf.parentId);
          if (!Lf) return this.warnNodeNotFound(ff, tf.parentId);
          if (tf.isShadow && Tn(Lf) && (Lf = Lf.shadowRoot), If.removeNodeFromMap(ef), Lf) try {
            Lf.removeChild(ef), this.usingVirtualDom && "#text" === ef.nodeName && "STYLE" === Lf.nodeName && (null == (bf = Lf.rules) ? void 0 : bf.length) > 0 && (Lf.rules = [])
          } catch (Ef) {
            if (!(Ef instanceof DOMException)) throw Ef;
            this.warn("parent could not remove child in mutation", Lf, ef, ff)
          }
        }));
        const bf = {
            ...this.legacy_missingNodeRetryMap
          },
          ef = [],
          Lf = ff => {
            var tf, Lf;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let nf = If.Ey(ff.parentId);
            if (!nf) return ff.node.type === vn.Document ? this.newDocumentQueue.push(ff) : ef.push(ff);
            ff.node.isShadow && (Tn(nf) || nf.attachShadow({
              mode: "open"
            }), nf = nf.shadowRoot);
            let Ef = null,
              af = null;
            if (ff.previousId && (Ef = If.Ey(ff.previousId)), ff.nextId && (af = If.Ey(ff.nextId)), (ff => {
                let tf = null;
                return ff.nextId && (tf = If.Ey(ff.nextId)), null !== ff.nextId && void 0 !== ff.nextId && -1 !== ff.nextId && !tf
              })(ff)) return ef.push(ff);
            if (ff.node.rootId && !If.Ey(ff.node.rootId)) return;
            const df = ff.node.rootId ? If.Ey(ff.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Un(nf, If)) return void this.attachDocumentToIframe(ff, nf);
            const sf = (ff, tf) => {
                if (!this.usingVirtualDom) {
                  Ea(ff);
                  for (const If of this.config.plugins || []) If.onBuild && If.onBuild(ff, {
                    id: tf,
                    replayer: this
                  })
                }
              },
              Df = nb(ff.node, {
                doc: df,
                mirror: If,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: sf
              });
            if (-1 === ff.previousId || -1 === ff.nextId) return void(bf[ff.node.id] = {
              node: Df,
              mutation: ff
            });
            const zf = If.getMeta(nf);
            if (zf && zf.type === vn.Element && ff.node.type === vn.Text) {
              const ff = Array.isArray(nf.childNodes) ? nf.childNodes : Array.from(nf.childNodes);
              if ("textarea" === zf.tagName)
                for (const tf of ff) tf.nodeType === nf.TEXT_NODE && nf.removeChild(tf);
              else if ("style" === zf.tagName && 1 === ff.length)
                for (const tf of ff) tf.nodeType !== nf.TEXT_NODE || If.hasNode(tf) || (Df.textContent = tf.textContent, nf.removeChild(tf))
            } else if ((null == zf ? void 0 : zf.type) === vn.Document) {
              const If = nf;
              ff.node.type === vn.DocumentType && (null == (tf = If.childNodes[0]) ? void 0 : tf.nodeType) === Node.DOCUMENT_TYPE_NODE && If.removeChild(If.childNodes[0]), "HTML" === Df.nodeName && If.documentElement && If.removeChild(If.documentElement)
            }
            if (Ef && Ef.nextSibling && Ef.nextSibling.parentNode ? nf.insertBefore(Df, Ef.nextSibling) : af && af.parentNode ? nf.contains(af) ? nf.insertBefore(Df, af) : nf.insertBefore(Df, null) : nf.appendChild(Df), sf(Df, ff.node.id), this.usingVirtualDom && "#text" === Df.nodeName && "STYLE" === nf.nodeName && (null == (Lf = nf.rules) ? void 0 : Lf.length) > 0 && (nf.rules = []), Un(Df, this.mirror)) {
              const ff = this.mirror.getId(Df),
                tf = this.newDocumentQueue.find((tf => tf.parentId === ff));
              tf && (this.attachDocumentToIframe(tf, Df), this.newDocumentQueue = this.newDocumentQueue.filter((ff => ff !== tf)))
            }(ff.previousId || ff.nextId) && this.legacy_resolveMissingNode(bf, nf, Df, ff)
          };
        ff.adds.forEach((ff => {
          Lf(ff)
        }));
        const nf = Date.now();
        for (; ef.length;) {
          const ff = Cn(ef);
          if (ef.length = 0, Date.now() - nf > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ff);
            break
          }
          for (const tf of ff) {
            If.Ey(tf.value.parentId) ? wn(tf, (ff => {
              Lf(ff)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", tf)
          }
        }
        Object.keys(bf).length && Object.assign(this.legacy_missingNodeRetryMap, bf), Kn(ff.texts).forEach((tf => {
          var bf;
          const ef = If.Ey(tf.id);
          if (!ef) {
            if (ff.removes.find((ff => ff.id === tf.id))) return;
            return this.warnNodeNotFound(ff, tf.id)
          }
          const Lf = ef.parentElement;
          if (tf.value && Lf && "STYLE" === Lf.tagName ? ef.textContent = HI(tf.value, this.cache) : ef.textContent = tf.value, this.usingVirtualDom) {
            const ff = ef.parentNode;
            (null == (bf = null == ff ? void 0 : ff.rules) ? void 0 : bf.length) > 0 && (ff.rules = [])
          }
        })), ff.attributes.forEach((tf => {
          var bf;
          const ef = If.Ey(tf.id);
          if (!ef) {
            if (ff.removes.find((ff => ff.id === tf.id))) return;
            return this.warnNodeNotFound(ff, tf.id)
          }
          for (const ff in tf.attributes)
            if ("string" === typeof ff) {
              const nf = tf.attributes[ff];
              if (null === nf) ef.removeAttribute(ff), "open" === ff && aa(ef, tf);
              else if ("string" === typeof nf) try {
                if ("_cssText" === ff && ("LINK" === ef.nodeName || "STYLE" === ef.nodeName)) try {
                  const ff = If.getMeta(ef),
                    bf = nb({
                      ...ff,
                      attributes: {
                        ...ff.attributes,
                        ...tf.attributes
                      }
                    }, {
                      doc: ef.ownerDocument,
                      mirror: If,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ff.attributes, tf.attributes);
                  const Lf = ef.nextSibling,
                    nf = ef.parentNode;
                  if (bf && nf) {
                    nf.removeChild(ef), nf.insertBefore(bf, Lf), If.replace(tf.id, bf);
                    break
                  }
                } catch (Lf) {}
                if ("value" === ff && "TEXTAREA" === ef.nodeName) {
                  const ff = ef;
                  ff.childNodes.forEach((tf => ff.removeChild(tf)));
                  const tf = null == (bf = ef.ownerDocument) ? void 0 : bf.createTextNode(nf);
                  tf && ff.appendChild(tf)
                } else ef.setAttribute(ff, nf);
                "rr_open_mode" === ff && "DIALOG" === ef.nodeName && Ea(ef, tf)
              } catch (Ef) {
                this.warn("An error occurred may due to the checkout feature.", Ef)
              } else if ("style" === ff) {
                const ff = nf,
                  tf = ef;
                for (const If in ff)
                  if (!1 === ff[If]) tf.style.removeProperty(If);
                  else if (ff[If] instanceof Array) {
                  const bf = ff[If];
                  tf.style.setProperty(If, bf[0], bf[1])
                } else {
                  const bf = ff[If];
                  tf.style.setProperty(If, bf)
                }
              }
            }
        }))
      }
      applyScroll(ff, tf) {
        var If, bf;
        const ef = this.mirror.Ey(ff.id);
        if (!ef) return this.debugNodeNotFound(ff, ff.id);
        const Lf = this.mirror.getMeta(ef);
        if (ef === this.iframe.contentDocument) null == (If = this.iframe.contentWindow) || If.scrollTo({
          top: ff.y,
          left: ff.x,
          behavior: tf ? "auto" : "smooth"
        });
        else if ((null == Lf ? void 0 : Lf.type) === vn.Document) null == (bf = ef.defaultView) || bf.scrollTo({
          top: ff.y,
          left: ff.x,
          behavior: tf ? "auto" : "smooth"
        });
        else try {
          ef.scrollTo({
            top: ff.y,
            left: ff.x,
            behavior: tf ? "auto" : "smooth"
          })
        } catch (nf) {}
      }
      applyInput(ff) {
        const tf = this.mirror.Ey(ff.id);
        if (!tf) return this.debugNodeNotFound(ff, ff.id);
        try {
          tf.checked = ff.isChecked, tf.value = ff.text
        } catch (If) {}
      }
      applySelection(ff) {
        try {
          const tf = new Set,
            If = ff.zD.map((ff => {
              let {
                start: If,
                startOffset: bf,
                end: ef,
                endOffset: Lf
              } = ff;
              const nf = this.mirror.Ey(If),
                Ef = this.mirror.Ey(ef);
              if (!nf || !Ef) return;
              const af = new Range;
              af.setStart(nf, bf), af.setEnd(Ef, Lf);
              const df = nf.ownerDocument,
                sf = null == df ? void 0 : df.getSelection();
              return sf && tf.add(sf), {
                range: af,
                selection: sf
              }
            }));
          tf.forEach((ff => ff.removeAllRanges())), If.forEach((ff => {
            var tf;
            return ff && (null == (tf = ff.selection) ? void 0 : tf.addRange(ff.range))
          }))
        } catch (tf) {}
      }
      applyStyleSheetMutation(ff) {
        var tf;
        let If = null;
        ff.styleId ? If = this.styleMirror.getStyle(ff.styleId) : ff.id && (If = (null == (tf = this.mirror.Ey(ff.id)) ? void 0 : tf.sheet) || null), If && (ff.source === jn.StyleSheetRule ? this.applyStyleSheetRule(ff, If) : ff.source === jn.StyleDeclaration && this.applyStyleDeclaration(ff, If))
      }
      applyStyleSheetRule(ff, tf) {
        var If, bf, ef, Lf;
        if (null == (If = ff.adds) || If.forEach((ff => {
            let {
              rule: If,
              index: bf
            } = ff;
            try {
              if (Array.isArray(bf)) {
                const {
                  positions: ff,
                  index: ef
                } = kn(bf), Lf = On(tf.cssRules, ff);
                null == Lf || Lf.insertRule(If, ef)
              } else {
                const ff = void 0 === bf ? void 0 : Math.min(bf, tf.cssRules.length);
                null == tf || tf.insertRule(If, ff)
              }
            } catch (ef) {}
          })), null == (bf = ff.removes) || bf.forEach((ff => {
            let {
              index: If
            } = ff;
            try {
              if (Array.isArray(If)) {
                const {
                  positions: ff,
                  index: bf
                } = kn(If), ef = On(tf.cssRules, ff);
                null == ef || ef.deleteRule(bf || 0)
              } else null == tf || tf.deleteRule(If)
            } catch (bf) {}
          })), "string" === typeof ff.replace) try {
          null == (ef = tf.replace) || ef.call(tf, ff.replace)
        } catch (nf) {}
        if ("string" === typeof ff.replaceSync) try {
          null == (Lf = tf.replaceSync) || Lf.call(tf, ff.replaceSync)
        } catch (nf) {}
      }
      applyStyleDeclaration(ff, tf) {
        if (ff.set) {
          const If = On(tf.rules, ff.index);
          (null == If ? void 0 : If.style) && If.style.setProperty(ff.set.property, ff.set.value, ff.set.priority)
        }
        if (ff.remove) {
          const If = On(tf.rules, ff.index);
          (null == If ? void 0 : If.style) && If.style.removeProperty(ff.remove.property)
        }
      }
      applyAdoptedStyleSheet(ff) {
        var tf;
        const If = this.mirror.Ey(ff.id);
        if (!If) return;
        null == (tf = ff.styles) || tf.forEach((ff => {
          var tf;
          let bf = null,
            ef = null;
          if (Tn(If) ? ef = (null == (tf = If.ownerDocument) ? void 0 : tf.defaultView) || null : "#document" === If.nodeName && (ef = If.defaultView), ef) try {
            bf = new ef.CSSStyleSheet, this.styleMirror.add(bf, ff.styleId), this.applyStyleSheetRule({
              source: jn.StyleSheetRule,
              adds: ff.rules
            }, bf)
          } catch (Lf) {}
        }));
        let bf = 0;
        const ef = (ff, tf) => {
          const If = tf.map((ff => this.styleMirror.getStyle(ff))).filter((ff => null !== ff));
          Tn(ff) ? ff.shadowRoot.adoptedStyleSheets = If : "#document" === ff.nodeName && (ff.adoptedStyleSheets = If), If.length !== tf.length && bf < 10 && (setTimeout((() => ef(ff, tf)), 0 + 100 * bf), bf++)
        };
        ef(If, ff.styleIds)
      }
      legacy_resolveMissingNode(ff, tf, If, bf) {
        const {
          previousId: ef,
          nextId: Lf
        } = bf, nf = ef && ff[ef], Ef = Lf && ff[Lf];
        if (nf) {
          const {
            node: bf,
            mutation: ef
          } = nf;
          tf.insertBefore(bf, If), delete ff[ef.node.id], delete this.legacy_missingNodeRetryMap[ef.node.id], (ef.previousId || ef.nextId) && this.legacy_resolveMissingNode(ff, tf, bf, ef)
        }
        if (Ef) {
          const {
            node: bf,
            mutation: ef
          } = Ef;
          tf.insertBefore(bf, If.nextSibling), delete ff[ef.node.id], delete this.legacy_missingNodeRetryMap[ef.node.id], (ef.previousId || ef.nextId) && this.legacy_resolveMissingNode(ff, tf, bf, ef)
        }
      }
      moveAndHover(ff, tf, If, bf, ef) {
        const Lf = this.mirror.Ey(If);
        if (!Lf) return this.debugNodeNotFound(ef, If);
        const nf = rn(Lf, this.iframe),
          Ef = ff * nf.absoluteScale + nf.x,
          af = tf * nf.absoluteScale + nf.y;
        this.mouse.style.left = `${Ef}px`, this.mouse.style.top = `${af}px`, bf || this.drawMouseTail({
          x: Ef,
          y: af
        }), this.hoverElements(Lf)
      }
      drawMouseTail(ff) {
        if (!this.mouseTail) return;
        const {
          lineCap: tf,
          lineWidth: If,
          strokeStyle: bf,
          duration: ef
        } = !0 === this.config.mouseTail ? sa : Object.assign({}, sa, this.config.mouseTail), Lf = () => {
          if (!this.mouseTail) return;
          const ff = this.mouseTail.getContext("2d");
          ff && this.tailPositions.length && (ff.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ff.beginPath(), ff.lineWidth = If, ff.lineCap = tf, ff.strokeStyle = bf, ff.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((tf => ff.lineTo(tf.x, tf.y))), ff.stroke())
        };
        this.tailPositions.push(ff), Lf(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((tf => tf !== ff)), Lf()
        }), ef / this.speedService.state.context.timer.speed)
      }
      hoverElements(ff) {
        var tf;
        null == (tf = this.lastHoveredRootNode || this.iframe.contentDocument) || tf.querySelectorAll(".\\:hover").forEach((ff => {
          ff.classList.remove(":hover")
        })), this.lastHoveredRootNode = ff.getRootNode();
        let If = ff;
        for (; If;) If.classList && If.classList.add(":hover"), If = If.parentElement
      }
      isUserInteraction(ff) {
        return ff.type === Vn.IncrementalSnapshot && (ff.data.source > jn.Mutation && ff.data.source <= jn.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(hn.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ff, tf) {
        this.warn(`Node with id '${tf}' not found. `, ff)
      }
      warnCanvasMutationFailed(ff, tf) {
        this.warn("Has error on canvas update", tf, "canvas mutation:", ff)
      }
      debugNodeNotFound(ff, tf) {
        this.debug(`Node with id '${tf}' not found. `, ff)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          this.config.logger.warn(ca, ...tf)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          this.config.logger.log(ca, ...tf)
        }
      }
    }
    const {
      addCustomEvent: ua
    } = jE, {
      freezePage: Xa
    } = jE, {
      takeFullSnapshot: oa
    } = jE
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);