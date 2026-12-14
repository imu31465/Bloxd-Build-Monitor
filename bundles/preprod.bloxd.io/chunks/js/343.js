export const id = 343;
export const ids = [343];
export const modules = {
  53522: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => fT
    });
    var dT = NT(78),
      yT = NT(7190),
      rT = NT(2139),
      xT = NT(1318),
      YT = NT.n(xT),
      GT = NT(1828),
      oT = NT(1414),
      VT = NT(7164),
      hT = NT(7177),
      mT = NT(7185),
      WT = NT(1513);

    function BT(TT) {
      return TT.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    VT.b.registerLanguage("javascript", hT.c), VT.b.registerLanguage("typescript", mT.b);

    function FT(TT, wT) {
      const NT = BT(TT).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${wT}" title="${NT}" aria-label="${NT}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function RT(TT, wT) {
      const NT = [],
        dT = TT.toLowerCase(),
        yT = wT.toLowerCase();
      let rT = 0;
      for (; rT < TT.length;) {
        const xT = dT.indexOf(yT, rT);
        if (-1 === xT) {
          NT.push(TT.slice(rT));
          break
        }
        xT > rT && NT.push(TT.slice(rT, xT)), NT.push((0, WT.jsx)("mark", {
          className: "DocsHighlight",
          children: TT.slice(xT, xT + wT.length)
        }, xT)), rT = xT + wT.length
      }
      return NT
    }
    var ST = NT(1763),
      AT = NT(1734),
      DT = NT(37178),
      MT = NT(37185);
    const uT = {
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
      fT = (0, dT.memo)((function(TT) {
        var wT, NT, xT, hT, mT, fT, kT;
        let {
          popOutDocs: XT,
          hideDocs: UT,
          tutorialEnabled: lT
        } = TT;
        const [bT, gT] = (0, dT.useState)(yT.b[0].id), eT = (0, dT.useRef)(null), LT = (0, dT.useRef)(null), [ET, iT] = (0, dT.useState)(""), [cT, KT] = (0, dT.useState)(0), [jT, PT] = (0, dT.useState)(null), [qT, zT] = (0, dT.useState)(!1), [sT, aT] = (0, dT.useState)(160), pT = (0, dT.useRef)(!1), nT = (0, dT.useRef)(null), vT = (0, DT.i)("docsOverview"), [JT, OT] = (0, dT.useState)(0), CT = Object.values(uT).some((TT => (null === TT || void 0 === TT ? void 0 : TT.tabStep) === vT));
        (0, dT.useEffect)((() => {
          CT && ET.length > 0 && (iT(""), OT((TT => TT + 1)))
        }), [CT, ET]);
        const ZT = ET.length > 0,
          IT = (0, dT.useMemo)((() => function(TT) {
            if (!TT) return [];
            const wT = TT.toLowerCase(),
              NT = [];
            for (const dT of yT.b) {
              const TT = dT.content.toLowerCase();
              let yT = 0,
                rT = -1,
                xT = 0,
                YT = TT.indexOf(wT, xT);
              for (; - 1 !== YT;) - 1 === rT && (rT = YT), yT++, xT = YT + wT.length, YT = TT.indexOf(wT, xT);
              if (0 === yT) continue;
              const GT = Math.max(0, rT - 40),
                oT = Math.min(dT.content.length, rT + wT.length + 40),
                VT = (GT > 0 ? "..." : "") + dT.content.slice(GT, oT).replace(/\n/g, " ") + (oT < dT.content.length ? "..." : "");
              NT.push({
                doc: dT,
                matchCount: yT,
                snippet: VT
              })
            }
            return NT.sort(((TT, wT) => wT.matchCount - TT.matchCount)), NT
          }(ET)), [ET]),
          tT = ZT ? null !== (wT = null !== (NT = null === (xT = IT.find((TT => TT.doc.id === bT))) || void 0 === xT ? void 0 : xT.doc) && void 0 !== NT ? NT : null === (hT = IT[0]) || void 0 === hT ? void 0 : hT.doc) && void 0 !== wT ? wT : null : null !== (mT = yT.b.find((TT => TT.id === bT))) && void 0 !== mT ? mT : yT.b[0],
          {
            t: QT
          } = (0, oT.G)(),
          HT = QT("codeEditor:copySnippet"),
          Tw = (0, dT.useMemo)((() => tT ? function(TT, wT, NT, dT) {
            let yT = wT;
            yT = yT.replace(/\r\n/g, "\n");
            const rT = [];
            yT = yT.replace(/```(\w*)\n([\s\S]*?)```/g, ((TT, wT, dT) => {
              const yT = rT.length;
              let xT = BT(dT);
              try {
                xT = VT.b.highlight(dT.trimEnd(), {
                  language: wT
                }).value
              } catch (YT) {
                console.warn("Could not highlight documentation code block", YT)
              }
              return rT.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${wT}"><code>${xT}</code></pre>${FT(NT,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${yT}\0`
            })), yT = yT.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((wT, dT, yT) => {
              const xT = rT.length,
                YT = 2 === dT.length ? yT.replace(/^ (.*) $/, "$1") : yT;
              let GT = BT(YT);
              try {
                "apiReference" !== TT && "callbacks" !== TT || (GT = VT.b.highlight(YT.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (oT) {
                console.warn("Could not highlight documentation snippet", oT)
              }
              return rT.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${GT}</code>${FT(NT,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${xT}\0`
            })), yT = BT(yT), yT = yT.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), yT = yT.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), yT = yT.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), yT = yT.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), yT = yT.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), yT = yT.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((TT, wT, NT) => NT.startsWith("#") ? `<a class="DocsAnchor" data-id="${NT}">${wT}</a>` : `<a href="${NT}" target="_blank" rel="noopener noreferrer">${wT}</a>`)), yT = yT.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((TT, wT, NT, dT) => `<table class="DocsTable"><thead><tr>${wT.split("|").slice(1,-1).map((TT=>`<th>${TT.trim()}</th>`)).join("")}</tr></thead><tbody>${dT.trim().split("\n").map((TT=>`<tr>${TT.split("|").slice(1,-1).map((TT=>`<td>${TT.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), yT = yT.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((TT, wT) => function(TT, wT) {
              const NT = "*" === wT,
                dT = [];
              for (const YT of TT.split("\n")) {
                const TT = YT.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                TT && dT.push({
                  indent: TT[1].replace(/\t/g, "  ").length,
                  content: TT[2]
                })
              }
              let yT = "";
              const rT = [],
                xT = NT ? "ol" : "ul";
              for (const {
                  indent: YT,
                  content: GT
                }
                of dT) {
                for (; rT.length > 0 && YT < rT[rT.length - 1];) yT += `</${xT}></li>`, rT.pop();
                (0 === rT.length || YT > rT[rT.length - 1]) && (rT.length > 0 && (yT = yT.replace(/<\/li>$/, "")), yT += `<${xT} class="DocsList">`, rT.push(YT)), yT += `<li class="DocsListItem">${GT}</li>`
              }
              for (; rT.length > 0;) yT += `</${xT}>`, rT.pop(), rT.length > 0 && (yT += "</li>");
              return yT
            }(TT, wT))), yT = yT.replace(/\n{2,}/g, "\n<br/>\n");
            for (let xT = 0; xT < rT.length; xT++) yT = yT.replace(`\0PLACEHOLDER_${xT}\0`, rT[xT]);
            if (dT) {
              const TT = BT(dT).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                wT = new RegExp(TT, "gi");
              yT = yT.replace(/([^<>]+)(?=<|$)/g, (TT => TT.replace(wT, (TT => `<mark class="DocsHighlight">${TT}</mark>`))))
            }
            return yT
          }(tT.id, tT.content, HT, ZT ? ET : void 0) : ""), [tT, HT, ZT, ET]);
        (0, dT.useEffect)((() => {
          const TT = LT.current;
          if (!TT) return;
          const wT = TT => {
            var wT, NT, dT, yT, rT;
            const xT = null === (wT = (NT = TT.target).closest) || void 0 === wT ? void 0 : wT.call(NT, ".DocsCopyButton");
            if (!xT) return;
            TT.preventDefault(), TT.stopPropagation();
            const YT = null !== (dT = null === (yT = xT.parentElement) || void 0 === yT || null === (rT = yT.querySelector("code")) || void 0 === rT ? void 0 : rT.textContent) && void 0 !== dT ? dT : "";
            navigator.clipboard.writeText(YT.trimEnd()).then((() => {
              xT.classList.add("Copied"), setTimeout((() => {
                xT.classList.remove("Copied")
              }), 1500)
            })).catch((TT => {
              console.warn("Could not copy documentation code", TT)
            }))
          };
          return TT.addEventListener("click", wT, !0), () => {
            TT.removeEventListener("click", wT, !0)
          }
        }), []);
        const [ww, Nw] = (0, dT.useState)(0);
        (0, dT.useEffect)((() => {
          if (!ZT || !LT.current) return void Nw(0);
          const TT = LT.current.querySelectorAll(".DocsHighlight").length;
          Nw(TT)
        }), [ZT, Tw]), (0, dT.useEffect)((() => {
          if (null === jT || !LT.current) return;
          PT(null);
          const TT = LT.current.querySelectorAll(".DocsHighlight");
          if (0 === TT.length) return;
          const wT = Math.min(jT, TT.length - 1);
          KT(wT), TT.forEach((TT => {
            TT.classList.remove("DocsHighlightActive")
          })), TT[wT].classList.add("DocsHighlightActive"), TT[wT].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [jT, Tw]);
        const dw = (0, dT.useCallback)((TT => {
            if (!LT.current) return;
            const wT = LT.current.querySelectorAll(".DocsHighlight");
            if (0 === wT.length) return;
            const NT = (cT + TT + wT.length) % wT.length;
            KT(NT), PT(NT)
          }), [cT]),
          yw = (0, dT.useCallback)((TT => {
            var wT;
            const NT = null === (wT = uT[TT]) || void 0 === wT ? void 0 : wT.tabStep;
            NT && NT === vT && (0, MT.f)(NT), TT !== bT ? (zT(!0), gT(TT), KT(0), LT.current && (LT.current.scrollTop = 0), ZT && PT(0)) : zT(!qT)
          }), [ZT, bT, qT, vT]),
          rw = (0, dT.useCallback)((TT => {
            var wT;
            const NT = Array.from((null === (wT = LT.current) || void 0 === wT ? void 0 : wT.querySelectorAll(".DocsH2, .DocsH3")) || []).find((wT => {
              var NT;
              return null === (NT = wT.textContent) || void 0 === NT ? void 0 : NT.includes(TT)
            }));
            NT && NT.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [LT]),
          xw = (0, dT.useCallback)((TT => {
            var wT, NT;
            const dT = null !== (wT = null === (NT = eT.current) || void 0 === NT ? void 0 : NT.clientWidth) && void 0 !== wT ? wT : window.innerWidth,
              yT = Math.max(120, dT - 200);
            return Math.min(Math.max(TT, 120), yT)
          }), []),
          Yw = (0, dT.useCallback)((() => {
            var TT;
            pT.current && (pT.current = !1, null === (TT = eT.current) || void 0 === TT || TT.classList.remove("DocsSidebarResizing"))
          }), []),
          Gw = (0, dT.useCallback)((TT => {
            var wT;
            TT.preventDefault(), pT.current = !0, null === (wT = eT.current) || void 0 === wT || wT.classList.add("DocsSidebarResizing")
          }), []);
        (0, dT.useEffect)((() => {
          const TT = eT.current,
            wT = TT => {
              if (!pT.current || !eT.current) return;
              const wT = eT.current.getBoundingClientRect().left;
              aT(xw(TT.clientX - wT))
            };
          return window.addEventListener("mousemove", wT), window.addEventListener("mouseup", Yw), () => {
            window.removeEventListener("mousemove", wT), window.removeEventListener("mouseup", Yw), null === TT || void 0 === TT || TT.classList.remove("DocsSidebarResizing")
          }
        }), [xw, Yw]);
        const ow = (0, dT.useCallback)((TT => {
          if (TT) {
            const [wT, NT] = TT.slice(1).split("-");
            NT && (nT.current = {
              docId: wT,
              subsection: NT
            }), wT && yw(wT)
          }
        }), [yw]);
        (0, dT.useEffect)((() => {
          const TT = nT.current;
          TT && bT === TT.docId && (setTimeout((() => {
            rw(TT.subsection)
          }), 0), nT.current = null)
        })), (0, dT.useEffect)((() => {
          if (!LT.current) return;
          LT.current.querySelectorAll("a.DocsAnchor").forEach((TT => {
            TT.addEventListener("click", (wT => {
              wT.preventDefault(), ow(TT.dataset.id)
            }))
          }))
        }), [bT, ow]);
        const Vw = Object.values(uT).find((TT => (null === TT || void 0 === TT ? void 0 : TT.pageStep) === vT));
        return (0, WT.jsx)(DT.f, {
          tutorial: "docsOverview",
          step: null !== (fT = null === Vw || void 0 === Vw ? void 0 : Vw.pageStep) && void 0 !== fT ? fT : "docsPanel",
          text: QT(null !== (kT = null === Vw || void 0 === Vw ? void 0 : Vw.pageText) && void 0 !== kT ? kT : "codeEditor:tutorialDocsPanel"),
          enabled: lT,
          placement: "left",
          onPrevious: Vw ? void 0 : UT,
          children: (0, WT.jsxs)("div", {
            className: "DocsPanel",
            ref: eT,
            children: [(0, WT.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, WT.jsx)("span", {
                className: "DocsPanelTitle",
                children: QT("general:docs")
              })
            }), (0, WT.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, WT.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: sT,
                  minWidth: sT,
                  maxWidth: sT
                },
                children: [(0, WT.jsx)(rT.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: TT => {
                    iT(TT), KT(0), PT(0)
                  }
                }, JT), (0, WT.jsx)("div", {
                  className: "DocsNavList",
                  children: ZT ? IT.map((TT => (0, WT.jsxs)("div", {
                    className: YT()("DocsNavItem", "SearchResult", {
                      Active: TT.doc.id === (null === tT || void 0 === tT ? void 0 : tT.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      yw(TT.doc.id)
                    },
                    children: [(0, WT.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [TT.doc.title, (0, WT.jsx)("span", {
                        className: "SearchResultCount",
                        children: TT.matchCount
                      })]
                    }), (0, WT.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: RT(TT.snippet, ET)
                    })]
                  }, TT.doc.id))) : yT.b.map((TT => {
                    const wT = (0, WT.jsxs)("div", {
                        className: YT()("DocsNavItem", {
                          Active: TT.id === (null === tT || void 0 === tT ? void 0 : tT.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          yw(TT.id)
                        },
                        children: [(0, WT.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: TT.title
                        }), TT.subsections && TT.id === (null === tT || void 0 === tT ? void 0 : tT.id) && qT && (0, WT.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, WT.jsx)(ST.d, {
                            name: "angle-down"
                          })
                        }), TT.subsections && (TT.id !== (null === tT || void 0 === tT ? void 0 : tT.id) || !qT) && (0, WT.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, WT.jsx)(ST.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      NT = uT[TT.id];
                    return (0, WT.jsxs)(dT.Fragment, {
                      children: [NT && (0, WT.jsx)(DT.f, {
                        tutorial: "docsOverview",
                        step: NT.tabStep,
                        text: QT(NT.tabText),
                        enabled: lT,
                        placement: "left",
                        waitForClick: !0,
                        children: wT
                      }), !NT && wT, qT && TT.subsections && TT.id === (null === tT || void 0 === tT ? void 0 : tT.id) && TT.subsections.map((TT => (0, WT.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          rw(TT)
                        },
                        children: TT
                      }, TT)))]
                    }, TT.id)
                  }))
                }), (0, WT.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, WT.jsx)(AT.e, {
                    tooltipInner: QT("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, WT.jsx)(GT.f, {
                      className: "DocsSidebarButton",
                      onClick: XT,
                      children: QT("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, WT.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Gw
              }), (0, WT.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ZT && ww > 0 && (0, WT.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, WT.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [cT + 1, " / ", ww]
                  }), (0, WT.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      dw(-1)
                    },
                    children: "\u25b2"
                  }), (0, WT.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      dw(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, WT.jsx)("div", {
                  className: "DocsContent",
                  ref: LT,
                  dangerouslySetInnerHTML: {
                    __html: Tw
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
for (const TT in modules) Object.freeze(modules[TT]);