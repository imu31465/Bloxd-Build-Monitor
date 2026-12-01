/*! For license information please see 1zrnn8.314.317e714a.chunk.js.LICENSE.txt */
export const id = 314;
export const ids = [314];
export const modules = {
  43504: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => oN,
      d: () => wN,
      h: () => gF
    });
    var Be, fe = Object.defineProperty,
      Ee = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? fe(ee, Me, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Pe
      }) : ee[Me] = Pe)(ee, "symbol" !== typeof Me ? Me + "" : Me, Pe),
      Ne = Object.defineProperty,
      Qe = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? Ne(ee, Me, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Pe
      }) : ee[Me] = Pe)(ee, "symbol" !== typeof Me ? Me + "" : Me, Pe),
      Fe = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(Fe || {});
    const ge = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Ue = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Ke = {},
      ke = {};

    function ie(ee) {
      if (Ke[ee]) return Ke[ee];
      const Me = globalThis[ee],
        Pe = Me.prototype,
        Be = ee in ge ? ge[ee] : void 0,
        fe = Boolean(Be && Be.every((ee => {
          var Me, Be;
          return Boolean(null == (Be = null == (Me = Object.getOwnPropertyDescriptor(Pe, ee)) ? void 0 : Me.get) ? void 0 : Be.toString().includes("[native code]"))
        }))),
        Ee = ee in Ue ? Ue[ee] : void 0,
        Ne = Boolean(Ee && Ee.every((ee => {
          var Me;
          return "function" === typeof Pe[ee] && (null == (Me = Pe[ee]) ? void 0 : Me.toString().includes("[native code]"))
        })));
      if (fe && Ne && !globalThis.Zone) return Ke[ee] = Me.prototype, Me.prototype;
      try {
        const Be = document.createElement("iframe");
        Be.style.display = "none", document.body.appendChild(Be);
        const fe = Be.contentWindow;
        if (!fe) return Me.prototype;
        const Ee = fe[ee].prototype;
        if (!Ee) return Be.remove(), Pe;
        const Ne = navigator.userAgent;
        return Ne.includes("Safari") && !Ne.includes("Chrome") ? (Be.classList.add("rr-block"), Be.setAttribute("__rrwebUntaintedMutationObserver", ""), ke[ee] = () => Be.remove()) : Be.remove(), Ke[ee] = Ee
      } catch {
        return Pe
      }
    }
    const de = {};

    function me(ee, Me, Pe) {
      var Be, fe;
      const Ee = null == (Be = de[ee]) ? void 0 : Be[Pe];
      if (Ee) return Ee.call(Me);
      const Ne = ie(ee),
        Qe = null == (fe = Object.getOwnPropertyDescriptor(Ne, Pe)) ? void 0 : fe.get;
      return Qe ? ((de[ee] || (de[ee] = {}))[Pe] = Qe, Qe.call(Me)) : Me[Pe]
    }
    const Oe = {};

    function Re(ee, Me, Pe) {
      const Be = `${ee}.${String(Pe)}`;
      if (Oe[Be]) return Oe[Be].bind(Me);
      const fe = ie(ee)[Pe];
      return "function" !== typeof fe ? Me[Pe] : (Oe[Be] = fe, fe.bind(Me))
    }
    let ue = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ue = () => (new Date).getTime());
    const Ze = {
      ownerDocument: function(ee) {
        return me("Node", ee, "ownerDocument")
      },
      childNodes: function(ee) {
        return me("Node", ee, "childNodes")
      },
      parentNode: function(ee) {
        return me("Node", ee, "parentNode")
      },
      parentElement: function(ee) {
        return me("Node", ee, "parentElement")
      },
      textContent: function(ee) {
        return me("Node", ee, "textContent")
      },
      firstChild: function(ee) {
        return me("Node", ee, "firstChild")
      },
      lastChild: function(ee) {
        return me("Node", ee, "lastChild")
      },
      nextSibling: function(ee) {
        return me("Node", ee, "nextSibling")
      },
      previousSibling: function(ee) {
        return me("Node", ee, "previousSibling")
      },
      contains: function(ee, Me) {
        return Re("Node", ee, "contains")(Me)
      },
      getRootNode: function(ee) {
        return Re("Node", ee, "getRootNode")()
      },
      host: function(ee) {
        return ee && "host" in ee ? me("ShadowRoot", ee, "host") : null
      },
      styleSheets: function(ee) {
        return ee.styleSheets
      },
      shadowRoot: function(ee) {
        return ee && "shadowRoot" in ee ? me("Element", ee, "shadowRoot") : null
      },
      querySelector: function(ee, Me) {
        return me("Element", ee, "querySelector")(Me)
      },
      querySelectorAll: function(ee, Me) {
        return me("Element", ee, "querySelectorAll")(Me)
      },
      nowTimestamp: ue,
      mutationObserverCtor: function() {
        return [ie("MutationObserver").constructor, ke.MutationObserver ?? (() => {})]
      },
      patch: function(ee, Me, Pe) {
        try {
          if (!(Me in ee)) return () => {};
          const Be = ee[Me],
            fe = Pe(Be);
          return "function" === typeof fe && (fe.prototype = fe.prototype || {}, Object.defineProperties(fe, {
            __rrweb_original__: {
              enumerable: !1,
              value: Be
            }
          })), ee[Me] = fe, () => {
            ee[Me] = Be
          }
        } catch {
          return () => {}
        }
      }
    };

    function Se(ee) {
      return ee.nodeType === ee.ELEMENT_NODE
    }

    function re(ee) {
      const Me = ee && "host" in ee && "mode" in ee && Ze.host(ee) || null;
      return Boolean(Me && "shadowRoot" in Me && Ze.shadowRoot(Me) === ee)
    }

    function Ie(ee) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ee)
    }

    function De(ee) {
      try {
        const Pe = ee.rules || ee.cssRules;
        if (!Pe) return null;
        let Be = ee.href;
        !Be && ee.ownerNode && (Be = ee.ownerNode.baseURI);
        const fe = Array.from(Pe, (ee => be(ee, Be))).join("");
        return (Me = fe).includes(" background-clip: text;") && !Me.includes(" -webkit-background-clip: text;") && (Me = Me.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Me
      } catch (Pe) {
        return null
      }
      var Me
    }

    function be(ee, Me) {
      if (function(ee) {
          return "styleSheet" in ee
        }(ee)) {
        let Me;
        try {
          Me = De(ee.styleSheet) || function(ee) {
            const {
              cssText: Me
            } = ee;
            if (Me.split('"').length < 3) return Me;
            const Pe = ["@import", `url(${JSON.stringify(ee.href)})`];
            return "" === ee.layerName ? Pe.push("layer") : ee.layerName && Pe.push(`layer(${ee.layerName})`), ee.supportsText && Pe.push(`supports(${ee.supportsText})`), ee.media.length && Pe.push(ee.media.mediaText), Pe.join(" ") + ";"
          }(ee)
        } catch (Pe) {
          Me = ee.cssText
        }
        return ee.styleSheet.href ? ye(Me, ee.styleSheet.href) : Me
      } {
        let Pe = ee.cssText;
        return function(ee) {
          return "selectorText" in ee
        }(ee) && ee.selectorText.includes(":") && (Pe = function(ee) {
          const Me = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ee.replace(Me, "$1\\$2")
        }(Pe)), Me ? ye(Pe, Me) : Pe
      }
    }
    class ve {
      constructor() {
        Qe(this, "idNodeMap", new Map), Qe(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Me;
        if (!ee) return -1;
        return (null == (Me = this.getMeta(ee)) ? void 0 : Me.id) ?? -1
      }
      EEe(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Me = this.getId(ee);
        this.idNodeMap.delete(Me), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Me) {
        const Pe = Me.id;
        this.idNodeMap.set(Pe, ee), this.nodeMetaMap.set(ee, Me)
      }
      replace(ee, Me) {
        const Pe = this.EEe(ee);
        if (Pe) {
          const ee = this.nodeMetaMap.get(Pe);
          ee && this.nodeMetaMap.set(Me, ee)
        }
        this.idNodeMap.set(ee, Me)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ne() {
      return new ve
    }

    function Ae(ee) {
      let {
        element: Me,
        maskInputOptions: Pe,
        tagName: Be,
        type: fe,
        value: Ee,
        maskInputFn: Ne
      } = ee, Qe = Ee || "";
      const Fe = fe && ae(fe);
      return (Pe[Be.toLowerCase()] || Fe && Pe[Fe]) && (Qe = Ne ? Ne(Qe, Me) : "*".repeat(Qe.length)), Qe
    }

    function ae(ee) {
      return ee.toLowerCase()
    }
    const oe = "__rrweb_original__";

    function we(ee) {
      const Me = ee.type;
      return ee.hasAttribute("data-rr-is-password") ? "password" : Me ? ae(Me) : null
    }

    function Je(ee, Me) {
      let Pe;
      try {
        Pe = new URL(ee, Me ?? window.location.href)
      } catch (fe) {
        return null
      }
      const Be = Pe.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Be ? void 0 : Be[1]) ?? null
    }
    const Xe = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      le = /^(?:[a-z+]+:)?\/\//i,
      Ge = /^www\..*/i,
      Ve = /^(data:)([^,]*),(.*)/i;

    function ye(ee, Me) {
      return (ee || "").replace(Xe, ((ee, Pe, Be, fe, Ee, Ne) => {
        const Qe = Be || Ee || Ne,
          Fe = Pe || fe || "";
        if (!Qe) return ee;
        if (le.test(Qe) || Ge.test(Qe)) return `url(${Fe}${Qe}${Fe})`;
        if (Ve.test(Qe)) return `url(${Fe}${Qe}${Fe})`;
        if ("/" === Qe[0]) return `url(${Fe}${function(ee){let Me="";return Me=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Me=Me.split("?")[0],Me}(Me)+Qe}${Fe})`;
        const ge = Qe.split("#")[0],
          Ue = Qe.substring(ge.length),
          Ke = Me.split("#")[0].split("/"),
          ke = ge.split("/");
        Ke.pop();
        for (const Me of ke) "." !== Me && (".." === Me ? Ke.pop() : Ke.push(Me));
        return `url(${Fe}${Ke.join("/")}${Ue}${Fe})`
      }))
    }
    const Le = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Ce = new RegExp(`${Le}|\\b(0)px?`, "g"),
      We = new RegExp(Le, "g");

    function Ye(ee) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ee.replace(We, "") : ee.replace(Ce, "$1")
    }

    function Te(ee, Me) {
      return function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = Array.from(Me.childNodes),
          fe = [];
        let Ee = 0;
        if (Be.length > 1 && ee && "string" === typeof ee) {
          let Me = Ye(ee, Pe);
          const Ne = Me.length / ee.length;
          for (let Qe = 1; Qe < Be.length; Qe++)
            if (Be[Qe].textContent && "string" === typeof Be[Qe].textContent) {
              const Fe = Ye(Be[Qe].textContent, Pe),
                ge = 100;
              let Ue = 3;
              for (; Ue < Fe.length && (Fe[Ue].match(/[a-zA-Z0-9]/) || -1 !== Fe.indexOf(Fe.substring(0, Ue), 1)); Ue++);
              for (; Ue < Fe.length; Ue++) {
                let Ke = Fe.substring(0, Ue),
                  ke = Me.split(Ke),
                  ie = -1;
                if (2 === ke.length) ie = ke[0].length;
                else if (ke.length > 2 && "" === ke[0] && "" !== Be[Qe - 1].textContent) ie = Me.indexOf(Ke, 1);
                else if (1 === ke.length) {
                  if (Ke = Ke.substring(0, Ke.length - 1), ke = Me.split(Ke), ke.length <= 1) return fe.push(ee), fe;
                  Ue = ge + 1
                } else Ue === Fe.length - 1 && (ie = Me.indexOf(Ke));
                if (ke.length >= 2 && Ue > ge) {
                  const ee = Be[Qe - 1].textContent;
                  if (ee && "string" === typeof ee) {
                    const Pe = Ye(ee).length;
                    ie = Me.indexOf(Ke, Pe)
                  } - 1 === ie && (ie = ke[0].length)
                }
                if (-1 !== ie) {
                  let Qe = Math.floor(ie / Ne);
                  for (; Qe > 0 && Qe < ee.length;) {
                    if (Ee += 1, Ee > 50 * Be.length) return fe.push(ee), fe;
                    const Fe = Ye(ee.substring(0, Qe), Pe);
                    if (Fe.length === ie) {
                      fe.push(ee.substring(0, Qe)), ee = ee.substring(Qe), Me = Me.substring(ie);
                      break
                    }
                    Fe.length < ie ? Qe += Math.max(1, Math.floor((ie - Fe.length) / Ne)) : Qe -= Math.max(1, Math.floor((Fe.length - ie) * Ne))
                  }
                  break
                }
              }
            }
        }
        return fe.push(ee), fe
      }(ee, Me).join("/* rr_split */")
    }
    let xe = 1;
    const He = new RegExp("[^a-z0-9-_:]");

    function qe() {
      return xe++
    }
    let ze, pe;
    const ce = /^[^ \t\n\r\u000c]+/,
      je = /^[, \t\n\r\u000c]+/;
    const se = new WeakMap;

    function he(ee, Me) {
      return Me && "" !== Me.trim() ? eM(ee, Me) : Me
    }

    function te(ee) {
      return Boolean("svg" === ee.tagName || ee.ownerSVGElement)
    }

    function eM(ee, Me) {
      let Pe = se.get(ee);
      if (Pe || (Pe = ee.createElement("a"), se.set(ee, Pe)), Me) {
        if (Me.startsWith("blob:") || Me.startsWith("data:")) return Me
      } else Me = "";
      return Pe.setAttribute("href", Me), Pe.href
    }

    function MM(ee, Me, Pe, Be) {
      return Be ? "src" === Pe || "href" === Pe && ("use" !== Me || "#" !== Be[0]) || "xlink:href" === Pe && "#" !== Be[0] || "background" === Pe && ["table", "td", "th"].includes(Me) ? he(ee, Be) : "srcset" === Pe ? function(ee, Me) {
        if ("" === Me.trim()) return Me;
        let Pe = 0;

        function Be(ee) {
          let Be;
          const fe = ee.exec(Me.substring(Pe));
          return fe ? (Be = fe[0], Pe += Be.length, Be) : ""
        }
        const fe = [];
        for (; Be(je), !(Pe >= Me.length);) {
          let Ee = Be(ce);
          if ("," === Ee.slice(-1)) Ee = he(ee, Ee.substring(0, Ee.length - 1)), fe.push(Ee);
          else {
            let Be = "";
            Ee = he(ee, Ee);
            let Ne = !1;
            for (;;) {
              const ee = Me.charAt(Pe);
              if ("" === ee) {
                fe.push((Ee + Be).trim());
                break
              }
              if (Ne) ")" === ee && (Ne = !1);
              else {
                if ("," === ee) {
                  Pe += 1, fe.push((Ee + Be).trim());
                  break
                }
                "(" === ee && (Ne = !0)
              }
              Be += ee, Pe += 1
            }
          }
        }
        return fe.join(", ")
      }(ee, Be) : "style" === Pe ? ye(Be, eM(ee)) : "object" === Me && "data" === Pe ? he(ee, Be) : Be : Be
    }

    function PM(ee, Me, Pe) {
      return ["video", "audio"].includes(ee) && "autoplay" === ae(Me)
    }

    function BM(ee, Me, Pe) {
      if (!ee) return !1;
      if (ee.nodeType !== ee.ELEMENT_NODE) return !!Pe && BM(Ze.parentNode(ee), Me, Pe);
      for (let Be = ee.classList.length; Be--;) {
        const Pe = ee.classList[Be];
        if (Me.test(Pe)) return !0
      }
      return !!Pe && BM(Ze.parentNode(ee), Me, Pe)
    }

    function fM(ee, Me, Pe, Be) {
      let fe;
      if (Se(ee)) {
        if (fe = ee, !Ze.childNodes(fe).length) return !1
      } else {
        if (null === Ze.parentElement(ee)) return !1;
        fe = Ze.parentElement(ee)
      }
      try {
        if ("string" === typeof Me) {
          if (Be) {
            if (fe.closest(`.${Me}`)) return !0
          } else if (fe.classList.contains(Me)) return !0
        } else if (BM(fe, Me, Be)) return !0;
        if (Pe)
          if (Be) {
            if (fe.closest(Pe)) return !0
          } else if (fe.matches(Pe)) return !0
      } catch (Ee) {}
      return !1
    }

    function EM(ee, Me) {
      const {
        doc: Pe,
        mirror: Be,
        blockClass: fe,
        blockSelector: Ee,
        needsMask: Ne,
        inlineStylesheet: Qe,
        maskInputOptions: ge = {},
        maskTextFn: Ue,
        maskInputFn: Ke,
        dataURLOptions: ke = {},
        inlineImages: ie,
        recordCanvas: de,
        keepIframeSrcFn: me,
        newlyAddedElement: Oe = !1,
        cssCaptured: Re = !1
      } = Me, ue = function(ee, Me) {
        if (!Me.hasNode(ee)) return;
        const Pe = Me.getId(ee);
        return 1 === Pe ? void 0 : Pe
      }(Pe, Be);
      switch (ee.nodeType) {
        case ee.DOCUMENT_NODE:
          return "CSS1Compat" !== ee.compatMode ? {
            type: Fe.Document,
            childNodes: [],
            compatMode: ee.compatMode
          } : {
            type: Fe.Document,
            childNodes: []
          };
        case ee.DOCUMENT_TYPE_NODE:
          return {
            type: Fe.DocumentType, name: ee.name, publicId: ee.publicId, systemId: ee.systemId, rootId: ue
          };
        case ee.ELEMENT_NODE:
          return function(ee, Me) {
            const {
              doc: Pe,
              blockClass: Be,
              blockSelector: fe,
              inlineStylesheet: Ee,
              maskInputOptions: Ne = {},
              maskInputFn: Qe,
              dataURLOptions: ge = {},
              inlineImages: Ue,
              recordCanvas: Ke,
              keepIframeSrcFn: ke,
              newlyAddedElement: ie = !1,
              rootId: de
            } = Me, me = function(ee, Me, Pe) {
              try {
                if ("string" === typeof Me) {
                  if (ee.classList.contains(Me)) return !0
                } else
                  for (let Pe = ee.classList.length; Pe--;) {
                    const Be = ee.classList[Pe];
                    if (Me.test(Be)) return !0
                  }
                if (Pe) return ee.matches(Pe)
              } catch (Be) {}
              return !1
            }(ee, Be, fe), Oe = function(ee) {
              if (ee instanceof HTMLFormElement) return "form";
              const Me = ae(ee.tagName);
              return He.test(Me) ? "div" : Me
            }(ee);
            let Re = {};
            const ue = ee.attributes.length;
            for (let Fe = 0; Fe < ue; Fe++) {
              const Me = ee.attributes[Fe];
              PM(Oe, Me.name, Me.value) || (Re[Me.name] = MM(Pe, Oe, ae(Me.name), Me.value))
            }
            if ("link" === Oe && Ee) {
              const Me = Array.from(Pe.styleSheets).find((Me => Me.href === ee.href));
              let Be = null;
              Me && (Be = De(Me)), Be && (delete Re.rel, delete Re.href, Re._cssText = Be)
            }
            if ("style" === Oe && ee.sheet) {
              let Me = De(ee.sheet);
              Me && (ee.childNodes.length > 1 && (Me = Te(Me, ee)), Re._cssText = Me)
            }
            if (["input", "textarea", "select"].includes(Oe)) {
              const Me = ee.value,
                Pe = ee.checked;
              "radio" !== Re.type && "checkbox" !== Re.type && "submit" !== Re.type && "button" !== Re.type && Me ? Re.value = Ae({
                element: ee,
                type: we(ee),
                tagName: Oe,
                value: Me,
                maskInputOptions: Ne,
                maskInputFn: Qe
              }) : Pe && (Re.checked = Pe)
            }
            "option" === Oe && (ee.selected && !Ne.select ? Re.selected = !0 : delete Re.selected);
            "dialog" === Oe && ee.open && (Re.rr_open_mode = ee.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Oe && Ke)
              if ("2d" === ee.__context)(function(ee) {
                const Me = ee.getContext("2d");
                if (!Me) return !0;
                for (let Pe = 0; Pe < ee.width; Pe += 50)
                  for (let Be = 0; Be < ee.height; Be += 50) {
                    const fe = Me.getImageData,
                      Ee = oe in fe ? fe[oe] : fe;
                    if (new Uint32Array(Ee.call(Me, Pe, Be, Math.min(50, ee.width - Pe), Math.min(50, ee.height - Be)).data.buffer).some((ee => 0 !== ee))) return !1
                  }
                return !0
              })(ee) || (Re.rr_dataURL = ee.toDataURL(ge.type, ge.quality));
              else if (!("__context" in ee)) {
              const Me = ee.toDataURL(ge.type, ge.quality),
                Be = Pe.createElement("canvas");
              Be.width = ee.width, Be.height = ee.height;
              Me !== Be.toDataURL(ge.type, ge.quality) && (Re.rr_dataURL = Me)
            }
            if ("img" === Oe && Ue) {
              ze || (ze = Pe.createElement("canvas"), pe = ze.getContext("2d"));
              const Me = ee,
                Be = Me.currentSrc || Me.getAttribute("src") || "<unknown-src>",
                fe = Me.crossOrigin,
                Ee = () => {
                  Me.removeEventListener("load", Ee);
                  try {
                    ze.width = Me.naturalWidth, ze.height = Me.naturalHeight, pe.drawImage(Me, 0, 0), Re.rr_dataURL = ze.toDataURL(ge.type, ge.quality)
                  } catch (ee) {
                    if ("anonymous" !== Me.crossOrigin) return Me.crossOrigin = "anonymous", void(Me.complete && 0 !== Me.naturalWidth ? Ee() : Me.addEventListener("load", Ee));
                    console.warn(`Cannot inline img src=${Be}! Error: ${ee}`)
                  }
                  "anonymous" === Me.crossOrigin && (fe ? Re.crossOrigin = fe : Me.removeAttribute("crossorigin"))
                };
              Me.complete && 0 !== Me.naturalWidth ? Ee() : Me.addEventListener("load", Ee)
            }
            if (["audio", "video"].includes(Oe)) {
              const Me = Re;
              Me.rr_mediaState = ee.paused ? "paused" : "played", Me.rr_mediaCurrentTime = ee.currentTime, Me.rr_mediaPlaybackRate = ee.playbackRate, Me.rr_mediaMuted = ee.muted, Me.rr_mediaLoop = ee.loop, Me.rr_mediaVolume = ee.volume
            }
            ie || (ee.scrollLeft && (Re.rr_scrollLeft = ee.scrollLeft), ee.scrollTop && (Re.rr_scrollTop = ee.scrollTop));
            if (me) {
              const {
                width: Me,
                height: Pe
              } = ee.getBoundingClientRect();
              Re = {
                class: Re.class,
                rr_width: `${Me}px`,
                rr_height: `${Pe}px`
              }
            }
            "iframe" !== Oe || ke(Re.src) || (ee.contentDocument || (Re.rr_src = Re.src), delete Re.src);
            let Ze;
            try {
              customElements.get(Oe) && (Ze = !0)
            } catch (Se) {}
            return {
              type: Fe.Element,
              tagName: Oe,
              attributes: Re,
              childNodes: [],
              isSVG: te(ee) || void 0,
              needBlock: me,
              rootId: de,
              isCustom: Ze
            }
          }(ee, {
            doc: Pe,
            blockClass: fe,
            blockSelector: Ee,
            inlineStylesheet: Qe,
            maskInputOptions: ge,
            maskInputFn: Ke,
            dataURLOptions: ke,
            inlineImages: ie,
            recordCanvas: de,
            keepIframeSrcFn: me,
            newlyAddedElement: Oe,
            rootId: ue
          });
        case ee.TEXT_NODE:
          return function(ee, Me) {
            const {
              needsMask: Pe,
              maskTextFn: Be,
              rootId: fe,
              cssCaptured: Ee
            } = Me, Ne = Ze.parentNode(ee), Qe = Ne && Ne.tagName;
            let ge = "";
            const Ue = "STYLE" === Qe || void 0,
              Ke = "SCRIPT" === Qe || void 0;
            Ke ? ge = "SCRIPT_PLACEHOLDER" : Ee || (ge = Ze.textContent(ee), Ue && ge && (ge = ye(ge, eM(Me.doc))));
            !Ue && !Ke && ge && Pe && (ge = Be ? Be(ge, Ze.parentElement(ee)) : ge.replace(/[\S]/g, "*"));
            return {
              type: Fe.Text,
              textContent: ge || "",
              rootId: fe
            }
          }(ee, {
            doc: Pe,
            needsMask: Ne,
            maskTextFn: Ue,
            rootId: ue,
            cssCaptured: Re
          });
        case ee.CDATA_SECTION_NODE:
          return {
            type: Fe.CDATA, textContent: "", rootId: ue
          };
        case ee.COMMENT_NODE:
          return {
            type: Fe.Comment, textContent: Ze.textContent(ee) || "", rootId: ue
          };
        default:
          return !1
      }
    }

    function NM(ee) {
      return void 0 === ee || null === ee ? "" : ee.toLowerCase()
    }

    function QM(ee) {
      return !0 === ee || "all" === ee ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === ee,
        headMetaDescKeywords: "all" === ee,
        headTitleMutations: "all" === ee
      } : ee || {}
    }

    function FM(ee, Me) {
      const {
        doc: Pe,
        mirror: Be,
        blockClass: fe,
        blockSelector: Ee,
        maskTextClass: Ne,
        maskTextSelector: Qe,
        skipChild: ge = !1,
        inlineStylesheet: Ue = !0,
        maskInputOptions: Ke = {},
        maskTextFn: ke,
        maskInputFn: ie,
        slimDOMOptions: de,
        dataURLOptions: me = {},
        inlineImages: Oe = !1,
        recordCanvas: Re = !1,
        onSerialize: ue,
        onIframeLoad: De,
        iframeLoadTimeout: be = 5e3,
        onStylesheetLoad: ve,
        stylesheetLoadTimeout: ne = 5e3,
        keepIframeSrcFn: Ae = () => !1,
        newlyAddedElement: ae = !1,
        cssCaptured: oe = !1
      } = Me;
      let {
        needsMask: we
      } = Me, {
        preserveWhiteSpace: Xe = !0
      } = Me;
      if (!we) {
        we = fM(ee, Ne, Qe, void 0 === we)
      }
      const le = EM(ee, {
        doc: Pe,
        mirror: Be,
        blockClass: fe,
        blockSelector: Ee,
        needsMask: we,
        inlineStylesheet: Ue,
        maskInputOptions: Ke,
        maskTextFn: ke,
        maskInputFn: ie,
        dataURLOptions: me,
        inlineImages: Oe,
        recordCanvas: Re,
        keepIframeSrcFn: Ae,
        newlyAddedElement: ae,
        cssCaptured: oe
      });
      if (!le) return console.warn(ee, "not serialized"), null;
      let Ge;
      Ge = Be.hasNode(ee) ? Be.getId(ee) : function(ee, Me) {
        if (Me.comment && ee.type === Fe.Comment) return !0;
        if (ee.type === Fe.Element) {
          if (Me.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" === typeof ee.attributes.href && "js" === Je(ee.attributes.href))) return !0;
          if (Me.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (NM(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === NM(ee.attributes.name) || "icon" === NM(ee.attributes.rel) || "apple-touch-icon" === NM(ee.attributes.rel) || "shortcut icon" === NM(ee.attributes.rel)))) return !0;
          if ("meta" === ee.tagName) {
            if (Me.headMetaDescKeywords && NM(ee.attributes.name).match(/^description|keywords$/)) return !0;
            if (Me.headMetaSocial && (NM(ee.attributes.property).match(/^(og|twitter|fb):/) || NM(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === NM(ee.attributes.name))) return !0;
            if (Me.headMetaRobots && ("robots" === NM(ee.attributes.name) || "googlebot" === NM(ee.attributes.name) || "bingbot" === NM(ee.attributes.name))) return !0;
            if (Me.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
            if (Me.headMetaAuthorship && ("author" === NM(ee.attributes.name) || "generator" === NM(ee.attributes.name) || "framework" === NM(ee.attributes.name) || "publisher" === NM(ee.attributes.name) || "progid" === NM(ee.attributes.name) || NM(ee.attributes.property).match(/^article:/) || NM(ee.attributes.property).match(/^product:/))) return !0;
            if (Me.headMetaVerification && ("google-site-verification" === NM(ee.attributes.name) || "yandex-verification" === NM(ee.attributes.name) || "csrf-token" === NM(ee.attributes.name) || "p:domain_verify" === NM(ee.attributes.name) || "verify-v1" === NM(ee.attributes.name) || "verification" === NM(ee.attributes.name) || "shopify-checkout-api-token" === NM(ee.attributes.name))) return !0
          }
        }
        return !1
      }(le, de) || !Xe && le.type === Fe.Text && !le.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : qe();
      const Ve = Object.assign(le, {
        id: Ge
      });
      if (Be.add(ee, Ve), -2 === Ge) return null;
      ue && ue(ee);
      let ye = !ge;
      if (Ve.type === Fe.Element) {
        ye = ye && !Ve.needBlock, delete Ve.needBlock;
        const Me = Ze.shadowRoot(ee);
        Me && Ie(Me) && (Ve.isShadowHost = !0)
      }
      if ((Ve.type === Fe.Document || Ve.type === Fe.Element) && ye) {
        de.headWhitespace && Ve.type === Fe.Element && "head" === Ve.tagName && (Xe = !1);
        const Me = {
          doc: Pe,
          mirror: Be,
          blockClass: fe,
          blockSelector: Ee,
          needsMask: we,
          maskTextClass: Ne,
          maskTextSelector: Qe,
          skipChild: ge,
          inlineStylesheet: Ue,
          maskInputOptions: Ke,
          maskTextFn: ke,
          maskInputFn: ie,
          slimDOMOptions: de,
          dataURLOptions: me,
          inlineImages: Oe,
          recordCanvas: Re,
          preserveWhiteSpace: Xe,
          onSerialize: ue,
          onIframeLoad: De,
          iframeLoadTimeout: be,
          onStylesheetLoad: ve,
          stylesheetLoadTimeout: ne,
          keepIframeSrcFn: Ae,
          cssCaptured: !1
        };
        if (Ve.type === Fe.Element && "textarea" === Ve.tagName && void 0 !== Ve.attributes.value);
        else {
          Ve.type === Fe.Element && void 0 !== Ve.attributes._cssText && "string" === typeof Ve.attributes._cssText && (Me.cssCaptured = !0);
          for (const Pe of Array.from(Ze.childNodes(ee))) {
            const ee = FM(Pe, Me);
            ee && Ve.childNodes.push(ee)
          }
        }
        let re = null;
        if (Se(ee) && (re = Ze.shadowRoot(ee)))
          for (const ee of Array.from(Ze.childNodes(re))) {
            const Pe = FM(ee, Me);
            Pe && (Ie(re) && (Pe.isShadow = !0), Ve.childNodes.push(Pe))
          }
      }
      const Le = Ze.parentNode(ee);
      return Le && re(Le) && Ie(Le) && (Ve.isShadow = !0), Ve.type === Fe.Element && "iframe" === Ve.tagName && function(ee, Me, Pe) {
        const Be = ee.contentWindow;
        if (!Be) return;
        let fe, Ee = !1;
        try {
          fe = Be.document.readyState
        } catch (Qe) {
          return
        }
        if ("complete" !== fe) {
          const Be = setTimeout((() => {
            Ee || (Me(), Ee = !0)
          }), Pe);
          return void ee.addEventListener("load", (() => {
            clearTimeout(Be), Ee = !0, Me()
          }))
        }
        const Ne = "about:blank";
        if (Be.location.href !== Ne || ee.src === Ne || "" === ee.src) return setTimeout(Me, 0), ee.addEventListener("load", Me);
        ee.addEventListener("load", Me)
      }(ee, (() => {
        const Me = ee.contentDocument;
        if (Me && De) {
          const Pe = FM(Me, {
            doc: Me,
            mirror: Be,
            blockClass: fe,
            blockSelector: Ee,
            needsMask: we,
            maskTextClass: Ne,
            maskTextSelector: Qe,
            skipChild: !1,
            inlineStylesheet: Ue,
            maskInputOptions: Ke,
            maskTextFn: ke,
            maskInputFn: ie,
            slimDOMOptions: de,
            dataURLOptions: me,
            inlineImages: Oe,
            recordCanvas: Re,
            preserveWhiteSpace: Xe,
            onSerialize: ue,
            onIframeLoad: De,
            iframeLoadTimeout: be,
            onStylesheetLoad: ve,
            stylesheetLoadTimeout: ne,
            keepIframeSrcFn: Ae
          });
          Pe && De(ee, Pe)
        }
      }), be), Ve.type === Fe.Element && "link" === Ve.tagName && "string" === typeof Ve.attributes.rel && ("stylesheet" === Ve.attributes.rel || "preload" === Ve.attributes.rel && "string" === typeof Ve.attributes.href && "css" === Je(Ve.attributes.href)) && function(ee, Me, Pe) {
        let Be, fe = !1;
        try {
          Be = ee.sheet
        } catch (Ne) {
          return
        }
        if (Be) return;
        const Ee = setTimeout((() => {
          fe || (Me(), fe = !0)
        }), Pe);
        ee.addEventListener("load", (() => {
          clearTimeout(Ee), fe = !0, Me()
        }))
      }(ee, (() => {
        if (ve) {
          const Me = FM(ee, {
            doc: Pe,
            mirror: Be,
            blockClass: fe,
            blockSelector: Ee,
            needsMask: we,
            maskTextClass: Ne,
            maskTextSelector: Qe,
            skipChild: !1,
            inlineStylesheet: Ue,
            maskInputOptions: Ke,
            maskTextFn: ke,
            maskInputFn: ie,
            slimDOMOptions: de,
            dataURLOptions: me,
            inlineImages: Oe,
            recordCanvas: Re,
            preserveWhiteSpace: Xe,
            onSerialize: ue,
            onIframeLoad: De,
            iframeLoadTimeout: be,
            onStylesheetLoad: ve,
            stylesheetLoadTimeout: ne,
            keepIframeSrcFn: Ae
          });
          Me && ve(ee, Me)
        }
      }), ne), Ve
    }
    const gM = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      UM = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ee) {
            ee.params.match(gM) && (ee.params = ee.params.replace(gM, "$1-$2"))
          }
        })
      },
      KM = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ee = [];
          return {
            Rule: function(Me) {
              -1 === ee.indexOf(Me) && (ee.push(Me), Me.selectors.forEach((function(ee) {
                ee.includes(":hover") && (Me.selector += ",\n" + ee.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function kM(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }

    function iM(ee) {
      if (ee.__esModule) return ee;
      var Me = ee.default;
      if ("function" == typeof Me) {
        var Pe = function ee() {
          return this instanceof ee ? Reflect.construct(Me, arguments, this.constructor) : Me.apply(this, arguments)
        };
        Pe.prototype = Me.prototype
      } else Pe = {};
      return Object.defineProperty(Pe, "__esModule", {
        value: !0
      }), Object.keys(ee).forEach((function(Me) {
        var Be = Object.getOwnPropertyDescriptor(ee, Me);
        Object.defineProperty(Pe, Me, Be.get ? Be : {
          enumerable: !0,
          get: function() {
            return ee[Me]
          }
        })
      })), Pe
    }
    var dM, mM = {
      exports: {}
    };

    function OM() {
      if (dM) return mM.exports;
      dM = 1;
      var ee = String,
        Me = function() {
          return {
            isColorSupported: !1,
            reset: ee,
            bold: ee,
            dim: ee,
            italic: ee,
            underline: ee,
            inverse: ee,
            hidden: ee,
            strikethrough: ee,
            black: ee,
            red: ee,
            green: ee,
            yellow: ee,
            blue: ee,
            magenta: ee,
            cyan: ee,
            white: ee,
            gray: ee,
            bgBlack: ee,
            bgRed: ee,
            bgGreen: ee,
            bgYellow: ee,
            bgBlue: ee,
            bgMagenta: ee,
            bgCyan: ee,
            bgWhite: ee
          }
        };
      return mM.exports = Me(), mM.exports.createColors = Me, mM.exports
    }
    const RM = iM(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var uM, ZM;

    function SM() {
      if (ZM) return uM;
      ZM = 1;
      let ee = OM(),
        Me = RM;
      class Pe extends Error {
        constructor(ee, Me, Be, fe, Ee, Ne) {
          super(ee), this.name = "CssSyntaxError", this.reason = ee, Ee && (this.file = Ee), fe && (this.source = fe), Ne && (this.plugin = Ne), "undefined" !== typeof Me && "undefined" !== typeof Be && ("number" === typeof Me ? (this.line = Me, this.column = Be) : (this.line = Me.line, this.column = Me.column, this.endLine = Be.line, this.endColumn = Be.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Pe)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Pe) {
          if (!this.source) return "";
          let Be = this.source;
          null == Pe && (Pe = ee.isColorSupported), Me && Pe && (Be = Me(Be));
          let fe, Ee, Ne = Be.split(/\r?\n/),
            Qe = Math.max(this.line - 3, 0),
            Fe = Math.min(this.line + 2, Ne.length),
            ge = String(Fe).length;
          if (Pe) {
            let {
              bold: Me,
              gray: Pe,
              red: Be
            } = ee.createColors(!0);
            fe = ee => Me(Be(ee)), Ee = ee => Pe(ee)
          } else fe = Ee = ee => ee;
          return Ne.slice(Qe, Fe).map(((ee, Me) => {
            let Pe = Qe + 1 + Me,
              Be = " " + (" " + Pe).slice(-ge) + " | ";
            if (Pe === this.line) {
              let Me = Ee(Be.replace(/\d/g, " ")) + ee.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return fe(">") + Ee(Be) + ee + "\n " + Me + fe("^")
            }
            return " " + Ee(Be) + ee
          })).join("\n")
        }
        toString() {
          let ee = this.showSourceCode();
          return ee && (ee = "\n\n" + ee + "\n"), this.name + ": " + this.message + ee
        }
      }
      return uM = Pe, Pe.default = Pe, uM
    }
    var rM, IM, DM, bM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, WM, YM, TM, xM, HM, qM, zM, pM, cM, jM, sM, hM, tM, eP, MP, PP, BP, fP, EP, NP, QP, FP, gP, UP, KP, kP, iP, dP, mP, OP, RP, uP, ZP, SP, rP, IP = {};

    function DP() {
      return rM || (rM = 1, IP.isClean = Symbol("isClean"), IP.my = Symbol("my")), IP
    }

    function bP() {
      if (DM) return IM;
      DM = 1;
      const ee = {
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
      class Me {
        constructor(ee) {
          this.builder = ee
        }
        atrule(ee, Me) {
          let Pe = "@" + ee.name,
            Be = ee.params ? this.rawValue(ee, "params") : "";
          if ("undefined" !== typeof ee.raws.afterName ? Pe += ee.raws.afterName : Be && (Pe += " "), ee.nodes) this.block(ee, Pe + Be);
          else {
            let fe = (ee.raws.between || "") + (Me ? ";" : "");
            this.builder(Pe + Be + fe, ee)
          }
        }
        beforeAfter(ee, Me) {
          let Pe;
          Pe = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Me ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
          let Be = ee.parent,
            fe = 0;
          for (; Be && "root" !== Be.type;) fe += 1, Be = Be.parent;
          if (Pe.includes("\n")) {
            let Me = this.raw(ee, null, "indent");
            if (Me.length)
              for (let ee = 0; ee < fe; ee++) Pe += Me
          }
          return Pe
        }
        block(ee, Me) {
          let Pe, Be = this.raw(ee, "between", "beforeOpen");
          this.builder(Me + Be + "{", ee, "start"), ee.nodes && ee.nodes.length ? (this.body(ee), Pe = this.raw(ee, "after")) : Pe = this.raw(ee, "after", "emptyBody"), Pe && this.builder(Pe), this.builder("}", ee, "end")
        }
        body(ee) {
          let Me = ee.nodes.length - 1;
          for (; Me > 0 && "comment" === ee.nodes[Me].type;) Me -= 1;
          let Pe = this.raw(ee, "semicolon");
          for (let Be = 0; Be < ee.nodes.length; Be++) {
            let fe = ee.nodes[Be],
              Ee = this.raw(fe, "before");
            Ee && this.builder(Ee), this.stringify(fe, Me !== Be || Pe)
          }
        }
        comment(ee) {
          let Me = this.raw(ee, "left", "commentLeft"),
            Pe = this.raw(ee, "right", "commentRight");
          this.builder("/*" + Me + ee.text + Pe + "*/", ee)
        }
        decl(ee, Me) {
          let Pe = this.raw(ee, "between", "colon"),
            Be = ee.prop + Pe + this.rawValue(ee, "value");
          ee.important && (Be += ee.raws.important || " !important"), Me && (Be += ";"), this.builder(Be, ee)
        }
        document(ee) {
          this.body(ee)
        }
        raw(Me, Pe, Be) {
          let fe;
          if (Be || (Be = Pe), Pe && (fe = Me.raws[Pe], "undefined" !== typeof fe)) return fe;
          let Ee = Me.parent;
          if ("before" === Be) {
            if (!Ee || "root" === Ee.type && Ee.first === Me) return "";
            if (Ee && "document" === Ee.type) return ""
          }
          if (!Ee) return ee[Be];
          let Ne = Me.root();
          if (Ne.rawCache || (Ne.rawCache = {}), "undefined" !== typeof Ne.rawCache[Be]) return Ne.rawCache[Be];
          if ("before" === Be || "after" === Be) return this.beforeAfter(Me, Be);
          {
            let ee = "raw" + ((Qe = Be)[0].toUpperCase() + Qe.slice(1));
            this[ee] ? fe = this[ee](Ne, Me) : Ne.walk((ee => {
              if (fe = ee.raws[Pe], "undefined" !== typeof fe) return !1
            }))
          }
          var Qe;
          return "undefined" === typeof fe && (fe = ee[Be]), Ne.rawCache[Be] = fe, fe
        }
        rawBeforeClose(ee) {
          let Me;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Me = ee.raws.after, Me.includes("\n") && (Me = Me.replace(/[^\n]+$/, "")), !1
          })), Me && (Me = Me.replace(/\S/g, "")), Me
        }
        rawBeforeComment(ee, Me) {
          let Pe;
          return ee.walkComments((ee => {
            if ("undefined" !== typeof ee.raws.before) return Pe = ee.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Pe ? Pe = this.raw(Me, null, "beforeDecl") : Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawBeforeDecl(ee, Me) {
          let Pe;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.before) return Pe = ee.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Pe ? Pe = this.raw(Me, null, "beforeRule") : Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawBeforeOpen(ee) {
          let Me;
          return ee.walk((ee => {
            if ("decl" !== ee.type && (Me = ee.raws.between, "undefined" !== typeof Me)) return !1
          })), Me
        }
        rawBeforeRule(ee) {
          let Me;
          return ee.walk((Pe => {
            if (Pe.nodes && (Pe.parent !== ee || ee.first !== Pe) && "undefined" !== typeof Pe.raws.before) return Me = Pe.raws.before, Me.includes("\n") && (Me = Me.replace(/[^\n]+$/, "")), !1
          })), Me && (Me = Me.replace(/\S/g, "")), Me
        }
        rawColon(ee) {
          let Me;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.between) return Me = ee.raws.between.replace(/[^\s:]/g, ""), !1
          })), Me
        }
        rawEmptyBody(ee) {
          let Me;
          return ee.walk((ee => {
            if (ee.nodes && 0 === ee.nodes.length && (Me = ee.raws.after, "undefined" !== typeof Me)) return !1
          })), Me
        }
        rawIndent(ee) {
          if (ee.raws.indent) return ee.raws.indent;
          let Me;
          return ee.walk((Pe => {
            let Be = Pe.parent;
            if (Be && Be !== ee && Be.parent && Be.parent === ee && "undefined" !== typeof Pe.raws.before) {
              let ee = Pe.raws.before.split("\n");
              return Me = ee[ee.length - 1], Me = Me.replace(/\S/g, ""), !1
            }
          })), Me
        }
        rawSemicolon(ee) {
          let Me;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Me = ee.raws.semicolon, "undefined" !== typeof Me)) return !1
          })), Me
        }
        rawValue(ee, Me) {
          let Pe = ee[Me],
            Be = ee.raws[Me];
          return Be && Be.value === Pe ? Be.raw : Pe
        }
        root(ee) {
          this.body(ee), ee.raws.after && this.builder(ee.raws.after)
        }
        rule(ee) {
          this.block(ee, this.rawValue(ee, "selector")), ee.raws.ownSemicolon && this.builder(ee.raws.ownSemicolon, ee, "end")
        }
        stringify(ee, Me) {
          if (!this[ee.type]) throw new Error("Unknown AST node type " + ee.type + ". Maybe you need to change PostCSS stringifier.");
          this[ee.type](ee, Me)
        }
      }
      return IM = Me, Me.default = Me, IM
    }

    function vP() {
      if (vM) return bM;
      vM = 1;
      let ee = bP();

      function Me(Me, Pe) {
        new ee(Pe).stringify(Me)
      }
      return bM = Me, Me.default = Me, bM
    }

    function nP() {
      if (AM) return nM;
      AM = 1;
      let {
        isClean: ee,
        my: Me
      } = DP(), Pe = SM(), Be = bP(), fe = vP();

      function Ee(ee, Me) {
        let Pe = new ee.constructor;
        for (let Be in ee) {
          if (!Object.prototype.hasOwnProperty.call(ee, Be)) continue;
          if ("proxyCache" === Be) continue;
          let fe = ee[Be],
            Ne = typeof fe;
          "parent" === Be && "object" === Ne ? Me && (Pe[Be] = Me) : "source" === Be ? Pe[Be] = fe : Array.isArray(fe) ? Pe[Be] = fe.map((ee => Ee(ee, Pe))) : ("object" === Ne && null !== fe && (fe = Ee(fe)), Pe[Be] = fe)
        }
        return Pe
      }
      class Ne {
        constructor() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ee] = !1, this[Me] = !0;
          for (let ee in Pe)
            if ("nodes" === ee) {
              this.nodes = [];
              for (let Me of Pe[ee]) "function" === typeof Me.clone ? this.append(Me.clone()) : this.append(Me)
            } else this[ee] = Pe[ee]
        }
        addToError(ee) {
          if (ee.postcssNode = this, ee.stack && this.source && /\n\s{4}at /.test(ee.stack)) {
            let Me = this.source;
            ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Me.input.from}:${Me.start.line}:${Me.start.column}$&`)
          }
          return ee
        }
        after(ee) {
          return this.parent.insertAfter(this, ee), this
        }
        assign() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Me in ee) this[Me] = ee[Me];
          return this
        }
        before(ee) {
          return this.parent.insertBefore(this, ee), this
        }
        cleanRaws(ee) {
          delete this.raws.before, delete this.raws.after, ee || delete this.raws.between
        }
        clone() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Me = Ee(this);
          for (let Pe in ee) Me[Pe] = ee[Pe];
          return Me
        }
        cloneAfter() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Me = this.clone(ee);
          return this.parent.insertAfter(this, Me), Me
        }
        cloneBefore() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Me = this.clone(ee);
          return this.parent.insertBefore(this, Me), Me
        }
        error(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Pe,
              start: Be
            } = this.rangeBy(Me);
            return this.source.input.error(ee, {
              column: Be.column,
              line: Be.line
            }, {
              column: Pe.column,
              line: Pe.line
            }, Me)
          }
          return new Pe(ee)
        }
        getProxyProcessor() {
          return {
            get: (ee, Me) => "proxyOf" === Me ? ee : "root" === Me ? () => ee.root().toProxy() : ee[Me],
            set: (ee, Me, Pe) => (ee[Me] === Pe || (ee[Me] = Pe, "prop" !== Me && "value" !== Me && "name" !== Me && "params" !== Me && "important" !== Me && "text" !== Me || ee.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ee]) {
            this[ee] = !1;
            let Me = this;
            for (; Me = Me.parent;) Me[ee] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee + 1]
        }
        positionBy(ee, Me) {
          let Pe = this.source.start;
          if (ee.index) Pe = this.positionInside(ee.index, Me);
          else if (ee.word) {
            let Be = (Me = this.toString()).indexOf(ee.word); - 1 !== Be && (Pe = this.positionInside(Be, Me))
          }
          return Pe
        }
        positionInside(ee, Me) {
          let Pe = Me || this.toString(),
            Be = this.source.start.column,
            fe = this.source.start.line;
          for (let Ee = 0; Ee < ee; Ee++) "\n" === Pe[Ee] ? (Be = 1, fe += 1) : Be += 1;
          return {
            column: Be,
            line: fe
          }
        }
        prev() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee - 1]
        }
        rangeBy(ee) {
          let Me = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Pe = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Me.column + 1,
              line: Me.line
            };
          if (ee.word) {
            let Be = this.toString(),
              fe = Be.indexOf(ee.word); - 1 !== fe && (Me = this.positionInside(fe, Be), Pe = this.positionInside(fe + ee.word.length, Be))
          } else ee.start ? Me = {
            column: ee.start.column,
            line: ee.start.line
          } : ee.index && (Me = this.positionInside(ee.index)), ee.end ? Pe = {
            column: ee.end.column,
            line: ee.end.line
          } : "number" === typeof ee.endIndex ? Pe = this.positionInside(ee.endIndex) : ee.index && (Pe = this.positionInside(ee.index + 1));
          return (Pe.line < Me.line || Pe.line === Me.line && Pe.column <= Me.column) && (Pe = {
            column: Me.column + 1,
            line: Me.line
          }), {
            end: Pe,
            start: Me
          }
        }
        raw(ee, Me) {
          return (new Be).raw(this, ee, Me)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Be = this,
              fe = !1;
            for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
            for (let ee of Me) ee === this ? fe = !0 : fe ? (this.parent.insertAfter(Be, ee), Be = ee) : this.parent.insertBefore(Be, ee);
            fe || this.remove()
          }
          return this
        }
        root() {
          let ee = this;
          for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
          return ee
        }
        toJSON(ee, Me) {
          let Pe = {},
            Be = null == Me;
          Me = Me || new Map;
          let fe = 0;
          for (let Ee in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ee)) continue;
            if ("parent" === Ee || "proxyCache" === Ee) continue;
            let ee = this[Ee];
            if (Array.isArray(ee)) Pe[Ee] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Me) : ee));
            else if ("object" === typeof ee && ee.toJSON) Pe[Ee] = ee.toJSON(null, Me);
            else if ("source" === Ee) {
              let Be = Me.get(ee.input);
              null == Be && (Be = fe, Me.set(ee.input, fe), fe++), Pe[Ee] = {
                end: ee.end,
                inputId: Be,
                start: ee.start
              }
            } else Pe[Ee] = ee
          }
          return Be && (Pe.inputs = [...Me.keys()].map((ee => ee.toJSON()))), Pe
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe;
          ee.stringify && (ee = ee.stringify);
          let Me = "";
          return ee(this, (ee => {
            Me += ee
          })), Me
        }
        warn(ee, Me, Pe) {
          let Be = {
            node: this
          };
          for (let fe in Pe) Be[fe] = Pe[fe];
          return ee.warn(Me, Be)
        }
        get proxyOf() {
          return this
        }
      }
      return nM = Ne, Ne.default = Ne, nM
    }

    function AP() {
      if (oM) return aM;
      oM = 1;
      let ee = nP();
      class Me extends ee {
        constructor(ee) {
          ee && "undefined" !== typeof ee.value && "string" !== typeof ee.value && (ee = {
            ...ee,
            value: String(ee.value)
          }), super(ee), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return aM = Me, Me.default = Me, aM
    }

    function aP() {
      if (JM) return wM;
      JM = 1;
      return wM = {
        nanoid: function() {
          let ee = "",
            Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Me--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ee
        },
        customAlphabet: function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Pe = "",
              Be = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me;
            for (; Be--;) Pe += ee[Math.random() * ee.length | 0];
            return Pe
          }
        }
      }, wM
    }

    function oP() {
      if (lM) return XM;
      lM = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Me
      } = RM, {
        existsSync: Pe,
        readFileSync: Be
      } = RM, {
        dirname: fe,
        join: Ee
      } = RM;
      class Ne {
        constructor(ee, Me) {
          if (!1 === Me.map) return;
          this.loadAnnotation(ee), this.inline = this.startWith(this.annotation, "data:");
          let Pe = Me.map ? Me.map.prev : void 0,
            Be = this.loadMap(Me.from, Pe);
          !this.mapFile && Me.from && (this.mapFile = Me.from), this.mapFile && (this.root = fe(this.mapFile)), Be && (this.text = Be)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ee(this.text)), this.consumerCache
        }
        decodeInline(ee) {
          if (/^data:application\/json;charset=utf-?8,/.test(ee) || /^data:application\/json,/.test(ee)) return decodeURIComponent(ee.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ee) || /^data:application\/json;base64,/.test(ee)) return Me = ee.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Me, "base64").toString() : window.atob(Me);
          var Me;
          let Pe = ee.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Pe)
        }
        getAnnotationURL(ee) {
          return ee.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ee) {
          return "object" === typeof ee && ("string" === typeof ee.mappings || "string" === typeof ee._mappings || Array.isArray(ee.sections))
        }
        loadAnnotation(ee) {
          let Me = ee.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Me) return;
          let Pe = ee.lastIndexOf(Me.pop()),
            Be = ee.indexOf("*/", Pe);
          Pe > -1 && Be > -1 && (this.annotation = this.getAnnotationURL(ee.substring(Pe, Be)))
        }
        loadFile(ee) {
          if (this.root = fe(ee), Pe(ee)) return this.mapFile = ee, Be(ee, "utf-8").toString().trim()
        }
        loadMap(Pe, Be) {
          if (!1 === Be) return !1;
          if (Be) {
            if ("string" === typeof Be) return Be;
            if ("function" !== typeof Be) {
              if (Be instanceof ee) return Me.fromSourceMap(Be).toString();
              if (Be instanceof Me) return Be.toString();
              if (this.isMap(Be)) return JSON.stringify(Be);
              throw new Error("Unsupported previous source map format: " + Be.toString())
            } {
              let ee = Be(Pe);
              if (ee) {
                let Me = this.loadFile(ee);
                if (!Me) throw new Error("Unable to load previous source map: " + ee.toString());
                return Me
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ee = this.annotation;
              return Pe && (ee = Ee(fe(Pe), ee)), this.loadFile(ee)
            }
          }
        }
        startWith(ee, Me) {
          return !!ee && ee.substr(0, Me.length) === Me
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return XM = Ne, Ne.default = Ne, XM
    }

    function wP() {
      if (VM) return GM;
      VM = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Me
      } = RM, {
        fileURLToPath: Pe,
        pathToFileURL: Be
      } = RM, {
        isAbsolute: fe,
        resolve: Ee
      } = RM, {
        nanoid: Ne
      } = aP(), Qe = RM, Fe = SM(), ge = oP(), Ue = Symbol("fromOffsetCache"), Ke = Boolean(ee && Me), ke = Boolean(Ee && fe);
      class ie {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
          if (this.css = ee.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Me.from && (!ke || /^\w+:\/\//.test(Me.from) || fe(Me.from) ? this.file = Me.from : this.file = Ee(Me.from)), ke && Ke) {
            let ee = new ge(this.css, Me);
            if (ee.text) {
              this.map = ee;
              let Me = ee.consumer().file;
              !this.file && Me && (this.file = this.mapResolve(Me))
            }
          }
          this.file || (this.id = "<input css " + Ne(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ee, Me, Pe) {
          let fe, Ee, Ne, Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Me && "object" === typeof Me) {
            let ee = Me,
              Be = Pe;
            if ("number" === typeof ee.offset) {
              let Be = this.fromOffset(ee.offset);
              Me = Be.line, Pe = Be.col
            } else Me = ee.line, Pe = ee.column;
            if ("number" === typeof Be.offset) {
              let ee = this.fromOffset(Be.offset);
              Ee = ee.line, Ne = ee.col
            } else Ee = Be.line, Ne = Be.column
          } else if (!Pe) {
            let ee = this.fromOffset(Me);
            Me = ee.line, Pe = ee.col
          }
          let ge = this.origin(Me, Pe, Ee, Ne);
          return fe = ge ? new Fe(ee, void 0 === ge.endLine ? ge.line : {
            column: ge.column,
            line: ge.line
          }, void 0 === ge.endLine ? ge.column : {
            column: ge.endColumn,
            line: ge.endLine
          }, ge.source, ge.file, Qe.plugin) : new Fe(ee, void 0 === Ee ? Me : {
            column: Pe,
            line: Me
          }, void 0 === Ee ? Pe : {
            column: Ne,
            line: Ee
          }, this.css, this.file, Qe.plugin), fe.input = {
            column: Pe,
            endColumn: Ne,
            endLine: Ee,
            line: Me,
            source: this.css
          }, this.file && (Be && (fe.input.url = Be(this.file).toString()), fe.input.file = this.file), fe
        }
        fromOffset(ee) {
          let Me, Pe;
          if (this[Ue]) Pe = this[Ue];
          else {
            let ee = this.css.split("\n");
            Pe = new Array(ee.length);
            let Me = 0;
            for (let Be = 0, fe = ee.length; Be < fe; Be++) Pe[Be] = Me, Me += ee[Be].length + 1;
            this[Ue] = Pe
          }
          Me = Pe[Pe.length - 1];
          let Be = 0;
          if (ee >= Me) Be = Pe.length - 1;
          else {
            let Me, fe = Pe.length - 2;
            for (; Be < fe;)
              if (Me = Be + (fe - Be >> 1), ee < Pe[Me]) fe = Me - 1;
              else {
                if (!(ee >= Pe[Me + 1])) {
                  Be = Me;
                  break
                }
                Be = Me + 1
              }
          }
          return {
            col: ee - Pe[Be] + 1,
            line: Be + 1
          }
        }
        mapResolve(ee) {
          return /^\w+:\/\//.test(ee) ? ee : Ee(this.map.consumer().sourceRoot || this.map.root || ".", ee)
        }
        origin(ee, Me, Ee, Ne) {
          if (!this.map) return !1;
          let Qe, Fe, ge = this.map.consumer(),
            Ue = ge.originalPositionFor({
              column: Me,
              line: ee
            });
          if (!Ue.source) return !1;
          "number" === typeof Ee && (Qe = ge.originalPositionFor({
            column: Ne,
            line: Ee
          })), Fe = fe(Ue.source) ? Be(Ue.source) : new URL(Ue.source, this.map.consumer().sourceRoot || Be(this.map.mapFile));
          let Ke = {
            column: Ue.column,
            endColumn: Qe && Qe.column,
            endLine: Qe && Qe.line,
            line: Ue.line,
            url: Fe.toString()
          };
          if ("file:" === Fe.protocol) {
            if (!Pe) throw new Error("file: protocol is not available in this PostCSS build");
            Ke.file = Pe(Fe)
          }
          let ke = ge.sourceContentFor(Ue.source);
          return ke && (Ke.source = ke), Ke
        }
        toJSON() {
          let ee = {};
          for (let Me of ["hasBOM", "css", "file", "id"]) null != this[Me] && (ee[Me] = this[Me]);
          return this.map && (ee.map = {
            ...this.map
          }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
        }
        get from() {
          return this.file || this.id
        }
      }
      return GM = ie, ie.default = ie, Qe && Qe.registerInput && Qe.registerInput(ie), GM
    }

    function JP() {
      if (LM) return yM;
      LM = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Me
      } = RM, {
        dirname: Pe,
        relative: Be,
        resolve: fe,
        sep: Ee
      } = RM, {
        pathToFileURL: Ne
      } = RM, Qe = wP(), Fe = Boolean(ee && Me), ge = Boolean(Pe && fe && Be && Ee);
      return yM = class {
        constructor(ee, Me, Pe, Be) {
          this.stringify = ee, this.mapOpts = Pe.map || {}, this.root = Me, this.opts = Pe, this.css = Be, this.originalCSS = Be, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ee;
          ee = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Me = "\n";
          this.css.includes("\r\n") && (Me = "\r\n"), this.css += Me + "/*# sourceMappingURL=" + ee + " */"
        }
        applyPrevMaps() {
          for (let Me of this.previous()) {
            let Be, fe = this.toUrl(this.path(Me.file)),
              Ee = Me.root || Pe(Me.file);
            !1 === this.mapOpts.sourcesContent ? (Be = new ee(Me.text), Be.sourcesContent && (Be.sourcesContent = null)) : Be = Me.consumer(), this.map.applySourceMap(Be, fe, this.toUrl(this.path(Ee)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ee;
              for (let Me = this.root.nodes.length - 1; Me >= 0; Me--) ee = this.root.nodes[Me], "comment" === ee.type && 0 === ee.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Me)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), ge && Fe && this.isMap()) return this.generateMap();
          {
            let ee = "";
            return this.stringify(this.root, (Me => {
              ee += Me
            })), [ee]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ee = this.previous()[0].consumer();
            ee.file = this.outputFile(), this.map = Me.fromSourceMap(ee, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Me({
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
          this.css = "", this.map = new Me({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ee, Pe, Be = 1,
            fe = 1,
            Ee = "<no source>",
            Ne = {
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
          this.stringify(this.root, ((Me, Qe, Fe) => {
            if (this.css += Me, Qe && "end" !== Fe && (Ne.generated.line = Be, Ne.generated.column = fe - 1, Qe.source && Qe.source.start ? (Ne.source = this.sourcePath(Qe), Ne.original.line = Qe.source.start.line, Ne.original.column = Qe.source.start.column - 1, this.map.addMapping(Ne)) : (Ne.source = Ee, Ne.original.line = 1, Ne.original.column = 0, this.map.addMapping(Ne))), ee = Me.match(/\n/g), ee ? (Be += ee.length, Pe = Me.lastIndexOf("\n"), fe = Me.length - Pe) : fe += Me.length, Qe && "start" !== Fe) {
              let ee = Qe.parent || {
                raws: {}
              };
              ("decl" === Qe.type || "atrule" === Qe.type && !Qe.nodes) && Qe === ee.last && !ee.raws.semicolon || (Qe.source && Qe.source.end ? (Ne.source = this.sourcePath(Qe), Ne.original.line = Qe.source.end.line, Ne.original.column = Qe.source.end.column - 1, Ne.generated.line = Be, Ne.generated.column = fe - 2, this.map.addMapping(Ne)) : (Ne.source = Ee, Ne.original.line = 1, Ne.original.column = 0, Ne.generated.line = Be, Ne.generated.column = fe - 1, this.map.addMapping(Ne)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ee => ee.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ee = this.mapOpts.annotation;
          return ("undefined" === typeof ee || !0 === ee) && (!this.previous().length || this.previous().some((ee => ee.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ee => ee.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ee) {
          if (this.mapOpts.absolute) return ee;
          if (60 === ee.charCodeAt(0)) return ee;
          if (/^\w+:\/\//.test(ee)) return ee;
          let Me = this.memoizedPaths.get(ee);
          if (Me) return Me;
          let Ee = this.opts.to ? Pe(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ee = Pe(fe(Ee, this.mapOpts.annotation)));
          let Ne = Be(Ee, ee);
          return this.memoizedPaths.set(ee, Ne), Ne
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ee => {
              if (ee.source && ee.source.input.map) {
                let Me = ee.source.input.map;
                this.previousMaps.includes(Me) || this.previousMaps.push(Me)
              }
            }));
            else {
              let ee = new Qe(this.originalCSS, this.opts);
              ee.map && this.previousMaps.push(ee.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ee = {};
          if (this.root) this.root.walk((Me => {
            if (Me.source) {
              let Pe = Me.source.input.from;
              if (Pe && !ee[Pe]) {
                ee[Pe] = !0;
                let Be = this.usesFileUrls ? this.toFileUrl(Pe) : this.toUrl(this.path(Pe));
                this.map.setSourceContent(Be, Me.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ee = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ee, this.css)
          }
        }
        sourcePath(ee) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ee.source.input.from) : this.toUrl(this.path(ee.source.input.from))
        }
        toBase64(ee) {
          return Buffer ? Buffer.from(ee).toString("base64") : window.btoa(unescape(encodeURIComponent(ee)))
        }
        toFileUrl(ee) {
          let Me = this.memoizedFileURLs.get(ee);
          if (Me) return Me;
          if (Ne) {
            let Me = Ne(ee).toString();
            return this.memoizedFileURLs.set(ee, Me), Me
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ee) {
          let Me = this.memoizedURLs.get(ee);
          if (Me) return Me;
          "\\" === Ee && (ee = ee.replace(/\\/g, "/"));
          let Pe = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ee, Pe), Pe
        }
      }
    }

    function XP() {
      if (WM) return CM;
      WM = 1;
      let ee = nP();
      class Me extends ee {
        constructor(ee) {
          super(ee), this.type = "comment"
        }
      }
      return CM = Me, Me.default = Me, CM
    }

    function lP() {
      if (TM) return YM;
      TM = 1;
      let ee, Me, Pe, Be, {
          isClean: fe,
          my: Ee
        } = DP(),
        Ne = AP(),
        Qe = XP(),
        Fe = nP();

      function ge(ee) {
        return ee.map((ee => (ee.nodes && (ee.nodes = ge(ee.nodes)), delete ee.source, ee)))
      }

      function Ue(ee) {
        if (ee[fe] = !1, ee.proxyOf.nodes)
          for (let Me of ee.proxyOf.nodes) Ue(Me)
      }
      class Ke extends Fe {
        append() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          for (let Be of Me) {
            let ee = this.normalize(Be, this.last);
            for (let Me of ee) this.proxyOf.nodes.push(Me)
          }
          return this.markDirty(), this
        }
        cleanRaws(ee) {
          if (super.cleanRaws(ee), this.nodes)
            for (let Me of this.nodes) Me.cleanRaws(ee)
        }
        each(ee) {
          if (!this.proxyOf.nodes) return;
          let Me, Pe, Be = this.getIterator();
          for (; this.indexes[Be] < this.proxyOf.nodes.length && (Me = this.indexes[Be], Pe = ee(this.proxyOf.nodes[Me], Me), !1 !== Pe);) this.indexes[Be] += 1;
          return delete this.indexes[Be], Pe
        }
        every(ee) {
          return this.nodes.every(ee)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ee = this.lastEach;
          return this.indexes[ee] = 0, ee
        }
        getProxyProcessor() {
          return {
            get: (ee, Me) => "proxyOf" === Me ? ee : ee[Me] ? "each" === Me || "string" === typeof Me && Me.startsWith("walk") ? function() {
              for (var Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
              return ee[Me](...Be.map((ee => "function" === typeof ee ? (Me, Pe) => ee(Me.toProxy(), Pe) : ee)))
            } : "every" === Me || "some" === Me ? Pe => ee[Me]((function(ee) {
              for (var Me = arguments.length, Be = new Array(Me > 1 ? Me - 1 : 0), fe = 1; fe < Me; fe++) Be[fe - 1] = arguments[fe];
              return Pe(ee.toProxy(), ...Be)
            })) : "root" === Me ? () => ee.root().toProxy() : "nodes" === Me ? ee.nodes.map((ee => ee.toProxy())) : "first" === Me || "last" === Me ? ee[Me].toProxy() : ee[Me] : ee[Me],
            set: (ee, Me, Pe) => (ee[Me] === Pe || (ee[Me] = Pe, "name" !== Me && "params" !== Me && "selector" !== Me || ee.markDirty()), !0)
          }
        }
        index(ee) {
          return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
        }
        insertAfter(ee, Me) {
          let Pe, Be = this.index(ee),
            fe = this.normalize(Me, this.proxyOf.nodes[Be]).reverse();
          Be = this.index(ee);
          for (let Ee of fe) this.proxyOf.nodes.splice(Be + 1, 0, Ee);
          for (let Ee in this.indexes) Pe = this.indexes[Ee], Be < Pe && (this.indexes[Ee] = Pe + fe.length);
          return this.markDirty(), this
        }
        insertBefore(ee, Me) {
          let Pe, Be = this.index(ee),
            fe = 0 === Be && "prepend",
            Ee = this.normalize(Me, this.proxyOf.nodes[Be], fe).reverse();
          Be = this.index(ee);
          for (let Ne of Ee) this.proxyOf.nodes.splice(Be, 0, Ne);
          for (let Ne in this.indexes) Pe = this.indexes[Ne], Be <= Pe && (this.indexes[Ne] = Pe + Ee.length);
          return this.markDirty(), this
        }
        normalize(Be, Fe) {
          if ("string" === typeof Be) Be = ge(ee(Be).nodes);
          else if ("undefined" === typeof Be) Be = [];
          else if (Array.isArray(Be)) {
            Be = Be.slice(0);
            for (let ee of Be) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if ("root" === Be.type && "document" !== this.type) {
            Be = Be.nodes.slice(0);
            for (let ee of Be) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if (Be.type) Be = [Be];
          else if (Be.prop) {
            if ("undefined" === typeof Be.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Be.value && (Be.value = String(Be.value)), Be = [new Ne(Be)]
          } else if (Be.selector) Be = [new Me(Be)];
          else if (Be.name) Be = [new Pe(Be)];
          else {
            if (!Be.text) throw new Error("Unknown node type in node creation");
            Be = [new Qe(Be)]
          }
          return Be.map((ee => (ee[Ee] || Ke.rebuild(ee), (ee = ee.proxyOf).parent && ee.parent.removeChild(ee), ee[fe] && Ue(ee), "undefined" === typeof ee.raws.before && Fe && "undefined" !== typeof Fe.raws.before && (ee.raws.before = Fe.raws.before.replace(/\S/g, "")), ee.parent = this.proxyOf, ee)))
        }
        prepend() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          Me = Me.reverse();
          for (let Be of Me) {
            let ee = this.normalize(Be, this.first, "prepend").reverse();
            for (let Me of ee) this.proxyOf.nodes.unshift(Me);
            for (let Me in this.indexes) this.indexes[Me] = this.indexes[Me] + ee.length
          }
          return this.markDirty(), this
        }
        push(ee) {
          return ee.parent = this, this.proxyOf.nodes.push(ee), this
        }
        removeAll() {
          for (let ee of this.proxyOf.nodes) ee.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ee) {
          let Me;
          ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
          for (let Pe in this.indexes) Me = this.indexes[Pe], Me >= ee && (this.indexes[Pe] = Me - 1);
          return this.markDirty(), this
        }
        replaceValues(ee, Me, Pe) {
          return Pe || (Pe = Me, Me = {}), this.walkDecls((Be => {
            Me.props && !Me.props.includes(Be.prop) || Me.fast && !Be.value.includes(Me.fast) || (Be.value = Be.value.replace(ee, Pe))
          })), this.markDirty(), this
        }
        some(ee) {
          return this.nodes.some(ee)
        }
        walk(ee) {
          return this.each(((Me, Pe) => {
            let Be;
            try {
              Be = ee(Me, Pe)
            } catch (fe) {
              throw Me.addToError(fe)
            }
            return !1 !== Be && Me.walk && (Be = Me.walk(ee)), Be
          }))
        }
        walkAtRules(ee, Me) {
          return Me ? ee instanceof RegExp ? this.walk(((Pe, Be) => {
            if ("atrule" === Pe.type && ee.test(Pe.name)) return Me(Pe, Be)
          })) : this.walk(((Pe, Be) => {
            if ("atrule" === Pe.type && Pe.name === ee) return Me(Pe, Be)
          })) : (Me = ee, this.walk(((ee, Pe) => {
            if ("atrule" === ee.type) return Me(ee, Pe)
          })))
        }
        walkComments(ee) {
          return this.walk(((Me, Pe) => {
            if ("comment" === Me.type) return ee(Me, Pe)
          }))
        }
        walkDecls(ee, Me) {
          return Me ? ee instanceof RegExp ? this.walk(((Pe, Be) => {
            if ("decl" === Pe.type && ee.test(Pe.prop)) return Me(Pe, Be)
          })) : this.walk(((Pe, Be) => {
            if ("decl" === Pe.type && Pe.prop === ee) return Me(Pe, Be)
          })) : (Me = ee, this.walk(((ee, Pe) => {
            if ("decl" === ee.type) return Me(ee, Pe)
          })))
        }
        walkRules(ee, Me) {
          return Me ? ee instanceof RegExp ? this.walk(((Pe, Be) => {
            if ("rule" === Pe.type && ee.test(Pe.selector)) return Me(Pe, Be)
          })) : this.walk(((Pe, Be) => {
            if ("rule" === Pe.type && Pe.selector === ee) return Me(Pe, Be)
          })) : (Me = ee, this.walk(((ee, Pe) => {
            if ("rule" === ee.type) return Me(ee, Pe)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ke.registerParse = Me => {
        ee = Me
      }, Ke.registerRule = ee => {
        Me = ee
      }, Ke.registerAtRule = ee => {
        Pe = ee
      }, Ke.registerRoot = ee => {
        Be = ee
      }, YM = Ke, Ke.default = Ke, Ke.rebuild = ee => {
        "atrule" === ee.type ? Object.setPrototypeOf(ee, Pe.prototype) : "rule" === ee.type ? Object.setPrototypeOf(ee, Me.prototype) : "decl" === ee.type ? Object.setPrototypeOf(ee, Ne.prototype) : "comment" === ee.type ? Object.setPrototypeOf(ee, Qe.prototype) : "root" === ee.type && Object.setPrototypeOf(ee, Be.prototype), ee[Ee] = !0, ee.nodes && ee.nodes.forEach((ee => {
          Ke.rebuild(ee)
        }))
      }, YM
    }

    function GP() {
      if (HM) return xM;
      HM = 1;
      let ee, Me, Pe = lP();
      class Be extends Pe {
        constructor(ee) {
          super({
            type: "document",
            ...ee
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Me, this, Pe).stringify()
        }
      }
      return Be.registerLazyResult = Me => {
        ee = Me
      }, Be.registerProcessor = ee => {
        Me = ee
      }, xM = Be, Be.default = Be, xM
    }

    function VP() {
      if (zM) return qM;
      zM = 1;
      let ee = {};
      return qM = function(Me) {
        ee[Me] || (ee[Me] = !0, "undefined" !== typeof console && console.warn && console.warn(Me))
      }
    }

    function yP() {
      if (cM) return pM;
      cM = 1;
      class ee {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ee, Me.node && Me.node.source) {
            let ee = Me.node.rangeBy(Me);
            this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
          }
          for (let Pe in Me) this[Pe] = Me[Pe]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return pM = ee, ee.default = ee, pM
    }

    function LP() {
      if (sM) return jM;
      sM = 1;
      let ee = yP();
      class Me {
        constructor(ee, Me, Pe) {
          this.processor = ee, this.messages = [], this.root = Me, this.opts = Pe, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Pe.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Pe.plugin = this.lastPlugin.postcssPlugin);
          let Be = new ee(Me, Pe);
          return this.messages.push(Be), Be
        }
        warnings() {
          return this.messages.filter((ee => "warning" === ee.type))
        }
        get content() {
          return this.css
        }
      }
      return jM = Me, Me.default = Me, jM
    }

    function CP() {
      if (MP) return eP;
      MP = 1;
      let ee = lP();
      class Me extends ee {
        constructor(ee) {
          super(ee), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return eP = Me, Me.default = Me, ee.registerAtRule(Me), eP
    }

    function WP() {
      if (BP) return PP;
      BP = 1;
      let ee, Me, Pe = lP();
      class Be extends Pe {
        constructor(ee) {
          super(ee), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ee, Me, Pe) {
          let Be = super.normalize(ee);
          if (Me)
            if ("prepend" === Pe) this.nodes.length > 1 ? Me.raws.before = this.nodes[1].raws.before : delete Me.raws.before;
            else if (this.first !== Me)
            for (let fe of Be) fe.raws.before = Me.raws.before;
          return Be
        }
        removeChild(ee, Me) {
          let Pe = this.index(ee);
          return !Me && 0 === Pe && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Pe].raws.before), super.removeChild(ee)
        }
        toResult() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Me, this, Pe).stringify()
        }
      }
      return Be.registerLazyResult = Me => {
        ee = Me
      }, Be.registerProcessor = ee => {
        Me = ee
      }, PP = Be, Be.default = Be, Pe.registerRoot(Be), PP
    }

    function YP() {
      if (EP) return fP;
      EP = 1;
      let ee = {
        comma: Me => ee.split(Me, [","], !0),
        space: Me => ee.split(Me, [" ", "\n", "\t"]),
        split(ee, Me, Pe) {
          let Be = [],
            fe = "",
            Ee = !1,
            Ne = 0,
            Qe = !1,
            Fe = "",
            ge = !1;
          for (let Ue of ee) ge ? ge = !1 : "\\" === Ue ? ge = !0 : Qe ? Ue === Fe && (Qe = !1) : '"' === Ue || "'" === Ue ? (Qe = !0, Fe = Ue) : "(" === Ue ? Ne += 1 : ")" === Ue ? Ne > 0 && (Ne -= 1) : 0 === Ne && Me.includes(Ue) && (Ee = !0), Ee ? ("" !== fe && Be.push(fe.trim()), fe = "", Ee = !1) : fe += Ue;
          return (Pe || "" !== fe) && Be.push(fe.trim()), Be
        }
      };
      return fP = ee, ee.default = ee, fP
    }

    function TP() {
      if (QP) return NP;
      QP = 1;
      let ee = lP(),
        Me = YP();
      class Pe extends ee {
        constructor(ee) {
          super(ee), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Me.comma(this.selector)
        }
        set selectors(ee) {
          let Me = this.selector ? this.selector.match(/,\s*/) : null,
            Pe = Me ? Me[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ee.join(Pe)
        }
      }
      return NP = Pe, Pe.default = Pe, ee.registerRule(Pe), NP
    }

    function xP() {
      if (gP) return FP;
      gP = 1;
      let ee = AP(),
        Me = function() {
          if (tM) return hM;
          tM = 1;
          const ee = "'".charCodeAt(0),
            Me = '"'.charCodeAt(0),
            Pe = "\\".charCodeAt(0),
            Be = "/".charCodeAt(0),
            fe = "\n".charCodeAt(0),
            Ee = " ".charCodeAt(0),
            Ne = "\f".charCodeAt(0),
            Qe = "\t".charCodeAt(0),
            Fe = "\r".charCodeAt(0),
            ge = "[".charCodeAt(0),
            Ue = "]".charCodeAt(0),
            Ke = "(".charCodeAt(0),
            ke = ")".charCodeAt(0),
            ie = "{".charCodeAt(0),
            de = "}".charCodeAt(0),
            me = ";".charCodeAt(0),
            Oe = "*".charCodeAt(0),
            Re = ":".charCodeAt(0),
            ue = "@".charCodeAt(0),
            Ze = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Se = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            re = /.[\r\n"'(/\\]/,
            Ie = /[\da-f]/i;
          return hM = function(De) {
            let be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ve = De.css.valueOf(),
              ye = Ge.ignoreErrors,
              Le = Ve.length,
              Ce = 0,
              We = [],
              Ye = [];

            function Te(ee) {
              throw De.error("Unclosed " + ee, Ce)
            }
            return {
              back: function(ee) {
                Ye.push(ee)
              },
              endOfFile: function() {
                return 0 === Ye.length && Ce >= Le
              },
              nextToken: function(De) {
                if (Ye.length) return Ye.pop();
                if (Ce >= Le) return;
                let Ge = !!De && De.ignoreUnclosed;
                switch (be = Ve.charCodeAt(Ce), be) {
                  case fe:
                  case Ee:
                  case Qe:
                  case Fe:
                  case Ne:
                    ve = Ce;
                    do {
                      ve += 1, be = Ve.charCodeAt(ve)
                    } while (be === Ee || be === fe || be === Qe || be === Fe || be === Ne);
                    le = ["space", Ve.slice(Ce, ve)], Ce = ve - 1;
                    break;
                  case ge:
                  case Ue:
                  case ie:
                  case de:
                  case Re:
                  case me:
                  case ke: {
                    let ee = String.fromCharCode(be);
                    le = [ee, ee, Ce];
                    break
                  }
                  case Ke:
                    if (Je = We.length ? We.pop()[1] : "", Xe = Ve.charCodeAt(Ce + 1), "url" === Je && Xe !== ee && Xe !== Me && Xe !== Ee && Xe !== fe && Xe !== Qe && Xe !== Ne && Xe !== Fe) {
                      ve = Ce;
                      do {
                        if (oe = !1, ve = Ve.indexOf(")", ve + 1), -1 === ve) {
                          if (ye || Ge) {
                            ve = Ce;
                            break
                          }
                          Te("bracket")
                        }
                        for (we = ve; Ve.charCodeAt(we - 1) === Pe;) we -= 1, oe = !oe
                      } while (oe);
                      le = ["brackets", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve
                    } else ve = Ve.indexOf(")", Ce + 1), Ae = Ve.slice(Ce, ve + 1), -1 === ve || re.test(Ae) ? le = ["(", "(", Ce] : (le = ["brackets", Ae, Ce, ve], Ce = ve);
                    break;
                  case ee:
                  case Me:
                    ne = be === ee ? "'" : '"', ve = Ce;
                    do {
                      if (oe = !1, ve = Ve.indexOf(ne, ve + 1), -1 === ve) {
                        if (ye || Ge) {
                          ve = Ce + 1;
                          break
                        }
                        Te("string")
                      }
                      for (we = ve; Ve.charCodeAt(we - 1) === Pe;) we -= 1, oe = !oe
                    } while (oe);
                    le = ["string", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve;
                    break;
                  case ue:
                    Ze.lastIndex = Ce + 1, Ze.test(Ve), ve = 0 === Ze.lastIndex ? Ve.length - 1 : Ze.lastIndex - 2, le = ["at-word", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve;
                    break;
                  case Pe:
                    for (ve = Ce, ae = !0; Ve.charCodeAt(ve + 1) === Pe;) ve += 1, ae = !ae;
                    if (be = Ve.charCodeAt(ve + 1), ae && be !== Be && be !== Ee && be !== fe && be !== Qe && be !== Fe && be !== Ne && (ve += 1, Ie.test(Ve.charAt(ve)))) {
                      for (; Ie.test(Ve.charAt(ve + 1));) ve += 1;
                      Ve.charCodeAt(ve + 1) === Ee && (ve += 1)
                    }
                    le = ["word", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve;
                    break;
                  default:
                    be === Be && Ve.charCodeAt(Ce + 1) === Oe ? (ve = Ve.indexOf("*/", Ce + 2) + 1, 0 === ve && (ye || Ge ? ve = Ve.length : Te("comment")), le = ["comment", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve) : (Se.lastIndex = Ce + 1, Se.test(Ve), ve = 0 === Se.lastIndex ? Ve.length - 1 : Se.lastIndex - 2, le = ["word", Ve.slice(Ce, ve + 1), Ce, ve], We.push(le), Ce = ve)
                }
                return Ce++, le
              },
              position: function() {
                return Ce
              }
            }
          }, hM
        }(),
        Pe = XP(),
        Be = CP(),
        fe = WP(),
        Ee = TP();
      const Ne = {
        empty: !0,
        space: !0
      };
      return FP = class {
        constructor(ee) {
          this.input = ee, this.root = new fe, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ee,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ee) {
          let Me, Pe, fe, Ee = new Be;
          Ee.name = ee[1].slice(1), "" === Ee.name && this.unnamedAtrule(Ee, ee), this.init(Ee, ee[2]);
          let Ne = !1,
            Qe = !1,
            Fe = [],
            ge = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Me = (ee = this.tokenizer.nextToken())[0], "(" === Me || "[" === Me ? ge.push("(" === Me ? ")" : "]") : "{" === Me && ge.length > 0 ? ge.push("}") : Me === ge[ge.length - 1] && ge.pop(), 0 === ge.length) {
              if (";" === Me) {
                Ee.source.end = this.pI(ee[2]), Ee.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Me) {
                Qe = !0;
                break
              }
              if ("}" === Me) {
                if (Fe.length > 0) {
                  for (fe = Fe.length - 1, Pe = Fe[fe]; Pe && "space" === Pe[0];) Pe = Fe[--fe];
                  Pe && (Ee.source.end = this.pI(Pe[3] || Pe[2]), Ee.source.end.offset++)
                }
                this.end(ee);
                break
              }
              Fe.push(ee)
            } else Fe.push(ee);
            if (this.tokenizer.endOfFile()) {
              Ne = !0;
              break
            }
          }
          Ee.raws.between = this.spacesAndCommentsFromEnd(Fe), Fe.length ? (Ee.raws.afterName = this.spacesAndCommentsFromStart(Fe), this.raw(Ee, "params", Fe), Ne && (ee = Fe[Fe.length - 1], Ee.source.end = this.pI(ee[3] || ee[2]), Ee.source.end.offset++, this.spaces = Ee.raws.between, Ee.raws.between = "")) : (Ee.raws.afterName = "", Ee.params = ""), Qe && (Ee.nodes = [], this.current = Ee)
        }
        checkMissedSemicolon(ee) {
          let Me = this.colon(ee);
          if (!1 === Me) return;
          let Pe, Be = 0;
          for (let fe = Me - 1; fe >= 0 && (Pe = ee[fe], "space" === Pe[0] || (Be += 1, 2 !== Be)); fe--);
          throw this.input.error("Missed semicolon", "word" === Pe[0] ? Pe[3] + 1 : Pe[2])
        }
        colon(ee) {
          let Me, Pe, Be, fe = 0;
          for (let [Ee, Ne] of ee.entries()) {
            if (Me = Ne, Pe = Me[0], "(" === Pe && (fe += 1), ")" === Pe && (fe -= 1), 0 === fe && ":" === Pe) {
              if (Be) {
                if ("word" === Be[0] && "progid" === Be[1]) continue;
                return Ee
              }
              this.doubleColon(Me)
            }
            Be = Me
          }
          return !1
        }
        comment(ee) {
          let Me = new Pe;
          this.init(Me, ee[2]), Me.source.end = this.pI(ee[3] || ee[2]), Me.source.end.offset++;
          let Be = ee[1].slice(2, -2);
          if (/^\s*$/.test(Be)) Me.text = "", Me.raws.left = Be, Me.raws.right = "";
          else {
            let ee = Be.match(/^(\s*)([^]*\S)(\s*)$/);
            Me.text = ee[2], Me.raws.left = ee[1], Me.raws.right = ee[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Me(this.input)
        }
        decl(Me, Pe) {
          let Be = new ee;
          this.init(Be, Me[0][2]);
          let fe, Ee = Me[Me.length - 1];
          for (";" === Ee[0] && (this.semicolon = !0, Me.pop()), Be.source.end = this.pI(Ee[3] || Ee[2] || function(ee) {
              for (let Me = ee.length - 1; Me >= 0; Me--) {
                let Pe = ee[Me],
                  Be = Pe[3] || Pe[2];
                if (Be) return Be
              }
            }(Me)), Be.source.end.offset++;
            "word" !== Me[0][0];) 1 === Me.length && this.unknownWord(Me), Be.raws.before += Me.shift()[1];
          for (Be.source.start = this.pI(Me[0][2]), Be.prop = ""; Me.length;) {
            let ee = Me[0][0];
            if (":" === ee || "space" === ee || "comment" === ee) break;
            Be.prop += Me.shift()[1]
          }
          for (Be.raws.between = ""; Me.length;) {
            if (fe = Me.shift(), ":" === fe[0]) {
              Be.raws.between += fe[1];
              break
            }
            "word" === fe[0] && /\w/.test(fe[1]) && this.unknownWord([fe]), Be.raws.between += fe[1]
          }
          "_" !== Be.prop[0] && "*" !== Be.prop[0] || (Be.raws.before += Be.prop[0], Be.prop = Be.prop.slice(1));
          let Ne, Qe = [];
          for (; Me.length && (Ne = Me[0][0], "space" === Ne || "comment" === Ne);) Qe.push(Me.shift());
          this.precheckMissedSemicolon(Me);
          for (let ee = Me.length - 1; ee >= 0; ee--) {
            if (fe = Me[ee], "!important" === fe[1].toLowerCase()) {
              Be.important = !0;
              let Pe = this.stringFrom(Me, ee);
              Pe = this.spacesFromEnd(Me) + Pe, " !important" !== Pe && (Be.raws.important = Pe);
              break
            }
            if ("important" === fe[1].toLowerCase()) {
              let Pe = Me.slice(0),
                fe = "";
              for (let Me = ee; Me > 0; Me--) {
                let ee = Pe[Me][0];
                if (0 === fe.trim().indexOf("!") && "space" !== ee) break;
                fe = Pe.pop()[1] + fe
              }
              0 === fe.trim().indexOf("!") && (Be.important = !0, Be.raws.important = fe, Me = Pe)
            }
            if ("space" !== fe[0] && "comment" !== fe[0]) break
          }
          Me.some((ee => "space" !== ee[0] && "comment" !== ee[0])) && (Be.raws.between += Qe.map((ee => ee[1])).join(""), Qe = []), this.raw(Be, "value", Qe.concat(Me), Pe), Be.value.includes(":") && !Pe && this.checkMissedSemicolon(Me)
        }
        doubleColon(ee) {
          throw this.input.error("Double colon", {
            offset: ee[2]
          }, {
            offset: ee[2] + ee[1].length
          })
        }
        emptyRule(ee) {
          let Me = new Ee;
          this.init(Me, ee[2]), Me.selector = "", Me.raws.between = "", this.current = Me
        }
        end(ee) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.pI(ee[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ee)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.pI(this.tokenizer.position())
        }
        freeSemicolon(ee) {
          if (this.spaces += ee[1], this.current.nodes) {
            let ee = this.current.nodes[this.current.nodes.length - 1];
            ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        pI(ee) {
          let Me = this.input.fromOffset(ee);
          return {
            column: Me.col,
            line: Me.line,
            offset: ee
          }
        }
        init(ee, Me) {
          this.current.push(ee), ee.source = {
            input: this.input,
            start: this.pI(Me)
          }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
        }
        other(ee) {
          let Me = !1,
            Pe = null,
            Be = !1,
            fe = null,
            Ee = [],
            Ne = ee[1].startsWith("--"),
            Qe = [],
            Fe = ee;
          for (; Fe;) {
            if (Pe = Fe[0], Qe.push(Fe), "(" === Pe || "[" === Pe) fe || (fe = Fe), Ee.push("(" === Pe ? ")" : "]");
            else if (Ne && Be && "{" === Pe) fe || (fe = Fe), Ee.push("}");
            else if (0 === Ee.length) {
              if (";" === Pe) {
                if (Be) return void this.decl(Qe, Ne);
                break
              }
              if ("{" === Pe) return void this.rule(Qe);
              if ("}" === Pe) {
                this.tokenizer.back(Qe.pop()), Me = !0;
                break
              }
              ":" === Pe && (Be = !0)
            } else Pe === Ee[Ee.length - 1] && (Ee.pop(), 0 === Ee.length && (fe = null));
            Fe = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Me = !0), Ee.length > 0 && this.unclosedBracket(fe), Me && Be) {
            if (!Ne)
              for (; Qe.length && (Fe = Qe[Qe.length - 1][0], "space" === Fe || "comment" === Fe);) this.tokenizer.back(Qe.pop());
            this.decl(Qe, Ne)
          } else this.unknownWord(Qe)
        }
        parse() {
          let ee;
          for (; !this.tokenizer.endOfFile();) switch (ee = this.tokenizer.nextToken(), ee[0]) {
            case "space":
              this.spaces += ee[1];
              break;
            case ";":
              this.freeSemicolon(ee);
              break;
            case "}":
              this.end(ee);
              break;
            case "comment":
              this.comment(ee);
              break;
            case "at-word":
              this.atrule(ee);
              break;
            case "{":
              this.emptyRule(ee);
              break;
            default:
              this.other(ee)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ee, Me, Pe, Be) {
          let fe, Ee, Qe, Fe, ge = Pe.length,
            Ue = "",
            Ke = !0;
          for (let ke = 0; ke < ge; ke += 1) fe = Pe[ke], Ee = fe[0], "space" !== Ee || ke !== ge - 1 || Be ? "comment" === Ee ? (Fe = Pe[ke - 1] ? Pe[ke - 1][0] : "empty", Qe = Pe[ke + 1] ? Pe[ke + 1][0] : "empty", Ne[Fe] || Ne[Qe] || "," === Ue.slice(-1) ? Ke = !1 : Ue += fe[1]) : Ue += fe[1] : Ke = !1;
          if (!Ke) {
            let Be = Pe.reduce(((ee, Me) => ee + Me[1]), "");
            ee.raws[Me] = {
              raw: Be,
              value: Ue
            }
          }
          ee[Me] = Ue
        }
        rule(ee) {
          ee.pop();
          let Me = new Ee;
          this.init(Me, ee[0][2]), Me.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Me, "selector", ee), this.current = Me
        }
        spacesAndCommentsFromEnd(ee) {
          let Me, Pe = "";
          for (; ee.length && (Me = ee[ee.length - 1][0], "space" === Me || "comment" === Me);) Pe = ee.pop()[1] + Pe;
          return Pe
        }
        spacesAndCommentsFromStart(ee) {
          let Me, Pe = "";
          for (; ee.length && (Me = ee[0][0], "space" === Me || "comment" === Me);) Pe += ee.shift()[1];
          return Pe
        }
        spacesFromEnd(ee) {
          let Me, Pe = "";
          for (; ee.length && (Me = ee[ee.length - 1][0], "space" === Me);) Pe = ee.pop()[1] + Pe;
          return Pe
        }
        stringFrom(ee, Me) {
          let Pe = "";
          for (let Be = Me; Be < ee.length; Be++) Pe += ee[Be][1];
          return ee.splice(Me, ee.length - Me), Pe
        }
        unclosedBlock() {
          let ee = this.current.source.start;
          throw this.input.error("Unclosed block", ee.line, ee.column)
        }
        unclosedBracket(ee) {
          throw this.input.error("Unclosed bracket", {
            offset: ee[2]
          }, {
            offset: ee[2] + 1
          })
        }
        unexpectedClose(ee) {
          throw this.input.error("Unexpected }", {
            offset: ee[2]
          }, {
            offset: ee[2] + 1
          })
        }
        unknownWord(ee) {
          throw this.input.error("Unknown word", {
            offset: ee[0][2]
          }, {
            offset: ee[0][2] + ee[0][1].length
          })
        }
        unnamedAtrule(ee, Me) {
          throw this.input.error("At-rule without name", {
            offset: Me[2]
          }, {
            offset: Me[2] + Me[1].length
          })
        }
      }
    }

    function HP() {
      if (KP) return UP;
      KP = 1;
      let ee = lP(),
        Me = xP(),
        Pe = wP();

      function Be(ee, Be) {
        let fe = new Pe(ee, Be),
          Ee = new Me(fe);
        try {
          Ee.parse()
        } catch (Ne) {
          throw Ne
        }
        return Ee.root
      }
      return UP = Be, Be.default = Be, ee.registerParse(Be), UP
    }

    function qP() {
      if (iP) return kP;
      iP = 1;
      let {
        isClean: ee,
        my: Me
      } = DP(), Pe = JP(), Be = vP(), fe = lP(), Ee = GP(), Ne = (VP(), LP()), Qe = HP(), Fe = WP();
      const ge = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Ue = {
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
        Ke = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ke(ee) {
        return "object" === typeof ee && "function" === typeof ee.then
      }

      function ie(ee) {
        let Me = !1,
          Pe = ge[ee.type];
        return "decl" === ee.type ? Me = ee.prop.toLowerCase() : "atrule" === ee.type && (Me = ee.name.toLowerCase()), Me && ee.append ? [Pe, Pe + "-" + Me, 0, Pe + "Exit", Pe + "Exit-" + Me] : Me ? [Pe, Pe + "-" + Me, Pe + "Exit", Pe + "Exit-" + Me] : ee.append ? [Pe, 0, Pe + "Exit"] : [Pe, Pe + "Exit"]
      }

      function de(ee) {
        let Me;
        return Me = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : ie(ee), {
          eventIndex: 0,
          events: Me,
          iterator: 0,
          node: ee,
          visitorIndex: 0,
          visitors: []
        }
      }

      function me(Me) {
        return Me[ee] = !1, Me.nodes && Me.nodes.forEach((ee => me(ee))), Me
      }
      let Oe = {};
      class Re {
        constructor(ee, Pe, Be) {
          let Ee;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Pe || null === Pe || "root" !== Pe.type && "document" !== Pe.type)
            if (Pe instanceof Re || Pe instanceof Ne) Ee = me(Pe.root), Pe.map && ("undefined" === typeof Be.map && (Be.map = {}), Be.map.inline || (Be.map.inline = !1), Be.map.prev = Pe.map);
            else {
              let ee = Qe;
              Be.syntax && (ee = Be.syntax.parse), Be.parser && (ee = Be.parser), ee.parse && (ee = ee.parse);
              try {
                Ee = ee(Pe, Be)
              } catch (Fe) {
                this.processed = !0, this.error = Fe
              }
              Ee && !Ee[Me] && fe.rebuild(Ee)
            }
          else Ee = me(Pe);
          this.result = new Ne(ee, Ee, Be), this.helpers = {
            ...Oe,
            postcss: Oe,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ee => "object" === typeof ee && ee.prepare ? {
            ...ee,
            ...ee.prepare(this.result)
          } : ee))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ee) {
          return this.async().catch(ee)
        } finally(ee) {
          return this.async().then(ee, ee)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ee, Me) {
          let Pe = this.result.lastPlugin;
          try {
            Me && Me.addToError(ee), this.error = ee, "CssSyntaxError" !== ee.name || ee.plugin ? Pe.postcssVersion : (ee.plugin = Pe.postcssPlugin, ee.setMessage())
          } catch (Be) {
            console && console.error && console.error(Be)
          }
          return ee
        }
        prepareVisitors() {
          this.listeners = {};
          let ee = (ee, Me, Pe) => {
            this.listeners[Me] || (this.listeners[Me] = []), this.listeners[Me].push([ee, Pe])
          };
          for (let Me of this.plugins)
            if ("object" === typeof Me)
              for (let Pe in Me) {
                if (!Ue[Pe] && /^[A-Z]/.test(Pe)) throw new Error(`Unknown event ${Pe} in ${Me.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ke[Pe])
                  if ("object" === typeof Me[Pe])
                    for (let Be in Me[Pe]) ee(Me, "*" === Be ? Pe : Pe + "-" + Be.toLowerCase(), Me[Pe][Be]);
                  else "function" === typeof Me[Pe] && ee(Me, Pe, Me[Pe])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ee = 0; ee < this.plugins.length; ee++) {
            let Pe = this.plugins[ee],
              Be = this.runOnRoot(Pe);
            if (ke(Be)) try {
              await Be
            } catch (Me) {
              throw this.handleError(Me)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Me = this.result.root;
            for (; !Me[ee];) {
              Me[ee] = !0;
              let Be = [de(Me)];
              for (; Be.length > 0;) {
                let ee = this.visitTick(Be);
                if (ke(ee)) try {
                  await ee
                } catch (Pe) {
                  let ee = Be[Be.length - 1].node;
                  throw this.handleError(Pe, ee)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ee, Be] of this.listeners.OnceExit) {
                this.result.lastPlugin = ee;
                try {
                  if ("document" === Me.type) {
                    let ee = Me.nodes.map((ee => Be(ee, this.helpers)));
                    await Promise.all(ee)
                  } else await Be(Me, this.helpers)
                } catch (Pe) {
                  throw this.handleError(Pe)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ee) {
          this.result.lastPlugin = ee;
          try {
            if ("object" === typeof ee && ee.Once) {
              if ("document" === this.result.root.type) {
                let Me = this.result.root.nodes.map((Me => ee.Once(Me, this.helpers)));
                return ke(Me[0]) ? Promise.all(Me) : Me
              }
              return ee.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ee) return ee(this.result.root, this.result)
          } catch (Me) {
            throw this.handleError(Me)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ee = this.result.opts,
            Me = Be;
          ee.syntax && (Me = ee.syntax.stringify), ee.stringifier && (Me = ee.stringifier), Me.stringify && (Me = Me.stringify);
          let fe = new Pe(Me, this.result.root, this.result.opts).generate();
          return this.result.css = fe[0], this.result.map = fe[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ee of this.plugins) {
            if (ke(this.runOnRoot(ee))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Me = this.result.root;
            for (; !Me[ee];) Me[ee] = !0, this.walkSync(Me);
            if (this.listeners.OnceExit)
              if ("document" === Me.type)
                for (let ee of Me.nodes) this.visitSync(this.listeners.OnceExit, ee);
              else this.visitSync(this.listeners.OnceExit, Me)
          }
          return this.result
        }
        then(ee, Me) {
          return this.async().then(ee, Me)
        }
        toString() {
          return this.css
        }
        visitSync(ee, Me) {
          for (let [Be, fe] of ee) {
            let ee;
            this.result.lastPlugin = Be;
            try {
              ee = fe(Me, this.helpers)
            } catch (Pe) {
              throw this.handleError(Pe, Me.proxyOf)
            }
            if ("root" !== Me.type && "document" !== Me.type && !Me.parent) return !0;
            if (ke(ee)) throw this.getAsyncError()
          }
        }
        visitTick(Me) {
          let Pe = Me[Me.length - 1],
            {
              node: Be,
              visitors: fe
            } = Pe;
          if ("root" !== Be.type && "document" !== Be.type && !Be.parent) return void Me.pop();
          if (fe.length > 0 && Pe.visitorIndex < fe.length) {
            let [ee, Me] = fe[Pe.visitorIndex];
            Pe.visitorIndex += 1, Pe.visitorIndex === fe.length && (Pe.visitors = [], Pe.visitorIndex = 0), this.result.lastPlugin = ee;
            try {
              return Me(Be.toProxy(), this.helpers)
            } catch (Ne) {
              throw this.handleError(Ne, Be)
            }
          }
          if (0 !== Pe.iterator) {
            let fe, Ee = Pe.iterator;
            for (; fe = Be.nodes[Be.indexes[Ee]];)
              if (Be.indexes[Ee] += 1, !fe[ee]) return fe[ee] = !0, void Me.push(de(fe));
            Pe.iterator = 0, delete Be.indexes[Ee]
          }
          let Ee = Pe.events;
          for (; Pe.eventIndex < Ee.length;) {
            let Me = Ee[Pe.eventIndex];
            if (Pe.eventIndex += 1, 0 === Me) return void(Be.nodes && Be.nodes.length && (Be[ee] = !0, Pe.iterator = Be.getIterator()));
            if (this.listeners[Me]) return void(Pe.visitors = this.listeners[Me])
          }
          Me.pop()
        }
        walkSync(Me) {
          Me[ee] = !0;
          let Pe = ie(Me);
          for (let Be of Pe)
            if (0 === Be) Me.nodes && Me.each((Me => {
              Me[ee] || this.walkSync(Me)
            }));
            else {
              let ee = this.listeners[Be];
              if (ee && this.visitSync(ee, Me.toProxy())) return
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
      return Re.registerPostcss = ee => {
        Oe = ee
      }, kP = Re, Re.default = Re, Fe.registerLazyResult(Re), Ee.registerLazyResult(Re), kP
    }

    function zP() {
      if (RP) return OP;
      RP = 1;
      let ee = function() {
          if (mP) return dP;
          mP = 1;
          let ee = JP(),
            Me = vP(),
            Pe = (VP(), HP());
          const Be = LP();
          class fe {
            constructor(Pe, fe, Ee) {
              let Ne;
              fe = fe.toString(), this.stringified = !1, this._processor = Pe, this._css = fe, this._opts = Ee, this._map = void 0;
              let Qe = Me;
              this.result = new Be(this._processor, Ne, this._opts), this.result.css = fe;
              let Fe = this;
              Object.defineProperty(this.result, "root", {
                get: () => Fe.root
              });
              let ge = new ee(Qe, Ne, this._opts, fe);
              if (ge.isMap()) {
                let [ee, Me] = ge.generate();
                ee && (this.result.css = ee), Me && (this.result.map = Me)
              } else ge.clearAnnotation(), this.result.css = ge.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ee) {
              return this.async().catch(ee)
            } finally(ee) {
              return this.async().then(ee, ee)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ee, Me) {
              return this.async().then(ee, Me)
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
              let ee, Me = Pe;
              try {
                ee = Me(this._css, this._opts)
              } catch (Be) {
                this.error = Be
              }
              if (this.error) throw this.error;
              return this._root = ee, ee
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return dP = fe, fe.default = fe, dP
        }(),
        Me = qP(),
        Pe = GP(),
        Be = WP();
      class fe {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ee)
        }
        normalize(ee) {
          let Me = [];
          for (let Pe of ee)
            if (!0 === Pe.postcss ? Pe = Pe() : Pe.postcss && (Pe = Pe.postcss), "object" === typeof Pe && Array.isArray(Pe.plugins)) Me = Me.concat(Pe.plugins);
            else if ("object" === typeof Pe && Pe.postcssPlugin) Me.push(Pe);
          else if ("function" === typeof Pe) Me.push(Pe);
          else {
            if ("object" !== typeof Pe || !Pe.parse && !Pe.stringify) throw new Error(Pe + " is not a PostCSS plugin")
          }
          return Me
        }
        process(Pe) {
          let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Be.parser || Be.stringifier || Be.syntax ? new Me(this, Pe, Be) : new ee(this, Pe, Be)
        }
        use(ee) {
          return this.plugins = this.plugins.concat(this.normalize([ee])), this
        }
      }
      return OP = fe, fe.default = fe, Be.registerProcessor(fe), Pe.registerProcessor(fe), OP
    }
    const pP = kM(function() {
      if (rP) return SP;
      rP = 1;
      let ee = SM(),
        Me = AP(),
        Pe = qP(),
        Be = lP(),
        fe = zP(),
        Ee = vP(),
        Ne = function() {
          if (ZP) return uP;
          ZP = 1;
          let ee = AP(),
            Me = oP(),
            Pe = XP(),
            Be = CP(),
            fe = wP(),
            Ee = WP(),
            Ne = TP();

          function Qe(Fe, ge) {
            if (Array.isArray(Fe)) return Fe.map((ee => Qe(ee)));
            let {
              inputs: Ue,
              ...Ke
            } = Fe;
            if (Ue) {
              ge = [];
              for (let ee of Ue) {
                let Pe = {
                  ...ee,
                  __proto__: fe.prototype
                };
                Pe.map && (Pe.map = {
                  ...Pe.map,
                  __proto__: Me.prototype
                }), ge.push(Pe)
              }
            }
            if (Ke.nodes && (Ke.nodes = Fe.nodes.map((ee => Qe(ee, ge)))), Ke.source) {
              let {
                inputId: ee,
                ...Me
              } = Ke.source;
              Ke.source = Me, null != ee && (Ke.source.input = ge[ee])
            }
            if ("root" === Ke.type) return new Ee(Ke);
            if ("decl" === Ke.type) return new ee(Ke);
            if ("rule" === Ke.type) return new Ne(Ke);
            if ("comment" === Ke.type) return new Pe(Ke);
            if ("atrule" === Ke.type) return new Be(Ke);
            throw new Error("Unknown node type: " + Fe.type)
          }
          return uP = Qe, Qe.default = Qe, uP
        }(),
        Qe = GP(),
        Fe = yP(),
        ge = XP(),
        Ue = CP(),
        Ke = LP(),
        ke = wP(),
        ie = HP(),
        de = YP(),
        me = TP(),
        Oe = WP(),
        Re = nP();

      function ue() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return 1 === Me.length && Array.isArray(Me[0]) && (Me = Me[0]), new fe(Me)
      }
      return ue.plugin = function(ee, Me) {
        let Pe, Be = !1;

        function Ee() {
          console && console.warn && !Be && (Be = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ee + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Pe = Me(...arguments);
          return Pe.postcssPlugin = ee, Pe.postcssVersion = (new fe).version, Pe
        }
        return Object.defineProperty(Ee, "postcss", {
          get: () => (Pe || (Pe = Ee()), Pe)
        }), Ee.process = function(ee, Me, Pe) {
          return ue([Ee(Pe)]).process(ee, Me)
        }, Ee
      }, ue.stringify = Ee, ue.parse = ie, ue.fromJSON = Ne, ue.list = de, ue.comment = ee => new ge(ee), ue.atRule = ee => new Ue(ee), ue.decl = ee => new Me(ee), ue.rule = ee => new me(ee), ue.root = ee => new Oe(ee), ue.document = ee => new Qe(ee), ue.CssSyntaxError = ee, ue.Declaration = Me, ue.pY = Be, ue.Processor = fe, ue.Document = Qe, ue.Comment = ge, ue.Warning = Fe, ue.AtRule = Ue, ue.Result = Ke, ue.Input = ke, ue.Rule = me, ue.Root = Oe, ue.Node = Re, Pe.registerPostcss(ue), SP = ue, ue.default = ue, SP
    }());
    pP.stringify, pP.fromJSON, pP.plugin, pP.parse, pP.list, pP.document, pP.comment, pP.atRule, pP.rule, pP.decl, pP.root, pP.CssSyntaxError, pP.Declaration, pP.pY, pP.Processor, pP.Document, pP.Comment, pP.Warning, pP.AtRule, pP.Result, pP.Input, pP.Rule, pP.Root, pP.Node;
    const cP = {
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

    function jP(ee, Me) {
      const Pe = null == Me ? void 0 : Me.stylesWithHoverClass.get(ee);
      if (Pe) return Pe;
      let Be = ee;
      try {
        Be = pP([UM, KM]).process(ee).css
      } catch (fe) {
        console.warn("Failed to adapt css for replay", fe)
      }
      return null == Me || Me.stylesWithHoverClass.set(ee, Be), Be
    }

    function sP() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const hP = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      tP = new WeakSet;

    function eB(ee) {
      if (ee.UNSAFE_allowUnprotectedRebuild) return;
      const Me = ee.doc.defaultView;
      if (Me && (!tP.has(ee.doc) || ! function(ee) {
          if (!ee || "IFRAME" !== ee.tagName) return !1;
          if (!("sandbox" in ee)) return !1;
          const Me = Array.from(ee.sandbox);
          return 1 === Me.length && "allow-same-origin" === Me[0]
        }(Me.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function MB(ee, Me, Pe, Be) {
      const {
        doc: fe,
        hackCss: Ee,
        cache: Ne
      } = Be;
      ee.childNodes.length ? function(ee, Me, Pe, Be) {
        const fe = [];
        for (const Ue of ee.childNodes) Ue.type === Fe.Text && fe.push(Ue);
        const Ee = Me.split("/* rr_split */");
        for (; Ee.length > 1 && Ee.length > fe.length;) Ee.splice(-2, 2, Ee.slice(-2).join(""));
        let Ne = "";
        Pe && (Ne = jP(Ee.join(""), Be));
        let Qe = 0,
          ge = -1;
        for (let Fe = 0; Fe < fe.length && Fe !== Ee.length; Fe++) {
          const ee = fe[Fe];
          let Me = Ee[Fe];
          const Be = Fe < Ee.length - 1 ? Ee[Fe + 1] : null;
          if (Pe && Be) {
            let ee = Qe,
              Pe = Be.length;
            Pe = Math.min(Pe, 30);
            let fe = !1;
            for (; Pe > 2; Pe--) {
              const Me = Be.substring(0, Pe),
                Ee = Ne.substring(Qe).indexOf(Me);
              if (fe = -1 !== Ee, fe) {
                ee += Ee;
                break
              }
            }
            fe || (ee += Me.length), Me = Ne.substring(Qe, ee), Qe = ee
          } else Pe && (Me = Ne.substring(Qe)); - 1 !== ge && (Me = Me.substring(ge)), Be && (-1 !== ge || Me.endsWith("0p") && Be.startsWith("x")) && (ge = Be.indexOf("}"), -1 !== ge && (ge += 1, Me += Be.substring(0, ge))), ee.textContent = Me
        }
      }(ee, Pe, Ee, Ne) : (Ee && (Pe = jP(Pe, Ne)), Me.appendChild(fe.createTextNode(Pe)))
    }

    function PB(ee, Me) {
      var Pe;
      const {
        doc: Be,
        hackCss: fe,
        cache: Ee
      } = Me;
      switch (ee.type) {
        case Fe.Document:
          return Be.implementation.createDocument(null, "", null);
        case Fe.DocumentType:
          return Be.implementation.createDocumentType(ee.name || "html", ee.publicId, ee.systemId);
        case Fe.Element: {
          const fe = function(ee) {
            let Me = cP[ee.tagName] ? cP[ee.tagName] : ee.tagName;
            return "link" === Me && ee.attributes._cssText && (Me = "style"), Me
          }(ee);
          let Ee;
          ee.isSVG ? Ee = Be.createElementNS("http://www.w3.org/2000/svg", fe) : (ee.isCustom && (null == (Pe = Be.defaultView) ? void 0 : Pe.customElements) && !Be.defaultView.customElements.get(ee.tagName) && Be.defaultView.customElements.define(ee.tagName, class extends Be.defaultView.HTMLElement {}), Ee = Be.createElement(fe));
          const Qe = {};
          for (const Pe in ee.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ee.attributes, Pe)) continue;
            let Fe = ee.attributes[Pe];
            if (("option" !== fe || "selected" !== Pe || !1 !== Fe) && null !== Fe)
              if (!0 === Fe && (Fe = ""), Pe.startsWith("rr_")) Qe[Pe] = Fe;
              else {
                if ("string" !== typeof Fe);
                else {
                  if ("style" === fe && "_cssText" === Pe) {
                    MB(ee, Ee, Fe, Me);
                    continue
                  }
                  if ("textarea" === fe && "value" === Pe) {
                    Ee.appendChild(Be.createTextNode(Fe)), ee.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ee.isSVG && "xlink:href" === Pe) Ee.setAttributeNS("http://www.w3.org/1999/xlink", Pe, Fe.toString());
                  else if ("onload" === Pe || "onclick" === Pe || "onmouse" === Pe.substring(0, 7)) Ee.setAttribute("_" + Pe, Fe.toString());
                  else {
                    if ("meta" === fe && "Content-Security-Policy" === ee.attributes["http-equiv"] && "content" === Pe) {
                      Ee.setAttribute("csp-content", Fe.toString());
                      continue
                    }
                    "link" === fe && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === fe && "prefetch" === ee.attributes.rel && "string" === typeof ee.attributes.href && "js" === Je(ee.attributes.href) || ("img" === fe && ee.attributes.srcset && ee.attributes.rr_dataURL ? Ee.setAttribute("rrweb-original-srcset", ee.attributes.srcset) : Ee.setAttribute(Pe, Fe.toString()))
                  }
                } catch (Ne) {}
              }
          }
          for (const Me in Qe) {
            const Pe = Qe[Me];
            if ("canvas" === fe && "rr_dataURL" === Me) {
              const ee = Be.createElement("img");
              ee.onload = () => {
                const Me = Ee.getContext("2d");
                Me && Me.drawImage(ee, 0, 0, ee.width, ee.height)
              }, ee.src = Pe.toString(), Ee.RRNodeType && (Ee.rr_dataURL = Pe.toString())
            } else if ("img" === fe && "rr_dataURL" === Me) {
              const Me = Ee;
              Me.currentSrc.startsWith("data:") || (Me.setAttribute("rrweb-original-src", ee.attributes.src), Me.src = Pe.toString())
            }
            if ("rr_width" === Me) Ee.style.setProperty("width", Pe.toString());
            else if ("rr_height" === Me) Ee.style.setProperty("height", Pe.toString());
            else if ("rr_mediaCurrentTime" === Me && "number" === typeof Pe) Ee.currentTime = Pe;
            else if ("rr_mediaState" === Me) switch (Pe) {
              case "played":
                Ee.play().catch((ee => console.warn("media playback error", ee)));
                break;
              case "paused":
                Ee.pause()
            } else "rr_mediaPlaybackRate" === Me && "number" === typeof Pe ? Ee.playbackRate = Pe : "rr_mediaMuted" === Me && "boolean" === typeof Pe ? Ee.muted = Pe : "rr_mediaLoop" === Me && "boolean" === typeof Pe ? Ee.loop = Pe : "rr_mediaVolume" === Me && "number" === typeof Pe ? Ee.volume = Pe : "rr_open_mode" === Me && Ee.setAttribute("rr_open_mode", Pe)
          }
          if (ee.isShadowHost)
            if (Ee.shadowRoot)
              for (; Ee.shadowRoot.firstChild;) Ee.shadowRoot.removeChild(Ee.shadowRoot.firstChild);
            else Ee.attachShadow({
              mode: "open"
            });
          return "input" !== fe && "textarea" !== fe || Ee.setAttribute("autocomplete", "off"), Ee
        }
        case Fe.Text:
          return ee.isStyle && fe ? Be.createTextNode(jP(ee.textContent, Ee)) : Be.createTextNode(ee.textContent);
        case Fe.CDATA:
          return Be.createCDATASection(ee.textContent);
        case Fe.Comment:
          return Be.createComment(ee.textContent);
        default:
          return null
      }
    }

    function BB(ee, Me) {
      const {
        doc: Pe,
        mirror: Be,
        skipChild: fe = !1,
        hackCss: Ee = !0,
        afterAppend: Ne,
        cache: Qe
      } = Me;
      if (Be.has(ee.id)) {
        const Me = Be.EEe(ee.id),
          Pe = Be.getMeta(Me);
        if (Ue = ee, (ge = Pe) && Ue && ge.type === Ue.type && (ge.type === Fe.Document ? ge.compatMode === Ue.compatMode : ge.type === Fe.DocumentType ? ge.name === Ue.name && ge.publicId === Ue.publicId && ge.systemId === Ue.systemId : ge.type === Fe.Comment || ge.type === Fe.Text || ge.type === Fe.CDATA ? ge.textContent === Ue.textContent : ge.type === Fe.Element && ge.tagName === Ue.tagName && JSON.stringify(ge.attributes) === JSON.stringify(Ue.attributes) && ge.isSVG === Ue.isSVG && ge.needBlock === Ue.needBlock)) return Be.EEe(ee.id)
      }
      var ge, Ue;
      let Ke = PB(ee, {
        doc: Pe,
        hackCss: Ee,
        cache: Qe
      });
      if (!Ke) return null;
      if (ee.rootId && Be.EEe(ee.rootId) !== Pe && Be.replace(ee.rootId, Pe), ee.type === Fe.Document && (Pe.close(), Pe.open(), "BackCompat" === ee.compatMode && ee.childNodes && ee.childNodes[0].type !== Fe.DocumentType && (ee.childNodes[0].type === Fe.Element && "xmlns" in ee.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ee.childNodes[0].attributes.xmlns ? Pe.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Pe.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Ke = Pe), Be.add(Ke, ee), (ee.type === Fe.Document || ee.type === Fe.Element) && !fe)
        for (const ke of ee.childNodes) {
          const Me = BB(ke, {
            doc: Pe,
            mirror: Be,
            skipChild: !1,
            hackCss: Ee,
            afterAppend: Ne,
            cache: Qe
          });
          if (Me) {
            if (ke.isShadow && Se(Ke) && Ke.shadowRoot) Ke.shadowRoot.appendChild(Me);
            else if (ee.type === Fe.Document && ke.type == Fe.Element) {
              const ee = Me;
              let Pe = null;
              ee.childNodes.forEach((ee => {
                "BODY" === ee.nodeName && (Pe = ee)
              })), Pe ? (ee.removeChild(Pe), Ke.appendChild(Me), ee.appendChild(Pe)) : Ke.appendChild(Me)
            } else Ke.appendChild(Me);
            Ne && Ne(Me, ke.id)
          } else console.warn("Failed to rebuild", ke)
        }
      return Ke
    }

    function fB(ee, Me) {
      eB(Me);
      const {
        doc: Pe,
        onVisit: Be,
        hackCss: fe = !0,
        afterAppend: Ee,
        cache: Ne,
        mirror: Qe = new ve
      } = Me, ge = BB(ee, {
        doc: Pe,
        mirror: Qe,
        skipChild: !1,
        hackCss: fe,
        afterAppend: Ee,
        cache: Ne
      });
      return function(ee, Me) {
        for (const Be of ee.getIds()) ee.has(Be) && (Pe = ee.EEe(Be), Me(Pe));
        var Pe
      }(Qe, (ee => {
        Be && Be(ee),
          function(ee, Me) {
            const Pe = Me.getMeta(ee);
            if ((null == Pe ? void 0 : Pe.type) !== Fe.Element) return;
            const Be = ee;
            for (const fe in Pe.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Pe.attributes, fe) || !fe.startsWith("rr_")) continue;
              const ee = Pe.attributes[fe];
              "rr_scrollLeft" === fe && (Be.scrollLeft = ee), "rr_scrollTop" === fe && (Be.scrollTop = ee)
            }
          }(ee, Qe)
      })), ge
    }
    var EB = Object.defineProperty,
      NB = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? EB(ee, Me, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Pe
      }) : ee[Me] = Pe)(ee, "symbol" !== typeof Me ? Me + "" : Me, Pe),
      QB = Object.defineProperty,
      FB = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? QB(ee, Me, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Pe
      }) : ee[Me] = Pe)(ee, "symbol" !== typeof Me ? Me + "" : Me, Pe);
    Date.now().toString();
    let gB = class {
      constructor() {
        FB(this, "idNodeMap", new Map), FB(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Me;
        if (!ee) return -1;
        return (null == (Me = this.getMeta(ee)) ? void 0 : Me.id) ?? -1
      }
      EEe(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Me = this.getId(ee);
        this.idNodeMap.delete(Me), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Me) {
        const Pe = Me.id;
        this.idNodeMap.set(Pe, ee), this.nodeMetaMap.set(ee, Me)
      }
      replace(ee, Me) {
        const Pe = this.EEe(ee);
        if (Pe) {
          const ee = this.nodeMetaMap.get(Pe);
          ee && this.nodeMetaMap.set(Me, ee)
        }
        this.idNodeMap.set(ee, Me)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function UB(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }

    function KB(ee) {
      if (ee.__esModule) return ee;
      var Me = ee.default;
      if ("function" == typeof Me) {
        var Pe = function ee() {
          return this instanceof ee ? Reflect.construct(Me, arguments, this.constructor) : Me.apply(this, arguments)
        };
        Pe.prototype = Me.prototype
      } else Pe = {};
      return Object.defineProperty(Pe, "__esModule", {
        value: !0
      }), Object.keys(ee).forEach((function(Me) {
        var Be = Object.getOwnPropertyDescriptor(ee, Me);
        Object.defineProperty(Pe, Me, Be.get ? Be : {
          enumerable: !0,
          get: function() {
            return ee[Me]
          }
        })
      })), Pe
    }
    var kB, iB = {
      exports: {}
    };

    function dB() {
      if (kB) return iB.exports;
      kB = 1;
      var ee = String,
        Me = function() {
          return {
            isColorSupported: !1,
            reset: ee,
            bold: ee,
            dim: ee,
            italic: ee,
            underline: ee,
            inverse: ee,
            hidden: ee,
            strikethrough: ee,
            black: ee,
            red: ee,
            green: ee,
            yellow: ee,
            blue: ee,
            magenta: ee,
            cyan: ee,
            white: ee,
            gray: ee,
            bgBlack: ee,
            bgRed: ee,
            bgGreen: ee,
            bgYellow: ee,
            bgBlue: ee,
            bgMagenta: ee,
            bgCyan: ee,
            bgWhite: ee
          }
        };
      return iB.exports = Me(), iB.exports.createColors = Me, iB.exports
    }
    const mB = KB(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var OB, RB;

    function uB() {
      if (RB) return OB;
      RB = 1;
      let ee = dB(),
        Me = mB;
      class Pe extends Error {
        constructor(ee, Me, Be, fe, Ee, Ne) {
          super(ee), this.name = "CssSyntaxError", this.reason = ee, Ee && (this.file = Ee), fe && (this.source = fe), Ne && (this.plugin = Ne), "undefined" !== typeof Me && "undefined" !== typeof Be && ("number" === typeof Me ? (this.line = Me, this.column = Be) : (this.line = Me.line, this.column = Me.column, this.endLine = Be.line, this.endColumn = Be.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Pe)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Pe) {
          if (!this.source) return "";
          let Be = this.source;
          null == Pe && (Pe = ee.isColorSupported), Me && Pe && (Be = Me(Be));
          let fe, Ee, Ne = Be.split(/\r?\n/),
            Qe = Math.max(this.line - 3, 0),
            Fe = Math.min(this.line + 2, Ne.length),
            ge = String(Fe).length;
          if (Pe) {
            let {
              bold: Me,
              gray: Pe,
              red: Be
            } = ee.createColors(!0);
            fe = ee => Me(Be(ee)), Ee = ee => Pe(ee)
          } else fe = Ee = ee => ee;
          return Ne.slice(Qe, Fe).map(((ee, Me) => {
            let Pe = Qe + 1 + Me,
              Be = " " + (" " + Pe).slice(-ge) + " | ";
            if (Pe === this.line) {
              let Me = Ee(Be.replace(/\d/g, " ")) + ee.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return fe(">") + Ee(Be) + ee + "\n " + Me + fe("^")
            }
            return " " + Ee(Be) + ee
          })).join("\n")
        }
        toString() {
          let ee = this.showSourceCode();
          return ee && (ee = "\n\n" + ee + "\n"), this.name + ": " + this.message + ee
        }
      }
      return OB = Pe, Pe.default = Pe, OB
    }
    var ZB, SB, rB, IB, DB, bB, vB, nB, AB, aB, oB, wB, JB, XB, lB, GB, VB, yB, LB, CB, WB, YB, TB, xB, HB, qB, zB, pB, cB, jB, sB, hB, tB, ef, Mf, Pf, Bf, ff, Ef, Nf, Qf, Ff, gf, Uf, Kf, kf, df, mf, Of, Rf, uf, Zf, Sf, rf = {};

    function If() {
      return ZB || (ZB = 1, rf.isClean = Symbol("isClean"), rf.my = Symbol("my")), rf
    }

    function Df() {
      if (rB) return SB;
      rB = 1;
      const ee = {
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
      class Me {
        constructor(ee) {
          this.builder = ee
        }
        atrule(ee, Me) {
          let Pe = "@" + ee.name,
            Be = ee.params ? this.rawValue(ee, "params") : "";
          if ("undefined" !== typeof ee.raws.afterName ? Pe += ee.raws.afterName : Be && (Pe += " "), ee.nodes) this.block(ee, Pe + Be);
          else {
            let fe = (ee.raws.between || "") + (Me ? ";" : "");
            this.builder(Pe + Be + fe, ee)
          }
        }
        beforeAfter(ee, Me) {
          let Pe;
          Pe = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Me ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
          let Be = ee.parent,
            fe = 0;
          for (; Be && "root" !== Be.type;) fe += 1, Be = Be.parent;
          if (Pe.includes("\n")) {
            let Me = this.raw(ee, null, "indent");
            if (Me.length)
              for (let ee = 0; ee < fe; ee++) Pe += Me
          }
          return Pe
        }
        block(ee, Me) {
          let Pe, Be = this.raw(ee, "between", "beforeOpen");
          this.builder(Me + Be + "{", ee, "start"), ee.nodes && ee.nodes.length ? (this.body(ee), Pe = this.raw(ee, "after")) : Pe = this.raw(ee, "after", "emptyBody"), Pe && this.builder(Pe), this.builder("}", ee, "end")
        }
        body(ee) {
          let Me = ee.nodes.length - 1;
          for (; Me > 0 && "comment" === ee.nodes[Me].type;) Me -= 1;
          let Pe = this.raw(ee, "semicolon");
          for (let Be = 0; Be < ee.nodes.length; Be++) {
            let fe = ee.nodes[Be],
              Ee = this.raw(fe, "before");
            Ee && this.builder(Ee), this.stringify(fe, Me !== Be || Pe)
          }
        }
        comment(ee) {
          let Me = this.raw(ee, "left", "commentLeft"),
            Pe = this.raw(ee, "right", "commentRight");
          this.builder("/*" + Me + ee.text + Pe + "*/", ee)
        }
        decl(ee, Me) {
          let Pe = this.raw(ee, "between", "colon"),
            Be = ee.prop + Pe + this.rawValue(ee, "value");
          ee.important && (Be += ee.raws.important || " !important"), Me && (Be += ";"), this.builder(Be, ee)
        }
        document(ee) {
          this.body(ee)
        }
        raw(Me, Pe, Be) {
          let fe;
          if (Be || (Be = Pe), Pe && (fe = Me.raws[Pe], "undefined" !== typeof fe)) return fe;
          let Ee = Me.parent;
          if ("before" === Be) {
            if (!Ee || "root" === Ee.type && Ee.first === Me) return "";
            if (Ee && "document" === Ee.type) return ""
          }
          if (!Ee) return ee[Be];
          let Ne = Me.root();
          if (Ne.rawCache || (Ne.rawCache = {}), "undefined" !== typeof Ne.rawCache[Be]) return Ne.rawCache[Be];
          if ("before" === Be || "after" === Be) return this.beforeAfter(Me, Be);
          {
            let ee = "raw" + ((Qe = Be)[0].toUpperCase() + Qe.slice(1));
            this[ee] ? fe = this[ee](Ne, Me) : Ne.walk((ee => {
              if (fe = ee.raws[Pe], "undefined" !== typeof fe) return !1
            }))
          }
          var Qe;
          return "undefined" === typeof fe && (fe = ee[Be]), Ne.rawCache[Be] = fe, fe
        }
        rawBeforeClose(ee) {
          let Me;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Me = ee.raws.after, Me.includes("\n") && (Me = Me.replace(/[^\n]+$/, "")), !1
          })), Me && (Me = Me.replace(/\S/g, "")), Me
        }
        rawBeforeComment(ee, Me) {
          let Pe;
          return ee.walkComments((ee => {
            if ("undefined" !== typeof ee.raws.before) return Pe = ee.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Pe ? Pe = this.raw(Me, null, "beforeDecl") : Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawBeforeDecl(ee, Me) {
          let Pe;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.before) return Pe = ee.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Pe ? Pe = this.raw(Me, null, "beforeRule") : Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawBeforeOpen(ee) {
          let Me;
          return ee.walk((ee => {
            if ("decl" !== ee.type && (Me = ee.raws.between, "undefined" !== typeof Me)) return !1
          })), Me
        }
        rawBeforeRule(ee) {
          let Me;
          return ee.walk((Pe => {
            if (Pe.nodes && (Pe.parent !== ee || ee.first !== Pe) && "undefined" !== typeof Pe.raws.before) return Me = Pe.raws.before, Me.includes("\n") && (Me = Me.replace(/[^\n]+$/, "")), !1
          })), Me && (Me = Me.replace(/\S/g, "")), Me
        }
        rawColon(ee) {
          let Me;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.between) return Me = ee.raws.between.replace(/[^\s:]/g, ""), !1
          })), Me
        }
        rawEmptyBody(ee) {
          let Me;
          return ee.walk((ee => {
            if (ee.nodes && 0 === ee.nodes.length && (Me = ee.raws.after, "undefined" !== typeof Me)) return !1
          })), Me
        }
        rawIndent(ee) {
          if (ee.raws.indent) return ee.raws.indent;
          let Me;
          return ee.walk((Pe => {
            let Be = Pe.parent;
            if (Be && Be !== ee && Be.parent && Be.parent === ee && "undefined" !== typeof Pe.raws.before) {
              let ee = Pe.raws.before.split("\n");
              return Me = ee[ee.length - 1], Me = Me.replace(/\S/g, ""), !1
            }
          })), Me
        }
        rawSemicolon(ee) {
          let Me;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Me = ee.raws.semicolon, "undefined" !== typeof Me)) return !1
          })), Me
        }
        rawValue(ee, Me) {
          let Pe = ee[Me],
            Be = ee.raws[Me];
          return Be && Be.value === Pe ? Be.raw : Pe
        }
        root(ee) {
          this.body(ee), ee.raws.after && this.builder(ee.raws.after)
        }
        rule(ee) {
          this.block(ee, this.rawValue(ee, "selector")), ee.raws.ownSemicolon && this.builder(ee.raws.ownSemicolon, ee, "end")
        }
        stringify(ee, Me) {
          if (!this[ee.type]) throw new Error("Unknown AST node type " + ee.type + ". Maybe you need to change PostCSS stringifier.");
          this[ee.type](ee, Me)
        }
      }
      return SB = Me, Me.default = Me, SB
    }

    function bf() {
      if (DB) return IB;
      DB = 1;
      let ee = Df();

      function Me(Me, Pe) {
        new ee(Pe).stringify(Me)
      }
      return IB = Me, Me.default = Me, IB
    }

    function vf() {
      if (vB) return bB;
      vB = 1;
      let {
        isClean: ee,
        my: Me
      } = If(), Pe = uB(), Be = Df(), fe = bf();

      function Ee(ee, Me) {
        let Pe = new ee.constructor;
        for (let Be in ee) {
          if (!Object.prototype.hasOwnProperty.call(ee, Be)) continue;
          if ("proxyCache" === Be) continue;
          let fe = ee[Be],
            Ne = typeof fe;
          "parent" === Be && "object" === Ne ? Me && (Pe[Be] = Me) : "source" === Be ? Pe[Be] = fe : Array.isArray(fe) ? Pe[Be] = fe.map((ee => Ee(ee, Pe))) : ("object" === Ne && null !== fe && (fe = Ee(fe)), Pe[Be] = fe)
        }
        return Pe
      }
      class Ne {
        constructor() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ee] = !1, this[Me] = !0;
          for (let ee in Pe)
            if ("nodes" === ee) {
              this.nodes = [];
              for (let Me of Pe[ee]) "function" === typeof Me.clone ? this.append(Me.clone()) : this.append(Me)
            } else this[ee] = Pe[ee]
        }
        addToError(ee) {
          if (ee.postcssNode = this, ee.stack && this.source && /\n\s{4}at /.test(ee.stack)) {
            let Me = this.source;
            ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Me.input.from}:${Me.start.line}:${Me.start.column}$&`)
          }
          return ee
        }
        after(ee) {
          return this.parent.insertAfter(this, ee), this
        }
        assign() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Me in ee) this[Me] = ee[Me];
          return this
        }
        before(ee) {
          return this.parent.insertBefore(this, ee), this
        }
        cleanRaws(ee) {
          delete this.raws.before, delete this.raws.after, ee || delete this.raws.between
        }
        clone() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Me = Ee(this);
          for (let Pe in ee) Me[Pe] = ee[Pe];
          return Me
        }
        cloneAfter() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Me = this.clone(ee);
          return this.parent.insertAfter(this, Me), Me
        }
        cloneBefore() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Me = this.clone(ee);
          return this.parent.insertBefore(this, Me), Me
        }
        error(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Pe,
              start: Be
            } = this.rangeBy(Me);
            return this.source.input.error(ee, {
              column: Be.column,
              line: Be.line
            }, {
              column: Pe.column,
              line: Pe.line
            }, Me)
          }
          return new Pe(ee)
        }
        getProxyProcessor() {
          return {
            get: (ee, Me) => "proxyOf" === Me ? ee : "root" === Me ? () => ee.root().toProxy() : ee[Me],
            set: (ee, Me, Pe) => (ee[Me] === Pe || (ee[Me] = Pe, "prop" !== Me && "value" !== Me && "name" !== Me && "params" !== Me && "important" !== Me && "text" !== Me || ee.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ee]) {
            this[ee] = !1;
            let Me = this;
            for (; Me = Me.parent;) Me[ee] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee + 1]
        }
        positionBy(ee, Me) {
          let Pe = this.source.start;
          if (ee.index) Pe = this.positionInside(ee.index, Me);
          else if (ee.word) {
            let Be = (Me = this.toString()).indexOf(ee.word); - 1 !== Be && (Pe = this.positionInside(Be, Me))
          }
          return Pe
        }
        positionInside(ee, Me) {
          let Pe = Me || this.toString(),
            Be = this.source.start.column,
            fe = this.source.start.line;
          for (let Ee = 0; Ee < ee; Ee++) "\n" === Pe[Ee] ? (Be = 1, fe += 1) : Be += 1;
          return {
            column: Be,
            line: fe
          }
        }
        prev() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee - 1]
        }
        rangeBy(ee) {
          let Me = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Pe = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Me.column + 1,
              line: Me.line
            };
          if (ee.word) {
            let Be = this.toString(),
              fe = Be.indexOf(ee.word); - 1 !== fe && (Me = this.positionInside(fe, Be), Pe = this.positionInside(fe + ee.word.length, Be))
          } else ee.start ? Me = {
            column: ee.start.column,
            line: ee.start.line
          } : ee.index && (Me = this.positionInside(ee.index)), ee.end ? Pe = {
            column: ee.end.column,
            line: ee.end.line
          } : "number" === typeof ee.endIndex ? Pe = this.positionInside(ee.endIndex) : ee.index && (Pe = this.positionInside(ee.index + 1));
          return (Pe.line < Me.line || Pe.line === Me.line && Pe.column <= Me.column) && (Pe = {
            column: Me.column + 1,
            line: Me.line
          }), {
            end: Pe,
            start: Me
          }
        }
        raw(ee, Me) {
          return (new Be).raw(this, ee, Me)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Be = this,
              fe = !1;
            for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
            for (let ee of Me) ee === this ? fe = !0 : fe ? (this.parent.insertAfter(Be, ee), Be = ee) : this.parent.insertBefore(Be, ee);
            fe || this.remove()
          }
          return this
        }
        root() {
          let ee = this;
          for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
          return ee
        }
        toJSON(ee, Me) {
          let Pe = {},
            Be = null == Me;
          Me = Me || new Map;
          let fe = 0;
          for (let Ee in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ee)) continue;
            if ("parent" === Ee || "proxyCache" === Ee) continue;
            let ee = this[Ee];
            if (Array.isArray(ee)) Pe[Ee] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Me) : ee));
            else if ("object" === typeof ee && ee.toJSON) Pe[Ee] = ee.toJSON(null, Me);
            else if ("source" === Ee) {
              let Be = Me.get(ee.input);
              null == Be && (Be = fe, Me.set(ee.input, fe), fe++), Pe[Ee] = {
                end: ee.end,
                inputId: Be,
                start: ee.start
              }
            } else Pe[Ee] = ee
          }
          return Be && (Pe.inputs = [...Me.keys()].map((ee => ee.toJSON()))), Pe
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe;
          ee.stringify && (ee = ee.stringify);
          let Me = "";
          return ee(this, (ee => {
            Me += ee
          })), Me
        }
        warn(ee, Me, Pe) {
          let Be = {
            node: this
          };
          for (let fe in Pe) Be[fe] = Pe[fe];
          return ee.warn(Me, Be)
        }
        get proxyOf() {
          return this
        }
      }
      return bB = Ne, Ne.default = Ne, bB
    }

    function nf() {
      if (AB) return nB;
      AB = 1;
      let ee = vf();
      class Me extends ee {
        constructor(ee) {
          ee && "undefined" !== typeof ee.value && "string" !== typeof ee.value && (ee = {
            ...ee,
            value: String(ee.value)
          }), super(ee), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return nB = Me, Me.default = Me, nB
    }

    function Af() {
      if (oB) return aB;
      oB = 1;
      return aB = {
        nanoid: function() {
          let ee = "",
            Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Me--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ee
        },
        customAlphabet: function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Pe = "",
              Be = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me;
            for (; Be--;) Pe += ee[Math.random() * ee.length | 0];
            return Pe
          }
        }
      }, aB
    }

    function af() {
      if (JB) return wB;
      JB = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Me
      } = mB, {
        existsSync: Pe,
        readFileSync: Be
      } = mB, {
        dirname: fe,
        join: Ee
      } = mB;
      class Ne {
        constructor(ee, Me) {
          if (!1 === Me.map) return;
          this.loadAnnotation(ee), this.inline = this.startWith(this.annotation, "data:");
          let Pe = Me.map ? Me.map.prev : void 0,
            Be = this.loadMap(Me.from, Pe);
          !this.mapFile && Me.from && (this.mapFile = Me.from), this.mapFile && (this.root = fe(this.mapFile)), Be && (this.text = Be)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ee(this.text)), this.consumerCache
        }
        decodeInline(ee) {
          if (/^data:application\/json;charset=utf-?8,/.test(ee) || /^data:application\/json,/.test(ee)) return decodeURIComponent(ee.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ee) || /^data:application\/json;base64,/.test(ee)) return Me = ee.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Me, "base64").toString() : window.atob(Me);
          var Me;
          let Pe = ee.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Pe)
        }
        getAnnotationURL(ee) {
          return ee.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ee) {
          return "object" === typeof ee && ("string" === typeof ee.mappings || "string" === typeof ee._mappings || Array.isArray(ee.sections))
        }
        loadAnnotation(ee) {
          let Me = ee.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Me) return;
          let Pe = ee.lastIndexOf(Me.pop()),
            Be = ee.indexOf("*/", Pe);
          Pe > -1 && Be > -1 && (this.annotation = this.getAnnotationURL(ee.substring(Pe, Be)))
        }
        loadFile(ee) {
          if (this.root = fe(ee), Pe(ee)) return this.mapFile = ee, Be(ee, "utf-8").toString().trim()
        }
        loadMap(Pe, Be) {
          if (!1 === Be) return !1;
          if (Be) {
            if ("string" === typeof Be) return Be;
            if ("function" !== typeof Be) {
              if (Be instanceof ee) return Me.fromSourceMap(Be).toString();
              if (Be instanceof Me) return Be.toString();
              if (this.isMap(Be)) return JSON.stringify(Be);
              throw new Error("Unsupported previous source map format: " + Be.toString())
            } {
              let ee = Be(Pe);
              if (ee) {
                let Me = this.loadFile(ee);
                if (!Me) throw new Error("Unable to load previous source map: " + ee.toString());
                return Me
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ee = this.annotation;
              return Pe && (ee = Ee(fe(Pe), ee)), this.loadFile(ee)
            }
          }
        }
        startWith(ee, Me) {
          return !!ee && ee.substr(0, Me.length) === Me
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return wB = Ne, Ne.default = Ne, wB
    }

    function of() {
      if (lB) return XB;
      lB = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Me
      } = mB, {
        fileURLToPath: Pe,
        pathToFileURL: Be
      } = mB, {
        isAbsolute: fe,
        resolve: Ee
      } = mB, {
        nanoid: Ne
      } = Af(), Qe = mB, Fe = uB(), ge = af(), Ue = Symbol("fromOffsetCache"), Ke = Boolean(ee && Me), ke = Boolean(Ee && fe);
      class ie {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
          if (this.css = ee.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Me.from && (!ke || /^\w+:\/\//.test(Me.from) || fe(Me.from) ? this.file = Me.from : this.file = Ee(Me.from)), ke && Ke) {
            let ee = new ge(this.css, Me);
            if (ee.text) {
              this.map = ee;
              let Me = ee.consumer().file;
              !this.file && Me && (this.file = this.mapResolve(Me))
            }
          }
          this.file || (this.id = "<input css " + Ne(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ee, Me, Pe) {
          let fe, Ee, Ne, Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Me && "object" === typeof Me) {
            let ee = Me,
              Be = Pe;
            if ("number" === typeof ee.offset) {
              let Be = this.fromOffset(ee.offset);
              Me = Be.line, Pe = Be.col
            } else Me = ee.line, Pe = ee.column;
            if ("number" === typeof Be.offset) {
              let ee = this.fromOffset(Be.offset);
              Ee = ee.line, Ne = ee.col
            } else Ee = Be.line, Ne = Be.column
          } else if (!Pe) {
            let ee = this.fromOffset(Me);
            Me = ee.line, Pe = ee.col
          }
          let ge = this.origin(Me, Pe, Ee, Ne);
          return fe = ge ? new Fe(ee, void 0 === ge.endLine ? ge.line : {
            column: ge.column,
            line: ge.line
          }, void 0 === ge.endLine ? ge.column : {
            column: ge.endColumn,
            line: ge.endLine
          }, ge.source, ge.file, Qe.plugin) : new Fe(ee, void 0 === Ee ? Me : {
            column: Pe,
            line: Me
          }, void 0 === Ee ? Pe : {
            column: Ne,
            line: Ee
          }, this.css, this.file, Qe.plugin), fe.input = {
            column: Pe,
            endColumn: Ne,
            endLine: Ee,
            line: Me,
            source: this.css
          }, this.file && (Be && (fe.input.url = Be(this.file).toString()), fe.input.file = this.file), fe
        }
        fromOffset(ee) {
          let Me, Pe;
          if (this[Ue]) Pe = this[Ue];
          else {
            let ee = this.css.split("\n");
            Pe = new Array(ee.length);
            let Me = 0;
            for (let Be = 0, fe = ee.length; Be < fe; Be++) Pe[Be] = Me, Me += ee[Be].length + 1;
            this[Ue] = Pe
          }
          Me = Pe[Pe.length - 1];
          let Be = 0;
          if (ee >= Me) Be = Pe.length - 1;
          else {
            let Me, fe = Pe.length - 2;
            for (; Be < fe;)
              if (Me = Be + (fe - Be >> 1), ee < Pe[Me]) fe = Me - 1;
              else {
                if (!(ee >= Pe[Me + 1])) {
                  Be = Me;
                  break
                }
                Be = Me + 1
              }
          }
          return {
            col: ee - Pe[Be] + 1,
            line: Be + 1
          }
        }
        mapResolve(ee) {
          return /^\w+:\/\//.test(ee) ? ee : Ee(this.map.consumer().sourceRoot || this.map.root || ".", ee)
        }
        origin(ee, Me, Ee, Ne) {
          if (!this.map) return !1;
          let Qe, Fe, ge = this.map.consumer(),
            Ue = ge.originalPositionFor({
              column: Me,
              line: ee
            });
          if (!Ue.source) return !1;
          "number" === typeof Ee && (Qe = ge.originalPositionFor({
            column: Ne,
            line: Ee
          })), Fe = fe(Ue.source) ? Be(Ue.source) : new URL(Ue.source, this.map.consumer().sourceRoot || Be(this.map.mapFile));
          let Ke = {
            column: Ue.column,
            endColumn: Qe && Qe.column,
            endLine: Qe && Qe.line,
            line: Ue.line,
            url: Fe.toString()
          };
          if ("file:" === Fe.protocol) {
            if (!Pe) throw new Error("file: protocol is not available in this PostCSS build");
            Ke.file = Pe(Fe)
          }
          let ke = ge.sourceContentFor(Ue.source);
          return ke && (Ke.source = ke), Ke
        }
        toJSON() {
          let ee = {};
          for (let Me of ["hasBOM", "css", "file", "id"]) null != this[Me] && (ee[Me] = this[Me]);
          return this.map && (ee.map = {
            ...this.map
          }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
        }
        get from() {
          return this.file || this.id
        }
      }
      return XB = ie, ie.default = ie, Qe && Qe.registerInput && Qe.registerInput(ie), XB
    }

    function wf() {
      if (VB) return GB;
      VB = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Me
      } = mB, {
        dirname: Pe,
        relative: Be,
        resolve: fe,
        sep: Ee
      } = mB, {
        pathToFileURL: Ne
      } = mB, Qe = of(), Fe = Boolean(ee && Me), ge = Boolean(Pe && fe && Be && Ee);
      return GB = class {
        constructor(ee, Me, Pe, Be) {
          this.stringify = ee, this.mapOpts = Pe.map || {}, this.root = Me, this.opts = Pe, this.css = Be, this.originalCSS = Be, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ee;
          ee = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Me = "\n";
          this.css.includes("\r\n") && (Me = "\r\n"), this.css += Me + "/*# sourceMappingURL=" + ee + " */"
        }
        applyPrevMaps() {
          for (let Me of this.previous()) {
            let Be, fe = this.toUrl(this.path(Me.file)),
              Ee = Me.root || Pe(Me.file);
            !1 === this.mapOpts.sourcesContent ? (Be = new ee(Me.text), Be.sourcesContent && (Be.sourcesContent = null)) : Be = Me.consumer(), this.map.applySourceMap(Be, fe, this.toUrl(this.path(Ee)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ee;
              for (let Me = this.root.nodes.length - 1; Me >= 0; Me--) ee = this.root.nodes[Me], "comment" === ee.type && 0 === ee.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Me)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), ge && Fe && this.isMap()) return this.generateMap();
          {
            let ee = "";
            return this.stringify(this.root, (Me => {
              ee += Me
            })), [ee]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ee = this.previous()[0].consumer();
            ee.file = this.outputFile(), this.map = Me.fromSourceMap(ee, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Me({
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
          this.css = "", this.map = new Me({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ee, Pe, Be = 1,
            fe = 1,
            Ee = "<no source>",
            Ne = {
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
          this.stringify(this.root, ((Me, Qe, Fe) => {
            if (this.css += Me, Qe && "end" !== Fe && (Ne.generated.line = Be, Ne.generated.column = fe - 1, Qe.source && Qe.source.start ? (Ne.source = this.sourcePath(Qe), Ne.original.line = Qe.source.start.line, Ne.original.column = Qe.source.start.column - 1, this.map.addMapping(Ne)) : (Ne.source = Ee, Ne.original.line = 1, Ne.original.column = 0, this.map.addMapping(Ne))), ee = Me.match(/\n/g), ee ? (Be += ee.length, Pe = Me.lastIndexOf("\n"), fe = Me.length - Pe) : fe += Me.length, Qe && "start" !== Fe) {
              let ee = Qe.parent || {
                raws: {}
              };
              ("decl" === Qe.type || "atrule" === Qe.type && !Qe.nodes) && Qe === ee.last && !ee.raws.semicolon || (Qe.source && Qe.source.end ? (Ne.source = this.sourcePath(Qe), Ne.original.line = Qe.source.end.line, Ne.original.column = Qe.source.end.column - 1, Ne.generated.line = Be, Ne.generated.column = fe - 2, this.map.addMapping(Ne)) : (Ne.source = Ee, Ne.original.line = 1, Ne.original.column = 0, Ne.generated.line = Be, Ne.generated.column = fe - 1, this.map.addMapping(Ne)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ee => ee.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ee = this.mapOpts.annotation;
          return ("undefined" === typeof ee || !0 === ee) && (!this.previous().length || this.previous().some((ee => ee.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ee => ee.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ee) {
          if (this.mapOpts.absolute) return ee;
          if (60 === ee.charCodeAt(0)) return ee;
          if (/^\w+:\/\//.test(ee)) return ee;
          let Me = this.memoizedPaths.get(ee);
          if (Me) return Me;
          let Ee = this.opts.to ? Pe(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ee = Pe(fe(Ee, this.mapOpts.annotation)));
          let Ne = Be(Ee, ee);
          return this.memoizedPaths.set(ee, Ne), Ne
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ee => {
              if (ee.source && ee.source.input.map) {
                let Me = ee.source.input.map;
                this.previousMaps.includes(Me) || this.previousMaps.push(Me)
              }
            }));
            else {
              let ee = new Qe(this.originalCSS, this.opts);
              ee.map && this.previousMaps.push(ee.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ee = {};
          if (this.root) this.root.walk((Me => {
            if (Me.source) {
              let Pe = Me.source.input.from;
              if (Pe && !ee[Pe]) {
                ee[Pe] = !0;
                let Be = this.usesFileUrls ? this.toFileUrl(Pe) : this.toUrl(this.path(Pe));
                this.map.setSourceContent(Be, Me.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ee = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ee, this.css)
          }
        }
        sourcePath(ee) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ee.source.input.from) : this.toUrl(this.path(ee.source.input.from))
        }
        toBase64(ee) {
          return Buffer ? Buffer.from(ee).toString("base64") : window.btoa(unescape(encodeURIComponent(ee)))
        }
        toFileUrl(ee) {
          let Me = this.memoizedFileURLs.get(ee);
          if (Me) return Me;
          if (Ne) {
            let Me = Ne(ee).toString();
            return this.memoizedFileURLs.set(ee, Me), Me
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ee) {
          let Me = this.memoizedURLs.get(ee);
          if (Me) return Me;
          "\\" === Ee && (ee = ee.replace(/\\/g, "/"));
          let Pe = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ee, Pe), Pe
        }
      }
    }

    function Jf() {
      if (LB) return yB;
      LB = 1;
      let ee = vf();
      class Me extends ee {
        constructor(ee) {
          super(ee), this.type = "comment"
        }
      }
      return yB = Me, Me.default = Me, yB
    }

    function Xf() {
      if (WB) return CB;
      WB = 1;
      let ee, Me, Pe, Be, {
          isClean: fe,
          my: Ee
        } = If(),
        Ne = nf(),
        Qe = Jf(),
        Fe = vf();

      function ge(ee) {
        return ee.map((ee => (ee.nodes && (ee.nodes = ge(ee.nodes)), delete ee.source, ee)))
      }

      function Ue(ee) {
        if (ee[fe] = !1, ee.proxyOf.nodes)
          for (let Me of ee.proxyOf.nodes) Ue(Me)
      }
      class Ke extends Fe {
        append() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          for (let Be of Me) {
            let ee = this.normalize(Be, this.last);
            for (let Me of ee) this.proxyOf.nodes.push(Me)
          }
          return this.markDirty(), this
        }
        cleanRaws(ee) {
          if (super.cleanRaws(ee), this.nodes)
            for (let Me of this.nodes) Me.cleanRaws(ee)
        }
        each(ee) {
          if (!this.proxyOf.nodes) return;
          let Me, Pe, Be = this.getIterator();
          for (; this.indexes[Be] < this.proxyOf.nodes.length && (Me = this.indexes[Be], Pe = ee(this.proxyOf.nodes[Me], Me), !1 !== Pe);) this.indexes[Be] += 1;
          return delete this.indexes[Be], Pe
        }
        every(ee) {
          return this.nodes.every(ee)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ee = this.lastEach;
          return this.indexes[ee] = 0, ee
        }
        getProxyProcessor() {
          return {
            get: (ee, Me) => "proxyOf" === Me ? ee : ee[Me] ? "each" === Me || "string" === typeof Me && Me.startsWith("walk") ? function() {
              for (var Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
              return ee[Me](...Be.map((ee => "function" === typeof ee ? (Me, Pe) => ee(Me.toProxy(), Pe) : ee)))
            } : "every" === Me || "some" === Me ? Pe => ee[Me]((function(ee) {
              for (var Me = arguments.length, Be = new Array(Me > 1 ? Me - 1 : 0), fe = 1; fe < Me; fe++) Be[fe - 1] = arguments[fe];
              return Pe(ee.toProxy(), ...Be)
            })) : "root" === Me ? () => ee.root().toProxy() : "nodes" === Me ? ee.nodes.map((ee => ee.toProxy())) : "first" === Me || "last" === Me ? ee[Me].toProxy() : ee[Me] : ee[Me],
            set: (ee, Me, Pe) => (ee[Me] === Pe || (ee[Me] = Pe, "name" !== Me && "params" !== Me && "selector" !== Me || ee.markDirty()), !0)
          }
        }
        index(ee) {
          return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
        }
        insertAfter(ee, Me) {
          let Pe, Be = this.index(ee),
            fe = this.normalize(Me, this.proxyOf.nodes[Be]).reverse();
          Be = this.index(ee);
          for (let Ee of fe) this.proxyOf.nodes.splice(Be + 1, 0, Ee);
          for (let Ee in this.indexes) Pe = this.indexes[Ee], Be < Pe && (this.indexes[Ee] = Pe + fe.length);
          return this.markDirty(), this
        }
        insertBefore(ee, Me) {
          let Pe, Be = this.index(ee),
            fe = 0 === Be && "prepend",
            Ee = this.normalize(Me, this.proxyOf.nodes[Be], fe).reverse();
          Be = this.index(ee);
          for (let Ne of Ee) this.proxyOf.nodes.splice(Be, 0, Ne);
          for (let Ne in this.indexes) Pe = this.indexes[Ne], Be <= Pe && (this.indexes[Ne] = Pe + Ee.length);
          return this.markDirty(), this
        }
        normalize(Be, Fe) {
          if ("string" === typeof Be) Be = ge(ee(Be).nodes);
          else if ("undefined" === typeof Be) Be = [];
          else if (Array.isArray(Be)) {
            Be = Be.slice(0);
            for (let ee of Be) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if ("root" === Be.type && "document" !== this.type) {
            Be = Be.nodes.slice(0);
            for (let ee of Be) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if (Be.type) Be = [Be];
          else if (Be.prop) {
            if ("undefined" === typeof Be.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Be.value && (Be.value = String(Be.value)), Be = [new Ne(Be)]
          } else if (Be.selector) Be = [new Me(Be)];
          else if (Be.name) Be = [new Pe(Be)];
          else {
            if (!Be.text) throw new Error("Unknown node type in node creation");
            Be = [new Qe(Be)]
          }
          return Be.map((ee => (ee[Ee] || Ke.rebuild(ee), (ee = ee.proxyOf).parent && ee.parent.removeChild(ee), ee[fe] && Ue(ee), "undefined" === typeof ee.raws.before && Fe && "undefined" !== typeof Fe.raws.before && (ee.raws.before = Fe.raws.before.replace(/\S/g, "")), ee.parent = this.proxyOf, ee)))
        }
        prepend() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          Me = Me.reverse();
          for (let Be of Me) {
            let ee = this.normalize(Be, this.first, "prepend").reverse();
            for (let Me of ee) this.proxyOf.nodes.unshift(Me);
            for (let Me in this.indexes) this.indexes[Me] = this.indexes[Me] + ee.length
          }
          return this.markDirty(), this
        }
        push(ee) {
          return ee.parent = this, this.proxyOf.nodes.push(ee), this
        }
        removeAll() {
          for (let ee of this.proxyOf.nodes) ee.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ee) {
          let Me;
          ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
          for (let Pe in this.indexes) Me = this.indexes[Pe], Me >= ee && (this.indexes[Pe] = Me - 1);
          return this.markDirty(), this
        }
        replaceValues(ee, Me, Pe) {
          return Pe || (Pe = Me, Me = {}), this.walkDecls((Be => {
            Me.props && !Me.props.includes(Be.prop) || Me.fast && !Be.value.includes(Me.fast) || (Be.value = Be.value.replace(ee, Pe))
          })), this.markDirty(), this
        }
        some(ee) {
          return this.nodes.some(ee)
        }
        walk(ee) {
          return this.each(((Me, Pe) => {
            let Be;
            try {
              Be = ee(Me, Pe)
            } catch (fe) {
              throw Me.addToError(fe)
            }
            return !1 !== Be && Me.walk && (Be = Me.walk(ee)), Be
          }))
        }
        walkAtRules(ee, Me) {
          return Me ? ee instanceof RegExp ? this.walk(((Pe, Be) => {
            if ("atrule" === Pe.type && ee.test(Pe.name)) return Me(Pe, Be)
          })) : this.walk(((Pe, Be) => {
            if ("atrule" === Pe.type && Pe.name === ee) return Me(Pe, Be)
          })) : (Me = ee, this.walk(((ee, Pe) => {
            if ("atrule" === ee.type) return Me(ee, Pe)
          })))
        }
        walkComments(ee) {
          return this.walk(((Me, Pe) => {
            if ("comment" === Me.type) return ee(Me, Pe)
          }))
        }
        walkDecls(ee, Me) {
          return Me ? ee instanceof RegExp ? this.walk(((Pe, Be) => {
            if ("decl" === Pe.type && ee.test(Pe.prop)) return Me(Pe, Be)
          })) : this.walk(((Pe, Be) => {
            if ("decl" === Pe.type && Pe.prop === ee) return Me(Pe, Be)
          })) : (Me = ee, this.walk(((ee, Pe) => {
            if ("decl" === ee.type) return Me(ee, Pe)
          })))
        }
        walkRules(ee, Me) {
          return Me ? ee instanceof RegExp ? this.walk(((Pe, Be) => {
            if ("rule" === Pe.type && ee.test(Pe.selector)) return Me(Pe, Be)
          })) : this.walk(((Pe, Be) => {
            if ("rule" === Pe.type && Pe.selector === ee) return Me(Pe, Be)
          })) : (Me = ee, this.walk(((ee, Pe) => {
            if ("rule" === ee.type) return Me(ee, Pe)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ke.registerParse = Me => {
        ee = Me
      }, Ke.registerRule = ee => {
        Me = ee
      }, Ke.registerAtRule = ee => {
        Pe = ee
      }, Ke.registerRoot = ee => {
        Be = ee
      }, CB = Ke, Ke.default = Ke, Ke.rebuild = ee => {
        "atrule" === ee.type ? Object.setPrototypeOf(ee, Pe.prototype) : "rule" === ee.type ? Object.setPrototypeOf(ee, Me.prototype) : "decl" === ee.type ? Object.setPrototypeOf(ee, Ne.prototype) : "comment" === ee.type ? Object.setPrototypeOf(ee, Qe.prototype) : "root" === ee.type && Object.setPrototypeOf(ee, Be.prototype), ee[Ee] = !0, ee.nodes && ee.nodes.forEach((ee => {
          Ke.rebuild(ee)
        }))
      }, CB
    }

    function lf() {
      if (TB) return YB;
      TB = 1;
      let ee, Me, Pe = Xf();
      class Be extends Pe {
        constructor(ee) {
          super({
            type: "document",
            ...ee
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Me, this, Pe).stringify()
        }
      }
      return Be.registerLazyResult = Me => {
        ee = Me
      }, Be.registerProcessor = ee => {
        Me = ee
      }, YB = Be, Be.default = Be, YB
    }

    function Gf() {
      if (HB) return xB;
      HB = 1;
      let ee = {};
      return xB = function(Me) {
        ee[Me] || (ee[Me] = !0, "undefined" !== typeof console && console.warn && console.warn(Me))
      }
    }

    function Vf() {
      if (zB) return qB;
      zB = 1;
      class ee {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ee, Me.node && Me.node.source) {
            let ee = Me.node.rangeBy(Me);
            this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
          }
          for (let Pe in Me) this[Pe] = Me[Pe]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return qB = ee, ee.default = ee, qB
    }

    function yf() {
      if (cB) return pB;
      cB = 1;
      let ee = Vf();
      class Me {
        constructor(ee, Me, Pe) {
          this.processor = ee, this.messages = [], this.root = Me, this.opts = Pe, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Me) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Pe.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Pe.plugin = this.lastPlugin.postcssPlugin);
          let Be = new ee(Me, Pe);
          return this.messages.push(Be), Be
        }
        warnings() {
          return this.messages.filter((ee => "warning" === ee.type))
        }
        get content() {
          return this.css
        }
      }
      return pB = Me, Me.default = Me, pB
    }

    function Lf() {
      if (tB) return hB;
      tB = 1;
      let ee = Xf();
      class Me extends ee {
        constructor(ee) {
          super(ee), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return hB = Me, Me.default = Me, ee.registerAtRule(Me), hB
    }

    function Cf() {
      if (Mf) return ef;
      Mf = 1;
      let ee, Me, Pe = Xf();
      class Be extends Pe {
        constructor(ee) {
          super(ee), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ee, Me, Pe) {
          let Be = super.normalize(ee);
          if (Me)
            if ("prepend" === Pe) this.nodes.length > 1 ? Me.raws.before = this.nodes[1].raws.before : delete Me.raws.before;
            else if (this.first !== Me)
            for (let fe of Be) fe.raws.before = Me.raws.before;
          return Be
        }
        removeChild(ee, Me) {
          let Pe = this.index(ee);
          return !Me && 0 === Pe && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Pe].raws.before), super.removeChild(ee)
        }
        toResult() {
          let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Me, this, Pe).stringify()
        }
      }
      return Be.registerLazyResult = Me => {
        ee = Me
      }, Be.registerProcessor = ee => {
        Me = ee
      }, ef = Be, Be.default = Be, Pe.registerRoot(Be), ef
    }

    function Wf() {
      if (Bf) return Pf;
      Bf = 1;
      let ee = {
        comma: Me => ee.split(Me, [","], !0),
        space: Me => ee.split(Me, [" ", "\n", "\t"]),
        split(ee, Me, Pe) {
          let Be = [],
            fe = "",
            Ee = !1,
            Ne = 0,
            Qe = !1,
            Fe = "",
            ge = !1;
          for (let Ue of ee) ge ? ge = !1 : "\\" === Ue ? ge = !0 : Qe ? Ue === Fe && (Qe = !1) : '"' === Ue || "'" === Ue ? (Qe = !0, Fe = Ue) : "(" === Ue ? Ne += 1 : ")" === Ue ? Ne > 0 && (Ne -= 1) : 0 === Ne && Me.includes(Ue) && (Ee = !0), Ee ? ("" !== fe && Be.push(fe.trim()), fe = "", Ee = !1) : fe += Ue;
          return (Pe || "" !== fe) && Be.push(fe.trim()), Be
        }
      };
      return Pf = ee, ee.default = ee, Pf
    }

    function Yf() {
      if (Ef) return ff;
      Ef = 1;
      let ee = Xf(),
        Me = Wf();
      class Pe extends ee {
        constructor(ee) {
          super(ee), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Me.comma(this.selector)
        }
        set selectors(ee) {
          let Me = this.selector ? this.selector.match(/,\s*/) : null,
            Pe = Me ? Me[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ee.join(Pe)
        }
      }
      return ff = Pe, Pe.default = Pe, ee.registerRule(Pe), ff
    }

    function Tf() {
      if (Qf) return Nf;
      Qf = 1;
      let ee = nf(),
        Me = function() {
          if (sB) return jB;
          sB = 1;
          const ee = "'".charCodeAt(0),
            Me = '"'.charCodeAt(0),
            Pe = "\\".charCodeAt(0),
            Be = "/".charCodeAt(0),
            fe = "\n".charCodeAt(0),
            Ee = " ".charCodeAt(0),
            Ne = "\f".charCodeAt(0),
            Qe = "\t".charCodeAt(0),
            Fe = "\r".charCodeAt(0),
            ge = "[".charCodeAt(0),
            Ue = "]".charCodeAt(0),
            Ke = "(".charCodeAt(0),
            ke = ")".charCodeAt(0),
            ie = "{".charCodeAt(0),
            de = "}".charCodeAt(0),
            me = ";".charCodeAt(0),
            Oe = "*".charCodeAt(0),
            Re = ":".charCodeAt(0),
            ue = "@".charCodeAt(0),
            Ze = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Se = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            re = /.[\r\n"'(/\\]/,
            Ie = /[\da-f]/i;
          return jB = function(De) {
            let be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ve = De.css.valueOf(),
              ye = Ge.ignoreErrors,
              Le = Ve.length,
              Ce = 0,
              We = [],
              Ye = [];

            function Te(ee) {
              throw De.error("Unclosed " + ee, Ce)
            }
            return {
              back: function(ee) {
                Ye.push(ee)
              },
              endOfFile: function() {
                return 0 === Ye.length && Ce >= Le
              },
              nextToken: function(De) {
                if (Ye.length) return Ye.pop();
                if (Ce >= Le) return;
                let Ge = !!De && De.ignoreUnclosed;
                switch (be = Ve.charCodeAt(Ce), be) {
                  case fe:
                  case Ee:
                  case Qe:
                  case Fe:
                  case Ne:
                    ve = Ce;
                    do {
                      ve += 1, be = Ve.charCodeAt(ve)
                    } while (be === Ee || be === fe || be === Qe || be === Fe || be === Ne);
                    le = ["space", Ve.slice(Ce, ve)], Ce = ve - 1;
                    break;
                  case ge:
                  case Ue:
                  case ie:
                  case de:
                  case Re:
                  case me:
                  case ke: {
                    let ee = String.fromCharCode(be);
                    le = [ee, ee, Ce];
                    break
                  }
                  case Ke:
                    if (Je = We.length ? We.pop()[1] : "", Xe = Ve.charCodeAt(Ce + 1), "url" === Je && Xe !== ee && Xe !== Me && Xe !== Ee && Xe !== fe && Xe !== Qe && Xe !== Ne && Xe !== Fe) {
                      ve = Ce;
                      do {
                        if (oe = !1, ve = Ve.indexOf(")", ve + 1), -1 === ve) {
                          if (ye || Ge) {
                            ve = Ce;
                            break
                          }
                          Te("bracket")
                        }
                        for (we = ve; Ve.charCodeAt(we - 1) === Pe;) we -= 1, oe = !oe
                      } while (oe);
                      le = ["brackets", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve
                    } else ve = Ve.indexOf(")", Ce + 1), Ae = Ve.slice(Ce, ve + 1), -1 === ve || re.test(Ae) ? le = ["(", "(", Ce] : (le = ["brackets", Ae, Ce, ve], Ce = ve);
                    break;
                  case ee:
                  case Me:
                    ne = be === ee ? "'" : '"', ve = Ce;
                    do {
                      if (oe = !1, ve = Ve.indexOf(ne, ve + 1), -1 === ve) {
                        if (ye || Ge) {
                          ve = Ce + 1;
                          break
                        }
                        Te("string")
                      }
                      for (we = ve; Ve.charCodeAt(we - 1) === Pe;) we -= 1, oe = !oe
                    } while (oe);
                    le = ["string", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve;
                    break;
                  case ue:
                    Ze.lastIndex = Ce + 1, Ze.test(Ve), ve = 0 === Ze.lastIndex ? Ve.length - 1 : Ze.lastIndex - 2, le = ["at-word", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve;
                    break;
                  case Pe:
                    for (ve = Ce, ae = !0; Ve.charCodeAt(ve + 1) === Pe;) ve += 1, ae = !ae;
                    if (be = Ve.charCodeAt(ve + 1), ae && be !== Be && be !== Ee && be !== fe && be !== Qe && be !== Fe && be !== Ne && (ve += 1, Ie.test(Ve.charAt(ve)))) {
                      for (; Ie.test(Ve.charAt(ve + 1));) ve += 1;
                      Ve.charCodeAt(ve + 1) === Ee && (ve += 1)
                    }
                    le = ["word", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve;
                    break;
                  default:
                    be === Be && Ve.charCodeAt(Ce + 1) === Oe ? (ve = Ve.indexOf("*/", Ce + 2) + 1, 0 === ve && (ye || Ge ? ve = Ve.length : Te("comment")), le = ["comment", Ve.slice(Ce, ve + 1), Ce, ve], Ce = ve) : (Se.lastIndex = Ce + 1, Se.test(Ve), ve = 0 === Se.lastIndex ? Ve.length - 1 : Se.lastIndex - 2, le = ["word", Ve.slice(Ce, ve + 1), Ce, ve], We.push(le), Ce = ve)
                }
                return Ce++, le
              },
              position: function() {
                return Ce
              }
            }
          }, jB
        }(),
        Pe = Jf(),
        Be = Lf(),
        fe = Cf(),
        Ee = Yf();
      const Ne = {
        empty: !0,
        space: !0
      };
      return Nf = class {
        constructor(ee) {
          this.input = ee, this.root = new fe, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ee,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ee) {
          let Me, Pe, fe, Ee = new Be;
          Ee.name = ee[1].slice(1), "" === Ee.name && this.unnamedAtrule(Ee, ee), this.init(Ee, ee[2]);
          let Ne = !1,
            Qe = !1,
            Fe = [],
            ge = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Me = (ee = this.tokenizer.nextToken())[0], "(" === Me || "[" === Me ? ge.push("(" === Me ? ")" : "]") : "{" === Me && ge.length > 0 ? ge.push("}") : Me === ge[ge.length - 1] && ge.pop(), 0 === ge.length) {
              if (";" === Me) {
                Ee.source.end = this.pI(ee[2]), Ee.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Me) {
                Qe = !0;
                break
              }
              if ("}" === Me) {
                if (Fe.length > 0) {
                  for (fe = Fe.length - 1, Pe = Fe[fe]; Pe && "space" === Pe[0];) Pe = Fe[--fe];
                  Pe && (Ee.source.end = this.pI(Pe[3] || Pe[2]), Ee.source.end.offset++)
                }
                this.end(ee);
                break
              }
              Fe.push(ee)
            } else Fe.push(ee);
            if (this.tokenizer.endOfFile()) {
              Ne = !0;
              break
            }
          }
          Ee.raws.between = this.spacesAndCommentsFromEnd(Fe), Fe.length ? (Ee.raws.afterName = this.spacesAndCommentsFromStart(Fe), this.raw(Ee, "params", Fe), Ne && (ee = Fe[Fe.length - 1], Ee.source.end = this.pI(ee[3] || ee[2]), Ee.source.end.offset++, this.spaces = Ee.raws.between, Ee.raws.between = "")) : (Ee.raws.afterName = "", Ee.params = ""), Qe && (Ee.nodes = [], this.current = Ee)
        }
        checkMissedSemicolon(ee) {
          let Me = this.colon(ee);
          if (!1 === Me) return;
          let Pe, Be = 0;
          for (let fe = Me - 1; fe >= 0 && (Pe = ee[fe], "space" === Pe[0] || (Be += 1, 2 !== Be)); fe--);
          throw this.input.error("Missed semicolon", "word" === Pe[0] ? Pe[3] + 1 : Pe[2])
        }
        colon(ee) {
          let Me, Pe, Be, fe = 0;
          for (let [Ee, Ne] of ee.entries()) {
            if (Me = Ne, Pe = Me[0], "(" === Pe && (fe += 1), ")" === Pe && (fe -= 1), 0 === fe && ":" === Pe) {
              if (Be) {
                if ("word" === Be[0] && "progid" === Be[1]) continue;
                return Ee
              }
              this.doubleColon(Me)
            }
            Be = Me
          }
          return !1
        }
        comment(ee) {
          let Me = new Pe;
          this.init(Me, ee[2]), Me.source.end = this.pI(ee[3] || ee[2]), Me.source.end.offset++;
          let Be = ee[1].slice(2, -2);
          if (/^\s*$/.test(Be)) Me.text = "", Me.raws.left = Be, Me.raws.right = "";
          else {
            let ee = Be.match(/^(\s*)([^]*\S)(\s*)$/);
            Me.text = ee[2], Me.raws.left = ee[1], Me.raws.right = ee[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Me(this.input)
        }
        decl(Me, Pe) {
          let Be = new ee;
          this.init(Be, Me[0][2]);
          let fe, Ee = Me[Me.length - 1];
          for (";" === Ee[0] && (this.semicolon = !0, Me.pop()), Be.source.end = this.pI(Ee[3] || Ee[2] || function(ee) {
              for (let Me = ee.length - 1; Me >= 0; Me--) {
                let Pe = ee[Me],
                  Be = Pe[3] || Pe[2];
                if (Be) return Be
              }
            }(Me)), Be.source.end.offset++;
            "word" !== Me[0][0];) 1 === Me.length && this.unknownWord(Me), Be.raws.before += Me.shift()[1];
          for (Be.source.start = this.pI(Me[0][2]), Be.prop = ""; Me.length;) {
            let ee = Me[0][0];
            if (":" === ee || "space" === ee || "comment" === ee) break;
            Be.prop += Me.shift()[1]
          }
          for (Be.raws.between = ""; Me.length;) {
            if (fe = Me.shift(), ":" === fe[0]) {
              Be.raws.between += fe[1];
              break
            }
            "word" === fe[0] && /\w/.test(fe[1]) && this.unknownWord([fe]), Be.raws.between += fe[1]
          }
          "_" !== Be.prop[0] && "*" !== Be.prop[0] || (Be.raws.before += Be.prop[0], Be.prop = Be.prop.slice(1));
          let Ne, Qe = [];
          for (; Me.length && (Ne = Me[0][0], "space" === Ne || "comment" === Ne);) Qe.push(Me.shift());
          this.precheckMissedSemicolon(Me);
          for (let ee = Me.length - 1; ee >= 0; ee--) {
            if (fe = Me[ee], "!important" === fe[1].toLowerCase()) {
              Be.important = !0;
              let Pe = this.stringFrom(Me, ee);
              Pe = this.spacesFromEnd(Me) + Pe, " !important" !== Pe && (Be.raws.important = Pe);
              break
            }
            if ("important" === fe[1].toLowerCase()) {
              let Pe = Me.slice(0),
                fe = "";
              for (let Me = ee; Me > 0; Me--) {
                let ee = Pe[Me][0];
                if (0 === fe.trim().indexOf("!") && "space" !== ee) break;
                fe = Pe.pop()[1] + fe
              }
              0 === fe.trim().indexOf("!") && (Be.important = !0, Be.raws.important = fe, Me = Pe)
            }
            if ("space" !== fe[0] && "comment" !== fe[0]) break
          }
          Me.some((ee => "space" !== ee[0] && "comment" !== ee[0])) && (Be.raws.between += Qe.map((ee => ee[1])).join(""), Qe = []), this.raw(Be, "value", Qe.concat(Me), Pe), Be.value.includes(":") && !Pe && this.checkMissedSemicolon(Me)
        }
        doubleColon(ee) {
          throw this.input.error("Double colon", {
            offset: ee[2]
          }, {
            offset: ee[2] + ee[1].length
          })
        }
        emptyRule(ee) {
          let Me = new Ee;
          this.init(Me, ee[2]), Me.selector = "", Me.raws.between = "", this.current = Me
        }
        end(ee) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.pI(ee[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ee)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.pI(this.tokenizer.position())
        }
        freeSemicolon(ee) {
          if (this.spaces += ee[1], this.current.nodes) {
            let ee = this.current.nodes[this.current.nodes.length - 1];
            ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        pI(ee) {
          let Me = this.input.fromOffset(ee);
          return {
            column: Me.col,
            line: Me.line,
            offset: ee
          }
        }
        init(ee, Me) {
          this.current.push(ee), ee.source = {
            input: this.input,
            start: this.pI(Me)
          }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
        }
        other(ee) {
          let Me = !1,
            Pe = null,
            Be = !1,
            fe = null,
            Ee = [],
            Ne = ee[1].startsWith("--"),
            Qe = [],
            Fe = ee;
          for (; Fe;) {
            if (Pe = Fe[0], Qe.push(Fe), "(" === Pe || "[" === Pe) fe || (fe = Fe), Ee.push("(" === Pe ? ")" : "]");
            else if (Ne && Be && "{" === Pe) fe || (fe = Fe), Ee.push("}");
            else if (0 === Ee.length) {
              if (";" === Pe) {
                if (Be) return void this.decl(Qe, Ne);
                break
              }
              if ("{" === Pe) return void this.rule(Qe);
              if ("}" === Pe) {
                this.tokenizer.back(Qe.pop()), Me = !0;
                break
              }
              ":" === Pe && (Be = !0)
            } else Pe === Ee[Ee.length - 1] && (Ee.pop(), 0 === Ee.length && (fe = null));
            Fe = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Me = !0), Ee.length > 0 && this.unclosedBracket(fe), Me && Be) {
            if (!Ne)
              for (; Qe.length && (Fe = Qe[Qe.length - 1][0], "space" === Fe || "comment" === Fe);) this.tokenizer.back(Qe.pop());
            this.decl(Qe, Ne)
          } else this.unknownWord(Qe)
        }
        parse() {
          let ee;
          for (; !this.tokenizer.endOfFile();) switch (ee = this.tokenizer.nextToken(), ee[0]) {
            case "space":
              this.spaces += ee[1];
              break;
            case ";":
              this.freeSemicolon(ee);
              break;
            case "}":
              this.end(ee);
              break;
            case "comment":
              this.comment(ee);
              break;
            case "at-word":
              this.atrule(ee);
              break;
            case "{":
              this.emptyRule(ee);
              break;
            default:
              this.other(ee)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ee, Me, Pe, Be) {
          let fe, Ee, Qe, Fe, ge = Pe.length,
            Ue = "",
            Ke = !0;
          for (let ke = 0; ke < ge; ke += 1) fe = Pe[ke], Ee = fe[0], "space" !== Ee || ke !== ge - 1 || Be ? "comment" === Ee ? (Fe = Pe[ke - 1] ? Pe[ke - 1][0] : "empty", Qe = Pe[ke + 1] ? Pe[ke + 1][0] : "empty", Ne[Fe] || Ne[Qe] || "," === Ue.slice(-1) ? Ke = !1 : Ue += fe[1]) : Ue += fe[1] : Ke = !1;
          if (!Ke) {
            let Be = Pe.reduce(((ee, Me) => ee + Me[1]), "");
            ee.raws[Me] = {
              raw: Be,
              value: Ue
            }
          }
          ee[Me] = Ue
        }
        rule(ee) {
          ee.pop();
          let Me = new Ee;
          this.init(Me, ee[0][2]), Me.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Me, "selector", ee), this.current = Me
        }
        spacesAndCommentsFromEnd(ee) {
          let Me, Pe = "";
          for (; ee.length && (Me = ee[ee.length - 1][0], "space" === Me || "comment" === Me);) Pe = ee.pop()[1] + Pe;
          return Pe
        }
        spacesAndCommentsFromStart(ee) {
          let Me, Pe = "";
          for (; ee.length && (Me = ee[0][0], "space" === Me || "comment" === Me);) Pe += ee.shift()[1];
          return Pe
        }
        spacesFromEnd(ee) {
          let Me, Pe = "";
          for (; ee.length && (Me = ee[ee.length - 1][0], "space" === Me);) Pe = ee.pop()[1] + Pe;
          return Pe
        }
        stringFrom(ee, Me) {
          let Pe = "";
          for (let Be = Me; Be < ee.length; Be++) Pe += ee[Be][1];
          return ee.splice(Me, ee.length - Me), Pe
        }
        unclosedBlock() {
          let ee = this.current.source.start;
          throw this.input.error("Unclosed block", ee.line, ee.column)
        }
        unclosedBracket(ee) {
          throw this.input.error("Unclosed bracket", {
            offset: ee[2]
          }, {
            offset: ee[2] + 1
          })
        }
        unexpectedClose(ee) {
          throw this.input.error("Unexpected }", {
            offset: ee[2]
          }, {
            offset: ee[2] + 1
          })
        }
        unknownWord(ee) {
          throw this.input.error("Unknown word", {
            offset: ee[0][2]
          }, {
            offset: ee[0][2] + ee[0][1].length
          })
        }
        unnamedAtrule(ee, Me) {
          throw this.input.error("At-rule without name", {
            offset: Me[2]
          }, {
            offset: Me[2] + Me[1].length
          })
        }
      }
    }

    function xf() {
      if (gf) return Ff;
      gf = 1;
      let ee = Xf(),
        Me = Tf(),
        Pe = of();

      function Be(ee, Be) {
        let fe = new Pe(ee, Be),
          Ee = new Me(fe);
        try {
          Ee.parse()
        } catch (Ne) {
          throw Ne
        }
        return Ee.root
      }
      return Ff = Be, Be.default = Be, ee.registerParse(Be), Ff
    }

    function Hf() {
      if (Kf) return Uf;
      Kf = 1;
      let {
        isClean: ee,
        my: Me
      } = If(), Pe = wf(), Be = bf(), fe = Xf(), Ee = lf(), Ne = (Gf(), yf()), Qe = xf(), Fe = Cf();
      const ge = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Ue = {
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
        Ke = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ke(ee) {
        return "object" === typeof ee && "function" === typeof ee.then
      }

      function ie(ee) {
        let Me = !1,
          Pe = ge[ee.type];
        return "decl" === ee.type ? Me = ee.prop.toLowerCase() : "atrule" === ee.type && (Me = ee.name.toLowerCase()), Me && ee.append ? [Pe, Pe + "-" + Me, 0, Pe + "Exit", Pe + "Exit-" + Me] : Me ? [Pe, Pe + "-" + Me, Pe + "Exit", Pe + "Exit-" + Me] : ee.append ? [Pe, 0, Pe + "Exit"] : [Pe, Pe + "Exit"]
      }

      function de(ee) {
        let Me;
        return Me = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : ie(ee), {
          eventIndex: 0,
          events: Me,
          iterator: 0,
          node: ee,
          visitorIndex: 0,
          visitors: []
        }
      }

      function me(Me) {
        return Me[ee] = !1, Me.nodes && Me.nodes.forEach((ee => me(ee))), Me
      }
      let Oe = {};
      class Re {
        constructor(ee, Pe, Be) {
          let Ee;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Pe || null === Pe || "root" !== Pe.type && "document" !== Pe.type)
            if (Pe instanceof Re || Pe instanceof Ne) Ee = me(Pe.root), Pe.map && ("undefined" === typeof Be.map && (Be.map = {}), Be.map.inline || (Be.map.inline = !1), Be.map.prev = Pe.map);
            else {
              let ee = Qe;
              Be.syntax && (ee = Be.syntax.parse), Be.parser && (ee = Be.parser), ee.parse && (ee = ee.parse);
              try {
                Ee = ee(Pe, Be)
              } catch (Fe) {
                this.processed = !0, this.error = Fe
              }
              Ee && !Ee[Me] && fe.rebuild(Ee)
            }
          else Ee = me(Pe);
          this.result = new Ne(ee, Ee, Be), this.helpers = {
            ...Oe,
            postcss: Oe,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ee => "object" === typeof ee && ee.prepare ? {
            ...ee,
            ...ee.prepare(this.result)
          } : ee))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ee) {
          return this.async().catch(ee)
        } finally(ee) {
          return this.async().then(ee, ee)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ee, Me) {
          let Pe = this.result.lastPlugin;
          try {
            Me && Me.addToError(ee), this.error = ee, "CssSyntaxError" !== ee.name || ee.plugin ? Pe.postcssVersion : (ee.plugin = Pe.postcssPlugin, ee.setMessage())
          } catch (Be) {
            console && console.error && console.error(Be)
          }
          return ee
        }
        prepareVisitors() {
          this.listeners = {};
          let ee = (ee, Me, Pe) => {
            this.listeners[Me] || (this.listeners[Me] = []), this.listeners[Me].push([ee, Pe])
          };
          for (let Me of this.plugins)
            if ("object" === typeof Me)
              for (let Pe in Me) {
                if (!Ue[Pe] && /^[A-Z]/.test(Pe)) throw new Error(`Unknown event ${Pe} in ${Me.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ke[Pe])
                  if ("object" === typeof Me[Pe])
                    for (let Be in Me[Pe]) ee(Me, "*" === Be ? Pe : Pe + "-" + Be.toLowerCase(), Me[Pe][Be]);
                  else "function" === typeof Me[Pe] && ee(Me, Pe, Me[Pe])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ee = 0; ee < this.plugins.length; ee++) {
            let Pe = this.plugins[ee],
              Be = this.runOnRoot(Pe);
            if (ke(Be)) try {
              await Be
            } catch (Me) {
              throw this.handleError(Me)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Me = this.result.root;
            for (; !Me[ee];) {
              Me[ee] = !0;
              let Be = [de(Me)];
              for (; Be.length > 0;) {
                let ee = this.visitTick(Be);
                if (ke(ee)) try {
                  await ee
                } catch (Pe) {
                  let ee = Be[Be.length - 1].node;
                  throw this.handleError(Pe, ee)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ee, Be] of this.listeners.OnceExit) {
                this.result.lastPlugin = ee;
                try {
                  if ("document" === Me.type) {
                    let ee = Me.nodes.map((ee => Be(ee, this.helpers)));
                    await Promise.all(ee)
                  } else await Be(Me, this.helpers)
                } catch (Pe) {
                  throw this.handleError(Pe)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ee) {
          this.result.lastPlugin = ee;
          try {
            if ("object" === typeof ee && ee.Once) {
              if ("document" === this.result.root.type) {
                let Me = this.result.root.nodes.map((Me => ee.Once(Me, this.helpers)));
                return ke(Me[0]) ? Promise.all(Me) : Me
              }
              return ee.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ee) return ee(this.result.root, this.result)
          } catch (Me) {
            throw this.handleError(Me)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ee = this.result.opts,
            Me = Be;
          ee.syntax && (Me = ee.syntax.stringify), ee.stringifier && (Me = ee.stringifier), Me.stringify && (Me = Me.stringify);
          let fe = new Pe(Me, this.result.root, this.result.opts).generate();
          return this.result.css = fe[0], this.result.map = fe[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ee of this.plugins) {
            if (ke(this.runOnRoot(ee))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Me = this.result.root;
            for (; !Me[ee];) Me[ee] = !0, this.walkSync(Me);
            if (this.listeners.OnceExit)
              if ("document" === Me.type)
                for (let ee of Me.nodes) this.visitSync(this.listeners.OnceExit, ee);
              else this.visitSync(this.listeners.OnceExit, Me)
          }
          return this.result
        }
        then(ee, Me) {
          return this.async().then(ee, Me)
        }
        toString() {
          return this.css
        }
        visitSync(ee, Me) {
          for (let [Be, fe] of ee) {
            let ee;
            this.result.lastPlugin = Be;
            try {
              ee = fe(Me, this.helpers)
            } catch (Pe) {
              throw this.handleError(Pe, Me.proxyOf)
            }
            if ("root" !== Me.type && "document" !== Me.type && !Me.parent) return !0;
            if (ke(ee)) throw this.getAsyncError()
          }
        }
        visitTick(Me) {
          let Pe = Me[Me.length - 1],
            {
              node: Be,
              visitors: fe
            } = Pe;
          if ("root" !== Be.type && "document" !== Be.type && !Be.parent) return void Me.pop();
          if (fe.length > 0 && Pe.visitorIndex < fe.length) {
            let [ee, Me] = fe[Pe.visitorIndex];
            Pe.visitorIndex += 1, Pe.visitorIndex === fe.length && (Pe.visitors = [], Pe.visitorIndex = 0), this.result.lastPlugin = ee;
            try {
              return Me(Be.toProxy(), this.helpers)
            } catch (Ne) {
              throw this.handleError(Ne, Be)
            }
          }
          if (0 !== Pe.iterator) {
            let fe, Ee = Pe.iterator;
            for (; fe = Be.nodes[Be.indexes[Ee]];)
              if (Be.indexes[Ee] += 1, !fe[ee]) return fe[ee] = !0, void Me.push(de(fe));
            Pe.iterator = 0, delete Be.indexes[Ee]
          }
          let Ee = Pe.events;
          for (; Pe.eventIndex < Ee.length;) {
            let Me = Ee[Pe.eventIndex];
            if (Pe.eventIndex += 1, 0 === Me) return void(Be.nodes && Be.nodes.length && (Be[ee] = !0, Pe.iterator = Be.getIterator()));
            if (this.listeners[Me]) return void(Pe.visitors = this.listeners[Me])
          }
          Me.pop()
        }
        walkSync(Me) {
          Me[ee] = !0;
          let Pe = ie(Me);
          for (let Be of Pe)
            if (0 === Be) Me.nodes && Me.each((Me => {
              Me[ee] || this.walkSync(Me)
            }));
            else {
              let ee = this.listeners[Be];
              if (ee && this.visitSync(ee, Me.toProxy())) return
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
      return Re.registerPostcss = ee => {
        Oe = ee
      }, Uf = Re, Re.default = Re, Fe.registerLazyResult(Re), Ee.registerLazyResult(Re), Uf
    }

    function qf() {
      if (Of) return mf;
      Of = 1;
      let ee = function() {
          if (df) return kf;
          df = 1;
          let ee = wf(),
            Me = bf(),
            Pe = (Gf(), xf());
          const Be = yf();
          class fe {
            constructor(Pe, fe, Ee) {
              let Ne;
              fe = fe.toString(), this.stringified = !1, this._processor = Pe, this._css = fe, this._opts = Ee, this._map = void 0;
              let Qe = Me;
              this.result = new Be(this._processor, Ne, this._opts), this.result.css = fe;
              let Fe = this;
              Object.defineProperty(this.result, "root", {
                get: () => Fe.root
              });
              let ge = new ee(Qe, Ne, this._opts, fe);
              if (ge.isMap()) {
                let [ee, Me] = ge.generate();
                ee && (this.result.css = ee), Me && (this.result.map = Me)
              } else ge.clearAnnotation(), this.result.css = ge.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ee) {
              return this.async().catch(ee)
            } finally(ee) {
              return this.async().then(ee, ee)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ee, Me) {
              return this.async().then(ee, Me)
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
              let ee, Me = Pe;
              try {
                ee = Me(this._css, this._opts)
              } catch (Be) {
                this.error = Be
              }
              if (this.error) throw this.error;
              return this._root = ee, ee
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return kf = fe, fe.default = fe, kf
        }(),
        Me = Hf(),
        Pe = lf(),
        Be = Cf();
      class fe {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ee)
        }
        normalize(ee) {
          let Me = [];
          for (let Pe of ee)
            if (!0 === Pe.postcss ? Pe = Pe() : Pe.postcss && (Pe = Pe.postcss), "object" === typeof Pe && Array.isArray(Pe.plugins)) Me = Me.concat(Pe.plugins);
            else if ("object" === typeof Pe && Pe.postcssPlugin) Me.push(Pe);
          else if ("function" === typeof Pe) Me.push(Pe);
          else {
            if ("object" !== typeof Pe || !Pe.parse && !Pe.stringify) throw new Error(Pe + " is not a PostCSS plugin")
          }
          return Me
        }
        process(Pe) {
          let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Be.parser || Be.stringifier || Be.syntax ? new Me(this, Pe, Be) : new ee(this, Pe, Be)
        }
        use(ee) {
          return this.plugins = this.plugins.concat(this.normalize([ee])), this
        }
      }
      return mf = fe, fe.default = fe, Be.registerProcessor(fe), Pe.registerProcessor(fe), mf
    }
    const zf = UB(function() {
      if (Sf) return Zf;
      Sf = 1;
      let ee = uB(),
        Me = nf(),
        Pe = Hf(),
        Be = Xf(),
        fe = qf(),
        Ee = bf(),
        Ne = function() {
          if (uf) return Rf;
          uf = 1;
          let ee = nf(),
            Me = af(),
            Pe = Jf(),
            Be = Lf(),
            fe = of(),
            Ee = Cf(),
            Ne = Yf();

          function Qe(Fe, ge) {
            if (Array.isArray(Fe)) return Fe.map((ee => Qe(ee)));
            let {
              inputs: Ue,
              ...Ke
            } = Fe;
            if (Ue) {
              ge = [];
              for (let ee of Ue) {
                let Pe = {
                  ...ee,
                  __proto__: fe.prototype
                };
                Pe.map && (Pe.map = {
                  ...Pe.map,
                  __proto__: Me.prototype
                }), ge.push(Pe)
              }
            }
            if (Ke.nodes && (Ke.nodes = Fe.nodes.map((ee => Qe(ee, ge)))), Ke.source) {
              let {
                inputId: ee,
                ...Me
              } = Ke.source;
              Ke.source = Me, null != ee && (Ke.source.input = ge[ee])
            }
            if ("root" === Ke.type) return new Ee(Ke);
            if ("decl" === Ke.type) return new ee(Ke);
            if ("rule" === Ke.type) return new Ne(Ke);
            if ("comment" === Ke.type) return new Pe(Ke);
            if ("atrule" === Ke.type) return new Be(Ke);
            throw new Error("Unknown node type: " + Fe.type)
          }
          return Rf = Qe, Qe.default = Qe, Rf
        }(),
        Qe = lf(),
        Fe = Vf(),
        ge = Jf(),
        Ue = Lf(),
        Ke = yf(),
        ke = of(),
        ie = xf(),
        de = Wf(),
        me = Yf(),
        Oe = Cf(),
        Re = vf();

      function ue() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return 1 === Me.length && Array.isArray(Me[0]) && (Me = Me[0]), new fe(Me)
      }
      return ue.plugin = function(ee, Me) {
        let Pe, Be = !1;

        function Ee() {
          console && console.warn && !Be && (Be = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ee + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Pe = Me(...arguments);
          return Pe.postcssPlugin = ee, Pe.postcssVersion = (new fe).version, Pe
        }
        return Object.defineProperty(Ee, "postcss", {
          get: () => (Pe || (Pe = Ee()), Pe)
        }), Ee.process = function(ee, Me, Pe) {
          return ue([Ee(Pe)]).process(ee, Me)
        }, Ee
      }, ue.stringify = Ee, ue.parse = ie, ue.fromJSON = Ne, ue.list = de, ue.comment = ee => new ge(ee), ue.atRule = ee => new Ue(ee), ue.decl = ee => new Me(ee), ue.rule = ee => new me(ee), ue.root = ee => new Oe(ee), ue.document = ee => new Qe(ee), ue.CssSyntaxError = ee, ue.Declaration = Me, ue.pY = Be, ue.Processor = fe, ue.Document = Qe, ue.Comment = ge, ue.Warning = Fe, ue.AtRule = Ue, ue.Result = Ke, ue.Input = ke, ue.Rule = me, ue.Root = Oe, ue.Node = Re, Pe.registerPostcss(ue), Zf = ue, ue.default = ue, Zf
    }());
    zf.stringify, zf.fromJSON, zf.plugin, zf.parse, zf.list, zf.document, zf.comment, zf.atRule, zf.rule, zf.decl, zf.root, zf.CssSyntaxError, zf.Declaration, zf.pY, zf.Processor, zf.Document, zf.Comment, zf.Warning, zf.AtRule, zf.Result, zf.Input, zf.Rule, zf.Root, zf.Node;
    var pf = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(pf || {});

    function jf(ee) {
      const Me = [];
      for (const Pe in ee) {
        const Be = ee[Pe];
        if ("string" !== typeof Be) continue;
        const fe = ME(Pe);
        Me.push(`${fe}: ${Be};`)
      }
      return Me.join(" ")
    }
    const sf = /-([a-z])/g,
      hf = /^--[a-zA-Z0-9-]+$/,
      tf = ee => hf.test(ee) ? ee : ee.replace(sf, ((ee, Me) => Me ? Me.toUpperCase() : "")),
      eE = /\B([A-Z])/g,
      ME = ee => ee.replace(eE, "-$1").toLowerCase();
    class PE {
      constructor() {
        NB(this, "parentElement", null), NB(this, "parentNode", null), NB(this, "ownerDocument"), NB(this, "firstChild", null), NB(this, "lastChild", null), NB(this, "previousSibling", null), NB(this, "nextSibling", null), NB(this, "ELEMENT_NODE", 1), NB(this, "TEXT_NODE", 3), NB(this, "nodeType"), NB(this, "nodeName"), NB(this, "RRNodeType")
      }
      get childNodes() {
        const ee = [];
        let Me = this.firstChild;
        for (; Me;) ee.push(Me), Me = Me.nextSibling;
        return ee
      }
      contains(ee) {
        if (!(ee instanceof PE)) return !1;
        if (ee.ownerDocument !== this.ownerDocument) return !1;
        if (ee === this) return !0;
        for (; ee.parentNode;) {
          if (ee.parentNode === this) return !0;
          ee = ee.parentNode
        }
        return !1
      }
      appendChild(ee) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(ee, Me) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ee) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class BE extends PE {
      constructor() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        super(Me), NB(this, "nodeType", 9), NB(this, "nodeName", "#document"), NB(this, "compatMode", "CSS1Compat"), NB(this, "RRNodeType", pf.Document), NB(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ee => ee.RRNodeType === pf.Element && "HTML" === ee.tagName)) || null
      }
      get body() {
        var ee;
        return (null == (ee = this.documentElement) ? void 0 : ee.childNodes.find((ee => ee.RRNodeType === pf.Element && "BODY" === ee.tagName))) || null
      }
      get head() {
        var ee;
        return (null == (ee = this.documentElement) ? void 0 : ee.childNodes.find((ee => ee.RRNodeType === pf.Element && "HEAD" === ee.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ee) {
        const Me = ee.RRNodeType;
        if ((Me === pf.Element || Me === pf.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Me))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Me===pf.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Pe = kE(this, ee);
        return Pe.parentElement = null, Pe
      }
      insertBefore(ee, Me) {
        const Pe = ee.RRNodeType;
        if ((Pe === pf.Element || Pe === pf.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Pe))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Pe===pf.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Be = iE(this, ee, Me);
        return Be.parentElement = null, Be
      }
      removeChild(ee) {
        return dE(this, ee)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ee) {
        let Me;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ee ? Me = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ee && (Me = "-//W3C//DTD HTML 4.0 Transitional//EN"), Me) {
          const ee = this.createDocumentType("html", Me, "");
          this.open(), this.appendChild(ee)
        }
      }
      createDocument(ee, Me, Pe) {
        return new BE
      }
      createDocumentType(ee, Me, Pe) {
        const Be = new fE(ee, Me, Pe);
        return Be.ownerDocument = this, Be
      }
      createElement(ee) {
        const Me = new EE(ee);
        return Me.ownerDocument = this, Me
      }
      createElementNS(ee, Me) {
        return this.createElement(Me)
      }
      createTextNode(ee) {
        const Me = new FE(ee);
        return Me.ownerDocument = this, Me
      }
      createComment(ee) {
        const Me = new gE(ee);
        return Me.ownerDocument = this, Me
      }
      createCDATASection(ee) {
        const Me = new UE(ee);
        return Me.ownerDocument = this, Me
      }
      toString() {
        return "RRDocument"
      }
    }
    class fE extends PE {
      constructor(ee, Me, Pe) {
        super(), NB(this, "nodeType", 10), NB(this, "RRNodeType", pf.DocumentType), NB(this, "name"), NB(this, "publicId"), NB(this, "systemId"), NB(this, "textContent", null), this.name = ee, this.publicId = Me, this.systemId = Pe, this.nodeName = ee
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class EE extends PE {
      constructor(ee) {
        super(), NB(this, "nodeType", 1), NB(this, "RRNodeType", pf.Element), NB(this, "tagName"), NB(this, "attributes", {}), NB(this, "shadowRoot", null), NB(this, "scrollLeft"), NB(this, "scrollTop"), this.tagName = ee.toUpperCase(), this.nodeName = ee.toUpperCase()
      }
      get textContent() {
        let ee = "";
        return this.childNodes.forEach((Me => ee += Me.textContent)), ee
      }
      set textContent(ee) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ee))
      }
      get classList() {
        return new KE(this.attributes.class, (ee => {
          this.attributes.class = ee
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ee = this.attributes.style ? function(ee) {
            const Me = {},
              Pe = /:(.+)/;
            return ee.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ee) {
              if (ee) {
                const Be = ee.split(Pe);
                Be.length > 1 && (Me[tf(Be[0].trim())] = Be[1].trim())
              }
            })), Me
          }(this.attributes.style) : {},
          Me = /\B([A-Z])/g;
        return ee.setProperty = (Pe, Be, fe) => {
          if (Me.test(Pe)) return;
          const Ee = tf(Pe);
          Be ? ee[Ee] = Be : delete ee[Ee], "important" === fe && (ee[Ee] += " !important"), this.attributes.style = jf(ee)
        }, ee.removeProperty = Pe => {
          if (Me.test(Pe)) return "";
          const Be = tf(Pe),
            fe = ee[Be] || "";
          return delete ee[Be], this.attributes.style = jf(ee), fe
        }, ee
      }
      getAttribute(ee) {
        return void 0 === this.attributes[ee] ? null : this.attributes[ee]
      }
      setAttribute(ee, Me) {
        this.attributes[ee] = Me
      }
      setAttributeNS(ee, Me, Pe) {
        this.setAttribute(Me, Pe)
      }
      removeAttribute(ee) {
        delete this.attributes[ee]
      }
      appendChild(ee) {
        return kE(this, ee)
      }
      insertBefore(ee, Me) {
        return iE(this, ee, Me)
      }
      removeChild(ee) {
        return dE(this, ee)
      }
      attachShadow(ee) {
        const Me = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Me, Me
      }
      dispatchEvent(ee) {
        return !0
      }
      toString() {
        let ee = "";
        for (const Me in this.attributes) ee += `${Me}="${this.attributes[Me]}" `;
        return `${this.tagName} ${ee}`
      }
    }
    class NE extends EE {
      constructor() {
        super(...arguments), NB(this, "currentTime"), NB(this, "volume"), NB(this, "paused"), NB(this, "muted"), NB(this, "playbackRate"), NB(this, "loop")
      }
      attachShadow(ee) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class QE extends EE {
      constructor() {
        super(...arguments), NB(this, "tagName", "DIALOG"), NB(this, "nodeName", "DIALOG")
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
    class FE extends PE {
      constructor(ee) {
        super(), NB(this, "nodeType", 3), NB(this, "nodeName", "#text"), NB(this, "RRNodeType", pf.Text), NB(this, "data"), this.data = ee
      }
      get textContent() {
        return this.data
      }
      set textContent(ee) {
        this.data = ee
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class gE extends PE {
      constructor(ee) {
        super(), NB(this, "nodeType", 8), NB(this, "nodeName", "#comment"), NB(this, "RRNodeType", pf.Comment), NB(this, "data"), this.data = ee
      }
      get textContent() {
        return this.data
      }
      set textContent(ee) {
        this.data = ee
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class UE extends PE {
      constructor(ee) {
        super(), NB(this, "nodeName", "#cdata-section"), NB(this, "nodeType", 4), NB(this, "RRNodeType", pf.CDATA), NB(this, "data"), this.data = ee
      }
      get textContent() {
        return this.data
      }
      set textContent(ee) {
        this.data = ee
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class KE {
      constructor(ee, Me) {
        var Pe = this;
        if (NB(this, "onChange"), NB(this, "classes", []), NB(this, "add", (function() {
            for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
            for (const fe of Me) {
              const ee = String(fe);
              Pe.classes.indexOf(ee) >= 0 || Pe.classes.push(ee)
            }
            Pe.onChange && Pe.onChange(Pe.classes.join(" "))
          })), NB(this, "remove", (function() {
            for (var ee = arguments.length, Me = new Array(ee), Be = 0; Be < ee; Be++) Me[Be] = arguments[Be];
            Pe.classes = Pe.classes.filter((ee => -1 === Me.indexOf(ee))), Pe.onChange && Pe.onChange(Pe.classes.join(" "))
          })), ee) {
          const Me = ee.trim().split(/\s+/);
          this.classes.push(...Me)
        }
        this.onChange = Me
      }
    }

    function kE(ee, Me) {
      return Me.parentNode && Me.parentNode.removeChild(Me), ee.lastChild ? (ee.lastChild.nextSibling = Me, Me.previousSibling = ee.lastChild) : (ee.firstChild = Me, Me.previousSibling = null), ee.lastChild = Me, Me.nextSibling = null, Me.parentNode = ee, Me.parentElement = ee, Me.ownerDocument = ee.ownerDocument, Me
    }

    function iE(ee, Me, Pe) {
      if (!Pe) return kE(ee, Me);
      if (Pe.parentNode !== ee) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Me === Pe || (Me.parentNode && Me.parentNode.removeChild(Me), Me.previousSibling = Pe.previousSibling, Pe.previousSibling = Me, Me.nextSibling = Pe, Me.previousSibling ? Me.previousSibling.nextSibling = Me : ee.firstChild = Me, Me.parentElement = ee, Me.parentNode = ee, Me.ownerDocument = ee.ownerDocument), Me
    }

    function dE(ee, Me) {
      if (Me.parentNode !== ee) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Me.previousSibling ? Me.previousSibling.nextSibling = Me.nextSibling : ee.firstChild = Me.nextSibling, Me.nextSibling ? Me.nextSibling.previousSibling = Me.previousSibling : ee.lastChild = Me.previousSibling, Me.previousSibling = null, Me.nextSibling = null, Me.parentElement = null, Me.parentNode = null, Me
    }
    var mE = (ee => (ee[ee.PLACEHOLDER = 0] = "PLACEHOLDER", ee[ee.ELEMENT_NODE = 1] = "ELEMENT_NODE", ee[ee.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ee[ee.TEXT_NODE = 3] = "TEXT_NODE", ee[ee.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ee[ee.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ee[ee.ENTITY_NODE = 6] = "ENTITY_NODE", ee[ee.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ee[ee.COMMENT_NODE = 8] = "COMMENT_NODE", ee[ee.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ee[ee.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ee[ee.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ee))(mE || {});
    const OE = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      RE = {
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
    let uE = null;

    function ZE(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.mirror || Me.ownerDocument.mirror;
      ee = function(ee, Me, Pe, Be) {
          var fe;
          Pe.afterAppend && !uE && (uE = new WeakSet, setTimeout((() => {
            uE = null
          }), 0));
          if (!IE(ee, Me)) {
            const Ee = rE(Me, Pe.mirror, Be);
            null == (fe = ee.parentNode) || fe.replaceChild(Ee, ee), ee = Ee
          }
          switch (Me.RRNodeType) {
            case pf.Document:
              if (!DE(ee, Me, Pe.mirror, Be)) {
                const fe = Be.getMeta(Me);
                fe && (Pe.mirror.removeNodeFromMap(ee), ee.close(), ee.open(), Pe.mirror.add(ee, fe), null == uE || uE.add(ee))
              }
              break;
            case pf.Element: {
              const fe = ee,
                Ee = Me;
              switch (Ee.tagName) {
                case "IFRAME": {
                  const fe = ee.contentDocument;
                  if (!fe) break;
                  ZE(fe, Me.contentDocument, Pe, Be);
                  break
                }
              }
              Ee.shadowRoot && (fe.shadowRoot || fe.attachShadow({
                  mode: "open"
                }), SE(fe.shadowRoot, Ee.shadowRoot, Pe, Be)),
                function(ee, Me, Pe) {
                  const Be = ee.attributes,
                    fe = Me.attributes;
                  for (const Ne in fe) {
                    const Be = fe[Ne],
                      Qe = Pe.getMeta(Me);
                    if ((null == Qe ? void 0 : Qe.isSVG) && OE[Ne]) ee.setAttributeNS(OE[Ne], Ne, Be);
                    else if ("CANVAS" === Me.tagName && "rr_dataURL" === Ne) {
                      const Me = document.createElement("img");
                      Me.src = Be, Me.onload = () => {
                        const Pe = ee.getContext("2d");
                        Pe && Pe.drawImage(Me, 0, 0, Me.width, Me.height)
                      }
                    } else {
                      if ("IFRAME" === Me.tagName && "srcdoc" === Ne) continue;
                      try {
                        ee.setAttribute(Ne, Be)
                      } catch (Ee) {
                        console.warn(Ee)
                      }
                    }
                  }
                  for (const {
                      name: Ne
                    }
                    of Array.from(Be)) Ne in fe || ee.removeAttribute(Ne);
                  Me.scrollLeft && (ee.scrollLeft = Me.scrollLeft), Me.scrollTop && (ee.scrollTop = Me.scrollTop)
                }(fe, Ee, Be);
              break
            }
          }
          return ee
        }(ee, Me, Pe, Be), SE(ee, Me, Pe, Be),
        function(ee, Me, Pe) {
          var Be;
          switch (Me.RRNodeType) {
            case pf.Document: {
              const ee = Me.scrollData;
              ee && Pe.applyScroll(ee, !0);
              break
            }
            case pf.Element: {
              const Be = ee,
                Ee = Me;
              switch (Ee.scrollData && Pe.applyScroll(Ee.scrollData, !0), Ee.inputData && Pe.applyInput(Ee.inputData), Ee.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Me = ee,
                    Pe = Ee;
                  void 0 !== Pe.paused && (Pe.paused ? Me.pause() : Me.play()), void 0 !== Pe.muted && (Me.muted = Pe.muted), void 0 !== Pe.volume && (Me.volume = Pe.volume), void 0 !== Pe.currentTime && (Me.currentTime = Pe.currentTime), void 0 !== Pe.playbackRate && (Me.playbackRate = Pe.playbackRate), void 0 !== Pe.loop && (Me.loop = Pe.loop);
                  break
                }
                case "CANVAS": {
                  const fe = Me;
                  if (null !== fe.rr_dataURL) {
                    const ee = document.createElement("img");
                    ee.onload = () => {
                      const Me = Be.getContext("2d");
                      Me && Me.drawImage(ee, 0, 0, ee.width, ee.height)
                    }, ee.src = fe.rr_dataURL
                  }
                  fe.canvasMutations.forEach((Me => Pe.applyCanvas(Me.event, Me.mutation, ee)));
                  break
                }
                case "STYLE": {
                  const ee = Be.sheet;
                  ee && Me.rules.forEach((Me => Pe.applyStyleSheetMutation(Me, ee)));
                  break
                }
                case "DIALOG": {
                  const ee = Be,
                    Me = Ee,
                    Pe = ee.open,
                    Ne = ee.matches("dialog:modal"),
                    Qe = Me.open,
                    Fe = Me.isModal,
                    ge = Ne !== Fe,
                    Ue = Pe !== Qe;
                  if ((ge || Pe && Ue) && ee.close(), Qe && (Ue || ge)) try {
                    Fe ? ee.showModal() : ee.show()
                  } catch (fe) {
                    console.warn(fe)
                  }
                  break
                }
              }
              break
            }
            case pf.Text:
            case pf.Comment:
            case pf.CDATA:
              ee.textContent !== Me.data && (ee.textContent = Me.data)
          }(null == uE ? void 0 : uE.has(ee)) && (uE.delete(ee), null == (Be = Pe.afterAppend) || Be.call(Pe, ee, Pe.mirror.getId(ee)))
        }(ee, Me, Pe)
    }

    function SE(ee, Me, Pe, Be) {
      const fe = Array.from(ee.childNodes),
        Ee = Me.childNodes;
      if (0 === fe.length && 0 === Ee.length) return;
      let Ne, Qe, Fe = 0,
        ge = fe.length - 1,
        Ue = 0,
        Ke = Ee.length - 1,
        ke = fe[Fe],
        ie = fe[ge],
        de = Ee[Ue],
        me = Ee[Ke];
      for (; Fe <= ge && Ue <= Ke;)
        if (void 0 === ke) ke = fe[++Fe];
        else if (void 0 === ie) ie = fe[--ge];
      else if (DE(ke, de, Pe.mirror, Be)) ke = fe[++Fe], de = Ee[++Ue];
      else if (DE(ie, me, Pe.mirror, Be)) ie = fe[--ge], me = Ee[--Ke];
      else if (DE(ke, me, Pe.mirror, Be)) {
        try {
          ee.insertBefore(ke, ie.nextSibling)
        } catch (ue) {
          console.warn(ue)
        }
        ke = fe[++Fe], me = Ee[--Ke]
      } else if (DE(ie, de, Pe.mirror, Be)) {
        try {
          ee.insertBefore(ie, ke)
        } catch (ue) {
          console.warn(ue)
        }
        ie = fe[--ge], de = Ee[++Ue]
      } else {
        if (!Ne) {
          Ne = {};
          for (let ee = Fe; ee <= ge; ee++) {
            const Me = fe[ee];
            Me && Pe.mirror.hasNode(Me) && (Ne[Pe.mirror.getId(Me)] = ee)
          }
        }
        Qe = Ne[Be.getId(de)];
        const Me = fe[Qe];
        if (void 0 !== Qe && Me && DE(Me, de, Pe.mirror, Be)) {
          try {
            ee.insertBefore(Me, ke)
          } catch (ue) {
            console.warn(ue)
          }
          fe[Qe] = void 0
        } else {
          const Me = rE(de, Pe.mirror, Be);
          "#document" === ee.nodeName && ke && (Me.nodeType === Me.DOCUMENT_TYPE_NODE && ke.nodeType === ke.DOCUMENT_TYPE_NODE || Me.nodeType === Me.ELEMENT_NODE && ke.nodeType === ke.ELEMENT_NODE) && (ee.removeChild(ke), Pe.mirror.removeNodeFromMap(ke), ke = fe[++Fe]);
          try {
            ee.insertBefore(Me, ke || null)
          } catch (ue) {
            console.warn(ue)
          }
        }
        de = Ee[++Ue]
      }
      if (Fe > ge) {
        const Me = Ee[Ke + 1];
        let fe = null;
        for (Me && (fe = Pe.mirror.EEe(Be.getId(Me))); Ue <= Ke; ++Ue) {
          const Me = rE(Ee[Ue], Pe.mirror, Be);
          try {
            ee.insertBefore(Me, fe)
          } catch (ue) {
            console.warn(ue)
          }
        }
      } else if (Ue > Ke)
        for (; Fe <= ge; Fe++) {
          const Me = fe[Fe];
          if (Me && Me.parentNode === ee) try {
            ee.removeChild(Me), Pe.mirror.removeNodeFromMap(Me)
          } catch (ue) {
            console.warn(ue)
          }
        }
      let Oe = ee.firstChild,
        Re = Me.firstChild;
      for (; null !== Oe && null !== Re;) ZE(Oe, Re, Pe, Be), Oe = Oe.nextSibling, Re = Re.nextSibling
    }

    function rE(ee, Me, Pe) {
      const Be = Pe.getId(ee),
        fe = Pe.getMeta(ee);
      let Ee = null;
      if (Be > -1 && (Ee = Me.EEe(Be)), null !== Ee && IE(Ee, ee)) return Ee;
      switch (ee.RRNodeType) {
        case pf.Document:
          Ee = new Document;
          break;
        case pf.DocumentType:
          Ee = document.implementation.createDocumentType(ee.name, ee.publicId, ee.systemId);
          break;
        case pf.Element: {
          let Me = ee.tagName.toLowerCase();
          Me = RE[Me] || Me, Ee = fe && "isSVG" in fe && (null == fe ? void 0 : fe.isSVG) ? document.createElementNS(OE.svg, Me) : document.createElement(ee.tagName);
          break
        }
        case pf.Text:
          Ee = document.createTextNode(ee.data);
          break;
        case pf.Comment:
          Ee = document.createComment(ee.data);
          break;
        case pf.CDATA:
          Ee = document.createCDATASection(ee.data)
      }
      fe && Me.add(Ee, {
        ...fe
      });
      try {
        null == uE || uE.add(Ee)
      } catch (Ne) {}
      return Ee
    }

    function IE(ee, Me) {
      return ee.nodeType === Me.nodeType && (ee.nodeType !== ee.ELEMENT_NODE || ee.tagName.toUpperCase() === Me.tagName)
    }

    function DE(ee, Me, Pe, Be) {
      const fe = Pe.getId(ee),
        Ee = Be.getId(Me);
      return -1 !== fe && fe === Ee && IE(ee, Me)
    }
    class bE extends BE {
      constructor(ee) {
        super(), NB(this, "UNSERIALIZED_STARTING_ID", -2), NB(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), NB(this, "mirror", new LE), NB(this, "scrollData", null), ee && (this.mirror = ee)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ee, Me, Pe) {
        return new bE
      }
      createDocumentType(ee, Me, Pe) {
        const Be = new vE(ee, Me, Pe);
        return Be.ownerDocument = this, Be
      }
      createElement(ee) {
        const Me = ee.toUpperCase();
        let Pe;
        switch (Me) {
          case "AUDIO":
          case "VIDEO":
            Pe = new AE(Me);
            break;
          case "IFRAME":
            Pe = new JE(Me, this.mirror);
            break;
          case "CANVAS":
            Pe = new oE(Me);
            break;
          case "STYLE":
            Pe = new wE(Me);
            break;
          case "DIALOG":
            Pe = new aE(Me);
            break;
          default:
            Pe = new nE(Me)
        }
        return Pe.ownerDocument = this, Pe
      }
      createComment(ee) {
        const Me = new lE(ee);
        return Me.ownerDocument = this, Me
      }
      createCDATASection(ee) {
        const Me = new GE(ee);
        return Me.ownerDocument = this, Me
      }
      createTextNode(ee) {
        const Me = new XE(ee);
        return Me.ownerDocument = this, Me
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const vE = fE;
    class nE extends EE {
      constructor() {
        super(...arguments), NB(this, "inputData", null), NB(this, "scrollData", null)
      }
    }
    class AE extends NE {}
    class aE extends QE {}
    class oE extends nE {
      constructor() {
        super(...arguments), NB(this, "rr_dataURL", null), NB(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class wE extends nE {
      constructor() {
        super(...arguments), NB(this, "rules", [])
      }
    }
    class JE extends nE {
      constructor(ee, Me) {
        super(ee), NB(this, "contentDocument", new bE), this.contentDocument.mirror = Me
      }
    }
    const XE = FE,
      lE = gE,
      GE = UE;

    function VE(ee, Me, Pe, Be) {
      let fe;
      switch (ee.nodeType) {
        case mE.DOCUMENT_NODE:
          Be && "IFRAME" === Be.nodeName ? fe = Be.contentDocument : (fe = Me, fe.compatMode = ee.compatMode);
          break;
        case mE.DOCUMENT_TYPE_NODE: {
          const Pe = ee;
          fe = Me.createDocumentType(Pe.name, Pe.publicId, Pe.systemId);
          break
        }
        case mE.ELEMENT_NODE: {
          const Pe = ee,
            Be = (Ee = Pe) instanceof HTMLFormElement ? "FORM" : Ee.tagName.toUpperCase();
          fe = Me.createElement(Be);
          const Ne = fe;
          for (const {
              name: ee,
              value: Me
            }
            of Array.from(Pe.attributes)) Ne.attributes[ee] = Me;
          Pe.scrollLeft && (Ne.scrollLeft = Pe.scrollLeft), Pe.scrollTop && (Ne.scrollTop = Pe.scrollTop);
          break
        }
        case mE.TEXT_NODE:
          fe = Me.createTextNode(ee.textContent || "");
          break;
        case mE.CDATA_SECTION_NODE:
          fe = Me.createCDATASection(ee.data);
          break;
        case mE.COMMENT_NODE:
          fe = Me.createComment(ee.textContent || "");
          break;
        case mE.DOCUMENT_FRAGMENT_NODE:
          fe = Be.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Ee;
      let Ne = Pe.getMeta(ee);
      return Me instanceof bE && (Ne || (Ne = CE(fe, Me.unserializedId), Pe.add(ee, Ne)), Me.mirror.add(fe, {
        ...Ne
      })), fe
    }

    function yE(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new gB,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new bE;
      return function ee(Be, fe) {
        const Ee = VE(Be, Pe, Me, fe);
        if (null !== Ee)
          if ("IFRAME" !== (null == fe ? void 0 : fe.nodeName) && Be.nodeType !== mE.DOCUMENT_FRAGMENT_NODE && (null == fe || fe.appendChild(Ee), Ee.parentNode = fe, Ee.parentElement = fe), "IFRAME" === Be.nodeName) {
            const Me = Be.contentDocument;
            Me && ee(Me, Ee)
          } else Be.nodeType !== mE.DOCUMENT_NODE && Be.nodeType !== mE.ELEMENT_NODE && Be.nodeType !== mE.DOCUMENT_FRAGMENT_NODE || (Be.nodeType === mE.ELEMENT_NODE && Be.shadowRoot && ee(Be.shadowRoot, Ee), Be.childNodes.forEach((Me => ee(Me, Ee))))
      }(ee, null), Pe
    }
    class LE {
      constructor() {
        NB(this, "idNodeMap", new Map), NB(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Me;
        if (!ee) return -1;
        return (null == (Me = this.getMeta(ee)) ? void 0 : Me.id) ?? -1
      }
      EEe(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Me = this.getId(ee);
        this.idNodeMap.delete(Me), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Me) {
        const Pe = Me.id;
        this.idNodeMap.set(Pe, ee), this.nodeMetaMap.set(ee, Me)
      }
      replace(ee, Me) {
        const Pe = this.EEe(ee);
        if (Pe) {
          const ee = this.nodeMetaMap.get(Pe);
          ee && this.nodeMetaMap.set(Me, ee)
        }
        this.idNodeMap.set(ee, Me)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function CE(ee, Me) {
      switch (ee.RRNodeType) {
        case pf.Document:
          return {
            id: Me, type: ee.RRNodeType, childNodes: []
          };
        case pf.DocumentType: {
          const Pe = ee;
          return {
            id: Me,
            type: ee.RRNodeType,
            name: Pe.name,
            publicId: Pe.publicId,
            systemId: Pe.systemId
          }
        }
        case pf.Element:
          return {
            id: Me, type: ee.RRNodeType, tagName: ee.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case pf.Text:
        case pf.Comment:
          return {
            id: Me, type: ee.RRNodeType, textContent: ee.textContent || ""
          };
        case pf.CDATA:
          return {
            id: Me, type: ee.RRNodeType, textContent: ""
          }
      }
    }
    const WE = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      YE = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      TE = {},
      xE = {};

    function HE(ee) {
      if (TE[ee]) return TE[ee];
      const Me = globalThis[ee],
        Pe = Me.prototype,
        Be = ee in WE ? WE[ee] : void 0,
        fe = Boolean(Be && Be.every((ee => {
          var Me, Be;
          return Boolean(null == (Be = null == (Me = Object.getOwnPropertyDescriptor(Pe, ee)) ? void 0 : Me.get) ? void 0 : Be.toString().includes("[native code]"))
        }))),
        Ee = ee in YE ? YE[ee] : void 0,
        Ne = Boolean(Ee && Ee.every((ee => {
          var Me;
          return "function" === typeof Pe[ee] && (null == (Me = Pe[ee]) ? void 0 : Me.toString().includes("[native code]"))
        })));
      if (fe && Ne && !globalThis.Zone) return TE[ee] = Me.prototype, Me.prototype;
      try {
        const Be = document.createElement("iframe");
        Be.style.display = "none", document.body.appendChild(Be);
        const fe = Be.contentWindow;
        if (!fe) return Me.prototype;
        const Ee = fe[ee].prototype;
        if (!Ee) return Be.remove(), Pe;
        const Ne = navigator.userAgent;
        return Ne.includes("Safari") && !Ne.includes("Chrome") ? (Be.classList.add("rr-block"), Be.setAttribute("__rrwebUntaintedMutationObserver", ""), xE[ee] = () => Be.remove()) : Be.remove(), TE[ee] = Ee
      } catch {
        return Pe
      }
    }
    const qE = {};

    function zE(ee, Me, Pe) {
      var Be, fe;
      const Ee = null == (Be = qE[ee]) ? void 0 : Be[Pe];
      if (Ee) return Ee.call(Me);
      const Ne = HE(ee),
        Qe = null == (fe = Object.getOwnPropertyDescriptor(Ne, Pe)) ? void 0 : fe.get;
      return Qe ? ((qE[ee] || (qE[ee] = {}))[Pe] = Qe, Qe.call(Me)) : Me[Pe]
    }
    const pE = {};

    function cE(ee, Me, Pe) {
      const Be = `${ee}.${String(Pe)}`;
      if (pE[Be]) return pE[Be].bind(Me);
      const fe = HE(ee)[Pe];
      return "function" !== typeof fe ? Me[Pe] : (pE[Be] = fe, fe.bind(Me))
    }

    function jE() {
      return [HE("MutationObserver").constructor, xE.MutationObserver ?? (() => {})]
    }
    let sE = Date.now;

    function hE(ee, Me, Pe) {
      try {
        if (!(Me in ee)) return () => {};
        const Be = ee[Me],
          fe = Pe(Be);
        return "function" === typeof fe && (fe.prototype = fe.prototype || {}, Object.defineProperties(fe, {
          __rrweb_original__: {
            enumerable: !1,
            value: Be
          }
        })), ee[Me] = fe, () => {
          ee[Me] = Be
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (sE = () => (new Date).getTime());
    const tE = {
      ownerDocument: function(ee) {
        return zE("Node", ee, "ownerDocument")
      },
      childNodes: function(ee) {
        return zE("Node", ee, "childNodes")
      },
      parentNode: function(ee) {
        return zE("Node", ee, "parentNode")
      },
      parentElement: function(ee) {
        return zE("Node", ee, "parentElement")
      },
      textContent: function(ee) {
        return zE("Node", ee, "textContent")
      },
      firstChild: function(ee) {
        return zE("Node", ee, "firstChild")
      },
      lastChild: function(ee) {
        return zE("Node", ee, "lastChild")
      },
      nextSibling: function(ee) {
        return zE("Node", ee, "nextSibling")
      },
      previousSibling: function(ee) {
        return zE("Node", ee, "previousSibling")
      },
      contains: function(ee, Me) {
        return cE("Node", ee, "contains")(Me)
      },
      getRootNode: function(ee) {
        return cE("Node", ee, "getRootNode")()
      },
      host: function(ee) {
        return ee && "host" in ee ? zE("ShadowRoot", ee, "host") : null
      },
      styleSheets: function(ee) {
        return ee.styleSheets
      },
      shadowRoot: function(ee) {
        return ee && "shadowRoot" in ee ? zE("Element", ee, "shadowRoot") : null
      },
      querySelector: function(ee, Me) {
        return zE("Element", ee, "querySelector")(Me)
      },
      querySelectorAll: function(ee, Me) {
        return zE("Element", ee, "querySelectorAll")(Me)
      },
      nowTimestamp: sE,
      mutationObserverCtor: jE,
      patch: hE
    };

    function eN(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Be = {
        capture: !0,
        passive: !0
      };
      return Pe.addEventListener(ee, Me, Be), () => Pe.removeEventListener(ee, Me, Be)
    }
    const MN = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let PN = {
      map: {},
      getId: () => (console.error(MN), -1),
      EEe: () => (console.error(MN), null),
      removeNodeFromMap() {
        console.error(MN)
      },
      has: () => (console.error(MN), !1),
      reset() {
        console.error(MN)
      }
    };

    function BN(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Be = null,
        fe = 0;
      return function() {
        for (var Ee = arguments.length, Ne = new Array(Ee), Qe = 0; Qe < Ee; Qe++) Ne[Qe] = arguments[Qe];
        const Fe = Date.now();
        fe || !1 !== Pe.leading || (fe = Fe);
        const ge = Me - (Fe - fe),
          Ue = this;
        ge <= 0 || ge > Me ? (Be && (clearTimeout(Be), Be = null), fe = Fe, ee.apply(Ue, Ne)) : Be || !1 === Pe.trailing || (Be = setTimeout((() => {
          fe = !1 === Pe.leading ? 0 : Date.now(), Be = null, ee.apply(Ue, Ne)
        }), ge))
      }
    }

    function fN(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Ee = fe.Object.getOwnPropertyDescriptor(ee, Me);
      return fe.Object.defineProperty(ee, Me, Be ? Pe : {
        set(ee) {
          setTimeout((() => {
            Pe.set.call(this, ee)
          }), 0), Ee && Ee.set && Ee.set.call(this, ee)
        }
      }), () => fN(ee, Me, Ee || {}, !0)
    }

    function EN(ee) {
      var Me, Pe, Be, fe;
      const Ee = ee.document;
      return {
        left: Ee.scrollingElement ? Ee.scrollingElement.scrollLeft : void 0 !== ee.pageXOffset ? ee.pageXOffset : Ee.documentElement.scrollLeft || (null == Ee ? void 0 : Ee.body) && (null == (Me = tE.parentElement(Ee.body)) ? void 0 : Me.scrollLeft) || (null == (Pe = null == Ee ? void 0 : Ee.body) ? void 0 : Pe.scrollLeft) || 0,
        top: Ee.scrollingElement ? Ee.scrollingElement.scrollTop : void 0 !== ee.pageYOffset ? ee.pageYOffset : (null == Ee ? void 0 : Ee.documentElement.scrollTop) || (null == Ee ? void 0 : Ee.body) && (null == (Be = tE.parentElement(Ee.body)) ? void 0 : Be.scrollTop) || (null == (fe = null == Ee ? void 0 : Ee.body) ? void 0 : fe.scrollTop) || 0
      }
    }

    function NN() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function QN() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function FN(ee) {
      if (!ee) return null;
      return ee.nodeType === ee.ELEMENT_NODE ? ee : tE.parentElement(ee)
    }

    function gN(ee, Me, Pe, Be) {
      if (!ee) return !1;
      const fe = FN(ee);
      if (!fe) return !1;
      try {
        if ("string" === typeof Me) {
          if (fe.classList.contains(Me)) return !0;
          if (Be && null !== fe.closest("." + Me)) return !0
        } else if (BM(fe, Me, Be)) return !0
      } catch (Ee) {}
      if (Pe) {
        if (fe.matches(Pe)) return !0;
        if (Be && null !== fe.closest(Pe)) return !0
      }
      return !1
    }

    function UN(ee, Me) {
      return -1 !== Me.getId(ee)
    }

    function KN(ee, Me, Pe) {
      return !("TITLE" !== ee.tagName || !Pe.headTitleMutations) || -2 === Me.getId(ee)
    }

    function kN(ee, Me) {
      if (re(ee)) return !1;
      const Pe = Me.getId(ee);
      if (!Me.has(Pe)) return !0;
      const Be = tE.parentNode(ee);
      return (!Be || Be.nodeType !== ee.DOCUMENT_NODE) && (!Be || kN(Be, Me))
    }

    function iN(ee) {
      return Boolean(ee.changedTouches)
    }

    function dN() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ee && !ee.NodeList.prototype.forEach && (ee.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ee && !ee.DOMTokenList.prototype.forEach && (ee.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function mN(ee) {
      const Me = {},
        Pe = (ee, Pe) => {
          const Be = {
            value: ee,
            parent: Pe,
            children: []
          };
          return Me[ee.node.id] = Be, Be
        },
        Be = [];
      for (const fe of ee) {
        const {
          nextId: ee,
          parentId: Ee
        } = fe;
        if (ee && ee in Me) {
          const Ee = Me[ee];
          if (Ee.parent) {
            const ee = Ee.parent.children.indexOf(Ee);
            Ee.parent.children.splice(ee, 0, Pe(fe, Ee.parent))
          } else {
            const ee = Be.indexOf(Ee);
            Be.splice(ee, 0, Pe(fe, null))
          }
        } else if (Ee in Me) {
          const ee = Me[Ee];
          ee.children.push(Pe(fe, ee))
        } else Be.push(Pe(fe, null))
      }
      return Be
    }

    function ON(ee, Me) {
      Me(ee.value);
      for (let Pe = ee.children.length - 1; Pe >= 0; Pe--) ON(ee.children[Pe], Me)
    }

    function RN(ee, Me) {
      return Boolean("IFRAME" === ee.nodeName && Me.getMeta(ee))
    }

    function uN(ee, Me) {
      return Boolean("LINK" === ee.nodeName && ee.nodeType === ee.ELEMENT_NODE && ee.getAttribute && "stylesheet" === ee.getAttribute("rel") && Me.getMeta(ee))
    }

    function ZN(ee, Me) {
      var Pe, Be;
      const fe = null == (Be = null == (Pe = ee.ownerDocument) ? void 0 : Pe.defaultView) ? void 0 : Be.frameElement;
      if (!fe || fe === Me) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Ee = fe.getBoundingClientRect(),
        Ne = ZN(fe, Me),
        Qe = Ee.height / fe.clientHeight;
      return {
        x: Ee.x * Ne.relativeScale + Ne.x,
        y: Ee.y * Ne.relativeScale + Ne.y,
        relativeScale: Qe,
        absoluteScale: Ne.absoluteScale * Qe
      }
    }

    function SN(ee) {
      return !!ee && (ee instanceof PE && "shadowRoot" in ee ? Boolean(ee.shadowRoot) : Boolean(tE.shadowRoot(ee)))
    }

    function rN(ee, Me) {
      const Pe = null == ee ? void 0 : ee[Me[0]];
      return Pe ? 1 === Me.length ? Pe : rN(Pe.cssRules, Me.slice(1)) : null
    }

    function IN(ee) {
      const Me = [...ee],
        Pe = Me.pop();
      return {
        positions: Me,
        index: Pe
      }
    }

    function DN(ee) {
      const Me = new Set,
        Pe = [];
      for (let Be = ee.length; Be--;) {
        const fe = ee[Be];
        Me.has(fe.id) || (Pe.push(fe), Me.add(fe.id))
      }
      return Pe
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (PN = new Proxy(PN, {
      get: (ee, Me, Pe) => ("map" === Me && console.error(MN), Reflect.get(ee, Me, Pe))
    }));
    class bN {
      constructor() {
        Ee(this, "id", 1), Ee(this, "styleIDMap", new WeakMap), Ee(this, "idStyleMap", new Map)
      }
      getId(ee) {
        return this.styleIDMap.get(ee) ?? -1
      }
      has(ee) {
        return this.styleIDMap.has(ee)
      }
      add(ee, Me) {
        if (this.has(ee)) return this.getId(ee);
        let Pe;
        return Pe = void 0 === Me ? this.id++ : Me, this.styleIDMap.set(ee, Pe), this.idStyleMap.set(Pe, ee), Pe
      }
      getStyle(ee) {
        return this.idStyleMap.get(ee) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function vN(ee) {
      var Me;
      let Pe = null;
      return "getRootNode" in ee && (null == (Me = tE.getRootNode(ee)) ? void 0 : Me.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && tE.host(tE.getRootNode(ee)) && (Pe = tE.host(tE.getRootNode(ee))), Pe
    }

    function nN(ee) {
      let Me, Pe = ee;
      for (; Me = vN(Pe);) Pe = Me;
      return Pe
    }

    function AN(ee) {
      const Me = tE.ownerDocument(ee);
      if (!Me) return !1;
      const Pe = nN(ee);
      return tE.contains(Me, Pe)
    }

    function aN(ee) {
      const Me = tE.ownerDocument(ee);
      return !!Me && (tE.contains(Me, ee) || AN(ee))
    }
    Symbol.toStringTag;
    var oN = (ee => (ee[ee.DomContentLoaded = 0] = "DomContentLoaded", ee[ee.Load = 1] = "Load", ee[ee.FullSnapshot = 2] = "FullSnapshot", ee[ee.IncrementalSnapshot = 3] = "IncrementalSnapshot", ee[ee.Meta = 4] = "Meta", ee[ee.Custom = 5] = "Custom", ee[ee.Plugin = 6] = "Plugin", ee[ee.Asset = 7] = "Asset", ee))(oN || {}),
      wN = (ee => (ee[ee.Mutation = 0] = "Mutation", ee[ee.MouseMove = 1] = "MouseMove", ee[ee.MouseInteraction = 2] = "MouseInteraction", ee[ee.Scroll = 3] = "Scroll", ee[ee.ViewportResize = 4] = "ViewportResize", ee[ee.Input = 5] = "Input", ee[ee.TouchMove = 6] = "TouchMove", ee[ee.MediaInteraction = 7] = "MediaInteraction", ee[ee.StyleSheetRule = 8] = "StyleSheetRule", ee[ee.CanvasMutation = 9] = "CanvasMutation", ee[ee.Font = 10] = "Font", ee[ee.Log = 11] = "Log", ee[ee.Drag = 12] = "Drag", ee[ee.StyleDeclaration = 13] = "StyleDeclaration", ee[ee.Selection = 14] = "Selection", ee[ee.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ee[ee.CustomElement = 16] = "CustomElement", ee))(wN || {}),
      JN = (ee => (ee[ee.MouseUp = 0] = "MouseUp", ee[ee.MouseDown = 1] = "MouseDown", ee[ee.Click = 2] = "Click", ee[ee.ContextMenu = 3] = "ContextMenu", ee[ee.DblClick = 4] = "DblClick", ee[ee.Focus = 5] = "Focus", ee[ee.Blur = 6] = "Blur", ee[ee.TouchStart = 7] = "TouchStart", ee[ee.TouchMove_Departed = 8] = "TouchMove_Departed", ee[ee.TouchEnd = 9] = "TouchEnd", ee[ee.TouchCancel = 10] = "TouchCancel", ee))(JN || {}),
      XN = (ee => (ee[ee.Mouse = 0] = "Mouse", ee[ee.Pen = 1] = "Pen", ee[ee.Touch = 2] = "Touch", ee))(XN || {}),
      lN = (ee => (ee[ee["2D"] = 0] = "2D", ee[ee.WebGL = 1] = "WebGL", ee[ee.WebGL2 = 2] = "WebGL2", ee))(lN || {}),
      GN = (ee => (ee[ee.Play = 0] = "Play", ee[ee.Pause = 1] = "Pause", ee[ee.Seeked = 2] = "Seeked", ee[ee.VolumeChange = 3] = "VolumeChange", ee[ee.RateChange = 4] = "RateChange", ee))(GN || {}),
      VN = (ee => (ee.Start = "start", ee.Pause = "pause", ee.Resume = "resume", ee.Resize = "resize", ee.Finish = "finish", ee.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ee.LoadStylesheetStart = "load-stylesheet-start", ee.LoadStylesheetEnd = "load-stylesheet-end", ee.SkipStart = "skip-start", ee.SkipEnd = "skip-end", ee.MouseInteraction = "mouse-interaction", ee.EventCast = "event-cast", ee.CustomEvent = "custom-event", ee.Flush = "flush", ee.StateChange = "state-change", ee.PlayBack = "play-back", ee.Destroy = "destroy", ee))(VN || {}),
      yN = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(yN || {});
    const LN = (ee, Me) => `${ee}@${Me}`;
    class CN {
      constructor() {
        Ee(this, "frozen", !1), Ee(this, "locked", !1), Ee(this, "texts", []), Ee(this, "attributes", []), Ee(this, "attributeMap", new WeakMap), Ee(this, "removes", []), Ee(this, "mapRemoves", []), Ee(this, "movedMap", {}), Ee(this, "addedSet", new Set), Ee(this, "movedSet", new Set), Ee(this, "droppedSet", new Set), Ee(this, "removesSubTreeCache", new Set), Ee(this, "mutationCb"), Ee(this, "blockClass"), Ee(this, "blockSelector"), Ee(this, "maskTextClass"), Ee(this, "maskTextSelector"), Ee(this, "inlineStylesheet"), Ee(this, "maskInputOptions"), Ee(this, "maskTextFn"), Ee(this, "maskInputFn"), Ee(this, "keepIframeSrcFn"), Ee(this, "recordCanvas"), Ee(this, "inlineImages"), Ee(this, "slimDOMOptions"), Ee(this, "dataURLOptions"), Ee(this, "doc"), Ee(this, "mirror"), Ee(this, "iframeManager"), Ee(this, "stylesheetManager"), Ee(this, "shadowDomManager"), Ee(this, "canvasManager"), Ee(this, "processedNodeManager"), Ee(this, "unattachedDoc"), Ee(this, "processMutations", (ee => {
          ee.forEach(this.processMutation), this.emit()
        })), Ee(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ee = [],
            Me = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Ke of this.movedSet) {
            const ee = tE.parentNode(Ke);
            this.removesSubTreeCache.has(ee) && !this.movedSet.has(ee) || this.addedSet.add(Ke)
          }
          let Pe = null,
            Be = null,
            fe = -1,
            Ee = null,
            Ne = !1;
          const Qe = new Set,
            Fe = this.addedSet.values();
          let ge = Fe.next();
          for (; this.addedSet.size;) {
            if (null !== Pe && this.addedSet.has(tE.previousSibling(Pe))) Ee = Pe, Pe = tE.previousSibling(Pe);
            else {
              for (this.addedSet.has(ge.value) || (ge = Fe.next()), Pe = ge.value; Be = tE.parentNode(Pe), this.addedSet.has(Be);) Pe = Be;
              if (Qe.has(Be)) Be = null;
              else if (Be) {
                if (aN(Be) ? (Ne = YN(this.droppedSet, Be) || this.removesSubTreeCache.has(Be), Ne && YN(this.movedSet, Pe) && (Ne = !1)) : Ne = !0, this.addedSet.has(tE.lastChild(Be))) Pe = tE.lastChild(Be), Ee = null;
                else
                  for (; Ee = tE.nextSibling(Pe), this.addedSet.has(Ee);) Pe = Ee;
                if (fe = re(Be) ? this.mirror.getId(vN(Pe)) : this.mirror.getId(Be), -1 === fe && Be.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ee = tE.host(Be);
                  fe = this.mirror.getId(ee)
                }
              }
            }
            if (this.addedSet.delete(Pe), !Be || -1 === fe) {
              Qe.add(Pe);
              continue
            }
            if (Ne) {
              this.droppedSet.add(Pe);
              continue
            }
            let Ue = !1;
            if (Pe.nodeType === Node.TEXT_NODE) {
              const ee = Be.tagName;
              if ("TEXTAREA" === ee) continue;
              "STYLE" === ee && Me.has(fe) && (Ue = !0)
            }
            let Ke = Ee ? this.mirror.getId(Ee) : null;
            for (; - 2 === Ke;) Ee = Ee && tE.nextSibling(Ee), Ke = Ee && this.mirror.getId(Ee);
            if (-1 === Ke) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Ee), Pe = null;
              continue
            }
            const ke = FM(Pe, {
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
              onSerialize: ee => {
                RN(ee, this.mirror) && this.iframeManager.addIframe(ee), uN(ee, this.mirror) && this.stylesheetManager.trackLinkElement(ee), SN(Pe) && this.shadowDomManager.addShadowRoot(tE.shadowRoot(Pe), this.doc)
              },
              onIframeLoad: (ee, Me) => {
                this.iframeManager.attachIframe(ee, Me), this.shadowDomManager.observeAttachShadow(ee)
              },
              onStylesheetLoad: (ee, Me) => {
                this.stylesheetManager.attachLinkElement(ee, Me)
              },
              cssCaptured: Ue
            });
            ke && (ee.push({
              parentId: fe,
              nextId: Ke,
              node: ke
            }), Me.add(ke.id))
          }
          const Ue = {
            texts: this.texts.map((ee => {
              const Me = ee.node,
                Pe = tE.parentNode(Me);
              return Pe && "TEXTAREA" === Pe.tagName && this.genTextAreaValueMutation(Pe), {
                id: this.mirror.getId(Me),
                value: ee.value
              }
            })).filter((ee => !Me.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
            attributes: this.attributes.map((ee => {
              const {
                attributes: Me
              } = ee;
              if ("string" === typeof Me.style) {
                const Pe = JSON.stringify(ee.styleDiff),
                  Be = JSON.stringify(ee._unchangedStyles);
                Pe.length < Me.style.length && (Pe + Be).split("var(").length === Me.style.split("var(").length && (Me.style = ee.styleDiff)
              }
              return {
                id: this.mirror.getId(ee.node),
                attributes: Me
              }
            })).filter((ee => !Me.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
            removes: this.removes,
            adds: ee
          };
          (Ue.texts.length || Ue.attributes.length || Ue.removes.length || Ue.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Ue))
        })), Ee(this, "genTextAreaValueMutation", (ee => {
          let Me = this.attributeMap.get(ee);
          Me || (Me = {
            node: ee,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Me), this.attributeMap.set(ee, Me));
          const Pe = Array.from(tE.childNodes(ee), (ee => tE.textContent(ee) || "")).join("");
          Me.attributes.value = Ae({
            element: ee,
            maskInputOptions: this.maskInputOptions,
            tagName: ee.tagName,
            type: we(ee),
            value: Pe,
            maskInputFn: this.maskInputFn
          })
        })), Ee(this, "processMutation", (ee => {
          if (!KN(ee.target, this.mirror, this.slimDOMOptions)) switch (ee.type) {
            case "characterData": {
              const Me = tE.textContent(ee.target);
              gN(ee.target, this.blockClass, this.blockSelector, !1) || Me === ee.oldValue || this.texts.push({
                value: fM(ee.target, this.maskTextClass, this.maskTextSelector, !0) && Me ? this.maskTextFn ? this.maskTextFn(Me, FN(ee.target)) : Me.replace(/[\S]/g, "*") : Me,
                node: ee.target
              });
              break
            }
            case "attributes": {
              const Pe = ee.target,
                Be = ae(Pe.tagName);
              let fe = ee.attributeName,
                Ee = ee.target.getAttribute(fe);
              if ("value" === fe) {
                const ee = we(Pe);
                Ee = Ae({
                  element: Pe,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Pe.tagName,
                  type: ee,
                  value: Ee,
                  maskInputFn: this.maskInputFn
                })
              }
              if (gN(ee.target, this.blockClass, this.blockSelector, !1) || Ee === ee.oldValue) return;
              let Ne = this.attributeMap.get(ee.target);
              if ("iframe" === Be && "src" === fe && !this.keepIframeSrcFn(Ee)) {
                if (Pe.contentDocument) return;
                fe = "rr_src"
              }
              if (Ne || (Ne = {
                  node: ee.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Ne), this.attributeMap.set(ee.target, Ne)), "type" === fe && "input" === Be && "password" === (ee.oldValue || "").toLowerCase() && Pe.setAttribute("data-rr-is-password", "true"), !PM(Be, fe))
                if (Ne.attributes[fe] = MM(this.doc, Be, ae(fe), Ee), "style" === fe) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Me) {
                    this.unattachedDoc = this.doc
                  }
                  const Be = this.unattachedDoc.createElement("span");
                  ee.oldValue && Be.setAttribute("style", ee.oldValue);
                  for (const ee of Array.from(Pe.style)) {
                    const Me = Pe.style.getPropertyValue(ee),
                      fe = Pe.style.getPropertyPriority(ee);
                    Me !== Be.style.getPropertyValue(ee) || fe !== Be.style.getPropertyPriority(ee) ? Ne.styleDiff[ee] = "" === fe ? Me : [Me, fe] : Ne._unchangedStyles[ee] = [Me, fe]
                  }
                  for (const ee of Array.from(Be.style)) "" === Pe.style.getPropertyValue(ee) && (Ne.styleDiff[ee] = !1)
                } else "open" === fe && "DIALOG" === Pe.tagName && (Pe.matches("dialog:modal") ? Ne.attributes.rr_open_mode = "modal" : Ne.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (gN(ee.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ee.target.tagName) return void this.genTextAreaValueMutation(ee.target);
              ee.addedNodes.forEach((Me => this.genAdds(Me, ee.target))), ee.removedNodes.forEach((Me => {
                const Pe = this.mirror.getId(Me),
                  Be = re(ee.target) ? this.mirror.getId(tE.host(ee.target)) : this.mirror.getId(ee.target);
                gN(ee.target, this.blockClass, this.blockSelector, !1) || KN(Me, this.mirror, this.slimDOMOptions) || !UN(Me, this.mirror) || (this.addedSet.has(Me) ? (WN(this.addedSet, Me), this.droppedSet.add(Me)) : this.addedSet.has(ee.target) && -1 === Pe || kN(ee.target, this.mirror) || (this.movedSet.has(Me) && this.movedMap[LN(Pe, Be)] ? WN(this.movedSet, Me) : (this.removes.push({
                  parentId: Be,
                  id: Pe,
                  isShadow: !(!re(ee.target) || !Ie(ee.target)) || void 0
                }), function(ee, Me) {
                  const Pe = [ee];
                  for (; Pe.length;) {
                    const ee = Pe.pop();
                    Me.has(ee) || (Me.add(ee), tE.childNodes(ee).forEach((ee => Pe.push(ee))))
                  }
                }(Me, this.removesSubTreeCache))), this.mapRemoves.push(Me))
              }))
          }
        })), Ee(this, "genAdds", ((ee, Me) => {
          if (!this.processedNodeManager.inOtherBuffer(ee, this) && !this.addedSet.has(ee) && !this.movedSet.has(ee)) {
            if (this.mirror.hasNode(ee)) {
              if (KN(ee, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ee);
              let Pe = null;
              Me && this.mirror.hasNode(Me) && (Pe = this.mirror.getId(Me)), Pe && -1 !== Pe && (this.movedMap[LN(this.mirror.getId(ee), Pe)] = !0)
            } else this.addedSet.add(ee), this.droppedSet.delete(ee);
            gN(ee, this.blockClass, this.blockSelector, !1) || (tE.childNodes(ee).forEach((ee => this.genAdds(ee))), SN(ee) && tE.childNodes(tE.shadowRoot(ee)).forEach((Me => {
              this.processedNodeManager.add(Me, this), this.genAdds(Me, ee)
            })))
          }
        }))
      }
      init(ee) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Me => {
          this[Me] = ee[Me]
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

    function WN(ee, Me) {
      ee.delete(Me), tE.childNodes(Me).forEach((Me => WN(ee, Me)))
    }

    function YN(ee, Me) {
      return 0 !== ee.size && TN(ee, Me)
    }

    function TN(ee, Me) {
      if (ee.has(Me)) return !0;
      const Pe = tE.parentNode(Me);
      return !!Pe && TN(ee, Pe)
    }
    let xN;
    const HN = ee => {
        if (!xN) return ee;
        return function() {
          try {
            return ee(...arguments)
          } catch (Me) {
            if (xN && !0 === xN(Me)) return;
            throw Me
          }
        }
      },
      qN = [];

    function zN(ee) {
      try {
        if ("composedPath" in ee) {
          const Me = ee.composedPath();
          if (Me.length) return Me[0]
        } else if ("path" in ee && ee.path.length) return ee.path[0]
      } catch {}
      return ee && ee.target
    }

    function pN(ee, Me) {
      const Pe = new CN;
      qN.push(Pe), Pe.init(ee);
      const [Be, fe] = jE(), Ee = new Be(HN(Pe.processMutations.bind(Pe)));
      return Ee.observe(Me, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Ee, fe]
    }

    function cN(ee) {
      let {
        mouseInteractionCb: Me,
        doc: Pe,
        mirror: Be,
        blockClass: fe,
        blockSelector: Ee,
        sampling: Ne
      } = ee;
      if (!1 === Ne.mouseInteraction) return () => {};
      const Qe = !0 === Ne.mouseInteraction || void 0 === Ne.mouseInteraction ? {} : Ne.mouseInteraction,
        Fe = [];
      let ge = null;
      return Object.keys(JN).filter((ee => Number.isNaN(Number(ee)) && !ee.endsWith("_Departed") && !1 !== Qe[ee])).forEach((ee => {
        let Ne = ae(ee);
        const Qe = (ee => Pe => {
          const Ne = zN(Pe);
          if (gN(Ne, fe, Ee, !0)) return;
          let Qe = null,
            Fe = ee;
          if ("pointerType" in Pe) {
            switch (Pe.pointerType) {
              case "mouse":
                Qe = XN.Mouse;
                break;
              case "touch":
                Qe = XN.Touch;
                break;
              case "pen":
                Qe = XN.Pen
            }
            Qe === XN.Touch ? JN[ee] === JN.MouseDown ? Fe = "TouchStart" : JN[ee] === JN.MouseUp && (Fe = "TouchEnd") : XN.Pen
          } else iN(Pe) && (Qe = XN.Touch);
          null !== Qe ? (ge = Qe, (Fe.startsWith("Touch") && Qe === XN.Touch || Fe.startsWith("Mouse") && Qe === XN.Mouse) && (Qe = null)) : JN[ee] === JN.Click && (Qe = ge, ge = null);
          const Ue = iN(Pe) ? Pe.changedTouches[0] : Pe;
          if (!Ue) return;
          const Ke = Be.getId(Ne),
            {
              clientX: ke,
              clientY: ie
            } = Ue;
          HN(Me)({
            type: JN[Fe],
            id: Ke,
            x: ke,
            y: ie,
            ...null !== Qe && {
              pointerType: Qe
            }
          })
        })(ee);
        if (window.PointerEvent) switch (JN[ee]) {
          case JN.MouseDown:
          case JN.MouseUp:
            Ne = Ne.replace("mouse", "pointer");
            break;
          case JN.TouchStart:
          case JN.TouchEnd:
            return
        }
        Fe.push(eN(Ne, Qe, Pe))
      })), HN((() => {
        Fe.forEach((ee => ee()))
      }))
    }

    function jN(ee) {
      let {
        scrollCb: Me,
        doc: Pe,
        mirror: Be,
        blockClass: fe,
        blockSelector: Ee,
        sampling: Ne
      } = ee;
      const Qe = HN(BN(HN((ee => {
        const Ne = zN(ee);
        if (!Ne || gN(Ne, fe, Ee, !0)) return;
        const Qe = Be.getId(Ne);
        if (Ne === Pe && Pe.defaultView) {
          const ee = EN(Pe.defaultView);
          Me({
            id: Qe,
            x: ee.left,
            y: ee.top
          })
        } else Me({
          id: Qe,
          x: Ne.scrollLeft,
          y: Ne.scrollTop
        })
      })), Ne.scroll || 100));
      return eN("scroll", Qe, Pe)
    }
    const sN = ["INPUT", "TEXTAREA", "SELECT"],
      hN = new WeakMap;

    function tN(ee) {
      return function ee(Me, Pe) {
        if (BQ("CSSGroupingRule") && Me.parentRule instanceof CSSGroupingRule || BQ("CSSMediaRule") && Me.parentRule instanceof CSSMediaRule || BQ("CSSSupportsRule") && Me.parentRule instanceof CSSSupportsRule || BQ("CSSConditionRule") && Me.parentRule instanceof CSSConditionRule) {
          const Be = Array.from(Me.parentRule.cssRules).indexOf(Me);
          return Pe.unshift(Be), ee(Me.parentRule, Pe)
        }
        if (Me.parentStyleSheet) {
          const ee = Array.from(Me.parentStyleSheet.cssRules).indexOf(Me);
          Pe.unshift(ee)
        }
        return Pe
      }(ee, [])
    }

    function eQ(ee, Me, Pe) {
      let Be, fe;
      return ee ? (ee.ownerNode ? Be = Me.getId(ee.ownerNode) : fe = Pe.getId(ee), {
        styleId: fe,
        id: Be
      }) : {}
    }

    function MQ(ee, Me) {
      let {
        mirror: Pe,
        stylesheetManager: Be
      } = ee;
      var fe, Ee, Ne;
      let Qe = null;
      Qe = "#document" === Me.nodeName ? Pe.getId(Me) : Pe.getId(tE.host(Me));
      const Fe = "#document" === Me.nodeName ? null == (fe = Me.defaultView) ? void 0 : fe.Document : null == (Ne = null == (Ee = Me.ownerDocument) ? void 0 : Ee.defaultView) ? void 0 : Ne.ShadowRoot,
        ge = (null == Fe ? void 0 : Fe.prototype) ? Object.getOwnPropertyDescriptor(null == Fe ? void 0 : Fe.prototype, "adoptedStyleSheets") : void 0;
      return null !== Qe && -1 !== Qe && Fe && ge ? (Object.defineProperty(Me, "adoptedStyleSheets", {
        configurable: ge.configurable,
        enumerable: ge.enumerable,
        get() {
          var ee;
          return null == (ee = ge.get) ? void 0 : ee.call(this)
        },
        set(ee) {
          var Me;
          const Pe = null == (Me = ge.set) ? void 0 : Me.call(this, ee);
          if (null !== Qe && -1 !== Qe) try {
            Be.adoptStyleSheets(ee, Qe)
          } catch (fe) {}
          return Pe
        }
      }), HN((() => {
        Object.defineProperty(Me, "adoptedStyleSheets", {
          configurable: ge.configurable,
          enumerable: ge.enumerable,
          get: ge.get,
          set: ge.set
        })
      }))) : () => {}
    }

    function PQ(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Pe = ee.doc.defaultView;
      if (!Pe) return () => {};
      let Be;
      ! function(ee, Me) {
        const {
          mutationCb: Pe,
          mousemoveCb: Be,
          mouseInteractionCb: fe,
          scrollCb: Ee,
          viewportResizeCb: Ne,
          inputCb: Qe,
          mediaInteractionCb: Fe,
          styleSheetRuleCb: ge,
          styleDeclarationCb: Ue,
          canvasMutationCb: Ke,
          fontCb: ke,
          selectionCb: ie,
          customElementCb: de
        } = ee;
        ee.mutationCb = function() {
          Me.mutation && Me.mutation(...arguments), Pe(...arguments)
        }, ee.mousemoveCb = function() {
          Me.mousemove && Me.mousemove(...arguments), Be(...arguments)
        }, ee.mouseInteractionCb = function() {
          Me.mouseInteraction && Me.mouseInteraction(...arguments), fe(...arguments)
        }, ee.scrollCb = function() {
          Me.scroll && Me.scroll(...arguments), Ee(...arguments)
        }, ee.viewportResizeCb = function() {
          Me.viewportResize && Me.viewportResize(...arguments), Ne(...arguments)
        }, ee.inputCb = function() {
          Me.input && Me.input(...arguments), Qe(...arguments)
        }, ee.mediaInteractionCb = function() {
          Me.mediaInteaction && Me.mediaInteaction(...arguments), Fe(...arguments)
        }, ee.styleSheetRuleCb = function() {
          Me.styleSheetRule && Me.styleSheetRule(...arguments), ge(...arguments)
        }, ee.styleDeclarationCb = function() {
          Me.styleDeclaration && Me.styleDeclaration(...arguments), Ue(...arguments)
        }, ee.canvasMutationCb = function() {
          Me.canvasMutation && Me.canvasMutation(...arguments), Ke(...arguments)
        }, ee.fontCb = function() {
          Me.font && Me.font(...arguments), ke(...arguments)
        }, ee.selectionCb = function() {
          Me.selection && Me.selection(...arguments), ie(...arguments)
        }, ee.customElementCb = function() {
          Me.customElement && Me.customElement(...arguments), de(...arguments)
        }
      }(ee, Me);
      let fe = () => {};
      ee.recordDOM && ([Be, fe] = pN(ee, ee.doc));
      const Ee = function(ee) {
          let {
            mousemoveCb: Me,
            sampling: Pe,
            doc: Be,
            mirror: fe
          } = ee;
          if (!1 === Pe.mousemove) return () => {};
          const Ee = "number" === typeof Pe.mousemove ? Pe.mousemove : 50,
            Ne = "number" === typeof Pe.mousemoveCallback ? Pe.mousemoveCallback : 500;
          let Qe, Fe = [];
          const ge = BN(HN((ee => {
              const Pe = Date.now() - Qe;
              Me(Fe.map((ee => (ee.timeOffset -= Pe, ee))), ee), Fe = [], Qe = null
            })), Ne),
            Ue = HN(BN(HN((ee => {
              const Me = zN(ee),
                {
                  clientX: Pe,
                  clientY: Be
                } = iN(ee) ? ee.changedTouches[0] : ee;
              Qe || (Qe = sE()), Fe.push({
                x: Pe,
                y: Be,
                id: fe.getId(Me),
                timeOffset: sE() - Qe
              }), ge("undefined" !== typeof DragEvent && ee instanceof DragEvent ? wN.Drag : ee instanceof MouseEvent ? wN.MouseMove : wN.TouchMove)
            })), Ee, {
              trailing: !1
            })),
            Ke = [eN("mousemove", Ue, Be), eN("touchmove", Ue, Be), eN("drag", Ue, Be)];
          return HN((() => {
            Ke.forEach((ee => ee()))
          }))
        }(ee),
        Ne = cN(ee),
        Qe = jN(ee),
        Fe = function(ee, Me) {
          let {
            viewportResizeCb: Pe
          } = ee, {
            win: Be
          } = Me, fe = -1, Ee = -1;
          return eN("resize", HN(BN(HN((() => {
            const ee = NN(),
              Me = QN();
            fe === ee && Ee === Me || (Pe({
              width: Number(Me),
              height: Number(ee)
            }), fe = ee, Ee = Me)
          })), 200)), Be)
        }(ee, {
          win: Pe
        }),
        ge = function(ee) {
          let {
            inputCb: Me,
            doc: Pe,
            mirror: Be,
            blockClass: fe,
            blockSelector: Ee,
            ignoreClass: Ne,
            ignoreSelector: Qe,
            maskInputOptions: Fe,
            maskInputFn: ge,
            sampling: Ue,
            userTriggeredOnInput: Ke
          } = ee;

          function ke(ee) {
            let Me = zN(ee);
            const Be = ee.isTrusted,
              Ue = Me && Me.tagName;
            if (Me && "OPTION" === Ue && (Me = tE.parentElement(Me)), !Me || !Ue || sN.indexOf(Ue) < 0 || gN(Me, fe, Ee, !0)) return;
            if (Me.classList.contains(Ne) || Qe && Me.matches(Qe)) return;
            let ke = Me.value,
              de = !1;
            const me = we(Me) || "";
            "radio" === me || "checkbox" === me ? de = Me.checked : (Fe[Ue.toLowerCase()] || Fe[me]) && (ke = Ae({
              element: Me,
              maskInputOptions: Fe,
              tagName: Ue,
              type: me,
              value: ke,
              maskInputFn: ge
            })), ie(Me, Ke ? {
              text: ke,
              isChecked: de,
              userTriggered: Be
            } : {
              text: ke,
              isChecked: de
            });
            const Oe = Me.name;
            "radio" === me && Oe && de && Pe.querySelectorAll(`input[type="radio"][name="${Oe}"]`).forEach((ee => {
              if (ee !== Me) {
                const Me = ee.value;
                ie(ee, Ke ? {
                  text: Me,
                  isChecked: !de,
                  userTriggered: !1
                } : {
                  text: Me,
                  isChecked: !de
                })
              }
            }))
          }

          function ie(ee, Pe) {
            const fe = hN.get(ee);
            if (!fe || fe.text !== Pe.text || fe.isChecked !== Pe.isChecked) {
              hN.set(ee, Pe);
              const fe = Be.getId(ee);
              HN(Me)({
                ...Pe,
                id: fe
              })
            }
          }
          const de = ("last" === Ue.input ? ["change"] : ["input", "change"]).map((ee => eN(ee, HN(ke), Pe))),
            me = Pe.defaultView;
          if (!me) return () => {
            de.forEach((ee => ee()))
          };
          const Oe = me.Object.getOwnPropertyDescriptor(me.HTMLInputElement.prototype, "value"),
            Re = [
              [me.HTMLInputElement.prototype, "value"],
              [me.HTMLInputElement.prototype, "checked"],
              [me.HTMLSelectElement.prototype, "value"],
              [me.HTMLTextAreaElement.prototype, "value"],
              [me.HTMLSelectElement.prototype, "selectedIndex"],
              [me.HTMLOptionElement.prototype, "selected"]
            ];
          return Oe && Oe.set && de.push(...Re.map((ee => fN(ee[0], ee[1], {
            set() {
              HN(ke)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, me)))), HN((() => {
            de.forEach((ee => ee()))
          }))
        }(ee),
        Ue = function(ee) {
          let {
            mediaInteractionCb: Me,
            blockClass: Pe,
            blockSelector: Be,
            mirror: fe,
            sampling: Ee,
            doc: Ne
          } = ee;
          const Qe = HN((ee => BN(HN((Ee => {
              const Ne = zN(Ee);
              if (!Ne || gN(Ne, Pe, Be, !0)) return;
              const {
                currentTime: Qe,
                volume: Fe,
                muted: ge,
                playbackRate: Ue,
                loop: Ke
              } = Ne;
              Me({
                type: ee,
                id: fe.getId(Ne),
                currentTime: Qe,
                volume: Fe,
                muted: ge,
                playbackRate: Ue,
                loop: Ke
              })
            })), Ee.media || 500))),
            Fe = [eN("play", Qe(GN.Play), Ne), eN("pause", Qe(GN.Pause), Ne), eN("seeked", Qe(GN.Seeked), Ne), eN("volumechange", Qe(GN.VolumeChange), Ne), eN("ratechange", Qe(GN.RateChange), Ne)];
          return HN((() => {
            Fe.forEach((ee => ee()))
          }))
        }(ee);
      let Ke = () => {},
        ke = () => {},
        ie = () => {},
        de = () => {};
      ee.recordDOM && (Ke = function(ee, Me) {
        let {
          styleSheetRuleCb: Pe,
          mirror: Be,
          stylesheetManager: fe
        } = ee, {
          win: Ee
        } = Me;
        if (!Ee.CSSStyleSheet || !Ee.CSSStyleSheet.prototype) return () => {};
        const Ne = Ee.CSSStyleSheet.prototype.insertRule;
        Ee.CSSStyleSheet.prototype.insertRule = new Proxy(Ne, {
          apply: HN(((ee, Me, Ee) => {
            const [Ne, Qe] = Ee, {
              id: Fe,
              styleId: ge
            } = eQ(Me, Be, fe.styleMirror);
            return (Fe && -1 !== Fe || ge && -1 !== ge) && Pe({
              id: Fe,
              styleId: ge,
              adds: [{
                rule: Ne,
                index: Qe
              }]
            }), ee.apply(Me, Ee)
          }))
        }), Ee.CSSStyleSheet.prototype.addRule = function(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Be = `${ee} { ${Me} }`;
          return Ee.CSSStyleSheet.prototype.insertRule.apply(this, [Be, Pe])
        };
        const Qe = Ee.CSSStyleSheet.prototype.deleteRule;
        let Fe, ge;
        Ee.CSSStyleSheet.prototype.deleteRule = new Proxy(Qe, {
          apply: HN(((ee, Me, Ee) => {
            const [Ne] = Ee, {
              id: Qe,
              styleId: Fe
            } = eQ(Me, Be, fe.styleMirror);
            return (Qe && -1 !== Qe || Fe && -1 !== Fe) && Pe({
              id: Qe,
              styleId: Fe,
              removes: [{
                index: Ne
              }]
            }), ee.apply(Me, Ee)
          }))
        }), Ee.CSSStyleSheet.prototype.removeRule = function(ee) {
          return Ee.CSSStyleSheet.prototype.deleteRule.apply(this, [ee])
        }, Ee.CSSStyleSheet.prototype.replace && (Fe = Ee.CSSStyleSheet.prototype.replace, Ee.CSSStyleSheet.prototype.replace = new Proxy(Fe, {
          apply: HN(((ee, Me, Ee) => {
            const [Ne] = Ee, {
              id: Qe,
              styleId: Fe
            } = eQ(Me, Be, fe.styleMirror);
            return (Qe && -1 !== Qe || Fe && -1 !== Fe) && Pe({
              id: Qe,
              styleId: Fe,
              replace: Ne
            }), ee.apply(Me, Ee)
          }))
        })), Ee.CSSStyleSheet.prototype.replaceSync && (ge = Ee.CSSStyleSheet.prototype.replaceSync, Ee.CSSStyleSheet.prototype.replaceSync = new Proxy(ge, {
          apply: HN(((ee, Me, Ee) => {
            const [Ne] = Ee, {
              id: Qe,
              styleId: Fe
            } = eQ(Me, Be, fe.styleMirror);
            return (Qe && -1 !== Qe || Fe && -1 !== Fe) && Pe({
              id: Qe,
              styleId: Fe,
              replaceSync: Ne
            }), ee.apply(Me, Ee)
          }))
        }));
        const Ue = {};
        fQ("CSSGroupingRule") ? Ue.CSSGroupingRule = Ee.CSSGroupingRule : (fQ("CSSMediaRule") && (Ue.CSSMediaRule = Ee.CSSMediaRule), fQ("CSSConditionRule") && (Ue.CSSConditionRule = Ee.CSSConditionRule), fQ("CSSSupportsRule") && (Ue.CSSSupportsRule = Ee.CSSSupportsRule));
        const Ke = {};
        return Object.entries(Ue).forEach((ee => {
          let [Me, Ee] = ee;
          Ke[Me] = {
            insertRule: Ee.prototype.insertRule,
            deleteRule: Ee.prototype.deleteRule
          }, Ee.prototype.insertRule = new Proxy(Ke[Me].insertRule, {
            apply: HN(((ee, Me, Ee) => {
              const [Ne, Qe] = Ee, {
                id: Fe,
                styleId: ge
              } = eQ(Me.parentStyleSheet, Be, fe.styleMirror);
              return (Fe && -1 !== Fe || ge && -1 !== ge) && Pe({
                id: Fe,
                styleId: ge,
                adds: [{
                  rule: Ne,
                  index: [...tN(Me), Qe || 0]
                }]
              }), ee.apply(Me, Ee)
            }))
          }), Ee.prototype.deleteRule = new Proxy(Ke[Me].deleteRule, {
            apply: HN(((ee, Me, Ee) => {
              const [Ne] = Ee, {
                id: Qe,
                styleId: Fe
              } = eQ(Me.parentStyleSheet, Be, fe.styleMirror);
              return (Qe && -1 !== Qe || Fe && -1 !== Fe) && Pe({
                id: Qe,
                styleId: Fe,
                removes: [{
                  index: [...tN(Me), Ne]
                }]
              }), ee.apply(Me, Ee)
            }))
          })
        })), HN((() => {
          Ee.CSSStyleSheet.prototype.insertRule = Ne, Ee.CSSStyleSheet.prototype.deleteRule = Qe, Fe && (Ee.CSSStyleSheet.prototype.replace = Fe), ge && (Ee.CSSStyleSheet.prototype.replaceSync = ge), Object.entries(Ue).forEach((ee => {
            let [Me, Pe] = ee;
            Pe.prototype.insertRule = Ke[Me].insertRule, Pe.prototype.deleteRule = Ke[Me].deleteRule
          }))
        }))
      }(ee, {
        win: Pe
      }), ke = MQ(ee, ee.doc), ie = function(ee, Me) {
        let {
          styleDeclarationCb: Pe,
          mirror: Be,
          ignoreCSSAttributes: fe,
          stylesheetManager: Ee
        } = ee, {
          win: Ne
        } = Me;
        const Qe = Ne.CSSStyleDeclaration.prototype.setProperty;
        Ne.CSSStyleDeclaration.prototype.setProperty = new Proxy(Qe, {
          apply: HN(((ee, Me, Ne) => {
            var Fe;
            const [ge, Ue, Ke] = Ne;
            if (fe.has(ge)) return Qe.apply(Me, [ge, Ue, Ke]);
            const {
              id: ke,
              styleId: ie
            } = eQ(null == (Fe = Me.parentRule) ? void 0 : Fe.parentStyleSheet, Be, Ee.styleMirror);
            return (ke && -1 !== ke || ie && -1 !== ie) && Pe({
              id: ke,
              styleId: ie,
              set: {
                property: ge,
                value: Ue,
                priority: Ke
              },
              index: tN(Me.parentRule)
            }), ee.apply(Me, Ne)
          }))
        });
        const Fe = Ne.CSSStyleDeclaration.prototype.removeProperty;
        return Ne.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Fe, {
          apply: HN(((ee, Me, Ne) => {
            var Qe;
            const [ge] = Ne;
            if (fe.has(ge)) return Fe.apply(Me, [ge]);
            const {
              id: Ue,
              styleId: Ke
            } = eQ(null == (Qe = Me.parentRule) ? void 0 : Qe.parentStyleSheet, Be, Ee.styleMirror);
            return (Ue && -1 !== Ue || Ke && -1 !== Ke) && Pe({
              id: Ue,
              styleId: Ke,
              remove: {
                property: ge
              },
              index: tN(Me.parentRule)
            }), ee.apply(Me, Ne)
          }))
        }), HN((() => {
          Ne.CSSStyleDeclaration.prototype.setProperty = Qe, Ne.CSSStyleDeclaration.prototype.removeProperty = Fe
        }))
      }(ee, {
        win: Pe
      }), ee.collectFonts && (de = function(ee) {
        let {
          fontCb: Me,
          doc: Pe
        } = ee;
        const Be = Pe.defaultView;
        if (!Be) return () => {};
        const fe = [],
          Ee = new WeakMap,
          Ne = Be.FontFace;
        Be.FontFace = function(ee, Me, Pe) {
          const Be = new Ne(ee, Me, Pe);
          return Ee.set(Be, {
            family: ee,
            buffer: "string" !== typeof Me,
            descriptors: Pe,
            fontSource: "string" === typeof Me ? Me : JSON.stringify(Array.from(new Uint8Array(Me)))
          }), Be
        };
        const Qe = hE(Pe.fonts, "add", (function(ee) {
          return function(Pe) {
            return setTimeout(HN((() => {
              const ee = Ee.get(Pe);
              ee && (Me(ee), Ee.delete(Pe))
            })), 0), ee.apply(this, [Pe])
          }
        }));
        return fe.push((() => {
          Be.FontFace = Ne
        })), fe.push(Qe), HN((() => {
          fe.forEach((ee => ee()))
        }))
      }(ee)));
      const me = function(ee) {
          const {
            doc: Me,
            mirror: Pe,
            blockClass: Be,
            blockSelector: fe,
            selectionCb: Ee
          } = ee;
          let Ne = !0;
          const Qe = HN((() => {
            const ee = Me.getSelection();
            if (!ee || Ne && (null == ee ? void 0 : ee.isCollapsed)) return;
            Ne = ee.isCollapsed || !1;
            const Qe = [],
              Fe = ee.rangeCount || 0;
            for (let Me = 0; Me < Fe; Me++) {
              const Ee = ee.getRangeAt(Me),
                {
                  startContainer: Ne,
                  startOffset: Fe,
                  endContainer: ge,
                  endOffset: Ue
                } = Ee;
              gN(Ne, Be, fe, !0) || gN(ge, Be, fe, !0) || Qe.push({
                start: Pe.getId(Ne),
                startOffset: Fe,
                end: Pe.getId(ge),
                endOffset: Ue
              })
            }
            Ee({
              OO: Qe
            })
          }));
          return Qe(), eN("selectionchange", Qe)
        }(ee),
        Oe = function(ee) {
          let {
            doc: Me,
            customElementCb: Pe
          } = ee;
          const Be = Me.defaultView;
          return Be && Be.customElements ? hE(Be.customElements, "define", (function(ee) {
            return function(Me, Be, fe) {
              try {
                Pe({
                  define: {
                    name: Me
                  }
                })
              } catch (Ee) {
                console.warn(`Custom element callback failed for ${Me}`)
              }
              return ee.apply(this, [Me, Be, fe])
            }
          })) : () => {}
        }(ee),
        Re = [];
      for (const ue of ee.plugins) Re.push(ue.observer(ue.callback, Pe, ue.options));
      return HN((() => {
        qN.forEach((ee => ee.reset())), null == Be || Be.disconnect(), fe(), Ee(), Ne(), Qe(), Fe(), ge(), Ue(), Ke(), ke(), ie(), de(), me(), Oe(), Re.forEach((ee => ee()))
      }))
    }

    function BQ(ee) {
      return "undefined" !== typeof window[ee]
    }

    function fQ(ee) {
      return Boolean("undefined" !== typeof window[ee] && window[ee].prototype && "insertRule" in window[ee].prototype && "deleteRule" in window[ee].prototype)
    }
    class EQ {
      constructor(ee) {
        Ee(this, "iframeIdToRemoteIdMap", new WeakMap), Ee(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ee
      }
      getId(ee, Me, Pe, Be) {
        const fe = Pe || this.getIdToRemoteIdMap(ee),
          Ee = Be || this.getRemoteIdToIdMap(ee);
        let Ne = fe.get(Me);
        return Ne || (Ne = this.generateIdFn(), fe.set(Me, Ne), Ee.set(Ne, Me)), Ne
      }
      getIds(ee, Me) {
        const Pe = this.getIdToRemoteIdMap(ee),
          Be = this.getRemoteIdToIdMap(ee);
        return Me.map((Me => this.getId(ee, Me, Pe, Be)))
      }
      getRemoteId(ee, Me, Pe) {
        const Be = Pe || this.getRemoteIdToIdMap(ee);
        if ("number" !== typeof Me) return Me;
        const fe = Be.get(Me);
        return fe || -1
      }
      getRemoteIds(ee, Me) {
        const Pe = this.getRemoteIdToIdMap(ee);
        return Me.map((Me => this.getRemoteId(ee, Me, Pe)))
      }
      reset(ee) {
        if (!ee) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ee), this.iframeRemoteIdToIdMap.delete(ee)
      }
      getIdToRemoteIdMap(ee) {
        let Me = this.iframeIdToRemoteIdMap.get(ee);
        return Me || (Me = new Map, this.iframeIdToRemoteIdMap.set(ee, Me)), Me
      }
      getRemoteIdToIdMap(ee) {
        let Me = this.iframeRemoteIdToIdMap.get(ee);
        return Me || (Me = new Map, this.iframeRemoteIdToIdMap.set(ee, Me)), Me
      }
    }
    class NQ {
      constructor(ee) {
        Ee(this, "iframes", new WeakMap), Ee(this, "crossOriginIframeMap", new WeakMap), Ee(this, "crossOriginIframeMirror", new EQ(qe)), Ee(this, "crossOriginIframeStyleMirror"), Ee(this, "crossOriginIframeRootIdMap", new WeakMap), Ee(this, "mirror"), Ee(this, "mutationCb"), Ee(this, "wrappedEmit"), Ee(this, "loadListener"), Ee(this, "stylesheetManager"), Ee(this, "recordCrossOriginIframes"), this.mutationCb = ee.mutationCb, this.wrappedEmit = ee.wrappedEmit, this.stylesheetManager = ee.stylesheetManager, this.recordCrossOriginIframes = ee.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new EQ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ee.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ee) {
        this.iframes.set(ee, !0), ee.contentWindow && this.crossOriginIframeMap.set(ee.contentWindow, ee)
      }
      addLoadListener(ee) {
        this.loadListener = ee
      }
      attachIframe(ee, Me) {
        var Pe, Be;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ee),
            nextId: null,
            node: Me
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Pe = ee.contentWindow) || Pe.addEventListener("message", this.handleMessage.bind(this))), null == (Be = this.loadListener) || Be.call(this, ee), ee.contentDocument && ee.contentDocument.adoptedStyleSheets && ee.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ee.contentDocument.adoptedStyleSheets, this.mirror.getId(ee.contentDocument))
      }
      handleMessage(ee) {
        const Me = ee;
        if ("rrweb" !== Me.data.type || Me.origin !== Me.data.origin) return;
        if (!ee.source) return;
        const Pe = this.crossOriginIframeMap.get(ee.source);
        if (!Pe) return;
        const Be = this.transformCrossOriginEvent(Pe, Me.data.event);
        Be && this.wrappedEmit(Be, Me.data.isCheckout)
      }
      transformCrossOriginEvent(ee, Me) {
        var Pe;
        switch (Me.type) {
          case oN.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ee), this.crossOriginIframeStyleMirror.reset(ee), this.replaceIdOnNode(Me.data.node, ee);
            const Pe = Me.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ee, Pe), this.patchRootIdOnNode(Me.data.node, Pe), {
              timestamp: Me.timestamp,
              type: oN.IncrementalSnapshot,
              data: {
                source: wN.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ee),
                  nextId: null,
                  node: Me.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case oN.Meta:
          case oN.Load:
          case oN.DomContentLoaded:
            return !1;
          case oN.Plugin:
            return Me;
          case oN.Custom:
            return this.replaceIds(Me.data.payload, ee, ["id", "parentId", "previousId", "nextId"]), Me;
          case oN.IncrementalSnapshot:
            switch (Me.data.source) {
              case wN.Mutation:
                return Me.data.adds.forEach((Me => {
                  this.replaceIds(Me, ee, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Me.node, ee);
                  const Pe = this.crossOriginIframeRootIdMap.get(ee);
                  Pe && this.patchRootIdOnNode(Me.node, Pe)
                })), Me.data.removes.forEach((Me => {
                  this.replaceIds(Me, ee, ["parentId", "id"])
                })), Me.data.attributes.forEach((Me => {
                  this.replaceIds(Me, ee, ["id"])
                })), Me.data.texts.forEach((Me => {
                  this.replaceIds(Me, ee, ["id"])
                })), Me;
              case wN.Drag:
              case wN.TouchMove:
              case wN.MouseMove:
                return Me.data.positions.forEach((Me => {
                  this.replaceIds(Me, ee, ["id"])
                })), Me;
              case wN.ViewportResize:
                return !1;
              case wN.MediaInteraction:
              case wN.MouseInteraction:
              case wN.Scroll:
              case wN.CanvasMutation:
              case wN.Input:
                return this.replaceIds(Me.data, ee, ["id"]), Me;
              case wN.StyleSheetRule:
              case wN.StyleDeclaration:
                return this.replaceIds(Me.data, ee, ["id"]), this.replaceStyleIds(Me.data, ee, ["styleId"]), Me;
              case wN.Font:
                return Me;
              case wN.Selection:
                return Me.data.OO.forEach((Me => {
                  this.replaceIds(Me, ee, ["start", "end"])
                })), Me;
              case wN.AdoptedStyleSheet:
                return this.replaceIds(Me.data, ee, ["id"]), this.replaceStyleIds(Me.data, ee, ["styleIds"]), null == (Pe = Me.data.styles) || Pe.forEach((Me => {
                  this.replaceStyleIds(Me, ee, ["styleId"])
                })), Me
            }
        }
        return !1
      }
      replace(ee, Me, Pe, Be) {
        for (const fe of Be)(Array.isArray(Me[fe]) || "number" === typeof Me[fe]) && (Array.isArray(Me[fe]) ? Me[fe] = ee.getIds(Pe, Me[fe]) : Me[fe] = ee.getId(Pe, Me[fe]));
        return Me
      }
      replaceIds(ee, Me, Pe) {
        return this.replace(this.crossOriginIframeMirror, ee, Me, Pe)
      }
      replaceStyleIds(ee, Me, Pe) {
        return this.replace(this.crossOriginIframeStyleMirror, ee, Me, Pe)
      }
      replaceIdOnNode(ee, Me) {
        this.replaceIds(ee, Me, ["id", "rootId"]), "childNodes" in ee && ee.childNodes.forEach((ee => {
          this.replaceIdOnNode(ee, Me)
        }))
      }
      patchRootIdOnNode(ee, Me) {
        ee.type === yN.Document || ee.rootId || (ee.rootId = Me), "childNodes" in ee && ee.childNodes.forEach((ee => {
          this.patchRootIdOnNode(ee, Me)
        }))
      }
    }
    class QQ {
      constructor(ee) {
        Ee(this, "shadowDoms", new WeakSet), Ee(this, "mutationCb"), Ee(this, "scrollCb"), Ee(this, "bypassOptions"), Ee(this, "mirror"), Ee(this, "restoreHandlers", []), this.mutationCb = ee.mutationCb, this.scrollCb = ee.scrollCb, this.bypassOptions = ee.bypassOptions, this.mirror = ee.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ee, Me) {
        if (!Ie(ee)) return;
        if (this.shadowDoms.has(ee)) return;
        this.shadowDoms.add(ee);
        const [Pe] = pN({
          ...this.bypassOptions,
          doc: Me,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ee);
        this.restoreHandlers.push((() => Pe.disconnect())), this.restoreHandlers.push(jN({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ee,
          mirror: this.mirror
        })), setTimeout((() => {
          ee.adoptedStyleSheets && ee.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ee.adoptedStyleSheets, this.mirror.getId(tE.host(ee))), this.restoreHandlers.push(MQ({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ee))
        }), 0)
      }
      observeAttachShadow(ee) {
        ee.contentWindow && ee.contentDocument && this.patchAttachShadow(ee.contentWindow.Element, ee.contentDocument)
      }
      patchAttachShadow(ee, Me) {
        const Pe = this;
        this.restoreHandlers.push(hE(ee.prototype, "attachShadow", (function(ee) {
          return function(Be) {
            const fe = ee.call(this, Be),
              Ee = tE.shadowRoot(this);
            return Ee && aN(this) && Pe.addShadowRoot(Ee, Me), fe
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ee => {
          try {
            ee()
          } catch (Me) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var FQ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gQ = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), UQ = 0; UQ < 64; UQ++) gQ[FQ.charCodeAt(UQ)] = UQ;
    const KQ = new Map;
    const kQ = (ee, Me, Pe) => {
      if (!ee || !mQ(ee, Me) && "object" !== typeof ee) return;
      const Be = function(ee, Me) {
        let Pe = KQ.get(ee);
        return Pe || (Pe = new Map, KQ.set(ee, Pe)), Pe.has(Me) || Pe.set(Me, []), Pe.get(Me)
      }(Pe, ee.constructor.name);
      let fe = Be.indexOf(ee);
      return -1 === fe && (fe = Be.length, Be.push(ee)), fe
    };

    function iQ(ee, Me, Pe) {
      if (ee instanceof Array) return ee.map((ee => iQ(ee, Me, Pe)));
      if (null === ee) return ee;
      if (ee instanceof Float32Array || ee instanceof Float64Array || ee instanceof Int32Array || ee instanceof Uint32Array || ee instanceof Uint8Array || ee instanceof Uint16Array || ee instanceof Int16Array || ee instanceof Int8Array || ee instanceof Uint8ClampedArray) {
        return {
          rr_type: ee.constructor.name,
          args: [Object.values(ee)]
        }
      }
      if (ee instanceof ArrayBuffer) {
        return {
          rr_type: ee.constructor.name,
          base64: function(ee) {
            var Me, Pe = new Uint8Array(ee),
              Be = Pe.length,
              fe = "";
            for (Me = 0; Me < Be; Me += 3) fe += FQ[Pe[Me] >> 2], fe += FQ[(3 & Pe[Me]) << 4 | Pe[Me + 1] >> 4], fe += FQ[(15 & Pe[Me + 1]) << 2 | Pe[Me + 2] >> 6], fe += FQ[63 & Pe[Me + 2]];
            return Be % 3 === 2 ? fe = fe.substring(0, fe.length - 1) + "=" : Be % 3 === 1 && (fe = fe.substring(0, fe.length - 2) + "=="), fe
          }(ee)
        }
      }
      if (ee instanceof DataView) {
        return {
          rr_type: ee.constructor.name,
          args: [iQ(ee.buffer, Me, Pe), ee.byteOffset, ee.byteLength]
        }
      }
      if (ee instanceof HTMLImageElement) {
        const Me = ee.constructor.name,
          {
            src: Pe
          } = ee;
        return {
          rr_type: Me,
          src: Pe
        }
      }
      if (ee instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: ee.toDataURL()
        }
      }
      if (ee instanceof ImageData) {
        return {
          rr_type: ee.constructor.name,
          args: [iQ(ee.data, Me, Pe), ee.width, ee.height]
        }
      }
      if (mQ(ee, Me) || "object" === typeof ee) {
        return {
          rr_type: ee.constructor.name,
          index: kQ(ee, Me, Pe)
        }
      }
      return ee
    }
    const dQ = (ee, Me, Pe) => ee.map((ee => iQ(ee, Me, Pe))),
      mQ = (ee, Me) => {
        const Pe = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ee => "function" === typeof Me[ee]));
        return Boolean(Pe.find((Pe => ee instanceof Me[Pe])))
      };

    function OQ(ee, Me, Pe, Be) {
      const fe = [];
      try {
        const Ee = hE(ee.HTMLCanvasElement.prototype, "getContext", (function(ee) {
          return function(fe) {
            for (var Ee = arguments.length, Ne = new Array(Ee > 1 ? Ee - 1 : 0), Qe = 1; Qe < Ee; Qe++) Ne[Qe - 1] = arguments[Qe];
            if (!gN(this, Me, Pe, !0)) {
              const ee = function(ee) {
                return "experimental-webgl" === ee ? "webgl" : ee
              }(fe);
              if ("__context" in this || (this.__context = ee), Be && ["webgl", "webgl2"].includes(ee))
                if (Ne[0] && "object" === typeof Ne[0]) {
                  const ee = Ne[0];
                  ee.preserveDrawingBuffer || (ee.preserveDrawingBuffer = !0)
                } else Ne.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ee.apply(this, [fe, ...Ne])
          }
        }));
        fe.push(Ee)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        fe.forEach((ee => ee()))
      }
    }

    function RQ(ee, Me, Pe, Be, fe, Ee) {
      const Ne = [],
        Qe = Object.getOwnPropertyNames(ee);
      for (const Fe of Qe)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Fe)) try {
          if ("function" !== typeof ee[Fe]) continue;
          const Qe = hE(ee, Fe, (function(ee) {
            return function() {
              for (var Ne = arguments.length, Qe = new Array(Ne), ge = 0; ge < Ne; ge++) Qe[ge] = arguments[ge];
              const Ue = ee.apply(this, Qe);
              if (kQ(Ue, Ee, this), "tagName" in this.canvas && !gN(this.canvas, Be, fe, !0)) {
                const ee = dQ(Qe, Ee, this),
                  Be = {
                    type: Me,
                    property: Fe,
                    args: ee
                  };
                Pe(this.canvas, Be)
              }
              return Ue
            }
          }));
          Ne.push(Qe)
        } catch {
          const Be = fN(ee, Fe, {
            set(ee) {
              Pe(this.canvas, {
                type: Me,
                property: Fe,
                args: [ee],
                setter: !0
              })
            }
          });
          Ne.push(Be)
        }
      return Ne
    }
    const uQ = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      ZQ = "undefined" !== typeof self && self.Blob && new Blob([uQ], {
        type: "text/javascript;charset=utf-8"
      });

    function SQ(ee) {
      let Me;
      try {
        if (Me = ZQ && (self.URL || self.webkitURL).createObjectURL(ZQ), !Me) throw "";
        const Pe = new Worker(Me, {
          name: null == ee ? void 0 : ee.name
        });
        return Pe.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Me)
        })), Pe
      } catch (Pe) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(uQ), {
          name: null == ee ? void 0 : ee.name
        })
      } finally {
        Me && (self.URL || self.webkitURL).revokeObjectURL(Me)
      }
    }
    class rQ {
      constructor(ee) {
        Ee(this, "pendingCanvasMutations", new Map), Ee(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Ee(this, "mirror"), Ee(this, "mutationCb"), Ee(this, "resetObservers"), Ee(this, "frozen", !1), Ee(this, "locked", !1), Ee(this, "processMutation", ((ee, Me) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ee) || this.pendingCanvasMutations.set(ee, []), this.pendingCanvasMutations.get(ee).push(Me)
        }));
        const {
          sampling: Me = "all",
          win: Pe,
          blockClass: Be,
          blockSelector: fe,
          recordCanvas: Ne,
          dataURLOptions: Qe
        } = ee;
        this.mutationCb = ee.mutationCb, this.mirror = ee.mirror, Ne && "all" === Me && this.initCanvasMutationObserver(Pe, Be, fe), Ne && "number" === typeof Me && this.initCanvasFPSObserver(Me, Pe, Be, fe, {
          dataURLOptions: Qe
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
      initCanvasFPSObserver(ee, Me, Pe, Be, fe) {
        const Ee = OQ(Me, Pe, Be, !0),
          Ne = new Map,
          Qe = new SQ;
        Qe.onmessage = ee => {
          const {
            id: Me
          } = ee.data;
          if (Ne.set(Me, !1), !("base64" in ee.data)) return;
          const {
            base64: Pe,
            type: Be,
            width: fe,
            height: Ee
          } = ee.data;
          this.mutationCb({
            id: Me,
            type: lN["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, fe, Ee]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Pe
                  }],
                  type: Be
                }]
              }, 0, 0]
            }]
          })
        };
        const Fe = 1e3 / ee;
        let ge, Ue = 0;
        const Ke = ee => {
          Ue && ee - Ue < Fe || (Ue = ee, (() => {
            const ee = [];
            return Me.document.querySelectorAll("canvas").forEach((Me => {
              gN(Me, Pe, Be, !0) || ee.push(Me)
            })), ee
          })().forEach((async ee => {
            var Me;
            const Pe = this.mirror.getId(ee);
            if (Ne.get(Pe)) return;
            if (0 === ee.width || 0 === ee.height) return;
            if (Ne.set(Pe, !0), ["webgl", "webgl2"].includes(ee.__context)) {
              const Pe = ee.getContext(ee.__context);
              !1 === (null == (Me = null == Pe ? void 0 : Pe.getContextAttributes()) ? void 0 : Me.preserveDrawingBuffer) && Pe.clear(Pe.COLOR_BUFFER_BIT)
            }
            const Be = await createImageBitmap(ee);
            Qe.postMessage({
              id: Pe,
              bitmap: Be,
              width: ee.width,
              height: ee.height,
              dataURLOptions: fe.dataURLOptions
            }, [Be])
          }))), ge = requestAnimationFrame(Ke)
        };
        ge = requestAnimationFrame(Ke), this.resetObservers = () => {
          Ee(), cancelAnimationFrame(ge)
        }
      }
      initCanvasMutationObserver(ee, Me, Pe) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Be = OQ(ee, Me, Pe, !1),
          fe = function(ee, Me, Pe, Be) {
            const fe = [],
              Ee = Object.getOwnPropertyNames(Me.CanvasRenderingContext2D.prototype);
            for (const Ne of Ee) try {
              if ("function" !== typeof Me.CanvasRenderingContext2D.prototype[Ne]) continue;
              const Ee = hE(Me.CanvasRenderingContext2D.prototype, Ne, (function(fe) {
                return function() {
                  for (var Ee = arguments.length, Qe = new Array(Ee), Fe = 0; Fe < Ee; Fe++) Qe[Fe] = arguments[Fe];
                  return gN(this.canvas, Pe, Be, !0) || setTimeout((() => {
                    const Pe = dQ(Qe, Me, this);
                    ee(this.canvas, {
                      type: lN["2D"],
                      property: Ne,
                      args: Pe
                    })
                  }), 0), fe.apply(this, Qe)
                }
              }));
              fe.push(Ee)
            } catch {
              const Pe = fN(Me.CanvasRenderingContext2D.prototype, Ne, {
                set(Me) {
                  ee(this.canvas, {
                    type: lN["2D"],
                    property: Ne,
                    args: [Me],
                    setter: !0
                  })
                }
              });
              fe.push(Pe)
            }
            return () => {
              fe.forEach((ee => ee()))
            }
          }(this.processMutation.bind(this), ee, Me, Pe),
          Ee = function(ee, Me, Pe, Be) {
            const fe = [];
            return "undefined" !== typeof Me.WebGLRenderingContext && fe.push(...RQ(Me.WebGLRenderingContext.prototype, lN.WebGL, ee, Pe, Be, Me)), "undefined" !== typeof Me.WebGL2RenderingContext && fe.push(...RQ(Me.WebGL2RenderingContext.prototype, lN.WebGL2, ee, Pe, Be, Me)), () => {
              fe.forEach((ee => ee()))
            }
          }(this.processMutation.bind(this), ee, Me, Pe);
        this.resetObservers = () => {
          Be(), fe(), Ee()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ee = Me => {
          this.rafStamps.latestId = Me, requestAnimationFrame(ee)
        };
        requestAnimationFrame(ee)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ee, Me) => {
          const Pe = this.mirror.getId(Me);
          this.flushPendingCanvasMutationFor(Me, Pe)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ee, Me) {
        if (this.frozen || this.locked) return;
        const Pe = this.pendingCanvasMutations.get(ee);
        if (!Pe || -1 === Me) return;
        const Be = Pe.map((ee => {
            const {
              type: Me,
              ...Pe
            } = ee;
            return Pe
          })),
          {
            type: fe
          } = Pe[0];
        this.mutationCb({
          id: Me,
          type: fe,
          commands: Be
        }), this.pendingCanvasMutations.delete(ee)
      }
    }
    class IQ {
      constructor(ee) {
        Ee(this, "trackedLinkElements", new WeakSet), Ee(this, "mutationCb"), Ee(this, "adoptedStyleSheetCb"), Ee(this, "styleMirror", new bN), this.mutationCb = ee.mutationCb, this.adoptedStyleSheetCb = ee.adoptedStyleSheetCb
      }
      attachLinkElement(ee, Me) {
        "_cssText" in Me.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Me.id,
            attributes: Me.attributes
          }]
        }), this.trackLinkElement(ee)
      }
      trackLinkElement(ee) {
        this.trackedLinkElements.has(ee) || (this.trackedLinkElements.add(ee), this.trackStylesheetInLinkElement(ee))
      }
      adoptStyleSheets(ee, Me) {
        if (0 === ee.length) return;
        const Pe = {
            id: Me,
            styleIds: []
          },
          Be = [];
        for (const fe of ee) {
          let ee;
          this.styleMirror.has(fe) ? ee = this.styleMirror.getId(fe) : (ee = this.styleMirror.add(fe), Be.push({
            styleId: ee,
            rules: Array.from(fe.rules || CSSRule, ((ee, Me) => ({
              rule: be(ee, fe.href),
              index: Me
            })))
          })), Pe.styleIds.push(ee)
        }
        Be.length > 0 && (Pe.styles = Be), this.adoptedStyleSheetCb(Pe)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ee) {}
    }
    class DQ {
      constructor() {
        Ee(this, "nodeMap", new WeakMap), Ee(this, "active", !1)
      }
      inOtherBuffer(ee, Me) {
        const Pe = this.nodeMap.get(ee);
        return Pe && Array.from(Pe).some((ee => ee !== Me))
      }
      add(ee, Me) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ee, (this.nodeMap.get(ee) || new Set).add(Me))
      }
      destroy() {}
    }
    let bQ, vQ, nQ, AQ = !1;
    try {
      if (2 !== Array.from([1], (ee => 2 * ee))[0]) {
        const ee = document.createElement("iframe");
        document.body.appendChild(ee), Array.from = (null == (Be = ee.contentWindow) ? void 0 : Be.Array.from) || Array.from, document.body.removeChild(ee)
      }
    } catch (iF) {
      console.debug("Unable to override Array.from", iF)
    }
    const aQ = ne();

    function oQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Me,
        checkoutEveryNms: Pe,
        checkoutEveryNth: Be,
        blockClass: fe = "rr-block",
        blockSelector: Ee = null,
        ignoreClass: Ne = "rr-ignore",
        ignoreSelector: Qe = null,
        maskTextClass: Fe = "rr-mask",
        maskTextSelector: ge = null,
        inlineStylesheet: Ue = !0,
        maskAllInputs: Ke,
        maskInputOptions: ke,
        slimDOMOptions: ie,
        maskInputFn: de,
        maskTextFn: me,
        hooks: Oe,
        packFn: Re,
        sampling: ue = {},
        dataURLOptions: Ze = {},
        mousemoveWait: Se,
        recordDOM: re = !0,
        recordCanvas: Ie = !1,
        recordCrossOriginIframes: De = !1,
        recordAfter: be = ("DOMContentLoaded" === ee.recordAfter ? ee.recordAfter : "load"),
        userTriggeredOnInput: ne = !1,
        collectFonts: Ae = !1,
        inlineImages: ae = !1,
        plugins: oe,
        keepIframeSrcFn: we = () => !1,
        ignoreCSSAttributes: Je = new Set([]),
        errorHandler: Xe
      } = ee;
      xN = Xe;
      const le = !De || window.parent === window;
      let Ge = !1;
      if (!le) try {
        window.parent.document && (Ge = !1)
      } catch (ce) {
        Ge = !0
      }
      if (le && !Me) throw new Error("emit function is required");
      if (!le && !Ge) return () => {};
      void 0 !== Se && void 0 === ue.mousemove && (ue.mousemove = Se), aQ.reset();
      const Ve = !0 === Ke ? {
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
        } : void 0 !== ke ? ke : {
          password: !0
        },
        ye = QM(ie);
      let Le;
      dN();
      let Ce = 0;
      const We = ee => {
        for (const Me of oe || []) Me.eventProcessor && (ee = Me.eventProcessor(ee));
        return Re && !Ge && (ee = Re(ee)), ee
      };
      bQ = (ee, fe) => {
        var Ee;
        const Ne = ee;
        if (Ne.timestamp = sE(), !(null == (Ee = qN[0]) ? void 0 : Ee.isFrozen()) || Ne.type === oN.FullSnapshot || Ne.type === oN.IncrementalSnapshot && Ne.data.source === wN.Mutation || qN.forEach((ee => ee.unfreeze())), le) null == Me || Me(We(Ne), fe);
        else if (Ge) {
          const ee = {
            type: "rrweb",
            event: We(Ne),
            origin: window.location.origin,
            isCheckout: fe
          };
          window.parent.postMessage(ee, "*")
        }
        if (Ne.type === oN.FullSnapshot) Le = Ne, Ce = 0;
        else if (Ne.type === oN.IncrementalSnapshot) {
          if (Ne.data.source === wN.Mutation && Ne.data.isAttachIframe) return;
          Ce++;
          const ee = Be && Ce >= Be,
            Me = Pe && Ne.timestamp - Le.timestamp > Pe;
          (ee || Me) && vQ(!0)
        }
      };
      const Ye = ee => {
          bQ({
            type: oN.IncrementalSnapshot,
            data: {
              source: wN.Mutation,
              ...ee
            }
          })
        },
        Te = ee => bQ({
          type: oN.IncrementalSnapshot,
          data: {
            source: wN.Scroll,
            ...ee
          }
        }),
        xe = ee => bQ({
          type: oN.IncrementalSnapshot,
          data: {
            source: wN.CanvasMutation,
            ...ee
          }
        }),
        He = new IQ({
          mutationCb: Ye,
          adoptedStyleSheetCb: ee => bQ({
            type: oN.IncrementalSnapshot,
            data: {
              source: wN.AdoptedStyleSheet,
              ...ee
            }
          })
        }),
        qe = new NQ({
          mirror: aQ,
          mutationCb: Ye,
          stylesheetManager: He,
          recordCrossOriginIframes: De,
          wrappedEmit: bQ
        });
      for (const ve of oe || []) ve.getMirror && ve.getMirror({
        nodeMirror: aQ,
        crossOriginIframeMirror: qe.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: qe.crossOriginIframeStyleMirror
      });
      const ze = new DQ;
      nQ = new rQ({
        recordCanvas: Ie,
        mutationCb: xe,
        win: window,
        blockClass: fe,
        blockSelector: Ee,
        mirror: aQ,
        sampling: ue.canvas,
        dataURLOptions: Ze
      });
      const pe = new QQ({
        mutationCb: Ye,
        scrollCb: Te,
        bypassOptions: {
          blockClass: fe,
          blockSelector: Ee,
          maskTextClass: Fe,
          maskTextSelector: ge,
          inlineStylesheet: Ue,
          maskInputOptions: Ve,
          dataURLOptions: Ze,
          maskTextFn: me,
          maskInputFn: de,
          recordCanvas: Ie,
          inlineImages: ae,
          sampling: ue,
          slimDOMOptions: ye,
          iframeManager: qe,
          stylesheetManager: He,
          canvasManager: nQ,
          keepIframeSrcFn: we,
          processedNodeManager: ze
        },
        mirror: aQ
      });
      vQ = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!re) return;
        bQ({
          type: oN.Meta,
          data: {
            href: window.location.href,
            width: QN(),
            height: NN()
          }
        }, ee), He.reset(), pe.init(), qN.forEach((ee => ee.lock()));
        const Me = function(ee, Me) {
          const {
            mirror: Pe = new ve,
            blockClass: Be = "rr-block",
            blockSelector: fe = null,
            maskTextClass: Ee = "rr-mask",
            maskTextSelector: Ne = null,
            inlineStylesheet: Qe = !0,
            inlineImages: Fe = !1,
            recordCanvas: ge = !1,
            maskAllInputs: Ue = !1,
            maskTextFn: Ke,
            maskInputFn: ke,
            slimDOM: ie = !1,
            dataURLOptions: de,
            preserveWhiteSpace: me,
            onSerialize: Oe,
            onIframeLoad: Re,
            iframeLoadTimeout: ue,
            onStylesheetLoad: Ze,
            stylesheetLoadTimeout: Se,
            keepIframeSrcFn: re = () => !1
          } = Me;
          return FM(ee, {
            doc: ee,
            mirror: Pe,
            blockClass: Be,
            blockSelector: fe,
            maskTextClass: Ee,
            maskTextSelector: Ne,
            skipChild: !1,
            inlineStylesheet: Qe,
            maskInputOptions: !0 === Ue ? {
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
            } : !1 === Ue ? {
              password: !0
            } : Ue,
            maskTextFn: Ke,
            maskInputFn: ke,
            slimDOMOptions: QM(ie),
            dataURLOptions: de,
            inlineImages: Fe,
            recordCanvas: ge,
            preserveWhiteSpace: me,
            onSerialize: Oe,
            onIframeLoad: Re,
            iframeLoadTimeout: ue,
            onStylesheetLoad: Ze,
            stylesheetLoadTimeout: Se,
            keepIframeSrcFn: re,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: aQ,
          blockClass: fe,
          blockSelector: Ee,
          maskTextClass: Fe,
          maskTextSelector: ge,
          inlineStylesheet: Ue,
          maskAllInputs: Ve,
          maskTextFn: me,
          maskInputFn: de,
          slimDOM: ye,
          dataURLOptions: Ze,
          recordCanvas: Ie,
          inlineImages: ae,
          onSerialize: ee => {
            RN(ee, aQ) && qe.addIframe(ee), uN(ee, aQ) && He.trackLinkElement(ee), SN(ee) && pe.addShadowRoot(tE.shadowRoot(ee), document)
          },
          onIframeLoad: (ee, Me) => {
            qe.attachIframe(ee, Me), pe.observeAttachShadow(ee)
          },
          onStylesheetLoad: (ee, Me) => {
            He.attachLinkElement(ee, Me)
          },
          keepIframeSrcFn: we
        });
        if (!Me) return console.warn("Failed to snapshot the document");
        bQ({
          type: oN.FullSnapshot,
          data: {
            node: Me,
            initialOffset: EN(window)
          }
        }, ee), qN.forEach((ee => ee.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && He.adoptStyleSheets(document.adoptedStyleSheets, aQ.getId(document))
      };
      try {
        const ee = [],
          Me = ee => {
            var Me;
            return HN(PQ)({
              mutationCb: Ye,
              mousemoveCb: (ee, Me) => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: Me,
                  positions: ee
                }
              }),
              mouseInteractionCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.MouseInteraction,
                  ...ee
                }
              }),
              scrollCb: Te,
              viewportResizeCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.ViewportResize,
                  ...ee
                }
              }),
              inputCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.Input,
                  ...ee
                }
              }),
              mediaInteractionCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.MediaInteraction,
                  ...ee
                }
              }),
              styleSheetRuleCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.StyleSheetRule,
                  ...ee
                }
              }),
              styleDeclarationCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.StyleDeclaration,
                  ...ee
                }
              }),
              canvasMutationCb: xe,
              fontCb: ee => bQ({
                type: oN.IncrementalSnapshot,
                data: {
                  source: wN.Font,
                  ...ee
                }
              }),
              selectionCb: ee => {
                bQ({
                  type: oN.IncrementalSnapshot,
                  data: {
                    source: wN.Selection,
                    ...ee
                  }
                })
              },
              customElementCb: ee => {
                bQ({
                  type: oN.IncrementalSnapshot,
                  data: {
                    source: wN.CustomElement,
                    ...ee
                  }
                })
              },
              blockClass: fe,
              ignoreClass: Ne,
              ignoreSelector: Qe,
              maskTextClass: Fe,
              maskTextSelector: ge,
              maskInputOptions: Ve,
              inlineStylesheet: Ue,
              sampling: ue,
              recordDOM: re,
              recordCanvas: Ie,
              inlineImages: ae,
              userTriggeredOnInput: ne,
              collectFonts: Ae,
              doc: ee,
              maskInputFn: de,
              maskTextFn: me,
              keepIframeSrcFn: we,
              blockSelector: Ee,
              slimDOMOptions: ye,
              dataURLOptions: Ze,
              mirror: aQ,
              iframeManager: qe,
              stylesheetManager: He,
              shadowDomManager: pe,
              processedNodeManager: ze,
              canvasManager: nQ,
              ignoreCSSAttributes: Je,
              plugins: (null == (Me = null == oe ? void 0 : oe.filter((ee => ee.observer))) ? void 0 : Me.map((ee => ({
                observer: ee.observer,
                options: ee.options,
                callback: Me => bQ({
                  type: oN.Plugin,
                  data: {
                    plugin: ee.name,
                    payload: Me
                  }
                })
              })))) || []
            }, Oe)
          };
        qe.addLoadListener((Pe => {
          try {
            ee.push(Me(Pe.contentDocument))
          } catch (Be) {
            console.warn(Be)
          }
        }));
        const Pe = () => {
          vQ(), ee.push(Me(document)), AQ = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Pe() : (ee.push(eN("DOMContentLoaded", (() => {
          bQ({
            type: oN.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === be && Pe()
        }))), ee.push(eN("load", (() => {
          bQ({
            type: oN.Load,
            data: {}
          }), "load" === be && Pe()
        }), window))), () => {
          ee.forEach((ee => {
            try {
              ee()
            } catch (Me) {
              String(Me).toLowerCase().includes("cross-origin") || console.warn(Me)
            }
          })), ze.destroy(), AQ = !1, xN = void 0
        }
      } catch (je) {
        console.warn(je)
      }
    }

    function wQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Me.documentElement.style && !0 !== ee.__forceSmoothScrollPolyfill__) return;
      const Pe = ee.HTMLElement || ee.Element,
        Be = {
          scroll: ee.scroll || ee.scrollTo,
          scrollBy: ee.scrollBy,
          elementScroll: Pe.prototype.scroll || Qe,
          scrollIntoView: Pe.prototype.scrollIntoView
        },
        fe = ee.performance && ee.performance.now ? ee.performance.now.bind(ee.performance) : Date.now;
      const Ee = (Ne = ee.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Ne) ? 1 : 0);
      var Ne;

      function Qe(ee, Me) {
        this.scrollLeft = ee, this.scrollTop = Me
      }

      function Fe(ee) {
        if (null === ee || "object" !== typeof ee || void 0 === ee.behavior || "auto" === ee.behavior || "instant" === ee.behavior) return !0;
        if ("object" === typeof ee && "smooth" === ee.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ee.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function ge(ee, Me) {
        return "Y" === Me ? ee.clientHeight + Ee < ee.scrollHeight : "X" === Me ? ee.clientWidth + Ee < ee.scrollWidth : void 0
      }

      function Ue(Me, Pe) {
        const Be = ee.getComputedStyle(Me, null)["overflow" + Pe];
        return "auto" === Be || "scroll" === Be
      }

      function Ke(ee) {
        const Me = ge(ee, "Y") && Ue(ee, "Y"),
          Pe = ge(ee, "X") && Ue(ee, "X");
        return Me || Pe
      }

      function ke(Me) {
        let Pe, Be, Ee, Ne = (fe() - Me.startTime) / 468;
        var Qe;
        Ne = Ne > 1 ? 1 : Ne, Qe = Ne, Pe = .5 * (1 - Math.cos(Math.PI * Qe)), Be = Me.startX + (Me.x - Me.startX) * Pe, Ee = Me.startY + (Me.y - Me.startY) * Pe, Me.method.call(Me.scrollable, Be, Ee), Be === Me.x && Ee === Me.y || ee.requestAnimationFrame(ke.bind(ee, Me))
      }

      function ie(Pe, Ee, Ne) {
        let Fe, ge, Ue, Ke;
        const ie = fe();
        Pe === Me.body ? (Fe = ee, ge = ee.scrollX || ee.pageXOffset, Ue = ee.scrollY || ee.pageYOffset, Ke = Be.scroll) : (Fe = Pe, ge = Pe.scrollLeft, Ue = Pe.scrollTop, Ke = Qe), ke({
          scrollable: Fe,
          method: Ke,
          startTime: ie,
          startX: ge,
          startY: Ue,
          x: Ee,
          y: Ne
        })
      }
      ee.scroll = ee.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Fe(arguments[0]) ? ie.call(ee, Me.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ee.scrollX || ee.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ee.scrollY || ee.pageYOffset) : Be.scroll.call(ee, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ee.scrollX || ee.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ee.scrollY || ee.pageYOffset))
      }, ee.scrollBy = function() {
        void 0 !== arguments[0] && (Fe(arguments[0]) ? Be.scrollBy.call(ee, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : ie.call(ee, Me.body, ~~arguments[0].left + (ee.scrollX || ee.pageXOffset), ~~arguments[0].top + (ee.scrollY || ee.pageYOffset)))
      }, Pe.prototype.scroll = Pe.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Fe(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Be.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ee = arguments[0].left,
          Me = arguments[0].top;
        ie.call(this, this, "undefined" === typeof ee ? this.scrollLeft : ~~ee, "undefined" === typeof Me ? this.scrollTop : ~~Me)
      }, Pe.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Fe(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Be.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Pe.prototype.scrollIntoView = function() {
        if (!0 === Fe(arguments[0])) return void Be.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Pe = function(ee) {
            for (; ee !== Me.body && !1 === Ke(ee);) ee = ee.parentNode || ee.host;
            return ee
          }(this),
          fe = Pe.getBoundingClientRect(),
          Ee = this.getBoundingClientRect();
        Pe !== Me.body ? (ie.call(this, Pe, Pe.scrollLeft + Ee.left - fe.left, Pe.scrollTop + Ee.top - fe.top), "fixed" !== ee.getComputedStyle(Pe).position && ee.scrollBy({
          left: fe.left,
          top: fe.top,
          behavior: "smooth"
        })) : ee.scrollBy({
          left: Ee.left,
          top: Ee.top,
          behavior: "smooth"
        })
      }
    }
    oQ.addCustomEvent = (ee, Me) => {
      if (!AQ) throw new Error("please add custom event after start recording");
      bQ({
        type: oN.Custom,
        data: {
          tag: ee,
          payload: Me
        }
      })
    }, oQ.freezePage = () => {
      qN.forEach((ee => ee.freeze()))
    }, oQ.takeFullSnapshot = ee => {
      if (!AQ) throw new Error("please take full snapshot after start recording");
      vQ(ee)
    }, oQ.mirror = aQ;
    class JQ {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Me = arguments.length > 1 ? arguments[1] : void 0;
        Ee(this, "timeOffset", 0), Ee(this, "speed"), Ee(this, "actions"), Ee(this, "raf", null), Ee(this, "lastTimestamp"), this.actions = ee, this.speed = Me.speed
      }
      addAction(ee) {
        const Me = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ee.delay) this.actions.push(ee);
        else {
          const Me = this.findActionIndex(ee);
          this.actions.splice(Me, 0, ee)
        }
        Me && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ee = performance.now();
        for (this.timeOffset += (ee - this.lastTimestamp) * this.speed, this.lastTimestamp = ee; this.actions.length;) {
          const ee = this.actions[0];
          if (!(this.timeOffset >= ee.delay)) break;
          this.actions.shift(), ee.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ee) {
        this.speed = ee
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ee) {
        let Me = 0,
          Pe = this.actions.length - 1;
        for (; Me <= Pe;) {
          const Be = Math.floor((Me + Pe) / 2);
          if (this.actions[Be].delay < ee.delay) Me = Be + 1;
          else {
            if (!(this.actions[Be].delay > ee.delay)) return Be + 1;
            Pe = Be - 1
          }
        }
        return Me
      }
    }

    function XQ(ee, Me) {
      if (ee.type === oN.IncrementalSnapshot && ee.data.source === wN.MouseMove && ee.data.positions && ee.data.positions.length) {
        const Pe = ee.data.positions[0].timeOffset,
          Be = ee.timestamp + Pe;
        return ee.delay = Be - Me, Be - Me
      }
      return ee.delay = ee.timestamp - Me, ee.delay
    }

    function lQ(ee, Me) {
      var Pe = "function" == typeof Symbol && ee[Symbol.iterator];
      if (!Pe) return ee;
      var Be, fe, Ee = Pe.call(ee),
        Ne = [];
      try {
        for (;
          (void 0 === Me || Me-- > 0) && !(Be = Ee.next()).done;) Ne.push(Be.value)
      } catch (Qe) {
        fe = {
          error: Qe
        }
      } finally {
        try {
          Be && !Be.done && (Pe = Ee.return) && Pe.call(Ee)
        } finally {
          if (fe) throw fe.error
        }
      }
      return Ne
    }
    var GQ, VQ;
    (VQ = GQ || (GQ = {}))[VQ.NotStarted = 0] = "NotStarted", VQ[VQ.Running = 1] = "Running", VQ[VQ.Stopped = 2] = "Stopped";
    var yQ = {
      type: "xstate.init"
    };

    function LQ(ee) {
      return void 0 === ee ? [] : [].concat(ee)
    }

    function CQ(ee) {
      return {
        type: "xstate.assign",
        assignment: ee
      }
    }

    function WQ(ee, Me) {
      return "string" == typeof(ee = "string" == typeof ee && Me && Me[ee] ? Me[ee] : ee) ? {
        type: ee
      } : "function" == typeof ee ? {
        type: ee.name,
        exec: ee
      } : ee
    }

    function YQ(ee) {
      return function(Me) {
        return ee === Me
      }
    }

    function TQ(ee) {
      return "string" == typeof ee ? {
        type: ee
      } : ee
    }

    function xQ(ee, Me) {
      return {
        value: ee,
        context: Me,
        actions: [],
        changed: !1,
        matches: YQ(ee)
      }
    }

    function HQ(ee, Me, Pe) {
      var Be = Me,
        fe = !1;
      return [ee.filter((function(ee) {
        if ("xstate.assign" === ee.type) {
          fe = !0;
          var Me = Object.assign({}, Be);
          return "function" == typeof ee.assignment ? Me = ee.assignment(Be, Pe) : Object.keys(ee.assignment).forEach((function(fe) {
            Me[fe] = "function" == typeof ee.assignment[fe] ? ee.assignment[fe](Be, Pe) : ee.assignment[fe]
          })), Be = Me, !1
        }
        return !0
      })), Be, fe]
    }

    function qQ(ee, Me) {
      void 0 === Me && (Me = {});
      var Pe = lQ(HQ(LQ(ee.states[ee.initial].entry).map((function(ee) {
          return WQ(ee, Me.actions)
        })), ee.context, yQ), 2),
        Be = Pe[0],
        fe = Pe[1],
        Ee = {
          config: ee,
          _options: Me,
          initialState: {
            value: ee.initial,
            actions: Be,
            context: fe,
            matches: YQ(ee.initial)
          },
          transition: function(Me, Pe) {
            var Be, fe, Ne = "string" == typeof Me ? {
                value: Me,
                context: ee.context
              } : Me,
              Qe = Ne.value,
              Fe = Ne.context,
              ge = TQ(Pe),
              Ue = ee.states[Qe];
            if (Ue.on) {
              var Ke = LQ(Ue.on[ge.type]);
              try {
                for (var ke = function(ee) {
                    var Me = "function" == typeof Symbol && Symbol.iterator,
                      Pe = Me && ee[Me],
                      Be = 0;
                    if (Pe) return Pe.call(ee);
                    if (ee && "number" == typeof ee.length) return {
                      next: function() {
                        return ee && Be >= ee.length && (ee = void 0), {
                          value: ee && ee[Be++],
                          done: !ee
                        }
                      }
                    };
                    throw new TypeError(Me ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Ke), ie = ke.next(); !ie.done; ie = ke.next()) {
                  var de = ie.value;
                  if (void 0 === de) return xQ(Qe, Fe);
                  var me = "string" == typeof de ? {
                      target: de
                    } : de,
                    Oe = me.target,
                    Re = me.actions,
                    ue = void 0 === Re ? [] : Re,
                    Ze = me.cond,
                    Se = void 0 === Ze ? function() {
                      return !0
                    } : Ze,
                    re = void 0 === Oe,
                    Ie = null != Oe ? Oe : Qe,
                    De = ee.states[Ie];
                  if (Se(Fe, ge)) {
                    var be = lQ(HQ((re ? LQ(ue) : [].concat(Ue.exit, ue, De.entry).filter((function(ee) {
                        return ee
                      }))).map((function(ee) {
                        return WQ(ee, Ee._options.actions)
                      })), Fe, ge), 3),
                      ve = be[0],
                      ne = be[1],
                      Ae = be[2],
                      ae = null != Oe ? Oe : Qe;
                    return {
                      value: ae,
                      context: ne,
                      actions: ve,
                      changed: Oe !== Qe || ve.length > 0 || Ae,
                      matches: YQ(ae)
                    }
                  }
                }
              } catch (VQ) {
                Be = {
                  error: VQ
                }
              } finally {
                try {
                  ie && !ie.done && (fe = ke.return) && fe.call(ke)
                } finally {
                  if (Be) throw Be.error
                }
              }
            }
            return xQ(Qe, Fe)
          }
        };
      return Ee
    }
    var zQ = function(ee, Me) {
      return ee.actions.forEach((function(Pe) {
        var Be = Pe.exec;
        return Be && Be(ee.context, Me)
      }))
    };

    function pQ(ee) {
      var Me = ee.initialState,
        Pe = GQ.NotStarted,
        Be = new Set,
        fe = {
          _machine: ee,
          send: function(fe) {
            Pe === GQ.Running && (Me = ee.transition(Me, fe), zQ(Me, TQ(fe)), Be.forEach((function(ee) {
              return ee(Me)
            })))
          },
          subscribe: function(ee) {
            return Be.add(ee), ee(Me), {
              unsubscribe: function() {
                return Be.delete(ee)
              }
            }
          },
          start: function(Be) {
            if (Be) {
              var Ee = "object" == typeof Be ? Be : {
                context: ee.config.context,
                value: Be
              };
              Me = {
                value: Ee.value,
                actions: [],
                context: Ee.context,
                matches: YQ(Ee.value)
              }
            }
            return Pe = GQ.Running, zQ(Me, yQ), fe
          },
          stop: function() {
            return Pe = GQ.Stopped, Be.clear(), fe
          },
          get state() {
            return Me
          },
          get status() {
            return Pe
          }
        };
      return fe
    }

    function cQ(ee, Me) {
      let {
        getCastFn: Pe,
        applyEventsSynchronously: Be,
        emitter: fe
      } = Me;
      return pQ(qQ({
        id: "player",
        context: ee,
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
          castEvent: CQ({
            lastPlayedEvent: (ee, Me) => "CAST_EVENT" === Me.type ? Me.payload.event : ee.lastPlayedEvent
          }),
          recordTimeOffset: CQ(((ee, Me) => {
            let Pe = ee.timeOffset;
            return "payload" in Me && "timeOffset" in Me.payload && (Pe = Me.payload.timeOffset), {
              ...ee,
              timeOffset: Pe,
              baselineTime: ee.events[0].timestamp + Pe
            }
          })),
          play(ee) {
            var Me;
            const {
              timer: Ee,
              events: Ne,
              baselineTime: Qe,
              lastPlayedEvent: Fe
            } = ee;
            Ee.clear();
            for (const Pe of Ne) XQ(Pe, Qe);
            const ge = function(ee, Me) {
              for (let Pe = ee.length - 1; Pe >= 0; Pe--) {
                const Be = ee[Pe];
                if (Be.type === oN.Meta && Be.timestamp <= Me) return ee.slice(Pe)
              }
              return ee
            }(Ne, Qe);
            let Ue = null == Fe ? void 0 : Fe.timestamp;
            (null == Fe ? void 0 : Fe.type) === oN.IncrementalSnapshot && Fe.data.source === wN.MouseMove && (Ue = Fe.timestamp + (null == (Me = Fe.data.positions[0]) ? void 0 : Me.timeOffset)), Qe < (Ue || 0) && fe.emit(VN.PlayBack);
            const Ke = new Array;
            for (const Be of ge)
              if (!(Ue && Ue < Qe && (Be.timestamp <= Ue || Be === Fe)))
                if (Be.timestamp < Qe) Ke.push(Be);
                else {
                  const ee = Pe(Be, !1);
                  Ee.addAction({
                    doAction: () => {
                      ee()
                    },
                    delay: Be.delay
                  })
                } Be(Ke), fe.emit(VN.Flush), Ee.start()
          },
          pause(ee) {
            ee.timer.clear()
          },
          resetLastPlayedEvent: CQ((ee => ({
            ...ee,
            lastPlayedEvent: null
          }))),
          startLive: CQ({
            baselineTime: (ee, Me) => (ee.timer.start(), "TO_LIVE" === Me.type && Me.payload.baselineTime ? Me.payload.baselineTime : Date.now())
          }),
          addEvent: CQ(((ee, Me) => {
            const {
              baselineTime: Be,
              timer: fe,
              events: Ee
            } = ee;
            if ("ADD_EVENT" === Me.type) {
              const {
                event: ee
              } = Me.payload;
              XQ(ee, Be);
              let Ne = Ee.length - 1;
              if (!Ee[Ne] || Ee[Ne].timestamp <= ee.timestamp) Ee.push(ee);
              else {
                let Me = -1,
                  Pe = 0;
                for (; Pe <= Ne;) {
                  const Me = Math.floor((Pe + Ne) / 2);
                  Ee[Me].timestamp <= ee.timestamp ? Pe = Me + 1 : Ne = Me - 1
                } - 1 === Me && (Me = Pe), Ee.splice(Me, 0, ee)
              }
              const Qe = ee.timestamp < Be,
                Fe = Pe(ee, Qe);
              Qe ? Fe() : fe.isActive() && fe.addAction({
                doAction: () => {
                  Fe()
                },
                delay: ee.delay
              })
            }
            return {
              ...ee,
              events: Ee
            }
          }))
        }
      }))
    }
    const jQ = new Map;

    function sQ(ee, Me) {
      let Pe = jQ.get(ee);
      return Pe || (Pe = new Map, jQ.set(ee, Pe)), Pe.has(Me) || Pe.set(Me, []), Pe.get(Me)
    }

    function hQ(ee, Me, Pe) {
      return async Be => {
        if (Be && "object" === typeof Be && "rr_type" in Be) {
          if (Pe && (Pe.isUnchanged = !1), "ImageBitmap" === Be.rr_type && "args" in Be) {
            const fe = await hQ(ee, Me, Pe)(Be.args);
            return await createImageBitmap.apply(null, fe)
          }
          if ("index" in Be) {
            if (Pe || null === Me) return Be;
            const {
              rr_type: ee,
              index: fe
            } = Be;
            return sQ(Me, ee)[fe]
          }
          if ("args" in Be) {
            const {
              rr_type: fe,
              args: Ee
            } = Be;
            return new(0, window[fe])(...await Promise.all(Ee.map(hQ(ee, Me, Pe))))
          }
          if ("base64" in Be) return function(ee) {
            var Me, Pe, Be, fe, Ee, Ne = .75 * ee.length,
              Qe = ee.length,
              Fe = 0;
            "=" === ee[ee.length - 1] && (Ne--, "=" === ee[ee.length - 2] && Ne--);
            var ge = new ArrayBuffer(Ne),
              Ue = new Uint8Array(ge);
            for (Me = 0; Me < Qe; Me += 4) Pe = gQ[ee.charCodeAt(Me)], Be = gQ[ee.charCodeAt(Me + 1)], fe = gQ[ee.charCodeAt(Me + 2)], Ee = gQ[ee.charCodeAt(Me + 3)], Ue[Fe++] = Pe << 2 | Be >> 4, Ue[Fe++] = (15 & Be) << 4 | fe >> 2, Ue[Fe++] = (3 & fe) << 6 | 63 & Ee;
            return ge
          }(Be.base64);
          if ("src" in Be) {
            const Me = ee.get(Be.src);
            if (Me) return Me;
            {
              const Me = new Image;
              return Me.src = Be.src, ee.set(Be.src, Me), Me
            }
          }
          if ("data" in Be && "Blob" === Be.rr_type) {
            const fe = await Promise.all(Be.data.map(hQ(ee, Me, Pe)));
            return new Blob(fe, {
              type: Be.type
            })
          }
        } else if (Array.isArray(Be)) {
          return await Promise.all(Be.map(hQ(ee, Me, Pe)))
        }
        return Be
      }
    }
    const tQ = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function eF(ee) {
      let {
        mutation: Me,
        target: Pe,
        type: Be,
        imageMap: fe,
        errorHandler: Ee
      } = ee;
      try {
        const ee = function(ee, Me) {
          try {
            return Me === lN.WebGL ? ee.getContext("webgl") || ee.getContext("experimental-webgl") : ee.getContext("webgl2")
          } catch (Pe) {
            return null
          }
        }(Pe, Be);
        if (!ee) return;
        if (Me.setter) return void(ee[Me.property] = Me.args[0]);
        const Ee = ee[Me.property],
          Ne = await Promise.all(Me.args.map(hQ(fe, ee)));
        ! function(ee, Me) {
          if (!(null == Me ? void 0 : Me.constructor)) return;
          const {
            name: Pe
          } = Me.constructor;
          if (!tQ.includes(Pe)) return;
          const Be = sQ(ee, Pe);
          Be.includes(Me) || Be.push(Me)
        }(ee, Ee.apply(ee, Ne))
      } catch (Ne) {
        Ee(Me, Ne)
      }
    }
    async function MF(ee) {
      let {
        event: Me,
        mutation: Pe,
        target: Be,
        imageMap: fe,
        canvasEventMap: Ee,
        errorHandler: Ne
      } = ee;
      try {
        const ee = Ee.get(Me) || Pe,
          Qe = "commands" in ee ? ee.commands : [ee];
        if ([lN.WebGL, lN.WebGL2].includes(Pe.type)) {
          for (let ee = 0; ee < Qe.length; ee++) {
            const Me = Qe[ee];
            await eF({
              mutation: Me,
              type: Pe.type,
              target: Be,
              imageMap: fe,
              errorHandler: Ne
            })
          }
          return
        }
        await async function(ee) {
          let {
            event: Me,
            mutations: Pe,
            target: Be,
            imageMap: fe,
            errorHandler: Ee
          } = ee;
          const Ne = Be.getContext("2d");
          if (!Ne) return void Ee(Pe[0], new Error("Canvas context is null"));
          const Qe = Pe.map((async ee => Promise.all(ee.args.map(hQ(fe, Ne)))));
          (await Promise.all(Qe)).forEach(((ee, Be) => {
            const Qe = Pe[Be];
            try {
              if (Qe.setter) return void(Ne[Qe.property] = Qe.args[0]);
              const Pe = Ne[Qe.property];
              "drawImage" === Qe.property && "string" === typeof Qe.args[0] ? (fe.get(Me), Pe.apply(Ne, Qe.args)) : Pe.apply(Ne, ee)
            } catch (Fe) {
              Ee(Qe, Fe)
            }
          }))
        }({
          event: Me,
          mutations: Qe,
          target: Be,
          imageMap: fe,
          errorHandler: Ne
        })
      } catch (Qe) {
        Ne(Pe, Qe)
      }
    }
    class PF {
      constructor(ee) {
        Ee(this, "mediaMap", new Map), Ee(this, "warn"), Ee(this, "service"), Ee(this, "speedService"), Ee(this, "emitter"), Ee(this, "getCurrentTime"), Ee(this, "metadataCallbackMap", new Map), this.warn = ee.warn, this.service = ee.service, this.speedService = ee.speedService, this.emitter = ee.emitter, this.getCurrentTime = ee.getCurrentTime, this.emitter.on(VN.Start, this.start.bind(this)), this.emitter.on(VN.SkipStart, this.start.bind(this)), this.emitter.on(VN.Pause, this.pause.bind(this)), this.emitter.on(VN.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Me, Pe) => {
          this.syncTargetWithState(Pe), ee.pause && Pe.pause()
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
      seekTo(ee) {
        let {
          time: Me,
          target: Pe,
          mediaState: Be
        } = ee;
        if (Be.isPlaying) {
          const ee = (Me - Be.lastInteractionTimeOffset) / 1e3 * Be.playbackRate,
            fe = "duration" in Pe && Pe.duration;
          if (Number.isNaN(fe)) return void this.waitForMetadata(Pe);
          let Ee = Be.currentTimeAtLastInteraction + ee;
          Pe.loop && !1 !== fe && (Ee %= fe), Pe.currentTime = Ee
        } else Pe.pause(), Pe.currentTime = Be.currentTimeAtLastInteraction
      }
      waitForMetadata(ee) {
        if (this.metadataCallbackMap.has(ee)) return;
        if (!("addEventListener" in ee)) return;
        const Me = () => {
          this.metadataCallbackMap.delete(ee);
          const Me = this.mediaMap.get(ee);
          Me && this.seekTo({
            time: this.getCurrentTime(),
            target: ee,
            mediaState: Me
          })
        };
        this.metadataCallbackMap.set(ee, Me), ee.addEventListener("loadedmetadata", Me, {
          once: !0
        })
      }
      getMediaStateFromMutation(ee) {
        let {
          target: Me,
          timeOffset: Pe,
          mutation: Be
        } = ee;
        const fe = this.mediaMap.get(Me),
          {
            type: Ee,
            playbackRate: Ne,
            currentTime: Qe,
            muted: Fe,
            volume: ge,
            loop: Ue
          } = Be;
        return {
          isPlaying: Ee === GN.Play || Ee !== GN.Pause && ((null == fe ? void 0 : fe.isPlaying) || null !== Me.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Qe ?? (null == fe ? void 0 : fe.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Pe,
          playbackRate: Ne ?? (null == fe ? void 0 : fe.playbackRate) ?? 1,
          volume: ge ?? (null == fe ? void 0 : fe.volume) ?? 1,
          muted: Fe ?? (null == fe ? void 0 : fe.muted) ?? null === Me.getAttribute("muted"),
          loop: Ue ?? (null == fe ? void 0 : fe.loop) ?? null === Me.getAttribute("loop")
        }
      }
      syncTargetWithState(ee) {
        const Me = this.mediaMap.get(ee);
        if (!Me) return;
        const {
          muted: Pe,
          loop: Be,
          volume: fe,
          isPlaying: Ee
        } = Me, Ne = this.service.state.matches("paused"), Qe = Me.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ee,
            mediaState: Me
          }), ee.volume !== fe && (ee.volume = fe), ee.muted = Pe, ee.loop = Be, ee.playbackRate !== Qe && (ee.playbackRate = Qe), Ee && !Ne ? ee.play() : ee.pause()
        } catch (Fe) {
          this.warn(`Failed to replay media interactions: ${Fe.message||Fe}`)
        }
      }
      addMediaElements(ee, Me, Pe) {
        if (!["AUDIO", "VIDEO"].includes(ee.nodeName)) return;
        const Be = ee,
          fe = Pe.getMeta(Be);
        if (!fe || !("attributes" in fe)) return;
        const Ee = this.service.state.matches("paused"),
          Ne = fe.attributes;
        let Qe = !1;
        Qe = Ne.rr_mediaState ? "played" === Ne.rr_mediaState : null !== Be.getAttribute("autoplay"), Qe && Ee && Be.pause();
        let Fe = 1;
        "number" === typeof Ne.rr_mediaPlaybackRate && (Fe = Ne.rr_mediaPlaybackRate);
        let ge = !1;
        ge = "boolean" === typeof Ne.rr_mediaMuted ? Ne.rr_mediaMuted : null !== Be.getAttribute("muted");
        let Ue = !1;
        Ue = "boolean" === typeof Ne.rr_mediaLoop ? Ne.rr_mediaLoop : null !== Be.getAttribute("loop");
        let Ke = 1;
        "number" === typeof Ne.rr_mediaVolume && (Ke = Ne.rr_mediaVolume);
        let ke = 0;
        "number" === typeof Ne.rr_mediaCurrentTime && (ke = Ne.rr_mediaCurrentTime), this.mediaMap.set(Be, {
          isPlaying: Qe,
          currentTimeAtLastInteraction: ke,
          lastInteractionTimeOffset: Me,
          playbackRate: Fe,
          volume: Ke,
          muted: ge,
          loop: Ue
        }), this.syncTargetWithState(Be)
      }
      mediaMutation(ee) {
        let {
          target: Me,
          timeOffset: Pe,
          mutation: Be
        } = ee;
        this.mediaMap.set(Me, this.getMediaStateFromMutation({
          target: Me,
          timeOffset: Pe,
          mutation: Be
        })), this.syncTargetWithState(Me)
      }
      isSupportedMediaElement(ee) {
        return ["AUDIO", "VIDEO"].includes(ee.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function BF(ee, Me) {
      if ("DIALOG" !== ee.nodeName || ee instanceof PE) return;
      const Pe = ee,
        Be = Pe.open,
        fe = Be && Pe.matches("dialog:modal"),
        Ee = Pe.getAttribute("rr_open_mode"),
        Ne = "string" === typeof(null == Me ? void 0 : Me.attributes.open) || "string" === typeof Pe.getAttribute("open"),
        Qe = "modal" === Ee;
      Be && !(fe && "non-modal" === Ee || !fe && Qe) || (Pe.isConnected ? (Be && Pe.close(), Ne && (Qe ? Pe.showModal() : Pe.show())) : console.warn("dialog is not attached to the dom", Pe))
    }

    function fF(ee, Me) {
      if ("DIALOG" !== ee.nodeName || ee instanceof PE) return;
      const Pe = ee;
      Pe.isConnected ? null === Me.attributes.open && (Pe.removeAttribute("open"), Pe.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Pe)
    }
    const EF = function(ee) {
        return {
          all: ee = ee || new Map,
          on: function(Me, Pe) {
            var Be = ee.get(Me);
            Be ? Be.push(Pe) : ee.set(Me, [Pe])
          },
          off: function(Me, Pe) {
            var Be = ee.get(Me);
            Be && (Pe ? Be.splice(Be.indexOf(Pe) >>> 0, 1) : ee.set(Me, []))
          },
          emit: function(Me, Pe) {
            var Be = ee.get(Me);
            Be && Be.slice().map((function(ee) {
              ee(Pe)
            })), (Be = ee.get("*")) && Be.slice().map((function(ee) {
              ee(Me, Pe)
            }))
          }
        }
      },
      NF = "[replayer]",
      QF = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function FF(ee) {
      return ee.type == oN.IncrementalSnapshot && (ee.data.source == wN.TouchMove || ee.data.source == wN.MouseInteraction && ee.data.type == JN.TouchStart)
    }
    class gF {
      constructor(ee, Me) {
        var Pe = this;
        if (Ee(this, "wrapper"), Ee(this, "iframe"), Ee(this, "UNSAFE_replayCanvas", !1), Ee(this, "service"), Ee(this, "speedService"), Ee(this, "config"), Ee(this, "usingVirtualDom", !1), Ee(this, "virtualDom", new bE), Ee(this, "mouse"), Ee(this, "mouseTail", null), Ee(this, "tailPositions", []), Ee(this, "emitter", EF()), Ee(this, "nextUserInteractionEvent"), Ee(this, "legacy_missingNodeRetryMap", {}), Ee(this, "cache", sP()), Ee(this, "imageMap", new Map), Ee(this, "canvasEventMap", new Map), Ee(this, "mirror", ne()), Ee(this, "styleMirror", new bN), Ee(this, "mediaManager"), Ee(this, "firstFullSnapshot", null), Ee(this, "newDocumentQueue", []), Ee(this, "mousePos", null), Ee(this, "touchActive", null), Ee(this, "lastMouseDownEvent", null), Ee(this, "lastHoveredRootNode"), Ee(this, "lastSelectionData", null), Ee(this, "constructedStyleMutations", []), Ee(this, "adoptedStyleSheets", []), Ee(this, "handleResize", (ee => {
            this.iframe.style.display = "inherit";
            for (const Me of [this.mouseTail, this.iframe]) Me && (Me.setAttribute("width", String(ee.width)), Me.setAttribute("height", String(ee.height)))
          })), Ee(this, "applyEventsSynchronously", (ee => {
            for (const Me of ee) {
              switch (Me.type) {
                case oN.DomContentLoaded:
                case oN.Load:
                  continue;
                case oN.FullSnapshot:
                case oN.Meta:
                case oN.Plugin:
                case oN.IncrementalSnapshot:
              }
              this.getCastFn(Me, !0)()
            }
          })), Ee(this, "getCastFn", (function(ee) {
            let Me, Be = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ee.type) {
              case oN.DomContentLoaded:
              case oN.Load:
                break;
              case oN.Custom:
                Me = () => {
                  Pe.emitter.emit(VN.CustomEvent, ee)
                };
                break;
              case oN.Meta:
                Me = () => Pe.emitter.emit(VN.Resize, {
                  width: ee.data.width,
                  height: ee.data.height
                });
                break;
              case oN.FullSnapshot:
                Me = () => {
                  var Me;
                  if (Pe.firstFullSnapshot) {
                    if (Pe.firstFullSnapshot === ee) return void(Pe.firstFullSnapshot = !0)
                  } else Pe.firstFullSnapshot = !0;
                  Pe.mediaManager.reset(), Pe.styleMirror.reset(), Pe.rebuildFullSnapshot(ee, Be), null == (Me = Pe.iframe.contentWindow) || Me.scrollTo(ee.data.initialOffset)
                };
                break;
              case oN.IncrementalSnapshot:
                Me = () => {
                  if (Pe.applyIncremental(ee, Be), !Be && (ee === Pe.nextUserInteractionEvent && (Pe.nextUserInteractionEvent = null, Pe.backToNormal()), Pe.config.skipInactive && !Pe.nextUserInteractionEvent)) {
                    for (const Me of Pe.service.state.context.events)
                      if (!(Me.timestamp <= ee.timestamp) && Pe.isUserInteraction(Me)) {
                        Me.delay - ee.delay > Pe.config.inactivePeriodThreshold * Pe.speedService.state.context.timer.speed && (Pe.nextUserInteractionEvent = Me);
                        break
                      } if (Pe.nextUserInteractionEvent) {
                      const Me = Pe.nextUserInteractionEvent.delay - ee.delay,
                        Be = {
                          speed: Math.min(Math.round(Me / 5e3), Pe.config.maxSpeed)
                        };
                      Pe.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Be
                      }), Pe.emitter.emit(VN.SkipStart, Be)
                    }
                  }
                }
            }
            return () => {
              Me && Me();
              for (const Me of Pe.config.plugins || []) Me.handler && Me.handler(ee, Be, {
                replayer: Pe
              });
              Pe.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ee
                }
              });
              const fe = Pe.service.state.context.events.length - 1;
              if (!Pe.config.liveMode && ee === Pe.service.state.context.events[fe]) {
                const Me = () => {
                  fe < Pe.service.state.context.events.length - 1 || (Pe.backToNormal(), Pe.service.send("END"), Pe.emitter.emit(VN.Finish))
                };
                let Be = 50;
                ee.type === oN.IncrementalSnapshot && ee.data.source === wN.MouseMove && ee.data.positions.length && (Be += Math.max(0, -ee.data.positions[0].timeOffset)), setTimeout(Me, Be)
              }
              Pe.emitter.emit(VN.EventCast, ee)
            }
          })), !(null == Me ? void 0 : Me.liveMode) && ee.length < 2) throw new Error("Replayer need at least 2 events.");
        const Be = {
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
          mouseTail: QF,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Be, Me), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(VN.Resize, this.handleResize), this.setupDom();
        for (const Ee of this.config.plugins || []) Ee.getMirror && Ee.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(VN.Flush, (() => {
          if (this.usingVirtualDom) {
            const Pe = {
              mirror: this.mirror,
              applyCanvas: (ee, Me, Pe) => {
                MF({
                  event: ee,
                  mutation: Me,
                  target: Pe,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ee, Me) => {
                ee.source === wN.StyleSheetRule ? this.applyStyleSheetRule(ee, Me) : ee.source === wN.StyleDeclaration && this.applyStyleDeclaration(ee, Me)
              },
              afterAppend: (ee, Me) => {
                for (const Pe of this.config.plugins || []) Pe.onBuild && Pe.onBuild(ee, {
                  id: Me,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              ZE(this.iframe.contentDocument, this.virtualDom, Pe, this.virtualDom.mirror)
            } catch (ee) {
              this.warn(ee)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ee in this.legacy_missingNodeRetryMap) try {
                const Me = this.legacy_missingNodeRetryMap[ee],
                  Be = rE(Me.node, this.mirror, this.virtualDom.mirror);
                ZE(Be, Me.node, Pe, this.virtualDom.mirror), Me.node = Be
              } catch (Me) {
                this.warn(Me)
              }
            this.constructedStyleMutations.forEach((ee => {
              this.applyStyleSheetMutation(ee)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ee => {
              this.applyAdoptedStyleSheet(ee)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ee, Me] = this.lastMouseDownEvent;
            ee.dispatchEvent(Me)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(VN.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const fe = new JQ([], {
          speed: this.config.speed
        });
        this.service = cQ({
          events: ee.map((ee => Me && Me.unpackFn ? Me.unpackFn(ee) : ee)).sort(((ee, Me) => ee.timestamp - Me.timestamp)),
          timer: fe,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ee => {
          this.emitter.emit(VN.StateChange, {
            player: ee
          })
        })), this.speedService = pQ(qQ({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: fe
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
            setSpeed: (ee, Me) => {
              "payload" in Me && ee.timer.setSpeed(Me.payload.speed)
            },
            recordSpeed: CQ({
              normalSpeed: ee => ee.timer.speed
            }),
            restoreSpeed: ee => {
              ee.timer.setSpeed(ee.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ee => {
          this.emitter.emit(VN.StateChange, {
            speed: ee
          })
        })), this.mediaManager = new PF({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Ne = this.service.state.context.events.find((ee => ee.type === oN.Meta)),
          Qe = this.service.state.context.events.find((ee => ee.type === oN.FullSnapshot));
        if (Ne) {
          const {
            width: ee,
            height: Me
          } = Ne.data;
          setTimeout((() => {
            this.emitter.emit(VN.Resize, {
              width: ee,
              height: Me
            })
          }), 0)
        }
        Qe && setTimeout((() => {
          var ee;
          this.firstFullSnapshot || (this.firstFullSnapshot = Qe, this.rebuildFullSnapshot(Qe), null == (ee = this.iframe.contentWindow) || ee.scrollTo(Qe.data.initialOffset))
        }), 1), this.service.state.context.events.find(FF) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ee, Me) {
        return this.emitter.on(ee, Me), this
      }
      off(ee, Me) {
        return this.emitter.off(ee, Me), this
      }
      setConfig(ee) {
        Object.keys(ee).forEach((Me => {
          ee[Me], this.config[Me] = ee[Me]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ee.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ee.speed
          }
        }), "undefined" !== typeof ee.mouseTail && (!1 === ee.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ee = this.service.state.context.events[0],
          Me = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ee.timestamp,
          endTime: Me.timestamp,
          totalTime: Me.timestamp - ee.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ee,
          events: Me
        } = this.service.state.context;
        return ee - Me[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Me, Pe;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ee
          }
        }), null == (Pe = null == (Me = this.iframe.contentDocument) ? void 0 : Me.getElementsByTagName("html")[0]) || Pe.classList.remove("rrweb-paused"), this.emitter.emit(VN.Start)
      }
      pause(ee) {
        var Me, Pe;
        void 0 === ee && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ee && (this.play(ee), this.service.send({
          type: "PAUSE"
        })), null == (Pe = null == (Me = this.iframe.contentDocument) ? void 0 : Me.getElementsByTagName("html")[0]) || Pe.classList.add("rrweb-paused"), this.emitter.emit(VN.Pause)
      }
      resume() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ee), this.emitter.emit(VN.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(VN.Destroy)
      }
      startLive(ee) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ee
          }
        })
      }
      addEvent(ee) {
        const Me = this.config.unpackFn ? this.config.unpackFn(ee) : ee;
        FF(Me) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Me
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
        this.cache = sP()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ee) {
          var Me;
          if (!ee.root.isConnected) throw new Error(hP);
          const Pe = ee.root.ownerDocument.createElement("iframe");
          for (const [fe, Ee] of Object.entries(ee.iframeAttributes || {})) "sandbox" !== fe && Pe.setAttribute(fe, Ee);
          Pe.setAttribute("sandbox", "allow-same-origin"), ee.root.appendChild(Pe);
          const Be = Pe.contentDocument;
          if (!Be || !Pe.contentWindow) throw null == (Me = Pe.parentNode) || Me.removeChild(Pe), new Error(hP);
          return tP.add(Be), Pe
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (wQ(this.iframe.contentWindow, this.iframe.contentDocument), dN(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Pe = [],
          Be = new Set,
          fe = (Me, fe) => {
            if ("DIALOG" === Me.nodeName && Be.add(Me), this.collectIframeAndAttachDocument(Pe, Me), this.mediaManager.isSupportedMediaElement(Me)) {
              const {
                events: Pe
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Me, ee.timestamp - Pe[0].timestamp, this.mirror)
            }
            for (const ee of this.config.plugins || []) ee.onBuild && ee.onBuild(Me, {
              id: fe,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), fB(ee.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: fe,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), fe(this.iframe.contentDocument, ee.data.node.id);
        for (const {
            mutationInQueue: Qe,
            builtNode: Fe
          }
          of Pe) this.attachDocumentToIframe(Qe, Fe), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Qe));
        const {
          documentElement: Ee,
          head: Ne
        } = this.iframe.contentDocument;
        this.insertStyleRules(Ee, Ne), Be.forEach((ee => BF(ee))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(VN.FullsnapshotRebuilded, ee), Me || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ee, Me) {
        var Pe;
        const Be = (fe = this.config.blockClass, [`.${fe} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var fe;
        if (this.config.pauseAnimation && Be.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Be.length)
          if (this.usingVirtualDom) {
            const Pe = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Pe, CE(Pe, this.virtualDom.unserializedId)), ee.insertBefore(Pe, Me), Pe.rules.push({
              source: wN.StyleSheetRule,
              adds: Be.map(((ee, Me) => ({
                rule: ee,
                index: Me
              })))
            })
          } else {
            const fe = document.createElement("style");
            ee.insertBefore(fe, Me);
            for (let ee = 0; ee < Be.length; ee++) null == (Pe = fe.sheet) || Pe.insertRule(Be[ee], ee)
          }
      }
      attachDocumentToIframe(ee, Me) {
        const Pe = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Be = [],
          fe = new Set,
          Ee = (ee, Ee) => {
            "DIALOG" === ee.nodeName && fe.add(ee), this.collectIframeAndAttachDocument(Be, ee);
            const Ne = Pe.getMeta(ee);
            if ((null == Ne ? void 0 : Ne.type) === yN.Element && "HTML" === (null == Ne ? void 0 : Ne.tagName.toUpperCase())) {
              const {
                documentElement: ee,
                head: Pe
              } = Me.contentDocument;
              this.insertStyleRules(ee, Pe)
            }
            if (!this.usingVirtualDom)
              for (const Me of this.config.plugins || []) Me.onBuild && Me.onBuild(ee, {
                id: Ee,
                replayer: this
              })
          };
        BB(ee.node, {
          doc: Me.contentDocument,
          mirror: Pe,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Ee,
          cache: this.cache
        }), Ee(Me.contentDocument, ee.node.id);
        for (const {
            mutationInQueue: Ne,
            builtNode: Qe
          }
          of Be) this.attachDocumentToIframe(Ne, Qe), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Ne));
        fe.forEach((ee => BF(ee)))
      }
      collectIframeAndAttachDocument(ee, Me) {
        if (RN(Me, this.mirror)) {
          const Pe = this.newDocumentQueue.find((ee => ee.parentId === this.mirror.getId(Me)));
          Pe && ee.push({
            mutationInQueue: Pe,
            builtNode: Me
          })
        }
      }
      waitForStylesheetLoad() {
        var ee;
        const Me = null == (ee = this.iframe.contentDocument) ? void 0 : ee.head;
        if (Me) {
          const ee = new Set;
          let Pe, Be = this.service.state;
          const fe = () => {
            Be = this.service.state
          };
          this.emitter.on(VN.Start, fe), this.emitter.on(VN.Pause, fe);
          const Ee = () => {
            this.emitter.off(VN.Start, fe), this.emitter.off(VN.Pause, fe)
          };
          Me.querySelectorAll('link[rel="stylesheet"]').forEach((Me => {
            Me.sheet || (ee.add(Me), Me.addEventListener("load", (() => {
              ee.delete(Me), 0 === ee.size && -1 !== Pe && (Be.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(VN.LoadStylesheetEnd), Pe && clearTimeout(Pe), Ee())
            })))
          })), ee.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(VN.LoadStylesheetStart), Pe = setTimeout((() => {
            Be.matches("playing") && this.play(this.getCurrentTime()), Pe = -1, Ee()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ee = [];
        for (const Me of this.service.state.context.events)
          if (Me.type === oN.IncrementalSnapshot && Me.data.source === wN.CanvasMutation) {
            ee.push(this.deserializeAndPreloadCanvasEvents(Me.data, Me));
            ("commands" in Me.data ? Me.data.commands : [Me.data]).forEach((ee => {
              this.preloadImages(ee, Me)
            }))
          } return Promise.all(ee)
      }
      preloadImages(ee, Me) {
        if ("drawImage" === ee.property && "string" === typeof ee.args[0] && !this.imageMap.has(Me)) {
          const ee = document.createElement("canvas"),
            Me = ee.getContext("2d"),
            Pe = null == Me ? void 0 : Me.createImageData(ee.width, ee.height);
          null == Me || Me.putImageData(Pe, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ee, Me) {
        if (!this.canvasEventMap.has(Me)) {
          const Pe = {
            isUnchanged: !0
          };
          if ("commands" in ee) {
            const Be = await Promise.all(ee.commands.map((async ee => {
              const Me = await Promise.all(ee.args.map(hQ(this.imageMap, null, Pe)));
              return {
                ...ee,
                args: Me
              }
            })));
            !1 === Pe.isUnchanged && this.canvasEventMap.set(Me, {
              ...ee,
              commands: Be
            })
          } else {
            const Be = await Promise.all(ee.args.map(hQ(this.imageMap, null, Pe)));
            !1 === Pe.isUnchanged && this.canvasEventMap.set(Me, {
              ...ee,
              args: Be
            })
          }
        }
      }
      applyIncremental(ee, Me) {
        var Pe, Be, fe;
        const {
          data: Ee
        } = ee;
        switch (Ee.source) {
          case wN.Mutation:
            try {
              this.applyMutation(Ee, Me)
            } catch (Ne) {
              this.warn(`Exception in mutation ${Ne.message||Ne}`, Ee)
            }
            break;
          case wN.Drag:
          case wN.TouchMove:
          case wN.MouseMove:
            if (Me) {
              const ee = Ee.positions[Ee.positions.length - 1];
              this.mousePos = {
                x: ee.x,
                y: ee.y,
                id: ee.id,
                debugData: Ee
              }
            } else Ee.positions.forEach((Pe => {
              const Be = {
                doAction: () => {
                  this.moveAndHover(Pe.x, Pe.y, Pe.id, Me, Ee)
                },
                delay: Pe.timeOffset + ee.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Be)
            })), this.timer.addAction({
              doAction() {},
              delay: ee.delay - (null == (Pe = Ee.positions[0]) ? void 0 : Pe.timeOffset)
            });
            break;
          case wN.MouseInteraction: {
            if (-1 === Ee.id) break;
            const ee = new Event(ae(JN[Ee.type])),
              Pe = this.mirror.EEe(Ee.id);
            if (!Pe) return this.debugNodeNotFound(Ee, Ee.id);
            this.emitter.emit(VN.MouseInteraction, {
              type: Ee.type,
              target: Pe
            });
            const {
              triggerFocus: Be
            } = this.config;
            switch (Ee.type) {
              case JN.Blur:
                "blur" in Pe && Pe.blur();
                break;
              case JN.Focus:
                Be && Pe.focus && Pe.focus({
                  preventScroll: !0
                });
                break;
              case JN.Click:
              case JN.TouchStart:
              case JN.TouchEnd:
              case JN.MouseDown:
              case JN.MouseUp:
                Me ? (Ee.type === JN.TouchStart ? this.touchActive = !0 : Ee.type === JN.TouchEnd && (this.touchActive = !1), Ee.type === JN.MouseDown ? this.lastMouseDownEvent = [Pe, ee] : Ee.type === JN.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Ee.x || 0,
                  y: Ee.y || 0,
                  id: Ee.id,
                  debugData: Ee
                }) : (Ee.type === JN.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Ee.x || 0, Ee.y || 0, Ee.id, Me, Ee), Ee.type === JN.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Ee.type === JN.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Ee.type === JN.TouchEnd ? this.mouse.classList.remove("touch-active") : Pe.dispatchEvent(ee));
                break;
              case JN.TouchCancel:
                Me ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Pe.dispatchEvent(ee)
            }
            break
          }
          case wN.Scroll:
            if (-1 === Ee.id) break;
            if (this.usingVirtualDom) {
              const ee = this.virtualDom.mirror.EEe(Ee.id);
              if (!ee) return this.debugNodeNotFound(Ee, Ee.id);
              ee.scrollData = Ee;
              break
            }
            this.applyScroll(Ee, Me);
            break;
          case wN.ViewportResize:
            this.emitter.emit(VN.Resize, {
              width: Ee.width,
              height: Ee.height
            });
            break;
          case wN.Input:
            if (-1 === Ee.id) break;
            if (this.usingVirtualDom) {
              const ee = this.virtualDom.mirror.EEe(Ee.id);
              if (!ee) return this.debugNodeNotFound(Ee, Ee.id);
              ee.inputData = Ee;
              break
            }
            this.applyInput(Ee);
            break;
          case wN.MediaInteraction: {
            const Me = this.usingVirtualDom ? this.virtualDom.mirror.EEe(Ee.id) : this.mirror.EEe(Ee.id);
            if (!Me) return this.debugNodeNotFound(Ee, Ee.id);
            const Pe = Me,
              {
                events: Be
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Pe,
              timeOffset: ee.timestamp - Be[0].timestamp,
              mutation: Ee
            });
            break
          }
          case wN.StyleSheetRule:
          case wN.StyleDeclaration:
            this.usingVirtualDom ? Ee.styleId ? this.constructedStyleMutations.push(Ee) : Ee.id && (null == (Be = this.virtualDom.mirror.EEe(Ee.id)) || Be.rules.push(Ee)) : this.applyStyleSheetMutation(Ee);
            break;
          case wN.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Me = this.virtualDom.mirror.EEe(Ee.id);
              if (!Me) return this.debugNodeNotFound(Ee, Ee.id);
              Me.canvasMutations.push({
                event: ee,
                mutation: Ee
              })
            } else {
              const Me = this.mirror.EEe(Ee.id);
              if (!Me) return this.debugNodeNotFound(Ee, Ee.id);
              MF({
                event: ee,
                mutation: Ee,
                target: Me,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case wN.Font:
            try {
              const ee = new FontFace(Ee.family, Ee.buffer ? new Uint8Array(JSON.parse(Ee.fontSource)) : Ee.fontSource, Ee.descriptors);
              null == (fe = this.iframe.contentDocument) || fe.fonts.add(ee)
            } catch (Ne) {
              this.warn(Ne)
            }
            break;
          case wN.Selection:
            if (Me) {
              this.lastSelectionData = Ee;
              break
            }
            this.applySelection(Ee);
            break;
          case wN.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Ee) : this.applyAdoptedStyleSheet(Ee)
        }
      }
      applyMutation(ee, Me) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Me && (this.usingVirtualDom = !0, yE(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Fe in this.legacy_missingNodeRetryMap) try {
            const ee = this.legacy_missingNodeRetryMap[Fe],
              Me = VE(ee.node, this.virtualDom, this.mirror);
            Me && (ee.node = Me)
          } catch (Qe) {
            this.warn(Qe)
          }
        const Pe = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ee.removes = ee.removes.filter((Me => !!Pe.EEe(Me.id) || (this.warnNodeNotFound(ee, Me.id), !1))), ee.removes.forEach((Me => {
          var Be;
          const fe = Pe.EEe(Me.id);
          if (!fe) return;
          let Ee = Pe.EEe(Me.parentId);
          if (!Ee) return this.warnNodeNotFound(ee, Me.parentId);
          if (Me.isShadow && SN(Ee) && (Ee = Ee.shadowRoot), Pe.removeNodeFromMap(fe), Ee) try {
            Ee.removeChild(fe), this.usingVirtualDom && "#text" === fe.nodeName && "STYLE" === Ee.nodeName && (null == (Be = Ee.rules) ? void 0 : Be.length) > 0 && (Ee.rules = [])
          } catch (Qe) {
            if (!(Qe instanceof DOMException)) throw Qe;
            this.warn("parent could not remove child in mutation", Ee, fe, ee)
          }
        }));
        const Be = {
            ...this.legacy_missingNodeRetryMap
          },
          fe = [],
          Ee = ee => {
            var Me, Ee;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Ne = Pe.EEe(ee.parentId);
            if (!Ne) return ee.node.type === yN.Document ? this.newDocumentQueue.push(ee) : fe.push(ee);
            ee.node.isShadow && (SN(Ne) || Ne.attachShadow({
              mode: "open"
            }), Ne = Ne.shadowRoot);
            let Qe = null,
              Fe = null;
            if (ee.previousId && (Qe = Pe.EEe(ee.previousId)), ee.nextId && (Fe = Pe.EEe(ee.nextId)), (ee => {
                let Me = null;
                return ee.nextId && (Me = Pe.EEe(ee.nextId)), null !== ee.nextId && void 0 !== ee.nextId && -1 !== ee.nextId && !Me
              })(ee)) return fe.push(ee);
            if (ee.node.rootId && !Pe.EEe(ee.node.rootId)) return;
            const ge = ee.node.rootId ? Pe.EEe(ee.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (RN(Ne, Pe)) return void this.attachDocumentToIframe(ee, Ne);
            const Ue = (ee, Me) => {
                if (!this.usingVirtualDom) {
                  BF(ee);
                  for (const Pe of this.config.plugins || []) Pe.onBuild && Pe.onBuild(ee, {
                    id: Me,
                    replayer: this
                  })
                }
              },
              Ke = BB(ee.node, {
                doc: ge,
                mirror: Pe,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Ue
              });
            if (-1 === ee.previousId || -1 === ee.nextId) return void(Be[ee.node.id] = {
              node: Ke,
              mutation: ee
            });
            const ke = Pe.getMeta(Ne);
            if (ke && ke.type === yN.Element && ee.node.type === yN.Text) {
              const ee = Array.isArray(Ne.childNodes) ? Ne.childNodes : Array.from(Ne.childNodes);
              if ("textarea" === ke.tagName)
                for (const Me of ee) Me.nodeType === Ne.TEXT_NODE && Ne.removeChild(Me);
              else if ("style" === ke.tagName && 1 === ee.length)
                for (const Me of ee) Me.nodeType !== Ne.TEXT_NODE || Pe.hasNode(Me) || (Ke.textContent = Me.textContent, Ne.removeChild(Me))
            } else if ((null == ke ? void 0 : ke.type) === yN.Document) {
              const Pe = Ne;
              ee.node.type === yN.DocumentType && (null == (Me = Pe.childNodes[0]) ? void 0 : Me.nodeType) === Node.DOCUMENT_TYPE_NODE && Pe.removeChild(Pe.childNodes[0]), "HTML" === Ke.nodeName && Pe.documentElement && Pe.removeChild(Pe.documentElement)
            }
            if (Qe && Qe.nextSibling && Qe.nextSibling.parentNode ? Ne.insertBefore(Ke, Qe.nextSibling) : Fe && Fe.parentNode ? Ne.contains(Fe) ? Ne.insertBefore(Ke, Fe) : Ne.insertBefore(Ke, null) : Ne.appendChild(Ke), Ue(Ke, ee.node.id), this.usingVirtualDom && "#text" === Ke.nodeName && "STYLE" === Ne.nodeName && (null == (Ee = Ne.rules) ? void 0 : Ee.length) > 0 && (Ne.rules = []), RN(Ke, this.mirror)) {
              const ee = this.mirror.getId(Ke),
                Me = this.newDocumentQueue.find((Me => Me.parentId === ee));
              Me && (this.attachDocumentToIframe(Me, Ke), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Me)))
            }(ee.previousId || ee.nextId) && this.legacy_resolveMissingNode(Be, Ne, Ke, ee)
          };
        ee.adds.forEach((ee => {
          Ee(ee)
        }));
        const Ne = Date.now();
        for (; fe.length;) {
          const ee = mN(fe);
          if (fe.length = 0, Date.now() - Ne > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ee);
            break
          }
          for (const Me of ee) {
            Pe.EEe(Me.value.parentId) ? ON(Me, (ee => {
              Ee(ee)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Me)
          }
        }
        Object.keys(Be).length && Object.assign(this.legacy_missingNodeRetryMap, Be), DN(ee.texts).forEach((Me => {
          var Be;
          const fe = Pe.EEe(Me.id);
          if (!fe) {
            if (ee.removes.find((ee => ee.id === Me.id))) return;
            return this.warnNodeNotFound(ee, Me.id)
          }
          const Ee = fe.parentElement;
          if (Me.value && Ee && "STYLE" === Ee.tagName ? fe.textContent = jP(Me.value, this.cache) : fe.textContent = Me.value, this.usingVirtualDom) {
            const ee = fe.parentNode;
            (null == (Be = null == ee ? void 0 : ee.rules) ? void 0 : Be.length) > 0 && (ee.rules = [])
          }
        })), ee.attributes.forEach((Me => {
          var Be;
          const fe = Pe.EEe(Me.id);
          if (!fe) {
            if (ee.removes.find((ee => ee.id === Me.id))) return;
            return this.warnNodeNotFound(ee, Me.id)
          }
          for (const ee in Me.attributes)
            if ("string" === typeof ee) {
              const Ne = Me.attributes[ee];
              if (null === Ne) fe.removeAttribute(ee), "open" === ee && fF(fe, Me);
              else if ("string" === typeof Ne) try {
                if ("_cssText" === ee && ("LINK" === fe.nodeName || "STYLE" === fe.nodeName)) try {
                  const ee = Pe.getMeta(fe),
                    Be = BB({
                      ...ee,
                      attributes: {
                        ...ee.attributes,
                        ...Me.attributes
                      }
                    }, {
                      doc: fe.ownerDocument,
                      mirror: Pe,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ee.attributes, Me.attributes);
                  const Ee = fe.nextSibling,
                    Ne = fe.parentNode;
                  if (Be && Ne) {
                    Ne.removeChild(fe), Ne.insertBefore(Be, Ee), Pe.replace(Me.id, Be);
                    break
                  }
                } catch (Ee) {}
                if ("value" === ee && "TEXTAREA" === fe.nodeName) {
                  const ee = fe;
                  ee.childNodes.forEach((Me => ee.removeChild(Me)));
                  const Me = null == (Be = fe.ownerDocument) ? void 0 : Be.createTextNode(Ne);
                  Me && ee.appendChild(Me)
                } else fe.setAttribute(ee, Ne);
                "rr_open_mode" === ee && "DIALOG" === fe.nodeName && BF(fe, Me)
              } catch (Qe) {
                this.warn("An error occurred may due to the checkout feature.", Qe)
              } else if ("style" === ee) {
                const ee = Ne,
                  Me = fe;
                for (const Pe in ee)
                  if (!1 === ee[Pe]) Me.style.removeProperty(Pe);
                  else if (ee[Pe] instanceof Array) {
                  const Be = ee[Pe];
                  Me.style.setProperty(Pe, Be[0], Be[1])
                } else {
                  const Be = ee[Pe];
                  Me.style.setProperty(Pe, Be)
                }
              }
            }
        }))
      }
      applyScroll(ee, Me) {
        var Pe, Be;
        const fe = this.mirror.EEe(ee.id);
        if (!fe) return this.debugNodeNotFound(ee, ee.id);
        const Ee = this.mirror.getMeta(fe);
        if (fe === this.iframe.contentDocument) null == (Pe = this.iframe.contentWindow) || Pe.scrollTo({
          top: ee.y,
          left: ee.x,
          behavior: Me ? "auto" : "smooth"
        });
        else if ((null == Ee ? void 0 : Ee.type) === yN.Document) null == (Be = fe.defaultView) || Be.scrollTo({
          top: ee.y,
          left: ee.x,
          behavior: Me ? "auto" : "smooth"
        });
        else try {
          fe.scrollTo({
            top: ee.y,
            left: ee.x,
            behavior: Me ? "auto" : "smooth"
          })
        } catch (Ne) {}
      }
      applyInput(ee) {
        const Me = this.mirror.EEe(ee.id);
        if (!Me) return this.debugNodeNotFound(ee, ee.id);
        try {
          Me.checked = ee.isChecked, Me.value = ee.text
        } catch (Pe) {}
      }
      applySelection(ee) {
        try {
          const Me = new Set,
            Pe = ee.OO.map((ee => {
              let {
                start: Pe,
                startOffset: Be,
                end: fe,
                endOffset: Ee
              } = ee;
              const Ne = this.mirror.EEe(Pe),
                Qe = this.mirror.EEe(fe);
              if (!Ne || !Qe) return;
              const Fe = new Range;
              Fe.setStart(Ne, Be), Fe.setEnd(Qe, Ee);
              const ge = Ne.ownerDocument,
                Ue = null == ge ? void 0 : ge.getSelection();
              return Ue && Me.add(Ue), {
                range: Fe,
                selection: Ue
              }
            }));
          Me.forEach((ee => ee.removeAllRanges())), Pe.forEach((ee => {
            var Me;
            return ee && (null == (Me = ee.selection) ? void 0 : Me.addRange(ee.range))
          }))
        } catch (Me) {}
      }
      applyStyleSheetMutation(ee) {
        var Me;
        let Pe = null;
        ee.styleId ? Pe = this.styleMirror.getStyle(ee.styleId) : ee.id && (Pe = (null == (Me = this.mirror.EEe(ee.id)) ? void 0 : Me.sheet) || null), Pe && (ee.source === wN.StyleSheetRule ? this.applyStyleSheetRule(ee, Pe) : ee.source === wN.StyleDeclaration && this.applyStyleDeclaration(ee, Pe))
      }
      applyStyleSheetRule(ee, Me) {
        var Pe, Be, fe, Ee;
        if (null == (Pe = ee.adds) || Pe.forEach((ee => {
            let {
              rule: Pe,
              index: Be
            } = ee;
            try {
              if (Array.isArray(Be)) {
                const {
                  positions: ee,
                  index: fe
                } = IN(Be), Ee = rN(Me.cssRules, ee);
                null == Ee || Ee.insertRule(Pe, fe)
              } else {
                const ee = void 0 === Be ? void 0 : Math.min(Be, Me.cssRules.length);
                null == Me || Me.insertRule(Pe, ee)
              }
            } catch (fe) {}
          })), null == (Be = ee.removes) || Be.forEach((ee => {
            let {
              index: Pe
            } = ee;
            try {
              if (Array.isArray(Pe)) {
                const {
                  positions: ee,
                  index: Be
                } = IN(Pe), fe = rN(Me.cssRules, ee);
                null == fe || fe.deleteRule(Be || 0)
              } else null == Me || Me.deleteRule(Pe)
            } catch (Be) {}
          })), "string" === typeof ee.replace) try {
          null == (fe = Me.replace) || fe.call(Me, ee.replace)
        } catch (Ne) {}
        if ("string" === typeof ee.replaceSync) try {
          null == (Ee = Me.replaceSync) || Ee.call(Me, ee.replaceSync)
        } catch (Ne) {}
      }
      applyStyleDeclaration(ee, Me) {
        if (ee.set) {
          const Pe = rN(Me.rules, ee.index);
          (null == Pe ? void 0 : Pe.style) && Pe.style.setProperty(ee.set.property, ee.set.value, ee.set.priority)
        }
        if (ee.remove) {
          const Pe = rN(Me.rules, ee.index);
          (null == Pe ? void 0 : Pe.style) && Pe.style.removeProperty(ee.remove.property)
        }
      }
      applyAdoptedStyleSheet(ee) {
        var Me;
        const Pe = this.mirror.EEe(ee.id);
        if (!Pe) return;
        null == (Me = ee.styles) || Me.forEach((ee => {
          var Me;
          let Be = null,
            fe = null;
          if (SN(Pe) ? fe = (null == (Me = Pe.ownerDocument) ? void 0 : Me.defaultView) || null : "#document" === Pe.nodeName && (fe = Pe.defaultView), fe) try {
            Be = new fe.CSSStyleSheet, this.styleMirror.add(Be, ee.styleId), this.applyStyleSheetRule({
              source: wN.StyleSheetRule,
              adds: ee.rules
            }, Be)
          } catch (Ee) {}
        }));
        let Be = 0;
        const fe = (ee, Me) => {
          const Pe = Me.map((ee => this.styleMirror.getStyle(ee))).filter((ee => null !== ee));
          SN(ee) ? ee.shadowRoot.adoptedStyleSheets = Pe : "#document" === ee.nodeName && (ee.adoptedStyleSheets = Pe), Pe.length !== Me.length && Be < 10 && (setTimeout((() => fe(ee, Me)), 0 + 100 * Be), Be++)
        };
        fe(Pe, ee.styleIds)
      }
      legacy_resolveMissingNode(ee, Me, Pe, Be) {
        const {
          previousId: fe,
          nextId: Ee
        } = Be, Ne = fe && ee[fe], Qe = Ee && ee[Ee];
        if (Ne) {
          const {
            node: Be,
            mutation: fe
          } = Ne;
          Me.insertBefore(Be, Pe), delete ee[fe.node.id], delete this.legacy_missingNodeRetryMap[fe.node.id], (fe.previousId || fe.nextId) && this.legacy_resolveMissingNode(ee, Me, Be, fe)
        }
        if (Qe) {
          const {
            node: Be,
            mutation: fe
          } = Qe;
          Me.insertBefore(Be, Pe.nextSibling), delete ee[fe.node.id], delete this.legacy_missingNodeRetryMap[fe.node.id], (fe.previousId || fe.nextId) && this.legacy_resolveMissingNode(ee, Me, Be, fe)
        }
      }
      moveAndHover(ee, Me, Pe, Be, fe) {
        const Ee = this.mirror.EEe(Pe);
        if (!Ee) return this.debugNodeNotFound(fe, Pe);
        const Ne = ZN(Ee, this.iframe),
          Qe = ee * Ne.absoluteScale + Ne.x,
          Fe = Me * Ne.absoluteScale + Ne.y;
        this.mouse.style.left = `${Qe}px`, this.mouse.style.top = `${Fe}px`, Be || this.drawMouseTail({
          x: Qe,
          y: Fe
        }), this.hoverElements(Ee)
      }
      drawMouseTail(ee) {
        if (!this.mouseTail) return;
        const {
          lineCap: Me,
          lineWidth: Pe,
          strokeStyle: Be,
          duration: fe
        } = !0 === this.config.mouseTail ? QF : Object.assign({}, QF, this.config.mouseTail), Ee = () => {
          if (!this.mouseTail) return;
          const ee = this.mouseTail.getContext("2d");
          ee && this.tailPositions.length && (ee.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ee.beginPath(), ee.lineWidth = Pe, ee.lineCap = Me, ee.strokeStyle = Be, ee.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Me => ee.lineTo(Me.x, Me.y))), ee.stroke())
        };
        this.tailPositions.push(ee), Ee(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Me => Me !== ee)), Ee()
        }), fe / this.speedService.state.context.timer.speed)
      }
      hoverElements(ee) {
        var Me;
        null == (Me = this.lastHoveredRootNode || this.iframe.contentDocument) || Me.querySelectorAll(".\\:hover").forEach((ee => {
          ee.classList.remove(":hover")
        })), this.lastHoveredRootNode = ee.getRootNode();
        let Pe = ee;
        for (; Pe;) Pe.classList && Pe.classList.add(":hover"), Pe = Pe.parentElement
      }
      isUserInteraction(ee) {
        return ee.type === oN.IncrementalSnapshot && (ee.data.source > wN.Mutation && ee.data.source <= wN.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(VN.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ee, Me) {
        this.warn(`Node with id '${Me}' not found. `, ee)
      }
      warnCanvasMutationFailed(ee, Me) {
        this.warn("Has error on canvas update", Me, "canvas mutation:", ee)
      }
      debugNodeNotFound(ee, Me) {
        this.debug(`Node with id '${Me}' not found. `, ee)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          this.config.logger.warn(NF, ...Me)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          this.config.logger.log(NF, ...Me)
        }
      }
    }
    const {
      addCustomEvent: UF
    } = oQ, {
      freezePage: KF
    } = oQ, {
      takeFullSnapshot: kF
    } = oQ
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);