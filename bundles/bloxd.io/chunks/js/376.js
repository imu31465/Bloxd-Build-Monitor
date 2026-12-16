export const id = 376;
export const ids = [376];
export const modules = {
  56309: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => KI
    });
    var pI = iI(66),
      rI = iI(7788),
      mI = iI(2346),
      EI = iI(1427),
      gI = iI.n(EI),
      wI = iI(2008),
      MI = iI(1566),
      uI = iI(7764),
      xI = iI(7774),
      kI = iI(7783),
      eI = iI(1453);

    function PI(II) {
      return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    uI.d.registerLanguage("javascript", xI.d), uI.d.registerLanguage("typescript", kI.e);

    function DI(II, JI) {
      const iI = PI(II).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${JI}" title="${iI}" aria-label="${iI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function LI(II, JI) {
      const iI = [],
        pI = II.toLowerCase(),
        rI = JI.toLowerCase();
      let mI = 0;
      for (; mI < II.length;) {
        const EI = pI.indexOf(rI, mI);
        if (-1 === EI) {
          iI.push(II.slice(mI));
          break
        }
        EI > mI && iI.push(II.slice(mI, EI)), iI.push((0, eI.jsx)("mark", {
          className: "DocsHighlight",
          children: II.slice(EI, EI + JI.length)
        }, EI)), mI = EI + JI.length
      }
      return iI
    }
    var XI = iI(1908),
      HI = iI(1868),
      qI = iI(38574),
      hI = iI(38581);
    const ZI = {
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
      KI = (0, pI.memo)((function(II) {
        var JI, iI, EI, xI, kI, KI, yI;
        let {
          popOutDocs: cI,
          hideDocs: nI,
          tutorialEnabled: CI
        } = II;
        const [FI, NI] = (0, pI.useState)(rI.d[0].id), AI = (0, pI.useRef)(null), VI = (0, pI.useRef)(null), [bI, WI] = (0, pI.useState)(""), [GI, jI] = (0, pI.useState)(0), [oI, fI] = (0, pI.useState)(null), [sI, tI] = (0, pI.useState)(!1), [SI, TI] = (0, pI.useState)(160), dI = (0, pI.useRef)(!1), aI = (0, pI.useRef)(null), OI = (0, qI.o)("docsOverview"), [YI, RI] = (0, pI.useState)(0), QI = Object.values(ZI).some((II => (null === II || void 0 === II ? void 0 : II.tabStep) === OI));
        (0, pI.useEffect)((() => {
          QI && bI.length > 0 && (WI(""), RI((II => II + 1)))
        }), [QI, bI]);
        const UI = bI.length > 0,
          lI = (0, pI.useMemo)((() => function(II) {
            if (!II) return [];
            const JI = II.toLowerCase(),
              iI = [];
            for (const pI of rI.d) {
              const II = pI.content.toLowerCase();
              let rI = 0,
                mI = -1,
                EI = 0,
                gI = II.indexOf(JI, EI);
              for (; - 1 !== gI;) - 1 === mI && (mI = gI), rI++, EI = gI + JI.length, gI = II.indexOf(JI, EI);
              if (0 === rI) continue;
              const wI = Math.max(0, mI - 40),
                MI = Math.min(pI.content.length, mI + JI.length + 40),
                uI = (wI > 0 ? "..." : "") + pI.content.slice(wI, MI).replace(/\n/g, " ") + (MI < pI.content.length ? "..." : "");
              iI.push({
                doc: pI,
                matchCount: rI,
                snippet: uI
              })
            }
            return iI.sort(((II, JI) => JI.matchCount - II.matchCount)), iI
          }(bI)), [bI]),
          vI = UI ? null !== (JI = null !== (iI = null === (EI = lI.find((II => II.doc.id === FI))) || void 0 === EI ? void 0 : EI.doc) && void 0 !== iI ? iI : null === (xI = lI[0]) || void 0 === xI ? void 0 : xI.doc) && void 0 !== JI ? JI : null : null !== (kI = rI.d.find((II => II.id === FI))) && void 0 !== kI ? kI : rI.d[0],
          {
            t: zI
          } = (0, MI.D)(),
          BI = zI("codeEditor:copySnippet"),
          IJ = (0, pI.useMemo)((() => vI ? function(II, JI, iI, pI) {
            let rI = JI;
            rI = rI.replace(/\r\n/g, "\n");
            const mI = [];
            rI = rI.replace(/```(\w*)\n([\s\S]*?)```/g, ((II, JI, pI) => {
              const rI = mI.length;
              let EI = PI(pI);
              try {
                EI = uI.d.highlight(pI.trimEnd(), {
                  language: JI
                }).value
              } catch (gI) {
                console.warn("Could not highlight documentation code block", gI)
              }
              return mI.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${JI}"><code>${EI}</code></pre>${DI(iI,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${rI}\0`
            })), rI = rI.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((JI, pI, rI) => {
              const EI = mI.length,
                gI = 2 === pI.length ? rI.replace(/^ (.*) $/, "$1") : rI;
              let wI = PI(gI);
              try {
                "apiReference" !== II && "callbacks" !== II || (wI = uI.d.highlight(gI.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (MI) {
                console.warn("Could not highlight documentation snippet", MI)
              }
              return mI.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${wI}</code>${DI(iI,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${EI}\0`
            })), rI = PI(rI), rI = rI.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), rI = rI.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), rI = rI.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), rI = rI.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), rI = rI.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), rI = rI.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((II, JI, iI) => iI.startsWith("#") ? `<a class="DocsAnchor" data-id="${iI}">${JI}</a>` : `<a href="${iI}" target="_blank" rel="noopener noreferrer">${JI}</a>`)), rI = rI.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((II, JI, iI, pI) => `<table class="DocsTable"><thead><tr>${JI.split("|").slice(1,-1).map((II=>`<th>${II.trim()}</th>`)).join("")}</tr></thead><tbody>${pI.trim().split("\n").map((II=>`<tr>${II.split("|").slice(1,-1).map((II=>`<td>${II.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), rI = rI.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((II, JI) => function(II, JI) {
              const iI = "*" === JI,
                pI = [];
              for (const gI of II.split("\n")) {
                const II = gI.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                II && pI.push({
                  indent: II[1].replace(/\t/g, "  ").length,
                  content: II[2]
                })
              }
              let rI = "";
              const mI = [],
                EI = iI ? "ol" : "ul";
              for (const {
                  indent: gI,
                  content: wI
                }
                of pI) {
                for (; mI.length > 0 && gI < mI[mI.length - 1];) rI += `</${EI}></li>`, mI.pop();
                (0 === mI.length || gI > mI[mI.length - 1]) && (mI.length > 0 && (rI = rI.replace(/<\/li>$/, "")), rI += `<${EI} class="DocsList">`, mI.push(gI)), rI += `<li class="DocsListItem">${wI}</li>`
              }
              for (; mI.length > 0;) rI += `</${EI}>`, mI.pop(), mI.length > 0 && (rI += "</li>");
              return rI
            }(II, JI))), rI = rI.replace(/\n{2,}/g, "\n<br/>\n");
            for (let EI = 0; EI < mI.length; EI++) rI = rI.replace(`\0PLACEHOLDER_${EI}\0`, mI[EI]);
            if (pI) {
              const II = PI(pI).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                JI = new RegExp(II, "gi");
              rI = rI.replace(/([^<>]+)(?=<|$)/g, (II => II.replace(JI, (II => `<mark class="DocsHighlight">${II}</mark>`))))
            }
            return rI
          }(vI.id, vI.content, BI, UI ? bI : void 0) : ""), [vI, BI, UI, bI]);
        (0, pI.useEffect)((() => {
          const II = VI.current;
          if (!II) return;
          const JI = II => {
            var JI, iI, pI, rI, mI;
            const EI = null === (JI = (iI = II.target).closest) || void 0 === JI ? void 0 : JI.call(iI, ".DocsCopyButton");
            if (!EI) return;
            II.preventDefault(), II.stopPropagation();
            const gI = null !== (pI = null === (rI = EI.parentElement) || void 0 === rI || null === (mI = rI.querySelector("code")) || void 0 === mI ? void 0 : mI.textContent) && void 0 !== pI ? pI : "";
            navigator.clipboard.writeText(gI.trimEnd()).then((() => {
              EI.classList.add("Copied"), setTimeout((() => {
                EI.classList.remove("Copied")
              }), 1500)
            })).catch((II => {
              console.warn("Could not copy documentation code", II)
            }))
          };
          return II.addEventListener("click", JI, !0), () => {
            II.removeEventListener("click", JI, !0)
          }
        }), []);
        const [JJ, iJ] = (0, pI.useState)(0);
        (0, pI.useEffect)((() => {
          if (!UI || !VI.current) return void iJ(0);
          const II = VI.current.querySelectorAll(".DocsHighlight").length;
          iJ(II)
        }), [UI, IJ]), (0, pI.useEffect)((() => {
          if (null === oI || !VI.current) return;
          fI(null);
          const II = VI.current.querySelectorAll(".DocsHighlight");
          if (0 === II.length) return;
          const JI = Math.min(oI, II.length - 1);
          jI(JI), II.forEach((II => {
            II.classList.remove("DocsHighlightActive")
          })), II[JI].classList.add("DocsHighlightActive"), II[JI].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [oI, IJ]);
        const pJ = (0, pI.useCallback)((II => {
            if (!VI.current) return;
            const JI = VI.current.querySelectorAll(".DocsHighlight");
            if (0 === JI.length) return;
            const iI = (GI + II + JI.length) % JI.length;
            jI(iI), fI(iI)
          }), [GI]),
          rJ = (0, pI.useCallback)((II => {
            var JI;
            const iI = null === (JI = ZI[II]) || void 0 === JI ? void 0 : JI.tabStep;
            iI && iI === OI && (0, hI.c)(iI), II !== FI ? (tI(!0), NI(II), jI(0), VI.current && (VI.current.scrollTop = 0), UI && fI(0)) : tI(!sI)
          }), [UI, FI, sI, OI]),
          mJ = (0, pI.useCallback)((II => {
            var JI;
            const iI = Array.from((null === (JI = VI.current) || void 0 === JI ? void 0 : JI.querySelectorAll(".DocsH2, .DocsH3")) || []).find((JI => {
              var iI;
              return null === (iI = JI.textContent) || void 0 === iI ? void 0 : iI.includes(II)
            }));
            iI && iI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [VI]),
          EJ = (0, pI.useCallback)((II => {
            var JI, iI;
            const pI = null !== (JI = null === (iI = AI.current) || void 0 === iI ? void 0 : iI.clientWidth) && void 0 !== JI ? JI : window.innerWidth,
              rI = Math.max(120, pI - 200);
            return Math.min(Math.max(II, 120), rI)
          }), []),
          gJ = (0, pI.useCallback)((() => {
            var II;
            dI.current && (dI.current = !1, null === (II = AI.current) || void 0 === II || II.classList.remove("DocsSidebarResizing"))
          }), []),
          wJ = (0, pI.useCallback)((II => {
            var JI;
            II.preventDefault(), dI.current = !0, null === (JI = AI.current) || void 0 === JI || JI.classList.add("DocsSidebarResizing")
          }), []);
        (0, pI.useEffect)((() => {
          const II = AI.current,
            JI = II => {
              if (!dI.current || !AI.current) return;
              const JI = AI.current.getBoundingClientRect().left;
              TI(EJ(II.clientX - JI))
            };
          return window.addEventListener("mousemove", JI), window.addEventListener("mouseup", gJ), () => {
            window.removeEventListener("mousemove", JI), window.removeEventListener("mouseup", gJ), null === II || void 0 === II || II.classList.remove("DocsSidebarResizing")
          }
        }), [EJ, gJ]);
        const MJ = (0, pI.useCallback)((II => {
          if (II) {
            const [JI, iI] = II.slice(1).split("-");
            iI && (aI.current = {
              docId: JI,
              subsection: iI
            }), JI && rJ(JI)
          }
        }), [rJ]);
        (0, pI.useEffect)((() => {
          const II = aI.current;
          II && FI === II.docId && (setTimeout((() => {
            mJ(II.subsection)
          }), 0), aI.current = null)
        })), (0, pI.useEffect)((() => {
          if (!VI.current) return;
          VI.current.querySelectorAll("a.DocsAnchor").forEach((II => {
            II.addEventListener("click", (JI => {
              JI.preventDefault(), MJ(II.dataset.id)
            }))
          }))
        }), [FI, MJ]);
        const uJ = Object.values(ZI).find((II => (null === II || void 0 === II ? void 0 : II.pageStep) === OI));
        return (0, eI.jsx)(qI.l, {
          tutorial: "docsOverview",
          step: null !== (KI = null === uJ || void 0 === uJ ? void 0 : uJ.pageStep) && void 0 !== KI ? KI : "docsPanel",
          text: zI(null !== (yI = null === uJ || void 0 === uJ ? void 0 : uJ.pageText) && void 0 !== yI ? yI : "codeEditor:tutorialDocsPanel"),
          enabled: CI,
          placement: "left",
          onPrevious: uJ ? void 0 : nI,
          children: (0, eI.jsxs)("div", {
            className: "DocsPanel",
            ref: AI,
            children: [(0, eI.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, eI.jsx)("span", {
                className: "DocsPanelTitle",
                children: zI("general:docs")
              })
            }), (0, eI.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, eI.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: SI,
                  minWidth: SI,
                  maxWidth: SI
                },
                children: [(0, eI.jsx)(mI.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: II => {
                    WI(II), jI(0), fI(0)
                  }
                }, YI), (0, eI.jsx)("div", {
                  className: "DocsNavList",
                  children: UI ? lI.map((II => (0, eI.jsxs)("div", {
                    className: gI()("DocsNavItem", "SearchResult", {
                      Active: II.doc.id === (null === vI || void 0 === vI ? void 0 : vI.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      rJ(II.doc.id)
                    },
                    children: [(0, eI.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [II.doc.title, (0, eI.jsx)("span", {
                        className: "SearchResultCount",
                        children: II.matchCount
                      })]
                    }), (0, eI.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: LI(II.snippet, bI)
                    })]
                  }, II.doc.id))) : rI.d.map((II => {
                    const JI = (0, eI.jsxs)("div", {
                        className: gI()("DocsNavItem", {
                          Active: II.id === (null === vI || void 0 === vI ? void 0 : vI.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          rJ(II.id)
                        },
                        children: [(0, eI.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: II.title
                        }), II.subsections && II.id === (null === vI || void 0 === vI ? void 0 : vI.id) && sI && (0, eI.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, eI.jsx)(XI.d, {
                            name: "angle-down"
                          })
                        }), II.subsections && (II.id !== (null === vI || void 0 === vI ? void 0 : vI.id) || !sI) && (0, eI.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, eI.jsx)(XI.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      iI = ZI[II.id];
                    return (0, eI.jsxs)(pI.Fragment, {
                      children: [iI && (0, eI.jsx)(qI.l, {
                        tutorial: "docsOverview",
                        step: iI.tabStep,
                        text: zI(iI.tabText),
                        enabled: CI,
                        placement: "left",
                        waitForClick: !0,
                        children: JI
                      }), !iI && JI, sI && II.subsections && II.id === (null === vI || void 0 === vI ? void 0 : vI.id) && II.subsections.map((II => (0, eI.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          mJ(II)
                        },
                        children: II
                      }, II)))]
                    }, II.id)
                  }))
                }), (0, eI.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, eI.jsx)(HI.g, {
                    tooltipInner: zI("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, eI.jsx)(wI.g, {
                      className: "DocsSidebarButton",
                      onClick: cI,
                      children: zI("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, eI.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: wJ
              }), (0, eI.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [UI && JJ > 0 && (0, eI.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, eI.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [GI + 1, " / ", JJ]
                  }), (0, eI.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pJ(-1)
                    },
                    children: "\u25b2"
                  }), (0, eI.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pJ(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, eI.jsx)("div", {
                  className: "DocsContent",
                  ref: VI,
                  dangerouslySetInnerHTML: {
                    __html: IJ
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
for (const II in modules) Object.freeze(modules[II]);