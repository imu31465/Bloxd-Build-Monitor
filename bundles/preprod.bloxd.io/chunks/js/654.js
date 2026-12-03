export const id = 654;
export const ids = [654];
export const modules = {
  56200: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => SI
    });
    var WI = sI(73),
      QI = sI(6375),
      TI = sI(2129),
      eI = sI(1368),
      gI = sI.n(eI),
      MI = sI(1829),
      OI = sI(1468),
      lI = sI(6350),
      AI = sI(6362),
      cI = sI(6370),
      zI = sI(1575);

    function JI(II) {
      return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    lI.e.registerLanguage("javascript", AI.d), lI.e.registerLanguage("typescript", cI.d);

    function qI(II, RI) {
      const sI = JI(II).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${RI}" title="${sI}" aria-label="${sI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function XI(II, RI) {
      const sI = [],
        WI = II.toLowerCase(),
        QI = RI.toLowerCase();
      let TI = 0;
      for (; TI < II.length;) {
        const eI = WI.indexOf(QI, TI);
        if (-1 === eI) {
          sI.push(II.slice(TI));
          break
        }
        eI > TI && sI.push(II.slice(TI, eI)), sI.push((0, zI.jsx)("mark", {
          className: "DocsHighlight",
          children: II.slice(eI, eI + RI.length)
        }, eI)), TI = eI + RI.length
      }
      return sI
    }
    var wI = sI(1747),
      EI = sI(1714),
      kI = sI(40040),
      bI = sI(40043);
    const xI = {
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
      SI = (0, WI.memo)((function(II) {
        var RI, sI, eI, AI, cI, SI, HI;
        let {
          popOutDocs: pI,
          hideDocs: vI,
          tutorialEnabled: KI
        } = II;
        const [rI, dI] = (0, WI.useState)(QI.e[0].id), jI = (0, WI.useRef)(null), nI = (0, WI.useRef)(null), [ZI, LI] = (0, WI.useState)(""), [CI, FI] = (0, WI.useState)(0), [iI, mI] = (0, WI.useState)(null), [VI, DI] = (0, WI.useState)(!1), [BI, tI] = (0, WI.useState)(160), fI = (0, WI.useRef)(!1), YI = (0, WI.useRef)(null), UI = (0, kI.j)("docsOverview"), [GI, uI] = (0, WI.useState)(0), NI = Object.values(xI).some((II => (null === II || void 0 === II ? void 0 : II.tabStep) === UI));
        (0, WI.useEffect)((() => {
          NI && ZI.length > 0 && (LI(""), uI((II => II + 1)))
        }), [NI, ZI]);
        const aI = ZI.length > 0,
          oI = (0, WI.useMemo)((() => function(II) {
            if (!II) return [];
            const RI = II.toLowerCase(),
              sI = [];
            for (const WI of QI.e) {
              const II = WI.content.toLowerCase();
              let QI = 0,
                TI = -1,
                eI = 0,
                gI = II.indexOf(RI, eI);
              for (; - 1 !== gI;) - 1 === TI && (TI = gI), QI++, eI = gI + RI.length, gI = II.indexOf(RI, eI);
              if (0 === QI) continue;
              const MI = Math.max(0, TI - 40),
                OI = Math.min(WI.content.length, TI + RI.length + 40),
                lI = (MI > 0 ? "..." : "") + WI.content.slice(MI, OI).replace(/\n/g, " ") + (OI < WI.content.length ? "..." : "");
              sI.push({
                doc: WI,
                matchCount: QI,
                snippet: lI
              })
            }
            return sI.sort(((II, RI) => RI.matchCount - II.matchCount)), sI
          }(ZI)), [ZI]),
          PI = aI ? null !== (RI = null !== (sI = null === (eI = oI.find((II => II.doc.id === rI))) || void 0 === eI ? void 0 : eI.doc) && void 0 !== sI ? sI : null === (AI = oI[0]) || void 0 === AI ? void 0 : AI.doc) && void 0 !== RI ? RI : null : null !== (cI = QI.e.find((II => II.id === rI))) && void 0 !== cI ? cI : QI.e[0],
          {
            t: yI
          } = (0, OI.H)(),
          hI = yI("codeEditor:copySnippet"),
          IR = (0, WI.useMemo)((() => PI ? function(II, RI, sI, WI) {
            let QI = RI;
            QI = QI.replace(/\r\n/g, "\n");
            const TI = [];
            QI = QI.replace(/```(\w*)\n([\s\S]*?)```/g, ((II, RI, WI) => {
              const QI = TI.length;
              let eI = JI(WI);
              try {
                eI = lI.e.highlight(WI.trimEnd(), {
                  language: RI
                }).value
              } catch (gI) {
                console.warn("Could not highlight documentation code block", gI)
              }
              return TI.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${RI}"><code>${eI}</code></pre>${qI(sI,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${QI}\0`
            })), QI = QI.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((RI, WI, QI) => {
              const eI = TI.length,
                gI = 2 === WI.length ? QI.replace(/^ (.*) $/, "$1") : QI;
              let MI = JI(gI);
              try {
                "apiReference" !== II && "callbacks" !== II || (MI = lI.e.highlight(gI.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (OI) {
                console.warn("Could not highlight documentation snippet", OI)
              }
              return TI.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${MI}</code>${qI(sI,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${eI}\0`
            })), QI = JI(QI), QI = QI.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), QI = QI.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), QI = QI.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), QI = QI.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), QI = QI.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), QI = QI.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((II, RI, sI) => sI.startsWith("#") ? `<a class="DocsAnchor" data-id="${sI}">${RI}</a>` : `<a href="${sI}" target="_blank" rel="noopener noreferrer">${RI}</a>`)), QI = QI.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((II, RI, sI, WI) => `<table class="DocsTable"><thead><tr>${RI.split("|").slice(1,-1).map((II=>`<th>${II.trim()}</th>`)).join("")}</tr></thead><tbody>${WI.trim().split("\n").map((II=>`<tr>${II.split("|").slice(1,-1).map((II=>`<td>${II.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), QI = QI.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((II, RI) => function(II, RI) {
              const sI = "*" === RI,
                WI = [];
              for (const gI of II.split("\n")) {
                const II = gI.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                II && WI.push({
                  indent: II[1].replace(/\t/g, "  ").length,
                  content: II[2]
                })
              }
              let QI = "";
              const TI = [],
                eI = sI ? "ol" : "ul";
              for (const {
                  indent: gI,
                  content: MI
                }
                of WI) {
                for (; TI.length > 0 && gI < TI[TI.length - 1];) QI += `</${eI}></li>`, TI.pop();
                (0 === TI.length || gI > TI[TI.length - 1]) && (TI.length > 0 && (QI = QI.replace(/<\/li>$/, "")), QI += `<${eI} class="DocsList">`, TI.push(gI)), QI += `<li class="DocsListItem">${MI}</li>`
              }
              for (; TI.length > 0;) QI += `</${eI}>`, TI.pop(), TI.length > 0 && (QI += "</li>");
              return QI
            }(II, RI))), QI = QI.replace(/\n{2,}/g, "\n<br/>\n");
            for (let eI = 0; eI < TI.length; eI++) QI = QI.replace(`\0PLACEHOLDER_${eI}\0`, TI[eI]);
            if (WI) {
              const II = JI(WI).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                RI = new RegExp(II, "gi");
              QI = QI.replace(/([^<>]+)(?=<|$)/g, (II => II.replace(RI, (II => `<mark class="DocsHighlight">${II}</mark>`))))
            }
            return QI
          }(PI.id, PI.content, hI, aI ? ZI : void 0) : ""), [PI, hI, aI, ZI]);
        (0, WI.useEffect)((() => {
          const II = nI.current;
          if (!II) return;
          const RI = II => {
            var RI, sI, WI, QI, TI;
            const eI = null === (RI = (sI = II.target).closest) || void 0 === RI ? void 0 : RI.call(sI, ".DocsCopyButton");
            if (!eI) return;
            II.preventDefault(), II.stopPropagation();
            const gI = null !== (WI = null === (QI = eI.parentElement) || void 0 === QI || null === (TI = QI.querySelector("code")) || void 0 === TI ? void 0 : TI.textContent) && void 0 !== WI ? WI : "";
            navigator.clipboard.writeText(gI.trimEnd()).then((() => {
              eI.classList.add("Copied"), setTimeout((() => {
                eI.classList.remove("Copied")
              }), 1500)
            })).catch((II => {
              console.warn("Could not copy documentation code", II)
            }))
          };
          return II.addEventListener("click", RI, !0), () => {
            II.removeEventListener("click", RI, !0)
          }
        }), []);
        const [RR, sR] = (0, WI.useState)(0);
        (0, WI.useEffect)((() => {
          if (!aI || !nI.current) return void sR(0);
          const II = nI.current.querySelectorAll(".DocsHighlight").length;
          sR(II)
        }), [aI, IR]), (0, WI.useEffect)((() => {
          if (null === iI || !nI.current) return;
          mI(null);
          const II = nI.current.querySelectorAll(".DocsHighlight");
          if (0 === II.length) return;
          const RI = Math.min(iI, II.length - 1);
          FI(RI), II.forEach((II => {
            II.classList.remove("DocsHighlightActive")
          })), II[RI].classList.add("DocsHighlightActive"), II[RI].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [iI, IR]);
        const WR = (0, WI.useCallback)((II => {
            if (!nI.current) return;
            const RI = nI.current.querySelectorAll(".DocsHighlight");
            if (0 === RI.length) return;
            const sI = (CI + II + RI.length) % RI.length;
            FI(sI), mI(sI)
          }), [CI]),
          QR = (0, WI.useCallback)((II => {
            var RI;
            const sI = null === (RI = xI[II]) || void 0 === RI ? void 0 : RI.tabStep;
            sI && sI === UI && (0, bI.e)(sI), II !== rI ? (DI(!0), dI(II), FI(0), nI.current && (nI.current.scrollTop = 0), aI && mI(0)) : DI(!VI)
          }), [aI, rI, VI, UI]),
          TR = (0, WI.useCallback)((II => {
            var RI;
            const sI = Array.from((null === (RI = nI.current) || void 0 === RI ? void 0 : RI.querySelectorAll(".DocsH2, .DocsH3")) || []).find((RI => {
              var sI;
              return null === (sI = RI.textContent) || void 0 === sI ? void 0 : sI.includes(II)
            }));
            sI && sI.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [nI]),
          eR = (0, WI.useCallback)((II => {
            var RI, sI;
            const WI = null !== (RI = null === (sI = jI.current) || void 0 === sI ? void 0 : sI.clientWidth) && void 0 !== RI ? RI : window.innerWidth,
              QI = Math.max(120, WI - 200);
            return Math.min(Math.max(II, 120), QI)
          }), []),
          gR = (0, WI.useCallback)((() => {
            var II;
            fI.current && (fI.current = !1, null === (II = jI.current) || void 0 === II || II.classList.remove("DocsSidebarResizing"))
          }), []),
          MR = (0, WI.useCallback)((II => {
            var RI;
            II.preventDefault(), fI.current = !0, null === (RI = jI.current) || void 0 === RI || RI.classList.add("DocsSidebarResizing")
          }), []);
        (0, WI.useEffect)((() => {
          const II = jI.current,
            RI = II => {
              if (!fI.current || !jI.current) return;
              const RI = jI.current.getBoundingClientRect().left;
              tI(eR(II.clientX - RI))
            };
          return window.addEventListener("mousemove", RI), window.addEventListener("mouseup", gR), () => {
            window.removeEventListener("mousemove", RI), window.removeEventListener("mouseup", gR), null === II || void 0 === II || II.classList.remove("DocsSidebarResizing")
          }
        }), [eR, gR]);
        const OR = (0, WI.useCallback)((II => {
          if (II) {
            const [RI, sI] = II.slice(1).split("-");
            sI && (YI.current = {
              docId: RI,
              subsection: sI
            }), RI && QR(RI)
          }
        }), [QR]);
        (0, WI.useEffect)((() => {
          const II = YI.current;
          II && rI === II.docId && (setTimeout((() => {
            TR(II.subsection)
          }), 0), YI.current = null)
        })), (0, WI.useEffect)((() => {
          if (!nI.current) return;
          nI.current.querySelectorAll("a.DocsAnchor").forEach((II => {
            II.addEventListener("click", (RI => {
              RI.preventDefault(), OR(II.dataset.id)
            }))
          }))
        }), [rI, OR]);
        const lR = Object.values(xI).find((II => (null === II || void 0 === II ? void 0 : II.pageStep) === UI));
        return (0, zI.jsx)(kI.h, {
          tutorial: "docsOverview",
          step: null !== (SI = null === lR || void 0 === lR ? void 0 : lR.pageStep) && void 0 !== SI ? SI : "docsPanel",
          text: yI(null !== (HI = null === lR || void 0 === lR ? void 0 : lR.pageText) && void 0 !== HI ? HI : "codeEditor:tutorialDocsPanel"),
          enabled: KI,
          placement: "left",
          onPrevious: lR ? void 0 : vI,
          children: (0, zI.jsxs)("div", {
            className: "DocsPanel",
            ref: jI,
            children: [(0, zI.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, zI.jsx)("span", {
                className: "DocsPanelTitle",
                children: yI("general:docs")
              })
            }), (0, zI.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, zI.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: BI,
                  minWidth: BI,
                  maxWidth: BI
                },
                children: [(0, zI.jsx)(TI.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: II => {
                    LI(II), FI(0), mI(0)
                  }
                }, GI), (0, zI.jsx)("div", {
                  className: "DocsNavList",
                  children: aI ? oI.map((II => (0, zI.jsxs)("div", {
                    className: gI()("DocsNavItem", "SearchResult", {
                      Active: II.doc.id === (null === PI || void 0 === PI ? void 0 : PI.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      QR(II.doc.id)
                    },
                    children: [(0, zI.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [II.doc.title, (0, zI.jsx)("span", {
                        className: "SearchResultCount",
                        children: II.matchCount
                      })]
                    }), (0, zI.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: XI(II.snippet, ZI)
                    })]
                  }, II.doc.id))) : QI.e.map((II => {
                    const RI = (0, zI.jsxs)("div", {
                        className: gI()("DocsNavItem", {
                          Active: II.id === (null === PI || void 0 === PI ? void 0 : PI.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          QR(II.id)
                        },
                        children: [(0, zI.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: II.title
                        }), II.subsections && II.id === (null === PI || void 0 === PI ? void 0 : PI.id) && VI && (0, zI.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, zI.jsx)(wI.b, {
                            name: "angle-down"
                          })
                        }), II.subsections && (II.id !== (null === PI || void 0 === PI ? void 0 : PI.id) || !VI) && (0, zI.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, zI.jsx)(wI.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      sI = xI[II.id];
                    return (0, zI.jsxs)(WI.Fragment, {
                      children: [sI && (0, zI.jsx)(kI.h, {
                        tutorial: "docsOverview",
                        step: sI.tabStep,
                        text: yI(sI.tabText),
                        enabled: KI,
                        placement: "left",
                        waitForClick: !0,
                        children: RI
                      }), !sI && RI, VI && II.subsections && II.id === (null === PI || void 0 === PI ? void 0 : PI.id) && II.subsections.map((II => (0, zI.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          TR(II)
                        },
                        children: II
                      }, II)))]
                    }, II.id)
                  }))
                }), (0, zI.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, zI.jsx)(EI.g, {
                    tooltipInner: yI("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, zI.jsx)(MI.g, {
                      className: "DocsSidebarButton",
                      onClick: pI,
                      children: yI("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, zI.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: MR
              }), (0, zI.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [aI && RR > 0 && (0, zI.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, zI.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [CI + 1, " / ", RR]
                  }), (0, zI.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      WR(-1)
                    },
                    children: "\u25b2"
                  }), (0, zI.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      WR(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, zI.jsx)("div", {
                  className: "DocsContent",
                  ref: nI,
                  dangerouslySetInnerHTML: {
                    __html: IR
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