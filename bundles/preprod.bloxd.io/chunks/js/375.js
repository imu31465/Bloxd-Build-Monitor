export const id = 375;
export const ids = [375];
export const modules = {
  55223: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => je
    });
    var Me = Ne(64),
      qe = Ne(7775),
      ye = Ne(2327),
      Ye = Ne(1373),
      te = Ne.n(Ye),
      le = Ne(1974),
      se = Ne(1535),
      Qe = Ne(7755),
      xe = Ne(7807),
      Re = Ne(7767),
      Le = Ne(7773),
      me = Ne(1411);

    function he(ee) {
      return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function ue(ee) {
      const Pe = [];
      for (const ye of ee.split("\n")) {
        const ee = ye.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        ee && Pe.push({
          indent: ee[1].replace(/\t/g, "  ").length,
          marker: ee[2],
          content: ee[3]
        })
      }
      let Ne = "";
      const Me = [],
        qe = "-" !== Pe[0].marker ? "ol" : "ul";
      for (const {
          indent: ye,
          content: Ye
        }
        of Pe) {
        for (; Me.length > 0 && ye < Me[Me.length - 1];) Ne += `</${qe}></li>`, Me.pop();
        (0 === Me.length || ye > Me[Me.length - 1]) && (Me.length > 0 && (Ne = Ne.replace(/<\/li>$/, "")), Ne += `<${qe} class="DocsList">`, Me.push(ye)), Ne += `<li class="DocsListItem">${Ye}</li>`
      }
      for (; Me.length > 0;) Ne += `</${qe}>`, Me.pop(), Me.length > 0 && (Ne += "</li>");
      return Ne
    }
    Qe.b.registerLanguage("javascript", Re.c), Qe.b.registerLanguage("typescript", Le.b);

    function He(ee, Pe) {
      const Ne = he(ee).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Pe}" title="${Ne}" aria-label="${Ne}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Xe(ee, Pe) {
      const Ne = [],
        Me = ee.toLowerCase(),
        qe = Pe.toLowerCase();
      let ye = 0;
      for (; ye < ee.length;) {
        const Ye = Me.indexOf(qe, ye);
        if (-1 === Ye) {
          Ne.push(ee.slice(ye));
          break
        }
        Ye > ye && Ne.push(ee.slice(ye, Ye)), Ne.push((0, me.jsx)("mark", {
          className: "DocsHighlight",
          children: ee.slice(Ye, Ye + Pe.length)
        }, Ye)), ye = Ye + Pe.length
      }
      return Ne
    }
    var de = Ne(1874),
      Ve = Ne(1847),
      Fe = Ne(38633),
      Se = Ne(38635);
    const Ze = {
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
      je = (0, Me.memo)((function(ee) {
        var Pe, Ne, Ye, Re, Le, je, Ke;
        let {
          popOutDocs: ze,
          hideDocs: We,
          tutorialEnabled: ke
        } = ee;
        const [De, Je] = (0, Me.useState)(qe.c[0].id), ve = (0, Me.useRef)(null), pe = (0, Me.useRef)(null), [Ae, ne] = (0, Me.useState)(""), [Ue, we] = (0, Me.useState)(0), [Ee, Te] = (0, Me.useState)(null), [oe, ge] = (0, Me.useState)(!1), [Ge, re] = (0, Me.useState)(160), Be = (0, Me.useRef)(!1), Ce = (0, Me.useRef)(null), fe = (0, Fe.i)("docsOverview"), [Ie, ie] = (0, Me.useState)(0), Oe = Object.values(Ze).some((ee => (null === ee || void 0 === ee ? void 0 : ee.tabStep) === fe));
        (0, Me.useEffect)((() => {
          Oe && Ae.length > 0 && (ne(""), ie((ee => ee + 1)))
        }), [Oe, Ae]);
        const ce = Ae.length > 0,
          ae = (0, Me.useMemo)((() => function(ee) {
            if (!ee) return [];
            const Pe = ee.toLowerCase(),
              Ne = [];
            for (const Me of qe.c) {
              const ee = Me.content.toLowerCase();
              let qe = 0,
                ye = -1,
                Ye = 0,
                te = ee.indexOf(Pe, Ye);
              for (; - 1 !== te;) - 1 === ye && (ye = te), qe++, Ye = te + Pe.length, te = ee.indexOf(Pe, Ye);
              if (0 === qe) continue;
              const le = Math.max(0, ye - 40),
                se = Math.min(Me.content.length, ye + Pe.length + 40),
                Qe = (le > 0 ? "..." : "") + Me.content.slice(le, se).replace(/\n/g, " ") + (se < Me.content.length ? "..." : "");
              Ne.push({
                doc: Me,
                matchCount: qe,
                snippet: Qe
              })
            }
            return Ne.sort(((ee, Pe) => Pe.matchCount - ee.matchCount)), Ne
          }(Ae)), [Ae]),
          be = ce ? null !== (Pe = null !== (Ne = null === (Ye = ae.find((ee => ee.doc.id === De))) || void 0 === Ye ? void 0 : Ye.doc) && void 0 !== Ne ? Ne : null === (Re = ae[0]) || void 0 === Re ? void 0 : Re.doc) && void 0 !== Pe ? Pe : null : null !== (Le = qe.c.find((ee => ee.id === De))) && void 0 !== Le ? Le : qe.c[0],
          {
            t: eP
          } = (0, se.D)(),
          PP = eP("codeEditor:copySnippet"),
          NP = (0, Me.useMemo)((() => be ? function(ee, Pe, Ne, Me) {
            let qe = Pe;
            qe = qe.replace(/\r\n/g, "\n");
            const ye = [];
            qe = qe.replace(/```(\w*)\n([\s\S]*?)```/g, ((ee, Pe, Me) => {
              const qe = ye.length;
              let Ye = he(Me);
              try {
                Ye = Qe.b.highlight(Me.trimEnd(), {
                  language: Pe
                }).value
              } catch (te) {
                console.warn("Could not highlight documentation code block", te)
              }
              return ye.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Pe}"><code>${Ye}</code></pre>${He(Ne,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${qe}\0`
            })), qe = qe.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Pe, Me, qe) => {
              const Ye = ye.length,
                te = 2 === Me.length ? qe.replace(/^ (.*) $/, "$1") : qe;
              let le = he(te);
              try {
                "apiReference" !== ee && "callbacks" !== ee || (le = Qe.b.highlight(te.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (se) {
                console.warn("Could not highlight documentation snippet", se)
              }
              return ye.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${le}</code>${He(Ne,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Ye}\0`
            })), qe = he(qe), qe = qe.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), qe = qe.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), qe = qe.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), qe = qe.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), qe = qe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), qe = qe.replace(new RegExp(xe.d.source, "gm"), ((ee, Pe, Ne) => `<img class="DocsImage" src="${Ne}" alt="${Pe.replace(/"/g,"&quot;")}" loading="lazy">`)), qe = qe.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ee, Pe, Ne) => Ne.startsWith("#") ? `<a class="DocsAnchor" data-id="${Ne}">${Pe}</a>` : `<a href="${Ne}" target="_blank" rel="noopener noreferrer">${Pe}</a>`)), qe = qe.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ee, Pe, Ne, Me) => `<table class="DocsTable"><thead><tr>${Pe.split("|").slice(1,-1).map((ee=>`<th>${ee.trim()}</th>`)).join("")}</tr></thead><tbody>${Me.trim().split("\n").map((ee=>`<tr>${ee.split("|").slice(1,-1).map((ee=>`<td>${ee.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), qe = qe.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, ue), qe = qe.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Ye = 0; Ye < ye.length; Ye++) qe = qe.replace(`\0PLACEHOLDER_${Ye}\0`, ye[Ye]);
            if (Me) {
              const ee = he(Me).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Pe = new RegExp(ee, "gi");
              qe = qe.replace(/([^<>]+)(?=<|$)/g, (ee => ee.replace(Pe, (ee => `<mark class="DocsHighlight">${ee}</mark>`))))
            }
            return qe
          }(be.id, be.content, PP, ce ? Ae : void 0) : ""), [be, PP, ce, Ae]);
        (0, Me.useEffect)((() => {
          const ee = pe.current;
          if (!ee) return;
          const Pe = ee => {
            var Pe, Ne, Me, qe, ye;
            const Ye = null === (Pe = (Ne = ee.target).closest) || void 0 === Pe ? void 0 : Pe.call(Ne, ".DocsCopyButton");
            if (!Ye) return;
            ee.preventDefault(), ee.stopPropagation();
            const te = null !== (Me = null === (qe = Ye.parentElement) || void 0 === qe || null === (ye = qe.querySelector("code")) || void 0 === ye ? void 0 : ye.textContent) && void 0 !== Me ? Me : "";
            navigator.clipboard.writeText(te.trimEnd()).then((() => {
              Ye.classList.add("Copied"), setTimeout((() => {
                Ye.classList.remove("Copied")
              }), 1500)
            })).catch((ee => {
              console.warn("Could not copy documentation code", ee)
            }))
          };
          return ee.addEventListener("click", Pe, !0), () => {
            ee.removeEventListener("click", Pe, !0)
          }
        }), []);
        const [MP, qP] = (0, Me.useState)(0);
        (0, Me.useEffect)((() => {
          if (!ce || !pe.current) return void qP(0);
          const ee = pe.current.querySelectorAll(".DocsHighlight").length;
          qP(ee)
        }), [ce, NP]), (0, Me.useEffect)((() => {
          if (null === Ee || !pe.current) return;
          Te(null);
          const ee = pe.current.querySelectorAll(".DocsHighlight");
          if (0 === ee.length) return;
          const Pe = Math.min(Ee, ee.length - 1);
          we(Pe), ee.forEach((ee => {
            ee.classList.remove("DocsHighlightActive")
          })), ee[Pe].classList.add("DocsHighlightActive"), ee[Pe].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ee, NP]);
        const yP = (0, Me.useCallback)((ee => {
            if (!pe.current) return;
            const Pe = pe.current.querySelectorAll(".DocsHighlight");
            if (0 === Pe.length) return;
            const Ne = (Ue + ee + Pe.length) % Pe.length;
            we(Ne), Te(Ne)
          }), [Ue]),
          YP = (0, Me.useCallback)((ee => {
            var Pe;
            const Ne = null === (Pe = Ze[ee]) || void 0 === Pe ? void 0 : Pe.tabStep;
            Ne && Ne === fe && (0, Se.e)(Ne), ee !== De ? (ge(!0), Je(ee), we(0), pe.current && (pe.current.scrollTop = 0), ce && Te(0)) : ge(!oe)
          }), [ce, De, oe, fe]),
          tP = (0, Me.useCallback)((ee => {
            var Pe;
            const Ne = Array.from((null === (Pe = pe.current) || void 0 === Pe ? void 0 : Pe.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Pe => {
              var Ne;
              return null === (Ne = Pe.textContent) || void 0 === Ne ? void 0 : Ne.includes(ee)
            }));
            Ne && Ne.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [pe]),
          lP = (0, Me.useCallback)((ee => {
            var Pe, Ne;
            const Me = null !== (Pe = null === (Ne = ve.current) || void 0 === Ne ? void 0 : Ne.clientWidth) && void 0 !== Pe ? Pe : window.innerWidth,
              qe = Math.max(120, Me - 200);
            return Math.min(Math.max(ee, 120), qe)
          }), []),
          sP = (0, Me.useCallback)((() => {
            var ee;
            Be.current && (Be.current = !1, null === (ee = ve.current) || void 0 === ee || ee.classList.remove("DocsSidebarResizing"))
          }), []),
          QP = (0, Me.useCallback)((ee => {
            var Pe;
            ee.preventDefault(), Be.current = !0, null === (Pe = ve.current) || void 0 === Pe || Pe.classList.add("DocsSidebarResizing")
          }), []);
        (0, Me.useEffect)((() => {
          const ee = ve.current,
            Pe = ee => {
              if (!Be.current || !ve.current) return;
              const Pe = ve.current.getBoundingClientRect().left;
              re(lP(ee.clientX - Pe))
            };
          return window.addEventListener("mousemove", Pe), window.addEventListener("mouseup", sP), () => {
            window.removeEventListener("mousemove", Pe), window.removeEventListener("mouseup", sP), null === ee || void 0 === ee || ee.classList.remove("DocsSidebarResizing")
          }
        }), [lP, sP]);
        const xP = (0, Me.useCallback)((ee => {
          if (ee) {
            const [Pe, Ne] = ee.slice(1).split("-");
            Ne && (Ce.current = {
              docId: Pe,
              subsection: Ne
            }), Pe && YP(Pe)
          }
        }), [YP]);
        (0, Me.useEffect)((() => {
          const ee = Ce.current;
          ee && De === ee.docId && (setTimeout((() => {
            tP(ee.subsection)
          }), 0), Ce.current = null)
        })), (0, Me.useEffect)((() => {
          if (!pe.current) return;
          pe.current.querySelectorAll("a.DocsAnchor").forEach((ee => {
            ee.addEventListener("click", (Pe => {
              Pe.preventDefault(), xP(ee.dataset.id)
            }))
          }))
        }), [De, xP]);
        const RP = Object.values(Ze).find((ee => (null === ee || void 0 === ee ? void 0 : ee.pageStep) === fe));
        return (0, me.jsx)(Fe.e, {
          tutorial: "docsOverview",
          step: null !== (je = null === RP || void 0 === RP ? void 0 : RP.pageStep) && void 0 !== je ? je : "docsPanel",
          text: eP(null !== (Ke = null === RP || void 0 === RP ? void 0 : RP.pageText) && void 0 !== Ke ? Ke : "codeEditor:tutorialDocsPanel"),
          enabled: ke,
          placement: "left",
          onPrevious: RP ? void 0 : We,
          children: (0, me.jsxs)("div", {
            className: "DocsPanel",
            ref: ve,
            children: [(0, me.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, me.jsx)("span", {
                className: "DocsPanelTitle",
                children: eP("general:docs")
              })
            }), (0, me.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, me.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Ge,
                  minWidth: Ge,
                  maxWidth: Ge
                },
                children: [(0, me.jsx)(ye.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ee => {
                    ne(ee), we(0), Te(0)
                  }
                }, Ie), (0, me.jsx)("div", {
                  className: "DocsNavList",
                  children: ce ? ae.map((ee => (0, me.jsxs)("div", {
                    className: te()("DocsNavItem", "SearchResult", {
                      Active: ee.doc.id === (null === be || void 0 === be ? void 0 : be.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      YP(ee.doc.id)
                    },
                    children: [(0, me.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ee.doc.title, (0, me.jsx)("span", {
                        className: "SearchResultCount",
                        children: ee.matchCount
                      })]
                    }), (0, me.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Xe(ee.snippet, Ae)
                    })]
                  }, ee.doc.id))) : qe.c.map((ee => {
                    const Pe = (0, me.jsxs)("div", {
                        className: te()("DocsNavItem", {
                          Active: ee.id === (null === be || void 0 === be ? void 0 : be.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          YP(ee.id)
                        },
                        children: [(0, me.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ee.title
                        }), ee.subsections && ee.id === (null === be || void 0 === be ? void 0 : be.id) && oe && (0, me.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, me.jsx)(de.b, {
                            name: "angle-down"
                          })
                        }), ee.subsections && (ee.id !== (null === be || void 0 === be ? void 0 : be.id) || !oe) && (0, me.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, me.jsx)(de.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Ne = Ze[ee.id];
                    return (0, me.jsxs)(Me.Fragment, {
                      children: [Ne && (0, me.jsx)(Fe.e, {
                        tutorial: "docsOverview",
                        step: Ne.tabStep,
                        text: eP(Ne.tabText),
                        enabled: ke,
                        placement: "left",
                        waitForClick: !0,
                        children: Pe
                      }), !Ne && Pe, oe && ee.subsections && ee.id === (null === be || void 0 === be ? void 0 : be.id) && ee.subsections.map((ee => (0, me.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          tP(ee)
                        },
                        children: ee
                      }, ee)))]
                    }, ee.id)
                  }))
                }), (0, me.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, me.jsx)(Ve.i, {
                    tooltipInner: eP("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, me.jsx)(le.e, {
                      className: "DocsSidebarButton",
                      onClick: ze,
                      children: eP("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, me.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: QP
              }), (0, me.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ce && MP > 0 && (0, me.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, me.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Ue + 1, " / ", MP]
                  }), (0, me.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      yP(-1)
                    },
                    children: "\u25b2"
                  }), (0, me.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      yP(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, me.jsx)("div", {
                  className: "DocsContent",
                  ref: pe,
                  dangerouslySetInnerHTML: {
                    __html: NP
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