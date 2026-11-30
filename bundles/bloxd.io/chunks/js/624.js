export const id = 624;
export const ids = [624];
export const modules = {
  54331: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => nC
    });
    var oC = lC(81),
      aC = lC(5878),
      PC = lC(1929),
      AC = lC(1214),
      KC = lC.n(AC),
      LC = lC(1700),
      vC = lC(1312),
      bC = lC(5845),
      cC = lC(5862),
      hC = lC(5865),
      kC = lC(1431);

    function QC(CC) {
      return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    bC.d.registerLanguage("javascript", cC.d), bC.d.registerLanguage("typescript", hC.d);

    function rC(CC, DC) {
      const lC = QC(CC).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${DC}" title="${lC}" aria-label="${lC}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function yC(CC, DC) {
      const lC = [],
        oC = CC.toLowerCase(),
        aC = DC.toLowerCase();
      let PC = 0;
      for (; PC < CC.length;) {
        const AC = oC.indexOf(aC, PC);
        if (-1 === AC) {
          lC.push(CC.slice(PC));
          break
        }
        AC > PC && lC.push(CC.slice(PC, AC)), lC.push((0, kC.jsx)("mark", {
          className: "DocsHighlight",
          children: CC.slice(AC, AC + DC.length)
        }, AC)), PC = AC + DC.length
      }
      return lC
    }
    var iC = lC(1581),
      XC = lC(1621),
      RC = lC(38939),
      EC = lC(38943);
    const xC = {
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
      nC = (0, oC.memo)((function(CC) {
        var DC, lC, AC, cC, hC, nC, wC;
        let {
          popOutDocs: uC,
          hideDocs: jC,
          tutorialEnabled: SC
        } = CC;
        const [BC, sC] = (0, oC.useState)(aC.d[0].id), ZC = (0, oC.useRef)(null), UC = (0, oC.useRef)(null), [TC, dC] = (0, oC.useState)(""), [MC, IC] = (0, oC.useState)(0), [eC, qC] = (0, oC.useState)(null), [tC, FC] = (0, oC.useState)(!1), [JC, OC] = (0, oC.useState)(160), VC = (0, oC.useRef)(!1), HC = (0, oC.useRef)(null), WC = (0, RC.k)("docsOverview"), [mC, fC] = (0, oC.useState)(0), GC = Object.values(xC).some((CC => (null === CC || void 0 === CC ? void 0 : CC.tabStep) === WC));
        (0, oC.useEffect)((() => {
          GC && TC.length > 0 && (dC(""), fC((CC => CC + 1)))
        }), [GC, TC]);
        const gC = TC.length > 0,
          zC = (0, oC.useMemo)((() => function(CC) {
            if (!CC) return [];
            const DC = CC.toLowerCase(),
              lC = [];
            for (const oC of aC.d) {
              const CC = oC.content.toLowerCase();
              let aC = 0,
                PC = -1,
                AC = 0,
                KC = CC.indexOf(DC, AC);
              for (; - 1 !== KC;) - 1 === PC && (PC = KC), aC++, AC = KC + DC.length, KC = CC.indexOf(DC, AC);
              if (0 === aC) continue;
              const LC = Math.max(0, PC - 40),
                vC = Math.min(oC.content.length, PC + DC.length + 40),
                bC = (LC > 0 ? "..." : "") + oC.content.slice(LC, vC).replace(/\n/g, " ") + (vC < oC.content.length ? "..." : "");
              lC.push({
                doc: oC,
                matchCount: aC,
                snippet: bC
              })
            }
            return lC.sort(((CC, DC) => DC.matchCount - CC.matchCount)), lC
          }(TC)), [TC]),
          YC = gC ? null !== (DC = null !== (lC = null === (AC = zC.find((CC => CC.doc.id === BC))) || void 0 === AC ? void 0 : AC.doc) && void 0 !== lC ? lC : null === (cC = zC[0]) || void 0 === cC ? void 0 : cC.doc) && void 0 !== DC ? DC : null : null !== (hC = aC.d.find((CC => CC.id === BC))) && void 0 !== hC ? hC : aC.d[0],
          {
            t: NC
          } = (0, vC.E)(),
          pC = NC("codeEditor:copySnippet"),
          CD = (0, oC.useMemo)((() => YC ? function(CC, DC, lC, oC) {
            let aC = DC;
            aC = aC.replace(/\r\n/g, "\n");
            const PC = [];
            aC = aC.replace(/```(\w*)\n([\s\S]*?)```/g, ((CC, DC, oC) => {
              const aC = PC.length;
              let AC = QC(oC);
              try {
                AC = bC.d.highlight(oC.trimEnd(), {
                  language: DC
                }).value
              } catch (KC) {
                console.warn("Could not highlight documentation code block", KC)
              }
              return PC.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${DC}"><code>${AC}</code></pre>${rC(lC,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${aC}\0`
            })), aC = aC.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((DC, oC, aC) => {
              const AC = PC.length,
                KC = 2 === oC.length ? aC.replace(/^ (.*) $/, "$1") : aC;
              let LC = QC(KC);
              try {
                "apiReference" !== CC && "callbacks" !== CC || (LC = bC.d.highlight(KC.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (vC) {
                console.warn("Could not highlight documentation snippet", vC)
              }
              return PC.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${LC}</code>${rC(lC,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${AC}\0`
            })), aC = QC(aC), aC = aC.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), aC = aC.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), aC = aC.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), aC = aC.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), aC = aC.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), aC = aC.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((CC, DC, lC) => lC.startsWith("#") ? `<a class="DocsAnchor" data-id="${lC}">${DC}</a>` : `<a href="${lC}" target="_blank" rel="noopener noreferrer">${DC}</a>`)), aC = aC.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((CC, DC, lC, oC) => `<table class="DocsTable"><thead><tr>${DC.split("|").slice(1,-1).map((CC=>`<th>${CC.trim()}</th>`)).join("")}</tr></thead><tbody>${oC.trim().split("\n").map((CC=>`<tr>${CC.split("|").slice(1,-1).map((CC=>`<td>${CC.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), aC = aC.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((CC, DC) => function(CC, DC) {
              const lC = "*" === DC,
                oC = [];
              for (const KC of CC.split("\n")) {
                const CC = KC.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                CC && oC.push({
                  indent: CC[1].replace(/\t/g, "  ").length,
                  content: CC[2]
                })
              }
              let aC = "";
              const PC = [],
                AC = lC ? "ol" : "ul";
              for (const {
                  indent: KC,
                  content: LC
                }
                of oC) {
                for (; PC.length > 0 && KC < PC[PC.length - 1];) aC += `</${AC}></li>`, PC.pop();
                (0 === PC.length || KC > PC[PC.length - 1]) && (PC.length > 0 && (aC = aC.replace(/<\/li>$/, "")), aC += `<${AC} class="DocsList">`, PC.push(KC)), aC += `<li class="DocsListItem">${LC}</li>`
              }
              for (; PC.length > 0;) aC += `</${AC}>`, PC.pop(), PC.length > 0 && (aC += "</li>");
              return aC
            }(CC, DC))), aC = aC.replace(/\n{2,}/g, "\n<br/>\n");
            for (let AC = 0; AC < PC.length; AC++) aC = aC.replace(`\0PLACEHOLDER_${AC}\0`, PC[AC]);
            if (oC) {
              const CC = QC(oC).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                DC = new RegExp(CC, "gi");
              aC = aC.replace(/([^<>]+)(?=<|$)/g, (CC => CC.replace(DC, (CC => `<mark class="DocsHighlight">${CC}</mark>`))))
            }
            return aC
          }(YC.id, YC.content, pC, gC ? TC : void 0) : ""), [YC, pC, gC, TC]);
        (0, oC.useEffect)((() => {
          const CC = UC.current;
          if (!CC) return;
          const DC = CC => {
            var DC, lC, oC, aC, PC;
            const AC = null === (DC = (lC = CC.target).closest) || void 0 === DC ? void 0 : DC.call(lC, ".DocsCopyButton");
            if (!AC) return;
            CC.preventDefault(), CC.stopPropagation();
            const KC = null !== (oC = null === (aC = AC.parentElement) || void 0 === aC || null === (PC = aC.querySelector("code")) || void 0 === PC ? void 0 : PC.textContent) && void 0 !== oC ? oC : "";
            navigator.clipboard.writeText(KC.trimEnd()).then((() => {
              AC.classList.add("Copied"), setTimeout((() => {
                AC.classList.remove("Copied")
              }), 1500)
            })).catch((CC => {
              console.warn("Could not copy documentation code", CC)
            }))
          };
          return CC.addEventListener("click", DC, !0), () => {
            CC.removeEventListener("click", DC, !0)
          }
        }), []);
        const [DD, lD] = (0, oC.useState)(0);
        (0, oC.useEffect)((() => {
          if (!gC || !UC.current) return void lD(0);
          const CC = UC.current.querySelectorAll(".DocsHighlight").length;
          lD(CC)
        }), [gC, CD]), (0, oC.useEffect)((() => {
          if (null === eC || !UC.current) return;
          qC(null);
          const CC = UC.current.querySelectorAll(".DocsHighlight");
          if (0 === CC.length) return;
          const DC = Math.min(eC, CC.length - 1);
          IC(DC), CC.forEach((CC => {
            CC.classList.remove("DocsHighlightActive")
          })), CC[DC].classList.add("DocsHighlightActive"), CC[DC].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [eC, CD]);
        const oD = (0, oC.useCallback)((CC => {
            if (!UC.current) return;
            const DC = UC.current.querySelectorAll(".DocsHighlight");
            if (0 === DC.length) return;
            const lC = (MC + CC + DC.length) % DC.length;
            IC(lC), qC(lC)
          }), [MC]),
          aD = (0, oC.useCallback)((CC => {
            var DC;
            const lC = null === (DC = xC[CC]) || void 0 === DC ? void 0 : DC.tabStep;
            lC && lC === WC && (0, EC.d)(lC), CC !== BC ? (FC(!0), sC(CC), IC(0), UC.current && (UC.current.scrollTop = 0), gC && qC(0)) : FC(!tC)
          }), [gC, BC, tC, WC]),
          PD = (0, oC.useCallback)((CC => {
            var DC;
            const lC = Array.from((null === (DC = UC.current) || void 0 === DC ? void 0 : DC.querySelectorAll(".DocsH2, .DocsH3")) || []).find((DC => {
              var lC;
              return null === (lC = DC.textContent) || void 0 === lC ? void 0 : lC.includes(CC)
            }));
            lC && lC.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [UC]),
          AD = (0, oC.useCallback)((CC => {
            var DC, lC;
            const oC = null !== (DC = null === (lC = ZC.current) || void 0 === lC ? void 0 : lC.clientWidth) && void 0 !== DC ? DC : window.innerWidth,
              aC = Math.max(120, oC - 200);
            return Math.min(Math.max(CC, 120), aC)
          }), []),
          KD = (0, oC.useCallback)((() => {
            var CC;
            VC.current && (VC.current = !1, null === (CC = ZC.current) || void 0 === CC || CC.classList.remove("DocsSidebarResizing"))
          }), []),
          LD = (0, oC.useCallback)((CC => {
            var DC;
            CC.preventDefault(), VC.current = !0, null === (DC = ZC.current) || void 0 === DC || DC.classList.add("DocsSidebarResizing")
          }), []);
        (0, oC.useEffect)((() => {
          const CC = ZC.current,
            DC = CC => {
              if (!VC.current || !ZC.current) return;
              const DC = ZC.current.getBoundingClientRect().left;
              OC(AD(CC.clientX - DC))
            };
          return window.addEventListener("mousemove", DC), window.addEventListener("mouseup", KD), () => {
            window.removeEventListener("mousemove", DC), window.removeEventListener("mouseup", KD), null === CC || void 0 === CC || CC.classList.remove("DocsSidebarResizing")
          }
        }), [AD, KD]);
        const vD = (0, oC.useCallback)((CC => {
          if (CC) {
            const [DC, lC] = CC.slice(1).split("-");
            lC && (HC.current = {
              docId: DC,
              subsection: lC
            }), DC && aD(DC)
          }
        }), [aD]);
        (0, oC.useEffect)((() => {
          const CC = HC.current;
          CC && BC === CC.docId && (setTimeout((() => {
            PD(CC.subsection)
          }), 0), HC.current = null)
        })), (0, oC.useEffect)((() => {
          if (!UC.current) return;
          UC.current.querySelectorAll("a.DocsAnchor").forEach((CC => {
            CC.addEventListener("click", (DC => {
              DC.preventDefault(), vD(CC.dataset.id)
            }))
          }))
        }), [BC, vD]);
        const bD = Object.values(xC).find((CC => (null === CC || void 0 === CC ? void 0 : CC.pageStep) === WC));
        return (0, kC.jsx)(RC.i, {
          tutorial: "docsOverview",
          step: null !== (nC = null === bD || void 0 === bD ? void 0 : bD.pageStep) && void 0 !== nC ? nC : "docsPanel",
          text: NC(null !== (wC = null === bD || void 0 === bD ? void 0 : bD.pageText) && void 0 !== wC ? wC : "codeEditor:tutorialDocsPanel"),
          enabled: SC,
          placement: "left",
          onPrevious: bD ? void 0 : jC,
          children: (0, kC.jsxs)("div", {
            className: "DocsPanel",
            ref: ZC,
            children: [(0, kC.jsxs)("div", {
              className: "DocsSidebar",
              style: {
                width: JC,
                minWidth: JC,
                maxWidth: JC
              },
              children: [(0, kC.jsx)(PC.c, {
                className: "DocsSearch",
                placeholderText: "\ud83d\udd0e Search docs...",
                onValueChange: CC => {
                  dC(CC), IC(0), qC(0)
                }
              }, mC), (0, kC.jsx)("div", {
                className: "DocsNavList",
                children: gC ? zC.map((CC => (0, kC.jsxs)("div", {
                  className: KC()("DocsNavItem", "SearchResult", {
                    Active: CC.doc.id === (null === YC || void 0 === YC ? void 0 : YC.id)
                  }),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    aD(CC.doc.id)
                  },
                  children: [(0, kC.jsxs)("div", {
                    className: "SearchResultTitle",
                    children: [CC.doc.title, (0, kC.jsx)("span", {
                      className: "SearchResultCount",
                      children: CC.matchCount
                    })]
                  }), (0, kC.jsx)("div", {
                    className: "SearchResultSnippet",
                    children: yC(CC.snippet, TC)
                  })]
                }, CC.doc.id))) : aC.d.map((CC => {
                  const DC = (0, kC.jsxs)("div", {
                      className: KC()("DocsNavItem", {
                        Active: CC.id === (null === YC || void 0 === YC ? void 0 : YC.id)
                      }),
                      "data-pad-focusable": !0,
                      onClick: () => {
                        aD(CC.id)
                      },
                      children: [(0, kC.jsx)("span", {
                        className: "DocsNavItemTitle",
                        children: CC.title
                      }), CC.subsections && CC.id === (null === YC || void 0 === YC ? void 0 : YC.id) && tC && (0, kC.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, kC.jsx)(iC.b, {
                          name: "angle-down"
                        })
                      }), CC.subsections && (CC.id !== (null === YC || void 0 === YC ? void 0 : YC.id) || !tC) && (0, kC.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, kC.jsx)(iC.b, {
                          name: "angle-up"
                        })
                      })]
                    }),
                    lC = xC[CC.id];
                  return (0, kC.jsxs)(oC.Fragment, {
                    children: [lC && (0, kC.jsx)(RC.i, {
                      tutorial: "docsOverview",
                      step: lC.tabStep,
                      text: NC(lC.tabText),
                      enabled: SC,
                      placement: "left",
                      waitForClick: !0,
                      children: DC
                    }), !lC && DC, tC && CC.subsections && CC.id === (null === YC || void 0 === YC ? void 0 : YC.id) && CC.subsections.map((CC => (0, kC.jsx)("div", {
                      className: "DocsNavItem DocsSubsection",
                      "data-pad-focusable": !0,
                      onClick: () => {
                        PD(CC)
                      },
                      children: CC
                    }, CC)))]
                  }, CC.id)
                }))
              }), (0, kC.jsx)("div", {
                className: "DocsSidebarButtonContainer",
                children: (0, kC.jsx)(XC.f, {
                  tooltipInner: NC("codeEditor:popOutDocsTooltip"),
                  placement: "top",
                  children: (0, kC.jsx)(LC.f, {
                    className: "DocsSidebarButton",
                    onClick: uC,
                    children: NC("codeEditor:popOutDocs")
                  })
                })
              })]
            }), (0, kC.jsx)("div", {
              className: "DocsSidebarResizeHandle",
              onMouseDown: LD
            }), (0, kC.jsxs)("div", {
              className: "DocsContentWrapper",
              children: [gC && DD > 0 && (0, kC.jsxs)("div", {
                className: "DocsMatchNav",
                children: [(0, kC.jsxs)("span", {
                  className: "DocsMatchNavLabel",
                  children: [MC + 1, " / ", DD]
                }), (0, kC.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    oD(-1)
                  },
                  children: "\u25b2"
                }), (0, kC.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    oD(1)
                  },
                  children: "\u25bc"
                })]
              }), (0, kC.jsx)("div", {
                className: "DocsContent",
                ref: UC,
                dangerouslySetInnerHTML: {
                  __html: CD
                }
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);