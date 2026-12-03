export const id = 654;
export const ids = [654];
export const modules = {
  56401: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => sU
    });
    var tU = FU(55),
      aU = FU(6373),
      gU = FU(2075),
      pU = FU(1331),
      nU = FU.n(pU),
      NU = FU(1796),
      dU = FU(1424),
      AU = FU(6356),
      oU = FU(6362),
      WU = FU(6369),
      KU = FU(1548);

    function xU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    AU.e.registerLanguage("javascript", oU.c), AU.e.registerLanguage("typescript", WU.d);

    function LU(UU, uU) {
      const FU = xU(UU).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${uU}" title="${FU}" aria-label="${FU}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function eU(UU, uU) {
      const FU = [],
        tU = UU.toLowerCase(),
        aU = uU.toLowerCase();
      let gU = 0;
      for (; gU < UU.length;) {
        const pU = tU.indexOf(aU, gU);
        if (-1 === pU) {
          FU.push(UU.slice(gU));
          break
        }
        pU > gU && FU.push(UU.slice(gU, pU)), FU.push((0, KU.jsx)("mark", {
          className: "DocsHighlight",
          children: UU.slice(pU, pU + uU.length)
        }, pU)), gU = pU + uU.length
      }
      return FU
    }
    var bU = FU(1712),
      qU = FU(1679),
      CU = FU(40196),
      vU = FU(40200);
    const iU = {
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
      sU = (0, tU.memo)((function(UU) {
        var uU, FU, pU, oU, WU, sU, GU;
        let {
          popOutDocs: PU,
          hideDocs: hU,
          tutorialEnabled: EU
        } = UU;
        const [yU, cU] = (0, tU.useState)(aU.e[0].id), zU = (0, tU.useRef)(null), JU = (0, tU.useRef)(null), [SU, ZU] = (0, tU.useState)(""), [jU, QU] = (0, tU.useState)(0), [rU, IU] = (0, tU.useState)(null), [kU, BU] = (0, tU.useState)(!1), [MU, XU] = (0, tU.useState)(160), RU = (0, tU.useRef)(!1), fU = (0, tU.useRef)(null), lU = (0, CU.l)("docsOverview"), [OU, TU] = (0, tU.useState)(0), HU = Object.values(iU).some((UU => (null === UU || void 0 === UU ? void 0 : UU.tabStep) === lU));
        (0, tU.useEffect)((() => {
          HU && SU.length > 0 && (ZU(""), TU((UU => UU + 1)))
        }), [HU, SU]);
        const mU = SU.length > 0,
          wU = (0, tU.useMemo)((() => function(UU) {
            if (!UU) return [];
            const uU = UU.toLowerCase(),
              FU = [];
            for (const tU of aU.e) {
              const UU = tU.content.toLowerCase();
              let aU = 0,
                gU = -1,
                pU = 0,
                nU = UU.indexOf(uU, pU);
              for (; - 1 !== nU;) - 1 === gU && (gU = nU), aU++, pU = nU + uU.length, nU = UU.indexOf(uU, pU);
              if (0 === aU) continue;
              const NU = Math.max(0, gU - 40),
                dU = Math.min(tU.content.length, gU + uU.length + 40),
                AU = (NU > 0 ? "..." : "") + tU.content.slice(NU, dU).replace(/\n/g, " ") + (dU < tU.content.length ? "..." : "");
              FU.push({
                doc: tU,
                matchCount: aU,
                snippet: AU
              })
            }
            return FU.sort(((UU, uU) => uU.matchCount - UU.matchCount)), FU
          }(SU)), [SU]),
          YU = mU ? null !== (uU = null !== (FU = null === (pU = wU.find((UU => UU.doc.id === yU))) || void 0 === pU ? void 0 : pU.doc) && void 0 !== FU ? FU : null === (oU = wU[0]) || void 0 === oU ? void 0 : oU.doc) && void 0 !== uU ? uU : null : null !== (WU = aU.e.find((UU => UU.id === yU))) && void 0 !== WU ? WU : aU.e[0],
          {
            t: VU
          } = (0, dU.C)(),
          DU = VU("codeEditor:copySnippet"),
          Uu = (0, tU.useMemo)((() => YU ? function(UU, uU, FU, tU) {
            let aU = uU;
            aU = aU.replace(/\r\n/g, "\n");
            const gU = [];
            aU = aU.replace(/```(\w*)\n([\s\S]*?)```/g, ((UU, uU, tU) => {
              const aU = gU.length;
              let pU = xU(tU);
              try {
                pU = AU.e.highlight(tU.trimEnd(), {
                  language: uU
                }).value
              } catch (nU) {
                console.warn("Could not highlight documentation code block", nU)
              }
              return gU.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${uU}"><code>${pU}</code></pre>${LU(FU,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${aU}\0`
            })), aU = aU.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((uU, tU, aU) => {
              const pU = gU.length,
                nU = 2 === tU.length ? aU.replace(/^ (.*) $/, "$1") : aU;
              let NU = xU(nU);
              try {
                "apiReference" !== UU && "callbacks" !== UU || (NU = AU.e.highlight(nU.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (dU) {
                console.warn("Could not highlight documentation snippet", dU)
              }
              return gU.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${NU}</code>${LU(FU,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${pU}\0`
            })), aU = xU(aU), aU = aU.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), aU = aU.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), aU = aU.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), aU = aU.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), aU = aU.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), aU = aU.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((UU, uU, FU) => FU.startsWith("#") ? `<a class="DocsAnchor" data-id="${FU}">${uU}</a>` : `<a href="${FU}" target="_blank" rel="noopener noreferrer">${uU}</a>`)), aU = aU.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((UU, uU, FU, tU) => `<table class="DocsTable"><thead><tr>${uU.split("|").slice(1,-1).map((UU=>`<th>${UU.trim()}</th>`)).join("")}</tr></thead><tbody>${tU.trim().split("\n").map((UU=>`<tr>${UU.split("|").slice(1,-1).map((UU=>`<td>${UU.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), aU = aU.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((UU, uU) => function(UU, uU) {
              const FU = "*" === uU,
                tU = [];
              for (const nU of UU.split("\n")) {
                const UU = nU.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                UU && tU.push({
                  indent: UU[1].replace(/\t/g, "  ").length,
                  content: UU[2]
                })
              }
              let aU = "";
              const gU = [],
                pU = FU ? "ol" : "ul";
              for (const {
                  indent: nU,
                  content: NU
                }
                of tU) {
                for (; gU.length > 0 && nU < gU[gU.length - 1];) aU += `</${pU}></li>`, gU.pop();
                (0 === gU.length || nU > gU[gU.length - 1]) && (gU.length > 0 && (aU = aU.replace(/<\/li>$/, "")), aU += `<${pU} class="DocsList">`, gU.push(nU)), aU += `<li class="DocsListItem">${NU}</li>`
              }
              for (; gU.length > 0;) aU += `</${pU}>`, gU.pop(), gU.length > 0 && (aU += "</li>");
              return aU
            }(UU, uU))), aU = aU.replace(/\n{2,}/g, "\n<br/>\n");
            for (let pU = 0; pU < gU.length; pU++) aU = aU.replace(`\0PLACEHOLDER_${pU}\0`, gU[pU]);
            if (tU) {
              const UU = xU(tU).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                uU = new RegExp(UU, "gi");
              aU = aU.replace(/([^<>]+)(?=<|$)/g, (UU => UU.replace(uU, (UU => `<mark class="DocsHighlight">${UU}</mark>`))))
            }
            return aU
          }(YU.id, YU.content, DU, mU ? SU : void 0) : ""), [YU, DU, mU, SU]);
        (0, tU.useEffect)((() => {
          const UU = JU.current;
          if (!UU) return;
          const uU = UU => {
            var uU, FU, tU, aU, gU;
            const pU = null === (uU = (FU = UU.target).closest) || void 0 === uU ? void 0 : uU.call(FU, ".DocsCopyButton");
            if (!pU) return;
            UU.preventDefault(), UU.stopPropagation();
            const nU = null !== (tU = null === (aU = pU.parentElement) || void 0 === aU || null === (gU = aU.querySelector("code")) || void 0 === gU ? void 0 : gU.textContent) && void 0 !== tU ? tU : "";
            navigator.clipboard.writeText(nU.trimEnd()).then((() => {
              pU.classList.add("Copied"), setTimeout((() => {
                pU.classList.remove("Copied")
              }), 1500)
            })).catch((UU => {
              console.warn("Could not copy documentation code", UU)
            }))
          };
          return UU.addEventListener("click", uU, !0), () => {
            UU.removeEventListener("click", uU, !0)
          }
        }), []);
        const [uu, Fu] = (0, tU.useState)(0);
        (0, tU.useEffect)((() => {
          if (!mU || !JU.current) return void Fu(0);
          const UU = JU.current.querySelectorAll(".DocsHighlight").length;
          Fu(UU)
        }), [mU, Uu]), (0, tU.useEffect)((() => {
          if (null === rU || !JU.current) return;
          IU(null);
          const UU = JU.current.querySelectorAll(".DocsHighlight");
          if (0 === UU.length) return;
          const uU = Math.min(rU, UU.length - 1);
          QU(uU), UU.forEach((UU => {
            UU.classList.remove("DocsHighlightActive")
          })), UU[uU].classList.add("DocsHighlightActive"), UU[uU].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [rU, Uu]);
        const tu = (0, tU.useCallback)((UU => {
            if (!JU.current) return;
            const uU = JU.current.querySelectorAll(".DocsHighlight");
            if (0 === uU.length) return;
            const FU = (jU + UU + uU.length) % uU.length;
            QU(FU), IU(FU)
          }), [jU]),
          au = (0, tU.useCallback)((UU => {
            var uU;
            const FU = null === (uU = iU[UU]) || void 0 === uU ? void 0 : uU.tabStep;
            FU && FU === lU && (0, vU.d)(FU), UU !== yU ? (BU(!0), cU(UU), QU(0), JU.current && (JU.current.scrollTop = 0), mU && IU(0)) : BU(!kU)
          }), [mU, yU, kU, lU]),
          gu = (0, tU.useCallback)((UU => {
            var uU;
            const FU = Array.from((null === (uU = JU.current) || void 0 === uU ? void 0 : uU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((uU => {
              var FU;
              return null === (FU = uU.textContent) || void 0 === FU ? void 0 : FU.includes(UU)
            }));
            FU && FU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [JU]),
          pu = (0, tU.useCallback)((UU => {
            var uU, FU;
            const tU = null !== (uU = null === (FU = zU.current) || void 0 === FU ? void 0 : FU.clientWidth) && void 0 !== uU ? uU : window.innerWidth,
              aU = Math.max(120, tU - 200);
            return Math.min(Math.max(UU, 120), aU)
          }), []),
          nu = (0, tU.useCallback)((() => {
            var UU;
            RU.current && (RU.current = !1, null === (UU = zU.current) || void 0 === UU || UU.classList.remove("DocsSidebarResizing"))
          }), []),
          Nu = (0, tU.useCallback)((UU => {
            var uU;
            UU.preventDefault(), RU.current = !0, null === (uU = zU.current) || void 0 === uU || uU.classList.add("DocsSidebarResizing")
          }), []);
        (0, tU.useEffect)((() => {
          const UU = zU.current,
            uU = UU => {
              if (!RU.current || !zU.current) return;
              const uU = zU.current.getBoundingClientRect().left;
              XU(pu(UU.clientX - uU))
            };
          return window.addEventListener("mousemove", uU), window.addEventListener("mouseup", nu), () => {
            window.removeEventListener("mousemove", uU), window.removeEventListener("mouseup", nu), null === UU || void 0 === UU || UU.classList.remove("DocsSidebarResizing")
          }
        }), [pu, nu]);
        const du = (0, tU.useCallback)((UU => {
          if (UU) {
            const [uU, FU] = UU.slice(1).split("-");
            FU && (fU.current = {
              docId: uU,
              subsection: FU
            }), uU && au(uU)
          }
        }), [au]);
        (0, tU.useEffect)((() => {
          const UU = fU.current;
          UU && yU === UU.docId && (setTimeout((() => {
            gu(UU.subsection)
          }), 0), fU.current = null)
        })), (0, tU.useEffect)((() => {
          if (!JU.current) return;
          JU.current.querySelectorAll("a.DocsAnchor").forEach((UU => {
            UU.addEventListener("click", (uU => {
              uU.preventDefault(), du(UU.dataset.id)
            }))
          }))
        }), [yU, du]);
        const Au = Object.values(iU).find((UU => (null === UU || void 0 === UU ? void 0 : UU.pageStep) === lU));
        return (0, KU.jsx)(CU.j, {
          tutorial: "docsOverview",
          step: null !== (sU = null === Au || void 0 === Au ? void 0 : Au.pageStep) && void 0 !== sU ? sU : "docsPanel",
          text: VU(null !== (GU = null === Au || void 0 === Au ? void 0 : Au.pageText) && void 0 !== GU ? GU : "codeEditor:tutorialDocsPanel"),
          enabled: EU,
          placement: "left",
          onPrevious: Au ? void 0 : hU,
          children: (0, KU.jsxs)("div", {
            className: "DocsPanel",
            ref: zU,
            children: [(0, KU.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, KU.jsx)("span", {
                className: "DocsPanelTitle",
                children: VU("general:docs")
              })
            }), (0, KU.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, KU.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: MU,
                  minWidth: MU,
                  maxWidth: MU
                },
                children: [(0, KU.jsx)(gU.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: UU => {
                    ZU(UU), QU(0), IU(0)
                  }
                }, OU), (0, KU.jsx)("div", {
                  className: "DocsNavList",
                  children: mU ? wU.map((UU => (0, KU.jsxs)("div", {
                    className: nU()("DocsNavItem", "SearchResult", {
                      Active: UU.doc.id === (null === YU || void 0 === YU ? void 0 : YU.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      au(UU.doc.id)
                    },
                    children: [(0, KU.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [UU.doc.title, (0, KU.jsx)("span", {
                        className: "SearchResultCount",
                        children: UU.matchCount
                      })]
                    }), (0, KU.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: eU(UU.snippet, SU)
                    })]
                  }, UU.doc.id))) : aU.e.map((UU => {
                    const uU = (0, KU.jsxs)("div", {
                        className: nU()("DocsNavItem", {
                          Active: UU.id === (null === YU || void 0 === YU ? void 0 : YU.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          au(UU.id)
                        },
                        children: [(0, KU.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: UU.title
                        }), UU.subsections && UU.id === (null === YU || void 0 === YU ? void 0 : YU.id) && kU && (0, KU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, KU.jsx)(bU.c, {
                            name: "angle-down"
                          })
                        }), UU.subsections && (UU.id !== (null === YU || void 0 === YU ? void 0 : YU.id) || !kU) && (0, KU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, KU.jsx)(bU.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      FU = iU[UU.id];
                    return (0, KU.jsxs)(tU.Fragment, {
                      children: [FU && (0, KU.jsx)(CU.j, {
                        tutorial: "docsOverview",
                        step: FU.tabStep,
                        text: VU(FU.tabText),
                        enabled: EU,
                        placement: "left",
                        waitForClick: !0,
                        children: uU
                      }), !FU && uU, kU && UU.subsections && UU.id === (null === YU || void 0 === YU ? void 0 : YU.id) && UU.subsections.map((UU => (0, KU.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          gu(UU)
                        },
                        children: UU
                      }, UU)))]
                    }, UU.id)
                  }))
                }), (0, KU.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, KU.jsx)(qU.e, {
                    tooltipInner: VU("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, KU.jsx)(NU.f, {
                      className: "DocsSidebarButton",
                      onClick: PU,
                      children: VU("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, KU.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Nu
              }), (0, KU.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [mU && uu > 0 && (0, KU.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, KU.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [jU + 1, " / ", uu]
                  }), (0, KU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      tu(-1)
                    },
                    children: "\u25b2"
                  }), (0, KU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      tu(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, KU.jsx)("div", {
                  className: "DocsContent",
                  ref: JU,
                  dangerouslySetInnerHTML: {
                    __html: Uu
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
for (const UU in modules) Object.freeze(modules[UU]);