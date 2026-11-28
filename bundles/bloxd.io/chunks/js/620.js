export const id = 620;
export const ids = [620];
export const modules = {
  54059: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => LJ
    });
    var eJ = cJ(45),
      sJ = cJ(5630),
      nJ = cJ(1803),
      WJ = cJ(1116),
      PJ = cJ.n(WJ),
      xJ = cJ(1536),
      FJ = cJ(1201),
      iJ = cJ(5597),
      hJ = cJ(5609),
      SJ = cJ(5614),
      RJ = cJ(1317);

    function CJ(JJ) {
      return JJ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    iJ.d.registerLanguage("javascript", hJ.e), iJ.d.registerLanguage("typescript", SJ.d);

    function tJ(JJ, ZJ) {
      const cJ = CJ(JJ).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${ZJ}" title="${cJ}" aria-label="${cJ}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function gJ(JJ, ZJ) {
      const cJ = [],
        eJ = JJ.toLowerCase(),
        sJ = ZJ.toLowerCase();
      let nJ = 0;
      for (; nJ < JJ.length;) {
        const WJ = eJ.indexOf(sJ, nJ);
        if (-1 === WJ) {
          cJ.push(JJ.slice(nJ));
          break
        }
        WJ > nJ && cJ.push(JJ.slice(nJ, WJ)), cJ.push((0, RJ.jsx)("mark", {
          className: "DocsHighlight",
          children: JJ.slice(WJ, WJ + ZJ.length)
        }, WJ)), nJ = WJ + ZJ.length
      }
      return cJ
    }
    var pJ = cJ(1409),
      qJ = cJ(1440),
      jJ = cJ(38352),
      IJ = cJ(38361);
    const wJ = {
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
      LJ = (0, eJ.memo)((function(JJ) {
        var ZJ, cJ, WJ, hJ, SJ, LJ, AJ;
        let {
          popOutDocs: bJ,
          hideDocs: EJ,
          tutorialEnabled: HJ
        } = JJ;
        const [aJ, vJ] = (0, eJ.useState)(sJ.c[0].id), zJ = (0, eJ.useRef)(null), QJ = (0, eJ.useRef)(null), [VJ, GJ] = (0, eJ.useState)(""), [kJ, dJ] = (0, eJ.useState)(0), [MJ, YJ] = (0, eJ.useState)(null), [uJ, OJ] = (0, eJ.useState)(!1), [KJ, lJ] = (0, eJ.useState)(160), NJ = (0, eJ.useRef)(!1), yJ = (0, eJ.useRef)(null), DJ = (0, jJ.n)("docsOverview"), [BJ, rJ] = (0, eJ.useState)(0), mJ = Object.values(wJ).some((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.tabStep) === DJ));
        (0, eJ.useEffect)((() => {
          mJ && VJ.length > 0 && (GJ(""), rJ((JJ => JJ + 1)))
        }), [mJ, VJ]);
        const fJ = VJ.length > 0,
          XJ = (0, eJ.useMemo)((() => function(JJ) {
            if (!JJ) return [];
            const ZJ = JJ.toLowerCase(),
              cJ = [];
            for (const eJ of sJ.c) {
              const JJ = eJ.content.toLowerCase();
              let sJ = 0,
                nJ = -1,
                WJ = 0,
                PJ = JJ.indexOf(ZJ, WJ);
              for (; - 1 !== PJ;) - 1 === nJ && (nJ = PJ), sJ++, WJ = PJ + ZJ.length, PJ = JJ.indexOf(ZJ, WJ);
              if (0 === sJ) continue;
              const xJ = Math.max(0, nJ - 40),
                FJ = Math.min(eJ.content.length, nJ + ZJ.length + 40),
                iJ = (xJ > 0 ? "..." : "") + eJ.content.slice(xJ, FJ).replace(/\n/g, " ") + (FJ < eJ.content.length ? "..." : "");
              cJ.push({
                doc: eJ,
                matchCount: sJ,
                snippet: iJ
              })
            }
            return cJ.sort(((JJ, ZJ) => ZJ.matchCount - JJ.matchCount)), cJ
          }(VJ)), [VJ]),
          UJ = fJ ? null !== (ZJ = null !== (cJ = null === (WJ = XJ.find((JJ => JJ.doc.id === aJ))) || void 0 === WJ ? void 0 : WJ.doc) && void 0 !== cJ ? cJ : null === (hJ = XJ[0]) || void 0 === hJ ? void 0 : hJ.doc) && void 0 !== ZJ ? ZJ : null : null !== (SJ = sJ.c.find((JJ => JJ.id === aJ))) && void 0 !== SJ ? SJ : sJ.c[0],
          {
            t: TJ
          } = (0, FJ.y)(),
          oJ = TJ("codeEditor:copySnippet"),
          JZ = (0, eJ.useMemo)((() => UJ ? function(JJ, ZJ, cJ, eJ) {
            let sJ = ZJ;
            sJ = sJ.replace(/\r\n/g, "\n");
            const nJ = [];
            sJ = sJ.replace(/```(\w*)\n([\s\S]*?)```/g, ((JJ, ZJ, eJ) => {
              const sJ = nJ.length;
              let WJ = CJ(eJ);
              try {
                WJ = iJ.d.highlight(eJ.trimEnd(), {
                  language: ZJ
                }).value
              } catch (PJ) {
                console.warn("Could not highlight documentation code block", PJ)
              }
              return nJ.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${ZJ}"><code>${WJ}</code></pre>${tJ(cJ,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${sJ}\0`
            })), sJ = sJ.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((ZJ, eJ, sJ) => {
              const WJ = nJ.length,
                PJ = 2 === eJ.length ? sJ.replace(/^ (.*) $/, "$1") : sJ;
              let xJ = CJ(PJ);
              try {
                "apiReference" !== JJ && "callbacks" !== JJ || (xJ = iJ.d.highlight(PJ.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (FJ) {
                console.warn("Could not highlight documentation snippet", FJ)
              }
              return nJ.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${xJ}</code>${tJ(cJ,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${WJ}\0`
            })), sJ = CJ(sJ), sJ = sJ.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), sJ = sJ.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), sJ = sJ.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), sJ = sJ.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), sJ = sJ.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), sJ = sJ.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((JJ, ZJ, cJ) => cJ.startsWith("#") ? `<a class="DocsAnchor" data-id="${cJ}">${ZJ}</a>` : `<a href="${cJ}" target="_blank" rel="noopener noreferrer">${ZJ}</a>`)), sJ = sJ.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((JJ, ZJ, cJ, eJ) => `<table class="DocsTable"><thead><tr>${ZJ.split("|").slice(1,-1).map((JJ=>`<th>${JJ.trim()}</th>`)).join("")}</tr></thead><tbody>${eJ.trim().split("\n").map((JJ=>`<tr>${JJ.split("|").slice(1,-1).map((JJ=>`<td>${JJ.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), sJ = sJ.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((JJ, ZJ) => function(JJ, ZJ) {
              const cJ = "*" === ZJ,
                eJ = [];
              for (const PJ of JJ.split("\n")) {
                const JJ = PJ.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                JJ && eJ.push({
                  indent: JJ[1].replace(/\t/g, "  ").length,
                  content: JJ[2]
                })
              }
              let sJ = "";
              const nJ = [],
                WJ = cJ ? "ol" : "ul";
              for (const {
                  indent: PJ,
                  content: xJ
                }
                of eJ) {
                for (; nJ.length > 0 && PJ < nJ[nJ.length - 1];) sJ += `</${WJ}></li>`, nJ.pop();
                (0 === nJ.length || PJ > nJ[nJ.length - 1]) && (nJ.length > 0 && (sJ = sJ.replace(/<\/li>$/, "")), sJ += `<${WJ} class="DocsList">`, nJ.push(PJ)), sJ += `<li class="DocsListItem">${xJ}</li>`
              }
              for (; nJ.length > 0;) sJ += `</${WJ}>`, nJ.pop(), nJ.length > 0 && (sJ += "</li>");
              return sJ
            }(JJ, ZJ))), sJ = sJ.replace(/\n{2,}/g, "\n<br/>\n");
            for (let WJ = 0; WJ < nJ.length; WJ++) sJ = sJ.replace(`\0PLACEHOLDER_${WJ}\0`, nJ[WJ]);
            if (eJ) {
              const JJ = CJ(eJ).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                ZJ = new RegExp(JJ, "gi");
              sJ = sJ.replace(/([^<>]+)(?=<|$)/g, (JJ => JJ.replace(ZJ, (JJ => `<mark class="DocsHighlight">${JJ}</mark>`))))
            }
            return sJ
          }(UJ.id, UJ.content, oJ, fJ ? VJ : void 0) : ""), [UJ, oJ, fJ, VJ]);
        (0, eJ.useEffect)((() => {
          const JJ = QJ.current;
          if (!JJ) return;
          const ZJ = JJ => {
            var ZJ, cJ, eJ, sJ, nJ;
            const WJ = null === (ZJ = (cJ = JJ.target).closest) || void 0 === ZJ ? void 0 : ZJ.call(cJ, ".DocsCopyButton");
            if (!WJ) return;
            JJ.preventDefault(), JJ.stopPropagation();
            const PJ = null !== (eJ = null === (sJ = WJ.parentElement) || void 0 === sJ || null === (nJ = sJ.querySelector("code")) || void 0 === nJ ? void 0 : nJ.textContent) && void 0 !== eJ ? eJ : "";
            navigator.clipboard.writeText(PJ.trimEnd()).then((() => {
              WJ.classList.add("Copied"), setTimeout((() => {
                WJ.classList.remove("Copied")
              }), 1500)
            })).catch((JJ => {
              console.warn("Could not copy documentation code", JJ)
            }))
          };
          return JJ.addEventListener("click", ZJ, !0), () => {
            JJ.removeEventListener("click", ZJ, !0)
          }
        }), []);
        const [ZZ, cZ] = (0, eJ.useState)(0);
        (0, eJ.useEffect)((() => {
          if (!fJ || !QJ.current) return void cZ(0);
          const JJ = QJ.current.querySelectorAll(".DocsHighlight").length;
          cZ(JJ)
        }), [fJ, JZ]), (0, eJ.useEffect)((() => {
          if (null === MJ || !QJ.current) return;
          YJ(null);
          const JJ = QJ.current.querySelectorAll(".DocsHighlight");
          if (0 === JJ.length) return;
          const ZJ = Math.min(MJ, JJ.length - 1);
          dJ(ZJ), JJ.forEach((JJ => {
            JJ.classList.remove("DocsHighlightActive")
          })), JJ[ZJ].classList.add("DocsHighlightActive"), JJ[ZJ].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [MJ, JZ]);
        const eZ = (0, eJ.useCallback)((JJ => {
            if (!QJ.current) return;
            const ZJ = QJ.current.querySelectorAll(".DocsHighlight");
            if (0 === ZJ.length) return;
            const cJ = (kJ + JJ + ZJ.length) % ZJ.length;
            dJ(cJ), YJ(cJ)
          }), [kJ]),
          sZ = (0, eJ.useCallback)((JJ => {
            var ZJ;
            const cJ = null === (ZJ = wJ[JJ]) || void 0 === ZJ ? void 0 : ZJ.tabStep;
            cJ && cJ === DJ && (0, IJ.d)(cJ), JJ !== aJ ? (OJ(!0), vJ(JJ), dJ(0), QJ.current && (QJ.current.scrollTop = 0), fJ && YJ(0)) : OJ(!uJ)
          }), [fJ, aJ, uJ, DJ]),
          nZ = (0, eJ.useCallback)((JJ => {
            var ZJ;
            const cJ = Array.from((null === (ZJ = QJ.current) || void 0 === ZJ ? void 0 : ZJ.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ZJ => {
              var cJ;
              return null === (cJ = ZJ.textContent) || void 0 === cJ ? void 0 : cJ.includes(JJ)
            }));
            cJ && cJ.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [QJ]),
          WZ = (0, eJ.useCallback)((JJ => {
            var ZJ, cJ;
            const eJ = null !== (ZJ = null === (cJ = zJ.current) || void 0 === cJ ? void 0 : cJ.clientWidth) && void 0 !== ZJ ? ZJ : window.innerWidth,
              sJ = Math.max(120, eJ - 200);
            return Math.min(Math.max(JJ, 120), sJ)
          }), []),
          PZ = (0, eJ.useCallback)((() => {
            var JJ;
            NJ.current && (NJ.current = !1, null === (JJ = zJ.current) || void 0 === JJ || JJ.classList.remove("DocsSidebarResizing"))
          }), []),
          xZ = (0, eJ.useCallback)((JJ => {
            var ZJ;
            JJ.preventDefault(), NJ.current = !0, null === (ZJ = zJ.current) || void 0 === ZJ || ZJ.classList.add("DocsSidebarResizing")
          }), []);
        (0, eJ.useEffect)((() => {
          const JJ = zJ.current,
            ZJ = JJ => {
              if (!NJ.current || !zJ.current) return;
              const ZJ = zJ.current.getBoundingClientRect().left;
              lJ(WZ(JJ.clientX - ZJ))
            };
          return window.addEventListener("mousemove", ZJ), window.addEventListener("mouseup", PZ), () => {
            window.removeEventListener("mousemove", ZJ), window.removeEventListener("mouseup", PZ), null === JJ || void 0 === JJ || JJ.classList.remove("DocsSidebarResizing")
          }
        }), [WZ, PZ]);
        const FZ = (0, eJ.useCallback)((JJ => {
          if (JJ) {
            const [ZJ, cJ] = JJ.slice(1).split("-");
            cJ && (yJ.current = {
              docId: ZJ,
              subsection: cJ
            }), ZJ && sZ(ZJ)
          }
        }), [sZ]);
        (0, eJ.useEffect)((() => {
          const JJ = yJ.current;
          JJ && aJ === JJ.docId && (setTimeout((() => {
            nZ(JJ.subsection)
          }), 0), yJ.current = null)
        })), (0, eJ.useEffect)((() => {
          if (!QJ.current) return;
          QJ.current.querySelectorAll("a.DocsAnchor").forEach((JJ => {
            JJ.addEventListener("click", (ZJ => {
              ZJ.preventDefault(), FZ(JJ.dataset.id)
            }))
          }))
        }), [aJ, FZ]);
        const iZ = Object.values(wJ).find((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.pageStep) === DJ));
        return (0, RJ.jsx)(jJ.l, {
          tutorial: "docsOverview",
          step: null !== (LJ = null === iZ || void 0 === iZ ? void 0 : iZ.pageStep) && void 0 !== LJ ? LJ : "docsPanel",
          text: TJ(null !== (AJ = null === iZ || void 0 === iZ ? void 0 : iZ.pageText) && void 0 !== AJ ? AJ : "codeEditor:tutorialDocsPanel"),
          enabled: HJ,
          placement: "left",
          onPrevious: iZ ? void 0 : EJ,
          children: (0, RJ.jsxs)("div", {
            className: "DocsPanel",
            ref: zJ,
            children: [(0, RJ.jsxs)("div", {
              className: "DocsSidebar",
              style: {
                width: KJ,
                minWidth: KJ,
                maxWidth: KJ
              },
              children: [(0, RJ.jsx)(nJ.d, {
                className: "DocsSearch",
                placeholderText: "\ud83d\udd0e Search docs...",
                onValueChange: JJ => {
                  GJ(JJ), dJ(0), YJ(0)
                }
              }, BJ), (0, RJ.jsx)("div", {
                className: "DocsNavList",
                children: fJ ? XJ.map((JJ => (0, RJ.jsxs)("div", {
                  className: PJ()("DocsNavItem", "SearchResult", {
                    Active: JJ.doc.id === (null === UJ || void 0 === UJ ? void 0 : UJ.id)
                  }),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    sZ(JJ.doc.id)
                  },
                  children: [(0, RJ.jsxs)("div", {
                    className: "SearchResultTitle",
                    children: [JJ.doc.title, (0, RJ.jsx)("span", {
                      className: "SearchResultCount",
                      children: JJ.matchCount
                    })]
                  }), (0, RJ.jsx)("div", {
                    className: "SearchResultSnippet",
                    children: gJ(JJ.snippet, VJ)
                  })]
                }, JJ.doc.id))) : sJ.c.map((JJ => {
                  const ZJ = (0, RJ.jsxs)("div", {
                      className: PJ()("DocsNavItem", {
                        Active: JJ.id === (null === UJ || void 0 === UJ ? void 0 : UJ.id)
                      }),
                      "data-pad-focusable": !0,
                      onClick: () => {
                        sZ(JJ.id)
                      },
                      children: [(0, RJ.jsx)("span", {
                        className: "DocsNavItemTitle",
                        children: JJ.title
                      }), JJ.subsections && JJ.id === (null === UJ || void 0 === UJ ? void 0 : UJ.id) && uJ && (0, RJ.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, RJ.jsx)(pJ.e, {
                          name: "angle-down"
                        })
                      }), JJ.subsections && (JJ.id !== (null === UJ || void 0 === UJ ? void 0 : UJ.id) || !uJ) && (0, RJ.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, RJ.jsx)(pJ.e, {
                          name: "angle-up"
                        })
                      })]
                    }),
                    cJ = wJ[JJ.id];
                  return (0, RJ.jsxs)(eJ.Fragment, {
                    children: [cJ && (0, RJ.jsx)(jJ.l, {
                      tutorial: "docsOverview",
                      step: cJ.tabStep,
                      text: TJ(cJ.tabText),
                      enabled: HJ,
                      placement: "left",
                      waitForClick: !0,
                      children: ZJ
                    }), !cJ && ZJ, uJ && JJ.subsections && JJ.id === (null === UJ || void 0 === UJ ? void 0 : UJ.id) && JJ.subsections.map((JJ => (0, RJ.jsx)("div", {
                      className: "DocsNavItem DocsSubsection",
                      "data-pad-focusable": !0,
                      onClick: () => {
                        nZ(JJ)
                      },
                      children: JJ
                    }, JJ)))]
                  }, JJ.id)
                }))
              }), (0, RJ.jsx)("div", {
                className: "DocsSidebarButtonContainer",
                children: (0, RJ.jsx)(qJ.e, {
                  tooltipInner: TJ("codeEditor:popOutDocsTooltip"),
                  placement: "top",
                  children: (0, RJ.jsx)(xJ.e, {
                    className: "DocsSidebarButton",
                    onClick: bJ,
                    children: TJ("codeEditor:popOutDocs")
                  })
                })
              })]
            }), (0, RJ.jsx)("div", {
              className: "DocsSidebarResizeHandle",
              onMouseDown: xZ
            }), (0, RJ.jsxs)("div", {
              className: "DocsContentWrapper",
              children: [fJ && ZZ > 0 && (0, RJ.jsxs)("div", {
                className: "DocsMatchNav",
                children: [(0, RJ.jsxs)("span", {
                  className: "DocsMatchNavLabel",
                  children: [kJ + 1, " / ", ZZ]
                }), (0, RJ.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    eZ(-1)
                  },
                  children: "\u25b2"
                }), (0, RJ.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    eZ(1)
                  },
                  children: "\u25bc"
                })]
              }), (0, RJ.jsx)("div", {
                className: "DocsContent",
                ref: QJ,
                dangerouslySetInnerHTML: {
                  __html: JZ
                }
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);