export const id = 651;
export const ids = [651];
export const modules = {
  55924: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => sU
    });
    var qU = yU(68),
      RU = yU(6242),
      DU = yU(2028),
      VU = yU(1350),
      kU = yU.n(VU),
      MU = yU(1799),
      ZU = yU(1440),
      nU = yU(6233),
      TU = yU(6238),
      hU = yU(6240),
      PU = yU(1548);

    function pU(UU) {
      return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    nU.e.registerLanguage("javascript", TU.d), nU.e.registerLanguage("typescript", hU.d);

    function mU(UU, oU) {
      const yU = pU(UU).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${oU}" title="${yU}" aria-label="${yU}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function CU(UU, oU) {
      const yU = [],
        qU = UU.toLowerCase(),
        RU = oU.toLowerCase();
      let DU = 0;
      for (; DU < UU.length;) {
        const VU = qU.indexOf(RU, DU);
        if (-1 === VU) {
          yU.push(UU.slice(DU));
          break
        }
        VU > DU && yU.push(UU.slice(DU, VU)), yU.push((0, PU.jsx)("mark", {
          className: "DocsHighlight",
          children: UU.slice(VU, VU + oU.length)
        }, VU)), DU = VU + oU.length
      }
      return yU
    }
    var wU = yU(1721),
      KU = yU(1695),
      FU = yU(39795),
      eU = yU(39804);
    const lU = {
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
      sU = (0, qU.memo)((function(UU) {
        var oU, yU, VU, TU, hU, sU, rU;
        let {
          popOutDocs: aU,
          hideDocs: OU,
          tutorialEnabled: JU
        } = UU;
        const [GU, YU] = (0, qU.useState)(RU.e[0].id), QU = (0, qU.useRef)(null), AU = (0, qU.useRef)(null), [HU, bU] = (0, qU.useState)(""), [xU, NU] = (0, qU.useState)(0), [zU, vU] = (0, qU.useState)(null), [tU, gU] = (0, qU.useState)(!1), [LU, IU] = (0, qU.useState)(160), BU = (0, qU.useRef)(!1), jU = (0, qU.useRef)(null), SU = (0, FU.j)("docsOverview"), [dU, uU] = (0, qU.useState)(0), XU = Object.values(lU).some((UU => (null === UU || void 0 === UU ? void 0 : UU.tabStep) === SU));
        (0, qU.useEffect)((() => {
          XU && HU.length > 0 && (bU(""), uU((UU => UU + 1)))
        }), [XU, HU]);
        const EU = HU.length > 0,
          WU = (0, qU.useMemo)((() => function(UU) {
            if (!UU) return [];
            const oU = UU.toLowerCase(),
              yU = [];
            for (const qU of RU.e) {
              const UU = qU.content.toLowerCase();
              let RU = 0,
                DU = -1,
                VU = 0,
                kU = UU.indexOf(oU, VU);
              for (; - 1 !== kU;) - 1 === DU && (DU = kU), RU++, VU = kU + oU.length, kU = UU.indexOf(oU, VU);
              if (0 === RU) continue;
              const MU = Math.max(0, DU - 40),
                ZU = Math.min(qU.content.length, DU + oU.length + 40),
                nU = (MU > 0 ? "..." : "") + qU.content.slice(MU, ZU).replace(/\n/g, " ") + (ZU < qU.content.length ? "..." : "");
              yU.push({
                doc: qU,
                matchCount: RU,
                snippet: nU
              })
            }
            return yU.sort(((UU, oU) => oU.matchCount - UU.matchCount)), yU
          }(HU)), [HU]),
          cU = EU ? null !== (oU = null !== (yU = null === (VU = WU.find((UU => UU.doc.id === GU))) || void 0 === VU ? void 0 : VU.doc) && void 0 !== yU ? yU : null === (TU = WU[0]) || void 0 === TU ? void 0 : TU.doc) && void 0 !== oU ? oU : null : null !== (hU = RU.e.find((UU => UU.id === GU))) && void 0 !== hU ? hU : RU.e[0],
          {
            t: iU
          } = (0, ZU.J)(),
          fU = iU("codeEditor:copySnippet"),
          Uo = (0, qU.useMemo)((() => cU ? function(UU, oU, yU, qU) {
            let RU = oU;
            RU = RU.replace(/\r\n/g, "\n");
            const DU = [];
            RU = RU.replace(/```(\w*)\n([\s\S]*?)```/g, ((UU, oU, qU) => {
              const RU = DU.length;
              let VU = pU(qU);
              try {
                VU = nU.e.highlight(qU.trimEnd(), {
                  language: oU
                }).value
              } catch (kU) {
                console.warn("Could not highlight documentation code block", kU)
              }
              return DU.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${oU}"><code>${VU}</code></pre>${mU(yU,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${RU}\0`
            })), RU = RU.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((oU, qU, RU) => {
              const VU = DU.length,
                kU = 2 === qU.length ? RU.replace(/^ (.*) $/, "$1") : RU;
              let MU = pU(kU);
              try {
                "apiReference" !== UU && "callbacks" !== UU || (MU = nU.e.highlight(kU.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (ZU) {
                console.warn("Could not highlight documentation snippet", ZU)
              }
              return DU.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${MU}</code>${mU(yU,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${VU}\0`
            })), RU = pU(RU), RU = RU.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), RU = RU.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), RU = RU.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), RU = RU.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), RU = RU.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), RU = RU.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((UU, oU, yU) => yU.startsWith("#") ? `<a class="DocsAnchor" data-id="${yU}">${oU}</a>` : `<a href="${yU}" target="_blank" rel="noopener noreferrer">${oU}</a>`)), RU = RU.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((UU, oU, yU, qU) => `<table class="DocsTable"><thead><tr>${oU.split("|").slice(1,-1).map((UU=>`<th>${UU.trim()}</th>`)).join("")}</tr></thead><tbody>${qU.trim().split("\n").map((UU=>`<tr>${UU.split("|").slice(1,-1).map((UU=>`<td>${UU.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), RU = RU.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((UU, oU) => function(UU, oU) {
              const yU = "*" === oU,
                qU = [];
              for (const kU of UU.split("\n")) {
                const UU = kU.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                UU && qU.push({
                  indent: UU[1].replace(/\t/g, "  ").length,
                  content: UU[2]
                })
              }
              let RU = "";
              const DU = [],
                VU = yU ? "ol" : "ul";
              for (const {
                  indent: kU,
                  content: MU
                }
                of qU) {
                for (; DU.length > 0 && kU < DU[DU.length - 1];) RU += `</${VU}></li>`, DU.pop();
                (0 === DU.length || kU > DU[DU.length - 1]) && (DU.length > 0 && (RU = RU.replace(/<\/li>$/, "")), RU += `<${VU} class="DocsList">`, DU.push(kU)), RU += `<li class="DocsListItem">${MU}</li>`
              }
              for (; DU.length > 0;) RU += `</${VU}>`, DU.pop(), DU.length > 0 && (RU += "</li>");
              return RU
            }(UU, oU))), RU = RU.replace(/\n{2,}/g, "\n<br/>\n");
            for (let VU = 0; VU < DU.length; VU++) RU = RU.replace(`\0PLACEHOLDER_${VU}\0`, DU[VU]);
            if (qU) {
              const UU = pU(qU).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                oU = new RegExp(UU, "gi");
              RU = RU.replace(/([^<>]+)(?=<|$)/g, (UU => UU.replace(oU, (UU => `<mark class="DocsHighlight">${UU}</mark>`))))
            }
            return RU
          }(cU.id, cU.content, fU, EU ? HU : void 0) : ""), [cU, fU, EU, HU]);
        (0, qU.useEffect)((() => {
          const UU = AU.current;
          if (!UU) return;
          const oU = UU => {
            var oU, yU, qU, RU, DU;
            const VU = null === (oU = (yU = UU.target).closest) || void 0 === oU ? void 0 : oU.call(yU, ".DocsCopyButton");
            if (!VU) return;
            UU.preventDefault(), UU.stopPropagation();
            const kU = null !== (qU = null === (RU = VU.parentElement) || void 0 === RU || null === (DU = RU.querySelector("code")) || void 0 === DU ? void 0 : DU.textContent) && void 0 !== qU ? qU : "";
            navigator.clipboard.writeText(kU.trimEnd()).then((() => {
              VU.classList.add("Copied"), setTimeout((() => {
                VU.classList.remove("Copied")
              }), 1500)
            })).catch((UU => {
              console.warn("Could not copy documentation code", UU)
            }))
          };
          return UU.addEventListener("click", oU, !0), () => {
            UU.removeEventListener("click", oU, !0)
          }
        }), []);
        const [oo, yo] = (0, qU.useState)(0);
        (0, qU.useEffect)((() => {
          if (!EU || !AU.current) return void yo(0);
          const UU = AU.current.querySelectorAll(".DocsHighlight").length;
          yo(UU)
        }), [EU, Uo]), (0, qU.useEffect)((() => {
          if (null === zU || !AU.current) return;
          vU(null);
          const UU = AU.current.querySelectorAll(".DocsHighlight");
          if (0 === UU.length) return;
          const oU = Math.min(zU, UU.length - 1);
          NU(oU), UU.forEach((UU => {
            UU.classList.remove("DocsHighlightActive")
          })), UU[oU].classList.add("DocsHighlightActive"), UU[oU].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [zU, Uo]);
        const qo = (0, qU.useCallback)((UU => {
            if (!AU.current) return;
            const oU = AU.current.querySelectorAll(".DocsHighlight");
            if (0 === oU.length) return;
            const yU = (xU + UU + oU.length) % oU.length;
            NU(yU), vU(yU)
          }), [xU]),
          Ro = (0, qU.useCallback)((UU => {
            var oU;
            const yU = null === (oU = lU[UU]) || void 0 === oU ? void 0 : oU.tabStep;
            yU && yU === SU && (0, eU.e)(yU), UU !== GU ? (gU(!0), YU(UU), NU(0), AU.current && (AU.current.scrollTop = 0), EU && vU(0)) : gU(!tU)
          }), [EU, GU, tU, SU]),
          Do = (0, qU.useCallback)((UU => {
            var oU;
            const yU = Array.from((null === (oU = AU.current) || void 0 === oU ? void 0 : oU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((oU => {
              var yU;
              return null === (yU = oU.textContent) || void 0 === yU ? void 0 : yU.includes(UU)
            }));
            yU && yU.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [AU]),
          Vo = (0, qU.useCallback)((UU => {
            var oU, yU;
            const qU = null !== (oU = null === (yU = QU.current) || void 0 === yU ? void 0 : yU.clientWidth) && void 0 !== oU ? oU : window.innerWidth,
              RU = Math.max(120, qU - 200);
            return Math.min(Math.max(UU, 120), RU)
          }), []),
          ko = (0, qU.useCallback)((() => {
            var UU;
            BU.current && (BU.current = !1, null === (UU = QU.current) || void 0 === UU || UU.classList.remove("DocsSidebarResizing"))
          }), []),
          Mo = (0, qU.useCallback)((UU => {
            var oU;
            UU.preventDefault(), BU.current = !0, null === (oU = QU.current) || void 0 === oU || oU.classList.add("DocsSidebarResizing")
          }), []);
        (0, qU.useEffect)((() => {
          const UU = QU.current,
            oU = UU => {
              if (!BU.current || !QU.current) return;
              const oU = QU.current.getBoundingClientRect().left;
              IU(Vo(UU.clientX - oU))
            };
          return window.addEventListener("mousemove", oU), window.addEventListener("mouseup", ko), () => {
            window.removeEventListener("mousemove", oU), window.removeEventListener("mouseup", ko), null === UU || void 0 === UU || UU.classList.remove("DocsSidebarResizing")
          }
        }), [Vo, ko]);
        const Zo = (0, qU.useCallback)((UU => {
          if (UU) {
            const [oU, yU] = UU.slice(1).split("-");
            yU && (jU.current = {
              docId: oU,
              subsection: yU
            }), oU && Ro(oU)
          }
        }), [Ro]);
        (0, qU.useEffect)((() => {
          const UU = jU.current;
          UU && GU === UU.docId && (setTimeout((() => {
            Do(UU.subsection)
          }), 0), jU.current = null)
        })), (0, qU.useEffect)((() => {
          if (!AU.current) return;
          AU.current.querySelectorAll("a.DocsAnchor").forEach((UU => {
            UU.addEventListener("click", (oU => {
              oU.preventDefault(), Zo(UU.dataset.id)
            }))
          }))
        }), [GU, Zo]);
        const no = Object.values(lU).find((UU => (null === UU || void 0 === UU ? void 0 : UU.pageStep) === SU));
        return (0, PU.jsx)(FU.i, {
          tutorial: "docsOverview",
          step: null !== (sU = null === no || void 0 === no ? void 0 : no.pageStep) && void 0 !== sU ? sU : "docsPanel",
          text: iU(null !== (rU = null === no || void 0 === no ? void 0 : no.pageText) && void 0 !== rU ? rU : "codeEditor:tutorialDocsPanel"),
          enabled: JU,
          placement: "left",
          onPrevious: no ? void 0 : OU,
          children: (0, PU.jsxs)("div", {
            className: "DocsPanel",
            ref: QU,
            children: [(0, PU.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, PU.jsx)("span", {
                className: "DocsPanelTitle",
                children: iU("general:docs")
              })
            }), (0, PU.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, PU.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: LU,
                  minWidth: LU,
                  maxWidth: LU
                },
                children: [(0, PU.jsx)(DU.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: UU => {
                    bU(UU), NU(0), vU(0)
                  }
                }, dU), (0, PU.jsx)("div", {
                  className: "DocsNavList",
                  children: EU ? WU.map((UU => (0, PU.jsxs)("div", {
                    className: kU()("DocsNavItem", "SearchResult", {
                      Active: UU.doc.id === (null === cU || void 0 === cU ? void 0 : cU.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Ro(UU.doc.id)
                    },
                    children: [(0, PU.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [UU.doc.title, (0, PU.jsx)("span", {
                        className: "SearchResultCount",
                        children: UU.matchCount
                      })]
                    }), (0, PU.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: CU(UU.snippet, HU)
                    })]
                  }, UU.doc.id))) : RU.e.map((UU => {
                    const oU = (0, PU.jsxs)("div", {
                        className: kU()("DocsNavItem", {
                          Active: UU.id === (null === cU || void 0 === cU ? void 0 : cU.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Ro(UU.id)
                        },
                        children: [(0, PU.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: UU.title
                        }), UU.subsections && UU.id === (null === cU || void 0 === cU ? void 0 : cU.id) && tU && (0, PU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, PU.jsx)(wU.c, {
                            name: "angle-down"
                          })
                        }), UU.subsections && (UU.id !== (null === cU || void 0 === cU ? void 0 : cU.id) || !tU) && (0, PU.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, PU.jsx)(wU.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      yU = lU[UU.id];
                    return (0, PU.jsxs)(qU.Fragment, {
                      children: [yU && (0, PU.jsx)(FU.i, {
                        tutorial: "docsOverview",
                        step: yU.tabStep,
                        text: iU(yU.tabText),
                        enabled: JU,
                        placement: "left",
                        waitForClick: !0,
                        children: oU
                      }), !yU && oU, tU && UU.subsections && UU.id === (null === cU || void 0 === cU ? void 0 : cU.id) && UU.subsections.map((UU => (0, PU.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Do(UU)
                        },
                        children: UU
                      }, UU)))]
                    }, UU.id)
                  }))
                }), (0, PU.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, PU.jsx)(KU.h, {
                    tooltipInner: iU("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, PU.jsx)(MU.e, {
                      className: "DocsSidebarButton",
                      onClick: aU,
                      children: iU("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, PU.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Mo
              }), (0, PU.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [EU && oo > 0 && (0, PU.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, PU.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [xU + 1, " / ", oo]
                  }), (0, PU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      qo(-1)
                    },
                    children: "\u25b2"
                  }), (0, PU.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      qo(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, PU.jsx)("div", {
                  className: "DocsContent",
                  ref: AU,
                  dangerouslySetInnerHTML: {
                    __html: Uo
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