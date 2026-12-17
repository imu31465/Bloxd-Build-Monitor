export const id = 373;
export const ids = [373];
export const modules = {
  55642: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => sO
    });
    var TO = MO(63),
      SO = MO(7660),
      HO = MO(2236),
      IO = MO(1348),
      uO = MO.n(IO),
      kO = MO(1940),
      aO = MO(1489),
      QO = MO(7641),
      LO = MO(7694),
      gO = MO(7651),
      zO = MO(7658),
      EO = MO(1386);

    function PO(OO) {
      return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function xO(OO) {
      const DO = [];
      for (const HO of OO.split("\n")) {
        const OO = HO.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        OO && DO.push({
          indent: OO[1].replace(/\t/g, "  ").length,
          marker: OO[2],
          content: OO[3]
        })
      }
      let MO = "";
      const TO = [],
        SO = "-" !== DO[0].marker ? "ol" : "ul";
      for (const {
          indent: HO,
          content: IO
        }
        of DO) {
        for (; TO.length > 0 && HO < TO[TO.length - 1];) MO += `</${SO}></li>`, TO.pop();
        (0 === TO.length || HO > TO[TO.length - 1]) && (TO.length > 0 && (MO = MO.replace(/<\/li>$/, "")), MO += `<${SO} class="DocsList">`, TO.push(HO)), MO += `<li class="DocsListItem">${IO}</li>`
      }
      for (; TO.length > 0;) MO += `</${SO}>`, TO.pop(), TO.length > 0 && (MO += "</li>");
      return MO
    }
    QO.e.registerLanguage("javascript", gO.c), QO.e.registerLanguage("typescript", zO.e);

    function XO(OO, DO) {
      const MO = PO(OO).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${DO}" title="${MO}" aria-label="${MO}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function pO(OO, DO) {
      const MO = [],
        TO = OO.toLowerCase(),
        SO = DO.toLowerCase();
      let HO = 0;
      for (; HO < OO.length;) {
        const IO = TO.indexOf(SO, HO);
        if (-1 === IO) {
          MO.push(OO.slice(HO));
          break
        }
        IO > HO && MO.push(OO.slice(HO, IO)), MO.push((0, EO.jsx)("mark", {
          className: "DocsHighlight",
          children: OO.slice(IO, IO + DO.length)
        }, IO)), HO = IO + DO.length
      }
      return MO
    }
    var wO = MO(1844),
      CO = MO(1812),
      ZO = MO(38687),
      KO = MO(38696);
    const UO = {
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
      sO = (0, TO.memo)((function(OO) {
        var DO, MO, IO, gO, zO, sO, AO;
        let {
          popOutDocs: RO,
          hideDocs: jO,
          tutorialEnabled: eO
        } = OO;
        const [yO, iO] = (0, TO.useState)(SO.c[0].id), YO = (0, TO.useRef)(null), WO = (0, TO.useRef)(null), [fO, NO] = (0, TO.useState)(""), [lO, dO] = (0, TO.useState)(0), [qO, hO] = (0, TO.useState)(null), [rO, cO] = (0, TO.useState)(!1), [JO, BO] = (0, TO.useState)(160), mO = (0, TO.useRef)(!1), FO = (0, TO.useRef)(null), tO = (0, ZO.j)("docsOverview"), [oO, vO] = (0, TO.useState)(0), VO = Object.values(UO).some((OO => (null === OO || void 0 === OO ? void 0 : OO.tabStep) === tO));
        (0, TO.useEffect)((() => {
          VO && fO.length > 0 && (NO(""), vO((OO => OO + 1)))
        }), [VO, fO]);
        const bO = fO.length > 0,
          GO = (0, TO.useMemo)((() => function(OO) {
            if (!OO) return [];
            const DO = OO.toLowerCase(),
              MO = [];
            for (const TO of SO.c) {
              const OO = TO.content.toLowerCase();
              let SO = 0,
                HO = -1,
                IO = 0,
                uO = OO.indexOf(DO, IO);
              for (; - 1 !== uO;) - 1 === HO && (HO = uO), SO++, IO = uO + DO.length, uO = OO.indexOf(DO, IO);
              if (0 === SO) continue;
              const kO = Math.max(0, HO - 40),
                aO = Math.min(TO.content.length, HO + DO.length + 40),
                QO = (kO > 0 ? "..." : "") + TO.content.slice(kO, aO).replace(/\n/g, " ") + (aO < TO.content.length ? "..." : "");
              MO.push({
                doc: TO,
                matchCount: SO,
                snippet: QO
              })
            }
            return MO.sort(((OO, DO) => DO.matchCount - OO.matchCount)), MO
          }(fO)), [fO]),
          nO = bO ? null !== (DO = null !== (MO = null === (IO = GO.find((OO => OO.doc.id === yO))) || void 0 === IO ? void 0 : IO.doc) && void 0 !== MO ? MO : null === (gO = GO[0]) || void 0 === gO ? void 0 : gO.doc) && void 0 !== DO ? DO : null : null !== (zO = SO.c.find((OO => OO.id === yO))) && void 0 !== zO ? zO : SO.c[0],
          {
            t: OD
          } = (0, aO.E)(),
          DD = OD("codeEditor:copySnippet"),
          MD = (0, TO.useMemo)((() => nO ? function(OO, DO, MO, TO) {
            let SO = DO;
            SO = SO.replace(/\r\n/g, "\n");
            const HO = [];
            SO = SO.replace(/```(\w*)\n([\s\S]*?)```/g, ((OO, DO, TO) => {
              const SO = HO.length;
              let IO = PO(TO);
              try {
                IO = QO.e.highlight(TO.trimEnd(), {
                  language: DO
                }).value
              } catch (uO) {
                console.warn("Could not highlight documentation code block", uO)
              }
              return HO.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${DO}"><code>${IO}</code></pre>${XO(MO,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${SO}\0`
            })), SO = SO.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((DO, TO, SO) => {
              const IO = HO.length,
                uO = 2 === TO.length ? SO.replace(/^ (.*) $/, "$1") : SO;
              let kO = PO(uO);
              try {
                "apiReference" !== OO && "callbacks" !== OO || (kO = QO.e.highlight(uO.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (aO) {
                console.warn("Could not highlight documentation snippet", aO)
              }
              return HO.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${kO}</code>${XO(MO,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${IO}\0`
            })), SO = PO(SO), SO = SO.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), SO = SO.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), SO = SO.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), SO = SO.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), SO = SO.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), SO = SO.replace(new RegExp(LO.d.source, "gm"), ((OO, DO, MO) => `<img class="DocsImage" src="${MO}" alt="${DO.replace(/"/g,"&quot;")}" loading="lazy">`)), SO = SO.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((OO, DO, MO) => MO.startsWith("#") ? `<a class="DocsAnchor" data-id="${MO}">${DO}</a>` : `<a href="${MO}" target="_blank" rel="noopener noreferrer">${DO}</a>`)), SO = SO.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((OO, DO, MO, TO) => `<table class="DocsTable"><thead><tr>${DO.split("|").slice(1,-1).map((OO=>`<th>${OO.trim()}</th>`)).join("")}</tr></thead><tbody>${TO.trim().split("\n").map((OO=>`<tr>${OO.split("|").slice(1,-1).map((OO=>`<td>${OO.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), SO = SO.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, xO), SO = SO.replace(/\n{2,}/g, "\n<br/>\n");
            for (let IO = 0; IO < HO.length; IO++) SO = SO.replace(`\0PLACEHOLDER_${IO}\0`, HO[IO]);
            if (TO) {
              const OO = PO(TO).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                DO = new RegExp(OO, "gi");
              SO = SO.replace(/([^<>]+)(?=<|$)/g, (OO => OO.replace(DO, (OO => `<mark class="DocsHighlight">${OO}</mark>`))))
            }
            return SO
          }(nO.id, nO.content, DD, bO ? fO : void 0) : ""), [nO, DD, bO, fO]);
        (0, TO.useEffect)((() => {
          const OO = WO.current;
          if (!OO) return;
          const DO = OO => {
            var DO, MO, TO, SO, HO;
            const IO = null === (DO = (MO = OO.target).closest) || void 0 === DO ? void 0 : DO.call(MO, ".DocsCopyButton");
            if (!IO) return;
            OO.preventDefault(), OO.stopPropagation();
            const uO = null !== (TO = null === (SO = IO.parentElement) || void 0 === SO || null === (HO = SO.querySelector("code")) || void 0 === HO ? void 0 : HO.textContent) && void 0 !== TO ? TO : "";
            navigator.clipboard.writeText(uO.trimEnd()).then((() => {
              IO.classList.add("Copied"), setTimeout((() => {
                IO.classList.remove("Copied")
              }), 1500)
            })).catch((OO => {
              console.warn("Could not copy documentation code", OO)
            }))
          };
          return OO.addEventListener("click", DO, !0), () => {
            OO.removeEventListener("click", DO, !0)
          }
        }), []);
        const [TD, SD] = (0, TO.useState)(0);
        (0, TO.useEffect)((() => {
          if (!bO || !WO.current) return void SD(0);
          const OO = WO.current.querySelectorAll(".DocsHighlight").length;
          SD(OO)
        }), [bO, MD]), (0, TO.useEffect)((() => {
          if (null === qO || !WO.current) return;
          hO(null);
          const OO = WO.current.querySelectorAll(".DocsHighlight");
          if (0 === OO.length) return;
          const DO = Math.min(qO, OO.length - 1);
          dO(DO), OO.forEach((OO => {
            OO.classList.remove("DocsHighlightActive")
          })), OO[DO].classList.add("DocsHighlightActive"), OO[DO].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [qO, MD]);
        const HD = (0, TO.useCallback)((OO => {
            if (!WO.current) return;
            const DO = WO.current.querySelectorAll(".DocsHighlight");
            if (0 === DO.length) return;
            const MO = (lO + OO + DO.length) % DO.length;
            dO(MO), hO(MO)
          }), [lO]),
          ID = (0, TO.useCallback)((OO => {
            var DO;
            const MO = null === (DO = UO[OO]) || void 0 === DO ? void 0 : DO.tabStep;
            MO && MO === tO && (0, KO.e)(MO), OO !== yO ? (cO(!0), iO(OO), dO(0), WO.current && (WO.current.scrollTop = 0), bO && hO(0)) : cO(!rO)
          }), [bO, yO, rO, tO]),
          uD = (0, TO.useCallback)((OO => {
            var DO;
            const MO = Array.from((null === (DO = WO.current) || void 0 === DO ? void 0 : DO.querySelectorAll(".DocsH2, .DocsH3")) || []).find((DO => {
              var MO;
              return null === (MO = DO.textContent) || void 0 === MO ? void 0 : MO.includes(OO)
            }));
            MO && MO.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [WO]),
          kD = (0, TO.useCallback)((OO => {
            var DO, MO;
            const TO = null !== (DO = null === (MO = YO.current) || void 0 === MO ? void 0 : MO.clientWidth) && void 0 !== DO ? DO : window.innerWidth,
              SO = Math.max(120, TO - 200);
            return Math.min(Math.max(OO, 120), SO)
          }), []),
          aD = (0, TO.useCallback)((() => {
            var OO;
            mO.current && (mO.current = !1, null === (OO = YO.current) || void 0 === OO || OO.classList.remove("DocsSidebarResizing"))
          }), []),
          QD = (0, TO.useCallback)((OO => {
            var DO;
            OO.preventDefault(), mO.current = !0, null === (DO = YO.current) || void 0 === DO || DO.classList.add("DocsSidebarResizing")
          }), []);
        (0, TO.useEffect)((() => {
          const OO = YO.current,
            DO = OO => {
              if (!mO.current || !YO.current) return;
              const DO = YO.current.getBoundingClientRect().left;
              BO(kD(OO.clientX - DO))
            };
          return window.addEventListener("mousemove", DO), window.addEventListener("mouseup", aD), () => {
            window.removeEventListener("mousemove", DO), window.removeEventListener("mouseup", aD), null === OO || void 0 === OO || OO.classList.remove("DocsSidebarResizing")
          }
        }), [kD, aD]);
        const LD = (0, TO.useCallback)((OO => {
          if (OO) {
            const [DO, MO] = OO.slice(1).split("-");
            MO && (FO.current = {
              docId: DO,
              subsection: MO
            }), DO && ID(DO)
          }
        }), [ID]);
        (0, TO.useEffect)((() => {
          const OO = FO.current;
          OO && yO === OO.docId && (setTimeout((() => {
            uD(OO.subsection)
          }), 0), FO.current = null)
        })), (0, TO.useEffect)((() => {
          if (!WO.current) return;
          WO.current.querySelectorAll("a.DocsAnchor").forEach((OO => {
            OO.addEventListener("click", (DO => {
              DO.preventDefault(), LD(OO.dataset.id)
            }))
          }))
        }), [yO, LD]);
        const gD = Object.values(UO).find((OO => (null === OO || void 0 === OO ? void 0 : OO.pageStep) === tO));
        return (0, EO.jsx)(ZO.i, {
          tutorial: "docsOverview",
          step: null !== (sO = null === gD || void 0 === gD ? void 0 : gD.pageStep) && void 0 !== sO ? sO : "docsPanel",
          text: OD(null !== (AO = null === gD || void 0 === gD ? void 0 : gD.pageText) && void 0 !== AO ? AO : "codeEditor:tutorialDocsPanel"),
          enabled: eO,
          placement: "left",
          onPrevious: gD ? void 0 : jO,
          children: (0, EO.jsxs)("div", {
            className: "DocsPanel",
            ref: YO,
            children: [(0, EO.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, EO.jsx)("span", {
                className: "DocsPanelTitle",
                children: OD("general:docs")
              })
            }), (0, EO.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, EO.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: JO,
                  minWidth: JO,
                  maxWidth: JO
                },
                children: [(0, EO.jsx)(HO.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: OO => {
                    NO(OO), dO(0), hO(0)
                  }
                }, oO), (0, EO.jsx)("div", {
                  className: "DocsNavList",
                  children: bO ? GO.map((OO => (0, EO.jsxs)("div", {
                    className: uO()("DocsNavItem", "SearchResult", {
                      Active: OO.doc.id === (null === nO || void 0 === nO ? void 0 : nO.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      ID(OO.doc.id)
                    },
                    children: [(0, EO.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [OO.doc.title, (0, EO.jsx)("span", {
                        className: "SearchResultCount",
                        children: OO.matchCount
                      })]
                    }), (0, EO.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: pO(OO.snippet, fO)
                    })]
                  }, OO.doc.id))) : SO.c.map((OO => {
                    const DO = (0, EO.jsxs)("div", {
                        className: uO()("DocsNavItem", {
                          Active: OO.id === (null === nO || void 0 === nO ? void 0 : nO.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          ID(OO.id)
                        },
                        children: [(0, EO.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: OO.title
                        }), OO.subsections && OO.id === (null === nO || void 0 === nO ? void 0 : nO.id) && rO && (0, EO.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, EO.jsx)(wO.b, {
                            name: "angle-down"
                          })
                        }), OO.subsections && (OO.id !== (null === nO || void 0 === nO ? void 0 : nO.id) || !rO) && (0, EO.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, EO.jsx)(wO.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      MO = UO[OO.id];
                    return (0, EO.jsxs)(TO.Fragment, {
                      children: [MO && (0, EO.jsx)(ZO.i, {
                        tutorial: "docsOverview",
                        step: MO.tabStep,
                        text: OD(MO.tabText),
                        enabled: eO,
                        placement: "left",
                        waitForClick: !0,
                        children: DO
                      }), !MO && DO, rO && OO.subsections && OO.id === (null === nO || void 0 === nO ? void 0 : nO.id) && OO.subsections.map((OO => (0, EO.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          uD(OO)
                        },
                        children: OO
                      }, OO)))]
                    }, OO.id)
                  }))
                }), (0, EO.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, EO.jsx)(CO.d, {
                    tooltipInner: OD("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, EO.jsx)(kO.f, {
                      className: "DocsSidebarButton",
                      onClick: RO,
                      children: OD("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, EO.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: QD
              }), (0, EO.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [bO && TD > 0 && (0, EO.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, EO.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [lO + 1, " / ", TD]
                  }), (0, EO.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      HD(-1)
                    },
                    children: "\u25b2"
                  }), (0, EO.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      HD(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, EO.jsx)("div", {
                  className: "DocsContent",
                  ref: WO,
                  dangerouslySetInnerHTML: {
                    __html: MD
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
for (const OO in modules) Object.freeze(modules[OO]);