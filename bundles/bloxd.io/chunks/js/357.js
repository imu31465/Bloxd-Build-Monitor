export const id = 357;
export const ids = [357];
export const modules = {
  54594: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => FO
    });
    var kO = EO(58),
      LO = EO(7210),
      zO = EO(2086),
      nO = EO(1230),
      dO = EO.n(nO),
      BO = EO(1768),
      HO = EO(1358),
      QO = EO(7182),
      hO = EO(7193),
      VO = EO(7201),
      tO = EO(1265);

    function gO(OO) {
      return OO.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    QO.d.registerLanguage("javascript", hO.b), QO.d.registerLanguage("typescript", VO.c);

    function wO(OO, yO) {
      const EO = gO(OO).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${yO}" title="${EO}" aria-label="${EO}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function bO(OO, yO) {
      const EO = [],
        kO = OO.toLowerCase(),
        LO = yO.toLowerCase();
      let zO = 0;
      for (; zO < OO.length;) {
        const nO = kO.indexOf(LO, zO);
        if (-1 === nO) {
          EO.push(OO.slice(zO));
          break
        }
        nO > zO && EO.push(OO.slice(zO, nO)), EO.push((0, tO.jsx)("mark", {
          className: "DocsHighlight",
          children: OO.slice(nO, nO + yO.length)
        }, nO)), zO = nO + yO.length
      }
      return EO
    }
    var DO = EO(1674),
      UO = EO(1643),
      RO = EO(37671),
      KO = EO(37674);
    const cO = {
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
      FO = (0, kO.memo)((function(OO) {
        var yO, EO, nO, hO, VO, FO, fO;
        let {
          popOutDocs: GO,
          hideDocs: ZO,
          tutorialEnabled: vO
        } = OO;
        const [JO, pO] = (0, kO.useState)(LO.c[0].id), mO = (0, kO.useRef)(null), jO = (0, kO.useRef)(null), [sO, oO] = (0, kO.useState)(""), [iO, lO] = (0, kO.useState)(0), [TO, uO] = (0, kO.useState)(null), [qO, xO] = (0, kO.useState)(!1), [NO, IO] = (0, kO.useState)(160), YO = (0, kO.useRef)(!1), XO = (0, kO.useRef)(null), aO = (0, RO.j)("docsOverview"), [CO, PO] = (0, kO.useState)(0), rO = Object.values(cO).some((OO => (null === OO || void 0 === OO ? void 0 : OO.tabStep) === aO));
        (0, kO.useEffect)((() => {
          rO && sO.length > 0 && (oO(""), PO((OO => OO + 1)))
        }), [rO, sO]);
        const WO = sO.length > 0,
          AO = (0, kO.useMemo)((() => function(OO) {
            if (!OO) return [];
            const yO = OO.toLowerCase(),
              EO = [];
            for (const kO of LO.c) {
              const OO = kO.content.toLowerCase();
              let LO = 0,
                zO = -1,
                nO = 0,
                dO = OO.indexOf(yO, nO);
              for (; - 1 !== dO;) - 1 === zO && (zO = dO), LO++, nO = dO + yO.length, dO = OO.indexOf(yO, nO);
              if (0 === LO) continue;
              const BO = Math.max(0, zO - 40),
                HO = Math.min(kO.content.length, zO + yO.length + 40),
                QO = (BO > 0 ? "..." : "") + kO.content.slice(BO, HO).replace(/\n/g, " ") + (HO < kO.content.length ? "..." : "");
              EO.push({
                doc: kO,
                matchCount: LO,
                snippet: QO
              })
            }
            return EO.sort(((OO, yO) => yO.matchCount - OO.matchCount)), EO
          }(sO)), [sO]),
          eO = WO ? null !== (yO = null !== (EO = null === (nO = AO.find((OO => OO.doc.id === JO))) || void 0 === nO ? void 0 : nO.doc) && void 0 !== EO ? EO : null === (hO = AO[0]) || void 0 === hO ? void 0 : hO.doc) && void 0 !== yO ? yO : null : null !== (VO = LO.c.find((OO => OO.id === JO))) && void 0 !== VO ? VO : LO.c[0],
          {
            t: SO
          } = (0, HO.B)(),
          MO = SO("codeEditor:copySnippet"),
          Oy = (0, kO.useMemo)((() => eO ? function(OO, yO, EO, kO) {
            let LO = yO;
            LO = LO.replace(/\r\n/g, "\n");
            const zO = [];
            LO = LO.replace(/```(\w*)\n([\s\S]*?)```/g, ((OO, yO, kO) => {
              const LO = zO.length;
              let nO = gO(kO);
              try {
                nO = QO.d.highlight(kO.trimEnd(), {
                  language: yO
                }).value
              } catch (dO) {
                console.warn("Could not highlight documentation code block", dO)
              }
              return zO.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${yO}"><code>${nO}</code></pre>${wO(EO,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${LO}\0`
            })), LO = LO.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((yO, kO, LO) => {
              const nO = zO.length,
                dO = 2 === kO.length ? LO.replace(/^ (.*) $/, "$1") : LO;
              let BO = gO(dO);
              try {
                "apiReference" !== OO && "callbacks" !== OO || (BO = QO.d.highlight(dO.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (HO) {
                console.warn("Could not highlight documentation snippet", HO)
              }
              return zO.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${BO}</code>${wO(EO,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${nO}\0`
            })), LO = gO(LO), LO = LO.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), LO = LO.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), LO = LO.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), LO = LO.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), LO = LO.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), LO = LO.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((OO, yO, EO) => EO.startsWith("#") ? `<a class="DocsAnchor" data-id="${EO}">${yO}</a>` : `<a href="${EO}" target="_blank" rel="noopener noreferrer">${yO}</a>`)), LO = LO.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((OO, yO, EO, kO) => `<table class="DocsTable"><thead><tr>${yO.split("|").slice(1,-1).map((OO=>`<th>${OO.trim()}</th>`)).join("")}</tr></thead><tbody>${kO.trim().split("\n").map((OO=>`<tr>${OO.split("|").slice(1,-1).map((OO=>`<td>${OO.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), LO = LO.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((OO, yO) => function(OO, yO) {
              const EO = "*" === yO,
                kO = [];
              for (const dO of OO.split("\n")) {
                const OO = dO.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                OO && kO.push({
                  indent: OO[1].replace(/\t/g, "  ").length,
                  content: OO[2]
                })
              }
              let LO = "";
              const zO = [],
                nO = EO ? "ol" : "ul";
              for (const {
                  indent: dO,
                  content: BO
                }
                of kO) {
                for (; zO.length > 0 && dO < zO[zO.length - 1];) LO += `</${nO}></li>`, zO.pop();
                (0 === zO.length || dO > zO[zO.length - 1]) && (zO.length > 0 && (LO = LO.replace(/<\/li>$/, "")), LO += `<${nO} class="DocsList">`, zO.push(dO)), LO += `<li class="DocsListItem">${BO}</li>`
              }
              for (; zO.length > 0;) LO += `</${nO}>`, zO.pop(), zO.length > 0 && (LO += "</li>");
              return LO
            }(OO, yO))), LO = LO.replace(/\n{2,}/g, "\n<br/>\n");
            for (let nO = 0; nO < zO.length; nO++) LO = LO.replace(`\0PLACEHOLDER_${nO}\0`, zO[nO]);
            if (kO) {
              const OO = gO(kO).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                yO = new RegExp(OO, "gi");
              LO = LO.replace(/([^<>]+)(?=<|$)/g, (OO => OO.replace(yO, (OO => `<mark class="DocsHighlight">${OO}</mark>`))))
            }
            return LO
          }(eO.id, eO.content, MO, WO ? sO : void 0) : ""), [eO, MO, WO, sO]);
        (0, kO.useEffect)((() => {
          const OO = jO.current;
          if (!OO) return;
          const yO = OO => {
            var yO, EO, kO, LO, zO;
            const nO = null === (yO = (EO = OO.target).closest) || void 0 === yO ? void 0 : yO.call(EO, ".DocsCopyButton");
            if (!nO) return;
            OO.preventDefault(), OO.stopPropagation();
            const dO = null !== (kO = null === (LO = nO.parentElement) || void 0 === LO || null === (zO = LO.querySelector("code")) || void 0 === zO ? void 0 : zO.textContent) && void 0 !== kO ? kO : "";
            navigator.clipboard.writeText(dO.trimEnd()).then((() => {
              nO.classList.add("Copied"), setTimeout((() => {
                nO.classList.remove("Copied")
              }), 1500)
            })).catch((OO => {
              console.warn("Could not copy documentation code", OO)
            }))
          };
          return OO.addEventListener("click", yO, !0), () => {
            OO.removeEventListener("click", yO, !0)
          }
        }), []);
        const [yy, Ey] = (0, kO.useState)(0);
        (0, kO.useEffect)((() => {
          if (!WO || !jO.current) return void Ey(0);
          const OO = jO.current.querySelectorAll(".DocsHighlight").length;
          Ey(OO)
        }), [WO, Oy]), (0, kO.useEffect)((() => {
          if (null === TO || !jO.current) return;
          uO(null);
          const OO = jO.current.querySelectorAll(".DocsHighlight");
          if (0 === OO.length) return;
          const yO = Math.min(TO, OO.length - 1);
          lO(yO), OO.forEach((OO => {
            OO.classList.remove("DocsHighlightActive")
          })), OO[yO].classList.add("DocsHighlightActive"), OO[yO].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [TO, Oy]);
        const ky = (0, kO.useCallback)((OO => {
            if (!jO.current) return;
            const yO = jO.current.querySelectorAll(".DocsHighlight");
            if (0 === yO.length) return;
            const EO = (iO + OO + yO.length) % yO.length;
            lO(EO), uO(EO)
          }), [iO]),
          Ly = (0, kO.useCallback)((OO => {
            var yO;
            const EO = null === (yO = cO[OO]) || void 0 === yO ? void 0 : yO.tabStep;
            EO && EO === aO && (0, KO.i)(EO), OO !== JO ? (xO(!0), pO(OO), lO(0), jO.current && (jO.current.scrollTop = 0), WO && uO(0)) : xO(!qO)
          }), [WO, JO, qO, aO]),
          zy = (0, kO.useCallback)((OO => {
            var yO;
            const EO = Array.from((null === (yO = jO.current) || void 0 === yO ? void 0 : yO.querySelectorAll(".DocsH2, .DocsH3")) || []).find((yO => {
              var EO;
              return null === (EO = yO.textContent) || void 0 === EO ? void 0 : EO.includes(OO)
            }));
            EO && EO.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [jO]),
          ny = (0, kO.useCallback)((OO => {
            var yO, EO;
            const kO = null !== (yO = null === (EO = mO.current) || void 0 === EO ? void 0 : EO.clientWidth) && void 0 !== yO ? yO : window.innerWidth,
              LO = Math.max(120, kO - 200);
            return Math.min(Math.max(OO, 120), LO)
          }), []),
          dy = (0, kO.useCallback)((() => {
            var OO;
            YO.current && (YO.current = !1, null === (OO = mO.current) || void 0 === OO || OO.classList.remove("DocsSidebarResizing"))
          }), []),
          By = (0, kO.useCallback)((OO => {
            var yO;
            OO.preventDefault(), YO.current = !0, null === (yO = mO.current) || void 0 === yO || yO.classList.add("DocsSidebarResizing")
          }), []);
        (0, kO.useEffect)((() => {
          const OO = mO.current,
            yO = OO => {
              if (!YO.current || !mO.current) return;
              const yO = mO.current.getBoundingClientRect().left;
              IO(ny(OO.clientX - yO))
            };
          return window.addEventListener("mousemove", yO), window.addEventListener("mouseup", dy), () => {
            window.removeEventListener("mousemove", yO), window.removeEventListener("mouseup", dy), null === OO || void 0 === OO || OO.classList.remove("DocsSidebarResizing")
          }
        }), [ny, dy]);
        const Hy = (0, kO.useCallback)((OO => {
          if (OO) {
            const [yO, EO] = OO.slice(1).split("-");
            EO && (XO.current = {
              docId: yO,
              subsection: EO
            }), yO && Ly(yO)
          }
        }), [Ly]);
        (0, kO.useEffect)((() => {
          const OO = XO.current;
          OO && JO === OO.docId && (setTimeout((() => {
            zy(OO.subsection)
          }), 0), XO.current = null)
        })), (0, kO.useEffect)((() => {
          if (!jO.current) return;
          jO.current.querySelectorAll("a.DocsAnchor").forEach((OO => {
            OO.addEventListener("click", (yO => {
              yO.preventDefault(), Hy(OO.dataset.id)
            }))
          }))
        }), [JO, Hy]);
        const Qy = Object.values(cO).find((OO => (null === OO || void 0 === OO ? void 0 : OO.pageStep) === aO));
        return (0, tO.jsx)(RO.g, {
          tutorial: "docsOverview",
          step: null !== (FO = null === Qy || void 0 === Qy ? void 0 : Qy.pageStep) && void 0 !== FO ? FO : "docsPanel",
          text: SO(null !== (fO = null === Qy || void 0 === Qy ? void 0 : Qy.pageText) && void 0 !== fO ? fO : "codeEditor:tutorialDocsPanel"),
          enabled: vO,
          placement: "left",
          onPrevious: Qy ? void 0 : ZO,
          children: (0, tO.jsxs)("div", {
            className: "DocsPanel",
            ref: mO,
            children: [(0, tO.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, tO.jsx)("span", {
                className: "DocsPanelTitle",
                children: SO("general:docs")
              })
            }), (0, tO.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, tO.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: NO,
                  minWidth: NO,
                  maxWidth: NO
                },
                children: [(0, tO.jsx)(zO.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: OO => {
                    oO(OO), lO(0), uO(0)
                  }
                }, CO), (0, tO.jsx)("div", {
                  className: "DocsNavList",
                  children: WO ? AO.map((OO => (0, tO.jsxs)("div", {
                    className: dO()("DocsNavItem", "SearchResult", {
                      Active: OO.doc.id === (null === eO || void 0 === eO ? void 0 : eO.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Ly(OO.doc.id)
                    },
                    children: [(0, tO.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [OO.doc.title, (0, tO.jsx)("span", {
                        className: "SearchResultCount",
                        children: OO.matchCount
                      })]
                    }), (0, tO.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: bO(OO.snippet, sO)
                    })]
                  }, OO.doc.id))) : LO.c.map((OO => {
                    const yO = (0, tO.jsxs)("div", {
                        className: dO()("DocsNavItem", {
                          Active: OO.id === (null === eO || void 0 === eO ? void 0 : eO.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Ly(OO.id)
                        },
                        children: [(0, tO.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: OO.title
                        }), OO.subsections && OO.id === (null === eO || void 0 === eO ? void 0 : eO.id) && qO && (0, tO.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, tO.jsx)(DO.c, {
                            name: "angle-down"
                          })
                        }), OO.subsections && (OO.id !== (null === eO || void 0 === eO ? void 0 : eO.id) || !qO) && (0, tO.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, tO.jsx)(DO.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      EO = cO[OO.id];
                    return (0, tO.jsxs)(kO.Fragment, {
                      children: [EO && (0, tO.jsx)(RO.g, {
                        tutorial: "docsOverview",
                        step: EO.tabStep,
                        text: SO(EO.tabText),
                        enabled: vO,
                        placement: "left",
                        waitForClick: !0,
                        children: yO
                      }), !EO && yO, qO && OO.subsections && OO.id === (null === eO || void 0 === eO ? void 0 : eO.id) && OO.subsections.map((OO => (0, tO.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          zy(OO)
                        },
                        children: OO
                      }, OO)))]
                    }, OO.id)
                  }))
                }), (0, tO.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, tO.jsx)(UO.g, {
                    tooltipInner: SO("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, tO.jsx)(BO.d, {
                      className: "DocsSidebarButton",
                      onClick: GO,
                      children: SO("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, tO.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: By
              }), (0, tO.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [WO && yy > 0 && (0, tO.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, tO.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [iO + 1, " / ", yy]
                  }), (0, tO.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      ky(-1)
                    },
                    children: "\u25b2"
                  }), (0, tO.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      ky(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, tO.jsx)("div", {
                  className: "DocsContent",
                  ref: jO,
                  dangerouslySetInnerHTML: {
                    __html: Oy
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