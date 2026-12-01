export const id = 634;
export const ids = [634];
export const modules = {
  55139: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Ie
    });
    var Be = Pe(59),
      fe = Pe(5871),
      Ee = Pe(1951),
      Ne = Pe(1251),
      Qe = Pe.n(Ne),
      Fe = Pe(1702),
      ge = Pe(1355),
      Ue = Pe(5847),
      Ke = Pe(5856),
      ke = Pe(5864),
      ie = Pe(1456);

    function de(ee) {
      return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Ue.d.registerLanguage("javascript", Ke.b), Ue.d.registerLanguage("typescript", ke.c);

    function me(ee, Me) {
      const Pe = de(ee).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Me}" title="${Pe}" aria-label="${Pe}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Oe(ee, Me) {
      const Pe = [],
        Be = ee.toLowerCase(),
        fe = Me.toLowerCase();
      let Ee = 0;
      for (; Ee < ee.length;) {
        const Ne = Be.indexOf(fe, Ee);
        if (-1 === Ne) {
          Pe.push(ee.slice(Ee));
          break
        }
        Ne > Ee && Pe.push(ee.slice(Ee, Ne)), Pe.push((0, ie.jsx)("mark", {
          className: "DocsHighlight",
          children: ee.slice(Ne, Ne + Me.length)
        }, Ne)), Ee = Ne + Me.length
      }
      return Pe
    }
    var Re = Pe(1585),
      ue = Pe(1617),
      Ze = Pe(39368),
      Se = Pe(39374);
    const re = {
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
      Ie = (0, Be.memo)((function(ee) {
        var Me, Pe, Ne, Ke, ke, Ie, De;
        let {
          popOutDocs: be,
          hideDocs: ve,
          tutorialEnabled: ne
        } = ee;
        const [Ae, ae] = (0, Be.useState)(fe.b[0].id), oe = (0, Be.useRef)(null), we = (0, Be.useRef)(null), [Je, Xe] = (0, Be.useState)(""), [le, Ge] = (0, Be.useState)(0), [Ve, ye] = (0, Be.useState)(null), [Le, Ce] = (0, Be.useState)(!1), [We, Ye] = (0, Be.useState)(160), Te = (0, Be.useRef)(!1), xe = (0, Be.useRef)(null), He = (0, Ze.g)("docsOverview"), [qe, ze] = (0, Be.useState)(0), pe = Object.values(re).some((ee => (null === ee || void 0 === ee ? void 0 : ee.tabStep) === He));
        (0, Be.useEffect)((() => {
          pe && Je.length > 0 && (Xe(""), ze((ee => ee + 1)))
        }), [pe, Je]);
        const ce = Je.length > 0,
          je = (0, Be.useMemo)((() => function(ee) {
            if (!ee) return [];
            const Me = ee.toLowerCase(),
              Pe = [];
            for (const Be of fe.b) {
              const ee = Be.content.toLowerCase();
              let fe = 0,
                Ee = -1,
                Ne = 0,
                Qe = ee.indexOf(Me, Ne);
              for (; - 1 !== Qe;) - 1 === Ee && (Ee = Qe), fe++, Ne = Qe + Me.length, Qe = ee.indexOf(Me, Ne);
              if (0 === fe) continue;
              const Fe = Math.max(0, Ee - 40),
                ge = Math.min(Be.content.length, Ee + Me.length + 40),
                Ue = (Fe > 0 ? "..." : "") + Be.content.slice(Fe, ge).replace(/\n/g, " ") + (ge < Be.content.length ? "..." : "");
              Pe.push({
                doc: Be,
                matchCount: fe,
                snippet: Ue
              })
            }
            return Pe.sort(((ee, Me) => Me.matchCount - ee.matchCount)), Pe
          }(Je)), [Je]),
          se = ce ? null !== (Me = null !== (Pe = null === (Ne = je.find((ee => ee.doc.id === Ae))) || void 0 === Ne ? void 0 : Ne.doc) && void 0 !== Pe ? Pe : null === (Ke = je[0]) || void 0 === Ke ? void 0 : Ke.doc) && void 0 !== Me ? Me : null : null !== (ke = fe.b.find((ee => ee.id === Ae))) && void 0 !== ke ? ke : fe.b[0],
          {
            t: he
          } = (0, ge.A)(),
          te = he("codeEditor:copySnippet"),
          eM = (0, Be.useMemo)((() => se ? function(ee, Me, Pe, Be) {
            let fe = Me;
            fe = fe.replace(/\r\n/g, "\n");
            const Ee = [];
            fe = fe.replace(/```(\w*)\n([\s\S]*?)```/g, ((ee, Me, Be) => {
              const fe = Ee.length;
              let Ne = de(Be);
              try {
                Ne = Ue.d.highlight(Be.trimEnd(), {
                  language: Me
                }).value
              } catch (Qe) {
                console.warn("Could not highlight documentation code block", Qe)
              }
              return Ee.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Me}"><code>${Ne}</code></pre>${me(Pe,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${fe}\0`
            })), fe = fe.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Me, Be, fe) => {
              const Ne = Ee.length,
                Qe = 2 === Be.length ? fe.replace(/^ (.*) $/, "$1") : fe;
              let Fe = de(Qe);
              try {
                "apiReference" !== ee && "callbacks" !== ee || (Fe = Ue.d.highlight(Qe.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (ge) {
                console.warn("Could not highlight documentation snippet", ge)
              }
              return Ee.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Fe}</code>${me(Pe,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Ne}\0`
            })), fe = de(fe), fe = fe.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), fe = fe.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), fe = fe.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), fe = fe.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), fe = fe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), fe = fe.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ee, Me, Pe) => Pe.startsWith("#") ? `<a class="DocsAnchor" data-id="${Pe}">${Me}</a>` : `<a href="${Pe}" target="_blank" rel="noopener noreferrer">${Me}</a>`)), fe = fe.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ee, Me, Pe, Be) => `<table class="DocsTable"><thead><tr>${Me.split("|").slice(1,-1).map((ee=>`<th>${ee.trim()}</th>`)).join("")}</tr></thead><tbody>${Be.trim().split("\n").map((ee=>`<tr>${ee.split("|").slice(1,-1).map((ee=>`<td>${ee.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), fe = fe.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ee, Me) => function(ee, Me) {
              const Pe = "*" === Me,
                Be = [];
              for (const Qe of ee.split("\n")) {
                const ee = Qe.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ee && Be.push({
                  indent: ee[1].replace(/\t/g, "  ").length,
                  content: ee[2]
                })
              }
              let fe = "";
              const Ee = [],
                Ne = Pe ? "ol" : "ul";
              for (const {
                  indent: Qe,
                  content: Fe
                }
                of Be) {
                for (; Ee.length > 0 && Qe < Ee[Ee.length - 1];) fe += `</${Ne}></li>`, Ee.pop();
                (0 === Ee.length || Qe > Ee[Ee.length - 1]) && (Ee.length > 0 && (fe = fe.replace(/<\/li>$/, "")), fe += `<${Ne} class="DocsList">`, Ee.push(Qe)), fe += `<li class="DocsListItem">${Fe}</li>`
              }
              for (; Ee.length > 0;) fe += `</${Ne}>`, Ee.pop(), Ee.length > 0 && (fe += "</li>");
              return fe
            }(ee, Me))), fe = fe.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Ne = 0; Ne < Ee.length; Ne++) fe = fe.replace(`\0PLACEHOLDER_${Ne}\0`, Ee[Ne]);
            if (Be) {
              const ee = de(Be).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Me = new RegExp(ee, "gi");
              fe = fe.replace(/([^<>]+)(?=<|$)/g, (ee => ee.replace(Me, (ee => `<mark class="DocsHighlight">${ee}</mark>`))))
            }
            return fe
          }(se.id, se.content, te, ce ? Je : void 0) : ""), [se, te, ce, Je]);
        (0, Be.useEffect)((() => {
          const ee = we.current;
          if (!ee) return;
          const Me = ee => {
            var Me, Pe, Be, fe, Ee;
            const Ne = null === (Me = (Pe = ee.target).closest) || void 0 === Me ? void 0 : Me.call(Pe, ".DocsCopyButton");
            if (!Ne) return;
            ee.preventDefault(), ee.stopPropagation();
            const Qe = null !== (Be = null === (fe = Ne.parentElement) || void 0 === fe || null === (Ee = fe.querySelector("code")) || void 0 === Ee ? void 0 : Ee.textContent) && void 0 !== Be ? Be : "";
            navigator.clipboard.writeText(Qe.trimEnd()).then((() => {
              Ne.classList.add("Copied"), setTimeout((() => {
                Ne.classList.remove("Copied")
              }), 1500)
            })).catch((ee => {
              console.warn("Could not copy documentation code", ee)
            }))
          };
          return ee.addEventListener("click", Me, !0), () => {
            ee.removeEventListener("click", Me, !0)
          }
        }), []);
        const [MM, PM] = (0, Be.useState)(0);
        (0, Be.useEffect)((() => {
          if (!ce || !we.current) return void PM(0);
          const ee = we.current.querySelectorAll(".DocsHighlight").length;
          PM(ee)
        }), [ce, eM]), (0, Be.useEffect)((() => {
          if (null === Ve || !we.current) return;
          ye(null);
          const ee = we.current.querySelectorAll(".DocsHighlight");
          if (0 === ee.length) return;
          const Me = Math.min(Ve, ee.length - 1);
          Ge(Me), ee.forEach((ee => {
            ee.classList.remove("DocsHighlightActive")
          })), ee[Me].classList.add("DocsHighlightActive"), ee[Me].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ve, eM]);
        const BM = (0, Be.useCallback)((ee => {
            if (!we.current) return;
            const Me = we.current.querySelectorAll(".DocsHighlight");
            if (0 === Me.length) return;
            const Pe = (le + ee + Me.length) % Me.length;
            Ge(Pe), ye(Pe)
          }), [le]),
          fM = (0, Be.useCallback)((ee => {
            var Me;
            const Pe = null === (Me = re[ee]) || void 0 === Me ? void 0 : Me.tabStep;
            Pe && Pe === He && (0, Se.h)(Pe), ee !== Ae ? (Ce(!0), ae(ee), Ge(0), we.current && (we.current.scrollTop = 0), ce && ye(0)) : Ce(!Le)
          }), [ce, Ae, Le, He]),
          EM = (0, Be.useCallback)((ee => {
            var Me;
            const Pe = Array.from((null === (Me = we.current) || void 0 === Me ? void 0 : Me.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Me => {
              var Pe;
              return null === (Pe = Me.textContent) || void 0 === Pe ? void 0 : Pe.includes(ee)
            }));
            Pe && Pe.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [we]),
          NM = (0, Be.useCallback)((ee => {
            var Me, Pe;
            const Be = null !== (Me = null === (Pe = oe.current) || void 0 === Pe ? void 0 : Pe.clientWidth) && void 0 !== Me ? Me : window.innerWidth,
              fe = Math.max(120, Be - 200);
            return Math.min(Math.max(ee, 120), fe)
          }), []),
          QM = (0, Be.useCallback)((() => {
            var ee;
            Te.current && (Te.current = !1, null === (ee = oe.current) || void 0 === ee || ee.classList.remove("DocsSidebarResizing"))
          }), []),
          FM = (0, Be.useCallback)((ee => {
            var Me;
            ee.preventDefault(), Te.current = !0, null === (Me = oe.current) || void 0 === Me || Me.classList.add("DocsSidebarResizing")
          }), []);
        (0, Be.useEffect)((() => {
          const ee = oe.current,
            Me = ee => {
              if (!Te.current || !oe.current) return;
              const Me = oe.current.getBoundingClientRect().left;
              Ye(NM(ee.clientX - Me))
            };
          return window.addEventListener("mousemove", Me), window.addEventListener("mouseup", QM), () => {
            window.removeEventListener("mousemove", Me), window.removeEventListener("mouseup", QM), null === ee || void 0 === ee || ee.classList.remove("DocsSidebarResizing")
          }
        }), [NM, QM]);
        const gM = (0, Be.useCallback)((ee => {
          if (ee) {
            const [Me, Pe] = ee.slice(1).split("-");
            Pe && (xe.current = {
              docId: Me,
              subsection: Pe
            }), Me && fM(Me)
          }
        }), [fM]);
        (0, Be.useEffect)((() => {
          const ee = xe.current;
          ee && Ae === ee.docId && (setTimeout((() => {
            EM(ee.subsection)
          }), 0), xe.current = null)
        })), (0, Be.useEffect)((() => {
          if (!we.current) return;
          we.current.querySelectorAll("a.DocsAnchor").forEach((ee => {
            ee.addEventListener("click", (Me => {
              Me.preventDefault(), gM(ee.dataset.id)
            }))
          }))
        }), [Ae, gM]);
        const UM = Object.values(re).find((ee => (null === ee || void 0 === ee ? void 0 : ee.pageStep) === He));
        return (0, ie.jsx)(Ze.e, {
          tutorial: "docsOverview",
          step: null !== (Ie = null === UM || void 0 === UM ? void 0 : UM.pageStep) && void 0 !== Ie ? Ie : "docsPanel",
          text: he(null !== (De = null === UM || void 0 === UM ? void 0 : UM.pageText) && void 0 !== De ? De : "codeEditor:tutorialDocsPanel"),
          enabled: ne,
          placement: "left",
          onPrevious: UM ? void 0 : ve,
          children: (0, ie.jsxs)("div", {
            className: "DocsPanel",
            ref: oe,
            children: [(0, ie.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, ie.jsx)("span", {
                className: "DocsPanelTitle",
                children: he("general:docs")
              })
            }), (0, ie.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, ie.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: We,
                  minWidth: We,
                  maxWidth: We
                },
                children: [(0, ie.jsx)(Ee.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ee => {
                    Xe(ee), Ge(0), ye(0)
                  }
                }, qe), (0, ie.jsx)("div", {
                  className: "DocsNavList",
                  children: ce ? je.map((ee => (0, ie.jsxs)("div", {
                    className: Qe()("DocsNavItem", "SearchResult", {
                      Active: ee.doc.id === (null === se || void 0 === se ? void 0 : se.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      fM(ee.doc.id)
                    },
                    children: [(0, ie.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ee.doc.title, (0, ie.jsx)("span", {
                        className: "SearchResultCount",
                        children: ee.matchCount
                      })]
                    }), (0, ie.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Oe(ee.snippet, Je)
                    })]
                  }, ee.doc.id))) : fe.b.map((ee => {
                    const Me = (0, ie.jsxs)("div", {
                        className: Qe()("DocsNavItem", {
                          Active: ee.id === (null === se || void 0 === se ? void 0 : se.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          fM(ee.id)
                        },
                        children: [(0, ie.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ee.title
                        }), ee.subsections && ee.id === (null === se || void 0 === se ? void 0 : se.id) && Le && (0, ie.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ie.jsx)(Re.c, {
                            name: "angle-down"
                          })
                        }), ee.subsections && (ee.id !== (null === se || void 0 === se ? void 0 : se.id) || !Le) && (0, ie.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ie.jsx)(Re.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Pe = re[ee.id];
                    return (0, ie.jsxs)(Be.Fragment, {
                      children: [Pe && (0, ie.jsx)(Ze.e, {
                        tutorial: "docsOverview",
                        step: Pe.tabStep,
                        text: he(Pe.tabText),
                        enabled: ne,
                        placement: "left",
                        waitForClick: !0,
                        children: Me
                      }), !Pe && Me, Le && ee.subsections && ee.id === (null === se || void 0 === se ? void 0 : se.id) && ee.subsections.map((ee => (0, ie.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          EM(ee)
                        },
                        children: ee
                      }, ee)))]
                    }, ee.id)
                  }))
                }), (0, ie.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, ie.jsx)(ue.g, {
                    tooltipInner: he("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, ie.jsx)(Fe.h, {
                      className: "DocsSidebarButton",
                      onClick: be,
                      children: he("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, ie.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: FM
              }), (0, ie.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ce && MM > 0 && (0, ie.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, ie.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [le + 1, " / ", MM]
                  }), (0, ie.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      BM(-1)
                    },
                    children: "\u25b2"
                  }), (0, ie.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      BM(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, ie.jsx)("div", {
                  className: "DocsContent",
                  ref: we,
                  dangerouslySetInnerHTML: {
                    __html: eM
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