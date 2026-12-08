export const id = 663;
export const ids = [663];
export const modules = {
  57354: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => DP
    });
    var AP = RP(71),
      fP = RP(6791),
      sP = RP(2078),
      SP = RP(1337),
      GP = RP.n(SP),
      lP = RP(1784),
      wP = RP(1442),
      IP = RP(6768),
      gP = RP(6777),
      jP = RP(6785),
      vP = RP(1536);

    function yP(PP) {
      return PP.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    IP.d.registerLanguage("javascript", gP.e), IP.d.registerLanguage("typescript", jP.d);

    function zP(PP, JP) {
      const RP = yP(PP).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${JP}" title="${RP}" aria-label="${RP}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function pP(PP, JP) {
      const RP = [],
        AP = PP.toLowerCase(),
        fP = JP.toLowerCase();
      let sP = 0;
      for (; sP < PP.length;) {
        const SP = AP.indexOf(fP, sP);
        if (-1 === SP) {
          RP.push(PP.slice(sP));
          break
        }
        SP > sP && RP.push(PP.slice(sP, SP)), RP.push((0, vP.jsx)("mark", {
          className: "DocsHighlight",
          children: PP.slice(SP, SP + JP.length)
        }, SP)), sP = SP + JP.length
      }
      return RP
    }
    var xP = RP(1706),
      LP = RP(1673),
      HP = RP(40769),
      ZP = RP(40771);
    const nP = {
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
      DP = (0, AP.memo)((function(PP) {
        var JP, RP, SP, gP, jP, DP, TP;
        let {
          popOutDocs: hP,
          hideDocs: aP,
          tutorialEnabled: YP
        } = PP;
        const [iP, WP] = (0, AP.useState)(fP.e[0].id), mP = (0, AP.useRef)(null), OP = (0, AP.useRef)(null), [rP, XP] = (0, AP.useState)(""), [oP, NP] = (0, AP.useState)(0), [cP, FP] = (0, AP.useState)(null), [kP, qP] = (0, AP.useState)(!1), [eP, dP] = (0, AP.useState)(160), KP = (0, AP.useRef)(!1), BP = (0, AP.useRef)(null), QP = (0, HP.i)("docsOverview"), [CP, MP] = (0, AP.useState)(0), UP = Object.values(nP).some((PP => (null === PP || void 0 === PP ? void 0 : PP.tabStep) === QP));
        (0, AP.useEffect)((() => {
          UP && rP.length > 0 && (XP(""), MP((PP => PP + 1)))
        }), [UP, rP]);
        const tP = rP.length > 0,
          bP = (0, AP.useMemo)((() => function(PP) {
            if (!PP) return [];
            const JP = PP.toLowerCase(),
              RP = [];
            for (const AP of fP.e) {
              const PP = AP.content.toLowerCase();
              let fP = 0,
                sP = -1,
                SP = 0,
                GP = PP.indexOf(JP, SP);
              for (; - 1 !== GP;) - 1 === sP && (sP = GP), fP++, SP = GP + JP.length, GP = PP.indexOf(JP, SP);
              if (0 === fP) continue;
              const lP = Math.max(0, sP - 40),
                wP = Math.min(AP.content.length, sP + JP.length + 40),
                IP = (lP > 0 ? "..." : "") + AP.content.slice(lP, wP).replace(/\n/g, " ") + (wP < AP.content.length ? "..." : "");
              RP.push({
                doc: AP,
                matchCount: fP,
                snippet: IP
              })
            }
            return RP.sort(((PP, JP) => JP.matchCount - PP.matchCount)), RP
          }(rP)), [rP]),
          VP = tP ? null !== (JP = null !== (RP = null === (SP = bP.find((PP => PP.doc.id === iP))) || void 0 === SP ? void 0 : SP.doc) && void 0 !== RP ? RP : null === (gP = bP[0]) || void 0 === gP ? void 0 : gP.doc) && void 0 !== JP ? JP : null : null !== (jP = fP.e.find((PP => PP.id === iP))) && void 0 !== jP ? jP : fP.e[0],
          {
            t: EP
          } = (0, wP.A)(),
          uP = EP("codeEditor:copySnippet"),
          PJ = (0, AP.useMemo)((() => VP ? function(PP, JP, RP, AP) {
            let fP = JP;
            fP = fP.replace(/\r\n/g, "\n");
            const sP = [];
            fP = fP.replace(/```(\w*)\n([\s\S]*?)```/g, ((PP, JP, AP) => {
              const fP = sP.length;
              let SP = yP(AP);
              try {
                SP = IP.d.highlight(AP.trimEnd(), {
                  language: JP
                }).value
              } catch (GP) {
                console.warn("Could not highlight documentation code block", GP)
              }
              return sP.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${JP}"><code>${SP}</code></pre>${zP(RP,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${fP}\0`
            })), fP = fP.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((JP, AP, fP) => {
              const SP = sP.length,
                GP = 2 === AP.length ? fP.replace(/^ (.*) $/, "$1") : fP;
              let lP = yP(GP);
              try {
                "apiReference" !== PP && "callbacks" !== PP || (lP = IP.d.highlight(GP.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (wP) {
                console.warn("Could not highlight documentation snippet", wP)
              }
              return sP.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${lP}</code>${zP(RP,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${SP}\0`
            })), fP = yP(fP), fP = fP.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), fP = fP.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), fP = fP.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), fP = fP.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), fP = fP.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), fP = fP.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((PP, JP, RP) => RP.startsWith("#") ? `<a class="DocsAnchor" data-id="${RP}">${JP}</a>` : `<a href="${RP}" target="_blank" rel="noopener noreferrer">${JP}</a>`)), fP = fP.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((PP, JP, RP, AP) => `<table class="DocsTable"><thead><tr>${JP.split("|").slice(1,-1).map((PP=>`<th>${PP.trim()}</th>`)).join("")}</tr></thead><tbody>${AP.trim().split("\n").map((PP=>`<tr>${PP.split("|").slice(1,-1).map((PP=>`<td>${PP.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), fP = fP.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((PP, JP) => function(PP, JP) {
              const RP = "*" === JP,
                AP = [];
              for (const GP of PP.split("\n")) {
                const PP = GP.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                PP && AP.push({
                  indent: PP[1].replace(/\t/g, "  ").length,
                  content: PP[2]
                })
              }
              let fP = "";
              const sP = [],
                SP = RP ? "ol" : "ul";
              for (const {
                  indent: GP,
                  content: lP
                }
                of AP) {
                for (; sP.length > 0 && GP < sP[sP.length - 1];) fP += `</${SP}></li>`, sP.pop();
                (0 === sP.length || GP > sP[sP.length - 1]) && (sP.length > 0 && (fP = fP.replace(/<\/li>$/, "")), fP += `<${SP} class="DocsList">`, sP.push(GP)), fP += `<li class="DocsListItem">${lP}</li>`
              }
              for (; sP.length > 0;) fP += `</${SP}>`, sP.pop(), sP.length > 0 && (fP += "</li>");
              return fP
            }(PP, JP))), fP = fP.replace(/\n{2,}/g, "\n<br/>\n");
            for (let SP = 0; SP < sP.length; SP++) fP = fP.replace(`\0PLACEHOLDER_${SP}\0`, sP[SP]);
            if (AP) {
              const PP = yP(AP).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                JP = new RegExp(PP, "gi");
              fP = fP.replace(/([^<>]+)(?=<|$)/g, (PP => PP.replace(JP, (PP => `<mark class="DocsHighlight">${PP}</mark>`))))
            }
            return fP
          }(VP.id, VP.content, uP, tP ? rP : void 0) : ""), [VP, uP, tP, rP]);
        (0, AP.useEffect)((() => {
          const PP = OP.current;
          if (!PP) return;
          const JP = PP => {
            var JP, RP, AP, fP, sP;
            const SP = null === (JP = (RP = PP.target).closest) || void 0 === JP ? void 0 : JP.call(RP, ".DocsCopyButton");
            if (!SP) return;
            PP.preventDefault(), PP.stopPropagation();
            const GP = null !== (AP = null === (fP = SP.parentElement) || void 0 === fP || null === (sP = fP.querySelector("code")) || void 0 === sP ? void 0 : sP.textContent) && void 0 !== AP ? AP : "";
            navigator.clipboard.writeText(GP.trimEnd()).then((() => {
              SP.classList.add("Copied"), setTimeout((() => {
                SP.classList.remove("Copied")
              }), 1500)
            })).catch((PP => {
              console.warn("Could not copy documentation code", PP)
            }))
          };
          return PP.addEventListener("click", JP, !0), () => {
            PP.removeEventListener("click", JP, !0)
          }
        }), []);
        const [JJ, RJ] = (0, AP.useState)(0);
        (0, AP.useEffect)((() => {
          if (!tP || !OP.current) return void RJ(0);
          const PP = OP.current.querySelectorAll(".DocsHighlight").length;
          RJ(PP)
        }), [tP, PJ]), (0, AP.useEffect)((() => {
          if (null === cP || !OP.current) return;
          FP(null);
          const PP = OP.current.querySelectorAll(".DocsHighlight");
          if (0 === PP.length) return;
          const JP = Math.min(cP, PP.length - 1);
          NP(JP), PP.forEach((PP => {
            PP.classList.remove("DocsHighlightActive")
          })), PP[JP].classList.add("DocsHighlightActive"), PP[JP].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [cP, PJ]);
        const AJ = (0, AP.useCallback)((PP => {
            if (!OP.current) return;
            const JP = OP.current.querySelectorAll(".DocsHighlight");
            if (0 === JP.length) return;
            const RP = (oP + PP + JP.length) % JP.length;
            NP(RP), FP(RP)
          }), [oP]),
          fJ = (0, AP.useCallback)((PP => {
            var JP;
            const RP = null === (JP = nP[PP]) || void 0 === JP ? void 0 : JP.tabStep;
            RP && RP === QP && (0, ZP.e)(RP), PP !== iP ? (qP(!0), WP(PP), NP(0), OP.current && (OP.current.scrollTop = 0), tP && FP(0)) : qP(!kP)
          }), [tP, iP, kP, QP]),
          sJ = (0, AP.useCallback)((PP => {
            var JP;
            const RP = Array.from((null === (JP = OP.current) || void 0 === JP ? void 0 : JP.querySelectorAll(".DocsH2, .DocsH3")) || []).find((JP => {
              var RP;
              return null === (RP = JP.textContent) || void 0 === RP ? void 0 : RP.includes(PP)
            }));
            RP && RP.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [OP]),
          SJ = (0, AP.useCallback)((PP => {
            var JP, RP;
            const AP = null !== (JP = null === (RP = mP.current) || void 0 === RP ? void 0 : RP.clientWidth) && void 0 !== JP ? JP : window.innerWidth,
              fP = Math.max(120, AP - 200);
            return Math.min(Math.max(PP, 120), fP)
          }), []),
          GJ = (0, AP.useCallback)((() => {
            var PP;
            KP.current && (KP.current = !1, null === (PP = mP.current) || void 0 === PP || PP.classList.remove("DocsSidebarResizing"))
          }), []),
          lJ = (0, AP.useCallback)((PP => {
            var JP;
            PP.preventDefault(), KP.current = !0, null === (JP = mP.current) || void 0 === JP || JP.classList.add("DocsSidebarResizing")
          }), []);
        (0, AP.useEffect)((() => {
          const PP = mP.current,
            JP = PP => {
              if (!KP.current || !mP.current) return;
              const JP = mP.current.getBoundingClientRect().left;
              dP(SJ(PP.clientX - JP))
            };
          return window.addEventListener("mousemove", JP), window.addEventListener("mouseup", GJ), () => {
            window.removeEventListener("mousemove", JP), window.removeEventListener("mouseup", GJ), null === PP || void 0 === PP || PP.classList.remove("DocsSidebarResizing")
          }
        }), [SJ, GJ]);
        const wJ = (0, AP.useCallback)((PP => {
          if (PP) {
            const [JP, RP] = PP.slice(1).split("-");
            RP && (BP.current = {
              docId: JP,
              subsection: RP
            }), JP && fJ(JP)
          }
        }), [fJ]);
        (0, AP.useEffect)((() => {
          const PP = BP.current;
          PP && iP === PP.docId && (setTimeout((() => {
            sJ(PP.subsection)
          }), 0), BP.current = null)
        })), (0, AP.useEffect)((() => {
          if (!OP.current) return;
          OP.current.querySelectorAll("a.DocsAnchor").forEach((PP => {
            PP.addEventListener("click", (JP => {
              JP.preventDefault(), wJ(PP.dataset.id)
            }))
          }))
        }), [iP, wJ]);
        const IJ = Object.values(nP).find((PP => (null === PP || void 0 === PP ? void 0 : PP.pageStep) === QP));
        return (0, vP.jsx)(HP.g, {
          tutorial: "docsOverview",
          step: null !== (DP = null === IJ || void 0 === IJ ? void 0 : IJ.pageStep) && void 0 !== DP ? DP : "docsPanel",
          text: EP(null !== (TP = null === IJ || void 0 === IJ ? void 0 : IJ.pageText) && void 0 !== TP ? TP : "codeEditor:tutorialDocsPanel"),
          enabled: YP,
          placement: "left",
          onPrevious: IJ ? void 0 : aP,
          children: (0, vP.jsxs)("div", {
            className: "DocsPanel",
            ref: mP,
            children: [(0, vP.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, vP.jsx)("span", {
                className: "DocsPanelTitle",
                children: EP("general:docs")
              })
            }), (0, vP.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, vP.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: eP,
                  minWidth: eP,
                  maxWidth: eP
                },
                children: [(0, vP.jsx)(sP.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: PP => {
                    XP(PP), NP(0), FP(0)
                  }
                }, CP), (0, vP.jsx)("div", {
                  className: "DocsNavList",
                  children: tP ? bP.map((PP => (0, vP.jsxs)("div", {
                    className: GP()("DocsNavItem", "SearchResult", {
                      Active: PP.doc.id === (null === VP || void 0 === VP ? void 0 : VP.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      fJ(PP.doc.id)
                    },
                    children: [(0, vP.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [PP.doc.title, (0, vP.jsx)("span", {
                        className: "SearchResultCount",
                        children: PP.matchCount
                      })]
                    }), (0, vP.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: pP(PP.snippet, rP)
                    })]
                  }, PP.doc.id))) : fP.e.map((PP => {
                    const JP = (0, vP.jsxs)("div", {
                        className: GP()("DocsNavItem", {
                          Active: PP.id === (null === VP || void 0 === VP ? void 0 : VP.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          fJ(PP.id)
                        },
                        children: [(0, vP.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: PP.title
                        }), PP.subsections && PP.id === (null === VP || void 0 === VP ? void 0 : VP.id) && kP && (0, vP.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, vP.jsx)(xP.b, {
                            name: "angle-down"
                          })
                        }), PP.subsections && (PP.id !== (null === VP || void 0 === VP ? void 0 : VP.id) || !kP) && (0, vP.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, vP.jsx)(xP.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      RP = nP[PP.id];
                    return (0, vP.jsxs)(AP.Fragment, {
                      children: [RP && (0, vP.jsx)(HP.g, {
                        tutorial: "docsOverview",
                        step: RP.tabStep,
                        text: EP(RP.tabText),
                        enabled: YP,
                        placement: "left",
                        waitForClick: !0,
                        children: JP
                      }), !RP && JP, kP && PP.subsections && PP.id === (null === VP || void 0 === VP ? void 0 : VP.id) && PP.subsections.map((PP => (0, vP.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          sJ(PP)
                        },
                        children: PP
                      }, PP)))]
                    }, PP.id)
                  }))
                }), (0, vP.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, vP.jsx)(LP.g, {
                    tooltipInner: EP("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, vP.jsx)(lP.c, {
                      className: "DocsSidebarButton",
                      onClick: hP,
                      children: EP("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, vP.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: lJ
              }), (0, vP.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [tP && JJ > 0 && (0, vP.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, vP.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [oP + 1, " / ", JJ]
                  }), (0, vP.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      AJ(-1)
                    },
                    children: "\u25b2"
                  }), (0, vP.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      AJ(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, vP.jsx)("div", {
                  className: "DocsContent",
                  ref: OP,
                  dangerouslySetInnerHTML: {
                    __html: PJ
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
for (const PP in modules) Object.freeze(modules[PP]);