export const id = 370;
export const ids = [370];
export const modules = {
  55599: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => nD
    });
    var kD = FD(66),
      sD = FD(7461),
      UD = FD(2204),
      xD = FD(1319),
      dD = FD.n(xD),
      uD = FD(1862),
      pD = FD(1447),
      zD = FD(7440),
      jD = FD(7455),
      tD = FD(7458),
      eD = FD(1349);

    function yD(DD) {
      return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    zD.e.registerLanguage("javascript", jD.e), zD.e.registerLanguage("typescript", tD.e);

    function hD(DD, JD) {
      const FD = yD(DD).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${JD}" title="${FD}" aria-label="${FD}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function rD(DD, JD) {
      const FD = [],
        kD = DD.toLowerCase(),
        sD = JD.toLowerCase();
      let UD = 0;
      for (; UD < DD.length;) {
        const xD = kD.indexOf(sD, UD);
        if (-1 === xD) {
          FD.push(DD.slice(UD));
          break
        }
        xD > UD && FD.push(DD.slice(UD, xD)), FD.push((0, eD.jsx)("mark", {
          className: "DocsHighlight",
          children: DD.slice(xD, xD + JD.length)
        }, xD)), UD = xD + JD.length
      }
      return FD
    }
    var GD = FD(1788),
      BD = FD(1761),
      LD = FD(38212),
      SD = FD(38221);
    const fD = {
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
      nD = (0, kD.memo)((function(DD) {
        var JD, FD, xD, jD, tD, nD, qD;
        let {
          popOutDocs: ID,
          hideDocs: cD,
          tutorialEnabled: CD
        } = DD;
        const [ZD, VD] = (0, kD.useState)(sD.e[0].id), bD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), [iD, mD] = (0, kD.useState)(""), [KD, ED] = (0, kD.useState)(0), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(!1), [RD, HD] = (0, kD.useState)(160), oD = (0, kD.useRef)(!1), gD = (0, kD.useRef)(null), vD = (0, LD.j)("docsOverview"), [PD, lD] = (0, kD.useState)(0), OD = Object.values(fD).some((DD => (null === DD || void 0 === DD ? void 0 : DD.tabStep) === vD));
        (0, kD.useEffect)((() => {
          OD && iD.length > 0 && (mD(""), lD((DD => DD + 1)))
        }), [OD, iD]);
        const QD = iD.length > 0,
          XD = (0, kD.useMemo)((() => function(DD) {
            if (!DD) return [];
            const JD = DD.toLowerCase(),
              FD = [];
            for (const kD of sD.e) {
              const DD = kD.content.toLowerCase();
              let sD = 0,
                UD = -1,
                xD = 0,
                dD = DD.indexOf(JD, xD);
              for (; - 1 !== dD;) - 1 === UD && (UD = dD), sD++, xD = dD + JD.length, dD = DD.indexOf(JD, xD);
              if (0 === sD) continue;
              const uD = Math.max(0, UD - 40),
                pD = Math.min(kD.content.length, UD + JD.length + 40),
                zD = (uD > 0 ? "..." : "") + kD.content.slice(uD, pD).replace(/\n/g, " ") + (pD < kD.content.length ? "..." : "");
              FD.push({
                doc: kD,
                matchCount: sD,
                snippet: zD
              })
            }
            return FD.sort(((DD, JD) => JD.matchCount - DD.matchCount)), FD
          }(iD)), [iD]),
          wD = QD ? null !== (JD = null !== (FD = null === (xD = XD.find((DD => DD.doc.id === ZD))) || void 0 === xD ? void 0 : xD.doc) && void 0 !== FD ? FD : null === (jD = XD[0]) || void 0 === jD ? void 0 : jD.doc) && void 0 !== JD ? JD : null : null !== (tD = sD.e.find((DD => DD.id === ZD))) && void 0 !== tD ? tD : sD.e[0],
          {
            t: WD
          } = (0, pD.I)(),
          AD = WD("codeEditor:copySnippet"),
          DJ = (0, kD.useMemo)((() => wD ? function(DD, JD, FD, kD) {
            let sD = JD;
            sD = sD.replace(/\r\n/g, "\n");
            const UD = [];
            sD = sD.replace(/```(\w*)\n([\s\S]*?)```/g, ((DD, JD, kD) => {
              const sD = UD.length;
              let xD = yD(kD);
              try {
                xD = zD.e.highlight(kD.trimEnd(), {
                  language: JD
                }).value
              } catch (dD) {
                console.warn("Could not highlight documentation code block", dD)
              }
              return UD.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${JD}"><code>${xD}</code></pre>${hD(FD,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${sD}\0`
            })), sD = sD.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((JD, kD, sD) => {
              const xD = UD.length,
                dD = 2 === kD.length ? sD.replace(/^ (.*) $/, "$1") : sD;
              let uD = yD(dD);
              try {
                "apiReference" !== DD && "callbacks" !== DD || (uD = zD.e.highlight(dD.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (pD) {
                console.warn("Could not highlight documentation snippet", pD)
              }
              return UD.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${uD}</code>${hD(FD,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${xD}\0`
            })), sD = yD(sD), sD = sD.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), sD = sD.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), sD = sD.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), sD = sD.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), sD = sD.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), sD = sD.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((DD, JD, FD) => FD.startsWith("#") ? `<a class="DocsAnchor" data-id="${FD}">${JD}</a>` : `<a href="${FD}" target="_blank" rel="noopener noreferrer">${JD}</a>`)), sD = sD.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((DD, JD, FD, kD) => `<table class="DocsTable"><thead><tr>${JD.split("|").slice(1,-1).map((DD=>`<th>${DD.trim()}</th>`)).join("")}</tr></thead><tbody>${kD.trim().split("\n").map((DD=>`<tr>${DD.split("|").slice(1,-1).map((DD=>`<td>${DD.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), sD = sD.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((DD, JD) => function(DD, JD) {
              const FD = "*" === JD,
                kD = [];
              for (const dD of DD.split("\n")) {
                const DD = dD.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                DD && kD.push({
                  indent: DD[1].replace(/\t/g, "  ").length,
                  content: DD[2]
                })
              }
              let sD = "";
              const UD = [],
                xD = FD ? "ol" : "ul";
              for (const {
                  indent: dD,
                  content: uD
                }
                of kD) {
                for (; UD.length > 0 && dD < UD[UD.length - 1];) sD += `</${xD}></li>`, UD.pop();
                (0 === UD.length || dD > UD[UD.length - 1]) && (UD.length > 0 && (sD = sD.replace(/<\/li>$/, "")), sD += `<${xD} class="DocsList">`, UD.push(dD)), sD += `<li class="DocsListItem">${uD}</li>`
              }
              for (; UD.length > 0;) sD += `</${xD}>`, UD.pop(), UD.length > 0 && (sD += "</li>");
              return sD
            }(DD, JD))), sD = sD.replace(/\n{2,}/g, "\n<br/>\n");
            for (let xD = 0; xD < UD.length; xD++) sD = sD.replace(`\0PLACEHOLDER_${xD}\0`, UD[xD]);
            if (kD) {
              const DD = yD(kD).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                JD = new RegExp(DD, "gi");
              sD = sD.replace(/([^<>]+)(?=<|$)/g, (DD => DD.replace(JD, (DD => `<mark class="DocsHighlight">${DD}</mark>`))))
            }
            return sD
          }(wD.id, wD.content, AD, QD ? iD : void 0) : ""), [wD, AD, QD, iD]);
        (0, kD.useEffect)((() => {
          const DD = TD.current;
          if (!DD) return;
          const JD = DD => {
            var JD, FD, kD, sD, UD;
            const xD = null === (JD = (FD = DD.target).closest) || void 0 === JD ? void 0 : JD.call(FD, ".DocsCopyButton");
            if (!xD) return;
            DD.preventDefault(), DD.stopPropagation();
            const dD = null !== (kD = null === (sD = xD.parentElement) || void 0 === sD || null === (UD = sD.querySelector("code")) || void 0 === UD ? void 0 : UD.textContent) && void 0 !== kD ? kD : "";
            navigator.clipboard.writeText(dD.trimEnd()).then((() => {
              xD.classList.add("Copied"), setTimeout((() => {
                xD.classList.remove("Copied")
              }), 1500)
            })).catch((DD => {
              console.warn("Could not copy documentation code", DD)
            }))
          };
          return DD.addEventListener("click", JD, !0), () => {
            DD.removeEventListener("click", JD, !0)
          }
        }), []);
        const [JJ, FJ] = (0, kD.useState)(0);
        (0, kD.useEffect)((() => {
          if (!QD || !TD.current) return void FJ(0);
          const DD = TD.current.querySelectorAll(".DocsHighlight").length;
          FJ(DD)
        }), [QD, DJ]), (0, kD.useEffect)((() => {
          if (null === YD || !TD.current) return;
          MD(null);
          const DD = TD.current.querySelectorAll(".DocsHighlight");
          if (0 === DD.length) return;
          const JD = Math.min(YD, DD.length - 1);
          ED(JD), DD.forEach((DD => {
            DD.classList.remove("DocsHighlightActive")
          })), DD[JD].classList.add("DocsHighlightActive"), DD[JD].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [YD, DJ]);
        const kJ = (0, kD.useCallback)((DD => {
            if (!TD.current) return;
            const JD = TD.current.querySelectorAll(".DocsHighlight");
            if (0 === JD.length) return;
            const FD = (KD + DD + JD.length) % JD.length;
            ED(FD), MD(FD)
          }), [KD]),
          sJ = (0, kD.useCallback)((DD => {
            var JD;
            const FD = null === (JD = fD[DD]) || void 0 === JD ? void 0 : JD.tabStep;
            FD && FD === vD && (0, SD.e)(FD), DD !== ZD ? (aD(!0), VD(DD), ED(0), TD.current && (TD.current.scrollTop = 0), QD && MD(0)) : aD(!ND)
          }), [QD, ZD, ND, vD]),
          UJ = (0, kD.useCallback)((DD => {
            var JD;
            const FD = Array.from((null === (JD = TD.current) || void 0 === JD ? void 0 : JD.querySelectorAll(".DocsH2, .DocsH3")) || []).find((JD => {
              var FD;
              return null === (FD = JD.textContent) || void 0 === FD ? void 0 : FD.includes(DD)
            }));
            FD && FD.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [TD]),
          xJ = (0, kD.useCallback)((DD => {
            var JD, FD;
            const kD = null !== (JD = null === (FD = bD.current) || void 0 === FD ? void 0 : FD.clientWidth) && void 0 !== JD ? JD : window.innerWidth,
              sD = Math.max(120, kD - 200);
            return Math.min(Math.max(DD, 120), sD)
          }), []),
          dJ = (0, kD.useCallback)((() => {
            var DD;
            oD.current && (oD.current = !1, null === (DD = bD.current) || void 0 === DD || DD.classList.remove("DocsSidebarResizing"))
          }), []),
          uJ = (0, kD.useCallback)((DD => {
            var JD;
            DD.preventDefault(), oD.current = !0, null === (JD = bD.current) || void 0 === JD || JD.classList.add("DocsSidebarResizing")
          }), []);
        (0, kD.useEffect)((() => {
          const DD = bD.current,
            JD = DD => {
              if (!oD.current || !bD.current) return;
              const JD = bD.current.getBoundingClientRect().left;
              HD(xJ(DD.clientX - JD))
            };
          return window.addEventListener("mousemove", JD), window.addEventListener("mouseup", dJ), () => {
            window.removeEventListener("mousemove", JD), window.removeEventListener("mouseup", dJ), null === DD || void 0 === DD || DD.classList.remove("DocsSidebarResizing")
          }
        }), [xJ, dJ]);
        const pJ = (0, kD.useCallback)((DD => {
          if (DD) {
            const [JD, FD] = DD.slice(1).split("-");
            FD && (gD.current = {
              docId: JD,
              subsection: FD
            }), JD && sJ(JD)
          }
        }), [sJ]);
        (0, kD.useEffect)((() => {
          const DD = gD.current;
          DD && ZD === DD.docId && (setTimeout((() => {
            UJ(DD.subsection)
          }), 0), gD.current = null)
        })), (0, kD.useEffect)((() => {
          if (!TD.current) return;
          TD.current.querySelectorAll("a.DocsAnchor").forEach((DD => {
            DD.addEventListener("click", (JD => {
              JD.preventDefault(), pJ(DD.dataset.id)
            }))
          }))
        }), [ZD, pJ]);
        const zJ = Object.values(fD).find((DD => (null === DD || void 0 === DD ? void 0 : DD.pageStep) === vD));
        return (0, eD.jsx)(LD.f, {
          tutorial: "docsOverview",
          step: null !== (nD = null === zJ || void 0 === zJ ? void 0 : zJ.pageStep) && void 0 !== nD ? nD : "docsPanel",
          text: WD(null !== (qD = null === zJ || void 0 === zJ ? void 0 : zJ.pageText) && void 0 !== qD ? qD : "codeEditor:tutorialDocsPanel"),
          enabled: CD,
          placement: "left",
          onPrevious: zJ ? void 0 : cD,
          children: (0, eD.jsxs)("div", {
            className: "DocsPanel",
            ref: bD,
            children: [(0, eD.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, eD.jsx)("span", {
                className: "DocsPanelTitle",
                children: WD("general:docs")
              })
            }), (0, eD.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, eD.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: RD,
                  minWidth: RD,
                  maxWidth: RD
                },
                children: [(0, eD.jsx)(UD.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: DD => {
                    mD(DD), ED(0), MD(0)
                  }
                }, PD), (0, eD.jsx)("div", {
                  className: "DocsNavList",
                  children: QD ? XD.map((DD => (0, eD.jsxs)("div", {
                    className: dD()("DocsNavItem", "SearchResult", {
                      Active: DD.doc.id === (null === wD || void 0 === wD ? void 0 : wD.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      sJ(DD.doc.id)
                    },
                    children: [(0, eD.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [DD.doc.title, (0, eD.jsx)("span", {
                        className: "SearchResultCount",
                        children: DD.matchCount
                      })]
                    }), (0, eD.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: rD(DD.snippet, iD)
                    })]
                  }, DD.doc.id))) : sD.e.map((DD => {
                    const JD = (0, eD.jsxs)("div", {
                        className: dD()("DocsNavItem", {
                          Active: DD.id === (null === wD || void 0 === wD ? void 0 : wD.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          sJ(DD.id)
                        },
                        children: [(0, eD.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: DD.title
                        }), DD.subsections && DD.id === (null === wD || void 0 === wD ? void 0 : wD.id) && ND && (0, eD.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, eD.jsx)(GD.e, {
                            name: "angle-down"
                          })
                        }), DD.subsections && (DD.id !== (null === wD || void 0 === wD ? void 0 : wD.id) || !ND) && (0, eD.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, eD.jsx)(GD.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      FD = fD[DD.id];
                    return (0, eD.jsxs)(kD.Fragment, {
                      children: [FD && (0, eD.jsx)(LD.f, {
                        tutorial: "docsOverview",
                        step: FD.tabStep,
                        text: WD(FD.tabText),
                        enabled: CD,
                        placement: "left",
                        waitForClick: !0,
                        children: JD
                      }), !FD && JD, ND && DD.subsections && DD.id === (null === wD || void 0 === wD ? void 0 : wD.id) && DD.subsections.map((DD => (0, eD.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          UJ(DD)
                        },
                        children: DD
                      }, DD)))]
                    }, DD.id)
                  }))
                }), (0, eD.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, eD.jsx)(BD.f, {
                    tooltipInner: WD("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, eD.jsx)(uD.h, {
                      className: "DocsSidebarButton",
                      onClick: ID,
                      children: WD("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, eD.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: uJ
              }), (0, eD.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [QD && JJ > 0 && (0, eD.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, eD.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [KD + 1, " / ", JJ]
                  }), (0, eD.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      kJ(-1)
                    },
                    children: "\u25b2"
                  }), (0, eD.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      kJ(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, eD.jsx)("div", {
                  className: "DocsContent",
                  ref: TD,
                  dangerouslySetInnerHTML: {
                    __html: DJ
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
for (const DD in modules) Object.freeze(modules[DD]);