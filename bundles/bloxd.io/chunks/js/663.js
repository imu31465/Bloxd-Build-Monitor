export const id = 663;
export const ids = [663];
export const modules = {
  57121: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Se
    });
    var le = je(69),
      Me = je(6786),
      ae = je(2052),
      Re = je(1315),
      ne = je.n(Re),
      Ye = je(1768),
      re = je(1412),
      oe = je(6770),
      Ke = je(6779),
      ie = je(6781),
      Ae = je(1515);

    function we(ee) {
      return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    oe.c.registerLanguage("javascript", Ke.c), oe.c.registerLanguage("typescript", ie.e);

    function fe(ee, Qe) {
      const je = we(ee).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Qe}" title="${je}" aria-label="${je}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Ne(ee, Qe) {
      const je = [],
        le = ee.toLowerCase(),
        Me = Qe.toLowerCase();
      let ae = 0;
      for (; ae < ee.length;) {
        const Re = le.indexOf(Me, ae);
        if (-1 === Re) {
          je.push(ee.slice(ae));
          break
        }
        Re > ae && je.push(ee.slice(ae, Re)), je.push((0, Ae.jsx)("mark", {
          className: "DocsHighlight",
          children: ee.slice(Re, Re + Qe.length)
        }, Re)), ae = Re + Qe.length
      }
      return je
    }
    var Pe = je(1676),
      me = je(1652),
      pe = je(40686),
      ce = je(40695);
    const ve = {
        clientOptions: {
          tabStep: "docsClientOptionsTab",
          tabText: "codeEditor:tutorialClientOptionsTab",
          pageStep: "docsClientOptions",
          pageText: "codeEditor:tutorialClientOptions"
        },
        apiReference: {
          tabStep: "docsApiReferenceTab",
          tabText: "codeEditor:tutorialApiReferenceTab",
          pageStep: "docsApiReference",
          pageText: "codeEditor:tutorialApiReference"
        },
        callbacks: {
          tabStep: "docsCallbacksTab",
          tabText: "codeEditor:tutorialCallbacksTab",
          pageStep: "docsCallbacks",
          pageText: "codeEditor:tutorialCallbacks"
        }
      },
      Se = (0, le.memo)((function(ee) {
        var Qe, je, Re, Ke, ie, Se, he;
        let {
          popOutDocs: Ge,
          hideDocs: Fe,
          tutorialEnabled: ge
        } = ee;
        const [te, Be] = (0, le.useState)(Me.b[0].id), ze = (0, le.useRef)(null), Le = (0, le.useRef)(null), [Te, Ue] = (0, le.useState)(""), [qe, Je] = (0, le.useState)(0), [We, Ce] = (0, le.useState)(null), [ye, Ie] = (0, le.useState)(!1), [He, se] = (0, le.useState)(160), be = (0, le.useRef)(!1), de = (0, le.useRef)(null), ke = (0, pe.j)("docsOverview"), [Oe, Xe] = (0, le.useState)(0), xe = Object.values(ve).some((ee => (null === ee || void 0 === ee ? void 0 : ee.tabStep) === ke));
        (0, le.useEffect)((() => {
          xe && Te.length > 0 && (Ue(""), Xe((ee => ee + 1)))
        }), [xe, Te]);
        const Ee = Te.length > 0,
          Ve = (0, le.useMemo)((() => function(ee) {
            if (!ee) return [];
            const Qe = ee.toLowerCase(),
              je = [];
            for (const le of Me.b) {
              const ee = le.content.toLowerCase();
              let Me = 0,
                ae = -1,
                Re = 0,
                ne = ee.indexOf(Qe, Re);
              for (; - 1 !== ne;) - 1 === ae && (ae = ne), Me++, Re = ne + Qe.length, ne = ee.indexOf(Qe, Re);
              if (0 === Me) continue;
              const Ye = Math.max(0, ae - 40),
                re = Math.min(le.content.length, ae + Qe.length + 40),
                oe = (Ye > 0 ? "..." : "") + le.content.slice(Ye, re).replace(/\n/g, " ") + (re < le.content.length ? "..." : "");
              je.push({
                doc: le,
                matchCount: Me,
                snippet: oe
              })
            }
            return je.sort(((ee, Qe) => Qe.matchCount - ee.matchCount)), je
          }(Te)), [Te]),
          ue = Ee ? null !== (Qe = null !== (je = null === (Re = Ve.find((ee => ee.doc.id === te))) || void 0 === Re ? void 0 : Re.doc) && void 0 !== je ? je : null === (Ke = Ve[0]) || void 0 === Ke ? void 0 : Ke.doc) && void 0 !== Qe ? Qe : null : null !== (ie = Me.b.find((ee => ee.id === te))) && void 0 !== ie ? ie : Me.b[0],
          {
            t: Ze
          } = (0, re.F)(),
          De = Ze("codeEditor:copySnippet"),
          eQ = (0, le.useMemo)((() => ue ? function(ee, Qe, je, le) {
            let Me = Qe;
            Me = Me.replace(/\r\n/g, "\n");
            const ae = [];
            Me = Me.replace(/```(\w*)\n([\s\S]*?)```/g, ((ee, Qe, le) => {
              const Me = ae.length;
              let Re = we(le);
              try {
                Re = oe.c.highlight(le.trimEnd(), {
                  language: Qe
                }).value
              } catch (ne) {
                console.warn("Could not highlight documentation code block", ne)
              }
              return ae.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Qe}"><code>${Re}</code></pre>${fe(je,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Me}\0`
            })), Me = Me.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Qe, le, Me) => {
              const Re = ae.length,
                ne = 2 === le.length ? Me.replace(/^ (.*) $/, "$1") : Me;
              let Ye = we(ne);
              try {
                "apiReference" !== ee && "callbacks" !== ee || (Ye = oe.c.highlight(ne.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (re) {
                console.warn("Could not highlight documentation snippet", re)
              }
              return ae.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Ye}</code>${fe(je,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Re}\0`
            })), Me = we(Me), Me = Me.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Me = Me.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Me = Me.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Me = Me.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Me = Me.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Me = Me.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ee, Qe, je) => je.startsWith("#") ? `<a class="DocsAnchor" data-id="${je}">${Qe}</a>` : `<a href="${je}" target="_blank" rel="noopener noreferrer">${Qe}</a>`)), Me = Me.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ee, Qe, je, le) => `<table class="DocsTable"><thead><tr>${Qe.split("|").slice(1,-1).map((ee=>`<th>${ee.trim()}</th>`)).join("")}</tr></thead><tbody>${le.trim().split("\n").map((ee=>`<tr>${ee.split("|").slice(1,-1).map((ee=>`<td>${ee.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Me = Me.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ee, Qe) => function(ee, Qe) {
              const je = "*" === Qe,
                le = [];
              for (const ne of ee.split("\n")) {
                const ee = ne.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ee && le.push({
                  indent: ee[1].replace(/\t/g, "  ").length,
                  content: ee[2]
                })
              }
              let Me = "";
              const ae = [],
                Re = je ? "ol" : "ul";
              for (const {
                  indent: ne,
                  content: Ye
                }
                of le) {
                for (; ae.length > 0 && ne < ae[ae.length - 1];) Me += `</${Re}></li>`, ae.pop();
                (0 === ae.length || ne > ae[ae.length - 1]) && (ae.length > 0 && (Me = Me.replace(/<\/li>$/, "")), Me += `<${Re} class="DocsList">`, ae.push(ne)), Me += `<li class="DocsListItem">${Ye}</li>`
              }
              for (; ae.length > 0;) Me += `</${Re}>`, ae.pop(), ae.length > 0 && (Me += "</li>");
              return Me
            }(ee, Qe))), Me = Me.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Re = 0; Re < ae.length; Re++) Me = Me.replace(`\0PLACEHOLDER_${Re}\0`, ae[Re]);
            if (le) {
              const ee = we(le).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Qe = new RegExp(ee, "gi");
              Me = Me.replace(/([^<>]+)(?=<|$)/g, (ee => ee.replace(Qe, (ee => `<mark class="DocsHighlight">${ee}</mark>`))))
            }
            return Me
          }(ue.id, ue.content, De, Ee ? Te : void 0) : ""), [ue, De, Ee, Te]);
        (0, le.useEffect)((() => {
          const ee = Le.current;
          if (!ee) return;
          const Qe = ee => {
            var Qe, je, le, Me, ae;
            const Re = null === (Qe = (je = ee.target).closest) || void 0 === Qe ? void 0 : Qe.call(je, ".DocsCopyButton");
            if (!Re) return;
            ee.preventDefault(), ee.stopPropagation();
            const ne = null !== (le = null === (Me = Re.parentElement) || void 0 === Me || null === (ae = Me.querySelector("code")) || void 0 === ae ? void 0 : ae.textContent) && void 0 !== le ? le : "";
            navigator.clipboard.writeText(ne.trimEnd()).then((() => {
              Re.classList.add("Copied"), setTimeout((() => {
                Re.classList.remove("Copied")
              }), 1500)
            })).catch((ee => {
              console.warn("Could not copy documentation code", ee)
            }))
          };
          return ee.addEventListener("click", Qe, !0), () => {
            ee.removeEventListener("click", Qe, !0)
          }
        }), []);
        const [QQ, jQ] = (0, le.useState)(0);
        (0, le.useEffect)((() => {
          if (!Ee || !Le.current) return void jQ(0);
          const ee = Le.current.querySelectorAll(".DocsHighlight").length;
          jQ(ee)
        }), [Ee, eQ]), (0, le.useEffect)((() => {
          if (null === We || !Le.current) return;
          Ce(null);
          const ee = Le.current.querySelectorAll(".DocsHighlight");
          if (0 === ee.length) return;
          const Qe = Math.min(We, ee.length - 1);
          Je(Qe), ee.forEach((ee => {
            ee.classList.remove("DocsHighlightActive")
          })), ee[Qe].classList.add("DocsHighlightActive"), ee[Qe].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [We, eQ]);
        const lQ = (0, le.useCallback)((ee => {
            if (!Le.current) return;
            const Qe = Le.current.querySelectorAll(".DocsHighlight");
            if (0 === Qe.length) return;
            const je = (qe + ee + Qe.length) % Qe.length;
            Je(je), Ce(je)
          }), [qe]),
          MQ = (0, le.useCallback)((ee => {
            var Qe;
            const je = null === (Qe = ve[ee]) || void 0 === Qe ? void 0 : Qe.tabStep;
            je && je === ke && (0, ce.h)(je), ee !== te ? (Ie(!0), Be(ee), Je(0), Le.current && (Le.current.scrollTop = 0), Ee && Ce(0)) : Ie(!ye)
          }), [Ee, te, ye, ke]),
          aQ = (0, le.useCallback)((ee => {
            var Qe;
            const je = Array.from((null === (Qe = Le.current) || void 0 === Qe ? void 0 : Qe.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Qe => {
              var je;
              return null === (je = Qe.textContent) || void 0 === je ? void 0 : je.includes(ee)
            }));
            je && je.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Le]),
          RQ = (0, le.useCallback)((ee => {
            var Qe, je;
            const le = null !== (Qe = null === (je = ze.current) || void 0 === je ? void 0 : je.clientWidth) && void 0 !== Qe ? Qe : window.innerWidth,
              Me = Math.max(120, le - 200);
            return Math.min(Math.max(ee, 120), Me)
          }), []),
          nQ = (0, le.useCallback)((() => {
            var ee;
            be.current && (be.current = !1, null === (ee = ze.current) || void 0 === ee || ee.classList.remove("DocsSidebarResizing"))
          }), []),
          YQ = (0, le.useCallback)((ee => {
            var Qe;
            ee.preventDefault(), be.current = !0, null === (Qe = ze.current) || void 0 === Qe || Qe.classList.add("DocsSidebarResizing")
          }), []);
        (0, le.useEffect)((() => {
          const ee = ze.current,
            Qe = ee => {
              if (!be.current || !ze.current) return;
              const Qe = ze.current.getBoundingClientRect().left;
              se(RQ(ee.clientX - Qe))
            };
          return window.addEventListener("mousemove", Qe), window.addEventListener("mouseup", nQ), () => {
            window.removeEventListener("mousemove", Qe), window.removeEventListener("mouseup", nQ), null === ee || void 0 === ee || ee.classList.remove("DocsSidebarResizing")
          }
        }), [RQ, nQ]);
        const rQ = (0, le.useCallback)((ee => {
          if (ee) {
            const [Qe, je] = ee.slice(1).split("-");
            je && (de.current = {
              docId: Qe,
              subsection: je
            }), Qe && MQ(Qe)
          }
        }), [MQ]);
        (0, le.useEffect)((() => {
          const ee = de.current;
          ee && te === ee.docId && (setTimeout((() => {
            aQ(ee.subsection)
          }), 0), de.current = null)
        })), (0, le.useEffect)((() => {
          if (!Le.current) return;
          Le.current.querySelectorAll("a.DocsAnchor").forEach((ee => {
            ee.addEventListener("click", (Qe => {
              Qe.preventDefault(), rQ(ee.dataset.id)
            }))
          }))
        }), [te, rQ]);
        const oQ = Object.values(ve).find((ee => (null === ee || void 0 === ee ? void 0 : ee.pageStep) === ke));
        return (0, Ae.jsx)(pe.i, {
          tutorial: "docsOverview",
          step: null !== (Se = null === oQ || void 0 === oQ ? void 0 : oQ.pageStep) && void 0 !== Se ? Se : "docsPanel",
          text: Ze(null !== (he = null === oQ || void 0 === oQ ? void 0 : oQ.pageText) && void 0 !== he ? he : "codeEditor:tutorialDocsPanel"),
          enabled: ge,
          placement: "left",
          onPrevious: oQ ? void 0 : Fe,
          children: (0, Ae.jsxs)("div", {
            className: "DocsPanel",
            ref: ze,
            children: [(0, Ae.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Ae.jsx)("span", {
                className: "DocsPanelTitle",
                children: Ze("general:docs")
              })
            }), (0, Ae.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Ae.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: He,
                  minWidth: He,
                  maxWidth: He
                },
                children: [(0, Ae.jsx)(ae.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ee => {
                    Ue(ee), Je(0), Ce(0)
                  }
                }, Oe), (0, Ae.jsx)("div", {
                  className: "DocsNavList",
                  children: Ee ? Ve.map((ee => (0, Ae.jsxs)("div", {
                    className: ne()("DocsNavItem", "SearchResult", {
                      Active: ee.doc.id === (null === ue || void 0 === ue ? void 0 : ue.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      MQ(ee.doc.id)
                    },
                    children: [(0, Ae.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ee.doc.title, (0, Ae.jsx)("span", {
                        className: "SearchResultCount",
                        children: ee.matchCount
                      })]
                    }), (0, Ae.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Ne(ee.snippet, Te)
                    })]
                  }, ee.doc.id))) : Me.b.map((ee => {
                    const Qe = (0, Ae.jsxs)("div", {
                        className: ne()("DocsNavItem", {
                          Active: ee.id === (null === ue || void 0 === ue ? void 0 : ue.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          MQ(ee.id)
                        },
                        children: [(0, Ae.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ee.title
                        }), ee.subsections && ee.id === (null === ue || void 0 === ue ? void 0 : ue.id) && ye && (0, Ae.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Ae.jsx)(Pe.e, {
                            name: "angle-down"
                          })
                        }), ee.subsections && (ee.id !== (null === ue || void 0 === ue ? void 0 : ue.id) || !ye) && (0, Ae.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Ae.jsx)(Pe.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      je = ve[ee.id];
                    return (0, Ae.jsxs)(le.Fragment, {
                      children: [je && (0, Ae.jsx)(pe.i, {
                        tutorial: "docsOverview",
                        step: je.tabStep,
                        text: Ze(je.tabText),
                        enabled: ge,
                        placement: "left",
                        waitForClick: !0,
                        children: Qe
                      }), !je && Qe, ye && ee.subsections && ee.id === (null === ue || void 0 === ue ? void 0 : ue.id) && ee.subsections.map((ee => (0, Ae.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          aQ(ee)
                        },
                        children: ee
                      }, ee)))]
                    }, ee.id)
                  }))
                }), (0, Ae.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Ae.jsx)(me.g, {
                    tooltipInner: Ze("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Ae.jsx)(Ye.i, {
                      className: "DocsSidebarButton",
                      onClick: Ge,
                      children: Ze("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Ae.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: YQ
              }), (0, Ae.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Ee && QQ > 0 && (0, Ae.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Ae.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [qe + 1, " / ", QQ]
                  }), (0, Ae.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lQ(-1)
                    },
                    children: "\u25b2"
                  }), (0, Ae.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lQ(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Ae.jsx)("div", {
                  className: "DocsContent",
                  ref: Le,
                  dangerouslySetInnerHTML: {
                    __html: eQ
                  }
                })]
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);