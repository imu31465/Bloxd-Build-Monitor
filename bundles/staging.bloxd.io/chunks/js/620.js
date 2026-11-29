export const id = 620;
export const ids = [620];
export const modules = {
  53872: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => SX
    });
    var fX = CX(58),
      aX = CX(5495),
      nX = CX(1860),
      AX = CX(1189),
      oX = CX.n(AX),
      iX = CX(1590),
      LX = CX(1275),
      cX = CX(5477),
      dX = CX(5486),
      hX = CX(5488),
      PX = CX(1373);

    function GX(XX) {
      return XX.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    cX.b.registerLanguage("javascript", dX.b), cX.b.registerLanguage("typescript", hX.c);

    function NX(XX, RX) {
      const CX = GX(XX).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${RX}" title="${CX}" aria-label="${CX}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function eX(XX, RX) {
      const CX = [],
        fX = XX.toLowerCase(),
        aX = RX.toLowerCase();
      let nX = 0;
      for (; nX < XX.length;) {
        const AX = fX.indexOf(aX, nX);
        if (-1 === AX) {
          CX.push(XX.slice(nX));
          break
        }
        AX > nX && CX.push(XX.slice(nX, AX)), CX.push((0, PX.jsx)("mark", {
          className: "DocsHighlight",
          children: XX.slice(AX, AX + RX.length)
        }, AX)), nX = AX + RX.length
      }
      return CX
    }
    var bX = CX(1482),
      QX = CX(1517),
      TX = CX(38341),
      uX = CX(38349);
    const jX = {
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
      SX = (0, fX.memo)((function(XX) {
        var RX, CX, AX, dX, hX, SX, zX;
        let {
          popOutDocs: WX,
          hideDocs: ZX,
          tutorialEnabled: JX
        } = XX;
        const [pX, BX] = (0, fX.useState)(aX.c[0].id), VX = (0, fX.useRef)(null), MX = (0, fX.useRef)(null), [UX, FX] = (0, fX.useState)(""), [xX, yX] = (0, fX.useState)(0), [kX, mX] = (0, fX.useState)(null), [vX, KX] = (0, fX.useState)(!1), [qX, lX] = (0, fX.useState)(160), YX = (0, fX.useRef)(!1), DX = (0, fX.useRef)(null), IX = (0, TX.k)("docsOverview"), [wX, HX] = (0, fX.useState)(0), sX = Object.values(jX).some((XX => (null === XX || void 0 === XX ? void 0 : XX.tabStep) === IX));
        (0, fX.useEffect)((() => {
          sX && UX.length > 0 && (FX(""), HX((XX => XX + 1)))
        }), [sX, UX]);
        const OX = UX.length > 0,
          gX = (0, fX.useMemo)((() => function(XX) {
            if (!XX) return [];
            const RX = XX.toLowerCase(),
              CX = [];
            for (const fX of aX.c) {
              const XX = fX.content.toLowerCase();
              let aX = 0,
                nX = -1,
                AX = 0,
                oX = XX.indexOf(RX, AX);
              for (; - 1 !== oX;) - 1 === nX && (nX = oX), aX++, AX = oX + RX.length, oX = XX.indexOf(RX, AX);
              if (0 === aX) continue;
              const iX = Math.max(0, nX - 40),
                LX = Math.min(fX.content.length, nX + RX.length + 40),
                cX = (iX > 0 ? "..." : "") + fX.content.slice(iX, LX).replace(/\n/g, " ") + (LX < fX.content.length ? "..." : "");
              CX.push({
                doc: fX,
                matchCount: aX,
                snippet: cX
              })
            }
            return CX.sort(((XX, RX) => RX.matchCount - XX.matchCount)), CX
          }(UX)), [UX]),
          EX = OX ? null !== (RX = null !== (CX = null === (AX = gX.find((XX => XX.doc.id === pX))) || void 0 === AX ? void 0 : AX.doc) && void 0 !== CX ? CX : null === (dX = gX[0]) || void 0 === dX ? void 0 : dX.doc) && void 0 !== RX ? RX : null : null !== (hX = aX.c.find((XX => XX.id === pX))) && void 0 !== hX ? hX : aX.c[0],
          {
            t: tX
          } = (0, LX.E)(),
          rX = tX("codeEditor:copySnippet"),
          XR = (0, fX.useMemo)((() => EX ? function(XX, RX, CX, fX) {
            let aX = RX;
            aX = aX.replace(/\r\n/g, "\n");
            const nX = [];
            aX = aX.replace(/```(\w*)\n([\s\S]*?)```/g, ((XX, RX, fX) => {
              const aX = nX.length;
              let AX = GX(fX);
              try {
                AX = cX.b.highlight(fX.trimEnd(), {
                  language: RX
                }).value
              } catch (oX) {
                console.warn("Could not highlight documentation code block", oX)
              }
              return nX.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${RX}"><code>${AX}</code></pre>${NX(CX,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${aX}\0`
            })), aX = aX.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((RX, fX, aX) => {
              const AX = nX.length,
                oX = 2 === fX.length ? aX.replace(/^ (.*) $/, "$1") : aX;
              let iX = GX(oX);
              try {
                "apiReference" !== XX && "callbacks" !== XX || (iX = cX.b.highlight(oX.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (LX) {
                console.warn("Could not highlight documentation snippet", LX)
              }
              return nX.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${iX}</code>${NX(CX,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${AX}\0`
            })), aX = GX(aX), aX = aX.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), aX = aX.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), aX = aX.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), aX = aX.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), aX = aX.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), aX = aX.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((XX, RX, CX) => CX.startsWith("#") ? `<a class="DocsAnchor" data-id="${CX}">${RX}</a>` : `<a href="${CX}" target="_blank" rel="noopener noreferrer">${RX}</a>`)), aX = aX.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((XX, RX, CX, fX) => `<table class="DocsTable"><thead><tr>${RX.split("|").slice(1,-1).map((XX=>`<th>${XX.trim()}</th>`)).join("")}</tr></thead><tbody>${fX.trim().split("\n").map((XX=>`<tr>${XX.split("|").slice(1,-1).map((XX=>`<td>${XX.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), aX = aX.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((XX, RX) => function(XX, RX) {
              const CX = "*" === RX,
                fX = [];
              for (const oX of XX.split("\n")) {
                const XX = oX.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                XX && fX.push({
                  indent: XX[1].replace(/\t/g, "  ").length,
                  content: XX[2]
                })
              }
              let aX = "";
              const nX = [],
                AX = CX ? "ol" : "ul";
              for (const {
                  indent: oX,
                  content: iX
                }
                of fX) {
                for (; nX.length > 0 && oX < nX[nX.length - 1];) aX += `</${AX}></li>`, nX.pop();
                (0 === nX.length || oX > nX[nX.length - 1]) && (nX.length > 0 && (aX = aX.replace(/<\/li>$/, "")), aX += `<${AX} class="DocsList">`, nX.push(oX)), aX += `<li class="DocsListItem">${iX}</li>`
              }
              for (; nX.length > 0;) aX += `</${AX}>`, nX.pop(), nX.length > 0 && (aX += "</li>");
              return aX
            }(XX, RX))), aX = aX.replace(/\n{2,}/g, "\n<br/>\n");
            for (let AX = 0; AX < nX.length; AX++) aX = aX.replace(`\0PLACEHOLDER_${AX}\0`, nX[AX]);
            if (fX) {
              const XX = GX(fX).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                RX = new RegExp(XX, "gi");
              aX = aX.replace(/([^<>]+)(?=<|$)/g, (XX => XX.replace(RX, (XX => `<mark class="DocsHighlight">${XX}</mark>`))))
            }
            return aX
          }(EX.id, EX.content, rX, OX ? UX : void 0) : ""), [EX, rX, OX, UX]);
        (0, fX.useEffect)((() => {
          const XX = MX.current;
          if (!XX) return;
          const RX = XX => {
            var RX, CX, fX, aX, nX;
            const AX = null === (RX = (CX = XX.target).closest) || void 0 === RX ? void 0 : RX.call(CX, ".DocsCopyButton");
            if (!AX) return;
            XX.preventDefault(), XX.stopPropagation();
            const oX = null !== (fX = null === (aX = AX.parentElement) || void 0 === aX || null === (nX = aX.querySelector("code")) || void 0 === nX ? void 0 : nX.textContent) && void 0 !== fX ? fX : "";
            navigator.clipboard.writeText(oX.trimEnd()).then((() => {
              AX.classList.add("Copied"), setTimeout((() => {
                AX.classList.remove("Copied")
              }), 1500)
            })).catch((XX => {
              console.warn("Could not copy documentation code", XX)
            }))
          };
          return XX.addEventListener("click", RX, !0), () => {
            XX.removeEventListener("click", RX, !0)
          }
        }), []);
        const [RR, CR] = (0, fX.useState)(0);
        (0, fX.useEffect)((() => {
          if (!OX || !MX.current) return void CR(0);
          const XX = MX.current.querySelectorAll(".DocsHighlight").length;
          CR(XX)
        }), [OX, XR]), (0, fX.useEffect)((() => {
          if (null === kX || !MX.current) return;
          mX(null);
          const XX = MX.current.querySelectorAll(".DocsHighlight");
          if (0 === XX.length) return;
          const RX = Math.min(kX, XX.length - 1);
          yX(RX), XX.forEach((XX => {
            XX.classList.remove("DocsHighlightActive")
          })), XX[RX].classList.add("DocsHighlightActive"), XX[RX].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [kX, XR]);
        const fR = (0, fX.useCallback)((XX => {
            if (!MX.current) return;
            const RX = MX.current.querySelectorAll(".DocsHighlight");
            if (0 === RX.length) return;
            const CX = (xX + XX + RX.length) % RX.length;
            yX(CX), mX(CX)
          }), [xX]),
          aR = (0, fX.useCallback)((XX => {
            var RX;
            const CX = null === (RX = jX[XX]) || void 0 === RX ? void 0 : RX.tabStep;
            CX && CX === IX && (0, uX.g)(CX), XX !== pX ? (KX(!0), BX(XX), yX(0), MX.current && (MX.current.scrollTop = 0), OX && mX(0)) : KX(!vX)
          }), [OX, pX, vX, IX]),
          nR = (0, fX.useCallback)((XX => {
            var RX;
            const CX = Array.from((null === (RX = MX.current) || void 0 === RX ? void 0 : RX.querySelectorAll(".DocsH2, .DocsH3")) || []).find((RX => {
              var CX;
              return null === (CX = RX.textContent) || void 0 === CX ? void 0 : CX.includes(XX)
            }));
            CX && CX.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [MX]),
          AR = (0, fX.useCallback)((XX => {
            var RX, CX;
            const fX = null !== (RX = null === (CX = VX.current) || void 0 === CX ? void 0 : CX.clientWidth) && void 0 !== RX ? RX : window.innerWidth,
              aX = Math.max(120, fX - 200);
            return Math.min(Math.max(XX, 120), aX)
          }), []),
          oR = (0, fX.useCallback)((() => {
            var XX;
            YX.current && (YX.current = !1, null === (XX = VX.current) || void 0 === XX || XX.classList.remove("DocsSidebarResizing"))
          }), []),
          iR = (0, fX.useCallback)((XX => {
            var RX;
            XX.preventDefault(), YX.current = !0, null === (RX = VX.current) || void 0 === RX || RX.classList.add("DocsSidebarResizing")
          }), []);
        (0, fX.useEffect)((() => {
          const XX = VX.current,
            RX = XX => {
              if (!YX.current || !VX.current) return;
              const RX = VX.current.getBoundingClientRect().left;
              lX(AR(XX.clientX - RX))
            };
          return window.addEventListener("mousemove", RX), window.addEventListener("mouseup", oR), () => {
            window.removeEventListener("mousemove", RX), window.removeEventListener("mouseup", oR), null === XX || void 0 === XX || XX.classList.remove("DocsSidebarResizing")
          }
        }), [AR, oR]);
        const LR = (0, fX.useCallback)((XX => {
          if (XX) {
            const [RX, CX] = XX.slice(1).split("-");
            CX && (DX.current = {
              docId: RX,
              subsection: CX
            }), RX && aR(RX)
          }
        }), [aR]);
        (0, fX.useEffect)((() => {
          const XX = DX.current;
          XX && pX === XX.docId && (setTimeout((() => {
            nR(XX.subsection)
          }), 0), DX.current = null)
        })), (0, fX.useEffect)((() => {
          if (!MX.current) return;
          MX.current.querySelectorAll("a.DocsAnchor").forEach((XX => {
            XX.addEventListener("click", (RX => {
              RX.preventDefault(), LR(XX.dataset.id)
            }))
          }))
        }), [pX, LR]);
        const cR = Object.values(jX).find((XX => (null === XX || void 0 === XX ? void 0 : XX.pageStep) === IX));
        return (0, PX.jsx)(TX.j, {
          tutorial: "docsOverview",
          step: null !== (SX = null === cR || void 0 === cR ? void 0 : cR.pageStep) && void 0 !== SX ? SX : "docsPanel",
          text: tX(null !== (zX = null === cR || void 0 === cR ? void 0 : cR.pageText) && void 0 !== zX ? zX : "codeEditor:tutorialDocsPanel"),
          enabled: JX,
          placement: "left",
          onPrevious: cR ? void 0 : ZX,
          children: (0, PX.jsxs)("div", {
            className: "DocsPanel",
            ref: VX,
            children: [(0, PX.jsxs)("div", {
              className: "DocsSidebar",
              style: {
                width: qX,
                minWidth: qX,
                maxWidth: qX
              },
              children: [(0, PX.jsx)(nX.c, {
                className: "DocsSearch",
                placeholderText: "\ud83d\udd0e Search docs...",
                onValueChange: XX => {
                  FX(XX), yX(0), mX(0)
                }
              }, wX), (0, PX.jsx)("div", {
                className: "DocsNavList",
                children: OX ? gX.map((XX => (0, PX.jsxs)("div", {
                  className: oX()("DocsNavItem", "SearchResult", {
                    Active: XX.doc.id === (null === EX || void 0 === EX ? void 0 : EX.id)
                  }),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    aR(XX.doc.id)
                  },
                  children: [(0, PX.jsxs)("div", {
                    className: "SearchResultTitle",
                    children: [XX.doc.title, (0, PX.jsx)("span", {
                      className: "SearchResultCount",
                      children: XX.matchCount
                    })]
                  }), (0, PX.jsx)("div", {
                    className: "SearchResultSnippet",
                    children: eX(XX.snippet, UX)
                  })]
                }, XX.doc.id))) : aX.c.map((XX => {
                  const RX = (0, PX.jsxs)("div", {
                      className: oX()("DocsNavItem", {
                        Active: XX.id === (null === EX || void 0 === EX ? void 0 : EX.id)
                      }),
                      "data-pad-focusable": !0,
                      onClick: () => {
                        aR(XX.id)
                      },
                      children: [(0, PX.jsx)("span", {
                        className: "DocsNavItemTitle",
                        children: XX.title
                      }), XX.subsections && XX.id === (null === EX || void 0 === EX ? void 0 : EX.id) && vX && (0, PX.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, PX.jsx)(bX.c, {
                          name: "angle-down"
                        })
                      }), XX.subsections && (XX.id !== (null === EX || void 0 === EX ? void 0 : EX.id) || !vX) && (0, PX.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, PX.jsx)(bX.c, {
                          name: "angle-up"
                        })
                      })]
                    }),
                    CX = jX[XX.id];
                  return (0, PX.jsxs)(fX.Fragment, {
                    children: [CX && (0, PX.jsx)(TX.j, {
                      tutorial: "docsOverview",
                      step: CX.tabStep,
                      text: tX(CX.tabText),
                      enabled: JX,
                      placement: "left",
                      waitForClick: !0,
                      children: RX
                    }), !CX && RX, vX && XX.subsections && XX.id === (null === EX || void 0 === EX ? void 0 : EX.id) && XX.subsections.map((XX => (0, PX.jsx)("div", {
                      className: "DocsNavItem DocsSubsection",
                      "data-pad-focusable": !0,
                      onClick: () => {
                        nR(XX)
                      },
                      children: XX
                    }, XX)))]
                  }, XX.id)
                }))
              }), (0, PX.jsx)("div", {
                className: "DocsSidebarButtonContainer",
                children: (0, PX.jsx)(QX.e, {
                  tooltipInner: tX("codeEditor:popOutDocsTooltip"),
                  placement: "top",
                  children: (0, PX.jsx)(iX.d, {
                    className: "DocsSidebarButton",
                    onClick: WX,
                    children: tX("codeEditor:popOutDocs")
                  })
                })
              })]
            }), (0, PX.jsx)("div", {
              className: "DocsSidebarResizeHandle",
              onMouseDown: iR
            }), (0, PX.jsxs)("div", {
              className: "DocsContentWrapper",
              children: [OX && RR > 0 && (0, PX.jsxs)("div", {
                className: "DocsMatchNav",
                children: [(0, PX.jsxs)("span", {
                  className: "DocsMatchNavLabel",
                  children: [xX + 1, " / ", RR]
                }), (0, PX.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    fR(-1)
                  },
                  children: "\u25b2"
                }), (0, PX.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    fR(1)
                  },
                  children: "\u25bc"
                })]
              }), (0, PX.jsx)("div", {
                className: "DocsContent",
                ref: MX,
                dangerouslySetInnerHTML: {
                  __html: XR
                }
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);