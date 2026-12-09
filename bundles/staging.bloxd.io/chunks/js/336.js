/*! For license information please see pj3onf.336.66506895.chunk.js.LICENSE.txt */
export const id = 336;
export const ids = [336];
export const modules = {
  44934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => tR,
      h: () => BR,
      j: () => zR,
      l: () => oY
    });
    var le, Me = Object.defineProperty,
      ae = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? Me(ee, Qe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: je
      }) : ee[Qe] = je)(ee, "symbol" !== typeof Qe ? Qe + "" : Qe, je),
      Re = Object.defineProperty,
      ne = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? Re(ee, Qe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: je
      }) : ee[Qe] = je)(ee, "symbol" !== typeof Qe ? Qe + "" : Qe, je),
      Ye = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(Ye || {});
    const re = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      oe = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Ke = {},
      ie = {};

    function Ae(ee) {
      if (Ke[ee]) return Ke[ee];
      const Qe = globalThis[ee],
        je = Qe.prototype,
        le = ee in re ? re[ee] : void 0,
        Me = Boolean(le && le.every((ee => {
          var Qe, le;
          return Boolean(null == (le = null == (Qe = Object.getOwnPropertyDescriptor(je, ee)) ? void 0 : Qe.get) ? void 0 : le.toString().includes("[native code]"))
        }))),
        ae = ee in oe ? oe[ee] : void 0,
        Re = Boolean(ae && ae.every((ee => {
          var Qe;
          return "function" === typeof je[ee] && (null == (Qe = je[ee]) ? void 0 : Qe.toString().includes("[native code]"))
        })));
      if (Me && Re && !globalThis.Zone) return Ke[ee] = Qe.prototype, Qe.prototype;
      try {
        const le = document.createElement("iframe");
        le.style.display = "none", document.body.appendChild(le);
        const Me = le.contentWindow;
        if (!Me) return Qe.prototype;
        const ae = Me[ee].prototype;
        if (!ae) return le.remove(), je;
        const Re = navigator.userAgent;
        return Re.includes("Safari") && !Re.includes("Chrome") ? (le.classList.add("rr-block"), le.setAttribute("__rrwebUntaintedMutationObserver", ""), ie[ee] = () => le.remove()) : le.remove(), Ke[ee] = ae
      } catch {
        return je
      }
    }
    const we = {};

    function fe(ee, Qe, je) {
      var le, Me;
      const ae = null == (le = we[ee]) ? void 0 : le[je];
      if (ae) return ae.call(Qe);
      const Re = Ae(ee),
        ne = null == (Me = Object.getOwnPropertyDescriptor(Re, je)) ? void 0 : Me.get;
      return ne ? ((we[ee] || (we[ee] = {}))[je] = ne, ne.call(Qe)) : Qe[je]
    }
    const Ne = {};

    function Pe(ee, Qe, je) {
      const le = `${ee}.${String(je)}`;
      if (Ne[le]) return Ne[le].bind(Qe);
      const Me = Ae(ee)[je];
      return "function" !== typeof Me ? Qe[je] : (Ne[le] = Me, Me.bind(Qe))
    }
    let me = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (me = () => (new Date).getTime());
    const pe = {
      ownerDocument: function(ee) {
        return fe("Node", ee, "ownerDocument")
      },
      childNodes: function(ee) {
        return fe("Node", ee, "childNodes")
      },
      parentNode: function(ee) {
        return fe("Node", ee, "parentNode")
      },
      parentElement: function(ee) {
        return fe("Node", ee, "parentElement")
      },
      textContent: function(ee) {
        return fe("Node", ee, "textContent")
      },
      firstChild: function(ee) {
        return fe("Node", ee, "firstChild")
      },
      lastChild: function(ee) {
        return fe("Node", ee, "lastChild")
      },
      nextSibling: function(ee) {
        return fe("Node", ee, "nextSibling")
      },
      previousSibling: function(ee) {
        return fe("Node", ee, "previousSibling")
      },
      contains: function(ee, Qe) {
        return Pe("Node", ee, "contains")(Qe)
      },
      getRootNode: function(ee) {
        return Pe("Node", ee, "getRootNode")()
      },
      host: function(ee) {
        return ee && "host" in ee ? fe("ShadowRoot", ee, "host") : null
      },
      styleSheets: function(ee) {
        return ee.styleSheets
      },
      shadowRoot: function(ee) {
        return ee && "shadowRoot" in ee ? fe("Element", ee, "shadowRoot") : null
      },
      querySelector: function(ee, Qe) {
        return fe("Element", ee, "querySelector")(Qe)
      },
      querySelectorAll: function(ee, Qe) {
        return fe("Element", ee, "querySelectorAll")(Qe)
      },
      nowTimestamp: me,
      mutationObserverCtor: function() {
        return [Ae("MutationObserver").constructor, ie.MutationObserver ?? (() => {})]
      },
      patch: function(ee, Qe, je) {
        try {
          if (!(Qe in ee)) return () => {};
          const le = ee[Qe],
            Me = je(le);
          return "function" === typeof Me && (Me.prototype = Me.prototype || {}, Object.defineProperties(Me, {
            __rrweb_original__: {
              enumerable: !1,
              value: le
            }
          })), ee[Qe] = Me, () => {
            ee[Qe] = le
          }
        } catch {
          return () => {}
        }
      }
    };

    function ce(ee) {
      return ee.nodeType === ee.ELEMENT_NODE
    }

    function ve(ee) {
      const Qe = ee && "host" in ee && "mode" in ee && pe.host(ee) || null;
      return Boolean(Qe && "shadowRoot" in Qe && pe.shadowRoot(Qe) === ee)
    }

    function Se(ee) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ee)
    }

    function he(ee) {
      try {
        const je = ee.rules || ee.cssRules;
        if (!je) return null;
        let le = ee.href;
        !le && ee.ownerNode && (le = ee.ownerNode.baseURI);
        const Me = Array.from(je, (ee => Ge(ee, le))).join("");
        return (Qe = Me).includes(" background-clip: text;") && !Qe.includes(" -webkit-background-clip: text;") && (Qe = Qe.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Qe
      } catch (je) {
        return null
      }
      var Qe
    }

    function Ge(ee, Qe) {
      if (function(ee) {
          return "styleSheet" in ee
        }(ee)) {
        let Qe;
        try {
          Qe = he(ee.styleSheet) || function(ee) {
            const {
              cssText: Qe
            } = ee;
            if (Qe.split('"').length < 3) return Qe;
            const je = ["@import", `url(${JSON.stringify(ee.href)})`];
            return "" === ee.layerName ? je.push("layer") : ee.layerName && je.push(`layer(${ee.layerName})`), ee.supportsText && je.push(`supports(${ee.supportsText})`), ee.media.length && je.push(ee.media.mediaText), je.join(" ") + ";"
          }(ee)
        } catch (je) {
          Qe = ee.cssText
        }
        return ee.styleSheet.href ? Ce(Qe, ee.styleSheet.href) : Qe
      } {
        let je = ee.cssText;
        return function(ee) {
          return "selectorText" in ee
        }(ee) && ee.selectorText.includes(":") && (je = function(ee) {
          const Qe = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ee.replace(Qe, "$1\\$2")
        }(je)), Qe ? Ce(je, Qe) : je
      }
    }
    class Fe {
      constructor() {
        ne(this, "idNodeMap", new Map), ne(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Qe;
        if (!ee) return -1;
        return (null == (Qe = this.getMeta(ee)) ? void 0 : Qe.id) ?? -1
      }
      wRe(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Qe = this.getId(ee);
        this.idNodeMap.delete(Qe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Qe) {
        const je = Qe.id;
        this.idNodeMap.set(je, ee), this.nodeMetaMap.set(ee, Qe)
      }
      replace(ee, Qe) {
        const je = this.wRe(ee);
        if (je) {
          const ee = this.nodeMetaMap.get(je);
          ee && this.nodeMetaMap.set(Qe, ee)
        }
        this.idNodeMap.set(ee, Qe)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ge() {
      return new Fe
    }

    function te(ee) {
      let {
        element: Qe,
        maskInputOptions: je,
        tagName: le,
        type: Me,
        value: ae,
        maskInputFn: Re
      } = ee, ne = ae || "";
      const Ye = Me && Be(Me);
      return (je[le.toLowerCase()] || Ye && je[Ye]) && (ne = Re ? Re(ne, Qe) : "*".repeat(ne.length)), ne
    }

    function Be(ee) {
      return ee.toLowerCase()
    }
    const ze = "__rrweb_original__";

    function Le(ee) {
      const Qe = ee.type;
      return ee.hasAttribute("data-rr-is-password") ? "password" : Qe ? Be(Qe) : null
    }

    function Te(ee, Qe) {
      let je;
      try {
        je = new URL(ee, Qe ?? window.location.href)
      } catch (Me) {
        return null
      }
      const le = je.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == le ? void 0 : le[1]) ?? null
    }
    const Ue = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      qe = /^(?:[a-z+]+:)?\/\//i,
      Je = /^www\..*/i,
      We = /^(data:)([^,]*),(.*)/i;

    function Ce(ee, Qe) {
      return (ee || "").replace(Ue, ((ee, je, le, Me, ae, Re) => {
        const ne = le || ae || Re,
          Ye = je || Me || "";
        if (!ne) return ee;
        if (qe.test(ne) || Je.test(ne)) return `url(${Ye}${ne}${Ye})`;
        if (We.test(ne)) return `url(${Ye}${ne}${Ye})`;
        if ("/" === ne[0]) return `url(${Ye}${function(ee){let Qe="";return Qe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Qe=Qe.split("?")[0],Qe}(Qe)+ne}${Ye})`;
        const re = ne.split("#")[0],
          oe = ne.substring(re.length),
          Ke = Qe.split("#")[0].split("/"),
          ie = re.split("/");
        Ke.pop();
        for (const Qe of ie) "." !== Qe && (".." === Qe ? Ke.pop() : Ke.push(Qe));
        return `url(${Ye}${Ke.join("/")}${oe}${Ye})`
      }))
    }
    const ye = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Ie = new RegExp(`${ye}|\\b(0)px?`, "g"),
      He = new RegExp(ye, "g");

    function se(ee) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ee.replace(He, "") : ee.replace(Ie, "$1")
    }

    function be(ee, Qe) {
      return function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = Array.from(Qe.childNodes),
          Me = [];
        let ae = 0;
        if (le.length > 1 && ee && "string" === typeof ee) {
          let Qe = se(ee, je);
          const Re = Qe.length / ee.length;
          for (let ne = 1; ne < le.length; ne++)
            if (le[ne].textContent && "string" === typeof le[ne].textContent) {
              const Ye = se(le[ne].textContent, je),
                re = 100;
              let oe = 3;
              for (; oe < Ye.length && (Ye[oe].match(/[a-zA-Z0-9]/) || -1 !== Ye.indexOf(Ye.substring(0, oe), 1)); oe++);
              for (; oe < Ye.length; oe++) {
                let Ke = Ye.substring(0, oe),
                  ie = Qe.split(Ke),
                  Ae = -1;
                if (2 === ie.length) Ae = ie[0].length;
                else if (ie.length > 2 && "" === ie[0] && "" !== le[ne - 1].textContent) Ae = Qe.indexOf(Ke, 1);
                else if (1 === ie.length) {
                  if (Ke = Ke.substring(0, Ke.length - 1), ie = Qe.split(Ke), ie.length <= 1) return Me.push(ee), Me;
                  oe = re + 1
                } else oe === Ye.length - 1 && (Ae = Qe.indexOf(Ke));
                if (ie.length >= 2 && oe > re) {
                  const ee = le[ne - 1].textContent;
                  if (ee && "string" === typeof ee) {
                    const je = se(ee).length;
                    Ae = Qe.indexOf(Ke, je)
                  } - 1 === Ae && (Ae = ie[0].length)
                }
                if (-1 !== Ae) {
                  let ne = Math.floor(Ae / Re);
                  for (; ne > 0 && ne < ee.length;) {
                    if (ae += 1, ae > 50 * le.length) return Me.push(ee), Me;
                    const Ye = se(ee.substring(0, ne), je);
                    if (Ye.length === Ae) {
                      Me.push(ee.substring(0, ne)), ee = ee.substring(ne), Qe = Qe.substring(Ae);
                      break
                    }
                    Ye.length < Ae ? ne += Math.max(1, Math.floor((Ae - Ye.length) / Re)) : ne -= Math.max(1, Math.floor((Ye.length - Ae) * Re))
                  }
                  break
                }
              }
            }
        }
        return Me.push(ee), Me
      }(ee, Qe).join("/* rr_split */")
    }
    let de = 1;
    const ke = new RegExp("[^a-z0-9-_:]");

    function Oe() {
      return de++
    }
    let Xe, xe;
    const Ee = /^[^ \t\n\r\u000c]+/,
      Ve = /^[, \t\n\r\u000c]+/;
    const ue = new WeakMap;

    function Ze(ee, Qe) {
      return Qe && "" !== Qe.trim() ? eQ(ee, Qe) : Qe
    }

    function De(ee) {
      return Boolean("svg" === ee.tagName || ee.ownerSVGElement)
    }

    function eQ(ee, Qe) {
      let je = ue.get(ee);
      if (je || (je = ee.createElement("a"), ue.set(ee, je)), Qe) {
        if (Qe.startsWith("blob:") || Qe.startsWith("data:")) return Qe
      } else Qe = "";
      return je.setAttribute("href", Qe), je.href
    }

    function QQ(ee, Qe, je, le) {
      return le ? "src" === je || "href" === je && ("use" !== Qe || "#" !== le[0]) || "xlink:href" === je && "#" !== le[0] || "background" === je && ["table", "td", "th"].includes(Qe) ? Ze(ee, le) : "srcset" === je ? function(ee, Qe) {
        if ("" === Qe.trim()) return Qe;
        let je = 0;

        function le(ee) {
          let le;
          const Me = ee.exec(Qe.substring(je));
          return Me ? (le = Me[0], je += le.length, le) : ""
        }
        const Me = [];
        for (; le(Ve), !(je >= Qe.length);) {
          let ae = le(Ee);
          if ("," === ae.slice(-1)) ae = Ze(ee, ae.substring(0, ae.length - 1)), Me.push(ae);
          else {
            let le = "";
            ae = Ze(ee, ae);
            let Re = !1;
            for (;;) {
              const ee = Qe.charAt(je);
              if ("" === ee) {
                Me.push((ae + le).trim());
                break
              }
              if (Re) ")" === ee && (Re = !1);
              else {
                if ("," === ee) {
                  je += 1, Me.push((ae + le).trim());
                  break
                }
                "(" === ee && (Re = !0)
              }
              le += ee, je += 1
            }
          }
        }
        return Me.join(", ")
      }(ee, le) : "style" === je ? Ce(le, eQ(ee)) : "object" === Qe && "data" === je ? Ze(ee, le) : le : le
    }

    function jQ(ee, Qe, je) {
      return ["video", "audio"].includes(ee) && "autoplay" === Be(Qe)
    }

    function lQ(ee, Qe, je) {
      if (!ee) return !1;
      if (ee.nodeType !== ee.ELEMENT_NODE) return !!je && lQ(pe.parentNode(ee), Qe, je);
      for (let le = ee.classList.length; le--;) {
        const je = ee.classList[le];
        if (Qe.test(je)) return !0
      }
      return !!je && lQ(pe.parentNode(ee), Qe, je)
    }

    function MQ(ee, Qe, je, le) {
      let Me;
      if (ce(ee)) {
        if (Me = ee, !pe.childNodes(Me).length) return !1
      } else {
        if (null === pe.parentElement(ee)) return !1;
        Me = pe.parentElement(ee)
      }
      try {
        if ("string" === typeof Qe) {
          if (le) {
            if (Me.closest(`.${Qe}`)) return !0
          } else if (Me.classList.contains(Qe)) return !0
        } else if (lQ(Me, Qe, le)) return !0;
        if (je)
          if (le) {
            if (Me.closest(je)) return !0
          } else if (Me.matches(je)) return !0
      } catch (ae) {}
      return !1
    }

    function aQ(ee, Qe) {
      const {
        doc: je,
        mirror: le,
        blockClass: Me,
        blockSelector: ae,
        needsMask: Re,
        inlineStylesheet: ne,
        maskInputOptions: re = {},
        maskTextFn: oe,
        maskInputFn: Ke,
        dataURLOptions: ie = {},
        inlineImages: Ae,
        recordCanvas: we,
        keepIframeSrcFn: fe,
        newlyAddedElement: Ne = !1,
        cssCaptured: Pe = !1
      } = Qe, me = function(ee, Qe) {
        if (!Qe.hasNode(ee)) return;
        const je = Qe.getId(ee);
        return 1 === je ? void 0 : je
      }(je, le);
      switch (ee.nodeType) {
        case ee.DOCUMENT_NODE:
          return "CSS1Compat" !== ee.compatMode ? {
            type: Ye.Document,
            childNodes: [],
            compatMode: ee.compatMode
          } : {
            type: Ye.Document,
            childNodes: []
          };
        case ee.DOCUMENT_TYPE_NODE:
          return {
            type: Ye.DocumentType, name: ee.name, publicId: ee.publicId, systemId: ee.systemId, rootId: me
          };
        case ee.ELEMENT_NODE:
          return function(ee, Qe) {
            const {
              doc: je,
              blockClass: le,
              blockSelector: Me,
              inlineStylesheet: ae,
              maskInputOptions: Re = {},
              maskInputFn: ne,
              dataURLOptions: re = {},
              inlineImages: oe,
              recordCanvas: Ke,
              keepIframeSrcFn: ie,
              newlyAddedElement: Ae = !1,
              rootId: we
            } = Qe, fe = function(ee, Qe, je) {
              try {
                if ("string" === typeof Qe) {
                  if (ee.classList.contains(Qe)) return !0
                } else
                  for (let je = ee.classList.length; je--;) {
                    const le = ee.classList[je];
                    if (Qe.test(le)) return !0
                  }
                if (je) return ee.matches(je)
              } catch (le) {}
              return !1
            }(ee, le, Me), Ne = function(ee) {
              if (ee instanceof HTMLFormElement) return "form";
              const Qe = Be(ee.tagName);
              return ke.test(Qe) ? "div" : Qe
            }(ee);
            let Pe = {};
            const me = ee.attributes.length;
            for (let Ye = 0; Ye < me; Ye++) {
              const Qe = ee.attributes[Ye];
              jQ(Ne, Qe.name, Qe.value) || (Pe[Qe.name] = QQ(je, Ne, Be(Qe.name), Qe.value))
            }
            if ("link" === Ne && ae) {
              const Qe = Array.from(je.styleSheets).find((Qe => Qe.href === ee.href));
              let le = null;
              Qe && (le = he(Qe)), le && (delete Pe.rel, delete Pe.href, Pe._cssText = le)
            }
            if ("style" === Ne && ee.sheet) {
              let Qe = he(ee.sheet);
              Qe && (ee.childNodes.length > 1 && (Qe = be(Qe, ee)), Pe._cssText = Qe)
            }
            if (["input", "textarea", "select"].includes(Ne)) {
              const Qe = ee.value,
                je = ee.checked;
              "radio" !== Pe.type && "checkbox" !== Pe.type && "submit" !== Pe.type && "button" !== Pe.type && Qe ? Pe.value = te({
                element: ee,
                type: Le(ee),
                tagName: Ne,
                value: Qe,
                maskInputOptions: Re,
                maskInputFn: ne
              }) : je && (Pe.checked = je)
            }
            "option" === Ne && (ee.selected && !Re.select ? Pe.selected = !0 : delete Pe.selected);
            "dialog" === Ne && ee.open && (Pe.rr_open_mode = ee.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Ne && Ke)
              if ("2d" === ee.__context)(function(ee) {
                const Qe = ee.getContext("2d");
                if (!Qe) return !0;
                for (let je = 0; je < ee.width; je += 50)
                  for (let le = 0; le < ee.height; le += 50) {
                    const Me = Qe.getImageData,
                      ae = ze in Me ? Me[ze] : Me;
                    if (new Uint32Array(ae.call(Qe, je, le, Math.min(50, ee.width - je), Math.min(50, ee.height - le)).data.buffer).some((ee => 0 !== ee))) return !1
                  }
                return !0
              })(ee) || (Pe.rr_dataURL = ee.toDataURL(re.type, re.quality));
              else if (!("__context" in ee)) {
              const Qe = ee.toDataURL(re.type, re.quality),
                le = je.createElement("canvas");
              le.width = ee.width, le.height = ee.height;
              Qe !== le.toDataURL(re.type, re.quality) && (Pe.rr_dataURL = Qe)
            }
            if ("img" === Ne && oe) {
              Xe || (Xe = je.createElement("canvas"), xe = Xe.getContext("2d"));
              const Qe = ee,
                le = Qe.currentSrc || Qe.getAttribute("src") || "<unknown-src>",
                Me = Qe.crossOrigin,
                ae = () => {
                  Qe.removeEventListener("load", ae);
                  try {
                    Xe.width = Qe.naturalWidth, Xe.height = Qe.naturalHeight, xe.drawImage(Qe, 0, 0), Pe.rr_dataURL = Xe.toDataURL(re.type, re.quality)
                  } catch (ee) {
                    if ("anonymous" !== Qe.crossOrigin) return Qe.crossOrigin = "anonymous", void(Qe.complete && 0 !== Qe.naturalWidth ? ae() : Qe.addEventListener("load", ae));
                    console.warn(`Cannot inline img src=${le}! Error: ${ee}`)
                  }
                  "anonymous" === Qe.crossOrigin && (Me ? Pe.crossOrigin = Me : Qe.removeAttribute("crossorigin"))
                };
              Qe.complete && 0 !== Qe.naturalWidth ? ae() : Qe.addEventListener("load", ae)
            }
            if (["audio", "video"].includes(Ne)) {
              const Qe = Pe;
              Qe.rr_mediaState = ee.paused ? "paused" : "played", Qe.rr_mediaCurrentTime = ee.currentTime, Qe.rr_mediaPlaybackRate = ee.playbackRate, Qe.rr_mediaMuted = ee.muted, Qe.rr_mediaLoop = ee.loop, Qe.rr_mediaVolume = ee.volume
            }
            Ae || (ee.scrollLeft && (Pe.rr_scrollLeft = ee.scrollLeft), ee.scrollTop && (Pe.rr_scrollTop = ee.scrollTop));
            if (fe) {
              const {
                width: Qe,
                height: je
              } = ee.getBoundingClientRect();
              Pe = {
                class: Pe.class,
                rr_width: `${Qe}px`,
                rr_height: `${je}px`
              }
            }
            "iframe" !== Ne || ie(Pe.src) || (ee.contentDocument || (Pe.rr_src = Pe.src), delete Pe.src);
            let pe;
            try {
              customElements.get(Ne) && (pe = !0)
            } catch (ce) {}
            return {
              type: Ye.Element,
              tagName: Ne,
              attributes: Pe,
              childNodes: [],
              isSVG: De(ee) || void 0,
              needBlock: fe,
              rootId: we,
              isCustom: pe
            }
          }(ee, {
            doc: je,
            blockClass: Me,
            blockSelector: ae,
            inlineStylesheet: ne,
            maskInputOptions: re,
            maskInputFn: Ke,
            dataURLOptions: ie,
            inlineImages: Ae,
            recordCanvas: we,
            keepIframeSrcFn: fe,
            newlyAddedElement: Ne,
            rootId: me
          });
        case ee.TEXT_NODE:
          return function(ee, Qe) {
            const {
              needsMask: je,
              maskTextFn: le,
              rootId: Me,
              cssCaptured: ae
            } = Qe, Re = pe.parentNode(ee), ne = Re && Re.tagName;
            let re = "";
            const oe = "STYLE" === ne || void 0,
              Ke = "SCRIPT" === ne || void 0;
            Ke ? re = "SCRIPT_PLACEHOLDER" : ae || (re = pe.textContent(ee), oe && re && (re = Ce(re, eQ(Qe.doc))));
            !oe && !Ke && re && je && (re = le ? le(re, pe.parentElement(ee)) : re.replace(/[\S]/g, "*"));
            return {
              type: Ye.Text,
              textContent: re || "",
              rootId: Me
            }
          }(ee, {
            doc: je,
            needsMask: Re,
            maskTextFn: oe,
            rootId: me,
            cssCaptured: Pe
          });
        case ee.CDATA_SECTION_NODE:
          return {
            type: Ye.CDATA, textContent: "", rootId: me
          };
        case ee.COMMENT_NODE:
          return {
            type: Ye.Comment, textContent: pe.textContent(ee) || "", rootId: me
          };
        default:
          return !1
      }
    }

    function RQ(ee) {
      return void 0 === ee || null === ee ? "" : ee.toLowerCase()
    }

    function nQ(ee) {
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

    function YQ(ee, Qe) {
      const {
        doc: je,
        mirror: le,
        blockClass: Me,
        blockSelector: ae,
        maskTextClass: Re,
        maskTextSelector: ne,
        skipChild: re = !1,
        inlineStylesheet: oe = !0,
        maskInputOptions: Ke = {},
        maskTextFn: ie,
        maskInputFn: Ae,
        slimDOMOptions: we,
        dataURLOptions: fe = {},
        inlineImages: Ne = !1,
        recordCanvas: Pe = !1,
        onSerialize: me,
        onIframeLoad: he,
        iframeLoadTimeout: Ge = 5e3,
        onStylesheetLoad: Fe,
        stylesheetLoadTimeout: ge = 5e3,
        keepIframeSrcFn: te = () => !1,
        newlyAddedElement: Be = !1,
        cssCaptured: ze = !1
      } = Qe;
      let {
        needsMask: Le
      } = Qe, {
        preserveWhiteSpace: Ue = !0
      } = Qe;
      if (!Le) {
        Le = MQ(ee, Re, ne, void 0 === Le)
      }
      const qe = aQ(ee, {
        doc: je,
        mirror: le,
        blockClass: Me,
        blockSelector: ae,
        needsMask: Le,
        inlineStylesheet: oe,
        maskInputOptions: Ke,
        maskTextFn: ie,
        maskInputFn: Ae,
        dataURLOptions: fe,
        inlineImages: Ne,
        recordCanvas: Pe,
        keepIframeSrcFn: te,
        newlyAddedElement: Be,
        cssCaptured: ze
      });
      if (!qe) return console.warn(ee, "not serialized"), null;
      let Je;
      Je = le.hasNode(ee) ? le.getId(ee) : function(ee, Qe) {
        if (Qe.comment && ee.type === Ye.Comment) return !0;
        if (ee.type === Ye.Element) {
          if (Qe.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" === typeof ee.attributes.href && "js" === Te(ee.attributes.href))) return !0;
          if (Qe.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (RQ(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === RQ(ee.attributes.name) || "icon" === RQ(ee.attributes.rel) || "apple-touch-icon" === RQ(ee.attributes.rel) || "shortcut icon" === RQ(ee.attributes.rel)))) return !0;
          if ("meta" === ee.tagName) {
            if (Qe.headMetaDescKeywords && RQ(ee.attributes.name).match(/^description|keywords$/)) return !0;
            if (Qe.headMetaSocial && (RQ(ee.attributes.property).match(/^(og|twitter|fb):/) || RQ(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === RQ(ee.attributes.name))) return !0;
            if (Qe.headMetaRobots && ("robots" === RQ(ee.attributes.name) || "googlebot" === RQ(ee.attributes.name) || "bingbot" === RQ(ee.attributes.name))) return !0;
            if (Qe.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
            if (Qe.headMetaAuthorship && ("author" === RQ(ee.attributes.name) || "generator" === RQ(ee.attributes.name) || "framework" === RQ(ee.attributes.name) || "publisher" === RQ(ee.attributes.name) || "progid" === RQ(ee.attributes.name) || RQ(ee.attributes.property).match(/^article:/) || RQ(ee.attributes.property).match(/^product:/))) return !0;
            if (Qe.headMetaVerification && ("google-site-verification" === RQ(ee.attributes.name) || "yandex-verification" === RQ(ee.attributes.name) || "csrf-token" === RQ(ee.attributes.name) || "p:domain_verify" === RQ(ee.attributes.name) || "verify-v1" === RQ(ee.attributes.name) || "verification" === RQ(ee.attributes.name) || "shopify-checkout-api-token" === RQ(ee.attributes.name))) return !0
          }
        }
        return !1
      }(qe, we) || !Ue && qe.type === Ye.Text && !qe.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Oe();
      const We = Object.assign(qe, {
        id: Je
      });
      if (le.add(ee, We), -2 === Je) return null;
      me && me(ee);
      let Ce = !re;
      if (We.type === Ye.Element) {
        Ce = Ce && !We.needBlock, delete We.needBlock;
        const Qe = pe.shadowRoot(ee);
        Qe && Se(Qe) && (We.isShadowHost = !0)
      }
      if ((We.type === Ye.Document || We.type === Ye.Element) && Ce) {
        we.headWhitespace && We.type === Ye.Element && "head" === We.tagName && (Ue = !1);
        const Qe = {
          doc: je,
          mirror: le,
          blockClass: Me,
          blockSelector: ae,
          needsMask: Le,
          maskTextClass: Re,
          maskTextSelector: ne,
          skipChild: re,
          inlineStylesheet: oe,
          maskInputOptions: Ke,
          maskTextFn: ie,
          maskInputFn: Ae,
          slimDOMOptions: we,
          dataURLOptions: fe,
          inlineImages: Ne,
          recordCanvas: Pe,
          preserveWhiteSpace: Ue,
          onSerialize: me,
          onIframeLoad: he,
          iframeLoadTimeout: Ge,
          onStylesheetLoad: Fe,
          stylesheetLoadTimeout: ge,
          keepIframeSrcFn: te,
          cssCaptured: !1
        };
        if (We.type === Ye.Element && "textarea" === We.tagName && void 0 !== We.attributes.value);
        else {
          We.type === Ye.Element && void 0 !== We.attributes._cssText && "string" === typeof We.attributes._cssText && (Qe.cssCaptured = !0);
          for (const je of Array.from(pe.childNodes(ee))) {
            const ee = YQ(je, Qe);
            ee && We.childNodes.push(ee)
          }
        }
        let ve = null;
        if (ce(ee) && (ve = pe.shadowRoot(ee)))
          for (const ee of Array.from(pe.childNodes(ve))) {
            const je = YQ(ee, Qe);
            je && (Se(ve) && (je.isShadow = !0), We.childNodes.push(je))
          }
      }
      const ye = pe.parentNode(ee);
      return ye && ve(ye) && Se(ye) && (We.isShadow = !0), We.type === Ye.Element && "iframe" === We.tagName && function(ee, Qe, je) {
        const le = ee.contentWindow;
        if (!le) return;
        let Me, ae = !1;
        try {
          Me = le.document.readyState
        } catch (ne) {
          return
        }
        if ("complete" !== Me) {
          const le = setTimeout((() => {
            ae || (Qe(), ae = !0)
          }), je);
          return void ee.addEventListener("load", (() => {
            clearTimeout(le), ae = !0, Qe()
          }))
        }
        const Re = "about:blank";
        if (le.location.href !== Re || ee.src === Re || "" === ee.src) return setTimeout(Qe, 0), ee.addEventListener("load", Qe);
        ee.addEventListener("load", Qe)
      }(ee, (() => {
        const Qe = ee.contentDocument;
        if (Qe && he) {
          const je = YQ(Qe, {
            doc: Qe,
            mirror: le,
            blockClass: Me,
            blockSelector: ae,
            needsMask: Le,
            maskTextClass: Re,
            maskTextSelector: ne,
            skipChild: !1,
            inlineStylesheet: oe,
            maskInputOptions: Ke,
            maskTextFn: ie,
            maskInputFn: Ae,
            slimDOMOptions: we,
            dataURLOptions: fe,
            inlineImages: Ne,
            recordCanvas: Pe,
            preserveWhiteSpace: Ue,
            onSerialize: me,
            onIframeLoad: he,
            iframeLoadTimeout: Ge,
            onStylesheetLoad: Fe,
            stylesheetLoadTimeout: ge,
            keepIframeSrcFn: te
          });
          je && he(ee, je)
        }
      }), Ge), We.type === Ye.Element && "link" === We.tagName && "string" === typeof We.attributes.rel && ("stylesheet" === We.attributes.rel || "preload" === We.attributes.rel && "string" === typeof We.attributes.href && "css" === Te(We.attributes.href)) && function(ee, Qe, je) {
        let le, Me = !1;
        try {
          le = ee.sheet
        } catch (Re) {
          return
        }
        if (le) return;
        const ae = setTimeout((() => {
          Me || (Qe(), Me = !0)
        }), je);
        ee.addEventListener("load", (() => {
          clearTimeout(ae), Me = !0, Qe()
        }))
      }(ee, (() => {
        if (Fe) {
          const Qe = YQ(ee, {
            doc: je,
            mirror: le,
            blockClass: Me,
            blockSelector: ae,
            needsMask: Le,
            maskTextClass: Re,
            maskTextSelector: ne,
            skipChild: !1,
            inlineStylesheet: oe,
            maskInputOptions: Ke,
            maskTextFn: ie,
            maskInputFn: Ae,
            slimDOMOptions: we,
            dataURLOptions: fe,
            inlineImages: Ne,
            recordCanvas: Pe,
            preserveWhiteSpace: Ue,
            onSerialize: me,
            onIframeLoad: he,
            iframeLoadTimeout: Ge,
            onStylesheetLoad: Fe,
            stylesheetLoadTimeout: ge,
            keepIframeSrcFn: te
          });
          Qe && Fe(ee, Qe)
        }
      }), ge), We
    }
    const rQ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      oQ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ee) {
            ee.params.match(rQ) && (ee.params = ee.params.replace(rQ, "$1-$2"))
          }
        })
      },
      KQ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ee = [];
          return {
            Rule: function(Qe) {
              -1 === ee.indexOf(Qe) && (ee.push(Qe), Qe.selectors.forEach((function(ee) {
                ee.includes(":hover") && (Qe.selector += ",\n" + ee.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function iQ(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }

    function AQ(ee) {
      if (ee.__esModule) return ee;
      var Qe = ee.default;
      if ("function" == typeof Qe) {
        var je = function ee() {
          return this instanceof ee ? Reflect.construct(Qe, arguments, this.constructor) : Qe.apply(this, arguments)
        };
        je.prototype = Qe.prototype
      } else je = {};
      return Object.defineProperty(je, "__esModule", {
        value: !0
      }), Object.keys(ee).forEach((function(Qe) {
        var le = Object.getOwnPropertyDescriptor(ee, Qe);
        Object.defineProperty(je, Qe, le.get ? le : {
          enumerable: !0,
          get: function() {
            return ee[Qe]
          }
        })
      })), je
    }
    var wQ, fQ = {
      exports: {}
    };

    function NQ() {
      if (wQ) return fQ.exports;
      wQ = 1;
      var ee = String,
        Qe = function() {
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
      return fQ.exports = Qe(), fQ.exports.createColors = Qe, fQ.exports
    }
    const PQ = AQ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var mQ, pQ;

    function cQ() {
      if (pQ) return mQ;
      pQ = 1;
      let ee = NQ(),
        Qe = PQ;
      class je extends Error {
        constructor(ee, Qe, le, Me, ae, Re) {
          super(ee), this.name = "CssSyntaxError", this.reason = ee, ae && (this.file = ae), Me && (this.source = Me), Re && (this.plugin = Re), "undefined" !== typeof Qe && "undefined" !== typeof le && ("number" === typeof Qe ? (this.line = Qe, this.column = le) : (this.line = Qe.line, this.column = Qe.column, this.endLine = le.line, this.endColumn = le.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, je)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(je) {
          if (!this.source) return "";
          let le = this.source;
          null == je && (je = ee.isColorSupported), Qe && je && (le = Qe(le));
          let Me, ae, Re = le.split(/\r?\n/),
            ne = Math.max(this.line - 3, 0),
            Ye = Math.min(this.line + 2, Re.length),
            re = String(Ye).length;
          if (je) {
            let {
              bold: Qe,
              gray: je,
              red: le
            } = ee.createColors(!0);
            Me = ee => Qe(le(ee)), ae = ee => je(ee)
          } else Me = ae = ee => ee;
          return Re.slice(ne, Ye).map(((ee, Qe) => {
            let je = ne + 1 + Qe,
              le = " " + (" " + je).slice(-re) + " | ";
            if (je === this.line) {
              let Qe = ae(le.replace(/\d/g, " ")) + ee.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Me(">") + ae(le) + ee + "\n " + Qe + Me("^")
            }
            return " " + ae(le) + ee
          })).join("\n")
        }
        toString() {
          let ee = this.showSourceCode();
          return ee && (ee = "\n\n" + ee + "\n"), this.name + ": " + this.message + ee
        }
      }
      return mQ = je, je.default = je, mQ
    }
    var vQ, SQ, hQ, GQ, FQ, gQ, tQ, BQ, zQ, LQ, TQ, UQ, qQ, JQ, WQ, CQ, yQ, IQ, HQ, sQ, bQ, dQ, kQ, OQ, XQ, xQ, EQ, VQ, uQ, ZQ, DQ, ej, Qj, jj, lj, Mj, aj, Rj, nj, Yj, rj, oj, Kj, ij, Aj, wj, fj, Nj, Pj, mj, pj, cj, vj, Sj = {};

    function hj() {
      return vQ || (vQ = 1, Sj.isClean = Symbol("isClean"), Sj.my = Symbol("my")), Sj
    }

    function Gj() {
      if (hQ) return SQ;
      hQ = 1;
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
      class Qe {
        constructor(ee) {
          this.builder = ee
        }
        atrule(ee, Qe) {
          let je = "@" + ee.name,
            le = ee.params ? this.rawValue(ee, "params") : "";
          if ("undefined" !== typeof ee.raws.afterName ? je += ee.raws.afterName : le && (je += " "), ee.nodes) this.block(ee, je + le);
          else {
            let Me = (ee.raws.between || "") + (Qe ? ";" : "");
            this.builder(je + le + Me, ee)
          }
        }
        beforeAfter(ee, Qe) {
          let je;
          je = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Qe ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
          let le = ee.parent,
            Me = 0;
          for (; le && "root" !== le.type;) Me += 1, le = le.parent;
          if (je.includes("\n")) {
            let Qe = this.raw(ee, null, "indent");
            if (Qe.length)
              for (let ee = 0; ee < Me; ee++) je += Qe
          }
          return je
        }
        block(ee, Qe) {
          let je, le = this.raw(ee, "between", "beforeOpen");
          this.builder(Qe + le + "{", ee, "start"), ee.nodes && ee.nodes.length ? (this.body(ee), je = this.raw(ee, "after")) : je = this.raw(ee, "after", "emptyBody"), je && this.builder(je), this.builder("}", ee, "end")
        }
        body(ee) {
          let Qe = ee.nodes.length - 1;
          for (; Qe > 0 && "comment" === ee.nodes[Qe].type;) Qe -= 1;
          let je = this.raw(ee, "semicolon");
          for (let le = 0; le < ee.nodes.length; le++) {
            let Me = ee.nodes[le],
              ae = this.raw(Me, "before");
            ae && this.builder(ae), this.stringify(Me, Qe !== le || je)
          }
        }
        comment(ee) {
          let Qe = this.raw(ee, "left", "commentLeft"),
            je = this.raw(ee, "right", "commentRight");
          this.builder("/*" + Qe + ee.text + je + "*/", ee)
        }
        decl(ee, Qe) {
          let je = this.raw(ee, "between", "colon"),
            le = ee.prop + je + this.rawValue(ee, "value");
          ee.important && (le += ee.raws.important || " !important"), Qe && (le += ";"), this.builder(le, ee)
        }
        document(ee) {
          this.body(ee)
        }
        raw(Qe, je, le) {
          let Me;
          if (le || (le = je), je && (Me = Qe.raws[je], "undefined" !== typeof Me)) return Me;
          let ae = Qe.parent;
          if ("before" === le) {
            if (!ae || "root" === ae.type && ae.first === Qe) return "";
            if (ae && "document" === ae.type) return ""
          }
          if (!ae) return ee[le];
          let Re = Qe.root();
          if (Re.rawCache || (Re.rawCache = {}), "undefined" !== typeof Re.rawCache[le]) return Re.rawCache[le];
          if ("before" === le || "after" === le) return this.beforeAfter(Qe, le);
          {
            let ee = "raw" + ((ne = le)[0].toUpperCase() + ne.slice(1));
            this[ee] ? Me = this[ee](Re, Qe) : Re.walk((ee => {
              if (Me = ee.raws[je], "undefined" !== typeof Me) return !1
            }))
          }
          var ne;
          return "undefined" === typeof Me && (Me = ee[le]), Re.rawCache[le] = Me, Me
        }
        rawBeforeClose(ee) {
          let Qe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Qe = ee.raws.after, Qe.includes("\n") && (Qe = Qe.replace(/[^\n]+$/, "")), !1
          })), Qe && (Qe = Qe.replace(/\S/g, "")), Qe
        }
        rawBeforeComment(ee, Qe) {
          let je;
          return ee.walkComments((ee => {
            if ("undefined" !== typeof ee.raws.before) return je = ee.raws.before, je.includes("\n") && (je = je.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof je ? je = this.raw(Qe, null, "beforeDecl") : je && (je = je.replace(/\S/g, "")), je
        }
        rawBeforeDecl(ee, Qe) {
          let je;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.before) return je = ee.raws.before, je.includes("\n") && (je = je.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof je ? je = this.raw(Qe, null, "beforeRule") : je && (je = je.replace(/\S/g, "")), je
        }
        rawBeforeOpen(ee) {
          let Qe;
          return ee.walk((ee => {
            if ("decl" !== ee.type && (Qe = ee.raws.between, "undefined" !== typeof Qe)) return !1
          })), Qe
        }
        rawBeforeRule(ee) {
          let Qe;
          return ee.walk((je => {
            if (je.nodes && (je.parent !== ee || ee.first !== je) && "undefined" !== typeof je.raws.before) return Qe = je.raws.before, Qe.includes("\n") && (Qe = Qe.replace(/[^\n]+$/, "")), !1
          })), Qe && (Qe = Qe.replace(/\S/g, "")), Qe
        }
        rawColon(ee) {
          let Qe;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.between) return Qe = ee.raws.between.replace(/[^\s:]/g, ""), !1
          })), Qe
        }
        rawEmptyBody(ee) {
          let Qe;
          return ee.walk((ee => {
            if (ee.nodes && 0 === ee.nodes.length && (Qe = ee.raws.after, "undefined" !== typeof Qe)) return !1
          })), Qe
        }
        rawIndent(ee) {
          if (ee.raws.indent) return ee.raws.indent;
          let Qe;
          return ee.walk((je => {
            let le = je.parent;
            if (le && le !== ee && le.parent && le.parent === ee && "undefined" !== typeof je.raws.before) {
              let ee = je.raws.before.split("\n");
              return Qe = ee[ee.length - 1], Qe = Qe.replace(/\S/g, ""), !1
            }
          })), Qe
        }
        rawSemicolon(ee) {
          let Qe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Qe = ee.raws.semicolon, "undefined" !== typeof Qe)) return !1
          })), Qe
        }
        rawValue(ee, Qe) {
          let je = ee[Qe],
            le = ee.raws[Qe];
          return le && le.value === je ? le.raw : je
        }
        root(ee) {
          this.body(ee), ee.raws.after && this.builder(ee.raws.after)
        }
        rule(ee) {
          this.block(ee, this.rawValue(ee, "selector")), ee.raws.ownSemicolon && this.builder(ee.raws.ownSemicolon, ee, "end")
        }
        stringify(ee, Qe) {
          if (!this[ee.type]) throw new Error("Unknown AST node type " + ee.type + ". Maybe you need to change PostCSS stringifier.");
          this[ee.type](ee, Qe)
        }
      }
      return SQ = Qe, Qe.default = Qe, SQ
    }

    function Fj() {
      if (FQ) return GQ;
      FQ = 1;
      let ee = Gj();

      function Qe(Qe, je) {
        new ee(je).stringify(Qe)
      }
      return GQ = Qe, Qe.default = Qe, GQ
    }

    function gj() {
      if (tQ) return gQ;
      tQ = 1;
      let {
        isClean: ee,
        my: Qe
      } = hj(), je = cQ(), le = Gj(), Me = Fj();

      function ae(ee, Qe) {
        let je = new ee.constructor;
        for (let le in ee) {
          if (!Object.prototype.hasOwnProperty.call(ee, le)) continue;
          if ("proxyCache" === le) continue;
          let Me = ee[le],
            Re = typeof Me;
          "parent" === le && "object" === Re ? Qe && (je[le] = Qe) : "source" === le ? je[le] = Me : Array.isArray(Me) ? je[le] = Me.map((ee => ae(ee, je))) : ("object" === Re && null !== Me && (Me = ae(Me)), je[le] = Me)
        }
        return je
      }
      class Re {
        constructor() {
          let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ee] = !1, this[Qe] = !0;
          for (let ee in je)
            if ("nodes" === ee) {
              this.nodes = [];
              for (let Qe of je[ee]) "function" === typeof Qe.clone ? this.append(Qe.clone()) : this.append(Qe)
            } else this[ee] = je[ee]
        }
        addToError(ee) {
          if (ee.postcssNode = this, ee.stack && this.source && /\n\s{4}at /.test(ee.stack)) {
            let Qe = this.source;
            ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Qe.input.from}:${Qe.start.line}:${Qe.start.column}$&`)
          }
          return ee
        }
        after(ee) {
          return this.parent.insertAfter(this, ee), this
        }
        assign() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Qe in ee) this[Qe] = ee[Qe];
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
            Qe = ae(this);
          for (let je in ee) Qe[je] = ee[je];
          return Qe
        }
        cloneAfter() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qe = this.clone(ee);
          return this.parent.insertAfter(this, Qe), Qe
        }
        cloneBefore() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qe = this.clone(ee);
          return this.parent.insertBefore(this, Qe), Qe
        }
        error(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: je,
              start: le
            } = this.rangeBy(Qe);
            return this.source.input.error(ee, {
              column: le.column,
              line: le.line
            }, {
              column: je.column,
              line: je.line
            }, Qe)
          }
          return new je(ee)
        }
        getProxyProcessor() {
          return {
            get: (ee, Qe) => "proxyOf" === Qe ? ee : "root" === Qe ? () => ee.root().toProxy() : ee[Qe],
            set: (ee, Qe, je) => (ee[Qe] === je || (ee[Qe] = je, "prop" !== Qe && "value" !== Qe && "name" !== Qe && "params" !== Qe && "important" !== Qe && "text" !== Qe || ee.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ee]) {
            this[ee] = !1;
            let Qe = this;
            for (; Qe = Qe.parent;) Qe[ee] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee + 1]
        }
        positionBy(ee, Qe) {
          let je = this.source.start;
          if (ee.index) je = this.positionInside(ee.index, Qe);
          else if (ee.word) {
            let le = (Qe = this.toString()).indexOf(ee.word); - 1 !== le && (je = this.positionInside(le, Qe))
          }
          return je
        }
        positionInside(ee, Qe) {
          let je = Qe || this.toString(),
            le = this.source.start.column,
            Me = this.source.start.line;
          for (let ae = 0; ae < ee; ae++) "\n" === je[ae] ? (le = 1, Me += 1) : le += 1;
          return {
            column: le,
            line: Me
          }
        }
        prev() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee - 1]
        }
        rangeBy(ee) {
          let Qe = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            je = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Qe.column + 1,
              line: Qe.line
            };
          if (ee.word) {
            let le = this.toString(),
              Me = le.indexOf(ee.word); - 1 !== Me && (Qe = this.positionInside(Me, le), je = this.positionInside(Me + ee.word.length, le))
          } else ee.start ? Qe = {
            column: ee.start.column,
            line: ee.start.line
          } : ee.index && (Qe = this.positionInside(ee.index)), ee.end ? je = {
            column: ee.end.column,
            line: ee.end.line
          } : "number" === typeof ee.endIndex ? je = this.positionInside(ee.endIndex) : ee.index && (je = this.positionInside(ee.index + 1));
          return (je.line < Qe.line || je.line === Qe.line && je.column <= Qe.column) && (je = {
            column: Qe.column + 1,
            line: Qe.line
          }), {
            end: je,
            start: Qe
          }
        }
        raw(ee, Qe) {
          return (new le).raw(this, ee, Qe)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let le = this,
              Me = !1;
            for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
            for (let ee of Qe) ee === this ? Me = !0 : Me ? (this.parent.insertAfter(le, ee), le = ee) : this.parent.insertBefore(le, ee);
            Me || this.remove()
          }
          return this
        }
        root() {
          let ee = this;
          for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
          return ee
        }
        toJSON(ee, Qe) {
          let je = {},
            le = null == Qe;
          Qe = Qe || new Map;
          let Me = 0;
          for (let ae in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ae)) continue;
            if ("parent" === ae || "proxyCache" === ae) continue;
            let ee = this[ae];
            if (Array.isArray(ee)) je[ae] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Qe) : ee));
            else if ("object" === typeof ee && ee.toJSON) je[ae] = ee.toJSON(null, Qe);
            else if ("source" === ae) {
              let le = Qe.get(ee.input);
              null == le && (le = Me, Qe.set(ee.input, Me), Me++), je[ae] = {
                end: ee.end,
                inputId: le,
                start: ee.start
              }
            } else je[ae] = ee
          }
          return le && (je.inputs = [...Qe.keys()].map((ee => ee.toJSON()))), je
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me;
          ee.stringify && (ee = ee.stringify);
          let Qe = "";
          return ee(this, (ee => {
            Qe += ee
          })), Qe
        }
        warn(ee, Qe, je) {
          let le = {
            node: this
          };
          for (let Me in je) le[Me] = je[Me];
          return ee.warn(Qe, le)
        }
        get proxyOf() {
          return this
        }
      }
      return gQ = Re, Re.default = Re, gQ
    }

    function tj() {
      if (zQ) return BQ;
      zQ = 1;
      let ee = gj();
      class Qe extends ee {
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
      return BQ = Qe, Qe.default = Qe, BQ
    }

    function Bj() {
      if (TQ) return LQ;
      TQ = 1;
      return LQ = {
        nanoid: function() {
          let ee = "",
            Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Qe--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ee
        },
        customAlphabet: function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let je = "",
              le = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qe;
            for (; le--;) je += ee[Math.random() * ee.length | 0];
            return je
          }
        }
      }, LQ
    }

    function zj() {
      if (qQ) return UQ;
      qQ = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Qe
      } = PQ, {
        existsSync: je,
        readFileSync: le
      } = PQ, {
        dirname: Me,
        join: ae
      } = PQ;
      class Re {
        constructor(ee, Qe) {
          if (!1 === Qe.map) return;
          this.loadAnnotation(ee), this.inline = this.startWith(this.annotation, "data:");
          let je = Qe.map ? Qe.map.prev : void 0,
            le = this.loadMap(Qe.from, je);
          !this.mapFile && Qe.from && (this.mapFile = Qe.from), this.mapFile && (this.root = Me(this.mapFile)), le && (this.text = le)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ee(this.text)), this.consumerCache
        }
        decodeInline(ee) {
          if (/^data:application\/json;charset=utf-?8,/.test(ee) || /^data:application\/json,/.test(ee)) return decodeURIComponent(ee.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ee) || /^data:application\/json;base64,/.test(ee)) return Qe = ee.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Qe, "base64").toString() : window.atob(Qe);
          var Qe;
          let je = ee.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + je)
        }
        getAnnotationURL(ee) {
          return ee.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ee) {
          return "object" === typeof ee && ("string" === typeof ee.mappings || "string" === typeof ee._mappings || Array.isArray(ee.sections))
        }
        loadAnnotation(ee) {
          let Qe = ee.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Qe) return;
          let je = ee.lastIndexOf(Qe.pop()),
            le = ee.indexOf("*/", je);
          je > -1 && le > -1 && (this.annotation = this.getAnnotationURL(ee.substring(je, le)))
        }
        loadFile(ee) {
          if (this.root = Me(ee), je(ee)) return this.mapFile = ee, le(ee, "utf-8").toString().trim()
        }
        loadMap(je, le) {
          if (!1 === le) return !1;
          if (le) {
            if ("string" === typeof le) return le;
            if ("function" !== typeof le) {
              if (le instanceof ee) return Qe.fromSourceMap(le).toString();
              if (le instanceof Qe) return le.toString();
              if (this.isMap(le)) return JSON.stringify(le);
              throw new Error("Unsupported previous source map format: " + le.toString())
            } {
              let ee = le(je);
              if (ee) {
                let Qe = this.loadFile(ee);
                if (!Qe) throw new Error("Unable to load previous source map: " + ee.toString());
                return Qe
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ee = this.annotation;
              return je && (ee = ae(Me(je), ee)), this.loadFile(ee)
            }
          }
        }
        startWith(ee, Qe) {
          return !!ee && ee.substr(0, Qe.length) === Qe
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return UQ = Re, Re.default = Re, UQ
    }

    function Lj() {
      if (WQ) return JQ;
      WQ = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Qe
      } = PQ, {
        fileURLToPath: je,
        pathToFileURL: le
      } = PQ, {
        isAbsolute: Me,
        resolve: ae
      } = PQ, {
        nanoid: Re
      } = Bj(), ne = PQ, Ye = cQ(), re = zj(), oe = Symbol("fromOffsetCache"), Ke = Boolean(ee && Qe), ie = Boolean(ae && Me);
      class Ae {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
          if (this.css = ee.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Qe.from && (!ie || /^\w+:\/\//.test(Qe.from) || Me(Qe.from) ? this.file = Qe.from : this.file = ae(Qe.from)), ie && Ke) {
            let ee = new re(this.css, Qe);
            if (ee.text) {
              this.map = ee;
              let Qe = ee.consumer().file;
              !this.file && Qe && (this.file = this.mapResolve(Qe))
            }
          }
          this.file || (this.id = "<input css " + Re(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ee, Qe, je) {
          let Me, ae, Re, ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Qe && "object" === typeof Qe) {
            let ee = Qe,
              le = je;
            if ("number" === typeof ee.offset) {
              let le = this.fromOffset(ee.offset);
              Qe = le.line, je = le.col
            } else Qe = ee.line, je = ee.column;
            if ("number" === typeof le.offset) {
              let ee = this.fromOffset(le.offset);
              ae = ee.line, Re = ee.col
            } else ae = le.line, Re = le.column
          } else if (!je) {
            let ee = this.fromOffset(Qe);
            Qe = ee.line, je = ee.col
          }
          let re = this.origin(Qe, je, ae, Re);
          return Me = re ? new Ye(ee, void 0 === re.endLine ? re.line : {
            column: re.column,
            line: re.line
          }, void 0 === re.endLine ? re.column : {
            column: re.endColumn,
            line: re.endLine
          }, re.source, re.file, ne.plugin) : new Ye(ee, void 0 === ae ? Qe : {
            column: je,
            line: Qe
          }, void 0 === ae ? je : {
            column: Re,
            line: ae
          }, this.css, this.file, ne.plugin), Me.input = {
            column: je,
            endColumn: Re,
            endLine: ae,
            line: Qe,
            source: this.css
          }, this.file && (le && (Me.input.url = le(this.file).toString()), Me.input.file = this.file), Me
        }
        fromOffset(ee) {
          let Qe, je;
          if (this[oe]) je = this[oe];
          else {
            let ee = this.css.split("\n");
            je = new Array(ee.length);
            let Qe = 0;
            for (let le = 0, Me = ee.length; le < Me; le++) je[le] = Qe, Qe += ee[le].length + 1;
            this[oe] = je
          }
          Qe = je[je.length - 1];
          let le = 0;
          if (ee >= Qe) le = je.length - 1;
          else {
            let Qe, Me = je.length - 2;
            for (; le < Me;)
              if (Qe = le + (Me - le >> 1), ee < je[Qe]) Me = Qe - 1;
              else {
                if (!(ee >= je[Qe + 1])) {
                  le = Qe;
                  break
                }
                le = Qe + 1
              }
          }
          return {
            col: ee - je[le] + 1,
            line: le + 1
          }
        }
        mapResolve(ee) {
          return /^\w+:\/\//.test(ee) ? ee : ae(this.map.consumer().sourceRoot || this.map.root || ".", ee)
        }
        origin(ee, Qe, ae, Re) {
          if (!this.map) return !1;
          let ne, Ye, re = this.map.consumer(),
            oe = re.originalPositionFor({
              column: Qe,
              line: ee
            });
          if (!oe.source) return !1;
          "number" === typeof ae && (ne = re.originalPositionFor({
            column: Re,
            line: ae
          })), Ye = Me(oe.source) ? le(oe.source) : new URL(oe.source, this.map.consumer().sourceRoot || le(this.map.mapFile));
          let Ke = {
            column: oe.column,
            endColumn: ne && ne.column,
            endLine: ne && ne.line,
            line: oe.line,
            url: Ye.toString()
          };
          if ("file:" === Ye.protocol) {
            if (!je) throw new Error("file: protocol is not available in this PostCSS build");
            Ke.file = je(Ye)
          }
          let ie = re.sourceContentFor(oe.source);
          return ie && (Ke.source = ie), Ke
        }
        toJSON() {
          let ee = {};
          for (let Qe of ["hasBOM", "css", "file", "id"]) null != this[Qe] && (ee[Qe] = this[Qe]);
          return this.map && (ee.map = {
            ...this.map
          }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
        }
        get from() {
          return this.file || this.id
        }
      }
      return JQ = Ae, Ae.default = Ae, ne && ne.registerInput && ne.registerInput(Ae), JQ
    }

    function Tj() {
      if (yQ) return CQ;
      yQ = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Qe
      } = PQ, {
        dirname: je,
        relative: le,
        resolve: Me,
        sep: ae
      } = PQ, {
        pathToFileURL: Re
      } = PQ, ne = Lj(), Ye = Boolean(ee && Qe), re = Boolean(je && Me && le && ae);
      return CQ = class {
        constructor(ee, Qe, je, le) {
          this.stringify = ee, this.mapOpts = je.map || {}, this.root = Qe, this.opts = je, this.css = le, this.originalCSS = le, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ee;
          ee = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Qe = "\n";
          this.css.includes("\r\n") && (Qe = "\r\n"), this.css += Qe + "/*# sourceMappingURL=" + ee + " */"
        }
        applyPrevMaps() {
          for (let Qe of this.previous()) {
            let le, Me = this.toUrl(this.path(Qe.file)),
              ae = Qe.root || je(Qe.file);
            !1 === this.mapOpts.sourcesContent ? (le = new ee(Qe.text), le.sourcesContent && (le.sourcesContent = null)) : le = Qe.consumer(), this.map.applySourceMap(le, Me, this.toUrl(this.path(ae)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ee;
              for (let Qe = this.root.nodes.length - 1; Qe >= 0; Qe--) ee = this.root.nodes[Qe], "comment" === ee.type && 0 === ee.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Qe)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), re && Ye && this.isMap()) return this.generateMap();
          {
            let ee = "";
            return this.stringify(this.root, (Qe => {
              ee += Qe
            })), [ee]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ee = this.previous()[0].consumer();
            ee.file = this.outputFile(), this.map = Qe.fromSourceMap(ee, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Qe({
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
          this.css = "", this.map = new Qe({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ee, je, le = 1,
            Me = 1,
            ae = "<no source>",
            Re = {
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
          this.stringify(this.root, ((Qe, ne, Ye) => {
            if (this.css += Qe, ne && "end" !== Ye && (Re.generated.line = le, Re.generated.column = Me - 1, ne.source && ne.source.start ? (Re.source = this.sourcePath(ne), Re.original.line = ne.source.start.line, Re.original.column = ne.source.start.column - 1, this.map.addMapping(Re)) : (Re.source = ae, Re.original.line = 1, Re.original.column = 0, this.map.addMapping(Re))), ee = Qe.match(/\n/g), ee ? (le += ee.length, je = Qe.lastIndexOf("\n"), Me = Qe.length - je) : Me += Qe.length, ne && "start" !== Ye) {
              let ee = ne.parent || {
                raws: {}
              };
              ("decl" === ne.type || "atrule" === ne.type && !ne.nodes) && ne === ee.last && !ee.raws.semicolon || (ne.source && ne.source.end ? (Re.source = this.sourcePath(ne), Re.original.line = ne.source.end.line, Re.original.column = ne.source.end.column - 1, Re.generated.line = le, Re.generated.column = Me - 2, this.map.addMapping(Re)) : (Re.source = ae, Re.original.line = 1, Re.original.column = 0, Re.generated.line = le, Re.generated.column = Me - 1, this.map.addMapping(Re)))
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
          let Qe = this.memoizedPaths.get(ee);
          if (Qe) return Qe;
          let ae = this.opts.to ? je(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ae = je(Me(ae, this.mapOpts.annotation)));
          let Re = le(ae, ee);
          return this.memoizedPaths.set(ee, Re), Re
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ee => {
              if (ee.source && ee.source.input.map) {
                let Qe = ee.source.input.map;
                this.previousMaps.includes(Qe) || this.previousMaps.push(Qe)
              }
            }));
            else {
              let ee = new ne(this.originalCSS, this.opts);
              ee.map && this.previousMaps.push(ee.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ee = {};
          if (this.root) this.root.walk((Qe => {
            if (Qe.source) {
              let je = Qe.source.input.from;
              if (je && !ee[je]) {
                ee[je] = !0;
                let le = this.usesFileUrls ? this.toFileUrl(je) : this.toUrl(this.path(je));
                this.map.setSourceContent(le, Qe.source.input.css)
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
          let Qe = this.memoizedFileURLs.get(ee);
          if (Qe) return Qe;
          if (Re) {
            let Qe = Re(ee).toString();
            return this.memoizedFileURLs.set(ee, Qe), Qe
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ee) {
          let Qe = this.memoizedURLs.get(ee);
          if (Qe) return Qe;
          "\\" === ae && (ee = ee.replace(/\\/g, "/"));
          let je = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ee, je), je
        }
      }
    }

    function Uj() {
      if (HQ) return IQ;
      HQ = 1;
      let ee = gj();
      class Qe extends ee {
        constructor(ee) {
          super(ee), this.type = "comment"
        }
      }
      return IQ = Qe, Qe.default = Qe, IQ
    }

    function qj() {
      if (bQ) return sQ;
      bQ = 1;
      let ee, Qe, je, le, {
          isClean: Me,
          my: ae
        } = hj(),
        Re = tj(),
        ne = Uj(),
        Ye = gj();

      function re(ee) {
        return ee.map((ee => (ee.nodes && (ee.nodes = re(ee.nodes)), delete ee.source, ee)))
      }

      function oe(ee) {
        if (ee[Me] = !1, ee.proxyOf.nodes)
          for (let Qe of ee.proxyOf.nodes) oe(Qe)
      }
      class Ke extends Ye {
        append() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          for (let le of Qe) {
            let ee = this.normalize(le, this.last);
            for (let Qe of ee) this.proxyOf.nodes.push(Qe)
          }
          return this.markDirty(), this
        }
        cleanRaws(ee) {
          if (super.cleanRaws(ee), this.nodes)
            for (let Qe of this.nodes) Qe.cleanRaws(ee)
        }
        each(ee) {
          if (!this.proxyOf.nodes) return;
          let Qe, je, le = this.getIterator();
          for (; this.indexes[le] < this.proxyOf.nodes.length && (Qe = this.indexes[le], je = ee(this.proxyOf.nodes[Qe], Qe), !1 !== je);) this.indexes[le] += 1;
          return delete this.indexes[le], je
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
            get: (ee, Qe) => "proxyOf" === Qe ? ee : ee[Qe] ? "each" === Qe || "string" === typeof Qe && Qe.startsWith("walk") ? function() {
              for (var je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
              return ee[Qe](...le.map((ee => "function" === typeof ee ? (Qe, je) => ee(Qe.toProxy(), je) : ee)))
            } : "every" === Qe || "some" === Qe ? je => ee[Qe]((function(ee) {
              for (var Qe = arguments.length, le = new Array(Qe > 1 ? Qe - 1 : 0), Me = 1; Me < Qe; Me++) le[Me - 1] = arguments[Me];
              return je(ee.toProxy(), ...le)
            })) : "root" === Qe ? () => ee.root().toProxy() : "nodes" === Qe ? ee.nodes.map((ee => ee.toProxy())) : "first" === Qe || "last" === Qe ? ee[Qe].toProxy() : ee[Qe] : ee[Qe],
            set: (ee, Qe, je) => (ee[Qe] === je || (ee[Qe] = je, "name" !== Qe && "params" !== Qe && "selector" !== Qe || ee.markDirty()), !0)
          }
        }
        index(ee) {
          return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
        }
        insertAfter(ee, Qe) {
          let je, le = this.index(ee),
            Me = this.normalize(Qe, this.proxyOf.nodes[le]).reverse();
          le = this.index(ee);
          for (let ae of Me) this.proxyOf.nodes.splice(le + 1, 0, ae);
          for (let ae in this.indexes) je = this.indexes[ae], le < je && (this.indexes[ae] = je + Me.length);
          return this.markDirty(), this
        }
        insertBefore(ee, Qe) {
          let je, le = this.index(ee),
            Me = 0 === le && "prepend",
            ae = this.normalize(Qe, this.proxyOf.nodes[le], Me).reverse();
          le = this.index(ee);
          for (let Re of ae) this.proxyOf.nodes.splice(le, 0, Re);
          for (let Re in this.indexes) je = this.indexes[Re], le <= je && (this.indexes[Re] = je + ae.length);
          return this.markDirty(), this
        }
        normalize(le, Ye) {
          if ("string" === typeof le) le = re(ee(le).nodes);
          else if ("undefined" === typeof le) le = [];
          else if (Array.isArray(le)) {
            le = le.slice(0);
            for (let ee of le) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if ("root" === le.type && "document" !== this.type) {
            le = le.nodes.slice(0);
            for (let ee of le) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if (le.type) le = [le];
          else if (le.prop) {
            if ("undefined" === typeof le.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof le.value && (le.value = String(le.value)), le = [new Re(le)]
          } else if (le.selector) le = [new Qe(le)];
          else if (le.name) le = [new je(le)];
          else {
            if (!le.text) throw new Error("Unknown node type in node creation");
            le = [new ne(le)]
          }
          return le.map((ee => (ee[ae] || Ke.rebuild(ee), (ee = ee.proxyOf).parent && ee.parent.removeChild(ee), ee[Me] && oe(ee), "undefined" === typeof ee.raws.before && Ye && "undefined" !== typeof Ye.raws.before && (ee.raws.before = Ye.raws.before.replace(/\S/g, "")), ee.parent = this.proxyOf, ee)))
        }
        prepend() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          Qe = Qe.reverse();
          for (let le of Qe) {
            let ee = this.normalize(le, this.first, "prepend").reverse();
            for (let Qe of ee) this.proxyOf.nodes.unshift(Qe);
            for (let Qe in this.indexes) this.indexes[Qe] = this.indexes[Qe] + ee.length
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
          let Qe;
          ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
          for (let je in this.indexes) Qe = this.indexes[je], Qe >= ee && (this.indexes[je] = Qe - 1);
          return this.markDirty(), this
        }
        replaceValues(ee, Qe, je) {
          return je || (je = Qe, Qe = {}), this.walkDecls((le => {
            Qe.props && !Qe.props.includes(le.prop) || Qe.fast && !le.value.includes(Qe.fast) || (le.value = le.value.replace(ee, je))
          })), this.markDirty(), this
        }
        some(ee) {
          return this.nodes.some(ee)
        }
        walk(ee) {
          return this.each(((Qe, je) => {
            let le;
            try {
              le = ee(Qe, je)
            } catch (Me) {
              throw Qe.addToError(Me)
            }
            return !1 !== le && Qe.walk && (le = Qe.walk(ee)), le
          }))
        }
        walkAtRules(ee, Qe) {
          return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
            if ("atrule" === je.type && ee.test(je.name)) return Qe(je, le)
          })) : this.walk(((je, le) => {
            if ("atrule" === je.type && je.name === ee) return Qe(je, le)
          })) : (Qe = ee, this.walk(((ee, je) => {
            if ("atrule" === ee.type) return Qe(ee, je)
          })))
        }
        walkComments(ee) {
          return this.walk(((Qe, je) => {
            if ("comment" === Qe.type) return ee(Qe, je)
          }))
        }
        walkDecls(ee, Qe) {
          return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
            if ("decl" === je.type && ee.test(je.prop)) return Qe(je, le)
          })) : this.walk(((je, le) => {
            if ("decl" === je.type && je.prop === ee) return Qe(je, le)
          })) : (Qe = ee, this.walk(((ee, je) => {
            if ("decl" === ee.type) return Qe(ee, je)
          })))
        }
        walkRules(ee, Qe) {
          return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
            if ("rule" === je.type && ee.test(je.selector)) return Qe(je, le)
          })) : this.walk(((je, le) => {
            if ("rule" === je.type && je.selector === ee) return Qe(je, le)
          })) : (Qe = ee, this.walk(((ee, je) => {
            if ("rule" === ee.type) return Qe(ee, je)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ke.registerParse = Qe => {
        ee = Qe
      }, Ke.registerRule = ee => {
        Qe = ee
      }, Ke.registerAtRule = ee => {
        je = ee
      }, Ke.registerRoot = ee => {
        le = ee
      }, sQ = Ke, Ke.default = Ke, Ke.rebuild = ee => {
        "atrule" === ee.type ? Object.setPrototypeOf(ee, je.prototype) : "rule" === ee.type ? Object.setPrototypeOf(ee, Qe.prototype) : "decl" === ee.type ? Object.setPrototypeOf(ee, Re.prototype) : "comment" === ee.type ? Object.setPrototypeOf(ee, ne.prototype) : "root" === ee.type && Object.setPrototypeOf(ee, le.prototype), ee[ae] = !0, ee.nodes && ee.nodes.forEach((ee => {
          Ke.rebuild(ee)
        }))
      }, sQ
    }

    function Jj() {
      if (kQ) return dQ;
      kQ = 1;
      let ee, Qe, je = qj();
      class le extends je {
        constructor(ee) {
          super({
            type: "document",
            ...ee
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Qe, this, je).stringify()
        }
      }
      return le.registerLazyResult = Qe => {
        ee = Qe
      }, le.registerProcessor = ee => {
        Qe = ee
      }, dQ = le, le.default = le, dQ
    }

    function Wj() {
      if (XQ) return OQ;
      XQ = 1;
      let ee = {};
      return OQ = function(Qe) {
        ee[Qe] || (ee[Qe] = !0, "undefined" !== typeof console && console.warn && console.warn(Qe))
      }
    }

    function Cj() {
      if (EQ) return xQ;
      EQ = 1;
      class ee {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ee, Qe.node && Qe.node.source) {
            let ee = Qe.node.rangeBy(Qe);
            this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
          }
          for (let je in Qe) this[je] = Qe[je]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return xQ = ee, ee.default = ee, xQ
    }

    function yj() {
      if (uQ) return VQ;
      uQ = 1;
      let ee = Cj();
      class Qe {
        constructor(ee, Qe, je) {
          this.processor = ee, this.messages = [], this.root = Qe, this.opts = je, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          je.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (je.plugin = this.lastPlugin.postcssPlugin);
          let le = new ee(Qe, je);
          return this.messages.push(le), le
        }
        warnings() {
          return this.messages.filter((ee => "warning" === ee.type))
        }
        get content() {
          return this.css
        }
      }
      return VQ = Qe, Qe.default = Qe, VQ
    }

    function Ij() {
      if (Qj) return ej;
      Qj = 1;
      let ee = qj();
      class Qe extends ee {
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
      return ej = Qe, Qe.default = Qe, ee.registerAtRule(Qe), ej
    }

    function Hj() {
      if (lj) return jj;
      lj = 1;
      let ee, Qe, je = qj();
      class le extends je {
        constructor(ee) {
          super(ee), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ee, Qe, je) {
          let le = super.normalize(ee);
          if (Qe)
            if ("prepend" === je) this.nodes.length > 1 ? Qe.raws.before = this.nodes[1].raws.before : delete Qe.raws.before;
            else if (this.first !== Qe)
            for (let Me of le) Me.raws.before = Qe.raws.before;
          return le
        }
        removeChild(ee, Qe) {
          let je = this.index(ee);
          return !Qe && 0 === je && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[je].raws.before), super.removeChild(ee)
        }
        toResult() {
          let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Qe, this, je).stringify()
        }
      }
      return le.registerLazyResult = Qe => {
        ee = Qe
      }, le.registerProcessor = ee => {
        Qe = ee
      }, jj = le, le.default = le, je.registerRoot(le), jj
    }

    function sj() {
      if (aj) return Mj;
      aj = 1;
      let ee = {
        comma: Qe => ee.split(Qe, [","], !0),
        space: Qe => ee.split(Qe, [" ", "\n", "\t"]),
        split(ee, Qe, je) {
          let le = [],
            Me = "",
            ae = !1,
            Re = 0,
            ne = !1,
            Ye = "",
            re = !1;
          for (let oe of ee) re ? re = !1 : "\\" === oe ? re = !0 : ne ? oe === Ye && (ne = !1) : '"' === oe || "'" === oe ? (ne = !0, Ye = oe) : "(" === oe ? Re += 1 : ")" === oe ? Re > 0 && (Re -= 1) : 0 === Re && Qe.includes(oe) && (ae = !0), ae ? ("" !== Me && le.push(Me.trim()), Me = "", ae = !1) : Me += oe;
          return (je || "" !== Me) && le.push(Me.trim()), le
        }
      };
      return Mj = ee, ee.default = ee, Mj
    }

    function bj() {
      if (nj) return Rj;
      nj = 1;
      let ee = qj(),
        Qe = sj();
      class je extends ee {
        constructor(ee) {
          super(ee), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Qe.comma(this.selector)
        }
        set selectors(ee) {
          let Qe = this.selector ? this.selector.match(/,\s*/) : null,
            je = Qe ? Qe[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ee.join(je)
        }
      }
      return Rj = je, je.default = je, ee.registerRule(je), Rj
    }

    function dj() {
      if (rj) return Yj;
      rj = 1;
      let ee = tj(),
        Qe = function() {
          if (DQ) return ZQ;
          DQ = 1;
          const ee = "'".charCodeAt(0),
            Qe = '"'.charCodeAt(0),
            je = "\\".charCodeAt(0),
            le = "/".charCodeAt(0),
            Me = "\n".charCodeAt(0),
            ae = " ".charCodeAt(0),
            Re = "\f".charCodeAt(0),
            ne = "\t".charCodeAt(0),
            Ye = "\r".charCodeAt(0),
            re = "[".charCodeAt(0),
            oe = "]".charCodeAt(0),
            Ke = "(".charCodeAt(0),
            ie = ")".charCodeAt(0),
            Ae = "{".charCodeAt(0),
            we = "}".charCodeAt(0),
            fe = ";".charCodeAt(0),
            Ne = "*".charCodeAt(0),
            Pe = ":".charCodeAt(0),
            me = "@".charCodeAt(0),
            pe = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ce = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ve = /.[\r\n"'(/\\]/,
            Se = /[\da-f]/i;
          return ZQ = function(he) {
            let Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              We = he.css.valueOf(),
              Ce = Je.ignoreErrors,
              ye = We.length,
              Ie = 0,
              He = [],
              se = [];

            function be(ee) {
              throw he.error("Unclosed " + ee, Ie)
            }
            return {
              back: function(ee) {
                se.push(ee)
              },
              endOfFile: function() {
                return 0 === se.length && Ie >= ye
              },
              nextToken: function(he) {
                if (se.length) return se.pop();
                if (Ie >= ye) return;
                let Je = !!he && he.ignoreUnclosed;
                switch (Ge = We.charCodeAt(Ie), Ge) {
                  case Me:
                  case ae:
                  case ne:
                  case Ye:
                  case Re:
                    Fe = Ie;
                    do {
                      Fe += 1, Ge = We.charCodeAt(Fe)
                    } while (Ge === ae || Ge === Me || Ge === ne || Ge === Ye || Ge === Re);
                    qe = ["space", We.slice(Ie, Fe)], Ie = Fe - 1;
                    break;
                  case re:
                  case oe:
                  case Ae:
                  case we:
                  case Pe:
                  case fe:
                  case ie: {
                    let ee = String.fromCharCode(Ge);
                    qe = [ee, ee, Ie];
                    break
                  }
                  case Ke:
                    if (Te = He.length ? He.pop()[1] : "", Ue = We.charCodeAt(Ie + 1), "url" === Te && Ue !== ee && Ue !== Qe && Ue !== ae && Ue !== Me && Ue !== ne && Ue !== Re && Ue !== Ye) {
                      Fe = Ie;
                      do {
                        if (ze = !1, Fe = We.indexOf(")", Fe + 1), -1 === Fe) {
                          if (Ce || Je) {
                            Fe = Ie;
                            break
                          }
                          be("bracket")
                        }
                        for (Le = Fe; We.charCodeAt(Le - 1) === je;) Le -= 1, ze = !ze
                      } while (ze);
                      qe = ["brackets", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe
                    } else Fe = We.indexOf(")", Ie + 1), te = We.slice(Ie, Fe + 1), -1 === Fe || ve.test(te) ? qe = ["(", "(", Ie] : (qe = ["brackets", te, Ie, Fe], Ie = Fe);
                    break;
                  case ee:
                  case Qe:
                    ge = Ge === ee ? "'" : '"', Fe = Ie;
                    do {
                      if (ze = !1, Fe = We.indexOf(ge, Fe + 1), -1 === Fe) {
                        if (Ce || Je) {
                          Fe = Ie + 1;
                          break
                        }
                        be("string")
                      }
                      for (Le = Fe; We.charCodeAt(Le - 1) === je;) Le -= 1, ze = !ze
                    } while (ze);
                    qe = ["string", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe;
                    break;
                  case me:
                    pe.lastIndex = Ie + 1, pe.test(We), Fe = 0 === pe.lastIndex ? We.length - 1 : pe.lastIndex - 2, qe = ["at-word", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe;
                    break;
                  case je:
                    for (Fe = Ie, Be = !0; We.charCodeAt(Fe + 1) === je;) Fe += 1, Be = !Be;
                    if (Ge = We.charCodeAt(Fe + 1), Be && Ge !== le && Ge !== ae && Ge !== Me && Ge !== ne && Ge !== Ye && Ge !== Re && (Fe += 1, Se.test(We.charAt(Fe)))) {
                      for (; Se.test(We.charAt(Fe + 1));) Fe += 1;
                      We.charCodeAt(Fe + 1) === ae && (Fe += 1)
                    }
                    qe = ["word", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe;
                    break;
                  default:
                    Ge === le && We.charCodeAt(Ie + 1) === Ne ? (Fe = We.indexOf("*/", Ie + 2) + 1, 0 === Fe && (Ce || Je ? Fe = We.length : be("comment")), qe = ["comment", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe) : (ce.lastIndex = Ie + 1, ce.test(We), Fe = 0 === ce.lastIndex ? We.length - 1 : ce.lastIndex - 2, qe = ["word", We.slice(Ie, Fe + 1), Ie, Fe], He.push(qe), Ie = Fe)
                }
                return Ie++, qe
              },
              position: function() {
                return Ie
              }
            }
          }, ZQ
        }(),
        je = Uj(),
        le = Ij(),
        Me = Hj(),
        ae = bj();
      const Re = {
        empty: !0,
        space: !0
      };
      return Yj = class {
        constructor(ee) {
          this.input = ee, this.root = new Me, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ee,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ee) {
          let Qe, je, Me, ae = new le;
          ae.name = ee[1].slice(1), "" === ae.name && this.unnamedAtrule(ae, ee), this.init(ae, ee[2]);
          let Re = !1,
            ne = !1,
            Ye = [],
            re = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Qe = (ee = this.tokenizer.nextToken())[0], "(" === Qe || "[" === Qe ? re.push("(" === Qe ? ")" : "]") : "{" === Qe && re.length > 0 ? re.push("}") : Qe === re[re.length - 1] && re.pop(), 0 === re.length) {
              if (";" === Qe) {
                ae.source.end = this.nG(ee[2]), ae.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Qe) {
                ne = !0;
                break
              }
              if ("}" === Qe) {
                if (Ye.length > 0) {
                  for (Me = Ye.length - 1, je = Ye[Me]; je && "space" === je[0];) je = Ye[--Me];
                  je && (ae.source.end = this.nG(je[3] || je[2]), ae.source.end.offset++)
                }
                this.end(ee);
                break
              }
              Ye.push(ee)
            } else Ye.push(ee);
            if (this.tokenizer.endOfFile()) {
              Re = !0;
              break
            }
          }
          ae.raws.between = this.spacesAndCommentsFromEnd(Ye), Ye.length ? (ae.raws.afterName = this.spacesAndCommentsFromStart(Ye), this.raw(ae, "params", Ye), Re && (ee = Ye[Ye.length - 1], ae.source.end = this.nG(ee[3] || ee[2]), ae.source.end.offset++, this.spaces = ae.raws.between, ae.raws.between = "")) : (ae.raws.afterName = "", ae.params = ""), ne && (ae.nodes = [], this.current = ae)
        }
        checkMissedSemicolon(ee) {
          let Qe = this.colon(ee);
          if (!1 === Qe) return;
          let je, le = 0;
          for (let Me = Qe - 1; Me >= 0 && (je = ee[Me], "space" === je[0] || (le += 1, 2 !== le)); Me--);
          throw this.input.error("Missed semicolon", "word" === je[0] ? je[3] + 1 : je[2])
        }
        colon(ee) {
          let Qe, je, le, Me = 0;
          for (let [ae, Re] of ee.entries()) {
            if (Qe = Re, je = Qe[0], "(" === je && (Me += 1), ")" === je && (Me -= 1), 0 === Me && ":" === je) {
              if (le) {
                if ("word" === le[0] && "progid" === le[1]) continue;
                return ae
              }
              this.doubleColon(Qe)
            }
            le = Qe
          }
          return !1
        }
        comment(ee) {
          let Qe = new je;
          this.init(Qe, ee[2]), Qe.source.end = this.nG(ee[3] || ee[2]), Qe.source.end.offset++;
          let le = ee[1].slice(2, -2);
          if (/^\s*$/.test(le)) Qe.text = "", Qe.raws.left = le, Qe.raws.right = "";
          else {
            let ee = le.match(/^(\s*)([^]*\S)(\s*)$/);
            Qe.text = ee[2], Qe.raws.left = ee[1], Qe.raws.right = ee[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Qe(this.input)
        }
        decl(Qe, je) {
          let le = new ee;
          this.init(le, Qe[0][2]);
          let Me, ae = Qe[Qe.length - 1];
          for (";" === ae[0] && (this.semicolon = !0, Qe.pop()), le.source.end = this.nG(ae[3] || ae[2] || function(ee) {
              for (let Qe = ee.length - 1; Qe >= 0; Qe--) {
                let je = ee[Qe],
                  le = je[3] || je[2];
                if (le) return le
              }
            }(Qe)), le.source.end.offset++;
            "word" !== Qe[0][0];) 1 === Qe.length && this.unknownWord(Qe), le.raws.before += Qe.shift()[1];
          for (le.source.start = this.nG(Qe[0][2]), le.prop = ""; Qe.length;) {
            let ee = Qe[0][0];
            if (":" === ee || "space" === ee || "comment" === ee) break;
            le.prop += Qe.shift()[1]
          }
          for (le.raws.between = ""; Qe.length;) {
            if (Me = Qe.shift(), ":" === Me[0]) {
              le.raws.between += Me[1];
              break
            }
            "word" === Me[0] && /\w/.test(Me[1]) && this.unknownWord([Me]), le.raws.between += Me[1]
          }
          "_" !== le.prop[0] && "*" !== le.prop[0] || (le.raws.before += le.prop[0], le.prop = le.prop.slice(1));
          let Re, ne = [];
          for (; Qe.length && (Re = Qe[0][0], "space" === Re || "comment" === Re);) ne.push(Qe.shift());
          this.precheckMissedSemicolon(Qe);
          for (let ee = Qe.length - 1; ee >= 0; ee--) {
            if (Me = Qe[ee], "!important" === Me[1].toLowerCase()) {
              le.important = !0;
              let je = this.stringFrom(Qe, ee);
              je = this.spacesFromEnd(Qe) + je, " !important" !== je && (le.raws.important = je);
              break
            }
            if ("important" === Me[1].toLowerCase()) {
              let je = Qe.slice(0),
                Me = "";
              for (let Qe = ee; Qe > 0; Qe--) {
                let ee = je[Qe][0];
                if (0 === Me.trim().indexOf("!") && "space" !== ee) break;
                Me = je.pop()[1] + Me
              }
              0 === Me.trim().indexOf("!") && (le.important = !0, le.raws.important = Me, Qe = je)
            }
            if ("space" !== Me[0] && "comment" !== Me[0]) break
          }
          Qe.some((ee => "space" !== ee[0] && "comment" !== ee[0])) && (le.raws.between += ne.map((ee => ee[1])).join(""), ne = []), this.raw(le, "value", ne.concat(Qe), je), le.value.includes(":") && !je && this.checkMissedSemicolon(Qe)
        }
        doubleColon(ee) {
          throw this.input.error("Double colon", {
            offset: ee[2]
          }, {
            offset: ee[2] + ee[1].length
          })
        }
        emptyRule(ee) {
          let Qe = new ae;
          this.init(Qe, ee[2]), Qe.selector = "", Qe.raws.between = "", this.current = Qe
        }
        end(ee) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.nG(ee[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ee)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.nG(this.tokenizer.position())
        }
        freeSemicolon(ee) {
          if (this.spaces += ee[1], this.current.nodes) {
            let ee = this.current.nodes[this.current.nodes.length - 1];
            ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        nG(ee) {
          let Qe = this.input.fromOffset(ee);
          return {
            column: Qe.col,
            line: Qe.line,
            offset: ee
          }
        }
        init(ee, Qe) {
          this.current.push(ee), ee.source = {
            input: this.input,
            start: this.nG(Qe)
          }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
        }
        other(ee) {
          let Qe = !1,
            je = null,
            le = !1,
            Me = null,
            ae = [],
            Re = ee[1].startsWith("--"),
            ne = [],
            Ye = ee;
          for (; Ye;) {
            if (je = Ye[0], ne.push(Ye), "(" === je || "[" === je) Me || (Me = Ye), ae.push("(" === je ? ")" : "]");
            else if (Re && le && "{" === je) Me || (Me = Ye), ae.push("}");
            else if (0 === ae.length) {
              if (";" === je) {
                if (le) return void this.decl(ne, Re);
                break
              }
              if ("{" === je) return void this.rule(ne);
              if ("}" === je) {
                this.tokenizer.back(ne.pop()), Qe = !0;
                break
              }
              ":" === je && (le = !0)
            } else je === ae[ae.length - 1] && (ae.pop(), 0 === ae.length && (Me = null));
            Ye = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Qe = !0), ae.length > 0 && this.unclosedBracket(Me), Qe && le) {
            if (!Re)
              for (; ne.length && (Ye = ne[ne.length - 1][0], "space" === Ye || "comment" === Ye);) this.tokenizer.back(ne.pop());
            this.decl(ne, Re)
          } else this.unknownWord(ne)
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
        raw(ee, Qe, je, le) {
          let Me, ae, ne, Ye, re = je.length,
            oe = "",
            Ke = !0;
          for (let ie = 0; ie < re; ie += 1) Me = je[ie], ae = Me[0], "space" !== ae || ie !== re - 1 || le ? "comment" === ae ? (Ye = je[ie - 1] ? je[ie - 1][0] : "empty", ne = je[ie + 1] ? je[ie + 1][0] : "empty", Re[Ye] || Re[ne] || "," === oe.slice(-1) ? Ke = !1 : oe += Me[1]) : oe += Me[1] : Ke = !1;
          if (!Ke) {
            let le = je.reduce(((ee, Qe) => ee + Qe[1]), "");
            ee.raws[Qe] = {
              raw: le,
              value: oe
            }
          }
          ee[Qe] = oe
        }
        rule(ee) {
          ee.pop();
          let Qe = new ae;
          this.init(Qe, ee[0][2]), Qe.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Qe, "selector", ee), this.current = Qe
        }
        spacesAndCommentsFromEnd(ee) {
          let Qe, je = "";
          for (; ee.length && (Qe = ee[ee.length - 1][0], "space" === Qe || "comment" === Qe);) je = ee.pop()[1] + je;
          return je
        }
        spacesAndCommentsFromStart(ee) {
          let Qe, je = "";
          for (; ee.length && (Qe = ee[0][0], "space" === Qe || "comment" === Qe);) je += ee.shift()[1];
          return je
        }
        spacesFromEnd(ee) {
          let Qe, je = "";
          for (; ee.length && (Qe = ee[ee.length - 1][0], "space" === Qe);) je = ee.pop()[1] + je;
          return je
        }
        stringFrom(ee, Qe) {
          let je = "";
          for (let le = Qe; le < ee.length; le++) je += ee[le][1];
          return ee.splice(Qe, ee.length - Qe), je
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
        unnamedAtrule(ee, Qe) {
          throw this.input.error("At-rule without name", {
            offset: Qe[2]
          }, {
            offset: Qe[2] + Qe[1].length
          })
        }
      }
    }

    function kj() {
      if (Kj) return oj;
      Kj = 1;
      let ee = qj(),
        Qe = dj(),
        je = Lj();

      function le(ee, le) {
        let Me = new je(ee, le),
          ae = new Qe(Me);
        try {
          ae.parse()
        } catch (Re) {
          throw Re
        }
        return ae.root
      }
      return oj = le, le.default = le, ee.registerParse(le), oj
    }

    function Oj() {
      if (Aj) return ij;
      Aj = 1;
      let {
        isClean: ee,
        my: Qe
      } = hj(), je = Tj(), le = Fj(), Me = qj(), ae = Jj(), Re = (Wj(), yj()), ne = kj(), Ye = Hj();
      const re = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        oe = {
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

      function ie(ee) {
        return "object" === typeof ee && "function" === typeof ee.then
      }

      function Ae(ee) {
        let Qe = !1,
          je = re[ee.type];
        return "decl" === ee.type ? Qe = ee.prop.toLowerCase() : "atrule" === ee.type && (Qe = ee.name.toLowerCase()), Qe && ee.append ? [je, je + "-" + Qe, 0, je + "Exit", je + "Exit-" + Qe] : Qe ? [je, je + "-" + Qe, je + "Exit", je + "Exit-" + Qe] : ee.append ? [je, 0, je + "Exit"] : [je, je + "Exit"]
      }

      function we(ee) {
        let Qe;
        return Qe = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : Ae(ee), {
          eventIndex: 0,
          events: Qe,
          iterator: 0,
          node: ee,
          visitorIndex: 0,
          visitors: []
        }
      }

      function fe(Qe) {
        return Qe[ee] = !1, Qe.nodes && Qe.nodes.forEach((ee => fe(ee))), Qe
      }
      let Ne = {};
      class Pe {
        constructor(ee, je, le) {
          let ae;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof je || null === je || "root" !== je.type && "document" !== je.type)
            if (je instanceof Pe || je instanceof Re) ae = fe(je.root), je.map && ("undefined" === typeof le.map && (le.map = {}), le.map.inline || (le.map.inline = !1), le.map.prev = je.map);
            else {
              let ee = ne;
              le.syntax && (ee = le.syntax.parse), le.parser && (ee = le.parser), ee.parse && (ee = ee.parse);
              try {
                ae = ee(je, le)
              } catch (Ye) {
                this.processed = !0, this.error = Ye
              }
              ae && !ae[Qe] && Me.rebuild(ae)
            }
          else ae = fe(je);
          this.result = new Re(ee, ae, le), this.helpers = {
            ...Ne,
            postcss: Ne,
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
        handleError(ee, Qe) {
          let je = this.result.lastPlugin;
          try {
            Qe && Qe.addToError(ee), this.error = ee, "CssSyntaxError" !== ee.name || ee.plugin ? je.postcssVersion : (ee.plugin = je.postcssPlugin, ee.setMessage())
          } catch (le) {
            console && console.error && console.error(le)
          }
          return ee
        }
        prepareVisitors() {
          this.listeners = {};
          let ee = (ee, Qe, je) => {
            this.listeners[Qe] || (this.listeners[Qe] = []), this.listeners[Qe].push([ee, je])
          };
          for (let Qe of this.plugins)
            if ("object" === typeof Qe)
              for (let je in Qe) {
                if (!oe[je] && /^[A-Z]/.test(je)) throw new Error(`Unknown event ${je} in ${Qe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ke[je])
                  if ("object" === typeof Qe[je])
                    for (let le in Qe[je]) ee(Qe, "*" === le ? je : je + "-" + le.toLowerCase(), Qe[je][le]);
                  else "function" === typeof Qe[je] && ee(Qe, je, Qe[je])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ee = 0; ee < this.plugins.length; ee++) {
            let je = this.plugins[ee],
              le = this.runOnRoot(je);
            if (ie(le)) try {
              await le
            } catch (Qe) {
              throw this.handleError(Qe)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qe = this.result.root;
            for (; !Qe[ee];) {
              Qe[ee] = !0;
              let le = [we(Qe)];
              for (; le.length > 0;) {
                let ee = this.visitTick(le);
                if (ie(ee)) try {
                  await ee
                } catch (je) {
                  let ee = le[le.length - 1].node;
                  throw this.handleError(je, ee)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ee, le] of this.listeners.OnceExit) {
                this.result.lastPlugin = ee;
                try {
                  if ("document" === Qe.type) {
                    let ee = Qe.nodes.map((ee => le(ee, this.helpers)));
                    await Promise.all(ee)
                  } else await le(Qe, this.helpers)
                } catch (je) {
                  throw this.handleError(je)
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
                let Qe = this.result.root.nodes.map((Qe => ee.Once(Qe, this.helpers)));
                return ie(Qe[0]) ? Promise.all(Qe) : Qe
              }
              return ee.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ee) return ee(this.result.root, this.result)
          } catch (Qe) {
            throw this.handleError(Qe)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ee = this.result.opts,
            Qe = le;
          ee.syntax && (Qe = ee.syntax.stringify), ee.stringifier && (Qe = ee.stringifier), Qe.stringify && (Qe = Qe.stringify);
          let Me = new je(Qe, this.result.root, this.result.opts).generate();
          return this.result.css = Me[0], this.result.map = Me[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ee of this.plugins) {
            if (ie(this.runOnRoot(ee))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qe = this.result.root;
            for (; !Qe[ee];) Qe[ee] = !0, this.walkSync(Qe);
            if (this.listeners.OnceExit)
              if ("document" === Qe.type)
                for (let ee of Qe.nodes) this.visitSync(this.listeners.OnceExit, ee);
              else this.visitSync(this.listeners.OnceExit, Qe)
          }
          return this.result
        }
        then(ee, Qe) {
          return this.async().then(ee, Qe)
        }
        toString() {
          return this.css
        }
        visitSync(ee, Qe) {
          for (let [le, Me] of ee) {
            let ee;
            this.result.lastPlugin = le;
            try {
              ee = Me(Qe, this.helpers)
            } catch (je) {
              throw this.handleError(je, Qe.proxyOf)
            }
            if ("root" !== Qe.type && "document" !== Qe.type && !Qe.parent) return !0;
            if (ie(ee)) throw this.getAsyncError()
          }
        }
        visitTick(Qe) {
          let je = Qe[Qe.length - 1],
            {
              node: le,
              visitors: Me
            } = je;
          if ("root" !== le.type && "document" !== le.type && !le.parent) return void Qe.pop();
          if (Me.length > 0 && je.visitorIndex < Me.length) {
            let [ee, Qe] = Me[je.visitorIndex];
            je.visitorIndex += 1, je.visitorIndex === Me.length && (je.visitors = [], je.visitorIndex = 0), this.result.lastPlugin = ee;
            try {
              return Qe(le.toProxy(), this.helpers)
            } catch (Re) {
              throw this.handleError(Re, le)
            }
          }
          if (0 !== je.iterator) {
            let Me, ae = je.iterator;
            for (; Me = le.nodes[le.indexes[ae]];)
              if (le.indexes[ae] += 1, !Me[ee]) return Me[ee] = !0, void Qe.push(we(Me));
            je.iterator = 0, delete le.indexes[ae]
          }
          let ae = je.events;
          for (; je.eventIndex < ae.length;) {
            let Qe = ae[je.eventIndex];
            if (je.eventIndex += 1, 0 === Qe) return void(le.nodes && le.nodes.length && (le[ee] = !0, je.iterator = le.getIterator()));
            if (this.listeners[Qe]) return void(je.visitors = this.listeners[Qe])
          }
          Qe.pop()
        }
        walkSync(Qe) {
          Qe[ee] = !0;
          let je = Ae(Qe);
          for (let le of je)
            if (0 === le) Qe.nodes && Qe.each((Qe => {
              Qe[ee] || this.walkSync(Qe)
            }));
            else {
              let ee = this.listeners[le];
              if (ee && this.visitSync(ee, Qe.toProxy())) return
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
      return Pe.registerPostcss = ee => {
        Ne = ee
      }, ij = Pe, Pe.default = Pe, Ye.registerLazyResult(Pe), ae.registerLazyResult(Pe), ij
    }

    function Xj() {
      if (Pj) return Nj;
      Pj = 1;
      let ee = function() {
          if (fj) return wj;
          fj = 1;
          let ee = Tj(),
            Qe = Fj(),
            je = (Wj(), kj());
          const le = yj();
          class Me {
            constructor(je, Me, ae) {
              let Re;
              Me = Me.toString(), this.stringified = !1, this._processor = je, this._css = Me, this._opts = ae, this._map = void 0;
              let ne = Qe;
              this.result = new le(this._processor, Re, this._opts), this.result.css = Me;
              let Ye = this;
              Object.defineProperty(this.result, "root", {
                get: () => Ye.root
              });
              let re = new ee(ne, Re, this._opts, Me);
              if (re.isMap()) {
                let [ee, Qe] = re.generate();
                ee && (this.result.css = ee), Qe && (this.result.map = Qe)
              } else re.clearAnnotation(), this.result.css = re.css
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
            then(ee, Qe) {
              return this.async().then(ee, Qe)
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
              let ee, Qe = je;
              try {
                ee = Qe(this._css, this._opts)
              } catch (le) {
                this.error = le
              }
              if (this.error) throw this.error;
              return this._root = ee, ee
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return wj = Me, Me.default = Me, wj
        }(),
        Qe = Oj(),
        je = Jj(),
        le = Hj();
      class Me {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ee)
        }
        normalize(ee) {
          let Qe = [];
          for (let je of ee)
            if (!0 === je.postcss ? je = je() : je.postcss && (je = je.postcss), "object" === typeof je && Array.isArray(je.plugins)) Qe = Qe.concat(je.plugins);
            else if ("object" === typeof je && je.postcssPlugin) Qe.push(je);
          else if ("function" === typeof je) Qe.push(je);
          else {
            if ("object" !== typeof je || !je.parse && !je.stringify) throw new Error(je + " is not a PostCSS plugin")
          }
          return Qe
        }
        process(je) {
          let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || le.parser || le.stringifier || le.syntax ? new Qe(this, je, le) : new ee(this, je, le)
        }
        use(ee) {
          return this.plugins = this.plugins.concat(this.normalize([ee])), this
        }
      }
      return Nj = Me, Me.default = Me, le.registerProcessor(Me), je.registerProcessor(Me), Nj
    }
    const xj = iQ(function() {
      if (vj) return cj;
      vj = 1;
      let ee = cQ(),
        Qe = tj(),
        je = Oj(),
        le = qj(),
        Me = Xj(),
        ae = Fj(),
        Re = function() {
          if (pj) return mj;
          pj = 1;
          let ee = tj(),
            Qe = zj(),
            je = Uj(),
            le = Ij(),
            Me = Lj(),
            ae = Hj(),
            Re = bj();

          function ne(Ye, re) {
            if (Array.isArray(Ye)) return Ye.map((ee => ne(ee)));
            let {
              inputs: oe,
              ...Ke
            } = Ye;
            if (oe) {
              re = [];
              for (let ee of oe) {
                let je = {
                  ...ee,
                  __proto__: Me.prototype
                };
                je.map && (je.map = {
                  ...je.map,
                  __proto__: Qe.prototype
                }), re.push(je)
              }
            }
            if (Ke.nodes && (Ke.nodes = Ye.nodes.map((ee => ne(ee, re)))), Ke.source) {
              let {
                inputId: ee,
                ...Qe
              } = Ke.source;
              Ke.source = Qe, null != ee && (Ke.source.input = re[ee])
            }
            if ("root" === Ke.type) return new ae(Ke);
            if ("decl" === Ke.type) return new ee(Ke);
            if ("rule" === Ke.type) return new Re(Ke);
            if ("comment" === Ke.type) return new je(Ke);
            if ("atrule" === Ke.type) return new le(Ke);
            throw new Error("Unknown node type: " + Ye.type)
          }
          return mj = ne, ne.default = ne, mj
        }(),
        ne = Jj(),
        Ye = Cj(),
        re = Uj(),
        oe = Ij(),
        Ke = yj(),
        ie = Lj(),
        Ae = kj(),
        we = sj(),
        fe = bj(),
        Ne = Hj(),
        Pe = gj();

      function me() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return 1 === Qe.length && Array.isArray(Qe[0]) && (Qe = Qe[0]), new Me(Qe)
      }
      return me.plugin = function(ee, Qe) {
        let je, le = !1;

        function ae() {
          console && console.warn && !le && (le = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let je = Qe(...arguments);
          return je.postcssPlugin = ee, je.postcssVersion = (new Me).version, je
        }
        return Object.defineProperty(ae, "postcss", {
          get: () => (je || (je = ae()), je)
        }), ae.process = function(ee, Qe, je) {
          return me([ae(je)]).process(ee, Qe)
        }, ae
      }, me.stringify = ae, me.parse = Ae, me.fromJSON = Re, me.list = we, me.comment = ee => new re(ee), me.atRule = ee => new oe(ee), me.decl = ee => new Qe(ee), me.rule = ee => new fe(ee), me.root = ee => new Ne(ee), me.document = ee => new ne(ee), me.CssSyntaxError = ee, me.Declaration = Qe, me.lD = le, me.Processor = Me, me.Document = ne, me.Comment = re, me.Warning = Ye, me.AtRule = oe, me.Result = Ke, me.Input = ie, me.Rule = fe, me.Root = Ne, me.Node = Pe, je.registerPostcss(me), cj = me, me.default = me, cj
    }());
    xj.stringify, xj.fromJSON, xj.plugin, xj.parse, xj.list, xj.document, xj.comment, xj.atRule, xj.rule, xj.decl, xj.root, xj.CssSyntaxError, xj.Declaration, xj.lD, xj.Processor, xj.Document, xj.Comment, xj.Warning, xj.AtRule, xj.Result, xj.Input, xj.Rule, xj.Root, xj.Node;
    const Ej = {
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

    function Vj(ee, Qe) {
      const je = null == Qe ? void 0 : Qe.stylesWithHoverClass.get(ee);
      if (je) return je;
      let le = ee;
      try {
        le = xj([oQ, KQ]).process(ee).css
      } catch (Me) {
        console.warn("Failed to adapt css for replay", Me)
      }
      return null == Qe || Qe.stylesWithHoverClass.set(ee, le), le
    }

    function uj() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Zj = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Dj = new WeakSet;

    function el(ee) {
      if (ee.UNSAFE_allowUnprotectedRebuild) return;
      const Qe = ee.doc.defaultView;
      if (Qe && (!Dj.has(ee.doc) || ! function(ee) {
          if (!ee || "IFRAME" !== ee.tagName) return !1;
          if (!("sandbox" in ee)) return !1;
          const Qe = Array.from(ee.sandbox);
          return 1 === Qe.length && "allow-same-origin" === Qe[0]
        }(Qe.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ql(ee, Qe, je, le) {
      const {
        doc: Me,
        hackCss: ae,
        cache: Re
      } = le;
      ee.childNodes.length ? function(ee, Qe, je, le) {
        const Me = [];
        for (const oe of ee.childNodes) oe.type === Ye.Text && Me.push(oe);
        const ae = Qe.split("/* rr_split */");
        for (; ae.length > 1 && ae.length > Me.length;) ae.splice(-2, 2, ae.slice(-2).join(""));
        let Re = "";
        je && (Re = Vj(ae.join(""), le));
        let ne = 0,
          re = -1;
        for (let Ye = 0; Ye < Me.length && Ye !== ae.length; Ye++) {
          const ee = Me[Ye];
          let Qe = ae[Ye];
          const le = Ye < ae.length - 1 ? ae[Ye + 1] : null;
          if (je && le) {
            let ee = ne,
              je = le.length;
            je = Math.min(je, 30);
            let Me = !1;
            for (; je > 2; je--) {
              const Qe = le.substring(0, je),
                ae = Re.substring(ne).indexOf(Qe);
              if (Me = -1 !== ae, Me) {
                ee += ae;
                break
              }
            }
            Me || (ee += Qe.length), Qe = Re.substring(ne, ee), ne = ee
          } else je && (Qe = Re.substring(ne)); - 1 !== re && (Qe = Qe.substring(re)), le && (-1 !== re || Qe.endsWith("0p") && le.startsWith("x")) && (re = le.indexOf("}"), -1 !== re && (re += 1, Qe += le.substring(0, re))), ee.textContent = Qe
        }
      }(ee, je, ae, Re) : (ae && (je = Vj(je, Re)), Qe.appendChild(Me.createTextNode(je)))
    }

    function jl(ee, Qe) {
      var je;
      const {
        doc: le,
        hackCss: Me,
        cache: ae
      } = Qe;
      switch (ee.type) {
        case Ye.Document:
          return le.implementation.createDocument(null, "", null);
        case Ye.DocumentType:
          return le.implementation.createDocumentType(ee.name || "html", ee.publicId, ee.systemId);
        case Ye.Element: {
          const Me = function(ee) {
            let Qe = Ej[ee.tagName] ? Ej[ee.tagName] : ee.tagName;
            return "link" === Qe && ee.attributes._cssText && (Qe = "style"), Qe
          }(ee);
          let ae;
          ee.isSVG ? ae = le.createElementNS("http://www.w3.org/2000/svg", Me) : (ee.isCustom && (null == (je = le.defaultView) ? void 0 : je.customElements) && !le.defaultView.customElements.get(ee.tagName) && le.defaultView.customElements.define(ee.tagName, class extends le.defaultView.HTMLElement {}), ae = le.createElement(Me));
          const ne = {};
          for (const je in ee.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ee.attributes, je)) continue;
            let Ye = ee.attributes[je];
            if (("option" !== Me || "selected" !== je || !1 !== Ye) && null !== Ye)
              if (!0 === Ye && (Ye = ""), je.startsWith("rr_")) ne[je] = Ye;
              else {
                if ("string" !== typeof Ye);
                else {
                  if ("style" === Me && "_cssText" === je) {
                    Ql(ee, ae, Ye, Qe);
                    continue
                  }
                  if ("textarea" === Me && "value" === je) {
                    ae.appendChild(le.createTextNode(Ye)), ee.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ee.isSVG && "xlink:href" === je) ae.setAttributeNS("http://www.w3.org/1999/xlink", je, Ye.toString());
                  else if ("onload" === je || "onclick" === je || "onmouse" === je.substring(0, 7)) ae.setAttribute("_" + je, Ye.toString());
                  else {
                    if ("meta" === Me && "Content-Security-Policy" === ee.attributes["http-equiv"] && "content" === je) {
                      ae.setAttribute("csp-content", Ye.toString());
                      continue
                    }
                    "link" === Me && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === Me && "prefetch" === ee.attributes.rel && "string" === typeof ee.attributes.href && "js" === Te(ee.attributes.href) || ("img" === Me && ee.attributes.srcset && ee.attributes.rr_dataURL ? ae.setAttribute("rrweb-original-srcset", ee.attributes.srcset) : ae.setAttribute(je, Ye.toString()))
                  }
                } catch (Re) {}
              }
          }
          for (const Qe in ne) {
            const je = ne[Qe];
            if ("canvas" === Me && "rr_dataURL" === Qe) {
              const ee = le.createElement("img");
              ee.onload = () => {
                const Qe = ae.getContext("2d");
                Qe && Qe.drawImage(ee, 0, 0, ee.width, ee.height)
              }, ee.src = je.toString(), ae.RRNodeType && (ae.rr_dataURL = je.toString())
            } else if ("img" === Me && "rr_dataURL" === Qe) {
              const Qe = ae;
              Qe.currentSrc.startsWith("data:") || (Qe.setAttribute("rrweb-original-src", ee.attributes.src), Qe.src = je.toString())
            }
            if ("rr_width" === Qe) ae.style.setProperty("width", je.toString());
            else if ("rr_height" === Qe) ae.style.setProperty("height", je.toString());
            else if ("rr_mediaCurrentTime" === Qe && "number" === typeof je) ae.currentTime = je;
            else if ("rr_mediaState" === Qe) switch (je) {
              case "played":
                ae.play().catch((ee => console.warn("media playback error", ee)));
                break;
              case "paused":
                ae.pause()
            } else "rr_mediaPlaybackRate" === Qe && "number" === typeof je ? ae.playbackRate = je : "rr_mediaMuted" === Qe && "boolean" === typeof je ? ae.muted = je : "rr_mediaLoop" === Qe && "boolean" === typeof je ? ae.loop = je : "rr_mediaVolume" === Qe && "number" === typeof je ? ae.volume = je : "rr_open_mode" === Qe && ae.setAttribute("rr_open_mode", je)
          }
          if (ee.isShadowHost)
            if (ae.shadowRoot)
              for (; ae.shadowRoot.firstChild;) ae.shadowRoot.removeChild(ae.shadowRoot.firstChild);
            else ae.attachShadow({
              mode: "open"
            });
          return "input" !== Me && "textarea" !== Me || ae.setAttribute("autocomplete", "off"), ae
        }
        case Ye.Text:
          return ee.isStyle && Me ? le.createTextNode(Vj(ee.textContent, ae)) : le.createTextNode(ee.textContent);
        case Ye.CDATA:
          return le.createCDATASection(ee.textContent);
        case Ye.Comment:
          return le.createComment(ee.textContent);
        default:
          return null
      }
    }

    function ll(ee, Qe) {
      const {
        doc: je,
        mirror: le,
        skipChild: Me = !1,
        hackCss: ae = !0,
        afterAppend: Re,
        cache: ne
      } = Qe;
      if (le.has(ee.id)) {
        const Qe = le.wRe(ee.id),
          je = le.getMeta(Qe);
        if (oe = ee, (re = je) && oe && re.type === oe.type && (re.type === Ye.Document ? re.compatMode === oe.compatMode : re.type === Ye.DocumentType ? re.name === oe.name && re.publicId === oe.publicId && re.systemId === oe.systemId : re.type === Ye.Comment || re.type === Ye.Text || re.type === Ye.CDATA ? re.textContent === oe.textContent : re.type === Ye.Element && re.tagName === oe.tagName && JSON.stringify(re.attributes) === JSON.stringify(oe.attributes) && re.isSVG === oe.isSVG && re.needBlock === oe.needBlock)) return le.wRe(ee.id)
      }
      var re, oe;
      let Ke = jl(ee, {
        doc: je,
        hackCss: ae,
        cache: ne
      });
      if (!Ke) return null;
      if (ee.rootId && le.wRe(ee.rootId) !== je && le.replace(ee.rootId, je), ee.type === Ye.Document && (je.close(), je.open(), "BackCompat" === ee.compatMode && ee.childNodes && ee.childNodes[0].type !== Ye.DocumentType && (ee.childNodes[0].type === Ye.Element && "xmlns" in ee.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ee.childNodes[0].attributes.xmlns ? je.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : je.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Ke = je), le.add(Ke, ee), (ee.type === Ye.Document || ee.type === Ye.Element) && !Me)
        for (const ie of ee.childNodes) {
          const Qe = ll(ie, {
            doc: je,
            mirror: le,
            skipChild: !1,
            hackCss: ae,
            afterAppend: Re,
            cache: ne
          });
          if (Qe) {
            if (ie.isShadow && ce(Ke) && Ke.shadowRoot) Ke.shadowRoot.appendChild(Qe);
            else if (ee.type === Ye.Document && ie.type == Ye.Element) {
              const ee = Qe;
              let je = null;
              ee.childNodes.forEach((ee => {
                "BODY" === ee.nodeName && (je = ee)
              })), je ? (ee.removeChild(je), Ke.appendChild(Qe), ee.appendChild(je)) : Ke.appendChild(Qe)
            } else Ke.appendChild(Qe);
            Re && Re(Qe, ie.id)
          } else console.warn("Failed to rebuild", ie)
        }
      return Ke
    }

    function Ml(ee, Qe) {
      el(Qe);
      const {
        doc: je,
        onVisit: le,
        hackCss: Me = !0,
        afterAppend: ae,
        cache: Re,
        mirror: ne = new Fe
      } = Qe, re = ll(ee, {
        doc: je,
        mirror: ne,
        skipChild: !1,
        hackCss: Me,
        afterAppend: ae,
        cache: Re
      });
      return function(ee, Qe) {
        for (const le of ee.getIds()) ee.has(le) && (je = ee.wRe(le), Qe(je));
        var je
      }(ne, (ee => {
        le && le(ee),
          function(ee, Qe) {
            const je = Qe.getMeta(ee);
            if ((null == je ? void 0 : je.type) !== Ye.Element) return;
            const le = ee;
            for (const Me in je.attributes) {
              if (!Object.prototype.hasOwnProperty.call(je.attributes, Me) || !Me.startsWith("rr_")) continue;
              const ee = je.attributes[Me];
              "rr_scrollLeft" === Me && (le.scrollLeft = ee), "rr_scrollTop" === Me && (le.scrollTop = ee)
            }
          }(ee, ne)
      })), re
    }
    var al = Object.defineProperty,
      Rl = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? al(ee, Qe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: je
      }) : ee[Qe] = je)(ee, "symbol" !== typeof Qe ? Qe + "" : Qe, je),
      nl = Object.defineProperty,
      Yl = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? nl(ee, Qe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: je
      }) : ee[Qe] = je)(ee, "symbol" !== typeof Qe ? Qe + "" : Qe, je);
    Date.now().toString();
    let rl = class {
      constructor() {
        Yl(this, "idNodeMap", new Map), Yl(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Qe;
        if (!ee) return -1;
        return (null == (Qe = this.getMeta(ee)) ? void 0 : Qe.id) ?? -1
      }
      wRe(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Qe = this.getId(ee);
        this.idNodeMap.delete(Qe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Qe) {
        const je = Qe.id;
        this.idNodeMap.set(je, ee), this.nodeMetaMap.set(ee, Qe)
      }
      replace(ee, Qe) {
        const je = this.wRe(ee);
        if (je) {
          const ee = this.nodeMetaMap.get(je);
          ee && this.nodeMetaMap.set(Qe, ee)
        }
        this.idNodeMap.set(ee, Qe)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function ol(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }

    function Kl(ee) {
      if (ee.__esModule) return ee;
      var Qe = ee.default;
      if ("function" == typeof Qe) {
        var je = function ee() {
          return this instanceof ee ? Reflect.construct(Qe, arguments, this.constructor) : Qe.apply(this, arguments)
        };
        je.prototype = Qe.prototype
      } else je = {};
      return Object.defineProperty(je, "__esModule", {
        value: !0
      }), Object.keys(ee).forEach((function(Qe) {
        var le = Object.getOwnPropertyDescriptor(ee, Qe);
        Object.defineProperty(je, Qe, le.get ? le : {
          enumerable: !0,
          get: function() {
            return ee[Qe]
          }
        })
      })), je
    }
    var il, Al = {
      exports: {}
    };

    function wl() {
      if (il) return Al.exports;
      il = 1;
      var ee = String,
        Qe = function() {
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
      return Al.exports = Qe(), Al.exports.createColors = Qe, Al.exports
    }
    const fl = Kl(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Nl, Pl;

    function ml() {
      if (Pl) return Nl;
      Pl = 1;
      let ee = wl(),
        Qe = fl;
      class je extends Error {
        constructor(ee, Qe, le, Me, ae, Re) {
          super(ee), this.name = "CssSyntaxError", this.reason = ee, ae && (this.file = ae), Me && (this.source = Me), Re && (this.plugin = Re), "undefined" !== typeof Qe && "undefined" !== typeof le && ("number" === typeof Qe ? (this.line = Qe, this.column = le) : (this.line = Qe.line, this.column = Qe.column, this.endLine = le.line, this.endColumn = le.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, je)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(je) {
          if (!this.source) return "";
          let le = this.source;
          null == je && (je = ee.isColorSupported), Qe && je && (le = Qe(le));
          let Me, ae, Re = le.split(/\r?\n/),
            ne = Math.max(this.line - 3, 0),
            Ye = Math.min(this.line + 2, Re.length),
            re = String(Ye).length;
          if (je) {
            let {
              bold: Qe,
              gray: je,
              red: le
            } = ee.createColors(!0);
            Me = ee => Qe(le(ee)), ae = ee => je(ee)
          } else Me = ae = ee => ee;
          return Re.slice(ne, Ye).map(((ee, Qe) => {
            let je = ne + 1 + Qe,
              le = " " + (" " + je).slice(-re) + " | ";
            if (je === this.line) {
              let Qe = ae(le.replace(/\d/g, " ")) + ee.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Me(">") + ae(le) + ee + "\n " + Qe + Me("^")
            }
            return " " + ae(le) + ee
          })).join("\n")
        }
        toString() {
          let ee = this.showSourceCode();
          return ee && (ee = "\n\n" + ee + "\n"), this.name + ": " + this.message + ee
        }
      }
      return Nl = je, je.default = je, Nl
    }
    var pl, cl, vl, Sl, hl, Gl, Fl, gl, tl, Bl, zl, Ll, Tl, Ul, ql, Jl, Wl, Cl, yl, Il, Hl, sl, bl, dl, kl, Ol, Xl, xl, El, Vl, ul, Zl, Dl, eM, QM, jM, lM, MM, aM, RM, nM, YM, rM, oM, KM, iM, AM, wM, fM, NM, PM, mM, pM, cM = {};

    function vM() {
      return pl || (pl = 1, cM.isClean = Symbol("isClean"), cM.my = Symbol("my")), cM
    }

    function SM() {
      if (vl) return cl;
      vl = 1;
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
      class Qe {
        constructor(ee) {
          this.builder = ee
        }
        atrule(ee, Qe) {
          let je = "@" + ee.name,
            le = ee.params ? this.rawValue(ee, "params") : "";
          if ("undefined" !== typeof ee.raws.afterName ? je += ee.raws.afterName : le && (je += " "), ee.nodes) this.block(ee, je + le);
          else {
            let Me = (ee.raws.between || "") + (Qe ? ";" : "");
            this.builder(je + le + Me, ee)
          }
        }
        beforeAfter(ee, Qe) {
          let je;
          je = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Qe ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
          let le = ee.parent,
            Me = 0;
          for (; le && "root" !== le.type;) Me += 1, le = le.parent;
          if (je.includes("\n")) {
            let Qe = this.raw(ee, null, "indent");
            if (Qe.length)
              for (let ee = 0; ee < Me; ee++) je += Qe
          }
          return je
        }
        block(ee, Qe) {
          let je, le = this.raw(ee, "between", "beforeOpen");
          this.builder(Qe + le + "{", ee, "start"), ee.nodes && ee.nodes.length ? (this.body(ee), je = this.raw(ee, "after")) : je = this.raw(ee, "after", "emptyBody"), je && this.builder(je), this.builder("}", ee, "end")
        }
        body(ee) {
          let Qe = ee.nodes.length - 1;
          for (; Qe > 0 && "comment" === ee.nodes[Qe].type;) Qe -= 1;
          let je = this.raw(ee, "semicolon");
          for (let le = 0; le < ee.nodes.length; le++) {
            let Me = ee.nodes[le],
              ae = this.raw(Me, "before");
            ae && this.builder(ae), this.stringify(Me, Qe !== le || je)
          }
        }
        comment(ee) {
          let Qe = this.raw(ee, "left", "commentLeft"),
            je = this.raw(ee, "right", "commentRight");
          this.builder("/*" + Qe + ee.text + je + "*/", ee)
        }
        decl(ee, Qe) {
          let je = this.raw(ee, "between", "colon"),
            le = ee.prop + je + this.rawValue(ee, "value");
          ee.important && (le += ee.raws.important || " !important"), Qe && (le += ";"), this.builder(le, ee)
        }
        document(ee) {
          this.body(ee)
        }
        raw(Qe, je, le) {
          let Me;
          if (le || (le = je), je && (Me = Qe.raws[je], "undefined" !== typeof Me)) return Me;
          let ae = Qe.parent;
          if ("before" === le) {
            if (!ae || "root" === ae.type && ae.first === Qe) return "";
            if (ae && "document" === ae.type) return ""
          }
          if (!ae) return ee[le];
          let Re = Qe.root();
          if (Re.rawCache || (Re.rawCache = {}), "undefined" !== typeof Re.rawCache[le]) return Re.rawCache[le];
          if ("before" === le || "after" === le) return this.beforeAfter(Qe, le);
          {
            let ee = "raw" + ((ne = le)[0].toUpperCase() + ne.slice(1));
            this[ee] ? Me = this[ee](Re, Qe) : Re.walk((ee => {
              if (Me = ee.raws[je], "undefined" !== typeof Me) return !1
            }))
          }
          var ne;
          return "undefined" === typeof Me && (Me = ee[le]), Re.rawCache[le] = Me, Me
        }
        rawBeforeClose(ee) {
          let Qe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Qe = ee.raws.after, Qe.includes("\n") && (Qe = Qe.replace(/[^\n]+$/, "")), !1
          })), Qe && (Qe = Qe.replace(/\S/g, "")), Qe
        }
        rawBeforeComment(ee, Qe) {
          let je;
          return ee.walkComments((ee => {
            if ("undefined" !== typeof ee.raws.before) return je = ee.raws.before, je.includes("\n") && (je = je.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof je ? je = this.raw(Qe, null, "beforeDecl") : je && (je = je.replace(/\S/g, "")), je
        }
        rawBeforeDecl(ee, Qe) {
          let je;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.before) return je = ee.raws.before, je.includes("\n") && (je = je.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof je ? je = this.raw(Qe, null, "beforeRule") : je && (je = je.replace(/\S/g, "")), je
        }
        rawBeforeOpen(ee) {
          let Qe;
          return ee.walk((ee => {
            if ("decl" !== ee.type && (Qe = ee.raws.between, "undefined" !== typeof Qe)) return !1
          })), Qe
        }
        rawBeforeRule(ee) {
          let Qe;
          return ee.walk((je => {
            if (je.nodes && (je.parent !== ee || ee.first !== je) && "undefined" !== typeof je.raws.before) return Qe = je.raws.before, Qe.includes("\n") && (Qe = Qe.replace(/[^\n]+$/, "")), !1
          })), Qe && (Qe = Qe.replace(/\S/g, "")), Qe
        }
        rawColon(ee) {
          let Qe;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.between) return Qe = ee.raws.between.replace(/[^\s:]/g, ""), !1
          })), Qe
        }
        rawEmptyBody(ee) {
          let Qe;
          return ee.walk((ee => {
            if (ee.nodes && 0 === ee.nodes.length && (Qe = ee.raws.after, "undefined" !== typeof Qe)) return !1
          })), Qe
        }
        rawIndent(ee) {
          if (ee.raws.indent) return ee.raws.indent;
          let Qe;
          return ee.walk((je => {
            let le = je.parent;
            if (le && le !== ee && le.parent && le.parent === ee && "undefined" !== typeof je.raws.before) {
              let ee = je.raws.before.split("\n");
              return Qe = ee[ee.length - 1], Qe = Qe.replace(/\S/g, ""), !1
            }
          })), Qe
        }
        rawSemicolon(ee) {
          let Qe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Qe = ee.raws.semicolon, "undefined" !== typeof Qe)) return !1
          })), Qe
        }
        rawValue(ee, Qe) {
          let je = ee[Qe],
            le = ee.raws[Qe];
          return le && le.value === je ? le.raw : je
        }
        root(ee) {
          this.body(ee), ee.raws.after && this.builder(ee.raws.after)
        }
        rule(ee) {
          this.block(ee, this.rawValue(ee, "selector")), ee.raws.ownSemicolon && this.builder(ee.raws.ownSemicolon, ee, "end")
        }
        stringify(ee, Qe) {
          if (!this[ee.type]) throw new Error("Unknown AST node type " + ee.type + ". Maybe you need to change PostCSS stringifier.");
          this[ee.type](ee, Qe)
        }
      }
      return cl = Qe, Qe.default = Qe, cl
    }

    function hM() {
      if (hl) return Sl;
      hl = 1;
      let ee = SM();

      function Qe(Qe, je) {
        new ee(je).stringify(Qe)
      }
      return Sl = Qe, Qe.default = Qe, Sl
    }

    function GM() {
      if (Fl) return Gl;
      Fl = 1;
      let {
        isClean: ee,
        my: Qe
      } = vM(), je = ml(), le = SM(), Me = hM();

      function ae(ee, Qe) {
        let je = new ee.constructor;
        for (let le in ee) {
          if (!Object.prototype.hasOwnProperty.call(ee, le)) continue;
          if ("proxyCache" === le) continue;
          let Me = ee[le],
            Re = typeof Me;
          "parent" === le && "object" === Re ? Qe && (je[le] = Qe) : "source" === le ? je[le] = Me : Array.isArray(Me) ? je[le] = Me.map((ee => ae(ee, je))) : ("object" === Re && null !== Me && (Me = ae(Me)), je[le] = Me)
        }
        return je
      }
      class Re {
        constructor() {
          let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ee] = !1, this[Qe] = !0;
          for (let ee in je)
            if ("nodes" === ee) {
              this.nodes = [];
              for (let Qe of je[ee]) "function" === typeof Qe.clone ? this.append(Qe.clone()) : this.append(Qe)
            } else this[ee] = je[ee]
        }
        addToError(ee) {
          if (ee.postcssNode = this, ee.stack && this.source && /\n\s{4}at /.test(ee.stack)) {
            let Qe = this.source;
            ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Qe.input.from}:${Qe.start.line}:${Qe.start.column}$&`)
          }
          return ee
        }
        after(ee) {
          return this.parent.insertAfter(this, ee), this
        }
        assign() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Qe in ee) this[Qe] = ee[Qe];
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
            Qe = ae(this);
          for (let je in ee) Qe[je] = ee[je];
          return Qe
        }
        cloneAfter() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qe = this.clone(ee);
          return this.parent.insertAfter(this, Qe), Qe
        }
        cloneBefore() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Qe = this.clone(ee);
          return this.parent.insertBefore(this, Qe), Qe
        }
        error(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: je,
              start: le
            } = this.rangeBy(Qe);
            return this.source.input.error(ee, {
              column: le.column,
              line: le.line
            }, {
              column: je.column,
              line: je.line
            }, Qe)
          }
          return new je(ee)
        }
        getProxyProcessor() {
          return {
            get: (ee, Qe) => "proxyOf" === Qe ? ee : "root" === Qe ? () => ee.root().toProxy() : ee[Qe],
            set: (ee, Qe, je) => (ee[Qe] === je || (ee[Qe] = je, "prop" !== Qe && "value" !== Qe && "name" !== Qe && "params" !== Qe && "important" !== Qe && "text" !== Qe || ee.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ee]) {
            this[ee] = !1;
            let Qe = this;
            for (; Qe = Qe.parent;) Qe[ee] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee + 1]
        }
        positionBy(ee, Qe) {
          let je = this.source.start;
          if (ee.index) je = this.positionInside(ee.index, Qe);
          else if (ee.word) {
            let le = (Qe = this.toString()).indexOf(ee.word); - 1 !== le && (je = this.positionInside(le, Qe))
          }
          return je
        }
        positionInside(ee, Qe) {
          let je = Qe || this.toString(),
            le = this.source.start.column,
            Me = this.source.start.line;
          for (let ae = 0; ae < ee; ae++) "\n" === je[ae] ? (le = 1, Me += 1) : le += 1;
          return {
            column: le,
            line: Me
          }
        }
        prev() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee - 1]
        }
        rangeBy(ee) {
          let Qe = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            je = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Qe.column + 1,
              line: Qe.line
            };
          if (ee.word) {
            let le = this.toString(),
              Me = le.indexOf(ee.word); - 1 !== Me && (Qe = this.positionInside(Me, le), je = this.positionInside(Me + ee.word.length, le))
          } else ee.start ? Qe = {
            column: ee.start.column,
            line: ee.start.line
          } : ee.index && (Qe = this.positionInside(ee.index)), ee.end ? je = {
            column: ee.end.column,
            line: ee.end.line
          } : "number" === typeof ee.endIndex ? je = this.positionInside(ee.endIndex) : ee.index && (je = this.positionInside(ee.index + 1));
          return (je.line < Qe.line || je.line === Qe.line && je.column <= Qe.column) && (je = {
            column: Qe.column + 1,
            line: Qe.line
          }), {
            end: je,
            start: Qe
          }
        }
        raw(ee, Qe) {
          return (new le).raw(this, ee, Qe)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let le = this,
              Me = !1;
            for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
            for (let ee of Qe) ee === this ? Me = !0 : Me ? (this.parent.insertAfter(le, ee), le = ee) : this.parent.insertBefore(le, ee);
            Me || this.remove()
          }
          return this
        }
        root() {
          let ee = this;
          for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
          return ee
        }
        toJSON(ee, Qe) {
          let je = {},
            le = null == Qe;
          Qe = Qe || new Map;
          let Me = 0;
          for (let ae in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ae)) continue;
            if ("parent" === ae || "proxyCache" === ae) continue;
            let ee = this[ae];
            if (Array.isArray(ee)) je[ae] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Qe) : ee));
            else if ("object" === typeof ee && ee.toJSON) je[ae] = ee.toJSON(null, Qe);
            else if ("source" === ae) {
              let le = Qe.get(ee.input);
              null == le && (le = Me, Qe.set(ee.input, Me), Me++), je[ae] = {
                end: ee.end,
                inputId: le,
                start: ee.start
              }
            } else je[ae] = ee
          }
          return le && (je.inputs = [...Qe.keys()].map((ee => ee.toJSON()))), je
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me;
          ee.stringify && (ee = ee.stringify);
          let Qe = "";
          return ee(this, (ee => {
            Qe += ee
          })), Qe
        }
        warn(ee, Qe, je) {
          let le = {
            node: this
          };
          for (let Me in je) le[Me] = je[Me];
          return ee.warn(Qe, le)
        }
        get proxyOf() {
          return this
        }
      }
      return Gl = Re, Re.default = Re, Gl
    }

    function FM() {
      if (tl) return gl;
      tl = 1;
      let ee = GM();
      class Qe extends ee {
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
      return gl = Qe, Qe.default = Qe, gl
    }

    function gM() {
      if (zl) return Bl;
      zl = 1;
      return Bl = {
        nanoid: function() {
          let ee = "",
            Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Qe--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ee
        },
        customAlphabet: function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let je = "",
              le = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qe;
            for (; le--;) je += ee[Math.random() * ee.length | 0];
            return je
          }
        }
      }, Bl
    }

    function tM() {
      if (Tl) return Ll;
      Tl = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Qe
      } = fl, {
        existsSync: je,
        readFileSync: le
      } = fl, {
        dirname: Me,
        join: ae
      } = fl;
      class Re {
        constructor(ee, Qe) {
          if (!1 === Qe.map) return;
          this.loadAnnotation(ee), this.inline = this.startWith(this.annotation, "data:");
          let je = Qe.map ? Qe.map.prev : void 0,
            le = this.loadMap(Qe.from, je);
          !this.mapFile && Qe.from && (this.mapFile = Qe.from), this.mapFile && (this.root = Me(this.mapFile)), le && (this.text = le)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ee(this.text)), this.consumerCache
        }
        decodeInline(ee) {
          if (/^data:application\/json;charset=utf-?8,/.test(ee) || /^data:application\/json,/.test(ee)) return decodeURIComponent(ee.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ee) || /^data:application\/json;base64,/.test(ee)) return Qe = ee.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Qe, "base64").toString() : window.atob(Qe);
          var Qe;
          let je = ee.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + je)
        }
        getAnnotationURL(ee) {
          return ee.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ee) {
          return "object" === typeof ee && ("string" === typeof ee.mappings || "string" === typeof ee._mappings || Array.isArray(ee.sections))
        }
        loadAnnotation(ee) {
          let Qe = ee.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Qe) return;
          let je = ee.lastIndexOf(Qe.pop()),
            le = ee.indexOf("*/", je);
          je > -1 && le > -1 && (this.annotation = this.getAnnotationURL(ee.substring(je, le)))
        }
        loadFile(ee) {
          if (this.root = Me(ee), je(ee)) return this.mapFile = ee, le(ee, "utf-8").toString().trim()
        }
        loadMap(je, le) {
          if (!1 === le) return !1;
          if (le) {
            if ("string" === typeof le) return le;
            if ("function" !== typeof le) {
              if (le instanceof ee) return Qe.fromSourceMap(le).toString();
              if (le instanceof Qe) return le.toString();
              if (this.isMap(le)) return JSON.stringify(le);
              throw new Error("Unsupported previous source map format: " + le.toString())
            } {
              let ee = le(je);
              if (ee) {
                let Qe = this.loadFile(ee);
                if (!Qe) throw new Error("Unable to load previous source map: " + ee.toString());
                return Qe
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ee = this.annotation;
              return je && (ee = ae(Me(je), ee)), this.loadFile(ee)
            }
          }
        }
        startWith(ee, Qe) {
          return !!ee && ee.substr(0, Qe.length) === Qe
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ll = Re, Re.default = Re, Ll
    }

    function BM() {
      if (ql) return Ul;
      ql = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Qe
      } = fl, {
        fileURLToPath: je,
        pathToFileURL: le
      } = fl, {
        isAbsolute: Me,
        resolve: ae
      } = fl, {
        nanoid: Re
      } = gM(), ne = fl, Ye = ml(), re = tM(), oe = Symbol("fromOffsetCache"), Ke = Boolean(ee && Qe), ie = Boolean(ae && Me);
      class Ae {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
          if (this.css = ee.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Qe.from && (!ie || /^\w+:\/\//.test(Qe.from) || Me(Qe.from) ? this.file = Qe.from : this.file = ae(Qe.from)), ie && Ke) {
            let ee = new re(this.css, Qe);
            if (ee.text) {
              this.map = ee;
              let Qe = ee.consumer().file;
              !this.file && Qe && (this.file = this.mapResolve(Qe))
            }
          }
          this.file || (this.id = "<input css " + Re(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ee, Qe, je) {
          let Me, ae, Re, ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Qe && "object" === typeof Qe) {
            let ee = Qe,
              le = je;
            if ("number" === typeof ee.offset) {
              let le = this.fromOffset(ee.offset);
              Qe = le.line, je = le.col
            } else Qe = ee.line, je = ee.column;
            if ("number" === typeof le.offset) {
              let ee = this.fromOffset(le.offset);
              ae = ee.line, Re = ee.col
            } else ae = le.line, Re = le.column
          } else if (!je) {
            let ee = this.fromOffset(Qe);
            Qe = ee.line, je = ee.col
          }
          let re = this.origin(Qe, je, ae, Re);
          return Me = re ? new Ye(ee, void 0 === re.endLine ? re.line : {
            column: re.column,
            line: re.line
          }, void 0 === re.endLine ? re.column : {
            column: re.endColumn,
            line: re.endLine
          }, re.source, re.file, ne.plugin) : new Ye(ee, void 0 === ae ? Qe : {
            column: je,
            line: Qe
          }, void 0 === ae ? je : {
            column: Re,
            line: ae
          }, this.css, this.file, ne.plugin), Me.input = {
            column: je,
            endColumn: Re,
            endLine: ae,
            line: Qe,
            source: this.css
          }, this.file && (le && (Me.input.url = le(this.file).toString()), Me.input.file = this.file), Me
        }
        fromOffset(ee) {
          let Qe, je;
          if (this[oe]) je = this[oe];
          else {
            let ee = this.css.split("\n");
            je = new Array(ee.length);
            let Qe = 0;
            for (let le = 0, Me = ee.length; le < Me; le++) je[le] = Qe, Qe += ee[le].length + 1;
            this[oe] = je
          }
          Qe = je[je.length - 1];
          let le = 0;
          if (ee >= Qe) le = je.length - 1;
          else {
            let Qe, Me = je.length - 2;
            for (; le < Me;)
              if (Qe = le + (Me - le >> 1), ee < je[Qe]) Me = Qe - 1;
              else {
                if (!(ee >= je[Qe + 1])) {
                  le = Qe;
                  break
                }
                le = Qe + 1
              }
          }
          return {
            col: ee - je[le] + 1,
            line: le + 1
          }
        }
        mapResolve(ee) {
          return /^\w+:\/\//.test(ee) ? ee : ae(this.map.consumer().sourceRoot || this.map.root || ".", ee)
        }
        origin(ee, Qe, ae, Re) {
          if (!this.map) return !1;
          let ne, Ye, re = this.map.consumer(),
            oe = re.originalPositionFor({
              column: Qe,
              line: ee
            });
          if (!oe.source) return !1;
          "number" === typeof ae && (ne = re.originalPositionFor({
            column: Re,
            line: ae
          })), Ye = Me(oe.source) ? le(oe.source) : new URL(oe.source, this.map.consumer().sourceRoot || le(this.map.mapFile));
          let Ke = {
            column: oe.column,
            endColumn: ne && ne.column,
            endLine: ne && ne.line,
            line: oe.line,
            url: Ye.toString()
          };
          if ("file:" === Ye.protocol) {
            if (!je) throw new Error("file: protocol is not available in this PostCSS build");
            Ke.file = je(Ye)
          }
          let ie = re.sourceContentFor(oe.source);
          return ie && (Ke.source = ie), Ke
        }
        toJSON() {
          let ee = {};
          for (let Qe of ["hasBOM", "css", "file", "id"]) null != this[Qe] && (ee[Qe] = this[Qe]);
          return this.map && (ee.map = {
            ...this.map
          }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
        }
        get from() {
          return this.file || this.id
        }
      }
      return Ul = Ae, Ae.default = Ae, ne && ne.registerInput && ne.registerInput(Ae), Ul
    }

    function zM() {
      if (Wl) return Jl;
      Wl = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Qe
      } = fl, {
        dirname: je,
        relative: le,
        resolve: Me,
        sep: ae
      } = fl, {
        pathToFileURL: Re
      } = fl, ne = BM(), Ye = Boolean(ee && Qe), re = Boolean(je && Me && le && ae);
      return Jl = class {
        constructor(ee, Qe, je, le) {
          this.stringify = ee, this.mapOpts = je.map || {}, this.root = Qe, this.opts = je, this.css = le, this.originalCSS = le, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ee;
          ee = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Qe = "\n";
          this.css.includes("\r\n") && (Qe = "\r\n"), this.css += Qe + "/*# sourceMappingURL=" + ee + " */"
        }
        applyPrevMaps() {
          for (let Qe of this.previous()) {
            let le, Me = this.toUrl(this.path(Qe.file)),
              ae = Qe.root || je(Qe.file);
            !1 === this.mapOpts.sourcesContent ? (le = new ee(Qe.text), le.sourcesContent && (le.sourcesContent = null)) : le = Qe.consumer(), this.map.applySourceMap(le, Me, this.toUrl(this.path(ae)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ee;
              for (let Qe = this.root.nodes.length - 1; Qe >= 0; Qe--) ee = this.root.nodes[Qe], "comment" === ee.type && 0 === ee.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Qe)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), re && Ye && this.isMap()) return this.generateMap();
          {
            let ee = "";
            return this.stringify(this.root, (Qe => {
              ee += Qe
            })), [ee]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ee = this.previous()[0].consumer();
            ee.file = this.outputFile(), this.map = Qe.fromSourceMap(ee, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Qe({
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
          this.css = "", this.map = new Qe({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ee, je, le = 1,
            Me = 1,
            ae = "<no source>",
            Re = {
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
          this.stringify(this.root, ((Qe, ne, Ye) => {
            if (this.css += Qe, ne && "end" !== Ye && (Re.generated.line = le, Re.generated.column = Me - 1, ne.source && ne.source.start ? (Re.source = this.sourcePath(ne), Re.original.line = ne.source.start.line, Re.original.column = ne.source.start.column - 1, this.map.addMapping(Re)) : (Re.source = ae, Re.original.line = 1, Re.original.column = 0, this.map.addMapping(Re))), ee = Qe.match(/\n/g), ee ? (le += ee.length, je = Qe.lastIndexOf("\n"), Me = Qe.length - je) : Me += Qe.length, ne && "start" !== Ye) {
              let ee = ne.parent || {
                raws: {}
              };
              ("decl" === ne.type || "atrule" === ne.type && !ne.nodes) && ne === ee.last && !ee.raws.semicolon || (ne.source && ne.source.end ? (Re.source = this.sourcePath(ne), Re.original.line = ne.source.end.line, Re.original.column = ne.source.end.column - 1, Re.generated.line = le, Re.generated.column = Me - 2, this.map.addMapping(Re)) : (Re.source = ae, Re.original.line = 1, Re.original.column = 0, Re.generated.line = le, Re.generated.column = Me - 1, this.map.addMapping(Re)))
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
          let Qe = this.memoizedPaths.get(ee);
          if (Qe) return Qe;
          let ae = this.opts.to ? je(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ae = je(Me(ae, this.mapOpts.annotation)));
          let Re = le(ae, ee);
          return this.memoizedPaths.set(ee, Re), Re
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ee => {
              if (ee.source && ee.source.input.map) {
                let Qe = ee.source.input.map;
                this.previousMaps.includes(Qe) || this.previousMaps.push(Qe)
              }
            }));
            else {
              let ee = new ne(this.originalCSS, this.opts);
              ee.map && this.previousMaps.push(ee.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ee = {};
          if (this.root) this.root.walk((Qe => {
            if (Qe.source) {
              let je = Qe.source.input.from;
              if (je && !ee[je]) {
                ee[je] = !0;
                let le = this.usesFileUrls ? this.toFileUrl(je) : this.toUrl(this.path(je));
                this.map.setSourceContent(le, Qe.source.input.css)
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
          let Qe = this.memoizedFileURLs.get(ee);
          if (Qe) return Qe;
          if (Re) {
            let Qe = Re(ee).toString();
            return this.memoizedFileURLs.set(ee, Qe), Qe
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ee) {
          let Qe = this.memoizedURLs.get(ee);
          if (Qe) return Qe;
          "\\" === ae && (ee = ee.replace(/\\/g, "/"));
          let je = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ee, je), je
        }
      }
    }

    function LM() {
      if (yl) return Cl;
      yl = 1;
      let ee = GM();
      class Qe extends ee {
        constructor(ee) {
          super(ee), this.type = "comment"
        }
      }
      return Cl = Qe, Qe.default = Qe, Cl
    }

    function TM() {
      if (Hl) return Il;
      Hl = 1;
      let ee, Qe, je, le, {
          isClean: Me,
          my: ae
        } = vM(),
        Re = FM(),
        ne = LM(),
        Ye = GM();

      function re(ee) {
        return ee.map((ee => (ee.nodes && (ee.nodes = re(ee.nodes)), delete ee.source, ee)))
      }

      function oe(ee) {
        if (ee[Me] = !1, ee.proxyOf.nodes)
          for (let Qe of ee.proxyOf.nodes) oe(Qe)
      }
      class Ke extends Ye {
        append() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          for (let le of Qe) {
            let ee = this.normalize(le, this.last);
            for (let Qe of ee) this.proxyOf.nodes.push(Qe)
          }
          return this.markDirty(), this
        }
        cleanRaws(ee) {
          if (super.cleanRaws(ee), this.nodes)
            for (let Qe of this.nodes) Qe.cleanRaws(ee)
        }
        each(ee) {
          if (!this.proxyOf.nodes) return;
          let Qe, je, le = this.getIterator();
          for (; this.indexes[le] < this.proxyOf.nodes.length && (Qe = this.indexes[le], je = ee(this.proxyOf.nodes[Qe], Qe), !1 !== je);) this.indexes[le] += 1;
          return delete this.indexes[le], je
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
            get: (ee, Qe) => "proxyOf" === Qe ? ee : ee[Qe] ? "each" === Qe || "string" === typeof Qe && Qe.startsWith("walk") ? function() {
              for (var je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
              return ee[Qe](...le.map((ee => "function" === typeof ee ? (Qe, je) => ee(Qe.toProxy(), je) : ee)))
            } : "every" === Qe || "some" === Qe ? je => ee[Qe]((function(ee) {
              for (var Qe = arguments.length, le = new Array(Qe > 1 ? Qe - 1 : 0), Me = 1; Me < Qe; Me++) le[Me - 1] = arguments[Me];
              return je(ee.toProxy(), ...le)
            })) : "root" === Qe ? () => ee.root().toProxy() : "nodes" === Qe ? ee.nodes.map((ee => ee.toProxy())) : "first" === Qe || "last" === Qe ? ee[Qe].toProxy() : ee[Qe] : ee[Qe],
            set: (ee, Qe, je) => (ee[Qe] === je || (ee[Qe] = je, "name" !== Qe && "params" !== Qe && "selector" !== Qe || ee.markDirty()), !0)
          }
        }
        index(ee) {
          return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
        }
        insertAfter(ee, Qe) {
          let je, le = this.index(ee),
            Me = this.normalize(Qe, this.proxyOf.nodes[le]).reverse();
          le = this.index(ee);
          for (let ae of Me) this.proxyOf.nodes.splice(le + 1, 0, ae);
          for (let ae in this.indexes) je = this.indexes[ae], le < je && (this.indexes[ae] = je + Me.length);
          return this.markDirty(), this
        }
        insertBefore(ee, Qe) {
          let je, le = this.index(ee),
            Me = 0 === le && "prepend",
            ae = this.normalize(Qe, this.proxyOf.nodes[le], Me).reverse();
          le = this.index(ee);
          for (let Re of ae) this.proxyOf.nodes.splice(le, 0, Re);
          for (let Re in this.indexes) je = this.indexes[Re], le <= je && (this.indexes[Re] = je + ae.length);
          return this.markDirty(), this
        }
        normalize(le, Ye) {
          if ("string" === typeof le) le = re(ee(le).nodes);
          else if ("undefined" === typeof le) le = [];
          else if (Array.isArray(le)) {
            le = le.slice(0);
            for (let ee of le) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if ("root" === le.type && "document" !== this.type) {
            le = le.nodes.slice(0);
            for (let ee of le) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if (le.type) le = [le];
          else if (le.prop) {
            if ("undefined" === typeof le.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof le.value && (le.value = String(le.value)), le = [new Re(le)]
          } else if (le.selector) le = [new Qe(le)];
          else if (le.name) le = [new je(le)];
          else {
            if (!le.text) throw new Error("Unknown node type in node creation");
            le = [new ne(le)]
          }
          return le.map((ee => (ee[ae] || Ke.rebuild(ee), (ee = ee.proxyOf).parent && ee.parent.removeChild(ee), ee[Me] && oe(ee), "undefined" === typeof ee.raws.before && Ye && "undefined" !== typeof Ye.raws.before && (ee.raws.before = Ye.raws.before.replace(/\S/g, "")), ee.parent = this.proxyOf, ee)))
        }
        prepend() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          Qe = Qe.reverse();
          for (let le of Qe) {
            let ee = this.normalize(le, this.first, "prepend").reverse();
            for (let Qe of ee) this.proxyOf.nodes.unshift(Qe);
            for (let Qe in this.indexes) this.indexes[Qe] = this.indexes[Qe] + ee.length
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
          let Qe;
          ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
          for (let je in this.indexes) Qe = this.indexes[je], Qe >= ee && (this.indexes[je] = Qe - 1);
          return this.markDirty(), this
        }
        replaceValues(ee, Qe, je) {
          return je || (je = Qe, Qe = {}), this.walkDecls((le => {
            Qe.props && !Qe.props.includes(le.prop) || Qe.fast && !le.value.includes(Qe.fast) || (le.value = le.value.replace(ee, je))
          })), this.markDirty(), this
        }
        some(ee) {
          return this.nodes.some(ee)
        }
        walk(ee) {
          return this.each(((Qe, je) => {
            let le;
            try {
              le = ee(Qe, je)
            } catch (Me) {
              throw Qe.addToError(Me)
            }
            return !1 !== le && Qe.walk && (le = Qe.walk(ee)), le
          }))
        }
        walkAtRules(ee, Qe) {
          return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
            if ("atrule" === je.type && ee.test(je.name)) return Qe(je, le)
          })) : this.walk(((je, le) => {
            if ("atrule" === je.type && je.name === ee) return Qe(je, le)
          })) : (Qe = ee, this.walk(((ee, je) => {
            if ("atrule" === ee.type) return Qe(ee, je)
          })))
        }
        walkComments(ee) {
          return this.walk(((Qe, je) => {
            if ("comment" === Qe.type) return ee(Qe, je)
          }))
        }
        walkDecls(ee, Qe) {
          return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
            if ("decl" === je.type && ee.test(je.prop)) return Qe(je, le)
          })) : this.walk(((je, le) => {
            if ("decl" === je.type && je.prop === ee) return Qe(je, le)
          })) : (Qe = ee, this.walk(((ee, je) => {
            if ("decl" === ee.type) return Qe(ee, je)
          })))
        }
        walkRules(ee, Qe) {
          return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
            if ("rule" === je.type && ee.test(je.selector)) return Qe(je, le)
          })) : this.walk(((je, le) => {
            if ("rule" === je.type && je.selector === ee) return Qe(je, le)
          })) : (Qe = ee, this.walk(((ee, je) => {
            if ("rule" === ee.type) return Qe(ee, je)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Ke.registerParse = Qe => {
        ee = Qe
      }, Ke.registerRule = ee => {
        Qe = ee
      }, Ke.registerAtRule = ee => {
        je = ee
      }, Ke.registerRoot = ee => {
        le = ee
      }, Il = Ke, Ke.default = Ke, Ke.rebuild = ee => {
        "atrule" === ee.type ? Object.setPrototypeOf(ee, je.prototype) : "rule" === ee.type ? Object.setPrototypeOf(ee, Qe.prototype) : "decl" === ee.type ? Object.setPrototypeOf(ee, Re.prototype) : "comment" === ee.type ? Object.setPrototypeOf(ee, ne.prototype) : "root" === ee.type && Object.setPrototypeOf(ee, le.prototype), ee[ae] = !0, ee.nodes && ee.nodes.forEach((ee => {
          Ke.rebuild(ee)
        }))
      }, Il
    }

    function UM() {
      if (bl) return sl;
      bl = 1;
      let ee, Qe, je = TM();
      class le extends je {
        constructor(ee) {
          super({
            type: "document",
            ...ee
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Qe, this, je).stringify()
        }
      }
      return le.registerLazyResult = Qe => {
        ee = Qe
      }, le.registerProcessor = ee => {
        Qe = ee
      }, sl = le, le.default = le, sl
    }

    function qM() {
      if (kl) return dl;
      kl = 1;
      let ee = {};
      return dl = function(Qe) {
        ee[Qe] || (ee[Qe] = !0, "undefined" !== typeof console && console.warn && console.warn(Qe))
      }
    }

    function JM() {
      if (Xl) return Ol;
      Xl = 1;
      class ee {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ee, Qe.node && Qe.node.source) {
            let ee = Qe.node.rangeBy(Qe);
            this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
          }
          for (let je in Qe) this[je] = Qe[je]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Ol = ee, ee.default = ee, Ol
    }

    function WM() {
      if (El) return xl;
      El = 1;
      let ee = JM();
      class Qe {
        constructor(ee, Qe, je) {
          this.processor = ee, this.messages = [], this.root = Qe, this.opts = je, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Qe) {
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          je.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (je.plugin = this.lastPlugin.postcssPlugin);
          let le = new ee(Qe, je);
          return this.messages.push(le), le
        }
        warnings() {
          return this.messages.filter((ee => "warning" === ee.type))
        }
        get content() {
          return this.css
        }
      }
      return xl = Qe, Qe.default = Qe, xl
    }

    function CM() {
      if (Dl) return Zl;
      Dl = 1;
      let ee = TM();
      class Qe extends ee {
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
      return Zl = Qe, Qe.default = Qe, ee.registerAtRule(Qe), Zl
    }

    function yM() {
      if (QM) return eM;
      QM = 1;
      let ee, Qe, je = TM();
      class le extends je {
        constructor(ee) {
          super(ee), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ee, Qe, je) {
          let le = super.normalize(ee);
          if (Qe)
            if ("prepend" === je) this.nodes.length > 1 ? Qe.raws.before = this.nodes[1].raws.before : delete Qe.raws.before;
            else if (this.first !== Qe)
            for (let Me of le) Me.raws.before = Qe.raws.before;
          return le
        }
        removeChild(ee, Qe) {
          let je = this.index(ee);
          return !Qe && 0 === je && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[je].raws.before), super.removeChild(ee)
        }
        toResult() {
          let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Qe, this, je).stringify()
        }
      }
      return le.registerLazyResult = Qe => {
        ee = Qe
      }, le.registerProcessor = ee => {
        Qe = ee
      }, eM = le, le.default = le, je.registerRoot(le), eM
    }

    function IM() {
      if (lM) return jM;
      lM = 1;
      let ee = {
        comma: Qe => ee.split(Qe, [","], !0),
        space: Qe => ee.split(Qe, [" ", "\n", "\t"]),
        split(ee, Qe, je) {
          let le = [],
            Me = "",
            ae = !1,
            Re = 0,
            ne = !1,
            Ye = "",
            re = !1;
          for (let oe of ee) re ? re = !1 : "\\" === oe ? re = !0 : ne ? oe === Ye && (ne = !1) : '"' === oe || "'" === oe ? (ne = !0, Ye = oe) : "(" === oe ? Re += 1 : ")" === oe ? Re > 0 && (Re -= 1) : 0 === Re && Qe.includes(oe) && (ae = !0), ae ? ("" !== Me && le.push(Me.trim()), Me = "", ae = !1) : Me += oe;
          return (je || "" !== Me) && le.push(Me.trim()), le
        }
      };
      return jM = ee, ee.default = ee, jM
    }

    function HM() {
      if (aM) return MM;
      aM = 1;
      let ee = TM(),
        Qe = IM();
      class je extends ee {
        constructor(ee) {
          super(ee), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Qe.comma(this.selector)
        }
        set selectors(ee) {
          let Qe = this.selector ? this.selector.match(/,\s*/) : null,
            je = Qe ? Qe[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ee.join(je)
        }
      }
      return MM = je, je.default = je, ee.registerRule(je), MM
    }

    function sM() {
      if (nM) return RM;
      nM = 1;
      let ee = FM(),
        Qe = function() {
          if (ul) return Vl;
          ul = 1;
          const ee = "'".charCodeAt(0),
            Qe = '"'.charCodeAt(0),
            je = "\\".charCodeAt(0),
            le = "/".charCodeAt(0),
            Me = "\n".charCodeAt(0),
            ae = " ".charCodeAt(0),
            Re = "\f".charCodeAt(0),
            ne = "\t".charCodeAt(0),
            Ye = "\r".charCodeAt(0),
            re = "[".charCodeAt(0),
            oe = "]".charCodeAt(0),
            Ke = "(".charCodeAt(0),
            ie = ")".charCodeAt(0),
            Ae = "{".charCodeAt(0),
            we = "}".charCodeAt(0),
            fe = ";".charCodeAt(0),
            Ne = "*".charCodeAt(0),
            Pe = ":".charCodeAt(0),
            me = "@".charCodeAt(0),
            pe = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ce = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ve = /.[\r\n"'(/\\]/,
            Se = /[\da-f]/i;
          return Vl = function(he) {
            let Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              We = he.css.valueOf(),
              Ce = Je.ignoreErrors,
              ye = We.length,
              Ie = 0,
              He = [],
              se = [];

            function be(ee) {
              throw he.error("Unclosed " + ee, Ie)
            }
            return {
              back: function(ee) {
                se.push(ee)
              },
              endOfFile: function() {
                return 0 === se.length && Ie >= ye
              },
              nextToken: function(he) {
                if (se.length) return se.pop();
                if (Ie >= ye) return;
                let Je = !!he && he.ignoreUnclosed;
                switch (Ge = We.charCodeAt(Ie), Ge) {
                  case Me:
                  case ae:
                  case ne:
                  case Ye:
                  case Re:
                    Fe = Ie;
                    do {
                      Fe += 1, Ge = We.charCodeAt(Fe)
                    } while (Ge === ae || Ge === Me || Ge === ne || Ge === Ye || Ge === Re);
                    qe = ["space", We.slice(Ie, Fe)], Ie = Fe - 1;
                    break;
                  case re:
                  case oe:
                  case Ae:
                  case we:
                  case Pe:
                  case fe:
                  case ie: {
                    let ee = String.fromCharCode(Ge);
                    qe = [ee, ee, Ie];
                    break
                  }
                  case Ke:
                    if (Te = He.length ? He.pop()[1] : "", Ue = We.charCodeAt(Ie + 1), "url" === Te && Ue !== ee && Ue !== Qe && Ue !== ae && Ue !== Me && Ue !== ne && Ue !== Re && Ue !== Ye) {
                      Fe = Ie;
                      do {
                        if (ze = !1, Fe = We.indexOf(")", Fe + 1), -1 === Fe) {
                          if (Ce || Je) {
                            Fe = Ie;
                            break
                          }
                          be("bracket")
                        }
                        for (Le = Fe; We.charCodeAt(Le - 1) === je;) Le -= 1, ze = !ze
                      } while (ze);
                      qe = ["brackets", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe
                    } else Fe = We.indexOf(")", Ie + 1), te = We.slice(Ie, Fe + 1), -1 === Fe || ve.test(te) ? qe = ["(", "(", Ie] : (qe = ["brackets", te, Ie, Fe], Ie = Fe);
                    break;
                  case ee:
                  case Qe:
                    ge = Ge === ee ? "'" : '"', Fe = Ie;
                    do {
                      if (ze = !1, Fe = We.indexOf(ge, Fe + 1), -1 === Fe) {
                        if (Ce || Je) {
                          Fe = Ie + 1;
                          break
                        }
                        be("string")
                      }
                      for (Le = Fe; We.charCodeAt(Le - 1) === je;) Le -= 1, ze = !ze
                    } while (ze);
                    qe = ["string", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe;
                    break;
                  case me:
                    pe.lastIndex = Ie + 1, pe.test(We), Fe = 0 === pe.lastIndex ? We.length - 1 : pe.lastIndex - 2, qe = ["at-word", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe;
                    break;
                  case je:
                    for (Fe = Ie, Be = !0; We.charCodeAt(Fe + 1) === je;) Fe += 1, Be = !Be;
                    if (Ge = We.charCodeAt(Fe + 1), Be && Ge !== le && Ge !== ae && Ge !== Me && Ge !== ne && Ge !== Ye && Ge !== Re && (Fe += 1, Se.test(We.charAt(Fe)))) {
                      for (; Se.test(We.charAt(Fe + 1));) Fe += 1;
                      We.charCodeAt(Fe + 1) === ae && (Fe += 1)
                    }
                    qe = ["word", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe;
                    break;
                  default:
                    Ge === le && We.charCodeAt(Ie + 1) === Ne ? (Fe = We.indexOf("*/", Ie + 2) + 1, 0 === Fe && (Ce || Je ? Fe = We.length : be("comment")), qe = ["comment", We.slice(Ie, Fe + 1), Ie, Fe], Ie = Fe) : (ce.lastIndex = Ie + 1, ce.test(We), Fe = 0 === ce.lastIndex ? We.length - 1 : ce.lastIndex - 2, qe = ["word", We.slice(Ie, Fe + 1), Ie, Fe], He.push(qe), Ie = Fe)
                }
                return Ie++, qe
              },
              position: function() {
                return Ie
              }
            }
          }, Vl
        }(),
        je = LM(),
        le = CM(),
        Me = yM(),
        ae = HM();
      const Re = {
        empty: !0,
        space: !0
      };
      return RM = class {
        constructor(ee) {
          this.input = ee, this.root = new Me, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ee,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ee) {
          let Qe, je, Me, ae = new le;
          ae.name = ee[1].slice(1), "" === ae.name && this.unnamedAtrule(ae, ee), this.init(ae, ee[2]);
          let Re = !1,
            ne = !1,
            Ye = [],
            re = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Qe = (ee = this.tokenizer.nextToken())[0], "(" === Qe || "[" === Qe ? re.push("(" === Qe ? ")" : "]") : "{" === Qe && re.length > 0 ? re.push("}") : Qe === re[re.length - 1] && re.pop(), 0 === re.length) {
              if (";" === Qe) {
                ae.source.end = this.nG(ee[2]), ae.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Qe) {
                ne = !0;
                break
              }
              if ("}" === Qe) {
                if (Ye.length > 0) {
                  for (Me = Ye.length - 1, je = Ye[Me]; je && "space" === je[0];) je = Ye[--Me];
                  je && (ae.source.end = this.nG(je[3] || je[2]), ae.source.end.offset++)
                }
                this.end(ee);
                break
              }
              Ye.push(ee)
            } else Ye.push(ee);
            if (this.tokenizer.endOfFile()) {
              Re = !0;
              break
            }
          }
          ae.raws.between = this.spacesAndCommentsFromEnd(Ye), Ye.length ? (ae.raws.afterName = this.spacesAndCommentsFromStart(Ye), this.raw(ae, "params", Ye), Re && (ee = Ye[Ye.length - 1], ae.source.end = this.nG(ee[3] || ee[2]), ae.source.end.offset++, this.spaces = ae.raws.between, ae.raws.between = "")) : (ae.raws.afterName = "", ae.params = ""), ne && (ae.nodes = [], this.current = ae)
        }
        checkMissedSemicolon(ee) {
          let Qe = this.colon(ee);
          if (!1 === Qe) return;
          let je, le = 0;
          for (let Me = Qe - 1; Me >= 0 && (je = ee[Me], "space" === je[0] || (le += 1, 2 !== le)); Me--);
          throw this.input.error("Missed semicolon", "word" === je[0] ? je[3] + 1 : je[2])
        }
        colon(ee) {
          let Qe, je, le, Me = 0;
          for (let [ae, Re] of ee.entries()) {
            if (Qe = Re, je = Qe[0], "(" === je && (Me += 1), ")" === je && (Me -= 1), 0 === Me && ":" === je) {
              if (le) {
                if ("word" === le[0] && "progid" === le[1]) continue;
                return ae
              }
              this.doubleColon(Qe)
            }
            le = Qe
          }
          return !1
        }
        comment(ee) {
          let Qe = new je;
          this.init(Qe, ee[2]), Qe.source.end = this.nG(ee[3] || ee[2]), Qe.source.end.offset++;
          let le = ee[1].slice(2, -2);
          if (/^\s*$/.test(le)) Qe.text = "", Qe.raws.left = le, Qe.raws.right = "";
          else {
            let ee = le.match(/^(\s*)([^]*\S)(\s*)$/);
            Qe.text = ee[2], Qe.raws.left = ee[1], Qe.raws.right = ee[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Qe(this.input)
        }
        decl(Qe, je) {
          let le = new ee;
          this.init(le, Qe[0][2]);
          let Me, ae = Qe[Qe.length - 1];
          for (";" === ae[0] && (this.semicolon = !0, Qe.pop()), le.source.end = this.nG(ae[3] || ae[2] || function(ee) {
              for (let Qe = ee.length - 1; Qe >= 0; Qe--) {
                let je = ee[Qe],
                  le = je[3] || je[2];
                if (le) return le
              }
            }(Qe)), le.source.end.offset++;
            "word" !== Qe[0][0];) 1 === Qe.length && this.unknownWord(Qe), le.raws.before += Qe.shift()[1];
          for (le.source.start = this.nG(Qe[0][2]), le.prop = ""; Qe.length;) {
            let ee = Qe[0][0];
            if (":" === ee || "space" === ee || "comment" === ee) break;
            le.prop += Qe.shift()[1]
          }
          for (le.raws.between = ""; Qe.length;) {
            if (Me = Qe.shift(), ":" === Me[0]) {
              le.raws.between += Me[1];
              break
            }
            "word" === Me[0] && /\w/.test(Me[1]) && this.unknownWord([Me]), le.raws.between += Me[1]
          }
          "_" !== le.prop[0] && "*" !== le.prop[0] || (le.raws.before += le.prop[0], le.prop = le.prop.slice(1));
          let Re, ne = [];
          for (; Qe.length && (Re = Qe[0][0], "space" === Re || "comment" === Re);) ne.push(Qe.shift());
          this.precheckMissedSemicolon(Qe);
          for (let ee = Qe.length - 1; ee >= 0; ee--) {
            if (Me = Qe[ee], "!important" === Me[1].toLowerCase()) {
              le.important = !0;
              let je = this.stringFrom(Qe, ee);
              je = this.spacesFromEnd(Qe) + je, " !important" !== je && (le.raws.important = je);
              break
            }
            if ("important" === Me[1].toLowerCase()) {
              let je = Qe.slice(0),
                Me = "";
              for (let Qe = ee; Qe > 0; Qe--) {
                let ee = je[Qe][0];
                if (0 === Me.trim().indexOf("!") && "space" !== ee) break;
                Me = je.pop()[1] + Me
              }
              0 === Me.trim().indexOf("!") && (le.important = !0, le.raws.important = Me, Qe = je)
            }
            if ("space" !== Me[0] && "comment" !== Me[0]) break
          }
          Qe.some((ee => "space" !== ee[0] && "comment" !== ee[0])) && (le.raws.between += ne.map((ee => ee[1])).join(""), ne = []), this.raw(le, "value", ne.concat(Qe), je), le.value.includes(":") && !je && this.checkMissedSemicolon(Qe)
        }
        doubleColon(ee) {
          throw this.input.error("Double colon", {
            offset: ee[2]
          }, {
            offset: ee[2] + ee[1].length
          })
        }
        emptyRule(ee) {
          let Qe = new ae;
          this.init(Qe, ee[2]), Qe.selector = "", Qe.raws.between = "", this.current = Qe
        }
        end(ee) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.nG(ee[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ee)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.nG(this.tokenizer.position())
        }
        freeSemicolon(ee) {
          if (this.spaces += ee[1], this.current.nodes) {
            let ee = this.current.nodes[this.current.nodes.length - 1];
            ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        nG(ee) {
          let Qe = this.input.fromOffset(ee);
          return {
            column: Qe.col,
            line: Qe.line,
            offset: ee
          }
        }
        init(ee, Qe) {
          this.current.push(ee), ee.source = {
            input: this.input,
            start: this.nG(Qe)
          }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
        }
        other(ee) {
          let Qe = !1,
            je = null,
            le = !1,
            Me = null,
            ae = [],
            Re = ee[1].startsWith("--"),
            ne = [],
            Ye = ee;
          for (; Ye;) {
            if (je = Ye[0], ne.push(Ye), "(" === je || "[" === je) Me || (Me = Ye), ae.push("(" === je ? ")" : "]");
            else if (Re && le && "{" === je) Me || (Me = Ye), ae.push("}");
            else if (0 === ae.length) {
              if (";" === je) {
                if (le) return void this.decl(ne, Re);
                break
              }
              if ("{" === je) return void this.rule(ne);
              if ("}" === je) {
                this.tokenizer.back(ne.pop()), Qe = !0;
                break
              }
              ":" === je && (le = !0)
            } else je === ae[ae.length - 1] && (ae.pop(), 0 === ae.length && (Me = null));
            Ye = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Qe = !0), ae.length > 0 && this.unclosedBracket(Me), Qe && le) {
            if (!Re)
              for (; ne.length && (Ye = ne[ne.length - 1][0], "space" === Ye || "comment" === Ye);) this.tokenizer.back(ne.pop());
            this.decl(ne, Re)
          } else this.unknownWord(ne)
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
        raw(ee, Qe, je, le) {
          let Me, ae, ne, Ye, re = je.length,
            oe = "",
            Ke = !0;
          for (let ie = 0; ie < re; ie += 1) Me = je[ie], ae = Me[0], "space" !== ae || ie !== re - 1 || le ? "comment" === ae ? (Ye = je[ie - 1] ? je[ie - 1][0] : "empty", ne = je[ie + 1] ? je[ie + 1][0] : "empty", Re[Ye] || Re[ne] || "," === oe.slice(-1) ? Ke = !1 : oe += Me[1]) : oe += Me[1] : Ke = !1;
          if (!Ke) {
            let le = je.reduce(((ee, Qe) => ee + Qe[1]), "");
            ee.raws[Qe] = {
              raw: le,
              value: oe
            }
          }
          ee[Qe] = oe
        }
        rule(ee) {
          ee.pop();
          let Qe = new ae;
          this.init(Qe, ee[0][2]), Qe.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Qe, "selector", ee), this.current = Qe
        }
        spacesAndCommentsFromEnd(ee) {
          let Qe, je = "";
          for (; ee.length && (Qe = ee[ee.length - 1][0], "space" === Qe || "comment" === Qe);) je = ee.pop()[1] + je;
          return je
        }
        spacesAndCommentsFromStart(ee) {
          let Qe, je = "";
          for (; ee.length && (Qe = ee[0][0], "space" === Qe || "comment" === Qe);) je += ee.shift()[1];
          return je
        }
        spacesFromEnd(ee) {
          let Qe, je = "";
          for (; ee.length && (Qe = ee[ee.length - 1][0], "space" === Qe);) je = ee.pop()[1] + je;
          return je
        }
        stringFrom(ee, Qe) {
          let je = "";
          for (let le = Qe; le < ee.length; le++) je += ee[le][1];
          return ee.splice(Qe, ee.length - Qe), je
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
        unnamedAtrule(ee, Qe) {
          throw this.input.error("At-rule without name", {
            offset: Qe[2]
          }, {
            offset: Qe[2] + Qe[1].length
          })
        }
      }
    }

    function bM() {
      if (rM) return YM;
      rM = 1;
      let ee = TM(),
        Qe = sM(),
        je = BM();

      function le(ee, le) {
        let Me = new je(ee, le),
          ae = new Qe(Me);
        try {
          ae.parse()
        } catch (Re) {
          throw Re
        }
        return ae.root
      }
      return YM = le, le.default = le, ee.registerParse(le), YM
    }

    function dM() {
      if (KM) return oM;
      KM = 1;
      let {
        isClean: ee,
        my: Qe
      } = vM(), je = zM(), le = hM(), Me = TM(), ae = UM(), Re = (qM(), WM()), ne = bM(), Ye = yM();
      const re = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        oe = {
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

      function ie(ee) {
        return "object" === typeof ee && "function" === typeof ee.then
      }

      function Ae(ee) {
        let Qe = !1,
          je = re[ee.type];
        return "decl" === ee.type ? Qe = ee.prop.toLowerCase() : "atrule" === ee.type && (Qe = ee.name.toLowerCase()), Qe && ee.append ? [je, je + "-" + Qe, 0, je + "Exit", je + "Exit-" + Qe] : Qe ? [je, je + "-" + Qe, je + "Exit", je + "Exit-" + Qe] : ee.append ? [je, 0, je + "Exit"] : [je, je + "Exit"]
      }

      function we(ee) {
        let Qe;
        return Qe = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : Ae(ee), {
          eventIndex: 0,
          events: Qe,
          iterator: 0,
          node: ee,
          visitorIndex: 0,
          visitors: []
        }
      }

      function fe(Qe) {
        return Qe[ee] = !1, Qe.nodes && Qe.nodes.forEach((ee => fe(ee))), Qe
      }
      let Ne = {};
      class Pe {
        constructor(ee, je, le) {
          let ae;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof je || null === je || "root" !== je.type && "document" !== je.type)
            if (je instanceof Pe || je instanceof Re) ae = fe(je.root), je.map && ("undefined" === typeof le.map && (le.map = {}), le.map.inline || (le.map.inline = !1), le.map.prev = je.map);
            else {
              let ee = ne;
              le.syntax && (ee = le.syntax.parse), le.parser && (ee = le.parser), ee.parse && (ee = ee.parse);
              try {
                ae = ee(je, le)
              } catch (Ye) {
                this.processed = !0, this.error = Ye
              }
              ae && !ae[Qe] && Me.rebuild(ae)
            }
          else ae = fe(je);
          this.result = new Re(ee, ae, le), this.helpers = {
            ...Ne,
            postcss: Ne,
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
        handleError(ee, Qe) {
          let je = this.result.lastPlugin;
          try {
            Qe && Qe.addToError(ee), this.error = ee, "CssSyntaxError" !== ee.name || ee.plugin ? je.postcssVersion : (ee.plugin = je.postcssPlugin, ee.setMessage())
          } catch (le) {
            console && console.error && console.error(le)
          }
          return ee
        }
        prepareVisitors() {
          this.listeners = {};
          let ee = (ee, Qe, je) => {
            this.listeners[Qe] || (this.listeners[Qe] = []), this.listeners[Qe].push([ee, je])
          };
          for (let Qe of this.plugins)
            if ("object" === typeof Qe)
              for (let je in Qe) {
                if (!oe[je] && /^[A-Z]/.test(je)) throw new Error(`Unknown event ${je} in ${Qe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Ke[je])
                  if ("object" === typeof Qe[je])
                    for (let le in Qe[je]) ee(Qe, "*" === le ? je : je + "-" + le.toLowerCase(), Qe[je][le]);
                  else "function" === typeof Qe[je] && ee(Qe, je, Qe[je])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ee = 0; ee < this.plugins.length; ee++) {
            let je = this.plugins[ee],
              le = this.runOnRoot(je);
            if (ie(le)) try {
              await le
            } catch (Qe) {
              throw this.handleError(Qe)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qe = this.result.root;
            for (; !Qe[ee];) {
              Qe[ee] = !0;
              let le = [we(Qe)];
              for (; le.length > 0;) {
                let ee = this.visitTick(le);
                if (ie(ee)) try {
                  await ee
                } catch (je) {
                  let ee = le[le.length - 1].node;
                  throw this.handleError(je, ee)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ee, le] of this.listeners.OnceExit) {
                this.result.lastPlugin = ee;
                try {
                  if ("document" === Qe.type) {
                    let ee = Qe.nodes.map((ee => le(ee, this.helpers)));
                    await Promise.all(ee)
                  } else await le(Qe, this.helpers)
                } catch (je) {
                  throw this.handleError(je)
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
                let Qe = this.result.root.nodes.map((Qe => ee.Once(Qe, this.helpers)));
                return ie(Qe[0]) ? Promise.all(Qe) : Qe
              }
              return ee.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ee) return ee(this.result.root, this.result)
          } catch (Qe) {
            throw this.handleError(Qe)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ee = this.result.opts,
            Qe = le;
          ee.syntax && (Qe = ee.syntax.stringify), ee.stringifier && (Qe = ee.stringifier), Qe.stringify && (Qe = Qe.stringify);
          let Me = new je(Qe, this.result.root, this.result.opts).generate();
          return this.result.css = Me[0], this.result.map = Me[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ee of this.plugins) {
            if (ie(this.runOnRoot(ee))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Qe = this.result.root;
            for (; !Qe[ee];) Qe[ee] = !0, this.walkSync(Qe);
            if (this.listeners.OnceExit)
              if ("document" === Qe.type)
                for (let ee of Qe.nodes) this.visitSync(this.listeners.OnceExit, ee);
              else this.visitSync(this.listeners.OnceExit, Qe)
          }
          return this.result
        }
        then(ee, Qe) {
          return this.async().then(ee, Qe)
        }
        toString() {
          return this.css
        }
        visitSync(ee, Qe) {
          for (let [le, Me] of ee) {
            let ee;
            this.result.lastPlugin = le;
            try {
              ee = Me(Qe, this.helpers)
            } catch (je) {
              throw this.handleError(je, Qe.proxyOf)
            }
            if ("root" !== Qe.type && "document" !== Qe.type && !Qe.parent) return !0;
            if (ie(ee)) throw this.getAsyncError()
          }
        }
        visitTick(Qe) {
          let je = Qe[Qe.length - 1],
            {
              node: le,
              visitors: Me
            } = je;
          if ("root" !== le.type && "document" !== le.type && !le.parent) return void Qe.pop();
          if (Me.length > 0 && je.visitorIndex < Me.length) {
            let [ee, Qe] = Me[je.visitorIndex];
            je.visitorIndex += 1, je.visitorIndex === Me.length && (je.visitors = [], je.visitorIndex = 0), this.result.lastPlugin = ee;
            try {
              return Qe(le.toProxy(), this.helpers)
            } catch (Re) {
              throw this.handleError(Re, le)
            }
          }
          if (0 !== je.iterator) {
            let Me, ae = je.iterator;
            for (; Me = le.nodes[le.indexes[ae]];)
              if (le.indexes[ae] += 1, !Me[ee]) return Me[ee] = !0, void Qe.push(we(Me));
            je.iterator = 0, delete le.indexes[ae]
          }
          let ae = je.events;
          for (; je.eventIndex < ae.length;) {
            let Qe = ae[je.eventIndex];
            if (je.eventIndex += 1, 0 === Qe) return void(le.nodes && le.nodes.length && (le[ee] = !0, je.iterator = le.getIterator()));
            if (this.listeners[Qe]) return void(je.visitors = this.listeners[Qe])
          }
          Qe.pop()
        }
        walkSync(Qe) {
          Qe[ee] = !0;
          let je = Ae(Qe);
          for (let le of je)
            if (0 === le) Qe.nodes && Qe.each((Qe => {
              Qe[ee] || this.walkSync(Qe)
            }));
            else {
              let ee = this.listeners[le];
              if (ee && this.visitSync(ee, Qe.toProxy())) return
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
      return Pe.registerPostcss = ee => {
        Ne = ee
      }, oM = Pe, Pe.default = Pe, Ye.registerLazyResult(Pe), ae.registerLazyResult(Pe), oM
    }

    function kM() {
      if (fM) return wM;
      fM = 1;
      let ee = function() {
          if (AM) return iM;
          AM = 1;
          let ee = zM(),
            Qe = hM(),
            je = (qM(), bM());
          const le = WM();
          class Me {
            constructor(je, Me, ae) {
              let Re;
              Me = Me.toString(), this.stringified = !1, this._processor = je, this._css = Me, this._opts = ae, this._map = void 0;
              let ne = Qe;
              this.result = new le(this._processor, Re, this._opts), this.result.css = Me;
              let Ye = this;
              Object.defineProperty(this.result, "root", {
                get: () => Ye.root
              });
              let re = new ee(ne, Re, this._opts, Me);
              if (re.isMap()) {
                let [ee, Qe] = re.generate();
                ee && (this.result.css = ee), Qe && (this.result.map = Qe)
              } else re.clearAnnotation(), this.result.css = re.css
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
            then(ee, Qe) {
              return this.async().then(ee, Qe)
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
              let ee, Qe = je;
              try {
                ee = Qe(this._css, this._opts)
              } catch (le) {
                this.error = le
              }
              if (this.error) throw this.error;
              return this._root = ee, ee
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return iM = Me, Me.default = Me, iM
        }(),
        Qe = dM(),
        je = UM(),
        le = yM();
      class Me {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ee)
        }
        normalize(ee) {
          let Qe = [];
          for (let je of ee)
            if (!0 === je.postcss ? je = je() : je.postcss && (je = je.postcss), "object" === typeof je && Array.isArray(je.plugins)) Qe = Qe.concat(je.plugins);
            else if ("object" === typeof je && je.postcssPlugin) Qe.push(je);
          else if ("function" === typeof je) Qe.push(je);
          else {
            if ("object" !== typeof je || !je.parse && !je.stringify) throw new Error(je + " is not a PostCSS plugin")
          }
          return Qe
        }
        process(je) {
          let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || le.parser || le.stringifier || le.syntax ? new Qe(this, je, le) : new ee(this, je, le)
        }
        use(ee) {
          return this.plugins = this.plugins.concat(this.normalize([ee])), this
        }
      }
      return wM = Me, Me.default = Me, le.registerProcessor(Me), je.registerProcessor(Me), wM
    }
    const OM = ol(function() {
      if (pM) return mM;
      pM = 1;
      let ee = ml(),
        Qe = FM(),
        je = dM(),
        le = TM(),
        Me = kM(),
        ae = hM(),
        Re = function() {
          if (PM) return NM;
          PM = 1;
          let ee = FM(),
            Qe = tM(),
            je = LM(),
            le = CM(),
            Me = BM(),
            ae = yM(),
            Re = HM();

          function ne(Ye, re) {
            if (Array.isArray(Ye)) return Ye.map((ee => ne(ee)));
            let {
              inputs: oe,
              ...Ke
            } = Ye;
            if (oe) {
              re = [];
              for (let ee of oe) {
                let je = {
                  ...ee,
                  __proto__: Me.prototype
                };
                je.map && (je.map = {
                  ...je.map,
                  __proto__: Qe.prototype
                }), re.push(je)
              }
            }
            if (Ke.nodes && (Ke.nodes = Ye.nodes.map((ee => ne(ee, re)))), Ke.source) {
              let {
                inputId: ee,
                ...Qe
              } = Ke.source;
              Ke.source = Qe, null != ee && (Ke.source.input = re[ee])
            }
            if ("root" === Ke.type) return new ae(Ke);
            if ("decl" === Ke.type) return new ee(Ke);
            if ("rule" === Ke.type) return new Re(Ke);
            if ("comment" === Ke.type) return new je(Ke);
            if ("atrule" === Ke.type) return new le(Ke);
            throw new Error("Unknown node type: " + Ye.type)
          }
          return NM = ne, ne.default = ne, NM
        }(),
        ne = UM(),
        Ye = JM(),
        re = LM(),
        oe = CM(),
        Ke = WM(),
        ie = BM(),
        Ae = bM(),
        we = IM(),
        fe = HM(),
        Ne = yM(),
        Pe = GM();

      function me() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return 1 === Qe.length && Array.isArray(Qe[0]) && (Qe = Qe[0]), new Me(Qe)
      }
      return me.plugin = function(ee, Qe) {
        let je, le = !1;

        function ae() {
          console && console.warn && !le && (le = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let je = Qe(...arguments);
          return je.postcssPlugin = ee, je.postcssVersion = (new Me).version, je
        }
        return Object.defineProperty(ae, "postcss", {
          get: () => (je || (je = ae()), je)
        }), ae.process = function(ee, Qe, je) {
          return me([ae(je)]).process(ee, Qe)
        }, ae
      }, me.stringify = ae, me.parse = Ae, me.fromJSON = Re, me.list = we, me.comment = ee => new re(ee), me.atRule = ee => new oe(ee), me.decl = ee => new Qe(ee), me.rule = ee => new fe(ee), me.root = ee => new Ne(ee), me.document = ee => new ne(ee), me.CssSyntaxError = ee, me.Declaration = Qe, me.lD = le, me.Processor = Me, me.Document = ne, me.Comment = re, me.Warning = Ye, me.AtRule = oe, me.Result = Ke, me.Input = ie, me.Rule = fe, me.Root = Ne, me.Node = Pe, je.registerPostcss(me), mM = me, me.default = me, mM
    }());
    OM.stringify, OM.fromJSON, OM.plugin, OM.parse, OM.list, OM.document, OM.comment, OM.atRule, OM.rule, OM.decl, OM.root, OM.CssSyntaxError, OM.Declaration, OM.lD, OM.Processor, OM.Document, OM.Comment, OM.Warning, OM.AtRule, OM.Result, OM.Input, OM.Rule, OM.Root, OM.Node;
    var XM = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(XM || {});

    function xM(ee) {
      const Qe = [];
      for (const je in ee) {
        const le = ee[je];
        if ("string" !== typeof le) continue;
        const Me = DM(je);
        Qe.push(`${Me}: ${le};`)
      }
      return Qe.join(" ")
    }
    const EM = /-([a-z])/g,
      VM = /^--[a-zA-Z0-9-]+$/,
      uM = ee => VM.test(ee) ? ee : ee.replace(EM, ((ee, Qe) => Qe ? Qe.toUpperCase() : "")),
      ZM = /\B([A-Z])/g,
      DM = ee => ee.replace(ZM, "-$1").toLowerCase();
    class ea {
      constructor() {
        Rl(this, "parentElement", null), Rl(this, "parentNode", null), Rl(this, "ownerDocument"), Rl(this, "firstChild", null), Rl(this, "lastChild", null), Rl(this, "previousSibling", null), Rl(this, "nextSibling", null), Rl(this, "ELEMENT_NODE", 1), Rl(this, "TEXT_NODE", 3), Rl(this, "nodeType"), Rl(this, "nodeName"), Rl(this, "RRNodeType")
      }
      get childNodes() {
        const ee = [];
        let Qe = this.firstChild;
        for (; Qe;) ee.push(Qe), Qe = Qe.nextSibling;
        return ee
      }
      contains(ee) {
        if (!(ee instanceof ea)) return !1;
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
      insertBefore(ee, Qe) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ee) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Qa extends ea {
      constructor() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        super(Qe), Rl(this, "nodeType", 9), Rl(this, "nodeName", "#document"), Rl(this, "compatMode", "CSS1Compat"), Rl(this, "RRNodeType", XM.Document), Rl(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ee => ee.RRNodeType === XM.Element && "HTML" === ee.tagName)) || null
      }
      get body() {
        var ee;
        return (null == (ee = this.documentElement) ? void 0 : ee.childNodes.find((ee => ee.RRNodeType === XM.Element && "BODY" === ee.tagName))) || null
      }
      get head() {
        var ee;
        return (null == (ee = this.documentElement) ? void 0 : ee.childNodes.find((ee => ee.RRNodeType === XM.Element && "HEAD" === ee.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ee) {
        const Qe = ee.RRNodeType;
        if ((Qe === XM.Element || Qe === XM.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Qe))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Qe===XM.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const je = oa(this, ee);
        return je.parentElement = null, je
      }
      insertBefore(ee, Qe) {
        const je = ee.RRNodeType;
        if ((je === XM.Element || je === XM.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === je))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${je===XM.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const le = Ka(this, ee, Qe);
        return le.parentElement = null, le
      }
      removeChild(ee) {
        return ia(this, ee)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ee) {
        let Qe;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ee ? Qe = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ee && (Qe = "-//W3C//DTD HTML 4.0 Transitional//EN"), Qe) {
          const ee = this.createDocumentType("html", Qe, "");
          this.open(), this.appendChild(ee)
        }
      }
      createDocument(ee, Qe, je) {
        return new Qa
      }
      createDocumentType(ee, Qe, je) {
        const le = new ja(ee, Qe, je);
        return le.ownerDocument = this, le
      }
      createElement(ee) {
        const Qe = new la(ee);
        return Qe.ownerDocument = this, Qe
      }
      createElementNS(ee, Qe) {
        return this.createElement(Qe)
      }
      createTextNode(ee) {
        const Qe = new Ra(ee);
        return Qe.ownerDocument = this, Qe
      }
      createComment(ee) {
        const Qe = new na(ee);
        return Qe.ownerDocument = this, Qe
      }
      createCDATASection(ee) {
        const Qe = new Ya(ee);
        return Qe.ownerDocument = this, Qe
      }
      toString() {
        return "RRDocument"
      }
    }
    class ja extends ea {
      constructor(ee, Qe, je) {
        super(), Rl(this, "nodeType", 10), Rl(this, "RRNodeType", XM.DocumentType), Rl(this, "name"), Rl(this, "publicId"), Rl(this, "systemId"), Rl(this, "textContent", null), this.name = ee, this.publicId = Qe, this.systemId = je, this.nodeName = ee
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class la extends ea {
      constructor(ee) {
        super(), Rl(this, "nodeType", 1), Rl(this, "RRNodeType", XM.Element), Rl(this, "tagName"), Rl(this, "attributes", {}), Rl(this, "shadowRoot", null), Rl(this, "scrollLeft"), Rl(this, "scrollTop"), this.tagName = ee.toUpperCase(), this.nodeName = ee.toUpperCase()
      }
      get textContent() {
        let ee = "";
        return this.childNodes.forEach((Qe => ee += Qe.textContent)), ee
      }
      set textContent(ee) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ee))
      }
      get classList() {
        return new ra(this.attributes.class, (ee => {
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
            const Qe = {},
              je = /:(.+)/;
            return ee.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ee) {
              if (ee) {
                const le = ee.split(je);
                le.length > 1 && (Qe[uM(le[0].trim())] = le[1].trim())
              }
            })), Qe
          }(this.attributes.style) : {},
          Qe = /\B([A-Z])/g;
        return ee.setProperty = (je, le, Me) => {
          if (Qe.test(je)) return;
          const ae = uM(je);
          le ? ee[ae] = le : delete ee[ae], "important" === Me && (ee[ae] += " !important"), this.attributes.style = xM(ee)
        }, ee.removeProperty = je => {
          if (Qe.test(je)) return "";
          const le = uM(je),
            Me = ee[le] || "";
          return delete ee[le], this.attributes.style = xM(ee), Me
        }, ee
      }
      getAttribute(ee) {
        return void 0 === this.attributes[ee] ? null : this.attributes[ee]
      }
      setAttribute(ee, Qe) {
        this.attributes[ee] = Qe
      }
      setAttributeNS(ee, Qe, je) {
        this.setAttribute(Qe, je)
      }
      removeAttribute(ee) {
        delete this.attributes[ee]
      }
      appendChild(ee) {
        return oa(this, ee)
      }
      insertBefore(ee, Qe) {
        return Ka(this, ee, Qe)
      }
      removeChild(ee) {
        return ia(this, ee)
      }
      attachShadow(ee) {
        const Qe = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Qe, Qe
      }
      dispatchEvent(ee) {
        return !0
      }
      toString() {
        let ee = "";
        for (const Qe in this.attributes) ee += `${Qe}="${this.attributes[Qe]}" `;
        return `${this.tagName} ${ee}`
      }
    }
    class Ma extends la {
      constructor() {
        super(...arguments), Rl(this, "currentTime"), Rl(this, "volume"), Rl(this, "paused"), Rl(this, "muted"), Rl(this, "playbackRate"), Rl(this, "loop")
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
    class aa extends la {
      constructor() {
        super(...arguments), Rl(this, "tagName", "DIALOG"), Rl(this, "nodeName", "DIALOG")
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
    class Ra extends ea {
      constructor(ee) {
        super(), Rl(this, "nodeType", 3), Rl(this, "nodeName", "#text"), Rl(this, "RRNodeType", XM.Text), Rl(this, "data"), this.data = ee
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
    class na extends ea {
      constructor(ee) {
        super(), Rl(this, "nodeType", 8), Rl(this, "nodeName", "#comment"), Rl(this, "RRNodeType", XM.Comment), Rl(this, "data"), this.data = ee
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
    class Ya extends ea {
      constructor(ee) {
        super(), Rl(this, "nodeName", "#cdata-section"), Rl(this, "nodeType", 4), Rl(this, "RRNodeType", XM.CDATA), Rl(this, "data"), this.data = ee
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
    class ra {
      constructor(ee, Qe) {
        var je = this;
        if (Rl(this, "onChange"), Rl(this, "classes", []), Rl(this, "add", (function() {
            for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
            for (const Me of Qe) {
              const ee = String(Me);
              je.classes.indexOf(ee) >= 0 || je.classes.push(ee)
            }
            je.onChange && je.onChange(je.classes.join(" "))
          })), Rl(this, "remove", (function() {
            for (var ee = arguments.length, Qe = new Array(ee), le = 0; le < ee; le++) Qe[le] = arguments[le];
            je.classes = je.classes.filter((ee => -1 === Qe.indexOf(ee))), je.onChange && je.onChange(je.classes.join(" "))
          })), ee) {
          const Qe = ee.trim().split(/\s+/);
          this.classes.push(...Qe)
        }
        this.onChange = Qe
      }
    }

    function oa(ee, Qe) {
      return Qe.parentNode && Qe.parentNode.removeChild(Qe), ee.lastChild ? (ee.lastChild.nextSibling = Qe, Qe.previousSibling = ee.lastChild) : (ee.firstChild = Qe, Qe.previousSibling = null), ee.lastChild = Qe, Qe.nextSibling = null, Qe.parentNode = ee, Qe.parentElement = ee, Qe.ownerDocument = ee.ownerDocument, Qe
    }

    function Ka(ee, Qe, je) {
      if (!je) return oa(ee, Qe);
      if (je.parentNode !== ee) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Qe === je || (Qe.parentNode && Qe.parentNode.removeChild(Qe), Qe.previousSibling = je.previousSibling, je.previousSibling = Qe, Qe.nextSibling = je, Qe.previousSibling ? Qe.previousSibling.nextSibling = Qe : ee.firstChild = Qe, Qe.parentElement = ee, Qe.parentNode = ee, Qe.ownerDocument = ee.ownerDocument), Qe
    }

    function ia(ee, Qe) {
      if (Qe.parentNode !== ee) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Qe.previousSibling ? Qe.previousSibling.nextSibling = Qe.nextSibling : ee.firstChild = Qe.nextSibling, Qe.nextSibling ? Qe.nextSibling.previousSibling = Qe.previousSibling : ee.lastChild = Qe.previousSibling, Qe.previousSibling = null, Qe.nextSibling = null, Qe.parentElement = null, Qe.parentNode = null, Qe
    }
    var Aa = (ee => (ee[ee.PLACEHOLDER = 0] = "PLACEHOLDER", ee[ee.ELEMENT_NODE = 1] = "ELEMENT_NODE", ee[ee.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ee[ee.TEXT_NODE = 3] = "TEXT_NODE", ee[ee.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ee[ee.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ee[ee.ENTITY_NODE = 6] = "ENTITY_NODE", ee[ee.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ee[ee.COMMENT_NODE = 8] = "COMMENT_NODE", ee[ee.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ee[ee.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ee[ee.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ee))(Aa || {});
    const wa = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      fa = {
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
    let Na = null;

    function Pa(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qe.mirror || Qe.ownerDocument.mirror;
      ee = function(ee, Qe, je, le) {
          var Me;
          je.afterAppend && !Na && (Na = new WeakSet, setTimeout((() => {
            Na = null
          }), 0));
          if (!ca(ee, Qe)) {
            const ae = pa(Qe, je.mirror, le);
            null == (Me = ee.parentNode) || Me.replaceChild(ae, ee), ee = ae
          }
          switch (Qe.RRNodeType) {
            case XM.Document:
              if (!va(ee, Qe, je.mirror, le)) {
                const Me = le.getMeta(Qe);
                Me && (je.mirror.removeNodeFromMap(ee), ee.close(), ee.open(), je.mirror.add(ee, Me), null == Na || Na.add(ee))
              }
              break;
            case XM.Element: {
              const Me = ee,
                ae = Qe;
              switch (ae.tagName) {
                case "IFRAME": {
                  const Me = ee.contentDocument;
                  if (!Me) break;
                  Pa(Me, Qe.contentDocument, je, le);
                  break
                }
              }
              ae.shadowRoot && (Me.shadowRoot || Me.attachShadow({
                  mode: "open"
                }), ma(Me.shadowRoot, ae.shadowRoot, je, le)),
                function(ee, Qe, je) {
                  const le = ee.attributes,
                    Me = Qe.attributes;
                  for (const Re in Me) {
                    const le = Me[Re],
                      ne = je.getMeta(Qe);
                    if ((null == ne ? void 0 : ne.isSVG) && wa[Re]) ee.setAttributeNS(wa[Re], Re, le);
                    else if ("CANVAS" === Qe.tagName && "rr_dataURL" === Re) {
                      const Qe = document.createElement("img");
                      Qe.src = le, Qe.onload = () => {
                        const je = ee.getContext("2d");
                        je && je.drawImage(Qe, 0, 0, Qe.width, Qe.height)
                      }
                    } else {
                      if ("IFRAME" === Qe.tagName && "srcdoc" === Re) continue;
                      try {
                        ee.setAttribute(Re, le)
                      } catch (ae) {
                        console.warn(ae)
                      }
                    }
                  }
                  for (const {
                      name: Re
                    }
                    of Array.from(le)) Re in Me || ee.removeAttribute(Re);
                  Qe.scrollLeft && (ee.scrollLeft = Qe.scrollLeft), Qe.scrollTop && (ee.scrollTop = Qe.scrollTop)
                }(Me, ae, le);
              break
            }
          }
          return ee
        }(ee, Qe, je, le), ma(ee, Qe, je, le),
        function(ee, Qe, je) {
          var le;
          switch (Qe.RRNodeType) {
            case XM.Document: {
              const ee = Qe.scrollData;
              ee && je.applyScroll(ee, !0);
              break
            }
            case XM.Element: {
              const le = ee,
                ae = Qe;
              switch (ae.scrollData && je.applyScroll(ae.scrollData, !0), ae.inputData && je.applyInput(ae.inputData), ae.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Qe = ee,
                    je = ae;
                  void 0 !== je.paused && (je.paused ? Qe.pause() : Qe.play()), void 0 !== je.muted && (Qe.muted = je.muted), void 0 !== je.volume && (Qe.volume = je.volume), void 0 !== je.currentTime && (Qe.currentTime = je.currentTime), void 0 !== je.playbackRate && (Qe.playbackRate = je.playbackRate), void 0 !== je.loop && (Qe.loop = je.loop);
                  break
                }
                case "CANVAS": {
                  const Me = Qe;
                  if (null !== Me.rr_dataURL) {
                    const ee = document.createElement("img");
                    ee.onload = () => {
                      const Qe = le.getContext("2d");
                      Qe && Qe.drawImage(ee, 0, 0, ee.width, ee.height)
                    }, ee.src = Me.rr_dataURL
                  }
                  Me.canvasMutations.forEach((Qe => je.applyCanvas(Qe.event, Qe.mutation, ee)));
                  break
                }
                case "STYLE": {
                  const ee = le.sheet;
                  ee && Qe.rules.forEach((Qe => je.applyStyleSheetMutation(Qe, ee)));
                  break
                }
                case "DIALOG": {
                  const ee = le,
                    Qe = ae,
                    je = ee.open,
                    Re = ee.matches("dialog:modal"),
                    ne = Qe.open,
                    Ye = Qe.isModal,
                    re = Re !== Ye,
                    oe = je !== ne;
                  if ((re || je && oe) && ee.close(), ne && (oe || re)) try {
                    Ye ? ee.showModal() : ee.show()
                  } catch (Me) {
                    console.warn(Me)
                  }
                  break
                }
              }
              break
            }
            case XM.Text:
            case XM.Comment:
            case XM.CDATA:
              ee.textContent !== Qe.data && (ee.textContent = Qe.data)
          }(null == Na ? void 0 : Na.has(ee)) && (Na.delete(ee), null == (le = je.afterAppend) || le.call(je, ee, je.mirror.getId(ee)))
        }(ee, Qe, je)
    }

    function ma(ee, Qe, je, le) {
      const Me = Array.from(ee.childNodes),
        ae = Qe.childNodes;
      if (0 === Me.length && 0 === ae.length) return;
      let Re, ne, Ye = 0,
        re = Me.length - 1,
        oe = 0,
        Ke = ae.length - 1,
        ie = Me[Ye],
        Ae = Me[re],
        we = ae[oe],
        fe = ae[Ke];
      for (; Ye <= re && oe <= Ke;)
        if (void 0 === ie) ie = Me[++Ye];
        else if (void 0 === Ae) Ae = Me[--re];
      else if (va(ie, we, je.mirror, le)) ie = Me[++Ye], we = ae[++oe];
      else if (va(Ae, fe, je.mirror, le)) Ae = Me[--re], fe = ae[--Ke];
      else if (va(ie, fe, je.mirror, le)) {
        try {
          ee.insertBefore(ie, Ae.nextSibling)
        } catch (me) {
          console.warn(me)
        }
        ie = Me[++Ye], fe = ae[--Ke]
      } else if (va(Ae, we, je.mirror, le)) {
        try {
          ee.insertBefore(Ae, ie)
        } catch (me) {
          console.warn(me)
        }
        Ae = Me[--re], we = ae[++oe]
      } else {
        if (!Re) {
          Re = {};
          for (let ee = Ye; ee <= re; ee++) {
            const Qe = Me[ee];
            Qe && je.mirror.hasNode(Qe) && (Re[je.mirror.getId(Qe)] = ee)
          }
        }
        ne = Re[le.getId(we)];
        const Qe = Me[ne];
        if (void 0 !== ne && Qe && va(Qe, we, je.mirror, le)) {
          try {
            ee.insertBefore(Qe, ie)
          } catch (me) {
            console.warn(me)
          }
          Me[ne] = void 0
        } else {
          const Qe = pa(we, je.mirror, le);
          "#document" === ee.nodeName && ie && (Qe.nodeType === Qe.DOCUMENT_TYPE_NODE && ie.nodeType === ie.DOCUMENT_TYPE_NODE || Qe.nodeType === Qe.ELEMENT_NODE && ie.nodeType === ie.ELEMENT_NODE) && (ee.removeChild(ie), je.mirror.removeNodeFromMap(ie), ie = Me[++Ye]);
          try {
            ee.insertBefore(Qe, ie || null)
          } catch (me) {
            console.warn(me)
          }
        }
        we = ae[++oe]
      }
      if (Ye > re) {
        const Qe = ae[Ke + 1];
        let Me = null;
        for (Qe && (Me = je.mirror.wRe(le.getId(Qe))); oe <= Ke; ++oe) {
          const Qe = pa(ae[oe], je.mirror, le);
          try {
            ee.insertBefore(Qe, Me)
          } catch (me) {
            console.warn(me)
          }
        }
      } else if (oe > Ke)
        for (; Ye <= re; Ye++) {
          const Qe = Me[Ye];
          if (Qe && Qe.parentNode === ee) try {
            ee.removeChild(Qe), je.mirror.removeNodeFromMap(Qe)
          } catch (me) {
            console.warn(me)
          }
        }
      let Ne = ee.firstChild,
        Pe = Qe.firstChild;
      for (; null !== Ne && null !== Pe;) Pa(Ne, Pe, je, le), Ne = Ne.nextSibling, Pe = Pe.nextSibling
    }

    function pa(ee, Qe, je) {
      const le = je.getId(ee),
        Me = je.getMeta(ee);
      let ae = null;
      if (le > -1 && (ae = Qe.wRe(le)), null !== ae && ca(ae, ee)) return ae;
      switch (ee.RRNodeType) {
        case XM.Document:
          ae = new Document;
          break;
        case XM.DocumentType:
          ae = document.implementation.createDocumentType(ee.name, ee.publicId, ee.systemId);
          break;
        case XM.Element: {
          let Qe = ee.tagName.toLowerCase();
          Qe = fa[Qe] || Qe, ae = Me && "isSVG" in Me && (null == Me ? void 0 : Me.isSVG) ? document.createElementNS(wa.svg, Qe) : document.createElement(ee.tagName);
          break
        }
        case XM.Text:
          ae = document.createTextNode(ee.data);
          break;
        case XM.Comment:
          ae = document.createComment(ee.data);
          break;
        case XM.CDATA:
          ae = document.createCDATASection(ee.data)
      }
      Me && Qe.add(ae, {
        ...Me
      });
      try {
        null == Na || Na.add(ae)
      } catch (Re) {}
      return ae
    }

    function ca(ee, Qe) {
      return ee.nodeType === Qe.nodeType && (ee.nodeType !== ee.ELEMENT_NODE || ee.tagName.toUpperCase() === Qe.tagName)
    }

    function va(ee, Qe, je, le) {
      const Me = je.getId(ee),
        ae = le.getId(Qe);
      return -1 !== Me && Me === ae && ca(ee, Qe)
    }
    class Sa extends Qa {
      constructor(ee) {
        super(), Rl(this, "UNSERIALIZED_STARTING_ID", -2), Rl(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Rl(this, "mirror", new Wa), Rl(this, "scrollData", null), ee && (this.mirror = ee)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ee, Qe, je) {
        return new Sa
      }
      createDocumentType(ee, Qe, je) {
        const le = new ha(ee, Qe, je);
        return le.ownerDocument = this, le
      }
      createElement(ee) {
        const Qe = ee.toUpperCase();
        let je;
        switch (Qe) {
          case "AUDIO":
          case "VIDEO":
            je = new Fa(Qe);
            break;
          case "IFRAME":
            je = new za(Qe, this.mirror);
            break;
          case "CANVAS":
            je = new ta(Qe);
            break;
          case "STYLE":
            je = new Ba(Qe);
            break;
          case "DIALOG":
            je = new ga(Qe);
            break;
          default:
            je = new Ga(Qe)
        }
        return je.ownerDocument = this, je
      }
      createComment(ee) {
        const Qe = new Ta(ee);
        return Qe.ownerDocument = this, Qe
      }
      createCDATASection(ee) {
        const Qe = new Ua(ee);
        return Qe.ownerDocument = this, Qe
      }
      createTextNode(ee) {
        const Qe = new La(ee);
        return Qe.ownerDocument = this, Qe
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const ha = ja;
    class Ga extends la {
      constructor() {
        super(...arguments), Rl(this, "inputData", null), Rl(this, "scrollData", null)
      }
    }
    class Fa extends Ma {}
    class ga extends aa {}
    class ta extends Ga {
      constructor() {
        super(...arguments), Rl(this, "rr_dataURL", null), Rl(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Ba extends Ga {
      constructor() {
        super(...arguments), Rl(this, "rules", [])
      }
    }
    class za extends Ga {
      constructor(ee, Qe) {
        super(ee), Rl(this, "contentDocument", new Sa), this.contentDocument.mirror = Qe
      }
    }
    const La = Ra,
      Ta = na,
      Ua = Ya;

    function qa(ee, Qe, je, le) {
      let Me;
      switch (ee.nodeType) {
        case Aa.DOCUMENT_NODE:
          le && "IFRAME" === le.nodeName ? Me = le.contentDocument : (Me = Qe, Me.compatMode = ee.compatMode);
          break;
        case Aa.DOCUMENT_TYPE_NODE: {
          const je = ee;
          Me = Qe.createDocumentType(je.name, je.publicId, je.systemId);
          break
        }
        case Aa.ELEMENT_NODE: {
          const je = ee,
            le = (ae = je) instanceof HTMLFormElement ? "FORM" : ae.tagName.toUpperCase();
          Me = Qe.createElement(le);
          const Re = Me;
          for (const {
              name: ee,
              value: Qe
            }
            of Array.from(je.attributes)) Re.attributes[ee] = Qe;
          je.scrollLeft && (Re.scrollLeft = je.scrollLeft), je.scrollTop && (Re.scrollTop = je.scrollTop);
          break
        }
        case Aa.TEXT_NODE:
          Me = Qe.createTextNode(ee.textContent || "");
          break;
        case Aa.CDATA_SECTION_NODE:
          Me = Qe.createCDATASection(ee.data);
          break;
        case Aa.COMMENT_NODE:
          Me = Qe.createComment(ee.textContent || "");
          break;
        case Aa.DOCUMENT_FRAGMENT_NODE:
          Me = le.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var ae;
      let Re = je.getMeta(ee);
      return Qe instanceof Sa && (Re || (Re = Ca(Me, Qe.unserializedId), je.add(ee, Re)), Qe.mirror.add(Me, {
        ...Re
      })), Me
    }

    function Ja(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new rl,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Sa;
      return function ee(le, Me) {
        const ae = qa(le, je, Qe, Me);
        if (null !== ae)
          if ("IFRAME" !== (null == Me ? void 0 : Me.nodeName) && le.nodeType !== Aa.DOCUMENT_FRAGMENT_NODE && (null == Me || Me.appendChild(ae), ae.parentNode = Me, ae.parentElement = Me), "IFRAME" === le.nodeName) {
            const Qe = le.contentDocument;
            Qe && ee(Qe, ae)
          } else le.nodeType !== Aa.DOCUMENT_NODE && le.nodeType !== Aa.ELEMENT_NODE && le.nodeType !== Aa.DOCUMENT_FRAGMENT_NODE || (le.nodeType === Aa.ELEMENT_NODE && le.shadowRoot && ee(le.shadowRoot, ae), le.childNodes.forEach((Qe => ee(Qe, ae))))
      }(ee, null), je
    }
    class Wa {
      constructor() {
        Rl(this, "idNodeMap", new Map), Rl(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Qe;
        if (!ee) return -1;
        return (null == (Qe = this.getMeta(ee)) ? void 0 : Qe.id) ?? -1
      }
      wRe(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Qe = this.getId(ee);
        this.idNodeMap.delete(Qe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Qe) {
        const je = Qe.id;
        this.idNodeMap.set(je, ee), this.nodeMetaMap.set(ee, Qe)
      }
      replace(ee, Qe) {
        const je = this.wRe(ee);
        if (je) {
          const ee = this.nodeMetaMap.get(je);
          ee && this.nodeMetaMap.set(Qe, ee)
        }
        this.idNodeMap.set(ee, Qe)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Ca(ee, Qe) {
      switch (ee.RRNodeType) {
        case XM.Document:
          return {
            id: Qe, type: ee.RRNodeType, childNodes: []
          };
        case XM.DocumentType: {
          const je = ee;
          return {
            id: Qe,
            type: ee.RRNodeType,
            name: je.name,
            publicId: je.publicId,
            systemId: je.systemId
          }
        }
        case XM.Element:
          return {
            id: Qe, type: ee.RRNodeType, tagName: ee.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case XM.Text:
        case XM.Comment:
          return {
            id: Qe, type: ee.RRNodeType, textContent: ee.textContent || ""
          };
        case XM.CDATA:
          return {
            id: Qe, type: ee.RRNodeType, textContent: ""
          }
      }
    }
    const ya = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Ia = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Ha = {},
      sa = {};

    function ba(ee) {
      if (Ha[ee]) return Ha[ee];
      const Qe = globalThis[ee],
        je = Qe.prototype,
        le = ee in ya ? ya[ee] : void 0,
        Me = Boolean(le && le.every((ee => {
          var Qe, le;
          return Boolean(null == (le = null == (Qe = Object.getOwnPropertyDescriptor(je, ee)) ? void 0 : Qe.get) ? void 0 : le.toString().includes("[native code]"))
        }))),
        ae = ee in Ia ? Ia[ee] : void 0,
        Re = Boolean(ae && ae.every((ee => {
          var Qe;
          return "function" === typeof je[ee] && (null == (Qe = je[ee]) ? void 0 : Qe.toString().includes("[native code]"))
        })));
      if (Me && Re && !globalThis.Zone) return Ha[ee] = Qe.prototype, Qe.prototype;
      try {
        const le = document.createElement("iframe");
        le.style.display = "none", document.body.appendChild(le);
        const Me = le.contentWindow;
        if (!Me) return Qe.prototype;
        const ae = Me[ee].prototype;
        if (!ae) return le.remove(), je;
        const Re = navigator.userAgent;
        return Re.includes("Safari") && !Re.includes("Chrome") ? (le.classList.add("rr-block"), le.setAttribute("__rrwebUntaintedMutationObserver", ""), sa[ee] = () => le.remove()) : le.remove(), Ha[ee] = ae
      } catch {
        return je
      }
    }
    const da = {};

    function ka(ee, Qe, je) {
      var le, Me;
      const ae = null == (le = da[ee]) ? void 0 : le[je];
      if (ae) return ae.call(Qe);
      const Re = ba(ee),
        ne = null == (Me = Object.getOwnPropertyDescriptor(Re, je)) ? void 0 : Me.get;
      return ne ? ((da[ee] || (da[ee] = {}))[je] = ne, ne.call(Qe)) : Qe[je]
    }
    const Oa = {};

    function Xa(ee, Qe, je) {
      const le = `${ee}.${String(je)}`;
      if (Oa[le]) return Oa[le].bind(Qe);
      const Me = ba(ee)[je];
      return "function" !== typeof Me ? Qe[je] : (Oa[le] = Me, Me.bind(Qe))
    }

    function xa() {
      return [ba("MutationObserver").constructor, sa.MutationObserver ?? (() => {})]
    }
    let Ea = Date.now;

    function Va(ee, Qe, je) {
      try {
        if (!(Qe in ee)) return () => {};
        const le = ee[Qe],
          Me = je(le);
        return "function" === typeof Me && (Me.prototype = Me.prototype || {}, Object.defineProperties(Me, {
          __rrweb_original__: {
            enumerable: !1,
            value: le
          }
        })), ee[Qe] = Me, () => {
          ee[Qe] = le
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ea = () => (new Date).getTime());
    const ua = {
      ownerDocument: function(ee) {
        return ka("Node", ee, "ownerDocument")
      },
      childNodes: function(ee) {
        return ka("Node", ee, "childNodes")
      },
      parentNode: function(ee) {
        return ka("Node", ee, "parentNode")
      },
      parentElement: function(ee) {
        return ka("Node", ee, "parentElement")
      },
      textContent: function(ee) {
        return ka("Node", ee, "textContent")
      },
      firstChild: function(ee) {
        return ka("Node", ee, "firstChild")
      },
      lastChild: function(ee) {
        return ka("Node", ee, "lastChild")
      },
      nextSibling: function(ee) {
        return ka("Node", ee, "nextSibling")
      },
      previousSibling: function(ee) {
        return ka("Node", ee, "previousSibling")
      },
      contains: function(ee, Qe) {
        return Xa("Node", ee, "contains")(Qe)
      },
      getRootNode: function(ee) {
        return Xa("Node", ee, "getRootNode")()
      },
      host: function(ee) {
        return ee && "host" in ee ? ka("ShadowRoot", ee, "host") : null
      },
      styleSheets: function(ee) {
        return ee.styleSheets
      },
      shadowRoot: function(ee) {
        return ee && "shadowRoot" in ee ? ka("Element", ee, "shadowRoot") : null
      },
      querySelector: function(ee, Qe) {
        return ka("Element", ee, "querySelector")(Qe)
      },
      querySelectorAll: function(ee, Qe) {
        return ka("Element", ee, "querySelectorAll")(Qe)
      },
      nowTimestamp: Ea,
      mutationObserverCtor: xa,
      patch: Va
    };

    function Za(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const le = {
        capture: !0,
        passive: !0
      };
      return je.addEventListener(ee, Qe, le), () => je.removeEventListener(ee, Qe, le)
    }
    const Da = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let eR = {
      map: {},
      getId: () => (console.error(Da), -1),
      wRe: () => (console.error(Da), null),
      removeNodeFromMap() {
        console.error(Da)
      },
      has: () => (console.error(Da), !1),
      reset() {
        console.error(Da)
      }
    };

    function QR(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        le = null,
        Me = 0;
      return function() {
        for (var ae = arguments.length, Re = new Array(ae), ne = 0; ne < ae; ne++) Re[ne] = arguments[ne];
        const Ye = Date.now();
        Me || !1 !== je.leading || (Me = Ye);
        const re = Qe - (Ye - Me),
          oe = this;
        re <= 0 || re > Qe ? (le && (clearTimeout(le), le = null), Me = Ye, ee.apply(oe, Re)) : le || !1 === je.trailing || (le = setTimeout((() => {
          Me = !1 === je.leading ? 0 : Date.now(), le = null, ee.apply(oe, Re)
        }), re))
      }
    }

    function jR(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const ae = Me.Object.getOwnPropertyDescriptor(ee, Qe);
      return Me.Object.defineProperty(ee, Qe, le ? je : {
        set(ee) {
          setTimeout((() => {
            je.set.call(this, ee)
          }), 0), ae && ae.set && ae.set.call(this, ee)
        }
      }), () => jR(ee, Qe, ae || {}, !0)
    }

    function lR(ee) {
      var Qe, je, le, Me;
      const ae = ee.document;
      return {
        left: ae.scrollingElement ? ae.scrollingElement.scrollLeft : void 0 !== ee.pageXOffset ? ee.pageXOffset : ae.documentElement.scrollLeft || (null == ae ? void 0 : ae.body) && (null == (Qe = ua.parentElement(ae.body)) ? void 0 : Qe.scrollLeft) || (null == (je = null == ae ? void 0 : ae.body) ? void 0 : je.scrollLeft) || 0,
        top: ae.scrollingElement ? ae.scrollingElement.scrollTop : void 0 !== ee.pageYOffset ? ee.pageYOffset : (null == ae ? void 0 : ae.documentElement.scrollTop) || (null == ae ? void 0 : ae.body) && (null == (le = ua.parentElement(ae.body)) ? void 0 : le.scrollTop) || (null == (Me = null == ae ? void 0 : ae.body) ? void 0 : Me.scrollTop) || 0
      }
    }

    function MR() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function aR() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function RR(ee) {
      if (!ee) return null;
      return ee.nodeType === ee.ELEMENT_NODE ? ee : ua.parentElement(ee)
    }

    function nR(ee, Qe, je, le) {
      if (!ee) return !1;
      const Me = RR(ee);
      if (!Me) return !1;
      try {
        if ("string" === typeof Qe) {
          if (Me.classList.contains(Qe)) return !0;
          if (le && null !== Me.closest("." + Qe)) return !0
        } else if (lQ(Me, Qe, le)) return !0
      } catch (ae) {}
      if (je) {
        if (Me.matches(je)) return !0;
        if (le && null !== Me.closest(je)) return !0
      }
      return !1
    }

    function YR(ee, Qe) {
      return -1 !== Qe.getId(ee)
    }

    function rR(ee, Qe, je) {
      return !("TITLE" !== ee.tagName || !je.headTitleMutations) || -2 === Qe.getId(ee)
    }

    function oR(ee, Qe) {
      if (ve(ee)) return !1;
      const je = Qe.getId(ee);
      if (!Qe.has(je)) return !0;
      const le = ua.parentNode(ee);
      return (!le || le.nodeType !== ee.DOCUMENT_NODE) && (!le || oR(le, Qe))
    }

    function KR(ee) {
      return Boolean(ee.changedTouches)
    }

    function iR() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ee && !ee.NodeList.prototype.forEach && (ee.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ee && !ee.DOMTokenList.prototype.forEach && (ee.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function AR(ee) {
      const Qe = {},
        je = (ee, je) => {
          const le = {
            value: ee,
            parent: je,
            children: []
          };
          return Qe[ee.node.id] = le, le
        },
        le = [];
      for (const Me of ee) {
        const {
          nextId: ee,
          parentId: ae
        } = Me;
        if (ee && ee in Qe) {
          const ae = Qe[ee];
          if (ae.parent) {
            const ee = ae.parent.children.indexOf(ae);
            ae.parent.children.splice(ee, 0, je(Me, ae.parent))
          } else {
            const ee = le.indexOf(ae);
            le.splice(ee, 0, je(Me, null))
          }
        } else if (ae in Qe) {
          const ee = Qe[ae];
          ee.children.push(je(Me, ee))
        } else le.push(je(Me, null))
      }
      return le
    }

    function wR(ee, Qe) {
      Qe(ee.value);
      for (let je = ee.children.length - 1; je >= 0; je--) wR(ee.children[je], Qe)
    }

    function fR(ee, Qe) {
      return Boolean("IFRAME" === ee.nodeName && Qe.getMeta(ee))
    }

    function NR(ee, Qe) {
      return Boolean("LINK" === ee.nodeName && ee.nodeType === ee.ELEMENT_NODE && ee.getAttribute && "stylesheet" === ee.getAttribute("rel") && Qe.getMeta(ee))
    }

    function PR(ee, Qe) {
      var je, le;
      const Me = null == (le = null == (je = ee.ownerDocument) ? void 0 : je.defaultView) ? void 0 : le.frameElement;
      if (!Me || Me === Qe) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const ae = Me.getBoundingClientRect(),
        Re = PR(Me, Qe),
        ne = ae.height / Me.clientHeight;
      return {
        x: ae.x * Re.relativeScale + Re.x,
        y: ae.y * Re.relativeScale + Re.y,
        relativeScale: ne,
        absoluteScale: Re.absoluteScale * ne
      }
    }

    function mR(ee) {
      return !!ee && (ee instanceof ea && "shadowRoot" in ee ? Boolean(ee.shadowRoot) : Boolean(ua.shadowRoot(ee)))
    }

    function pR(ee, Qe) {
      const je = null == ee ? void 0 : ee[Qe[0]];
      return je ? 1 === Qe.length ? je : pR(je.cssRules, Qe.slice(1)) : null
    }

    function cR(ee) {
      const Qe = [...ee],
        je = Qe.pop();
      return {
        positions: Qe,
        index: je
      }
    }

    function vR(ee) {
      const Qe = new Set,
        je = [];
      for (let le = ee.length; le--;) {
        const Me = ee[le];
        Qe.has(Me.id) || (je.push(Me), Qe.add(Me.id))
      }
      return je
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (eR = new Proxy(eR, {
      get: (ee, Qe, je) => ("map" === Qe && console.error(Da), Reflect.get(ee, Qe, je))
    }));
    class SR {
      constructor() {
        ae(this, "id", 1), ae(this, "styleIDMap", new WeakMap), ae(this, "idStyleMap", new Map)
      }
      getId(ee) {
        return this.styleIDMap.get(ee) ?? -1
      }
      has(ee) {
        return this.styleIDMap.has(ee)
      }
      add(ee, Qe) {
        if (this.has(ee)) return this.getId(ee);
        let je;
        return je = void 0 === Qe ? this.id++ : Qe, this.styleIDMap.set(ee, je), this.idStyleMap.set(je, ee), je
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

    function hR(ee) {
      var Qe;
      let je = null;
      return "getRootNode" in ee && (null == (Qe = ua.getRootNode(ee)) ? void 0 : Qe.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ua.host(ua.getRootNode(ee)) && (je = ua.host(ua.getRootNode(ee))), je
    }

    function GR(ee) {
      let Qe, je = ee;
      for (; Qe = hR(je);) je = Qe;
      return je
    }

    function FR(ee) {
      const Qe = ua.ownerDocument(ee);
      if (!Qe) return !1;
      const je = GR(ee);
      return ua.contains(Qe, je)
    }

    function gR(ee) {
      const Qe = ua.ownerDocument(ee);
      return !!Qe && (ua.contains(Qe, ee) || FR(ee))
    }
    Symbol.toStringTag;
    var tR = (ee => (ee[ee.DomContentLoaded = 0] = "DomContentLoaded", ee[ee.Load = 1] = "Load", ee[ee.FullSnapshot = 2] = "FullSnapshot", ee[ee.IncrementalSnapshot = 3] = "IncrementalSnapshot", ee[ee.Meta = 4] = "Meta", ee[ee.Custom = 5] = "Custom", ee[ee.Plugin = 6] = "Plugin", ee[ee.Asset = 7] = "Asset", ee))(tR || {}),
      BR = (ee => (ee[ee.Mutation = 0] = "Mutation", ee[ee.MouseMove = 1] = "MouseMove", ee[ee.MouseInteraction = 2] = "MouseInteraction", ee[ee.Scroll = 3] = "Scroll", ee[ee.ViewportResize = 4] = "ViewportResize", ee[ee.Input = 5] = "Input", ee[ee.TouchMove = 6] = "TouchMove", ee[ee.MediaInteraction = 7] = "MediaInteraction", ee[ee.StyleSheetRule = 8] = "StyleSheetRule", ee[ee.CanvasMutation = 9] = "CanvasMutation", ee[ee.Font = 10] = "Font", ee[ee.Log = 11] = "Log", ee[ee.Drag = 12] = "Drag", ee[ee.StyleDeclaration = 13] = "StyleDeclaration", ee[ee.Selection = 14] = "Selection", ee[ee.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ee[ee.CustomElement = 16] = "CustomElement", ee))(BR || {}),
      zR = (ee => (ee[ee.MouseUp = 0] = "MouseUp", ee[ee.MouseDown = 1] = "MouseDown", ee[ee.Click = 2] = "Click", ee[ee.ContextMenu = 3] = "ContextMenu", ee[ee.DblClick = 4] = "DblClick", ee[ee.Focus = 5] = "Focus", ee[ee.Blur = 6] = "Blur", ee[ee.TouchStart = 7] = "TouchStart", ee[ee.TouchMove_Departed = 8] = "TouchMove_Departed", ee[ee.TouchEnd = 9] = "TouchEnd", ee[ee.TouchCancel = 10] = "TouchCancel", ee))(zR || {}),
      LR = (ee => (ee[ee.Mouse = 0] = "Mouse", ee[ee.Pen = 1] = "Pen", ee[ee.Touch = 2] = "Touch", ee))(LR || {}),
      TR = (ee => (ee[ee["2D"] = 0] = "2D", ee[ee.WebGL = 1] = "WebGL", ee[ee.WebGL2 = 2] = "WebGL2", ee))(TR || {}),
      UR = (ee => (ee[ee.Play = 0] = "Play", ee[ee.Pause = 1] = "Pause", ee[ee.Seeked = 2] = "Seeked", ee[ee.VolumeChange = 3] = "VolumeChange", ee[ee.RateChange = 4] = "RateChange", ee))(UR || {}),
      qR = (ee => (ee.Start = "start", ee.Pause = "pause", ee.Resume = "resume", ee.Resize = "resize", ee.Finish = "finish", ee.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ee.LoadStylesheetStart = "load-stylesheet-start", ee.LoadStylesheetEnd = "load-stylesheet-end", ee.SkipStart = "skip-start", ee.SkipEnd = "skip-end", ee.MouseInteraction = "mouse-interaction", ee.EventCast = "event-cast", ee.CustomEvent = "custom-event", ee.Flush = "flush", ee.StateChange = "state-change", ee.PlayBack = "play-back", ee.Destroy = "destroy", ee))(qR || {}),
      JR = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(JR || {});
    const WR = (ee, Qe) => `${ee}@${Qe}`;
    class CR {
      constructor() {
        ae(this, "frozen", !1), ae(this, "locked", !1), ae(this, "texts", []), ae(this, "attributes", []), ae(this, "attributeMap", new WeakMap), ae(this, "removes", []), ae(this, "mapRemoves", []), ae(this, "movedMap", {}), ae(this, "addedSet", new Set), ae(this, "movedSet", new Set), ae(this, "droppedSet", new Set), ae(this, "removesSubTreeCache", new Set), ae(this, "mutationCb"), ae(this, "blockClass"), ae(this, "blockSelector"), ae(this, "maskTextClass"), ae(this, "maskTextSelector"), ae(this, "inlineStylesheet"), ae(this, "maskInputOptions"), ae(this, "maskTextFn"), ae(this, "maskInputFn"), ae(this, "keepIframeSrcFn"), ae(this, "recordCanvas"), ae(this, "inlineImages"), ae(this, "slimDOMOptions"), ae(this, "dataURLOptions"), ae(this, "doc"), ae(this, "mirror"), ae(this, "iframeManager"), ae(this, "stylesheetManager"), ae(this, "shadowDomManager"), ae(this, "canvasManager"), ae(this, "processedNodeManager"), ae(this, "unattachedDoc"), ae(this, "processMutations", (ee => {
          ee.forEach(this.processMutation), this.emit()
        })), ae(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ee = [],
            Qe = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Ke of this.movedSet) {
            const ee = ua.parentNode(Ke);
            this.removesSubTreeCache.has(ee) && !this.movedSet.has(ee) || this.addedSet.add(Ke)
          }
          let je = null,
            le = null,
            Me = -1,
            ae = null,
            Re = !1;
          const ne = new Set,
            Ye = this.addedSet.values();
          let re = Ye.next();
          for (; this.addedSet.size;) {
            if (null !== je && this.addedSet.has(ua.previousSibling(je))) ae = je, je = ua.previousSibling(je);
            else {
              for (this.addedSet.has(re.value) || (re = Ye.next()), je = re.value; le = ua.parentNode(je), this.addedSet.has(le);) je = le;
              if (ne.has(le)) le = null;
              else if (le) {
                if (gR(le) ? (Re = IR(this.droppedSet, le) || this.removesSubTreeCache.has(le), Re && IR(this.movedSet, je) && (Re = !1)) : Re = !0, this.addedSet.has(ua.lastChild(le))) je = ua.lastChild(le), ae = null;
                else
                  for (; ae = ua.nextSibling(je), this.addedSet.has(ae);) je = ae;
                if (Me = ve(le) ? this.mirror.getId(hR(je)) : this.mirror.getId(le), -1 === Me && le.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ee = ua.host(le);
                  Me = this.mirror.getId(ee)
                }
              }
            }
            if (this.addedSet.delete(je), !le || -1 === Me) {
              ne.add(je);
              continue
            }
            if (Re) {
              this.droppedSet.add(je);
              continue
            }
            let oe = !1;
            if (je.nodeType === Node.TEXT_NODE) {
              const ee = le.tagName;
              if ("TEXTAREA" === ee) continue;
              "STYLE" === ee && Qe.has(Me) && (oe = !0)
            }
            let Ke = ae ? this.mirror.getId(ae) : null;
            for (; - 2 === Ke;) ae = ae && ua.nextSibling(ae), Ke = ae && this.mirror.getId(ae);
            if (-1 === Ke) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", ae), je = null;
              continue
            }
            const ie = YQ(je, {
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
                fR(ee, this.mirror) && this.iframeManager.addIframe(ee), NR(ee, this.mirror) && this.stylesheetManager.trackLinkElement(ee), mR(je) && this.shadowDomManager.addShadowRoot(ua.shadowRoot(je), this.doc)
              },
              onIframeLoad: (ee, Qe) => {
                this.iframeManager.attachIframe(ee, Qe), this.shadowDomManager.observeAttachShadow(ee)
              },
              onStylesheetLoad: (ee, Qe) => {
                this.stylesheetManager.attachLinkElement(ee, Qe)
              },
              cssCaptured: oe
            });
            ie && (ee.push({
              parentId: Me,
              nextId: Ke,
              node: ie
            }), Qe.add(ie.id))
          }
          const oe = {
            texts: this.texts.map((ee => {
              const Qe = ee.node,
                je = ua.parentNode(Qe);
              return je && "TEXTAREA" === je.tagName && this.genTextAreaValueMutation(je), {
                id: this.mirror.getId(Qe),
                value: ee.value
              }
            })).filter((ee => !Qe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
            attributes: this.attributes.map((ee => {
              const {
                attributes: Qe
              } = ee;
              if ("string" === typeof Qe.style) {
                const je = JSON.stringify(ee.styleDiff),
                  le = JSON.stringify(ee._unchangedStyles);
                je.length < Qe.style.length && (je + le).split("var(").length === Qe.style.split("var(").length && (Qe.style = ee.styleDiff)
              }
              return {
                id: this.mirror.getId(ee.node),
                attributes: Qe
              }
            })).filter((ee => !Qe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
            removes: this.removes,
            adds: ee
          };
          (oe.texts.length || oe.attributes.length || oe.removes.length || oe.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(oe))
        })), ae(this, "genTextAreaValueMutation", (ee => {
          let Qe = this.attributeMap.get(ee);
          Qe || (Qe = {
            node: ee,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Qe), this.attributeMap.set(ee, Qe));
          const je = Array.from(ua.childNodes(ee), (ee => ua.textContent(ee) || "")).join("");
          Qe.attributes.value = te({
            element: ee,
            maskInputOptions: this.maskInputOptions,
            tagName: ee.tagName,
            type: Le(ee),
            value: je,
            maskInputFn: this.maskInputFn
          })
        })), ae(this, "processMutation", (ee => {
          if (!rR(ee.target, this.mirror, this.slimDOMOptions)) switch (ee.type) {
            case "characterData": {
              const Qe = ua.textContent(ee.target);
              nR(ee.target, this.blockClass, this.blockSelector, !1) || Qe === ee.oldValue || this.texts.push({
                value: MQ(ee.target, this.maskTextClass, this.maskTextSelector, !0) && Qe ? this.maskTextFn ? this.maskTextFn(Qe, RR(ee.target)) : Qe.replace(/[\S]/g, "*") : Qe,
                node: ee.target
              });
              break
            }
            case "attributes": {
              const je = ee.target,
                le = Be(je.tagName);
              let Me = ee.attributeName,
                ae = ee.target.getAttribute(Me);
              if ("value" === Me) {
                const ee = Le(je);
                ae = te({
                  element: je,
                  maskInputOptions: this.maskInputOptions,
                  tagName: je.tagName,
                  type: ee,
                  value: ae,
                  maskInputFn: this.maskInputFn
                })
              }
              if (nR(ee.target, this.blockClass, this.blockSelector, !1) || ae === ee.oldValue) return;
              let Re = this.attributeMap.get(ee.target);
              if ("iframe" === le && "src" === Me && !this.keepIframeSrcFn(ae)) {
                if (je.contentDocument) return;
                Me = "rr_src"
              }
              if (Re || (Re = {
                  node: ee.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Re), this.attributeMap.set(ee.target, Re)), "type" === Me && "input" === le && "password" === (ee.oldValue || "").toLowerCase() && je.setAttribute("data-rr-is-password", "true"), !jQ(le, Me))
                if (Re.attributes[Me] = QQ(this.doc, le, Be(Me), ae), "style" === Me) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Qe) {
                    this.unattachedDoc = this.doc
                  }
                  const le = this.unattachedDoc.createElement("span");
                  ee.oldValue && le.setAttribute("style", ee.oldValue);
                  for (const ee of Array.from(je.style)) {
                    const Qe = je.style.getPropertyValue(ee),
                      Me = je.style.getPropertyPriority(ee);
                    Qe !== le.style.getPropertyValue(ee) || Me !== le.style.getPropertyPriority(ee) ? Re.styleDiff[ee] = "" === Me ? Qe : [Qe, Me] : Re._unchangedStyles[ee] = [Qe, Me]
                  }
                  for (const ee of Array.from(le.style)) "" === je.style.getPropertyValue(ee) && (Re.styleDiff[ee] = !1)
                } else "open" === Me && "DIALOG" === je.tagName && (je.matches("dialog:modal") ? Re.attributes.rr_open_mode = "modal" : Re.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (nR(ee.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ee.target.tagName) return void this.genTextAreaValueMutation(ee.target);
              ee.addedNodes.forEach((Qe => this.genAdds(Qe, ee.target))), ee.removedNodes.forEach((Qe => {
                const je = this.mirror.getId(Qe),
                  le = ve(ee.target) ? this.mirror.getId(ua.host(ee.target)) : this.mirror.getId(ee.target);
                nR(ee.target, this.blockClass, this.blockSelector, !1) || rR(Qe, this.mirror, this.slimDOMOptions) || !YR(Qe, this.mirror) || (this.addedSet.has(Qe) ? (yR(this.addedSet, Qe), this.droppedSet.add(Qe)) : this.addedSet.has(ee.target) && -1 === je || oR(ee.target, this.mirror) || (this.movedSet.has(Qe) && this.movedMap[WR(je, le)] ? yR(this.movedSet, Qe) : (this.removes.push({
                  parentId: le,
                  id: je,
                  isShadow: !(!ve(ee.target) || !Se(ee.target)) || void 0
                }), function(ee, Qe) {
                  const je = [ee];
                  for (; je.length;) {
                    const ee = je.pop();
                    Qe.has(ee) || (Qe.add(ee), ua.childNodes(ee).forEach((ee => je.push(ee))))
                  }
                }(Qe, this.removesSubTreeCache))), this.mapRemoves.push(Qe))
              }))
          }
        })), ae(this, "genAdds", ((ee, Qe) => {
          if (!this.processedNodeManager.inOtherBuffer(ee, this) && !this.addedSet.has(ee) && !this.movedSet.has(ee)) {
            if (this.mirror.hasNode(ee)) {
              if (rR(ee, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ee);
              let je = null;
              Qe && this.mirror.hasNode(Qe) && (je = this.mirror.getId(Qe)), je && -1 !== je && (this.movedMap[WR(this.mirror.getId(ee), je)] = !0)
            } else this.addedSet.add(ee), this.droppedSet.delete(ee);
            nR(ee, this.blockClass, this.blockSelector, !1) || (ua.childNodes(ee).forEach((ee => this.genAdds(ee))), mR(ee) && ua.childNodes(ua.shadowRoot(ee)).forEach((Qe => {
              this.processedNodeManager.add(Qe, this), this.genAdds(Qe, ee)
            })))
          }
        }))
      }
      init(ee) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Qe => {
          this[Qe] = ee[Qe]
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

    function yR(ee, Qe) {
      ee.delete(Qe), ua.childNodes(Qe).forEach((Qe => yR(ee, Qe)))
    }

    function IR(ee, Qe) {
      return 0 !== ee.size && HR(ee, Qe)
    }

    function HR(ee, Qe) {
      if (ee.has(Qe)) return !0;
      const je = ua.parentNode(Qe);
      return !!je && HR(ee, je)
    }
    let sR;
    const bR = ee => {
        if (!sR) return ee;
        return function() {
          try {
            return ee(...arguments)
          } catch (Qe) {
            if (sR && !0 === sR(Qe)) return;
            throw Qe
          }
        }
      },
      dR = [];

    function kR(ee) {
      try {
        if ("composedPath" in ee) {
          const Qe = ee.composedPath();
          if (Qe.length) return Qe[0]
        } else if ("path" in ee && ee.path.length) return ee.path[0]
      } catch {}
      return ee && ee.target
    }

    function OR(ee, Qe) {
      const je = new CR;
      dR.push(je), je.init(ee);
      const [le, Me] = xa(), ae = new le(bR(je.processMutations.bind(je)));
      return ae.observe(Qe, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [ae, Me]
    }

    function XR(ee) {
      let {
        mouseInteractionCb: Qe,
        doc: je,
        mirror: le,
        blockClass: Me,
        blockSelector: ae,
        sampling: Re
      } = ee;
      if (!1 === Re.mouseInteraction) return () => {};
      const ne = !0 === Re.mouseInteraction || void 0 === Re.mouseInteraction ? {} : Re.mouseInteraction,
        Ye = [];
      let re = null;
      return Object.keys(zR).filter((ee => Number.isNaN(Number(ee)) && !ee.endsWith("_Departed") && !1 !== ne[ee])).forEach((ee => {
        let Re = Be(ee);
        const ne = (ee => je => {
          const Re = kR(je);
          if (nR(Re, Me, ae, !0)) return;
          let ne = null,
            Ye = ee;
          if ("pointerType" in je) {
            switch (je.pointerType) {
              case "mouse":
                ne = LR.Mouse;
                break;
              case "touch":
                ne = LR.Touch;
                break;
              case "pen":
                ne = LR.Pen
            }
            ne === LR.Touch ? zR[ee] === zR.MouseDown ? Ye = "TouchStart" : zR[ee] === zR.MouseUp && (Ye = "TouchEnd") : LR.Pen
          } else KR(je) && (ne = LR.Touch);
          null !== ne ? (re = ne, (Ye.startsWith("Touch") && ne === LR.Touch || Ye.startsWith("Mouse") && ne === LR.Mouse) && (ne = null)) : zR[ee] === zR.Click && (ne = re, re = null);
          const oe = KR(je) ? je.changedTouches[0] : je;
          if (!oe) return;
          const Ke = le.getId(Re),
            {
              clientX: ie,
              clientY: Ae
            } = oe;
          bR(Qe)({
            type: zR[Ye],
            id: Ke,
            x: ie,
            y: Ae,
            ...null !== ne && {
              pointerType: ne
            }
          })
        })(ee);
        if (window.PointerEvent) switch (zR[ee]) {
          case zR.MouseDown:
          case zR.MouseUp:
            Re = Re.replace("mouse", "pointer");
            break;
          case zR.TouchStart:
          case zR.TouchEnd:
            return
        }
        Ye.push(Za(Re, ne, je))
      })), bR((() => {
        Ye.forEach((ee => ee()))
      }))
    }

    function xR(ee) {
      let {
        scrollCb: Qe,
        doc: je,
        mirror: le,
        blockClass: Me,
        blockSelector: ae,
        sampling: Re
      } = ee;
      const ne = bR(QR(bR((ee => {
        const Re = kR(ee);
        if (!Re || nR(Re, Me, ae, !0)) return;
        const ne = le.getId(Re);
        if (Re === je && je.defaultView) {
          const ee = lR(je.defaultView);
          Qe({
            id: ne,
            x: ee.left,
            y: ee.top
          })
        } else Qe({
          id: ne,
          x: Re.scrollLeft,
          y: Re.scrollTop
        })
      })), Re.scroll || 100));
      return Za("scroll", ne, je)
    }
    const ER = ["INPUT", "TEXTAREA", "SELECT"],
      VR = new WeakMap;

    function uR(ee) {
      return function ee(Qe, je) {
        if (Qn("CSSGroupingRule") && Qe.parentRule instanceof CSSGroupingRule || Qn("CSSMediaRule") && Qe.parentRule instanceof CSSMediaRule || Qn("CSSSupportsRule") && Qe.parentRule instanceof CSSSupportsRule || Qn("CSSConditionRule") && Qe.parentRule instanceof CSSConditionRule) {
          const le = Array.from(Qe.parentRule.cssRules).indexOf(Qe);
          return je.unshift(le), ee(Qe.parentRule, je)
        }
        if (Qe.parentStyleSheet) {
          const ee = Array.from(Qe.parentStyleSheet.cssRules).indexOf(Qe);
          je.unshift(ee)
        }
        return je
      }(ee, [])
    }

    function ZR(ee, Qe, je) {
      let le, Me;
      return ee ? (ee.ownerNode ? le = Qe.getId(ee.ownerNode) : Me = je.getId(ee), {
        styleId: Me,
        id: le
      }) : {}
    }

    function DR(ee, Qe) {
      let {
        mirror: je,
        stylesheetManager: le
      } = ee;
      var Me, ae, Re;
      let ne = null;
      ne = "#document" === Qe.nodeName ? je.getId(Qe) : je.getId(ua.host(Qe));
      const Ye = "#document" === Qe.nodeName ? null == (Me = Qe.defaultView) ? void 0 : Me.Document : null == (Re = null == (ae = Qe.ownerDocument) ? void 0 : ae.defaultView) ? void 0 : Re.ShadowRoot,
        re = (null == Ye ? void 0 : Ye.prototype) ? Object.getOwnPropertyDescriptor(null == Ye ? void 0 : Ye.prototype, "adoptedStyleSheets") : void 0;
      return null !== ne && -1 !== ne && Ye && re ? (Object.defineProperty(Qe, "adoptedStyleSheets", {
        configurable: re.configurable,
        enumerable: re.enumerable,
        get() {
          var ee;
          return null == (ee = re.get) ? void 0 : ee.call(this)
        },
        set(ee) {
          var Qe;
          const je = null == (Qe = re.set) ? void 0 : Qe.call(this, ee);
          if (null !== ne && -1 !== ne) try {
            le.adoptStyleSheets(ee, ne)
          } catch (Me) {}
          return je
        }
      }), bR((() => {
        Object.defineProperty(Qe, "adoptedStyleSheets", {
          configurable: re.configurable,
          enumerable: re.enumerable,
          get: re.get,
          set: re.set
        })
      }))) : () => {}
    }

    function en(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const je = ee.doc.defaultView;
      if (!je) return () => {};
      let le;
      ! function(ee, Qe) {
        const {
          mutationCb: je,
          mousemoveCb: le,
          mouseInteractionCb: Me,
          scrollCb: ae,
          viewportResizeCb: Re,
          inputCb: ne,
          mediaInteractionCb: Ye,
          styleSheetRuleCb: re,
          styleDeclarationCb: oe,
          canvasMutationCb: Ke,
          fontCb: ie,
          selectionCb: Ae,
          customElementCb: we
        } = ee;
        ee.mutationCb = function() {
          Qe.mutation && Qe.mutation(...arguments), je(...arguments)
        }, ee.mousemoveCb = function() {
          Qe.mousemove && Qe.mousemove(...arguments), le(...arguments)
        }, ee.mouseInteractionCb = function() {
          Qe.mouseInteraction && Qe.mouseInteraction(...arguments), Me(...arguments)
        }, ee.scrollCb = function() {
          Qe.scroll && Qe.scroll(...arguments), ae(...arguments)
        }, ee.viewportResizeCb = function() {
          Qe.viewportResize && Qe.viewportResize(...arguments), Re(...arguments)
        }, ee.inputCb = function() {
          Qe.input && Qe.input(...arguments), ne(...arguments)
        }, ee.mediaInteractionCb = function() {
          Qe.mediaInteaction && Qe.mediaInteaction(...arguments), Ye(...arguments)
        }, ee.styleSheetRuleCb = function() {
          Qe.styleSheetRule && Qe.styleSheetRule(...arguments), re(...arguments)
        }, ee.styleDeclarationCb = function() {
          Qe.styleDeclaration && Qe.styleDeclaration(...arguments), oe(...arguments)
        }, ee.canvasMutationCb = function() {
          Qe.canvasMutation && Qe.canvasMutation(...arguments), Ke(...arguments)
        }, ee.fontCb = function() {
          Qe.font && Qe.font(...arguments), ie(...arguments)
        }, ee.selectionCb = function() {
          Qe.selection && Qe.selection(...arguments), Ae(...arguments)
        }, ee.customElementCb = function() {
          Qe.customElement && Qe.customElement(...arguments), we(...arguments)
        }
      }(ee, Qe);
      let Me = () => {};
      ee.recordDOM && ([le, Me] = OR(ee, ee.doc));
      const ae = function(ee) {
          let {
            mousemoveCb: Qe,
            sampling: je,
            doc: le,
            mirror: Me
          } = ee;
          if (!1 === je.mousemove) return () => {};
          const ae = "number" === typeof je.mousemove ? je.mousemove : 50,
            Re = "number" === typeof je.mousemoveCallback ? je.mousemoveCallback : 500;
          let ne, Ye = [];
          const re = QR(bR((ee => {
              const je = Date.now() - ne;
              Qe(Ye.map((ee => (ee.timeOffset -= je, ee))), ee), Ye = [], ne = null
            })), Re),
            oe = bR(QR(bR((ee => {
              const Qe = kR(ee),
                {
                  clientX: je,
                  clientY: le
                } = KR(ee) ? ee.changedTouches[0] : ee;
              ne || (ne = Ea()), Ye.push({
                x: je,
                y: le,
                id: Me.getId(Qe),
                timeOffset: Ea() - ne
              }), re("undefined" !== typeof DragEvent && ee instanceof DragEvent ? BR.Drag : ee instanceof MouseEvent ? BR.MouseMove : BR.TouchMove)
            })), ae, {
              trailing: !1
            })),
            Ke = [Za("mousemove", oe, le), Za("touchmove", oe, le), Za("drag", oe, le)];
          return bR((() => {
            Ke.forEach((ee => ee()))
          }))
        }(ee),
        Re = XR(ee),
        ne = xR(ee),
        Ye = function(ee, Qe) {
          let {
            viewportResizeCb: je
          } = ee, {
            win: le
          } = Qe, Me = -1, ae = -1;
          return Za("resize", bR(QR(bR((() => {
            const ee = MR(),
              Qe = aR();
            Me === ee && ae === Qe || (je({
              width: Number(Qe),
              height: Number(ee)
            }), Me = ee, ae = Qe)
          })), 200)), le)
        }(ee, {
          win: je
        }),
        re = function(ee) {
          let {
            inputCb: Qe,
            doc: je,
            mirror: le,
            blockClass: Me,
            blockSelector: ae,
            ignoreClass: Re,
            ignoreSelector: ne,
            maskInputOptions: Ye,
            maskInputFn: re,
            sampling: oe,
            userTriggeredOnInput: Ke
          } = ee;

          function ie(ee) {
            let Qe = kR(ee);
            const le = ee.isTrusted,
              oe = Qe && Qe.tagName;
            if (Qe && "OPTION" === oe && (Qe = ua.parentElement(Qe)), !Qe || !oe || ER.indexOf(oe) < 0 || nR(Qe, Me, ae, !0)) return;
            if (Qe.classList.contains(Re) || ne && Qe.matches(ne)) return;
            let ie = Qe.value,
              we = !1;
            const fe = Le(Qe) || "";
            "radio" === fe || "checkbox" === fe ? we = Qe.checked : (Ye[oe.toLowerCase()] || Ye[fe]) && (ie = te({
              element: Qe,
              maskInputOptions: Ye,
              tagName: oe,
              type: fe,
              value: ie,
              maskInputFn: re
            })), Ae(Qe, Ke ? {
              text: ie,
              isChecked: we,
              userTriggered: le
            } : {
              text: ie,
              isChecked: we
            });
            const Ne = Qe.name;
            "radio" === fe && Ne && we && je.querySelectorAll(`input[type="radio"][name="${Ne}"]`).forEach((ee => {
              if (ee !== Qe) {
                const Qe = ee.value;
                Ae(ee, Ke ? {
                  text: Qe,
                  isChecked: !we,
                  userTriggered: !1
                } : {
                  text: Qe,
                  isChecked: !we
                })
              }
            }))
          }

          function Ae(ee, je) {
            const Me = VR.get(ee);
            if (!Me || Me.text !== je.text || Me.isChecked !== je.isChecked) {
              VR.set(ee, je);
              const Me = le.getId(ee);
              bR(Qe)({
                ...je,
                id: Me
              })
            }
          }
          const we = ("last" === oe.input ? ["change"] : ["input", "change"]).map((ee => Za(ee, bR(ie), je))),
            fe = je.defaultView;
          if (!fe) return () => {
            we.forEach((ee => ee()))
          };
          const Ne = fe.Object.getOwnPropertyDescriptor(fe.HTMLInputElement.prototype, "value"),
            Pe = [
              [fe.HTMLInputElement.prototype, "value"],
              [fe.HTMLInputElement.prototype, "checked"],
              [fe.HTMLSelectElement.prototype, "value"],
              [fe.HTMLTextAreaElement.prototype, "value"],
              [fe.HTMLSelectElement.prototype, "selectedIndex"],
              [fe.HTMLOptionElement.prototype, "selected"]
            ];
          return Ne && Ne.set && we.push(...Pe.map((ee => jR(ee[0], ee[1], {
            set() {
              bR(ie)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, fe)))), bR((() => {
            we.forEach((ee => ee()))
          }))
        }(ee),
        oe = function(ee) {
          let {
            mediaInteractionCb: Qe,
            blockClass: je,
            blockSelector: le,
            mirror: Me,
            sampling: ae,
            doc: Re
          } = ee;
          const ne = bR((ee => QR(bR((ae => {
              const Re = kR(ae);
              if (!Re || nR(Re, je, le, !0)) return;
              const {
                currentTime: ne,
                volume: Ye,
                muted: re,
                playbackRate: oe,
                loop: Ke
              } = Re;
              Qe({
                type: ee,
                id: Me.getId(Re),
                currentTime: ne,
                volume: Ye,
                muted: re,
                playbackRate: oe,
                loop: Ke
              })
            })), ae.media || 500))),
            Ye = [Za("play", ne(UR.Play), Re), Za("pause", ne(UR.Pause), Re), Za("seeked", ne(UR.Seeked), Re), Za("volumechange", ne(UR.VolumeChange), Re), Za("ratechange", ne(UR.RateChange), Re)];
          return bR((() => {
            Ye.forEach((ee => ee()))
          }))
        }(ee);
      let Ke = () => {},
        ie = () => {},
        Ae = () => {},
        we = () => {};
      ee.recordDOM && (Ke = function(ee, Qe) {
        let {
          styleSheetRuleCb: je,
          mirror: le,
          stylesheetManager: Me
        } = ee, {
          win: ae
        } = Qe;
        if (!ae.CSSStyleSheet || !ae.CSSStyleSheet.prototype) return () => {};
        const Re = ae.CSSStyleSheet.prototype.insertRule;
        ae.CSSStyleSheet.prototype.insertRule = new Proxy(Re, {
          apply: bR(((ee, Qe, ae) => {
            const [Re, ne] = ae, {
              id: Ye,
              styleId: re
            } = ZR(Qe, le, Me.styleMirror);
            return (Ye && -1 !== Ye || re && -1 !== re) && je({
              id: Ye,
              styleId: re,
              adds: [{
                rule: Re,
                index: ne
              }]
            }), ee.apply(Qe, ae)
          }))
        }), ae.CSSStyleSheet.prototype.addRule = function(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const le = `${ee} { ${Qe} }`;
          return ae.CSSStyleSheet.prototype.insertRule.apply(this, [le, je])
        };
        const ne = ae.CSSStyleSheet.prototype.deleteRule;
        let Ye, re;
        ae.CSSStyleSheet.prototype.deleteRule = new Proxy(ne, {
          apply: bR(((ee, Qe, ae) => {
            const [Re] = ae, {
              id: ne,
              styleId: Ye
            } = ZR(Qe, le, Me.styleMirror);
            return (ne && -1 !== ne || Ye && -1 !== Ye) && je({
              id: ne,
              styleId: Ye,
              removes: [{
                index: Re
              }]
            }), ee.apply(Qe, ae)
          }))
        }), ae.CSSStyleSheet.prototype.removeRule = function(ee) {
          return ae.CSSStyleSheet.prototype.deleteRule.apply(this, [ee])
        }, ae.CSSStyleSheet.prototype.replace && (Ye = ae.CSSStyleSheet.prototype.replace, ae.CSSStyleSheet.prototype.replace = new Proxy(Ye, {
          apply: bR(((ee, Qe, ae) => {
            const [Re] = ae, {
              id: ne,
              styleId: Ye
            } = ZR(Qe, le, Me.styleMirror);
            return (ne && -1 !== ne || Ye && -1 !== Ye) && je({
              id: ne,
              styleId: Ye,
              replace: Re
            }), ee.apply(Qe, ae)
          }))
        })), ae.CSSStyleSheet.prototype.replaceSync && (re = ae.CSSStyleSheet.prototype.replaceSync, ae.CSSStyleSheet.prototype.replaceSync = new Proxy(re, {
          apply: bR(((ee, Qe, ae) => {
            const [Re] = ae, {
              id: ne,
              styleId: Ye
            } = ZR(Qe, le, Me.styleMirror);
            return (ne && -1 !== ne || Ye && -1 !== Ye) && je({
              id: ne,
              styleId: Ye,
              replaceSync: Re
            }), ee.apply(Qe, ae)
          }))
        }));
        const oe = {};
        jn("CSSGroupingRule") ? oe.CSSGroupingRule = ae.CSSGroupingRule : (jn("CSSMediaRule") && (oe.CSSMediaRule = ae.CSSMediaRule), jn("CSSConditionRule") && (oe.CSSConditionRule = ae.CSSConditionRule), jn("CSSSupportsRule") && (oe.CSSSupportsRule = ae.CSSSupportsRule));
        const Ke = {};
        return Object.entries(oe).forEach((ee => {
          let [Qe, ae] = ee;
          Ke[Qe] = {
            insertRule: ae.prototype.insertRule,
            deleteRule: ae.prototype.deleteRule
          }, ae.prototype.insertRule = new Proxy(Ke[Qe].insertRule, {
            apply: bR(((ee, Qe, ae) => {
              const [Re, ne] = ae, {
                id: Ye,
                styleId: re
              } = ZR(Qe.parentStyleSheet, le, Me.styleMirror);
              return (Ye && -1 !== Ye || re && -1 !== re) && je({
                id: Ye,
                styleId: re,
                adds: [{
                  rule: Re,
                  index: [...uR(Qe), ne || 0]
                }]
              }), ee.apply(Qe, ae)
            }))
          }), ae.prototype.deleteRule = new Proxy(Ke[Qe].deleteRule, {
            apply: bR(((ee, Qe, ae) => {
              const [Re] = ae, {
                id: ne,
                styleId: Ye
              } = ZR(Qe.parentStyleSheet, le, Me.styleMirror);
              return (ne && -1 !== ne || Ye && -1 !== Ye) && je({
                id: ne,
                styleId: Ye,
                removes: [{
                  index: [...uR(Qe), Re]
                }]
              }), ee.apply(Qe, ae)
            }))
          })
        })), bR((() => {
          ae.CSSStyleSheet.prototype.insertRule = Re, ae.CSSStyleSheet.prototype.deleteRule = ne, Ye && (ae.CSSStyleSheet.prototype.replace = Ye), re && (ae.CSSStyleSheet.prototype.replaceSync = re), Object.entries(oe).forEach((ee => {
            let [Qe, je] = ee;
            je.prototype.insertRule = Ke[Qe].insertRule, je.prototype.deleteRule = Ke[Qe].deleteRule
          }))
        }))
      }(ee, {
        win: je
      }), ie = DR(ee, ee.doc), Ae = function(ee, Qe) {
        let {
          styleDeclarationCb: je,
          mirror: le,
          ignoreCSSAttributes: Me,
          stylesheetManager: ae
        } = ee, {
          win: Re
        } = Qe;
        const ne = Re.CSSStyleDeclaration.prototype.setProperty;
        Re.CSSStyleDeclaration.prototype.setProperty = new Proxy(ne, {
          apply: bR(((ee, Qe, Re) => {
            var Ye;
            const [re, oe, Ke] = Re;
            if (Me.has(re)) return ne.apply(Qe, [re, oe, Ke]);
            const {
              id: ie,
              styleId: Ae
            } = ZR(null == (Ye = Qe.parentRule) ? void 0 : Ye.parentStyleSheet, le, ae.styleMirror);
            return (ie && -1 !== ie || Ae && -1 !== Ae) && je({
              id: ie,
              styleId: Ae,
              set: {
                property: re,
                value: oe,
                priority: Ke
              },
              index: uR(Qe.parentRule)
            }), ee.apply(Qe, Re)
          }))
        });
        const Ye = Re.CSSStyleDeclaration.prototype.removeProperty;
        return Re.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Ye, {
          apply: bR(((ee, Qe, Re) => {
            var ne;
            const [re] = Re;
            if (Me.has(re)) return Ye.apply(Qe, [re]);
            const {
              id: oe,
              styleId: Ke
            } = ZR(null == (ne = Qe.parentRule) ? void 0 : ne.parentStyleSheet, le, ae.styleMirror);
            return (oe && -1 !== oe || Ke && -1 !== Ke) && je({
              id: oe,
              styleId: Ke,
              remove: {
                property: re
              },
              index: uR(Qe.parentRule)
            }), ee.apply(Qe, Re)
          }))
        }), bR((() => {
          Re.CSSStyleDeclaration.prototype.setProperty = ne, Re.CSSStyleDeclaration.prototype.removeProperty = Ye
        }))
      }(ee, {
        win: je
      }), ee.collectFonts && (we = function(ee) {
        let {
          fontCb: Qe,
          doc: je
        } = ee;
        const le = je.defaultView;
        if (!le) return () => {};
        const Me = [],
          ae = new WeakMap,
          Re = le.FontFace;
        le.FontFace = function(ee, Qe, je) {
          const le = new Re(ee, Qe, je);
          return ae.set(le, {
            family: ee,
            buffer: "string" !== typeof Qe,
            descriptors: je,
            fontSource: "string" === typeof Qe ? Qe : JSON.stringify(Array.from(new Uint8Array(Qe)))
          }), le
        };
        const ne = Va(je.fonts, "add", (function(ee) {
          return function(je) {
            return setTimeout(bR((() => {
              const ee = ae.get(je);
              ee && (Qe(ee), ae.delete(je))
            })), 0), ee.apply(this, [je])
          }
        }));
        return Me.push((() => {
          le.FontFace = Re
        })), Me.push(ne), bR((() => {
          Me.forEach((ee => ee()))
        }))
      }(ee)));
      const fe = function(ee) {
          const {
            doc: Qe,
            mirror: je,
            blockClass: le,
            blockSelector: Me,
            selectionCb: ae
          } = ee;
          let Re = !0;
          const ne = bR((() => {
            const ee = Qe.getSelection();
            if (!ee || Re && (null == ee ? void 0 : ee.isCollapsed)) return;
            Re = ee.isCollapsed || !1;
            const ne = [],
              Ye = ee.rangeCount || 0;
            for (let Qe = 0; Qe < Ye; Qe++) {
              const ae = ee.getRangeAt(Qe),
                {
                  startContainer: Re,
                  startOffset: Ye,
                  endContainer: re,
                  endOffset: oe
                } = ae;
              nR(Re, le, Me, !0) || nR(re, le, Me, !0) || ne.push({
                start: je.getId(Re),
                startOffset: Ye,
                end: je.getId(re),
                endOffset: oe
              })
            }
            ae({
              tN: ne
            })
          }));
          return ne(), Za("selectionchange", ne)
        }(ee),
        Ne = function(ee) {
          let {
            doc: Qe,
            customElementCb: je
          } = ee;
          const le = Qe.defaultView;
          return le && le.customElements ? Va(le.customElements, "define", (function(ee) {
            return function(Qe, le, Me) {
              try {
                je({
                  define: {
                    name: Qe
                  }
                })
              } catch (ae) {
                console.warn(`Custom element callback failed for ${Qe}`)
              }
              return ee.apply(this, [Qe, le, Me])
            }
          })) : () => {}
        }(ee),
        Pe = [];
      for (const me of ee.plugins) Pe.push(me.observer(me.callback, je, me.options));
      return bR((() => {
        dR.forEach((ee => ee.reset())), null == le || le.disconnect(), Me(), ae(), Re(), ne(), Ye(), re(), oe(), Ke(), ie(), Ae(), we(), fe(), Ne(), Pe.forEach((ee => ee()))
      }))
    }

    function Qn(ee) {
      return "undefined" !== typeof window[ee]
    }

    function jn(ee) {
      return Boolean("undefined" !== typeof window[ee] && window[ee].prototype && "insertRule" in window[ee].prototype && "deleteRule" in window[ee].prototype)
    }
    class Mn {
      constructor(ee) {
        ae(this, "iframeIdToRemoteIdMap", new WeakMap), ae(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ee
      }
      getId(ee, Qe, je, le) {
        const Me = je || this.getIdToRemoteIdMap(ee),
          ae = le || this.getRemoteIdToIdMap(ee);
        let Re = Me.get(Qe);
        return Re || (Re = this.generateIdFn(), Me.set(Qe, Re), ae.set(Re, Qe)), Re
      }
      getIds(ee, Qe) {
        const je = this.getIdToRemoteIdMap(ee),
          le = this.getRemoteIdToIdMap(ee);
        return Qe.map((Qe => this.getId(ee, Qe, je, le)))
      }
      getRemoteId(ee, Qe, je) {
        const le = je || this.getRemoteIdToIdMap(ee);
        if ("number" !== typeof Qe) return Qe;
        const Me = le.get(Qe);
        return Me || -1
      }
      getRemoteIds(ee, Qe) {
        const je = this.getRemoteIdToIdMap(ee);
        return Qe.map((Qe => this.getRemoteId(ee, Qe, je)))
      }
      reset(ee) {
        if (!ee) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ee), this.iframeRemoteIdToIdMap.delete(ee)
      }
      getIdToRemoteIdMap(ee) {
        let Qe = this.iframeIdToRemoteIdMap.get(ee);
        return Qe || (Qe = new Map, this.iframeIdToRemoteIdMap.set(ee, Qe)), Qe
      }
      getRemoteIdToIdMap(ee) {
        let Qe = this.iframeRemoteIdToIdMap.get(ee);
        return Qe || (Qe = new Map, this.iframeRemoteIdToIdMap.set(ee, Qe)), Qe
      }
    }
    class an {
      constructor(ee) {
        ae(this, "iframes", new WeakMap), ae(this, "crossOriginIframeMap", new WeakMap), ae(this, "crossOriginIframeMirror", new Mn(Oe)), ae(this, "crossOriginIframeStyleMirror"), ae(this, "crossOriginIframeRootIdMap", new WeakMap), ae(this, "mirror"), ae(this, "mutationCb"), ae(this, "wrappedEmit"), ae(this, "loadListener"), ae(this, "stylesheetManager"), ae(this, "recordCrossOriginIframes"), this.mutationCb = ee.mutationCb, this.wrappedEmit = ee.wrappedEmit, this.stylesheetManager = ee.stylesheetManager, this.recordCrossOriginIframes = ee.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Mn(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ee.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ee) {
        this.iframes.set(ee, !0), ee.contentWindow && this.crossOriginIframeMap.set(ee.contentWindow, ee)
      }
      addLoadListener(ee) {
        this.loadListener = ee
      }
      attachIframe(ee, Qe) {
        var je, le;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ee),
            nextId: null,
            node: Qe
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (je = ee.contentWindow) || je.addEventListener("message", this.handleMessage.bind(this))), null == (le = this.loadListener) || le.call(this, ee), ee.contentDocument && ee.contentDocument.adoptedStyleSheets && ee.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ee.contentDocument.adoptedStyleSheets, this.mirror.getId(ee.contentDocument))
      }
      handleMessage(ee) {
        const Qe = ee;
        if ("rrweb" !== Qe.data.type || Qe.origin !== Qe.data.origin) return;
        if (!ee.source) return;
        const je = this.crossOriginIframeMap.get(ee.source);
        if (!je) return;
        const le = this.transformCrossOriginEvent(je, Qe.data.event);
        le && this.wrappedEmit(le, Qe.data.isCheckout)
      }
      transformCrossOriginEvent(ee, Qe) {
        var je;
        switch (Qe.type) {
          case tR.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ee), this.crossOriginIframeStyleMirror.reset(ee), this.replaceIdOnNode(Qe.data.node, ee);
            const je = Qe.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ee, je), this.patchRootIdOnNode(Qe.data.node, je), {
              timestamp: Qe.timestamp,
              type: tR.IncrementalSnapshot,
              data: {
                source: BR.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ee),
                  nextId: null,
                  node: Qe.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case tR.Meta:
          case tR.Load:
          case tR.DomContentLoaded:
            return !1;
          case tR.Plugin:
            return Qe;
          case tR.Custom:
            return this.replaceIds(Qe.data.payload, ee, ["id", "parentId", "previousId", "nextId"]), Qe;
          case tR.IncrementalSnapshot:
            switch (Qe.data.source) {
              case BR.Mutation:
                return Qe.data.adds.forEach((Qe => {
                  this.replaceIds(Qe, ee, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Qe.node, ee);
                  const je = this.crossOriginIframeRootIdMap.get(ee);
                  je && this.patchRootIdOnNode(Qe.node, je)
                })), Qe.data.removes.forEach((Qe => {
                  this.replaceIds(Qe, ee, ["parentId", "id"])
                })), Qe.data.attributes.forEach((Qe => {
                  this.replaceIds(Qe, ee, ["id"])
                })), Qe.data.texts.forEach((Qe => {
                  this.replaceIds(Qe, ee, ["id"])
                })), Qe;
              case BR.Drag:
              case BR.TouchMove:
              case BR.MouseMove:
                return Qe.data.positions.forEach((Qe => {
                  this.replaceIds(Qe, ee, ["id"])
                })), Qe;
              case BR.ViewportResize:
                return !1;
              case BR.MediaInteraction:
              case BR.MouseInteraction:
              case BR.Scroll:
              case BR.CanvasMutation:
              case BR.Input:
                return this.replaceIds(Qe.data, ee, ["id"]), Qe;
              case BR.StyleSheetRule:
              case BR.StyleDeclaration:
                return this.replaceIds(Qe.data, ee, ["id"]), this.replaceStyleIds(Qe.data, ee, ["styleId"]), Qe;
              case BR.Font:
                return Qe;
              case BR.Selection:
                return Qe.data.tN.forEach((Qe => {
                  this.replaceIds(Qe, ee, ["start", "end"])
                })), Qe;
              case BR.AdoptedStyleSheet:
                return this.replaceIds(Qe.data, ee, ["id"]), this.replaceStyleIds(Qe.data, ee, ["styleIds"]), null == (je = Qe.data.styles) || je.forEach((Qe => {
                  this.replaceStyleIds(Qe, ee, ["styleId"])
                })), Qe
            }
        }
        return !1
      }
      replace(ee, Qe, je, le) {
        for (const Me of le)(Array.isArray(Qe[Me]) || "number" === typeof Qe[Me]) && (Array.isArray(Qe[Me]) ? Qe[Me] = ee.getIds(je, Qe[Me]) : Qe[Me] = ee.getId(je, Qe[Me]));
        return Qe
      }
      replaceIds(ee, Qe, je) {
        return this.replace(this.crossOriginIframeMirror, ee, Qe, je)
      }
      replaceStyleIds(ee, Qe, je) {
        return this.replace(this.crossOriginIframeStyleMirror, ee, Qe, je)
      }
      replaceIdOnNode(ee, Qe) {
        this.replaceIds(ee, Qe, ["id", "rootId"]), "childNodes" in ee && ee.childNodes.forEach((ee => {
          this.replaceIdOnNode(ee, Qe)
        }))
      }
      patchRootIdOnNode(ee, Qe) {
        ee.type === JR.Document || ee.rootId || (ee.rootId = Qe), "childNodes" in ee && ee.childNodes.forEach((ee => {
          this.patchRootIdOnNode(ee, Qe)
        }))
      }
    }
    class Rn {
      constructor(ee) {
        ae(this, "shadowDoms", new WeakSet), ae(this, "mutationCb"), ae(this, "scrollCb"), ae(this, "bypassOptions"), ae(this, "mirror"), ae(this, "restoreHandlers", []), this.mutationCb = ee.mutationCb, this.scrollCb = ee.scrollCb, this.bypassOptions = ee.bypassOptions, this.mirror = ee.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ee, Qe) {
        if (!Se(ee)) return;
        if (this.shadowDoms.has(ee)) return;
        this.shadowDoms.add(ee);
        const [je] = OR({
          ...this.bypassOptions,
          doc: Qe,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ee);
        this.restoreHandlers.push((() => je.disconnect())), this.restoreHandlers.push(xR({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ee,
          mirror: this.mirror
        })), setTimeout((() => {
          ee.adoptedStyleSheets && ee.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ee.adoptedStyleSheets, this.mirror.getId(ua.host(ee))), this.restoreHandlers.push(DR({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ee))
        }), 0)
      }
      observeAttachShadow(ee) {
        ee.contentWindow && ee.contentDocument && this.patchAttachShadow(ee.contentWindow.Element, ee.contentDocument)
      }
      patchAttachShadow(ee, Qe) {
        const je = this;
        this.restoreHandlers.push(Va(ee.prototype, "attachShadow", (function(ee) {
          return function(le) {
            const Me = ee.call(this, le),
              ae = ua.shadowRoot(this);
            return ae && gR(this) && je.addShadowRoot(ae, Qe), Me
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ee => {
          try {
            ee()
          } catch (Qe) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var nn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Yn = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), rn = 0; rn < 64; rn++) Yn[nn.charCodeAt(rn)] = rn;
    const Kn = new Map;
    const An = (ee, Qe, je) => {
      if (!ee || !Nn(ee, Qe) && "object" !== typeof ee) return;
      const le = function(ee, Qe) {
        let je = Kn.get(ee);
        return je || (je = new Map, Kn.set(ee, je)), je.has(Qe) || je.set(Qe, []), je.get(Qe)
      }(je, ee.constructor.name);
      let Me = le.indexOf(ee);
      return -1 === Me && (Me = le.length, le.push(ee)), Me
    };

    function wn(ee, Qe, je) {
      if (ee instanceof Array) return ee.map((ee => wn(ee, Qe, je)));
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
            var Qe, je = new Uint8Array(ee),
              le = je.length,
              Me = "";
            for (Qe = 0; Qe < le; Qe += 3) Me += nn[je[Qe] >> 2], Me += nn[(3 & je[Qe]) << 4 | je[Qe + 1] >> 4], Me += nn[(15 & je[Qe + 1]) << 2 | je[Qe + 2] >> 6], Me += nn[63 & je[Qe + 2]];
            return le % 3 === 2 ? Me = Me.substring(0, Me.length - 1) + "=" : le % 3 === 1 && (Me = Me.substring(0, Me.length - 2) + "=="), Me
          }(ee)
        }
      }
      if (ee instanceof DataView) {
        return {
          rr_type: ee.constructor.name,
          args: [wn(ee.buffer, Qe, je), ee.byteOffset, ee.byteLength]
        }
      }
      if (ee instanceof HTMLImageElement) {
        const Qe = ee.constructor.name,
          {
            src: je
          } = ee;
        return {
          rr_type: Qe,
          src: je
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
          args: [wn(ee.data, Qe, je), ee.width, ee.height]
        }
      }
      if (Nn(ee, Qe) || "object" === typeof ee) {
        return {
          rr_type: ee.constructor.name,
          index: An(ee, Qe, je)
        }
      }
      return ee
    }
    const fn = (ee, Qe, je) => ee.map((ee => wn(ee, Qe, je))),
      Nn = (ee, Qe) => {
        const je = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ee => "function" === typeof Qe[ee]));
        return Boolean(je.find((je => ee instanceof Qe[je])))
      };

    function Pn(ee, Qe, je, le) {
      const Me = [];
      try {
        const ae = Va(ee.HTMLCanvasElement.prototype, "getContext", (function(ee) {
          return function(Me) {
            for (var ae = arguments.length, Re = new Array(ae > 1 ? ae - 1 : 0), ne = 1; ne < ae; ne++) Re[ne - 1] = arguments[ne];
            if (!nR(this, Qe, je, !0)) {
              const ee = function(ee) {
                return "experimental-webgl" === ee ? "webgl" : ee
              }(Me);
              if ("__context" in this || (this.__context = ee), le && ["webgl", "webgl2"].includes(ee))
                if (Re[0] && "object" === typeof Re[0]) {
                  const ee = Re[0];
                  ee.preserveDrawingBuffer || (ee.preserveDrawingBuffer = !0)
                } else Re.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ee.apply(this, [Me, ...Re])
          }
        }));
        Me.push(ae)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Me.forEach((ee => ee()))
      }
    }

    function mn(ee, Qe, je, le, Me, ae) {
      const Re = [],
        ne = Object.getOwnPropertyNames(ee);
      for (const Ye of ne)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Ye)) try {
          if ("function" !== typeof ee[Ye]) continue;
          const ne = Va(ee, Ye, (function(ee) {
            return function() {
              for (var Re = arguments.length, ne = new Array(Re), re = 0; re < Re; re++) ne[re] = arguments[re];
              const oe = ee.apply(this, ne);
              if (An(oe, ae, this), "tagName" in this.canvas && !nR(this.canvas, le, Me, !0)) {
                const ee = fn(ne, ae, this),
                  le = {
                    type: Qe,
                    property: Ye,
                    args: ee
                  };
                je(this.canvas, le)
              }
              return oe
            }
          }));
          Re.push(ne)
        } catch {
          const le = jR(ee, Ye, {
            set(ee) {
              je(this.canvas, {
                type: Qe,
                property: Ye,
                args: [ee],
                setter: !0
              })
            }
          });
          Re.push(le)
        }
      return Re
    }
    const pn = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      cn = "undefined" !== typeof self && self.Blob && new Blob([pn], {
        type: "text/javascript;charset=utf-8"
      });

    function vn(ee) {
      let Qe;
      try {
        if (Qe = cn && (self.URL || self.webkitURL).createObjectURL(cn), !Qe) throw "";
        const je = new Worker(Qe, {
          name: null == ee ? void 0 : ee.name
        });
        return je.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Qe)
        })), je
      } catch (je) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(pn), {
          name: null == ee ? void 0 : ee.name
        })
      } finally {
        Qe && (self.URL || self.webkitURL).revokeObjectURL(Qe)
      }
    }
    class Sn {
      constructor(ee) {
        ae(this, "pendingCanvasMutations", new Map), ae(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), ae(this, "mirror"), ae(this, "mutationCb"), ae(this, "resetObservers"), ae(this, "frozen", !1), ae(this, "locked", !1), ae(this, "processMutation", ((ee, Qe) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ee) || this.pendingCanvasMutations.set(ee, []), this.pendingCanvasMutations.get(ee).push(Qe)
        }));
        const {
          sampling: Qe = "all",
          win: je,
          blockClass: le,
          blockSelector: Me,
          recordCanvas: Re,
          dataURLOptions: ne
        } = ee;
        this.mutationCb = ee.mutationCb, this.mirror = ee.mirror, Re && "all" === Qe && this.initCanvasMutationObserver(je, le, Me), Re && "number" === typeof Qe && this.initCanvasFPSObserver(Qe, je, le, Me, {
          dataURLOptions: ne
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
      initCanvasFPSObserver(ee, Qe, je, le, Me) {
        const ae = Pn(Qe, je, le, !0),
          Re = new Map,
          ne = new vn;
        ne.onmessage = ee => {
          const {
            id: Qe
          } = ee.data;
          if (Re.set(Qe, !1), !("base64" in ee.data)) return;
          const {
            base64: je,
            type: le,
            width: Me,
            height: ae
          } = ee.data;
          this.mutationCb({
            id: Qe,
            type: TR["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Me, ae]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: je
                  }],
                  type: le
                }]
              }, 0, 0]
            }]
          })
        };
        const Ye = 1e3 / ee;
        let re, oe = 0;
        const Ke = ee => {
          oe && ee - oe < Ye || (oe = ee, (() => {
            const ee = [];
            return Qe.document.querySelectorAll("canvas").forEach((Qe => {
              nR(Qe, je, le, !0) || ee.push(Qe)
            })), ee
          })().forEach((async ee => {
            var Qe;
            const je = this.mirror.getId(ee);
            if (Re.get(je)) return;
            if (0 === ee.width || 0 === ee.height) return;
            if (Re.set(je, !0), ["webgl", "webgl2"].includes(ee.__context)) {
              const je = ee.getContext(ee.__context);
              !1 === (null == (Qe = null == je ? void 0 : je.getContextAttributes()) ? void 0 : Qe.preserveDrawingBuffer) && je.clear(je.COLOR_BUFFER_BIT)
            }
            const le = await createImageBitmap(ee);
            ne.postMessage({
              id: je,
              bitmap: le,
              width: ee.width,
              height: ee.height,
              dataURLOptions: Me.dataURLOptions
            }, [le])
          }))), re = requestAnimationFrame(Ke)
        };
        re = requestAnimationFrame(Ke), this.resetObservers = () => {
          ae(), cancelAnimationFrame(re)
        }
      }
      initCanvasMutationObserver(ee, Qe, je) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const le = Pn(ee, Qe, je, !1),
          Me = function(ee, Qe, je, le) {
            const Me = [],
              ae = Object.getOwnPropertyNames(Qe.CanvasRenderingContext2D.prototype);
            for (const Re of ae) try {
              if ("function" !== typeof Qe.CanvasRenderingContext2D.prototype[Re]) continue;
              const ae = Va(Qe.CanvasRenderingContext2D.prototype, Re, (function(Me) {
                return function() {
                  for (var ae = arguments.length, ne = new Array(ae), Ye = 0; Ye < ae; Ye++) ne[Ye] = arguments[Ye];
                  return nR(this.canvas, je, le, !0) || setTimeout((() => {
                    const je = fn(ne, Qe, this);
                    ee(this.canvas, {
                      type: TR["2D"],
                      property: Re,
                      args: je
                    })
                  }), 0), Me.apply(this, ne)
                }
              }));
              Me.push(ae)
            } catch {
              const je = jR(Qe.CanvasRenderingContext2D.prototype, Re, {
                set(Qe) {
                  ee(this.canvas, {
                    type: TR["2D"],
                    property: Re,
                    args: [Qe],
                    setter: !0
                  })
                }
              });
              Me.push(je)
            }
            return () => {
              Me.forEach((ee => ee()))
            }
          }(this.processMutation.bind(this), ee, Qe, je),
          ae = function(ee, Qe, je, le) {
            const Me = [];
            return "undefined" !== typeof Qe.WebGLRenderingContext && Me.push(...mn(Qe.WebGLRenderingContext.prototype, TR.WebGL, ee, je, le, Qe)), "undefined" !== typeof Qe.WebGL2RenderingContext && Me.push(...mn(Qe.WebGL2RenderingContext.prototype, TR.WebGL2, ee, je, le, Qe)), () => {
              Me.forEach((ee => ee()))
            }
          }(this.processMutation.bind(this), ee, Qe, je);
        this.resetObservers = () => {
          le(), Me(), ae()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ee = Qe => {
          this.rafStamps.latestId = Qe, requestAnimationFrame(ee)
        };
        requestAnimationFrame(ee)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ee, Qe) => {
          const je = this.mirror.getId(Qe);
          this.flushPendingCanvasMutationFor(Qe, je)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ee, Qe) {
        if (this.frozen || this.locked) return;
        const je = this.pendingCanvasMutations.get(ee);
        if (!je || -1 === Qe) return;
        const le = je.map((ee => {
            const {
              type: Qe,
              ...je
            } = ee;
            return je
          })),
          {
            type: Me
          } = je[0];
        this.mutationCb({
          id: Qe,
          type: Me,
          commands: le
        }), this.pendingCanvasMutations.delete(ee)
      }
    }
    class hn {
      constructor(ee) {
        ae(this, "trackedLinkElements", new WeakSet), ae(this, "mutationCb"), ae(this, "adoptedStyleSheetCb"), ae(this, "styleMirror", new SR), this.mutationCb = ee.mutationCb, this.adoptedStyleSheetCb = ee.adoptedStyleSheetCb
      }
      attachLinkElement(ee, Qe) {
        "_cssText" in Qe.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Qe.id,
            attributes: Qe.attributes
          }]
        }), this.trackLinkElement(ee)
      }
      trackLinkElement(ee) {
        this.trackedLinkElements.has(ee) || (this.trackedLinkElements.add(ee), this.trackStylesheetInLinkElement(ee))
      }
      adoptStyleSheets(ee, Qe) {
        if (0 === ee.length) return;
        const je = {
            id: Qe,
            styleIds: []
          },
          le = [];
        for (const Me of ee) {
          let ee;
          this.styleMirror.has(Me) ? ee = this.styleMirror.getId(Me) : (ee = this.styleMirror.add(Me), le.push({
            styleId: ee,
            rules: Array.from(Me.rules || CSSRule, ((ee, Qe) => ({
              rule: Ge(ee, Me.href),
              index: Qe
            })))
          })), je.styleIds.push(ee)
        }
        le.length > 0 && (je.styles = le), this.adoptedStyleSheetCb(je)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ee) {}
    }
    class Gn {
      constructor() {
        ae(this, "nodeMap", new WeakMap), ae(this, "active", !1)
      }
      inOtherBuffer(ee, Qe) {
        const je = this.nodeMap.get(ee);
        return je && Array.from(je).some((ee => ee !== Qe))
      }
      add(ee, Qe) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ee, (this.nodeMap.get(ee) || new Set).add(Qe))
      }
      destroy() {}
    }
    let Fn, gn, tn, Bn = !1;
    try {
      if (2 !== Array.from([1], (ee => 2 * ee))[0]) {
        const ee = document.createElement("iframe");
        document.body.appendChild(ee), Array.from = (null == (le = ee.contentWindow) ? void 0 : le.Array.from) || Array.from, document.body.removeChild(ee)
      }
    } catch (wY) {
      console.debug("Unable to override Array.from", wY)
    }
    const zn = ge();

    function Ln() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Qe,
        checkoutEveryNms: je,
        checkoutEveryNth: le,
        blockClass: Me = "rr-block",
        blockSelector: ae = null,
        ignoreClass: Re = "rr-ignore",
        ignoreSelector: ne = null,
        maskTextClass: Ye = "rr-mask",
        maskTextSelector: re = null,
        inlineStylesheet: oe = !0,
        maskAllInputs: Ke,
        maskInputOptions: ie,
        slimDOMOptions: Ae,
        maskInputFn: we,
        maskTextFn: fe,
        hooks: Ne,
        packFn: Pe,
        sampling: me = {},
        dataURLOptions: pe = {},
        mousemoveWait: ce,
        recordDOM: ve = !0,
        recordCanvas: Se = !1,
        recordCrossOriginIframes: he = !1,
        recordAfter: Ge = ("DOMContentLoaded" === ee.recordAfter ? ee.recordAfter : "load"),
        userTriggeredOnInput: ge = !1,
        collectFonts: te = !1,
        inlineImages: Be = !1,
        plugins: ze,
        keepIframeSrcFn: Le = () => !1,
        ignoreCSSAttributes: Te = new Set([]),
        errorHandler: Ue
      } = ee;
      sR = Ue;
      const qe = !he || window.parent === window;
      let Je = !1;
      if (!qe) try {
        window.parent.document && (Je = !1)
      } catch (Ee) {
        Je = !0
      }
      if (qe && !Qe) throw new Error("emit function is required");
      if (!qe && !Je) return () => {};
      void 0 !== ce && void 0 === me.mousemove && (me.mousemove = ce), zn.reset();
      const We = !0 === Ke ? {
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
        } : void 0 !== ie ? ie : {
          password: !0
        },
        Ce = nQ(Ae);
      let ye;
      iR();
      let Ie = 0;
      const He = ee => {
        for (const Qe of ze || []) Qe.eventProcessor && (ee = Qe.eventProcessor(ee));
        return Pe && !Je && (ee = Pe(ee)), ee
      };
      Fn = (ee, Me) => {
        var ae;
        const Re = ee;
        if (Re.timestamp = Ea(), !(null == (ae = dR[0]) ? void 0 : ae.isFrozen()) || Re.type === tR.FullSnapshot || Re.type === tR.IncrementalSnapshot && Re.data.source === BR.Mutation || dR.forEach((ee => ee.unfreeze())), qe) null == Qe || Qe(He(Re), Me);
        else if (Je) {
          const ee = {
            type: "rrweb",
            event: He(Re),
            origin: window.location.origin,
            isCheckout: Me
          };
          window.parent.postMessage(ee, "*")
        }
        if (Re.type === tR.FullSnapshot) ye = Re, Ie = 0;
        else if (Re.type === tR.IncrementalSnapshot) {
          if (Re.data.source === BR.Mutation && Re.data.isAttachIframe) return;
          Ie++;
          const ee = le && Ie >= le,
            Qe = je && Re.timestamp - ye.timestamp > je;
          (ee || Qe) && gn(!0)
        }
      };
      const se = ee => {
          Fn({
            type: tR.IncrementalSnapshot,
            data: {
              source: BR.Mutation,
              ...ee
            }
          })
        },
        be = ee => Fn({
          type: tR.IncrementalSnapshot,
          data: {
            source: BR.Scroll,
            ...ee
          }
        }),
        de = ee => Fn({
          type: tR.IncrementalSnapshot,
          data: {
            source: BR.CanvasMutation,
            ...ee
          }
        }),
        ke = new hn({
          mutationCb: se,
          adoptedStyleSheetCb: ee => Fn({
            type: tR.IncrementalSnapshot,
            data: {
              source: BR.AdoptedStyleSheet,
              ...ee
            }
          })
        }),
        Oe = new an({
          mirror: zn,
          mutationCb: se,
          stylesheetManager: ke,
          recordCrossOriginIframes: he,
          wrappedEmit: Fn
        });
      for (const Fe of ze || []) Fe.getMirror && Fe.getMirror({
        nodeMirror: zn,
        crossOriginIframeMirror: Oe.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Oe.crossOriginIframeStyleMirror
      });
      const Xe = new Gn;
      tn = new Sn({
        recordCanvas: Se,
        mutationCb: de,
        win: window,
        blockClass: Me,
        blockSelector: ae,
        mirror: zn,
        sampling: me.canvas,
        dataURLOptions: pe
      });
      const xe = new Rn({
        mutationCb: se,
        scrollCb: be,
        bypassOptions: {
          blockClass: Me,
          blockSelector: ae,
          maskTextClass: Ye,
          maskTextSelector: re,
          inlineStylesheet: oe,
          maskInputOptions: We,
          dataURLOptions: pe,
          maskTextFn: fe,
          maskInputFn: we,
          recordCanvas: Se,
          inlineImages: Be,
          sampling: me,
          slimDOMOptions: Ce,
          iframeManager: Oe,
          stylesheetManager: ke,
          canvasManager: tn,
          keepIframeSrcFn: Le,
          processedNodeManager: Xe
        },
        mirror: zn
      });
      gn = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!ve) return;
        Fn({
          type: tR.Meta,
          data: {
            href: window.location.href,
            width: aR(),
            height: MR()
          }
        }, ee), ke.reset(), xe.init(), dR.forEach((ee => ee.lock()));
        const Qe = function(ee, Qe) {
          const {
            mirror: je = new Fe,
            blockClass: le = "rr-block",
            blockSelector: Me = null,
            maskTextClass: ae = "rr-mask",
            maskTextSelector: Re = null,
            inlineStylesheet: ne = !0,
            inlineImages: Ye = !1,
            recordCanvas: re = !1,
            maskAllInputs: oe = !1,
            maskTextFn: Ke,
            maskInputFn: ie,
            slimDOM: Ae = !1,
            dataURLOptions: we,
            preserveWhiteSpace: fe,
            onSerialize: Ne,
            onIframeLoad: Pe,
            iframeLoadTimeout: me,
            onStylesheetLoad: pe,
            stylesheetLoadTimeout: ce,
            keepIframeSrcFn: ve = () => !1
          } = Qe;
          return YQ(ee, {
            doc: ee,
            mirror: je,
            blockClass: le,
            blockSelector: Me,
            maskTextClass: ae,
            maskTextSelector: Re,
            skipChild: !1,
            inlineStylesheet: ne,
            maskInputOptions: !0 === oe ? {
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
            } : !1 === oe ? {
              password: !0
            } : oe,
            maskTextFn: Ke,
            maskInputFn: ie,
            slimDOMOptions: nQ(Ae),
            dataURLOptions: we,
            inlineImages: Ye,
            recordCanvas: re,
            preserveWhiteSpace: fe,
            onSerialize: Ne,
            onIframeLoad: Pe,
            iframeLoadTimeout: me,
            onStylesheetLoad: pe,
            stylesheetLoadTimeout: ce,
            keepIframeSrcFn: ve,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: zn,
          blockClass: Me,
          blockSelector: ae,
          maskTextClass: Ye,
          maskTextSelector: re,
          inlineStylesheet: oe,
          maskAllInputs: We,
          maskTextFn: fe,
          maskInputFn: we,
          slimDOM: Ce,
          dataURLOptions: pe,
          recordCanvas: Se,
          inlineImages: Be,
          onSerialize: ee => {
            fR(ee, zn) && Oe.addIframe(ee), NR(ee, zn) && ke.trackLinkElement(ee), mR(ee) && xe.addShadowRoot(ua.shadowRoot(ee), document)
          },
          onIframeLoad: (ee, Qe) => {
            Oe.attachIframe(ee, Qe), xe.observeAttachShadow(ee)
          },
          onStylesheetLoad: (ee, Qe) => {
            ke.attachLinkElement(ee, Qe)
          },
          keepIframeSrcFn: Le
        });
        if (!Qe) return console.warn("Failed to snapshot the document");
        Fn({
          type: tR.FullSnapshot,
          data: {
            node: Qe,
            initialOffset: lR(window)
          }
        }, ee), dR.forEach((ee => ee.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ke.adoptStyleSheets(document.adoptedStyleSheets, zn.getId(document))
      };
      try {
        const ee = [],
          Qe = ee => {
            var Qe;
            return bR(en)({
              mutationCb: se,
              mousemoveCb: (ee, Qe) => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: Qe,
                  positions: ee
                }
              }),
              mouseInteractionCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.MouseInteraction,
                  ...ee
                }
              }),
              scrollCb: be,
              viewportResizeCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.ViewportResize,
                  ...ee
                }
              }),
              inputCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.Input,
                  ...ee
                }
              }),
              mediaInteractionCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.MediaInteraction,
                  ...ee
                }
              }),
              styleSheetRuleCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.StyleSheetRule,
                  ...ee
                }
              }),
              styleDeclarationCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.StyleDeclaration,
                  ...ee
                }
              }),
              canvasMutationCb: de,
              fontCb: ee => Fn({
                type: tR.IncrementalSnapshot,
                data: {
                  source: BR.Font,
                  ...ee
                }
              }),
              selectionCb: ee => {
                Fn({
                  type: tR.IncrementalSnapshot,
                  data: {
                    source: BR.Selection,
                    ...ee
                  }
                })
              },
              customElementCb: ee => {
                Fn({
                  type: tR.IncrementalSnapshot,
                  data: {
                    source: BR.CustomElement,
                    ...ee
                  }
                })
              },
              blockClass: Me,
              ignoreClass: Re,
              ignoreSelector: ne,
              maskTextClass: Ye,
              maskTextSelector: re,
              maskInputOptions: We,
              inlineStylesheet: oe,
              sampling: me,
              recordDOM: ve,
              recordCanvas: Se,
              inlineImages: Be,
              userTriggeredOnInput: ge,
              collectFonts: te,
              doc: ee,
              maskInputFn: we,
              maskTextFn: fe,
              keepIframeSrcFn: Le,
              blockSelector: ae,
              slimDOMOptions: Ce,
              dataURLOptions: pe,
              mirror: zn,
              iframeManager: Oe,
              stylesheetManager: ke,
              shadowDomManager: xe,
              processedNodeManager: Xe,
              canvasManager: tn,
              ignoreCSSAttributes: Te,
              plugins: (null == (Qe = null == ze ? void 0 : ze.filter((ee => ee.observer))) ? void 0 : Qe.map((ee => ({
                observer: ee.observer,
                options: ee.options,
                callback: Qe => Fn({
                  type: tR.Plugin,
                  data: {
                    plugin: ee.name,
                    payload: Qe
                  }
                })
              })))) || []
            }, Ne)
          };
        Oe.addLoadListener((je => {
          try {
            ee.push(Qe(je.contentDocument))
          } catch (le) {
            console.warn(le)
          }
        }));
        const je = () => {
          gn(), ee.push(Qe(document)), Bn = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? je() : (ee.push(Za("DOMContentLoaded", (() => {
          Fn({
            type: tR.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Ge && je()
        }))), ee.push(Za("load", (() => {
          Fn({
            type: tR.Load,
            data: {}
          }), "load" === Ge && je()
        }), window))), () => {
          ee.forEach((ee => {
            try {
              ee()
            } catch (Qe) {
              String(Qe).toLowerCase().includes("cross-origin") || console.warn(Qe)
            }
          })), Xe.destroy(), Bn = !1, sR = void 0
        }
      } catch (Ve) {
        console.warn(Ve)
      }
    }

    function Tn() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Qe.documentElement.style && !0 !== ee.__forceSmoothScrollPolyfill__) return;
      const je = ee.HTMLElement || ee.Element,
        le = {
          scroll: ee.scroll || ee.scrollTo,
          scrollBy: ee.scrollBy,
          elementScroll: je.prototype.scroll || ne,
          scrollIntoView: je.prototype.scrollIntoView
        },
        Me = ee.performance && ee.performance.now ? ee.performance.now.bind(ee.performance) : Date.now;
      const ae = (Re = ee.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Re) ? 1 : 0);
      var Re;

      function ne(ee, Qe) {
        this.scrollLeft = ee, this.scrollTop = Qe
      }

      function Ye(ee) {
        if (null === ee || "object" !== typeof ee || void 0 === ee.behavior || "auto" === ee.behavior || "instant" === ee.behavior) return !0;
        if ("object" === typeof ee && "smooth" === ee.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ee.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function re(ee, Qe) {
        return "Y" === Qe ? ee.clientHeight + ae < ee.scrollHeight : "X" === Qe ? ee.clientWidth + ae < ee.scrollWidth : void 0
      }

      function oe(Qe, je) {
        const le = ee.getComputedStyle(Qe, null)["overflow" + je];
        return "auto" === le || "scroll" === le
      }

      function Ke(ee) {
        const Qe = re(ee, "Y") && oe(ee, "Y"),
          je = re(ee, "X") && oe(ee, "X");
        return Qe || je
      }

      function ie(Qe) {
        let je, le, ae, Re = (Me() - Qe.startTime) / 468;
        var ne;
        Re = Re > 1 ? 1 : Re, ne = Re, je = .5 * (1 - Math.cos(Math.PI * ne)), le = Qe.startX + (Qe.x - Qe.startX) * je, ae = Qe.startY + (Qe.y - Qe.startY) * je, Qe.method.call(Qe.scrollable, le, ae), le === Qe.x && ae === Qe.y || ee.requestAnimationFrame(ie.bind(ee, Qe))
      }

      function Ae(je, ae, Re) {
        let Ye, re, oe, Ke;
        const Ae = Me();
        je === Qe.body ? (Ye = ee, re = ee.scrollX || ee.pageXOffset, oe = ee.scrollY || ee.pageYOffset, Ke = le.scroll) : (Ye = je, re = je.scrollLeft, oe = je.scrollTop, Ke = ne), ie({
          scrollable: Ye,
          method: Ke,
          startTime: Ae,
          startX: re,
          startY: oe,
          x: ae,
          y: Re
        })
      }
      ee.scroll = ee.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Ye(arguments[0]) ? Ae.call(ee, Qe.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ee.scrollX || ee.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ee.scrollY || ee.pageYOffset) : le.scroll.call(ee, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ee.scrollX || ee.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ee.scrollY || ee.pageYOffset))
      }, ee.scrollBy = function() {
        void 0 !== arguments[0] && (Ye(arguments[0]) ? le.scrollBy.call(ee, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Ae.call(ee, Qe.body, ~~arguments[0].left + (ee.scrollX || ee.pageXOffset), ~~arguments[0].top + (ee.scrollY || ee.pageYOffset)))
      }, je.prototype.scroll = je.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Ye(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void le.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ee = arguments[0].left,
          Qe = arguments[0].top;
        Ae.call(this, this, "undefined" === typeof ee ? this.scrollLeft : ~~ee, "undefined" === typeof Qe ? this.scrollTop : ~~Qe)
      }, je.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Ye(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : le.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, je.prototype.scrollIntoView = function() {
        if (!0 === Ye(arguments[0])) return void le.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const je = function(ee) {
            for (; ee !== Qe.body && !1 === Ke(ee);) ee = ee.parentNode || ee.host;
            return ee
          }(this),
          Me = je.getBoundingClientRect(),
          ae = this.getBoundingClientRect();
        je !== Qe.body ? (Ae.call(this, je, je.scrollLeft + ae.left - Me.left, je.scrollTop + ae.top - Me.top), "fixed" !== ee.getComputedStyle(je).position && ee.scrollBy({
          left: Me.left,
          top: Me.top,
          behavior: "smooth"
        })) : ee.scrollBy({
          left: ae.left,
          top: ae.top,
          behavior: "smooth"
        })
      }
    }
    Ln.addCustomEvent = (ee, Qe) => {
      if (!Bn) throw new Error("please add custom event after start recording");
      Fn({
        type: tR.Custom,
        data: {
          tag: ee,
          payload: Qe
        }
      })
    }, Ln.freezePage = () => {
      dR.forEach((ee => ee.freeze()))
    }, Ln.takeFullSnapshot = ee => {
      if (!Bn) throw new Error("please take full snapshot after start recording");
      gn(ee)
    }, Ln.mirror = zn;
    class Un {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Qe = arguments.length > 1 ? arguments[1] : void 0;
        ae(this, "timeOffset", 0), ae(this, "speed"), ae(this, "actions"), ae(this, "raf", null), ae(this, "lastTimestamp"), this.actions = ee, this.speed = Qe.speed
      }
      addAction(ee) {
        const Qe = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ee.delay) this.actions.push(ee);
        else {
          const Qe = this.findActionIndex(ee);
          this.actions.splice(Qe, 0, ee)
        }
        Qe && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Qe = 0,
          je = this.actions.length - 1;
        for (; Qe <= je;) {
          const le = Math.floor((Qe + je) / 2);
          if (this.actions[le].delay < ee.delay) Qe = le + 1;
          else {
            if (!(this.actions[le].delay > ee.delay)) return le + 1;
            je = le - 1
          }
        }
        return Qe
      }
    }

    function qn(ee, Qe) {
      if (ee.type === tR.IncrementalSnapshot && ee.data.source === BR.MouseMove && ee.data.positions && ee.data.positions.length) {
        const je = ee.data.positions[0].timeOffset,
          le = ee.timestamp + je;
        return ee.delay = le - Qe, le - Qe
      }
      return ee.delay = ee.timestamp - Qe, ee.delay
    }

    function Jn(ee, Qe) {
      var je = "function" == typeof Symbol && ee[Symbol.iterator];
      if (!je) return ee;
      var le, Me, ae = je.call(ee),
        Re = [];
      try {
        for (;
          (void 0 === Qe || Qe-- > 0) && !(le = ae.next()).done;) Re.push(le.value)
      } catch (ne) {
        Me = {
          error: ne
        }
      } finally {
        try {
          le && !le.done && (je = ae.return) && je.call(ae)
        } finally {
          if (Me) throw Me.error
        }
      }
      return Re
    }
    var Wn, Cn;
    (Cn = Wn || (Wn = {}))[Cn.NotStarted = 0] = "NotStarted", Cn[Cn.Running = 1] = "Running", Cn[Cn.Stopped = 2] = "Stopped";
    var yn = {
      type: "xstate.init"
    };

    function In(ee) {
      return void 0 === ee ? [] : [].concat(ee)
    }

    function Hn(ee) {
      return {
        type: "xstate.assign",
        assignment: ee
      }
    }

    function sn(ee, Qe) {
      return "string" == typeof(ee = "string" == typeof ee && Qe && Qe[ee] ? Qe[ee] : ee) ? {
        type: ee
      } : "function" == typeof ee ? {
        type: ee.name,
        exec: ee
      } : ee
    }

    function bn(ee) {
      return function(Qe) {
        return ee === Qe
      }
    }

    function dn(ee) {
      return "string" == typeof ee ? {
        type: ee
      } : ee
    }

    function kn(ee, Qe) {
      return {
        value: ee,
        context: Qe,
        actions: [],
        changed: !1,
        matches: bn(ee)
      }
    }

    function On(ee, Qe, je) {
      var le = Qe,
        Me = !1;
      return [ee.filter((function(ee) {
        if ("xstate.assign" === ee.type) {
          Me = !0;
          var Qe = Object.assign({}, le);
          return "function" == typeof ee.assignment ? Qe = ee.assignment(le, je) : Object.keys(ee.assignment).forEach((function(Me) {
            Qe[Me] = "function" == typeof ee.assignment[Me] ? ee.assignment[Me](le, je) : ee.assignment[Me]
          })), le = Qe, !1
        }
        return !0
      })), le, Me]
    }

    function Xn(ee, Qe) {
      void 0 === Qe && (Qe = {});
      var je = Jn(On(In(ee.states[ee.initial].entry).map((function(ee) {
          return sn(ee, Qe.actions)
        })), ee.context, yn), 2),
        le = je[0],
        Me = je[1],
        ae = {
          config: ee,
          _options: Qe,
          initialState: {
            value: ee.initial,
            actions: le,
            context: Me,
            matches: bn(ee.initial)
          },
          transition: function(Qe, je) {
            var le, Me, Re = "string" == typeof Qe ? {
                value: Qe,
                context: ee.context
              } : Qe,
              ne = Re.value,
              Ye = Re.context,
              re = dn(je),
              oe = ee.states[ne];
            if (oe.on) {
              var Ke = In(oe.on[re.type]);
              try {
                for (var ie = function(ee) {
                    var Qe = "function" == typeof Symbol && Symbol.iterator,
                      je = Qe && ee[Qe],
                      le = 0;
                    if (je) return je.call(ee);
                    if (ee && "number" == typeof ee.length) return {
                      next: function() {
                        return ee && le >= ee.length && (ee = void 0), {
                          value: ee && ee[le++],
                          done: !ee
                        }
                      }
                    };
                    throw new TypeError(Qe ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Ke), Ae = ie.next(); !Ae.done; Ae = ie.next()) {
                  var we = Ae.value;
                  if (void 0 === we) return kn(ne, Ye);
                  var fe = "string" == typeof we ? {
                      target: we
                    } : we,
                    Ne = fe.target,
                    Pe = fe.actions,
                    me = void 0 === Pe ? [] : Pe,
                    pe = fe.cond,
                    ce = void 0 === pe ? function() {
                      return !0
                    } : pe,
                    ve = void 0 === Ne,
                    Se = null != Ne ? Ne : ne,
                    he = ee.states[Se];
                  if (ce(Ye, re)) {
                    var Ge = Jn(On((ve ? In(me) : [].concat(oe.exit, me, he.entry).filter((function(ee) {
                        return ee
                      }))).map((function(ee) {
                        return sn(ee, ae._options.actions)
                      })), Ye, re), 3),
                      Fe = Ge[0],
                      ge = Ge[1],
                      te = Ge[2],
                      Be = null != Ne ? Ne : ne;
                    return {
                      value: Be,
                      context: ge,
                      actions: Fe,
                      changed: Ne !== ne || Fe.length > 0 || te,
                      matches: bn(Be)
                    }
                  }
                }
              } catch (Cn) {
                le = {
                  error: Cn
                }
              } finally {
                try {
                  Ae && !Ae.done && (Me = ie.return) && Me.call(ie)
                } finally {
                  if (le) throw le.error
                }
              }
            }
            return kn(ne, Ye)
          }
        };
      return ae
    }
    var xn = function(ee, Qe) {
      return ee.actions.forEach((function(je) {
        var le = je.exec;
        return le && le(ee.context, Qe)
      }))
    };

    function En(ee) {
      var Qe = ee.initialState,
        je = Wn.NotStarted,
        le = new Set,
        Me = {
          _machine: ee,
          send: function(Me) {
            je === Wn.Running && (Qe = ee.transition(Qe, Me), xn(Qe, dn(Me)), le.forEach((function(ee) {
              return ee(Qe)
            })))
          },
          subscribe: function(ee) {
            return le.add(ee), ee(Qe), {
              unsubscribe: function() {
                return le.delete(ee)
              }
            }
          },
          start: function(le) {
            if (le) {
              var ae = "object" == typeof le ? le : {
                context: ee.config.context,
                value: le
              };
              Qe = {
                value: ae.value,
                actions: [],
                context: ae.context,
                matches: bn(ae.value)
              }
            }
            return je = Wn.Running, xn(Qe, yn), Me
          },
          stop: function() {
            return je = Wn.Stopped, le.clear(), Me
          },
          get state() {
            return Qe
          },
          get status() {
            return je
          }
        };
      return Me
    }

    function Vn(ee, Qe) {
      let {
        getCastFn: je,
        applyEventsSynchronously: le,
        emitter: Me
      } = Qe;
      return En(Xn({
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
          castEvent: Hn({
            lastPlayedEvent: (ee, Qe) => "CAST_EVENT" === Qe.type ? Qe.payload.event : ee.lastPlayedEvent
          }),
          recordTimeOffset: Hn(((ee, Qe) => {
            let je = ee.timeOffset;
            return "payload" in Qe && "timeOffset" in Qe.payload && (je = Qe.payload.timeOffset), {
              ...ee,
              timeOffset: je,
              baselineTime: ee.events[0].timestamp + je
            }
          })),
          play(ee) {
            var Qe;
            const {
              timer: ae,
              events: Re,
              baselineTime: ne,
              lastPlayedEvent: Ye
            } = ee;
            ae.clear();
            for (const je of Re) qn(je, ne);
            const re = function(ee, Qe) {
              for (let je = ee.length - 1; je >= 0; je--) {
                const le = ee[je];
                if (le.type === tR.Meta && le.timestamp <= Qe) return ee.slice(je)
              }
              return ee
            }(Re, ne);
            let oe = null == Ye ? void 0 : Ye.timestamp;
            (null == Ye ? void 0 : Ye.type) === tR.IncrementalSnapshot && Ye.data.source === BR.MouseMove && (oe = Ye.timestamp + (null == (Qe = Ye.data.positions[0]) ? void 0 : Qe.timeOffset)), ne < (oe || 0) && Me.emit(qR.PlayBack);
            const Ke = new Array;
            for (const le of re)
              if (!(oe && oe < ne && (le.timestamp <= oe || le === Ye)))
                if (le.timestamp < ne) Ke.push(le);
                else {
                  const ee = je(le, !1);
                  ae.addAction({
                    doAction: () => {
                      ee()
                    },
                    delay: le.delay
                  })
                } le(Ke), Me.emit(qR.Flush), ae.start()
          },
          pause(ee) {
            ee.timer.clear()
          },
          resetLastPlayedEvent: Hn((ee => ({
            ...ee,
            lastPlayedEvent: null
          }))),
          startLive: Hn({
            baselineTime: (ee, Qe) => (ee.timer.start(), "TO_LIVE" === Qe.type && Qe.payload.baselineTime ? Qe.payload.baselineTime : Date.now())
          }),
          addEvent: Hn(((ee, Qe) => {
            const {
              baselineTime: le,
              timer: Me,
              events: ae
            } = ee;
            if ("ADD_EVENT" === Qe.type) {
              const {
                event: ee
              } = Qe.payload;
              qn(ee, le);
              let Re = ae.length - 1;
              if (!ae[Re] || ae[Re].timestamp <= ee.timestamp) ae.push(ee);
              else {
                let Qe = -1,
                  je = 0;
                for (; je <= Re;) {
                  const Qe = Math.floor((je + Re) / 2);
                  ae[Qe].timestamp <= ee.timestamp ? je = Qe + 1 : Re = Qe - 1
                } - 1 === Qe && (Qe = je), ae.splice(Qe, 0, ee)
              }
              const ne = ee.timestamp < le,
                Ye = je(ee, ne);
              ne ? Ye() : Me.isActive() && Me.addAction({
                doAction: () => {
                  Ye()
                },
                delay: ee.delay
              })
            }
            return {
              ...ee,
              events: ae
            }
          }))
        }
      }))
    }
    const un = new Map;

    function Zn(ee, Qe) {
      let je = un.get(ee);
      return je || (je = new Map, un.set(ee, je)), je.has(Qe) || je.set(Qe, []), je.get(Qe)
    }

    function Dn(ee, Qe, je) {
      return async le => {
        if (le && "object" === typeof le && "rr_type" in le) {
          if (je && (je.isUnchanged = !1), "ImageBitmap" === le.rr_type && "args" in le) {
            const Me = await Dn(ee, Qe, je)(le.args);
            return await createImageBitmap.apply(null, Me)
          }
          if ("index" in le) {
            if (je || null === Qe) return le;
            const {
              rr_type: ee,
              index: Me
            } = le;
            return Zn(Qe, ee)[Me]
          }
          if ("args" in le) {
            const {
              rr_type: Me,
              args: ae
            } = le;
            return new(0, window[Me])(...await Promise.all(ae.map(Dn(ee, Qe, je))))
          }
          if ("base64" in le) return function(ee) {
            var Qe, je, le, Me, ae, Re = .75 * ee.length,
              ne = ee.length,
              Ye = 0;
            "=" === ee[ee.length - 1] && (Re--, "=" === ee[ee.length - 2] && Re--);
            var re = new ArrayBuffer(Re),
              oe = new Uint8Array(re);
            for (Qe = 0; Qe < ne; Qe += 4) je = Yn[ee.charCodeAt(Qe)], le = Yn[ee.charCodeAt(Qe + 1)], Me = Yn[ee.charCodeAt(Qe + 2)], ae = Yn[ee.charCodeAt(Qe + 3)], oe[Ye++] = je << 2 | le >> 4, oe[Ye++] = (15 & le) << 4 | Me >> 2, oe[Ye++] = (3 & Me) << 6 | 63 & ae;
            return re
          }(le.base64);
          if ("src" in le) {
            const Qe = ee.get(le.src);
            if (Qe) return Qe;
            {
              const Qe = new Image;
              return Qe.src = le.src, ee.set(le.src, Qe), Qe
            }
          }
          if ("data" in le && "Blob" === le.rr_type) {
            const Me = await Promise.all(le.data.map(Dn(ee, Qe, je)));
            return new Blob(Me, {
              type: le.type
            })
          }
        } else if (Array.isArray(le)) {
          return await Promise.all(le.map(Dn(ee, Qe, je)))
        }
        return le
      }
    }
    const eY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function QY(ee) {
      let {
        mutation: Qe,
        target: je,
        type: le,
        imageMap: Me,
        errorHandler: ae
      } = ee;
      try {
        const ee = function(ee, Qe) {
          try {
            return Qe === TR.WebGL ? ee.getContext("webgl") || ee.getContext("experimental-webgl") : ee.getContext("webgl2")
          } catch (je) {
            return null
          }
        }(je, le);
        if (!ee) return;
        if (Qe.setter) return void(ee[Qe.property] = Qe.args[0]);
        const ae = ee[Qe.property],
          Re = await Promise.all(Qe.args.map(Dn(Me, ee)));
        ! function(ee, Qe) {
          if (!(null == Qe ? void 0 : Qe.constructor)) return;
          const {
            name: je
          } = Qe.constructor;
          if (!eY.includes(je)) return;
          const le = Zn(ee, je);
          le.includes(Qe) || le.push(Qe)
        }(ee, ae.apply(ee, Re))
      } catch (Re) {
        ae(Qe, Re)
      }
    }
    async function jY(ee) {
      let {
        event: Qe,
        mutation: je,
        target: le,
        imageMap: Me,
        canvasEventMap: ae,
        errorHandler: Re
      } = ee;
      try {
        const ee = ae.get(Qe) || je,
          ne = "commands" in ee ? ee.commands : [ee];
        if ([TR.WebGL, TR.WebGL2].includes(je.type)) {
          for (let ee = 0; ee < ne.length; ee++) {
            const Qe = ne[ee];
            await QY({
              mutation: Qe,
              type: je.type,
              target: le,
              imageMap: Me,
              errorHandler: Re
            })
          }
          return
        }
        await async function(ee) {
          let {
            event: Qe,
            mutations: je,
            target: le,
            imageMap: Me,
            errorHandler: ae
          } = ee;
          const Re = le.getContext("2d");
          if (!Re) return void ae(je[0], new Error("Canvas context is null"));
          const ne = je.map((async ee => Promise.all(ee.args.map(Dn(Me, Re)))));
          (await Promise.all(ne)).forEach(((ee, le) => {
            const ne = je[le];
            try {
              if (ne.setter) return void(Re[ne.property] = ne.args[0]);
              const je = Re[ne.property];
              "drawImage" === ne.property && "string" === typeof ne.args[0] ? (Me.get(Qe), je.apply(Re, ne.args)) : je.apply(Re, ee)
            } catch (Ye) {
              ae(ne, Ye)
            }
          }))
        }({
          event: Qe,
          mutations: ne,
          target: le,
          imageMap: Me,
          errorHandler: Re
        })
      } catch (ne) {
        Re(je, ne)
      }
    }
    class lY {
      constructor(ee) {
        ae(this, "mediaMap", new Map), ae(this, "warn"), ae(this, "service"), ae(this, "speedService"), ae(this, "emitter"), ae(this, "getCurrentTime"), ae(this, "metadataCallbackMap", new Map), this.warn = ee.warn, this.service = ee.service, this.speedService = ee.speedService, this.emitter = ee.emitter, this.getCurrentTime = ee.getCurrentTime, this.emitter.on(qR.Start, this.start.bind(this)), this.emitter.on(qR.SkipStart, this.start.bind(this)), this.emitter.on(qR.Pause, this.pause.bind(this)), this.emitter.on(qR.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Qe, je) => {
          this.syncTargetWithState(je), ee.pause && je.pause()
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
          time: Qe,
          target: je,
          mediaState: le
        } = ee;
        if (le.isPlaying) {
          const ee = (Qe - le.lastInteractionTimeOffset) / 1e3 * le.playbackRate,
            Me = "duration" in je && je.duration;
          if (Number.isNaN(Me)) return void this.waitForMetadata(je);
          let ae = le.currentTimeAtLastInteraction + ee;
          je.loop && !1 !== Me && (ae %= Me), je.currentTime = ae
        } else je.pause(), je.currentTime = le.currentTimeAtLastInteraction
      }
      waitForMetadata(ee) {
        if (this.metadataCallbackMap.has(ee)) return;
        if (!("addEventListener" in ee)) return;
        const Qe = () => {
          this.metadataCallbackMap.delete(ee);
          const Qe = this.mediaMap.get(ee);
          Qe && this.seekTo({
            time: this.getCurrentTime(),
            target: ee,
            mediaState: Qe
          })
        };
        this.metadataCallbackMap.set(ee, Qe), ee.addEventListener("loadedmetadata", Qe, {
          once: !0
        })
      }
      getMediaStateFromMutation(ee) {
        let {
          target: Qe,
          timeOffset: je,
          mutation: le
        } = ee;
        const Me = this.mediaMap.get(Qe),
          {
            type: ae,
            playbackRate: Re,
            currentTime: ne,
            muted: Ye,
            volume: re,
            loop: oe
          } = le;
        return {
          isPlaying: ae === UR.Play || ae !== UR.Pause && ((null == Me ? void 0 : Me.isPlaying) || null !== Qe.getAttribute("autoplay")),
          currentTimeAtLastInteraction: ne ?? (null == Me ? void 0 : Me.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: je,
          playbackRate: Re ?? (null == Me ? void 0 : Me.playbackRate) ?? 1,
          volume: re ?? (null == Me ? void 0 : Me.volume) ?? 1,
          muted: Ye ?? (null == Me ? void 0 : Me.muted) ?? null === Qe.getAttribute("muted"),
          loop: oe ?? (null == Me ? void 0 : Me.loop) ?? null === Qe.getAttribute("loop")
        }
      }
      syncTargetWithState(ee) {
        const Qe = this.mediaMap.get(ee);
        if (!Qe) return;
        const {
          muted: je,
          loop: le,
          volume: Me,
          isPlaying: ae
        } = Qe, Re = this.service.state.matches("paused"), ne = Qe.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ee,
            mediaState: Qe
          }), ee.volume !== Me && (ee.volume = Me), ee.muted = je, ee.loop = le, ee.playbackRate !== ne && (ee.playbackRate = ne), ae && !Re ? ee.play() : ee.pause()
        } catch (Ye) {
          this.warn(`Failed to replay media interactions: ${Ye.message||Ye}`)
        }
      }
      addMediaElements(ee, Qe, je) {
        if (!["AUDIO", "VIDEO"].includes(ee.nodeName)) return;
        const le = ee,
          Me = je.getMeta(le);
        if (!Me || !("attributes" in Me)) return;
        const ae = this.service.state.matches("paused"),
          Re = Me.attributes;
        let ne = !1;
        ne = Re.rr_mediaState ? "played" === Re.rr_mediaState : null !== le.getAttribute("autoplay"), ne && ae && le.pause();
        let Ye = 1;
        "number" === typeof Re.rr_mediaPlaybackRate && (Ye = Re.rr_mediaPlaybackRate);
        let re = !1;
        re = "boolean" === typeof Re.rr_mediaMuted ? Re.rr_mediaMuted : null !== le.getAttribute("muted");
        let oe = !1;
        oe = "boolean" === typeof Re.rr_mediaLoop ? Re.rr_mediaLoop : null !== le.getAttribute("loop");
        let Ke = 1;
        "number" === typeof Re.rr_mediaVolume && (Ke = Re.rr_mediaVolume);
        let ie = 0;
        "number" === typeof Re.rr_mediaCurrentTime && (ie = Re.rr_mediaCurrentTime), this.mediaMap.set(le, {
          isPlaying: ne,
          currentTimeAtLastInteraction: ie,
          lastInteractionTimeOffset: Qe,
          playbackRate: Ye,
          volume: Ke,
          muted: re,
          loop: oe
        }), this.syncTargetWithState(le)
      }
      mediaMutation(ee) {
        let {
          target: Qe,
          timeOffset: je,
          mutation: le
        } = ee;
        this.mediaMap.set(Qe, this.getMediaStateFromMutation({
          target: Qe,
          timeOffset: je,
          mutation: le
        })), this.syncTargetWithState(Qe)
      }
      isSupportedMediaElement(ee) {
        return ["AUDIO", "VIDEO"].includes(ee.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function MY(ee, Qe) {
      if ("DIALOG" !== ee.nodeName || ee instanceof ea) return;
      const je = ee,
        le = je.open,
        Me = le && je.matches("dialog:modal"),
        ae = je.getAttribute("rr_open_mode"),
        Re = "string" === typeof(null == Qe ? void 0 : Qe.attributes.open) || "string" === typeof je.getAttribute("open"),
        ne = "modal" === ae;
      le && !(Me && "non-modal" === ae || !Me && ne) || (je.isConnected ? (le && je.close(), Re && (ne ? je.showModal() : je.show())) : console.warn("dialog is not attached to the dom", je))
    }

    function aY(ee, Qe) {
      if ("DIALOG" !== ee.nodeName || ee instanceof ea) return;
      const je = ee;
      je.isConnected ? null === Qe.attributes.open && (je.removeAttribute("open"), je.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", je)
    }
    const RY = function(ee) {
        return {
          all: ee = ee || new Map,
          on: function(Qe, je) {
            var le = ee.get(Qe);
            le ? le.push(je) : ee.set(Qe, [je])
          },
          off: function(Qe, je) {
            var le = ee.get(Qe);
            le && (je ? le.splice(le.indexOf(je) >>> 0, 1) : ee.set(Qe, []))
          },
          emit: function(Qe, je) {
            var le = ee.get(Qe);
            le && le.slice().map((function(ee) {
              ee(je)
            })), (le = ee.get("*")) && le.slice().map((function(ee) {
              ee(Qe, je)
            }))
          }
        }
      },
      nY = "[replayer]",
      YY = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function rY(ee) {
      return ee.type == tR.IncrementalSnapshot && (ee.data.source == BR.TouchMove || ee.data.source == BR.MouseInteraction && ee.data.type == zR.TouchStart)
    }
    class oY {
      constructor(ee, Qe) {
        var je = this;
        if (ae(this, "wrapper"), ae(this, "iframe"), ae(this, "UNSAFE_replayCanvas", !1), ae(this, "service"), ae(this, "speedService"), ae(this, "config"), ae(this, "usingVirtualDom", !1), ae(this, "virtualDom", new Sa), ae(this, "mouse"), ae(this, "mouseTail", null), ae(this, "tailPositions", []), ae(this, "emitter", RY()), ae(this, "nextUserInteractionEvent"), ae(this, "legacy_missingNodeRetryMap", {}), ae(this, "cache", uj()), ae(this, "imageMap", new Map), ae(this, "canvasEventMap", new Map), ae(this, "mirror", ge()), ae(this, "styleMirror", new SR), ae(this, "mediaManager"), ae(this, "firstFullSnapshot", null), ae(this, "newDocumentQueue", []), ae(this, "mousePos", null), ae(this, "touchActive", null), ae(this, "lastMouseDownEvent", null), ae(this, "lastHoveredRootNode"), ae(this, "lastSelectionData", null), ae(this, "constructedStyleMutations", []), ae(this, "adoptedStyleSheets", []), ae(this, "handleResize", (ee => {
            this.iframe.style.display = "inherit";
            for (const Qe of [this.mouseTail, this.iframe]) Qe && (Qe.setAttribute("width", String(ee.width)), Qe.setAttribute("height", String(ee.height)))
          })), ae(this, "applyEventsSynchronously", (ee => {
            for (const Qe of ee) {
              switch (Qe.type) {
                case tR.DomContentLoaded:
                case tR.Load:
                  continue;
                case tR.FullSnapshot:
                case tR.Meta:
                case tR.Plugin:
                case tR.IncrementalSnapshot:
              }
              this.getCastFn(Qe, !0)()
            }
          })), ae(this, "getCastFn", (function(ee) {
            let Qe, le = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ee.type) {
              case tR.DomContentLoaded:
              case tR.Load:
                break;
              case tR.Custom:
                Qe = () => {
                  je.emitter.emit(qR.CustomEvent, ee)
                };
                break;
              case tR.Meta:
                Qe = () => je.emitter.emit(qR.Resize, {
                  width: ee.data.width,
                  height: ee.data.height
                });
                break;
              case tR.FullSnapshot:
                Qe = () => {
                  var Qe;
                  if (je.firstFullSnapshot) {
                    if (je.firstFullSnapshot === ee) return void(je.firstFullSnapshot = !0)
                  } else je.firstFullSnapshot = !0;
                  je.mediaManager.reset(), je.styleMirror.reset(), je.rebuildFullSnapshot(ee, le), null == (Qe = je.iframe.contentWindow) || Qe.scrollTo(ee.data.initialOffset)
                };
                break;
              case tR.IncrementalSnapshot:
                Qe = () => {
                  if (je.applyIncremental(ee, le), !le && (ee === je.nextUserInteractionEvent && (je.nextUserInteractionEvent = null, je.backToNormal()), je.config.skipInactive && !je.nextUserInteractionEvent)) {
                    for (const Qe of je.service.state.context.events)
                      if (!(Qe.timestamp <= ee.timestamp) && je.isUserInteraction(Qe)) {
                        Qe.delay - ee.delay > je.config.inactivePeriodThreshold * je.speedService.state.context.timer.speed && (je.nextUserInteractionEvent = Qe);
                        break
                      } if (je.nextUserInteractionEvent) {
                      const Qe = je.nextUserInteractionEvent.delay - ee.delay,
                        le = {
                          speed: Math.min(Math.round(Qe / 5e3), je.config.maxSpeed)
                        };
                      je.speedService.send({
                        type: "FAST_FORWARD",
                        payload: le
                      }), je.emitter.emit(qR.SkipStart, le)
                    }
                  }
                }
            }
            return () => {
              Qe && Qe();
              for (const Qe of je.config.plugins || []) Qe.handler && Qe.handler(ee, le, {
                replayer: je
              });
              je.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ee
                }
              });
              const Me = je.service.state.context.events.length - 1;
              if (!je.config.liveMode && ee === je.service.state.context.events[Me]) {
                const Qe = () => {
                  Me < je.service.state.context.events.length - 1 || (je.backToNormal(), je.service.send("END"), je.emitter.emit(qR.Finish))
                };
                let le = 50;
                ee.type === tR.IncrementalSnapshot && ee.data.source === BR.MouseMove && ee.data.positions.length && (le += Math.max(0, -ee.data.positions[0].timeOffset)), setTimeout(Qe, le)
              }
              je.emitter.emit(qR.EventCast, ee)
            }
          })), !(null == Qe ? void 0 : Qe.liveMode) && ee.length < 2) throw new Error("Replayer need at least 2 events.");
        const le = {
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
          mouseTail: YY,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, le, Qe), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(qR.Resize, this.handleResize), this.setupDom();
        for (const ae of this.config.plugins || []) ae.getMirror && ae.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(qR.Flush, (() => {
          if (this.usingVirtualDom) {
            const je = {
              mirror: this.mirror,
              applyCanvas: (ee, Qe, je) => {
                jY({
                  event: ee,
                  mutation: Qe,
                  target: je,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ee, Qe) => {
                ee.source === BR.StyleSheetRule ? this.applyStyleSheetRule(ee, Qe) : ee.source === BR.StyleDeclaration && this.applyStyleDeclaration(ee, Qe)
              },
              afterAppend: (ee, Qe) => {
                for (const je of this.config.plugins || []) je.onBuild && je.onBuild(ee, {
                  id: Qe,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Pa(this.iframe.contentDocument, this.virtualDom, je, this.virtualDom.mirror)
            } catch (ee) {
              this.warn(ee)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ee in this.legacy_missingNodeRetryMap) try {
                const Qe = this.legacy_missingNodeRetryMap[ee],
                  le = pa(Qe.node, this.mirror, this.virtualDom.mirror);
                Pa(le, Qe.node, je, this.virtualDom.mirror), Qe.node = le
              } catch (Qe) {
                this.warn(Qe)
              }
            this.constructedStyleMutations.forEach((ee => {
              this.applyStyleSheetMutation(ee)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ee => {
              this.applyAdoptedStyleSheet(ee)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ee, Qe] = this.lastMouseDownEvent;
            ee.dispatchEvent(Qe)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(qR.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Me = new Un([], {
          speed: this.config.speed
        });
        this.service = Vn({
          events: ee.map((ee => Qe && Qe.unpackFn ? Qe.unpackFn(ee) : ee)).sort(((ee, Qe) => ee.timestamp - Qe.timestamp)),
          timer: Me,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ee => {
          this.emitter.emit(qR.StateChange, {
            player: ee
          })
        })), this.speedService = En(Xn({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Me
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
            setSpeed: (ee, Qe) => {
              "payload" in Qe && ee.timer.setSpeed(Qe.payload.speed)
            },
            recordSpeed: Hn({
              normalSpeed: ee => ee.timer.speed
            }),
            restoreSpeed: ee => {
              ee.timer.setSpeed(ee.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ee => {
          this.emitter.emit(qR.StateChange, {
            speed: ee
          })
        })), this.mediaManager = new lY({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Re = this.service.state.context.events.find((ee => ee.type === tR.Meta)),
          ne = this.service.state.context.events.find((ee => ee.type === tR.FullSnapshot));
        if (Re) {
          const {
            width: ee,
            height: Qe
          } = Re.data;
          setTimeout((() => {
            this.emitter.emit(qR.Resize, {
              width: ee,
              height: Qe
            })
          }), 0)
        }
        ne && setTimeout((() => {
          var ee;
          this.firstFullSnapshot || (this.firstFullSnapshot = ne, this.rebuildFullSnapshot(ne), null == (ee = this.iframe.contentWindow) || ee.scrollTo(ne.data.initialOffset))
        }), 1), this.service.state.context.events.find(rY) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ee, Qe) {
        return this.emitter.on(ee, Qe), this
      }
      off(ee, Qe) {
        return this.emitter.off(ee, Qe), this
      }
      setConfig(ee) {
        Object.keys(ee).forEach((Qe => {
          ee[Qe], this.config[Qe] = ee[Qe]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ee.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ee.speed
          }
        }), "undefined" !== typeof ee.mouseTail && (!1 === ee.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ee = this.service.state.context.events[0],
          Qe = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ee.timestamp,
          endTime: Qe.timestamp,
          totalTime: Qe.timestamp - ee.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ee,
          events: Qe
        } = this.service.state.context;
        return ee - Qe[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Qe, je;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ee
          }
        }), null == (je = null == (Qe = this.iframe.contentDocument) ? void 0 : Qe.getElementsByTagName("html")[0]) || je.classList.remove("rrweb-paused"), this.emitter.emit(qR.Start)
      }
      pause(ee) {
        var Qe, je;
        void 0 === ee && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ee && (this.play(ee), this.service.send({
          type: "PAUSE"
        })), null == (je = null == (Qe = this.iframe.contentDocument) ? void 0 : Qe.getElementsByTagName("html")[0]) || je.classList.add("rrweb-paused"), this.emitter.emit(qR.Pause)
      }
      resume() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ee), this.emitter.emit(qR.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(qR.Destroy)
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
        const Qe = this.config.unpackFn ? this.config.unpackFn(ee) : ee;
        rY(Qe) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Qe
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
        this.cache = uj()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ee) {
          var Qe;
          if (!ee.root.isConnected) throw new Error(Zj);
          const je = ee.root.ownerDocument.createElement("iframe");
          for (const [Me, ae] of Object.entries(ee.iframeAttributes || {})) "sandbox" !== Me && je.setAttribute(Me, ae);
          je.setAttribute("sandbox", "allow-same-origin"), ee.root.appendChild(je);
          const le = je.contentDocument;
          if (!le || !je.contentWindow) throw null == (Qe = je.parentNode) || Qe.removeChild(je), new Error(Zj);
          return Dj.add(le), je
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Tn(this.iframe.contentWindow, this.iframe.contentDocument), iR(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const je = [],
          le = new Set,
          Me = (Qe, Me) => {
            if ("DIALOG" === Qe.nodeName && le.add(Qe), this.collectIframeAndAttachDocument(je, Qe), this.mediaManager.isSupportedMediaElement(Qe)) {
              const {
                events: je
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Qe, ee.timestamp - je[0].timestamp, this.mirror)
            }
            for (const ee of this.config.plugins || []) ee.onBuild && ee.onBuild(Qe, {
              id: Me,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Ml(ee.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Me,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Me(this.iframe.contentDocument, ee.data.node.id);
        for (const {
            mutationInQueue: ne,
            builtNode: Ye
          }
          of je) this.attachDocumentToIframe(ne, Ye), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== ne));
        const {
          documentElement: ae,
          head: Re
        } = this.iframe.contentDocument;
        this.insertStyleRules(ae, Re), le.forEach((ee => MY(ee))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(qR.FullsnapshotRebuilded, ee), Qe || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ee, Qe) {
        var je;
        const le = (Me = this.config.blockClass, [`.${Me} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Me;
        if (this.config.pauseAnimation && le.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), le.length)
          if (this.usingVirtualDom) {
            const je = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(je, Ca(je, this.virtualDom.unserializedId)), ee.insertBefore(je, Qe), je.rules.push({
              source: BR.StyleSheetRule,
              adds: le.map(((ee, Qe) => ({
                rule: ee,
                index: Qe
              })))
            })
          } else {
            const Me = document.createElement("style");
            ee.insertBefore(Me, Qe);
            for (let ee = 0; ee < le.length; ee++) null == (je = Me.sheet) || je.insertRule(le[ee], ee)
          }
      }
      attachDocumentToIframe(ee, Qe) {
        const je = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          le = [],
          Me = new Set,
          ae = (ee, ae) => {
            "DIALOG" === ee.nodeName && Me.add(ee), this.collectIframeAndAttachDocument(le, ee);
            const Re = je.getMeta(ee);
            if ((null == Re ? void 0 : Re.type) === JR.Element && "HTML" === (null == Re ? void 0 : Re.tagName.toUpperCase())) {
              const {
                documentElement: ee,
                head: je
              } = Qe.contentDocument;
              this.insertStyleRules(ee, je)
            }
            if (!this.usingVirtualDom)
              for (const Qe of this.config.plugins || []) Qe.onBuild && Qe.onBuild(ee, {
                id: ae,
                replayer: this
              })
          };
        ll(ee.node, {
          doc: Qe.contentDocument,
          mirror: je,
          hackCss: !0,
          skipChild: !1,
          afterAppend: ae,
          cache: this.cache
        }), ae(Qe.contentDocument, ee.node.id);
        for (const {
            mutationInQueue: Re,
            builtNode: ne
          }
          of le) this.attachDocumentToIframe(Re, ne), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Re));
        Me.forEach((ee => MY(ee)))
      }
      collectIframeAndAttachDocument(ee, Qe) {
        if (fR(Qe, this.mirror)) {
          const je = this.newDocumentQueue.find((ee => ee.parentId === this.mirror.getId(Qe)));
          je && ee.push({
            mutationInQueue: je,
            builtNode: Qe
          })
        }
      }
      waitForStylesheetLoad() {
        var ee;
        const Qe = null == (ee = this.iframe.contentDocument) ? void 0 : ee.head;
        if (Qe) {
          const ee = new Set;
          let je, le = this.service.state;
          const Me = () => {
            le = this.service.state
          };
          this.emitter.on(qR.Start, Me), this.emitter.on(qR.Pause, Me);
          const ae = () => {
            this.emitter.off(qR.Start, Me), this.emitter.off(qR.Pause, Me)
          };
          Qe.querySelectorAll('link[rel="stylesheet"]').forEach((Qe => {
            Qe.sheet || (ee.add(Qe), Qe.addEventListener("load", (() => {
              ee.delete(Qe), 0 === ee.size && -1 !== je && (le.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(qR.LoadStylesheetEnd), je && clearTimeout(je), ae())
            })))
          })), ee.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(qR.LoadStylesheetStart), je = setTimeout((() => {
            le.matches("playing") && this.play(this.getCurrentTime()), je = -1, ae()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ee = [];
        for (const Qe of this.service.state.context.events)
          if (Qe.type === tR.IncrementalSnapshot && Qe.data.source === BR.CanvasMutation) {
            ee.push(this.deserializeAndPreloadCanvasEvents(Qe.data, Qe));
            ("commands" in Qe.data ? Qe.data.commands : [Qe.data]).forEach((ee => {
              this.preloadImages(ee, Qe)
            }))
          } return Promise.all(ee)
      }
      preloadImages(ee, Qe) {
        if ("drawImage" === ee.property && "string" === typeof ee.args[0] && !this.imageMap.has(Qe)) {
          const ee = document.createElement("canvas"),
            Qe = ee.getContext("2d"),
            je = null == Qe ? void 0 : Qe.createImageData(ee.width, ee.height);
          null == Qe || Qe.putImageData(je, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ee, Qe) {
        if (!this.canvasEventMap.has(Qe)) {
          const je = {
            isUnchanged: !0
          };
          if ("commands" in ee) {
            const le = await Promise.all(ee.commands.map((async ee => {
              const Qe = await Promise.all(ee.args.map(Dn(this.imageMap, null, je)));
              return {
                ...ee,
                args: Qe
              }
            })));
            !1 === je.isUnchanged && this.canvasEventMap.set(Qe, {
              ...ee,
              commands: le
            })
          } else {
            const le = await Promise.all(ee.args.map(Dn(this.imageMap, null, je)));
            !1 === je.isUnchanged && this.canvasEventMap.set(Qe, {
              ...ee,
              args: le
            })
          }
        }
      }
      applyIncremental(ee, Qe) {
        var je, le, Me;
        const {
          data: ae
        } = ee;
        switch (ae.source) {
          case BR.Mutation:
            try {
              this.applyMutation(ae, Qe)
            } catch (Re) {
              this.warn(`Exception in mutation ${Re.message||Re}`, ae)
            }
            break;
          case BR.Drag:
          case BR.TouchMove:
          case BR.MouseMove:
            if (Qe) {
              const ee = ae.positions[ae.positions.length - 1];
              this.mousePos = {
                x: ee.x,
                y: ee.y,
                id: ee.id,
                debugData: ae
              }
            } else ae.positions.forEach((je => {
              const le = {
                doAction: () => {
                  this.moveAndHover(je.x, je.y, je.id, Qe, ae)
                },
                delay: je.timeOffset + ee.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(le)
            })), this.timer.addAction({
              doAction() {},
              delay: ee.delay - (null == (je = ae.positions[0]) ? void 0 : je.timeOffset)
            });
            break;
          case BR.MouseInteraction: {
            if (-1 === ae.id) break;
            const ee = new Event(Be(zR[ae.type])),
              je = this.mirror.wRe(ae.id);
            if (!je) return this.debugNodeNotFound(ae, ae.id);
            this.emitter.emit(qR.MouseInteraction, {
              type: ae.type,
              target: je
            });
            const {
              triggerFocus: le
            } = this.config;
            switch (ae.type) {
              case zR.Blur:
                "blur" in je && je.blur();
                break;
              case zR.Focus:
                le && je.focus && je.focus({
                  preventScroll: !0
                });
                break;
              case zR.Click:
              case zR.TouchStart:
              case zR.TouchEnd:
              case zR.MouseDown:
              case zR.MouseUp:
                Qe ? (ae.type === zR.TouchStart ? this.touchActive = !0 : ae.type === zR.TouchEnd && (this.touchActive = !1), ae.type === zR.MouseDown ? this.lastMouseDownEvent = [je, ee] : ae.type === zR.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: ae.x || 0,
                  y: ae.y || 0,
                  id: ae.id,
                  debugData: ae
                }) : (ae.type === zR.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(ae.x || 0, ae.y || 0, ae.id, Qe, ae), ae.type === zR.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : ae.type === zR.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : ae.type === zR.TouchEnd ? this.mouse.classList.remove("touch-active") : je.dispatchEvent(ee));
                break;
              case zR.TouchCancel:
                Qe ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                je.dispatchEvent(ee)
            }
            break
          }
          case BR.Scroll:
            if (-1 === ae.id) break;
            if (this.usingVirtualDom) {
              const ee = this.virtualDom.mirror.wRe(ae.id);
              if (!ee) return this.debugNodeNotFound(ae, ae.id);
              ee.scrollData = ae;
              break
            }
            this.applyScroll(ae, Qe);
            break;
          case BR.ViewportResize:
            this.emitter.emit(qR.Resize, {
              width: ae.width,
              height: ae.height
            });
            break;
          case BR.Input:
            if (-1 === ae.id) break;
            if (this.usingVirtualDom) {
              const ee = this.virtualDom.mirror.wRe(ae.id);
              if (!ee) return this.debugNodeNotFound(ae, ae.id);
              ee.inputData = ae;
              break
            }
            this.applyInput(ae);
            break;
          case BR.MediaInteraction: {
            const Qe = this.usingVirtualDom ? this.virtualDom.mirror.wRe(ae.id) : this.mirror.wRe(ae.id);
            if (!Qe) return this.debugNodeNotFound(ae, ae.id);
            const je = Qe,
              {
                events: le
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: je,
              timeOffset: ee.timestamp - le[0].timestamp,
              mutation: ae
            });
            break
          }
          case BR.StyleSheetRule:
          case BR.StyleDeclaration:
            this.usingVirtualDom ? ae.styleId ? this.constructedStyleMutations.push(ae) : ae.id && (null == (le = this.virtualDom.mirror.wRe(ae.id)) || le.rules.push(ae)) : this.applyStyleSheetMutation(ae);
            break;
          case BR.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Qe = this.virtualDom.mirror.wRe(ae.id);
              if (!Qe) return this.debugNodeNotFound(ae, ae.id);
              Qe.canvasMutations.push({
                event: ee,
                mutation: ae
              })
            } else {
              const Qe = this.mirror.wRe(ae.id);
              if (!Qe) return this.debugNodeNotFound(ae, ae.id);
              jY({
                event: ee,
                mutation: ae,
                target: Qe,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case BR.Font:
            try {
              const ee = new FontFace(ae.family, ae.buffer ? new Uint8Array(JSON.parse(ae.fontSource)) : ae.fontSource, ae.descriptors);
              null == (Me = this.iframe.contentDocument) || Me.fonts.add(ee)
            } catch (Re) {
              this.warn(Re)
            }
            break;
          case BR.Selection:
            if (Qe) {
              this.lastSelectionData = ae;
              break
            }
            this.applySelection(ae);
            break;
          case BR.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(ae) : this.applyAdoptedStyleSheet(ae)
        }
      }
      applyMutation(ee, Qe) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Qe && (this.usingVirtualDom = !0, Ja(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Ye in this.legacy_missingNodeRetryMap) try {
            const ee = this.legacy_missingNodeRetryMap[Ye],
              Qe = qa(ee.node, this.virtualDom, this.mirror);
            Qe && (ee.node = Qe)
          } catch (ne) {
            this.warn(ne)
          }
        const je = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ee.removes = ee.removes.filter((Qe => !!je.wRe(Qe.id) || (this.warnNodeNotFound(ee, Qe.id), !1))), ee.removes.forEach((Qe => {
          var le;
          const Me = je.wRe(Qe.id);
          if (!Me) return;
          let ae = je.wRe(Qe.parentId);
          if (!ae) return this.warnNodeNotFound(ee, Qe.parentId);
          if (Qe.isShadow && mR(ae) && (ae = ae.shadowRoot), je.removeNodeFromMap(Me), ae) try {
            ae.removeChild(Me), this.usingVirtualDom && "#text" === Me.nodeName && "STYLE" === ae.nodeName && (null == (le = ae.rules) ? void 0 : le.length) > 0 && (ae.rules = [])
          } catch (ne) {
            if (!(ne instanceof DOMException)) throw ne;
            this.warn("parent could not remove child in mutation", ae, Me, ee)
          }
        }));
        const le = {
            ...this.legacy_missingNodeRetryMap
          },
          Me = [],
          ae = ee => {
            var Qe, ae;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Re = je.wRe(ee.parentId);
            if (!Re) return ee.node.type === JR.Document ? this.newDocumentQueue.push(ee) : Me.push(ee);
            ee.node.isShadow && (mR(Re) || Re.attachShadow({
              mode: "open"
            }), Re = Re.shadowRoot);
            let ne = null,
              Ye = null;
            if (ee.previousId && (ne = je.wRe(ee.previousId)), ee.nextId && (Ye = je.wRe(ee.nextId)), (ee => {
                let Qe = null;
                return ee.nextId && (Qe = je.wRe(ee.nextId)), null !== ee.nextId && void 0 !== ee.nextId && -1 !== ee.nextId && !Qe
              })(ee)) return Me.push(ee);
            if (ee.node.rootId && !je.wRe(ee.node.rootId)) return;
            const re = ee.node.rootId ? je.wRe(ee.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (fR(Re, je)) return void this.attachDocumentToIframe(ee, Re);
            const oe = (ee, Qe) => {
                if (!this.usingVirtualDom) {
                  MY(ee);
                  for (const je of this.config.plugins || []) je.onBuild && je.onBuild(ee, {
                    id: Qe,
                    replayer: this
                  })
                }
              },
              Ke = ll(ee.node, {
                doc: re,
                mirror: je,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: oe
              });
            if (-1 === ee.previousId || -1 === ee.nextId) return void(le[ee.node.id] = {
              node: Ke,
              mutation: ee
            });
            const ie = je.getMeta(Re);
            if (ie && ie.type === JR.Element && ee.node.type === JR.Text) {
              const ee = Array.isArray(Re.childNodes) ? Re.childNodes : Array.from(Re.childNodes);
              if ("textarea" === ie.tagName)
                for (const Qe of ee) Qe.nodeType === Re.TEXT_NODE && Re.removeChild(Qe);
              else if ("style" === ie.tagName && 1 === ee.length)
                for (const Qe of ee) Qe.nodeType !== Re.TEXT_NODE || je.hasNode(Qe) || (Ke.textContent = Qe.textContent, Re.removeChild(Qe))
            } else if ((null == ie ? void 0 : ie.type) === JR.Document) {
              const je = Re;
              ee.node.type === JR.DocumentType && (null == (Qe = je.childNodes[0]) ? void 0 : Qe.nodeType) === Node.DOCUMENT_TYPE_NODE && je.removeChild(je.childNodes[0]), "HTML" === Ke.nodeName && je.documentElement && je.removeChild(je.documentElement)
            }
            if (ne && ne.nextSibling && ne.nextSibling.parentNode ? Re.insertBefore(Ke, ne.nextSibling) : Ye && Ye.parentNode ? Re.contains(Ye) ? Re.insertBefore(Ke, Ye) : Re.insertBefore(Ke, null) : Re.appendChild(Ke), oe(Ke, ee.node.id), this.usingVirtualDom && "#text" === Ke.nodeName && "STYLE" === Re.nodeName && (null == (ae = Re.rules) ? void 0 : ae.length) > 0 && (Re.rules = []), fR(Ke, this.mirror)) {
              const ee = this.mirror.getId(Ke),
                Qe = this.newDocumentQueue.find((Qe => Qe.parentId === ee));
              Qe && (this.attachDocumentToIframe(Qe, Ke), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Qe)))
            }(ee.previousId || ee.nextId) && this.legacy_resolveMissingNode(le, Re, Ke, ee)
          };
        ee.adds.forEach((ee => {
          ae(ee)
        }));
        const Re = Date.now();
        for (; Me.length;) {
          const ee = AR(Me);
          if (Me.length = 0, Date.now() - Re > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ee);
            break
          }
          for (const Qe of ee) {
            je.wRe(Qe.value.parentId) ? wR(Qe, (ee => {
              ae(ee)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Qe)
          }
        }
        Object.keys(le).length && Object.assign(this.legacy_missingNodeRetryMap, le), vR(ee.texts).forEach((Qe => {
          var le;
          const Me = je.wRe(Qe.id);
          if (!Me) {
            if (ee.removes.find((ee => ee.id === Qe.id))) return;
            return this.warnNodeNotFound(ee, Qe.id)
          }
          const ae = Me.parentElement;
          if (Qe.value && ae && "STYLE" === ae.tagName ? Me.textContent = Vj(Qe.value, this.cache) : Me.textContent = Qe.value, this.usingVirtualDom) {
            const ee = Me.parentNode;
            (null == (le = null == ee ? void 0 : ee.rules) ? void 0 : le.length) > 0 && (ee.rules = [])
          }
        })), ee.attributes.forEach((Qe => {
          var le;
          const Me = je.wRe(Qe.id);
          if (!Me) {
            if (ee.removes.find((ee => ee.id === Qe.id))) return;
            return this.warnNodeNotFound(ee, Qe.id)
          }
          for (const ee in Qe.attributes)
            if ("string" === typeof ee) {
              const Re = Qe.attributes[ee];
              if (null === Re) Me.removeAttribute(ee), "open" === ee && aY(Me, Qe);
              else if ("string" === typeof Re) try {
                if ("_cssText" === ee && ("LINK" === Me.nodeName || "STYLE" === Me.nodeName)) try {
                  const ee = je.getMeta(Me),
                    le = ll({
                      ...ee,
                      attributes: {
                        ...ee.attributes,
                        ...Qe.attributes
                      }
                    }, {
                      doc: Me.ownerDocument,
                      mirror: je,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ee.attributes, Qe.attributes);
                  const ae = Me.nextSibling,
                    Re = Me.parentNode;
                  if (le && Re) {
                    Re.removeChild(Me), Re.insertBefore(le, ae), je.replace(Qe.id, le);
                    break
                  }
                } catch (ae) {}
                if ("value" === ee && "TEXTAREA" === Me.nodeName) {
                  const ee = Me;
                  ee.childNodes.forEach((Qe => ee.removeChild(Qe)));
                  const Qe = null == (le = Me.ownerDocument) ? void 0 : le.createTextNode(Re);
                  Qe && ee.appendChild(Qe)
                } else Me.setAttribute(ee, Re);
                "rr_open_mode" === ee && "DIALOG" === Me.nodeName && MY(Me, Qe)
              } catch (ne) {
                this.warn("An error occurred may due to the checkout feature.", ne)
              } else if ("style" === ee) {
                const ee = Re,
                  Qe = Me;
                for (const je in ee)
                  if (!1 === ee[je]) Qe.style.removeProperty(je);
                  else if (ee[je] instanceof Array) {
                  const le = ee[je];
                  Qe.style.setProperty(je, le[0], le[1])
                } else {
                  const le = ee[je];
                  Qe.style.setProperty(je, le)
                }
              }
            }
        }))
      }
      applyScroll(ee, Qe) {
        var je, le;
        const Me = this.mirror.wRe(ee.id);
        if (!Me) return this.debugNodeNotFound(ee, ee.id);
        const ae = this.mirror.getMeta(Me);
        if (Me === this.iframe.contentDocument) null == (je = this.iframe.contentWindow) || je.scrollTo({
          top: ee.y,
          left: ee.x,
          behavior: Qe ? "auto" : "smooth"
        });
        else if ((null == ae ? void 0 : ae.type) === JR.Document) null == (le = Me.defaultView) || le.scrollTo({
          top: ee.y,
          left: ee.x,
          behavior: Qe ? "auto" : "smooth"
        });
        else try {
          Me.scrollTo({
            top: ee.y,
            left: ee.x,
            behavior: Qe ? "auto" : "smooth"
          })
        } catch (Re) {}
      }
      applyInput(ee) {
        const Qe = this.mirror.wRe(ee.id);
        if (!Qe) return this.debugNodeNotFound(ee, ee.id);
        try {
          Qe.checked = ee.isChecked, Qe.value = ee.text
        } catch (je) {}
      }
      applySelection(ee) {
        try {
          const Qe = new Set,
            je = ee.tN.map((ee => {
              let {
                start: je,
                startOffset: le,
                end: Me,
                endOffset: ae
              } = ee;
              const Re = this.mirror.wRe(je),
                ne = this.mirror.wRe(Me);
              if (!Re || !ne) return;
              const Ye = new Range;
              Ye.setStart(Re, le), Ye.setEnd(ne, ae);
              const re = Re.ownerDocument,
                oe = null == re ? void 0 : re.getSelection();
              return oe && Qe.add(oe), {
                range: Ye,
                selection: oe
              }
            }));
          Qe.forEach((ee => ee.removeAllRanges())), je.forEach((ee => {
            var Qe;
            return ee && (null == (Qe = ee.selection) ? void 0 : Qe.addRange(ee.range))
          }))
        } catch (Qe) {}
      }
      applyStyleSheetMutation(ee) {
        var Qe;
        let je = null;
        ee.styleId ? je = this.styleMirror.getStyle(ee.styleId) : ee.id && (je = (null == (Qe = this.mirror.wRe(ee.id)) ? void 0 : Qe.sheet) || null), je && (ee.source === BR.StyleSheetRule ? this.applyStyleSheetRule(ee, je) : ee.source === BR.StyleDeclaration && this.applyStyleDeclaration(ee, je))
      }
      applyStyleSheetRule(ee, Qe) {
        var je, le, Me, ae;
        if (null == (je = ee.adds) || je.forEach((ee => {
            let {
              rule: je,
              index: le
            } = ee;
            try {
              if (Array.isArray(le)) {
                const {
                  positions: ee,
                  index: Me
                } = cR(le), ae = pR(Qe.cssRules, ee);
                null == ae || ae.insertRule(je, Me)
              } else {
                const ee = void 0 === le ? void 0 : Math.min(le, Qe.cssRules.length);
                null == Qe || Qe.insertRule(je, ee)
              }
            } catch (Me) {}
          })), null == (le = ee.removes) || le.forEach((ee => {
            let {
              index: je
            } = ee;
            try {
              if (Array.isArray(je)) {
                const {
                  positions: ee,
                  index: le
                } = cR(je), Me = pR(Qe.cssRules, ee);
                null == Me || Me.deleteRule(le || 0)
              } else null == Qe || Qe.deleteRule(je)
            } catch (le) {}
          })), "string" === typeof ee.replace) try {
          null == (Me = Qe.replace) || Me.call(Qe, ee.replace)
        } catch (Re) {}
        if ("string" === typeof ee.replaceSync) try {
          null == (ae = Qe.replaceSync) || ae.call(Qe, ee.replaceSync)
        } catch (Re) {}
      }
      applyStyleDeclaration(ee, Qe) {
        if (ee.set) {
          const je = pR(Qe.rules, ee.index);
          (null == je ? void 0 : je.style) && je.style.setProperty(ee.set.property, ee.set.value, ee.set.priority)
        }
        if (ee.remove) {
          const je = pR(Qe.rules, ee.index);
          (null == je ? void 0 : je.style) && je.style.removeProperty(ee.remove.property)
        }
      }
      applyAdoptedStyleSheet(ee) {
        var Qe;
        const je = this.mirror.wRe(ee.id);
        if (!je) return;
        null == (Qe = ee.styles) || Qe.forEach((ee => {
          var Qe;
          let le = null,
            Me = null;
          if (mR(je) ? Me = (null == (Qe = je.ownerDocument) ? void 0 : Qe.defaultView) || null : "#document" === je.nodeName && (Me = je.defaultView), Me) try {
            le = new Me.CSSStyleSheet, this.styleMirror.add(le, ee.styleId), this.applyStyleSheetRule({
              source: BR.StyleSheetRule,
              adds: ee.rules
            }, le)
          } catch (ae) {}
        }));
        let le = 0;
        const Me = (ee, Qe) => {
          const je = Qe.map((ee => this.styleMirror.getStyle(ee))).filter((ee => null !== ee));
          mR(ee) ? ee.shadowRoot.adoptedStyleSheets = je : "#document" === ee.nodeName && (ee.adoptedStyleSheets = je), je.length !== Qe.length && le < 10 && (setTimeout((() => Me(ee, Qe)), 0 + 100 * le), le++)
        };
        Me(je, ee.styleIds)
      }
      legacy_resolveMissingNode(ee, Qe, je, le) {
        const {
          previousId: Me,
          nextId: ae
        } = le, Re = Me && ee[Me], ne = ae && ee[ae];
        if (Re) {
          const {
            node: le,
            mutation: Me
          } = Re;
          Qe.insertBefore(le, je), delete ee[Me.node.id], delete this.legacy_missingNodeRetryMap[Me.node.id], (Me.previousId || Me.nextId) && this.legacy_resolveMissingNode(ee, Qe, le, Me)
        }
        if (ne) {
          const {
            node: le,
            mutation: Me
          } = ne;
          Qe.insertBefore(le, je.nextSibling), delete ee[Me.node.id], delete this.legacy_missingNodeRetryMap[Me.node.id], (Me.previousId || Me.nextId) && this.legacy_resolveMissingNode(ee, Qe, le, Me)
        }
      }
      moveAndHover(ee, Qe, je, le, Me) {
        const ae = this.mirror.wRe(je);
        if (!ae) return this.debugNodeNotFound(Me, je);
        const Re = PR(ae, this.iframe),
          ne = ee * Re.absoluteScale + Re.x,
          Ye = Qe * Re.absoluteScale + Re.y;
        this.mouse.style.left = `${ne}px`, this.mouse.style.top = `${Ye}px`, le || this.drawMouseTail({
          x: ne,
          y: Ye
        }), this.hoverElements(ae)
      }
      drawMouseTail(ee) {
        if (!this.mouseTail) return;
        const {
          lineCap: Qe,
          lineWidth: je,
          strokeStyle: le,
          duration: Me
        } = !0 === this.config.mouseTail ? YY : Object.assign({}, YY, this.config.mouseTail), ae = () => {
          if (!this.mouseTail) return;
          const ee = this.mouseTail.getContext("2d");
          ee && this.tailPositions.length && (ee.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ee.beginPath(), ee.lineWidth = je, ee.lineCap = Qe, ee.strokeStyle = le, ee.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Qe => ee.lineTo(Qe.x, Qe.y))), ee.stroke())
        };
        this.tailPositions.push(ee), ae(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Qe => Qe !== ee)), ae()
        }), Me / this.speedService.state.context.timer.speed)
      }
      hoverElements(ee) {
        var Qe;
        null == (Qe = this.lastHoveredRootNode || this.iframe.contentDocument) || Qe.querySelectorAll(".\\:hover").forEach((ee => {
          ee.classList.remove(":hover")
        })), this.lastHoveredRootNode = ee.getRootNode();
        let je = ee;
        for (; je;) je.classList && je.classList.add(":hover"), je = je.parentElement
      }
      isUserInteraction(ee) {
        return ee.type === tR.IncrementalSnapshot && (ee.data.source > BR.Mutation && ee.data.source <= BR.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(qR.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ee, Qe) {
        this.warn(`Node with id '${Qe}' not found. `, ee)
      }
      warnCanvasMutationFailed(ee, Qe) {
        this.warn("Has error on canvas update", Qe, "canvas mutation:", ee)
      }
      debugNodeNotFound(ee, Qe) {
        this.debug(`Node with id '${Qe}' not found. `, ee)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          this.config.logger.warn(nY, ...Qe)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          this.config.logger.log(nY, ...Qe)
        }
      }
    }
    const {
      addCustomEvent: KY
    } = Ln, {
      freezePage: iY
    } = Ln, {
      takeFullSnapshot: AY
    } = Ln
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);