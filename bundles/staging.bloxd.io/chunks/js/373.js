export const id = 373;
export const ids = [373];
export const modules = {
  55902: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => SU
    });
    var nU = eU(70),
      FU = eU(7900),
      OU = eU(2351),
      pU = eU(1406),
      KU = eU.n(pU),
      TU = eU(1979),
      wU = eU(1527),
      qU = eU(7881),
      uU = eU(7924),
      AU = eU(7893),
      lU = eU(7898),
      JU = eU(1435);

    function WU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function aU(UU) {
      const jU = [];
      for (const OU of UU.split("\n")) {
        const UU = OU.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        UU && jU.push({
          indent: UU[1].replace(/\t/g, "  ").length,
          marker: UU[2],
          content: UU[3]
        })
      }
      let eU = "";
      const nU = [],
        FU = "-" !== jU[0].marker ? "ol" : "ul";
      for (const {
          indent: OU,
          content: pU
        }
        of jU) {
        for (; nU.length > 0 && OU < nU[nU.length - 1];) eU += `</${FU}></li>`, nU.pop();
        (0 === nU.length || OU > nU[nU.length - 1]) && (nU.length > 0 && (eU = eU.replace(/<\/li>$/, "")), eU += `<${FU} class="DocsList">`, nU.push(OU)), eU += `<li class="DocsListItem">${pU}</li>`
      }
      for (; nU.length > 0;) eU += `</${FU}>`, nU.pop(), nU.length > 0 && (eU += "</li>");
      return eU
    }
    qU.e.registerLanguage("javascript", AU.d), qU.e.registerLanguage("typescript", lU.d);

    function zU(UU, jU) {
      const eU = WU(UU).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${jU}" title="${eU}" aria-label="${eU}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function fU(UU, jU) {
      const eU = [],
        nU = UU.toLowerCase(),
        FU = jU.toLowerCase();
      let OU = 0;
      for (; OU < UU.length;) {
        const pU = nU.indexOf(FU, OU);
        if (-1 === pU) {
          eU.push(UU.slice(OU));
          break
        }
        pU > OU && eU.push(UU.slice(OU, pU)), eU.push((0, JU.jsx)("mark", {
          className: "DocsHighlight",
          children: UU.slice(pU, pU + jU.length)
        }, pU)), OU = pU + jU.length
      }
      return eU
    }
    var tU = eU(1899),
      HU = eU(1863),
      DU = eU(39120),
      RU = eU(39122);
    const LU = {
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
      SU = (0, nU.memo)((function(UU) {
        var jU, eU, pU, AU, lU, SU, cU;
        let {
          popOutDocs: NU,
          hideDocs: XU,
          tutorialEnabled: oU
        } = UU;
        const [EU, BU] = (0, nU.useState)(FU.b[0].id), ZU = (0, nU.useRef)(null), rU = (0, nU.useRef)(null), [YU, IU] = (0, nU.useState)(""), [GU, hU] = (0, nU.useState)(0), [VU, yU] = (0, nU.useState)(null), [iU, gU] = (0, nU.useState)(!1), [QU, CU] = (0, nU.useState)(160), mU = (0, nU.useRef)(!1), kU = (0, nU.useRef)(null), sU = (0, DU.k)("docsOverview"), [bU, MU] = (0, nU.useState)(0), xU = Object.values(LU).some((UU => (null === UU || void 0 === UU ? void 0 : UU.tabStep) === sU));
        (0, nU.useEffect)((() => {
          xU && YU.length > 0 && (IU(""), MU((UU => UU + 1)))
        }), [xU, YU]);
        const vU = YU.length > 0,
          PU = (0, nU.useMemo)((() => function(UU) {
            if (!UU) return [];
            const jU = UU.toLowerCase(),
              eU = [];
            for (const nU of FU.b) {
              const UU = nU.content.toLowerCase();
              let FU = 0,
                OU = -1,
                pU = 0,
                KU = UU.indexOf(jU, pU);
              for (; - 1 !== KU;) - 1 === OU && (OU = KU), FU++, pU = KU + jU.length, KU = UU.indexOf(jU, pU);
              if (0 === FU) continue;
              const TU = Math.max(0, OU - 40),
                wU = Math.min(nU.content.length, OU + jU.length + 40),
                qU = (TU > 0 ? "..." : "") + nU.content.slice(TU, wU).replace(/\n/g, " ") + (wU < nU.content.length ? "..." : "");
              eU.push({
                doc: nU,
                matchCount: FU,
                snippet: qU
              })
            }
            return eU.sort(((UU, jU) => jU.matchCount - UU.matchCount)), eU
          }(YU)), [YU]),
          dU = vU ? null !== (jU = null !== (eU = null === (pU = PU.find((UU => UU.doc.id === EU))) || void 0 === pU ? void 0 : pU.doc) && void 0 !== eU ? eU : null === (AU = PU[0]) || void 0 === AU ? void 0 : AU.doc) && void 0 !== jU ? jU : null : null !== (lU = FU.b.find((UU => UU.id === EU))) && void 0 !== lU ? lU : FU.b[0],
          {
            t: Uj
          } = (0, wU.P)(),
          jj = Uj("codeEditor:copySnippet"),
          ej = (0, nU.useMemo)((() => dU ? function(UU, jU, eU, nU) {
            let FU = jU;
            FU = FU.replace(/\r\n/g, "\n");
            const OU = [];
            FU = FU.replace(/```(\w*)\n([\s\S]*?)```/g, ((UU, jU, nU) => {
              const FU = OU.length;
              let pU = WU(nU);
              try {
                pU = qU.e.highlight(nU.trimEnd(), {
                  language: jU
                }).value
              } catch (KU) {
                console.warn("Could not highlight documentation code block", KU)
              }
              return OU.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${jU}"><code>${pU}</code></pre>${zU(eU,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${FU}\0`
            })), FU = FU.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((jU, nU, FU) => {
              const pU = OU.length,
                KU = 2 === nU.length ? FU.replace(/^ (.*) $/, "$1") : FU;
              let TU = WU(KU);
              try {
                "apiReference" !== UU && "callbacks" !== UU || (TU = qU.e.highlight(KU.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (wU) {
                console.warn("Could not highlight documentation snippet", wU)
              }
              return OU.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${TU}</code>${zU(eU,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${pU}\0`
            })), FU = WU(FU), FU = FU.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), FU = FU.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), FU = FU.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), FU = FU.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), FU = FU.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), FU = FU.replace(new RegExp(uU.c.source, "gm"), ((UU, jU, eU) => `<img class="DocsImage" src="${eU}" alt="${jU.replace(/"/g,"&quot;")}" loading="lazy">`)), FU = FU.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((UU, jU, eU) => eU.startsWith("#") ? `<a class="DocsAnchor" data-id="${eU}">${jU}</a>` : `<a href="${eU}" target="_blank" rel="noopener noreferrer">${jU}</a>`)), FU = FU.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((UU, jU, eU, nU) => `<table class="DocsTable"><thead><tr>${jU.split("|").slice(1,-1).map((UU=>`<th>${UU.trim()}</th>`)).join("")}</tr></thead><tbody>${nU.trim().split("\n").map((UU=>`<tr>${UU.split("|").slice(1,-1).map((UU=>`<td>${UU.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), FU = FU.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, aU), FU = FU.replace(/\n{2,}/g, "\n<br/>\n");
            for (let pU = 0; pU < OU.length; pU++) FU = FU.replace(`\0PLACEHOLDER_${pU}\0`, OU[pU]);
            if (nU) {
              const UU = WU(nU).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                jU = new RegExp(UU, "gi");
              FU = FU.replace(/([^<>]+)(?=<|$)/g, (UU => UU.replace(jU, (UU => `<mark class="DocsHighlight">${UU}</mark>`))))
            }
            return FU
          }(dU.id, dU.content, jj, vU ? YU : void 0) : ""), [dU, jj, vU, YU]);
        (0, nU.useEffect)((() => {
          const UU = rU.current;
          if (!UU) return;
          const jU = UU => {
            var jU, eU, nU, FU, OU;
            const pU = null === (jU = (eU = UU.target).closest) || void 0 === jU ? void 0 : jU.call(eU, ".DocsCopyButton");
            if (!pU) return;
            UU.preventDefault(), UU.stopPropagation();
            const KU = null !== (nU = null === (FU = pU.parentElement) || void 0 === FU || null === (OU = FU.querySelector("code")) || void 0 === OU ? void 0 : OU.textContent) && void 0 !== nU ? nU : "";
            navigator.clipboard.writeText(KU.trimEnd()).then((() => {
              pU.classList.add("Copied"), setTimeout((() => {
                pU.classList.remove("Copied")
              }), 1500)
            })).catch((UU => {
              console.warn("Could not copy documentation code", UU)
            }))
          };
          return UU.addEventListener("click", jU, !0), () => {
            UU.removeEventListener("click", jU, !0)
          }
        }), []);
        const [nj, Fj] = (0, nU.useState)(0);
        (0, nU.useEffect)((() => {
          if (!vU || !rU.current) return void Fj(0);
          const UU = rU.current.querySelectorAll(".DocsHighlight").length;
          Fj(UU)
        }), [vU, ej]), (0, nU.useEffect)((() => {
          if (null === VU || !rU.current) return;
          yU(null);
          const UU = rU.current.querySelectorAll(".DocsHighlight");
          if (0 === UU.length) return;
          const jU = Math.min(VU, UU.length - 1);
          hU(jU), UU.forEach((UU => {
            UU.classList.remove("DocsHighlightActive")
          })), UU[jU].classList.add("DocsHighlightActive"), UU[jU].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [VU, ej]);
        const Oj = (0, nU.useCallback)((UU => {
            if (!rU.current) return;
            const jU = rU.current.querySelectorAll(".DocsHighlight");
            if (0 === jU.length) return;
            const eU = (GU + UU + jU.length) % jU.length;
            hU(eU), yU(eU)
          }), [GU]),
          pj = (0, nU.useCallback)((UU => {
            var jU;
            const eU = null === (jU = LU[UU]) || void 0 === jU ? void 0 : jU.tabStep;
            eU && eU === sU && (0, RU.c)(eU), UU !== EU ? (gU(!0), BU(UU), hU(0), rU.current && (rU.current.scrollTop = 0), vU && yU(0)) : gU(!iU)
          }), [vU, EU, iU, sU]),
          Kj = (0, nU.useCallback)((UU => {
            var jU;
            const eU = Array.from((null === (jU = rU.current) || void 0 === jU ? void 0 : jU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((jU => {
              var eU;
              return null === (eU = jU.textContent) || void 0 === eU ? void 0 : eU.includes(UU)
            }));
            eU && eU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [rU]),
          Tj = (0, nU.useCallback)((UU => {
            var jU, eU;
            const nU = null !== (jU = null === (eU = ZU.current) || void 0 === eU ? void 0 : eU.clientWidth) && void 0 !== jU ? jU : window.innerWidth,
              FU = Math.max(120, nU - 200);
            return Math.min(Math.max(UU, 120), FU)
          }), []),
          wj = (0, nU.useCallback)((() => {
            var UU;
            mU.current && (mU.current = !1, null === (UU = ZU.current) || void 0 === UU || UU.classList.remove("DocsSidebarResizing"))
          }), []),
          qj = (0, nU.useCallback)((UU => {
            var jU;
            UU.preventDefault(), mU.current = !0, null === (jU = ZU.current) || void 0 === jU || jU.classList.add("DocsSidebarResizing")
          }), []);
        (0, nU.useEffect)((() => {
          const UU = ZU.current,
            jU = UU => {
              if (!mU.current || !ZU.current) return;
              const jU = ZU.current.getBoundingClientRect().left;
              CU(Tj(UU.clientX - jU))
            };
          return window.addEventListener("mousemove", jU), window.addEventListener("mouseup", wj), () => {
            window.removeEventListener("mousemove", jU), window.removeEventListener("mouseup", wj), null === UU || void 0 === UU || UU.classList.remove("DocsSidebarResizing")
          }
        }), [Tj, wj]);
        const uj = (0, nU.useCallback)((UU => {
          if (UU) {
            const [jU, eU] = UU.slice(1).split("-");
            eU && (kU.current = {
              docId: jU,
              subsection: eU
            }), jU && pj(jU)
          }
        }), [pj]);
        (0, nU.useEffect)((() => {
          const UU = kU.current;
          UU && EU === UU.docId && (setTimeout((() => {
            Kj(UU.subsection)
          }), 0), kU.current = null)
        })), (0, nU.useEffect)((() => {
          if (!rU.current) return;
          rU.current.querySelectorAll("a.DocsAnchor").forEach((UU => {
            UU.addEventListener("click", (jU => {
              jU.preventDefault(), uj(UU.dataset.id)
            }))
          }))
        }), [EU, uj]);
        const Aj = Object.values(LU).find((UU => (null === UU || void 0 === UU ? void 0 : UU.pageStep) === sU));
        return (0, JU.jsx)(DU.j, {
          tutorial: "docsOverview",
          step: null !== (SU = null === Aj || void 0 === Aj ? void 0 : Aj.pageStep) && void 0 !== SU ? SU : "docsPanel",
          text: Uj(null !== (cU = null === Aj || void 0 === Aj ? void 0 : Aj.pageText) && void 0 !== cU ? cU : "codeEditor:tutorialDocsPanel"),
          enabled: oU,
          placement: "left",
          onPrevious: Aj ? void 0 : XU,
          children: (0, JU.jsxs)("div", {
            className: "DocsPanel",
            ref: ZU,
            children: [(0, JU.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, JU.jsx)("span", {
                className: "DocsPanelTitle",
                children: Uj("general:docs")
              })
            }), (0, JU.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, JU.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: QU,
                  minWidth: QU,
                  maxWidth: QU
                },
                children: [(0, JU.jsx)(OU.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: UU => {
                    IU(UU), hU(0), yU(0)
                  }
                }, bU), (0, JU.jsx)("div", {
                  className: "DocsNavList",
                  children: vU ? PU.map((UU => (0, JU.jsxs)("div", {
                    className: KU()("DocsNavItem", "SearchResult", {
                      Active: UU.doc.id === (null === dU || void 0 === dU ? void 0 : dU.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      pj(UU.doc.id)
                    },
                    children: [(0, JU.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [UU.doc.title, (0, JU.jsx)("span", {
                        className: "SearchResultCount",
                        children: UU.matchCount
                      })]
                    }), (0, JU.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: fU(UU.snippet, YU)
                    })]
                  }, UU.doc.id))) : FU.b.map((UU => {
                    const jU = (0, JU.jsxs)("div", {
                        className: KU()("DocsNavItem", {
                          Active: UU.id === (null === dU || void 0 === dU ? void 0 : dU.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          pj(UU.id)
                        },
                        children: [(0, JU.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: UU.title
                        }), UU.subsections && UU.id === (null === dU || void 0 === dU ? void 0 : dU.id) && iU && (0, JU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, JU.jsx)(tU.c, {
                            name: "angle-down"
                          })
                        }), UU.subsections && (UU.id !== (null === dU || void 0 === dU ? void 0 : dU.id) || !iU) && (0, JU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, JU.jsx)(tU.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      eU = LU[UU.id];
                    return (0, JU.jsxs)(nU.Fragment, {
                      children: [eU && (0, JU.jsx)(DU.j, {
                        tutorial: "docsOverview",
                        step: eU.tabStep,
                        text: Uj(eU.tabText),
                        enabled: oU,
                        placement: "left",
                        waitForClick: !0,
                        children: jU
                      }), !eU && jU, iU && UU.subsections && UU.id === (null === dU || void 0 === dU ? void 0 : dU.id) && UU.subsections.map((UU => (0, JU.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Kj(UU)
                        },
                        children: UU
                      }, UU)))]
                    }, UU.id)
                  }))
                }), (0, JU.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, JU.jsx)(HU.f, {
                    tooltipInner: Uj("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, JU.jsx)(TU.f, {
                      className: "DocsSidebarButton",
                      onClick: NU,
                      children: Uj("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, JU.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: qj
              }), (0, JU.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [vU && nj > 0 && (0, JU.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, JU.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [GU + 1, " / ", nj]
                  }), (0, JU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Oj(-1)
                    },
                    children: "\u25b2"
                  }), (0, JU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Oj(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, JU.jsx)("div", {
                  className: "DocsContent",
                  ref: rU,
                  dangerouslySetInnerHTML: {
                    __html: ej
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