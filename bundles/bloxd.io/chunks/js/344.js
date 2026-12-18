/*! For license information please see wnn0nb.344.71405545.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  43595: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => WY,
      i: () => kY,
      k: () => DY,
      o: () => ll
    });
    var Me, qe = Object.defineProperty,
      ye = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? qe(ee, Pe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ne
      }) : ee[Pe] = Ne)(ee, "symbol" !== typeof Pe ? Pe + "" : Pe, Ne),
      Ye = Object.defineProperty,
      te = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? Ye(ee, Pe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ne
      }) : ee[Pe] = Ne)(ee, "symbol" !== typeof Pe ? Pe + "" : Pe, Ne),
      le = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(le || {});
    const se = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Qe = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      xe = {},
      Re = {};

    function Le(ee) {
      if (xe[ee]) return xe[ee];
      const Pe = globalThis[ee],
        Ne = Pe.prototype,
        Me = ee in se ? se[ee] : void 0,
        qe = Boolean(Me && Me.every((ee => {
          var Pe, Me;
          return Boolean(null == (Me = null == (Pe = Object.getOwnPropertyDescriptor(Ne, ee)) ? void 0 : Pe.get) ? void 0 : Me.toString().includes("[native code]"))
        }))),
        ye = ee in Qe ? Qe[ee] : void 0,
        Ye = Boolean(ye && ye.every((ee => {
          var Pe;
          return "function" === typeof Ne[ee] && (null == (Pe = Ne[ee]) ? void 0 : Pe.toString().includes("[native code]"))
        })));
      if (qe && Ye && !globalThis.Zone) return xe[ee] = Pe.prototype, Pe.prototype;
      try {
        const Me = document.createElement("iframe");
        Me.style.display = "none", document.body.appendChild(Me);
        const qe = Me.contentWindow;
        if (!qe) return Pe.prototype;
        const ye = qe[ee].prototype;
        if (!ye) return Me.remove(), Ne;
        const Ye = navigator.userAgent;
        return Ye.includes("Safari") && !Ye.includes("Chrome") ? (Me.classList.add("rr-block"), Me.setAttribute("__rrwebUntaintedMutationObserver", ""), Re[ee] = () => Me.remove()) : Me.remove(), xe[ee] = ye
      } catch {
        return Ne
      }
    }
    const me = {};

    function he(ee, Pe, Ne) {
      var Me, qe;
      const ye = null == (Me = me[ee]) ? void 0 : Me[Ne];
      if (ye) return ye.call(Pe);
      const Ye = Le(ee),
        te = null == (qe = Object.getOwnPropertyDescriptor(Ye, Ne)) ? void 0 : qe.get;
      return te ? ((me[ee] || (me[ee] = {}))[Ne] = te, te.call(Pe)) : Pe[Ne]
    }
    const ue = {};

    function He(ee, Pe, Ne) {
      const Me = `${ee}.${String(Ne)}`;
      if (ue[Me]) return ue[Me].bind(Pe);
      const qe = Le(ee)[Ne];
      return "function" !== typeof qe ? Pe[Ne] : (ue[Me] = qe, qe.bind(Pe))
    }
    let Xe = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Xe = () => (new Date).getTime());
    const de = {
      ownerDocument: function(ee) {
        return he("Node", ee, "ownerDocument")
      },
      childNodes: function(ee) {
        return he("Node", ee, "childNodes")
      },
      parentNode: function(ee) {
        return he("Node", ee, "parentNode")
      },
      parentElement: function(ee) {
        return he("Node", ee, "parentElement")
      },
      textContent: function(ee) {
        return he("Node", ee, "textContent")
      },
      firstChild: function(ee) {
        return he("Node", ee, "firstChild")
      },
      lastChild: function(ee) {
        return he("Node", ee, "lastChild")
      },
      nextSibling: function(ee) {
        return he("Node", ee, "nextSibling")
      },
      previousSibling: function(ee) {
        return he("Node", ee, "previousSibling")
      },
      contains: function(ee, Pe) {
        return He("Node", ee, "contains")(Pe)
      },
      getRootNode: function(ee) {
        return He("Node", ee, "getRootNode")()
      },
      host: function(ee) {
        return ee && "host" in ee ? he("ShadowRoot", ee, "host") : null
      },
      styleSheets: function(ee) {
        return ee.styleSheets
      },
      shadowRoot: function(ee) {
        return ee && "shadowRoot" in ee ? he("Element", ee, "shadowRoot") : null
      },
      querySelector: function(ee, Pe) {
        return he("Element", ee, "querySelector")(Pe)
      },
      querySelectorAll: function(ee, Pe) {
        return he("Element", ee, "querySelectorAll")(Pe)
      },
      nowTimestamp: Xe,
      mutationObserverCtor: function() {
        return [Le("MutationObserver").constructor, Re.MutationObserver ?? (() => {})]
      },
      patch: function(ee, Pe, Ne) {
        try {
          if (!(Pe in ee)) return () => {};
          const Me = ee[Pe],
            qe = Ne(Me);
          return "function" === typeof qe && (qe.prototype = qe.prototype || {}, Object.defineProperties(qe, {
            __rrweb_original__: {
              enumerable: !1,
              value: Me
            }
          })), ee[Pe] = qe, () => {
            ee[Pe] = Me
          }
        } catch {
          return () => {}
        }
      }
    };

    function Ve(ee) {
      return ee.nodeType === ee.ELEMENT_NODE
    }

    function Fe(ee) {
      const Pe = ee && "host" in ee && "mode" in ee && de.host(ee) || null;
      return Boolean(Pe && "shadowRoot" in Pe && de.shadowRoot(Pe) === ee)
    }

    function Se(ee) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ee)
    }

    function Ze(ee) {
      try {
        const Ne = ee.rules || ee.cssRules;
        if (!Ne) return null;
        let Me = ee.href;
        !Me && ee.ownerNode && (Me = ee.ownerNode.baseURI);
        const qe = Array.from(Ne, (ee => je(ee, Me))).join("");
        return (Pe = qe).includes(" background-clip: text;") && !Pe.includes(" -webkit-background-clip: text;") && (Pe = Pe.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Pe
      } catch (Ne) {
        return null
      }
      var Pe
    }

    function je(ee, Pe) {
      if (function(ee) {
          return "styleSheet" in ee
        }(ee)) {
        let Pe;
        try {
          Pe = Ze(ee.styleSheet) || function(ee) {
            const {
              cssText: Pe
            } = ee;
            if (Pe.split('"').length < 3) return Pe;
            const Ne = ["@import", `url(${JSON.stringify(ee.href)})`];
            return "" === ee.layerName ? Ne.push("layer") : ee.layerName && Ne.push(`layer(${ee.layerName})`), ee.supportsText && Ne.push(`supports(${ee.supportsText})`), ee.media.length && Ne.push(ee.media.mediaText), Ne.join(" ") + ";"
          }(ee)
        } catch (Ne) {
          Pe = ee.cssText
        }
        return ee.styleSheet.href ? we(Pe, ee.styleSheet.href) : Pe
      } {
        let Ne = ee.cssText;
        return function(ee) {
          return "selectorText" in ee
        }(ee) && ee.selectorText.includes(":") && (Ne = function(ee) {
          const Pe = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ee.replace(Pe, "$1\\$2")
        }(Ne)), Pe ? we(Ne, Pe) : Ne
      }
    }
    class Ke {
      constructor() {
        te(this, "idNodeMap", new Map), te(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Pe;
        if (!ee) return -1;
        return (null == (Pe = this.getMeta(ee)) ? void 0 : Pe.id) ?? -1
      }
      WU(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Pe = this.getId(ee);
        this.idNodeMap.delete(Pe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Pe) {
        const Ne = Pe.id;
        this.idNodeMap.set(Ne, ee), this.nodeMetaMap.set(ee, Pe)
      }
      replace(ee, Pe) {
        const Ne = this.WU(ee);
        if (Ne) {
          const ee = this.nodeMetaMap.get(Ne);
          ee && this.nodeMetaMap.set(Pe, ee)
        }
        this.idNodeMap.set(ee, Pe)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ze() {
      return new Ke
    }

    function We(ee) {
      let {
        element: Pe,
        maskInputOptions: Ne,
        tagName: Me,
        type: qe,
        value: ye,
        maskInputFn: Ye
      } = ee, te = ye || "";
      const le = qe && ke(qe);
      return (Ne[Me.toLowerCase()] || le && Ne[le]) && (te = Ye ? Ye(te, Pe) : "*".repeat(te.length)), te
    }

    function ke(ee) {
      return ee.toLowerCase()
    }
    const De = "__rrweb_original__";

    function Je(ee) {
      const Pe = ee.type;
      return ee.hasAttribute("data-rr-is-password") ? "password" : Pe ? ke(Pe) : null
    }

    function ve(ee, Pe) {
      let Ne;
      try {
        Ne = new URL(ee, Pe ?? window.location.href)
      } catch (qe) {
        return null
      }
      const Me = Ne.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Me ? void 0 : Me[1]) ?? null
    }
    const pe = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Ae = /^(?:[a-z+]+:)?\/\//i,
      ne = /^www\..*/i,
      Ue = /^(data:)([^,]*),(.*)/i;

    function we(ee, Pe) {
      return (ee || "").replace(pe, ((ee, Ne, Me, qe, ye, Ye) => {
        const te = Me || ye || Ye,
          le = Ne || qe || "";
        if (!te) return ee;
        if (Ae.test(te) || ne.test(te)) return `url(${le}${te}${le})`;
        if (Ue.test(te)) return `url(${le}${te}${le})`;
        if ("/" === te[0]) return `url(${le}${function(ee){let Pe="";return Pe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Pe=Pe.split("?")[0],Pe}(Pe)+te}${le})`;
        const se = te.split("#")[0],
          Qe = te.substring(se.length),
          xe = Pe.split("#")[0].split("/"),
          Re = se.split("/");
        xe.pop();
        for (const Pe of Re) "." !== Pe && (".." === Pe ? xe.pop() : xe.push(Pe));
        return `url(${le}${xe.join("/")}${Qe}${le})`
      }))
    }
    const Ee = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Te = new RegExp(`${Ee}|\\b(0)px?`, "g"),
      oe = new RegExp(Ee, "g");

    function ge(ee) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ee.replace(oe, "") : ee.replace(Te, "$1")
    }

    function Ge(ee, Pe) {
      return function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = Array.from(Pe.childNodes),
          qe = [];
        let ye = 0;
        if (Me.length > 1 && ee && "string" === typeof ee) {
          let Pe = ge(ee, Ne);
          const Ye = Pe.length / ee.length;
          for (let te = 1; te < Me.length; te++)
            if (Me[te].textContent && "string" === typeof Me[te].textContent) {
              const le = ge(Me[te].textContent, Ne),
                se = 100;
              let Qe = 3;
              for (; Qe < le.length && (le[Qe].match(/[a-zA-Z0-9]/) || -1 !== le.indexOf(le.substring(0, Qe), 1)); Qe++);
              for (; Qe < le.length; Qe++) {
                let xe = le.substring(0, Qe),
                  Re = Pe.split(xe),
                  Le = -1;
                if (2 === Re.length) Le = Re[0].length;
                else if (Re.length > 2 && "" === Re[0] && "" !== Me[te - 1].textContent) Le = Pe.indexOf(xe, 1);
                else if (1 === Re.length) {
                  if (xe = xe.substring(0, xe.length - 1), Re = Pe.split(xe), Re.length <= 1) return qe.push(ee), qe;
                  Qe = se + 1
                } else Qe === le.length - 1 && (Le = Pe.indexOf(xe));
                if (Re.length >= 2 && Qe > se) {
                  const ee = Me[te - 1].textContent;
                  if (ee && "string" === typeof ee) {
                    const Ne = ge(ee).length;
                    Le = Pe.indexOf(xe, Ne)
                  } - 1 === Le && (Le = Re[0].length)
                }
                if (-1 !== Le) {
                  let te = Math.floor(Le / Ye);
                  for (; te > 0 && te < ee.length;) {
                    if (ye += 1, ye > 50 * Me.length) return qe.push(ee), qe;
                    const le = ge(ee.substring(0, te), Ne);
                    if (le.length === Le) {
                      qe.push(ee.substring(0, te)), ee = ee.substring(te), Pe = Pe.substring(Le);
                      break
                    }
                    le.length < Le ? te += Math.max(1, Math.floor((Le - le.length) / Ye)) : te -= Math.max(1, Math.floor((le.length - Le) * Ye))
                  }
                  break
                }
              }
            }
        }
        return qe.push(ee), qe
      }(ee, Pe).join("/* rr_split */")
    }
    let re = 1;
    const Be = new RegExp("[^a-z0-9-_:]");

    function Ce() {
      return re++
    }
    let fe, Ie;
    const ie = /^[^ \t\n\r\u000c]+/,
      Oe = /^[, \t\n\r\u000c]+/;
    const ce = new WeakMap;

    function ae(ee, Pe) {
      return Pe && "" !== Pe.trim() ? eP(ee, Pe) : Pe
    }

    function be(ee) {
      return Boolean("svg" === ee.tagName || ee.ownerSVGElement)
    }

    function eP(ee, Pe) {
      let Ne = ce.get(ee);
      if (Ne || (Ne = ee.createElement("a"), ce.set(ee, Ne)), Pe) {
        if (Pe.startsWith("blob:") || Pe.startsWith("data:")) return Pe
      } else Pe = "";
      return Ne.setAttribute("href", Pe), Ne.href
    }

    function PP(ee, Pe, Ne, Me) {
      return Me ? "src" === Ne || "href" === Ne && ("use" !== Pe || "#" !== Me[0]) || "xlink:href" === Ne && "#" !== Me[0] || "background" === Ne && ["table", "td", "th"].includes(Pe) ? ae(ee, Me) : "srcset" === Ne ? function(ee, Pe) {
        if ("" === Pe.trim()) return Pe;
        let Ne = 0;

        function Me(ee) {
          let Me;
          const qe = ee.exec(Pe.substring(Ne));
          return qe ? (Me = qe[0], Ne += Me.length, Me) : ""
        }
        const qe = [];
        for (; Me(Oe), !(Ne >= Pe.length);) {
          let ye = Me(ie);
          if ("," === ye.slice(-1)) ye = ae(ee, ye.substring(0, ye.length - 1)), qe.push(ye);
          else {
            let Me = "";
            ye = ae(ee, ye);
            let Ye = !1;
            for (;;) {
              const ee = Pe.charAt(Ne);
              if ("" === ee) {
                qe.push((ye + Me).trim());
                break
              }
              if (Ye) ")" === ee && (Ye = !1);
              else {
                if ("," === ee) {
                  Ne += 1, qe.push((ye + Me).trim());
                  break
                }
                "(" === ee && (Ye = !0)
              }
              Me += ee, Ne += 1
            }
          }
        }
        return qe.join(", ")
      }(ee, Me) : "style" === Ne ? we(Me, eP(ee)) : "object" === Pe && "data" === Ne ? ae(ee, Me) : Me : Me
    }

    function NP(ee, Pe, Ne) {
      return ["video", "audio"].includes(ee) && "autoplay" === ke(Pe)
    }

    function MP(ee, Pe, Ne) {
      if (!ee) return !1;
      if (ee.nodeType !== ee.ELEMENT_NODE) return !!Ne && MP(de.parentNode(ee), Pe, Ne);
      for (let Me = ee.classList.length; Me--;) {
        const Ne = ee.classList[Me];
        if (Pe.test(Ne)) return !0
      }
      return !!Ne && MP(de.parentNode(ee), Pe, Ne)
    }

    function qP(ee, Pe, Ne, Me) {
      let qe;
      if (Ve(ee)) {
        if (qe = ee, !de.childNodes(qe).length) return !1
      } else {
        if (null === de.parentElement(ee)) return !1;
        qe = de.parentElement(ee)
      }
      try {
        if ("string" === typeof Pe) {
          if (Me) {
            if (qe.closest(`.${Pe}`)) return !0
          } else if (qe.classList.contains(Pe)) return !0
        } else if (MP(qe, Pe, Me)) return !0;
        if (Ne)
          if (Me) {
            if (qe.closest(Ne)) return !0
          } else if (qe.matches(Ne)) return !0
      } catch (ye) {}
      return !1
    }

    function yP(ee, Pe) {
      const {
        doc: Ne,
        mirror: Me,
        blockClass: qe,
        blockSelector: ye,
        needsMask: Ye,
        inlineStylesheet: te,
        maskInputOptions: se = {},
        maskTextFn: Qe,
        maskInputFn: xe,
        dataURLOptions: Re = {},
        inlineImages: Le,
        recordCanvas: me,
        keepIframeSrcFn: he,
        newlyAddedElement: ue = !1,
        cssCaptured: He = !1
      } = Pe, Xe = function(ee, Pe) {
        if (!Pe.hasNode(ee)) return;
        const Ne = Pe.getId(ee);
        return 1 === Ne ? void 0 : Ne
      }(Ne, Me);
      switch (ee.nodeType) {
        case ee.DOCUMENT_NODE:
          return "CSS1Compat" !== ee.compatMode ? {
            type: le.Document,
            childNodes: [],
            compatMode: ee.compatMode
          } : {
            type: le.Document,
            childNodes: []
          };
        case ee.DOCUMENT_TYPE_NODE:
          return {
            type: le.DocumentType, name: ee.name, publicId: ee.publicId, systemId: ee.systemId, rootId: Xe
          };
        case ee.ELEMENT_NODE:
          return function(ee, Pe) {
            const {
              doc: Ne,
              blockClass: Me,
              blockSelector: qe,
              inlineStylesheet: ye,
              maskInputOptions: Ye = {},
              maskInputFn: te,
              dataURLOptions: se = {},
              inlineImages: Qe,
              recordCanvas: xe,
              keepIframeSrcFn: Re,
              newlyAddedElement: Le = !1,
              rootId: me
            } = Pe, he = function(ee, Pe, Ne) {
              try {
                if ("string" === typeof Pe) {
                  if (ee.classList.contains(Pe)) return !0
                } else
                  for (let Ne = ee.classList.length; Ne--;) {
                    const Me = ee.classList[Ne];
                    if (Pe.test(Me)) return !0
                  }
                if (Ne) return ee.matches(Ne)
              } catch (Me) {}
              return !1
            }(ee, Me, qe), ue = function(ee) {
              if (ee instanceof HTMLFormElement) return "form";
              const Pe = ke(ee.tagName);
              return Be.test(Pe) ? "div" : Pe
            }(ee);
            let He = {};
            const Xe = ee.attributes.length;
            for (let le = 0; le < Xe; le++) {
              const Pe = ee.attributes[le];
              NP(ue, Pe.name, Pe.value) || (He[Pe.name] = PP(Ne, ue, ke(Pe.name), Pe.value))
            }
            if ("link" === ue && ye) {
              const Pe = Array.from(Ne.styleSheets).find((Pe => Pe.href === ee.href));
              let Me = null;
              Pe && (Me = Ze(Pe)), Me && (delete He.rel, delete He.href, He._cssText = Me)
            }
            if ("style" === ue && ee.sheet) {
              let Pe = Ze(ee.sheet);
              Pe && (ee.childNodes.length > 1 && (Pe = Ge(Pe, ee)), He._cssText = Pe)
            }
            if (["input", "textarea", "select"].includes(ue)) {
              const Pe = ee.value,
                Ne = ee.checked;
              "radio" !== He.type && "checkbox" !== He.type && "submit" !== He.type && "button" !== He.type && Pe ? He.value = We({
                element: ee,
                type: Je(ee),
                tagName: ue,
                value: Pe,
                maskInputOptions: Ye,
                maskInputFn: te
              }) : Ne && (He.checked = Ne)
            }
            "option" === ue && (ee.selected && !Ye.select ? He.selected = !0 : delete He.selected);
            "dialog" === ue && ee.open && (He.rr_open_mode = ee.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === ue && xe)
              if ("2d" === ee.__context)(function(ee) {
                const Pe = ee.getContext("2d");
                if (!Pe) return !0;
                for (let Ne = 0; Ne < ee.width; Ne += 50)
                  for (let Me = 0; Me < ee.height; Me += 50) {
                    const qe = Pe.getImageData,
                      ye = De in qe ? qe[De] : qe;
                    if (new Uint32Array(ye.call(Pe, Ne, Me, Math.min(50, ee.width - Ne), Math.min(50, ee.height - Me)).data.buffer).some((ee => 0 !== ee))) return !1
                  }
                return !0
              })(ee) || (He.rr_dataURL = ee.toDataURL(se.type, se.quality));
              else if (!("__context" in ee)) {
              const Pe = ee.toDataURL(se.type, se.quality),
                Me = Ne.createElement("canvas");
              Me.width = ee.width, Me.height = ee.height;
              Pe !== Me.toDataURL(se.type, se.quality) && (He.rr_dataURL = Pe)
            }
            if ("img" === ue && Qe) {
              fe || (fe = Ne.createElement("canvas"), Ie = fe.getContext("2d"));
              const Pe = ee,
                Me = Pe.currentSrc || Pe.getAttribute("src") || "<unknown-src>",
                qe = Pe.crossOrigin,
                ye = () => {
                  Pe.removeEventListener("load", ye);
                  try {
                    fe.width = Pe.naturalWidth, fe.height = Pe.naturalHeight, Ie.drawImage(Pe, 0, 0), He.rr_dataURL = fe.toDataURL(se.type, se.quality)
                  } catch (ee) {
                    if ("anonymous" !== Pe.crossOrigin) return Pe.crossOrigin = "anonymous", void(Pe.complete && 0 !== Pe.naturalWidth ? ye() : Pe.addEventListener("load", ye));
                    console.warn(`Cannot inline img src=${Me}! Error: ${ee}`)
                  }
                  "anonymous" === Pe.crossOrigin && (qe ? He.crossOrigin = qe : Pe.removeAttribute("crossorigin"))
                };
              Pe.complete && 0 !== Pe.naturalWidth ? ye() : Pe.addEventListener("load", ye)
            }
            if (["audio", "video"].includes(ue)) {
              const Pe = He;
              Pe.rr_mediaState = ee.paused ? "paused" : "played", Pe.rr_mediaCurrentTime = ee.currentTime, Pe.rr_mediaPlaybackRate = ee.playbackRate, Pe.rr_mediaMuted = ee.muted, Pe.rr_mediaLoop = ee.loop, Pe.rr_mediaVolume = ee.volume
            }
            Le || (ee.scrollLeft && (He.rr_scrollLeft = ee.scrollLeft), ee.scrollTop && (He.rr_scrollTop = ee.scrollTop));
            if (he) {
              const {
                width: Pe,
                height: Ne
              } = ee.getBoundingClientRect();
              He = {
                class: He.class,
                rr_width: `${Pe}px`,
                rr_height: `${Ne}px`
              }
            }
            "iframe" !== ue || Re(He.src) || (ee.contentDocument || (He.rr_src = He.src), delete He.src);
            let de;
            try {
              customElements.get(ue) && (de = !0)
            } catch (Ve) {}
            return {
              type: le.Element,
              tagName: ue,
              attributes: He,
              childNodes: [],
              isSVG: be(ee) || void 0,
              needBlock: he,
              rootId: me,
              isCustom: de
            }
          }(ee, {
            doc: Ne,
            blockClass: qe,
            blockSelector: ye,
            inlineStylesheet: te,
            maskInputOptions: se,
            maskInputFn: xe,
            dataURLOptions: Re,
            inlineImages: Le,
            recordCanvas: me,
            keepIframeSrcFn: he,
            newlyAddedElement: ue,
            rootId: Xe
          });
        case ee.TEXT_NODE:
          return function(ee, Pe) {
            const {
              needsMask: Ne,
              maskTextFn: Me,
              rootId: qe,
              cssCaptured: ye
            } = Pe, Ye = de.parentNode(ee), te = Ye && Ye.tagName;
            let se = "";
            const Qe = "STYLE" === te || void 0,
              xe = "SCRIPT" === te || void 0;
            xe ? se = "SCRIPT_PLACEHOLDER" : ye || (se = de.textContent(ee), Qe && se && (se = we(se, eP(Pe.doc))));
            !Qe && !xe && se && Ne && (se = Me ? Me(se, de.parentElement(ee)) : se.replace(/[\S]/g, "*"));
            return {
              type: le.Text,
              textContent: se || "",
              rootId: qe
            }
          }(ee, {
            doc: Ne,
            needsMask: Ye,
            maskTextFn: Qe,
            rootId: Xe,
            cssCaptured: He
          });
        case ee.CDATA_SECTION_NODE:
          return {
            type: le.CDATA, textContent: "", rootId: Xe
          };
        case ee.COMMENT_NODE:
          return {
            type: le.Comment, textContent: de.textContent(ee) || "", rootId: Xe
          };
        default:
          return !1
      }
    }

    function YP(ee) {
      return void 0 === ee || null === ee ? "" : ee.toLowerCase()
    }

    function tP(ee) {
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

    function lP(ee, Pe) {
      const {
        doc: Ne,
        mirror: Me,
        blockClass: qe,
        blockSelector: ye,
        maskTextClass: Ye,
        maskTextSelector: te,
        skipChild: se = !1,
        inlineStylesheet: Qe = !0,
        maskInputOptions: xe = {},
        maskTextFn: Re,
        maskInputFn: Le,
        slimDOMOptions: me,
        dataURLOptions: he = {},
        inlineImages: ue = !1,
        recordCanvas: He = !1,
        onSerialize: Xe,
        onIframeLoad: Ze,
        iframeLoadTimeout: je = 5e3,
        onStylesheetLoad: Ke,
        stylesheetLoadTimeout: ze = 5e3,
        keepIframeSrcFn: We = () => !1,
        newlyAddedElement: ke = !1,
        cssCaptured: De = !1
      } = Pe;
      let {
        needsMask: Je
      } = Pe, {
        preserveWhiteSpace: pe = !0
      } = Pe;
      if (!Je) {
        Je = qP(ee, Ye, te, void 0 === Je)
      }
      const Ae = yP(ee, {
        doc: Ne,
        mirror: Me,
        blockClass: qe,
        blockSelector: ye,
        needsMask: Je,
        inlineStylesheet: Qe,
        maskInputOptions: xe,
        maskTextFn: Re,
        maskInputFn: Le,
        dataURLOptions: he,
        inlineImages: ue,
        recordCanvas: He,
        keepIframeSrcFn: We,
        newlyAddedElement: ke,
        cssCaptured: De
      });
      if (!Ae) return console.warn(ee, "not serialized"), null;
      let ne;
      ne = Me.hasNode(ee) ? Me.getId(ee) : function(ee, Pe) {
        if (Pe.comment && ee.type === le.Comment) return !0;
        if (ee.type === le.Element) {
          if (Pe.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" === typeof ee.attributes.href && "js" === ve(ee.attributes.href))) return !0;
          if (Pe.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (YP(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === YP(ee.attributes.name) || "icon" === YP(ee.attributes.rel) || "apple-touch-icon" === YP(ee.attributes.rel) || "shortcut icon" === YP(ee.attributes.rel)))) return !0;
          if ("meta" === ee.tagName) {
            if (Pe.headMetaDescKeywords && YP(ee.attributes.name).match(/^description|keywords$/)) return !0;
            if (Pe.headMetaSocial && (YP(ee.attributes.property).match(/^(og|twitter|fb):/) || YP(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === YP(ee.attributes.name))) return !0;
            if (Pe.headMetaRobots && ("robots" === YP(ee.attributes.name) || "googlebot" === YP(ee.attributes.name) || "bingbot" === YP(ee.attributes.name))) return !0;
            if (Pe.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
            if (Pe.headMetaAuthorship && ("author" === YP(ee.attributes.name) || "generator" === YP(ee.attributes.name) || "framework" === YP(ee.attributes.name) || "publisher" === YP(ee.attributes.name) || "progid" === YP(ee.attributes.name) || YP(ee.attributes.property).match(/^article:/) || YP(ee.attributes.property).match(/^product:/))) return !0;
            if (Pe.headMetaVerification && ("google-site-verification" === YP(ee.attributes.name) || "yandex-verification" === YP(ee.attributes.name) || "csrf-token" === YP(ee.attributes.name) || "p:domain_verify" === YP(ee.attributes.name) || "verify-v1" === YP(ee.attributes.name) || "verification" === YP(ee.attributes.name) || "shopify-checkout-api-token" === YP(ee.attributes.name))) return !0
          }
        }
        return !1
      }(Ae, me) || !pe && Ae.type === le.Text && !Ae.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ce();
      const Ue = Object.assign(Ae, {
        id: ne
      });
      if (Me.add(ee, Ue), -2 === ne) return null;
      Xe && Xe(ee);
      let we = !se;
      if (Ue.type === le.Element) {
        we = we && !Ue.needBlock, delete Ue.needBlock;
        const Pe = de.shadowRoot(ee);
        Pe && Se(Pe) && (Ue.isShadowHost = !0)
      }
      if ((Ue.type === le.Document || Ue.type === le.Element) && we) {
        me.headWhitespace && Ue.type === le.Element && "head" === Ue.tagName && (pe = !1);
        const Pe = {
          doc: Ne,
          mirror: Me,
          blockClass: qe,
          blockSelector: ye,
          needsMask: Je,
          maskTextClass: Ye,
          maskTextSelector: te,
          skipChild: se,
          inlineStylesheet: Qe,
          maskInputOptions: xe,
          maskTextFn: Re,
          maskInputFn: Le,
          slimDOMOptions: me,
          dataURLOptions: he,
          inlineImages: ue,
          recordCanvas: He,
          preserveWhiteSpace: pe,
          onSerialize: Xe,
          onIframeLoad: Ze,
          iframeLoadTimeout: je,
          onStylesheetLoad: Ke,
          stylesheetLoadTimeout: ze,
          keepIframeSrcFn: We,
          cssCaptured: !1
        };
        if (Ue.type === le.Element && "textarea" === Ue.tagName && void 0 !== Ue.attributes.value);
        else {
          Ue.type === le.Element && void 0 !== Ue.attributes._cssText && "string" === typeof Ue.attributes._cssText && (Pe.cssCaptured = !0);
          for (const Ne of Array.from(de.childNodes(ee))) {
            const ee = lP(Ne, Pe);
            ee && Ue.childNodes.push(ee)
          }
        }
        let Fe = null;
        if (Ve(ee) && (Fe = de.shadowRoot(ee)))
          for (const ee of Array.from(de.childNodes(Fe))) {
            const Ne = lP(ee, Pe);
            Ne && (Se(Fe) && (Ne.isShadow = !0), Ue.childNodes.push(Ne))
          }
      }
      const Ee = de.parentNode(ee);
      return Ee && Fe(Ee) && Se(Ee) && (Ue.isShadow = !0), Ue.type === le.Element && "iframe" === Ue.tagName && function(ee, Pe, Ne) {
        const Me = ee.contentWindow;
        if (!Me) return;
        let qe, ye = !1;
        try {
          qe = Me.document.readyState
        } catch (te) {
          return
        }
        if ("complete" !== qe) {
          const Me = setTimeout((() => {
            ye || (Pe(), ye = !0)
          }), Ne);
          return void ee.addEventListener("load", (() => {
            clearTimeout(Me), ye = !0, Pe()
          }))
        }
        const Ye = "about:blank";
        if (Me.location.href !== Ye || ee.src === Ye || "" === ee.src) return setTimeout(Pe, 0), ee.addEventListener("load", Pe);
        ee.addEventListener("load", Pe)
      }(ee, (() => {
        const Pe = ee.contentDocument;
        if (Pe && Ze) {
          const Ne = lP(Pe, {
            doc: Pe,
            mirror: Me,
            blockClass: qe,
            blockSelector: ye,
            needsMask: Je,
            maskTextClass: Ye,
            maskTextSelector: te,
            skipChild: !1,
            inlineStylesheet: Qe,
            maskInputOptions: xe,
            maskTextFn: Re,
            maskInputFn: Le,
            slimDOMOptions: me,
            dataURLOptions: he,
            inlineImages: ue,
            recordCanvas: He,
            preserveWhiteSpace: pe,
            onSerialize: Xe,
            onIframeLoad: Ze,
            iframeLoadTimeout: je,
            onStylesheetLoad: Ke,
            stylesheetLoadTimeout: ze,
            keepIframeSrcFn: We
          });
          Ne && Ze(ee, Ne)
        }
      }), je), Ue.type === le.Element && "link" === Ue.tagName && "string" === typeof Ue.attributes.rel && ("stylesheet" === Ue.attributes.rel || "preload" === Ue.attributes.rel && "string" === typeof Ue.attributes.href && "css" === ve(Ue.attributes.href)) && function(ee, Pe, Ne) {
        let Me, qe = !1;
        try {
          Me = ee.sheet
        } catch (Ye) {
          return
        }
        if (Me) return;
        const ye = setTimeout((() => {
          qe || (Pe(), qe = !0)
        }), Ne);
        ee.addEventListener("load", (() => {
          clearTimeout(ye), qe = !0, Pe()
        }))
      }(ee, (() => {
        if (Ke) {
          const Pe = lP(ee, {
            doc: Ne,
            mirror: Me,
            blockClass: qe,
            blockSelector: ye,
            needsMask: Je,
            maskTextClass: Ye,
            maskTextSelector: te,
            skipChild: !1,
            inlineStylesheet: Qe,
            maskInputOptions: xe,
            maskTextFn: Re,
            maskInputFn: Le,
            slimDOMOptions: me,
            dataURLOptions: he,
            inlineImages: ue,
            recordCanvas: He,
            preserveWhiteSpace: pe,
            onSerialize: Xe,
            onIframeLoad: Ze,
            iframeLoadTimeout: je,
            onStylesheetLoad: Ke,
            stylesheetLoadTimeout: ze,
            keepIframeSrcFn: We
          });
          Pe && Ke(ee, Pe)
        }
      }), ze), Ue
    }
    const sP = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      QP = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ee) {
            ee.params.match(sP) && (ee.params = ee.params.replace(sP, "$1-$2"))
          }
        })
      },
      xP = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ee = [];
          return {
            Rule: function(Pe) {
              -1 === ee.indexOf(Pe) && (ee.push(Pe), Pe.selectors.forEach((function(ee) {
                ee.includes(":hover") && (Pe.selector += ",\n" + ee.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function RP(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }

    function LP(ee) {
      if (ee.__esModule) return ee;
      var Pe = ee.default;
      if ("function" == typeof Pe) {
        var Ne = function ee() {
          return this instanceof ee ? Reflect.construct(Pe, arguments, this.constructor) : Pe.apply(this, arguments)
        };
        Ne.prototype = Pe.prototype
      } else Ne = {};
      return Object.defineProperty(Ne, "__esModule", {
        value: !0
      }), Object.keys(ee).forEach((function(Pe) {
        var Me = Object.getOwnPropertyDescriptor(ee, Pe);
        Object.defineProperty(Ne, Pe, Me.get ? Me : {
          enumerable: !0,
          get: function() {
            return ee[Pe]
          }
        })
      })), Ne
    }
    var mP, hP = {
      exports: {}
    };

    function uP() {
      if (mP) return hP.exports;
      mP = 1;
      var ee = String,
        Pe = function() {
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
      return hP.exports = Pe(), hP.exports.createColors = Pe, hP.exports
    }
    const HP = LP(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var XP, dP;

    function VP() {
      if (dP) return XP;
      dP = 1;
      let ee = uP(),
        Pe = HP;
      class Ne extends Error {
        constructor(ee, Pe, Me, qe, ye, Ye) {
          super(ee), this.name = "CssSyntaxError", this.reason = ee, ye && (this.file = ye), qe && (this.source = qe), Ye && (this.plugin = Ye), "undefined" !== typeof Pe && "undefined" !== typeof Me && ("number" === typeof Pe ? (this.line = Pe, this.column = Me) : (this.line = Pe.line, this.column = Pe.column, this.endLine = Me.line, this.endColumn = Me.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ne)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ne) {
          if (!this.source) return "";
          let Me = this.source;
          null == Ne && (Ne = ee.isColorSupported), Pe && Ne && (Me = Pe(Me));
          let qe, ye, Ye = Me.split(/\r?\n/),
            te = Math.max(this.line - 3, 0),
            le = Math.min(this.line + 2, Ye.length),
            se = String(le).length;
          if (Ne) {
            let {
              bold: Pe,
              gray: Ne,
              red: Me
            } = ee.createColors(!0);
            qe = ee => Pe(Me(ee)), ye = ee => Ne(ee)
          } else qe = ye = ee => ee;
          return Ye.slice(te, le).map(((ee, Pe) => {
            let Ne = te + 1 + Pe,
              Me = " " + (" " + Ne).slice(-se) + " | ";
            if (Ne === this.line) {
              let Pe = ye(Me.replace(/\d/g, " ")) + ee.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return qe(">") + ye(Me) + ee + "\n " + Pe + qe("^")
            }
            return " " + ye(Me) + ee
          })).join("\n")
        }
        toString() {
          let ee = this.showSourceCode();
          return ee && (ee = "\n\n" + ee + "\n"), this.name + ": " + this.message + ee
        }
      }
      return XP = Ne, Ne.default = Ne, XP
    }
    var FP, SP, ZP, jP, KP, zP, WP, kP, DP, JP, vP, pP, AP, nP, UP, wP, EP, TP, oP, gP, GP, rP, BP, CP, fP, IP, iP, OP, cP, aP, bP, eN, PN, NN, MN, qN, yN, YN, tN, lN, sN, QN, xN, RN, LN, mN, hN, uN, HN, XN, dN, VN, FN, SN = {};

    function ZN() {
      return FP || (FP = 1, SN.isClean = Symbol("isClean"), SN.my = Symbol("my")), SN
    }

    function jN() {
      if (ZP) return SP;
      ZP = 1;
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
      class Pe {
        constructor(ee) {
          this.builder = ee
        }
        atrule(ee, Pe) {
          let Ne = "@" + ee.name,
            Me = ee.params ? this.rawValue(ee, "params") : "";
          if ("undefined" !== typeof ee.raws.afterName ? Ne += ee.raws.afterName : Me && (Ne += " "), ee.nodes) this.block(ee, Ne + Me);
          else {
            let qe = (ee.raws.between || "") + (Pe ? ";" : "");
            this.builder(Ne + Me + qe, ee)
          }
        }
        beforeAfter(ee, Pe) {
          let Ne;
          Ne = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Pe ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
          let Me = ee.parent,
            qe = 0;
          for (; Me && "root" !== Me.type;) qe += 1, Me = Me.parent;
          if (Ne.includes("\n")) {
            let Pe = this.raw(ee, null, "indent");
            if (Pe.length)
              for (let ee = 0; ee < qe; ee++) Ne += Pe
          }
          return Ne
        }
        block(ee, Pe) {
          let Ne, Me = this.raw(ee, "between", "beforeOpen");
          this.builder(Pe + Me + "{", ee, "start"), ee.nodes && ee.nodes.length ? (this.body(ee), Ne = this.raw(ee, "after")) : Ne = this.raw(ee, "after", "emptyBody"), Ne && this.builder(Ne), this.builder("}", ee, "end")
        }
        body(ee) {
          let Pe = ee.nodes.length - 1;
          for (; Pe > 0 && "comment" === ee.nodes[Pe].type;) Pe -= 1;
          let Ne = this.raw(ee, "semicolon");
          for (let Me = 0; Me < ee.nodes.length; Me++) {
            let qe = ee.nodes[Me],
              ye = this.raw(qe, "before");
            ye && this.builder(ye), this.stringify(qe, Pe !== Me || Ne)
          }
        }
        comment(ee) {
          let Pe = this.raw(ee, "left", "commentLeft"),
            Ne = this.raw(ee, "right", "commentRight");
          this.builder("/*" + Pe + ee.text + Ne + "*/", ee)
        }
        decl(ee, Pe) {
          let Ne = this.raw(ee, "between", "colon"),
            Me = ee.prop + Ne + this.rawValue(ee, "value");
          ee.important && (Me += ee.raws.important || " !important"), Pe && (Me += ";"), this.builder(Me, ee)
        }
        document(ee) {
          this.body(ee)
        }
        raw(Pe, Ne, Me) {
          let qe;
          if (Me || (Me = Ne), Ne && (qe = Pe.raws[Ne], "undefined" !== typeof qe)) return qe;
          let ye = Pe.parent;
          if ("before" === Me) {
            if (!ye || "root" === ye.type && ye.first === Pe) return "";
            if (ye && "document" === ye.type) return ""
          }
          if (!ye) return ee[Me];
          let Ye = Pe.root();
          if (Ye.rawCache || (Ye.rawCache = {}), "undefined" !== typeof Ye.rawCache[Me]) return Ye.rawCache[Me];
          if ("before" === Me || "after" === Me) return this.beforeAfter(Pe, Me);
          {
            let ee = "raw" + ((te = Me)[0].toUpperCase() + te.slice(1));
            this[ee] ? qe = this[ee](Ye, Pe) : Ye.walk((ee => {
              if (qe = ee.raws[Ne], "undefined" !== typeof qe) return !1
            }))
          }
          var te;
          return "undefined" === typeof qe && (qe = ee[Me]), Ye.rawCache[Me] = qe, qe
        }
        rawBeforeClose(ee) {
          let Pe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Pe = ee.raws.after, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawBeforeComment(ee, Pe) {
          let Ne;
          return ee.walkComments((ee => {
            if ("undefined" !== typeof ee.raws.before) return Ne = ee.raws.before, Ne.includes("\n") && (Ne = Ne.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ne ? Ne = this.raw(Pe, null, "beforeDecl") : Ne && (Ne = Ne.replace(/\S/g, "")), Ne
        }
        rawBeforeDecl(ee, Pe) {
          let Ne;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.before) return Ne = ee.raws.before, Ne.includes("\n") && (Ne = Ne.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ne ? Ne = this.raw(Pe, null, "beforeRule") : Ne && (Ne = Ne.replace(/\S/g, "")), Ne
        }
        rawBeforeOpen(ee) {
          let Pe;
          return ee.walk((ee => {
            if ("decl" !== ee.type && (Pe = ee.raws.between, "undefined" !== typeof Pe)) return !1
          })), Pe
        }
        rawBeforeRule(ee) {
          let Pe;
          return ee.walk((Ne => {
            if (Ne.nodes && (Ne.parent !== ee || ee.first !== Ne) && "undefined" !== typeof Ne.raws.before) return Pe = Ne.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawColon(ee) {
          let Pe;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.between) return Pe = ee.raws.between.replace(/[^\s:]/g, ""), !1
          })), Pe
        }
        rawEmptyBody(ee) {
          let Pe;
          return ee.walk((ee => {
            if (ee.nodes && 0 === ee.nodes.length && (Pe = ee.raws.after, "undefined" !== typeof Pe)) return !1
          })), Pe
        }
        rawIndent(ee) {
          if (ee.raws.indent) return ee.raws.indent;
          let Pe;
          return ee.walk((Ne => {
            let Me = Ne.parent;
            if (Me && Me !== ee && Me.parent && Me.parent === ee && "undefined" !== typeof Ne.raws.before) {
              let ee = Ne.raws.before.split("\n");
              return Pe = ee[ee.length - 1], Pe = Pe.replace(/\S/g, ""), !1
            }
          })), Pe
        }
        rawSemicolon(ee) {
          let Pe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Pe = ee.raws.semicolon, "undefined" !== typeof Pe)) return !1
          })), Pe
        }
        rawValue(ee, Pe) {
          let Ne = ee[Pe],
            Me = ee.raws[Pe];
          return Me && Me.value === Ne ? Me.raw : Ne
        }
        root(ee) {
          this.body(ee), ee.raws.after && this.builder(ee.raws.after)
        }
        rule(ee) {
          this.block(ee, this.rawValue(ee, "selector")), ee.raws.ownSemicolon && this.builder(ee.raws.ownSemicolon, ee, "end")
        }
        stringify(ee, Pe) {
          if (!this[ee.type]) throw new Error("Unknown AST node type " + ee.type + ". Maybe you need to change PostCSS stringifier.");
          this[ee.type](ee, Pe)
        }
      }
      return SP = Pe, Pe.default = Pe, SP
    }

    function KN() {
      if (KP) return jP;
      KP = 1;
      let ee = jN();

      function Pe(Pe, Ne) {
        new ee(Ne).stringify(Pe)
      }
      return jP = Pe, Pe.default = Pe, jP
    }

    function zN() {
      if (WP) return zP;
      WP = 1;
      let {
        isClean: ee,
        my: Pe
      } = ZN(), Ne = VP(), Me = jN(), qe = KN();

      function ye(ee, Pe) {
        let Ne = new ee.constructor;
        for (let Me in ee) {
          if (!Object.prototype.hasOwnProperty.call(ee, Me)) continue;
          if ("proxyCache" === Me) continue;
          let qe = ee[Me],
            Ye = typeof qe;
          "parent" === Me && "object" === Ye ? Pe && (Ne[Me] = Pe) : "source" === Me ? Ne[Me] = qe : Array.isArray(qe) ? Ne[Me] = qe.map((ee => ye(ee, Ne))) : ("object" === Ye && null !== qe && (qe = ye(qe)), Ne[Me] = qe)
        }
        return Ne
      }
      class Ye {
        constructor() {
          let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ee] = !1, this[Pe] = !0;
          for (let ee in Ne)
            if ("nodes" === ee) {
              this.nodes = [];
              for (let Pe of Ne[ee]) "function" === typeof Pe.clone ? this.append(Pe.clone()) : this.append(Pe)
            } else this[ee] = Ne[ee]
        }
        addToError(ee) {
          if (ee.postcssNode = this, ee.stack && this.source && /\n\s{4}at /.test(ee.stack)) {
            let Pe = this.source;
            ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Pe.input.from}:${Pe.start.line}:${Pe.start.column}$&`)
          }
          return ee
        }
        after(ee) {
          return this.parent.insertAfter(this, ee), this
        }
        assign() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Pe in ee) this[Pe] = ee[Pe];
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
            Pe = ye(this);
          for (let Ne in ee) Pe[Ne] = ee[Ne];
          return Pe
        }
        cloneAfter() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pe = this.clone(ee);
          return this.parent.insertAfter(this, Pe), Pe
        }
        cloneBefore() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pe = this.clone(ee);
          return this.parent.insertBefore(this, Pe), Pe
        }
        error(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ne,
              start: Me
            } = this.rangeBy(Pe);
            return this.source.input.error(ee, {
              column: Me.column,
              line: Me.line
            }, {
              column: Ne.column,
              line: Ne.line
            }, Pe)
          }
          return new Ne(ee)
        }
        getProxyProcessor() {
          return {
            get: (ee, Pe) => "proxyOf" === Pe ? ee : "root" === Pe ? () => ee.root().toProxy() : ee[Pe],
            set: (ee, Pe, Ne) => (ee[Pe] === Ne || (ee[Pe] = Ne, "prop" !== Pe && "value" !== Pe && "name" !== Pe && "params" !== Pe && "important" !== Pe && "text" !== Pe || ee.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ee]) {
            this[ee] = !1;
            let Pe = this;
            for (; Pe = Pe.parent;) Pe[ee] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee + 1]
        }
        positionBy(ee, Pe) {
          let Ne = this.source.start;
          if (ee.index) Ne = this.positionInside(ee.index, Pe);
          else if (ee.word) {
            let Me = (Pe = this.toString()).indexOf(ee.word); - 1 !== Me && (Ne = this.positionInside(Me, Pe))
          }
          return Ne
        }
        positionInside(ee, Pe) {
          let Ne = Pe || this.toString(),
            Me = this.source.start.column,
            qe = this.source.start.line;
          for (let ye = 0; ye < ee; ye++) "\n" === Ne[ye] ? (Me = 1, qe += 1) : Me += 1;
          return {
            column: Me,
            line: qe
          }
        }
        prev() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee - 1]
        }
        rangeBy(ee) {
          let Pe = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ne = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Pe.column + 1,
              line: Pe.line
            };
          if (ee.word) {
            let Me = this.toString(),
              qe = Me.indexOf(ee.word); - 1 !== qe && (Pe = this.positionInside(qe, Me), Ne = this.positionInside(qe + ee.word.length, Me))
          } else ee.start ? Pe = {
            column: ee.start.column,
            line: ee.start.line
          } : ee.index && (Pe = this.positionInside(ee.index)), ee.end ? Ne = {
            column: ee.end.column,
            line: ee.end.line
          } : "number" === typeof ee.endIndex ? Ne = this.positionInside(ee.endIndex) : ee.index && (Ne = this.positionInside(ee.index + 1));
          return (Ne.line < Pe.line || Ne.line === Pe.line && Ne.column <= Pe.column) && (Ne = {
            column: Pe.column + 1,
            line: Pe.line
          }), {
            end: Ne,
            start: Pe
          }
        }
        raw(ee, Pe) {
          return (new Me).raw(this, ee, Pe)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Me = this,
              qe = !1;
            for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
            for (let ee of Pe) ee === this ? qe = !0 : qe ? (this.parent.insertAfter(Me, ee), Me = ee) : this.parent.insertBefore(Me, ee);
            qe || this.remove()
          }
          return this
        }
        root() {
          let ee = this;
          for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
          return ee
        }
        toJSON(ee, Pe) {
          let Ne = {},
            Me = null == Pe;
          Pe = Pe || new Map;
          let qe = 0;
          for (let ye in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ye)) continue;
            if ("parent" === ye || "proxyCache" === ye) continue;
            let ee = this[ye];
            if (Array.isArray(ee)) Ne[ye] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Pe) : ee));
            else if ("object" === typeof ee && ee.toJSON) Ne[ye] = ee.toJSON(null, Pe);
            else if ("source" === ye) {
              let Me = Pe.get(ee.input);
              null == Me && (Me = qe, Pe.set(ee.input, qe), qe++), Ne[ye] = {
                end: ee.end,
                inputId: Me,
                start: ee.start
              }
            } else Ne[ye] = ee
          }
          return Me && (Ne.inputs = [...Pe.keys()].map((ee => ee.toJSON()))), Ne
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe;
          ee.stringify && (ee = ee.stringify);
          let Pe = "";
          return ee(this, (ee => {
            Pe += ee
          })), Pe
        }
        warn(ee, Pe, Ne) {
          let Me = {
            node: this
          };
          for (let qe in Ne) Me[qe] = Ne[qe];
          return ee.warn(Pe, Me)
        }
        get proxyOf() {
          return this
        }
      }
      return zP = Ye, Ye.default = Ye, zP
    }

    function WN() {
      if (DP) return kP;
      DP = 1;
      let ee = zN();
      class Pe extends ee {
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
      return kP = Pe, Pe.default = Pe, kP
    }

    function kN() {
      if (vP) return JP;
      vP = 1;
      return JP = {
        nanoid: function() {
          let ee = "",
            Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Pe--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ee
        },
        customAlphabet: function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ne = "",
              Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe;
            for (; Me--;) Ne += ee[Math.random() * ee.length | 0];
            return Ne
          }
        }
      }, JP
    }

    function DN() {
      if (AP) return pP;
      AP = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Pe
      } = HP, {
        existsSync: Ne,
        readFileSync: Me
      } = HP, {
        dirname: qe,
        join: ye
      } = HP;
      class Ye {
        constructor(ee, Pe) {
          if (!1 === Pe.map) return;
          this.loadAnnotation(ee), this.inline = this.startWith(this.annotation, "data:");
          let Ne = Pe.map ? Pe.map.prev : void 0,
            Me = this.loadMap(Pe.from, Ne);
          !this.mapFile && Pe.from && (this.mapFile = Pe.from), this.mapFile && (this.root = qe(this.mapFile)), Me && (this.text = Me)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ee(this.text)), this.consumerCache
        }
        decodeInline(ee) {
          if (/^data:application\/json;charset=utf-?8,/.test(ee) || /^data:application\/json,/.test(ee)) return decodeURIComponent(ee.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ee) || /^data:application\/json;base64,/.test(ee)) return Pe = ee.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Pe, "base64").toString() : window.atob(Pe);
          var Pe;
          let Ne = ee.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ne)
        }
        getAnnotationURL(ee) {
          return ee.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ee) {
          return "object" === typeof ee && ("string" === typeof ee.mappings || "string" === typeof ee._mappings || Array.isArray(ee.sections))
        }
        loadAnnotation(ee) {
          let Pe = ee.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Pe) return;
          let Ne = ee.lastIndexOf(Pe.pop()),
            Me = ee.indexOf("*/", Ne);
          Ne > -1 && Me > -1 && (this.annotation = this.getAnnotationURL(ee.substring(Ne, Me)))
        }
        loadFile(ee) {
          if (this.root = qe(ee), Ne(ee)) return this.mapFile = ee, Me(ee, "utf-8").toString().trim()
        }
        loadMap(Ne, Me) {
          if (!1 === Me) return !1;
          if (Me) {
            if ("string" === typeof Me) return Me;
            if ("function" !== typeof Me) {
              if (Me instanceof ee) return Pe.fromSourceMap(Me).toString();
              if (Me instanceof Pe) return Me.toString();
              if (this.isMap(Me)) return JSON.stringify(Me);
              throw new Error("Unsupported previous source map format: " + Me.toString())
            } {
              let ee = Me(Ne);
              if (ee) {
                let Pe = this.loadFile(ee);
                if (!Pe) throw new Error("Unable to load previous source map: " + ee.toString());
                return Pe
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ee = this.annotation;
              return Ne && (ee = ye(qe(Ne), ee)), this.loadFile(ee)
            }
          }
        }
        startWith(ee, Pe) {
          return !!ee && ee.substr(0, Pe.length) === Pe
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return pP = Ye, Ye.default = Ye, pP
    }

    function JN() {
      if (UP) return nP;
      UP = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Pe
      } = HP, {
        fileURLToPath: Ne,
        pathToFileURL: Me
      } = HP, {
        isAbsolute: qe,
        resolve: ye
      } = HP, {
        nanoid: Ye
      } = kN(), te = HP, le = VP(), se = DN(), Qe = Symbol("fromOffsetCache"), xe = Boolean(ee && Pe), Re = Boolean(ye && qe);
      class Le {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
          if (this.css = ee.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Pe.from && (!Re || /^\w+:\/\//.test(Pe.from) || qe(Pe.from) ? this.file = Pe.from : this.file = ye(Pe.from)), Re && xe) {
            let ee = new se(this.css, Pe);
            if (ee.text) {
              this.map = ee;
              let Pe = ee.consumer().file;
              !this.file && Pe && (this.file = this.mapResolve(Pe))
            }
          }
          this.file || (this.id = "<input css " + Ye(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ee, Pe, Ne) {
          let qe, ye, Ye, te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Pe && "object" === typeof Pe) {
            let ee = Pe,
              Me = Ne;
            if ("number" === typeof ee.offset) {
              let Me = this.fromOffset(ee.offset);
              Pe = Me.line, Ne = Me.col
            } else Pe = ee.line, Ne = ee.column;
            if ("number" === typeof Me.offset) {
              let ee = this.fromOffset(Me.offset);
              ye = ee.line, Ye = ee.col
            } else ye = Me.line, Ye = Me.column
          } else if (!Ne) {
            let ee = this.fromOffset(Pe);
            Pe = ee.line, Ne = ee.col
          }
          let se = this.origin(Pe, Ne, ye, Ye);
          return qe = se ? new le(ee, void 0 === se.endLine ? se.line : {
            column: se.column,
            line: se.line
          }, void 0 === se.endLine ? se.column : {
            column: se.endColumn,
            line: se.endLine
          }, se.source, se.file, te.plugin) : new le(ee, void 0 === ye ? Pe : {
            column: Ne,
            line: Pe
          }, void 0 === ye ? Ne : {
            column: Ye,
            line: ye
          }, this.css, this.file, te.plugin), qe.input = {
            column: Ne,
            endColumn: Ye,
            endLine: ye,
            line: Pe,
            source: this.css
          }, this.file && (Me && (qe.input.url = Me(this.file).toString()), qe.input.file = this.file), qe
        }
        fromOffset(ee) {
          let Pe, Ne;
          if (this[Qe]) Ne = this[Qe];
          else {
            let ee = this.css.split("\n");
            Ne = new Array(ee.length);
            let Pe = 0;
            for (let Me = 0, qe = ee.length; Me < qe; Me++) Ne[Me] = Pe, Pe += ee[Me].length + 1;
            this[Qe] = Ne
          }
          Pe = Ne[Ne.length - 1];
          let Me = 0;
          if (ee >= Pe) Me = Ne.length - 1;
          else {
            let Pe, qe = Ne.length - 2;
            for (; Me < qe;)
              if (Pe = Me + (qe - Me >> 1), ee < Ne[Pe]) qe = Pe - 1;
              else {
                if (!(ee >= Ne[Pe + 1])) {
                  Me = Pe;
                  break
                }
                Me = Pe + 1
              }
          }
          return {
            col: ee - Ne[Me] + 1,
            line: Me + 1
          }
        }
        mapResolve(ee) {
          return /^\w+:\/\//.test(ee) ? ee : ye(this.map.consumer().sourceRoot || this.map.root || ".", ee)
        }
        origin(ee, Pe, ye, Ye) {
          if (!this.map) return !1;
          let te, le, se = this.map.consumer(),
            Qe = se.originalPositionFor({
              column: Pe,
              line: ee
            });
          if (!Qe.source) return !1;
          "number" === typeof ye && (te = se.originalPositionFor({
            column: Ye,
            line: ye
          })), le = qe(Qe.source) ? Me(Qe.source) : new URL(Qe.source, this.map.consumer().sourceRoot || Me(this.map.mapFile));
          let xe = {
            column: Qe.column,
            endColumn: te && te.column,
            endLine: te && te.line,
            line: Qe.line,
            url: le.toString()
          };
          if ("file:" === le.protocol) {
            if (!Ne) throw new Error("file: protocol is not available in this PostCSS build");
            xe.file = Ne(le)
          }
          let Re = se.sourceContentFor(Qe.source);
          return Re && (xe.source = Re), xe
        }
        toJSON() {
          let ee = {};
          for (let Pe of ["hasBOM", "css", "file", "id"]) null != this[Pe] && (ee[Pe] = this[Pe]);
          return this.map && (ee.map = {
            ...this.map
          }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
        }
        get from() {
          return this.file || this.id
        }
      }
      return nP = Le, Le.default = Le, te && te.registerInput && te.registerInput(Le), nP
    }

    function vN() {
      if (EP) return wP;
      EP = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Pe
      } = HP, {
        dirname: Ne,
        relative: Me,
        resolve: qe,
        sep: ye
      } = HP, {
        pathToFileURL: Ye
      } = HP, te = JN(), le = Boolean(ee && Pe), se = Boolean(Ne && qe && Me && ye);
      return wP = class {
        constructor(ee, Pe, Ne, Me) {
          this.stringify = ee, this.mapOpts = Ne.map || {}, this.root = Pe, this.opts = Ne, this.css = Me, this.originalCSS = Me, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ee;
          ee = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Pe = "\n";
          this.css.includes("\r\n") && (Pe = "\r\n"), this.css += Pe + "/*# sourceMappingURL=" + ee + " */"
        }
        applyPrevMaps() {
          for (let Pe of this.previous()) {
            let Me, qe = this.toUrl(this.path(Pe.file)),
              ye = Pe.root || Ne(Pe.file);
            !1 === this.mapOpts.sourcesContent ? (Me = new ee(Pe.text), Me.sourcesContent && (Me.sourcesContent = null)) : Me = Pe.consumer(), this.map.applySourceMap(Me, qe, this.toUrl(this.path(ye)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ee;
              for (let Pe = this.root.nodes.length - 1; Pe >= 0; Pe--) ee = this.root.nodes[Pe], "comment" === ee.type && 0 === ee.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Pe)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), se && le && this.isMap()) return this.generateMap();
          {
            let ee = "";
            return this.stringify(this.root, (Pe => {
              ee += Pe
            })), [ee]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ee = this.previous()[0].consumer();
            ee.file = this.outputFile(), this.map = Pe.fromSourceMap(ee, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Pe({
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
          this.css = "", this.map = new Pe({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ee, Ne, Me = 1,
            qe = 1,
            ye = "<no source>",
            Ye = {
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
          this.stringify(this.root, ((Pe, te, le) => {
            if (this.css += Pe, te && "end" !== le && (Ye.generated.line = Me, Ye.generated.column = qe - 1, te.source && te.source.start ? (Ye.source = this.sourcePath(te), Ye.original.line = te.source.start.line, Ye.original.column = te.source.start.column - 1, this.map.addMapping(Ye)) : (Ye.source = ye, Ye.original.line = 1, Ye.original.column = 0, this.map.addMapping(Ye))), ee = Pe.match(/\n/g), ee ? (Me += ee.length, Ne = Pe.lastIndexOf("\n"), qe = Pe.length - Ne) : qe += Pe.length, te && "start" !== le) {
              let ee = te.parent || {
                raws: {}
              };
              ("decl" === te.type || "atrule" === te.type && !te.nodes) && te === ee.last && !ee.raws.semicolon || (te.source && te.source.end ? (Ye.source = this.sourcePath(te), Ye.original.line = te.source.end.line, Ye.original.column = te.source.end.column - 1, Ye.generated.line = Me, Ye.generated.column = qe - 2, this.map.addMapping(Ye)) : (Ye.source = ye, Ye.original.line = 1, Ye.original.column = 0, Ye.generated.line = Me, Ye.generated.column = qe - 1, this.map.addMapping(Ye)))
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
          let Pe = this.memoizedPaths.get(ee);
          if (Pe) return Pe;
          let ye = this.opts.to ? Ne(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ye = Ne(qe(ye, this.mapOpts.annotation)));
          let Ye = Me(ye, ee);
          return this.memoizedPaths.set(ee, Ye), Ye
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ee => {
              if (ee.source && ee.source.input.map) {
                let Pe = ee.source.input.map;
                this.previousMaps.includes(Pe) || this.previousMaps.push(Pe)
              }
            }));
            else {
              let ee = new te(this.originalCSS, this.opts);
              ee.map && this.previousMaps.push(ee.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ee = {};
          if (this.root) this.root.walk((Pe => {
            if (Pe.source) {
              let Ne = Pe.source.input.from;
              if (Ne && !ee[Ne]) {
                ee[Ne] = !0;
                let Me = this.usesFileUrls ? this.toFileUrl(Ne) : this.toUrl(this.path(Ne));
                this.map.setSourceContent(Me, Pe.source.input.css)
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
          let Pe = this.memoizedFileURLs.get(ee);
          if (Pe) return Pe;
          if (Ye) {
            let Pe = Ye(ee).toString();
            return this.memoizedFileURLs.set(ee, Pe), Pe
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ee) {
          let Pe = this.memoizedURLs.get(ee);
          if (Pe) return Pe;
          "\\" === ye && (ee = ee.replace(/\\/g, "/"));
          let Ne = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ee, Ne), Ne
        }
      }
    }

    function pN() {
      if (oP) return TP;
      oP = 1;
      let ee = zN();
      class Pe extends ee {
        constructor(ee) {
          super(ee), this.type = "comment"
        }
      }
      return TP = Pe, Pe.default = Pe, TP
    }

    function AN() {
      if (GP) return gP;
      GP = 1;
      let ee, Pe, Ne, Me, {
          isClean: qe,
          my: ye
        } = ZN(),
        Ye = WN(),
        te = pN(),
        le = zN();

      function se(ee) {
        return ee.map((ee => (ee.nodes && (ee.nodes = se(ee.nodes)), delete ee.source, ee)))
      }

      function Qe(ee) {
        if (ee[qe] = !1, ee.proxyOf.nodes)
          for (let Pe of ee.proxyOf.nodes) Qe(Pe)
      }
      class xe extends le {
        append() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          for (let Me of Pe) {
            let ee = this.normalize(Me, this.last);
            for (let Pe of ee) this.proxyOf.nodes.push(Pe)
          }
          return this.markDirty(), this
        }
        cleanRaws(ee) {
          if (super.cleanRaws(ee), this.nodes)
            for (let Pe of this.nodes) Pe.cleanRaws(ee)
        }
        each(ee) {
          if (!this.proxyOf.nodes) return;
          let Pe, Ne, Me = this.getIterator();
          for (; this.indexes[Me] < this.proxyOf.nodes.length && (Pe = this.indexes[Me], Ne = ee(this.proxyOf.nodes[Pe], Pe), !1 !== Ne);) this.indexes[Me] += 1;
          return delete this.indexes[Me], Ne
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
            get: (ee, Pe) => "proxyOf" === Pe ? ee : ee[Pe] ? "each" === Pe || "string" === typeof Pe && Pe.startsWith("walk") ? function() {
              for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
              return ee[Pe](...Me.map((ee => "function" === typeof ee ? (Pe, Ne) => ee(Pe.toProxy(), Ne) : ee)))
            } : "every" === Pe || "some" === Pe ? Ne => ee[Pe]((function(ee) {
              for (var Pe = arguments.length, Me = new Array(Pe > 1 ? Pe - 1 : 0), qe = 1; qe < Pe; qe++) Me[qe - 1] = arguments[qe];
              return Ne(ee.toProxy(), ...Me)
            })) : "root" === Pe ? () => ee.root().toProxy() : "nodes" === Pe ? ee.nodes.map((ee => ee.toProxy())) : "first" === Pe || "last" === Pe ? ee[Pe].toProxy() : ee[Pe] : ee[Pe],
            set: (ee, Pe, Ne) => (ee[Pe] === Ne || (ee[Pe] = Ne, "name" !== Pe && "params" !== Pe && "selector" !== Pe || ee.markDirty()), !0)
          }
        }
        index(ee) {
          return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
        }
        insertAfter(ee, Pe) {
          let Ne, Me = this.index(ee),
            qe = this.normalize(Pe, this.proxyOf.nodes[Me]).reverse();
          Me = this.index(ee);
          for (let ye of qe) this.proxyOf.nodes.splice(Me + 1, 0, ye);
          for (let ye in this.indexes) Ne = this.indexes[ye], Me < Ne && (this.indexes[ye] = Ne + qe.length);
          return this.markDirty(), this
        }
        insertBefore(ee, Pe) {
          let Ne, Me = this.index(ee),
            qe = 0 === Me && "prepend",
            ye = this.normalize(Pe, this.proxyOf.nodes[Me], qe).reverse();
          Me = this.index(ee);
          for (let Ye of ye) this.proxyOf.nodes.splice(Me, 0, Ye);
          for (let Ye in this.indexes) Ne = this.indexes[Ye], Me <= Ne && (this.indexes[Ye] = Ne + ye.length);
          return this.markDirty(), this
        }
        normalize(Me, le) {
          if ("string" === typeof Me) Me = se(ee(Me).nodes);
          else if ("undefined" === typeof Me) Me = [];
          else if (Array.isArray(Me)) {
            Me = Me.slice(0);
            for (let ee of Me) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if ("root" === Me.type && "document" !== this.type) {
            Me = Me.nodes.slice(0);
            for (let ee of Me) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if (Me.type) Me = [Me];
          else if (Me.prop) {
            if ("undefined" === typeof Me.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Me.value && (Me.value = String(Me.value)), Me = [new Ye(Me)]
          } else if (Me.selector) Me = [new Pe(Me)];
          else if (Me.name) Me = [new Ne(Me)];
          else {
            if (!Me.text) throw new Error("Unknown node type in node creation");
            Me = [new te(Me)]
          }
          return Me.map((ee => (ee[ye] || xe.rebuild(ee), (ee = ee.proxyOf).parent && ee.parent.removeChild(ee), ee[qe] && Qe(ee), "undefined" === typeof ee.raws.before && le && "undefined" !== typeof le.raws.before && (ee.raws.before = le.raws.before.replace(/\S/g, "")), ee.parent = this.proxyOf, ee)))
        }
        prepend() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          Pe = Pe.reverse();
          for (let Me of Pe) {
            let ee = this.normalize(Me, this.first, "prepend").reverse();
            for (let Pe of ee) this.proxyOf.nodes.unshift(Pe);
            for (let Pe in this.indexes) this.indexes[Pe] = this.indexes[Pe] + ee.length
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
          let Pe;
          ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
          for (let Ne in this.indexes) Pe = this.indexes[Ne], Pe >= ee && (this.indexes[Ne] = Pe - 1);
          return this.markDirty(), this
        }
        replaceValues(ee, Pe, Ne) {
          return Ne || (Ne = Pe, Pe = {}), this.walkDecls((Me => {
            Pe.props && !Pe.props.includes(Me.prop) || Pe.fast && !Me.value.includes(Pe.fast) || (Me.value = Me.value.replace(ee, Ne))
          })), this.markDirty(), this
        }
        some(ee) {
          return this.nodes.some(ee)
        }
        walk(ee) {
          return this.each(((Pe, Ne) => {
            let Me;
            try {
              Me = ee(Pe, Ne)
            } catch (qe) {
              throw Pe.addToError(qe)
            }
            return !1 !== Me && Pe.walk && (Me = Pe.walk(ee)), Me
          }))
        }
        walkAtRules(ee, Pe) {
          return Pe ? ee instanceof RegExp ? this.walk(((Ne, Me) => {
            if ("atrule" === Ne.type && ee.test(Ne.name)) return Pe(Ne, Me)
          })) : this.walk(((Ne, Me) => {
            if ("atrule" === Ne.type && Ne.name === ee) return Pe(Ne, Me)
          })) : (Pe = ee, this.walk(((ee, Ne) => {
            if ("atrule" === ee.type) return Pe(ee, Ne)
          })))
        }
        walkComments(ee) {
          return this.walk(((Pe, Ne) => {
            if ("comment" === Pe.type) return ee(Pe, Ne)
          }))
        }
        walkDecls(ee, Pe) {
          return Pe ? ee instanceof RegExp ? this.walk(((Ne, Me) => {
            if ("decl" === Ne.type && ee.test(Ne.prop)) return Pe(Ne, Me)
          })) : this.walk(((Ne, Me) => {
            if ("decl" === Ne.type && Ne.prop === ee) return Pe(Ne, Me)
          })) : (Pe = ee, this.walk(((ee, Ne) => {
            if ("decl" === ee.type) return Pe(ee, Ne)
          })))
        }
        walkRules(ee, Pe) {
          return Pe ? ee instanceof RegExp ? this.walk(((Ne, Me) => {
            if ("rule" === Ne.type && ee.test(Ne.selector)) return Pe(Ne, Me)
          })) : this.walk(((Ne, Me) => {
            if ("rule" === Ne.type && Ne.selector === ee) return Pe(Ne, Me)
          })) : (Pe = ee, this.walk(((ee, Ne) => {
            if ("rule" === ee.type) return Pe(ee, Ne)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xe.registerParse = Pe => {
        ee = Pe
      }, xe.registerRule = ee => {
        Pe = ee
      }, xe.registerAtRule = ee => {
        Ne = ee
      }, xe.registerRoot = ee => {
        Me = ee
      }, gP = xe, xe.default = xe, xe.rebuild = ee => {
        "atrule" === ee.type ? Object.setPrototypeOf(ee, Ne.prototype) : "rule" === ee.type ? Object.setPrototypeOf(ee, Pe.prototype) : "decl" === ee.type ? Object.setPrototypeOf(ee, Ye.prototype) : "comment" === ee.type ? Object.setPrototypeOf(ee, te.prototype) : "root" === ee.type && Object.setPrototypeOf(ee, Me.prototype), ee[ye] = !0, ee.nodes && ee.nodes.forEach((ee => {
          xe.rebuild(ee)
        }))
      }, gP
    }

    function nN() {
      if (BP) return rP;
      BP = 1;
      let ee, Pe, Ne = AN();
      class Me extends Ne {
        constructor(ee) {
          super({
            type: "document",
            ...ee
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Pe, this, Ne).stringify()
        }
      }
      return Me.registerLazyResult = Pe => {
        ee = Pe
      }, Me.registerProcessor = ee => {
        Pe = ee
      }, rP = Me, Me.default = Me, rP
    }

    function UN() {
      if (fP) return CP;
      fP = 1;
      let ee = {};
      return CP = function(Pe) {
        ee[Pe] || (ee[Pe] = !0, "undefined" !== typeof console && console.warn && console.warn(Pe))
      }
    }

    function wN() {
      if (iP) return IP;
      iP = 1;
      class ee {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ee, Pe.node && Pe.node.source) {
            let ee = Pe.node.rangeBy(Pe);
            this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
          }
          for (let Ne in Pe) this[Ne] = Pe[Ne]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return IP = ee, ee.default = ee, IP
    }

    function EN() {
      if (cP) return OP;
      cP = 1;
      let ee = wN();
      class Pe {
        constructor(ee, Pe, Ne) {
          this.processor = ee, this.messages = [], this.root = Pe, this.opts = Ne, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Pe) {
          let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ne.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ne.plugin = this.lastPlugin.postcssPlugin);
          let Me = new ee(Pe, Ne);
          return this.messages.push(Me), Me
        }
        warnings() {
          return this.messages.filter((ee => "warning" === ee.type))
        }
        get content() {
          return this.css
        }
      }
      return OP = Pe, Pe.default = Pe, OP
    }

    function TN() {
      if (PN) return eN;
      PN = 1;
      let ee = AN();
      class Pe extends ee {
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
      return eN = Pe, Pe.default = Pe, ee.registerAtRule(Pe), eN
    }

    function oN() {
      if (MN) return NN;
      MN = 1;
      let ee, Pe, Ne = AN();
      class Me extends Ne {
        constructor(ee) {
          super(ee), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ee, Pe, Ne) {
          let Me = super.normalize(ee);
          if (Pe)
            if ("prepend" === Ne) this.nodes.length > 1 ? Pe.raws.before = this.nodes[1].raws.before : delete Pe.raws.before;
            else if (this.first !== Pe)
            for (let qe of Me) qe.raws.before = Pe.raws.before;
          return Me
        }
        removeChild(ee, Pe) {
          let Ne = this.index(ee);
          return !Pe && 0 === Ne && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ne].raws.before), super.removeChild(ee)
        }
        toResult() {
          let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Pe, this, Ne).stringify()
        }
      }
      return Me.registerLazyResult = Pe => {
        ee = Pe
      }, Me.registerProcessor = ee => {
        Pe = ee
      }, NN = Me, Me.default = Me, Ne.registerRoot(Me), NN
    }

    function gN() {
      if (yN) return qN;
      yN = 1;
      let ee = {
        comma: Pe => ee.split(Pe, [","], !0),
        space: Pe => ee.split(Pe, [" ", "\n", "\t"]),
        split(ee, Pe, Ne) {
          let Me = [],
            qe = "",
            ye = !1,
            Ye = 0,
            te = !1,
            le = "",
            se = !1;
          for (let Qe of ee) se ? se = !1 : "\\" === Qe ? se = !0 : te ? Qe === le && (te = !1) : '"' === Qe || "'" === Qe ? (te = !0, le = Qe) : "(" === Qe ? Ye += 1 : ")" === Qe ? Ye > 0 && (Ye -= 1) : 0 === Ye && Pe.includes(Qe) && (ye = !0), ye ? ("" !== qe && Me.push(qe.trim()), qe = "", ye = !1) : qe += Qe;
          return (Ne || "" !== qe) && Me.push(qe.trim()), Me
        }
      };
      return qN = ee, ee.default = ee, qN
    }

    function GN() {
      if (tN) return YN;
      tN = 1;
      let ee = AN(),
        Pe = gN();
      class Ne extends ee {
        constructor(ee) {
          super(ee), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Pe.comma(this.selector)
        }
        set selectors(ee) {
          let Pe = this.selector ? this.selector.match(/,\s*/) : null,
            Ne = Pe ? Pe[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ee.join(Ne)
        }
      }
      return YN = Ne, Ne.default = Ne, ee.registerRule(Ne), YN
    }

    function rN() {
      if (sN) return lN;
      sN = 1;
      let ee = WN(),
        Pe = function() {
          if (bP) return aP;
          bP = 1;
          const ee = "'".charCodeAt(0),
            Pe = '"'.charCodeAt(0),
            Ne = "\\".charCodeAt(0),
            Me = "/".charCodeAt(0),
            qe = "\n".charCodeAt(0),
            ye = " ".charCodeAt(0),
            Ye = "\f".charCodeAt(0),
            te = "\t".charCodeAt(0),
            le = "\r".charCodeAt(0),
            se = "[".charCodeAt(0),
            Qe = "]".charCodeAt(0),
            xe = "(".charCodeAt(0),
            Re = ")".charCodeAt(0),
            Le = "{".charCodeAt(0),
            me = "}".charCodeAt(0),
            he = ";".charCodeAt(0),
            ue = "*".charCodeAt(0),
            He = ":".charCodeAt(0),
            Xe = "@".charCodeAt(0),
            de = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Ve = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Fe = /.[\r\n"'(/\\]/,
            Se = /[\da-f]/i;
          return aP = function(Ze) {
            let je, Ke, ze, We, ke, De, Je, ve, pe, Ae, ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ue = Ze.css.valueOf(),
              we = ne.ignoreErrors,
              Ee = Ue.length,
              Te = 0,
              oe = [],
              ge = [];

            function Ge(ee) {
              throw Ze.error("Unclosed " + ee, Te)
            }
            return {
              back: function(ee) {
                ge.push(ee)
              },
              endOfFile: function() {
                return 0 === ge.length && Te >= Ee
              },
              nextToken: function(Ze) {
                if (ge.length) return ge.pop();
                if (Te >= Ee) return;
                let ne = !!Ze && Ze.ignoreUnclosed;
                switch (je = Ue.charCodeAt(Te), je) {
                  case qe:
                  case ye:
                  case te:
                  case le:
                  case Ye:
                    Ke = Te;
                    do {
                      Ke += 1, je = Ue.charCodeAt(Ke)
                    } while (je === ye || je === qe || je === te || je === le || je === Ye);
                    Ae = ["space", Ue.slice(Te, Ke)], Te = Ke - 1;
                    break;
                  case se:
                  case Qe:
                  case Le:
                  case me:
                  case He:
                  case he:
                  case Re: {
                    let ee = String.fromCharCode(je);
                    Ae = [ee, ee, Te];
                    break
                  }
                  case xe:
                    if (ve = oe.length ? oe.pop()[1] : "", pe = Ue.charCodeAt(Te + 1), "url" === ve && pe !== ee && pe !== Pe && pe !== ye && pe !== qe && pe !== te && pe !== Ye && pe !== le) {
                      Ke = Te;
                      do {
                        if (De = !1, Ke = Ue.indexOf(")", Ke + 1), -1 === Ke) {
                          if (we || ne) {
                            Ke = Te;
                            break
                          }
                          Ge("bracket")
                        }
                        for (Je = Ke; Ue.charCodeAt(Je - 1) === Ne;) Je -= 1, De = !De
                      } while (De);
                      Ae = ["brackets", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke
                    } else Ke = Ue.indexOf(")", Te + 1), We = Ue.slice(Te, Ke + 1), -1 === Ke || Fe.test(We) ? Ae = ["(", "(", Te] : (Ae = ["brackets", We, Te, Ke], Te = Ke);
                    break;
                  case ee:
                  case Pe:
                    ze = je === ee ? "'" : '"', Ke = Te;
                    do {
                      if (De = !1, Ke = Ue.indexOf(ze, Ke + 1), -1 === Ke) {
                        if (we || ne) {
                          Ke = Te + 1;
                          break
                        }
                        Ge("string")
                      }
                      for (Je = Ke; Ue.charCodeAt(Je - 1) === Ne;) Je -= 1, De = !De
                    } while (De);
                    Ae = ["string", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke;
                    break;
                  case Xe:
                    de.lastIndex = Te + 1, de.test(Ue), Ke = 0 === de.lastIndex ? Ue.length - 1 : de.lastIndex - 2, Ae = ["at-word", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke;
                    break;
                  case Ne:
                    for (Ke = Te, ke = !0; Ue.charCodeAt(Ke + 1) === Ne;) Ke += 1, ke = !ke;
                    if (je = Ue.charCodeAt(Ke + 1), ke && je !== Me && je !== ye && je !== qe && je !== te && je !== le && je !== Ye && (Ke += 1, Se.test(Ue.charAt(Ke)))) {
                      for (; Se.test(Ue.charAt(Ke + 1));) Ke += 1;
                      Ue.charCodeAt(Ke + 1) === ye && (Ke += 1)
                    }
                    Ae = ["word", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke;
                    break;
                  default:
                    je === Me && Ue.charCodeAt(Te + 1) === ue ? (Ke = Ue.indexOf("*/", Te + 2) + 1, 0 === Ke && (we || ne ? Ke = Ue.length : Ge("comment")), Ae = ["comment", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke) : (Ve.lastIndex = Te + 1, Ve.test(Ue), Ke = 0 === Ve.lastIndex ? Ue.length - 1 : Ve.lastIndex - 2, Ae = ["word", Ue.slice(Te, Ke + 1), Te, Ke], oe.push(Ae), Te = Ke)
                }
                return Te++, Ae
              },
              position: function() {
                return Te
              }
            }
          }, aP
        }(),
        Ne = pN(),
        Me = TN(),
        qe = oN(),
        ye = GN();
      const Ye = {
        empty: !0,
        space: !0
      };
      return lN = class {
        constructor(ee) {
          this.input = ee, this.root = new qe, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ee,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ee) {
          let Pe, Ne, qe, ye = new Me;
          ye.name = ee[1].slice(1), "" === ye.name && this.unnamedAtrule(ye, ee), this.init(ye, ee[2]);
          let Ye = !1,
            te = !1,
            le = [],
            se = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Pe = (ee = this.tokenizer.nextToken())[0], "(" === Pe || "[" === Pe ? se.push("(" === Pe ? ")" : "]") : "{" === Pe && se.length > 0 ? se.push("}") : Pe === se[se.length - 1] && se.pop(), 0 === se.length) {
              if (";" === Pe) {
                ye.source.end = this.oV(ee[2]), ye.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Pe) {
                te = !0;
                break
              }
              if ("}" === Pe) {
                if (le.length > 0) {
                  for (qe = le.length - 1, Ne = le[qe]; Ne && "space" === Ne[0];) Ne = le[--qe];
                  Ne && (ye.source.end = this.oV(Ne[3] || Ne[2]), ye.source.end.offset++)
                }
                this.end(ee);
                break
              }
              le.push(ee)
            } else le.push(ee);
            if (this.tokenizer.endOfFile()) {
              Ye = !0;
              break
            }
          }
          ye.raws.between = this.spacesAndCommentsFromEnd(le), le.length ? (ye.raws.afterName = this.spacesAndCommentsFromStart(le), this.raw(ye, "params", le), Ye && (ee = le[le.length - 1], ye.source.end = this.oV(ee[3] || ee[2]), ye.source.end.offset++, this.spaces = ye.raws.between, ye.raws.between = "")) : (ye.raws.afterName = "", ye.params = ""), te && (ye.nodes = [], this.current = ye)
        }
        checkMissedSemicolon(ee) {
          let Pe = this.colon(ee);
          if (!1 === Pe) return;
          let Ne, Me = 0;
          for (let qe = Pe - 1; qe >= 0 && (Ne = ee[qe], "space" === Ne[0] || (Me += 1, 2 !== Me)); qe--);
          throw this.input.error("Missed semicolon", "word" === Ne[0] ? Ne[3] + 1 : Ne[2])
        }
        colon(ee) {
          let Pe, Ne, Me, qe = 0;
          for (let [ye, Ye] of ee.entries()) {
            if (Pe = Ye, Ne = Pe[0], "(" === Ne && (qe += 1), ")" === Ne && (qe -= 1), 0 === qe && ":" === Ne) {
              if (Me) {
                if ("word" === Me[0] && "progid" === Me[1]) continue;
                return ye
              }
              this.doubleColon(Pe)
            }
            Me = Pe
          }
          return !1
        }
        comment(ee) {
          let Pe = new Ne;
          this.init(Pe, ee[2]), Pe.source.end = this.oV(ee[3] || ee[2]), Pe.source.end.offset++;
          let Me = ee[1].slice(2, -2);
          if (/^\s*$/.test(Me)) Pe.text = "", Pe.raws.left = Me, Pe.raws.right = "";
          else {
            let ee = Me.match(/^(\s*)([^]*\S)(\s*)$/);
            Pe.text = ee[2], Pe.raws.left = ee[1], Pe.raws.right = ee[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Pe(this.input)
        }
        decl(Pe, Ne) {
          let Me = new ee;
          this.init(Me, Pe[0][2]);
          let qe, ye = Pe[Pe.length - 1];
          for (";" === ye[0] && (this.semicolon = !0, Pe.pop()), Me.source.end = this.oV(ye[3] || ye[2] || function(ee) {
              for (let Pe = ee.length - 1; Pe >= 0; Pe--) {
                let Ne = ee[Pe],
                  Me = Ne[3] || Ne[2];
                if (Me) return Me
              }
            }(Pe)), Me.source.end.offset++;
            "word" !== Pe[0][0];) 1 === Pe.length && this.unknownWord(Pe), Me.raws.before += Pe.shift()[1];
          for (Me.source.start = this.oV(Pe[0][2]), Me.prop = ""; Pe.length;) {
            let ee = Pe[0][0];
            if (":" === ee || "space" === ee || "comment" === ee) break;
            Me.prop += Pe.shift()[1]
          }
          for (Me.raws.between = ""; Pe.length;) {
            if (qe = Pe.shift(), ":" === qe[0]) {
              Me.raws.between += qe[1];
              break
            }
            "word" === qe[0] && /\w/.test(qe[1]) && this.unknownWord([qe]), Me.raws.between += qe[1]
          }
          "_" !== Me.prop[0] && "*" !== Me.prop[0] || (Me.raws.before += Me.prop[0], Me.prop = Me.prop.slice(1));
          let Ye, te = [];
          for (; Pe.length && (Ye = Pe[0][0], "space" === Ye || "comment" === Ye);) te.push(Pe.shift());
          this.precheckMissedSemicolon(Pe);
          for (let ee = Pe.length - 1; ee >= 0; ee--) {
            if (qe = Pe[ee], "!important" === qe[1].toLowerCase()) {
              Me.important = !0;
              let Ne = this.stringFrom(Pe, ee);
              Ne = this.spacesFromEnd(Pe) + Ne, " !important" !== Ne && (Me.raws.important = Ne);
              break
            }
            if ("important" === qe[1].toLowerCase()) {
              let Ne = Pe.slice(0),
                qe = "";
              for (let Pe = ee; Pe > 0; Pe--) {
                let ee = Ne[Pe][0];
                if (0 === qe.trim().indexOf("!") && "space" !== ee) break;
                qe = Ne.pop()[1] + qe
              }
              0 === qe.trim().indexOf("!") && (Me.important = !0, Me.raws.important = qe, Pe = Ne)
            }
            if ("space" !== qe[0] && "comment" !== qe[0]) break
          }
          Pe.some((ee => "space" !== ee[0] && "comment" !== ee[0])) && (Me.raws.between += te.map((ee => ee[1])).join(""), te = []), this.raw(Me, "value", te.concat(Pe), Ne), Me.value.includes(":") && !Ne && this.checkMissedSemicolon(Pe)
        }
        doubleColon(ee) {
          throw this.input.error("Double colon", {
            offset: ee[2]
          }, {
            offset: ee[2] + ee[1].length
          })
        }
        emptyRule(ee) {
          let Pe = new ye;
          this.init(Pe, ee[2]), Pe.selector = "", Pe.raws.between = "", this.current = Pe
        }
        end(ee) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oV(ee[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ee)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oV(this.tokenizer.position())
        }
        freeSemicolon(ee) {
          if (this.spaces += ee[1], this.current.nodes) {
            let ee = this.current.nodes[this.current.nodes.length - 1];
            ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        oV(ee) {
          let Pe = this.input.fromOffset(ee);
          return {
            column: Pe.col,
            line: Pe.line,
            offset: ee
          }
        }
        init(ee, Pe) {
          this.current.push(ee), ee.source = {
            input: this.input,
            start: this.oV(Pe)
          }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
        }
        other(ee) {
          let Pe = !1,
            Ne = null,
            Me = !1,
            qe = null,
            ye = [],
            Ye = ee[1].startsWith("--"),
            te = [],
            le = ee;
          for (; le;) {
            if (Ne = le[0], te.push(le), "(" === Ne || "[" === Ne) qe || (qe = le), ye.push("(" === Ne ? ")" : "]");
            else if (Ye && Me && "{" === Ne) qe || (qe = le), ye.push("}");
            else if (0 === ye.length) {
              if (";" === Ne) {
                if (Me) return void this.decl(te, Ye);
                break
              }
              if ("{" === Ne) return void this.rule(te);
              if ("}" === Ne) {
                this.tokenizer.back(te.pop()), Pe = !0;
                break
              }
              ":" === Ne && (Me = !0)
            } else Ne === ye[ye.length - 1] && (ye.pop(), 0 === ye.length && (qe = null));
            le = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Pe = !0), ye.length > 0 && this.unclosedBracket(qe), Pe && Me) {
            if (!Ye)
              for (; te.length && (le = te[te.length - 1][0], "space" === le || "comment" === le);) this.tokenizer.back(te.pop());
            this.decl(te, Ye)
          } else this.unknownWord(te)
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
        raw(ee, Pe, Ne, Me) {
          let qe, ye, te, le, se = Ne.length,
            Qe = "",
            xe = !0;
          for (let Re = 0; Re < se; Re += 1) qe = Ne[Re], ye = qe[0], "space" !== ye || Re !== se - 1 || Me ? "comment" === ye ? (le = Ne[Re - 1] ? Ne[Re - 1][0] : "empty", te = Ne[Re + 1] ? Ne[Re + 1][0] : "empty", Ye[le] || Ye[te] || "," === Qe.slice(-1) ? xe = !1 : Qe += qe[1]) : Qe += qe[1] : xe = !1;
          if (!xe) {
            let Me = Ne.reduce(((ee, Pe) => ee + Pe[1]), "");
            ee.raws[Pe] = {
              raw: Me,
              value: Qe
            }
          }
          ee[Pe] = Qe
        }
        rule(ee) {
          ee.pop();
          let Pe = new ye;
          this.init(Pe, ee[0][2]), Pe.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Pe, "selector", ee), this.current = Pe
        }
        spacesAndCommentsFromEnd(ee) {
          let Pe, Ne = "";
          for (; ee.length && (Pe = ee[ee.length - 1][0], "space" === Pe || "comment" === Pe);) Ne = ee.pop()[1] + Ne;
          return Ne
        }
        spacesAndCommentsFromStart(ee) {
          let Pe, Ne = "";
          for (; ee.length && (Pe = ee[0][0], "space" === Pe || "comment" === Pe);) Ne += ee.shift()[1];
          return Ne
        }
        spacesFromEnd(ee) {
          let Pe, Ne = "";
          for (; ee.length && (Pe = ee[ee.length - 1][0], "space" === Pe);) Ne = ee.pop()[1] + Ne;
          return Ne
        }
        stringFrom(ee, Pe) {
          let Ne = "";
          for (let Me = Pe; Me < ee.length; Me++) Ne += ee[Me][1];
          return ee.splice(Pe, ee.length - Pe), Ne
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
        unnamedAtrule(ee, Pe) {
          throw this.input.error("At-rule without name", {
            offset: Pe[2]
          }, {
            offset: Pe[2] + Pe[1].length
          })
        }
      }
    }

    function BN() {
      if (xN) return QN;
      xN = 1;
      let ee = AN(),
        Pe = rN(),
        Ne = JN();

      function Me(ee, Me) {
        let qe = new Ne(ee, Me),
          ye = new Pe(qe);
        try {
          ye.parse()
        } catch (Ye) {
          throw Ye
        }
        return ye.root
      }
      return QN = Me, Me.default = Me, ee.registerParse(Me), QN
    }

    function CN() {
      if (LN) return RN;
      LN = 1;
      let {
        isClean: ee,
        my: Pe
      } = ZN(), Ne = vN(), Me = KN(), qe = AN(), ye = nN(), Ye = (UN(), EN()), te = BN(), le = oN();
      const se = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Qe = {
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
        xe = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Re(ee) {
        return "object" === typeof ee && "function" === typeof ee.then
      }

      function Le(ee) {
        let Pe = !1,
          Ne = se[ee.type];
        return "decl" === ee.type ? Pe = ee.prop.toLowerCase() : "atrule" === ee.type && (Pe = ee.name.toLowerCase()), Pe && ee.append ? [Ne, Ne + "-" + Pe, 0, Ne + "Exit", Ne + "Exit-" + Pe] : Pe ? [Ne, Ne + "-" + Pe, Ne + "Exit", Ne + "Exit-" + Pe] : ee.append ? [Ne, 0, Ne + "Exit"] : [Ne, Ne + "Exit"]
      }

      function me(ee) {
        let Pe;
        return Pe = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : Le(ee), {
          eventIndex: 0,
          events: Pe,
          iterator: 0,
          node: ee,
          visitorIndex: 0,
          visitors: []
        }
      }

      function he(Pe) {
        return Pe[ee] = !1, Pe.nodes && Pe.nodes.forEach((ee => he(ee))), Pe
      }
      let ue = {};
      class He {
        constructor(ee, Ne, Me) {
          let ye;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ne || null === Ne || "root" !== Ne.type && "document" !== Ne.type)
            if (Ne instanceof He || Ne instanceof Ye) ye = he(Ne.root), Ne.map && ("undefined" === typeof Me.map && (Me.map = {}), Me.map.inline || (Me.map.inline = !1), Me.map.prev = Ne.map);
            else {
              let ee = te;
              Me.syntax && (ee = Me.syntax.parse), Me.parser && (ee = Me.parser), ee.parse && (ee = ee.parse);
              try {
                ye = ee(Ne, Me)
              } catch (le) {
                this.processed = !0, this.error = le
              }
              ye && !ye[Pe] && qe.rebuild(ye)
            }
          else ye = he(Ne);
          this.result = new Ye(ee, ye, Me), this.helpers = {
            ...ue,
            postcss: ue,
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
        handleError(ee, Pe) {
          let Ne = this.result.lastPlugin;
          try {
            Pe && Pe.addToError(ee), this.error = ee, "CssSyntaxError" !== ee.name || ee.plugin ? Ne.postcssVersion : (ee.plugin = Ne.postcssPlugin, ee.setMessage())
          } catch (Me) {
            console && console.error && console.error(Me)
          }
          return ee
        }
        prepareVisitors() {
          this.listeners = {};
          let ee = (ee, Pe, Ne) => {
            this.listeners[Pe] || (this.listeners[Pe] = []), this.listeners[Pe].push([ee, Ne])
          };
          for (let Pe of this.plugins)
            if ("object" === typeof Pe)
              for (let Ne in Pe) {
                if (!Qe[Ne] && /^[A-Z]/.test(Ne)) throw new Error(`Unknown event ${Ne} in ${Pe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xe[Ne])
                  if ("object" === typeof Pe[Ne])
                    for (let Me in Pe[Ne]) ee(Pe, "*" === Me ? Ne : Ne + "-" + Me.toLowerCase(), Pe[Ne][Me]);
                  else "function" === typeof Pe[Ne] && ee(Pe, Ne, Pe[Ne])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ee = 0; ee < this.plugins.length; ee++) {
            let Ne = this.plugins[ee],
              Me = this.runOnRoot(Ne);
            if (Re(Me)) try {
              await Me
            } catch (Pe) {
              throw this.handleError(Pe)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pe = this.result.root;
            for (; !Pe[ee];) {
              Pe[ee] = !0;
              let Me = [me(Pe)];
              for (; Me.length > 0;) {
                let ee = this.visitTick(Me);
                if (Re(ee)) try {
                  await ee
                } catch (Ne) {
                  let ee = Me[Me.length - 1].node;
                  throw this.handleError(Ne, ee)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ee, Me] of this.listeners.OnceExit) {
                this.result.lastPlugin = ee;
                try {
                  if ("document" === Pe.type) {
                    let ee = Pe.nodes.map((ee => Me(ee, this.helpers)));
                    await Promise.all(ee)
                  } else await Me(Pe, this.helpers)
                } catch (Ne) {
                  throw this.handleError(Ne)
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
                let Pe = this.result.root.nodes.map((Pe => ee.Once(Pe, this.helpers)));
                return Re(Pe[0]) ? Promise.all(Pe) : Pe
              }
              return ee.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ee) return ee(this.result.root, this.result)
          } catch (Pe) {
            throw this.handleError(Pe)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ee = this.result.opts,
            Pe = Me;
          ee.syntax && (Pe = ee.syntax.stringify), ee.stringifier && (Pe = ee.stringifier), Pe.stringify && (Pe = Pe.stringify);
          let qe = new Ne(Pe, this.result.root, this.result.opts).generate();
          return this.result.css = qe[0], this.result.map = qe[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ee of this.plugins) {
            if (Re(this.runOnRoot(ee))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pe = this.result.root;
            for (; !Pe[ee];) Pe[ee] = !0, this.walkSync(Pe);
            if (this.listeners.OnceExit)
              if ("document" === Pe.type)
                for (let ee of Pe.nodes) this.visitSync(this.listeners.OnceExit, ee);
              else this.visitSync(this.listeners.OnceExit, Pe)
          }
          return this.result
        }
        then(ee, Pe) {
          return this.async().then(ee, Pe)
        }
        toString() {
          return this.css
        }
        visitSync(ee, Pe) {
          for (let [Me, qe] of ee) {
            let ee;
            this.result.lastPlugin = Me;
            try {
              ee = qe(Pe, this.helpers)
            } catch (Ne) {
              throw this.handleError(Ne, Pe.proxyOf)
            }
            if ("root" !== Pe.type && "document" !== Pe.type && !Pe.parent) return !0;
            if (Re(ee)) throw this.getAsyncError()
          }
        }
        visitTick(Pe) {
          let Ne = Pe[Pe.length - 1],
            {
              node: Me,
              visitors: qe
            } = Ne;
          if ("root" !== Me.type && "document" !== Me.type && !Me.parent) return void Pe.pop();
          if (qe.length > 0 && Ne.visitorIndex < qe.length) {
            let [ee, Pe] = qe[Ne.visitorIndex];
            Ne.visitorIndex += 1, Ne.visitorIndex === qe.length && (Ne.visitors = [], Ne.visitorIndex = 0), this.result.lastPlugin = ee;
            try {
              return Pe(Me.toProxy(), this.helpers)
            } catch (Ye) {
              throw this.handleError(Ye, Me)
            }
          }
          if (0 !== Ne.iterator) {
            let qe, ye = Ne.iterator;
            for (; qe = Me.nodes[Me.indexes[ye]];)
              if (Me.indexes[ye] += 1, !qe[ee]) return qe[ee] = !0, void Pe.push(me(qe));
            Ne.iterator = 0, delete Me.indexes[ye]
          }
          let ye = Ne.events;
          for (; Ne.eventIndex < ye.length;) {
            let Pe = ye[Ne.eventIndex];
            if (Ne.eventIndex += 1, 0 === Pe) return void(Me.nodes && Me.nodes.length && (Me[ee] = !0, Ne.iterator = Me.getIterator()));
            if (this.listeners[Pe]) return void(Ne.visitors = this.listeners[Pe])
          }
          Pe.pop()
        }
        walkSync(Pe) {
          Pe[ee] = !0;
          let Ne = Le(Pe);
          for (let Me of Ne)
            if (0 === Me) Pe.nodes && Pe.each((Pe => {
              Pe[ee] || this.walkSync(Pe)
            }));
            else {
              let ee = this.listeners[Me];
              if (ee && this.visitSync(ee, Pe.toProxy())) return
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
      return He.registerPostcss = ee => {
        ue = ee
      }, RN = He, He.default = He, le.registerLazyResult(He), ye.registerLazyResult(He), RN
    }

    function fN() {
      if (HN) return uN;
      HN = 1;
      let ee = function() {
          if (hN) return mN;
          hN = 1;
          let ee = vN(),
            Pe = KN(),
            Ne = (UN(), BN());
          const Me = EN();
          class qe {
            constructor(Ne, qe, ye) {
              let Ye;
              qe = qe.toString(), this.stringified = !1, this._processor = Ne, this._css = qe, this._opts = ye, this._map = void 0;
              let te = Pe;
              this.result = new Me(this._processor, Ye, this._opts), this.result.css = qe;
              let le = this;
              Object.defineProperty(this.result, "root", {
                get: () => le.root
              });
              let se = new ee(te, Ye, this._opts, qe);
              if (se.isMap()) {
                let [ee, Pe] = se.generate();
                ee && (this.result.css = ee), Pe && (this.result.map = Pe)
              } else se.clearAnnotation(), this.result.css = se.css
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
            then(ee, Pe) {
              return this.async().then(ee, Pe)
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
              let ee, Pe = Ne;
              try {
                ee = Pe(this._css, this._opts)
              } catch (Me) {
                this.error = Me
              }
              if (this.error) throw this.error;
              return this._root = ee, ee
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return mN = qe, qe.default = qe, mN
        }(),
        Pe = CN(),
        Ne = nN(),
        Me = oN();
      class qe {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ee)
        }
        normalize(ee) {
          let Pe = [];
          for (let Ne of ee)
            if (!0 === Ne.postcss ? Ne = Ne() : Ne.postcss && (Ne = Ne.postcss), "object" === typeof Ne && Array.isArray(Ne.plugins)) Pe = Pe.concat(Ne.plugins);
            else if ("object" === typeof Ne && Ne.postcssPlugin) Pe.push(Ne);
          else if ("function" === typeof Ne) Pe.push(Ne);
          else {
            if ("object" !== typeof Ne || !Ne.parse && !Ne.stringify) throw new Error(Ne + " is not a PostCSS plugin")
          }
          return Pe
        }
        process(Ne) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Me.parser || Me.stringifier || Me.syntax ? new Pe(this, Ne, Me) : new ee(this, Ne, Me)
        }
        use(ee) {
          return this.plugins = this.plugins.concat(this.normalize([ee])), this
        }
      }
      return uN = qe, qe.default = qe, Me.registerProcessor(qe), Ne.registerProcessor(qe), uN
    }
    const IN = RP(function() {
      if (FN) return VN;
      FN = 1;
      let ee = VP(),
        Pe = WN(),
        Ne = CN(),
        Me = AN(),
        qe = fN(),
        ye = KN(),
        Ye = function() {
          if (dN) return XN;
          dN = 1;
          let ee = WN(),
            Pe = DN(),
            Ne = pN(),
            Me = TN(),
            qe = JN(),
            ye = oN(),
            Ye = GN();

          function te(le, se) {
            if (Array.isArray(le)) return le.map((ee => te(ee)));
            let {
              inputs: Qe,
              ...xe
            } = le;
            if (Qe) {
              se = [];
              for (let ee of Qe) {
                let Ne = {
                  ...ee,
                  __proto__: qe.prototype
                };
                Ne.map && (Ne.map = {
                  ...Ne.map,
                  __proto__: Pe.prototype
                }), se.push(Ne)
              }
            }
            if (xe.nodes && (xe.nodes = le.nodes.map((ee => te(ee, se)))), xe.source) {
              let {
                inputId: ee,
                ...Pe
              } = xe.source;
              xe.source = Pe, null != ee && (xe.source.input = se[ee])
            }
            if ("root" === xe.type) return new ye(xe);
            if ("decl" === xe.type) return new ee(xe);
            if ("rule" === xe.type) return new Ye(xe);
            if ("comment" === xe.type) return new Ne(xe);
            if ("atrule" === xe.type) return new Me(xe);
            throw new Error("Unknown node type: " + le.type)
          }
          return XN = te, te.default = te, XN
        }(),
        te = nN(),
        le = wN(),
        se = pN(),
        Qe = TN(),
        xe = EN(),
        Re = JN(),
        Le = BN(),
        me = gN(),
        he = GN(),
        ue = oN(),
        He = zN();

      function Xe() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return 1 === Pe.length && Array.isArray(Pe[0]) && (Pe = Pe[0]), new qe(Pe)
      }
      return Xe.plugin = function(ee, Pe) {
        let Ne, Me = !1;

        function ye() {
          console && console.warn && !Me && (Me = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Ne = Pe(...arguments);
          return Ne.postcssPlugin = ee, Ne.postcssVersion = (new qe).version, Ne
        }
        return Object.defineProperty(ye, "postcss", {
          get: () => (Ne || (Ne = ye()), Ne)
        }), ye.process = function(ee, Pe, Ne) {
          return Xe([ye(Ne)]).process(ee, Pe)
        }, ye
      }, Xe.stringify = ye, Xe.parse = Le, Xe.fromJSON = Ye, Xe.list = me, Xe.comment = ee => new se(ee), Xe.atRule = ee => new Qe(ee), Xe.decl = ee => new Pe(ee), Xe.rule = ee => new he(ee), Xe.root = ee => new ue(ee), Xe.document = ee => new te(ee), Xe.CssSyntaxError = ee, Xe.Declaration = Pe, Xe.Mqe = Me, Xe.Processor = qe, Xe.Document = te, Xe.Comment = se, Xe.Warning = le, Xe.AtRule = Qe, Xe.Result = xe, Xe.Input = Re, Xe.Rule = he, Xe.Root = ue, Xe.Node = He, Ne.registerPostcss(Xe), VN = Xe, Xe.default = Xe, VN
    }());
    IN.stringify, IN.fromJSON, IN.plugin, IN.parse, IN.list, IN.document, IN.comment, IN.atRule, IN.rule, IN.decl, IN.root, IN.CssSyntaxError, IN.Declaration, IN.Mqe, IN.Processor, IN.Document, IN.Comment, IN.Warning, IN.AtRule, IN.Result, IN.Input, IN.Rule, IN.Root, IN.Node;
    const iN = {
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

    function ON(ee, Pe) {
      const Ne = null == Pe ? void 0 : Pe.stylesWithHoverClass.get(ee);
      if (Ne) return Ne;
      let Me = ee;
      try {
        Me = IN([QP, xP]).process(ee).css
      } catch (qe) {
        console.warn("Failed to adapt css for replay", qe)
      }
      return null == Pe || Pe.stylesWithHoverClass.set(ee, Me), Me
    }

    function cN() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const aN = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      bN = new WeakSet;

    function eM(ee) {
      if (ee.UNSAFE_allowUnprotectedRebuild) return;
      const Pe = ee.doc.defaultView;
      if (Pe && (!bN.has(ee.doc) || ! function(ee) {
          if (!ee || "IFRAME" !== ee.tagName) return !1;
          if (!("sandbox" in ee)) return !1;
          const Pe = Array.from(ee.sandbox);
          return 1 === Pe.length && "allow-same-origin" === Pe[0]
        }(Pe.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function PM(ee, Pe, Ne, Me) {
      const {
        doc: qe,
        hackCss: ye,
        cache: Ye
      } = Me;
      ee.childNodes.length ? function(ee, Pe, Ne, Me) {
        const qe = [];
        for (const Qe of ee.childNodes) Qe.type === le.Text && qe.push(Qe);
        const ye = Pe.split("/* rr_split */");
        for (; ye.length > 1 && ye.length > qe.length;) ye.splice(-2, 2, ye.slice(-2).join(""));
        let Ye = "";
        Ne && (Ye = ON(ye.join(""), Me));
        let te = 0,
          se = -1;
        for (let le = 0; le < qe.length && le !== ye.length; le++) {
          const ee = qe[le];
          let Pe = ye[le];
          const Me = le < ye.length - 1 ? ye[le + 1] : null;
          if (Ne && Me) {
            let ee = te,
              Ne = Me.length;
            Ne = Math.min(Ne, 30);
            let qe = !1;
            for (; Ne > 2; Ne--) {
              const Pe = Me.substring(0, Ne),
                ye = Ye.substring(te).indexOf(Pe);
              if (qe = -1 !== ye, qe) {
                ee += ye;
                break
              }
            }
            qe || (ee += Pe.length), Pe = Ye.substring(te, ee), te = ee
          } else Ne && (Pe = Ye.substring(te)); - 1 !== se && (Pe = Pe.substring(se)), Me && (-1 !== se || Pe.endsWith("0p") && Me.startsWith("x")) && (se = Me.indexOf("}"), -1 !== se && (se += 1, Pe += Me.substring(0, se))), ee.textContent = Pe
        }
      }(ee, Ne, ye, Ye) : (ye && (Ne = ON(Ne, Ye)), Pe.appendChild(qe.createTextNode(Ne)))
    }

    function NM(ee, Pe) {
      var Ne;
      const {
        doc: Me,
        hackCss: qe,
        cache: ye
      } = Pe;
      switch (ee.type) {
        case le.Document:
          return Me.implementation.createDocument(null, "", null);
        case le.DocumentType:
          return Me.implementation.createDocumentType(ee.name || "html", ee.publicId, ee.systemId);
        case le.Element: {
          const qe = function(ee) {
            let Pe = iN[ee.tagName] ? iN[ee.tagName] : ee.tagName;
            return "link" === Pe && ee.attributes._cssText && (Pe = "style"), Pe
          }(ee);
          let ye;
          ee.isSVG ? ye = Me.createElementNS("http://www.w3.org/2000/svg", qe) : (ee.isCustom && (null == (Ne = Me.defaultView) ? void 0 : Ne.customElements) && !Me.defaultView.customElements.get(ee.tagName) && Me.defaultView.customElements.define(ee.tagName, class extends Me.defaultView.HTMLElement {}), ye = Me.createElement(qe));
          const te = {};
          for (const Ne in ee.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ee.attributes, Ne)) continue;
            let le = ee.attributes[Ne];
            if (("option" !== qe || "selected" !== Ne || !1 !== le) && null !== le)
              if (!0 === le && (le = ""), Ne.startsWith("rr_")) te[Ne] = le;
              else {
                if ("string" !== typeof le);
                else {
                  if ("style" === qe && "_cssText" === Ne) {
                    PM(ee, ye, le, Pe);
                    continue
                  }
                  if ("textarea" === qe && "value" === Ne) {
                    ye.appendChild(Me.createTextNode(le)), ee.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ee.isSVG && "xlink:href" === Ne) ye.setAttributeNS("http://www.w3.org/1999/xlink", Ne, le.toString());
                  else if ("onload" === Ne || "onclick" === Ne || "onmouse" === Ne.substring(0, 7)) ye.setAttribute("_" + Ne, le.toString());
                  else {
                    if ("meta" === qe && "Content-Security-Policy" === ee.attributes["http-equiv"] && "content" === Ne) {
                      ye.setAttribute("csp-content", le.toString());
                      continue
                    }
                    "link" === qe && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === qe && "prefetch" === ee.attributes.rel && "string" === typeof ee.attributes.href && "js" === ve(ee.attributes.href) || ("img" === qe && ee.attributes.srcset && ee.attributes.rr_dataURL ? ye.setAttribute("rrweb-original-srcset", ee.attributes.srcset) : ye.setAttribute(Ne, le.toString()))
                  }
                } catch (Ye) {}
              }
          }
          for (const Pe in te) {
            const Ne = te[Pe];
            if ("canvas" === qe && "rr_dataURL" === Pe) {
              const ee = Me.createElement("img");
              ee.onload = () => {
                const Pe = ye.getContext("2d");
                Pe && Pe.drawImage(ee, 0, 0, ee.width, ee.height)
              }, ee.src = Ne.toString(), ye.RRNodeType && (ye.rr_dataURL = Ne.toString())
            } else if ("img" === qe && "rr_dataURL" === Pe) {
              const Pe = ye;
              Pe.currentSrc.startsWith("data:") || (Pe.setAttribute("rrweb-original-src", ee.attributes.src), Pe.src = Ne.toString())
            }
            if ("rr_width" === Pe) ye.style.setProperty("width", Ne.toString());
            else if ("rr_height" === Pe) ye.style.setProperty("height", Ne.toString());
            else if ("rr_mediaCurrentTime" === Pe && "number" === typeof Ne) ye.currentTime = Ne;
            else if ("rr_mediaState" === Pe) switch (Ne) {
              case "played":
                ye.play().catch((ee => console.warn("media playback error", ee)));
                break;
              case "paused":
                ye.pause()
            } else "rr_mediaPlaybackRate" === Pe && "number" === typeof Ne ? ye.playbackRate = Ne : "rr_mediaMuted" === Pe && "boolean" === typeof Ne ? ye.muted = Ne : "rr_mediaLoop" === Pe && "boolean" === typeof Ne ? ye.loop = Ne : "rr_mediaVolume" === Pe && "number" === typeof Ne ? ye.volume = Ne : "rr_open_mode" === Pe && ye.setAttribute("rr_open_mode", Ne)
          }
          if (ee.isShadowHost)
            if (ye.shadowRoot)
              for (; ye.shadowRoot.firstChild;) ye.shadowRoot.removeChild(ye.shadowRoot.firstChild);
            else ye.attachShadow({
              mode: "open"
            });
          return "input" !== qe && "textarea" !== qe || ye.setAttribute("autocomplete", "off"), ye
        }
        case le.Text:
          return ee.isStyle && qe ? Me.createTextNode(ON(ee.textContent, ye)) : Me.createTextNode(ee.textContent);
        case le.CDATA:
          return Me.createCDATASection(ee.textContent);
        case le.Comment:
          return Me.createComment(ee.textContent);
        default:
          return null
      }
    }

    function MM(ee, Pe) {
      const {
        doc: Ne,
        mirror: Me,
        skipChild: qe = !1,
        hackCss: ye = !0,
        afterAppend: Ye,
        cache: te
      } = Pe;
      if (Me.has(ee.id)) {
        const Pe = Me.WU(ee.id),
          Ne = Me.getMeta(Pe);
        if (Qe = ee, (se = Ne) && Qe && se.type === Qe.type && (se.type === le.Document ? se.compatMode === Qe.compatMode : se.type === le.DocumentType ? se.name === Qe.name && se.publicId === Qe.publicId && se.systemId === Qe.systemId : se.type === le.Comment || se.type === le.Text || se.type === le.CDATA ? se.textContent === Qe.textContent : se.type === le.Element && se.tagName === Qe.tagName && JSON.stringify(se.attributes) === JSON.stringify(Qe.attributes) && se.isSVG === Qe.isSVG && se.needBlock === Qe.needBlock)) return Me.WU(ee.id)
      }
      var se, Qe;
      let xe = NM(ee, {
        doc: Ne,
        hackCss: ye,
        cache: te
      });
      if (!xe) return null;
      if (ee.rootId && Me.WU(ee.rootId) !== Ne && Me.replace(ee.rootId, Ne), ee.type === le.Document && (Ne.close(), Ne.open(), "BackCompat" === ee.compatMode && ee.childNodes && ee.childNodes[0].type !== le.DocumentType && (ee.childNodes[0].type === le.Element && "xmlns" in ee.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ee.childNodes[0].attributes.xmlns ? Ne.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Ne.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), xe = Ne), Me.add(xe, ee), (ee.type === le.Document || ee.type === le.Element) && !qe)
        for (const Re of ee.childNodes) {
          const Pe = MM(Re, {
            doc: Ne,
            mirror: Me,
            skipChild: !1,
            hackCss: ye,
            afterAppend: Ye,
            cache: te
          });
          if (Pe) {
            if (Re.isShadow && Ve(xe) && xe.shadowRoot) xe.shadowRoot.appendChild(Pe);
            else if (ee.type === le.Document && Re.type == le.Element) {
              const ee = Pe;
              let Ne = null;
              ee.childNodes.forEach((ee => {
                "BODY" === ee.nodeName && (Ne = ee)
              })), Ne ? (ee.removeChild(Ne), xe.appendChild(Pe), ee.appendChild(Ne)) : xe.appendChild(Pe)
            } else xe.appendChild(Pe);
            Ye && Ye(Pe, Re.id)
          } else console.warn("Failed to rebuild", Re)
        }
      return xe
    }

    function qM(ee, Pe) {
      eM(Pe);
      const {
        doc: Ne,
        onVisit: Me,
        hackCss: qe = !0,
        afterAppend: ye,
        cache: Ye,
        mirror: te = new Ke
      } = Pe, se = MM(ee, {
        doc: Ne,
        mirror: te,
        skipChild: !1,
        hackCss: qe,
        afterAppend: ye,
        cache: Ye
      });
      return function(ee, Pe) {
        for (const Me of ee.getIds()) ee.has(Me) && (Ne = ee.WU(Me), Pe(Ne));
        var Ne
      }(te, (ee => {
        Me && Me(ee),
          function(ee, Pe) {
            const Ne = Pe.getMeta(ee);
            if ((null == Ne ? void 0 : Ne.type) !== le.Element) return;
            const Me = ee;
            for (const qe in Ne.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Ne.attributes, qe) || !qe.startsWith("rr_")) continue;
              const ee = Ne.attributes[qe];
              "rr_scrollLeft" === qe && (Me.scrollLeft = ee), "rr_scrollTop" === qe && (Me.scrollTop = ee)
            }
          }(ee, te)
      })), se
    }
    var yM = Object.defineProperty,
      YM = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? yM(ee, Pe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ne
      }) : ee[Pe] = Ne)(ee, "symbol" !== typeof Pe ? Pe + "" : Pe, Ne),
      tM = Object.defineProperty,
      lM = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? tM(ee, Pe, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ne
      }) : ee[Pe] = Ne)(ee, "symbol" !== typeof Pe ? Pe + "" : Pe, Ne);
    Date.now().toString();
    let sM = class {
      constructor() {
        lM(this, "idNodeMap", new Map), lM(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Pe;
        if (!ee) return -1;
        return (null == (Pe = this.getMeta(ee)) ? void 0 : Pe.id) ?? -1
      }
      WU(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Pe = this.getId(ee);
        this.idNodeMap.delete(Pe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Pe) {
        const Ne = Pe.id;
        this.idNodeMap.set(Ne, ee), this.nodeMetaMap.set(ee, Pe)
      }
      replace(ee, Pe) {
        const Ne = this.WU(ee);
        if (Ne) {
          const ee = this.nodeMetaMap.get(Ne);
          ee && this.nodeMetaMap.set(Pe, ee)
        }
        this.idNodeMap.set(ee, Pe)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function QM(ee) {
      return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
    }

    function xM(ee) {
      if (ee.__esModule) return ee;
      var Pe = ee.default;
      if ("function" == typeof Pe) {
        var Ne = function ee() {
          return this instanceof ee ? Reflect.construct(Pe, arguments, this.constructor) : Pe.apply(this, arguments)
        };
        Ne.prototype = Pe.prototype
      } else Ne = {};
      return Object.defineProperty(Ne, "__esModule", {
        value: !0
      }), Object.keys(ee).forEach((function(Pe) {
        var Me = Object.getOwnPropertyDescriptor(ee, Pe);
        Object.defineProperty(Ne, Pe, Me.get ? Me : {
          enumerable: !0,
          get: function() {
            return ee[Pe]
          }
        })
      })), Ne
    }
    var RM, LM = {
      exports: {}
    };

    function mM() {
      if (RM) return LM.exports;
      RM = 1;
      var ee = String,
        Pe = function() {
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
      return LM.exports = Pe(), LM.exports.createColors = Pe, LM.exports
    }
    const hM = xM(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var uM, HM;

    function XM() {
      if (HM) return uM;
      HM = 1;
      let ee = mM(),
        Pe = hM;
      class Ne extends Error {
        constructor(ee, Pe, Me, qe, ye, Ye) {
          super(ee), this.name = "CssSyntaxError", this.reason = ee, ye && (this.file = ye), qe && (this.source = qe), Ye && (this.plugin = Ye), "undefined" !== typeof Pe && "undefined" !== typeof Me && ("number" === typeof Pe ? (this.line = Pe, this.column = Me) : (this.line = Pe.line, this.column = Pe.column, this.endLine = Me.line, this.endColumn = Me.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ne)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ne) {
          if (!this.source) return "";
          let Me = this.source;
          null == Ne && (Ne = ee.isColorSupported), Pe && Ne && (Me = Pe(Me));
          let qe, ye, Ye = Me.split(/\r?\n/),
            te = Math.max(this.line - 3, 0),
            le = Math.min(this.line + 2, Ye.length),
            se = String(le).length;
          if (Ne) {
            let {
              bold: Pe,
              gray: Ne,
              red: Me
            } = ee.createColors(!0);
            qe = ee => Pe(Me(ee)), ye = ee => Ne(ee)
          } else qe = ye = ee => ee;
          return Ye.slice(te, le).map(((ee, Pe) => {
            let Ne = te + 1 + Pe,
              Me = " " + (" " + Ne).slice(-se) + " | ";
            if (Ne === this.line) {
              let Pe = ye(Me.replace(/\d/g, " ")) + ee.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return qe(">") + ye(Me) + ee + "\n " + Pe + qe("^")
            }
            return " " + ye(Me) + ee
          })).join("\n")
        }
        toString() {
          let ee = this.showSourceCode();
          return ee && (ee = "\n\n" + ee + "\n"), this.name + ": " + this.message + ee
        }
      }
      return uM = Ne, Ne.default = Ne, uM
    }
    var dM, VM, FM, SM, ZM, jM, KM, zM, WM, kM, DM, JM, vM, pM, AM, nM, UM, wM, EM, TM, oM, gM, GM, rM, BM, CM, fM, IM, iM, OM, cM, aM, bM, eq, Pq, Nq, Mq, qq, yq, Yq, tq, lq, sq, Qq, xq, Rq, Lq, mq, hq, uq, Hq, Xq, dq, Vq = {};

    function Fq() {
      return dM || (dM = 1, Vq.isClean = Symbol("isClean"), Vq.my = Symbol("my")), Vq
    }

    function Sq() {
      if (FM) return VM;
      FM = 1;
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
      class Pe {
        constructor(ee) {
          this.builder = ee
        }
        atrule(ee, Pe) {
          let Ne = "@" + ee.name,
            Me = ee.params ? this.rawValue(ee, "params") : "";
          if ("undefined" !== typeof ee.raws.afterName ? Ne += ee.raws.afterName : Me && (Ne += " "), ee.nodes) this.block(ee, Ne + Me);
          else {
            let qe = (ee.raws.between || "") + (Pe ? ";" : "");
            this.builder(Ne + Me + qe, ee)
          }
        }
        beforeAfter(ee, Pe) {
          let Ne;
          Ne = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Pe ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
          let Me = ee.parent,
            qe = 0;
          for (; Me && "root" !== Me.type;) qe += 1, Me = Me.parent;
          if (Ne.includes("\n")) {
            let Pe = this.raw(ee, null, "indent");
            if (Pe.length)
              for (let ee = 0; ee < qe; ee++) Ne += Pe
          }
          return Ne
        }
        block(ee, Pe) {
          let Ne, Me = this.raw(ee, "between", "beforeOpen");
          this.builder(Pe + Me + "{", ee, "start"), ee.nodes && ee.nodes.length ? (this.body(ee), Ne = this.raw(ee, "after")) : Ne = this.raw(ee, "after", "emptyBody"), Ne && this.builder(Ne), this.builder("}", ee, "end")
        }
        body(ee) {
          let Pe = ee.nodes.length - 1;
          for (; Pe > 0 && "comment" === ee.nodes[Pe].type;) Pe -= 1;
          let Ne = this.raw(ee, "semicolon");
          for (let Me = 0; Me < ee.nodes.length; Me++) {
            let qe = ee.nodes[Me],
              ye = this.raw(qe, "before");
            ye && this.builder(ye), this.stringify(qe, Pe !== Me || Ne)
          }
        }
        comment(ee) {
          let Pe = this.raw(ee, "left", "commentLeft"),
            Ne = this.raw(ee, "right", "commentRight");
          this.builder("/*" + Pe + ee.text + Ne + "*/", ee)
        }
        decl(ee, Pe) {
          let Ne = this.raw(ee, "between", "colon"),
            Me = ee.prop + Ne + this.rawValue(ee, "value");
          ee.important && (Me += ee.raws.important || " !important"), Pe && (Me += ";"), this.builder(Me, ee)
        }
        document(ee) {
          this.body(ee)
        }
        raw(Pe, Ne, Me) {
          let qe;
          if (Me || (Me = Ne), Ne && (qe = Pe.raws[Ne], "undefined" !== typeof qe)) return qe;
          let ye = Pe.parent;
          if ("before" === Me) {
            if (!ye || "root" === ye.type && ye.first === Pe) return "";
            if (ye && "document" === ye.type) return ""
          }
          if (!ye) return ee[Me];
          let Ye = Pe.root();
          if (Ye.rawCache || (Ye.rawCache = {}), "undefined" !== typeof Ye.rawCache[Me]) return Ye.rawCache[Me];
          if ("before" === Me || "after" === Me) return this.beforeAfter(Pe, Me);
          {
            let ee = "raw" + ((te = Me)[0].toUpperCase() + te.slice(1));
            this[ee] ? qe = this[ee](Ye, Pe) : Ye.walk((ee => {
              if (qe = ee.raws[Ne], "undefined" !== typeof qe) return !1
            }))
          }
          var te;
          return "undefined" === typeof qe && (qe = ee[Me]), Ye.rawCache[Me] = qe, qe
        }
        rawBeforeClose(ee) {
          let Pe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Pe = ee.raws.after, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawBeforeComment(ee, Pe) {
          let Ne;
          return ee.walkComments((ee => {
            if ("undefined" !== typeof ee.raws.before) return Ne = ee.raws.before, Ne.includes("\n") && (Ne = Ne.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ne ? Ne = this.raw(Pe, null, "beforeDecl") : Ne && (Ne = Ne.replace(/\S/g, "")), Ne
        }
        rawBeforeDecl(ee, Pe) {
          let Ne;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.before) return Ne = ee.raws.before, Ne.includes("\n") && (Ne = Ne.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ne ? Ne = this.raw(Pe, null, "beforeRule") : Ne && (Ne = Ne.replace(/\S/g, "")), Ne
        }
        rawBeforeOpen(ee) {
          let Pe;
          return ee.walk((ee => {
            if ("decl" !== ee.type && (Pe = ee.raws.between, "undefined" !== typeof Pe)) return !1
          })), Pe
        }
        rawBeforeRule(ee) {
          let Pe;
          return ee.walk((Ne => {
            if (Ne.nodes && (Ne.parent !== ee || ee.first !== Ne) && "undefined" !== typeof Ne.raws.before) return Pe = Ne.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
          })), Pe && (Pe = Pe.replace(/\S/g, "")), Pe
        }
        rawColon(ee) {
          let Pe;
          return ee.walkDecls((ee => {
            if ("undefined" !== typeof ee.raws.between) return Pe = ee.raws.between.replace(/[^\s:]/g, ""), !1
          })), Pe
        }
        rawEmptyBody(ee) {
          let Pe;
          return ee.walk((ee => {
            if (ee.nodes && 0 === ee.nodes.length && (Pe = ee.raws.after, "undefined" !== typeof Pe)) return !1
          })), Pe
        }
        rawIndent(ee) {
          if (ee.raws.indent) return ee.raws.indent;
          let Pe;
          return ee.walk((Ne => {
            let Me = Ne.parent;
            if (Me && Me !== ee && Me.parent && Me.parent === ee && "undefined" !== typeof Ne.raws.before) {
              let ee = Ne.raws.before.split("\n");
              return Pe = ee[ee.length - 1], Pe = Pe.replace(/\S/g, ""), !1
            }
          })), Pe
        }
        rawSemicolon(ee) {
          let Pe;
          return ee.walk((ee => {
            if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Pe = ee.raws.semicolon, "undefined" !== typeof Pe)) return !1
          })), Pe
        }
        rawValue(ee, Pe) {
          let Ne = ee[Pe],
            Me = ee.raws[Pe];
          return Me && Me.value === Ne ? Me.raw : Ne
        }
        root(ee) {
          this.body(ee), ee.raws.after && this.builder(ee.raws.after)
        }
        rule(ee) {
          this.block(ee, this.rawValue(ee, "selector")), ee.raws.ownSemicolon && this.builder(ee.raws.ownSemicolon, ee, "end")
        }
        stringify(ee, Pe) {
          if (!this[ee.type]) throw new Error("Unknown AST node type " + ee.type + ". Maybe you need to change PostCSS stringifier.");
          this[ee.type](ee, Pe)
        }
      }
      return VM = Pe, Pe.default = Pe, VM
    }

    function Zq() {
      if (ZM) return SM;
      ZM = 1;
      let ee = Sq();

      function Pe(Pe, Ne) {
        new ee(Ne).stringify(Pe)
      }
      return SM = Pe, Pe.default = Pe, SM
    }

    function jq() {
      if (KM) return jM;
      KM = 1;
      let {
        isClean: ee,
        my: Pe
      } = Fq(), Ne = XM(), Me = Sq(), qe = Zq();

      function ye(ee, Pe) {
        let Ne = new ee.constructor;
        for (let Me in ee) {
          if (!Object.prototype.hasOwnProperty.call(ee, Me)) continue;
          if ("proxyCache" === Me) continue;
          let qe = ee[Me],
            Ye = typeof qe;
          "parent" === Me && "object" === Ye ? Pe && (Ne[Me] = Pe) : "source" === Me ? Ne[Me] = qe : Array.isArray(qe) ? Ne[Me] = qe.map((ee => ye(ee, Ne))) : ("object" === Ye && null !== qe && (qe = ye(qe)), Ne[Me] = qe)
        }
        return Ne
      }
      class Ye {
        constructor() {
          let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ee] = !1, this[Pe] = !0;
          for (let ee in Ne)
            if ("nodes" === ee) {
              this.nodes = [];
              for (let Pe of Ne[ee]) "function" === typeof Pe.clone ? this.append(Pe.clone()) : this.append(Pe)
            } else this[ee] = Ne[ee]
        }
        addToError(ee) {
          if (ee.postcssNode = this, ee.stack && this.source && /\n\s{4}at /.test(ee.stack)) {
            let Pe = this.source;
            ee.stack = ee.stack.replace(/\n\s{4}at /, `$&${Pe.input.from}:${Pe.start.line}:${Pe.start.column}$&`)
          }
          return ee
        }
        after(ee) {
          return this.parent.insertAfter(this, ee), this
        }
        assign() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Pe in ee) this[Pe] = ee[Pe];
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
            Pe = ye(this);
          for (let Ne in ee) Pe[Ne] = ee[Ne];
          return Pe
        }
        cloneAfter() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pe = this.clone(ee);
          return this.parent.insertAfter(this, Pe), Pe
        }
        cloneBefore() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Pe = this.clone(ee);
          return this.parent.insertBefore(this, Pe), Pe
        }
        error(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ne,
              start: Me
            } = this.rangeBy(Pe);
            return this.source.input.error(ee, {
              column: Me.column,
              line: Me.line
            }, {
              column: Ne.column,
              line: Ne.line
            }, Pe)
          }
          return new Ne(ee)
        }
        getProxyProcessor() {
          return {
            get: (ee, Pe) => "proxyOf" === Pe ? ee : "root" === Pe ? () => ee.root().toProxy() : ee[Pe],
            set: (ee, Pe, Ne) => (ee[Pe] === Ne || (ee[Pe] = Ne, "prop" !== Pe && "value" !== Pe && "name" !== Pe && "params" !== Pe && "important" !== Pe && "text" !== Pe || ee.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ee]) {
            this[ee] = !1;
            let Pe = this;
            for (; Pe = Pe.parent;) Pe[ee] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee + 1]
        }
        positionBy(ee, Pe) {
          let Ne = this.source.start;
          if (ee.index) Ne = this.positionInside(ee.index, Pe);
          else if (ee.word) {
            let Me = (Pe = this.toString()).indexOf(ee.word); - 1 !== Me && (Ne = this.positionInside(Me, Pe))
          }
          return Ne
        }
        positionInside(ee, Pe) {
          let Ne = Pe || this.toString(),
            Me = this.source.start.column,
            qe = this.source.start.line;
          for (let ye = 0; ye < ee; ye++) "\n" === Ne[ye] ? (Me = 1, qe += 1) : Me += 1;
          return {
            column: Me,
            line: qe
          }
        }
        prev() {
          if (!this.parent) return;
          let ee = this.parent.index(this);
          return this.parent.nodes[ee - 1]
        }
        rangeBy(ee) {
          let Pe = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ne = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Pe.column + 1,
              line: Pe.line
            };
          if (ee.word) {
            let Me = this.toString(),
              qe = Me.indexOf(ee.word); - 1 !== qe && (Pe = this.positionInside(qe, Me), Ne = this.positionInside(qe + ee.word.length, Me))
          } else ee.start ? Pe = {
            column: ee.start.column,
            line: ee.start.line
          } : ee.index && (Pe = this.positionInside(ee.index)), ee.end ? Ne = {
            column: ee.end.column,
            line: ee.end.line
          } : "number" === typeof ee.endIndex ? Ne = this.positionInside(ee.endIndex) : ee.index && (Ne = this.positionInside(ee.index + 1));
          return (Ne.line < Pe.line || Ne.line === Pe.line && Ne.column <= Pe.column) && (Ne = {
            column: Pe.column + 1,
            line: Pe.line
          }), {
            end: Ne,
            start: Pe
          }
        }
        raw(ee, Pe) {
          return (new Me).raw(this, ee, Pe)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Me = this,
              qe = !1;
            for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
            for (let ee of Pe) ee === this ? qe = !0 : qe ? (this.parent.insertAfter(Me, ee), Me = ee) : this.parent.insertBefore(Me, ee);
            qe || this.remove()
          }
          return this
        }
        root() {
          let ee = this;
          for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
          return ee
        }
        toJSON(ee, Pe) {
          let Ne = {},
            Me = null == Pe;
          Pe = Pe || new Map;
          let qe = 0;
          for (let ye in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ye)) continue;
            if ("parent" === ye || "proxyCache" === ye) continue;
            let ee = this[ye];
            if (Array.isArray(ee)) Ne[ye] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Pe) : ee));
            else if ("object" === typeof ee && ee.toJSON) Ne[ye] = ee.toJSON(null, Pe);
            else if ("source" === ye) {
              let Me = Pe.get(ee.input);
              null == Me && (Me = qe, Pe.set(ee.input, qe), qe++), Ne[ye] = {
                end: ee.end,
                inputId: Me,
                start: ee.start
              }
            } else Ne[ye] = ee
          }
          return Me && (Ne.inputs = [...Pe.keys()].map((ee => ee.toJSON()))), Ne
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe;
          ee.stringify && (ee = ee.stringify);
          let Pe = "";
          return ee(this, (ee => {
            Pe += ee
          })), Pe
        }
        warn(ee, Pe, Ne) {
          let Me = {
            node: this
          };
          for (let qe in Ne) Me[qe] = Ne[qe];
          return ee.warn(Pe, Me)
        }
        get proxyOf() {
          return this
        }
      }
      return jM = Ye, Ye.default = Ye, jM
    }

    function Kq() {
      if (WM) return zM;
      WM = 1;
      let ee = jq();
      class Pe extends ee {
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
      return zM = Pe, Pe.default = Pe, zM
    }

    function zq() {
      if (DM) return kM;
      DM = 1;
      return kM = {
        nanoid: function() {
          let ee = "",
            Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Pe--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ee
        },
        customAlphabet: function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ne = "",
              Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe;
            for (; Me--;) Ne += ee[Math.random() * ee.length | 0];
            return Ne
          }
        }
      }, kM
    }

    function Wq() {
      if (vM) return JM;
      vM = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Pe
      } = hM, {
        existsSync: Ne,
        readFileSync: Me
      } = hM, {
        dirname: qe,
        join: ye
      } = hM;
      class Ye {
        constructor(ee, Pe) {
          if (!1 === Pe.map) return;
          this.loadAnnotation(ee), this.inline = this.startWith(this.annotation, "data:");
          let Ne = Pe.map ? Pe.map.prev : void 0,
            Me = this.loadMap(Pe.from, Ne);
          !this.mapFile && Pe.from && (this.mapFile = Pe.from), this.mapFile && (this.root = qe(this.mapFile)), Me && (this.text = Me)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ee(this.text)), this.consumerCache
        }
        decodeInline(ee) {
          if (/^data:application\/json;charset=utf-?8,/.test(ee) || /^data:application\/json,/.test(ee)) return decodeURIComponent(ee.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ee) || /^data:application\/json;base64,/.test(ee)) return Pe = ee.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Pe, "base64").toString() : window.atob(Pe);
          var Pe;
          let Ne = ee.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ne)
        }
        getAnnotationURL(ee) {
          return ee.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ee) {
          return "object" === typeof ee && ("string" === typeof ee.mappings || "string" === typeof ee._mappings || Array.isArray(ee.sections))
        }
        loadAnnotation(ee) {
          let Pe = ee.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Pe) return;
          let Ne = ee.lastIndexOf(Pe.pop()),
            Me = ee.indexOf("*/", Ne);
          Ne > -1 && Me > -1 && (this.annotation = this.getAnnotationURL(ee.substring(Ne, Me)))
        }
        loadFile(ee) {
          if (this.root = qe(ee), Ne(ee)) return this.mapFile = ee, Me(ee, "utf-8").toString().trim()
        }
        loadMap(Ne, Me) {
          if (!1 === Me) return !1;
          if (Me) {
            if ("string" === typeof Me) return Me;
            if ("function" !== typeof Me) {
              if (Me instanceof ee) return Pe.fromSourceMap(Me).toString();
              if (Me instanceof Pe) return Me.toString();
              if (this.isMap(Me)) return JSON.stringify(Me);
              throw new Error("Unsupported previous source map format: " + Me.toString())
            } {
              let ee = Me(Ne);
              if (ee) {
                let Pe = this.loadFile(ee);
                if (!Pe) throw new Error("Unable to load previous source map: " + ee.toString());
                return Pe
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ee = this.annotation;
              return Ne && (ee = ye(qe(Ne), ee)), this.loadFile(ee)
            }
          }
        }
        startWith(ee, Pe) {
          return !!ee && ee.substr(0, Pe.length) === Pe
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return JM = Ye, Ye.default = Ye, JM
    }

    function kq() {
      if (AM) return pM;
      AM = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Pe
      } = hM, {
        fileURLToPath: Ne,
        pathToFileURL: Me
      } = hM, {
        isAbsolute: qe,
        resolve: ye
      } = hM, {
        nanoid: Ye
      } = zq(), te = hM, le = XM(), se = Wq(), Qe = Symbol("fromOffsetCache"), xe = Boolean(ee && Pe), Re = Boolean(ye && qe);
      class Le {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ee || "undefined" === typeof ee || "object" === typeof ee && !ee.toString) throw new Error(`PostCSS received ${ee} instead of CSS string`);
          if (this.css = ee.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Pe.from && (!Re || /^\w+:\/\//.test(Pe.from) || qe(Pe.from) ? this.file = Pe.from : this.file = ye(Pe.from)), Re && xe) {
            let ee = new se(this.css, Pe);
            if (ee.text) {
              this.map = ee;
              let Pe = ee.consumer().file;
              !this.file && Pe && (this.file = this.mapResolve(Pe))
            }
          }
          this.file || (this.id = "<input css " + Ye(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ee, Pe, Ne) {
          let qe, ye, Ye, te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Pe && "object" === typeof Pe) {
            let ee = Pe,
              Me = Ne;
            if ("number" === typeof ee.offset) {
              let Me = this.fromOffset(ee.offset);
              Pe = Me.line, Ne = Me.col
            } else Pe = ee.line, Ne = ee.column;
            if ("number" === typeof Me.offset) {
              let ee = this.fromOffset(Me.offset);
              ye = ee.line, Ye = ee.col
            } else ye = Me.line, Ye = Me.column
          } else if (!Ne) {
            let ee = this.fromOffset(Pe);
            Pe = ee.line, Ne = ee.col
          }
          let se = this.origin(Pe, Ne, ye, Ye);
          return qe = se ? new le(ee, void 0 === se.endLine ? se.line : {
            column: se.column,
            line: se.line
          }, void 0 === se.endLine ? se.column : {
            column: se.endColumn,
            line: se.endLine
          }, se.source, se.file, te.plugin) : new le(ee, void 0 === ye ? Pe : {
            column: Ne,
            line: Pe
          }, void 0 === ye ? Ne : {
            column: Ye,
            line: ye
          }, this.css, this.file, te.plugin), qe.input = {
            column: Ne,
            endColumn: Ye,
            endLine: ye,
            line: Pe,
            source: this.css
          }, this.file && (Me && (qe.input.url = Me(this.file).toString()), qe.input.file = this.file), qe
        }
        fromOffset(ee) {
          let Pe, Ne;
          if (this[Qe]) Ne = this[Qe];
          else {
            let ee = this.css.split("\n");
            Ne = new Array(ee.length);
            let Pe = 0;
            for (let Me = 0, qe = ee.length; Me < qe; Me++) Ne[Me] = Pe, Pe += ee[Me].length + 1;
            this[Qe] = Ne
          }
          Pe = Ne[Ne.length - 1];
          let Me = 0;
          if (ee >= Pe) Me = Ne.length - 1;
          else {
            let Pe, qe = Ne.length - 2;
            for (; Me < qe;)
              if (Pe = Me + (qe - Me >> 1), ee < Ne[Pe]) qe = Pe - 1;
              else {
                if (!(ee >= Ne[Pe + 1])) {
                  Me = Pe;
                  break
                }
                Me = Pe + 1
              }
          }
          return {
            col: ee - Ne[Me] + 1,
            line: Me + 1
          }
        }
        mapResolve(ee) {
          return /^\w+:\/\//.test(ee) ? ee : ye(this.map.consumer().sourceRoot || this.map.root || ".", ee)
        }
        origin(ee, Pe, ye, Ye) {
          if (!this.map) return !1;
          let te, le, se = this.map.consumer(),
            Qe = se.originalPositionFor({
              column: Pe,
              line: ee
            });
          if (!Qe.source) return !1;
          "number" === typeof ye && (te = se.originalPositionFor({
            column: Ye,
            line: ye
          })), le = qe(Qe.source) ? Me(Qe.source) : new URL(Qe.source, this.map.consumer().sourceRoot || Me(this.map.mapFile));
          let xe = {
            column: Qe.column,
            endColumn: te && te.column,
            endLine: te && te.line,
            line: Qe.line,
            url: le.toString()
          };
          if ("file:" === le.protocol) {
            if (!Ne) throw new Error("file: protocol is not available in this PostCSS build");
            xe.file = Ne(le)
          }
          let Re = se.sourceContentFor(Qe.source);
          return Re && (xe.source = Re), xe
        }
        toJSON() {
          let ee = {};
          for (let Pe of ["hasBOM", "css", "file", "id"]) null != this[Pe] && (ee[Pe] = this[Pe]);
          return this.map && (ee.map = {
            ...this.map
          }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
        }
        get from() {
          return this.file || this.id
        }
      }
      return pM = Le, Le.default = Le, te && te.registerInput && te.registerInput(Le), pM
    }

    function Dq() {
      if (UM) return nM;
      UM = 1;
      let {
        SourceMapConsumer: ee,
        SourceMapGenerator: Pe
      } = hM, {
        dirname: Ne,
        relative: Me,
        resolve: qe,
        sep: ye
      } = hM, {
        pathToFileURL: Ye
      } = hM, te = kq(), le = Boolean(ee && Pe), se = Boolean(Ne && qe && Me && ye);
      return nM = class {
        constructor(ee, Pe, Ne, Me) {
          this.stringify = ee, this.mapOpts = Ne.map || {}, this.root = Pe, this.opts = Ne, this.css = Me, this.originalCSS = Me, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ee;
          ee = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Pe = "\n";
          this.css.includes("\r\n") && (Pe = "\r\n"), this.css += Pe + "/*# sourceMappingURL=" + ee + " */"
        }
        applyPrevMaps() {
          for (let Pe of this.previous()) {
            let Me, qe = this.toUrl(this.path(Pe.file)),
              ye = Pe.root || Ne(Pe.file);
            !1 === this.mapOpts.sourcesContent ? (Me = new ee(Pe.text), Me.sourcesContent && (Me.sourcesContent = null)) : Me = Pe.consumer(), this.map.applySourceMap(Me, qe, this.toUrl(this.path(ye)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ee;
              for (let Pe = this.root.nodes.length - 1; Pe >= 0; Pe--) ee = this.root.nodes[Pe], "comment" === ee.type && 0 === ee.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Pe)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), se && le && this.isMap()) return this.generateMap();
          {
            let ee = "";
            return this.stringify(this.root, (Pe => {
              ee += Pe
            })), [ee]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ee = this.previous()[0].consumer();
            ee.file = this.outputFile(), this.map = Pe.fromSourceMap(ee, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Pe({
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
          this.css = "", this.map = new Pe({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ee, Ne, Me = 1,
            qe = 1,
            ye = "<no source>",
            Ye = {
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
          this.stringify(this.root, ((Pe, te, le) => {
            if (this.css += Pe, te && "end" !== le && (Ye.generated.line = Me, Ye.generated.column = qe - 1, te.source && te.source.start ? (Ye.source = this.sourcePath(te), Ye.original.line = te.source.start.line, Ye.original.column = te.source.start.column - 1, this.map.addMapping(Ye)) : (Ye.source = ye, Ye.original.line = 1, Ye.original.column = 0, this.map.addMapping(Ye))), ee = Pe.match(/\n/g), ee ? (Me += ee.length, Ne = Pe.lastIndexOf("\n"), qe = Pe.length - Ne) : qe += Pe.length, te && "start" !== le) {
              let ee = te.parent || {
                raws: {}
              };
              ("decl" === te.type || "atrule" === te.type && !te.nodes) && te === ee.last && !ee.raws.semicolon || (te.source && te.source.end ? (Ye.source = this.sourcePath(te), Ye.original.line = te.source.end.line, Ye.original.column = te.source.end.column - 1, Ye.generated.line = Me, Ye.generated.column = qe - 2, this.map.addMapping(Ye)) : (Ye.source = ye, Ye.original.line = 1, Ye.original.column = 0, Ye.generated.line = Me, Ye.generated.column = qe - 1, this.map.addMapping(Ye)))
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
          let Pe = this.memoizedPaths.get(ee);
          if (Pe) return Pe;
          let ye = this.opts.to ? Ne(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ye = Ne(qe(ye, this.mapOpts.annotation)));
          let Ye = Me(ye, ee);
          return this.memoizedPaths.set(ee, Ye), Ye
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ee => {
              if (ee.source && ee.source.input.map) {
                let Pe = ee.source.input.map;
                this.previousMaps.includes(Pe) || this.previousMaps.push(Pe)
              }
            }));
            else {
              let ee = new te(this.originalCSS, this.opts);
              ee.map && this.previousMaps.push(ee.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ee = {};
          if (this.root) this.root.walk((Pe => {
            if (Pe.source) {
              let Ne = Pe.source.input.from;
              if (Ne && !ee[Ne]) {
                ee[Ne] = !0;
                let Me = this.usesFileUrls ? this.toFileUrl(Ne) : this.toUrl(this.path(Ne));
                this.map.setSourceContent(Me, Pe.source.input.css)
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
          let Pe = this.memoizedFileURLs.get(ee);
          if (Pe) return Pe;
          if (Ye) {
            let Pe = Ye(ee).toString();
            return this.memoizedFileURLs.set(ee, Pe), Pe
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ee) {
          let Pe = this.memoizedURLs.get(ee);
          if (Pe) return Pe;
          "\\" === ye && (ee = ee.replace(/\\/g, "/"));
          let Ne = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ee, Ne), Ne
        }
      }
    }

    function Jq() {
      if (EM) return wM;
      EM = 1;
      let ee = jq();
      class Pe extends ee {
        constructor(ee) {
          super(ee), this.type = "comment"
        }
      }
      return wM = Pe, Pe.default = Pe, wM
    }

    function vq() {
      if (oM) return TM;
      oM = 1;
      let ee, Pe, Ne, Me, {
          isClean: qe,
          my: ye
        } = Fq(),
        Ye = Kq(),
        te = Jq(),
        le = jq();

      function se(ee) {
        return ee.map((ee => (ee.nodes && (ee.nodes = se(ee.nodes)), delete ee.source, ee)))
      }

      function Qe(ee) {
        if (ee[qe] = !1, ee.proxyOf.nodes)
          for (let Pe of ee.proxyOf.nodes) Qe(Pe)
      }
      class xe extends le {
        append() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          for (let Me of Pe) {
            let ee = this.normalize(Me, this.last);
            for (let Pe of ee) this.proxyOf.nodes.push(Pe)
          }
          return this.markDirty(), this
        }
        cleanRaws(ee) {
          if (super.cleanRaws(ee), this.nodes)
            for (let Pe of this.nodes) Pe.cleanRaws(ee)
        }
        each(ee) {
          if (!this.proxyOf.nodes) return;
          let Pe, Ne, Me = this.getIterator();
          for (; this.indexes[Me] < this.proxyOf.nodes.length && (Pe = this.indexes[Me], Ne = ee(this.proxyOf.nodes[Pe], Pe), !1 !== Ne);) this.indexes[Me] += 1;
          return delete this.indexes[Me], Ne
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
            get: (ee, Pe) => "proxyOf" === Pe ? ee : ee[Pe] ? "each" === Pe || "string" === typeof Pe && Pe.startsWith("walk") ? function() {
              for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
              return ee[Pe](...Me.map((ee => "function" === typeof ee ? (Pe, Ne) => ee(Pe.toProxy(), Ne) : ee)))
            } : "every" === Pe || "some" === Pe ? Ne => ee[Pe]((function(ee) {
              for (var Pe = arguments.length, Me = new Array(Pe > 1 ? Pe - 1 : 0), qe = 1; qe < Pe; qe++) Me[qe - 1] = arguments[qe];
              return Ne(ee.toProxy(), ...Me)
            })) : "root" === Pe ? () => ee.root().toProxy() : "nodes" === Pe ? ee.nodes.map((ee => ee.toProxy())) : "first" === Pe || "last" === Pe ? ee[Pe].toProxy() : ee[Pe] : ee[Pe],
            set: (ee, Pe, Ne) => (ee[Pe] === Ne || (ee[Pe] = Ne, "name" !== Pe && "params" !== Pe && "selector" !== Pe || ee.markDirty()), !0)
          }
        }
        index(ee) {
          return "number" === typeof ee ? ee : (ee.proxyOf && (ee = ee.proxyOf), this.proxyOf.nodes.indexOf(ee))
        }
        insertAfter(ee, Pe) {
          let Ne, Me = this.index(ee),
            qe = this.normalize(Pe, this.proxyOf.nodes[Me]).reverse();
          Me = this.index(ee);
          for (let ye of qe) this.proxyOf.nodes.splice(Me + 1, 0, ye);
          for (let ye in this.indexes) Ne = this.indexes[ye], Me < Ne && (this.indexes[ye] = Ne + qe.length);
          return this.markDirty(), this
        }
        insertBefore(ee, Pe) {
          let Ne, Me = this.index(ee),
            qe = 0 === Me && "prepend",
            ye = this.normalize(Pe, this.proxyOf.nodes[Me], qe).reverse();
          Me = this.index(ee);
          for (let Ye of ye) this.proxyOf.nodes.splice(Me, 0, Ye);
          for (let Ye in this.indexes) Ne = this.indexes[Ye], Me <= Ne && (this.indexes[Ye] = Ne + ye.length);
          return this.markDirty(), this
        }
        normalize(Me, le) {
          if ("string" === typeof Me) Me = se(ee(Me).nodes);
          else if ("undefined" === typeof Me) Me = [];
          else if (Array.isArray(Me)) {
            Me = Me.slice(0);
            for (let ee of Me) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if ("root" === Me.type && "document" !== this.type) {
            Me = Me.nodes.slice(0);
            for (let ee of Me) ee.parent && ee.parent.removeChild(ee, "ignore")
          } else if (Me.type) Me = [Me];
          else if (Me.prop) {
            if ("undefined" === typeof Me.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Me.value && (Me.value = String(Me.value)), Me = [new Ye(Me)]
          } else if (Me.selector) Me = [new Pe(Me)];
          else if (Me.name) Me = [new Ne(Me)];
          else {
            if (!Me.text) throw new Error("Unknown node type in node creation");
            Me = [new te(Me)]
          }
          return Me.map((ee => (ee[ye] || xe.rebuild(ee), (ee = ee.proxyOf).parent && ee.parent.removeChild(ee), ee[qe] && Qe(ee), "undefined" === typeof ee.raws.before && le && "undefined" !== typeof le.raws.before && (ee.raws.before = le.raws.before.replace(/\S/g, "")), ee.parent = this.proxyOf, ee)))
        }
        prepend() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          Pe = Pe.reverse();
          for (let Me of Pe) {
            let ee = this.normalize(Me, this.first, "prepend").reverse();
            for (let Pe of ee) this.proxyOf.nodes.unshift(Pe);
            for (let Pe in this.indexes) this.indexes[Pe] = this.indexes[Pe] + ee.length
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
          let Pe;
          ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
          for (let Ne in this.indexes) Pe = this.indexes[Ne], Pe >= ee && (this.indexes[Ne] = Pe - 1);
          return this.markDirty(), this
        }
        replaceValues(ee, Pe, Ne) {
          return Ne || (Ne = Pe, Pe = {}), this.walkDecls((Me => {
            Pe.props && !Pe.props.includes(Me.prop) || Pe.fast && !Me.value.includes(Pe.fast) || (Me.value = Me.value.replace(ee, Ne))
          })), this.markDirty(), this
        }
        some(ee) {
          return this.nodes.some(ee)
        }
        walk(ee) {
          return this.each(((Pe, Ne) => {
            let Me;
            try {
              Me = ee(Pe, Ne)
            } catch (qe) {
              throw Pe.addToError(qe)
            }
            return !1 !== Me && Pe.walk && (Me = Pe.walk(ee)), Me
          }))
        }
        walkAtRules(ee, Pe) {
          return Pe ? ee instanceof RegExp ? this.walk(((Ne, Me) => {
            if ("atrule" === Ne.type && ee.test(Ne.name)) return Pe(Ne, Me)
          })) : this.walk(((Ne, Me) => {
            if ("atrule" === Ne.type && Ne.name === ee) return Pe(Ne, Me)
          })) : (Pe = ee, this.walk(((ee, Ne) => {
            if ("atrule" === ee.type) return Pe(ee, Ne)
          })))
        }
        walkComments(ee) {
          return this.walk(((Pe, Ne) => {
            if ("comment" === Pe.type) return ee(Pe, Ne)
          }))
        }
        walkDecls(ee, Pe) {
          return Pe ? ee instanceof RegExp ? this.walk(((Ne, Me) => {
            if ("decl" === Ne.type && ee.test(Ne.prop)) return Pe(Ne, Me)
          })) : this.walk(((Ne, Me) => {
            if ("decl" === Ne.type && Ne.prop === ee) return Pe(Ne, Me)
          })) : (Pe = ee, this.walk(((ee, Ne) => {
            if ("decl" === ee.type) return Pe(ee, Ne)
          })))
        }
        walkRules(ee, Pe) {
          return Pe ? ee instanceof RegExp ? this.walk(((Ne, Me) => {
            if ("rule" === Ne.type && ee.test(Ne.selector)) return Pe(Ne, Me)
          })) : this.walk(((Ne, Me) => {
            if ("rule" === Ne.type && Ne.selector === ee) return Pe(Ne, Me)
          })) : (Pe = ee, this.walk(((ee, Ne) => {
            if ("rule" === ee.type) return Pe(ee, Ne)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xe.registerParse = Pe => {
        ee = Pe
      }, xe.registerRule = ee => {
        Pe = ee
      }, xe.registerAtRule = ee => {
        Ne = ee
      }, xe.registerRoot = ee => {
        Me = ee
      }, TM = xe, xe.default = xe, xe.rebuild = ee => {
        "atrule" === ee.type ? Object.setPrototypeOf(ee, Ne.prototype) : "rule" === ee.type ? Object.setPrototypeOf(ee, Pe.prototype) : "decl" === ee.type ? Object.setPrototypeOf(ee, Ye.prototype) : "comment" === ee.type ? Object.setPrototypeOf(ee, te.prototype) : "root" === ee.type && Object.setPrototypeOf(ee, Me.prototype), ee[ye] = !0, ee.nodes && ee.nodes.forEach((ee => {
          xe.rebuild(ee)
        }))
      }, TM
    }

    function pq() {
      if (GM) return gM;
      GM = 1;
      let ee, Pe, Ne = vq();
      class Me extends Ne {
        constructor(ee) {
          super({
            type: "document",
            ...ee
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Pe, this, Ne).stringify()
        }
      }
      return Me.registerLazyResult = Pe => {
        ee = Pe
      }, Me.registerProcessor = ee => {
        Pe = ee
      }, gM = Me, Me.default = Me, gM
    }

    function Aq() {
      if (BM) return rM;
      BM = 1;
      let ee = {};
      return rM = function(Pe) {
        ee[Pe] || (ee[Pe] = !0, "undefined" !== typeof console && console.warn && console.warn(Pe))
      }
    }

    function nq() {
      if (fM) return CM;
      fM = 1;
      class ee {
        constructor(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ee, Pe.node && Pe.node.source) {
            let ee = Pe.node.rangeBy(Pe);
            this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
          }
          for (let Ne in Pe) this[Ne] = Pe[Ne]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return CM = ee, ee.default = ee, CM
    }

    function Uq() {
      if (iM) return IM;
      iM = 1;
      let ee = nq();
      class Pe {
        constructor(ee, Pe, Ne) {
          this.processor = ee, this.messages = [], this.root = Pe, this.opts = Ne, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Pe) {
          let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ne.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ne.plugin = this.lastPlugin.postcssPlugin);
          let Me = new ee(Pe, Ne);
          return this.messages.push(Me), Me
        }
        warnings() {
          return this.messages.filter((ee => "warning" === ee.type))
        }
        get content() {
          return this.css
        }
      }
      return IM = Pe, Pe.default = Pe, IM
    }

    function wq() {
      if (bM) return aM;
      bM = 1;
      let ee = vq();
      class Pe extends ee {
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
      return aM = Pe, Pe.default = Pe, ee.registerAtRule(Pe), aM
    }

    function Eq() {
      if (Pq) return eq;
      Pq = 1;
      let ee, Pe, Ne = vq();
      class Me extends Ne {
        constructor(ee) {
          super(ee), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ee, Pe, Ne) {
          let Me = super.normalize(ee);
          if (Pe)
            if ("prepend" === Ne) this.nodes.length > 1 ? Pe.raws.before = this.nodes[1].raws.before : delete Pe.raws.before;
            else if (this.first !== Pe)
            for (let qe of Me) qe.raws.before = Pe.raws.before;
          return Me
        }
        removeChild(ee, Pe) {
          let Ne = this.index(ee);
          return !Pe && 0 === Ne && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ne].raws.before), super.removeChild(ee)
        }
        toResult() {
          let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ee(new Pe, this, Ne).stringify()
        }
      }
      return Me.registerLazyResult = Pe => {
        ee = Pe
      }, Me.registerProcessor = ee => {
        Pe = ee
      }, eq = Me, Me.default = Me, Ne.registerRoot(Me), eq
    }

    function Tq() {
      if (Mq) return Nq;
      Mq = 1;
      let ee = {
        comma: Pe => ee.split(Pe, [","], !0),
        space: Pe => ee.split(Pe, [" ", "\n", "\t"]),
        split(ee, Pe, Ne) {
          let Me = [],
            qe = "",
            ye = !1,
            Ye = 0,
            te = !1,
            le = "",
            se = !1;
          for (let Qe of ee) se ? se = !1 : "\\" === Qe ? se = !0 : te ? Qe === le && (te = !1) : '"' === Qe || "'" === Qe ? (te = !0, le = Qe) : "(" === Qe ? Ye += 1 : ")" === Qe ? Ye > 0 && (Ye -= 1) : 0 === Ye && Pe.includes(Qe) && (ye = !0), ye ? ("" !== qe && Me.push(qe.trim()), qe = "", ye = !1) : qe += Qe;
          return (Ne || "" !== qe) && Me.push(qe.trim()), Me
        }
      };
      return Nq = ee, ee.default = ee, Nq
    }

    function oq() {
      if (yq) return qq;
      yq = 1;
      let ee = vq(),
        Pe = Tq();
      class Ne extends ee {
        constructor(ee) {
          super(ee), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Pe.comma(this.selector)
        }
        set selectors(ee) {
          let Pe = this.selector ? this.selector.match(/,\s*/) : null,
            Ne = Pe ? Pe[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ee.join(Ne)
        }
      }
      return qq = Ne, Ne.default = Ne, ee.registerRule(Ne), qq
    }

    function gq() {
      if (tq) return Yq;
      tq = 1;
      let ee = Kq(),
        Pe = function() {
          if (cM) return OM;
          cM = 1;
          const ee = "'".charCodeAt(0),
            Pe = '"'.charCodeAt(0),
            Ne = "\\".charCodeAt(0),
            Me = "/".charCodeAt(0),
            qe = "\n".charCodeAt(0),
            ye = " ".charCodeAt(0),
            Ye = "\f".charCodeAt(0),
            te = "\t".charCodeAt(0),
            le = "\r".charCodeAt(0),
            se = "[".charCodeAt(0),
            Qe = "]".charCodeAt(0),
            xe = "(".charCodeAt(0),
            Re = ")".charCodeAt(0),
            Le = "{".charCodeAt(0),
            me = "}".charCodeAt(0),
            he = ";".charCodeAt(0),
            ue = "*".charCodeAt(0),
            He = ":".charCodeAt(0),
            Xe = "@".charCodeAt(0),
            de = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Ve = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Fe = /.[\r\n"'(/\\]/,
            Se = /[\da-f]/i;
          return OM = function(Ze) {
            let je, Ke, ze, We, ke, De, Je, ve, pe, Ae, ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ue = Ze.css.valueOf(),
              we = ne.ignoreErrors,
              Ee = Ue.length,
              Te = 0,
              oe = [],
              ge = [];

            function Ge(ee) {
              throw Ze.error("Unclosed " + ee, Te)
            }
            return {
              back: function(ee) {
                ge.push(ee)
              },
              endOfFile: function() {
                return 0 === ge.length && Te >= Ee
              },
              nextToken: function(Ze) {
                if (ge.length) return ge.pop();
                if (Te >= Ee) return;
                let ne = !!Ze && Ze.ignoreUnclosed;
                switch (je = Ue.charCodeAt(Te), je) {
                  case qe:
                  case ye:
                  case te:
                  case le:
                  case Ye:
                    Ke = Te;
                    do {
                      Ke += 1, je = Ue.charCodeAt(Ke)
                    } while (je === ye || je === qe || je === te || je === le || je === Ye);
                    Ae = ["space", Ue.slice(Te, Ke)], Te = Ke - 1;
                    break;
                  case se:
                  case Qe:
                  case Le:
                  case me:
                  case He:
                  case he:
                  case Re: {
                    let ee = String.fromCharCode(je);
                    Ae = [ee, ee, Te];
                    break
                  }
                  case xe:
                    if (ve = oe.length ? oe.pop()[1] : "", pe = Ue.charCodeAt(Te + 1), "url" === ve && pe !== ee && pe !== Pe && pe !== ye && pe !== qe && pe !== te && pe !== Ye && pe !== le) {
                      Ke = Te;
                      do {
                        if (De = !1, Ke = Ue.indexOf(")", Ke + 1), -1 === Ke) {
                          if (we || ne) {
                            Ke = Te;
                            break
                          }
                          Ge("bracket")
                        }
                        for (Je = Ke; Ue.charCodeAt(Je - 1) === Ne;) Je -= 1, De = !De
                      } while (De);
                      Ae = ["brackets", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke
                    } else Ke = Ue.indexOf(")", Te + 1), We = Ue.slice(Te, Ke + 1), -1 === Ke || Fe.test(We) ? Ae = ["(", "(", Te] : (Ae = ["brackets", We, Te, Ke], Te = Ke);
                    break;
                  case ee:
                  case Pe:
                    ze = je === ee ? "'" : '"', Ke = Te;
                    do {
                      if (De = !1, Ke = Ue.indexOf(ze, Ke + 1), -1 === Ke) {
                        if (we || ne) {
                          Ke = Te + 1;
                          break
                        }
                        Ge("string")
                      }
                      for (Je = Ke; Ue.charCodeAt(Je - 1) === Ne;) Je -= 1, De = !De
                    } while (De);
                    Ae = ["string", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke;
                    break;
                  case Xe:
                    de.lastIndex = Te + 1, de.test(Ue), Ke = 0 === de.lastIndex ? Ue.length - 1 : de.lastIndex - 2, Ae = ["at-word", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke;
                    break;
                  case Ne:
                    for (Ke = Te, ke = !0; Ue.charCodeAt(Ke + 1) === Ne;) Ke += 1, ke = !ke;
                    if (je = Ue.charCodeAt(Ke + 1), ke && je !== Me && je !== ye && je !== qe && je !== te && je !== le && je !== Ye && (Ke += 1, Se.test(Ue.charAt(Ke)))) {
                      for (; Se.test(Ue.charAt(Ke + 1));) Ke += 1;
                      Ue.charCodeAt(Ke + 1) === ye && (Ke += 1)
                    }
                    Ae = ["word", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke;
                    break;
                  default:
                    je === Me && Ue.charCodeAt(Te + 1) === ue ? (Ke = Ue.indexOf("*/", Te + 2) + 1, 0 === Ke && (we || ne ? Ke = Ue.length : Ge("comment")), Ae = ["comment", Ue.slice(Te, Ke + 1), Te, Ke], Te = Ke) : (Ve.lastIndex = Te + 1, Ve.test(Ue), Ke = 0 === Ve.lastIndex ? Ue.length - 1 : Ve.lastIndex - 2, Ae = ["word", Ue.slice(Te, Ke + 1), Te, Ke], oe.push(Ae), Te = Ke)
                }
                return Te++, Ae
              },
              position: function() {
                return Te
              }
            }
          }, OM
        }(),
        Ne = Jq(),
        Me = wq(),
        qe = Eq(),
        ye = oq();
      const Ye = {
        empty: !0,
        space: !0
      };
      return Yq = class {
        constructor(ee) {
          this.input = ee, this.root = new qe, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ee,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ee) {
          let Pe, Ne, qe, ye = new Me;
          ye.name = ee[1].slice(1), "" === ye.name && this.unnamedAtrule(ye, ee), this.init(ye, ee[2]);
          let Ye = !1,
            te = !1,
            le = [],
            se = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Pe = (ee = this.tokenizer.nextToken())[0], "(" === Pe || "[" === Pe ? se.push("(" === Pe ? ")" : "]") : "{" === Pe && se.length > 0 ? se.push("}") : Pe === se[se.length - 1] && se.pop(), 0 === se.length) {
              if (";" === Pe) {
                ye.source.end = this.oV(ee[2]), ye.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Pe) {
                te = !0;
                break
              }
              if ("}" === Pe) {
                if (le.length > 0) {
                  for (qe = le.length - 1, Ne = le[qe]; Ne && "space" === Ne[0];) Ne = le[--qe];
                  Ne && (ye.source.end = this.oV(Ne[3] || Ne[2]), ye.source.end.offset++)
                }
                this.end(ee);
                break
              }
              le.push(ee)
            } else le.push(ee);
            if (this.tokenizer.endOfFile()) {
              Ye = !0;
              break
            }
          }
          ye.raws.between = this.spacesAndCommentsFromEnd(le), le.length ? (ye.raws.afterName = this.spacesAndCommentsFromStart(le), this.raw(ye, "params", le), Ye && (ee = le[le.length - 1], ye.source.end = this.oV(ee[3] || ee[2]), ye.source.end.offset++, this.spaces = ye.raws.between, ye.raws.between = "")) : (ye.raws.afterName = "", ye.params = ""), te && (ye.nodes = [], this.current = ye)
        }
        checkMissedSemicolon(ee) {
          let Pe = this.colon(ee);
          if (!1 === Pe) return;
          let Ne, Me = 0;
          for (let qe = Pe - 1; qe >= 0 && (Ne = ee[qe], "space" === Ne[0] || (Me += 1, 2 !== Me)); qe--);
          throw this.input.error("Missed semicolon", "word" === Ne[0] ? Ne[3] + 1 : Ne[2])
        }
        colon(ee) {
          let Pe, Ne, Me, qe = 0;
          for (let [ye, Ye] of ee.entries()) {
            if (Pe = Ye, Ne = Pe[0], "(" === Ne && (qe += 1), ")" === Ne && (qe -= 1), 0 === qe && ":" === Ne) {
              if (Me) {
                if ("word" === Me[0] && "progid" === Me[1]) continue;
                return ye
              }
              this.doubleColon(Pe)
            }
            Me = Pe
          }
          return !1
        }
        comment(ee) {
          let Pe = new Ne;
          this.init(Pe, ee[2]), Pe.source.end = this.oV(ee[3] || ee[2]), Pe.source.end.offset++;
          let Me = ee[1].slice(2, -2);
          if (/^\s*$/.test(Me)) Pe.text = "", Pe.raws.left = Me, Pe.raws.right = "";
          else {
            let ee = Me.match(/^(\s*)([^]*\S)(\s*)$/);
            Pe.text = ee[2], Pe.raws.left = ee[1], Pe.raws.right = ee[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Pe(this.input)
        }
        decl(Pe, Ne) {
          let Me = new ee;
          this.init(Me, Pe[0][2]);
          let qe, ye = Pe[Pe.length - 1];
          for (";" === ye[0] && (this.semicolon = !0, Pe.pop()), Me.source.end = this.oV(ye[3] || ye[2] || function(ee) {
              for (let Pe = ee.length - 1; Pe >= 0; Pe--) {
                let Ne = ee[Pe],
                  Me = Ne[3] || Ne[2];
                if (Me) return Me
              }
            }(Pe)), Me.source.end.offset++;
            "word" !== Pe[0][0];) 1 === Pe.length && this.unknownWord(Pe), Me.raws.before += Pe.shift()[1];
          for (Me.source.start = this.oV(Pe[0][2]), Me.prop = ""; Pe.length;) {
            let ee = Pe[0][0];
            if (":" === ee || "space" === ee || "comment" === ee) break;
            Me.prop += Pe.shift()[1]
          }
          for (Me.raws.between = ""; Pe.length;) {
            if (qe = Pe.shift(), ":" === qe[0]) {
              Me.raws.between += qe[1];
              break
            }
            "word" === qe[0] && /\w/.test(qe[1]) && this.unknownWord([qe]), Me.raws.between += qe[1]
          }
          "_" !== Me.prop[0] && "*" !== Me.prop[0] || (Me.raws.before += Me.prop[0], Me.prop = Me.prop.slice(1));
          let Ye, te = [];
          for (; Pe.length && (Ye = Pe[0][0], "space" === Ye || "comment" === Ye);) te.push(Pe.shift());
          this.precheckMissedSemicolon(Pe);
          for (let ee = Pe.length - 1; ee >= 0; ee--) {
            if (qe = Pe[ee], "!important" === qe[1].toLowerCase()) {
              Me.important = !0;
              let Ne = this.stringFrom(Pe, ee);
              Ne = this.spacesFromEnd(Pe) + Ne, " !important" !== Ne && (Me.raws.important = Ne);
              break
            }
            if ("important" === qe[1].toLowerCase()) {
              let Ne = Pe.slice(0),
                qe = "";
              for (let Pe = ee; Pe > 0; Pe--) {
                let ee = Ne[Pe][0];
                if (0 === qe.trim().indexOf("!") && "space" !== ee) break;
                qe = Ne.pop()[1] + qe
              }
              0 === qe.trim().indexOf("!") && (Me.important = !0, Me.raws.important = qe, Pe = Ne)
            }
            if ("space" !== qe[0] && "comment" !== qe[0]) break
          }
          Pe.some((ee => "space" !== ee[0] && "comment" !== ee[0])) && (Me.raws.between += te.map((ee => ee[1])).join(""), te = []), this.raw(Me, "value", te.concat(Pe), Ne), Me.value.includes(":") && !Ne && this.checkMissedSemicolon(Pe)
        }
        doubleColon(ee) {
          throw this.input.error("Double colon", {
            offset: ee[2]
          }, {
            offset: ee[2] + ee[1].length
          })
        }
        emptyRule(ee) {
          let Pe = new ye;
          this.init(Pe, ee[2]), Pe.selector = "", Pe.raws.between = "", this.current = Pe
        }
        end(ee) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oV(ee[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ee)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oV(this.tokenizer.position())
        }
        freeSemicolon(ee) {
          if (this.spaces += ee[1], this.current.nodes) {
            let ee = this.current.nodes[this.current.nodes.length - 1];
            ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        oV(ee) {
          let Pe = this.input.fromOffset(ee);
          return {
            column: Pe.col,
            line: Pe.line,
            offset: ee
          }
        }
        init(ee, Pe) {
          this.current.push(ee), ee.source = {
            input: this.input,
            start: this.oV(Pe)
          }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
        }
        other(ee) {
          let Pe = !1,
            Ne = null,
            Me = !1,
            qe = null,
            ye = [],
            Ye = ee[1].startsWith("--"),
            te = [],
            le = ee;
          for (; le;) {
            if (Ne = le[0], te.push(le), "(" === Ne || "[" === Ne) qe || (qe = le), ye.push("(" === Ne ? ")" : "]");
            else if (Ye && Me && "{" === Ne) qe || (qe = le), ye.push("}");
            else if (0 === ye.length) {
              if (";" === Ne) {
                if (Me) return void this.decl(te, Ye);
                break
              }
              if ("{" === Ne) return void this.rule(te);
              if ("}" === Ne) {
                this.tokenizer.back(te.pop()), Pe = !0;
                break
              }
              ":" === Ne && (Me = !0)
            } else Ne === ye[ye.length - 1] && (ye.pop(), 0 === ye.length && (qe = null));
            le = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Pe = !0), ye.length > 0 && this.unclosedBracket(qe), Pe && Me) {
            if (!Ye)
              for (; te.length && (le = te[te.length - 1][0], "space" === le || "comment" === le);) this.tokenizer.back(te.pop());
            this.decl(te, Ye)
          } else this.unknownWord(te)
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
        raw(ee, Pe, Ne, Me) {
          let qe, ye, te, le, se = Ne.length,
            Qe = "",
            xe = !0;
          for (let Re = 0; Re < se; Re += 1) qe = Ne[Re], ye = qe[0], "space" !== ye || Re !== se - 1 || Me ? "comment" === ye ? (le = Ne[Re - 1] ? Ne[Re - 1][0] : "empty", te = Ne[Re + 1] ? Ne[Re + 1][0] : "empty", Ye[le] || Ye[te] || "," === Qe.slice(-1) ? xe = !1 : Qe += qe[1]) : Qe += qe[1] : xe = !1;
          if (!xe) {
            let Me = Ne.reduce(((ee, Pe) => ee + Pe[1]), "");
            ee.raws[Pe] = {
              raw: Me,
              value: Qe
            }
          }
          ee[Pe] = Qe
        }
        rule(ee) {
          ee.pop();
          let Pe = new ye;
          this.init(Pe, ee[0][2]), Pe.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Pe, "selector", ee), this.current = Pe
        }
        spacesAndCommentsFromEnd(ee) {
          let Pe, Ne = "";
          for (; ee.length && (Pe = ee[ee.length - 1][0], "space" === Pe || "comment" === Pe);) Ne = ee.pop()[1] + Ne;
          return Ne
        }
        spacesAndCommentsFromStart(ee) {
          let Pe, Ne = "";
          for (; ee.length && (Pe = ee[0][0], "space" === Pe || "comment" === Pe);) Ne += ee.shift()[1];
          return Ne
        }
        spacesFromEnd(ee) {
          let Pe, Ne = "";
          for (; ee.length && (Pe = ee[ee.length - 1][0], "space" === Pe);) Ne = ee.pop()[1] + Ne;
          return Ne
        }
        stringFrom(ee, Pe) {
          let Ne = "";
          for (let Me = Pe; Me < ee.length; Me++) Ne += ee[Me][1];
          return ee.splice(Pe, ee.length - Pe), Ne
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
        unnamedAtrule(ee, Pe) {
          throw this.input.error("At-rule without name", {
            offset: Pe[2]
          }, {
            offset: Pe[2] + Pe[1].length
          })
        }
      }
    }

    function Gq() {
      if (sq) return lq;
      sq = 1;
      let ee = vq(),
        Pe = gq(),
        Ne = kq();

      function Me(ee, Me) {
        let qe = new Ne(ee, Me),
          ye = new Pe(qe);
        try {
          ye.parse()
        } catch (Ye) {
          throw Ye
        }
        return ye.root
      }
      return lq = Me, Me.default = Me, ee.registerParse(Me), lq
    }

    function rq() {
      if (xq) return Qq;
      xq = 1;
      let {
        isClean: ee,
        my: Pe
      } = Fq(), Ne = Dq(), Me = Zq(), qe = vq(), ye = pq(), Ye = (Aq(), Uq()), te = Gq(), le = Eq();
      const se = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Qe = {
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
        xe = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Re(ee) {
        return "object" === typeof ee && "function" === typeof ee.then
      }

      function Le(ee) {
        let Pe = !1,
          Ne = se[ee.type];
        return "decl" === ee.type ? Pe = ee.prop.toLowerCase() : "atrule" === ee.type && (Pe = ee.name.toLowerCase()), Pe && ee.append ? [Ne, Ne + "-" + Pe, 0, Ne + "Exit", Ne + "Exit-" + Pe] : Pe ? [Ne, Ne + "-" + Pe, Ne + "Exit", Ne + "Exit-" + Pe] : ee.append ? [Ne, 0, Ne + "Exit"] : [Ne, Ne + "Exit"]
      }

      function me(ee) {
        let Pe;
        return Pe = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : Le(ee), {
          eventIndex: 0,
          events: Pe,
          iterator: 0,
          node: ee,
          visitorIndex: 0,
          visitors: []
        }
      }

      function he(Pe) {
        return Pe[ee] = !1, Pe.nodes && Pe.nodes.forEach((ee => he(ee))), Pe
      }
      let ue = {};
      class He {
        constructor(ee, Ne, Me) {
          let ye;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ne || null === Ne || "root" !== Ne.type && "document" !== Ne.type)
            if (Ne instanceof He || Ne instanceof Ye) ye = he(Ne.root), Ne.map && ("undefined" === typeof Me.map && (Me.map = {}), Me.map.inline || (Me.map.inline = !1), Me.map.prev = Ne.map);
            else {
              let ee = te;
              Me.syntax && (ee = Me.syntax.parse), Me.parser && (ee = Me.parser), ee.parse && (ee = ee.parse);
              try {
                ye = ee(Ne, Me)
              } catch (le) {
                this.processed = !0, this.error = le
              }
              ye && !ye[Pe] && qe.rebuild(ye)
            }
          else ye = he(Ne);
          this.result = new Ye(ee, ye, Me), this.helpers = {
            ...ue,
            postcss: ue,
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
        handleError(ee, Pe) {
          let Ne = this.result.lastPlugin;
          try {
            Pe && Pe.addToError(ee), this.error = ee, "CssSyntaxError" !== ee.name || ee.plugin ? Ne.postcssVersion : (ee.plugin = Ne.postcssPlugin, ee.setMessage())
          } catch (Me) {
            console && console.error && console.error(Me)
          }
          return ee
        }
        prepareVisitors() {
          this.listeners = {};
          let ee = (ee, Pe, Ne) => {
            this.listeners[Pe] || (this.listeners[Pe] = []), this.listeners[Pe].push([ee, Ne])
          };
          for (let Pe of this.plugins)
            if ("object" === typeof Pe)
              for (let Ne in Pe) {
                if (!Qe[Ne] && /^[A-Z]/.test(Ne)) throw new Error(`Unknown event ${Ne} in ${Pe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xe[Ne])
                  if ("object" === typeof Pe[Ne])
                    for (let Me in Pe[Ne]) ee(Pe, "*" === Me ? Ne : Ne + "-" + Me.toLowerCase(), Pe[Ne][Me]);
                  else "function" === typeof Pe[Ne] && ee(Pe, Ne, Pe[Ne])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ee = 0; ee < this.plugins.length; ee++) {
            let Ne = this.plugins[ee],
              Me = this.runOnRoot(Ne);
            if (Re(Me)) try {
              await Me
            } catch (Pe) {
              throw this.handleError(Pe)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pe = this.result.root;
            for (; !Pe[ee];) {
              Pe[ee] = !0;
              let Me = [me(Pe)];
              for (; Me.length > 0;) {
                let ee = this.visitTick(Me);
                if (Re(ee)) try {
                  await ee
                } catch (Ne) {
                  let ee = Me[Me.length - 1].node;
                  throw this.handleError(Ne, ee)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ee, Me] of this.listeners.OnceExit) {
                this.result.lastPlugin = ee;
                try {
                  if ("document" === Pe.type) {
                    let ee = Pe.nodes.map((ee => Me(ee, this.helpers)));
                    await Promise.all(ee)
                  } else await Me(Pe, this.helpers)
                } catch (Ne) {
                  throw this.handleError(Ne)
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
                let Pe = this.result.root.nodes.map((Pe => ee.Once(Pe, this.helpers)));
                return Re(Pe[0]) ? Promise.all(Pe) : Pe
              }
              return ee.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ee) return ee(this.result.root, this.result)
          } catch (Pe) {
            throw this.handleError(Pe)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ee = this.result.opts,
            Pe = Me;
          ee.syntax && (Pe = ee.syntax.stringify), ee.stringifier && (Pe = ee.stringifier), Pe.stringify && (Pe = Pe.stringify);
          let qe = new Ne(Pe, this.result.root, this.result.opts).generate();
          return this.result.css = qe[0], this.result.map = qe[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ee of this.plugins) {
            if (Re(this.runOnRoot(ee))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Pe = this.result.root;
            for (; !Pe[ee];) Pe[ee] = !0, this.walkSync(Pe);
            if (this.listeners.OnceExit)
              if ("document" === Pe.type)
                for (let ee of Pe.nodes) this.visitSync(this.listeners.OnceExit, ee);
              else this.visitSync(this.listeners.OnceExit, Pe)
          }
          return this.result
        }
        then(ee, Pe) {
          return this.async().then(ee, Pe)
        }
        toString() {
          return this.css
        }
        visitSync(ee, Pe) {
          for (let [Me, qe] of ee) {
            let ee;
            this.result.lastPlugin = Me;
            try {
              ee = qe(Pe, this.helpers)
            } catch (Ne) {
              throw this.handleError(Ne, Pe.proxyOf)
            }
            if ("root" !== Pe.type && "document" !== Pe.type && !Pe.parent) return !0;
            if (Re(ee)) throw this.getAsyncError()
          }
        }
        visitTick(Pe) {
          let Ne = Pe[Pe.length - 1],
            {
              node: Me,
              visitors: qe
            } = Ne;
          if ("root" !== Me.type && "document" !== Me.type && !Me.parent) return void Pe.pop();
          if (qe.length > 0 && Ne.visitorIndex < qe.length) {
            let [ee, Pe] = qe[Ne.visitorIndex];
            Ne.visitorIndex += 1, Ne.visitorIndex === qe.length && (Ne.visitors = [], Ne.visitorIndex = 0), this.result.lastPlugin = ee;
            try {
              return Pe(Me.toProxy(), this.helpers)
            } catch (Ye) {
              throw this.handleError(Ye, Me)
            }
          }
          if (0 !== Ne.iterator) {
            let qe, ye = Ne.iterator;
            for (; qe = Me.nodes[Me.indexes[ye]];)
              if (Me.indexes[ye] += 1, !qe[ee]) return qe[ee] = !0, void Pe.push(me(qe));
            Ne.iterator = 0, delete Me.indexes[ye]
          }
          let ye = Ne.events;
          for (; Ne.eventIndex < ye.length;) {
            let Pe = ye[Ne.eventIndex];
            if (Ne.eventIndex += 1, 0 === Pe) return void(Me.nodes && Me.nodes.length && (Me[ee] = !0, Ne.iterator = Me.getIterator()));
            if (this.listeners[Pe]) return void(Ne.visitors = this.listeners[Pe])
          }
          Pe.pop()
        }
        walkSync(Pe) {
          Pe[ee] = !0;
          let Ne = Le(Pe);
          for (let Me of Ne)
            if (0 === Me) Pe.nodes && Pe.each((Pe => {
              Pe[ee] || this.walkSync(Pe)
            }));
            else {
              let ee = this.listeners[Me];
              if (ee && this.visitSync(ee, Pe.toProxy())) return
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
      return He.registerPostcss = ee => {
        ue = ee
      }, Qq = He, He.default = He, le.registerLazyResult(He), ye.registerLazyResult(He), Qq
    }

    function Bq() {
      if (hq) return mq;
      hq = 1;
      let ee = function() {
          if (Lq) return Rq;
          Lq = 1;
          let ee = Dq(),
            Pe = Zq(),
            Ne = (Aq(), Gq());
          const Me = Uq();
          class qe {
            constructor(Ne, qe, ye) {
              let Ye;
              qe = qe.toString(), this.stringified = !1, this._processor = Ne, this._css = qe, this._opts = ye, this._map = void 0;
              let te = Pe;
              this.result = new Me(this._processor, Ye, this._opts), this.result.css = qe;
              let le = this;
              Object.defineProperty(this.result, "root", {
                get: () => le.root
              });
              let se = new ee(te, Ye, this._opts, qe);
              if (se.isMap()) {
                let [ee, Pe] = se.generate();
                ee && (this.result.css = ee), Pe && (this.result.map = Pe)
              } else se.clearAnnotation(), this.result.css = se.css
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
            then(ee, Pe) {
              return this.async().then(ee, Pe)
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
              let ee, Pe = Ne;
              try {
                ee = Pe(this._css, this._opts)
              } catch (Me) {
                this.error = Me
              }
              if (this.error) throw this.error;
              return this._root = ee, ee
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Rq = qe, qe.default = qe, Rq
        }(),
        Pe = rq(),
        Ne = pq(),
        Me = Eq();
      class qe {
        constructor() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ee)
        }
        normalize(ee) {
          let Pe = [];
          for (let Ne of ee)
            if (!0 === Ne.postcss ? Ne = Ne() : Ne.postcss && (Ne = Ne.postcss), "object" === typeof Ne && Array.isArray(Ne.plugins)) Pe = Pe.concat(Ne.plugins);
            else if ("object" === typeof Ne && Ne.postcssPlugin) Pe.push(Ne);
          else if ("function" === typeof Ne) Pe.push(Ne);
          else {
            if ("object" !== typeof Ne || !Ne.parse && !Ne.stringify) throw new Error(Ne + " is not a PostCSS plugin")
          }
          return Pe
        }
        process(Ne) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Me.parser || Me.stringifier || Me.syntax ? new Pe(this, Ne, Me) : new ee(this, Ne, Me)
        }
        use(ee) {
          return this.plugins = this.plugins.concat(this.normalize([ee])), this
        }
      }
      return mq = qe, qe.default = qe, Me.registerProcessor(qe), Ne.registerProcessor(qe), mq
    }
    const Cq = QM(function() {
      if (dq) return Xq;
      dq = 1;
      let ee = XM(),
        Pe = Kq(),
        Ne = rq(),
        Me = vq(),
        qe = Bq(),
        ye = Zq(),
        Ye = function() {
          if (Hq) return uq;
          Hq = 1;
          let ee = Kq(),
            Pe = Wq(),
            Ne = Jq(),
            Me = wq(),
            qe = kq(),
            ye = Eq(),
            Ye = oq();

          function te(le, se) {
            if (Array.isArray(le)) return le.map((ee => te(ee)));
            let {
              inputs: Qe,
              ...xe
            } = le;
            if (Qe) {
              se = [];
              for (let ee of Qe) {
                let Ne = {
                  ...ee,
                  __proto__: qe.prototype
                };
                Ne.map && (Ne.map = {
                  ...Ne.map,
                  __proto__: Pe.prototype
                }), se.push(Ne)
              }
            }
            if (xe.nodes && (xe.nodes = le.nodes.map((ee => te(ee, se)))), xe.source) {
              let {
                inputId: ee,
                ...Pe
              } = xe.source;
              xe.source = Pe, null != ee && (xe.source.input = se[ee])
            }
            if ("root" === xe.type) return new ye(xe);
            if ("decl" === xe.type) return new ee(xe);
            if ("rule" === xe.type) return new Ye(xe);
            if ("comment" === xe.type) return new Ne(xe);
            if ("atrule" === xe.type) return new Me(xe);
            throw new Error("Unknown node type: " + le.type)
          }
          return uq = te, te.default = te, uq
        }(),
        te = pq(),
        le = nq(),
        se = Jq(),
        Qe = wq(),
        xe = Uq(),
        Re = kq(),
        Le = Gq(),
        me = Tq(),
        he = oq(),
        ue = Eq(),
        He = jq();

      function Xe() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return 1 === Pe.length && Array.isArray(Pe[0]) && (Pe = Pe[0]), new qe(Pe)
      }
      return Xe.plugin = function(ee, Pe) {
        let Ne, Me = !1;

        function ye() {
          console && console.warn && !Me && (Me = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Ne = Pe(...arguments);
          return Ne.postcssPlugin = ee, Ne.postcssVersion = (new qe).version, Ne
        }
        return Object.defineProperty(ye, "postcss", {
          get: () => (Ne || (Ne = ye()), Ne)
        }), ye.process = function(ee, Pe, Ne) {
          return Xe([ye(Ne)]).process(ee, Pe)
        }, ye
      }, Xe.stringify = ye, Xe.parse = Le, Xe.fromJSON = Ye, Xe.list = me, Xe.comment = ee => new se(ee), Xe.atRule = ee => new Qe(ee), Xe.decl = ee => new Pe(ee), Xe.rule = ee => new he(ee), Xe.root = ee => new ue(ee), Xe.document = ee => new te(ee), Xe.CssSyntaxError = ee, Xe.Declaration = Pe, Xe.Mqe = Me, Xe.Processor = qe, Xe.Document = te, Xe.Comment = se, Xe.Warning = le, Xe.AtRule = Qe, Xe.Result = xe, Xe.Input = Re, Xe.Rule = he, Xe.Root = ue, Xe.Node = He, Ne.registerPostcss(Xe), Xq = Xe, Xe.default = Xe, Xq
    }());
    Cq.stringify, Cq.fromJSON, Cq.plugin, Cq.parse, Cq.list, Cq.document, Cq.comment, Cq.atRule, Cq.rule, Cq.decl, Cq.root, Cq.CssSyntaxError, Cq.Declaration, Cq.Mqe, Cq.Processor, Cq.Document, Cq.Comment, Cq.Warning, Cq.AtRule, Cq.Result, Cq.Input, Cq.Rule, Cq.Root, Cq.Node;
    var fq = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(fq || {});

    function Iq(ee) {
      const Pe = [];
      for (const Ne in ee) {
        const Me = ee[Ne];
        if ("string" !== typeof Me) continue;
        const qe = bq(Ne);
        Pe.push(`${qe}: ${Me};`)
      }
      return Pe.join(" ")
    }
    const iq = /-([a-z])/g,
      Oq = /^--[a-zA-Z0-9-]+$/,
      cq = ee => Oq.test(ee) ? ee : ee.replace(iq, ((ee, Pe) => Pe ? Pe.toUpperCase() : "")),
      aq = /\B([A-Z])/g,
      bq = ee => ee.replace(aq, "-$1").toLowerCase();
    class ey {
      constructor() {
        YM(this, "parentElement", null), YM(this, "parentNode", null), YM(this, "ownerDocument"), YM(this, "firstChild", null), YM(this, "lastChild", null), YM(this, "previousSibling", null), YM(this, "nextSibling", null), YM(this, "ELEMENT_NODE", 1), YM(this, "TEXT_NODE", 3), YM(this, "nodeType"), YM(this, "nodeName"), YM(this, "RRNodeType")
      }
      get childNodes() {
        const ee = [];
        let Pe = this.firstChild;
        for (; Pe;) ee.push(Pe), Pe = Pe.nextSibling;
        return ee
      }
      contains(ee) {
        if (!(ee instanceof ey)) return !1;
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
      insertBefore(ee, Pe) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ee) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Py extends ey {
      constructor() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        super(Pe), YM(this, "nodeType", 9), YM(this, "nodeName", "#document"), YM(this, "compatMode", "CSS1Compat"), YM(this, "RRNodeType", fq.Document), YM(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ee => ee.RRNodeType === fq.Element && "HTML" === ee.tagName)) || null
      }
      get body() {
        var ee;
        return (null == (ee = this.documentElement) ? void 0 : ee.childNodes.find((ee => ee.RRNodeType === fq.Element && "BODY" === ee.tagName))) || null
      }
      get head() {
        var ee;
        return (null == (ee = this.documentElement) ? void 0 : ee.childNodes.find((ee => ee.RRNodeType === fq.Element && "HEAD" === ee.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ee) {
        const Pe = ee.RRNodeType;
        if ((Pe === fq.Element || Pe === fq.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Pe))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Pe===fq.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Ne = Qy(this, ee);
        return Ne.parentElement = null, Ne
      }
      insertBefore(ee, Pe) {
        const Ne = ee.RRNodeType;
        if ((Ne === fq.Element || Ne === fq.DocumentType) && this.childNodes.some((ee => ee.RRNodeType === Ne))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Ne===fq.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Me = xy(this, ee, Pe);
        return Me.parentElement = null, Me
      }
      removeChild(ee) {
        return Ry(this, ee)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ee) {
        let Pe;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ee ? Pe = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ee && (Pe = "-//W3C//DTD HTML 4.0 Transitional//EN"), Pe) {
          const ee = this.createDocumentType("html", Pe, "");
          this.open(), this.appendChild(ee)
        }
      }
      createDocument(ee, Pe, Ne) {
        return new Py
      }
      createDocumentType(ee, Pe, Ne) {
        const Me = new Ny(ee, Pe, Ne);
        return Me.ownerDocument = this, Me
      }
      createElement(ee) {
        const Pe = new My(ee);
        return Pe.ownerDocument = this, Pe
      }
      createElementNS(ee, Pe) {
        return this.createElement(Pe)
      }
      createTextNode(ee) {
        const Pe = new Yy(ee);
        return Pe.ownerDocument = this, Pe
      }
      createComment(ee) {
        const Pe = new ty(ee);
        return Pe.ownerDocument = this, Pe
      }
      createCDATASection(ee) {
        const Pe = new ly(ee);
        return Pe.ownerDocument = this, Pe
      }
      toString() {
        return "RRDocument"
      }
    }
    class Ny extends ey {
      constructor(ee, Pe, Ne) {
        super(), YM(this, "nodeType", 10), YM(this, "RRNodeType", fq.DocumentType), YM(this, "name"), YM(this, "publicId"), YM(this, "systemId"), YM(this, "textContent", null), this.name = ee, this.publicId = Pe, this.systemId = Ne, this.nodeName = ee
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class My extends ey {
      constructor(ee) {
        super(), YM(this, "nodeType", 1), YM(this, "RRNodeType", fq.Element), YM(this, "tagName"), YM(this, "attributes", {}), YM(this, "shadowRoot", null), YM(this, "scrollLeft"), YM(this, "scrollTop"), this.tagName = ee.toUpperCase(), this.nodeName = ee.toUpperCase()
      }
      get textContent() {
        let ee = "";
        return this.childNodes.forEach((Pe => ee += Pe.textContent)), ee
      }
      set textContent(ee) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ee))
      }
      get classList() {
        return new sy(this.attributes.class, (ee => {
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
            const Pe = {},
              Ne = /:(.+)/;
            return ee.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ee) {
              if (ee) {
                const Me = ee.split(Ne);
                Me.length > 1 && (Pe[cq(Me[0].trim())] = Me[1].trim())
              }
            })), Pe
          }(this.attributes.style) : {},
          Pe = /\B([A-Z])/g;
        return ee.setProperty = (Ne, Me, qe) => {
          if (Pe.test(Ne)) return;
          const ye = cq(Ne);
          Me ? ee[ye] = Me : delete ee[ye], "important" === qe && (ee[ye] += " !important"), this.attributes.style = Iq(ee)
        }, ee.removeProperty = Ne => {
          if (Pe.test(Ne)) return "";
          const Me = cq(Ne),
            qe = ee[Me] || "";
          return delete ee[Me], this.attributes.style = Iq(ee), qe
        }, ee
      }
      getAttribute(ee) {
        return void 0 === this.attributes[ee] ? null : this.attributes[ee]
      }
      setAttribute(ee, Pe) {
        this.attributes[ee] = Pe
      }
      setAttributeNS(ee, Pe, Ne) {
        this.setAttribute(Pe, Ne)
      }
      removeAttribute(ee) {
        delete this.attributes[ee]
      }
      appendChild(ee) {
        return Qy(this, ee)
      }
      insertBefore(ee, Pe) {
        return xy(this, ee, Pe)
      }
      removeChild(ee) {
        return Ry(this, ee)
      }
      attachShadow(ee) {
        const Pe = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Pe, Pe
      }
      dispatchEvent(ee) {
        return !0
      }
      toString() {
        let ee = "";
        for (const Pe in this.attributes) ee += `${Pe}="${this.attributes[Pe]}" `;
        return `${this.tagName} ${ee}`
      }
    }
    class qy extends My {
      constructor() {
        super(...arguments), YM(this, "currentTime"), YM(this, "volume"), YM(this, "paused"), YM(this, "muted"), YM(this, "playbackRate"), YM(this, "loop")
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
    class yy extends My {
      constructor() {
        super(...arguments), YM(this, "tagName", "DIALOG"), YM(this, "nodeName", "DIALOG")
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
    class Yy extends ey {
      constructor(ee) {
        super(), YM(this, "nodeType", 3), YM(this, "nodeName", "#text"), YM(this, "RRNodeType", fq.Text), YM(this, "data"), this.data = ee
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
    class ty extends ey {
      constructor(ee) {
        super(), YM(this, "nodeType", 8), YM(this, "nodeName", "#comment"), YM(this, "RRNodeType", fq.Comment), YM(this, "data"), this.data = ee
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
    class ly extends ey {
      constructor(ee) {
        super(), YM(this, "nodeName", "#cdata-section"), YM(this, "nodeType", 4), YM(this, "RRNodeType", fq.CDATA), YM(this, "data"), this.data = ee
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
    class sy {
      constructor(ee, Pe) {
        var Ne = this;
        if (YM(this, "onChange"), YM(this, "classes", []), YM(this, "add", (function() {
            for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
            for (const qe of Pe) {
              const ee = String(qe);
              Ne.classes.indexOf(ee) >= 0 || Ne.classes.push(ee)
            }
            Ne.onChange && Ne.onChange(Ne.classes.join(" "))
          })), YM(this, "remove", (function() {
            for (var ee = arguments.length, Pe = new Array(ee), Me = 0; Me < ee; Me++) Pe[Me] = arguments[Me];
            Ne.classes = Ne.classes.filter((ee => -1 === Pe.indexOf(ee))), Ne.onChange && Ne.onChange(Ne.classes.join(" "))
          })), ee) {
          const Pe = ee.trim().split(/\s+/);
          this.classes.push(...Pe)
        }
        this.onChange = Pe
      }
    }

    function Qy(ee, Pe) {
      return Pe.parentNode && Pe.parentNode.removeChild(Pe), ee.lastChild ? (ee.lastChild.nextSibling = Pe, Pe.previousSibling = ee.lastChild) : (ee.firstChild = Pe, Pe.previousSibling = null), ee.lastChild = Pe, Pe.nextSibling = null, Pe.parentNode = ee, Pe.parentElement = ee, Pe.ownerDocument = ee.ownerDocument, Pe
    }

    function xy(ee, Pe, Ne) {
      if (!Ne) return Qy(ee, Pe);
      if (Ne.parentNode !== ee) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Pe === Ne || (Pe.parentNode && Pe.parentNode.removeChild(Pe), Pe.previousSibling = Ne.previousSibling, Ne.previousSibling = Pe, Pe.nextSibling = Ne, Pe.previousSibling ? Pe.previousSibling.nextSibling = Pe : ee.firstChild = Pe, Pe.parentElement = ee, Pe.parentNode = ee, Pe.ownerDocument = ee.ownerDocument), Pe
    }

    function Ry(ee, Pe) {
      if (Pe.parentNode !== ee) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Pe.previousSibling ? Pe.previousSibling.nextSibling = Pe.nextSibling : ee.firstChild = Pe.nextSibling, Pe.nextSibling ? Pe.nextSibling.previousSibling = Pe.previousSibling : ee.lastChild = Pe.previousSibling, Pe.previousSibling = null, Pe.nextSibling = null, Pe.parentElement = null, Pe.parentNode = null, Pe
    }
    var Ly = (ee => (ee[ee.PLACEHOLDER = 0] = "PLACEHOLDER", ee[ee.ELEMENT_NODE = 1] = "ELEMENT_NODE", ee[ee.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ee[ee.TEXT_NODE = 3] = "TEXT_NODE", ee[ee.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ee[ee.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ee[ee.ENTITY_NODE = 6] = "ENTITY_NODE", ee[ee.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ee[ee.COMMENT_NODE = 8] = "COMMENT_NODE", ee[ee.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ee[ee.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ee[ee.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ee))(Ly || {});
    const my = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      hy = {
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
    let uy = null;

    function Hy(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe.mirror || Pe.ownerDocument.mirror;
      ee = function(ee, Pe, Ne, Me) {
          var qe;
          Ne.afterAppend && !uy && (uy = new WeakSet, setTimeout((() => {
            uy = null
          }), 0));
          if (!Vy(ee, Pe)) {
            const ye = dy(Pe, Ne.mirror, Me);
            null == (qe = ee.parentNode) || qe.replaceChild(ye, ee), ee = ye
          }
          switch (Pe.RRNodeType) {
            case fq.Document:
              if (!Fy(ee, Pe, Ne.mirror, Me)) {
                const qe = Me.getMeta(Pe);
                qe && (Ne.mirror.removeNodeFromMap(ee), ee.close(), ee.open(), Ne.mirror.add(ee, qe), null == uy || uy.add(ee))
              }
              break;
            case fq.Element: {
              const qe = ee,
                ye = Pe;
              switch (ye.tagName) {
                case "IFRAME": {
                  const qe = ee.contentDocument;
                  if (!qe) break;
                  Hy(qe, Pe.contentDocument, Ne, Me);
                  break
                }
              }
              ye.shadowRoot && (qe.shadowRoot || qe.attachShadow({
                  mode: "open"
                }), Xy(qe.shadowRoot, ye.shadowRoot, Ne, Me)),
                function(ee, Pe, Ne) {
                  const Me = ee.attributes,
                    qe = Pe.attributes;
                  for (const Ye in qe) {
                    const Me = qe[Ye],
                      te = Ne.getMeta(Pe);
                    if ((null == te ? void 0 : te.isSVG) && my[Ye]) ee.setAttributeNS(my[Ye], Ye, Me);
                    else if ("CANVAS" === Pe.tagName && "rr_dataURL" === Ye) {
                      const Pe = document.createElement("img");
                      Pe.src = Me, Pe.onload = () => {
                        const Ne = ee.getContext("2d");
                        Ne && Ne.drawImage(Pe, 0, 0, Pe.width, Pe.height)
                      }
                    } else {
                      if ("IFRAME" === Pe.tagName && "srcdoc" === Ye) continue;
                      try {
                        ee.setAttribute(Ye, Me)
                      } catch (ye) {
                        console.warn(ye)
                      }
                    }
                  }
                  for (const {
                      name: Ye
                    }
                    of Array.from(Me)) Ye in qe || ee.removeAttribute(Ye);
                  Pe.scrollLeft && (ee.scrollLeft = Pe.scrollLeft), Pe.scrollTop && (ee.scrollTop = Pe.scrollTop)
                }(qe, ye, Me);
              break
            }
          }
          return ee
        }(ee, Pe, Ne, Me), Xy(ee, Pe, Ne, Me),
        function(ee, Pe, Ne) {
          var Me;
          switch (Pe.RRNodeType) {
            case fq.Document: {
              const ee = Pe.scrollData;
              ee && Ne.applyScroll(ee, !0);
              break
            }
            case fq.Element: {
              const Me = ee,
                ye = Pe;
              switch (ye.scrollData && Ne.applyScroll(ye.scrollData, !0), ye.inputData && Ne.applyInput(ye.inputData), ye.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Pe = ee,
                    Ne = ye;
                  void 0 !== Ne.paused && (Ne.paused ? Pe.pause() : Pe.play()), void 0 !== Ne.muted && (Pe.muted = Ne.muted), void 0 !== Ne.volume && (Pe.volume = Ne.volume), void 0 !== Ne.currentTime && (Pe.currentTime = Ne.currentTime), void 0 !== Ne.playbackRate && (Pe.playbackRate = Ne.playbackRate), void 0 !== Ne.loop && (Pe.loop = Ne.loop);
                  break
                }
                case "CANVAS": {
                  const qe = Pe;
                  if (null !== qe.rr_dataURL) {
                    const ee = document.createElement("img");
                    ee.onload = () => {
                      const Pe = Me.getContext("2d");
                      Pe && Pe.drawImage(ee, 0, 0, ee.width, ee.height)
                    }, ee.src = qe.rr_dataURL
                  }
                  qe.canvasMutations.forEach((Pe => Ne.applyCanvas(Pe.event, Pe.mutation, ee)));
                  break
                }
                case "STYLE": {
                  const ee = Me.sheet;
                  ee && Pe.rules.forEach((Pe => Ne.applyStyleSheetMutation(Pe, ee)));
                  break
                }
                case "DIALOG": {
                  const ee = Me,
                    Pe = ye,
                    Ne = ee.open,
                    Ye = ee.matches("dialog:modal"),
                    te = Pe.open,
                    le = Pe.isModal,
                    se = Ye !== le,
                    Qe = Ne !== te;
                  if ((se || Ne && Qe) && ee.close(), te && (Qe || se)) try {
                    le ? ee.showModal() : ee.show()
                  } catch (qe) {
                    console.warn(qe)
                  }
                  break
                }
              }
              break
            }
            case fq.Text:
            case fq.Comment:
            case fq.CDATA:
              ee.textContent !== Pe.data && (ee.textContent = Pe.data)
          }(null == uy ? void 0 : uy.has(ee)) && (uy.delete(ee), null == (Me = Ne.afterAppend) || Me.call(Ne, ee, Ne.mirror.getId(ee)))
        }(ee, Pe, Ne)
    }

    function Xy(ee, Pe, Ne, Me) {
      const qe = Array.from(ee.childNodes),
        ye = Pe.childNodes;
      if (0 === qe.length && 0 === ye.length) return;
      let Ye, te, le = 0,
        se = qe.length - 1,
        Qe = 0,
        xe = ye.length - 1,
        Re = qe[le],
        Le = qe[se],
        me = ye[Qe],
        he = ye[xe];
      for (; le <= se && Qe <= xe;)
        if (void 0 === Re) Re = qe[++le];
        else if (void 0 === Le) Le = qe[--se];
      else if (Fy(Re, me, Ne.mirror, Me)) Re = qe[++le], me = ye[++Qe];
      else if (Fy(Le, he, Ne.mirror, Me)) Le = qe[--se], he = ye[--xe];
      else if (Fy(Re, he, Ne.mirror, Me)) {
        try {
          ee.insertBefore(Re, Le.nextSibling)
        } catch (Xe) {
          console.warn(Xe)
        }
        Re = qe[++le], he = ye[--xe]
      } else if (Fy(Le, me, Ne.mirror, Me)) {
        try {
          ee.insertBefore(Le, Re)
        } catch (Xe) {
          console.warn(Xe)
        }
        Le = qe[--se], me = ye[++Qe]
      } else {
        if (!Ye) {
          Ye = {};
          for (let ee = le; ee <= se; ee++) {
            const Pe = qe[ee];
            Pe && Ne.mirror.hasNode(Pe) && (Ye[Ne.mirror.getId(Pe)] = ee)
          }
        }
        te = Ye[Me.getId(me)];
        const Pe = qe[te];
        if (void 0 !== te && Pe && Fy(Pe, me, Ne.mirror, Me)) {
          try {
            ee.insertBefore(Pe, Re)
          } catch (Xe) {
            console.warn(Xe)
          }
          qe[te] = void 0
        } else {
          const Pe = dy(me, Ne.mirror, Me);
          "#document" === ee.nodeName && Re && (Pe.nodeType === Pe.DOCUMENT_TYPE_NODE && Re.nodeType === Re.DOCUMENT_TYPE_NODE || Pe.nodeType === Pe.ELEMENT_NODE && Re.nodeType === Re.ELEMENT_NODE) && (ee.removeChild(Re), Ne.mirror.removeNodeFromMap(Re), Re = qe[++le]);
          try {
            ee.insertBefore(Pe, Re || null)
          } catch (Xe) {
            console.warn(Xe)
          }
        }
        me = ye[++Qe]
      }
      if (le > se) {
        const Pe = ye[xe + 1];
        let qe = null;
        for (Pe && (qe = Ne.mirror.WU(Me.getId(Pe))); Qe <= xe; ++Qe) {
          const Pe = dy(ye[Qe], Ne.mirror, Me);
          try {
            ee.insertBefore(Pe, qe)
          } catch (Xe) {
            console.warn(Xe)
          }
        }
      } else if (Qe > xe)
        for (; le <= se; le++) {
          const Pe = qe[le];
          if (Pe && Pe.parentNode === ee) try {
            ee.removeChild(Pe), Ne.mirror.removeNodeFromMap(Pe)
          } catch (Xe) {
            console.warn(Xe)
          }
        }
      let ue = ee.firstChild,
        He = Pe.firstChild;
      for (; null !== ue && null !== He;) Hy(ue, He, Ne, Me), ue = ue.nextSibling, He = He.nextSibling
    }

    function dy(ee, Pe, Ne) {
      const Me = Ne.getId(ee),
        qe = Ne.getMeta(ee);
      let ye = null;
      if (Me > -1 && (ye = Pe.WU(Me)), null !== ye && Vy(ye, ee)) return ye;
      switch (ee.RRNodeType) {
        case fq.Document:
          ye = new Document;
          break;
        case fq.DocumentType:
          ye = document.implementation.createDocumentType(ee.name, ee.publicId, ee.systemId);
          break;
        case fq.Element: {
          let Pe = ee.tagName.toLowerCase();
          Pe = hy[Pe] || Pe, ye = qe && "isSVG" in qe && (null == qe ? void 0 : qe.isSVG) ? document.createElementNS(my.svg, Pe) : document.createElement(ee.tagName);
          break
        }
        case fq.Text:
          ye = document.createTextNode(ee.data);
          break;
        case fq.Comment:
          ye = document.createComment(ee.data);
          break;
        case fq.CDATA:
          ye = document.createCDATASection(ee.data)
      }
      qe && Pe.add(ye, {
        ...qe
      });
      try {
        null == uy || uy.add(ye)
      } catch (Ye) {}
      return ye
    }

    function Vy(ee, Pe) {
      return ee.nodeType === Pe.nodeType && (ee.nodeType !== ee.ELEMENT_NODE || ee.tagName.toUpperCase() === Pe.tagName)
    }

    function Fy(ee, Pe, Ne, Me) {
      const qe = Ne.getId(ee),
        ye = Me.getId(Pe);
      return -1 !== qe && qe === ye && Vy(ee, Pe)
    }
    class Sy extends Py {
      constructor(ee) {
        super(), YM(this, "UNSERIALIZED_STARTING_ID", -2), YM(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), YM(this, "mirror", new Uy), YM(this, "scrollData", null), ee && (this.mirror = ee)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ee, Pe, Ne) {
        return new Sy
      }
      createDocumentType(ee, Pe, Ne) {
        const Me = new Zy(ee, Pe, Ne);
        return Me.ownerDocument = this, Me
      }
      createElement(ee) {
        const Pe = ee.toUpperCase();
        let Ne;
        switch (Pe) {
          case "AUDIO":
          case "VIDEO":
            Ne = new Ky(Pe);
            break;
          case "IFRAME":
            Ne = new Dy(Pe, this.mirror);
            break;
          case "CANVAS":
            Ne = new Wy(Pe);
            break;
          case "STYLE":
            Ne = new ky(Pe);
            break;
          case "DIALOG":
            Ne = new zy(Pe);
            break;
          default:
            Ne = new jy(Pe)
        }
        return Ne.ownerDocument = this, Ne
      }
      createComment(ee) {
        const Pe = new vy(ee);
        return Pe.ownerDocument = this, Pe
      }
      createCDATASection(ee) {
        const Pe = new py(ee);
        return Pe.ownerDocument = this, Pe
      }
      createTextNode(ee) {
        const Pe = new Jy(ee);
        return Pe.ownerDocument = this, Pe
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Zy = Ny;
    class jy extends My {
      constructor() {
        super(...arguments), YM(this, "inputData", null), YM(this, "scrollData", null)
      }
    }
    class Ky extends qy {}
    class zy extends yy {}
    class Wy extends jy {
      constructor() {
        super(...arguments), YM(this, "rr_dataURL", null), YM(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class ky extends jy {
      constructor() {
        super(...arguments), YM(this, "rules", [])
      }
    }
    class Dy extends jy {
      constructor(ee, Pe) {
        super(ee), YM(this, "contentDocument", new Sy), this.contentDocument.mirror = Pe
      }
    }
    const Jy = Yy,
      vy = ty,
      py = ly;

    function Ay(ee, Pe, Ne, Me) {
      let qe;
      switch (ee.nodeType) {
        case Ly.DOCUMENT_NODE:
          Me && "IFRAME" === Me.nodeName ? qe = Me.contentDocument : (qe = Pe, qe.compatMode = ee.compatMode);
          break;
        case Ly.DOCUMENT_TYPE_NODE: {
          const Ne = ee;
          qe = Pe.createDocumentType(Ne.name, Ne.publicId, Ne.systemId);
          break
        }
        case Ly.ELEMENT_NODE: {
          const Ne = ee,
            Me = (ye = Ne) instanceof HTMLFormElement ? "FORM" : ye.tagName.toUpperCase();
          qe = Pe.createElement(Me);
          const Ye = qe;
          for (const {
              name: ee,
              value: Pe
            }
            of Array.from(Ne.attributes)) Ye.attributes[ee] = Pe;
          Ne.scrollLeft && (Ye.scrollLeft = Ne.scrollLeft), Ne.scrollTop && (Ye.scrollTop = Ne.scrollTop);
          break
        }
        case Ly.TEXT_NODE:
          qe = Pe.createTextNode(ee.textContent || "");
          break;
        case Ly.CDATA_SECTION_NODE:
          qe = Pe.createCDATASection(ee.data);
          break;
        case Ly.COMMENT_NODE:
          qe = Pe.createComment(ee.textContent || "");
          break;
        case Ly.DOCUMENT_FRAGMENT_NODE:
          qe = Me.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var ye;
      let Ye = Ne.getMeta(ee);
      return Pe instanceof Sy && (Ye || (Ye = wy(qe, Pe.unserializedId), Ne.add(ee, Ye)), Pe.mirror.add(qe, {
        ...Ye
      })), qe
    }

    function ny(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new sM,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Sy;
      return function ee(Me, qe) {
        const ye = Ay(Me, Ne, Pe, qe);
        if (null !== ye)
          if ("IFRAME" !== (null == qe ? void 0 : qe.nodeName) && Me.nodeType !== Ly.DOCUMENT_FRAGMENT_NODE && (null == qe || qe.appendChild(ye), ye.parentNode = qe, ye.parentElement = qe), "IFRAME" === Me.nodeName) {
            const Pe = Me.contentDocument;
            Pe && ee(Pe, ye)
          } else Me.nodeType !== Ly.DOCUMENT_NODE && Me.nodeType !== Ly.ELEMENT_NODE && Me.nodeType !== Ly.DOCUMENT_FRAGMENT_NODE || (Me.nodeType === Ly.ELEMENT_NODE && Me.shadowRoot && ee(Me.shadowRoot, ye), Me.childNodes.forEach((Pe => ee(Pe, ye))))
      }(ee, null), Ne
    }
    class Uy {
      constructor() {
        YM(this, "idNodeMap", new Map), YM(this, "nodeMetaMap", new WeakMap)
      }
      getId(ee) {
        var Pe;
        if (!ee) return -1;
        return (null == (Pe = this.getMeta(ee)) ? void 0 : Pe.id) ?? -1
      }
      WU(ee) {
        return this.idNodeMap.get(ee) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ee) {
        return this.nodeMetaMap.get(ee) || null
      }
      removeNodeFromMap(ee) {
        const Pe = this.getId(ee);
        this.idNodeMap.delete(Pe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
      }
      has(ee) {
        return this.idNodeMap.has(ee)
      }
      hasNode(ee) {
        return this.nodeMetaMap.has(ee)
      }
      add(ee, Pe) {
        const Ne = Pe.id;
        this.idNodeMap.set(Ne, ee), this.nodeMetaMap.set(ee, Pe)
      }
      replace(ee, Pe) {
        const Ne = this.WU(ee);
        if (Ne) {
          const ee = this.nodeMetaMap.get(Ne);
          ee && this.nodeMetaMap.set(Pe, ee)
        }
        this.idNodeMap.set(ee, Pe)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function wy(ee, Pe) {
      switch (ee.RRNodeType) {
        case fq.Document:
          return {
            id: Pe, type: ee.RRNodeType, childNodes: []
          };
        case fq.DocumentType: {
          const Ne = ee;
          return {
            id: Pe,
            type: ee.RRNodeType,
            name: Ne.name,
            publicId: Ne.publicId,
            systemId: Ne.systemId
          }
        }
        case fq.Element:
          return {
            id: Pe, type: ee.RRNodeType, tagName: ee.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case fq.Text:
        case fq.Comment:
          return {
            id: Pe, type: ee.RRNodeType, textContent: ee.textContent || ""
          };
        case fq.CDATA:
          return {
            id: Pe, type: ee.RRNodeType, textContent: ""
          }
      }
    }
    const Ey = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Ty = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      oy = {},
      gy = {};

    function Gy(ee) {
      if (oy[ee]) return oy[ee];
      const Pe = globalThis[ee],
        Ne = Pe.prototype,
        Me = ee in Ey ? Ey[ee] : void 0,
        qe = Boolean(Me && Me.every((ee => {
          var Pe, Me;
          return Boolean(null == (Me = null == (Pe = Object.getOwnPropertyDescriptor(Ne, ee)) ? void 0 : Pe.get) ? void 0 : Me.toString().includes("[native code]"))
        }))),
        ye = ee in Ty ? Ty[ee] : void 0,
        Ye = Boolean(ye && ye.every((ee => {
          var Pe;
          return "function" === typeof Ne[ee] && (null == (Pe = Ne[ee]) ? void 0 : Pe.toString().includes("[native code]"))
        })));
      if (qe && Ye && !globalThis.Zone) return oy[ee] = Pe.prototype, Pe.prototype;
      try {
        const Me = document.createElement("iframe");
        Me.style.display = "none", document.body.appendChild(Me);
        const qe = Me.contentWindow;
        if (!qe) return Pe.prototype;
        const ye = qe[ee].prototype;
        if (!ye) return Me.remove(), Ne;
        const Ye = navigator.userAgent;
        return Ye.includes("Safari") && !Ye.includes("Chrome") ? (Me.classList.add("rr-block"), Me.setAttribute("__rrwebUntaintedMutationObserver", ""), gy[ee] = () => Me.remove()) : Me.remove(), oy[ee] = ye
      } catch {
        return Ne
      }
    }
    const ry = {};

    function By(ee, Pe, Ne) {
      var Me, qe;
      const ye = null == (Me = ry[ee]) ? void 0 : Me[Ne];
      if (ye) return ye.call(Pe);
      const Ye = Gy(ee),
        te = null == (qe = Object.getOwnPropertyDescriptor(Ye, Ne)) ? void 0 : qe.get;
      return te ? ((ry[ee] || (ry[ee] = {}))[Ne] = te, te.call(Pe)) : Pe[Ne]
    }
    const Cy = {};

    function fy(ee, Pe, Ne) {
      const Me = `${ee}.${String(Ne)}`;
      if (Cy[Me]) return Cy[Me].bind(Pe);
      const qe = Gy(ee)[Ne];
      return "function" !== typeof qe ? Pe[Ne] : (Cy[Me] = qe, qe.bind(Pe))
    }

    function Iy() {
      return [Gy("MutationObserver").constructor, gy.MutationObserver ?? (() => {})]
    }
    let iy = Date.now;

    function Oy(ee, Pe, Ne) {
      try {
        if (!(Pe in ee)) return () => {};
        const Me = ee[Pe],
          qe = Ne(Me);
        return "function" === typeof qe && (qe.prototype = qe.prototype || {}, Object.defineProperties(qe, {
          __rrweb_original__: {
            enumerable: !1,
            value: Me
          }
        })), ee[Pe] = qe, () => {
          ee[Pe] = Me
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (iy = () => (new Date).getTime());
    const cy = {
      ownerDocument: function(ee) {
        return By("Node", ee, "ownerDocument")
      },
      childNodes: function(ee) {
        return By("Node", ee, "childNodes")
      },
      parentNode: function(ee) {
        return By("Node", ee, "parentNode")
      },
      parentElement: function(ee) {
        return By("Node", ee, "parentElement")
      },
      textContent: function(ee) {
        return By("Node", ee, "textContent")
      },
      firstChild: function(ee) {
        return By("Node", ee, "firstChild")
      },
      lastChild: function(ee) {
        return By("Node", ee, "lastChild")
      },
      nextSibling: function(ee) {
        return By("Node", ee, "nextSibling")
      },
      previousSibling: function(ee) {
        return By("Node", ee, "previousSibling")
      },
      contains: function(ee, Pe) {
        return fy("Node", ee, "contains")(Pe)
      },
      getRootNode: function(ee) {
        return fy("Node", ee, "getRootNode")()
      },
      host: function(ee) {
        return ee && "host" in ee ? By("ShadowRoot", ee, "host") : null
      },
      styleSheets: function(ee) {
        return ee.styleSheets
      },
      shadowRoot: function(ee) {
        return ee && "shadowRoot" in ee ? By("Element", ee, "shadowRoot") : null
      },
      querySelector: function(ee, Pe) {
        return By("Element", ee, "querySelector")(Pe)
      },
      querySelectorAll: function(ee, Pe) {
        return By("Element", ee, "querySelectorAll")(Pe)
      },
      nowTimestamp: iy,
      mutationObserverCtor: Iy,
      patch: Oy
    };

    function ay(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Me = {
        capture: !0,
        passive: !0
      };
      return Ne.addEventListener(ee, Pe, Me), () => Ne.removeEventListener(ee, Pe, Me)
    }
    const by = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let eY = {
      map: {},
      getId: () => (console.error(by), -1),
      WU: () => (console.error(by), null),
      removeNodeFromMap() {
        console.error(by)
      },
      has: () => (console.error(by), !1),
      reset() {
        console.error(by)
      }
    };

    function PY(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Me = null,
        qe = 0;
      return function() {
        for (var ye = arguments.length, Ye = new Array(ye), te = 0; te < ye; te++) Ye[te] = arguments[te];
        const le = Date.now();
        qe || !1 !== Ne.leading || (qe = le);
        const se = Pe - (le - qe),
          Qe = this;
        se <= 0 || se > Pe ? (Me && (clearTimeout(Me), Me = null), qe = le, ee.apply(Qe, Ye)) : Me || !1 === Ne.trailing || (Me = setTimeout((() => {
          qe = !1 === Ne.leading ? 0 : Date.now(), Me = null, ee.apply(Qe, Ye)
        }), se))
      }
    }

    function NY(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const ye = qe.Object.getOwnPropertyDescriptor(ee, Pe);
      return qe.Object.defineProperty(ee, Pe, Me ? Ne : {
        set(ee) {
          setTimeout((() => {
            Ne.set.call(this, ee)
          }), 0), ye && ye.set && ye.set.call(this, ee)
        }
      }), () => NY(ee, Pe, ye || {}, !0)
    }

    function MY(ee) {
      var Pe, Ne, Me, qe;
      const ye = ee.document;
      return {
        left: ye.scrollingElement ? ye.scrollingElement.scrollLeft : void 0 !== ee.pageXOffset ? ee.pageXOffset : ye.documentElement.scrollLeft || (null == ye ? void 0 : ye.body) && (null == (Pe = cy.parentElement(ye.body)) ? void 0 : Pe.scrollLeft) || (null == (Ne = null == ye ? void 0 : ye.body) ? void 0 : Ne.scrollLeft) || 0,
        top: ye.scrollingElement ? ye.scrollingElement.scrollTop : void 0 !== ee.pageYOffset ? ee.pageYOffset : (null == ye ? void 0 : ye.documentElement.scrollTop) || (null == ye ? void 0 : ye.body) && (null == (Me = cy.parentElement(ye.body)) ? void 0 : Me.scrollTop) || (null == (qe = null == ye ? void 0 : ye.body) ? void 0 : qe.scrollTop) || 0
      }
    }

    function qY() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function yY() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function YY(ee) {
      if (!ee) return null;
      return ee.nodeType === ee.ELEMENT_NODE ? ee : cy.parentElement(ee)
    }

    function tY(ee, Pe, Ne, Me) {
      if (!ee) return !1;
      const qe = YY(ee);
      if (!qe) return !1;
      try {
        if ("string" === typeof Pe) {
          if (qe.classList.contains(Pe)) return !0;
          if (Me && null !== qe.closest("." + Pe)) return !0
        } else if (MP(qe, Pe, Me)) return !0
      } catch (ye) {}
      if (Ne) {
        if (qe.matches(Ne)) return !0;
        if (Me && null !== qe.closest(Ne)) return !0
      }
      return !1
    }

    function lY(ee, Pe) {
      return -1 !== Pe.getId(ee)
    }

    function sY(ee, Pe, Ne) {
      return !("TITLE" !== ee.tagName || !Ne.headTitleMutations) || -2 === Pe.getId(ee)
    }

    function QY(ee, Pe) {
      if (Fe(ee)) return !1;
      const Ne = Pe.getId(ee);
      if (!Pe.has(Ne)) return !0;
      const Me = cy.parentNode(ee);
      return (!Me || Me.nodeType !== ee.DOCUMENT_NODE) && (!Me || QY(Me, Pe))
    }

    function xY(ee) {
      return Boolean(ee.changedTouches)
    }

    function RY() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ee && !ee.NodeList.prototype.forEach && (ee.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ee && !ee.DOMTokenList.prototype.forEach && (ee.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function LY(ee) {
      const Pe = {},
        Ne = (ee, Ne) => {
          const Me = {
            value: ee,
            parent: Ne,
            children: []
          };
          return Pe[ee.node.id] = Me, Me
        },
        Me = [];
      for (const qe of ee) {
        const {
          nextId: ee,
          parentId: ye
        } = qe;
        if (ee && ee in Pe) {
          const ye = Pe[ee];
          if (ye.parent) {
            const ee = ye.parent.children.indexOf(ye);
            ye.parent.children.splice(ee, 0, Ne(qe, ye.parent))
          } else {
            const ee = Me.indexOf(ye);
            Me.splice(ee, 0, Ne(qe, null))
          }
        } else if (ye in Pe) {
          const ee = Pe[ye];
          ee.children.push(Ne(qe, ee))
        } else Me.push(Ne(qe, null))
      }
      return Me
    }

    function mY(ee, Pe) {
      Pe(ee.value);
      for (let Ne = ee.children.length - 1; Ne >= 0; Ne--) mY(ee.children[Ne], Pe)
    }

    function hY(ee, Pe) {
      return Boolean("IFRAME" === ee.nodeName && Pe.getMeta(ee))
    }

    function uY(ee, Pe) {
      return Boolean("LINK" === ee.nodeName && ee.nodeType === ee.ELEMENT_NODE && ee.getAttribute && "stylesheet" === ee.getAttribute("rel") && Pe.getMeta(ee))
    }

    function HY(ee, Pe) {
      var Ne, Me;
      const qe = null == (Me = null == (Ne = ee.ownerDocument) ? void 0 : Ne.defaultView) ? void 0 : Me.frameElement;
      if (!qe || qe === Pe) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const ye = qe.getBoundingClientRect(),
        Ye = HY(qe, Pe),
        te = ye.height / qe.clientHeight;
      return {
        x: ye.x * Ye.relativeScale + Ye.x,
        y: ye.y * Ye.relativeScale + Ye.y,
        relativeScale: te,
        absoluteScale: Ye.absoluteScale * te
      }
    }

    function XY(ee) {
      return !!ee && (ee instanceof ey && "shadowRoot" in ee ? Boolean(ee.shadowRoot) : Boolean(cy.shadowRoot(ee)))
    }

    function dY(ee, Pe) {
      const Ne = null == ee ? void 0 : ee[Pe[0]];
      return Ne ? 1 === Pe.length ? Ne : dY(Ne.cssRules, Pe.slice(1)) : null
    }

    function VY(ee) {
      const Pe = [...ee],
        Ne = Pe.pop();
      return {
        positions: Pe,
        index: Ne
      }
    }

    function FY(ee) {
      const Pe = new Set,
        Ne = [];
      for (let Me = ee.length; Me--;) {
        const qe = ee[Me];
        Pe.has(qe.id) || (Ne.push(qe), Pe.add(qe.id))
      }
      return Ne
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (eY = new Proxy(eY, {
      get: (ee, Pe, Ne) => ("map" === Pe && console.error(by), Reflect.get(ee, Pe, Ne))
    }));
    class SY {
      constructor() {
        ye(this, "id", 1), ye(this, "styleIDMap", new WeakMap), ye(this, "idStyleMap", new Map)
      }
      getId(ee) {
        return this.styleIDMap.get(ee) ?? -1
      }
      has(ee) {
        return this.styleIDMap.has(ee)
      }
      add(ee, Pe) {
        if (this.has(ee)) return this.getId(ee);
        let Ne;
        return Ne = void 0 === Pe ? this.id++ : Pe, this.styleIDMap.set(ee, Ne), this.idStyleMap.set(Ne, ee), Ne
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

    function ZY(ee) {
      var Pe;
      let Ne = null;
      return "getRootNode" in ee && (null == (Pe = cy.getRootNode(ee)) ? void 0 : Pe.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && cy.host(cy.getRootNode(ee)) && (Ne = cy.host(cy.getRootNode(ee))), Ne
    }

    function jY(ee) {
      let Pe, Ne = ee;
      for (; Pe = ZY(Ne);) Ne = Pe;
      return Ne
    }

    function KY(ee) {
      const Pe = cy.ownerDocument(ee);
      if (!Pe) return !1;
      const Ne = jY(ee);
      return cy.contains(Pe, Ne)
    }

    function zY(ee) {
      const Pe = cy.ownerDocument(ee);
      return !!Pe && (cy.contains(Pe, ee) || KY(ee))
    }
    Symbol.toStringTag;
    var WY = (ee => (ee[ee.DomContentLoaded = 0] = "DomContentLoaded", ee[ee.Load = 1] = "Load", ee[ee.FullSnapshot = 2] = "FullSnapshot", ee[ee.IncrementalSnapshot = 3] = "IncrementalSnapshot", ee[ee.Meta = 4] = "Meta", ee[ee.Custom = 5] = "Custom", ee[ee.Plugin = 6] = "Plugin", ee[ee.Asset = 7] = "Asset", ee))(WY || {}),
      kY = (ee => (ee[ee.Mutation = 0] = "Mutation", ee[ee.MouseMove = 1] = "MouseMove", ee[ee.MouseInteraction = 2] = "MouseInteraction", ee[ee.Scroll = 3] = "Scroll", ee[ee.ViewportResize = 4] = "ViewportResize", ee[ee.Input = 5] = "Input", ee[ee.TouchMove = 6] = "TouchMove", ee[ee.MediaInteraction = 7] = "MediaInteraction", ee[ee.StyleSheetRule = 8] = "StyleSheetRule", ee[ee.CanvasMutation = 9] = "CanvasMutation", ee[ee.Font = 10] = "Font", ee[ee.Log = 11] = "Log", ee[ee.Drag = 12] = "Drag", ee[ee.StyleDeclaration = 13] = "StyleDeclaration", ee[ee.Selection = 14] = "Selection", ee[ee.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ee[ee.CustomElement = 16] = "CustomElement", ee))(kY || {}),
      DY = (ee => (ee[ee.MouseUp = 0] = "MouseUp", ee[ee.MouseDown = 1] = "MouseDown", ee[ee.Click = 2] = "Click", ee[ee.ContextMenu = 3] = "ContextMenu", ee[ee.DblClick = 4] = "DblClick", ee[ee.Focus = 5] = "Focus", ee[ee.Blur = 6] = "Blur", ee[ee.TouchStart = 7] = "TouchStart", ee[ee.TouchMove_Departed = 8] = "TouchMove_Departed", ee[ee.TouchEnd = 9] = "TouchEnd", ee[ee.TouchCancel = 10] = "TouchCancel", ee))(DY || {}),
      JY = (ee => (ee[ee.Mouse = 0] = "Mouse", ee[ee.Pen = 1] = "Pen", ee[ee.Touch = 2] = "Touch", ee))(JY || {}),
      vY = (ee => (ee[ee["2D"] = 0] = "2D", ee[ee.WebGL = 1] = "WebGL", ee[ee.WebGL2 = 2] = "WebGL2", ee))(vY || {}),
      pY = (ee => (ee[ee.Play = 0] = "Play", ee[ee.Pause = 1] = "Pause", ee[ee.Seeked = 2] = "Seeked", ee[ee.VolumeChange = 3] = "VolumeChange", ee[ee.RateChange = 4] = "RateChange", ee))(pY || {}),
      AY = (ee => (ee.Start = "start", ee.Pause = "pause", ee.Resume = "resume", ee.Resize = "resize", ee.Finish = "finish", ee.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ee.LoadStylesheetStart = "load-stylesheet-start", ee.LoadStylesheetEnd = "load-stylesheet-end", ee.SkipStart = "skip-start", ee.SkipEnd = "skip-end", ee.MouseInteraction = "mouse-interaction", ee.EventCast = "event-cast", ee.CustomEvent = "custom-event", ee.Flush = "flush", ee.StateChange = "state-change", ee.PlayBack = "play-back", ee.Destroy = "destroy", ee))(AY || {}),
      nY = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(nY || {});
    const UY = (ee, Pe) => `${ee}@${Pe}`;
    class wY {
      constructor() {
        ye(this, "frozen", !1), ye(this, "locked", !1), ye(this, "texts", []), ye(this, "attributes", []), ye(this, "attributeMap", new WeakMap), ye(this, "removes", []), ye(this, "mapRemoves", []), ye(this, "movedMap", {}), ye(this, "addedSet", new Set), ye(this, "movedSet", new Set), ye(this, "droppedSet", new Set), ye(this, "removesSubTreeCache", new Set), ye(this, "mutationCb"), ye(this, "blockClass"), ye(this, "blockSelector"), ye(this, "maskTextClass"), ye(this, "maskTextSelector"), ye(this, "inlineStylesheet"), ye(this, "maskInputOptions"), ye(this, "maskTextFn"), ye(this, "maskInputFn"), ye(this, "keepIframeSrcFn"), ye(this, "recordCanvas"), ye(this, "inlineImages"), ye(this, "slimDOMOptions"), ye(this, "dataURLOptions"), ye(this, "doc"), ye(this, "mirror"), ye(this, "iframeManager"), ye(this, "stylesheetManager"), ye(this, "shadowDomManager"), ye(this, "canvasManager"), ye(this, "processedNodeManager"), ye(this, "unattachedDoc"), ye(this, "processMutations", (ee => {
          ee.forEach(this.processMutation), this.emit()
        })), ye(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ee = [],
            Pe = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const xe of this.movedSet) {
            const ee = cy.parentNode(xe);
            this.removesSubTreeCache.has(ee) && !this.movedSet.has(ee) || this.addedSet.add(xe)
          }
          let Ne = null,
            Me = null,
            qe = -1,
            ye = null,
            Ye = !1;
          const te = new Set,
            le = this.addedSet.values();
          let se = le.next();
          for (; this.addedSet.size;) {
            if (null !== Ne && this.addedSet.has(cy.previousSibling(Ne))) ye = Ne, Ne = cy.previousSibling(Ne);
            else {
              for (this.addedSet.has(se.value) || (se = le.next()), Ne = se.value; Me = cy.parentNode(Ne), this.addedSet.has(Me);) Ne = Me;
              if (te.has(Me)) Me = null;
              else if (Me) {
                if (zY(Me) ? (Ye = TY(this.droppedSet, Me) || this.removesSubTreeCache.has(Me), Ye && TY(this.movedSet, Ne) && (Ye = !1)) : Ye = !0, this.addedSet.has(cy.lastChild(Me))) Ne = cy.lastChild(Me), ye = null;
                else
                  for (; ye = cy.nextSibling(Ne), this.addedSet.has(ye);) Ne = ye;
                if (qe = Fe(Me) ? this.mirror.getId(ZY(Ne)) : this.mirror.getId(Me), -1 === qe && Me.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ee = cy.host(Me);
                  qe = this.mirror.getId(ee)
                }
              }
            }
            if (this.addedSet.delete(Ne), !Me || -1 === qe) {
              te.add(Ne);
              continue
            }
            if (Ye) {
              this.droppedSet.add(Ne);
              continue
            }
            let Qe = !1;
            if (Ne.nodeType === Node.TEXT_NODE) {
              const ee = Me.tagName;
              if ("TEXTAREA" === ee) continue;
              "STYLE" === ee && Pe.has(qe) && (Qe = !0)
            }
            let xe = ye ? this.mirror.getId(ye) : null;
            for (; - 2 === xe;) ye = ye && cy.nextSibling(ye), xe = ye && this.mirror.getId(ye);
            if (-1 === xe) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", ye), Ne = null;
              continue
            }
            const Re = lP(Ne, {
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
                hY(ee, this.mirror) && this.iframeManager.addIframe(ee), uY(ee, this.mirror) && this.stylesheetManager.trackLinkElement(ee), XY(Ne) && this.shadowDomManager.addShadowRoot(cy.shadowRoot(Ne), this.doc)
              },
              onIframeLoad: (ee, Pe) => {
                this.iframeManager.attachIframe(ee, Pe), this.shadowDomManager.observeAttachShadow(ee)
              },
              onStylesheetLoad: (ee, Pe) => {
                this.stylesheetManager.attachLinkElement(ee, Pe)
              },
              cssCaptured: Qe
            });
            Re && (ee.push({
              parentId: qe,
              nextId: xe,
              node: Re
            }), Pe.add(Re.id))
          }
          const Qe = {
            texts: this.texts.map((ee => {
              const Pe = ee.node,
                Ne = cy.parentNode(Pe);
              return Ne && "TEXTAREA" === Ne.tagName && this.genTextAreaValueMutation(Ne), {
                id: this.mirror.getId(Pe),
                value: ee.value
              }
            })).filter((ee => !Pe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
            attributes: this.attributes.map((ee => {
              const {
                attributes: Pe
              } = ee;
              if ("string" === typeof Pe.style) {
                const Ne = JSON.stringify(ee.styleDiff),
                  Me = JSON.stringify(ee._unchangedStyles);
                Ne.length < Pe.style.length && (Ne + Me).split("var(").length === Pe.style.split("var(").length && (Pe.style = ee.styleDiff)
              }
              return {
                id: this.mirror.getId(ee.node),
                attributes: Pe
              }
            })).filter((ee => !Pe.has(ee.id))).filter((ee => this.mirror.has(ee.id))),
            removes: this.removes,
            adds: ee
          };
          (Qe.texts.length || Qe.attributes.length || Qe.removes.length || Qe.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Qe))
        })), ye(this, "genTextAreaValueMutation", (ee => {
          let Pe = this.attributeMap.get(ee);
          Pe || (Pe = {
            node: ee,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Pe), this.attributeMap.set(ee, Pe));
          const Ne = Array.from(cy.childNodes(ee), (ee => cy.textContent(ee) || "")).join("");
          Pe.attributes.value = We({
            element: ee,
            maskInputOptions: this.maskInputOptions,
            tagName: ee.tagName,
            type: Je(ee),
            value: Ne,
            maskInputFn: this.maskInputFn
          })
        })), ye(this, "processMutation", (ee => {
          if (!sY(ee.target, this.mirror, this.slimDOMOptions)) switch (ee.type) {
            case "characterData": {
              const Pe = cy.textContent(ee.target);
              tY(ee.target, this.blockClass, this.blockSelector, !1) || Pe === ee.oldValue || this.texts.push({
                value: qP(ee.target, this.maskTextClass, this.maskTextSelector, !0) && Pe ? this.maskTextFn ? this.maskTextFn(Pe, YY(ee.target)) : Pe.replace(/[\S]/g, "*") : Pe,
                node: ee.target
              });
              break
            }
            case "attributes": {
              const Ne = ee.target,
                Me = ke(Ne.tagName);
              let qe = ee.attributeName,
                ye = ee.target.getAttribute(qe);
              if ("value" === qe) {
                const ee = Je(Ne);
                ye = We({
                  element: Ne,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Ne.tagName,
                  type: ee,
                  value: ye,
                  maskInputFn: this.maskInputFn
                })
              }
              if (tY(ee.target, this.blockClass, this.blockSelector, !1) || ye === ee.oldValue) return;
              let Ye = this.attributeMap.get(ee.target);
              if ("iframe" === Me && "src" === qe && !this.keepIframeSrcFn(ye)) {
                if (Ne.contentDocument) return;
                qe = "rr_src"
              }
              if (Ye || (Ye = {
                  node: ee.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Ye), this.attributeMap.set(ee.target, Ye)), "type" === qe && "input" === Me && "password" === (ee.oldValue || "").toLowerCase() && Ne.setAttribute("data-rr-is-password", "true"), !NP(Me, qe))
                if (Ye.attributes[qe] = PP(this.doc, Me, ke(qe), ye), "style" === qe) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Pe) {
                    this.unattachedDoc = this.doc
                  }
                  const Me = this.unattachedDoc.createElement("span");
                  ee.oldValue && Me.setAttribute("style", ee.oldValue);
                  for (const ee of Array.from(Ne.style)) {
                    const Pe = Ne.style.getPropertyValue(ee),
                      qe = Ne.style.getPropertyPriority(ee);
                    Pe !== Me.style.getPropertyValue(ee) || qe !== Me.style.getPropertyPriority(ee) ? Ye.styleDiff[ee] = "" === qe ? Pe : [Pe, qe] : Ye._unchangedStyles[ee] = [Pe, qe]
                  }
                  for (const ee of Array.from(Me.style)) "" === Ne.style.getPropertyValue(ee) && (Ye.styleDiff[ee] = !1)
                } else "open" === qe && "DIALOG" === Ne.tagName && (Ne.matches("dialog:modal") ? Ye.attributes.rr_open_mode = "modal" : Ye.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (tY(ee.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ee.target.tagName) return void this.genTextAreaValueMutation(ee.target);
              ee.addedNodes.forEach((Pe => this.genAdds(Pe, ee.target))), ee.removedNodes.forEach((Pe => {
                const Ne = this.mirror.getId(Pe),
                  Me = Fe(ee.target) ? this.mirror.getId(cy.host(ee.target)) : this.mirror.getId(ee.target);
                tY(ee.target, this.blockClass, this.blockSelector, !1) || sY(Pe, this.mirror, this.slimDOMOptions) || !lY(Pe, this.mirror) || (this.addedSet.has(Pe) ? (EY(this.addedSet, Pe), this.droppedSet.add(Pe)) : this.addedSet.has(ee.target) && -1 === Ne || QY(ee.target, this.mirror) || (this.movedSet.has(Pe) && this.movedMap[UY(Ne, Me)] ? EY(this.movedSet, Pe) : (this.removes.push({
                  parentId: Me,
                  id: Ne,
                  isShadow: !(!Fe(ee.target) || !Se(ee.target)) || void 0
                }), function(ee, Pe) {
                  const Ne = [ee];
                  for (; Ne.length;) {
                    const ee = Ne.pop();
                    Pe.has(ee) || (Pe.add(ee), cy.childNodes(ee).forEach((ee => Ne.push(ee))))
                  }
                }(Pe, this.removesSubTreeCache))), this.mapRemoves.push(Pe))
              }))
          }
        })), ye(this, "genAdds", ((ee, Pe) => {
          if (!this.processedNodeManager.inOtherBuffer(ee, this) && !this.addedSet.has(ee) && !this.movedSet.has(ee)) {
            if (this.mirror.hasNode(ee)) {
              if (sY(ee, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ee);
              let Ne = null;
              Pe && this.mirror.hasNode(Pe) && (Ne = this.mirror.getId(Pe)), Ne && -1 !== Ne && (this.movedMap[UY(this.mirror.getId(ee), Ne)] = !0)
            } else this.addedSet.add(ee), this.droppedSet.delete(ee);
            tY(ee, this.blockClass, this.blockSelector, !1) || (cy.childNodes(ee).forEach((ee => this.genAdds(ee))), XY(ee) && cy.childNodes(cy.shadowRoot(ee)).forEach((Pe => {
              this.processedNodeManager.add(Pe, this), this.genAdds(Pe, ee)
            })))
          }
        }))
      }
      init(ee) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Pe => {
          this[Pe] = ee[Pe]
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

    function EY(ee, Pe) {
      ee.delete(Pe), cy.childNodes(Pe).forEach((Pe => EY(ee, Pe)))
    }

    function TY(ee, Pe) {
      return 0 !== ee.size && oY(ee, Pe)
    }

    function oY(ee, Pe) {
      if (ee.has(Pe)) return !0;
      const Ne = cy.parentNode(Pe);
      return !!Ne && oY(ee, Ne)
    }
    let gY;
    const GY = ee => {
        if (!gY) return ee;
        return function() {
          try {
            return ee(...arguments)
          } catch (Pe) {
            if (gY && !0 === gY(Pe)) return;
            throw Pe
          }
        }
      },
      rY = [];

    function BY(ee) {
      try {
        if ("composedPath" in ee) {
          const Pe = ee.composedPath();
          if (Pe.length) return Pe[0]
        } else if ("path" in ee && ee.path.length) return ee.path[0]
      } catch {}
      return ee && ee.target
    }

    function CY(ee, Pe) {
      const Ne = new wY;
      rY.push(Ne), Ne.init(ee);
      const [Me, qe] = Iy(), ye = new Me(GY(Ne.processMutations.bind(Ne)));
      return ye.observe(Pe, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [ye, qe]
    }

    function fY(ee) {
      let {
        mouseInteractionCb: Pe,
        doc: Ne,
        mirror: Me,
        blockClass: qe,
        blockSelector: ye,
        sampling: Ye
      } = ee;
      if (!1 === Ye.mouseInteraction) return () => {};
      const te = !0 === Ye.mouseInteraction || void 0 === Ye.mouseInteraction ? {} : Ye.mouseInteraction,
        le = [];
      let se = null;
      return Object.keys(DY).filter((ee => Number.isNaN(Number(ee)) && !ee.endsWith("_Departed") && !1 !== te[ee])).forEach((ee => {
        let Ye = ke(ee);
        const te = (ee => Ne => {
          const Ye = BY(Ne);
          if (tY(Ye, qe, ye, !0)) return;
          let te = null,
            le = ee;
          if ("pointerType" in Ne) {
            switch (Ne.pointerType) {
              case "mouse":
                te = JY.Mouse;
                break;
              case "touch":
                te = JY.Touch;
                break;
              case "pen":
                te = JY.Pen
            }
            te === JY.Touch ? DY[ee] === DY.MouseDown ? le = "TouchStart" : DY[ee] === DY.MouseUp && (le = "TouchEnd") : JY.Pen
          } else xY(Ne) && (te = JY.Touch);
          null !== te ? (se = te, (le.startsWith("Touch") && te === JY.Touch || le.startsWith("Mouse") && te === JY.Mouse) && (te = null)) : DY[ee] === DY.Click && (te = se, se = null);
          const Qe = xY(Ne) ? Ne.changedTouches[0] : Ne;
          if (!Qe) return;
          const xe = Me.getId(Ye),
            {
              clientX: Re,
              clientY: Le
            } = Qe;
          GY(Pe)({
            type: DY[le],
            id: xe,
            x: Re,
            y: Le,
            ...null !== te && {
              pointerType: te
            }
          })
        })(ee);
        if (window.PointerEvent) switch (DY[ee]) {
          case DY.MouseDown:
          case DY.MouseUp:
            Ye = Ye.replace("mouse", "pointer");
            break;
          case DY.TouchStart:
          case DY.TouchEnd:
            return
        }
        le.push(ay(Ye, te, Ne))
      })), GY((() => {
        le.forEach((ee => ee()))
      }))
    }

    function IY(ee) {
      let {
        scrollCb: Pe,
        doc: Ne,
        mirror: Me,
        blockClass: qe,
        blockSelector: ye,
        sampling: Ye
      } = ee;
      const te = GY(PY(GY((ee => {
        const Ye = BY(ee);
        if (!Ye || tY(Ye, qe, ye, !0)) return;
        const te = Me.getId(Ye);
        if (Ye === Ne && Ne.defaultView) {
          const ee = MY(Ne.defaultView);
          Pe({
            id: te,
            x: ee.left,
            y: ee.top
          })
        } else Pe({
          id: te,
          x: Ye.scrollLeft,
          y: Ye.scrollTop
        })
      })), Ye.scroll || 100));
      return ay("scroll", te, Ne)
    }
    const iY = ["INPUT", "TEXTAREA", "SELECT"],
      OY = new WeakMap;

    function cY(ee) {
      return function ee(Pe, Ne) {
        if (Pt("CSSGroupingRule") && Pe.parentRule instanceof CSSGroupingRule || Pt("CSSMediaRule") && Pe.parentRule instanceof CSSMediaRule || Pt("CSSSupportsRule") && Pe.parentRule instanceof CSSSupportsRule || Pt("CSSConditionRule") && Pe.parentRule instanceof CSSConditionRule) {
          const Me = Array.from(Pe.parentRule.cssRules).indexOf(Pe);
          return Ne.unshift(Me), ee(Pe.parentRule, Ne)
        }
        if (Pe.parentStyleSheet) {
          const ee = Array.from(Pe.parentStyleSheet.cssRules).indexOf(Pe);
          Ne.unshift(ee)
        }
        return Ne
      }(ee, [])
    }

    function aY(ee, Pe, Ne) {
      let Me, qe;
      return ee ? (ee.ownerNode ? Me = Pe.getId(ee.ownerNode) : qe = Ne.getId(ee), {
        styleId: qe,
        id: Me
      }) : {}
    }

    function bY(ee, Pe) {
      let {
        mirror: Ne,
        stylesheetManager: Me
      } = ee;
      var qe, ye, Ye;
      let te = null;
      te = "#document" === Pe.nodeName ? Ne.getId(Pe) : Ne.getId(cy.host(Pe));
      const le = "#document" === Pe.nodeName ? null == (qe = Pe.defaultView) ? void 0 : qe.Document : null == (Ye = null == (ye = Pe.ownerDocument) ? void 0 : ye.defaultView) ? void 0 : Ye.ShadowRoot,
        se = (null == le ? void 0 : le.prototype) ? Object.getOwnPropertyDescriptor(null == le ? void 0 : le.prototype, "adoptedStyleSheets") : void 0;
      return null !== te && -1 !== te && le && se ? (Object.defineProperty(Pe, "adoptedStyleSheets", {
        configurable: se.configurable,
        enumerable: se.enumerable,
        get() {
          var ee;
          return null == (ee = se.get) ? void 0 : ee.call(this)
        },
        set(ee) {
          var Pe;
          const Ne = null == (Pe = se.set) ? void 0 : Pe.call(this, ee);
          if (null !== te && -1 !== te) try {
            Me.adoptStyleSheets(ee, te)
          } catch (qe) {}
          return Ne
        }
      }), GY((() => {
        Object.defineProperty(Pe, "adoptedStyleSheets", {
          configurable: se.configurable,
          enumerable: se.enumerable,
          get: se.get,
          set: se.set
        })
      }))) : () => {}
    }

    function et(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ne = ee.doc.defaultView;
      if (!Ne) return () => {};
      let Me;
      ! function(ee, Pe) {
        const {
          mutationCb: Ne,
          mousemoveCb: Me,
          mouseInteractionCb: qe,
          scrollCb: ye,
          viewportResizeCb: Ye,
          inputCb: te,
          mediaInteractionCb: le,
          styleSheetRuleCb: se,
          styleDeclarationCb: Qe,
          canvasMutationCb: xe,
          fontCb: Re,
          selectionCb: Le,
          customElementCb: me
        } = ee;
        ee.mutationCb = function() {
          Pe.mutation && Pe.mutation(...arguments), Ne(...arguments)
        }, ee.mousemoveCb = function() {
          Pe.mousemove && Pe.mousemove(...arguments), Me(...arguments)
        }, ee.mouseInteractionCb = function() {
          Pe.mouseInteraction && Pe.mouseInteraction(...arguments), qe(...arguments)
        }, ee.scrollCb = function() {
          Pe.scroll && Pe.scroll(...arguments), ye(...arguments)
        }, ee.viewportResizeCb = function() {
          Pe.viewportResize && Pe.viewportResize(...arguments), Ye(...arguments)
        }, ee.inputCb = function() {
          Pe.input && Pe.input(...arguments), te(...arguments)
        }, ee.mediaInteractionCb = function() {
          Pe.mediaInteaction && Pe.mediaInteaction(...arguments), le(...arguments)
        }, ee.styleSheetRuleCb = function() {
          Pe.styleSheetRule && Pe.styleSheetRule(...arguments), se(...arguments)
        }, ee.styleDeclarationCb = function() {
          Pe.styleDeclaration && Pe.styleDeclaration(...arguments), Qe(...arguments)
        }, ee.canvasMutationCb = function() {
          Pe.canvasMutation && Pe.canvasMutation(...arguments), xe(...arguments)
        }, ee.fontCb = function() {
          Pe.font && Pe.font(...arguments), Re(...arguments)
        }, ee.selectionCb = function() {
          Pe.selection && Pe.selection(...arguments), Le(...arguments)
        }, ee.customElementCb = function() {
          Pe.customElement && Pe.customElement(...arguments), me(...arguments)
        }
      }(ee, Pe);
      let qe = () => {};
      ee.recordDOM && ([Me, qe] = CY(ee, ee.doc));
      const ye = function(ee) {
          let {
            mousemoveCb: Pe,
            sampling: Ne,
            doc: Me,
            mirror: qe
          } = ee;
          if (!1 === Ne.mousemove) return () => {};
          const ye = "number" === typeof Ne.mousemove ? Ne.mousemove : 50,
            Ye = "number" === typeof Ne.mousemoveCallback ? Ne.mousemoveCallback : 500;
          let te, le = [];
          const se = PY(GY((ee => {
              const Ne = Date.now() - te;
              Pe(le.map((ee => (ee.timeOffset -= Ne, ee))), ee), le = [], te = null
            })), Ye),
            Qe = GY(PY(GY((ee => {
              const Pe = BY(ee),
                {
                  clientX: Ne,
                  clientY: Me
                } = xY(ee) ? ee.changedTouches[0] : ee;
              te || (te = iy()), le.push({
                x: Ne,
                y: Me,
                id: qe.getId(Pe),
                timeOffset: iy() - te
              }), se("undefined" !== typeof DragEvent && ee instanceof DragEvent ? kY.Drag : ee instanceof MouseEvent ? kY.MouseMove : kY.TouchMove)
            })), ye, {
              trailing: !1
            })),
            xe = [ay("mousemove", Qe, Me), ay("touchmove", Qe, Me), ay("drag", Qe, Me)];
          return GY((() => {
            xe.forEach((ee => ee()))
          }))
        }(ee),
        Ye = fY(ee),
        te = IY(ee),
        le = function(ee, Pe) {
          let {
            viewportResizeCb: Ne
          } = ee, {
            win: Me
          } = Pe, qe = -1, ye = -1;
          return ay("resize", GY(PY(GY((() => {
            const ee = qY(),
              Pe = yY();
            qe === ee && ye === Pe || (Ne({
              width: Number(Pe),
              height: Number(ee)
            }), qe = ee, ye = Pe)
          })), 200)), Me)
        }(ee, {
          win: Ne
        }),
        se = function(ee) {
          let {
            inputCb: Pe,
            doc: Ne,
            mirror: Me,
            blockClass: qe,
            blockSelector: ye,
            ignoreClass: Ye,
            ignoreSelector: te,
            maskInputOptions: le,
            maskInputFn: se,
            sampling: Qe,
            userTriggeredOnInput: xe
          } = ee;

          function Re(ee) {
            let Pe = BY(ee);
            const Me = ee.isTrusted,
              Qe = Pe && Pe.tagName;
            if (Pe && "OPTION" === Qe && (Pe = cy.parentElement(Pe)), !Pe || !Qe || iY.indexOf(Qe) < 0 || tY(Pe, qe, ye, !0)) return;
            if (Pe.classList.contains(Ye) || te && Pe.matches(te)) return;
            let Re = Pe.value,
              me = !1;
            const he = Je(Pe) || "";
            "radio" === he || "checkbox" === he ? me = Pe.checked : (le[Qe.toLowerCase()] || le[he]) && (Re = We({
              element: Pe,
              maskInputOptions: le,
              tagName: Qe,
              type: he,
              value: Re,
              maskInputFn: se
            })), Le(Pe, xe ? {
              text: Re,
              isChecked: me,
              userTriggered: Me
            } : {
              text: Re,
              isChecked: me
            });
            const ue = Pe.name;
            "radio" === he && ue && me && Ne.querySelectorAll(`input[type="radio"][name="${ue}"]`).forEach((ee => {
              if (ee !== Pe) {
                const Pe = ee.value;
                Le(ee, xe ? {
                  text: Pe,
                  isChecked: !me,
                  userTriggered: !1
                } : {
                  text: Pe,
                  isChecked: !me
                })
              }
            }))
          }

          function Le(ee, Ne) {
            const qe = OY.get(ee);
            if (!qe || qe.text !== Ne.text || qe.isChecked !== Ne.isChecked) {
              OY.set(ee, Ne);
              const qe = Me.getId(ee);
              GY(Pe)({
                ...Ne,
                id: qe
              })
            }
          }
          const me = ("last" === Qe.input ? ["change"] : ["input", "change"]).map((ee => ay(ee, GY(Re), Ne))),
            he = Ne.defaultView;
          if (!he) return () => {
            me.forEach((ee => ee()))
          };
          const ue = he.Object.getOwnPropertyDescriptor(he.HTMLInputElement.prototype, "value"),
            He = [
              [he.HTMLInputElement.prototype, "value"],
              [he.HTMLInputElement.prototype, "checked"],
              [he.HTMLSelectElement.prototype, "value"],
              [he.HTMLTextAreaElement.prototype, "value"],
              [he.HTMLSelectElement.prototype, "selectedIndex"],
              [he.HTMLOptionElement.prototype, "selected"]
            ];
          return ue && ue.set && me.push(...He.map((ee => NY(ee[0], ee[1], {
            set() {
              GY(Re)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, he)))), GY((() => {
            me.forEach((ee => ee()))
          }))
        }(ee),
        Qe = function(ee) {
          let {
            mediaInteractionCb: Pe,
            blockClass: Ne,
            blockSelector: Me,
            mirror: qe,
            sampling: ye,
            doc: Ye
          } = ee;
          const te = GY((ee => PY(GY((ye => {
              const Ye = BY(ye);
              if (!Ye || tY(Ye, Ne, Me, !0)) return;
              const {
                currentTime: te,
                volume: le,
                muted: se,
                playbackRate: Qe,
                loop: xe
              } = Ye;
              Pe({
                type: ee,
                id: qe.getId(Ye),
                currentTime: te,
                volume: le,
                muted: se,
                playbackRate: Qe,
                loop: xe
              })
            })), ye.media || 500))),
            le = [ay("play", te(pY.Play), Ye), ay("pause", te(pY.Pause), Ye), ay("seeked", te(pY.Seeked), Ye), ay("volumechange", te(pY.VolumeChange), Ye), ay("ratechange", te(pY.RateChange), Ye)];
          return GY((() => {
            le.forEach((ee => ee()))
          }))
        }(ee);
      let xe = () => {},
        Re = () => {},
        Le = () => {},
        me = () => {};
      ee.recordDOM && (xe = function(ee, Pe) {
        let {
          styleSheetRuleCb: Ne,
          mirror: Me,
          stylesheetManager: qe
        } = ee, {
          win: ye
        } = Pe;
        if (!ye.CSSStyleSheet || !ye.CSSStyleSheet.prototype) return () => {};
        const Ye = ye.CSSStyleSheet.prototype.insertRule;
        ye.CSSStyleSheet.prototype.insertRule = new Proxy(Ye, {
          apply: GY(((ee, Pe, ye) => {
            const [Ye, te] = ye, {
              id: le,
              styleId: se
            } = aY(Pe, Me, qe.styleMirror);
            return (le && -1 !== le || se && -1 !== se) && Ne({
              id: le,
              styleId: se,
              adds: [{
                rule: Ye,
                index: te
              }]
            }), ee.apply(Pe, ye)
          }))
        }), ye.CSSStyleSheet.prototype.addRule = function(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Me = `${ee} { ${Pe} }`;
          return ye.CSSStyleSheet.prototype.insertRule.apply(this, [Me, Ne])
        };
        const te = ye.CSSStyleSheet.prototype.deleteRule;
        let le, se;
        ye.CSSStyleSheet.prototype.deleteRule = new Proxy(te, {
          apply: GY(((ee, Pe, ye) => {
            const [Ye] = ye, {
              id: te,
              styleId: le
            } = aY(Pe, Me, qe.styleMirror);
            return (te && -1 !== te || le && -1 !== le) && Ne({
              id: te,
              styleId: le,
              removes: [{
                index: Ye
              }]
            }), ee.apply(Pe, ye)
          }))
        }), ye.CSSStyleSheet.prototype.removeRule = function(ee) {
          return ye.CSSStyleSheet.prototype.deleteRule.apply(this, [ee])
        }, ye.CSSStyleSheet.prototype.replace && (le = ye.CSSStyleSheet.prototype.replace, ye.CSSStyleSheet.prototype.replace = new Proxy(le, {
          apply: GY(((ee, Pe, ye) => {
            const [Ye] = ye, {
              id: te,
              styleId: le
            } = aY(Pe, Me, qe.styleMirror);
            return (te && -1 !== te || le && -1 !== le) && Ne({
              id: te,
              styleId: le,
              replace: Ye
            }), ee.apply(Pe, ye)
          }))
        })), ye.CSSStyleSheet.prototype.replaceSync && (se = ye.CSSStyleSheet.prototype.replaceSync, ye.CSSStyleSheet.prototype.replaceSync = new Proxy(se, {
          apply: GY(((ee, Pe, ye) => {
            const [Ye] = ye, {
              id: te,
              styleId: le
            } = aY(Pe, Me, qe.styleMirror);
            return (te && -1 !== te || le && -1 !== le) && Ne({
              id: te,
              styleId: le,
              replaceSync: Ye
            }), ee.apply(Pe, ye)
          }))
        }));
        const Qe = {};
        Nt("CSSGroupingRule") ? Qe.CSSGroupingRule = ye.CSSGroupingRule : (Nt("CSSMediaRule") && (Qe.CSSMediaRule = ye.CSSMediaRule), Nt("CSSConditionRule") && (Qe.CSSConditionRule = ye.CSSConditionRule), Nt("CSSSupportsRule") && (Qe.CSSSupportsRule = ye.CSSSupportsRule));
        const xe = {};
        return Object.entries(Qe).forEach((ee => {
          let [Pe, ye] = ee;
          xe[Pe] = {
            insertRule: ye.prototype.insertRule,
            deleteRule: ye.prototype.deleteRule
          }, ye.prototype.insertRule = new Proxy(xe[Pe].insertRule, {
            apply: GY(((ee, Pe, ye) => {
              const [Ye, te] = ye, {
                id: le,
                styleId: se
              } = aY(Pe.parentStyleSheet, Me, qe.styleMirror);
              return (le && -1 !== le || se && -1 !== se) && Ne({
                id: le,
                styleId: se,
                adds: [{
                  rule: Ye,
                  index: [...cY(Pe), te || 0]
                }]
              }), ee.apply(Pe, ye)
            }))
          }), ye.prototype.deleteRule = new Proxy(xe[Pe].deleteRule, {
            apply: GY(((ee, Pe, ye) => {
              const [Ye] = ye, {
                id: te,
                styleId: le
              } = aY(Pe.parentStyleSheet, Me, qe.styleMirror);
              return (te && -1 !== te || le && -1 !== le) && Ne({
                id: te,
                styleId: le,
                removes: [{
                  index: [...cY(Pe), Ye]
                }]
              }), ee.apply(Pe, ye)
            }))
          })
        })), GY((() => {
          ye.CSSStyleSheet.prototype.insertRule = Ye, ye.CSSStyleSheet.prototype.deleteRule = te, le && (ye.CSSStyleSheet.prototype.replace = le), se && (ye.CSSStyleSheet.prototype.replaceSync = se), Object.entries(Qe).forEach((ee => {
            let [Pe, Ne] = ee;
            Ne.prototype.insertRule = xe[Pe].insertRule, Ne.prototype.deleteRule = xe[Pe].deleteRule
          }))
        }))
      }(ee, {
        win: Ne
      }), Re = bY(ee, ee.doc), Le = function(ee, Pe) {
        let {
          styleDeclarationCb: Ne,
          mirror: Me,
          ignoreCSSAttributes: qe,
          stylesheetManager: ye
        } = ee, {
          win: Ye
        } = Pe;
        const te = Ye.CSSStyleDeclaration.prototype.setProperty;
        Ye.CSSStyleDeclaration.prototype.setProperty = new Proxy(te, {
          apply: GY(((ee, Pe, Ye) => {
            var le;
            const [se, Qe, xe] = Ye;
            if (qe.has(se)) return te.apply(Pe, [se, Qe, xe]);
            const {
              id: Re,
              styleId: Le
            } = aY(null == (le = Pe.parentRule) ? void 0 : le.parentStyleSheet, Me, ye.styleMirror);
            return (Re && -1 !== Re || Le && -1 !== Le) && Ne({
              id: Re,
              styleId: Le,
              set: {
                property: se,
                value: Qe,
                priority: xe
              },
              index: cY(Pe.parentRule)
            }), ee.apply(Pe, Ye)
          }))
        });
        const le = Ye.CSSStyleDeclaration.prototype.removeProperty;
        return Ye.CSSStyleDeclaration.prototype.removeProperty = new Proxy(le, {
          apply: GY(((ee, Pe, Ye) => {
            var te;
            const [se] = Ye;
            if (qe.has(se)) return le.apply(Pe, [se]);
            const {
              id: Qe,
              styleId: xe
            } = aY(null == (te = Pe.parentRule) ? void 0 : te.parentStyleSheet, Me, ye.styleMirror);
            return (Qe && -1 !== Qe || xe && -1 !== xe) && Ne({
              id: Qe,
              styleId: xe,
              remove: {
                property: se
              },
              index: cY(Pe.parentRule)
            }), ee.apply(Pe, Ye)
          }))
        }), GY((() => {
          Ye.CSSStyleDeclaration.prototype.setProperty = te, Ye.CSSStyleDeclaration.prototype.removeProperty = le
        }))
      }(ee, {
        win: Ne
      }), ee.collectFonts && (me = function(ee) {
        let {
          fontCb: Pe,
          doc: Ne
        } = ee;
        const Me = Ne.defaultView;
        if (!Me) return () => {};
        const qe = [],
          ye = new WeakMap,
          Ye = Me.FontFace;
        Me.FontFace = function(ee, Pe, Ne) {
          const Me = new Ye(ee, Pe, Ne);
          return ye.set(Me, {
            family: ee,
            buffer: "string" !== typeof Pe,
            descriptors: Ne,
            fontSource: "string" === typeof Pe ? Pe : JSON.stringify(Array.from(new Uint8Array(Pe)))
          }), Me
        };
        const te = Oy(Ne.fonts, "add", (function(ee) {
          return function(Ne) {
            return setTimeout(GY((() => {
              const ee = ye.get(Ne);
              ee && (Pe(ee), ye.delete(Ne))
            })), 0), ee.apply(this, [Ne])
          }
        }));
        return qe.push((() => {
          Me.FontFace = Ye
        })), qe.push(te), GY((() => {
          qe.forEach((ee => ee()))
        }))
      }(ee)));
      const he = function(ee) {
          const {
            doc: Pe,
            mirror: Ne,
            blockClass: Me,
            blockSelector: qe,
            selectionCb: ye
          } = ee;
          let Ye = !0;
          const te = GY((() => {
            const ee = Pe.getSelection();
            if (!ee || Ye && (null == ee ? void 0 : ee.isCollapsed)) return;
            Ye = ee.isCollapsed || !1;
            const te = [],
              le = ee.rangeCount || 0;
            for (let Pe = 0; Pe < le; Pe++) {
              const ye = ee.getRangeAt(Pe),
                {
                  startContainer: Ye,
                  startOffset: le,
                  endContainer: se,
                  endOffset: Qe
                } = ye;
              tY(Ye, Me, qe, !0) || tY(se, Me, qe, !0) || te.push({
                start: Ne.getId(Ye),
                startOffset: le,
                end: Ne.getId(se),
                endOffset: Qe
              })
            }
            ye({
              FR: te
            })
          }));
          return te(), ay("selectionchange", te)
        }(ee),
        ue = function(ee) {
          let {
            doc: Pe,
            customElementCb: Ne
          } = ee;
          const Me = Pe.defaultView;
          return Me && Me.customElements ? Oy(Me.customElements, "define", (function(ee) {
            return function(Pe, Me, qe) {
              try {
                Ne({
                  define: {
                    name: Pe
                  }
                })
              } catch (ye) {
                console.warn(`Custom element callback failed for ${Pe}`)
              }
              return ee.apply(this, [Pe, Me, qe])
            }
          })) : () => {}
        }(ee),
        He = [];
      for (const Xe of ee.plugins) He.push(Xe.observer(Xe.callback, Ne, Xe.options));
      return GY((() => {
        rY.forEach((ee => ee.reset())), null == Me || Me.disconnect(), qe(), ye(), Ye(), te(), le(), se(), Qe(), xe(), Re(), Le(), me(), he(), ue(), He.forEach((ee => ee()))
      }))
    }

    function Pt(ee) {
      return "undefined" !== typeof window[ee]
    }

    function Nt(ee) {
      return Boolean("undefined" !== typeof window[ee] && window[ee].prototype && "insertRule" in window[ee].prototype && "deleteRule" in window[ee].prototype)
    }
    class Mt {
      constructor(ee) {
        ye(this, "iframeIdToRemoteIdMap", new WeakMap), ye(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ee
      }
      getId(ee, Pe, Ne, Me) {
        const qe = Ne || this.getIdToRemoteIdMap(ee),
          ye = Me || this.getRemoteIdToIdMap(ee);
        let Ye = qe.get(Pe);
        return Ye || (Ye = this.generateIdFn(), qe.set(Pe, Ye), ye.set(Ye, Pe)), Ye
      }
      getIds(ee, Pe) {
        const Ne = this.getIdToRemoteIdMap(ee),
          Me = this.getRemoteIdToIdMap(ee);
        return Pe.map((Pe => this.getId(ee, Pe, Ne, Me)))
      }
      getRemoteId(ee, Pe, Ne) {
        const Me = Ne || this.getRemoteIdToIdMap(ee);
        if ("number" !== typeof Pe) return Pe;
        const qe = Me.get(Pe);
        return qe || -1
      }
      getRemoteIds(ee, Pe) {
        const Ne = this.getRemoteIdToIdMap(ee);
        return Pe.map((Pe => this.getRemoteId(ee, Pe, Ne)))
      }
      reset(ee) {
        if (!ee) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ee), this.iframeRemoteIdToIdMap.delete(ee)
      }
      getIdToRemoteIdMap(ee) {
        let Pe = this.iframeIdToRemoteIdMap.get(ee);
        return Pe || (Pe = new Map, this.iframeIdToRemoteIdMap.set(ee, Pe)), Pe
      }
      getRemoteIdToIdMap(ee) {
        let Pe = this.iframeRemoteIdToIdMap.get(ee);
        return Pe || (Pe = new Map, this.iframeRemoteIdToIdMap.set(ee, Pe)), Pe
      }
    }
    class qt {
      constructor(ee) {
        ye(this, "iframes", new WeakMap), ye(this, "crossOriginIframeMap", new WeakMap), ye(this, "crossOriginIframeMirror", new Mt(Ce)), ye(this, "crossOriginIframeStyleMirror"), ye(this, "crossOriginIframeRootIdMap", new WeakMap), ye(this, "mirror"), ye(this, "mutationCb"), ye(this, "wrappedEmit"), ye(this, "loadListener"), ye(this, "stylesheetManager"), ye(this, "recordCrossOriginIframes"), this.mutationCb = ee.mutationCb, this.wrappedEmit = ee.wrappedEmit, this.stylesheetManager = ee.stylesheetManager, this.recordCrossOriginIframes = ee.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Mt(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ee.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ee) {
        this.iframes.set(ee, !0), ee.contentWindow && this.crossOriginIframeMap.set(ee.contentWindow, ee)
      }
      addLoadListener(ee) {
        this.loadListener = ee
      }
      attachIframe(ee, Pe) {
        var Ne, Me;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ee),
            nextId: null,
            node: Pe
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Ne = ee.contentWindow) || Ne.addEventListener("message", this.handleMessage.bind(this))), null == (Me = this.loadListener) || Me.call(this, ee), ee.contentDocument && ee.contentDocument.adoptedStyleSheets && ee.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ee.contentDocument.adoptedStyleSheets, this.mirror.getId(ee.contentDocument))
      }
      handleMessage(ee) {
        const Pe = ee;
        if ("rrweb" !== Pe.data.type || Pe.origin !== Pe.data.origin) return;
        if (!ee.source) return;
        const Ne = this.crossOriginIframeMap.get(ee.source);
        if (!Ne) return;
        const Me = this.transformCrossOriginEvent(Ne, Pe.data.event);
        Me && this.wrappedEmit(Me, Pe.data.isCheckout)
      }
      transformCrossOriginEvent(ee, Pe) {
        var Ne;
        switch (Pe.type) {
          case WY.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ee), this.crossOriginIframeStyleMirror.reset(ee), this.replaceIdOnNode(Pe.data.node, ee);
            const Ne = Pe.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ee, Ne), this.patchRootIdOnNode(Pe.data.node, Ne), {
              timestamp: Pe.timestamp,
              type: WY.IncrementalSnapshot,
              data: {
                source: kY.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ee),
                  nextId: null,
                  node: Pe.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case WY.Meta:
          case WY.Load:
          case WY.DomContentLoaded:
            return !1;
          case WY.Plugin:
            return Pe;
          case WY.Custom:
            return this.replaceIds(Pe.data.payload, ee, ["id", "parentId", "previousId", "nextId"]), Pe;
          case WY.IncrementalSnapshot:
            switch (Pe.data.source) {
              case kY.Mutation:
                return Pe.data.adds.forEach((Pe => {
                  this.replaceIds(Pe, ee, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Pe.node, ee);
                  const Ne = this.crossOriginIframeRootIdMap.get(ee);
                  Ne && this.patchRootIdOnNode(Pe.node, Ne)
                })), Pe.data.removes.forEach((Pe => {
                  this.replaceIds(Pe, ee, ["parentId", "id"])
                })), Pe.data.attributes.forEach((Pe => {
                  this.replaceIds(Pe, ee, ["id"])
                })), Pe.data.texts.forEach((Pe => {
                  this.replaceIds(Pe, ee, ["id"])
                })), Pe;
              case kY.Drag:
              case kY.TouchMove:
              case kY.MouseMove:
                return Pe.data.positions.forEach((Pe => {
                  this.replaceIds(Pe, ee, ["id"])
                })), Pe;
              case kY.ViewportResize:
                return !1;
              case kY.MediaInteraction:
              case kY.MouseInteraction:
              case kY.Scroll:
              case kY.CanvasMutation:
              case kY.Input:
                return this.replaceIds(Pe.data, ee, ["id"]), Pe;
              case kY.StyleSheetRule:
              case kY.StyleDeclaration:
                return this.replaceIds(Pe.data, ee, ["id"]), this.replaceStyleIds(Pe.data, ee, ["styleId"]), Pe;
              case kY.Font:
                return Pe;
              case kY.Selection:
                return Pe.data.FR.forEach((Pe => {
                  this.replaceIds(Pe, ee, ["start", "end"])
                })), Pe;
              case kY.AdoptedStyleSheet:
                return this.replaceIds(Pe.data, ee, ["id"]), this.replaceStyleIds(Pe.data, ee, ["styleIds"]), null == (Ne = Pe.data.styles) || Ne.forEach((Pe => {
                  this.replaceStyleIds(Pe, ee, ["styleId"])
                })), Pe
            }
        }
        return !1
      }
      replace(ee, Pe, Ne, Me) {
        for (const qe of Me)(Array.isArray(Pe[qe]) || "number" === typeof Pe[qe]) && (Array.isArray(Pe[qe]) ? Pe[qe] = ee.getIds(Ne, Pe[qe]) : Pe[qe] = ee.getId(Ne, Pe[qe]));
        return Pe
      }
      replaceIds(ee, Pe, Ne) {
        return this.replace(this.crossOriginIframeMirror, ee, Pe, Ne)
      }
      replaceStyleIds(ee, Pe, Ne) {
        return this.replace(this.crossOriginIframeStyleMirror, ee, Pe, Ne)
      }
      replaceIdOnNode(ee, Pe) {
        this.replaceIds(ee, Pe, ["id", "rootId"]), "childNodes" in ee && ee.childNodes.forEach((ee => {
          this.replaceIdOnNode(ee, Pe)
        }))
      }
      patchRootIdOnNode(ee, Pe) {
        ee.type === nY.Document || ee.rootId || (ee.rootId = Pe), "childNodes" in ee && ee.childNodes.forEach((ee => {
          this.patchRootIdOnNode(ee, Pe)
        }))
      }
    }
    class yt {
      constructor(ee) {
        ye(this, "shadowDoms", new WeakSet), ye(this, "mutationCb"), ye(this, "scrollCb"), ye(this, "bypassOptions"), ye(this, "mirror"), ye(this, "restoreHandlers", []), this.mutationCb = ee.mutationCb, this.scrollCb = ee.scrollCb, this.bypassOptions = ee.bypassOptions, this.mirror = ee.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ee, Pe) {
        if (!Se(ee)) return;
        if (this.shadowDoms.has(ee)) return;
        this.shadowDoms.add(ee);
        const [Ne] = CY({
          ...this.bypassOptions,
          doc: Pe,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ee);
        this.restoreHandlers.push((() => Ne.disconnect())), this.restoreHandlers.push(IY({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ee,
          mirror: this.mirror
        })), setTimeout((() => {
          ee.adoptedStyleSheets && ee.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ee.adoptedStyleSheets, this.mirror.getId(cy.host(ee))), this.restoreHandlers.push(bY({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ee))
        }), 0)
      }
      observeAttachShadow(ee) {
        ee.contentWindow && ee.contentDocument && this.patchAttachShadow(ee.contentWindow.Element, ee.contentDocument)
      }
      patchAttachShadow(ee, Pe) {
        const Ne = this;
        this.restoreHandlers.push(Oy(ee.prototype, "attachShadow", (function(ee) {
          return function(Me) {
            const qe = ee.call(this, Me),
              ye = cy.shadowRoot(this);
            return ye && zY(this) && Ne.addShadowRoot(ye, Pe), qe
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ee => {
          try {
            ee()
          } catch (Pe) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Yt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", tt = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), lt = 0; lt < 64; lt++) tt[Yt.charCodeAt(lt)] = lt;
    const st = new Map;
    const Qt = (ee, Pe, Ne) => {
      if (!ee || !Lt(ee, Pe) && "object" !== typeof ee) return;
      const Me = function(ee, Pe) {
        let Ne = st.get(ee);
        return Ne || (Ne = new Map, st.set(ee, Ne)), Ne.has(Pe) || Ne.set(Pe, []), Ne.get(Pe)
      }(Ne, ee.constructor.name);
      let qe = Me.indexOf(ee);
      return -1 === qe && (qe = Me.length, Me.push(ee)), qe
    };

    function xt(ee, Pe, Ne) {
      if (ee instanceof Array) return ee.map((ee => xt(ee, Pe, Ne)));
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
            var Pe, Ne = new Uint8Array(ee),
              Me = Ne.length,
              qe = "";
            for (Pe = 0; Pe < Me; Pe += 3) qe += Yt[Ne[Pe] >> 2], qe += Yt[(3 & Ne[Pe]) << 4 | Ne[Pe + 1] >> 4], qe += Yt[(15 & Ne[Pe + 1]) << 2 | Ne[Pe + 2] >> 6], qe += Yt[63 & Ne[Pe + 2]];
            return Me % 3 === 2 ? qe = qe.substring(0, qe.length - 1) + "=" : Me % 3 === 1 && (qe = qe.substring(0, qe.length - 2) + "=="), qe
          }(ee)
        }
      }
      if (ee instanceof DataView) {
        return {
          rr_type: ee.constructor.name,
          args: [xt(ee.buffer, Pe, Ne), ee.byteOffset, ee.byteLength]
        }
      }
      if (ee instanceof HTMLImageElement) {
        const Pe = ee.constructor.name,
          {
            src: Ne
          } = ee;
        return {
          rr_type: Pe,
          src: Ne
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
          args: [xt(ee.data, Pe, Ne), ee.width, ee.height]
        }
      }
      if (Lt(ee, Pe) || "object" === typeof ee) {
        return {
          rr_type: ee.constructor.name,
          index: Qt(ee, Pe, Ne)
        }
      }
      return ee
    }
    const Rt = (ee, Pe, Ne) => ee.map((ee => xt(ee, Pe, Ne))),
      Lt = (ee, Pe) => {
        const Ne = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ee => "function" === typeof Pe[ee]));
        return Boolean(Ne.find((Ne => ee instanceof Pe[Ne])))
      };

    function mt(ee, Pe, Ne, Me) {
      const qe = [];
      try {
        const ye = Oy(ee.HTMLCanvasElement.prototype, "getContext", (function(ee) {
          return function(qe) {
            for (var ye = arguments.length, Ye = new Array(ye > 1 ? ye - 1 : 0), te = 1; te < ye; te++) Ye[te - 1] = arguments[te];
            if (!tY(this, Pe, Ne, !0)) {
              const ee = function(ee) {
                return "experimental-webgl" === ee ? "webgl" : ee
              }(qe);
              if ("__context" in this || (this.__context = ee), Me && ["webgl", "webgl2"].includes(ee))
                if (Ye[0] && "object" === typeof Ye[0]) {
                  const ee = Ye[0];
                  ee.preserveDrawingBuffer || (ee.preserveDrawingBuffer = !0)
                } else Ye.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ee.apply(this, [qe, ...Ye])
          }
        }));
        qe.push(ye)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        qe.forEach((ee => ee()))
      }
    }

    function ht(ee, Pe, Ne, Me, qe, ye) {
      const Ye = [],
        te = Object.getOwnPropertyNames(ee);
      for (const le of te)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(le)) try {
          if ("function" !== typeof ee[le]) continue;
          const te = Oy(ee, le, (function(ee) {
            return function() {
              for (var Ye = arguments.length, te = new Array(Ye), se = 0; se < Ye; se++) te[se] = arguments[se];
              const Qe = ee.apply(this, te);
              if (Qt(Qe, ye, this), "tagName" in this.canvas && !tY(this.canvas, Me, qe, !0)) {
                const ee = Rt(te, ye, this),
                  Me = {
                    type: Pe,
                    property: le,
                    args: ee
                  };
                Ne(this.canvas, Me)
              }
              return Qe
            }
          }));
          Ye.push(te)
        } catch {
          const Me = NY(ee, le, {
            set(ee) {
              Ne(this.canvas, {
                type: Pe,
                property: le,
                args: [ee],
                setter: !0
              })
            }
          });
          Ye.push(Me)
        }
      return Ye
    }
    const ut = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Ht = "undefined" !== typeof self && self.Blob && new Blob([ut], {
        type: "text/javascript;charset=utf-8"
      });

    function Xt(ee) {
      let Pe;
      try {
        if (Pe = Ht && (self.URL || self.webkitURL).createObjectURL(Ht), !Pe) throw "";
        const Ne = new Worker(Pe, {
          name: null == ee ? void 0 : ee.name
        });
        return Ne.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Pe)
        })), Ne
      } catch (Ne) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ut), {
          name: null == ee ? void 0 : ee.name
        })
      } finally {
        Pe && (self.URL || self.webkitURL).revokeObjectURL(Pe)
      }
    }
    class dt {
      constructor(ee) {
        ye(this, "pendingCanvasMutations", new Map), ye(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), ye(this, "mirror"), ye(this, "mutationCb"), ye(this, "resetObservers"), ye(this, "frozen", !1), ye(this, "locked", !1), ye(this, "processMutation", ((ee, Pe) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ee) || this.pendingCanvasMutations.set(ee, []), this.pendingCanvasMutations.get(ee).push(Pe)
        }));
        const {
          sampling: Pe = "all",
          win: Ne,
          blockClass: Me,
          blockSelector: qe,
          recordCanvas: Ye,
          dataURLOptions: te
        } = ee;
        this.mutationCb = ee.mutationCb, this.mirror = ee.mirror, Ye && "all" === Pe && this.initCanvasMutationObserver(Ne, Me, qe), Ye && "number" === typeof Pe && this.initCanvasFPSObserver(Pe, Ne, Me, qe, {
          dataURLOptions: te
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
      initCanvasFPSObserver(ee, Pe, Ne, Me, qe) {
        const ye = mt(Pe, Ne, Me, !0),
          Ye = new Map,
          te = new Xt;
        te.onmessage = ee => {
          const {
            id: Pe
          } = ee.data;
          if (Ye.set(Pe, !1), !("base64" in ee.data)) return;
          const {
            base64: Ne,
            type: Me,
            width: qe,
            height: ye
          } = ee.data;
          this.mutationCb({
            id: Pe,
            type: vY["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, qe, ye]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Ne
                  }],
                  type: Me
                }]
              }, 0, 0]
            }]
          })
        };
        const le = 1e3 / ee;
        let se, Qe = 0;
        const xe = ee => {
          Qe && ee - Qe < le || (Qe = ee, (() => {
            const ee = [];
            return Pe.document.querySelectorAll("canvas").forEach((Pe => {
              tY(Pe, Ne, Me, !0) || ee.push(Pe)
            })), ee
          })().forEach((async ee => {
            var Pe;
            const Ne = this.mirror.getId(ee);
            if (Ye.get(Ne)) return;
            if (0 === ee.width || 0 === ee.height) return;
            if (Ye.set(Ne, !0), ["webgl", "webgl2"].includes(ee.__context)) {
              const Ne = ee.getContext(ee.__context);
              !1 === (null == (Pe = null == Ne ? void 0 : Ne.getContextAttributes()) ? void 0 : Pe.preserveDrawingBuffer) && Ne.clear(Ne.COLOR_BUFFER_BIT)
            }
            const Me = await createImageBitmap(ee);
            te.postMessage({
              id: Ne,
              bitmap: Me,
              width: ee.width,
              height: ee.height,
              dataURLOptions: qe.dataURLOptions
            }, [Me])
          }))), se = requestAnimationFrame(xe)
        };
        se = requestAnimationFrame(xe), this.resetObservers = () => {
          ye(), cancelAnimationFrame(se)
        }
      }
      initCanvasMutationObserver(ee, Pe, Ne) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Me = mt(ee, Pe, Ne, !1),
          qe = function(ee, Pe, Ne, Me) {
            const qe = [],
              ye = Object.getOwnPropertyNames(Pe.CanvasRenderingContext2D.prototype);
            for (const Ye of ye) try {
              if ("function" !== typeof Pe.CanvasRenderingContext2D.prototype[Ye]) continue;
              const ye = Oy(Pe.CanvasRenderingContext2D.prototype, Ye, (function(qe) {
                return function() {
                  for (var ye = arguments.length, te = new Array(ye), le = 0; le < ye; le++) te[le] = arguments[le];
                  return tY(this.canvas, Ne, Me, !0) || setTimeout((() => {
                    const Ne = Rt(te, Pe, this);
                    ee(this.canvas, {
                      type: vY["2D"],
                      property: Ye,
                      args: Ne
                    })
                  }), 0), qe.apply(this, te)
                }
              }));
              qe.push(ye)
            } catch {
              const Ne = NY(Pe.CanvasRenderingContext2D.prototype, Ye, {
                set(Pe) {
                  ee(this.canvas, {
                    type: vY["2D"],
                    property: Ye,
                    args: [Pe],
                    setter: !0
                  })
                }
              });
              qe.push(Ne)
            }
            return () => {
              qe.forEach((ee => ee()))
            }
          }(this.processMutation.bind(this), ee, Pe, Ne),
          ye = function(ee, Pe, Ne, Me) {
            const qe = [];
            return "undefined" !== typeof Pe.WebGLRenderingContext && qe.push(...ht(Pe.WebGLRenderingContext.prototype, vY.WebGL, ee, Ne, Me, Pe)), "undefined" !== typeof Pe.WebGL2RenderingContext && qe.push(...ht(Pe.WebGL2RenderingContext.prototype, vY.WebGL2, ee, Ne, Me, Pe)), () => {
              qe.forEach((ee => ee()))
            }
          }(this.processMutation.bind(this), ee, Pe, Ne);
        this.resetObservers = () => {
          Me(), qe(), ye()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ee = Pe => {
          this.rafStamps.latestId = Pe, requestAnimationFrame(ee)
        };
        requestAnimationFrame(ee)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ee, Pe) => {
          const Ne = this.mirror.getId(Pe);
          this.flushPendingCanvasMutationFor(Pe, Ne)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ee, Pe) {
        if (this.frozen || this.locked) return;
        const Ne = this.pendingCanvasMutations.get(ee);
        if (!Ne || -1 === Pe) return;
        const Me = Ne.map((ee => {
            const {
              type: Pe,
              ...Ne
            } = ee;
            return Ne
          })),
          {
            type: qe
          } = Ne[0];
        this.mutationCb({
          id: Pe,
          type: qe,
          commands: Me
        }), this.pendingCanvasMutations.delete(ee)
      }
    }
    class Vt {
      constructor(ee) {
        ye(this, "trackedLinkElements", new WeakSet), ye(this, "mutationCb"), ye(this, "adoptedStyleSheetCb"), ye(this, "styleMirror", new SY), this.mutationCb = ee.mutationCb, this.adoptedStyleSheetCb = ee.adoptedStyleSheetCb
      }
      attachLinkElement(ee, Pe) {
        "_cssText" in Pe.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Pe.id,
            attributes: Pe.attributes
          }]
        }), this.trackLinkElement(ee)
      }
      trackLinkElement(ee) {
        this.trackedLinkElements.has(ee) || (this.trackedLinkElements.add(ee), this.trackStylesheetInLinkElement(ee))
      }
      adoptStyleSheets(ee, Pe) {
        if (0 === ee.length) return;
        const Ne = {
            id: Pe,
            styleIds: []
          },
          Me = [];
        for (const qe of ee) {
          let ee;
          this.styleMirror.has(qe) ? ee = this.styleMirror.getId(qe) : (ee = this.styleMirror.add(qe), Me.push({
            styleId: ee,
            rules: Array.from(qe.rules || CSSRule, ((ee, Pe) => ({
              rule: je(ee, qe.href),
              index: Pe
            })))
          })), Ne.styleIds.push(ee)
        }
        Me.length > 0 && (Ne.styles = Me), this.adoptedStyleSheetCb(Ne)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ee) {}
    }
    class Ft {
      constructor() {
        ye(this, "nodeMap", new WeakMap), ye(this, "active", !1)
      }
      inOtherBuffer(ee, Pe) {
        const Ne = this.nodeMap.get(ee);
        return Ne && Array.from(Ne).some((ee => ee !== Pe))
      }
      add(ee, Pe) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ee, (this.nodeMap.get(ee) || new Set).add(Pe))
      }
      destroy() {}
    }
    let St, Zt, jt, Kt = !1;
    try {
      if (2 !== Array.from([1], (ee => 2 * ee))[0]) {
        const ee = document.createElement("iframe");
        document.body.appendChild(ee), Array.from = (null == (Me = ee.contentWindow) ? void 0 : Me.Array.from) || Array.from, document.body.removeChild(ee)
      }
    } catch (Rl) {
      console.debug("Unable to override Array.from", Rl)
    }
    const zt = ze();

    function Wt() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Pe,
        checkoutEveryNms: Ne,
        checkoutEveryNth: Me,
        blockClass: qe = "rr-block",
        blockSelector: ye = null,
        ignoreClass: Ye = "rr-ignore",
        ignoreSelector: te = null,
        maskTextClass: le = "rr-mask",
        maskTextSelector: se = null,
        inlineStylesheet: Qe = !0,
        maskAllInputs: xe,
        maskInputOptions: Re,
        slimDOMOptions: Le,
        maskInputFn: me,
        maskTextFn: he,
        hooks: ue,
        packFn: He,
        sampling: Xe = {},
        dataURLOptions: de = {},
        mousemoveWait: Ve,
        recordDOM: Fe = !0,
        recordCanvas: Se = !1,
        recordCrossOriginIframes: Ze = !1,
        recordAfter: je = ("DOMContentLoaded" === ee.recordAfter ? ee.recordAfter : "load"),
        userTriggeredOnInput: ze = !1,
        collectFonts: We = !1,
        inlineImages: ke = !1,
        plugins: De,
        keepIframeSrcFn: Je = () => !1,
        ignoreCSSAttributes: ve = new Set([]),
        errorHandler: pe
      } = ee;
      gY = pe;
      const Ae = !Ze || window.parent === window;
      let ne = !1;
      if (!Ae) try {
        window.parent.document && (ne = !1)
      } catch (ie) {
        ne = !0
      }
      if (Ae && !Pe) throw new Error("emit function is required");
      if (!Ae && !ne) return () => {};
      void 0 !== Ve && void 0 === Xe.mousemove && (Xe.mousemove = Ve), zt.reset();
      const Ue = !0 === xe ? {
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
        } : void 0 !== Re ? Re : {
          password: !0
        },
        we = tP(Le);
      let Ee;
      RY();
      let Te = 0;
      const oe = ee => {
        for (const Pe of De || []) Pe.eventProcessor && (ee = Pe.eventProcessor(ee));
        return He && !ne && (ee = He(ee)), ee
      };
      St = (ee, qe) => {
        var ye;
        const Ye = ee;
        if (Ye.timestamp = iy(), !(null == (ye = rY[0]) ? void 0 : ye.isFrozen()) || Ye.type === WY.FullSnapshot || Ye.type === WY.IncrementalSnapshot && Ye.data.source === kY.Mutation || rY.forEach((ee => ee.unfreeze())), Ae) null == Pe || Pe(oe(Ye), qe);
        else if (ne) {
          const ee = {
            type: "rrweb",
            event: oe(Ye),
            origin: window.location.origin,
            isCheckout: qe
          };
          window.parent.postMessage(ee, "*")
        }
        if (Ye.type === WY.FullSnapshot) Ee = Ye, Te = 0;
        else if (Ye.type === WY.IncrementalSnapshot) {
          if (Ye.data.source === kY.Mutation && Ye.data.isAttachIframe) return;
          Te++;
          const ee = Me && Te >= Me,
            Pe = Ne && Ye.timestamp - Ee.timestamp > Ne;
          (ee || Pe) && Zt(!0)
        }
      };
      const ge = ee => {
          St({
            type: WY.IncrementalSnapshot,
            data: {
              source: kY.Mutation,
              ...ee
            }
          })
        },
        Ge = ee => St({
          type: WY.IncrementalSnapshot,
          data: {
            source: kY.Scroll,
            ...ee
          }
        }),
        re = ee => St({
          type: WY.IncrementalSnapshot,
          data: {
            source: kY.CanvasMutation,
            ...ee
          }
        }),
        Be = new Vt({
          mutationCb: ge,
          adoptedStyleSheetCb: ee => St({
            type: WY.IncrementalSnapshot,
            data: {
              source: kY.AdoptedStyleSheet,
              ...ee
            }
          })
        }),
        Ce = new qt({
          mirror: zt,
          mutationCb: ge,
          stylesheetManager: Be,
          recordCrossOriginIframes: Ze,
          wrappedEmit: St
        });
      for (const Ke of De || []) Ke.getMirror && Ke.getMirror({
        nodeMirror: zt,
        crossOriginIframeMirror: Ce.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Ce.crossOriginIframeStyleMirror
      });
      const fe = new Ft;
      jt = new dt({
        recordCanvas: Se,
        mutationCb: re,
        win: window,
        blockClass: qe,
        blockSelector: ye,
        mirror: zt,
        sampling: Xe.canvas,
        dataURLOptions: de
      });
      const Ie = new yt({
        mutationCb: ge,
        scrollCb: Ge,
        bypassOptions: {
          blockClass: qe,
          blockSelector: ye,
          maskTextClass: le,
          maskTextSelector: se,
          inlineStylesheet: Qe,
          maskInputOptions: Ue,
          dataURLOptions: de,
          maskTextFn: he,
          maskInputFn: me,
          recordCanvas: Se,
          inlineImages: ke,
          sampling: Xe,
          slimDOMOptions: we,
          iframeManager: Ce,
          stylesheetManager: Be,
          canvasManager: jt,
          keepIframeSrcFn: Je,
          processedNodeManager: fe
        },
        mirror: zt
      });
      Zt = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Fe) return;
        St({
          type: WY.Meta,
          data: {
            href: window.location.href,
            width: yY(),
            height: qY()
          }
        }, ee), Be.reset(), Ie.init(), rY.forEach((ee => ee.lock()));
        const Pe = function(ee, Pe) {
          const {
            mirror: Ne = new Ke,
            blockClass: Me = "rr-block",
            blockSelector: qe = null,
            maskTextClass: ye = "rr-mask",
            maskTextSelector: Ye = null,
            inlineStylesheet: te = !0,
            inlineImages: le = !1,
            recordCanvas: se = !1,
            maskAllInputs: Qe = !1,
            maskTextFn: xe,
            maskInputFn: Re,
            slimDOM: Le = !1,
            dataURLOptions: me,
            preserveWhiteSpace: he,
            onSerialize: ue,
            onIframeLoad: He,
            iframeLoadTimeout: Xe,
            onStylesheetLoad: de,
            stylesheetLoadTimeout: Ve,
            keepIframeSrcFn: Fe = () => !1
          } = Pe;
          return lP(ee, {
            doc: ee,
            mirror: Ne,
            blockClass: Me,
            blockSelector: qe,
            maskTextClass: ye,
            maskTextSelector: Ye,
            skipChild: !1,
            inlineStylesheet: te,
            maskInputOptions: !0 === Qe ? {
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
            } : !1 === Qe ? {
              password: !0
            } : Qe,
            maskTextFn: xe,
            maskInputFn: Re,
            slimDOMOptions: tP(Le),
            dataURLOptions: me,
            inlineImages: le,
            recordCanvas: se,
            preserveWhiteSpace: he,
            onSerialize: ue,
            onIframeLoad: He,
            iframeLoadTimeout: Xe,
            onStylesheetLoad: de,
            stylesheetLoadTimeout: Ve,
            keepIframeSrcFn: Fe,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: zt,
          blockClass: qe,
          blockSelector: ye,
          maskTextClass: le,
          maskTextSelector: se,
          inlineStylesheet: Qe,
          maskAllInputs: Ue,
          maskTextFn: he,
          maskInputFn: me,
          slimDOM: we,
          dataURLOptions: de,
          recordCanvas: Se,
          inlineImages: ke,
          onSerialize: ee => {
            hY(ee, zt) && Ce.addIframe(ee), uY(ee, zt) && Be.trackLinkElement(ee), XY(ee) && Ie.addShadowRoot(cy.shadowRoot(ee), document)
          },
          onIframeLoad: (ee, Pe) => {
            Ce.attachIframe(ee, Pe), Ie.observeAttachShadow(ee)
          },
          onStylesheetLoad: (ee, Pe) => {
            Be.attachLinkElement(ee, Pe)
          },
          keepIframeSrcFn: Je
        });
        if (!Pe) return console.warn("Failed to snapshot the document");
        St({
          type: WY.FullSnapshot,
          data: {
            node: Pe,
            initialOffset: MY(window)
          }
        }, ee), rY.forEach((ee => ee.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Be.adoptStyleSheets(document.adoptedStyleSheets, zt.getId(document))
      };
      try {
        const ee = [],
          Pe = ee => {
            var Pe;
            return GY(et)({
              mutationCb: ge,
              mousemoveCb: (ee, Pe) => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: Pe,
                  positions: ee
                }
              }),
              mouseInteractionCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.MouseInteraction,
                  ...ee
                }
              }),
              scrollCb: Ge,
              viewportResizeCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.ViewportResize,
                  ...ee
                }
              }),
              inputCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.Input,
                  ...ee
                }
              }),
              mediaInteractionCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.MediaInteraction,
                  ...ee
                }
              }),
              styleSheetRuleCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.StyleSheetRule,
                  ...ee
                }
              }),
              styleDeclarationCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.StyleDeclaration,
                  ...ee
                }
              }),
              canvasMutationCb: re,
              fontCb: ee => St({
                type: WY.IncrementalSnapshot,
                data: {
                  source: kY.Font,
                  ...ee
                }
              }),
              selectionCb: ee => {
                St({
                  type: WY.IncrementalSnapshot,
                  data: {
                    source: kY.Selection,
                    ...ee
                  }
                })
              },
              customElementCb: ee => {
                St({
                  type: WY.IncrementalSnapshot,
                  data: {
                    source: kY.CustomElement,
                    ...ee
                  }
                })
              },
              blockClass: qe,
              ignoreClass: Ye,
              ignoreSelector: te,
              maskTextClass: le,
              maskTextSelector: se,
              maskInputOptions: Ue,
              inlineStylesheet: Qe,
              sampling: Xe,
              recordDOM: Fe,
              recordCanvas: Se,
              inlineImages: ke,
              userTriggeredOnInput: ze,
              collectFonts: We,
              doc: ee,
              maskInputFn: me,
              maskTextFn: he,
              keepIframeSrcFn: Je,
              blockSelector: ye,
              slimDOMOptions: we,
              dataURLOptions: de,
              mirror: zt,
              iframeManager: Ce,
              stylesheetManager: Be,
              shadowDomManager: Ie,
              processedNodeManager: fe,
              canvasManager: jt,
              ignoreCSSAttributes: ve,
              plugins: (null == (Pe = null == De ? void 0 : De.filter((ee => ee.observer))) ? void 0 : Pe.map((ee => ({
                observer: ee.observer,
                options: ee.options,
                callback: Pe => St({
                  type: WY.Plugin,
                  data: {
                    plugin: ee.name,
                    payload: Pe
                  }
                })
              })))) || []
            }, ue)
          };
        Ce.addLoadListener((Ne => {
          try {
            ee.push(Pe(Ne.contentDocument))
          } catch (Me) {
            console.warn(Me)
          }
        }));
        const Ne = () => {
          Zt(), ee.push(Pe(document)), Kt = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Ne() : (ee.push(ay("DOMContentLoaded", (() => {
          St({
            type: WY.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === je && Ne()
        }))), ee.push(ay("load", (() => {
          St({
            type: WY.Load,
            data: {}
          }), "load" === je && Ne()
        }), window))), () => {
          ee.forEach((ee => {
            try {
              ee()
            } catch (Pe) {
              String(Pe).toLowerCase().includes("cross-origin") || console.warn(Pe)
            }
          })), fe.destroy(), Kt = !1, gY = void 0
        }
      } catch (Oe) {
        console.warn(Oe)
      }
    }

    function kt() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Pe.documentElement.style && !0 !== ee.__forceSmoothScrollPolyfill__) return;
      const Ne = ee.HTMLElement || ee.Element,
        Me = {
          scroll: ee.scroll || ee.scrollTo,
          scrollBy: ee.scrollBy,
          elementScroll: Ne.prototype.scroll || te,
          scrollIntoView: Ne.prototype.scrollIntoView
        },
        qe = ee.performance && ee.performance.now ? ee.performance.now.bind(ee.performance) : Date.now;
      const ye = (Ye = ee.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Ye) ? 1 : 0);
      var Ye;

      function te(ee, Pe) {
        this.scrollLeft = ee, this.scrollTop = Pe
      }

      function le(ee) {
        if (null === ee || "object" !== typeof ee || void 0 === ee.behavior || "auto" === ee.behavior || "instant" === ee.behavior) return !0;
        if ("object" === typeof ee && "smooth" === ee.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ee.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function se(ee, Pe) {
        return "Y" === Pe ? ee.clientHeight + ye < ee.scrollHeight : "X" === Pe ? ee.clientWidth + ye < ee.scrollWidth : void 0
      }

      function Qe(Pe, Ne) {
        const Me = ee.getComputedStyle(Pe, null)["overflow" + Ne];
        return "auto" === Me || "scroll" === Me
      }

      function xe(ee) {
        const Pe = se(ee, "Y") && Qe(ee, "Y"),
          Ne = se(ee, "X") && Qe(ee, "X");
        return Pe || Ne
      }

      function Re(Pe) {
        let Ne, Me, ye, Ye = (qe() - Pe.startTime) / 468;
        var te;
        Ye = Ye > 1 ? 1 : Ye, te = Ye, Ne = .5 * (1 - Math.cos(Math.PI * te)), Me = Pe.startX + (Pe.x - Pe.startX) * Ne, ye = Pe.startY + (Pe.y - Pe.startY) * Ne, Pe.method.call(Pe.scrollable, Me, ye), Me === Pe.x && ye === Pe.y || ee.requestAnimationFrame(Re.bind(ee, Pe))
      }

      function Le(Ne, ye, Ye) {
        let le, se, Qe, xe;
        const Le = qe();
        Ne === Pe.body ? (le = ee, se = ee.scrollX || ee.pageXOffset, Qe = ee.scrollY || ee.pageYOffset, xe = Me.scroll) : (le = Ne, se = Ne.scrollLeft, Qe = Ne.scrollTop, xe = te), Re({
          scrollable: le,
          method: xe,
          startTime: Le,
          startX: se,
          startY: Qe,
          x: ye,
          y: Ye
        })
      }
      ee.scroll = ee.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== le(arguments[0]) ? Le.call(ee, Pe.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ee.scrollX || ee.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ee.scrollY || ee.pageYOffset) : Me.scroll.call(ee, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ee.scrollX || ee.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ee.scrollY || ee.pageYOffset))
      }, ee.scrollBy = function() {
        void 0 !== arguments[0] && (le(arguments[0]) ? Me.scrollBy.call(ee, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Le.call(ee, Pe.body, ~~arguments[0].left + (ee.scrollX || ee.pageXOffset), ~~arguments[0].top + (ee.scrollY || ee.pageYOffset)))
      }, Ne.prototype.scroll = Ne.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === le(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Me.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ee = arguments[0].left,
          Pe = arguments[0].top;
        Le.call(this, this, "undefined" === typeof ee ? this.scrollLeft : ~~ee, "undefined" === typeof Pe ? this.scrollTop : ~~Pe)
      }, Ne.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== le(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Me.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Ne.prototype.scrollIntoView = function() {
        if (!0 === le(arguments[0])) return void Me.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Ne = function(ee) {
            for (; ee !== Pe.body && !1 === xe(ee);) ee = ee.parentNode || ee.host;
            return ee
          }(this),
          qe = Ne.getBoundingClientRect(),
          ye = this.getBoundingClientRect();
        Ne !== Pe.body ? (Le.call(this, Ne, Ne.scrollLeft + ye.left - qe.left, Ne.scrollTop + ye.top - qe.top), "fixed" !== ee.getComputedStyle(Ne).position && ee.scrollBy({
          left: qe.left,
          top: qe.top,
          behavior: "smooth"
        })) : ee.scrollBy({
          left: ye.left,
          top: ye.top,
          behavior: "smooth"
        })
      }
    }
    Wt.addCustomEvent = (ee, Pe) => {
      if (!Kt) throw new Error("please add custom event after start recording");
      St({
        type: WY.Custom,
        data: {
          tag: ee,
          payload: Pe
        }
      })
    }, Wt.freezePage = () => {
      rY.forEach((ee => ee.freeze()))
    }, Wt.takeFullSnapshot = ee => {
      if (!Kt) throw new Error("please take full snapshot after start recording");
      Zt(ee)
    }, Wt.mirror = zt;
    class Dt {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Pe = arguments.length > 1 ? arguments[1] : void 0;
        ye(this, "timeOffset", 0), ye(this, "speed"), ye(this, "actions"), ye(this, "raf", null), ye(this, "lastTimestamp"), this.actions = ee, this.speed = Pe.speed
      }
      addAction(ee) {
        const Pe = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ee.delay) this.actions.push(ee);
        else {
          const Pe = this.findActionIndex(ee);
          this.actions.splice(Pe, 0, ee)
        }
        Pe && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Pe = 0,
          Ne = this.actions.length - 1;
        for (; Pe <= Ne;) {
          const Me = Math.floor((Pe + Ne) / 2);
          if (this.actions[Me].delay < ee.delay) Pe = Me + 1;
          else {
            if (!(this.actions[Me].delay > ee.delay)) return Me + 1;
            Ne = Me - 1
          }
        }
        return Pe
      }
    }

    function Jt(ee, Pe) {
      if (ee.type === WY.IncrementalSnapshot && ee.data.source === kY.MouseMove && ee.data.positions && ee.data.positions.length) {
        const Ne = ee.data.positions[0].timeOffset,
          Me = ee.timestamp + Ne;
        return ee.delay = Me - Pe, Me - Pe
      }
      return ee.delay = ee.timestamp - Pe, ee.delay
    }

    function vt(ee, Pe) {
      var Ne = "function" == typeof Symbol && ee[Symbol.iterator];
      if (!Ne) return ee;
      var Me, qe, ye = Ne.call(ee),
        Ye = [];
      try {
        for (;
          (void 0 === Pe || Pe-- > 0) && !(Me = ye.next()).done;) Ye.push(Me.value)
      } catch (te) {
        qe = {
          error: te
        }
      } finally {
        try {
          Me && !Me.done && (Ne = ye.return) && Ne.call(ye)
        } finally {
          if (qe) throw qe.error
        }
      }
      return Ye
    }
    var pt, At;
    (At = pt || (pt = {}))[At.NotStarted = 0] = "NotStarted", At[At.Running = 1] = "Running", At[At.Stopped = 2] = "Stopped";
    var nt = {
      type: "xstate.init"
    };

    function Ut(ee) {
      return void 0 === ee ? [] : [].concat(ee)
    }

    function wt(ee) {
      return {
        type: "xstate.assign",
        assignment: ee
      }
    }

    function Et(ee, Pe) {
      return "string" == typeof(ee = "string" == typeof ee && Pe && Pe[ee] ? Pe[ee] : ee) ? {
        type: ee
      } : "function" == typeof ee ? {
        type: ee.name,
        exec: ee
      } : ee
    }

    function Tt(ee) {
      return function(Pe) {
        return ee === Pe
      }
    }

    function ot(ee) {
      return "string" == typeof ee ? {
        type: ee
      } : ee
    }

    function gt(ee, Pe) {
      return {
        value: ee,
        context: Pe,
        actions: [],
        changed: !1,
        matches: Tt(ee)
      }
    }

    function Gt(ee, Pe, Ne) {
      var Me = Pe,
        qe = !1;
      return [ee.filter((function(ee) {
        if ("xstate.assign" === ee.type) {
          qe = !0;
          var Pe = Object.assign({}, Me);
          return "function" == typeof ee.assignment ? Pe = ee.assignment(Me, Ne) : Object.keys(ee.assignment).forEach((function(qe) {
            Pe[qe] = "function" == typeof ee.assignment[qe] ? ee.assignment[qe](Me, Ne) : ee.assignment[qe]
          })), Me = Pe, !1
        }
        return !0
      })), Me, qe]
    }

    function rt(ee, Pe) {
      void 0 === Pe && (Pe = {});
      var Ne = vt(Gt(Ut(ee.states[ee.initial].entry).map((function(ee) {
          return Et(ee, Pe.actions)
        })), ee.context, nt), 2),
        Me = Ne[0],
        qe = Ne[1],
        ye = {
          config: ee,
          _options: Pe,
          initialState: {
            value: ee.initial,
            actions: Me,
            context: qe,
            matches: Tt(ee.initial)
          },
          transition: function(Pe, Ne) {
            var Me, qe, Ye = "string" == typeof Pe ? {
                value: Pe,
                context: ee.context
              } : Pe,
              te = Ye.value,
              le = Ye.context,
              se = ot(Ne),
              Qe = ee.states[te];
            if (Qe.on) {
              var xe = Ut(Qe.on[se.type]);
              try {
                for (var Re = function(ee) {
                    var Pe = "function" == typeof Symbol && Symbol.iterator,
                      Ne = Pe && ee[Pe],
                      Me = 0;
                    if (Ne) return Ne.call(ee);
                    if (ee && "number" == typeof ee.length) return {
                      next: function() {
                        return ee && Me >= ee.length && (ee = void 0), {
                          value: ee && ee[Me++],
                          done: !ee
                        }
                      }
                    };
                    throw new TypeError(Pe ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(xe), Le = Re.next(); !Le.done; Le = Re.next()) {
                  var me = Le.value;
                  if (void 0 === me) return gt(te, le);
                  var he = "string" == typeof me ? {
                      target: me
                    } : me,
                    ue = he.target,
                    He = he.actions,
                    Xe = void 0 === He ? [] : He,
                    de = he.cond,
                    Ve = void 0 === de ? function() {
                      return !0
                    } : de,
                    Fe = void 0 === ue,
                    Se = null != ue ? ue : te,
                    Ze = ee.states[Se];
                  if (Ve(le, se)) {
                    var je = vt(Gt((Fe ? Ut(Xe) : [].concat(Qe.exit, Xe, Ze.entry).filter((function(ee) {
                        return ee
                      }))).map((function(ee) {
                        return Et(ee, ye._options.actions)
                      })), le, se), 3),
                      Ke = je[0],
                      ze = je[1],
                      We = je[2],
                      ke = null != ue ? ue : te;
                    return {
                      value: ke,
                      context: ze,
                      actions: Ke,
                      changed: ue !== te || Ke.length > 0 || We,
                      matches: Tt(ke)
                    }
                  }
                }
              } catch (At) {
                Me = {
                  error: At
                }
              } finally {
                try {
                  Le && !Le.done && (qe = Re.return) && qe.call(Re)
                } finally {
                  if (Me) throw Me.error
                }
              }
            }
            return gt(te, le)
          }
        };
      return ye
    }
    var Bt = function(ee, Pe) {
      return ee.actions.forEach((function(Ne) {
        var Me = Ne.exec;
        return Me && Me(ee.context, Pe)
      }))
    };

    function Ct(ee) {
      var Pe = ee.initialState,
        Ne = pt.NotStarted,
        Me = new Set,
        qe = {
          _machine: ee,
          send: function(qe) {
            Ne === pt.Running && (Pe = ee.transition(Pe, qe), Bt(Pe, ot(qe)), Me.forEach((function(ee) {
              return ee(Pe)
            })))
          },
          subscribe: function(ee) {
            return Me.add(ee), ee(Pe), {
              unsubscribe: function() {
                return Me.delete(ee)
              }
            }
          },
          start: function(Me) {
            if (Me) {
              var ye = "object" == typeof Me ? Me : {
                context: ee.config.context,
                value: Me
              };
              Pe = {
                value: ye.value,
                actions: [],
                context: ye.context,
                matches: Tt(ye.value)
              }
            }
            return Ne = pt.Running, Bt(Pe, nt), qe
          },
          stop: function() {
            return Ne = pt.Stopped, Me.clear(), qe
          },
          get state() {
            return Pe
          },
          get status() {
            return Ne
          }
        };
      return qe
    }

    function ft(ee, Pe) {
      let {
        getCastFn: Ne,
        applyEventsSynchronously: Me,
        emitter: qe
      } = Pe;
      return Ct(rt({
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
          castEvent: wt({
            lastPlayedEvent: (ee, Pe) => "CAST_EVENT" === Pe.type ? Pe.payload.event : ee.lastPlayedEvent
          }),
          recordTimeOffset: wt(((ee, Pe) => {
            let Ne = ee.timeOffset;
            return "payload" in Pe && "timeOffset" in Pe.payload && (Ne = Pe.payload.timeOffset), {
              ...ee,
              timeOffset: Ne,
              baselineTime: ee.events[0].timestamp + Ne
            }
          })),
          play(ee) {
            var Pe;
            const {
              timer: ye,
              events: Ye,
              baselineTime: te,
              lastPlayedEvent: le
            } = ee;
            ye.clear();
            for (const Ne of Ye) Jt(Ne, te);
            const se = function(ee, Pe) {
              for (let Ne = ee.length - 1; Ne >= 0; Ne--) {
                const Me = ee[Ne];
                if (Me.type === WY.Meta && Me.timestamp <= Pe) return ee.slice(Ne)
              }
              return ee
            }(Ye, te);
            let Qe = null == le ? void 0 : le.timestamp;
            (null == le ? void 0 : le.type) === WY.IncrementalSnapshot && le.data.source === kY.MouseMove && (Qe = le.timestamp + (null == (Pe = le.data.positions[0]) ? void 0 : Pe.timeOffset)), te < (Qe || 0) && qe.emit(AY.PlayBack);
            const xe = new Array;
            for (const Me of se)
              if (!(Qe && Qe < te && (Me.timestamp <= Qe || Me === le)))
                if (Me.timestamp < te) xe.push(Me);
                else {
                  const ee = Ne(Me, !1);
                  ye.addAction({
                    doAction: () => {
                      ee()
                    },
                    delay: Me.delay
                  })
                } Me(xe), qe.emit(AY.Flush), ye.start()
          },
          pause(ee) {
            ee.timer.clear()
          },
          resetLastPlayedEvent: wt((ee => ({
            ...ee,
            lastPlayedEvent: null
          }))),
          startLive: wt({
            baselineTime: (ee, Pe) => (ee.timer.start(), "TO_LIVE" === Pe.type && Pe.payload.baselineTime ? Pe.payload.baselineTime : Date.now())
          }),
          addEvent: wt(((ee, Pe) => {
            const {
              baselineTime: Me,
              timer: qe,
              events: ye
            } = ee;
            if ("ADD_EVENT" === Pe.type) {
              const {
                event: ee
              } = Pe.payload;
              Jt(ee, Me);
              let Ye = ye.length - 1;
              if (!ye[Ye] || ye[Ye].timestamp <= ee.timestamp) ye.push(ee);
              else {
                let Pe = -1,
                  Ne = 0;
                for (; Ne <= Ye;) {
                  const Pe = Math.floor((Ne + Ye) / 2);
                  ye[Pe].timestamp <= ee.timestamp ? Ne = Pe + 1 : Ye = Pe - 1
                } - 1 === Pe && (Pe = Ne), ye.splice(Pe, 0, ee)
              }
              const te = ee.timestamp < Me,
                le = Ne(ee, te);
              te ? le() : qe.isActive() && qe.addAction({
                doAction: () => {
                  le()
                },
                delay: ee.delay
              })
            }
            return {
              ...ee,
              events: ye
            }
          }))
        }
      }))
    }
    const It = new Map;

    function it(ee, Pe) {
      let Ne = It.get(ee);
      return Ne || (Ne = new Map, It.set(ee, Ne)), Ne.has(Pe) || Ne.set(Pe, []), Ne.get(Pe)
    }

    function Ot(ee, Pe, Ne) {
      return async Me => {
        if (Me && "object" === typeof Me && "rr_type" in Me) {
          if (Ne && (Ne.isUnchanged = !1), "ImageBitmap" === Me.rr_type && "args" in Me) {
            const qe = await Ot(ee, Pe, Ne)(Me.args);
            return await createImageBitmap.apply(null, qe)
          }
          if ("index" in Me) {
            if (Ne || null === Pe) return Me;
            const {
              rr_type: ee,
              index: qe
            } = Me;
            return it(Pe, ee)[qe]
          }
          if ("args" in Me) {
            const {
              rr_type: qe,
              args: ye
            } = Me;
            return new(0, window[qe])(...await Promise.all(ye.map(Ot(ee, Pe, Ne))))
          }
          if ("base64" in Me) return function(ee) {
            var Pe, Ne, Me, qe, ye, Ye = .75 * ee.length,
              te = ee.length,
              le = 0;
            "=" === ee[ee.length - 1] && (Ye--, "=" === ee[ee.length - 2] && Ye--);
            var se = new ArrayBuffer(Ye),
              Qe = new Uint8Array(se);
            for (Pe = 0; Pe < te; Pe += 4) Ne = tt[ee.charCodeAt(Pe)], Me = tt[ee.charCodeAt(Pe + 1)], qe = tt[ee.charCodeAt(Pe + 2)], ye = tt[ee.charCodeAt(Pe + 3)], Qe[le++] = Ne << 2 | Me >> 4, Qe[le++] = (15 & Me) << 4 | qe >> 2, Qe[le++] = (3 & qe) << 6 | 63 & ye;
            return se
          }(Me.base64);
          if ("src" in Me) {
            const Pe = ee.get(Me.src);
            if (Pe) return Pe;
            {
              const Pe = new Image;
              return Pe.src = Me.src, ee.set(Me.src, Pe), Pe
            }
          }
          if ("data" in Me && "Blob" === Me.rr_type) {
            const qe = await Promise.all(Me.data.map(Ot(ee, Pe, Ne)));
            return new Blob(qe, {
              type: Me.type
            })
          }
        } else if (Array.isArray(Me)) {
          return await Promise.all(Me.map(Ot(ee, Pe, Ne)))
        }
        return Me
      }
    }
    const ct = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function bt(ee) {
      let {
        mutation: Pe,
        target: Ne,
        type: Me,
        imageMap: qe,
        errorHandler: ye
      } = ee;
      try {
        const ee = function(ee, Pe) {
          try {
            return Pe === vY.WebGL ? ee.getContext("webgl") || ee.getContext("experimental-webgl") : ee.getContext("webgl2")
          } catch (Ne) {
            return null
          }
        }(Ne, Me);
        if (!ee) return;
        if (Pe.setter) return void(ee[Pe.property] = Pe.args[0]);
        const ye = ee[Pe.property],
          Ye = await Promise.all(Pe.args.map(Ot(qe, ee)));
        ! function(ee, Pe) {
          if (!(null == Pe ? void 0 : Pe.constructor)) return;
          const {
            name: Ne
          } = Pe.constructor;
          if (!ct.includes(Ne)) return;
          const Me = it(ee, Ne);
          Me.includes(Pe) || Me.push(Pe)
        }(ee, ye.apply(ee, Ye))
      } catch (Ye) {
        ye(Pe, Ye)
      }
    }
    async function el(ee) {
      let {
        event: Pe,
        mutation: Ne,
        target: Me,
        imageMap: qe,
        canvasEventMap: ye,
        errorHandler: Ye
      } = ee;
      try {
        const ee = ye.get(Pe) || Ne,
          te = "commands" in ee ? ee.commands : [ee];
        if ([vY.WebGL, vY.WebGL2].includes(Ne.type)) {
          for (let ee = 0; ee < te.length; ee++) {
            const Pe = te[ee];
            await bt({
              mutation: Pe,
              type: Ne.type,
              target: Me,
              imageMap: qe,
              errorHandler: Ye
            })
          }
          return
        }
        await async function(ee) {
          let {
            event: Pe,
            mutations: Ne,
            target: Me,
            imageMap: qe,
            errorHandler: ye
          } = ee;
          const Ye = Me.getContext("2d");
          if (!Ye) return void ye(Ne[0], new Error("Canvas context is null"));
          const te = Ne.map((async ee => Promise.all(ee.args.map(Ot(qe, Ye)))));
          (await Promise.all(te)).forEach(((ee, Me) => {
            const te = Ne[Me];
            try {
              if (te.setter) return void(Ye[te.property] = te.args[0]);
              const Ne = Ye[te.property];
              "drawImage" === te.property && "string" === typeof te.args[0] ? (qe.get(Pe), Ne.apply(Ye, te.args)) : Ne.apply(Ye, ee)
            } catch (le) {
              ye(te, le)
            }
          }))
        }({
          event: Pe,
          mutations: te,
          target: Me,
          imageMap: qe,
          errorHandler: Ye
        })
      } catch (te) {
        Ye(Ne, te)
      }
    }
    class Pl {
      constructor(ee) {
        ye(this, "mediaMap", new Map), ye(this, "warn"), ye(this, "service"), ye(this, "speedService"), ye(this, "emitter"), ye(this, "getCurrentTime"), ye(this, "metadataCallbackMap", new Map), this.warn = ee.warn, this.service = ee.service, this.speedService = ee.speedService, this.emitter = ee.emitter, this.getCurrentTime = ee.getCurrentTime, this.emitter.on(AY.Start, this.start.bind(this)), this.emitter.on(AY.SkipStart, this.start.bind(this)), this.emitter.on(AY.Pause, this.pause.bind(this)), this.emitter.on(AY.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Pe, Ne) => {
          this.syncTargetWithState(Ne), ee.pause && Ne.pause()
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
          time: Pe,
          target: Ne,
          mediaState: Me
        } = ee;
        if (Me.isPlaying) {
          const ee = (Pe - Me.lastInteractionTimeOffset) / 1e3 * Me.playbackRate,
            qe = "duration" in Ne && Ne.duration;
          if (Number.isNaN(qe)) return void this.waitForMetadata(Ne);
          let ye = Me.currentTimeAtLastInteraction + ee;
          Ne.loop && !1 !== qe && (ye %= qe), Ne.currentTime = ye
        } else Ne.pause(), Ne.currentTime = Me.currentTimeAtLastInteraction
      }
      waitForMetadata(ee) {
        if (this.metadataCallbackMap.has(ee)) return;
        if (!("addEventListener" in ee)) return;
        const Pe = () => {
          this.metadataCallbackMap.delete(ee);
          const Pe = this.mediaMap.get(ee);
          Pe && this.seekTo({
            time: this.getCurrentTime(),
            target: ee,
            mediaState: Pe
          })
        };
        this.metadataCallbackMap.set(ee, Pe), ee.addEventListener("loadedmetadata", Pe, {
          once: !0
        })
      }
      getMediaStateFromMutation(ee) {
        let {
          target: Pe,
          timeOffset: Ne,
          mutation: Me
        } = ee;
        const qe = this.mediaMap.get(Pe),
          {
            type: ye,
            playbackRate: Ye,
            currentTime: te,
            muted: le,
            volume: se,
            loop: Qe
          } = Me;
        return {
          isPlaying: ye === pY.Play || ye !== pY.Pause && ((null == qe ? void 0 : qe.isPlaying) || null !== Pe.getAttribute("autoplay")),
          currentTimeAtLastInteraction: te ?? (null == qe ? void 0 : qe.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Ne,
          playbackRate: Ye ?? (null == qe ? void 0 : qe.playbackRate) ?? 1,
          volume: se ?? (null == qe ? void 0 : qe.volume) ?? 1,
          muted: le ?? (null == qe ? void 0 : qe.muted) ?? null === Pe.getAttribute("muted"),
          loop: Qe ?? (null == qe ? void 0 : qe.loop) ?? null === Pe.getAttribute("loop")
        }
      }
      syncTargetWithState(ee) {
        const Pe = this.mediaMap.get(ee);
        if (!Pe) return;
        const {
          muted: Ne,
          loop: Me,
          volume: qe,
          isPlaying: ye
        } = Pe, Ye = this.service.state.matches("paused"), te = Pe.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ee,
            mediaState: Pe
          }), ee.volume !== qe && (ee.volume = qe), ee.muted = Ne, ee.loop = Me, ee.playbackRate !== te && (ee.playbackRate = te), ye && !Ye ? ee.play() : ee.pause()
        } catch (le) {
          this.warn(`Failed to replay media interactions: ${le.message||le}`)
        }
      }
      addMediaElements(ee, Pe, Ne) {
        if (!["AUDIO", "VIDEO"].includes(ee.nodeName)) return;
        const Me = ee,
          qe = Ne.getMeta(Me);
        if (!qe || !("attributes" in qe)) return;
        const ye = this.service.state.matches("paused"),
          Ye = qe.attributes;
        let te = !1;
        te = Ye.rr_mediaState ? "played" === Ye.rr_mediaState : null !== Me.getAttribute("autoplay"), te && ye && Me.pause();
        let le = 1;
        "number" === typeof Ye.rr_mediaPlaybackRate && (le = Ye.rr_mediaPlaybackRate);
        let se = !1;
        se = "boolean" === typeof Ye.rr_mediaMuted ? Ye.rr_mediaMuted : null !== Me.getAttribute("muted");
        let Qe = !1;
        Qe = "boolean" === typeof Ye.rr_mediaLoop ? Ye.rr_mediaLoop : null !== Me.getAttribute("loop");
        let xe = 1;
        "number" === typeof Ye.rr_mediaVolume && (xe = Ye.rr_mediaVolume);
        let Re = 0;
        "number" === typeof Ye.rr_mediaCurrentTime && (Re = Ye.rr_mediaCurrentTime), this.mediaMap.set(Me, {
          isPlaying: te,
          currentTimeAtLastInteraction: Re,
          lastInteractionTimeOffset: Pe,
          playbackRate: le,
          volume: xe,
          muted: se,
          loop: Qe
        }), this.syncTargetWithState(Me)
      }
      mediaMutation(ee) {
        let {
          target: Pe,
          timeOffset: Ne,
          mutation: Me
        } = ee;
        this.mediaMap.set(Pe, this.getMediaStateFromMutation({
          target: Pe,
          timeOffset: Ne,
          mutation: Me
        })), this.syncTargetWithState(Pe)
      }
      isSupportedMediaElement(ee) {
        return ["AUDIO", "VIDEO"].includes(ee.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Nl(ee, Pe) {
      if ("DIALOG" !== ee.nodeName || ee instanceof ey) return;
      const Ne = ee,
        Me = Ne.open,
        qe = Me && Ne.matches("dialog:modal"),
        ye = Ne.getAttribute("rr_open_mode"),
        Ye = "string" === typeof(null == Pe ? void 0 : Pe.attributes.open) || "string" === typeof Ne.getAttribute("open"),
        te = "modal" === ye;
      Me && !(qe && "non-modal" === ye || !qe && te) || (Ne.isConnected ? (Me && Ne.close(), Ye && (te ? Ne.showModal() : Ne.show())) : console.warn("dialog is not attached to the dom", Ne))
    }

    function Ml(ee, Pe) {
      if ("DIALOG" !== ee.nodeName || ee instanceof ey) return;
      const Ne = ee;
      Ne.isConnected ? null === Pe.attributes.open && (Ne.removeAttribute("open"), Ne.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Ne)
    }
    const ql = function(ee) {
        return {
          all: ee = ee || new Map,
          on: function(Pe, Ne) {
            var Me = ee.get(Pe);
            Me ? Me.push(Ne) : ee.set(Pe, [Ne])
          },
          off: function(Pe, Ne) {
            var Me = ee.get(Pe);
            Me && (Ne ? Me.splice(Me.indexOf(Ne) >>> 0, 1) : ee.set(Pe, []))
          },
          emit: function(Pe, Ne) {
            var Me = ee.get(Pe);
            Me && Me.slice().map((function(ee) {
              ee(Ne)
            })), (Me = ee.get("*")) && Me.slice().map((function(ee) {
              ee(Pe, Ne)
            }))
          }
        }
      },
      yl = "[replayer]",
      Yl = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function tl(ee) {
      return ee.type == WY.IncrementalSnapshot && (ee.data.source == kY.TouchMove || ee.data.source == kY.MouseInteraction && ee.data.type == DY.TouchStart)
    }
    class ll {
      constructor(ee, Pe) {
        var Ne = this;
        if (ye(this, "wrapper"), ye(this, "iframe"), ye(this, "UNSAFE_replayCanvas", !1), ye(this, "service"), ye(this, "speedService"), ye(this, "config"), ye(this, "usingVirtualDom", !1), ye(this, "virtualDom", new Sy), ye(this, "mouse"), ye(this, "mouseTail", null), ye(this, "tailPositions", []), ye(this, "emitter", ql()), ye(this, "nextUserInteractionEvent"), ye(this, "legacy_missingNodeRetryMap", {}), ye(this, "cache", cN()), ye(this, "imageMap", new Map), ye(this, "canvasEventMap", new Map), ye(this, "mirror", ze()), ye(this, "styleMirror", new SY), ye(this, "mediaManager"), ye(this, "firstFullSnapshot", null), ye(this, "newDocumentQueue", []), ye(this, "mousePos", null), ye(this, "touchActive", null), ye(this, "lastMouseDownEvent", null), ye(this, "lastHoveredRootNode"), ye(this, "lastSelectionData", null), ye(this, "constructedStyleMutations", []), ye(this, "adoptedStyleSheets", []), ye(this, "handleResize", (ee => {
            this.iframe.style.display = "inherit";
            for (const Pe of [this.mouseTail, this.iframe]) Pe && (Pe.setAttribute("width", String(ee.width)), Pe.setAttribute("height", String(ee.height)))
          })), ye(this, "applyEventsSynchronously", (ee => {
            for (const Pe of ee) {
              switch (Pe.type) {
                case WY.DomContentLoaded:
                case WY.Load:
                  continue;
                case WY.FullSnapshot:
                case WY.Meta:
                case WY.Plugin:
                case WY.IncrementalSnapshot:
              }
              this.getCastFn(Pe, !0)()
            }
          })), ye(this, "getCastFn", (function(ee) {
            let Pe, Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ee.type) {
              case WY.DomContentLoaded:
              case WY.Load:
                break;
              case WY.Custom:
                Pe = () => {
                  Ne.emitter.emit(AY.CustomEvent, ee)
                };
                break;
              case WY.Meta:
                Pe = () => Ne.emitter.emit(AY.Resize, {
                  width: ee.data.width,
                  height: ee.data.height
                });
                break;
              case WY.FullSnapshot:
                Pe = () => {
                  var Pe;
                  if (Ne.firstFullSnapshot) {
                    if (Ne.firstFullSnapshot === ee) return void(Ne.firstFullSnapshot = !0)
                  } else Ne.firstFullSnapshot = !0;
                  Ne.mediaManager.reset(), Ne.styleMirror.reset(), Ne.rebuildFullSnapshot(ee, Me), null == (Pe = Ne.iframe.contentWindow) || Pe.scrollTo(ee.data.initialOffset)
                };
                break;
              case WY.IncrementalSnapshot:
                Pe = () => {
                  if (Ne.applyIncremental(ee, Me), !Me && (ee === Ne.nextUserInteractionEvent && (Ne.nextUserInteractionEvent = null, Ne.backToNormal()), Ne.config.skipInactive && !Ne.nextUserInteractionEvent)) {
                    for (const Pe of Ne.service.state.context.events)
                      if (!(Pe.timestamp <= ee.timestamp) && Ne.isUserInteraction(Pe)) {
                        Pe.delay - ee.delay > Ne.config.inactivePeriodThreshold * Ne.speedService.state.context.timer.speed && (Ne.nextUserInteractionEvent = Pe);
                        break
                      } if (Ne.nextUserInteractionEvent) {
                      const Pe = Ne.nextUserInteractionEvent.delay - ee.delay,
                        Me = {
                          speed: Math.min(Math.round(Pe / 5e3), Ne.config.maxSpeed)
                        };
                      Ne.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Me
                      }), Ne.emitter.emit(AY.SkipStart, Me)
                    }
                  }
                }
            }
            return () => {
              Pe && Pe();
              for (const Pe of Ne.config.plugins || []) Pe.handler && Pe.handler(ee, Me, {
                replayer: Ne
              });
              Ne.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ee
                }
              });
              const qe = Ne.service.state.context.events.length - 1;
              if (!Ne.config.liveMode && ee === Ne.service.state.context.events[qe]) {
                const Pe = () => {
                  qe < Ne.service.state.context.events.length - 1 || (Ne.backToNormal(), Ne.service.send("END"), Ne.emitter.emit(AY.Finish))
                };
                let Me = 50;
                ee.type === WY.IncrementalSnapshot && ee.data.source === kY.MouseMove && ee.data.positions.length && (Me += Math.max(0, -ee.data.positions[0].timeOffset)), setTimeout(Pe, Me)
              }
              Ne.emitter.emit(AY.EventCast, ee)
            }
          })), !(null == Pe ? void 0 : Pe.liveMode) && ee.length < 2) throw new Error("Replayer need at least 2 events.");
        const Me = {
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
          mouseTail: Yl,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Me, Pe), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(AY.Resize, this.handleResize), this.setupDom();
        for (const ye of this.config.plugins || []) ye.getMirror && ye.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(AY.Flush, (() => {
          if (this.usingVirtualDom) {
            const Ne = {
              mirror: this.mirror,
              applyCanvas: (ee, Pe, Ne) => {
                el({
                  event: ee,
                  mutation: Pe,
                  target: Ne,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ee, Pe) => {
                ee.source === kY.StyleSheetRule ? this.applyStyleSheetRule(ee, Pe) : ee.source === kY.StyleDeclaration && this.applyStyleDeclaration(ee, Pe)
              },
              afterAppend: (ee, Pe) => {
                for (const Ne of this.config.plugins || []) Ne.onBuild && Ne.onBuild(ee, {
                  id: Pe,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Hy(this.iframe.contentDocument, this.virtualDom, Ne, this.virtualDom.mirror)
            } catch (ee) {
              this.warn(ee)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ee in this.legacy_missingNodeRetryMap) try {
                const Pe = this.legacy_missingNodeRetryMap[ee],
                  Me = dy(Pe.node, this.mirror, this.virtualDom.mirror);
                Hy(Me, Pe.node, Ne, this.virtualDom.mirror), Pe.node = Me
              } catch (Pe) {
                this.warn(Pe)
              }
            this.constructedStyleMutations.forEach((ee => {
              this.applyStyleSheetMutation(ee)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ee => {
              this.applyAdoptedStyleSheet(ee)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ee, Pe] = this.lastMouseDownEvent;
            ee.dispatchEvent(Pe)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(AY.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const qe = new Dt([], {
          speed: this.config.speed
        });
        this.service = ft({
          events: ee.map((ee => Pe && Pe.unpackFn ? Pe.unpackFn(ee) : ee)).sort(((ee, Pe) => ee.timestamp - Pe.timestamp)),
          timer: qe,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ee => {
          this.emitter.emit(AY.StateChange, {
            player: ee
          })
        })), this.speedService = Ct(rt({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: qe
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
            setSpeed: (ee, Pe) => {
              "payload" in Pe && ee.timer.setSpeed(Pe.payload.speed)
            },
            recordSpeed: wt({
              normalSpeed: ee => ee.timer.speed
            }),
            restoreSpeed: ee => {
              ee.timer.setSpeed(ee.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ee => {
          this.emitter.emit(AY.StateChange, {
            speed: ee
          })
        })), this.mediaManager = new Pl({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Ye = this.service.state.context.events.find((ee => ee.type === WY.Meta)),
          te = this.service.state.context.events.find((ee => ee.type === WY.FullSnapshot));
        if (Ye) {
          const {
            width: ee,
            height: Pe
          } = Ye.data;
          setTimeout((() => {
            this.emitter.emit(AY.Resize, {
              width: ee,
              height: Pe
            })
          }), 0)
        }
        te && setTimeout((() => {
          var ee;
          this.firstFullSnapshot || (this.firstFullSnapshot = te, this.rebuildFullSnapshot(te), null == (ee = this.iframe.contentWindow) || ee.scrollTo(te.data.initialOffset))
        }), 1), this.service.state.context.events.find(tl) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ee, Pe) {
        return this.emitter.on(ee, Pe), this
      }
      off(ee, Pe) {
        return this.emitter.off(ee, Pe), this
      }
      setConfig(ee) {
        Object.keys(ee).forEach((Pe => {
          ee[Pe], this.config[Pe] = ee[Pe]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ee.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ee.speed
          }
        }), "undefined" !== typeof ee.mouseTail && (!1 === ee.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ee = this.service.state.context.events[0],
          Pe = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ee.timestamp,
          endTime: Pe.timestamp,
          totalTime: Pe.timestamp - ee.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ee,
          events: Pe
        } = this.service.state.context;
        return ee - Pe[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Pe, Ne;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ee
          }
        }), null == (Ne = null == (Pe = this.iframe.contentDocument) ? void 0 : Pe.getElementsByTagName("html")[0]) || Ne.classList.remove("rrweb-paused"), this.emitter.emit(AY.Start)
      }
      pause(ee) {
        var Pe, Ne;
        void 0 === ee && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ee && (this.play(ee), this.service.send({
          type: "PAUSE"
        })), null == (Ne = null == (Pe = this.iframe.contentDocument) ? void 0 : Pe.getElementsByTagName("html")[0]) || Ne.classList.add("rrweb-paused"), this.emitter.emit(AY.Pause)
      }
      resume() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ee), this.emitter.emit(AY.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(AY.Destroy)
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
        const Pe = this.config.unpackFn ? this.config.unpackFn(ee) : ee;
        tl(Pe) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Pe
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
        this.cache = cN()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ee) {
          var Pe;
          if (!ee.root.isConnected) throw new Error(aN);
          const Ne = ee.root.ownerDocument.createElement("iframe");
          for (const [qe, ye] of Object.entries(ee.iframeAttributes || {})) "sandbox" !== qe && Ne.setAttribute(qe, ye);
          Ne.setAttribute("sandbox", "allow-same-origin"), ee.root.appendChild(Ne);
          const Me = Ne.contentDocument;
          if (!Me || !Ne.contentWindow) throw null == (Pe = Ne.parentNode) || Pe.removeChild(Ne), new Error(aN);
          return bN.add(Me), Ne
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (kt(this.iframe.contentWindow, this.iframe.contentDocument), RY(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Ne = [],
          Me = new Set,
          qe = (Pe, qe) => {
            if ("DIALOG" === Pe.nodeName && Me.add(Pe), this.collectIframeAndAttachDocument(Ne, Pe), this.mediaManager.isSupportedMediaElement(Pe)) {
              const {
                events: Ne
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Pe, ee.timestamp - Ne[0].timestamp, this.mirror)
            }
            for (const ee of this.config.plugins || []) ee.onBuild && ee.onBuild(Pe, {
              id: qe,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), qM(ee.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: qe,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), qe(this.iframe.contentDocument, ee.data.node.id);
        for (const {
            mutationInQueue: te,
            builtNode: le
          }
          of Ne) this.attachDocumentToIframe(te, le), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== te));
        const {
          documentElement: ye,
          head: Ye
        } = this.iframe.contentDocument;
        this.insertStyleRules(ye, Ye), Me.forEach((ee => Nl(ee))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(AY.FullsnapshotRebuilded, ee), Pe || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ee, Pe) {
        var Ne;
        const Me = (qe = this.config.blockClass, [`.${qe} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var qe;
        if (this.config.pauseAnimation && Me.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Me.length)
          if (this.usingVirtualDom) {
            const Ne = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Ne, wy(Ne, this.virtualDom.unserializedId)), ee.insertBefore(Ne, Pe), Ne.rules.push({
              source: kY.StyleSheetRule,
              adds: Me.map(((ee, Pe) => ({
                rule: ee,
                index: Pe
              })))
            })
          } else {
            const qe = document.createElement("style");
            ee.insertBefore(qe, Pe);
            for (let ee = 0; ee < Me.length; ee++) null == (Ne = qe.sheet) || Ne.insertRule(Me[ee], ee)
          }
      }
      attachDocumentToIframe(ee, Pe) {
        const Ne = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Me = [],
          qe = new Set,
          ye = (ee, ye) => {
            "DIALOG" === ee.nodeName && qe.add(ee), this.collectIframeAndAttachDocument(Me, ee);
            const Ye = Ne.getMeta(ee);
            if ((null == Ye ? void 0 : Ye.type) === nY.Element && "HTML" === (null == Ye ? void 0 : Ye.tagName.toUpperCase())) {
              const {
                documentElement: ee,
                head: Ne
              } = Pe.contentDocument;
              this.insertStyleRules(ee, Ne)
            }
            if (!this.usingVirtualDom)
              for (const Pe of this.config.plugins || []) Pe.onBuild && Pe.onBuild(ee, {
                id: ye,
                replayer: this
              })
          };
        MM(ee.node, {
          doc: Pe.contentDocument,
          mirror: Ne,
          hackCss: !0,
          skipChild: !1,
          afterAppend: ye,
          cache: this.cache
        }), ye(Pe.contentDocument, ee.node.id);
        for (const {
            mutationInQueue: Ye,
            builtNode: te
          }
          of Me) this.attachDocumentToIframe(Ye, te), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Ye));
        qe.forEach((ee => Nl(ee)))
      }
      collectIframeAndAttachDocument(ee, Pe) {
        if (hY(Pe, this.mirror)) {
          const Ne = this.newDocumentQueue.find((ee => ee.parentId === this.mirror.getId(Pe)));
          Ne && ee.push({
            mutationInQueue: Ne,
            builtNode: Pe
          })
        }
      }
      waitForStylesheetLoad() {
        var ee;
        const Pe = null == (ee = this.iframe.contentDocument) ? void 0 : ee.head;
        if (Pe) {
          const ee = new Set;
          let Ne, Me = this.service.state;
          const qe = () => {
            Me = this.service.state
          };
          this.emitter.on(AY.Start, qe), this.emitter.on(AY.Pause, qe);
          const ye = () => {
            this.emitter.off(AY.Start, qe), this.emitter.off(AY.Pause, qe)
          };
          Pe.querySelectorAll('link[rel="stylesheet"]').forEach((Pe => {
            Pe.sheet || (ee.add(Pe), Pe.addEventListener("load", (() => {
              ee.delete(Pe), 0 === ee.size && -1 !== Ne && (Me.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(AY.LoadStylesheetEnd), Ne && clearTimeout(Ne), ye())
            })))
          })), ee.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(AY.LoadStylesheetStart), Ne = setTimeout((() => {
            Me.matches("playing") && this.play(this.getCurrentTime()), Ne = -1, ye()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ee = [];
        for (const Pe of this.service.state.context.events)
          if (Pe.type === WY.IncrementalSnapshot && Pe.data.source === kY.CanvasMutation) {
            ee.push(this.deserializeAndPreloadCanvasEvents(Pe.data, Pe));
            ("commands" in Pe.data ? Pe.data.commands : [Pe.data]).forEach((ee => {
              this.preloadImages(ee, Pe)
            }))
          } return Promise.all(ee)
      }
      preloadImages(ee, Pe) {
        if ("drawImage" === ee.property && "string" === typeof ee.args[0] && !this.imageMap.has(Pe)) {
          const ee = document.createElement("canvas"),
            Pe = ee.getContext("2d"),
            Ne = null == Pe ? void 0 : Pe.createImageData(ee.width, ee.height);
          null == Pe || Pe.putImageData(Ne, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ee, Pe) {
        if (!this.canvasEventMap.has(Pe)) {
          const Ne = {
            isUnchanged: !0
          };
          if ("commands" in ee) {
            const Me = await Promise.all(ee.commands.map((async ee => {
              const Pe = await Promise.all(ee.args.map(Ot(this.imageMap, null, Ne)));
              return {
                ...ee,
                args: Pe
              }
            })));
            !1 === Ne.isUnchanged && this.canvasEventMap.set(Pe, {
              ...ee,
              commands: Me
            })
          } else {
            const Me = await Promise.all(ee.args.map(Ot(this.imageMap, null, Ne)));
            !1 === Ne.isUnchanged && this.canvasEventMap.set(Pe, {
              ...ee,
              args: Me
            })
          }
        }
      }
      applyIncremental(ee, Pe) {
        var Ne, Me, qe;
        const {
          data: ye
        } = ee;
        switch (ye.source) {
          case kY.Mutation:
            try {
              this.applyMutation(ye, Pe)
            } catch (Ye) {
              this.warn(`Exception in mutation ${Ye.message||Ye}`, ye)
            }
            break;
          case kY.Drag:
          case kY.TouchMove:
          case kY.MouseMove:
            if (Pe) {
              const ee = ye.positions[ye.positions.length - 1];
              this.mousePos = {
                x: ee.x,
                y: ee.y,
                id: ee.id,
                debugData: ye
              }
            } else ye.positions.forEach((Ne => {
              const Me = {
                doAction: () => {
                  this.moveAndHover(Ne.x, Ne.y, Ne.id, Pe, ye)
                },
                delay: Ne.timeOffset + ee.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Me)
            })), this.timer.addAction({
              doAction() {},
              delay: ee.delay - (null == (Ne = ye.positions[0]) ? void 0 : Ne.timeOffset)
            });
            break;
          case kY.MouseInteraction: {
            if (-1 === ye.id) break;
            const ee = new Event(ke(DY[ye.type])),
              Ne = this.mirror.WU(ye.id);
            if (!Ne) return this.debugNodeNotFound(ye, ye.id);
            this.emitter.emit(AY.MouseInteraction, {
              type: ye.type,
              target: Ne
            });
            const {
              triggerFocus: Me
            } = this.config;
            switch (ye.type) {
              case DY.Blur:
                "blur" in Ne && Ne.blur();
                break;
              case DY.Focus:
                Me && Ne.focus && Ne.focus({
                  preventScroll: !0
                });
                break;
              case DY.Click:
              case DY.TouchStart:
              case DY.TouchEnd:
              case DY.MouseDown:
              case DY.MouseUp:
                Pe ? (ye.type === DY.TouchStart ? this.touchActive = !0 : ye.type === DY.TouchEnd && (this.touchActive = !1), ye.type === DY.MouseDown ? this.lastMouseDownEvent = [Ne, ee] : ye.type === DY.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: ye.x || 0,
                  y: ye.y || 0,
                  id: ye.id,
                  debugData: ye
                }) : (ye.type === DY.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(ye.x || 0, ye.y || 0, ye.id, Pe, ye), ye.type === DY.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : ye.type === DY.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : ye.type === DY.TouchEnd ? this.mouse.classList.remove("touch-active") : Ne.dispatchEvent(ee));
                break;
              case DY.TouchCancel:
                Pe ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Ne.dispatchEvent(ee)
            }
            break
          }
          case kY.Scroll:
            if (-1 === ye.id) break;
            if (this.usingVirtualDom) {
              const ee = this.virtualDom.mirror.WU(ye.id);
              if (!ee) return this.debugNodeNotFound(ye, ye.id);
              ee.scrollData = ye;
              break
            }
            this.applyScroll(ye, Pe);
            break;
          case kY.ViewportResize:
            this.emitter.emit(AY.Resize, {
              width: ye.width,
              height: ye.height
            });
            break;
          case kY.Input:
            if (-1 === ye.id) break;
            if (this.usingVirtualDom) {
              const ee = this.virtualDom.mirror.WU(ye.id);
              if (!ee) return this.debugNodeNotFound(ye, ye.id);
              ee.inputData = ye;
              break
            }
            this.applyInput(ye);
            break;
          case kY.MediaInteraction: {
            const Pe = this.usingVirtualDom ? this.virtualDom.mirror.WU(ye.id) : this.mirror.WU(ye.id);
            if (!Pe) return this.debugNodeNotFound(ye, ye.id);
            const Ne = Pe,
              {
                events: Me
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Ne,
              timeOffset: ee.timestamp - Me[0].timestamp,
              mutation: ye
            });
            break
          }
          case kY.StyleSheetRule:
          case kY.StyleDeclaration:
            this.usingVirtualDom ? ye.styleId ? this.constructedStyleMutations.push(ye) : ye.id && (null == (Me = this.virtualDom.mirror.WU(ye.id)) || Me.rules.push(ye)) : this.applyStyleSheetMutation(ye);
            break;
          case kY.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Pe = this.virtualDom.mirror.WU(ye.id);
              if (!Pe) return this.debugNodeNotFound(ye, ye.id);
              Pe.canvasMutations.push({
                event: ee,
                mutation: ye
              })
            } else {
              const Pe = this.mirror.WU(ye.id);
              if (!Pe) return this.debugNodeNotFound(ye, ye.id);
              el({
                event: ee,
                mutation: ye,
                target: Pe,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case kY.Font:
            try {
              const ee = new FontFace(ye.family, ye.buffer ? new Uint8Array(JSON.parse(ye.fontSource)) : ye.fontSource, ye.descriptors);
              null == (qe = this.iframe.contentDocument) || qe.fonts.add(ee)
            } catch (Ye) {
              this.warn(Ye)
            }
            break;
          case kY.Selection:
            if (Pe) {
              this.lastSelectionData = ye;
              break
            }
            this.applySelection(ye);
            break;
          case kY.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(ye) : this.applyAdoptedStyleSheet(ye)
        }
      }
      applyMutation(ee, Pe) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Pe && (this.usingVirtualDom = !0, ny(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const le in this.legacy_missingNodeRetryMap) try {
            const ee = this.legacy_missingNodeRetryMap[le],
              Pe = Ay(ee.node, this.virtualDom, this.mirror);
            Pe && (ee.node = Pe)
          } catch (te) {
            this.warn(te)
          }
        const Ne = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ee.removes = ee.removes.filter((Pe => !!Ne.WU(Pe.id) || (this.warnNodeNotFound(ee, Pe.id), !1))), ee.removes.forEach((Pe => {
          var Me;
          const qe = Ne.WU(Pe.id);
          if (!qe) return;
          let ye = Ne.WU(Pe.parentId);
          if (!ye) return this.warnNodeNotFound(ee, Pe.parentId);
          if (Pe.isShadow && XY(ye) && (ye = ye.shadowRoot), Ne.removeNodeFromMap(qe), ye) try {
            ye.removeChild(qe), this.usingVirtualDom && "#text" === qe.nodeName && "STYLE" === ye.nodeName && (null == (Me = ye.rules) ? void 0 : Me.length) > 0 && (ye.rules = [])
          } catch (te) {
            if (!(te instanceof DOMException)) throw te;
            this.warn("parent could not remove child in mutation", ye, qe, ee)
          }
        }));
        const Me = {
            ...this.legacy_missingNodeRetryMap
          },
          qe = [],
          ye = ee => {
            var Pe, ye;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Ye = Ne.WU(ee.parentId);
            if (!Ye) return ee.node.type === nY.Document ? this.newDocumentQueue.push(ee) : qe.push(ee);
            ee.node.isShadow && (XY(Ye) || Ye.attachShadow({
              mode: "open"
            }), Ye = Ye.shadowRoot);
            let te = null,
              le = null;
            if (ee.previousId && (te = Ne.WU(ee.previousId)), ee.nextId && (le = Ne.WU(ee.nextId)), (ee => {
                let Pe = null;
                return ee.nextId && (Pe = Ne.WU(ee.nextId)), null !== ee.nextId && void 0 !== ee.nextId && -1 !== ee.nextId && !Pe
              })(ee)) return qe.push(ee);
            if (ee.node.rootId && !Ne.WU(ee.node.rootId)) return;
            const se = ee.node.rootId ? Ne.WU(ee.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (hY(Ye, Ne)) return void this.attachDocumentToIframe(ee, Ye);
            const Qe = (ee, Pe) => {
                if (!this.usingVirtualDom) {
                  Nl(ee);
                  for (const Ne of this.config.plugins || []) Ne.onBuild && Ne.onBuild(ee, {
                    id: Pe,
                    replayer: this
                  })
                }
              },
              xe = MM(ee.node, {
                doc: se,
                mirror: Ne,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Qe
              });
            if (-1 === ee.previousId || -1 === ee.nextId) return void(Me[ee.node.id] = {
              node: xe,
              mutation: ee
            });
            const Re = Ne.getMeta(Ye);
            if (Re && Re.type === nY.Element && ee.node.type === nY.Text) {
              const ee = Array.isArray(Ye.childNodes) ? Ye.childNodes : Array.from(Ye.childNodes);
              if ("textarea" === Re.tagName)
                for (const Pe of ee) Pe.nodeType === Ye.TEXT_NODE && Ye.removeChild(Pe);
              else if ("style" === Re.tagName && 1 === ee.length)
                for (const Pe of ee) Pe.nodeType !== Ye.TEXT_NODE || Ne.hasNode(Pe) || (xe.textContent = Pe.textContent, Ye.removeChild(Pe))
            } else if ((null == Re ? void 0 : Re.type) === nY.Document) {
              const Ne = Ye;
              ee.node.type === nY.DocumentType && (null == (Pe = Ne.childNodes[0]) ? void 0 : Pe.nodeType) === Node.DOCUMENT_TYPE_NODE && Ne.removeChild(Ne.childNodes[0]), "HTML" === xe.nodeName && Ne.documentElement && Ne.removeChild(Ne.documentElement)
            }
            if (te && te.nextSibling && te.nextSibling.parentNode ? Ye.insertBefore(xe, te.nextSibling) : le && le.parentNode ? Ye.contains(le) ? Ye.insertBefore(xe, le) : Ye.insertBefore(xe, null) : Ye.appendChild(xe), Qe(xe, ee.node.id), this.usingVirtualDom && "#text" === xe.nodeName && "STYLE" === Ye.nodeName && (null == (ye = Ye.rules) ? void 0 : ye.length) > 0 && (Ye.rules = []), hY(xe, this.mirror)) {
              const ee = this.mirror.getId(xe),
                Pe = this.newDocumentQueue.find((Pe => Pe.parentId === ee));
              Pe && (this.attachDocumentToIframe(Pe, xe), this.newDocumentQueue = this.newDocumentQueue.filter((ee => ee !== Pe)))
            }(ee.previousId || ee.nextId) && this.legacy_resolveMissingNode(Me, Ye, xe, ee)
          };
        ee.adds.forEach((ee => {
          ye(ee)
        }));
        const Ye = Date.now();
        for (; qe.length;) {
          const ee = LY(qe);
          if (qe.length = 0, Date.now() - Ye > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ee);
            break
          }
          for (const Pe of ee) {
            Ne.WU(Pe.value.parentId) ? mY(Pe, (ee => {
              ye(ee)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Pe)
          }
        }
        Object.keys(Me).length && Object.assign(this.legacy_missingNodeRetryMap, Me), FY(ee.texts).forEach((Pe => {
          var Me;
          const qe = Ne.WU(Pe.id);
          if (!qe) {
            if (ee.removes.find((ee => ee.id === Pe.id))) return;
            return this.warnNodeNotFound(ee, Pe.id)
          }
          const ye = qe.parentElement;
          if (Pe.value && ye && "STYLE" === ye.tagName ? qe.textContent = ON(Pe.value, this.cache) : qe.textContent = Pe.value, this.usingVirtualDom) {
            const ee = qe.parentNode;
            (null == (Me = null == ee ? void 0 : ee.rules) ? void 0 : Me.length) > 0 && (ee.rules = [])
          }
        })), ee.attributes.forEach((Pe => {
          var Me;
          const qe = Ne.WU(Pe.id);
          if (!qe) {
            if (ee.removes.find((ee => ee.id === Pe.id))) return;
            return this.warnNodeNotFound(ee, Pe.id)
          }
          for (const ee in Pe.attributes)
            if ("string" === typeof ee) {
              const Ye = Pe.attributes[ee];
              if (null === Ye) qe.removeAttribute(ee), "open" === ee && Ml(qe, Pe);
              else if ("string" === typeof Ye) try {
                if ("_cssText" === ee && ("LINK" === qe.nodeName || "STYLE" === qe.nodeName)) try {
                  const ee = Ne.getMeta(qe),
                    Me = MM({
                      ...ee,
                      attributes: {
                        ...ee.attributes,
                        ...Pe.attributes
                      }
                    }, {
                      doc: qe.ownerDocument,
                      mirror: Ne,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ee.attributes, Pe.attributes);
                  const ye = qe.nextSibling,
                    Ye = qe.parentNode;
                  if (Me && Ye) {
                    Ye.removeChild(qe), Ye.insertBefore(Me, ye), Ne.replace(Pe.id, Me);
                    break
                  }
                } catch (ye) {}
                if ("value" === ee && "TEXTAREA" === qe.nodeName) {
                  const ee = qe;
                  ee.childNodes.forEach((Pe => ee.removeChild(Pe)));
                  const Pe = null == (Me = qe.ownerDocument) ? void 0 : Me.createTextNode(Ye);
                  Pe && ee.appendChild(Pe)
                } else qe.setAttribute(ee, Ye);
                "rr_open_mode" === ee && "DIALOG" === qe.nodeName && Nl(qe, Pe)
              } catch (te) {
                this.warn("An error occurred may due to the checkout feature.", te)
              } else if ("style" === ee) {
                const ee = Ye,
                  Pe = qe;
                for (const Ne in ee)
                  if (!1 === ee[Ne]) Pe.style.removeProperty(Ne);
                  else if (ee[Ne] instanceof Array) {
                  const Me = ee[Ne];
                  Pe.style.setProperty(Ne, Me[0], Me[1])
                } else {
                  const Me = ee[Ne];
                  Pe.style.setProperty(Ne, Me)
                }
              }
            }
        }))
      }
      applyScroll(ee, Pe) {
        var Ne, Me;
        const qe = this.mirror.WU(ee.id);
        if (!qe) return this.debugNodeNotFound(ee, ee.id);
        const ye = this.mirror.getMeta(qe);
        if (qe === this.iframe.contentDocument) null == (Ne = this.iframe.contentWindow) || Ne.scrollTo({
          top: ee.y,
          left: ee.x,
          behavior: Pe ? "auto" : "smooth"
        });
        else if ((null == ye ? void 0 : ye.type) === nY.Document) null == (Me = qe.defaultView) || Me.scrollTo({
          top: ee.y,
          left: ee.x,
          behavior: Pe ? "auto" : "smooth"
        });
        else try {
          qe.scrollTo({
            top: ee.y,
            left: ee.x,
            behavior: Pe ? "auto" : "smooth"
          })
        } catch (Ye) {}
      }
      applyInput(ee) {
        const Pe = this.mirror.WU(ee.id);
        if (!Pe) return this.debugNodeNotFound(ee, ee.id);
        try {
          Pe.checked = ee.isChecked, Pe.value = ee.text
        } catch (Ne) {}
      }
      applySelection(ee) {
        try {
          const Pe = new Set,
            Ne = ee.FR.map((ee => {
              let {
                start: Ne,
                startOffset: Me,
                end: qe,
                endOffset: ye
              } = ee;
              const Ye = this.mirror.WU(Ne),
                te = this.mirror.WU(qe);
              if (!Ye || !te) return;
              const le = new Range;
              le.setStart(Ye, Me), le.setEnd(te, ye);
              const se = Ye.ownerDocument,
                Qe = null == se ? void 0 : se.getSelection();
              return Qe && Pe.add(Qe), {
                range: le,
                selection: Qe
              }
            }));
          Pe.forEach((ee => ee.removeAllRanges())), Ne.forEach((ee => {
            var Pe;
            return ee && (null == (Pe = ee.selection) ? void 0 : Pe.addRange(ee.range))
          }))
        } catch (Pe) {}
      }
      applyStyleSheetMutation(ee) {
        var Pe;
        let Ne = null;
        ee.styleId ? Ne = this.styleMirror.getStyle(ee.styleId) : ee.id && (Ne = (null == (Pe = this.mirror.WU(ee.id)) ? void 0 : Pe.sheet) || null), Ne && (ee.source === kY.StyleSheetRule ? this.applyStyleSheetRule(ee, Ne) : ee.source === kY.StyleDeclaration && this.applyStyleDeclaration(ee, Ne))
      }
      applyStyleSheetRule(ee, Pe) {
        var Ne, Me, qe, ye;
        if (null == (Ne = ee.adds) || Ne.forEach((ee => {
            let {
              rule: Ne,
              index: Me
            } = ee;
            try {
              if (Array.isArray(Me)) {
                const {
                  positions: ee,
                  index: qe
                } = VY(Me), ye = dY(Pe.cssRules, ee);
                null == ye || ye.insertRule(Ne, qe)
              } else {
                const ee = void 0 === Me ? void 0 : Math.min(Me, Pe.cssRules.length);
                null == Pe || Pe.insertRule(Ne, ee)
              }
            } catch (qe) {}
          })), null == (Me = ee.removes) || Me.forEach((ee => {
            let {
              index: Ne
            } = ee;
            try {
              if (Array.isArray(Ne)) {
                const {
                  positions: ee,
                  index: Me
                } = VY(Ne), qe = dY(Pe.cssRules, ee);
                null == qe || qe.deleteRule(Me || 0)
              } else null == Pe || Pe.deleteRule(Ne)
            } catch (Me) {}
          })), "string" === typeof ee.replace) try {
          null == (qe = Pe.replace) || qe.call(Pe, ee.replace)
        } catch (Ye) {}
        if ("string" === typeof ee.replaceSync) try {
          null == (ye = Pe.replaceSync) || ye.call(Pe, ee.replaceSync)
        } catch (Ye) {}
      }
      applyStyleDeclaration(ee, Pe) {
        if (ee.set) {
          const Ne = dY(Pe.rules, ee.index);
          (null == Ne ? void 0 : Ne.style) && Ne.style.setProperty(ee.set.property, ee.set.value, ee.set.priority)
        }
        if (ee.remove) {
          const Ne = dY(Pe.rules, ee.index);
          (null == Ne ? void 0 : Ne.style) && Ne.style.removeProperty(ee.remove.property)
        }
      }
      applyAdoptedStyleSheet(ee) {
        var Pe;
        const Ne = this.mirror.WU(ee.id);
        if (!Ne) return;
        null == (Pe = ee.styles) || Pe.forEach((ee => {
          var Pe;
          let Me = null,
            qe = null;
          if (XY(Ne) ? qe = (null == (Pe = Ne.ownerDocument) ? void 0 : Pe.defaultView) || null : "#document" === Ne.nodeName && (qe = Ne.defaultView), qe) try {
            Me = new qe.CSSStyleSheet, this.styleMirror.add(Me, ee.styleId), this.applyStyleSheetRule({
              source: kY.StyleSheetRule,
              adds: ee.rules
            }, Me)
          } catch (ye) {}
        }));
        let Me = 0;
        const qe = (ee, Pe) => {
          const Ne = Pe.map((ee => this.styleMirror.getStyle(ee))).filter((ee => null !== ee));
          XY(ee) ? ee.shadowRoot.adoptedStyleSheets = Ne : "#document" === ee.nodeName && (ee.adoptedStyleSheets = Ne), Ne.length !== Pe.length && Me < 10 && (setTimeout((() => qe(ee, Pe)), 0 + 100 * Me), Me++)
        };
        qe(Ne, ee.styleIds)
      }
      legacy_resolveMissingNode(ee, Pe, Ne, Me) {
        const {
          previousId: qe,
          nextId: ye
        } = Me, Ye = qe && ee[qe], te = ye && ee[ye];
        if (Ye) {
          const {
            node: Me,
            mutation: qe
          } = Ye;
          Pe.insertBefore(Me, Ne), delete ee[qe.node.id], delete this.legacy_missingNodeRetryMap[qe.node.id], (qe.previousId || qe.nextId) && this.legacy_resolveMissingNode(ee, Pe, Me, qe)
        }
        if (te) {
          const {
            node: Me,
            mutation: qe
          } = te;
          Pe.insertBefore(Me, Ne.nextSibling), delete ee[qe.node.id], delete this.legacy_missingNodeRetryMap[qe.node.id], (qe.previousId || qe.nextId) && this.legacy_resolveMissingNode(ee, Pe, Me, qe)
        }
      }
      moveAndHover(ee, Pe, Ne, Me, qe) {
        const ye = this.mirror.WU(Ne);
        if (!ye) return this.debugNodeNotFound(qe, Ne);
        const Ye = HY(ye, this.iframe),
          te = ee * Ye.absoluteScale + Ye.x,
          le = Pe * Ye.absoluteScale + Ye.y;
        this.mouse.style.left = `${te}px`, this.mouse.style.top = `${le}px`, Me || this.drawMouseTail({
          x: te,
          y: le
        }), this.hoverElements(ye)
      }
      drawMouseTail(ee) {
        if (!this.mouseTail) return;
        const {
          lineCap: Pe,
          lineWidth: Ne,
          strokeStyle: Me,
          duration: qe
        } = !0 === this.config.mouseTail ? Yl : Object.assign({}, Yl, this.config.mouseTail), ye = () => {
          if (!this.mouseTail) return;
          const ee = this.mouseTail.getContext("2d");
          ee && this.tailPositions.length && (ee.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ee.beginPath(), ee.lineWidth = Ne, ee.lineCap = Pe, ee.strokeStyle = Me, ee.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Pe => ee.lineTo(Pe.x, Pe.y))), ee.stroke())
        };
        this.tailPositions.push(ee), ye(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Pe => Pe !== ee)), ye()
        }), qe / this.speedService.state.context.timer.speed)
      }
      hoverElements(ee) {
        var Pe;
        null == (Pe = this.lastHoveredRootNode || this.iframe.contentDocument) || Pe.querySelectorAll(".\\:hover").forEach((ee => {
          ee.classList.remove(":hover")
        })), this.lastHoveredRootNode = ee.getRootNode();
        let Ne = ee;
        for (; Ne;) Ne.classList && Ne.classList.add(":hover"), Ne = Ne.parentElement
      }
      isUserInteraction(ee) {
        return ee.type === WY.IncrementalSnapshot && (ee.data.source > kY.Mutation && ee.data.source <= kY.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(AY.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ee, Pe) {
        this.warn(`Node with id '${Pe}' not found. `, ee)
      }
      warnCanvasMutationFailed(ee, Pe) {
        this.warn("Has error on canvas update", Pe, "canvas mutation:", ee)
      }
      debugNodeNotFound(ee, Pe) {
        this.debug(`Node with id '${Pe}' not found. `, ee)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          this.config.logger.warn(yl, ...Pe)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          this.config.logger.log(yl, ...Pe)
        }
      }
    }
    const {
      addCustomEvent: sl
    } = Wt, {
      freezePage: Ql
    } = Wt, {
      takeFullSnapshot: xl
    } = Wt
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);